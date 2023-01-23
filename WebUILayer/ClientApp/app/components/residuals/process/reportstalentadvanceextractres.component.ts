import { Component, ViewContainerRef, Router, Renderer2, DatePipe, ViewChild } from '../../angular.component';
import { BaseComponent, ItemData, ButtonPanelAccess } from '../../common/base.component';
import { ParisDBService, AuthenticationService, AutocompleteService, GlobalProdSearch } from '../../../../providers/providers.component';
import { GlobalSettings } from '../../../config/global-settings';
import { ToastsManager, ToastOptions } from 'ng2-toastr/ng2-toastr';
import { DialogService } from "../../kendo.component";
import { ApiActionName, UserMessages, Formats } from '../../common/constants';
import { forkJoin } from 'rxjs/observable/forkJoin';

@Component({
    selector: 'reports-talentadvanceextractres',
    templateUrl: './reportstalentadvanceextractres.component.html',
    host: { '(window:resize)': 'onWindowResize($event)' }
})

export class ReportsTalentAdvanceExtractResComponent extends BaseComponent {
    public autoDataSource: AutoDataSource = new AutoDataSource();
    public flyOffMode: string = '';
    private tempFlyoffRow: any;
    public selectedMenuValue: any;
    @ViewChild("CheckNumber") CheckNumber: any;

    constructor(public _router: Router, public aservice: AuthenticationService, public _message: DialogService, public toastr: ToastsManager, public vcr: ViewContainerRef, public toastrOptions: ToastOptions, private globalSettings: GlobalSettings, public service: ParisDBService, private autoservice: AutocompleteService, private globalProdSearch: GlobalProdSearch, private renderer: Renderer2) {
        super(_router, aservice, _message, toastr, vcr, toastrOptions, service);
        this.isLoading = true;
        this.autoDataSource = new AutoDataSource();
        this.selectedMenuValue = { itemData: "Talent Advance Extract", itemValue: "/residuals/process/reports-talent-advance-extract" };
        this.searchModel = {};
        this.globalProdSearch.singleClickRowSelected.subscribe(row => {
            this.tempFlyoffRow = { dataItem: row };
            this.onFlyOffOk();
        });
        this.globalProdSearch.doubleClickRowSelected.subscribe(row => {
            this.ondblClickflyoff(row);
        });
    }

    ngOnInit() {
        this.actualButtonPanelMatrix = new ButtonPanelAccess();
        this.SetSpliterHeight(window.innerHeight);
        this.windowCurrentHeight = window.innerHeight;
        this.CheckNumber.numericInput.nativeElement.setAttribute('maxlength', 10);
        this.fillAutoComplete();
    }

    ngOnDestroy() {
        this.globalProdSearch.singleClickRowSelected.observers = [];
        this.globalProdSearch.doubleClickRowSelected.observers = [];
    }

    ngDoCheck() {
        this.config.height = this.setGridViewHeight(50);
    }

    private fillAutoComplete() {
        forkJoin([this.autoservice.GetListItemData({}, ApiActionName.GetAnalystList),
        this.autoservice.GetListItemData({}, ApiActionName.GetTVGuildList),
        this.autoservice.GetListItemData({}, ApiActionName.GetTVR2MGroupList),
        this.autoservice.GetListItemData({}, ApiActionName.GetCalcTypeList),
        this.autoservice.GetListItemData({}, ApiActionName.GetTVReportGroupList),
        this.autoservice.GetListItemData({ ItemValue: 1 }, ApiActionName.GetMFMList)
        ]).subscribe(results => {
            this.autoDataSource.analystList = results[0].json();
            this.autoDataSource.guildList = results[1].json();
            this.autoDataSource.r2mGroupList = results[2].json();
            this.autoDataSource.calcTypeList = results[3].json();
            this.autoDataSource.reportGroupList = results[4].json();
            this.autoDataSource.mfmList = results[5].json();
            this.onChangeDateType(this.getItemFromContainer(this.autoDataSource.dateTypeList, 'A'));
            this.getGridData({});
            this.isLoading = false;
        }, errData => { this.isLoading = false });
    }

