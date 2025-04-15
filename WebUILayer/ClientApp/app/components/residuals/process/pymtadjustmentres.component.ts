import { Component, ViewContainerRef, Router, Renderer2, DatePipe, ViewChild } from '../../angular.component';
import { BaseComponent, ItemData } from '../../common/base.component';
import { ParisDBService, AuthenticationService, AutocompleteService, GlobalProdSearch } from '../../../../providers/providers.component';
import { GlobalSettings } from '../../../config/global-settings';
import { ToastsManager, ToastOptions } from 'ng2-toastr/ng2-toastr';
import { DialogService } from "../../kendo.component";
import { UserMessages, ToasterType, Formats, ApiActionName } from '../../common/constants';
import { forkJoin } from 'rxjs/observable/forkJoin';

@Component({
    selector: 'pymtadjustmentres',
    templateUrl: './pymtadjustmentres.component.html',
    host: { '(window:resize)': 'onWindowResize($event)' }
})
export class PymtAdjustmentResComponent extends BaseComponent {
    public mySelection: any = [];
    public autoDataSource: AutoDataSource;
    public flyOffMode: string = '';
    private tempFlyoffRow: any;
    public guildUserDetail: any;
    public r2mList: any[] = new Array<ItemData>();
    public r2mGroupList: any[] = new Array<ItemData>();
    public selectedR2MGroupCode: string[] = [];
    public selectedR2MCode: string[] = [];
    public selectedR2MGroup: string[] = [];
    public selectedR2MGroupWithIndicator: string[] = [];
    public selectedR2M: string[] = [];
    public rowCount: number = 8;
    public amount: number[] = [];
    public percent: number[] = [];
    public openPrint: boolean = false;
    public adjustmentId: string = "";
    private detailResult: any;
    public dialogTitle: string = '';
    public amtFieldsIds = [9];
    @ViewChild("runNum") runNum: any;
    @ViewChild("versionId") versionId: any;
    @ViewChild("runNumber") runNumber: any;

    constructor(public _router: Router, public aservice: AuthenticationService, public _message: DialogService, public toastr: ToastsManager, public vcr: ViewContainerRef, public toastrOptions: ToastOptions, private globalSettings: GlobalSettings, public service: ParisDBService, private autoservice: AutocompleteService, private renderer: Renderer2, private globalProdSearch: GlobalProdSearch) {
        super(_router, aservice, _message, toastr, vcr, toastrOptions, service);
        this.isLoading = true;
        this.entity = new Entity();
        this.searchModel = [];
        this.config.selectable.mode = "multiple";
        this.config.selectable.checkboxOnly = false;
        this.globalProdSearch.singleClickRowSelected.subscribe(row => {
            this.tempFlyoffRow = { dataItem: row };
            this.onFlyOffOk();
        });
        this.globalProdSearch.doubleClickRowSelected.subscribe(row => {
            this.ondblClickflyoff(row);
        });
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
        this.config.height = this.setGridViewHeight(50);
    }

    public toggleAdvanceSearch() {
        this.SetSpliterHeight(this.windowCurrentHeight);
        if (this.togglePanel.showAdvancedSearch)
            this.runNum.numericInput.nativeElement.setAttribute('maxlength', 6);
    }

    private fillAutocomplete() {
        this.autoDataSource = new AutoDataSource();
        forkJoin([this.autoservice.GetListItemData({}, ApiActionName.GetPaymentStatusList),
        this.autoservice.GetListItemData({}, ApiActionName.GetTVGuildList),
        this.autoservice.GetListItemData({}, ApiActionName.GetTVR2MGroupList),
        this.autoservice.GetListItemData({}, ApiActionName.GetTVReportGroupList),
        this.autoservice.GetListItemData({ ItemData: "RES_PYMT_ADJ_RSN", ItemValue: 4 }, ApiActionName.GetMarketSystemCodeDescriptionList),
        this.autoservice.GetListItemData({}, ApiActionName.GetTVR2MList),
        this.service.GetData({}, "SharedServices", "GetGuildUserDetail")]).subscribe(results => {
            this.autoDataSource.statusList = results[0].json();
            this.autoDataSource.guildList = results[1].json();
            this.autoDataSource.r2mGroupList = results[2].json();
            this.autoDataSource.reportGroupList = results[3].json();
            this.autoDataSource.reasonList = results[4].json();
            this.autoDataSource.r2mList = results[5].json();
            if (results[5].json()) {
                for (var rowIndex = 0; rowIndex < this.rowCount; rowIndex++) {
                    this.r2mList[rowIndex] = results[5].json();
                }
            }
            this.guildUserDetail = results[6].json().entity;
            this.onChangeDateType(this.getItemFromContainer(this.autoDataSource.dateTypeList, 'A'));
            this.isLoading = false;
        }, errData => { this.isLoading = false });
    }

    public onClickSearch() {
        this.mySelection = [];
        if (this.validateSearch()) {
            this.onReturn();
            this.getGridData(this.searchModel);
        }
    }

    public processGridResultBeforeLoadData() {
        var datePipe = new DatePipe('en-US');
        this.GridResult.forEach((d) => {
            if (d.revisedDate != null)
                d.revisedDate = new Date(datePipe.transform(d.revisedDate, Formats.DateFormat));
            if (d.createdDate != null)
                d.createdDate = new Date(datePipe.transform(d.createdDate, Formats.DateFormat));
            if (d.reportingDate != null)
                d.reportingDate = new Date(datePipe.transform(d.reportingDate, Formats.DateFormat));
            if (d.periodEnding != null)
                d.periodEnding = new Date(datePipe.transform(d.periodEnding, Formats.DateFormat));
        });
    }

