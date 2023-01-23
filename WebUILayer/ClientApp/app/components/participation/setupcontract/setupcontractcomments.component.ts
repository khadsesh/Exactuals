import { Component, ViewContainerRef, NgZone, Router, ViewChild, Renderer } from '../../angular.component';
import { DialogService, PDFExportModule, exportPDF, PDFOptions } from '../../kendo.component';
import { BaseComponent, ItemData, ItemDataComplex } from '../../common/base.component';
import { ParisDBService, AuthenticationService } from '../../../../providers/providers.component';
import { GlobalSettings } from '../../../config/global-settings';
import { ToastsManager, ToastOptions } from 'ng2-toastr/ng2-toastr';
import { UserMessages, ApiActionName, Formats } from '../../common/constants';
import { AutocompleteService } from '../../../../providers/AutocompleteService';

@Component({
    selector: 'setupcontractcomments',
    templateUrl: './setupcontractcomments.component.html',
    host: { '(window:resize)': 'onWindowResize($event)' }
})

export class SetupContractCommentsComponent extends BaseComponent {
    private reasonTypeData: Array<ItemData>;
    private isContractGroupOpenSearch: boolean = false;
    private groupDataItem: any;
    private backURL: string = "";

    constructor(public _router: Router, public aservice: AuthenticationService, public _message: DialogService, public toastr: ToastsManager, public vcr: ViewContainerRef, public toastrOptions: ToastOptions, private zone: NgZone, private globalSettings: GlobalSettings, public service: ParisDBService, private renderer: Renderer, private autoservice: AutocompleteService) {
        super(_router, aservice, _message, toastr, vcr, toastrOptions, service);
        this.isLoading = true;
        this.entity = new Entity();

    }

    ngOnInit() {
        this.setWindowAccessId(this.globalSettings);
        this.SetSpliterHeight(window.innerHeight);
        this.windowCurrentHeight = window.innerHeight;
        if (localStorage.getItem("routeQueueMetaData")) {
            this.searchModel = JSON.parse(localStorage.getItem("routeQueueMetaData"));
            this.backURL = "/participation/route-queue";
            localStorage.removeItem("routeQueueMetaData");
        }
        else if (localStorage.getItem("routeContractMetaData")) {
            this.searchModel = JSON.parse(localStorage.getItem("routeContractMetaData"));
            this.backURL = "/participation/route-contract";
            localStorage.removeItem("routeContractMetaData");
        }
        else if (localStorage.getItem("adjustmentReportMetadata"))
            this.searchModel = JSON.parse(localStorage.getItem("adjustmentReportMetadata"));
        else if (localStorage.getItem("selectedContractGroup")) {
            this.searchModel = JSON.parse(localStorage.getItem("selectedContractGroup"));
        }
        else {
            this.showMessage('Please select a Contract Group');
            this.onClickBack();
            this.isLoading = false;
        }
        this.getCommentsLogList({ "GroupId": this.searchModel.groupId });
        this.getReasonList();
    }

    ngDoCheck() {
        this.config.height = this.setGridViewHeight(50);
    }

    private getCommentsLogList(searchContext) {
        this.isLoading = true;
        this.gridData = null;
        this.GridResult = null;
        if (this.mode != UserMessages.PageModeEdit)
            this.selectedRow = null;
        this.service.GetData(searchContext, this.controllerName, ApiActionName.GetCommentsLogList).subscribe(result => {
            if (result.json().message.status) {
                this.GridResult = result.json().entityList;
                if (this.selectedRow)
                    this.onSelectGridRow(this.selectedRow);
                else
                    this.onReturn();
                this.disableEditDeletewithNoResult();
                this.loadData();
                this.postLoadGridData();
            }
            else {
                this.showMessage(result.json().message.lastUserMessage, UserMessages.showMessageTitle, result.json().message.userMessages);
                this.loadData();
            }
            this.isLoading = false;
        }, errData => { this.isLoading = false });
    }

    private getReasonList() {
        this.autoservice.GetListItemData({}, ApiActionName.GetCommentsReasonList).subscribe(result => {
            this.reasonTypeData = result.json();
            this.isLoading = false;
        }, errData => { this.isLoading = false; });
    }