    public onChangeDateType(value) {
        this.searchModel.dateTypeValue = value.itemValue;
        this.searchModel.selectedDateType = value;
    }

    public processGridResultBeforeLoadData() {
        var datePipe = new DatePipe('en-US');
        this.GridResult.forEach((d) => {
            if (d.fromDate != null && d.fromDate != "")
                d.fromDate = new Date(datePipe.transform(d.fromDate, Formats.DateFormat));
            if (d.toDate != null && d.toDate != "")
                d.toDate = new Date(datePipe.transform(d.toDate, Formats.DateFormat));
            if (d.requestDate != null && d.requestDate != "")
                d.requestDate = new Date(datePipe.transform(d.requestDate, Formats.DateFormat));
        });
    }

    private validateSearch() {
        if (!this.numberRangeValidationWithFocus(this.searchModel.checkNumber, 1, 999999999, 'Check number should range only between 1 and 999999999', "CheckNumber"))
            return false;
        if (!this.numberRangeValidationWithFocus(this.searchModel.versionId, 1, 999999999, 'Version should range only between 1 and 999999999', "version"))
            return false;
        if (!this.validateDate(this.searchModel.fromDateFormatted)) {
            if (this.searchModel.fromDateFormatted == Formats.DatePlaceHolder)
                this.onChangeDate(null, "fromDate");
            else {
                this.showMessage("Invalid From Date").subscribe(result => {
                    this.setFocusAfterValidation("fromDate");
                });
                return false;
            }
        }
        if (!this.validateDate(this.searchModel.toDateFormatted)) {
            if (this.searchModel.toDateFormatted == Formats.DatePlaceHolder)
                this.onChangeDate(null, "toDate");
            else {
                this.showMessage("Invalid To Date").subscribe(result => {
                    this.setFocusAfterValidation("toDate");
                });
                return false;
            }
        }
        if (this.searchModel.selectedDateType != null && this.searchModel.selectedDateType == "Period End Date") {
            if (this.searchModel.fromDate != null)
                if (!this.validateLastDayOfMonth(this.searchModel.fromDate, "fromDate"))
                    return false;
            if (this.searchModel.toDate != null)
                if (!this.validateLastDayOfMonth(this.searchModel.toDate, "toDate"))
                    return false;
        }
        return true;
    }

    public onClickRetrieve() {
        this.selectedRow = null;
        if (this.validateSearch())
            this.getGridData({});
    }

    public onChangeDate(value, source) {
        switch (source) {
            case "fromDate":
                this.searchModel.fromDate = value;
                this.searchModel.fromDateFormatted = value ? this.ConvertToStringDateFormatFullLength(value) : null;
                break;
            case "toDate":
                this.searchModel.toDate = value;
                this.searchModel.toDateFormatted = value ? this.ConvertToStringDateFormatFullLength(value) : null;
                break;
            default: break;
        }
    }

    public onClearDate(source) {
        switch (source) {
            case "fromDate":
                this.searchModel.fromDate = this.searchModel.fromDateFormatted = null;
                break;
            case "toDate":
                this.searchModel.toDate = this.searchModel.toDateFormatted = null;
                break;
            default: break;
        }
    }

    public openFlyoffSearch(mode) {
        this.flyOffMode = mode;
        if (mode == "product")
            this.globalProdSearch.openGlobalProdSearch(true);
    }

    public closeSearch(mode) {
        if (this.flyOffMode == "stakeholder")
            setTimeout(() => { this.setFocusAfterValidation('stakeholder', 'HTML') });
        this.flyOffMode = "";
        this.tempFlyoffRow = null;
    }

    public onClickflyoff(e) {
        this.tempFlyoffRow = e;
    }

    public ondblClickflyoff(e) {
        switch (this.flyOffMode) {
            case "stakeholder":
                this.searchModel.stakeholderName = e.dataItem.name;
                this.searchModel.stakeHolderId = e.dataItem.stakeHolderId;
                this.searchModel.stakeholderRoleId = e.dataItem.stakeHolderRoleId;
                break;
            case "product":
                this.searchModel.productId = e.dataItem.productId;
                this.searchModel.productTitle = e.dataItem.mpmNumber + ' - ' + e.dataItem.productTitle;
                this.updateProductLocalStorage(e);
                this.globalProdSearch.openGlobalProdSearch(false);
                break;
            default: break;
        }
        this.closeSearch(this.flyOffMode);
    }

