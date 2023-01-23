import { Component, ViewContainerRef } from '@angular/core';
import { Router } from '@angular/router';
import { BaseComponent, ItemData } from '../../common/base.component';
import { AuthenticationService, ParisDBService, AutocompleteService, GlobalProdSearch } from '../../../../providers/providers.component';
import { DialogService } from '../../kendo.component';
import { ToastsManager, ToastOptions } from 'ng2-toastr';
import { GlobalSettings } from '../../../config/global-settings';
import { UserMessages, ApiActionName, ContractGroup } from '../../common/constants';
import { forkJoin } from 'rxjs/observable/forkJoin';
import { DialogRef } from '@progress/kendo-angular-dialog';
import { MessageComponent } from '../../common/message.component';

@Component({
    selector: 'stmtincominggroup',
    templateUrl: './stmtincominggroup.component.html',
    host: { '(window:resize)': 'onWindowResize($event)' }
})

export class StmtIncomingGroupComponent extends BaseComponent {
    private groupTypeSearchList: Array<ItemData>;
    private financialStatusSearchList: Array<ItemData>;
    private respDeptList: Array<ItemData>;
    private groupTypeList: Array<ItemData>;
    private financialStatusList: Array<ItemData>;
    private analystList: Array<ItemData>;
    private approverList: Array<ItemData>;
    private frequencyList: Array<ItemData>;
    private isContractGroupOpenSearch: boolean = false;
    private tempFlyoffSelectedRowData: any;
    private flyOffMode: string;
    private selectedMenuData: string;
    private selectedIncomingGroup: any;

