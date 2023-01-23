import { Component, ViewContainerRef, Router, Renderer2, ViewChild, ElementRef } from '../../../angular.component';
import { BaseComponent, ItemDataInteger } from '../../../common/base.component';
import { ParisDBService, AuthenticationService, AutocompleteService } from '../../../../../providers/providers.component';
import { DialogService, State, GridDataResult, DataStateChangeEvent, process } from '../../../kendo.component';
import { GlobalSettings } from '../../../../config/global-settings';
import { ToastsManager, ToastOptions } from 'ng2-toastr/ng2-toastr';
import { forkJoin } from 'rxjs/observable/forkJoin';
import { ApiActionName, UserMessages, AppsettingsModel, DeliveryManagerConst } from '../../../common/constants';
import { MinusSignToParens } from '../../../common/custompipe';

@Component({
    selector: 'deliverymanager',
    templateUrl: './deliverymanager.component.html',
    host: { '(window:resize)': 'onWindowResize($event)' }
})

export class DeliveryManagerComponent extends BaseComponent {
    private mySelection: Object[] = [];
    private autoDataSource: AutoDataSource;
    private flyOffMode: any = '';
    private flyOffTitle: string = '';
    private tempFlyoffRow: any;
    private commentWindowMode: string = '';
    private enableButtonAccess: boolean = false;
    private customGridResult: any[];
    private customGridData: GridDataResult;
    private customGridState: State = { skip: this.state.skip, take: this.state.take };
    private customHighlightedRows: any[] = [];
    @ViewChild('topResultCtrlFlyOff') topResultCtrlFlyOffElementView: ElementRef;

    constructor(public _router: Router, public aservice: AuthenticationService, public _message: DialogService, public toastr: ToastsManager, public vcr: ViewContainerRef, public toastrOptions: ToastOptions, private globalSettings: GlobalSettings, public service: ParisDBService, private renderer: Renderer2, private autoservice: AutocompleteService) {
        super(_router, aservice, _message, toastr, vcr, toastrOptions, service);
        this.isLoading = true;
        this.renderer.addClass(document.body, "app-full-view");
        this.searchModel = new SearchContext();
        this.autoDataSource = new AutoDataSource();
        this.entity = new Entity();
        this.config.selectable.mode = 'multiple';
        this.config.selectable.checkboxOnly = true;
        this.config.pageable = true;
        this.config.pageSize = 100;
        this.customGridConfig = this.cloneGridConfig();
        this.customGridConfig.height = 300;
        this.config.rowCallback = this.rowClass;
    }

    ngOnInit() {
        this.globalSettings.routeWinIdMapping = [];
        this.globalSettings.routeWinIdMapping.push({ routeLink: this.currenturl, winid: 0, winidencrypted: null, buttonpanelaccess: null, pageName: "Delivery Manager" });
        this.setWindowAccessId(this.globalSettings);
        this.SetSpliterHeight(window.innerHeight);
        this.windowCurrentHeight = window.innerHeight;
        this.fillAutocomplete();
    }

    ngDoCheck() {
        this.config.height = this.setGridViewHeight(50);
    }

    public onWindowResize(e) {
        this.resizeFlyOffSearch(30, this.renderer);
    }

    public postSetButtonPanelAccess() {
        if (this.actualButtonPanelMatrix.AllowAdd || this.actualButtonPanelMatrix.AllowEdit)
            this.enableButtonAccess = true;
    }

    private fillAutocomplete() {
        forkJoin([
            this.autoservice.GetListItemData({}, ApiActionName.GetEmailStatusList),
            this.service.SearchData({ actionType: "PymtAutocomplete" }, this.controllerName)
        ]).subscribe(results => {
            this.autoDataSource.emailStatusList = results[0].json();
            this.searchModel.selectedEmailStatusData = this.getItemData(this.autoDataSource.emailStatusList, this.searchModel.emailStatusCode, null);
            if (results[1].json().entityList[0].formatDynamicData[0]) {
                results[1].json().entityList[0].formatDynamicData[0].forEach((d) => {
                    this.autoDataSource.paymentStatusList.push({ itemValue: d.system_cd, itemData: d.common_cd.trim() });
                });
            }
            if (results[1].json().entityList[0].formatDynamicData[1]) {
                results[1].json().entityList[0].formatDynamicData[1].forEach((d) => {
                    this.autoDataSource.contractTypeList.push({ itemValue: d.system_cd, itemData: d.common_cd.trim() });
                });
                this.searchModel.selectedContactTypeData = this.getItemData(this.autoDataSource.contractTypeList, this.searchModel.contactTypeCode, null);
            }
            if (results[1].json().entityList[0].formatDynamicData[2]) {
                results[1].json().entityList[0].formatDynamicData[2].forEach((d) => {
                    this.autoDataSource.deliveryMethodList.push({ itemValue: d.system_cd, itemData: d.common_cd.trim() });
                });
            }
            this.searchModel.actionType = "GridData";
            this.getGridData(this.searchModel);
        }, errData => { this.isLoading = false });
    }