    public postLoadGridData() {
        if (this.GridResult)
            this.setButtonPanelAccess(false, false, true);
        else
            this.setButtonPanelAccess(false, true, true);
    }

    public postonSelectGridRow(e) {
        this.postGridRowClick(e);
    }

    public postonDoubleClickGridRow(e) {
        this.postGridRowClick(e);
    }

    private postGridRowClick(e) {
        this.getGridSelectedRecord({ GroupCommentId: e.dataItem.groupCommentId });
        this.groupDataItem = e.dataItem;
    }

    public postSelectedRecord() {
        this.entity.groupCommentId = this.groupDataItem.groupCommentId;
        this.entity.groupId = this.groupDataItem.groupId;
        this.onReasonChangeEdit(this.entity.reasonCode);
    }

    private onContractGroupChange(value) {
        this.searchModel.contractGroupName = value == '' ? null : value;
    }

    private onClearContractGroup() {
        this.searchModel.groupId = this.groupDataItem = null;
        this.searchModel.contractGroupName = this.entity.contractGroupName = null;
    }

    private openContractGroupFlyoffSearch() {
        if (this.searchModel.contractGroupName != undefined && this.searchModel.contractGroupName != null) {
            this.isContractGroupOpenSearch = true;
        }
        else {
            this.showMessage(UserMessages.contractGroupSelectionError).subscribe(result => {
                this.setFocusAfterValidation("contractGroup", "HTML");
            });
        }
    }

    private onReasonChange(value) {
        this.searchModel.reason = '';
        for (let reason of value)
            this.searchModel.reason = this.searchModel.reason + <string>reason.itemValue + "~";
        this.searchModel.reason = this.searchModel.reason.replace(/~\s*$/, '');
    }

    private onReasonChangeEdit(value) {
        this.entity.reasonCode = value ? value : null;
        this.entity.reason = this.getItemData(this.reasonTypeData, value, null);
    }

    private selectContractGroup(e) {
        this.groupDataItem = e.dataItem;
        this.entity.contractGroupName = e.dataItem.contractGroupName;
    }

    private ondblClickContractGroup(e) {
        this.searchModel.groupId = e.dataItem.contractGroupId;
        this.searchModel.contractGroupName = e.dataItem.contractGroupName;
        this.isContractGroupOpenSearch = false;
    }

    private onFlyOffOk() {
        if (!this.groupDataItem) {
            this.showMessage(UserMessages.okselectRecord);
            return;
        }
        this.searchModel.groupId = this.groupDataItem.contractGroupId;
        this.searchModel.contractGroupName = this.entity.contractGroupName;
        this.isContractGroupOpenSearch = false;
    }

    private closeSearch() {
        this.isContractGroupOpenSearch = false;
        this.groupDataItem = null;
    }

    private dateValidation(fromDate: Date, toDate: Date, dateField: string): boolean {
        if (fromDate && !this.isValidDateRange(dateField + " From", fromDate))
            return false;
        if (toDate && !this.isValidDateRange(dateField + " To", toDate))
            return false;
        if ((fromDate == null && toDate != null) || (fromDate != null && toDate == null)) {
            this.showMessage('Please enter both ' + dateField + ' From and To dates or leave them both blank. Cannot enter only one');
            return false;
        }
        if (toDate != null && toDate != undefined && (fromDate > toDate)) {
            this.showMessage(dateField + ' To should be greater than or equal to ' + dateField + ' From');
            return false;
        }
        return true;
    }

