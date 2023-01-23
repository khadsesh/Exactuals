import { Component, ViewContainerRef, Router, EventEmitter, Output, Renderer2, Input, ViewChild } from '../../angular.component';
import { BaseComponent, ItemData } from '../../common/base.component';
import { ParisDBService, AuthenticationService, AutocompleteService, GlobalProdSearch } from '../../../../providers/providers.component';
import { GlobalSettings } from '../../../config/global-settings';
import { ToastsManager, ToastOptions } from 'ng2-toastr/ng2-toastr';
import { DialogService } from "../../kendo.component";
import { ApiActionName, UserMessages, ResidualProcessInitiate, Formats } from '../../common/constants';
import { forkJoin } from 'rxjs/observable/forkJoin';
import { Subscription } from "rxjs/Subscription";
import { ContractHierResComponent } from '../common/contracthierarchy/contracthierarchy.component';

@Component({
    selector: 'batchreq-revenuebased-res',
    templateUrl: './batchreqrevenuebasedres.component.html',
    host: { '(window:resize)': 'onWindowResize($event)' }
})

export class BatchReqRevenueBasedResComponent extends BaseComponent {
    @Output('onSaveSuccess') onSaveSuccess = new EventEmitter<any>();
    @Output('onclickCancel') onclickCancel = new EventEmitter<any>();
    private tempFlyoffRow: any;
    public flyOffMode: string = '';
    public autoDataSource: AutoDataSource;
    public dialogTitle: string;
    public mySelection: any = [];
    private maxProductStr = 25;
    private subscriptions: Subscription[] = [];
    @Input('kpScrollHeight') public kpScrollHeight;
    @ViewChild(ContractHierResComponent) contractHier;

    constructor(public _router: Router, public aservice: AuthenticationService, public _message: DialogService, public toastr: ToastsManager, public vcr: ViewContainerRef, public toastrOptions: ToastOptions, private globalSettings: GlobalSettings, public service: ParisDBService, private autoservice: AutocompleteService, private renderer: Renderer2, private globalProdSearch: GlobalProdSearch) {
        super(_router, aservice, _message, toastr, vcr, toastrOptions, service);
        this.isLoading = true;
        this.autoDataSource = new AutoDataSource();
        this.entity = new Entity();
        this.entity.Flag = this.ActionFlags.Add;
        this.controllerName = "ProcessInitiate";
        this.config.selectable.mode = 'multiple';
        this.config.selectable.checkboxOnly = true;
        this.entity.usageIndicator = 0;
        this.gridData = { data: [], total: 0 };
        this.GridResult = [];
    }

    ngOnInit() {
        this.config.height = 300;
        this.fillAutocomplete();
    }

    ngOnDestroy() {
        this.globalProdSearch.singleClickRowSelected.observers = [];
        this.globalProdSearch.doubleClickRowSelected.observers = [];
    }

    private fillAutocomplete() {
        forkJoin([this.autoservice.GetListItemData({ ItemData: 'RES_CALC_TYPE', itemValue: 1 }, ApiActionName.GetMarketSystemCodeDescriptionList),
        this.autoservice.GetListItemData({ Sort: 1 }, ApiActionName.GetTVReportGroupList),
        this.autoservice.GetListItemData({ Sort: 1 }, ApiActionName.GetBatchRequestAnalystList),
        this.autoservice.GetListItemData({ ItemData: 'SHOW_TYPE', itemValue: 1 }, ApiActionName.GetMarketSystemCodeDescriptionList),
        this.autoservice.GetListItemData({}, ApiActionName.GetTVGuildList),
        this.autoservice.GetListItemData({ itemValue: 'I' }, ApiActionName.GetR2MGroupList),
        this.autoservice.GetListItemData({ itemValue: 1 }, ApiActionName.GetMFMList),
        ]).subscribe(results => {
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
            let selectedGuild = [];
            for (let i = 0; i < this.autoDataSource.guildList.length; i++)
                if (this.autoDataSource.guildList[i].itemData == "SAG" || this.autoDataSource.guildList[i].itemData == "WGA" || this.autoDataSource.guildList[i].itemData == "DGA" || this.autoDataSource.guildList[i].itemData == "AFM" || this.autoDataSource.guildList[i].itemData == "IATSE")
                    selectedGuild.push(this.autoDataSource.guildList[i]);
            this.onChangeMultiselect(selectedGuild, 'guild');
            this.setDefaultAutocompletes();
            this.isLoading = false;
        }, errData => { this.isLoading = false });
    }