    private onClickSearch() {
        this.mySelection = [];
        if (this.searchModel.formattedPeriodStartDate && !this.isValidDateRange("Period Start Date", this.searchModel.formattedPeriodStartDate, 1980, 2099))
            return;
        if (this.searchModel.formattedPeriodEndDate && !this.isValidDateRange("Period End Date", this.searchModel.formattedPeriodEndDate, 1980, 2099))
            return;
        if (this.searchModel.formattedDueDateStart && !this.isValidDateRange("Due Start Date", this.searchModel.formattedDueDateStart, 1980, 2099))
            return;
        if (this.searchModel.formattedDueDateEnd && !this.isValidDateRange("Due End Date", this.searchModel.formattedDueDateEnd, 1980, 2099))
            return;
        if (this.searchModel.formattedStmtDateStart && !this.isValidDateRange("Delivery Start Date", this.searchModel.formattedStmtDateStart, 1980, 2099))
            return;
        if (this.searchModel.formattedStmtDateEnd && !this.isValidDateRange("Delivery End Date", this.searchModel.formattedStmtDateEnd, 1980, 2099))
            return;
        if (this.searchModel.formattedPaymentDateStart && !this.isValidDateRange("Payment Start Date", this.searchModel.formattedPaymentDateStart, 1980, 2099))
            return;
        if (this.searchModel.formattedPaymentDateEnd && !this.isValidDateRange("Payment End Date", this.searchModel.formattedPaymentDateEnd, 1980, 2099))
            return;
        this.searchModel.actionType = "GridData";
        this.getGridData(this.searchModel);
    }

    private onClickReset() {
        this.searchModel = new SearchContext();
        this.entity = new Entity();
        this.searchModel.selectedContactTypeData = this.getItemData(this.autoDataSource.contractTypeList, this.searchModel.contactTypeCode, null);
        this.searchModel.selectedEmailStatusData = this.getItemData(this.autoDataSource.emailStatusList, this.searchModel.emailStatusCode, null);
    }

    public preLoadGridData() {
        if (this.GridResult)
            this.GridResult.forEach((d) => { d.detail = "View"; });
    }

    public processGridResultBeforeLoadData() {
        let minusPipe = new MinusSignToParens();
        if (this.GridResult)
            this.GridResult.forEach((d) => {
                if (d.totalAmountDue != null)
                    d.totalAmountDue = minusPipe.transformWithDollor(d.totalAmountDue);
                if (d.totalAmountDue == "$0.00")
                    d.totalAmountDue = "N/A";
            });
    }

    public rowClass = (args) => ({ 'text-danger': args.dataItem.dueDate != args.dataItem.emailDate });

    private getCustomGridData(e) {
        this.isLoading = true;
        this.service.SearchData({ esdDeliveryRequestId: e.dataItem.esdDeliveryRequestId, actionType: "View" }, this.controllerName).subscribe(result => {
            if (result.json().message.status) {
                this.customGridResult = result.json().entityList[0].deliveryManagerViewEntity;
                this.customGridData = this.loadDataCustom(this.customGridResult);
                this.searchModel.detail = true;
                this.searchModel.obligationHeader = result.json().entityList[0].deliveryManagerViewEntity[0].obligation;
                this.resizeFlyOffSearch(30, this.renderer);
            }
            else {
                this.showMessage(result.json().message.lastUserMessage, UserMessages.showMessageTitle, result.json().message.userMessages);
                this.customGridData = this.loadDataCustom(this.customGridResult)
            }
            this.isLoading = false;
        }, errData => { this.isLoading = false; });
    }

    private dataStateChangeCustom(state: DataStateChangeEvent): void {
        this.customGridState = state;
        this.customGridData = process(this.customGridResult, this.customGridState);
    }

    private resetFilterCustom(): void {
        this.customGridState.filter = undefined;
        this.customGridData = { data: this.customGridResult, total: this.customGridResult.length };
    }

