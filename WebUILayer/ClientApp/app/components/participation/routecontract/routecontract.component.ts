import { Component, ViewContainerRef, Router, ViewChild, AfterViewInit, NgZone } from '../../angular.component';
import { DialogService, RowClassArgs } from '../../kendo.component';
import { BaseComponent, ItemData, ItemDataWithSort } from '../../common/base.component';
import { ParisDBService, AuthenticationService, AutocompleteService } from '../../../../providers/providers.component';
import { GlobalSettings } from '../../../config/global-settings';
import { ToastsManager, ToastOptions } from 'ng2-toastr/ng2-toastr';
import { ApiActionName, UserMessages, Formats, ToasterType, KeyCodes } from '../../common/constants';
import { forkJoin } from 'rxjs/observable/forkJoin';
import { MenuItems } from "../../common/contextmenu.component";
import { Renderer2 } from '@angular/core';
import { HostListener } from '@angular/core';

@Component({
    selector: 'routecontract',
    templateUrl: './routecontract.component.html',
    host: { '(window:resize)': 'onWindowResize($event)' }
})

export class RouteContractComponent extends BaseComponent {
    private flyOffMode: string = '';
    private tempFlyoffRow: any;
    private autoDataSource: AutoDataSource;
    private isOpenReassign = false;
    private isOpenAssignOTS = false;
    private isOpenRoute = false;

