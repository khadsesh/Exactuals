import { Component, ViewContainerRef, Router, NgZone } from '../../angular.component';
import { BaseComponent, ItemData } from '../../common/base.component';
import { ParisDBService, AuthenticationService, AutocompleteService, GlobalProdSearch } from '../../../../providers/providers.component';
import { GlobalSettings } from '../../../config/global-settings';
import { ToastsManager, ToastOptions } from 'ng2-toastr/ng2-toastr';
import { DialogService } from "../../kendo.component";
import { ApiActionName, UserMessages, ResidualProcessInitiate, ResidualsQueueUsage, Formats, ToasterType } from '../../common/constants';
import { forkJoin } from 'rxjs/observable/forkJoin';
import { Subscription } from "rxjs/Subscription";

@Component({
    selector: 'usageres',
    templateUrl: './usageres.component.html',
    host: { '(window:resize)': 'onWindowResize($event)' }
})
export class UsageResComponent extends BaseComponent {
    public autoDataSource: AutoDataSource;
    private tempFlyoffRow: any;
    public mySelection: any = [];
    private maxProduct = 25;
    private subscriptions: Subscription[] = [];

    constructor(public _router: Router, public aservice: AuthenticationService, public _message: DialogService, public toastr: ToastsManager, public vcr: ViewContainerRef, public toastrOptions: ToastOptions, private globalSettings: GlobalSettings, public service: ParisDBService, private autoservice: AutocompleteService, private globalProdSearch: GlobalProdSearch, private ngZone: NgZone) {
        super(_router, aservice, _message, toastr, vcr, toastrOptions, service);
        this.isLoading = true;
        this.searchModel = {};
        this.entity = new Entity();
        this.autoDataSource = new AutoDataSource();
        this.config.selectable.mode = 'multiple';
        this.config.selectable.checkboxOnly = true;
    }

    ngOnInit() {
        this.setWindowAccessId(this.globalSettings);
        this.SetSpliterHeight(window.innerHeight);
        this.windowCurrentHeight = window.innerHeight;
        this.fillAutocomplete();
    }

    ngOnDestroy() {
        this.globalProdSearch.singleClickRowSelected.observers = [];
        this.globalProdSearch.doubleClickRowSelected.observers = [];
    }

    ngDoCheck() {
        this.ngZone.runOutsideAngular(() => {
            this.SetSpliterHeight(window.innerHeight);
            this.config.height = this.setGridViewHeight(50);
        });
    }

    public toggleAdvanceSearch() {
        this.SetSpliterHeight(this.windowCurrentHeight);
    }

    private fillAutocomplete() {
        forkJoin([this.autoservice.GetListItemData({ ItemData: 'RES_CALC_TYPE', itemValue: 1 }, ApiActionName.GetMarketSystemCodeDescriptionList),
        this.autoservice.GetListItemData({ Sort: 1 }, ApiActionName.GetTVReportGroupList),
        this.autoservice.GetListItemData({ Sort: 1 }, ApiActionName.GetBatchRequestAnalystList),
        this.autoservice.GetListItemData({ ItemData: 'SHOW_TYPE', itemValue: 1 }, ApiActionName.GetMarketSystemCodeDescriptionList),
        this.autoservice.GetListItemData({}, ApiActionName.GetTVGuildList),
        this.autoservice.GetListItemData({ itemValue: 'U' }, ApiActionName.GetR2MGroupList),
        this.autoservice.GetListItemData({ itemValue: 1 }, ApiActionName.GetMFMList)]).subscribe(results => {
            let tempItemCatData = [];
            results[0].json().forEach(d => {
                if (d.itemData.toUpperCase() == "CALCULATION")
                    tempItemCatData.push(d);
            });
            this.autoDataSource.calculationTypeList = tempItemCatData;
            this.autoDataSource.reportingGroupList = results[1].json();
            this.autoDataSource.analystList = results[2].json();
            this.autoDataSource.showTypeList = results[3].json();
            this.autoDataSource.guildList = results[4].json();
            this.autoDataSource.r2mGroupList = results[5].json();
            this.autoDataSource.mfmList = results[6].json();
            this.onChangeMenuType(ResidualProcessInitiate.ReportGroupCode, 'calculationType');
            this.onChangeMenuType(this.getItemFromContainer(this.autoDataSource.reportingGroupList, ResidualsQueueUsage.ReportingGroup, false), 'reportingGroup');
            this.onChangeMenuType(this.getItemFromContainer(this.autoDataSource.processingModeList, '0'), 'processingMode');
            this.onChangeMenuType(null, 'analyst');
            let selectedGuild = [];
            for (let i = 0; i < this.autoDataSource.guildList.length; i++)
                if (this.autoDataSource.guildList[i].itemData == "SAG" || this.autoDataSource.guildList[i].itemData == "WGA" || this.autoDataSource.guildList[i].itemData == "DGA" || this.autoDataSource.guildList[i].itemData == "AFM" || this.autoDataSource.guildList[i].itemData == "IATSE")
                    selectedGuild.push(this.autoDataSource.guildList[i]);
            this.onChangeMultiselect(selectedGuild, 'guild');
            this.isLoading = false;
        }, errData => { this.isLoading = false });
    }