    private onMultiselectContract(SelectItems) {
        this.mySelection = SelectItems;
    }

    private toggleAdvanceSearch() {
        this.SetSpliterHeight(this.windowCurrentHeight);
    }

    private onContractTypeChange(value) {
        this.searchModel.contactTypeCode = value;
        this.searchModel.selectedContactTypeData = this.getItemData(this.autoDataSource.contractTypeList, this.searchModel.contactTypeCode, null);
    }

    private onDeliveryMethodChange(value) {
        this.searchModel.stmtDeliveryTypeCode = value;
        this.searchModel.selectedStmtDeliveryTypeData = this.getItemData(this.autoDataSource.deliveryMethodList, this.searchModel.stmtDeliveryTypeCode, null);
    }

    private onEmailStatusChange(value) {
        this.searchModel.emailStatusCode = value;
        this.searchModel.selectedEmailStatusData = this.getItemData(this.autoDataSource.emailStatusList, this.searchModel.emailStatusCode, null);
    }

    private onPaymentStatusChange(value) {
        this.searchModel.paymentStatusCode = value;
        this.searchModel.selectedPaymentStatusData = this.getItemData(this.autoDataSource.paymentStatusList, this.searchModel.paymentStatusCode, null);
    }

    private onContractGroupSearchChange(value) {
        this.searchModel.contractGroupName = value === '' ? null : value;
    }

    private onPayeeSearchChange(value) {
        this.searchModel.payeeName = value === '' ? null : value;
    }

    private onChangePeriodStartDate(value) {
        this.searchModel.formattedPeriodStartDate = value ? value : null;
        this.searchModel.periodStartDate = value ? this.ConvertToStringDateFormatFullLength(this.searchModel.formattedPeriodStartDate) : null;
        this.searchModel.dayIdStart = value ? this.convertDateToYYYYMMDDFormat(this.searchModel.formattedPeriodStartDate) : null;
    }

    private onClearPeriodStartDate() {
        this.searchModel.periodStartDate = this.searchModel.formattedPeriodStartDate = this.searchModel.dayIdStart = null;
    }

    private onChangePeriodEndDate(value) {
        value = this.setLastDayOfMonth(value);
        this.searchModel.formattedPeriodEndDate = value ? value : null;
        this.searchModel.periodEndDate = value ? this.ConvertToStringDateFormatFullLength(this.searchModel.formattedPeriodEndDate) : null;
        this.searchModel.dayIdEnd = value ? this.convertDateToYYYYMMDDFormat(this.searchModel.formattedPeriodEndDate) : null;
    }

    private onClearPeriodEndDate() {
        this.searchModel.periodEndDate = this.searchModel.formattedPeriodEndDate = this.searchModel.dayIdEnd = null;
    }

    private onChangeDueDateEnd(value) {
        this.searchModel.formattedDueDateEnd = value ? value : null;
        this.searchModel.dueDateEnd = value ? this.ConvertToStringDateFormatFullLength(this.searchModel.formattedDueDateEnd) : null;
    }

    private onClearDueDateEnd() {
        this.searchModel.dueDateEnd = this.searchModel.formattedDueDateEnd = null;
    }

    private onChangeDueDateStart(value) {
        this.searchModel.formattedDueDateStart = value ? value : null;
        this.searchModel.dueDateStart = value ? this.ConvertToStringDateFormatFullLength(this.searchModel.formattedDueDateStart) : null;
    }

    private onClearDueDateStart() {
        this.searchModel.dueDateStart = this.searchModel.formattedDueDateStart = null;
    }

    private onChangePaymentDateStart(value) {
        this.searchModel.formattedPaymentDateStart = value ? value : null;
        this.searchModel.paymentDateStart = value ? this.ConvertToStringDateFormatFullLength(this.searchModel.formattedPaymentDateStart) : null;
    }

    private onClearPaymentDateStart() {
        this.searchModel.paymentDateStart = this.searchModel.formattedPaymentDateStart = null;
    }

    private onChangePaymentDateEnd(value) {
        this.searchModel.formattedPaymentDateEnd = value ? value : null;
        this.searchModel.paymentDateEnd = value ? this.ConvertToStringDateFormatFullLength(this.searchModel.formattedPaymentDateEnd) : null;
    }

    private onClearPaymentDateEnd() {
        this.searchModel.paymentDateEnd = this.searchModel.formattedPaymentDateEnd = null;
    }

