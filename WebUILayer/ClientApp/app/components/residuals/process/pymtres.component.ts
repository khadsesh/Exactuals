import { Component, ViewContainerRef, Router, Renderer2, HostListener, ViewChild } from '../../angular.component';
import { DialogService, GridDataResult, State, DataStateChangeEvent, process, RowClassArgs } from "../../kendo.component";
import { BaseComponent, ItemData, ButtonPanelAccess } from '../../common/base.component';
import { ParisDBService, AuthenticationService, AutocompleteService, GlobalProdSearch } from '../../../../providers/providers.component';
import { ApiActionName, UserMessages, AppsettingsModel, Formats, KeyCodes, ResidualProcessPymt } from '../../common/constants';
import { ToastsManager, ToastOptions } from 'ng2-toastr/ng2-toastr';
import { GlobalSettings } from '../../../config/global-settings';
import { MenuItems } from "../../common/contextmenu.component";
import { forkJoin } from 'rxjs/observable/forkJoin';

@Component({
    selector: 'pymtres',
    templateUrl: './pymtres.component.html',
    host: { '(window:resize)': 'onWindowResize($event)' }
})

export class PymtResComponent extends BaseComponent {
    public autoDataSource: AutoDataSource = new AutoDataSource();
    public flyOffMode: string = '';
    public dialogTitle: string = '';
    private tempFlyoffRow: any;
    public mySelection: any = [];
    private myIndex: number = null;
    public customGridData: GridDataResult;
    public customGridResult: Array<Entity>;
    public customGridState: State = { skip: this.state.skip, take: this.state.take };
    private appsettingsData = new AppsettingsModel();
    public amtFieldsIds = [13, 14];
    public customGridAmtFieldsIds: any = [3, 4, 5];
    @ViewChild("CheckNumber") CheckNumber: any;

    constructor(public router: Router, public aservice: AuthenticationService, public message: DialogService, public toastr: ToastsManager, public vcr: ViewContainerRef, public toastrOptions: ToastOptions, private globalSettings: GlobalSettings, public service: ParisDBService, private autoservice: AutocompleteService, private renderer: Renderer2, private globalProdSearch: GlobalProdSearch) {
        super(router, aservice, message, toastr, vcr, toastrOptions, service);
        this.isLoading = true;
        this.entity = new Entity();
        this.autoDataSource = new AutoDataSource();
        this.searchModel = {};
        this.customGridData = null;
        this.customGridConfig = this.cloneGridConfig();
        this.config.screenName = 'Process Payments';
        this.config.rowCallback = this.changeGridRowColor;
        this.config.selectable.mode = 'multiple';
        this.config.selectable.checkboxOnly = false;
        this.customGridConfig.selectable.enabled = false;
        this.customGridConfig.height = 200;
        this.globalProdSearch.singleClickRowSelected.subscribe(row => {
            this.tempFlyoffRow = { dataItem: row };
            this.onFlyOffOk();
        });
        this.globalProdSearch.doubleClickRowSelected.subscribe(row => {
            this.ondblClickflyoff(row);
        });
    }

    ngOnInit() {
        this.isLoading = true;
        this.actualButtonPanelMatrix = new ButtonPanelAccess();
        this.overrideActualAccessControl(true, true, true);
        this.fillAutocompleteAndGetAccess();
        this.SetSpliterHeight(window.innerHeight);
        this.windowCurrentHeight = window.innerHeight;
    }

    ngDoCheck() {
        this.config.height = this.setGridViewHeight(50);
    }

    ngOnDestroy() {
        this.selectedMenuItem.menuItem.displayName = "";
        this.globalProdSearch.singleClickRowSelected.observers = [];
        this.globalProdSearch.doubleClickRowSelected.observers = [];
    }

    public toggleAdvanceSearch() {
        this.SetSpliterHeight(this.windowCurrentHeight);
        if (this.togglePanel.showAdvancedSearch)
            this.CheckNumber.numericInput.nativeElement.setAttribute('maxlength', 10);
    }

