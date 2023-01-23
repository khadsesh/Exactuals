import { Component, ViewContainerRef, Router, ViewChild, NgZone, HostListener } from '../../angular.component';
import { DialogService, RowClassArgs } from '../../kendo.component';
import { BaseComponent, ItemData, ButtonPanelAccess } from '../../common/base.component';
import { ParisDBService, AuthenticationService, AutocompleteService } from '../../../../providers/providers.component';
import { GlobalSettings } from '../../../config/global-settings';
import { ToastsManager, ToastOptions } from 'ng2-toastr/ng2-toastr';
import { ApiActionName, UserMessages, Formats, AppsettingsModel, ToasterType, KeyCodes } from '../../common/constants';
import { forkJoin } from 'rxjs/observable/forkJoin';
import { MenuItems } from "../../common/contextmenu.component";

@Component({
    selector: 'routequeue',
    templateUrl: './routequeue.component.html',
    host: { '(window:resize)': 'onWindowResize($event)' }
})

export class RouteQueueComponent extends BaseComponent {
    private autoDataSource: AutoDataSource;
    private mySelection: any = [];
    private contextMenuButtonAccessMode = "";
    private dialogTitle: any = "";
    private dialogMode: any = "";
    private multipleGroupIndicator: any = "";
    private enableRouteToSetup: any = false;
    private bUserHasEdit: boolean = false;

    constructor(public _router: Router, public aservice: AuthenticationService, public _message: DialogService, public toastr: ToastsManager, public vcr: ViewContainerRef, public toastrOptions: ToastOptions, private globalSettings: GlobalSettings, public service: ParisDBService, private autoservice: AutocompleteService, private zone: NgZone) {
        super(_router, aservice, _message, toastr, vcr, toastrOptions, service);
        this.isLoading = true;
        this.autoDataSource = new AutoDataSource();
        this.entity = new Entity();
        this.config.rowCallback = this.changeGridRowColor;
        this.config.selectable.mode = "multiple";
        this.config.selectable.checkboxOnly = true;
        this.searchModel = new SearchModel();
        this.config.screenName = "Route Queue";
        this.menuItems = [{ displayName: 'Done', index: 1, isEnable: false, shortCutKey: 'Alt + D' },
        { displayName: 'Process', index: 2, isEnable: false, shortCutKey: 'Alt + P' },
        { displayName: 'Approve', index: 3, isEnable: false, shortCutKey: 'Alt + A' },
        { displayName: 'Re-Work', index: 4, isEnable: false, shortCutKey: 'Alt + W' },
        { displayName: 'Route to Setup', index: 5, isEnable: false, shortCutKey: 'Alt + S' },
        { displayName: 'Contract Hold', index: 6, isEnable: true, shortCutKey: 'Alt + O' },
        { displayName: 'Report Hierarchy', index: 7, isEnable: true, shortCutKey: 'Alt + R' },
        { displayName: 'Snapshot', index: 8, isEnable: false },
        { displayName: 'Payment Summary', index: 9, isEnable: true },
        { displayName: 'Comments', index: 10, isEnable: true, shortCutKey: 'Alt + C' },
        { displayName: 'Abstract', index: 11, isEnable: true },
        { displayName: 'Assign to Process Manager', index: 12, isEnable: false },
        { displayName: 'ASR Details', index: 13, isEnable: true }
        ];
    }

    ngOnInit() {

        this.setWindowAccessId(this.globalSettings);
        this.SetSpliterHeight(window.innerHeight);
        this.setSearchModel();
        this.fillAutoComplete();


    }

    ngDoCheck() {
        this.config.height = this.setGridViewHeight(50);
    }

    public postSetButtonPanelAccess() {
        if (this.actualButtonPanelMatrix.AllowEdit) {
            this.menuItems.forEach(d => { if (d.displayName == "Assign to Process Manager") d.isEnable = true; });
        }

        //On this screen there is no adding or editing of entities.
        this.disableAllButtons();
        //this.overrideActualAccessControl(true, true, true);
    }

    private setSearchModel() {
        this.searchModel = JSON.parse(localStorage.getItem("routeQueueSearchContext"));
        if (this.searchModel) {
            if (this.searchModel.periodEndDate)
                this.searchModel.selectedPeriodEnd = this.ConvertToDateFormat(this.searchModel.periodEndDate);
        }
        else
            this.searchModel = new SearchModel();
    }