    public onFlyOffOk() {
        if (!this.tempFlyoffRow) {
            this.showMessage(UserMessages.okselectRecord);
            return;
        }
        this.ondblClickflyoff(this.tempFlyoffRow);
    }

    public postClearFlyOffSearch(source) {
        switch (source) {
            case "Stakeholder":
                this.searchModel.stakeholderName = null;
                this.searchModel.stakeHolderId = null;
                this.searchModel.stakeholderRoleId = null;
                break;
            case "product":
                this.searchModel.productId = null;
                this.searchModel.productTitle = null;
                this.searchModel.episodeNumber = null;
                this.searchModel.productIdDetail = null;
                break;
            default: break;
        }
    }

    public onChangeMultiselect(value, source) {
        switch (source) {
            case "Analyst":
                [this.searchModel.selectedAnalyst, this.searchModel.preparerString] = this.prepareMultiselectValue(value);
                break;
            case "AdvanceType":
                [this.searchModel.selectedAdvanceType, this.searchModel.advanceTypeString] = this.prepareMultiselectValue(value);
                break;
            case "Guild":
                [this.searchModel.selectedGuild, this.searchModel.guildString] = this.prepareMultiselectValue(value);
                break;
            case "R2MGroup":
                [this.searchModel.selectedR2MGroup, this.searchModel.r2MGroupCodeString] = this.prepareMultiselectValue(value);
                break;
            case "CalcType":
                [this.searchModel.selectedCalcType, this.searchModel.calculateTypeString] = this.prepareMultiselectValue(value);
                break;
            case "ReportGroup":
                [this.searchModel.selectedReportGroup, this.searchModel.ReportGroupString] = this.prepareMultiselectValue(value);
                break;
            case "MFM":
                [this.searchModel.selectedMFM, this.searchModel.MFMCodeString] = this.prepareMultiselectValue(value);
                break;
            default: break;
        }
    }

    public onSelectGridRow(e) {
        this.selectedRow = e;
    }

    public onClickSubmit() {
        if (this.validateSearch()) {
            if (this.searchModel.episodeNumber) {
                this.isLoading = true;
                this.service.GetData({ pictureNumber: this.searchModel.episodeNumber }, "SharedServices", "GetProductInfo").subscribe(result => {
                    if (result.json().entity)
                        this.searchModel.productIdDetail = result.json().entity.productId;
                    else this.searchModel.productIdDetail = null;
                },
                    function (error) { this.isLoading = false; });
            }
            this.searchModel.dateType = this.searchModel.selectedDateType == 'All' ? '' : this.searchModel.selectedDateType;
            this.searchModel.reportParam = "";
            this.searchModel.reportParam = (this.searchModel.preparerString ? this.searchModel.preparerString : '') + "|" + (this.searchModel.advanceTypeString ? this.searchModel.advanceTypeString : '') + "|" + (this.searchModel.guildString ? this.searchModel.guildString : '')
                + "|" + (this.searchModel.r2MGroupCodeString ? this.searchModel.r2MGroupCodeString : '') + "|" + (this.searchModel.calculateTypeString ? this.searchModel.calculateTypeString : '')
                + "|" + (this.searchModel.ReportGroupString ? this.searchModel.ReportGroupString : '') + "|" + (this.searchModel.versionId ? this.searchModel.versionId : '')
                + "|" + (this.searchModel.MFMCodeString ? this.searchModel.MFMCodeString : '') + "|" + (this.searchModel.dateType.itemValue) + "|" + (this.searchModel.fromDateFormatted ? this.searchModel.fromDateFormatted : '')
                + "|" + (this.searchModel.toDateFormatted ? this.searchModel.toDateFormatted : '') + "|" + (this.searchModel.checkNumber ? this.searchModel.checkNumber : '')
                + "|" + (this.searchModel.episodeNumber ? this.searchModel.episodeNumber : '') + "|" + (this.searchModel.productId ? this.searchModel.productId : '')
                + "|" + (this.searchModel.stakeHolderId ? this.searchModel.stakeHolderId : '') + "|";
            this.service.InsertUpdateData({ ReportParam: this.searchModel.reportParam }, this.controllerName).subscribe(result => {
                this.message = result.json();
                if (this.message.status) {
                    this.close();
                    this.onClickRetrieve();
                    if (this.message.userMessages.length == 1)
                        this.showMessage(this.message.lastUserMessage, UserMessages.showMessageTitle);
                }
                else {
                    this.showMessage(this.message.lastUserMessage, UserMessages.showMessageTitle, this.message.userMessages);
                    this.isLoading = false;
                }
            }, function (error) { this.isLoading = false; });
        }
    }