    private fillAutocompleteAndGetAccess() {
        this.isLoading = true;
        forkJoin([this.autoservice.GetListItemData({}, ApiActionName.GetAnalystList),
        this.autoservice.GetListItemData({}, ApiActionName.GetPaymentStatusList),
        this.autoservice.GetListItemData({}, ApiActionName.GetTVGuildList),
        this.autoservice.GetListItemData({}, ApiActionName.GetTVR2MGroupList),
        this.autoservice.GetListItemData({}, ApiActionName.GetCalcTypeList),
        this.autoservice.GetListItemData({}, ApiActionName.GetTVReportGroupList),
        this.service.GetData({}, "SharedServices", "GetGuildUserDetail")]).subscribe(results => {
            this.autoDataSource.analystList = results[0].json();
            this.autoDataSource.statusList = results[1].json();
            this.autoDataSource.guildList = results[2].json();
            this.autoDataSource.r2mGroupList = results[3].json();
            this.autoDataSource.calcTypeList = results[4].json();
            this.autoDataSource.reportGroupList = results[5].json();
            if ((results[6].json().entity && ((results[6].json().entity.departmentDesc.toUpperCase().trim() == "RESIDUALS") && (results[6].json().entity.jobTitle.toUpperCase().trim() == "DIRECTOR" || results[6].json().entity.jobTitle.toUpperCase().trim() == "MANAGER" || results[6].json().entity.jobTitle.toUpperCase().trim() == "ANALYST"))))
                this.menuItems = [{ displayName: 'Hold', index: 1, isEnable: true, shortCutKey: 'Alt + H' },
                { displayName: 'Un-Hold', index: 2, isEnable: true, shortCutKey: 'Alt + U' },
                { displayName: 'Re-Release', index: 3, isEnable: true, shortCutKey: 'Alt + R' }];
            this.menuItems.push({ displayName: 'Detail', index: 4, isEnable: true, shortCutKey: 'Alt + D' });
            this.onChangeDateType(this.getItemFromContainer(this.autoDataSource.dateTypeList, 'A'));
            this.isLoading = false;
        }, errData => { this.isLoading = false });
    }

    public onClickSearch() {
        if (this.searchModel.selectedDateType == "Period End Date") {
            if (this.searchModel.selectedFromDate) {
                if (!this.validateLastDayOfMonth(this.searchModel.selectedFromDate, "fromDate"))
                    return;
            }
            if (this.searchModel.selectedToDate) {
                if (!this.validateLastDayOfMonth(this.searchModel.selectedToDate, "toDate"))
                    return;
            }
        }
        if (!this.validateDate(this.searchModel.fromDate)) {
            if (this.searchModel.fromDate == Formats.DatePlaceHolder)
                this.searchModel.fromDate = null;
            else {
                this.showMessage("Invalid From Date").subscribe(result => {
                    this.setFocusAfterValidation("fromDate");
                });
                return;
            }
        }
        if (!this.validateDate(this.searchModel.toDate)) {
            if (this.searchModel.toDate == Formats.DatePlaceHolder)
                this.searchModel.toDate = null;
            else {
                this.showMessage("Invalid To Date").subscribe(result => {
                    this.setFocusAfterValidation("toDate");
                });
                return;
            }
        }
        if (this.searchModel.selectedFromDate && this.searchModel.selectedToDate && this.searchModel.selectedToDate < this.searchModel.selectedFromDate) {
            this.showMessage(UserMessages.FromToDateValidation).subscribe(result => {
                this.setFocusAfterValidation("toDate");
            });
            return;
        }
        if (!this.numberRangeValidationWithFocus(this.searchModel.checkNumber, 1, 999999999, 'Check number should range only between 1 and 999999999', "CheckNumber"))
            return false;
        if (!this.numberRangeValidationWithFocus(this.searchModel.versionId, 1, 999999999, 'Version should range only between 1 and 999999999', "version"))
            return false;
        this.onReturn();
        this.getGridData(this.searchModel);
    }

    public postLoadGridData() {
        this.mySelection = [];
        if (this.GridResult.length > ResidualProcessPymt.GridRowLimit)
            this.showMessage('Result Grid: The entire list cannot be displayed. Please click on the View to extract all transactions.');
    }