    private fillAutoComplete() {
        this.isLoading = true;
        forkJoin([this.autoservice.GetListItemData({ ItemData: 'PART_GROUP_TYPE', itemValue: '1' }, ApiActionName.GetMarketSystemCodeDescriptionList),
        this.autoservice.GetListItemData({ ItemData: 'FINANCIAL_STATUS' }, ApiActionName.GetSystemCodeNetList),
        this.autoservice.GetListItemData({}, ApiActionName.GetRouteQueueSortOrder),
        this.service.GetData({}, "SharedServices", "GetCurrentUserDetail")]).subscribe(results => {
            this.autoDataSource.groupTypeList = results[0].json();
            this.autoDataSource.financialStatusList = results[1].json();
            this.autoDataSource.sortOrderList = results[2].json();
            this.onSortOrderChange(this.getItemValue(this.autoDataSource.sortOrderList, "Contract Group Desc", null));
            let userDetail = results[3].json().entity
            if (userDetail)
                this.searchModel.userDetail = userDetail.userName + ' (' + userDetail.departmentDesc + ' ' + userDetail.jobTitle + ')';
            this.getGridData(this.searchModel);
        }, errData => { this.isLoading = false });
    }

    public postLoadGridData() {
        this.mySelection = [];
    }

    private onGroupTypeChange(value) {
        this.searchModel.groupTypeCd = value ? value : null;
        this.searchModel.groupTypeData = this.getItemData(this.autoDataSource.groupTypeList, value, null);
    }

    private onFinancialStatusChange(value) {
        this.searchModel.financialStatusCd = value ? value : null;
        this.searchModel.selectedFinancialStatusData = this.getItemData(this.autoDataSource.financialStatusList, value, null);
    }

    private onSortOrderChange(value) {
        this.searchModel.sortOrder = value ? value : null;
        this.searchModel.sortOrderData = this.getItemData(this.autoDataSource.sortOrderList, value, null);
    }

    private onClickSearch() {
        //console.log(this.searchModel);

        if (this.searchModel.periodEndDate) {
            this.isLoading = true;
            this.service.GetData({ IsValidDate: this.searchModel.periodEndDate }, "SharedServices", "GetDateValidationResult").subscribe(result => {
                if (result.json().entity) {
                    localStorage.setItem("routeQueueSearchContext", JSON.stringify(this.searchModel));
                    this.mySelection = [];
                    this.getGridData(this.searchModel);
                }
                else {
                    this.isLoading = false;
                    this.showMessage("Please enter a valid Period").subscribe(result => {
                        this.setFocusAfterValidation("periodEndDate");
                    });
                }
            }, errData => { this.isLoading = false; });
        }
        else {
            localStorage.setItem("routeQueueSearchContext", JSON.stringify(this.searchModel));
            this.getGridData(this.searchModel);
        }
    }

    private onClickReset() {
        this.onReset();
        this.postClearFlyOffSearch('contractgroup');
        this.onPeriodEndDateClear();
        this.onGroupTypeChange(null);
        this.onFinancialStatusChange(null);
        this.onSortOrderChange(null);
        this.searchModel.priority = this.searchModel.audit = this.searchModel.litigation = this.searchModel.descending = this.searchModel.BackupIndicator = false;
        this.mySelection = [];
        localStorage.removeItem("routeQueueSearchContext");
        this.getGridData(this.searchModel);
    }

    public postClearFlyOffSearch(source) {
        this.searchModel.groupId = this.searchModel.contractGroupName = this.searchModel.groupName = null;
    }

    private onPeriodEndDateChange(value) {
        value = this.setLastDayOfMonth(value);
        this.searchModel.selectedPeriodEnd = value;
        this.searchModel.periodEndDate = this.ConvertToStringDateFormatFullLength(value);
    }

    private onPeriodEndDateClear() {
        this.searchModel.selectedPeriodEnd = this.searchModel.periodEndDate = null;
    }

    public processGridResultBeforeLoadData() {
        this.enableRouteToSetup = false;
        if (this.GridResult)
            this.GridResult.forEach((d) => {
                if (d.periodEndDate != null) {
                    d.periodEndDate = new Date(this.datePipe.transform(d.periodEndDate, Formats.DateFormat));
                    this.enableRouteToSetup = true;
                }
                if (d.dueDate != null)
                    d.dueDate = new Date(this.datePipe.transform(d.dueDate, Formats.DateTimeFormat));
            });
    }