    constructor(public _router: Router, public aservice: AuthenticationService, public _message: DialogService, public toastr: ToastsManager, public vcr: ViewContainerRef, public toastrOptions: ToastOptions, private globalSettings: GlobalSettings, public service: ParisDBService, private autoservice: AutocompleteService, public renderer: Renderer2, private zone: NgZone) {
        super(_router, aservice, _message, toastr, vcr, toastrOptions, service);
        this.isLoading = true;
        this.autoDataSource = new AutoDataSource();
        this.entity = new Entity();
        this.config.rowCallback = this.changeGridRowColor;
        this.searchModel = new SearchModel();
        this.config.screenName = "Route Contract";
        this.menuItems = [
            { displayName: 'Re-Assign', index: 1, isEnable: true, shortCutKey: 'Alt + E' },
            { displayName: 'Route', index: 2, isEnable: true, shortCutKey: 'Alt + R' },
            { displayName: 'History', index: 3, isEnable: true, shortCutKey: 'Alt + H' },
            { displayName: 'Assign OTS Group', index: 4, isEnable: false },
            { displayName: 'Snapshot', index: 5, isEnable: false },
            { displayName: 'Contract Hold', index: 6, isEnable: false, shortCutKey: 'Alt + O' },
            { displayName: 'Comments', index: 7, isEnable: true, shortCutKey: 'Alt + C' },
            { displayName: 'Initiate Route', index: 8, isEnable: false },
            { displayName: 'Assign to Process Manager', index: 9, isEnable: false },
            { displayName: 'ASR Details', index: 10, isEnable: true }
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

    ngOnDestroy() {
        this.selectedMenuItem.menuItem.displayName = "";
    }

    private setSearchModel() {
        this.searchModel = JSON.parse(localStorage.getItem("routeContractSearchContext"));
        if (this.searchModel) {
            if (this.searchModel.periodEndDate)
                this.searchModel.periodEndDate = this.searchModel.selectedPeriodEnd = this.searchModel.dayId = null;
        }
        else
            this.searchModel = new SearchModel();
    }

    private fillAutoComplete() {
        this.autoDataSource = new AutoDataSource();
        this.isLoading = true;
        forkJoin([this.autoservice.GetListItemData({ ItemData: 'PART_GROUP_TYPE', itemValue: '1' }, ApiActionName.GetMarketSystemCodeDescriptionList),
        this.autoservice.GetListItemData({ ItemData: 'FINANCIAL_STATUS' }, ApiActionName.GetSystemCodeNetList),
        this.autoservice.GetListItemData({ ItemData: 'INITIAL_STATUS', itemValue: '1' }, ApiActionName.GetSystemCodeListCommonCode),
        this.autoservice.GetListItemData({ ItemData: 'DEPT', itemValue: '1' }, ApiActionName.GetSystemCodeListCommonCode),
        this.autoservice.GetListItemData({}, ApiActionName.GetJobCategoryList),
        this.autoservice.GetListItemData({}, ApiActionName.GetRouteList)]
        ).subscribe(results => {
            this.autoDataSource.groupTypeList = results[0].json();
            this.autoDataSource.financialStatusList = results[1].json();
            this.autoDataSource.statusList = results[2].json();
            this.autoDataSource.jobCategoryList = results[4].json();
            this.autoDataSource.routeList = results[5].json();
            let temprespDeptData = [];
            results[3].json().forEach(d => {
                if (d.itemData.toUpperCase() == "LN PARTICIPATIONS" || d.itemData.toUpperCase() == "CP PARTICIPATIONS" || d.itemData.toUpperCase() == "HV PARTICIPATIONS" || d.itemData.toUpperCase() == "TV PARTICIPATIONS" || d.itemData.toUpperCase() == "TH PARTICIPATIONS") {
                    temprespDeptData.push(d);
                }
            });
            this.autoDataSource.respDeptList = temprespDeptData;
            if (localStorage.getItem("routeContractSearchContext")) {
                this.onClickSearch();
                this.searchModel.groupTypeData = this.getItemData(this.autoDataSource.groupTypeList, this.searchModel.partGroupTypeCode, null);
                this.searchModel.selectedFinancialStatusData = this.getItemData(this.autoDataSource.financialStatusList, this.searchModel.financialStatusCode, null);
                this.searchModel.selectedStatusData = this.getItemData(this.autoDataSource.statusList, this.searchModel.statusCode, null);
                this.searchModel.selectedRouteData = this.getItemData(this.autoDataSource.routeList, this.searchModel.routeCode, null);
                this.searchModel.selectedJobData = this.getItemData(this.autoDataSource.jobCategoryList, this.searchModel.jobCategoryCode, null);
                this.searchModel.selectedRespDeptData = this.getItemData(this.autoDataSource.respDeptList, this.searchModel.deptCode, null);
            }
            else
                this.isLoading = false;
            this.setButtonPanelAccess(true, true, true);
        }, errData => { this.isLoading = false; this.setButtonPanelAccess(true, true, true); });
    }

    private onGroupTypeChange(value) {
        this.searchModel.partGroupTypeCode = value ? value : null;
        this.searchModel.groupTypeData = this.getItemData(this.autoDataSource.groupTypeList, value, null);
    }

    private onFinancialStatusChange(value) {
        this.searchModel.financialStatusCode = value ? value : null;
        this.searchModel.selectedFinancialStatusData = this.getItemData(this.autoDataSource.financialStatusList, value, null);
    }

    private onStatusChange(value) {
        this.searchModel.statusCode = value ? value : null;
        this.searchModel.selectedStatusData = this.getItemData(this.autoDataSource.statusList, value, null);
    }

    private onRouteChange(value) {
        this.searchModel.routeCode = value ? value : null;
        this.searchModel.selectedRouteData = this.getItemData(this.autoDataSource.routeList, value, null);
    }

    private onJobCategoryChange(value) {
        this.searchModel.jobCategoryCode = value ? value : null;
        this.searchModel.selectedJobData = this.getItemData(this.autoDataSource.jobCategoryList, value, null);
        this.searchModel.respDeptCode = value ? this.autoDataSource.jobCategoryList.find(i => i.itemValue == value).sort : null;
    }

    private onrespDeptChange(value) {
        this.searchModel.deptCode = value ? value : null;
        this.searchModel.selectedRespDeptData = this.getItemData(this.autoDataSource.respDeptList, value, null);
    }

    private onClickSearch() {
        if (!this.validateDate(this.searchModel.periodEndDate)) {
            if (this.searchModel.periodEndDate == Formats.DatePlaceHolder)
                this.onPeriodEndDateChange(null);
            else {
                this.isLoading = false;
                this.showMessage("Invalid period end date").subscribe(result => {
                    this.setFocusAfterValidation("periodEndDate");
                });
                return;
            }
        }
        if (!this.searchModel.deptCode && !this.searchModel.dayId && !this.searchModel.groupId && !this.searchModel.routeCode && !this.searchModel.jobCategoryCode && !this.searchModel.statusCode
            && !this.searchModel.assignedUserId && !this.searchModel.financialStatusCode && !this.searchModel.partGroupTypeCode) {
            this.isLoading = false;
            this.showMessage("Please select atleast one criteria").subscribe(result => {
                this.setFocusAfterValidation("RespDept");
            });
            return;
        }
        if (this.searchModel.periodEndDate) {
            this.isLoading = true;
            this.service.GetData({ IsValidDate: this.searchModel.dayId }, "SharedServices", "GetDateValidationResult").subscribe(result => {
                if (!result.json().entity) {
                    this.isLoading = false;
                    this.showMessage("Please enter a valid period").subscribe(result => {
                        this.setFocusAfterValidation("periodEndDate");
                    });
                    return;
                }
                else
                    this.setLocalStorageAndGetGrid();
            }, errData => { this.isLoading = false; });
        }
        else
            this.setLocalStorageAndGetGrid();
    }

    private setLocalStorageAndGetGrid() {
        localStorage.setItem("routeContractSearchContext", JSON.stringify({
            "assignedUser": this.searchModel.assignedUser, "assignedUserId": this.searchModel.assignedUserId, "audit": this.searchModel.audit, "contractGroupName": this.searchModel.contractGroupName,
            "respDeptCode": this.searchModel.respDeptCode, "financialStatusCode": this.searchModel.financialStatusCode, "groupId": this.searchModel.groupId, "jobCategoryCode": this.searchModel.jobCategoryCode,
            "litigation": this.searchModel.litigation, "otsIndicator": this.searchModel.otsIndicator, "partGroupTypeCode": this.searchModel.partGroupTypeCode, "priority": this.searchModel.priority,
            "routeCode": this.searchModel.routeCode, "statusCode": this.searchModel.statusCode, deptCode: this.searchModel.deptCode, "dayId": this.searchModel.dayId, "periodEndDate": this.searchModel.periodEndDate,
            "selectedPeriodEnd": this.searchModel.selectedPeriodEnd
        }));
        this.getGridData(this.searchModel);
    }

    private onClickReset() {
        this.onClickResetSearch(this.globalSettings, this.renderer);
        this.entity = new Entity();
        this.searchModel = new SearchModel();
        localStorage.removeItem("routeContractSearchContext");
        this.setButtonPanelAccess(true, true, true);
    }

    public postClearFlyOffSearch(source) {
        switch (source) {
            case "assignedUser":
                this.searchModel.assignedUser = this.searchModel.assignedUserId = null;
                break;
            case "contractgroup":
                this.searchModel.groupId = this.searchModel.contractGroupName = null;
                break;
            default: break;
        }
    }

    private openFlyoffSearch(mode) {
        this.flyOffMode = mode;
    }

    private closeSearch() {
        this.flyOffMode = "";
        this.tempFlyoffRow = null;
        this.isOpenReassign = false;
        this.isOpenAssignOTS = false
        this.isOpenRoute = false;
        this.selectedMenuItem.menuItem.displayName = "";
    }

    private onClickFlyoffRow(e) {
        this.tempFlyoffRow = e;
    }

    private ondblClickflyoff(e) {
        switch (this.flyOffMode) {
            case "assignedUser":
                this.searchModel.assignedUser = e.dataItem.userName;
                this.searchModel.assignedUserId = e.dataItem.userId;
                break;
            case "contractgroup":
                this.searchModel.groupId = e.dataItem.contractGroupId;
                this.searchModel.contractGroupName = e.dataItem.contractGroupName;
                break;

            default: break;
        }
        this.closeSearch();
    }

    private onFlyOffOk() {
        if (!this.tempFlyoffRow) {
            this.showMessage(UserMessages.okselectRecord);
            return;
        }
        this.ondblClickflyoff(this.tempFlyoffRow);
    }


    private onPeriodEndDateChange(value) {
        value = this.setLastDayOfMonth(value);
        this.searchModel.selectedPeriodEnd = value;
        this.searchModel.periodEndDate = value ? this.ConvertToStringDateFormatFullLength(value) : null;
        this.searchModel.dayId = value ? this.convertDateToYYYYMMDDFormat(value) : null;
    }

    private onPeriodEndDateClear() {
        this.searchModel.periodEndDate = this.searchModel.selectedPeriodEnd = this.searchModel.dayId = null;
    }

    public processGridResultBeforeLoadData() {
        if (this.GridResult)
            this.GridResult.forEach((d) => {
                if (d.periodEndDate != null)
                    d.periodEndDate = new Date(this.datePipe.transform(d.periodEndDate, Formats.DateFormat));
                if (d.dueDate != null)
                    d.dueDate = new Date(this.datePipe.transform(d.dueDate, Formats.DateTimeFormat));
                d.priorityData = d.priority == true ? "Yes" : "No";
                d.litigationData = d.litigation == true ? "Yes" : "No";
                d.auditData = d.audit == true ? "Yes" : "No";
            });
    }

    private changeGridRowColor(context: RowClassArgs) {
        let cssName = '';
        switch (context.dataItem.colorIndicator) {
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
            if (context.dataItem.periodEndDate = 0)
                cssName = "pureBlueViolet";
        }
        return cssName;
    }

    public onMenuItemClicked(e) {
        if (!this.selectedRow) {
            this.showMessage("Please select a row");
            this.selectedMenuItem.menuItem.displayName = "";
            return false;
        }
        switch (e.menuItem.displayName) {
            case "Re-Assign":
                if (this.checkFuturePeriod()) {
                    this.showMessage("Cannot select future period. Please de-select rows that are in 'Gray'");
                    this.selectedMenuItem.menuItem.displayName = "";
                }
                else if (this.checkIncomingContract()) {
                    this.showMessage("Not applicable for Incoming Contracts");
                    this.selectedMenuItem.menuItem.displayName = "";
                }
                else if (this.entity.enableReassignInd == "N") {
                    this.showMessage("Cannot ReAssign when the selected contract is in 'Contract / OTS Initiate Route' or 'Contract / OTS Setup Route'");
                    this.selectedMenuItem.menuItem.displayName = "";
                }
                else
                    this.isOpenReassign = true;
                break;
            case "Route":
                if (this.checkFuturePeriod()) {
                    this.showMessage("Cannot select future period. Please de-select rows that are in 'Gray'");
                    this.selectedMenuItem.menuItem.displayName = "";
                }
                else if (this.checkIncomingContract()) {
                    this.showMessage("Not applicable for Incoming Contracts");
                    this.selectedMenuItem.menuItem.displayName = "";
                }
                else
                    this.isOpenRoute = true;
                break;
            case "History":
                if (this.checkIncomingContract()) {
                    this.showMessage("Not applicable for Incoming Contracts");
                    this.selectedMenuItem.menuItem.displayName = "";
                }
                else if (!this.entity.contractId) {
                    this.showMessage("Cannot view history at Contract Group level");
                    this.selectedMenuItem.menuItem.displayName = "";
                }
                else {
                    localStorage.setItem("routeContractMetaData", JSON.stringify({
                        "contractGroupName": this.searchModel.contractGroupName, "contractId": this.selectedRow.dataItem.contractId,
                        "contractNumber": this.selectedRow.dataItem.contractNumber, "participant": this.selectedRow.dataItem.participant,
                        "periodEndDate": this.ConvertToStringDateFormatFullLength(this.selectedRow.dataItem.periodEndDate)
                    }));
                    this.globalSettings.currentScreen.routelink = "/participation/setup-contract-history";
                    this.navigateToParentChildPage(this.globalSettings, this.zone);
                }
                break;
            case "Assign OTS Group":
                if (this.checkFuturePeriod())
                    this.showMessage("Cannot select future period. Please de-select rows that are in 'Gray'");
                else if (this.checkIncomingContract())
                    this.showMessage("Not applicable for Incoming Contracts");
                else if (this.entity.routeType != "OTS CONTRACT INITIATE" || this.entity.colorIndicator != "G")
                    this.showMessage("Please select only rows that are in 'Light Green'");
                else
                    this.isOpenAssignOTS = true;
                break;
            case "Snapshot":
                if (this.checkFuturePeriod())
                    this.showMessage("Cannot select future period. Please de-select rows that are in 'Gray'");
                else if (this.checkIncomingContract())
                    this.showMessage("Not applicable for Incoming Contracts");
                else { }
                break;
            case "Contract Hold":
                if (!this.selectedRow) {
                    this.showMessage("Please select a row");
                    this.selectedMenuItem.menuItem.displayName = "";
                }
                else if (this.checkIncomingContract()) {
                    this.showMessage("Not applicable for Incoming Contracts");
                    this.selectedMenuItem.menuItem.displayName = "";
                }
                else {
                    localStorage.setItem("routeContractMetaData", JSON.stringify({ "contractGroupName": this.searchModel.contractGroupName, "contractGroupId": this.searchModel.groupId }));
                    this.globalSettings.currentScreen.routelink = "/participation/route-onhold";
                    this.navigateToParentChildPage(this.globalSettings, this.zone);
                }
                break;
            case "Comments":
                if (!this.selectedRow) {
                    this.showMessage("Please select a row");
                    this.selectedMenuItem.menuItem.displayName = "";
                }
                else if (this.checkIncomingContract()) {
                    this.showMessage("Not applicable for Incoming Contracts");
                    this.selectedMenuItem.menuItem.displayName = "";
                }
                else {
                    localStorage.removeItem("adjustmentReportMetadata");
                    localStorage.setItem("routeContractMetaData", JSON.stringify({
                        "contractGroupName": this.selectedRow.dataItem.groupDesc, "groupId": this.selectedRow.dataItem.groupId
                    }));
                    this.globalSettings.currentScreen.routelink = "/participation/setup-contract-comments";
                    this.navigateToParentChildPage(this.globalSettings, this.zone);
                }
                break;
            case "Initiate Route":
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

            default:
                break;
        }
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

    public postSetButtonPanelAccess() {
        if (this.actualButtonPanelMatrix.AllowEdit) {
            this.menuItems.forEach(d => { if (d.displayName == "Assign to Process Manager") d.isEnable = true; });
        }

        this.actualButtonPanelMatrix.AllowDelete = false;
        this.actualButtonPanelMatrix.AllowEdit = false;

        if (this.actualButtonPanelMatrix.AllowAdd)
            this.menuItems.forEach(d => { if (d.displayName == "Assign OTS Group" || d.displayName == "Contract Hold") d.isEnable = true; });
        else
            this.menuItems.forEach(d => { if (d.displayName == "Assign OTS Group" || d.displayName == "Contract Hold") d.isEnable = false; });
    }

    @HostListener('window:keydown', ['$event']) handleShortcutKey(evt) {
        if (evt.altKey) {
            if (!evt) evt = event;
            evt.preventDefault();
            if (this.selectedMenuItem.menuItem.displayName == "") {
                switch (evt.keyCode) {
                    case KeyCodes.E:
                        this.selectedMenuItem.menuItem.displayName = "Re-Assign";
                        this.selectedMenuItem.menuItem.isEnable = this.menuItems.length > 0 ? this.menuItems.find(i => i.displayName == this.selectedMenuItem.menuItem.displayName) ? this.menuItems.find(i => i.displayName == this.selectedMenuItem.menuItem.displayName).isEnable : false : false;
                        this.onMenuItemClicked(this.selectedMenuItem);
                        break;
                    case KeyCodes.R:
                        this.selectedMenuItem.menuItem.displayName = "Route";
                        this.selectedMenuItem.menuItem.isEnable = this.menuItems.length > 0 ? this.menuItems.find(i => i.displayName == this.selectedMenuItem.menuItem.displayName) ? this.menuItems.find(i => i.displayName == this.selectedMenuItem.menuItem.displayName).isEnable : false : false;
                        this.onMenuItemClicked(this.selectedMenuItem);
                        break;
                    case KeyCodes.H:
                        this.selectedMenuItem.menuItem.displayName = "History";
                        this.selectedMenuItem.menuItem.isEnable = this.menuItems.length > 0 ? this.menuItems.find(i => i.displayName == this.selectedMenuItem.menuItem.displayName) ? this.menuItems.find(i => i.displayName == this.selectedMenuItem.menuItem.displayName).isEnable : false : false;
                        this.onMenuItemClicked(this.selectedMenuItem);
                        break;
                    case KeyCodes.O:
                        this.selectedMenuItem.menuItem.displayName = "Contract Hold";
                        this.selectedMenuItem.menuItem.isEnable = this.menuItems.length > 0 ? this.menuItems.find(i => i.displayName == this.selectedMenuItem.menuItem.displayName) ? this.menuItems.find(i => i.displayName == this.selectedMenuItem.menuItem.displayName).isEnable : false : false;
                        this.onMenuItemClicked(this.selectedMenuItem);
                        break;
                    case KeyCodes.C:
                        this.selectedMenuItem.menuItem.displayName = "Comments";
                        this.selectedMenuItem.menuItem.isEnable = this.menuItems.length > 0 ? this.menuItems.find(i => i.displayName == this.selectedMenuItem.menuItem.displayName) ? this.menuItems.find(i => i.displayName == this.selectedMenuItem.menuItem.displayName).isEnable : false : false;
                        this.onMenuItemClicked(this.selectedMenuItem);
                        break;
                    default:
                }
            }
        }

    }

    private checkFuturePeriod() {
        if (this.selectedRow.dataItem.colorIndicator == "A")
            return true;
        return false;
    }

    private checkIncomingContract() {
        if (!this.selectedRow.dataItem.routeControlId)
            return true;
        return false;
    }

    private onclickSaveSuccess(message) {
        this.showToastrMessage(message.lastUserMessage, '', ToasterType.Success);
        this.getGridData(this.searchModel);
        this.closeDlg();
    }

    private closeDlg() {
        this.isOpenReassign = false;
        this.isOpenAssignOTS = false;
        this.isOpenRoute = false;
        this.selectedMenuItem.menuItem.displayName = "";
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
        { field: 'routeDesc', title: 'Route', width: 200, filterable: true },
        { field: 'jobCategory', title: 'Job Category', width: 150, filterable: true },
        { field: 'assigendUser', title: 'Assigned User', width: 180, filterable: true },
        { field: 'activityComment', title: 'Activity Comment', width: 250, filterable: true },
        { field: 'financialStatus', title: 'Financial Status', width: 150, filterable: true },
        { field: 'processMode', title: 'Group Type', width: 150, filterable: true },
        { field: 'priorityData', title: 'Priority', width: 60, filterable: true },
        { field: 'litigationData', title: 'Litigation', width: 70, filterable: true },
        { field: 'auditData', title: 'Audit', width: 60, filterable: true },
        { field: 'emailFileName', title: 'Email File Name', width: 50, filterable: true }
    ]
}

class Entity { }

class SearchModel {
    deptCode: string = null;
    respDeptCode: string = null;
    statusCode: string = null;
    routeCode: string = null;
    jobCategoryCode: string = null;
    assignedUserId: string = null;
    assignedUser: string = null;
    financialStatusCode: string = null;
    partGroupTypeCode: string = null;
    priority: boolean = false;
    audit: boolean = false;
    litigation: boolean = false;
    descending: boolean = false;
    otsIndicator: boolean = false;
    dayId: string = null;
    periodEndDate: string = null;
    selectedPeriodEnd: Date = null;
}

class AutoDataSource {
    groupTypeList: Array<ItemData> = [];
    financialStatusList: Array<ItemData> = [];
    statusList: Array<ItemData> = [];
    respDeptList: Array<ItemData> = [];
    routeList: Array<ItemData> = [];
    jobCategoryList: Array<ItemDataWithSort> = [];
    contractGroupList: Array<ItemData> = [];
} 