    private onClickSearch() {
        if (!this.searchModel.groupId) {
            this.showMessage('Please select a Contract Group').subscribe(result => {
                this.setFocusAfterValidation("contractGroup", "HTML");
            });
            return;
        }
        if (!this.validateDate(this.searchModel.createdDateFrom)) {
            if (this.searchModel.createdDateFrom == Formats.DatePlaceHolder)
                this.searchModel.createdDateFrom = null;
            else {
                this.showMessage('Invalid Created From Date ').subscribe(result => {
                    this.setFocusAfterValidation("createdDateFrom");
                });
                return;
            }
        }
        if (!this.validateDate(this.searchModel.createdDateTo)) {
            if (this.searchModel.createdDateTo == Formats.DatePlaceHolder)
                this.searchModel.createdDateTo = null;
            else {
                this.showMessage('Invalid Created To Date ').subscribe(result => {
                    this.setFocusAfterValidation("createdDateTo");
                });
                return;
            }
        }
        if (!this.dateValidation(this.entity.createdDateFrom, this.entity.createdDateTo, 'Created')) return;
        if (!this.validateDate(this.entity.periodEndFrom)) {
            if (this.entity.periodEndFrom == Formats.DatePlaceHolder)
                this.searchModel.dayIdFrom = null;
            else {
                this.showMessage('Invalid Period End From Date ').subscribe(result => {
                    this.setFocusAfterValidation("dayIdFrom");
                });
                return;
            }
        }
        if (!this.validateDate(this.entity.periodEndTo)) {
            if (this.entity.periodEndTo == Formats.DatePlaceHolder)
                this.searchModel.dayIdTo = null;
            else {
                this.showMessage('Invalid Period End To Date ').subscribe(result => {
                    this.setFocusAfterValidation("dayIdTo");
                });
                return;
            }
        }
        if (!this.dateValidation(this.entity.dayIdFrom, this.entity.dayIdTo, 'Period End')) return;
        if (!this.validateDate(this.searchModel.revisedDateFrom)) {
            if (this.searchModel.revisedDateFrom == Formats.DatePlaceHolder)
                this.searchModel.revisedDateFrom = null;
            else {
                this.showMessage('Invalid Revised From Date ').subscribe(result => {
                    this.setFocusAfterValidation("revisedDateFrom");
                });
                return;
            }
        }
        if (!this.validateDate(this.searchModel.revisedDateTo)) {
            if (this.searchModel.revisedDateTo == Formats.DatePlaceHolder)
                this.searchModel.revisedDateTo = null;
            else {
                this.showMessage('Invalid Revised To Date ').subscribe(result => {
                    this.setFocusAfterValidation("revisedDateTo");
                });
                return;
            }
        }
        if (!this.dateValidation(this.entity.revisedDateFrom, this.entity.revisedDateTo, 'Revised')) return;
        this.selectedRow = null;
        this.getCommentsLogList(this.searchModel);
    }

    private onClickReset() {
        this.onClickResetSearch(this.globalSettings, this.renderer);
        this.setButtonPanelAccess(true, true, true);
        this.reInitialiseContainers();
    }

    private reInitialiseContainers() {
        this.searchModel = new SearchContext();
        this.groupDataItem = null;
        this.entity = new Entity();
    }

    private onClickBack() {
        if (localStorage.getItem("adjustmentReportMetadata"))
            this.globalSettings.currentScreen.routelink = "/participation/setup-contract-adjustment-report";
        else if (this.backURL != "")
            this.globalSettings.currentScreen.routelink = this.backURL;
        else
            this.globalSettings.currentScreen.routelink = "/participation/setup-contract";
        this.navigateToParentChildPage(this.globalSettings, this.zone);
    }

    private onClickAdd() {
        this.entity = new Entity();
        this.entity.groupId = this.searchModel.groupId;
        this.onClickAddRecord();
    }

    private onClickSave() {
        if (!this.entity.reason && !this.entity.commentDescription) {
            this.showMessage('Please provide value for at least one').subscribe(result => {
                this.setFocusAfterValidation("reason");
            });
            return;
        }
        if (this.entity.commentDescription && this.entity.commentDescription.length > 1000) {
            this.showMessage('Comment can be only up to 1000 characters. Please fix it and try again').subscribe(result => {
                this.setFocusAfterValidation("Comments");
            });
            return;
        }
        this.onClickSaveRecord(this.entity);
    }

    public postInsertUpdateGrid() {
        this.getCommentsLogList(this.searchModel);
    }

    private onClickCancel() {
        this.close();
        if (this.selectedRow)
            this.onSelectGridRow(this.selectedRow);
    }

    private onChangeCreatedDateFrom(value) {
        this.entity.createdDateFrom = value ? value : null;
        this.searchModel.createdDateFrom = value ? this.ConvertToStringDateFormatFullLength(value) : null;
    }