    private onChangeStmtDateStart(value) {
        this.searchModel.formattedStmtDateStart = value ? value : null;
        this.searchModel.stmtDateStart = value ? this.ConvertToStringDateFormatFullLength(this.searchModel.formattedStmtDateStart) : null;
    }

    private onClearStmtDateStart() {
        this.searchModel.stmtDateStart = this.searchModel.formattedStmtDateStart = null;
    }

    private onChangeStmtDateEnd(value) {
        this.searchModel.formattedStmtDateEnd = value ? value : null;
        this.searchModel.stmtDateEnd = value ? this.ConvertToStringDateFormatFullLength(this.searchModel.formattedStmtDateEnd) : null;
    }

    private onClearStmtDateEnd() {
        this.searchModel.stmtDateEnd = this.searchModel.formattedStmtDateEnd = null;
    }

    private onChangeDeliveryDate(value) {
        this.searchModel.formattedDeliveryDate = value ? value : null;
        this.searchModel.deliveryDate = value ? this.ConvertToStringDateFormatFullLength(this.searchModel.formattedDeliveryDate) : null;
    }

    private onClearDeliveryDate() {
        this.searchModel.deliveryDate = this.searchModel.formattedDeliveryDate = null;
    }

    private openFlyoffSearch(mode) {
        if (mode == 'contractgroupSearch' && (this.searchModel.contractGroupName == undefined || this.searchModel.contractGroupName == null)) {
            this.showMessage("Contract group field cannot be left blank").subscribe(result => {
                this.setFocusAfterValidation("contractgroupSearch", "HTML");
            });
            return;
        }
        if (mode == 'payee' && (this.searchModel.payeeName == undefined || this.searchModel.payeeName == null)) {
            this.showMessage("Payee field cannot be left blank").subscribe(result => {
                this.setFocusAfterValidation("payee", "HTML");
            });
            return;
        }
        this.flyOffMode = mode;
        switch (this.flyOffMode) {
            case "contractgroupSearch":
                this.flyOffTitle = "Select Contract Group";
                break;
            case "payee":
                this.flyOffTitle = "Select Payee";
                break;
            default: break;
        }
    }

    public postClearFlyOffSearch(source) {
        switch (source) {
            case "contractgroupSearch":
                this.searchModel.contractGroupName = null;
                this.searchModel.contractGroupId = null;
                break;
            case "payee":
                this.searchModel.payeeId = null;
                this.searchModel.payeeName = null;
                break;
            default: break;
        }
    }

    private closeSearch() {
        this.flyOffMode = "";
        this.flyOffTitle = "";
        this.tempFlyoffRow = null;
        this.commentWindowMode = "";
        this.searchModel.detail = false;
    }

    private onClickflyoff(e) {
        this.tempFlyoffRow = e;
    }

    private ondblClickflyoff(e) {
        switch (this.flyOffMode) {
            case "contractgroupSearch":
                this.searchModel.contractGroupId = e.dataItem.contractGroupId;
                this.searchModel.contractGroupName = e.dataItem.contractGroupName;
                break;
            case "payee":
                this.searchModel.payeeId = e.dataItem.payeeId;
                this.searchModel.payeeName = e.dataItem.payeeName;
                break;
            default: break;
        }
        this.getInputfocusElem();
        this.closeSearch();
    }

    private onFlyOffOk() {
        if (!this.tempFlyoffRow) {
            this.showMessage(UserMessages.okselectRecord);
            return;
        }
        this.ondblClickflyoff(this.tempFlyoffRow);
    }

    private onLinkClicked(e) {
        if (e.column == "participantName") {
            this.isLoading = true;
            let pdfResult;
            this.service.GetData({ payeeId: e.dataItem.payeeId, groupId: e.dataItem.groupId, dayId: e.dataItem.dayId }, "SharedServices", "GetParticipantPDF").subscribe(result => {
                if (result.json().message.status) {
                    pdfResult = result.json().entity;
                    if (pdfResult)
                        this.downLoadFile(pdfResult.finalPackageFileName, "ContractPackagePath");
                    else
                        this.showMessage("The PDF statement package is not available!");
                }
                else
                    this.showMessage(result.json().message.lastUserMessage, UserMessages.showMessageTitle, result.json().message.userMessages);
                this.isLoading = false;
            }, errData => { this.isLoading = false; });
        }
        if (e.column == "detail") {
            this.getCustomGridData(e);
        }
    }