    private enableDisableContextMenuItem(isEnable, menuName = "") {
        if (menuName != "")
            this.menuItems.forEach(d => { if (d.displayName == menuName) d.isEnable = isEnable });
        else {
            this.menuItems.forEach(d => { if (d.displayName == "Done" || d.displayName == "Process" || d.displayName == "Approve" || d.displayName == "Re-Work") d.isEnable = isEnable });

            if (this.actualButtonPanelMatrix.AllowAdd) {
                this.menuItems.forEach(d => { if (d.displayName == "Assign to Process Manager") d.isEnable = true; });
            }

        }
    }

    private setMenuItemAccess() {
        this.enableDisableContextMenuItem(false);
        /*ASR*/

        if (this.contextMenuButtonAccessMode == "done")
            this.enableDisableContextMenuItem(true, "Done");
        else if (this.contextMenuButtonAccessMode == "approve") {
            this.enableDisableContextMenuItem(true, "Approve");
            this.enableDisableContextMenuItem(true, "Re-Work");
        }

        if (this.contextMenuButtonAccessMode == "done & process") {
            this.enableDisableContextMenuItem(true, "Done");
            this.enableDisableContextMenuItem(false, "Process");
            this.enableDisableContextMenuItem(false, "Route to Setup");
        }
        else {
            this.enableDisableContextMenuItem(true, "Process");
            this.enableDisableContextMenuItem(this.enableRouteToSetup, "Route to Setup");
        }
    }

    private changeGridRowColor(context: RowClassArgs) {
        let cssName = '';
        switch (context.dataItem.colorIndicator) {
            case "RASR":
                cssName = "red";
                break;
            case "R":
                cssName = "red";
                break;
            case "A":
                cssName = "grey";
                break;
            case "B":
                cssName = "blue";
            case "M":
                cssName = "magenta";
                break;
            case "G":
                cssName = "green";
                break;
            case "P":
                cssName = "pink";
                break;
            case "T":
                cssName = "goldenBrown";
                break;
            default:
                break;
        }
        if (context.dataItem.boldIndicator) {
            cssName = cssName + " font-bold";
            if (!context.dataItem.periodEndDate)
                cssName = "pureBlueViolet";
        }
        return cssName;
    }

