import { Component, ViewContainerRef, NgZone } from '../../angular.component';
import { Router } from '@angular/router';
import { BaseComponent, ItemData } from '../../common/base.component';
import { ParisDBService, AuthenticationService, AutocompleteService } from '../../../../providers/providers.component';
import { GlobalSettings } from '../../../config/global-settings';
import { DialogService } from "../../kendo.component";
import { ToastsManager, ToastOptions } from 'ng2-toastr/ng2-toastr';
import { UserMessages, ApiActionName, Formats } from '../../common/constants';
import { forkJoin } from 'rxjs/observable/forkJoin';

@Component({
    selector: 'stmtincomingviewpymt',
    templateUrl: './stmtincomingviewpymt.component.html',
    host: { '(window:resize)': 'onWindowResize($event)' }
})

export class StmtIncomingViewPaymentComponent extends BaseComponent {
    private selectedMenuData: string;
    private selectedRecord: string;
    private headerResult: any;
    private autoDataSource: AutoDataSource;
    private openIncomingPayment: boolean = false;
    private tempFlyoffSelectedRowData: any;
    private flyOffMode: string;

    constructor(public _router: Router, public aservice: AuthenticationService, public _message: DialogService, public toastr: ToastsManager, public vcr: ViewContainerRef, public toastrOptions: ToastOptions, private globalSettings: GlobalSettings, public service: ParisDBService, public zone: NgZone, private autoservice: AutocompleteService) {
        super(_router, aservice, _message, toastr, vcr, toastrOptions, service);
        this.isLoading = true;
        this.entity = new Entity();
        this.autoDataSource = new AutoDataSource();
        this.searchModel = new SearchModel();
        this.selectedMenuData = "View Payment";
    }

    ngOnInit() {
        this.SetSpliterHeight(window.innerHeight);
        this.windowCurrentHeight = window.innerHeight;
        this.setWindowAccessId(this.globalSettings);
        if (this.currenturl == "/participation/stmt-incoming-view-payment") {
            this.overrideActualAccessControl(true, true, true);
            this.searchModel.contractId = JSON.parse(localStorage.getItem("stmtIncomingGroupMetadata")).contractId;
            this.fillAutocompleteAndHeader();
        }
        else {
            this.overrideActualAccessControl(true, false, true);
            this.openIncomingPayment = true;
            this.fillAutocompletes();
        }
        this.getGridData(this.searchModel);
    
    }

    ngDoCheck() {
        this.SetSpliterHeight(window.innerHeight);
        this.windowCurrentHeight = window.innerHeight;
        this.config.height = this.setGridViewHeight(50);
    }

    private fillAutocompletes() {
        forkJoin([
            this.autoservice.GetListItemData({ ItemData: 'PART_GROUP_TYPE', itemValue: '1', sortOrder: '1' }, ApiActionName.GetMarketSystemCodeDescriptionList),
            this.autoservice.GetListItemData({ ItemData: 'FINANCIAL_STATUS', itemValue: '1' }, ApiActionName.GetSystemCodeListCommonCode),
            this.autoservice.GetListItemData({ ItemData: 'PYMT_DELIVERY', itemValue: '1' }, ApiActionName.GetSystemCodeListCommonCode)]).subscribe(results => {
                this.autoDataSource.groupTypeList = results[0].json();
                this.autoDataSource.financialStatusList = results[1].json();
                this.autoDataSource.deliveryMethodList = results[2].json();
                this.onGroupTypeSearchChange(null);
                this.isLoading = false;
            }, errData => { this.isLoading = false });
    }

    private fillAutocompleteAndHeader() {
        forkJoin([
            this.autoservice.GetListItemData({ ItemData: 'PYMT_DELIVERY', itemValue: '1' }, ApiActionName.GetSystemCodeListCommonCode),
            this.service.SearchDataForDetail(this.searchModel, "StmtIncomingGroup")]).subscribe(results => {
                this.autoDataSource.deliveryMethodList = results[0].json();
                this.bindHeader(results[1]);
                this.isLoading = false;
            }, errData => { this.isLoading = false });
    }