    private onClickHoldStmt() {
        this.entity.comments = null;
        if (this.mySelection.length > 0)
            this.commentWindowMode = "HoldStmt";
        else
            this.showMessage("Please select atleast one item for processing.");
    }

    private onClickReleaseStmt() {
        if (this.mySelection.length > 0) {
            this.isLoading = true;
            this.entity.deliveryManagerUpdateEntity = [];
            let errorMessage: boolean = false;
            for (let i = 0; i < this.mySelection.length; i++) {
                if ((this.mySelection[i] as Entity).emailStatus == "On Hold")
                    this.entity.deliveryManagerUpdateEntity.push({ payeeId: (this.mySelection[i] as Entity).payeeId, groupId: (this.mySelection[i] as Entity).groupId, dayIdEnd: (this.mySelection[i] as Entity).dayId });
                else
                    errorMessage = true;
            }
            if (this.entity.deliveryManagerUpdateEntity.length > 0)
                this.onClickSaveRecord({ deliveryManagerUpdateEntity: this.entity.deliveryManagerUpdateEntity, actionType: "ReleaseStmt" });
            if (errorMessage == true) {
                this.showMessage("Only the requests with status On Hold can be released");
                this.isLoading = false;
            }
        }
        else
            this.showMessage("Please select atleast one item for processing.");
    }

    private onClickCancelStmt() {
        this.entity.comments = null;
        if (this.mySelection.length > 0) {
            this.commentWindowMode = "CancelStmt";
        }
        else
            this.showMessage("Please select atleast one item for processing.");
    }

    private onClickHoldPayment() {
        if (this.mySelection.length > 0) {
            this.isLoading = true;
            this.entity.deliveryManagerUpdateEntity = [];
            let errorMessage: boolean = false;
            let noTransactionError: boolean = false;
            for (let i = 0; i < this.mySelection.length; i++) {
                if ((this.mySelection[i] as Entity).paymentStatus != "PYMT CANCELED") {
                    if ((this.mySelection[i] as Entity).multiProductIndicator != null) {
                        if ((this.mySelection[i] as Entity).multiProductIndicator == 0) {
                            if ((this.mySelection[i] as Entity).tranId != null)
                                this.entity.deliveryManagerUpdateEntity.push({ tranId: (this.mySelection[i] as Entity).tranId });
                            else
                                noTransactionError = true;
                        }
                        else
                            if ((this.mySelection[i] as Entity).multiProductIndicator == 1)
                                this.entity.deliveryManagerUpdateEntity.push({
                                    multiProductIndicator: (this.mySelection[i] as Entity).multiProductIndicator, stmtId: (this.mySelection[i] as Entity).stmtId,
                                    payeeId: (this.mySelection[i] as Entity).payeeId, dayId: (this.mySelection[i] as Entity).dayId
                                });
                    }
                    else
                        noTransactionError = true;
                }
                else
                    errorMessage = true;
            }
            if (this.entity.deliveryManagerUpdateEntity.length > 0)
                this.onClickSaveRecord({ deliveryManagerUpdateEntity: this.entity.deliveryManagerUpdateEntity, paymentStatusCode: this.getItemValue(this.autoDataSource.paymentStatusList, "PYMT HELD", null), paymentStatus: "PYMT HELD", actionType: "HoldPymt" });
            if (errorMessage == true || noTransactionError == true) {
                let userMsg = "<ul>";
                errorMessage == true ? userMsg += "<li>" + "Cannot place a canceled pymt to Hold." + "</li>" : null;
                noTransactionError == true ? userMsg += "<li>" + "No Transaction found related to this payee." + "</li>" : null;
                userMsg += "</ul>";
                this.isLoading = false;
                this.showMessage(userMsg);
            }
        }
        else
            this.showMessage("Please select atleast one item for processing.");
    }