    public onMenuItemClicked(e) {
        this.selectedMenuItem.menuItem.displayName = e.menuItem.displayName;
        this.selectedMenuItem.menuItem.isEnable = this.menuItems.length > 0 ? this.menuItems.find(i => i.displayName == this.selectedMenuItem.menuItem.displayName) ? this.menuItems.find(i => i.displayName == this.selectedMenuItem.menuItem.displayName).isEnable : false : false;
        if (this.selectedMenuItem.menuItem.isEnable) {
            if (!this.mySelection.length || this.mySelection.length == 0)
                this.showMessage('Please select a record');
            else {
                this.multipleGroupIndicator = "N";
                switch (e.menuItem.displayName) {
                    case "Done":
                        if (!this.checkIncomingContract())
                            this.updateActivity("UpdateIncomingStatus", "ANALYST", "DONE");
                        this.updateActivity("Done");
                        break;
                    case "Process":
                        this.processContract();
                        break;
                    case "Approve":
                        if (!this.checkIncomingContract())
                            this.updateActivity("UpdateIncomingStatus", "APPROVER", "APPROVE");
                        this.dialogTitle = "Approve";
                        if (!this.checkUltimate()) {
                            this.dialogTitle = "Ultimate Override Reason";
                            this.dialogMode = "Ultimate";
                        }
                        else
                            this.updateActivity("Approve");
                        break;
                    case "Re-Work":
                        if (!this.checkIncomingContract()) {
                            if (this.mySelection.length > 1) {
                                this.showMessage("Please select only one Incoming Contract for Rework");
                                this.selectedMenuItem.menuItem.displayName = "";
                            }
                            else {
                                this.dialogTitle = "Rework Reason";
                                this.dialogMode = "Rework";
                            }
                        }
                        else {
                            this.multipleGroupIndicator = this.getGroupDifference();
                            this.dialogTitle = "Rework Reason";
                            this.dialogMode = "Rework";
                        }
                        break;
                    case "Route to Setup":
                        if (this.validateSingleRow()) {
                            if (!this.checkBlueRows()) {
                                this.showMessage("Cannot send back 'Contract Initiate route' to 'Contract Setup route'.Please de- select rows that are in 'Blue'");
                                this.selectedMenuItem.menuItem.displayName = "";
                            }
                            else
                                this.dialogTitle = this.dialogMode = "Route to Setup";
                        }
                        break;
                    case "Contract Hold":
                        this.navigateToRoute("/participation/setup-contract-hold");
                        break;
                    case "Report Hierarchy":
                        this.navigateToRoute("/participation/stmt-view-print");
                        break;
                    case "Snapshot":
                        if (this.validateSingleRow())
                            if (this.mySelection[0].groupId > 0)
                                this.dialogMode = this.dialogTitle = "Snapshot";
                            else {
                                this.showMessage("Please select a contract");
                                this.selectedMenuItem.menuItem.displayName = "";
                            }
                        break;
                    case "Payment Summary":
                        if (this.validateSingleRow()) {
                            let row = this.mySelection[0];
                            if (row.periodEndDate != null) {
                                if (row.pymtSummaryExistIndicator == true)
                                    this.downLoadFile(row.pymtSummaryFile, "PARStmtRepPath");
                                else {
                                    this.showMessage("Payment Summary not created yet. Please calculate the group and try again");
                                    this.selectedMenuItem.menuItem.displayName = "";
                                }
                            }
                            else {
                                this.showMessage("Please select a contract with a period end date on it");
                                this.selectedMenuItem.menuItem.displayName = "";
                            }
                        }
                        break;
                    case "Comments":
                        localStorage.removeItem("adjustmentReportMetadata");
                        this.navigateToRoute("/participation/setup-contract-comments");
                        break;
                    case "Abstract":
                        this.onClickAbstract();
                        break;
                    case "Assign to Process Manager":
                        if (!this.selectedRow) {
                            this.showMessage("Please select a row");
                            this.selectedMenuItem.menuItem.displayName = "";
                        }

                        //console.log(this.selectedRow.dataItem);
                        //console.log(this.selectedRow.dataItem.periodEndDate);

                        if (this.selectedRow.dataItem.status.trim() == "TO TRANSMIT") {
                            this.showMessage("Cannot Assign to Process Manager. Selected row should not be in 'TO TRANSMIT' status.");
                            this.selectedMenuItem.menuItem.displayName = "";
                        }
                        else if (this.selectedRow.dataItem.contractId == null) {
                            this.showMessage("Cannot Assign to Process Manager. Contract Group Id is missing from the record.");
                            this.selectedMenuItem.menuItem.displayName = "";
                        }
                        else if (this.selectedRow.dataItem.periodEndDate == null) {
                            this.showMessage("Cannot Assign to Process Manager. Period is missing from the record.");
                            this.selectedMenuItem.menuItem.displayName = "";
                        }
                        else {
                            let day_id: string = this.convertDateToYYYYMMDDFormat(new Date(this.selectedRow.dataItem.periodEndDate));
                            this.assignProcessMgr({ contractId: this.selectedRow.dataItem.contractId, dayId: day_id, flag: this.ActionFlags.Update });
                        }
                        break;
                    case "ASR Details":
                        if (!this.selectedRow) {
                            this.showMessage("Please select a row");
                            this.selectedMenuItem.menuItem.displayName = "";
                        }

                        //console.log(this.selectedRow.dataItem);
                        //console.log(this.selectedRow.dataItem.emailFileName);

                        if (this.selectedRow.dataItem.emailFileName == null || this.selectedRow.dataItem.emailFileName == "") {
                            this.showMessage("ASR job email file does not exist.");
                            this.selectedMenuItem.menuItem.displayName = "";
                        }
                        else {
                            this.downloadEmailFile(this.selectedRow.dataItem.emailFileName);
                        }

                        break;

                    default: break;
                }
            }
        }
        else
            this.selectedMenuItem.menuItem.displayName = "";
    }

    private downloadEmailFile(emailFileName: string) {
        this.isLoading = true;
        this.downloadS3File(emailFileName, "asr_mail_save_location");
        this.isLoading = false;
    }

    public assignProcessMgr(newUpdatedEntity: any) {
        this.isLoading = true;

        this.service.InsertUpdateData(newUpdatedEntity, "RouteContractAssignProcessMgr").subscribe(result => {
            this.message = result.json();

            if (this.message.status) {
                //this.postInsertUpdateGrid();
                this.getGridData(this.searchModel);

                this.showToastrMessage("Selected contract assigned to Process Manager", '', ToasterType.Success);
                //this.showMessage("Selected contract assigned to Process Manager.");
            }
            else {
                this.showMessage(this.message.lastUserMessage, UserMessages.showMessageTitle, this.message.userMessages);
            }

            this.isLoading = false;
        },
            function (error) {
                this.isLoading = false;
            }
        );
    }