    private bindHeader(result) {
        if (result.json().message.status)
            this.headerResult = result.json().entity;
        else
            this.showMessage(result.json().message.lastUserMessage, UserMessages.showMessageTitle, result.json().message.userMessages);
    }

    public postonSelectGridRow(e) {
        this.postGridRowClick(e);
    }

    public postonDoubleClickGridRow(e) {
        this.postGridRowClick(e);
    }

    private postGridRowClick(e) {
        this.searchModel.contractId = this.entity.contractId;
        this.searchModel.dayId = this.entity.dayId;
        this.getGridSelectedRecord(this.entity);
    }

    public postSelectedRecord() {
        this.entity.selectedDeliveryMethod = this.getItemData(this.autoDataSource.deliveryMethodList, this.entity.deliveryMethodCode);
        this.entity.receivedDate = this.ConvertToStringDateFormatFullLength(this.ConvertToDateFormat(this.entity.receivedDate));
        this.entity.selectedDateReceived = this.ConvertToDateFormat(this.entity.receivedDate);
        this.entity.contractId = this.searchModel.contractId;
        this.entity.dayId = this.searchModel.dayId;
        this.entity.creditInd = this.entity.pymtExistsInd == 'N' ? true : this.entity.creditInd;
    }

    private onPaymentDeliveryChange(value) {
        this.entity.deliveryMethodCode = value ? value : null;
        this.entity.selectedDeliveryMethod = this.getItemData(this.autoDataSource.deliveryMethodList, value, null);
    }

    private onDateReceivedChange(value) {
        this.entity.selectedDateReceived = value;
        this.entity.receivedDate = this.ConvertToStringDateFormatFullLength(value);
    }

    private onClearDateReceived() {
        this.entity.selectedDateReceived = this.entity.receivedDate = null;
    }

    private onGroupTypeSearchChange(value) {
        this.searchModel.groupTypeCd = value ? value : null;
        this.searchModel.selectedgroupTypeSearchData = this.getItemData(this.autoDataSource.groupTypeList, value, null);
    }

    private onFinancialStatusSearchChange(value) {
        this.searchModel.financialStatusCd = value ? value : null;
        this.searchModel.selectedFinancialStatusSearchData = this.getItemData(this.autoDataSource.financialStatusList, value, null);
    }

    private onContractGroupSearchChange(value) {
        this.searchModel.contractGroupSearch = value === '' ? null : value;
    }

    private closeSearch() {
        this.flyOffMode = "";
        this.tempFlyoffSelectedRowData = null;
    }

    private openFlyoffSearch(mode) {
        this.flyOffMode = mode;
    }

    private onClickflyoff(e) {
        this.tempFlyoffSelectedRowData = e;
    }

    private ondblClickflyoff(e) {
        switch (this.flyOffMode) {
            case "contractgroupSearch":
                this.searchModel.groupId = e.dataItem.contractGroupId;
                this.searchModel.contractGroupSearch = e.dataItem.contractGroupName;
                break;
            case "issuerSearch":
                this.searchModel.issuerSearch = e.dataItem.name;
                this.searchModel.issuerStkRoleId = e.dataItem.stakeHolderRoleId;
                break;
            case "participantSearch":
                this.searchModel.participantSearch = e.dataItem.name;
                this.searchModel.participantStkRoleId = e.dataItem.stakeHolderRoleId;
                break;
            default: break;
        }
        this.closeSearch();
    }

    private onFlyOffOk() {
        if (!this.tempFlyoffSelectedRowData) {
            this.showMessage(UserMessages.okselectRecord);
            return;
        }
        this.ondblClickflyoff(this.tempFlyoffSelectedRowData);
    }