    public onChangeAutoComplete(value, mode: string) {
        switch (mode) {
            case "calculationType":
                this.entity.calculationTypeCode = value ? value : null;
                this.entity.calculationDesc = this.getItemData(this.autoDataSource.calculationTypeList, value, null);
                break;
            case "processingMode":
                this.entity.processCode = value.itemValue;
                this.entity.processingModeDesc = value;
                break;
            case "autoPrint":
                this.entity.autoPrintCode = (value != null) ? value : null;
                this.entity.autoPrintDesc = this.getItemData(this.autoDataSource.autoPrintList, value, null);
                break;
            case "reportingGroup":
                this.entity.reportGroupCode = value.itemValue;
                this.entity.reportingGroupDesc = value;
                break;
            case "analyst":
                this.entity.analystCode = value ? value : null;
                this.entity.analystDesc = this.getItemData(this.autoDataSource.analystList, value, null);
                break;
            case "showType":
                this.entity.showTypeCode = value ? value : null;
                this.entity.showTypeDesc = this.getItemData(this.autoDataSource.showTypeList, value, null);
                break;
            default:
                break;
        }
    }

    public onChangeDate(value, mode: string) {
        switch (mode) {
            case "processingPeriod":
                this.entity.processingPeriod = value;
                this.entity.processingPeriodFormatted = value ? this.ConvertToStringDateFormatFullLength(value) : null;
                this.entity.dayIdFormatted = value ? this.convertDateToYYYYMMDDFormat(value) : null;
                break;
            case "photoDateFrom":
                this.entity.photoDateFrom = value;
                this.entity.photoDateFromFormatted = value ? this.ConvertToStringDateFormatFullLength(value) : null;
                break;
            case "photoDateTo":
                this.entity.photoDateTo = value;
                this.entity.photoDateToFormatted = value ? this.ConvertToStringDateFormatFullLength(value) : null;
                break;
            default:
                break;
        }
    }

    public onClearDate(mode: string) {
        switch (mode) {
            case "processingPeriod":
                this.entity.processingPeriod = this.entity.processingPeriodFormatted = null;
                break;
            case "photoDateFrom":
                this.entity.photoDateFrom = this.entity.photoDateFromFormatted = null;
                break;
            case "photoDateTo":
                this.entity.photoDateTo = this.entity.photoDateToFormatted = null;
                break;
            default:
                break;
        }
    }
    public onChangeMultiselect(value, mode: string) {
        switch (mode) {
            case "guild":
                [this.entity.guildDesc, this.entity.guildStr] = this.prepareMultiselectValue(value);
                break;
            case "r2mGroup":
                [this.entity.r2mGroupDesc, this.entity.r2MGroupStr] = this.prepareMultiselectValue(value);
                break;
            case "mfm":
                [this.entity.mfmDesc, this.entity.mFMStr] = this.prepareMultiselectValue(value);
                break;
            default:
                break;
        }
    }

    public postClearFlyOffSearch(source) {
        switch (source) {
            case 'contractHierSearch':
                this.entity.contractVersionId = null;
                this.entity.contractGroupName = null;
                break;
            case 'product':
                this.entity.productId = null;
                this.entity.productTitle = null;
                break;
        }
    }

    public openFlyoffSearch(mode) {
        this.flyOffMode = mode;
        switch (mode) {
            case 'contractHierSearch':
                this.dialogTitle = 'Contract Search';
                this.tempFlyoffRow = localStorage.getItem("selectedGuild") ? { dataItem: JSON.parse(localStorage.getItem("selectedGuild")) } : null;
                break;
            case 'product':
                this.dialogTitle = 'Product Search';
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
                break;
        }
    }