    private processContract() {
        if (this.mySelection.length > 1) {
            let msg = "";
            for (var i = 0; i < this.mySelection.length; i++) {
                if (this.mySelection[i].popupIndicator == false || this.mySelection[i].processWindowName == "Excel Report") {
                    msg = "Please select only one row";
                    break;
                }
                else if (this.mySelection[i].colorIndicator == "T") {
                    msg = "Please select only one row for Incoming Contracts";
                    break;
                }
            }
            if (msg != "") {
                this.showMessage(msg);
                this.selectedMenuItem.menuItem.displayName = "";
                return;
            }
        }
        if (!this.checkIncomingContract()) {
            let analystApproverIndicator = ((this.mySelection[0].status == 'TO PROCESS' || this.mySelection[0].status == 'PROCESSING IN PROGRESS') ? "ANALYST" : "APPROVER");
            if (analystApproverIndicator != "ANALYST") {
                this.updateActivity("UpdateIncomingStatus", analystApproverIndicator.toUpperCase(), "PROCESS");
            }
            this.dialogTitle = "Incoming Payment";
            this.dialogMode = "IncomingPayment";
        }
        else if (!this.checkFuturePeriod()) {
            this.showMessage("Cannot process future period before processing the current period. Please de-select rows that are in 'Gray'");
            this.selectedMenuItem.menuItem.displayName = "";
        }
        else if (!this.checkDifference()) {
            this.showMessage("Period Ending and Status should be same through out your selection");
            this.selectedMenuItem.menuItem.displayName = "";
        }
        else if (!this.checkDeptDifference()) {
            this.showMessage("Cannot route multiple groups that belong to different departments at the same time. Please select groups from the same department and try again");
            this.selectedMenuItem.menuItem.displayName = "";
        }
        else if (!this.checkPriorityDifference()) {
            this.showMessage("Priority, Audit and Litigation contracts cannot be routed with other contracts. Please check your selection");
            this.selectedMenuItem.menuItem.displayName = "";
        }
        else {
            if (this.mySelection[0].popupIndicator == true) {
                switch (this.mySelection[0].processWindowName) {
                    case "Excel Report":
                        this.dialogTitle = this.dialogMode = "Process";
                        this.updateStatus();
                        break;
                    case "../par/parQueRouteConRouteDetail.asp":
                        this.dialogTitle = this.dialogMode = "Contract Routing";
                        break;
                    case "../par/parQueRouteMassBatchReq.asp":
                        this.dialogTitle = this.dialogMode = "Batch Request";
                        break;
                    case "../par/parQueRouteStmtRouteFrame.asp":
                        this.dialogTitle = this.dialogMode = "Statement Routing";
                        break;
                    default:
                        this.selectedMenuItem.menuItem.displayName = "";
                        break;
                }
            }
            else {
                if (this.mySelection[0].processWindowName == "../par/parProcStmtCalcReqFrame.asp")
                    this.updateLocalStorage("/participation/statements-process-statements");
                else if (this.mySelection[0].processWindowName == "Extend Hold")
                    this.updateLocalStorage("/participation/setup-contract-hold");
                else
                    this.updateStatus(this.mySelection[0].processWindowName);
            }
        }
    }

    private updateLocalStorage(routeUrl) {
        localStorage.setItem("selectedContractGroup", JSON.stringify({
            "contractGroupName": this.mySelection[0].groupDesc, "groupId": this.mySelection[0].groupId, "contractNumber": this.mySelection[0].contractNumber,
            "contractId": this.mySelection[0].contractId, "stakeHolderName": null, "cgFlag": 'C', "nodeDescription": null
        }));
        localStorage.removeItem("selectedNode");
        localStorage.removeItem("selectedSetupStmtNode");
        localStorage.removeItem("selectedSetupStmtItemHierarchy");
        localStorage.removeItem("adjustmentReportMetadata");
        this.globalSettings.currentScreen.routelink = routeUrl;
        this.navigateToParentChildPage(this.globalSettings, this.zone);
    }

    private updateStatus(processWindow = null) {
        this.isLoading = true;
        this.service.InsertUpdateData({ Flag: this.ActionFlags.Update, updateMode: "UpdateProcessStatus", contractNumber: this.mySelection[0].routeControlId, boldIndicatorValue: (this.mySelection[0].approverLevel ? (this.mySelection[0].boldIndicator == true ? "B" : "U") : "") }, this.controllerName).subscribe(result => {
            this.message = result.json();
            if (this.message.status) {
                if (processWindow) {
                    if (processWindow == "../par/parSetConConHierFrame.asp")
                        this.updateLocalStorage("/participation/setup-contract");
                }
            }
            else
                this.showMessage(this.message.lastUserMessage, UserMessages.showMessageTitle, this.message.userMessages);
            this.isLoading = false;
        }, function (error) { this.isLoading = false; });
    }