    public onClickClear() {
        this.onClickResetSearch(this.globalSettings, this.renderer);
        this.searchModel = {};
        this.onChangeDateType(this.getItemFromContainer(this.autoDataSource.dateTypeList, 'A'));
    }

    public onClickView() {
        if (this.selectedRow) {
            var goLeft = (screen.width - 800) / 2;
            var goTop = (screen.height - 650) / 2;
            var filename = this.selectedRow.dataItem.filename;
            filename = filename.substr(filename.indexOf(':') + 1)
            let displayFileName = filename.substring(filename.lastIndexOf("/") + 1, filename.length);
            this.downLoadFile(filename, null, displayFileName);
        }
        else
            this.showMessage(UserMessages.okselectRecord);
    }

    GridModel = [{ field: "fromDate", title: "Date From", width: 80, filterable: true, filter: "date", format: "{0:MM/dd/yyyy}" },
    { field: "toDate", title: "Date To", width: 80, filterable: true, filter: 'date', format: "{0:MM/dd/yyyy}" },
    { field: "dateType", title: "Date Type", width: 100, filterable: true },
    { field: "guilds", title: "Guilds", width: 200, filterable: true },
    { field: "marketGroups", title: "Market Groups", width: 200, filterable: true },
    { field: "searchProduct", title: "Search Product", width: 200, filterable: true },
    { field: "advanceType", title: "Advance Type", width: 100, filterable: true },
    { field: "reportingGroup", title: "Reporting Group", width: 250, filterable: true },
    { field: "calcType", title: "Calc Type", width: 100, filterable: true },
    { field: "madeForMarket", title: "Made For Market", width: 300, filterable: true },
    { field: "stakeholder", title: "Stakeholder", width: 100, filterable: true },
    { field: "checkNumber", title: "Check Number", width: 100, filterable: true },
    { field: "analysts", title: "Analysts", width: 100, filterable: true },
    { field: "filename", title: "Filename", width: 300, filterable: true },
    { field: "requestId", title: "Request Id", width: 100, filterable: true },
    { field: "requestDate", title: "Request Date", width: 80, filterable: true, filter: "date", format: "{0:MM/dd/yyyy}" },
    { field: "versionId", title: "Version", width: 100, filterable: true }];
}

class Entity { }

class AutoDataSource {
    analystList: Array<ItemData>;
    guildList: Array<ItemData>;
    r2mGroupList: Array<ItemData>;
    calcTypeList: Array<ItemData>;
    mfmList: Array<ItemData>;
    reportGroupList: Array<ItemData>;
    dateTypeList: Array<{ itemValue: string, itemData: string }> =
    [{ itemValue: 'A', itemData: 'All' },
    { itemValue: 'R', itemData: 'Release Date' },
    { itemValue: 'C', itemData: 'Check Date' },
    { itemValue: 'P', itemData: 'Period End Date' },
    { itemValue: 'T', itemData: 'Reporting Date' }];
    advanceTypeList: Array<{ itemValue: string, itemData: string }> =
    [{ itemValue: 'advance', itemData: 'Advance' },
    { itemValue: 'advance_earned', itemData: 'Advance Earned' }];
}