    public onContractNodeSelect(e) {
        this.tempFlyoffRow = e;
    }

    private closeSearch() {
        this.flyOffMode == "contractHierSearch" ? setTimeout(() => { this.setFocusAfterValidation('contractHierSearch', 'HTML') }) : setTimeout(() => { this.setFocusAfterValidation('product', 'HTML') });
        this.flyOffMode = this.dialogTitle = "";
        this.tempFlyoffRow = null;
    }

    public onClickflyoff(e) {
        this.tempFlyoffRow = e;
    }

    public ondblClickflyoff(e) {
        switch (this.flyOffMode) {
            case "contractHierSearch":
                this.entity.contractVersionId = e.dataItem.contractVersionId;
                this.entity.contractGroupName = e.dataItem.nodeDescription + ' - ' + e.dataItem.nodeId1;
                this.contractHier.updateGuildLocalStorage(this.tempFlyoffRow);
                break;
            case "product":
                this.entity.productId = e.dataItem.productId;
                this.entity.productTitle = e.dataItem.mpmNumber + ' - ' + e.dataItem.productTitle;
                this.entity.episodeTitle = e.dataItem.episodeTitle;
                this.entity.seriesTitle = e.dataItem.seriesTitle;
                this.entity.seasonTitle = e.dataItem.seasonTitle;
                this.updateProductLocalStorage(e);
                this.globalProdSearch.openGlobalProdSearch(false);
                this.subscriptions.forEach(subscription => subscription.unsubscribe());
                break;
            default: break;
        }
        this.closeSearch();
    }

    public onFlyOffOk() {
        if (!this.tempFlyoffRow) {
            this.showMessage(UserMessages.okselectRecord);
            return;
        }
        if (this.flyOffMode == 'contractHierSearch' && !this.tempFlyoffRow.dataItem.contractVersionId) {
            this.showMessage("Please select a Contract Version");
            return false;
        }
        this.ondblClickflyoff(this.tempFlyoffRow);
    }

    private validateSearch() {
        if (!this.entity.calculationTypeCode) {
            this.showMessage("Please select an item from Calculation Type").subscribe(result => {
                this.setFocusAfterValidation("calculation");
            });
            return;
        }
        if (this.entity.processingPeriod) {
            if (!this.isValidDateRange("Processing Period", this.entity.processingPeriod) || !this.validateLastDayOfMonth(this.entity.processingPeriod, "processingPeriod"))
                return false;
        }
        else {
            this.showMessage('Processing Period should not be blank.').subscribe(result => {
                this.setFocusAfterValidation("processingPeriod");
            });
            return false;
        }
        if (!this.entity.reportGroupCode && !this.entity.productId) {
            this.showMessage("Please select a Title to submit.").subscribe(result => {
                this.setFocusAfterValidation("product", "HTML");
            });
            return;
        }
        if (this.entity.photoDateFrom && !this.isValidDateRange("Photo Date From", this.entity.photoDateFrom))
            return false;
        if (this.entity.photoDateTo && !this.isValidDateRange("Photo Date To", this.entity.photoDateTo))
            return false;
        if (!this.validateDate(this.entity.photoDateFromFormatted)) {
            if (this.entity.photoDateFromFormatted == Formats.DatePlaceHolder)
                this.onChangeDate(null, "photoDateFrom");
            else {
                this.showMessage("Invalid Photo Date From").subscribe(result => {
                    this.setFocusAfterValidation("photoDateFrom");
                });
                return false;
            }
        }
        if (!this.validateDate(this.entity.photoDateToFormatted)) {
            if (this.entity.photoDateToFormatted == Formats.DatePlaceHolder)
                this.onChangeDate(null, "photoDateTo");
            else {
                this.showMessage("Invalid Photo Date To").subscribe(result => {
                    this.setFocusAfterValidation("photoDateTo");
                });
                return false;
            }
        }
        if (this.entity.photoDateFrom && this.entity.photoDateTo && this.entity.photoDateTo < this.entity.photoDateFrom) {
            this.showMessage("To should be greater than or equal to From").subscribe(result => {
                this.setFocusAfterValidation("photoDateTo");
            });
            return false;
        }
        return true;
    }