    private navigateToRoute(routeURL) {
        if (this.validateSingleRow()) {
            localStorage.setItem("selectedContractGroup", JSON.stringify({
                "contractGroupName": this.mySelection[0].groupDesc, "groupId": this.mySelection[0].groupId, "contractNumber": this.mySelection[0].contractNumber,
                "contractId": this.mySelection[0].contractId, "stakeHolderName": null, "cgFlag": 'C', "nodeDescription": null
            }));
            localStorage.setItem("routeQueueMetaData", JSON.stringify({
                "contractGroupName": this.mySelection[0].groupDesc, "groupId": this.mySelection[0].groupId, "contractNumber": this.mySelection[0].contractNumber,
                "contractId": this.mySelection[0].contractId, "stakeHolderName": null, "cgFlag": 'C', "nodeDescription": null
            }));
            this.globalSettings.currentScreen.routelink = routeURL;
            this.navigateToParentChildPage(this.globalSettings, this.zone);
        }
    }

    private validateSingleRow() {
        if (this.mySelection.length > 1) {
            this.showMessage("Please select only one row");
            return false;
        }
        if (!this.checkIncomingContract()) {
            this.showMessage("Not applicable for Incoming Contracts");
            return false;
        }
        return true;
    }

    private onClickAbstract() {
        if (this.validateSingleRow())
            if (this.mySelection[0].groupId > 0) {
                let abstractResult;
                this.isLoading = true;
                this.service.SearchDataForDetail({ nodeId1: this.searchModel.contractId, nodeType: 'Abstract' }, 'SetupContract').subscribe(result => {
                    if (result.json().message.status) {
                        abstractResult = result.json().entity;
                        if (abstractResult.abstractEntity)
                            this.downLoadFile(abstractResult.abstractEntity.abstractURL.slice(2), "PARAbstractPdfPath");
                        else
                            this.showMessage("An Abstract has not been uploaded for this contract.");
                    }
                    else
                        this.showMessage(result.json().message.lastUserMessage, UserMessages.showMessageTitle, result.json().message.userMessages);
                    this.isLoading = false;
                }, errData => { this.isLoading = false; });
            }
            else
                this.showMessage("Please select a contract");
    }

    private checkIncomingContract() {
        return (this.mySelection.filter(d => (!d.routeControlId || d.routeControlId.length == 0)).length > 0 ? false : true);
    }

    private checkFuturePeriod() {
        return (this.mySelection.filter(d => d.colorIndicator == "A").length > 0 ? false : true);
    }

    private checkUltimate() {
        return (this.mySelection.filter(d => d.colorIndicator == "R").length > 0 ? false : true);
    }

    private checkBlueRows() {
        return (this.mySelection.filter(d => d.colorIndicator == "B").length > 0 ? false : true);
    }

    private checkDifference() {
        for (var i = 0; i < this.mySelection.length; i++) {
            if (i > 0 && ((this.mySelection[i].periodEndDate ? this.convertDateToYYYYMMDDFormat(this.mySelection[i].periodEndDate) : "") != (this.mySelection[i - 1].periodEndDate ? this.convertDateToYYYYMMDDFormat(this.mySelection[i - 1].periodEndDate) : "") || this.mySelection[i].status != this.mySelection[i - 1].status))
                return false;
        }
        return true;
    }

    private getGroupDifference() {
        let multipleGroupIndicator = "N";
        var previousGroupId = "";
        var ctr = 0;
        this.mySelection.forEach(d => {
            if (ctr > 0 && (d.groupId != previousGroupId))
                multipleGroupIndicator = "Y"
            previousGroupId = d.periodEndDate;
            ctr++;
        });
        return multipleGroupIndicator;
    }

    private checkDeptDifference() {
        if (this.mySelection[0].processWindowName == "../par/parQueRouteStmtRouteFrame.asp")
            return true;
        let previousDept = "";
        var currentDept = "";
        for (var i = 0; i < this.mySelection.length; i++) {
            currentDept = this.mySelection[i].contractNumber.substring(0, 1);
            if (i > 0)
                if (currentDept != previousDept)
                    return false;
            previousDept = currentDept;
        }
        return true;
    }