    private changeGridRowColor(context: RowClassArgs) {
        return { red: context.dataItem.pymtStatusFlag == 'Y' };
    }

    public onChangeDateType(value) {
        this.searchModel.dateType = value.itemValue;
        this.searchModel.selectedDateType = value;
    }

    public onChangeDate(value, source) {
        switch (source) {
            case "fromDate":
                this.searchModel.selectedFromDate = value;
                this.searchModel.fromDate = value ? this.ConvertToStringDateFormatFullLength(value) : null;
                break;
            case "toDate":
                this.searchModel.selectedToDate = value;
                this.searchModel.toDate = value ? this.ConvertToStringDateFormatFullLength(value) : null;
                break;
            default: break;
        }
    }

    public onClearDate(source) {
        switch (source) {
            case "fromDate":
                this.searchModel.fromDate = this.searchModel.selectedFromDate = null;
                break;
            case "toDate":
                this.searchModel.toDate = this.searchModel.selectedToDate = null;
                break;
            default: break;
        }
    }

    public onClickReset() {
        this.searchModel = {};
        this.onClickResetSearch(this.globalSettings, this.renderer);
        this.onChangeDateType(this.getItemFromContainer(this.autoDataSource.dateTypeList, 'A'));
    }

    public openFlyoffSearch(mode) {
        this.flyOffMode = mode;
        if (this.flyOffMode == 'stakeholder')
            this.dialogTitle = 'StakeHolder Search';
        else if (mode == "product")
            this.globalProdSearch.openGlobalProdSearch(true);
    }

    public closeDialog() {
        if (this.flyOffMode == "stakeholder")
            setTimeout(() => { this.setFocusAfterValidation('Stakeholder', 'HTML') });
        else if (this.flyOffMode == "product")
            setTimeout(() => { this.setFocusAfterValidation('product', 'HTML') });
        this.flyOffMode = "";
        this.tempFlyoffRow = null;
        this.entity.calledFrom = this.selectedMenuItem.menuItem.displayName = "";
    }

    public onClickflyoff(e) {
        this.tempFlyoffRow = e;
    }