    public onClickSearch() {
        if (this.validateSearch()) {
            this.isLoading = true;
            this.entity.gridIndicator = 'ProductList';
            this.service.SearchData(this.entity, this.controllerName).subscribe(result => {
                if (result.json().message.status)
                    this.GridResult = result.json().entityList[0].processInitiateProductList;
                else
                    this.showMessage(result.json().message.lastUserMessage, UserMessages.showMessageTitle, result.json().message.userMessages);
                this.loadData();
                this.postLoadGridData();
                this.isLoading = false;
            }, errData => { this.disableSaveButton = true; this.isLoading = false });
        }
    }

    public processGridResultBeforeLoadData() {
        if (this.GridResult)
            this.GridResult.forEach((d, index) => { d.myIndex = index; });
    }

    public postLoadGridData() {
        this.mySelection = [];
        this.mySelection = this.GridResult.filter(o => o.selectionId == 1);
        this.onMultiselect(this.mySelection);
        this.setGridScrollPosition();
    }

    public onMultiselect(SelectItems) {
        this.mySelection = SelectItems;
        let multiProductValue: string = '';
        let multiProductData: any = [];
        if (SelectItems.length > 0) {
            SelectItems.forEach(d => {
                multiProductData.push({ productStr: d.productId });
                multiProductValue = multiProductValue + <string>d.productId + "~";
            });
            multiProductValue == '' ? null : multiProductValue;
        }
        this.entity.productStr = multiProductValue;
    }

    private setDefaultAutocompletes() {
        this.onChangeAutoComplete(this.getItemFromContainer(this.autoDataSource.reportingGroupList, null, false), 'reportingGroup');
        this.onChangeAutoComplete(null, 'analyst');
        this.onChangeAutoComplete(null, 'showType');
        this.onChangeAutoComplete({ itemData: "Immediate", itemValue: 0 }, 'processingMode');
        this.onChangeAutoComplete(0, 'autoPrint');
        this.onChangeAutoComplete(ResidualProcessInitiate.ReportGroupCode, 'calculationType');
    }

    public onClickReset() {
        this.postClearFlyOffSearch('product');
        this.postClearFlyOffSearch('contractHierSearch');
        this.setDefaultAutocompletes();
        this.onClearDate('processingPeriod');
        this.onClearDate('photoDateFrom');
        this.onClearDate('photoDateTo');
        let selectedGuild = [];
        for (let i = 0; i < this.autoDataSource.guildList.length; i++)
            if (this.autoDataSource.guildList[i].itemData == "SAG" || this.autoDataSource.guildList[i].itemData == "WGA" || this.autoDataSource.guildList[i].itemData == "DGA" || this.autoDataSource.guildList[i].itemData == "AFM" || this.autoDataSource.guildList[i].itemData == "IATSE")
                selectedGuild.push(this.autoDataSource.guildList[i]);      
        this.onChangeMultiselect(selectedGuild, 'guild');
        this.onChangeMultiselect(null, 'r2mGroup');
        this.onChangeMultiselect(null, 'mfm');
        this.entity.historicalIndicator = false;
        this.entity.overrideThresholdIndicator = false;
        this.entity.auditReportIndicator = false;
        this.onClickResetSearch(this.globalSettings, this.renderer);
    }