    public postClearFlyOffSearch(source) {
        switch (source) {
            case "contractgroupSearch":
                this.searchModel.groupId = null;
                this.searchModel.contractGroupSearch = null;
                break;
            case "issuerSearch":
                this.searchModel.issuerSearch = null;
                this.searchModel.issuerStkRoleId = null;
                break;
            case "participantSearch":
                this.searchModel.participantName = null;
                this.searchModel.participantStkRoleId = null;
                break;
            default: break;
        }
    }

    private onPeriodEndChange(value) {
        value = this.setLastDayOfMonth(value);
        this.searchModel.selectedPeriodEnd = value;
        this.searchModel.periodEndDate = this.ConvertToStringDateFormatFullLength(value);
    }

    private onClearPeriodEnd() {
        this.searchModel.selectedPeriodEnd = this.searchModel.periodEndDate = null;
    }

    private onDateReceivedFromChange(value) {
        this.searchModel.selectedDateReceivedFrom = value;
        this.searchModel.receivedDateFrom = this.ConvertToStringDateFormatFullLength(value);
    }

    private onClearDateReceivedFrom() {
        this.searchModel.selectedDateReceivedFrom = this.searchModel.receivedDateFrom = null;
    }

    private onDateReceivedToChange(value) {
        this.searchModel.selectedDateReceivedTo = value;
        this.searchModel.receivedDateTo = this.ConvertToStringDateFormatFullLength(value);
    }

    private onClearDateReceivedTo() {
        this.searchModel.selectedDateReceivedTo = this.searchModel.receivedDateTo = null;
    }

    private onClickSearch() {
        this.selectedRow = null;
        if (this.searchModel.selectedPeriodEnd && !this.isValidDateRange("Period End", this.searchModel.selectedPeriodEnd))
            return;
        if (this.searchModel.selectedDateReceivedFrom && !this.isValidDateRange("Date Received From", this.searchModel.selectedDateReceivedFrom))
            return;
        if (this.searchModel.selectedDateReceivedTo && !this.isValidDateRange("Date Received To", this.searchModel.selectedDateReceivedTo))
            return;
        if (this.searchModel.selectedDateReceivedFrom && this.searchModel.selectedDateReceivedTo && (this.searchModel.selectedDateReceivedFrom > this.searchModel.selectedDateReceivedTo)) {
            this.showMessage(UserMessages.FromToDateValidation).subscribe(result => {
                this.setFocusAfterValidation("DateReceivedTo");
            });
            return;
        }
        if (!this.validateDate(this.searchModel.periodEndDate)) {
            if (this.searchModel.periodEndDate == Formats.DatePlaceHolder)
                this.searchModel.periodEndDate = null;
            else {
                this.showMessage("Invalid Period End Date ").subscribe(result => {
                    this.setFocusAfterValidation("PeriodEndDate");
                });
                return;
            }
        }
        if (!this.validateDate(this.searchModel.receivedDateFrom)) {
            if (this.searchModel.receivedDateFrom == Formats.DatePlaceHolder)
                this.searchModel.receivedDateFrom = null;
            else {
                this.showMessage("Invalid Date Received From").subscribe(result => {
                    this.setFocusAfterValidation("DateReceivedFrom");
                });
                return;
            }
        }
        if (!this.validateDate(this.searchModel.receivedDateTo)) {
            if (this.searchModel.receivedDateTo == Formats.DatePlaceHolder)
                this.searchModel.receivedDateTo = null;
            else {
                this.showMessage("Invalid Date Received To").subscribe(result => {
                    this.setFocusAfterValidation("DateReceivedTo");
                });
                return;
            }
        }
        if (this.searchModel.selectedPeriodEnd) {
            this.isLoading = true;
            this.service.GetData({ IsValidDate: this.convertDateToYYYYMMDDFormat(this.searchModel.selectedPeriodEnd) }, "SharedServices", "GetDateValidationResult").subscribe(result => {
                if (result.json().entity) {
                    this.selectedRow = null;
                    this.searchModel.contractId = null;
                    this.getGridData(this.searchModel);
                }
                else
                    this.showMessage("Please enter a valid Period End Date").subscribe(result => {
                        this.setFocusAfterValidation("PeriodEndDate");
                    });
                this.isLoading = false;
            }, errData => { this.isLoading = false; });
        }
        else {
            this.selectedRow = null;
            this.searchModel.contractId = null;
            this.getGridData(this.searchModel);
        }
    }