    private onClickReleasePayment() {
        if (this.mySelection.length > 0) {
            this.isLoading = true;
            this.entity.deliveryManagerUpdateEntity = [];
            let errorMessage: boolean = false;
            let noTransactionError: boolean = false;
            for (let i = 0; i < this.mySelection.length; i++) {
                if ((this.mySelection[i] as Entity).paymentStatus != "PYMT CANCELED") {
                    if ((this.mySelection[i] as Entity).multiProductIndicator != null) {
                        if ((this.mySelection[i] as Entity).multiProductIndicator == 0) {
                            if ((this.mySelection[i] as Entity).tranId != null) {
                                if ((this.mySelection[i] as Entity).paymentStatus != "PYMT BATCHED" && (this.mySelection[i] as Entity).paymentStatus != "PYMT POSTED" && (this.mySelection[i] as Entity).paymentStatus != "PYMT CANCELED")
                                    this.entity.deliveryManagerUpdateEntity.push({ tranId: (this.mySelection[i] as Entity).tranId });
                            }
                            else
                                noTransactionError = true;
                        }
                        else
                            if ((this.mySelection[i] as Entity).multiProductIndicator == 1)
                                this.entity.deliveryManagerUpdateEntity.push({
                                    multiProductIndicator: (this.mySelection[i] as Entity).multiProductIndicator, stmtId: (this.mySelection[i] as Entity).stmtId,
                                    payeeId: (this.mySelection[i] as Entity).payeeId, dayId: (this.mySelection[i] as Entity).dayId
                                });
                    }
                    else
                        noTransactionError = true;
                }
                else
                    errorMessage = true;
            }
            if (this.entity.deliveryManagerUpdateEntity.length > 0)
                this.onClickSaveRecord({ deliveryManagerUpdateEntity: this.entity.deliveryManagerUpdateEntity, paymentStatusCode: this.getItemValue(this.autoDataSource.paymentStatusList, "PYMT RELEASED", null), paymentStatus: "PYMT RELEASED", actionType: "HoldPymt" });
            if (errorMessage == true || noTransactionError == true) {
                let userMsg = "<ul>";
                errorMessage == true ? userMsg += "<li>" + "Canceled Payment cannot be Released." + "</li>" : null;
                noTransactionError == true ? userMsg += "<li>" + "No Transaction found related to this payee." + "</li>" : null;
                userMsg += "</ul>";
                this.isLoading = false;
                this.showMessage(userMsg);
            }
        }
        else
            this.showMessage("Please select atleast one item for processing.");
    }

    private onClickCancelPayment() {
        if (this.mySelection.length > 0) {
            this.entity.deliveryManagerUpdateEntity = [];
            let errorMessage: boolean = false;
            let noTransactionError: boolean = false;
            this.showConfirmation('Cancellation of these Payments cannot be undone. <br/> Do you want to proceed?').subscribe(result => {
                this.confirmResult = result;
                if (this.confirmResult.value) {
                    for (let i = 0; i < this.mySelection.length; i++) {
                        if ((this.mySelection[i] as Entity).paymentStatus != "PYMT CANCELED") {
                            if ((this.mySelection[i] as Entity).multiProductIndicator != null) {
                                if ((this.mySelection[i] as Entity).multiProductIndicator == 0) {
                                    if ((this.mySelection[i] as Entity).tranId != null)
                                        this.entity.deliveryManagerUpdateEntity.push({ tranId: (this.mySelection[i] as Entity).tranId });
                                    else
                                        noTransactionError = true;
                                }
                                else
                                    if ((this.mySelection[i] as Entity).multiProductIndicator == 1)
                                        this.entity.deliveryManagerUpdateEntity.push({
                                            multiProductIndicator: (this.mySelection[i] as Entity).multiProductIndicator, stmtId: (this.mySelection[i] as Entity).stmtId,
                                            payeeId: (this.mySelection[i] as Entity).payeeId, dayId: (this.mySelection[i] as Entity).dayId
                                        });
                            }
                            else
                                noTransactionError = true;
                        }
                        else
                            errorMessage = true;
                    }
                    if (this.entity.deliveryManagerUpdateEntity.length > 0)
                        this.onClickSaveRecord({ deliveryManagerUpdateEntity: this.entity.deliveryManagerUpdateEntity, paymentStatusCode: this.getItemValue(this.autoDataSource.paymentStatusList, "PYMT CANCELED", null), paymentStatus: "PYMT CANCELED", actionType: "HoldPymt" });
                    if (errorMessage == true || noTransactionError == true) {
                        let userMsg = "<ul>";
                        errorMessage == true ? userMsg += "<li>" + "Not all records could be updated because their current status was Canceled" + "</li>" : null;
                        noTransactionError == true ? userMsg += "<li>" + "No Transaction found related to this payee." + "</li>" : null;
                        userMsg += "</ul>";
                        this.showMessage(userMsg);
                    }
                }
            });
        }
        else
            this.showMessage("Please select atleast one item for processing.");
    }