    private checkPriorityDifference() {
        if (this.mySelection[0].processWindowName != "../par/parQueRouteStmtRouteFrame.asp")
            return true;
        var previousPriority;
        for (var i = 0; i < this.mySelection.length; i++) {
            if ((i > 0) && (previousPriority == false && this.mySelection[i].priorFlag == true) || (previousPriority == true && this.mySelection[i].priorFlag == false))
                return false;
            previousPriority = this.mySelection[i].priorFlag;
        }
        return true;
    }

    private checkButtonDifference() {
        if (this.mySelection.length > 0) {
            var doneIndicator = this.mySelection[0].doneIndicator;
            var reworkIndicator = this.mySelection[0].reworkIndicator;
            var approveIndicator = this.mySelection[0].approveIndicator;
            var processIndicator = this.mySelection[0].status;
            for (var i = 0; i < this.mySelection.length; i++) {
                if (i > 0 && (this.mySelection[i].doneIndicator != doneIndicator || this.mySelection[i].reworkIndicator != reworkIndicator || this.mySelection[i].approveIndicator != approveIndicator))
                    return false;
            }
            this.contextMenuButtonAccessMode = "";
            if (doneIndicator == true)
                this.contextMenuButtonAccessMode = "done";
            else if (reworkIndicator == true || approveIndicator == true)
                this.contextMenuButtonAccessMode = "approve";
            else if (processIndicator == "TO TRANSMIT")
                this.contextMenuButtonAccessMode = "process";
            if ((doneIndicator == 1) && (processIndicator == "TO TRANSMIT"))
                this.contextMenuButtonAccessMode = "done & process";
            return true;
        }
    }

    public onRightClick(e) {
        if (!this.mySelection.length || this.mySelection.length == 0) {
            this.selectedMenuItem.menuItem.displayName = "";
        }
        else
            if (this.checkDifference() == false)
                this.enableDisableContextMenuItem(false);
            else {
                if (this.checkButtonDifference() == false)
                    this.enableDisableContextMenuItem(false);
                else
                    if (this.checkFuturePeriod() == false)
                        this.enableDisableContextMenuItem(false);
                    else
                        this.setMenuItemAccess();
            }
    }

    private onMultiselect(selectedItems) {
        this.mySelection = selectedItems;
    }

    private closeDlg() {
        if (this.dialogMode == 'Process')
            this.onClickSearch();
        this.dialogMode = this.dialogTitle = "";
        this.selectedMenuItem.menuItem.displayName = "";
    }

    postonClose() {
        this.selectedMenuItem.menuItem.displayName = "";
    }

    private onclickSaveSuccess(message) {
        if (message.status) {
            this.showToastrMessage(message.lastUserMessage, '', ToasterType.Success);
            this.close();
            this.closeDlg();
            this.onClickSearch();
        }
        else
            this.showMessage(message.lastUserMessage, UserMessages.showMessageTitle, message.userMessages);
    }

    private updateActivity(mode, calledBy = null, button = null) {
        this.isLoading = true;
        let routeControlIdStr;
        if (this.mySelection.length == 1)
            routeControlIdStr = this.mySelection[0].routeControlId;
        else
            this.mySelection.forEach(d => { routeControlIdStr = routeControlIdStr + routeControlIdStr == "" ? "" : "~" + d.routeControlId });
        this.service.InsertUpdateData({ Flag: this.ActionFlags.Update, updateMode: mode, contractNumber: routeControlIdStr, dayId: this.mySelection[0].dayId, calledBy: calledBy, button: button }, this.controllerName).subscribe(result => {
            this.message = result.json();
            if (this.message.status) {
                if (button != null || ((mode == "Done" || mode == "Approve") && button == null))
                    this.onClickSearch();
                this.showToastrMessage(this.message.lastUserMessage, '', ToasterType.Success);
            }
            else {
                this.showMessage(this.message.lastUserMessage, UserMessages.showMessageTitle, this.message.userMessages);
                this.disableSaveButton = false;
            }
            this.isLoading = false;
        }, function (error) { this.isLoading = false; });
    }