    private onClickSave() {
        if (this.entity.pymtAmount && !this.numberRangeValidation(this.entity.pymtAmount, 0, 999999999999.99, "Amount"))
            return false;
        if (this.entity.selectedDateReceived && !this.isValidDateRange("Date Received", this.entity.selectedDateReceived))
            return;
        this.onClickSaveRecord(this.entity);
    }

    public postInsertUpdateGrid() {
        this.searchModel.contractId = null;
        this.getGridData(this.searchModel);
    }

    private onClickReset() {
        this.entity = new Entity();
        this.searchModel = new SearchModel();
        this.gridData = null;
        this.GridResult = null;
    }

    private onClickCancel() {
        this.close();
        if (this.selectedRow)
            this.onSelectGridRow(this.selectedRow);
    }

    private onClickBack() {
        this.globalSettings.currentScreen.routelink = "/participation/stmt-incoming-group";
        this.navigateToParentChildPage(this.globalSettings, this.zone);
    }

    GridModel = [{ field: 'contractNumber', title: 'Contract Number', width: 20, filterable: true },
    { field: 'groupDesc', title: 'Group Description', width: 30, filterable: true },
    { field: 'contractDesc', title: 'Contract Description', width: 30, filterable: true },
    { field: 'issuer', title: 'Issuer', width: 40, filterable: true },
    { field: 'participant', title: 'Participant', width: 30, filterable: true },
    { field: 'periodEndDate', title: 'Period End Date', width: 20, filterable: true },
    { field: 'receivedDate', title: 'Received Date', width: 20, filterable: true },
    { field: 'pymtAmt', title: 'Amount', width: 20, filterable: true },
    { field: 'pymtDelivery', title: 'Delivery', width: 20, filterable: true },
    { field: 'checkNbr', title: 'Check Nbr', width: 30, filterable: true },
    { field: 'creditInd', title: 'Credit', width: 20, filterable: true, template: '<input type="checkbox" [checked] = "dataItem.creditInd" disabled />' },
    { field: 'processedBy', title: 'Analyst', width: 20, filterable: true },
    { field: 'processedDate', title: 'Process Date', width: 30, filterable: true },
    { field: 'approvedBy', title: 'Approver', width: 20, filterable: true },
    { field: 'approvedDate', title: 'Approval Date', width: 30, filterable: true },
    { field: 'groupTypeDesc', title: 'Group Type', width: 30, filterable: true }];
}

class Entity {
    contractId: number;
    dayId: number;
    selectedDeliveryMethod: string;
    deliveryMethodCode: number;
    receivedDate: string;
    selectedDateReceived: Date;
    pymtAmount: number;
}

class SearchModel {
    contractId: number = null;
    dayId: number = null;
    groupTypeCd: number = null;
    selectedgroupTypeSearchData: string = null;
    financialStatusCd: number = null;
    selectedFinancialStatusSearchData: string = null;
    contractGroupSearch: string = null;
    groupId: number = null;
    issuerStkRoleId: number = null;
    participantStkRoleId: number = null;
    periodEndDate: string = null;
    receivedDateFrom: string = null;
    receivedDateTo: string = null;
}

class AutoDataSource {
    deliveryMethodList: Array<ItemData>;
    groupTypeList: Array<ItemData>;
    financialStatusList: Array<ItemData>;
}