    private onClickUpdateDate() {
        if (this.mySelection.length > 0) {
            this.isLoading = true;
            this.entity.deliveryManagerUpdateEntity = [];
            if (this.searchModel.formattedDeliveryDate && !this.isValidDateRange("Delivery Date", this.searchModel.formattedDeliveryDate, 1980, 2099))
                return;
            let errorMessage: boolean = false;
            for (let i = 0; i < this.mySelection.length; i++) {
                if ((this.mySelection[i] as Entity).emailStatus == "Pending" || (this.mySelection[i] as Entity).emailStatus == "On Hold" || (this.mySelection[i] as Entity).emailStatus == "Not Approved")
                    this.entity.deliveryManagerUpdateEntity.push({
                        payeeId: (this.mySelection[i] as Entity).payeeId, groupId: (this.mySelection[i] as Entity).groupId, dayId: (this.mySelection[i] as Entity).dayId,
                        emailDate: this.searchModel.deliveryDate, esdDeliveryRequestId: (this.mySelection[i] as Entity).esdDeliveryRequestId,
                        paymentStatus: (this.mySelection[i] as Entity).paymentStatus
                    });
                else
                    errorMessage = true;
            }
            if (this.entity.deliveryManagerUpdateEntity.length > 0)
                this.onClickSaveRecord({ deliveryManagerUpdateEntity: this.entity.deliveryManagerUpdateEntity, actionType: "UpdateDate" });
            if (errorMessage == true) {
                this.isLoading = false;
                this.showMessage("Not all records could be updated because their current status was Sent,Canceled,Invalid Email or Failed");
            }
        }
        else
            this.showMessage("Please select atleast one item for processing.");
    }

    private onClickSubmit() {
        let errorMessage: boolean = false;
        this.isLoading = true;
        this.entity.deliveryManagerUpdateEntity = [];
        this.entity.UpdateDateEntity = [];
        switch (this.commentWindowMode) {
            case "HoldStmt":
                for (let i = 0; i < this.mySelection.length; i++) {
                    if ((this.mySelection[i] as Entity).emailStatus == "Pending" || (this.mySelection[i] as Entity).emailStatus == "Not Approved" || (this.mySelection[i] as Entity).emailStatus == "Brief Not Approved")
                        this.entity.deliveryManagerUpdateEntity.push({ payeeId: (this.mySelection[i] as Entity).payeeId, groupId: (this.mySelection[i] as Entity).groupId, dayIdEnd: (this.mySelection[i] as Entity).dayId });
                    else
                        errorMessage = true;
                }
                if (this.entity.deliveryManagerUpdateEntity.length > 0)
                    this.onClickSaveRecord({ deliveryManagerUpdateEntity: this.entity.deliveryManagerUpdateEntity, comments: this.entity.comments, actionType: "HoldStmt" });
                if (errorMessage == true) {
                    this.isLoading = false;
                    this.showMessage("Only the requests with status Pending or Not Approved can be placed On Hold");
                }
                break;
            case "CancelStmt":
                for (let i = 0; i < this.mySelection.length; i++) {
                    if ((this.mySelection[i] as Entity).emailStatus != "Sent" && (this.mySelection[i] as Entity).emailStatus != "Canceled" && (this.mySelection[i] as Entity).emailStatus != "Failed" && (this.mySelection[i] as Entity).emailStatus != "To Be Mailed" && (this.mySelection[i] as Entity).emailStatus != "Invalid Email") {
                        this.entity.deliveryManagerUpdateEntity.push({ payeeId: (this.mySelection[i] as Entity).payeeId, groupId: (this.mySelection[i] as Entity).groupId, dayIdEnd: (this.mySelection[i] as Entity).dayId });
                        if ((this.mySelection[i] as Entity).emailDate) {
                            let emailDate = this.ConvertToDateFormat((this.mySelection[i] as Entity).emailDate);
                            let CurrentDate = new Date();
                            let cutOffTime = 15 * 60;
                            if (((emailDate.getTime() - CurrentDate.getTime()) <= 0) && (cutOffTime < (CurrentDate.getHours() * 60 + CurrentDate.getMinutes()))) {
                                CurrentDate.setDate(CurrentDate.getDate() + 1);
                                this.entity.UpdateDateEntity.push({
                                    payeeId: (this.mySelection[i] as Entity).payeeId, groupId: (this.mySelection[i] as Entity).groupId, dayId: (this.mySelection[i] as Entity).dayId,
                                    emailDate: this.ConvertToStringDateFormatFullLength(CurrentDate), esdDeliveryRequestId: (this.mySelection[i] as Entity).esdDeliveryRequestId,
                                    paymentStatus: (this.mySelection[i] as Entity).paymentStatus
                                });
                            }
                        }
                    }
                    else
                        errorMessage = true;
                }
                if (this.entity.deliveryManagerUpdateEntity.length > 0)
                    this.onClickSaveRecord({ deliveryManagerUpdateEntity: this.entity.deliveryManagerUpdateEntity, comments: this.entity.comments, actionType: "CancelStmt" });
                if (this.entity.UpdateDateEntity.length > 0)
                    this.onClickSaveRecord({ deliveryManagerUpdateEntity: this.entity.UpdateDateEntity, actionType: "UpdateDate" });
                if (errorMessage == true) {
                    this.isLoading = false;
                    this.showMessage("Not all records could be updated because their current status was Sent,Failed,Not approved,Invalid Email or Canceled");
                }
                break;
            default: break;
        }
        this.closeSearch();
    }