    constructor(public _router: Router, public aservice: AuthenticationService, public _message: DialogService, public toastr: ToastsManager, public vcr: ViewContainerRef, public toastrOptions: ToastOptions, private globalSettings: GlobalSettings, public service: ParisDBService, private autoservice: AutocompleteService, private globalProdSearch: GlobalProdSearch) {
        super(_router, aservice, _message, toastr, vcr, toastrOptions, service);
        this.entity = new Entity();
        this.searchModel = new SearchModel();
        this.isLoading = true;
        this.selectedIncomingGroup = null;
        this.globalProdSearch.singleClickRowSelected.subscribe(row => {
            this.tempFlyoffSelectedRowData = { dataItem: row };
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
        this.fillAutocompletes();
        this.selectedMenuData = "Contract Search";
        localStorage.removeItem("stmtIncomingGroupMetadata");
    }

    ngDoCheck() {
        this.config.height = this.setGridViewHeight(50);
    }

    private fillAutocompletes() {
        forkJoin([
            this.autoservice.GetListItemData({ ItemData: 'PART_GROUP_TYPE', itemValue: '1' }, ApiActionName.GetMarketSystemCodeDescriptionList),
            this.autoservice.GetListItemData({ ItemData: 'FINANCIAL_STATUS', itemValue: '1' }, ApiActionName.GetSystemCodeNetList),
            this.autoservice.GetListItemData({ ItemData: 'DEPT', itemValue: '1' }, ApiActionName.GetSystemCodeListCommonCode),
            this.autoservice.GetListItemData({}, ApiActionName.GetUserList),
            this.autoservice.GetListItemData({ ItemData: 'PART_FREQ', itemValue: '1' }, ApiActionName.GetMarketSystemCodeDescriptionList)
        ]).subscribe(results => {
            this.groupTypeSearchList = results[0].json();
            this.groupTypeList = results[0].json();
            this.financialStatusSearchList = results[1].json();
            this.financialStatusList = results[1].json();
            this.respDeptList = results[2].json();
            this.analystList = results[3].json();
            this.approverList = results[3].json();
            this.frequencyList = results[4].json();
            this.setAutocompleteDefaultValue();
            this.isLoading = false;
            this.getGridData(this.entity);
        }, errData => { this.isLoading = false });
    }

    private setAutocompleteDefaultValue() {
        this.searchModel.selectedgroupTypeSearchData = this.getItemData(this.groupTypeSearchList, ContractGroup.TURNAROUND, null);
        this.searchModel.groupTypeSearchCd = ContractGroup.TURNAROUND;
    }

    private onGroupTypeSearchChange(value) {
        this.searchModel.groupTypeSearchCd = value ? value : null;
        this.searchModel.selectedgroupTypeSearchData = this.getItemData(this.groupTypeSearchList, value, null);
    }

    private onFinancialStatusSearchChange(value) {
        this.searchModel.financialStatusSearchCd = value ? value : null;
        this.searchModel.selectedFinancialStatusSearchData = this.getItemData(this.financialStatusSearchList, value, null);
    }

    private onContractGroupSearchChange(value) {
        this.searchModel.contractGroupSearch = value === '' ? null : value;
    }

    private onClickSearch() {
        this.getGridData(this.searchModel);
    }

    private onClickReset() {
        this.entity = new Entity();
        this.searchModel = new SearchModel();
        this.setAutocompleteDefaultValue();
        this.getGridData(this.entity);
    }

    public postonSelectGridRow(e) {
        this.postGridRowClick(e);
    }

    public postonDoubleClickGridRow(e) {
        this.postGridRowClick(e);
    }

    private postGridRowClick(e) {
        this.selectedIncomingGroup = e.dataItem;
        this.getGridSelectedRecord(this.entity);
    }

    public postSelectedRecord() {
        this.entity.selectedRespDeptData = this.getItemData(this.respDeptList, this.entity.partDeptCd, null);
        this.entity.selectedgroupTypeData = this.getItemData(this.groupTypeList, this.entity.groupTypeCd, null);
        this.entity.selectedAnalystData = this.getItemData(this.analystList, this.entity.analystUserid, null);
        this.entity.selectedApproverData = this.getItemData(this.approverList, this.entity.reviewerUserid, null);
        this.entity.selectedFrequencyData = this.getItemData(this.frequencyList, this.entity.stmtFreqCd, null);
        this.entity.selectedFinancialStatusData = this.getItemData(this.financialStatusList, this.entity.financialStatusCd, null);
        this.entity.selectedEffectiveDate = this.ConvertToDateFormat(this.entity.effectiveDate);
        this.entity.selectedExpirationDate = this.ConvertToDateFormat(this.entity.expirationDate);
        this.entity.selectedFirstPymtDate = this.ConvertToDateFormat(this.entity.firstPymtDate);
        this.entity.contractId = this.selectedIncomingGroup.contractId;
    }

    private onContractGroupChange(value) {
        this.entity.contractGroupDesc = value === '' ? null : value;
    }

    private checkFormValid(): boolean {
        return (!this.entity.contractGroupDesc || !this.entity.contractDesc || !this.entity.groupTypeCd || !this.entity.issuerStkRoleId
            || !this.entity.participantStkRoleId || !this.entity.analystUserid || !this.entity.reviewerUserid
            || !this.entity.selectedEffectiveDate || !this.entity.selectedFirstPymtDate || !this.entity.stmtFreqCd
            || !this.entity.financialStatusCd || this.disableSaveButton);
    }

    private closeChild() {
        this.close();
    }

    private onClickSave() {
        this.onClickSaveRecord(this.entity);
    }

    private onClickAdd() {
        this.entity = new Entity();
        this.entity.selectedgroupTypeData = this.getItemData(this.groupTypeList, ContractGroup.TURNAROUND, null);
        this.entity.groupTypeCd = ContractGroup.TURNAROUND;
        this.onClickAddRecord();
    }

    private closeSearch() {
        this.isContractGroupOpenSearch = false;
        this.flyOffMode = "";
        this.tempFlyoffSelectedRowData = null;
    }

    private openFlyoffSearch(mode) {
        this.flyOffMode = mode;
        if (mode == 'product')
            this.globalProdSearch.openGlobalProdSearch(true);
    }

    private onClickflyoff(e) {
        this.tempFlyoffSelectedRowData = e;
    }

    private ondblClickflyoff(e) {
        switch (this.flyOffMode) {
            case "contractgroupSearch":
                this.searchModel.groupSearchId = e.dataItem.contractGroupId;
                this.searchModel.contractGroupSearch = e.dataItem.contractGroupName;
                break;
            case "issuerSearch":
                this.searchModel.issuerSearch = e.dataItem.name;
                this.searchModel.issuerStkRoleSearchId = e.dataItem.stakeHolderRoleId;
                break;
            case "participantSearch":
                this.searchModel.participantName = e.dataItem.name;
                this.searchModel.participantStkRoleSearchId = e.dataItem.stakeHolderRoleId;
                break;
            case "product":
                this.entity.productId = e.dataItem.productId;
                this.entity.productTitle = e.dataItem.productTitle;
                this.globalProdSearch.openGlobalProdSearch(false);
                break;
            case "contractGroup":
                this.entity.groupId = e.dataItem.contractGroupId;
                this.entity.contractGroupDesc = e.dataItem.contractGroupName;
                break;
            case "issuer":
                this.entity.issuer = e.dataItem.name;
                this.entity.issuerStkRoleId = e.dataItem.stakeHolderRoleId;
                break;
            case "participant":
                this.entity.participant = e.dataItem.name;
                this.entity.participantStkRoleId = e.dataItem.stakeHolderRoleId;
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
                this.searchModel.groupSearchId = null;
                this.searchModel.contractGroupSearch = null;
                break;
            case "issuerSearch":
                this.searchModel.issuerSearch = null;
                this.searchModel.issuerStkRoleSearchId = null;
                break;
            case "participantSearch":
                this.searchModel.participantName = null;
                this.searchModel.participantStkRoleSearchId = null;
                break;
            case "product":
                this.entity.productId = null;
                this.entity.productTitle = null;
                break;
            case "contractGroup":
                this.entity.groupId = null;
                this.entity.contractGroupDesc = null;
                break;
            case "issuer":
                this.entity.issuer = null;
                this.entity.issuerStkRoleId = null;
                break;
            case "participant":
                this.entity.participant = null;
                this.entity.participantStkRoleId = null;
                break;
            default: break;
        }
    }

    private onrespDeptChange(value) {
        this.entity.partDeptCd = value ? value : null;
        this.entity.selectedRespDeptData = this.getItemData(this.respDeptList, value, null);
    }

    private onGroupTypeChange(value) {
        this.entity.groupTypeCd = value ? value : null;
        this.entity.selectedgroupTypeData = this.getItemData(this.groupTypeList, value, null);
    }

    private onAnalystChange(value) {
        this.entity.analystUserid = value ? value : null;
        this.entity.selectedAnalystData = this.getItemData(this.analystList, value, null);
    }

    private onApproverChange(value) {
        this.entity.reviewerUserid = value ? value : null;
        this.entity.selectedApproverData = this.getItemData(this.approverList, value, null);
    }

    private onEffectiveDateChange(value) {
        this.entity.effectiveDate = this.ConvertToStringDateFormatFullLength(value);
        this.entity.selectedEffectiveDate = value;
    }

    private onExpirationDateChange(value) {
        this.entity.expirationDate = this.ConvertToStringDateFormatFullLength(value);
        this.entity.selectedExpirationDate = value;
    }

    private onFirstPymtDateChange(value) {
        this.entity.firstPymtDate = value ? this.ConvertToStringDateFormatFullLength(value) : null;
        this.entity.selectedFirstPymtDate = value;
    }

    private onFrequencyChange(value) {
        this.entity.stmtFreqCd = this.ConvertToStringDateFormatFullLength(value);
        this.entity.selectedFrequencyData = this.getItemData(this.frequencyList, value, null);
    }

    private onFinancialStatusChange(value) {
        this.entity.financialStatusCd = value ? value : null;
        this.entity.selectedFinancialStatusData = this.getItemData(this.financialStatusList, value, null);
    }

    private onClearEffectiveDate() {
        this.entity.effectiveDate = this.entity.selectedEffectiveDate = null;
    }

    private onClearExpirationDate() {
        this.entity.expirationDate = this.entity.selectedExpirationDate = null;
    }

    private onClearFirstPymtDate() {
        this.entity.firstPymtDate = this.entity.selectedFirstPymtDate = null;
    }

    public showConfirmation(content: string = "Deleting a contract will also delete all the related payments associated with the contract. Want to proceed??", title: string = "Confirmation Message") {
        this.setActiveElementBlur();
        const dialogDeletconfirm: DialogRef = this.dialogService.open({
            title: title,
            content: MessageComponent,
            actions: [
                { text: "Yes", value: true, primary: true },
                { text: "No", value: false }
            ],
            minWidth: 320
        });
        const messageInfo = dialogDeletconfirm.content.instance;
        messageInfo.message = content;
        return dialogDeletconfirm.result;
    }

    public postonDeleteGridRow() {
        this.getGridData(this.searchModel);
    }

    public postInsertUpdateGrid() {
        this.getGridData(this.searchModel);
    }

    GridModel = [{ field: 'groupType', title: 'Group Type', width: 100, filterable: true, },
    { field: 'contractNbr', title: 'Contract Number', width: 80, filterable: true },
    { field: 'contractGroupDesc', title: 'Group Description', width: 150, filterable: true },
    { field: 'contractDesc', title: 'Contract Description', width: 100, filterable: true },
    { field: 'issuer', title: 'Issuer', width: 100, filterable: true },
    { field: 'participant', title: 'Participant', width: 100, filterable: true },
    { field: 'contractId', title: 'contractId', width: 10, hidden: true },
    { field: 'financialStatusCd', title: 'Financial Status', width: 100, filterable: true },
    { field: 'productTitle', title: 'Product', width: 100 }];
}

class Entity {
    contractGroupDesc: any = null;
    productTitle: any = null;
    contractDesc: any = null;
    selectedRespDeptData: any = null;
    partDeptCd: any = null;
    selectedgroupTypeData: any = null;
    groupTypeCd: any = null;
    issuer: any = null;
    issuerStkRoleId: any = null;
    participant: any = null;
    participantStkRoleId: any = null;
    sharePct: any = null;
    abstractUrl: any = null;
    selectedAnalystData: any = null;
    analystUserid: any = null;
    selectedApproverData: any = null;
    reviewerUserid: any = null;
    selectedEffectiveDate: any = null;
    effectiveDate: any = null;
    selectedFirstPymtDate: any = null;
    firstPymtDate: any = null;
    selectedExpirationDate: any = null;
    expirationDate: any = null;
    selectedFrequencyData: any = null;
    stmtFreqCd: any = null;
    selectedFinancialStatusData: any = null;
    financialStatusCd: any = null;
    daysBeforePenalty: any = null;
}

class SearchModel {
    selectedgroupTypeSearchData: string = null;
    groupTypeSearchCd: string = null;
    financialStatusSearchCd: string = null;
    selectedFinancialStatusSearchData: string = null;
    contractGroupSearch: string = null;
    groupSearchId: string = null;
    issuerSearch: string = null;
    issuerStkRoleSearchId: string = null;
    participantName: string = null;
    participantStkRoleSearchId: string = null;
}