    public onChangeMenuType(value, mode: string) {
        switch (mode) {
            case "calculationType":
                this.searchModel.calculationTypeCode = value ? value : null;
                this.searchModel.calculationDesc = this.getItemData(this.autoDataSource.calculationTypeList, value, null);
                break;
            case "processingMode":
                this.searchModel.processingMode = value.itemValue;
                this.searchModel.processingModeDesc = value;
                break;
            case "reportingGroup":
                this.searchModel.reportGroup = value.itemValue;
                this.searchModel.reportingGroupDesc = value;
                break;
            case "analyst":
                this.searchModel.analyst = value ? value : null;
                this.searchModel.analystDesc = this.getItemData(this.autoDataSource.analystList, value, null);
                break;
            case "showType":
                this.searchModel.showTypeCode = value ? value : null;
                this.searchModel.showTypeDesc = this.getItemData(this.autoDataSource.showTypeList, value, null);
                break;
            default:
                break;
        }
    }

    public onChangeMultiselect(value, mode: string) {
        switch (mode) {
            case "guild":
                [this.searchModel.guildDesc, this.searchModel.guildStr] = this.prepareMultiselectValues(value);
                break;
            case "r2mGroup":
                [this.searchModel.r2mGroupDesc, this.searchModel.r2MGroupStr] = this.prepareMultiselectValues(value);
                break;
            case "mfm":
                [this.searchModel.mfmDesc, this.searchModel.mFMStr] = this.prepareMultiselectValues(value);
                break;
            default:
                break;
        }
    }

    private prepareMultiselectValues(value) {
        let multiSelectValue: string = '';
        let multiSelectData: any = [];
        if (value && value.length > 0) {
            value.forEach(d => {
                multiSelectData.push({ itemData: d.itemData, itemValue: d.itemValue });
                multiSelectValue = multiSelectValue + <string>d.itemValue + ",";
            });
            multiSelectValue = multiSelectValue.replace(/,\s*$/, '');
        }
        return [multiSelectData, multiSelectValue == '' ? null : multiSelectValue];
    }

    public onChangeReportingDate(value) {
        this.searchModel.reportingDate = value;
        this.searchModel.reportingDateFormatted = value ? this.ConvertToStringDateFormatFullLength(value) : null;
    }

    public onClearReportingDate() {
        this.searchModel.reportingDate = this.searchModel.reportingDateFormatted = null;
    }

    public openFlyoffSearch() {
        this.subscriptions = [];
        this.subscriptions.push(this.globalProdSearch.singleClickRowSelected.subscribe(row => {
            this.tempFlyoffRow = { dataItem: row };
            this.onFlyOffOk();
        }));
        this.subscriptions.push(this.globalProdSearch.doubleClickRowSelected.subscribe(row => {
            this.ondblClickflyoff(row);
        }));
        this.subscriptions.push(this.globalProdSearch.closeSearch.subscribe(row => {
            this.subscriptions.forEach(subscription => subscription.unsubscribe());
        }));
        this.globalProdSearch.openGlobalProdSearch(true);
    }

    public postClearFlyOffSearch() {
        this.searchModel.productId = this.searchModel.productTitle = null;
    }

    public onClickflyoff(e) {
        this.tempFlyoffRow = e;
    }