    public postInsertUpdateGrid() {
        if (this.message.userMessages.length > 1) {
            this.showMessage(this.message.lastUserMessage, "Summary").subscribe(result => {
                this.confirmResult = result;
                if (this.confirmResult.primary)
                    this.onClickSearch();
            });
        }
        else
            this.onClickSearch();
    }

    GridModel = [
        { field: 'contractGroupDescription', title: 'Contract Group', width: 150, filterable: true },
        { field: 'participantName', title: 'Participant', width: 150, filterable: true, template: '<a href="javascript:void(0)" (click)="onLinkClicked(dataItem)">{{dataItem.participantName}}</a>' },
        { field: 'payeeName', title: 'Payee Name', width: 150, filterable: true },
        { field: 'deliveryMethod', title: 'Delivery Method', width: 100, filterable: true },
        { field: 'contactName', title: 'Contract Name', width: 100, filterable: true },
        { field: 'contactType', title: 'Contact Type', width: 100, filterable: true },
        { field: 'dayIdDate', title: 'Period End Date', width: 100, filterable: true },
        { field: 'dueDate', title: 'Due Date', width: 100, filterable: true },
        { field: 'totalAmountDue', title: 'Amount Due', width: 100, filterable: true, alignment: 'text-right' },
        { field: 'emailStatus', title: 'Delivery Status', width: 100, filterable: true },
        { field: 'emailDate', title: 'Delivery Date', width: 100, filterable: true },
        { field: 'paymentStatus', title: 'Payment Status', width: 100, filterable: true },
        { field: 'paymentDate', title: 'Payment Date', width: 100, filterable: true },
        { field: 'detail', title: 'Detail', width: 50, filterable: true, template: '<a href="javascript:void(0)" (click)="onLinkClicked(dataItem)">{{dataItem.detail}}</a>' }];

    customGridModel = [
        { field: 'emailToAddress', title: 'Email Address', width: 100, filterable: true },
        { field: 'comments', title: 'Comments', width: 300, filterable: true },
        { field: 'esdCancelComment', title: 'Cancel Comments', width: 100, filterable: true },
        { field: 'commonCode', title: 'Delivery Method', width: 80, filterable: true },
        { field: 'distributionSystem', title: 'Distribution System', width: 50, filterable: true },
        { field: 'vendorEmployee', title: 'Vendor / Stakeholder', width: 50, filterable: true },
        { field: 'checkNumber', title: 'Check #', width: 50, filterable: true },
        { field: 'checkDate', title: 'Check Date', width: 50, filterable: true }];
}

class Entity {
    deliveryManagerUpdateEntity: SearchContext[] = [];
    UpdateDateEntity: SearchContext[] = [];
    paymentStatus: string;
    multiProductIndicator: number;
    tranId: number;
    groupId: number;
    dayId: number;
    emailStatus: string;
    emailDate: string;
    esdDeliveryRequestId: number;
    payeeId: number;
    stmtId: number;
    comments: string;
}

class SearchContext {
    contactTypeCode: number = DeliveryManagerConst.ContactTypeCode;
    rowCountLimit: number = 2500;
    emailStatusCode: number = DeliveryManagerConst.EmailStatusCode;
}

class AutoDataSource {
    emailStatusList: Array<ItemDataInteger> = [];
    paymentStatusList: Array<ItemDataInteger> = [];
    contractTypeList: Array<ItemDataInteger> = [];
    deliveryMethodList: Array<ItemDataInteger> = [];
}