    private onChangeCreatedDateTo(value) {
        this.entity.createdDateTo = value ? value : null;
        this.searchModel.createdDateTo = value ? this.ConvertToStringDateFormatFullLength(value) : null;
    }

    private onChangeRevisedDateFrom(value) {
        this.entity.revisedDateFrom = value ? value : null;
        this.searchModel.revisedDateFrom = value ? this.ConvertToStringDateFormatFullLength(value) : null;
    }

    private onChangeRevisedDateTo(value) {
        this.entity.revisedDateTo = value ? value : null;
        this.searchModel.revisedDateTo = value ? this.ConvertToStringDateFormatFullLength(value) : null;
    }

    private onChangeDayIdFrom(value) {
        this.entity.dayIdFrom = value ? value : null;
        this.entity.periodEndFrom = value ? this.ConvertToStringDateFormatFullLength(value) : null;
        this.searchModel.dayIdFrom = value ? this.convertDateToYYYYMMDDFormat(value) : null;
    }


    private onChangeDayIdTo(value) {
        this.entity.dayIdTo = value ? value : null;
        this.entity.periodEndTo = value ? this.ConvertToStringDateFormatFullLength(value) : null;
        this.searchModel.dayIdTo = value ? this.convertDateToYYYYMMDDFormat(value) : null;
    }

    private onClearCreatedDateFrom(value) {
        this.searchModel.createdDateFrom = this.entity.createdDateFrom = null;
    }

    private onClearCreatedDateTo(value) {
        this.searchModel.createdDateTo = this.entity.createdDateTo = null;
    }

    private onClearRevisedDateFrom(value) {
        this.searchModel.revisedDateFrom = this.entity.revisedDateFrom = null;
    }

    private onClearRevisedDateTo(value) {
        this.searchModel.revisedDateTo = this.entity.revisedDateTo = null;
    }

    private onClearDayIdFrom(value) {
        this.searchModel.dayIdFrom = this.entity.periodEndFrom = this.entity.dayIdFrom = null;
    }

    private onClearDayIdTo(value) {
        this.searchModel.dayIdTo = this.entity.periodEndTo = this.entity.dayIdTo = null;
    }

    public postclickUpdateRecord() {
        this.entity.commentDescription = this.entity.commentDescription.replace(/<br>/gi, '\n');
    }

    public postOnReturn() {
        this.entity.commentDescription = this.entity.commentDescription ? this.entity.commentDescription.replace(/\n/gi, '<br>') : null;
    }

    public processGridResultBeforeLoadData() {
        this.GridResult.forEach((d) => {
            if (d.createdDate != null)
                d.createdDate = new Date(this.datePipe.transform(d.createdDate, Formats.DateTimeFormat));
            if (d.revisedDate != null)
                d.revisedDate = new Date(this.datePipe.transform(d.revisedDate, Formats.DateTimeFormat));
        });
    }

    GridModel = [{ field: 'createdDate', title: 'Created On', width: 140, filterable: true, filter: "date", format: "{0:MM/dd/yyyy HH:mm:ss}" },
    { field: 'createdby', title: 'Created By', width: 160, filterable: true },
    { field: 'status', title: 'Reason', width: 200, filterable: true },
    { field: 'commentDescription', title: 'Comment', width: 400, filterable: true, template: '<input type="text" />' },
    { field: 'revisedDate', title: 'Revised On', width: 140, filterable: true, filter: "date", format: "{0:MM/dd/yyyy HH:mm:ss}" },
    { field: 'revisedBy', title: 'Revised By', width: 160, filterable: true },]
}

class Entity {
    reasonCode: number;
    reason: string;
    groupId: number;
    groupCommentId: number;
    commentDescription: string;

    contractGroupName: string;
    createdDateFrom: Date;
    createdDateTo: Date;
    revisedDateFrom: Date;
    revisedDateTo: Date;
    dayIdFrom: Date;
    dayIdTo: Date;
    periodEndFrom: string;
    periodEndTo: string;
}

class SearchContext {
    groupId: number;
    createdDateFrom: string;
    createdDateTo: string;
    revisedDateFrom: string;
    revisedDateTo: string;
    dayIdFrom: string;
    dayIdTo: string;
    contractGroupName: string;
    reasonCode: number;
    reason: string;
}