    public ondblClickflyoff(e) {
        this.searchModel.productId = e.dataItem.productId;
        this.searchModel.productTitle = e.dataItem.mpmNumber + ' - ' + e.dataItem.productTitle;
        this.searchModel.episodeTitle = e.dataItem.episodeTitle;
        this.searchModel.seriesTitle = e.dataItem.seriesTitle;
        this.searchModel.seasonTitle = e.dataItem.seasonTitle;
        this.updateProductLocalStorage(e);
        this.closeSearch();
    }

    public closeSearch() {
        this.subscriptions.forEach(subscription => subscription.unsubscribe());
        this.globalProdSearch.openGlobalProdSearch(false);
        setTimeout(() => { this.setFocusAfterValidation('product', 'HTML') });
        this.tempFlyoffRow = null;
    }

    public onFlyOffOk() {
        if (!this.tempFlyoffRow) {
            this.showMessage(UserMessages.okselectRecord);
            return;
        }
        this.ondblClickflyoff(this.tempFlyoffRow);
    }

    public onClickAdd() {
        this.onClickAddRecord();
    }

    private validateSearch() {
        if (!this.searchModel.calculationTypeCode) {
            this.showMessage("Please select an item from Calculation Type");
            return false;
        }
        if (this.searchModel.reportingDate) {
            if (!this.isValidDateRange("Reporting Date", this.searchModel.reportingDate) || !this.validateLastDayOfMonth(this.searchModel.reportingDate, "reportingDate"))
                return false;
        }
        else {
            this.showMessage('Reporting Date should not be blank.').subscribe(result => {
                this.setFocusAfterValidation("reportingDate");
            });
            return false;
        }
        if (!this.searchModel.reportGroup && !this.searchModel.productId) {
            this.showMessage("Please select a Title to submit");
            return false;
        }
        return true;
    }

    public onClickSearch() {
        if (this.validateSearch()) {
            this.searchModel.productStr = null;
            this.getGridData(this.searchModel);
        }
    }

    public processGridResultBeforeLoadData() {
        if (this.GridResult)
            this.GridResult.forEach((d) => {
                d.airDate = d.airDate ? new Date(this.datePipe.transform(d.airDate, Formats.DateFormat)) : d.airDate;
                d.availabilityFromDate = d.availabilityFromDate ? new Date(this.datePipe.transform(d.availabilityFromDate, Formats.DateFormat)) : d.availabilityFromDate;
                d.availabilityToDate = d.availabilityToDate ? new Date(this.datePipe.transform(d.availabilityToDate, Formats.DateFormat)) : d.availabilityToDate;
            });
    }

    public onClickReset() {
        this.searchModel = {};
        let selectedGuild = [];
        this.onChangeMenuType(ResidualProcessInitiate.ReportGroupCode, 'calculationType');
        for (let i = 0; i < this.autoDataSource.guildList.length; i++)
            if (this.autoDataSource.guildList[i].itemData == "SAG" || this.autoDataSource.guildList[i].itemData == "WGA" || this.autoDataSource.guildList[i].itemData == "DGA" || this.autoDataSource.guildList[i].itemData == "AFM" || this.autoDataSource.guildList[i].itemData == "IATSE")
                selectedGuild.push(this.autoDataSource.guildList[i]);
        this.onChangeMultiselect(selectedGuild, 'guild');
        this.onChangeMenuType(this.getItemFromContainer(this.autoDataSource.processingModeList, '0'), 'processingMode');
        this.onChangeMenuType(null, 'analyst');
        this.onChangeMenuType(this.getItemFromContainer(this.autoDataSource.reportingGroupList, null, false), 'reportingGroup');
        this.GridResult = null;
        this.gridData = null;
    }

    public postLoadGridData() {
        this.mySelection = [];
        this.mySelection = this.GridResult.filter(o => o.selectedIndicator == 1);
        this.onMultiselect(this.mySelection);
    }