    private validateSearch() {
        if (!this.validateDate(this.searchModel.fromDateFormatted)) {
            if (this.searchModel.fromDateFormatted == Formats.DatePlaceHolder)
                this.onChangeFromDate(null);
            else {
                this.showMessage("Invalid From Date").subscribe(result => {
                    this.setFocusAfterValidation("fromDate");
                });
                return false;
            }
        }
        if (!this.validateDate(this.searchModel.toDateFormatted)) {
            if (this.searchModel.toDateFormatted == Formats.DatePlaceHolder)
                this.onChangeToDate(null);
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
        if (!this.numberRangeValidationWithFocus(this.searchModel.runNumber, 1, 999999999, 'Run Number should range only between 1 and 999999999', "runNum"))
            return false;
        if (!this.numberRangeValidationWithFocus(this.searchModel.versionId, 1, 999999999, 'Version should range only between 1 and 999999999', "version"))
            return false;
        return true;
    }

    public preLoadGridData() {
        this.GridResult.forEach((d) => {
            if (d.createdDate != null) {
                d.createdDate = d.createdDate.replace('-', '/');
                d.createdDate = d.createdDate.split(" ")[0];
            }
            if (d.periodEnding != null) {
                d.periodEnding = d.periodEnding.replace('-', '/');
                d.periodEnding = d.periodEnding.split(" ")[0];
            }
        });
    }

    public onChangeDateType(value) {
        this.searchModel.dateTypeValue = value.itemValue;
        this.searchModel.selectedDateType = value;
    }

    public onChangeFromDate(value) {
        this.searchModel.fromDate = value;
        this.searchModel.fromDateFormatted = value ? this.ConvertToStringDateFormatFullLength(value) : null;
    }

    public onChangeToDate(value) {
        this.searchModel.toDate = value;
        this.searchModel.toDateFormatted = value ? this.ConvertToStringDateFormatFullLength(value) : null;
    }

    public onClearFromDate() {
        this.searchModel.fromDate = this.searchModel.fromDateFormatted = null;
    }

    public onClearToDate() {
        this.searchModel.toDate = this.searchModel.toDateFormatted = null;
    }

    public onChangeMultiselect(value, source) {
        switch (source) {
            case "Reason":
                [this.searchModel.selectedReason, this.searchModel.reasonString] = this.prepareMultiselectValue(value);
                break;
            case "Status":
                [this.searchModel.selectedStatus, this.searchModel.statusString] = this.prepareMultiselectValue(value);
                break;
            case "Guild":
                [this.searchModel.selectedGuild, this.searchModel.guildString] = this.prepareMultiselectValue(value);
                break;
            case "R2MGrp":
                [this.searchModel.selectedR2MGroup, this.searchModel.r2MString] = this.prepareMultiselectValue(value);
                break;
            case "ReportGrp":
                [this.searchModel.selectedreportGroup, this.searchModel.reportGroupString] = this.prepareMultiselectValue(value);
                break;
            default: break;
        }
    }

    public onMultiselect(selectedItems) {
        this.mySelection = selectedItems;
        if (this.mySelection.length == 0 || this.mySelection && this.mySelection.length > 1)
            this.onReturn();
    }

    public onChangeReasonDetail(value) {
        this.entity.processPymtAdjustmentsDetailEntity.selectedReasonDetail = this.getItemData(this.autoDataSource.reasonList, value, null);
        this.entity.processPymtAdjustmentsDetailEntity.reasonCode = value;
        if (this.entity.processPymtAdjustmentsDetailEntity.selectedReasonDetail == "Late Payment") {
            if (this.mode == UserMessages.PageModeAdd)
                this.onChangePeriodEndDate(this.ConvertToDateFormat(this.entity.defaultPeriodEndDateFormatted));
            this.entity.processPymtAdjustmentsDetailEntity.disableCreatePymtInd = false;
            this.entity.processPymtAdjustmentsDetailEntity.disableApplyTowardsPensionInd = true;
            this.entity.processPymtAdjustmentsDetailEntity.disableincludeinPaidITDInd = true;
            this.entity.processPymtAdjustmentsDetailEntity.disableNoTax = false;
            this.entity.processPymtAdjustmentsDetailEntity.NoTaxInd = true;
        }
        else {
            this.entity.processPymtAdjustmentsDetailEntity.disableCreatePymtInd = false;
            this.entity.processPymtAdjustmentsDetailEntity.disableApplyTowardsPensionInd = false;
            this.entity.processPymtAdjustmentsDetailEntity.disableincludeinPaidITDInd = false;
            this.entity.processPymtAdjustmentsDetailEntity.disableNoTax = true;
            this.entity.processPymtAdjustmentsDetailEntity.NoTaxInd = false;
        }
        if (this.entity.processPymtAdjustmentsDetailEntity.selectedReasonDetail == "Claim" || this.entity.processPymtAdjustmentsDetailEntity.selectedReasonDetail == "Audit Settlement") {
            this.entity.processPymtAdjustmentsDetailEntity.disableExtCaseNoInd = false;
        }
        else {
            this.entity.processPymtAdjustmentsDetailEntity.disableExtCaseNoInd = true;
            this.entity.processPymtAdjustmentsDetailEntity.extCaseNo = null;
        }

    }

    public onChangeContractDetail(value) {
        this.entity.processPymtAdjustmentsDetailEntity.selectedContractDetail = this.getItemData(this.autoDataSource.contractList, value, null);
        this.entity.processPymtAdjustmentsDetailEntity.contractVersionId = value;
        if (this.mode == UserMessages.PageModeAdd) {
            this.entity.processPymtAdjustmentsDetailEntity.selectedTalentDetail = this.entity.processPymtAdjustmentsDetailEntity.talentMfmId = null;
            this.onChangePayeeDetail(null);
            this.isLoading = true;
            forkJoin(this.autoservice.GetListItemData({ itemValue: this.entity.processPymtAdjustmentsDetailEntity.productIdDetail, itemData: this.entity.processPymtAdjustmentsDetailEntity.contractVersionId }, ApiActionName.GetTalentList),
                this.autoservice.GetListItemData({ itemData: this.entity.processPymtAdjustmentsDetailEntity.contractVersionId }, ApiActionName.GetTVR2MGroupListWithIndicator)).subscribe(results => {
                    this.autoDataSource.talentList = [];
                    this.autoDataSource.talentList = results[0].json();
                    this.autoDataSource.talentList.unshift({ itemData: "Select One " + '(' + this.autoDataSource.talentList.length + " Options(s)" + ')', itemValue: null });
                    this.entity.processPymtAdjustmentsDetailEntity.selectedTalentDetail = this.getFirstItemDataFromContainer(this.autoDataSource.talentList);
                    this.entity.processPymtAdjustmentsDetailEntity.talentMfmId = this.getFirstItemValueFromContainer(this.autoDataSource.talentList);
                    this.autoDataSource.payeeList.unshift({ itemData: "No Payee Setup", itemValue: null });
                    this.entity.processPymtAdjustmentsDetailEntity.selectedPayee = this.getFirstItemDataFromContainer(this.autoDataSource.payeeList);
                    this.entity.processPymtAdjustmentsDetailEntity.payeeId = this.getFirstItemValueFromContainer(this.autoDataSource.payeeList);
                    if (results[1].json()) {
                        for (var rowIndex = 0; rowIndex < this.rowCount; rowIndex++) {
                            this.r2mGroupList[rowIndex] = results[1].json();
                        }
                    }
                    this.isLoading = false;
                }, errData => { this.isLoading = false });
        }
    }

    public onChangeTalentDetail(value) {
        this.entity.processPymtAdjustmentsDetailEntity.selectedTalentDetail = this.getItemData(this.autoDataSource.talentList, value, null);
        this.entity.processPymtAdjustmentsDetailEntity.talentMfmId = value;
        this.entity.processPymtAdjustmentsDetailEntity.hdnNoPensionInd = (this.entity.processPymtAdjustmentsDetailEntity.selectedTalentDetail && this.entity.processPymtAdjustmentsDetailEntity.selectedTalentDetail.indexOf("No Pension")) > 0 ? "Yes" : "No";
        this.entity.processPymtAdjustmentsDetailEntity.selectedPayee = this.entity.processPymtAdjustmentsDetailEntity.payeeId = null;
        this.isLoading = true;
        this.autoservice.GetListItemData({ itemValue: this.entity.processPymtAdjustmentsDetailEntity.productIdDetail, itemData: this.entity.processPymtAdjustmentsDetailEntity.talentMfmId }, ApiActionName.GetTalentPayeeAdjustmentsList).subscribe(result => {
            this.autoDataSource.payeeList = [];
            this.autoDataSource.payeeList = result.json();
            if (!value) {
                this.autoDataSource.payeeList.unshift({ itemData: "No Payee Setup", itemValue: null });
                this.entity.processPymtAdjustmentsDetailEntity.selectedPayee = this.getFirstItemDataFromContainer(this.autoDataSource.payeeList);
                this.entity.processPymtAdjustmentsDetailEntity.payeeId = this.getFirstItemValueFromContainer(this.autoDataSource.payeeList);
            }
            else {
                if (this.autoDataSource.payeeList.length == 1) {
                    this.onChangePayeeDetail(this.getFirstItemValueFromContainer(this.autoDataSource.payeeList));
                    this.autoDataSource.payeeList.unshift({ itemData: "Select One " + '(' + this.autoDataSource.payeeList.length + " Options(s)" + ')', itemValue: null });
                }
                else {
                    this.autoDataSource.payeeList.unshift({ itemData: "Select One " + '(' + this.autoDataSource.payeeList.length + " Options(s)" + ')', itemValue: null });
                    this.entity.processPymtAdjustmentsDetailEntity.selectedPayee = this.getFirstItemDataFromContainer(this.autoDataSource.payeeList);
                    this.entity.processPymtAdjustmentsDetailEntity.payeeId = this.getFirstItemValueFromContainer(this.autoDataSource.payeeList);
                }
            }
            this.isLoading = false;
        }, errData => { this.isLoading = false; });
    }

    public onChangePayeeDetail(value) {
        this.entity.processPymtAdjustmentsDetailEntity.selectedPayee = this.getItemData(this.autoDataSource.payeeList, value, null);
        this.entity.processPymtAdjustmentsDetailEntity.payeeId = value;
    }

    public onChangePeriodEndDate(value) {
        this.entity.processPymtAdjustmentsDetailEntity.periodEndDate = value;
        this.entity.processPymtAdjustmentsDetailEntity.periodEndDateFormatted = value ? this.ConvertToStringDateFormatFullLength(value) : null;
        this.entity.processPymtAdjustmentsDetailEntity.dayId = value ? this.convertDateToYYYYMMDDFormat(value) : null;
    }

    public onChangeReportDate(value) {
        this.entity.processPymtAdjustmentsDetailEntity.reportDate = value;
        this.entity.processPymtAdjustmentsDetailEntity.reportDateFormatted = value ? this.ConvertToStringDateFormatFullLength(value) : null;
    }

    public onClearReportDate() {
        this.entity.processPymtAdjustmentsDetailEntity.reportDate = this.entity.processPymtAdjustmentsDetailEntity.reportDateFormatted = null;
    }

    public onClearPeriodEndDate() {
        this.entity.processPymtAdjustmentsDetailEntity.periodEndDate = this.entity.processPymtAdjustmentsDetailEntity.periodEndDateFormatted = null;
    }

    public onClickReset() {
        this.onClickResetSearch(this.globalSettings, this.renderer);
        this.searchModel = {};
        this.onChangeDateType(this.getItemFromContainer(this.autoDataSource.dateTypeList, 'A'));
        this.gridData = null;
        this.GridResult = null;
    }

    public closeChild() {
        this.close();
        if (this.selectedRow)
            this.onSelectGridRow(this.selectedRow);
    }

    public disableSave(): boolean {
        let extCaseNoHasVal: boolean = true;
        if (!this.entity.processPymtAdjustmentsDetailEntity.extCaseNo && !this.entity.processPymtAdjustmentsDetailEntity.disableExtCaseNoInd) {
            extCaseNoHasVal = false
        }
        if (this.entity.processPymtAdjustmentsDetailEntity.allInCast == true) {
            if (!extCaseNoHasVal || !this.entity.processPymtAdjustmentsDetailEntity.selectedReasonDetail || !this.entity.processPymtAdjustmentsDetailEntity.contractVersionId || (this.mode == 'Add' && (!this.entity.processPymtAdjustmentsDetailEntity.episodeNumber && !this.entity.processPymtAdjustmentsDetailEntity.productTitleDetail)))
                return true;
            else
                return false;
        }
        else {
            if (!extCaseNoHasVal || !this.entity.processPymtAdjustmentsDetailEntity.selectedReasonDetail || !this.entity.processPymtAdjustmentsDetailEntity.contractVersionId || !this.entity.processPymtAdjustmentsDetailEntity.talentMfmId || !this.entity.processPymtAdjustmentsDetailEntity.payeeId || (this.mode == 'Add' && (!this.entity.processPymtAdjustmentsDetailEntity.episodeNumber && !this.entity.processPymtAdjustmentsDetailEntity.productTitleDetail)))
                return true;
            else
                return false;
        }

    }

    public onClickSave() {
        if (this.validateFields()) {
            this.verifyR2MGroup();
            if (this.mode == UserMessages.PageModeEdit) {
                this.entity.processPymtAdjustmentsDetailEntity.adjustmentId = this.adjustmentId;
                this.entity.processPymtAdjustmentsDetailEntity.productIdDetail = this.entity.processPymtAdjustmentsDetailEntity.productId;
            }
            this.onClickSaveRecord(this.entity);
        }
    }

    public postInsertUpdateGrid() {
        this.selectedRow = null;
        this.onReturn();
        this.mySelection = [];
        this.getGridData(this.searchModel);
    }

    public postonDeleteGridRow() {
        this.mySelection = [];
        this.getGridData(this.searchModel);
    }

    private verifyR2MGroup() {    
        this.service.SearchDataForDetail({ minRowsString: this.entity.processPymtAdjustmentsDetailEntity.minRowsString, mode: "GroupVerification" }, this.controllerName).subscribe(result =>
        {            
        },function (error) {});
    }

    public onClickRelease() {
        if (this.mySelection.length < 1)
            this.showMessage(UserMessages.SelectRowFromGrid);
        else {
            this.entity.adjustmentIds = "~";
            this.mySelection.forEach((value, index) => {
                this.entity.adjustmentIds += value.adjustmentId + "~";
            });
            this.entity.adjustmentIds = this.entity.adjustmentIds == "~" ? null : this.entity.adjustmentIds;
            this.entity.calledFrom = "AdjRelease";
            this.dialogTitle = "Adjustment Release - Action Results List";
        }
    }

    public onClickPrint() {
        if (!this.selectedRow)
            this.showMessage("Please select a row");
        else this.openPrint = true;
    }

    public onClickDelete() {
        this.mode = UserMessages.PageModeDelete;
        if (this.mySelection.length == 0)
            this.showMessage(UserMessages.SelectRowFromGrid, UserMessages.showMessageTitle);
        else if (this.mySelection.length == 1) {
            this.selectedRow = {};
            this.selectedRow.dataItem = this.mySelection[0];
            this.showConfirmation('Are you sure you want to delete the Pymt Adjustment(s)?').subscribe(result => {
                this.confirmResult = result;
                if (this.confirmResult.value) {
                    this.verifyR2MGroup();
                    this.entity.processPymtAdjustmentsDetailEntity.adjustmentId = this.mySelection[0].adjustmentId;
                    this.isLoading = true;
                    this.service.DeleteByEntity(this.entity, this.controllerName).subscribe(result => {
                        this.message = result.json();
                        if (this.message.status) {
                            this.showToastrMessage(this.message.lastUserMessage, '', ToasterType.Success);
                            this.postonDeleteGridRow();
                        }
                        else
                            this.showMessage(this.message.lastUserMessage, UserMessages.showMessageTitle, this.message.userMessages);
                        this.isLoading = false;
                    },
                        function (error) { this.isLoading = false; });
                }
            });
        }
        else
            this.showMessage("Please select only one record to Delete");
    }

    public openFlyoffSearch(mode) {
        this.flyOffMode = mode;
        this.dialogTitle = this.flyOffMode == 'Stakeholder' ? "StakeHolder Search" : "Product Search";
        if (mode == "product" || mode == "productDetail")
            this.globalProdSearch.openGlobalProdSearch(true);
    }

    public closeSearch(mode) {
        switch (this.flyOffMode) {
            case "Stakeholder":
                setTimeout(() => { this.setFocusAfterValidation('stakeholder', 'HTML') });
                break;
            case "product":
                setTimeout(() => { this.setFocusAfterValidation('product', 'HTML') });
                break;
            case "productDetail":
                setTimeout(() => { this.setFocusAfterValidation('productDetail', 'HTML') });
                break;
            default: break;
        }
        this.entity.calledFrom = this.flyOffMode = "";
        this.tempFlyoffRow = null;
        this.openPrint = false;
        if (mode == "productDetail")
            this.getContractList();
    }

    private getContractList() {
        this.isLoading = true;
        this.autoDataSource.contractList = [];
        this.autoDataSource.talentList = [];
        this.autoDataSource.payeeList = [];
        this.autoDataSource.talentList.unshift({ itemData: "Select One (0 Options(s)" + ')', itemValue: null });
        this.entity.processPymtAdjustmentsDetailEntity.selectedTalentDetail = this.getFirstItemDataFromContainer(this.autoDataSource.talentList);
        this.entity.processPymtAdjustmentsDetailEntity.talentMfmId = this.getFirstItemValueFromContainer(this.autoDataSource.talentList);
        this.autoDataSource.payeeList.unshift({ itemData: "Select One (0 Options(s)" + ')', itemValue: null });
        this.entity.processPymtAdjustmentsDetailEntity.selectedPayee = this.getFirstItemDataFromContainer(this.autoDataSource.payeeList);
        this.entity.processPymtAdjustmentsDetailEntity.payeeId = this.getFirstItemValueFromContainer(this.autoDataSource.payeeList);
        this.onChangePayeeDetail(null);
        this.autoservice.GetListItemData({ itemValue: "show_all_contracts", itemData: this.entity.processPymtAdjustmentsDetailEntity.productIdDetail }, ApiActionName.GetTalentDetailContractList).subscribe(result => {
            this.autoDataSource.contractList = result.json();
            this.autoDataSource.contractList.unshift({ itemData: "Select One " + '(' + this.autoDataSource.contractList.length + " Options(s)" + ')', itemValue: null });
            this.entity.processPymtAdjustmentsDetailEntity.selectedContractDetail = this.getFirstItemDataFromContainer(this.autoDataSource.contractList);
            this.entity.processPymtAdjustmentsDetailEntity.contractVersionId = this.getFirstItemValueFromContainer(this.autoDataSource.contractList);
            this.isLoading = false;
        }, errData => { this.isLoading = false; });
    }

    public onBlurProductNumber() {
        if (this.entity.processPymtAdjustmentsDetailEntity.episodeNumber) {
            this.isLoading = true;
            this.service.GetData({ pictureNumber: this.entity.processPymtAdjustmentsDetailEntity.episodeNumber }, "SharedServices", "GetProductInfo").subscribe(result => {
                if (result.json().entity) {
                    this.entity.processPymtAdjustmentsDetailEntity.productIdDetail = result.json().entity.productId;
                    this.getContractList();
                    if ((this.mode == UserMessages.PageModeAdd) && (this.entity.processPymtAdjustmentsDetailEntity.hiddenProductNumber != this.entity.processPymtAdjustmentsDetailEntity.episodeNumber) || (this.entity.processPymtAdjustmentsDetailEntity.hiddenProductId != this.entity.processPymtAdjustmentsDetailEntity.productIdDetail)) {
                        this.isLoading = true;
                        this.service.SearchDataForDetail({ productId: this.entity.processPymtAdjustmentsDetailEntity.productIdDetail, mode: "GetPeriodEnd" }, this.controllerName).subscribe(result => {
                            if (result.json().message.status) {
                                this.entity.processPymtAdjustmentsDetailEntity.defaultPeriodEndDateFormatted = result.json().entity.defaultPeriodEndDateFormatted;
                                this.onChangePeriodEndDate(this.ConvertToDateFormat(this.entity.processPymtAdjustmentsDetailEntity.defaultPeriodEndDateFormatted));
                            }
                            else
                                this.showMessage(result.json().message.lastUserMessage, UserMessages.showMessageTitle, result.json().message.userMessages);
                            this.isLoading = false;
                        },
                            function (error) { this.isLoading = false; });
                    }
                    else this.isLoading = false;
                }
                else {
                    this.entity.processPymtAdjustmentsDetailEntity.productIdDetail = null;
                    this.entity.processPymtAdjustmentsDetailEntity.selectedContractDetail = this.getFirstItemDataFromContainer(this.autoDataSource.contractList);
                    this.entity.processPymtAdjustmentsDetailEntity.contractVersionId = this.getFirstItemValueFromContainer(this.autoDataSource.contractList);
                    this.isLoading = false;
                }
            }, function (error) { this.isLoading = false; });
        }
    }

    public onClickflyoff(e) {
        this.tempFlyoffRow = e;
    }

    public ondblClickflyoff(e) {
        switch (this.flyOffMode) {
            case "Stakeholder":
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
            case "productDetail":
                this.entity.processPymtAdjustmentsDetailEntity.productIdDetail = e.dataItem.productId;
                this.entity.processPymtAdjustmentsDetailEntity.productTitleDetail = e.dataItem.mpmNumber + ' - ' + e.dataItem.productTitle;
                this.entity.processPymtAdjustmentsDetailEntity.hiddenProductId = this.entity.processPymtAdjustmentsDetailEntity.productIdDetail;
                this.entity.processPymtAdjustmentsDetailEntity.hiddenProductNumber = this.entity.processPymtAdjustmentsDetailEntity.episodeNumber;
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
                break;
            case "productDetail":
                this.entity.processPymtAdjustmentsDetailEntity.productIdDetail = null;
                this.entity.processPymtAdjustmentsDetailEntity.productTitleDetail = null;
                this.entity.processPymtAdjustmentsDetailEntity.episodeNumber = null;
                break;
            default: break;
        }
    }

    public onSelectGridRow(e) {
        this.ChangePanSizeToHalf();
        this.setDataItem(e);
        this.postonSelectGridRow(e);
    }

    public setDataItem(e) {
        this.selectedRow = e;
        this.entity = e.dataItem;
        this.entity.processPymtAdjustmentsDetailEntity = new ProcessPymtAdjustmentsDetailEntity();
        this.setTogglePanel(true, true, false);
        this.setGridScrollPosition();
    }

    public postonSelectGridRow(e) {
        this.isLoading = true;
        this.adjustmentId = this.entity.adjustmentId;
        this.service.SearchDataForDetail({ adjustmentId: e.dataItem.adjustmentId, mode: "Detail" }, this.controllerName).subscribe(result => {
            if (result.json().message.status)
                this.detailResult = result.json().entity.processPymtAdjustmentsDetailList;
            else
                this.showMessage(result.json().message.lastUserMessage, UserMessages.showMessageTitle, result.json().message.userMessages);
            this.postSelectedRecord();
        },
            function (error) { this.isLoading = false; });
    }

    public postonDoubleClickGridRow(e) {
        this.postonSelectGridRow(e);
    }

    public postSelectedRecord() {
        this.entity.processPymtAdjustmentsDetailEntity = this.detailResult[0];
        forkJoin([this.autoservice.GetListItemData({ itemValue: "show_all_contracts", itemData: this.entity.processPymtAdjustmentsDetailEntity.productId }, ApiActionName.GetTalentDetailContractList),
        this.autoservice.GetListItemData({ itemValue: this.entity.processPymtAdjustmentsDetailEntity.productId, itemData: this.entity.processPymtAdjustmentsDetailEntity.contractVersionId }, ApiActionName.GetTalentList),
        this.autoservice.GetListItemData({ itemValue: this.entity.processPymtAdjustmentsDetailEntity.productId, itemData: this.entity.processPymtAdjustmentsDetailEntity.talentMfmId }, ApiActionName.GetTalentPayeeAdjustmentsList),
        this.autoservice.GetListItemData({ itemData: this.entity.processPymtAdjustmentsDetailEntity.contractVersionId }, ApiActionName.GetTVR2MGroupListWithIndicator),
        ]).subscribe(results => {
            this.autoDataSource.contractList = results[0].json();
            this.autoDataSource.talentList = results[1].json();
            this.autoDataSource.payeeList = results[2].json();
            if (results[3].json()) {
                for (var rowIndex = 0; rowIndex < this.rowCount; rowIndex++) {
                    this.r2mGroupList[rowIndex] = results[3].json();
                    this.r2mList[rowIndex] = this.autoDataSource.r2mList;
                }
            }
            this.setLocalVariables();
        }, errData => { this.isLoading = false });
    }

    private setLocalVariables() {
        this.selectedR2MGroup = [];
        this.selectedR2M = [];
        this.selectedR2MGroupCode = [];
        this.selectedR2MCode = [];
        this.amount = [];
        this.percent = [];
        for (var rowIndex = 0; rowIndex < this.detailResult.length; rowIndex++) {
            this.selectedR2MGroupWithIndicator[rowIndex] = this.r2mGroupList[rowIndex] && this.r2mGroupList[rowIndex].length > 0 ? (this.r2mGroupList[rowIndex].find(i => i.sort.split("-")[1] == this.detailResult[rowIndex].r2MGroupCode) != null ? this.r2mGroupList[rowIndex].find(i => i.sort.split("-")[1] == this.detailResult[rowIndex].r2MGroupCode).sort : null) : null;
            this.selectedR2MGroup[rowIndex] = this.getItemData(this.r2mGroupList[rowIndex], this.detailResult[rowIndex].r2MGroupCode, null);
            this.selectedR2M[rowIndex] = this.getItemData(this.r2mList[rowIndex], this.detailResult[rowIndex].r2MCode, null);
            this.selectedR2MGroupCode[rowIndex] = this.detailResult[rowIndex].r2MGroupCode;
            this.selectedR2MCode[rowIndex] = this.detailResult[rowIndex].r2MCode;
            this.amount[rowIndex] = this.detailResult[rowIndex].adjustmentAmount;
            this.percent[rowIndex] = this.detailResult[rowIndex].adjustmentPercent;
        }
        this.entity.processPymtAdjustmentsDetailEntity.selectedReasonDetail = this.getItemData(this.autoDataSource.reasonList, this.entity.processPymtAdjustmentsDetailEntity.reasonCode, null);
        this.entity.processPymtAdjustmentsDetailEntity.selectedContractDetail = this.getItemData(this.autoDataSource.contractList, this.entity.processPymtAdjustmentsDetailEntity.contractVersionId, null);
        this.entity.processPymtAdjustmentsDetailEntity.selectedTalentDetail = this.getItemData(this.autoDataSource.talentList, this.entity.processPymtAdjustmentsDetailEntity.talentMfmId, null);
        this.entity.processPymtAdjustmentsDetailEntity.selectedPayee = this.getItemData(this.autoDataSource.payeeList, this.entity.processPymtAdjustmentsDetailEntity.payeeId, null);
        this.onChangePeriodEndDate(this.ConvertToDateFormat(this.entity.processPymtAdjustmentsDetailEntity.periodEndDateFormatted));
        this.onChangeReportDate(this.ConvertToDateFormat(this.entity.processPymtAdjustmentsDetailEntity.reportDateFormatted));
        this.entity.processPymtAdjustmentsDetailEntity.disableNoTax = true;
        this.entity.processPymtAdjustmentsDetailEntity.noTaxInd = false;
        this.entity.processPymtAdjustmentsDetailEntity.disableAllInCast = true;
        if (this.entity.processPymtAdjustmentsDetailEntity.selectedReasonDetail == "Claim" || this.entity.processPymtAdjustmentsDetailEntity.selectedReasonDetail == "Audit Settlement") {
            this.entity.processPymtAdjustmentsDetailEntity.disableExtCaseNoInd = false;
        }
        else {
            this.entity.processPymtAdjustmentsDetailEntity.disableExtCaseNoInd = true;
            this.entity.processPymtAdjustmentsDetailEntity.extCaseNo = null;
        }
        this.isLoading = false;
    }

    public onChangeR2mGroupDetail(rowIndex, value) {
        this.selectedR2MGroupWithIndicator[rowIndex] = this.r2mGroupList[rowIndex] && this.r2mGroupList[rowIndex].length > 0 ? (this.r2mGroupList[rowIndex].find(i => i.sort.split("-")[1] == value) != null ? this.r2mGroupList[rowIndex].find(i => i.sort.split("-")[1] == value).sort : null) : null;
        this.selectedR2MGroup[rowIndex] = this.getItemData(this.r2mGroupList[rowIndex], value, null);
        this.selectedR2MGroupCode[rowIndex] = value;
        this.selectedR2MCode[rowIndex] = null;
        this.selectedR2M[rowIndex] = null;
        this.isLoading = true;
        this.autoservice.GetListItemData({ itemData: this.selectedR2MGroupCode[rowIndex] }, ApiActionName.GetTVR2MList).subscribe(result => {
            this.r2mList[rowIndex] = result.json();
            this.isLoading = false;
        }, errData => { this.isLoading = false });
    }

    public onChangeR2mDetail(rowIndex, value) {
        this.selectedR2M[rowIndex] = this.getItemData(this.r2mList[rowIndex], value, null);
        this.selectedR2MCode[rowIndex] = value;
    }

    public validateFields() {
        if (this.mode == UserMessages.PageModeAdd) {
            if (this.entity.processPymtAdjustmentsDetailEntity.episodeNumber == null && this.entity.processPymtAdjustmentsDetailEntity.productTitleDetail == null) {
                this.showMessage("Please enter a valid Pict. Nbr (or) select a product.")
                return;
            }
        }
        if (this.mode == UserMessages.PageModeEdit) {
            if (this.entity.processPymtAdjustmentsDetailEntity.episodeNumber == null && this.entity.processPymtAdjustmentsDetailEntity.productTitle == null) {
                this.showMessage("Please enter a valid Pict. Nbr (or) select a product.").subscribe(result => {
                    this.setFocusAfterValidation("episodeNum");
                });
                return;
            }
        }
        if (this.entity.processPymtAdjustmentsDetailEntity.runNumber == null && this.entity.processPymtAdjustmentsDetailEntity.reportDate == null && this.entity.processPymtAdjustmentsDetailEntity.periodEndDate == null) {
            this.showMessage("Please enter Period End Date or Run Number or Reporting Date").subscribe(result => {
                this.setFocusAfterValidation("periodEnd");
            });
            return;
        }
        if (this.entity.processPymtAdjustmentsDetailEntity.reportDate == null && this.entity.processPymtAdjustmentsDetailEntity.periodEndDate == null) {
            this.showMessage("Please enter Period End Date or Reporting Date").subscribe(result => {
                this.setFocusAfterValidation("periodEnd");
            });
            return;
        }
        if (this.entity.processPymtAdjustmentsDetailEntity.reportDate != null && this.entity.processPymtAdjustmentsDetailEntity.periodEndDate != null) {
            this.showMessage("Please enter Period End Date or Reporting Date only.They are mutually exclusive.").subscribe(result => {
                this.setFocusAfterValidation("periodEnd");
            });
            return;
        }
        if (!this.validateDate(this.entity.processPymtAdjustmentsDetailEntity.periodEndDateFormatted)) {
            if (this.entity.processPymtAdjustmentsDetailEntity.periodEndDateFormatted == Formats.DatePlaceHolder)
                this.onClearPeriodEndDate();
            else {
                this.showMessage("Invalid Period End Date").subscribe(result => {
                    this.setFocusAfterValidation("periodEnd");
                });
                return false;
            }
        }
        if (!this.validateDate(this.entity.processPymtAdjustmentsDetailEntity.reportDateFormatted)) {
            if (this.entity.processPymtAdjustmentsDetailEntity.reportDateFormatted == Formats.DatePlaceHolder)
                this.onClearReportDate();
            else {
                this.showMessage("Invalid Report Date").subscribe(result => {
                    this.setFocusAfterValidation("reportDate");
                });
                return false;
            }
        }
        if (this.entity.processPymtAdjustmentsDetailEntity.reportDate != null && this.entity.processPymtAdjustmentsDetailEntity.runNumber == null) {
            this.showMessage("Please enter Run Nbr along with the Reporting Date.").subscribe(result => {
                this.setFocusAfterValidation("reportDate");
            });
            return;
        }
        if (this.entity.processPymtAdjustmentsDetailEntity.reportDate == null && this.entity.processPymtAdjustmentsDetailEntity.runNumber != null) {
            this.showMessage("Please enter Reporting Date along with the Run Nbr.").subscribe(result => {
                this.setFocusAfterValidation("reportDate");
            });
            return;
        }
        if (this.entity.processPymtAdjustmentsDetailEntity.hdnNoPensionInd == "Yes" && this.entity.processPymtAdjustmentsDetailEntity.applyTowardsPensionInd == true) {
            this.showMessage("Warning!  No Pension selected for this talent in Talent Setup but Apply Towards Pension is checked.");
        }
        if (!this.numberRangeValidationWithFocus(this.entity.processPymtAdjustmentsDetailEntity.runNumber, 1, 999999999, 'Run Number should range only between 1 and 999999999', "runNumber"))
            return false;
        if (!this.numberRangeValidationWithFocus(this.entity.processPymtAdjustmentsDetailEntity.versionId, 1, 999999999, 'Version should range only between 1 and 999999999', "versionId"))
            return false;
        var r2mCount = 0;
        var percenagetExists = 0;
        var amountExists = 0;
        for (var rowIndex = 0; rowIndex < this.rowCount; rowIndex++) {
            if (this.amount[rowIndex] != null || this.percent[rowIndex] != null) {
                if (!this.numberRangeValidationWithFocus(this.amount[rowIndex], -999999999999.99, 999999999999, 'Adjustment Amount should range only between -999,999,999,999.99 and 999,999,999,999.99', "amount" + rowIndex))
                    return false;
                if (!this.numberRangeValidationWithFocus(this.percent[rowIndex], 0, 100, 'Adjustment Percent should range only between 0 and 100', "percentage" + rowIndex))
                    return false;
                if (this.selectedR2MGroup.length == 0) {
                    this.showMessage("Please enter atleast One Adjustment").subscribe(result => {
                        this.setFocusAfterValidation("r2mGrpLst" + 0);
                    });
                    return;
                }
                if (this.selectedR2M.length == 0) {
                    this.showMessage("Please enter atleast One Adjustment R2M.").subscribe(result => {
                        this.setFocusAfterValidation("r2mLst" + 0);
                    });
                    return;
                }
                if (this.selectedR2MGroup[rowIndex] != null && this.selectedR2MCode[rowIndex] != null && this.amount[rowIndex] == null && this.percent[rowIndex] == null) {
                    this.showMessage("Please enter Adjustment Amount").subscribe(result => {
                        this.setFocusAfterValidation("amount" + rowIndex);
                    });
                    return;
                }
                if (this.amount[rowIndex] != null && this.percent[rowIndex] != null) {
                    this.showMessage("Please enter either an adjustment amount or an adjustment percent").subscribe(result => {
                        this.setFocusAfterValidation("amount" + rowIndex);
                    });
                    return;
                }
                if (this.amount[rowIndex] != null && this.entity.selectedReasonDetail == "Late Payment" && this.amount[rowIndex] <= 0) {
                    this.showMessage("Adjustment Amount should be greater than 0").subscribe(result => {
                        this.setFocusAfterValidation("amount" + rowIndex);
                    });
                    return;
                }
                if (this.selectedR2MGroup[rowIndex] != null && this.selectedR2MCode[rowIndex] != null && (this.amount[rowIndex] != null || this.percent[rowIndex] != null))
                    r2mCount = r2mCount + 1;
                if (this.amount[rowIndex] != null)
                    percenagetExists = 1;
                if (this.percent[rowIndex] != null)
                    amountExists = 1;
                if (this.entity.processPymtAdjustmentsDetailEntity.runNumber != null && r2mCount > 1) {
                    this.showMessage("Cannot enter more than one R2M, when a Run Number is entered. Correct errors and try again.").subscribe(result => {
                        this.setFocusAfterValidation("r2mGrpLst" + rowIndex);
                    });
                    return;
                }
                var firstCharR2mCode = this.selectedR2MGroupWithIndicator[rowIndex] ? this.selectedR2MGroupWithIndicator[rowIndex].substr(0, 1) : '';
                if (this.entity.processPymtAdjustmentsDetailEntity.runNumber != null && this.selectedR2MGroup[rowIndex] != null && firstCharR2mCode == '1') {
                    this.showMessage("Please select only usage / fixed based Market Group when a Run Number is entered. Correct errors and try again.").subscribe(result => {
                        this.setFocusAfterValidation("r2mGrpLst" + rowIndex);
                    });
                    return;
                }
                if (this.entity.processPymtAdjustmentsDetailEntity.periodEndDate != null && this.selectedR2MGroup[rowIndex] != null && firstCharR2mCode == '2') {
                    this.showMessage("Please select only revenue based Market Group when a Period End Date is entered. Correct errors and try again.").subscribe(result => {
                        this.setFocusAfterValidation("r2mGrpLst" + rowIndex);
                    });
                    return;
                }
            }
        }
        if (r2mCount == 0) {
            this.showMessage("Please enter at least one adjustment.").subscribe(result => {
                this.setFocusAfterValidation("r2mGrpLst" + 0);
            });
            return;
        }
        if (percenagetExists == 1 && amountExists == 1) {
            this.showMessage("Cannot enter Adjustment amount and Adjustment percent.");
            return;
        }
        this.createString();
        return true;
    }

    private createString() {
        this.entity.processPymtAdjustmentsDetailEntity.minRowsString = "";
        var adjR2mId = "";
        for (var rowIndex = 0; rowIndex < this.rowCount; rowIndex++) {
            adjR2mId = adjR2mId + rowIndex;
            adjR2mId = adjR2mId == "0" ? "" : adjR2mId;
            if (this.percent[rowIndex] != null || this.amount[rowIndex] != null || this.selectedR2M[rowIndex] != null || this.selectedR2MGroup[rowIndex] != null) {
                this.entity.processPymtAdjustmentsDetailEntity.minRowsString += adjR2mId + "~";
                this.entity.processPymtAdjustmentsDetailEntity.minRowsString += this.selectedR2MGroupCode[rowIndex] ? this.selectedR2MGroupCode[rowIndex] : "";
                this.entity.processPymtAdjustmentsDetailEntity.minRowsString += "~";
                this.entity.processPymtAdjustmentsDetailEntity.minRowsString += this.selectedR2M[rowIndex] ? this.selectedR2M[rowIndex] : "Select One";
                this.entity.processPymtAdjustmentsDetailEntity.minRowsString += "~";
                this.entity.processPymtAdjustmentsDetailEntity.minRowsString += this.percent[rowIndex] ? this.percent[rowIndex] : "";
                this.entity.processPymtAdjustmentsDetailEntity.minRowsString += "~";
                this.entity.processPymtAdjustmentsDetailEntity.minRowsString += this.amount[rowIndex] != null ? this.amount[rowIndex] : "";
                this.entity.processPymtAdjustmentsDetailEntity.minRowsString += "|";
            }
        }
    }

    public onClickAdd() {
        this.entity = new Entity();
        this.autoDataSource.contractList = [];
        this.autoDataSource.talentList = [];
        this.autoDataSource.payeeList = [];
        this.autoDataSource.contractList.unshift({ itemData: "Select One (0 Options(s)" + ')', itemValue: null });
        this.entity.processPymtAdjustmentsDetailEntity.selectedContractDetail = this.getFirstItemDataFromContainer(this.autoDataSource.contractList);
        this.entity.processPymtAdjustmentsDetailEntity.contractVersionId = this.getFirstItemValueFromContainer(this.autoDataSource.contractList);
        this.autoDataSource.talentList.unshift({ itemData: "Select One (0 Options(s)" + ')', itemValue: null });
        this.entity.processPymtAdjustmentsDetailEntity.selectedTalentDetail = this.getFirstItemDataFromContainer(this.autoDataSource.talentList);
        this.entity.processPymtAdjustmentsDetailEntity.talentMfmId = this.getFirstItemValueFromContainer(this.autoDataSource.talentList);
        this.autoDataSource.payeeList.unshift({ itemData: "Select One (0 Options(s)" + ')', itemValue: null });
        this.entity.processPymtAdjustmentsDetailEntity.selectedPayee = this.getFirstItemDataFromContainer(this.autoDataSource.payeeList);
        this.entity.processPymtAdjustmentsDetailEntity.payeeId = this.getFirstItemValueFromContainer(this.autoDataSource.payeeList);
        this.selectedR2MGroupCode = [];
        this.selectedR2MGroup = [];
        this.selectedR2MCode = [];
        this.selectedR2M = [];
        this.percent = [];
        this.amount = [];
        this.onClickAddRecord();
    }

    public postclickAddRecord() {
        setTimeout(() => {
            this.versionId.numericInput.nativeElement.setAttribute('maxlength', 6);
            this.runNumber.numericInput.nativeElement.setAttribute('maxlength', 6);
        });
    }

    public onClickCancel() {
        this.entity.calledFrom = "";
    }

    public onClickClose() {
        this.entity.calledFrom = "";
        this.onClickSearch();
    }

    public onClickUpdate() {
        if (this.mySelection.length == 0)
            this.showMessage(UserMessages.SelectRowFromGrid, UserMessages.showMessageTitle);
        else if (this.mySelection.length == 1) {
            this.selectedRow = {};
            this.selectedRow.dataItem = this.mySelection[0];
            this.onClickUpdateRecord();             
            this.entity = this.selectedRow.dataItem;            
            this.postonSelectGridRow(this.selectedRow);            
        }
        else
            this.showMessage("Please select only one record to Edit");
    }

    public postclickUpdateRecord() {
        setTimeout(() => {
            this.versionId.numericInput.nativeElement.setAttribute('maxlength', 6);
            this.runNumber.numericInput.nativeElement.setAttribute('maxlength', 6);
        });
    }

    GridModel = [{ field: 'guildName', title: 'Guild', width: 70, filterable: true },
    { field: 'talentName', title: 'Name', width: 110, filterable: true },
    { field: 'seriesTitle', title: 'Series/Title', width: 150, filterable: true },
    { field: 'seaTitle', title: 'Season', width: 150, filterable: true },
    { field: 'picNbr', title: 'MPM', width: 120, filterable: true },
    { field: 'productTitle', title: 'Episode', width: 150, filterable: true },
    { field: 'type', title: 'Type', width: 80, filterable: true },
    { field: 'reasonDescription', title: 'Reason', width: 100, filterable: true },
    { field: 'pymtStatus', title: 'Status', width: 120, filterable: true },
    { field: 'adjustmentAmount', title: 'Amount', width: 100, filterable: true, alignment: 'text-right', filter: 'numeric', format: "#,0.00;(#,0.00)" },
    { field: 'includeInPaidITDInd', title: 'Paid ITD', width: 60, filterable: true },
    { field: 'createPymtInd', title: 'Create Payment', width: 150, filterable: true },
    { field: 'applyTowardsPensionInd', title: 'Pension', width: 60, filterable: true },
    { field: 'periodEnding', title: 'Period', width: 80, filterable: true, filter: "date", format: "{0:MM/dd/yyyy}" },
    { field: 'reportingDate', title: 'Reporting Date', width: 80, filterable: true, filter: "date", format: "{0:MM/dd/yyyy}" },
    { field: 'versionId', title: 'Version', width: 100, filterable: true },
    { field: 'runNumber', title: 'Run', width: 60, filterable: true },
    { field: 'talentSsn', title: 'SSN', width: 110, filterable: true },
    { field: 'comment', title: 'Comment', width: 200, filterable: true },
    { field: 'payeeName', title: 'Payee', width: 150, filterable: true },
    { field: 'noTaxInd', title: 'No Tax', width: 60, filterable: true },
    { field: 'reportingGroup', title: 'Reporting Group', width: 150, filterable: true },
    { field: 'releasedDate', title: 'Released', width: 150, filterable: true },
    { field: 'createdDate', title: 'Created', width: 90, filterable: true, filter: "date", format: "{0:MM/dd/yyyy}" },
    { field: 'extCaseNo', title: 'Ext Case No', width: 150, filterable: true },
    { field: 'revisedDate', title: 'Revised', width: 90, filterable: true, filter: "date", format: "{0:MM/dd/yyyy}" }];
}

class Entity {
    adjustmentIds: string;
    processPymtAdjustmentsDetailEntity: ProcessPymtAdjustmentsDetailEntity = new ProcessPymtAdjustmentsDetailEntity();
}

class ProcessPymtAdjustmentsDetailEntity {
    minRowsString: string;
    disableCreatePymtInd: Boolean;
    disableincludeinPaidITDInd: Boolean;
    disableApplyTowardsPensionInd: Boolean;
    disableNoTax: Boolean = true;
    hdnNoPensionInd: string;
    createdDate: string;
    noTaxInd: Boolean = false;
    disableTalent: Boolean;
    disablePayee: Boolean;
    hiddenProductId: string = "";
    hiddenProductNumber: string = "";
    episodeNumber: string = "";
    applyTowardsPensionInd: Boolean = false;
    disableExtCaseNoInd: Boolean = true;
}

class AutoDataSource {
    reasonList: Array<ItemData>;
    statusList: Array<ItemData>;
    guildList: Array<ItemData>;
    r2mGroupList: Array<ItemData>;
    r2mList: Array<ItemData>;
    reportGroupList: Array<ItemData>;
    commentsList: Array<ItemData>;
    contractList: Array<ItemData>;
    talentList: Array<ItemData>;
    payeeList: Array<ItemData>;
    dateTypeList: Array<{ itemValue: string, itemData: string }> =
    [{ itemValue: 'A', itemData: 'All' },
    { itemValue: 'P', itemData: 'Period End Date' },
    { itemValue: 'U', itemData: 'Reporting Date' },
    { itemValue: 'R', itemData: 'Release Date' },
    { itemValue: 'C', itemData: 'Created Date' },
    { itemValue: 'V', itemData: 'Revised Date' }];
}