    @HostListener('window:keydown', ['$event']) handleShortcutKey(evt) {
        if (evt.altKey) {
            if (!evt) evt = event;
            evt.preventDefault();
            if (this.selectedMenuItem.menuItem.displayName == "") {
                switch (evt.keyCode) {
                    case KeyCodes.D:
                        this.selectedMenuItem.menuItem.displayName = "Done";
                        break;
                    case KeyCodes.P:
                        this.selectedMenuItem.menuItem.displayName = "Process";
                        break;
                    case KeyCodes.A:
                        this.selectedMenuItem.menuItem.displayName = "Approve";
                        break;
                    case KeyCodes.W:
                        this.selectedMenuItem.menuItem.displayName = "Re-Work";
                        break;
                    case KeyCodes.S:
                        this.selectedMenuItem.menuItem.displayName = "Route to Setup";
                        break;
                    case KeyCodes.O:
                        this.selectedMenuItem.menuItem.displayName = "Contract Hold";
                        break;
                    case KeyCodes.R:
                        this.selectedMenuItem.menuItem.displayName = "Report Hierarchy";
                        break;
                    case KeyCodes.C:
                        this.selectedMenuItem.menuItem.displayName = "Comments";
                        break;
                    default:
                }
                if (this.selectedMenuItem.menuItem.displayName != "") {
                    this.onRightClick(null);
                    this.selectedMenuItem.menuItem.isEnable = this.menuItems.length > 0 ? this.menuItems.find(i => i.displayName == this.selectedMenuItem.menuItem.displayName) ? this.menuItems.find(i => i.displayName == this.selectedMenuItem.menuItem.displayName).isEnable : false : false;
                    this.onMenuItemClicked(this.selectedMenuItem);
                }
            }
        }
    }

    public onChangeContractGroup(value) {
        this.searchModel.groupId = value ? value : null;
        this.searchModel.contractGroupName = this.getItemData(this.autoDataSource.contractGroupList, value, null);
    }

    public onFilterContractGroup(value) {
        if (value.trim().length >= 2) {
            this.searchModel.contractGroupName = value.trim();
            this.autoservice.GetListItemData({ itemData: this.searchModel.contractGroupName }, ApiActionName.GetPrintStmtContractGroupList).subscribe(result => {
                this.autoDataSource.contractGroupList = result.json();
            }, errData => { this.isLoading = false; });
        }
    }

    GridModel = [
        { field: 'contractNumber', title: 'Contract Number', width: 130, filterable: true },
        { field: 'groupDesc', title: 'Contract Group Desc', width: 150, filterable: true },
        { field: 'participant', title: 'Participant', width: 180, filterable: true },
        { field: 'periodEndDate', title: 'Period Ending', width: 95, filterable: true, filter: "date", format: "{0:MM/dd/yyyy}" },
        { field: 'dueDate', title: 'Due Date', width: 85, filterable: true, filter: "date", format: "{0:MM/dd/yyyy}" },
        { field: 'status', title: 'Status', width: 120, filterable: true },
        { field: 'assigendUser', title: 'Assigned To', width: 180, filterable: true },
        { field: 'routeDesc', title: 'Route', width: 250, filterable: true },
        { field: 'activityComment', title: 'Activity Comment', width: 250, filterable: true },
        { field: 'financialStatus', title: 'Financial Status', width: 150, filterable: true },
        { field: 'processMode', title: 'Group Type', width: 150, filterable: true },
        { field: 'priorityIndicator', title: 'Priority', width: 60, filterable: true },
        { field: 'litigationIndicator', title: 'Litigation', width: 70, filterable: true },
        { field: 'auditIndicator', title: 'Audit', width: 60, filterable: true },
        { field: 'boldIndicator', title: 'Bold Indicator', width: 50, filterable: true },
        { field: 'holdIndicator', title: 'Hold Indicator', width: 50, filterable: true },
        { field: 'pymtSummaryExistIndicator', title: 'Payment Summary Exist Indicator', width: 50, filterable: true },
        { field: 'summStmtRptIndicator', title: 'Payment Summary File Indicator', width: 50, filterable: true },
        { field: 'emailFileName', title: 'Email File Name', width: 50, filterable: true }
    ]
}

class Entity { }

class SearchModel {
    groupTypeCd: string = null;
    groupTypeData: string = null;
    contractGroupName: string = null;
    periodEndDate: Date = null;
    periodEndDateFormatted: string = null;
    priority: boolean = false;
    audit: boolean = false;
    litigation: boolean = false;
    descending: boolean = false;
    BackupIndicator: boolean = false;
    userDetail: any = [];
}

class AutoDataSource {
    groupTypeList: Array<ItemData> = [];
    financialStatusList: Array<ItemData> = [];
    sortOrderList: Array<ItemData> = [];
    contractGroupList: Array<ItemData> = [];
} 