    public onMultiselect(SelectItems) {
        this.mySelection = SelectItems;
        let multiProductValue: string = '';
        let multiProductIds: string = '';
        let multiProductData: any = [];
        if (SelectItems.length > 0) {
            SelectItems.forEach(d => {
                multiProductData.push({ productStr: d.productId });
                multiProductValue = multiProductValue + (<string>d.uTrackId ? <string>d.uTrackId : "") + "~" + (<string>d.availabilityFromDate ? this.ConvertToStringDateFormatFullLength(d.availabilityFromDate) : "") + "~" + (<string>d.calcType ? <string>d.calcType : "") + "~" + (<string>d.genericId ? <string>d.genericId : "") + "~" + (<string>d.guildsSubmit ? <string>d.guildsSubmit : "") + "~" + (<string>d.r2MGroupCode ? <string>d.r2MGroupCode : "") + "~" + (<string>d.referenceDayId ? <string>d.referenceDayId : "") + "~" + (<string>d.r2mCode ? <string>d.r2mCode : "") + "~" + (<string>d.airDate ? this.ConvertToStringDateFormatFullLength(d.airDate) : "") + "~" + (<string>d.versionId ? <string>d.versionId : "") + "~~" + "|";
                multiProductIds = multiProductIds + + <string>d.productId + "~";
            });
            multiProductValue == '' ? null : multiProductValue;
            multiProductIds == '' ? null : multiProductIds;
        }
        this.searchModel.productStr = multiProductValue;
        this.searchModel.multipleProductIds = multiProductIds;
    }

    private validateSave() {
        if (!this.searchModel.productId) {
            if ((this.searchModel.multipleProductIds && this.searchModel.multipleProductIds.match(/~/g).length) > this.maxProduct)
                this.showConfirmation('You are submitting more than ' + this.maxProduct + ' products! Want to proceed?').subscribe(result => {
                    this.confirmResult = result;
                    if (this.confirmResult.value)
                        this.validateConfirmation();
                });
            else if (!this.searchModel.multipleProductIds)
                this.showConfirmation('You have not selected a title, which may result in submitting multiple products! Want to proceed?').subscribe(result => {
                    this.confirmResult = result;
                    if (this.confirmResult.value)
                        this.validateConfirmation();
                });
            else {
                this.confirmResult = {};
                this.confirmResult.value = false;
                this.validateConfirmation();
            }
        }
        else {
            if ((this.searchModel.multipleProductIds && this.searchModel.multipleProductIds.match(/~/g).length) > this.maxProduct)
                this.showConfirmation('You are submitting more than ' + this.maxProduct + ' products! Want to proceed?').subscribe(result => {
                    this.confirmResult = result;
                    if (this.confirmResult.value)
                        this.validateConfirmation();
                });
            else if ((this.searchModel.multipleProductIds && this.searchModel.multipleProductIds.match(/~/g).length) == 0) {
                if (!this.searchModel.episodeTitle && this.searchModel.seasonTitle) {
                    this.showConfirmation('You are submitting an entire season! Want to proceed?').subscribe(result => {
                        this.confirmResult = result;
                        if (this.confirmResult.value)
                            this.validateConfirmation();
                    });
                }
                else if (!this.searchModel.episodeTitle && !this.searchModel.seasonTitle && this.searchModel.seriesTitle) {
                    this.showConfirmation('You are submitting an entire series! Want to proceed?').subscribe(result => {
                        this.confirmResult = result;
                        if (this.confirmResult.value)
                            this.validateConfirmation();
                    });
                }
                else {
                    this.confirmResult = {};
                    this.confirmResult.value = false;
                    this.validateConfirmation();
                }
            }
            else {
                this.confirmResult = {};
                this.confirmResult.value = false;
                this.validateConfirmation();
            }
        }
    }