    private validateSave() {
        if (!this.entity.productId) {
            if ((this.entity.productStr && this.entity.productStr.match(/~/g).length) > this.maxProductStr)
                this.showConfirmation('You are submitting more than ' + this.maxProductStr + ' products! Want to proceed?').subscribe(result => {
                    this.confirmResult = result;
                    if (this.confirmResult.value)
                        this.validateConfirmation();
                });
            else if (!this.entity.productStr)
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
            if ((this.entity.productStr && this.entity.productStr.match(/~/g).length) > 25)
                this.showConfirmation('You are submitting more than ' + this.maxProductStr + ' products! Want to proceed?').subscribe(result => {
                    this.confirmResult = result;
                    if (this.confirmResult.value)
                        this.validateConfirmation();
                });
            else if (((this.entity.productStr && this.entity.productStr.match(/~/g).length) == 0) || !this.entity.productStr) {
                if (!this.entity.episodeTitle && this.entity.seasonTitle) {
                    this.showConfirmation('You are submitting an entire season! Want to proceed?').subscribe(result => {
                        this.confirmResult = result;
                        if (this.confirmResult.value)
                            this.validateConfirmation();
                    });
                }
                else if (!this.entity.episodeTitle && !this.entity.seasonTitle && this.entity.seriesTitle) {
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
        if (this.confirmResult.value) {
            if (this.validateSearch()) {
                if (this.GridResult.length == 0) {
                    this.showMessage('No Products available for your selection.Please review your selection criteria');
                    return false;
                }
                else if (this.mySelection.length == 0) {
                    this.showMessage('Please select atleast one product from the list.');
                    return false;
                }
                else {
                    this.isLoading = true;
                    this.service.InsertUpdateData(this.entity, this.controllerName).subscribe(result => {
                        this.message = result.json();
                        if (this.message.status)
                            this.onSaveSuccess.emit(this.message);
                        else {
                            this.showMessage(this.message.lastUserMessage, UserMessages.showMessageTitle, this.message.userMessages);
                            this.disableSaveButton = false;
                        }
                        this.isLoading = false;
                    }, function (error) { this.isLoading = false; });
                }
            }
        }
        else {
            if (this.validateSearch()) {
                if (this.GridResult.length == 0) {
                    this.showMessage('No Products available for your selection.Please review your selection criteria');
                    return false;
                }
                else if (this.mySelection.length == 0) {
                    this.showMessage('Please select atleast one product from the list.');
                    return false;
                }
                else {
                    this.isLoading = true;
                    this.service.InsertUpdateData(this.entity, this.controllerName).subscribe(result => {
                        this.message = result.json();
                        if (this.message.status)
                            this.onSaveSuccess.emit(this.message);
                        else {
                            this.showMessage(this.message.lastUserMessage, UserMessages.showMessageTitle, this.message.userMessages);
                            this.disableSaveButton = false;
                        }
                        this.isLoading = false;
                    }, function (error) { this.isLoading = false; });
                }
            }
        }
    }

    public onClickSave() {
        this.validateSave();
    }

    closeChild() {
        this.onclickCancel.emit();
    }

    GridModel = [{ field: 'series', title: 'Series / Title', width: 300, filterable: true },
    { field: 'season', title: 'Season', width: 200, filterable: true },
    { field: 'productTitle', title: 'Episode', width: 300, filterable: true },
    { field: 'mpmNumber', title: 'MPM Number', width: 250, filterable: true }];
}

class AutoDataSource {
    calculationTypeList: Array<ItemData> = [];
    reportingGroupList: Array<ItemData> = [];
    analystList: Array<ItemData> = [];
    showTypeList: Array<ItemData> = [];
    r2mGroupList: Array<ItemData> = [];
    mfmList: Array<ItemData> = [];
    guildList: Array<ItemData> = [];
    processingModeList: Array<{ itemValue: number, itemData: string }> = [{ itemValue: 0, itemData: 'Immediate' },
    { itemValue: 1, itemData: 'Overnight' },
    { itemValue: 2, itemData: 'Weekend' }];
    autoPrintList: Array<{ itemValue: number, itemData: string }> = [{ itemValue: 0, itemData: 'None' },
    { itemValue: 1, itemData: 'Overnight' },
    { itemValue: 2, itemData: 'Weekend' }];
}

class Entity { }