    public ondblClickflyoff(e) {
        switch (this.flyOffMode) {
            case "stakeholder":
                this.searchModel.stakeHolderName = e.dataItem.name;
                this.searchModel.stakeHolderId = e.dataItem.stakeHolderId;
                this.searchModel.stakeHolderRoleId = e.dataItem.stakeHolderRoleId;
                break;
            case "product":
                this.searchModel.productId = e.dataItem.productId;
                this.searchModel.productTitle = e.dataItem.mpmNumber + ' - ' + e.dataItem.productTitle;
                this.updateProductLocalStorage(e);
                this.globalProdSearch.openGlobalProdSearch(false);
                break;
            default: break;
        }
        this.closeDialog();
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
            case "stakeholder":
                this.searchModel.stakeholderRoleId = this.searchModel.stakeHolderId = this.searchModel.stakeHolderName = null;
                break;
            case "product":
                this.searchModel.episodeNumber = this.searchModel.productTitle = this.searchModel.productId = null;
                break;
            default: break;
        }
    }

    private setTranscationIds() {
        this.entity.transactionIds = "";
        this.mySelection.forEach((value, index) => {
            this.entity.transactionIds += (value as Entity).transactionId + "~";
        });
        this.entity.transactionIds = this.entity.transactionIds == "" ? null : this.entity.transactionIds;
    }

    public onMultiselect(selectedItems) {
        this.mySelection = selectedItems;
        if (this.mySelection.length == 0 || this.mySelection && this.mySelection.length > 1 || (this.myIndex != null && (this.myIndex != this.mySelection[0].myIndex)))
            this.onReturn();
    }

    private getDetail() {
        if (this.mySelection.length == 1 && this.myIndex != this.mySelection[0].myIndex) {
            this.showDetailPanel();
            this.myIndex = this.mySelection[0].myIndex;
            this.customGridData = this.customGridResult = null;
            this.getGridSelectedRecord({ TransactionId: this.mySelection[0].transactionId });
        }
        else if (this.mySelection.length > 1 || (this.myIndex != null && (this.myIndex != this.mySelection[0].myIndex)))
            this.onReturn();
        else
            this.showDetailPanel();
    }

    private showDetailPanel() {
        this.ChangePanSizeToHalf();
        this.setTogglePanel(true, true, false);
        this.setGridScrollPosition();
    }

    public postSelectedRecord() {
        this.customGridResult = this.entity.processPymtDetailGridModel;
        this.entity = this.mySelection[0];
        this.customGridData = this.loadDataCustom(this.customGridResult);
    }

    public dataStateChangeCustom(state: DataStateChangeEvent): void {
        this.customGridState = state;
        this.customGridData = process(this.customGridResult, this.customGridState);
    }

    public resetFilterCustom(): void {
        this.customGridState.filter = undefined;
        this.customGridData = { data: this.customGridResult, total: this.customGridResult.length };
    }

    public onChangeMultiselect(value, source) {
        switch (source) {
            case "analyst":
                [this.searchModel.selectedAnalyst, this.searchModel.analyst] = this.prepareMultiselectValue(value);
                break;
            case "status":
                [this.searchModel.selectedStatus, this.searchModel.status] = this.prepareMultiselectValue(value);
                break;
            case "guild":
                [this.searchModel.selectedGuild, this.searchModel.guild] = this.prepareMultiselectValue(value);
                this.searchModel.guild = this.searchModel.guild ? ("~" + this.searchModel.guild) : null;
                break;
            case "r2MGroup":
                [this.searchModel.selectedR2MGroup, this.searchModel.r2MGroup] = this.prepareMultiselectValue(value);
                break;
            case "calcType":
                [this.searchModel.selectedCalcType, this.searchModel.calcType] = this.prepareMultiselectValue(value);
                break;
            case "reportGroup":
                [this.searchModel.selectedReportGroup, this.searchModel.reportGroup] = this.prepareMultiselectValue(value);
                break;
            default: break;
        }
    }

    public onMenuItemClicked(e) {
        this.entity.calledFrom = "";
        this.selectedMenuItem.menuItem.displayName = e.menuItem.displayName;
        this.selectedMenuItem.menuItem.isEnable = this.menuItems.length > 0 ? this.menuItems.find(i => i.displayName == this.selectedMenuItem.menuItem.displayName) ? this.menuItems.find(i => i.displayName == this.selectedMenuItem.menuItem.displayName).isEnable : false : false;
        if (this.selectedMenuItem.menuItem.isEnable && this.gridData) {
            this.dialogTitle = e.menuItem.displayName + " - Action Results List";
            switch (e.menuItem.displayName) {
                case "Hold":
                    if (this.mySelection && this.mySelection.length > 0) {
                        this.setTranscationIds();
                        this.entity.calledFrom = "Hold";
                    }
                    else
                        this.showMessage(UserMessages.SelectRowFromGrid);
                    break;
                case "Un-Hold":
                    if (this.mySelection && this.mySelection.length > 0) {
                        this.setTranscationIds();
                        this.entity.calledFrom = "Unhold";
                    }
                    else
                        this.showMessage(UserMessages.SelectRowFromGrid);
                    break;
                case "Re-Release":
                    if (this.mySelection.length == 0)
                        this.showMessage(UserMessages.okselectRecord);
                    else if (this.mySelection.length > 1)
                        this.showMessage("Please select only one row");
                    else {
                        this.entity.calledFrom = "Rerelease";
                        this.entity.transactionIds = this.mySelection[0].transactionId;
                    }
                    break;
                case "Detail":
                    if (this.mySelection.length == 0)
                        this.showMessage(UserMessages.okselectRecord);
                    else if (this.mySelection.length > 1)
                        this.showMessage("Please select only one row");
                    else
                        this.getDetail();
                    break;
                case "View":
                    var hgt = 800;
                    var wdt = 1000;
                    this.isLoading = true;
                    this.service.GetDatafromJSONFile("ClientConfiguration").subscribe(result => {
                        this.appsettingsData = result.json();
                        var winLeft = (screen.width - wdt) / 2;
                        var winTop = (screen.height - hgt) / 2;
                        window.open(this.getReportURL(), "rpt", 'dependent=yes, alwaysRaised=yes, height=' + hgt + ', location=no, menubar=no, resizable=yes, scrollbars=yes, titlebar=no, toolbar=no, width=' + wdt + ', top=' + winTop + ', left=' + winLeft)
                        this.isLoading = false;
                    }, errData => { this.isLoading = false; });
                    break;
                default:
                    break;
            }
        }
        this.selectedMenuItem.menuItem.displayName = "";
    }

    private getReportURL() {
        let reportURL = '';
        reportURL = this.appsettingsData.ssrsReportSetting.ssrsReportServerUrl + this.appsettingsData.ssrsReportSetting.ssrsFolderName + "%2fResiduals%2fPayment Report&rc:Parameters=Collapsed";
        reportURL = this.appendReportParameter(reportURL, "RP_Analyst", this.searchModel.analyst);
        reportURL = this.appendReportParameter(reportURL, "RP_Status", this.searchModel.status);
        reportURL = this.appendReportParameter(reportURL, "RP_Guild", this.searchModel.guild);
        reportURL = this.appendReportParameter(reportURL, "RP_R2MGrp", this.searchModel.r2MGroup);
        reportURL = this.appendReportParameter(reportURL, "RP_DT", this.searchModel.dateType);
        reportURL = this.appendReportParameter(reportURL, "RP_CType", this.searchModel.calcType);
        reportURL = this.appendReportParameter(reportURL, "RP_RptGrp", this.searchModel.reportGroup);
        reportURL = this.appendReportParameter(reportURL, "RP_DtFrom", this.searchModel.fromDate);
        reportURL = this.appendReportParameter(reportURL, "RP_DtTo", this.searchModel.toDate);
        reportURL = this.appendReportParameter(reportURL, "RP_GroupEpisode", this.searchModel.episodeNumber);
        reportURL = this.appendReportParameter(reportURL, "RP_CheckNumber", this.searchModel.checkNumber);
        reportURL = this.appendReportParameter(reportURL, "RP_PName", this.searchModel.productTitle ? this.searchModel.productTitle.split(" - ")[1] : '');
        reportURL = this.appendReportParameter(reportURL, "RP_Talent", this.searchModel.stakeholderName);
        reportURL = this.appendReportParameter(reportURL, "RP_AdjustmentsOnly", this.searchModel.adjustmentIndicator ? "1" : "0");
        return reportURL;
    }

    private appendReportParameter(reportURL, tag, value) {
        return (value != null && value != '') ? reportURL + '&' + tag + '=' + value : reportURL;
    }

    public onClickCancel() {
        this.entity.calledFrom = "";
        this.selectedMenuItem.menuItem.displayName = "";
    }

    public onClickClose() {
        this.entity.calledFrom = "";
        this.selectedMenuItem.menuItem.displayName = "";
        this.onClickSearch();
    }

    @HostListener('window:keydown', ['$event']) handleShortcutKey(evt) {
        if (evt.altKey) {
            if (!evt) evt = event;
            evt.preventDefault();
            if (this.selectedMenuItem.menuItem.displayName == "") {
                switch (evt.keyCode) {
                    case KeyCodes.H:
                        this.selectedMenuItem.menuItem.displayName = "Hold";
                        this.onMenuItemClicked(this.selectedMenuItem);
                        break;
                    case KeyCodes.U:
                        this.selectedMenuItem.menuItem.displayName = "Un-Hold";
                        this.onMenuItemClicked(this.selectedMenuItem);
                        break;
                    case KeyCodes.R:
                        this.selectedMenuItem.menuItem.displayName = "Re-Release";
                        this.onMenuItemClicked(this.selectedMenuItem);
                        break;
                    case KeyCodes.D:
                        this.selectedMenuItem.menuItem.displayName = "Detail";
                        this.onMenuItemClicked(this.selectedMenuItem);
                        break;
                    default:
                }
            }
        }
    }

    public processGridResultBeforeLoadData() {
        if (this.GridResult)
            this.GridResult.forEach((d) => {
                d.releaseDate = d.releaseDate ? new Date(this.datePipe.transform(d.releaseDate, Formats.DateFormat)) : d.releaseDate;
                d.createdDate = d.createdDate ? new Date(this.datePipe.transform(d.createdDate, Formats.DateFormat)) : d.createdDate;
                d.checkDate = d.checkDate ? new Date(this.datePipe.transform(d.checkDate, Formats.DateFormat)) : d.checkDate;
                d.periodEnding = d.periodEnding ? new Date(this.datePipe.transform(d.periodEnding, Formats.DateFormat)) : d.periodEnding;
                d.reportingDate = d.reportingDate ? new Date(this.datePipe.transform(d.reportingDate, Formats.DateFormat)) : d.reportingDate;
                d.completionDate = d.completionDate ? new Date(this.datePipe.transform(d.completionDate, Formats.DateFormat)) : d.completionDate;
                d.clearedDate = d.clearedDate ? new Date(this.datePipe.transform(d.clearedDate, Formats.DateFormat)) : d.clearedDate;
            });
    }  

    public preLoadGridData() {
        if (this.GridResult && this.maskInd === 'true') {
            this.GridResult.forEach(item => {
                item.talentSSN = this.maskTaxId(item.talentSSN);
                item.payeeSSN = this.maskTaxId(item.payeeSSN);
            });
        }
    }

    GridModel = [{ field: "seriesTitle", title: "Series / Title", width: 150, filterable: true },
    { field: "seasonTitle", title: "Season / Title", width: 200, filterable: true },
    { field: "productTitle", title: "Episode", width: 150, filterable: true },
    { field: "mpmNumber", title: "MPM Number", width: 120, filterable: true },
    { field: "guildName", title: "Guild", width: 70, filterable: true },
    { field: "pymtStatus", title: "Status", width: 120, filterable: true },
    { field: "talentSSN", title: "SSN", width: 100, filterable: true },
    { field: "talentName", title: "Talent", width: 150, filterable: true },
    { field: "payeeSSN", title: "FED ID", width: 100, filterable: true },
    { field: "legacyId", title: "Employee ID", width: 100, filterable: true },
    { field: "employeeType", title: "Type", width: 100, filterable: true },
    { field: "payeeName", title: "Payee", width: 170, filterable: true },
    { field: "grossAmount", title: "Amount", width: 85, filterable: true, alignment: 'text-right', format: "#,0.00;(#,0.00)", filter: 'numeric' },
    { field: "pensionableAmount", title: "Pensionable", width: 80, filterable: true, alignment: 'text-right', format: "#,0.00;(#,0.00)", filter: 'numeric' },
    { field: "adjustment", title: "Adjustment", width: 70, filterable: true },
    { field: "releaseDate", title: "Release", width: 80, filterable: true, filter: 'date', format: "{0:MM/dd/yyyy}" },
    { field: "createdDate", title: "Created", width: 80, filterable: true, filter: 'date', format: "{0:MM/dd/yyyy}" },
    { field: "checkNumber", title: "Check Number", width: 100, filterable: true, format: "{0:d}", filter: 'numeric' },
    { field: "checkDate", title: "Check Date", width: 80, filterable: true, filter: 'date', format: "{0:MM/dd/yyyy}" },
    { field: "periodEnding", title: "Period End", width: 80, filterable: true, filter: 'date', format: "{0:MM/dd/yyyy}" },
    { field: "reportingDate", title: "Reporting Date", width: 100, filterable: true, filter: 'date', format: "{0:MM/dd/yyyy}" },
    { field: "versionId", title: "Version", width: 50, filterable: true, format: "{0:d}", filter: 'numeric' },
    { field: "runNumber", title: "Run", width: 50, filterable: true, format: "{0:d}", filter: 'numeric' },
    { field: "rearrangedRunNumber", title: "Rearranged", width: 100, filterable: true },
    { field: "r2MGroup", title: "R2M", width: 80, filterable: true },
    { field: "excluded", title: "Excluded", width: 60, filterable: true },
    { field: "invoiceNumber", title: "Invoice Number", width: 120, filterable: true },   

    { field: "pensionCode", title: "Pension Code", width: 90, filterable: true },
    { field: "occupationCode", title: "Occupation Code", width: 100, filterable: true, format: "{0:d}", filter: 'numeric' },
    { field: "earningsCode", title: "Earnings Code", width: 90, filterable: true },
    { field: "sapCompCode", title: "SAP Comp Code", width: 100, filterable: true, format: "{0:d}", filter: 'numeric' },
    { field: "sapFormat", title: "SAP Format", width: 80, filterable: true },
    { field: "sapglAcct", title: "SAP GL Acct", width: 100, filterable: true },
    { field: "sapMarket", title: "SAP Market", width: 110, filterable: true },
    { field: "sapmpm", title: "SAP MPM", width: 100, filterable: true },
    { field: "sapTerritory", title: "SAP Territory", width: 80, filterable: true },
    { field: "sapIntlOrder", title: "SAP Intl Order", width: 90, filterable: true },
    { field: "vendorId", title: "SAP Vendor Id", width: 100, filterable: true },
    { field: "disbursementType", title: "Disbursement Type", width: 120, filterable: true },     
    { field: "disbMethod", title: "Disbursement Method", width: 120, filterable: true },
    { field: "completionDate", title: "Disbursement Completed Date", width: 80, filterable: true, filter: 'date', format: "{0:MM/dd/yyyy}" },
    { field: "clearedDate", title: "Disbursement Cleared Date", width: 80, filterable: true, filter: 'date', format: "{0:MM/dd/yyyy}" },    
    { field: "transactionId", title: "Transaction Id", width: 100, filterable: true, format: "{0:d}", filter: 'numeric' },];

    CustomGridModel = [{ field: "transactionId", title: "Payment Id", width: 80, filterable: true, format: "{0:d}", filter: 'numeric' },
    { field: "r2MGroupCode", title: "R2M Group", width: 80, filterable: true },
    { field: "r2MCode", title: "R2M", width: 80, filterable: true },
    { field: "obligationAmount", title: "Obligation", width: 80, filterable: true, alignment: 'text-right', format: "#,0.00;(#,0.00)", filter: 'numeric' },
    { field: "pensionAmount", title: "Pension", width: 80, filterable: true, alignment: 'text-right', format: "#,0.00;(#,0.00)", filter: 'numeric' },
    { field: "recoupedAmount", title: "Recoup", width: 80, filterable: true, alignment: 'text-right', format: "#,0.00;(#,0.00)", filter: 'numeric' },
    { field: "adjustmentsIndicator", title: "Adjustment", width: 80, filterable: true },
    { field: "minorWithholding", title: "Minor Withholding", width: 90, filterable: true },
    { field: "guildCode", title: "Guild Code", width: 80, filterable: true },
    { field: "taxedLocation", title: "Taxed Location", width: 90, filterable: true },
    { field: "grossAmount", title: "Gross Amount", width: 80, filterable: true, format: "{0:n2}", filter: 'numeric' },
    { field: "pensionableAmount", title: "Pensionable", width: 80, filterable: true, format: "{0:n2}", filter: 'numeric' },
    { field: "totalDeduction", title: "Total", width: 80, filterable: true, format: "{0:n2}", filter: 'numeric' },
    { field: "netAmount", title: "Net Amount", width: 80, filterable: true, format: "{0:n2}", filter: 'numeric' }];
}

class Entity {
    transactionId: number;
}

class AutoDataSource {
    analystList: Array<ItemData>;
    statusList: Array<ItemData>;
    guildList: Array<ItemData>;
    r2mGroupList: Array<ItemData>;
    calcTypeList: Array<ItemData>;
    reportGroupList: Array<ItemData>;
    dateTypeList: Array<{ itemValue: string, itemData: string }> =
    [{ itemValue: 'A', itemData: 'All' },
    { itemValue: 'R', itemData: 'Release Date' },
    { itemValue: 'C', itemData: 'Check Date' },
    { itemValue: 'P', itemData: 'Period End Date' },
    { itemValue: 'T', itemData: 'Reporting Date' }];
}