    private validateConfirmation() {
        this.searchModel.calledFrom = 'UsageTriggering';
        this.searchModel.guildStr = this.searchModel.guildStr ? this.searchModel.guildStr.replace(/,/gi, '~') : null;
        if (this.confirmResult.value) {
            if (this.validateSearch()) {
                if (this.GridResult.length == 0) {
                    this.showMessage('No Products available for your selection. Please review your selection criteria');
                    return false;
                }
                else if (this.mySelection.length == 0) {
                    this.showMessage('Please select atleast one product from the list.');
                    return false;
                }
                else {
                    this.isLoading = true;
                    this.service.InsertUpdateData(this.searchModel, this.controllerName).subscribe(result => {
                        this.message = result.json();
                        if (this.message.status) {
                            this.showToastrMessage(this.message.lastUserMessage, '', ToasterType.Success);
                            this.searchModel.guildStr = this.searchModel.guildStr ? this.searchModel.guildStr.replace(/~/gi, ',') : null;
                            this.onClickSearch();
                        }
                        else {
                            this.showMessage(this.message.lastUserMessage, UserMessages.showMessageTitle, this.message.userMessages);
                            this.disableSaveButton = false;
                            this.isLoading = false;
                        }
                    }, function (error) { this.isLoading = false; });
                }
            }
        }
        else {
            if (this.validateSearch()) {
                if (this.GridResult.length == 0) {
                    this.showMessage('No Products available for your selection. Please review your selection criteria');
                    return false;
                }
                else if (this.mySelection.length == 0) {
                    this.showMessage('Please select atleast one product from the list.');
                    return false;
                }
                else {
                    this.isLoading = true;
                    this.service.InsertUpdateData(this.searchModel, this.controllerName).subscribe(result => {
                        this.message = result.json();
                        if (this.message.status) {
                            this.showToastrMessage(this.message.lastUserMessage, '', ToasterType.Success);
                            this.searchModel.guildStr = this.searchModel.guildStr ? this.searchModel.guildStr.replace(/~/gi, ',') : null;
                            this.onClickSearch();
                        }
                        else {
                            this.showMessage(this.message.lastUserMessage, UserMessages.showMessageTitle, this.message.userMessages);
                            this.disableSaveButton = false;
                            this.isLoading = false;
                        }
                    }, function (error) { this.isLoading = false; });
                }
            }
        }
    }

    public onClickSave() {
        this.validateSave();
    }

    public onclickSaveSuccess(message) {
        if (message.status) {
            this.showToastrMessage(message.lastUserMessage, '', ToasterType.Success);
            this.close();
        }
    }

    public onClickUpdate() {
        this.showMessage("No Data to Edit");
    }

    GridModel = [{ field: "seriesTitle", title: "Series / Title", width: 200, filterable: true },
    { field: "seasonTitle", title: "Season", width: 200, filterable: true },
    { field: "episodeTitle", title: "Episode", width: 200, filterable: true },
    { field: "mpmNumber", title: "Product #", width: 200, filterable: true },
    { field: "versionId", title: "Version ", width: 80, filterable: true },
    { field: "runNumber", title: "Run # ", width: 80, filterable: true },
    { field: "r2mCode", title: "R2M", width: 70, filterable: true },
    { field: "airDate", title: "Trigger Date", width: 100, filterable: true, filter: 'date', format: "{0:MM/dd/yyyy}" },
    { field: "exhibitionYear", title: "Exhibition Year", width: 100, filterable: true },
    { field: "windowNumber", title: "Window ", width: 100, filterable: true },
    { field: "levelNumber", title: "Level", width: 70, filterable: true },
    { field: "r2MGroupCode", title: "R2M Group", width: 100, filterable: true },
    { field: "availabilityFromDate", title: "Avail From Date ", width: 100, filterable: true, filter: 'date', format: "{0:MM/dd/yyyy}" },
    { field: "availabilityToDate", title: "Avail To Date", width: 100, filterable: true, filter: 'date', format: "{0:MM/dd/yyyy}" },
    { field: "callLetterCode", title: "Call Letter", width: 100, filterable: true },
    { field: "terrCode", title: "Territory", width: 100, filterable: true },
    { field: "sagStatus", title: "SAG (Status)", width: 150, filterable: true },
    { field: "wgaStatus", title: "WGA (Status)", width: 150, filterable: true },
    { field: "dgaStatus", title: "DGA (Status)", width: 150, filterable: true },
    { field: "iatseStatus", title: "IATSE (Status)", width: 150, filterable: true },
    { field: "afmStatus", title: "AFM(Status)", width: 150, filterable: true }];
}
class Entity { }

class AutoDataSource {
    processingModeList: Array<{ itemValue: string, itemData: string }> = [{ itemValue: '0', itemData: 'Immediate' },
    { itemValue: '1', itemData: 'Overnight' }, { itemValue: '2', itemData: 'Weekend' }];
    calculationTypeList: Array<ItemData> = [];
    reportingGroupList: Array<ItemData> = [];
    guildList: Array<ItemData> = [];
    r2mGroupList: Array<ItemData> = [];
    analystList: Array<ItemData> = [];
    mfmList: Array<ItemData> = [];
    showTypeList: Array<ItemData> = [];
}