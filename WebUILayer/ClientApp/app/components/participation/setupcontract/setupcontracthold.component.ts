import { Component, Inject, ViewEncapsulation, NgZone, AfterViewInit, ViewContainerRef, DoCheck, ViewChild, Renderer, Renderer2, OnDestroy, ElementRef } from '@angular/core';
import { Router, ActivatedRoute } from '@angular/router';
import { GroupDescriptor, process, State } from '@progress/kendo-data-query';
import { GridComponent, GridDataResult, DataStateChangeEvent } from '@progress/kendo-angular-grid';
import { DialogService } from '@progress/kendo-angular-dialog';
import { BaseComponent, ItemData, ItemDataComplex, ItemDataInteger, } from '../../common/base.component';
import { ToasterType, UserMessages, ApiActionName, Formats, GridSelectionMode, SystemCodeConstants, StakeHolderOnHoldConstants, StakeHolderHoldType, StakeHolderIndicator, ActiveIndicator, StakeholderOnHoldConstant } from '../../common/constants';
import { ParisDBService, AuthenticationService, AutocompleteService } from '../../../../providers/providers.component';
import { FormsModule, ControlValueAccessor } from '@angular/forms';
import { ToastsManager, ToastOptions } from 'ng2-toastr/ng2-toastr';
import { GlobalSettings } from '../../../config/global-settings';
import { DatePipe } from '@angular/common';
import { StakeholderSearchComponent } from "../../flyoffsearch/stakeholdersearch.component";
import { NumberFormatStyle, DecimalPipe } from '@angular/common';
@Component({
    selector: 'setupcontracthold',
    templateUrl: './setupcontracthold.component.html',
    encapsulation: ViewEncapsulation.None,
    host: {
        '(window:resize)': 'onWindowResizeCustome($event)'
    }
})

export class SetupContractHoldComponent extends BaseComponent {
    public searchModel: any;
    public mode: string;
    private columns = stakeholderOnholdGridModel;
    private releaseColumns = stakeholderOnholdReleaseGridModel;
    private chkboxesRequired: boolean = true;
    private showGrid: boolean = false;
    private selectAll: boolean = true;
    private searchPeriodenddate: Date = null;
    private periodenddate: Date = null;
    private groupTypeData: Array<ItemData>;
    private reasonTypeData: Array<ItemData>;
    private addReasonTypeData: Array<ItemData>;
    private addressTypeData: Array<ItemDataInteger>;
    private payeeData: Array<ItemData>;
    private releaseDateData: Array<ItemDataComplex>;
    private isOpenedSearch: boolean = false;
    private isContractGroupOpenSearch: boolean = false;
    private isContractOpenSearch: boolean = false;
    private isStakeHolderOpenSearch: boolean = false;
    private isExtendHoldSearch: boolean = false;
    private isReleaseHoldSearch: boolean = false;
    private isExtendSave: boolean = true;
    private isReleaseHoldSave: boolean = true;
    private isStakeHoldDisabled: boolean = false;
    private isContractDisabled: boolean = true;
    private isPayeeDisabled: boolean = true;
    private isInValid: boolean = false;
    private isCommentRequired: boolean = false;
    private selectedGridRows: Object[] = [];
    private gridAssignArray: Array<Entity>;
    private extendDetailList: Array<Entity> = new Array<Entity>();
    private releaseDetail: Entity;
    private dayId: number;
    private localvariables: LocalVariables;
    private updateModel: any;
    private gridReleaseList: Array<Entity>;
    private searchModelEntity: Entity;
    private flyoff: FlyOffEnum;
    private showAdvancesearch: boolean = false;
    private backURL: string = "";
    private customGridData: GridDataResult;
    public releaseconfig = {
        pageSize: 20, skip: 0, take: 20, groupable: false, sortable: true, pageable: false, filterable: true, selectable: {
            checkboxOnly: false,
            mode: 'single'
        }, height: 500,
        allPagespdfExport: true, allDataExcelExport: "allData", resizable: true, rowCallback: this.gridrowCallback
    }
    @ViewChild(StakeholderSearchComponent) stakeholderSearchComponent;
    @ViewChild('topResultCtrlDlg') topResultCtrlDlgElementView: ElementRef;


    constructor(public service: ParisDBService, public AutoService: AutocompleteService, public aservice: AuthenticationService, public _router: Router, private zone: NgZone, private _message: DialogService, private route: ActivatedRoute, public toastr: ToastsManager, vcr: ViewContainerRef, public toastrOptions: ToastOptions, private globalSettings: GlobalSettings, private renderer: Renderer, private render: Renderer2) {
        super(_router, aservice, _message, toastr, vcr, toastrOptions, service);
        this.globalSettings.isSearchReset = false;
        this.entity = new Entity();
        this.searchModelEntity = new Entity();
        if (this.currenturl == "/participation/setup-contract-hold") {
            if (localStorage.getItem("selectedContractGroup")) {
                this.searchModel = JSON.parse(localStorage.getItem("selectedContractGroup"));
                this.searchModelEntity.contractGroupName = this.searchModel.contractGroupName;
                this.searchModelEntity.contractGroupId = this.searchModel.groupId;
                this.searchModelEntity.contractName = this.searchModel.nodeDescription;
                this.searchModelEntity.contractId = this.searchModel.contractId;
            }
            else {
                this.showMessage('Please select a Contract Group');
                this.onClickBack();
                this.isLoading = false;
            }
        }

        this.config.selectable.mode = GridSelectionMode.Multiple.mode;
        this.config.selectable.checkboxOnly = false;
        this.selectedGridRows = [];
        this.searchModelEntity.activeIndicator = true;
        this.searchModelEntity.summaryIndicator = true;
        this.localvariables = new LocalVariables();
        this.fillAutoComplete();
        this.setUpHoldSelection();
    }

    ngOnInit() {
        this.overrideActualAccessControl(false,false,true);
        this.setWindowAccessId(this.globalSettings);
        this.SetSpliterHeight(window.innerHeight);
        this.windowCurrentHeight = window.innerHeight;
        this.showAdvancesearch = true;
        if (localStorage.getItem("routeQueueMetaData")) {
            this.backURL = "/participation/route-queue";
            localStorage.removeItem("routeQueueMetaData");
        }
        else if (localStorage.getItem("routeContractMetaData")) {
            this.searchModelEntity.contractGroupId = JSON.parse(localStorage.getItem("routeContractMetaData")).contractGroupId;
            this.searchModelEntity.contractGroupName = JSON.parse(localStorage.getItem("routeContractMetaData")).contractGroupName;
            this.backURL = "/participation/route-contract";
            localStorage.removeItem("routeContractMetaData");
        }
        else
            this.backURL = "/participation/setup-contract";
        this.onClickSearch();
    }


    ngDoCheck() {
        this.config.height = this.setGridViewHeight(50);
    }

    ngAfterViewInit() {
        this.resizeReleaseFlyOffSearch(20, this.render);
    }

    onWindowResizeCustome(event) {
        this.onWindowResize(event);
        this.resizeReleaseFlyOffSearch(20, this.render);
    }

    public resizeReleaseFlyOffSearch(extraPadd, render) {
        if (this.topResultCtrlDlgElementView != undefined) {
            const prntH = render.parentNode(this.topResultCtrlDlgElementView.nativeElement);
            setTimeout(() => {
                this.releaseconfig.height = prntH.offsetHeight - (this.topResultCtrlDlgElementView.nativeElement.offsetHeight + extraPadd);
            }, 100);
        }
    }

    private fillAutoComplete() {
        this.getGroupTypeList();
        this.getReasonTypeList();
        this.getAddReasonTypeList();
        this.getInputfocusElem();
    }

    private setUpHoldSelection() {
        this.entity.contractHold = false;
        this.entity.payeeHold = false;
        this.entity.stakeHolderHold = false;
        this.entity.activeIndicator = true;
        this.entity.summaryIndicator = true;
    }

    private getGroupTypeList(): void {
        this.AutoService.GetListItemData({ itemValue: 1, itemData: SystemCodeConstants.PART_GROUP_TYPE }, ApiActionName.GetMktSystemCodeList).subscribe(result => {
            this.groupTypeData = result.json();
        }, errData => { });
    }

    private getAddReasonTypeList(): void {
        this.AutoService.GetListItemData({ itemValue: 1, itemData: SystemCodeConstants.HOLD_TYPE }, ApiActionName.GetMktSystemCodeList).subscribe(result => {
            this.addReasonTypeData = result.json();
        }, errData => { });
    }

    private getReasonTypeList(): void {
        this.AutoService.GetListItemData({ itemValue: 1, itemData: SystemCodeConstants.HOLD_TYPE, sortOrder: 1 }, ApiActionName.GetMktSystemCodeList).subscribe(result => {
            this.reasonTypeData = result.json();
        }, errData => { });
    }

    private getStakeHolderAddressTypeList(): void {
        this.AutoService.GetListItemData({ itemValue: this.entity.stakeHolderId }, ApiActionName.GetStakeHolderOnHoldAddressList).subscribe(result => {
            this.addressTypeData = result.json();
        }, errData => { });
    }

    private getContractPayeeData(): void {
        this.AutoService.GetListItemData({ itemValue: this.entity.contractId }, ApiActionName.GetContractPayeeList).subscribe(result => {
            this.payeeData = result.json();
            this.isLoading = false;
        }, errData => { this.isLoading = false; });
    }

    private onGroupTypeChange(value) {
        this.entity.groupTypeId = value;
        this.localvariables.selectedGroupNameData = this.getItemDataFromContainer(this.groupTypeData, value);
        this.entity.groupTypeName = (value && this.groupTypeData && this.groupTypeData.length > 0) ? this.groupTypeData.find(i => i.itemValue === value).itemData : '';
        this.localvariables.selectedGroupNameData = this.entity.groupTypeName;
    }

    private onReasonChange(value) {
        this.entity.reasonId = value;
        this.entity.reasonName = (value && this.addReasonTypeData && this.addReasonTypeData.length > 0) ? this.addReasonTypeData.find(i => i.itemValue === value).itemData : '';
        this.localvariables.selectedReasonNameData = this.entity.reasonName.trim();
        this.isCommentRequired = false;
        if (this.entity.reasonName.trim().toLowerCase() === StakeHolderOnHoldConstants.Other.toLowerCase()) {
            this.isCommentRequired = true;
        }
    }

    private onSearchReasonChange(value) {
        this.searchModelEntity.reasonId = value;
        this.localvariables.selectedSearchReasonNameData = (value && this.reasonTypeData && this.reasonTypeData.length > 0) ? this.reasonTypeData.find(i => i.itemValue === value).itemData : '';
    }

    private onAddressChange(value) {
        this.clearAddressDetails();
        this.entity.addressId = value;
        this.localvariables.selectedTextAddressData = this.getItemDataFromContainer(this.addressTypeData, value);
        this.isLoading = true;
        this.getStakeHolderActiveDates();
    }

    private onPayeeChange(value) {
        this.entity.payeeId = value;
        this.localvariables.selectedPayeeNameData = this.getItemDataFromContainer(this.payeeData, value);
        this.entity.payeeName = (value && this.payeeData && this.payeeData.length > 0) ? this.payeeData.find(i => i.itemValue === value).itemData : '';
        this.localvariables.selectedPayeeNameData = this.entity.payeeName;
    }

    private onPeriodEndChange(value) {
        if (value) {
            let periodEndDate = new Date(value);
            let month = periodEndDate.getMonth();
            let year = periodEndDate.getFullYear();
            let lastDay = new Date(year, month + 1, 0).getDate();
            if (lastDay != periodEndDate.getDate()) {
                new Date(value.setMonth(value.getMonth() + 1, 0))
            }
            this.entity.periodEnd = this.ConvertToStringDateFormat(value);
        }
        this.periodenddate = value;
    }

    private onSearchPeriodEndChange(value) {
        value = this.setLastDayOfMonth(value);
        this.searchModelEntity.periodEnd = this.ConvertToStringDateFormat(value);
        this.searchPeriodenddate = value;
        this.searchModelEntity.dayId = this.searchPeriodenddate == null ? null : parseInt(this.searchPeriodenddate.getFullYear().toString() + ("0" + (this.searchPeriodenddate.getMonth() + 1).toString()).slice(-2) + ("0" + this.searchPeriodenddate.getUTCDate().toString()).slice(-2));
    }

    private onStakeHolderChange(value) {
        if (this.mode == UserMessages.PageModeAdd || this.mode == UserMessages.PageModeEdit) {
            this.entity.stakeHolderId = value === '' ? null : value;
            this.entity.stakeHolderRoleId = value === '' ? null : value;
            this.entity.stakeHolderName = value === '' ? null : value;
            if (this.mode == UserMessages.PageModeAdd) {
                this.addressTypeData = null;
                this.entity.addressId = null;
                this.entity.periodFrom = null;
                this.entity.periodTo = null;
            }
        }
        else {
            this.searchModelEntity.stakeHolderId = value === '' ? null : value;
            this.searchModelEntity.stakeHolderRoleId = value === '' ? null : value;
            this.searchModelEntity.stakeHolderName = value === '' ? null : value;
        }
    }

    private onContractGroupChange(value) {
        this.searchModelEntity.contractGroupId = value === '' ? null : value;
        this.searchModelEntity.contractGroupName = value === '' ? null : value;
    }

    private onContractChange(value) {
        if (this.mode == UserMessages.PageModeAdd || this.mode == UserMessages.PageModeEdit) {
            this.entity.contractGroupId = value === '' ? null : value;
            this.entity.contractGroupName = value === '' ? null : value;
            this.entity.contractId = value === '' ? null : value;
            this.entity.contractName = value === '' ? null : value;
            if (this.mode == UserMessages.PageModeAdd) {
                this.payeeData = null;
                this.entity.payeeId = null;
                this.entity.payeeName = null;
                this.localvariables.selectedPayeeNameData = null;
            }
        }
        else {
            this.searchModelEntity.contractId = value === '' ? null : value;
            this.searchModelEntity.contractName = value === '' ? null : value;
        }
    }

    private getStakeHolderActiveDates(): void {
        this.isLoading = true;
        this.service.GetData({ stakeHolderId: this.entity.stakeHolderId, addressId: this.entity.addressId }, this.controllerName, ApiActionName.GetStakeHolderActiveDates).subscribe(result => {
            this.isLoading = false;
            if (result.json().message.status && result.json().entity !== null) {
                this.entity.periodFrom = result.json().entity.periodFrom;
                this.entity.periodTo = result.json().entity.periodTo;
            }
        }, errData => { this.isLoading = false; });
    }

    private onClickSearch() {
        if (this.searchModelEntity.contractGroupId == null && this.searchModelEntity.contractId == null && this.searchModelEntity.stakeHolderId == null
            && this.searchModelEntity.dayId == null && this.searchModelEntity.groupTypeId == 0 && this.searchModelEntity.reasonId == 0 && this.searchModelEntity.contractHold === false
            && this.searchModelEntity.payeeHold === false && this.searchModelEntity.stakeHolderHold === false
            && this.searchModelEntity.activeIndicator === false && this.searchModelEntity.summaryIndicator === false) {
            this.showToastrMessage(UserMessages.StakeHolderOnHoldSearchError, '', ToasterType.Info);
            return;
        }
        if (!this.validateDate(this.searchModelEntity.periodEnd)) {
            if (this.searchModelEntity.periodEnd == Formats.DatePlaceHolder)
                this.searchModelEntity.periodEnd = null;
            else {
                this.showMessage("Invalid Period End Date ").subscribe(result => {
                    this.setFocusAfterValidation("searchPeriodEndDate");
                });
                return;
            }
        }
        this.gridData = null;
        this.selectedGridRows = [];
        this.getStakeHolderOnHoldHistoryDetails();
        this.ChangePanSizeToMax();
    }

    private getStakeHolderOnHoldHistoryDetails() {
        this.searchModel = {
            contractGroupId: this.searchModelEntity.contractGroupId,
            contractId: this.searchModelEntity.contractId,
            stakeHolderId: this.searchModelEntity.stakeHolderId,
            dayId: this.searchModelEntity.dayId,
            reasonId: this.searchModelEntity.reasonId,
            contractHold: this.searchModelEntity.contractHold,
            payeeHold: this.searchModelEntity.payeeHold,
            stakeHolderHold: this.searchModelEntity.stakeHolderHold,
            activeIndicator: this.searchModelEntity.activeIndicator,
            summaryIndicator: this.searchModelEntity.summaryIndicator,
            groupTypeId: this.searchModelEntity.groupTypeId
        };
        this.isLoading = true;
        this.service.SearchData(this.searchModel, this.controllerName).subscribe(result => {
            if (result.json().message.status) {
                this.isLoading = false;
                this.GridResult = result.json().entityList;
                this.disableEditDeletewithNoResult();
                this.GridResult.forEach((d) => {
                    if (d.amountOnHold == null)
                        d.amountOnHold = 0.00;
                });
                this.showGrid = true;
                this.loadData();
                this.entity = new Entity();
            }
            else {
                this.isLoading = false;
                this.showToastrMessage(result.json().message.lastUserMessage, '', ToasterType.Error);
            }
        },
            errData => { this.isLoading = false; this.showGrid = false; });
    }

    private openContractGroupFlyoffSearch() {
        if (this.searchModelEntity.contractGroupName != undefined && this.searchModelEntity.contractGroupName != null) {
            this.isOpenedSearch = true;
            this.isContractGroupOpenSearch = true;
            this.flyoff = FlyOffEnum.ContractGroupSearch;
        }
        else {
            this.showMessage(UserMessages.contractGroupSelectionError).subscribe(result => {
                this.setFocusAfterValidation("contractgroup", "HTML");
            });
        }
    }

    private openContractFlyoffSearch() {
        this.isOpenedSearch = true;
        this.isContractOpenSearch = true;
        this.flyoff = FlyOffEnum.ContractSearch;
    }

    private openStakeHolderFlyoffSearch() {
        this.isOpenedSearch = true;
        this.isStakeHolderOpenSearch = true;
        this.flyoff = FlyOffEnum.StakeholderSearch;
    }

    private ondblClickContractGroup(e) {
        this.searchModelEntity.contractGroupId = e.dataItem.contractGroupId;
        this.searchModelEntity.contractGroupName = e.dataItem.contractGroupName;
        this.getInputfocusElem();
        this.closeSearch();
    }

    private selectContractGroup(e) {
        this.localvariables.contractGroupId = e.dataItem.contractGroupId;
        this.localvariables.contractGroupName = e.dataItem.contractGroupName;
    }

    private ondblClickContract(e) {
        this.selectContract(e);
        this.getInputfocusElem();
        this.closeSearch();
    }

    private selectContract(e) {
        if (this.mode == UserMessages.PageModeAdd || this.mode == UserMessages.PageModeEdit) {
            this.entity.contractGroupId = e.dataItem.contractGroupId;
            this.entity.contractGroupName = e.dataItem.contractGroupName;
            this.entity.contractId = e.dataItem.contractId;
            this.entity.contractName = e.dataItem.contractNumber + " - " + e.dataItem.stakeHolderName;
            if (this.entity.contractId > 0) {
                this.isLoading = true;
                this.getContractPayeeData();
            }
        }
        else {
            this.searchModelEntity.contractId = e.dataItem.contractId;
            this.searchModelEntity.contractName = e.dataItem.contractNumber + " - " + e.dataItem.stakeHolderName;
        }
    }

    private ondblClickStakeHolder(e) {
        this.searchModelEntity.stakeHolderId = e.dataItem.stakeHolderId;
        this.searchModelEntity.stakeHolderRoleId = e.dataItem.stakeHolderRoleCode;
        this.searchModelEntity.stakeHolderName = e.dataItem.name;
        this.getInputfocusElem();
        this.closeSearch();
    }

    private selectStakeHolder(e) {
        if (this.mode === UserMessages.PageModeAdd || this.mode === UserMessages.PageModeEdit) {
            this.isLoading = true;
            this.entity.stakeHolderId = e.dataItem.stakeHolderId;
            this.entity.stakeHolderRoleId = e.dataItem.stakeHolderRoleCode;
            this.entity.stakeHolderName = e.dataItem.name;
            this.getStakeHolderAddressTypeList();
            this.getStakeHolderActiveDates();
        }
        else {
            this.localvariables.stakeHolderId = e.dataItem.stakeHolderId;
            this.localvariables.stakeHolderRoleId = e.dataItem.stakeHolderRoleCode;
            this.localvariables.stakeHolderName = e.dataItem.name;
        }
    }

    private closeSearch() {
        this.isOpenedSearch = false;
        this.isContractGroupOpenSearch = false;
        this.isContractOpenSearch = false;
        this.isStakeHolderOpenSearch = false;
        this.isExtendHoldSearch = false;
        this.isReleaseHoldSearch = false;
        this.isReleaseHoldSave = true;
        this.searchModel = null;
        this.releaseDetail = new Entity();
        this.releaseDateData = [];
        this.dayId = null;
        this.localvariables.selectedReleasedAsOfDate = null;
        this.extendDetailList = [];
    }

    private onClickAdd() {
        this.mode = UserMessages.PageModeAdd;
        this.entity = new Entity();
        this.entity.Flag = this.ActionFlags.Add;
        this.localvariables.selectedGroupNameData = '';
        this.localvariables.selectedReasonNameData = '';
        this.localvariables.selectedPayeeNameData = '';
        this.entity.parentHoldId = null;
        this.entity.holdType = StakeHolderHoldType.Contract;
        this.isStakeHoldDisabled = true;
        this.isContractDisabled = false;
        this.isPayeeDisabled = true;
        this.isInValid = false;
        this.isCommentRequired = false;
        this.setTogglePanel(false, true, true);
        this.ChangePanSizeToMin();
        this.selectedGridRows = [];
        this.localvariables.selectedAddressData = { itemData: StakeholderOnHoldConstant.All, itemValue: 0 };
        this.addressTypeData = [{ itemData: StakeholderOnHoldConstant.All, itemValue: 0 }];
        this.disableAllButtons();
    }

    private onClickUpdate() {
        this.selectedGridRows = [];
        if (this.selectedRow) {
            this.mode = UserMessages.PageModeEdit;
            this.setTogglePanel(true, true, true);
            this.ChangePanSizeToMin();
            this.entity.Flag = this.ActionFlags.Update;
            this.SetLocalVariablesFromEntity();
            this.setGridScrollPosition();
            this.isInValid = false;
            this.disableAllButtons();
        }
        else {
            this.entity = new Entity();
            this.showMessage(UserMessages.OnEditNoRecordSelectedError);
        }
    }

    private SetLocalVariablesFromEntity() {
        this.localvariables.selectedReasonNameData = this.entity.reasonName;
        this.localvariables.selectedAddressData = this.entity.addressOnHold;
        this.localvariables.selectedPayeeNameData = this.entity.payeeName;
    }

    private onClickReset() {
        this.resetEntity();
        this.globalSettings.isSearchReset = true;
        Array.from(document.querySelectorAll('.mask-text')).forEach(item => {
            this.renderer.setElementClass(item, 'focused', false);
            this.renderer.setElementAttribute(item.children[0], 'value', "");
        });
        this.setTogglePanel(true, false, false);
        this.ChangePanSizeToMax();
        this.disableEditDeletewithNoResult();
        this.service.DeleteUserPrefernces({ "preferenceKey": "SearchDefinition" }, this.controllerName).subscribe(result => {
            this.showToastrMessage(result.json().lastUserMessage, "Information", ToasterType.Info);
        });
    }

    private resetEntity() {
        this.mode = null;
        this.searchModel = null;
        this.GridResult = null;
        this.gridData = null;
        this.entity = new Entity();
        this.searchModelEntity = new Entity();
        this.localvariables.selectedGroupNameData = StakeholderOnHoldConstant.None;
        this.localvariables.selectedSearchReasonNameData = StakeholderOnHoldConstant.None;
        this.selectedGridRows = [];
        this.searchPeriodenddate = null;
        this.searchModelEntity.periodEnd = null;
    }

    private onSelectrow(e) {
        this.selectedRow = e;
        this.setTogglePanel(true, true, false);
        this.entity = e.dataItem;
        this.getStakeholderOnHoldDetail();
        this.selectedGridRows = [];
        this.ChangePanSizeToHalf();
    }

    private ondblClickrow(e) {
        this.selectedRow = e;
        this.entity = e.dataItem;
        this.ChangePanSizeToMin();
        this.selectedGridRows = [];
    }

    private selectFlyOffSearchRow() {
        switch (this.flyoff) {
            case FlyOffEnum.ContractGroupSearch:
                if (!this.localvariables.contractGroupId) {
                    this.showMessage(UserMessages.okselectRecord);
                    return;
                }
                this.searchModelEntity.contractGroupId = this.localvariables.contractGroupId;
                this.searchModelEntity.contractGroupName = this.localvariables.contractGroupName;
                this.isContractGroupOpenSearch = false;
                break;
            case FlyOffEnum.StakeholderSearch:
                if (this.mode == UserMessages.PageModeAdd || this.mode == UserMessages.PageModeEdit) {
                    if (!this.entity.stakeHolderId || !this.stakeholderSearchComponent.isChildComponentRowSelected) {
                        this.showMessage(UserMessages.okselectRecord);
                        return;
                    }
                    this.isStakeHolderOpenSearch = false;
                    break;
                }
                if (!this.localvariables.stakeHolderId || !this.stakeholderSearchComponent.isChildComponentRowSelected) {
                    this.showMessage(UserMessages.okselectRecord);
                    return;
                }
                this.searchModelEntity.stakeHolderId = this.localvariables.stakeHolderId
                this.searchModelEntity.stakeHolderRoleId = this.localvariables.stakeHolderRoleId
                this.searchModelEntity.stakeHolderName = this.localvariables.stakeHolderName
                this.isStakeHolderOpenSearch = false;
                break;
            case FlyOffEnum.ContractSearch:
                if (!this.entity.contractId) {
                    this.showMessage(UserMessages.okselectRecord);
                    return;
                }
                this.isContractOpenSearch = false;
                break;
            default: break;
        }
        this.getInputfocusElem();
        this.isOpenedSearch = false;

    }

    private onClickSave() {
        this.insertUpdateStakeholderOnHoldDetails();
    }

    private onClickCancel() {
        this.entity = new Entity();
        this.mode = "";
        this.close();
        this.isInValid = false;
        this.selectedGridRows = [];
    }

    private insertUpdateStakeholderOnHoldDetails(): void {
        this.isLoading = true;
        this.updateModel = {
            Flag: this.mode === UserMessages.PageModeAdd ? this.ActionFlags.Add : this.ActionFlags.Update,
            parentHoldId: this.entity.parentHoldId,
            holdType: this.entity.holdType,
            stakeHolderId: this.entity.stakeHolderId,
            addressId: this.entity.addressId,
            contractId: this.entity.contractId,
            payeeId: this.entity.payeeId,
            periodEnd: this.ConvertToDateFormat(this.entity.periodEnd),
            amountOnHold: this.entity.amountOnHold,
            reasonId: this.entity.reasonId,
            comments: this.entity.comments
        }
        this.service.InsertUpdateData(this.updateModel, this.controllerName).subscribe(result => {
            if (result.json().status) {
                this.isLoading = false;
                this.showToastrMessage(result.json().lastUserMessage, '', ToasterType.Success);
                this.close();
                this.mode = null;
                this.searchModelEntity.contractGroupId = this.entity.contractGroupId;
                this.searchModelEntity.contractId = this.entity.contractId;
                this.searchModelEntity.contractGroupName = this.entity.contractGroupName;
                this.entity = new Entity();
                this.setTogglePanel(true, false, false);
                this.ChangePanSizeToMax();
                this.setUpHoldSelection();
                this.getStakeHolderOnHoldHistoryDetails();
                this.setButtonAccessFromActualPageMatrix();
            }
            else {
                this.isLoading = false;
                this.showMessage(result.json().lastUserMessage, UserMessages.showMessageTitle, result.json().userMessages);
            }
        },
            errData => {
                this.isLoading = false;
            });
    }

    private getStakeholderOnHoldDetail(): void {
        this.isLoading = true;
        this.service.SearchDataForDetail({ ParentHoldId: this.entity.parentHoldId }, this.controllerName).subscribe(result => {
            this.isLoading = false;
            this.entity = result.json().entity;
            this.entity.Flag = this.ActionFlags.Update;
            this.periodenddate = this.entity.periodEnd == null ? null : new Date(this.entity.periodEnd);
            this.isLoading = false;
            this.isStakeHoldDisabled = true;
            this.isContractDisabled = true;
            this.isPayeeDisabled = true;
            this.setGridScrollPosition();
        },
            errData => { this.isLoading = false; });
    }

    private OnHoldChange(event) {
        if (this.mode === UserMessages.PageModeAdd) {
            this.entity = new Entity();
            this.localvariables.selectedReasonNameData = '';
            this.periodenddate = null;
        }
        this.entity.holdType = event.currentTarget.value;
        this.localvariables.selectedAddressData = { itemData: '', itemValue: 0 };
        this.addressTypeData = [{ itemData: '', itemValue: 0 }];
        switch (this.entity.holdType) {
            case StakeHolderHoldType.Contract: {
                this.isStakeHoldDisabled = true;
                this.isContractDisabled = false;
                this.isPayeeDisabled = true;
                this.clearContractDetails();
                this.clearPayeeDetails();
                break;
            }
            case StakeHolderHoldType.Payee: {
                this.isStakeHoldDisabled = true;
                this.isContractDisabled = false;
                this.isPayeeDisabled = false;
                this.clearPayeeDetails();
                break;
            }
            default: {
                this.isStakeHoldDisabled = false;
                this.isContractDisabled = true;
                this.isPayeeDisabled = true;
                this.clearStakeHolderDetails();
                this.entity.addressId = null;
                this.clearAddressDetails();
                this.localvariables.selectedAddressData = { itemData: StakeholderOnHoldConstant.All, itemValue: 0 };
                this.addressTypeData = [{ itemData: StakeholderOnHoldConstant.All, itemValue: 0 }];
                break;
            }
        }
    }

    private clearStakeHolderDetails() {
        this.entity.stakeHolderId = null;
        this.entity.stakeHolderRoleId = null;
        this.entity.stakeHolderName = null;
    }

    private clearAddressDetails() {
        this.entity.periodFrom = null;
        this.entity.periodTo = null;
    }

    private clearContractDetails() {
        this.entity.contractGroupId = null;
        this.entity.contractGroupName = null;
        this.entity.contractId = null;
        this.entity.contractName = null;
    }

    private clearPayeeDetails() {
        this.entity.payeeId = null;
        this.entity.amountonHold = null;
    }

    public checkFormValid() {
        this.isInValid = false;
        if (this.entity.holdType === StakeHolderHoldType.StakeHolder && (!this.entity.stakeHolderId || !this.periodenddate || (this.entity.reasonId === 0 || !this.entity.reasonId)))
            this.isInValid = true;
        if (this.entity.holdType === StakeHolderHoldType.Contract && (!this.entity.contractId || !this.periodenddate || (this.entity.reasonId === 0 || !this.entity.reasonId)))
            this.isInValid = true;
        if (this.entity.holdType === StakeHolderHoldType.Payee && (!this.entity.contractId || this.entity.payeeId === 0 || !this.periodenddate || (this.entity.reasonId === 0 || !this.entity.reasonId || !this.localvariables.selectedPayeeNameData)))
            this.isInValid = true;
        if (this.isCommentRequired && !this.entity.comments) {
            this.isInValid = true;
        }
        if (!this.periodenddate)
            this.isInValid = true;
        return this.isInValid;
    }

    private onMultiselectAssign(dataItem) {
        this.gridAssignArray = dataItem;
        this.selectedGridRows = dataItem;
    }

    private onCheckBoxClick(rowdata) {
        if (this.selectedGridRows !== null && this.selectedGridRows.length > 0) {
            var item = this.gridAssignArray.find(x => x.parentHoldId === rowdata.parentHoldId)[0];
            if (item !== null) {
                this.selectedGridRows.slice(this.selectedGridRows.indexOf(rowdata), 1);
            }
            else
                this.selectedGridRows.push(rowdata);
        }
        else
            this.selectedGridRows.push(rowdata);
    }

    private getExtendDetailsList() {
        var holdId: any = [];
        holdId = this.gridAssignArray.map(x => x.parentHoldId);
        this.searchModel = { formattedHoldId: holdId.join('|') };
        this.isLoading = true;
        this.isExtendHoldSearch = true;
        this.service.GetData(this.searchModel, this.controllerName, ApiActionName.GetStakeHolderOnHoldExtendDetails).subscribe(result => {
            this.extendDetailList = result.json().entityList;

            if (this.extendDetailList !== null) {
                for (let i = 0; i < this.extendDetailList.length; i++) {
                    this.extendDetailList[i].comments = '';
                    this.getExtendNextPeriodEndDate(this.extendDetailList[i]);
                }
                this.isLoading = false;
            }
        },
            errData => { this.isLoading = false; });
    }

    private getExtendNextPeriodEndDate(detail: any) {
        this.service.GetData(detail, this.controllerName, ApiActionName.GetStakeHolderOnHoldExtendNextPeriodEndDates).subscribe(result => {
            if (result.json().entity !== null) {
                detail.periodEnd = result.json().entity.periodEnd;
                detail.extendDateIndicator = result.json().entity.extendDateIndicator;
                if (detail.extendDateIndicator === StakeHolderIndicator.YES) {
                    detail.periodEnd = UserMessages.StakeHolderonHoldExtendPeriodDate;
                }
            }
        },
            errData => { this.isLoading = false; });
    }

    private checkExtendSave() {
        if (this.extendDetailList !== null && this.extendDetailList.length > 0) {
            var cnt = this.extendDetailList.filter(x => x.extendDateIndicator === StakeHolderIndicator.NO).length;
            this.isExtendSave = cnt > 0 ? false : true;
        }
    }

    private getReleaseDetails(model: Entity) {
        this.service.GetData(model, this.controllerName, ApiActionName.GetStakeHolderOnHoldReleaseDetails).subscribe(result => {
            if (result.json().entity !== null) {
                this.releaseDetail = result.json().entity;
                this.resizeReleaseFlyOffSearch(20, this.render);
                if (this.releaseDetail.holdType === StakeHolderHoldType.StakeHolder) {
                    this.releaseDetail.contractGroupName = UserMessages.NotApplicable;
                    this.releaseDetail.contractNumber = UserMessages.NotApplicable;
                    this.releaseDetail.payeeName = UserMessages.NotApplicable;
                }
                else if (this.releaseDetail.holdType === StakeHolderHoldType.Contract || this.releaseDetail.holdType === StakeHolderHoldType.Payee) {
                    this.releaseDetail.stakeHolderName = UserMessages.NotApplicable;
                    this.releaseDetail.contractNumber = (this.releaseDetail.participantName !== null || this.releaseDetail.participantName !== undefined) ?
                        this.releaseDetail.contractNumber + " - " + this.releaseDetail.participantName
                        : this.releaseDetail.contractNumber;
                    this.releaseDetail.payeeName = this.releaseDetail.holdType === StakeHolderHoldType.Payee ? this.releaseDetail.payeeName : UserMessages.NotApplicable;
                }
            }
            this.getReleaseDates();
        },
            errData => { this.isLoading = false; });
    }

    private getReleaseDates() {
        let model: Entity = this.gridAssignArray[0];
        this.searchModel = { itemValue: model.parentHoldId };
        this.releaseDateData = [];

        this.AutoService.GetListItemData(this.searchModel, ApiActionName.GetStakeHolderOnHoldReleaseDates).subscribe(result => {
            this.releaseDateData = result.json();
            if (this.releaseDateData !== null && this.releaseDateData !== undefined) {
                this.dayId = (this.releaseDateData && this.releaseDateData.length !== 0) ? parseInt(this.releaseDateData.find(x => x.itemAbbreviation === StakeHolderOnHoldConstants.ItemIndicator).itemValue) : null;
                this.localvariables.selectedReleasedAsOfDate = (this.dayId !== null && this.releaseDateData && this.releaseDateData.length > 0) ? this.releaseDateData.find(i => i.itemValue === this.dayId.toString()) : null;
                this.isLoading = true;
                this.localvariables.selectedReleaseDateData = this.releaseDateData[0];
                this.getReleaseDetailsList();
            }
            else
                this.isLoading = false;
        },
            errData => { this.isLoading = false; });
    }

    private onReleaseDateChange(value) {
        this.dayId = value;
        this.localvariables.selectedReleasedAsOfDate = (value !== '' && this.releaseDateData && this.releaseDateData.length > 0) ? this.releaseDateData.find(i => i.itemValue === value) : null;
    }

    private getReleaseDetailsList() {
        let model: Entity = this.gridAssignArray[0];
        this.isReleaseHoldSave = true;
        this.gridReleaseList = new Array<Entity>();
        this.searchModel = { parentHoldId: model.parentHoldId, dayId: this.dayId };
        if (model !== null && this.dayId !== null) {
            this.service.GetData(this.searchModel, this.controllerName, ApiActionName.GetStakeHolderReleaseDetailsList).subscribe(result => {
                this.gridReleaseList = result.json().entityList.length === 0 ? new Array<Entity>() : result.json().entityList;
                this.isReleaseHoldSave = result.json().entityList !== null && result.json().entityList.filter(x => x.activeIndicatorDesc.toString().toLowerCase() === ActiveIndicator.YES).length > 0 ? false : true;
                this.customGridData = this.loadDataCustom(this.gridReleaseList);
                this.isLoading = false;
            },
                errData => { this.isLoading = false; });
        }
    }

    private onHoldExtendSave() {
        if (this.extendDetailList !== null && this.extendDetailList.length > 0) {
            this.isLoading = true;
            let updateEntity: string = null;
            for (let i = 0; i < this.extendDetailList.length; i++) {
                if (this.extendDetailList[i].periodEnd !== null) {
                    let periodDate = new Date(this.extendDetailList[i].periodEnd);
                    this.extendDetailList[i].dayId = parseInt(periodDate.getFullYear().toString() + ("0" + (periodDate.getMonth() + 1).toString()).slice(-2) + ("0" + periodDate.getUTCDate().toString()).slice(-2));
                    updateEntity = updateEntity + this.extendDetailList[i].parentHoldId + "~" + this.extendDetailList[i].dayId + "^" + this.extendDetailList[i].comments + "|";
                }
            }
            this.searchModel = { formattedHoldId: updateEntity };
            this.service.PostData(this.searchModel, this.controllerName, ApiActionName.UpdateOnHoldExtendDetail).subscribe(result => {
                this.message = result.json().message;
                this.isLoading = false;
                if (this.message.status) {
                    this.closeSearch();
                    this.setTogglePanel(true, false, false);
                    this.ChangePanSizeToMax();
                    this.entity = new Entity();
                    this.setUpHoldSelection();
                    this.getStakeHolderOnHoldHistoryDetails();
                    this.getInputfocusElem()
                    this.showToastrMessage(this.message.lastUserMessage, '', ToasterType.Success);
                    this.extendDetailList = [];
                    this.selectedGridRows = [];
                }

            },
                errData => { this.closeSearch(); this.isLoading = false; });
        }
    }

    private onHoldReleaseSave() {
        if (!this.isReleaseHoldSave) {
            this.showMessage(UserMessages.StakeHolderonHoldReleaseSaveError);
        }
        else {
            this.isLoading = true;
            this.searchModel = { parentHoldId: this.gridAssignArray[0].parentHoldId, dayId: this.dayId }
            this.service.PostData(this.searchModel, this.controllerName, ApiActionName.UpdateOnHoldReleaseDetail).subscribe(result => {
                this.message = result.json().message;
                this.isLoading = false;
                if (this.message.status) {
                    this.closeSearch();
                    this.onReturn();
                    this.entity = new Entity();
                    this.showToastrMessage(this.message.lastUserMessage, '', ToasterType.Success);
                    this.searchModel = null;
                    this.releaseDetail = new Entity();
                    this.selectedGridRows = [];
                    this.releaseDateData = [];
                    this.dayId = null;
                    this.localvariables.selectedReleasedAsOfDate = null;
                    this.showToastrMessage(this.message.lastUserMessage, '', ToasterType.Success);
                    this.setUpHoldSelection();
                    this.getStakeHolderOnHoldHistoryDetails();
                    this.getInputfocusElem();
                }

            },
                errData => { this.closeSearch(); this.isLoading = false; });
        }
    }

    private onReinstateHoldClick() {

        if (!this.gridData || this.gridData.total == 0) {
            this.showMessage(UserMessages.NoRecordForReinstateError);
            return;
        }

        if (this.selectedGridRows && this.selectedGridRows.length == 0) {
            this.showMessage(UserMessages.NoSelectedRecordForReinstateError);
            return;
        }
        else if (this.selectedGridRows !== null && this.selectedGridRows.length > 1) {
            this.showMessage(UserMessages.StakeHolderonHoldReleaseReinstateError);
        }
        else if (this.selectedGridRows !== null && this.selectedGridRows.length === 1) {
            if (this.gridAssignArray.findIndex(x => x.activeIndicatorDesc.toLowerCase() === ActiveIndicator.YES) > -1) {
                this.showMessage(UserMessages.StakeHolderonHoldReinstateError);
            } else {
                this.isLoading = true;
                this.service.PostData({ parentHoldId: this.gridAssignArray[0].parentHoldId }, this.controllerName, ApiActionName.UpdateOnHoldReinstateDetail).subscribe(result => {
                    this.message = result.json().message;
                    if (this.message.status) {
                        this.closeSearch();
                        this.setTogglePanel(true, false, false);
                        this.ChangePanSizeToMax();
                        this.entity = new Entity();
                        this.setUpHoldSelection();
                        this.showToastrMessage(this.message.lastUserMessage, '', ToasterType.Success);
                        this.getStakeHolderOnHoldHistoryDetails();
                        this.searchModel = null;
                        this.selectedGridRows = [];
                    }
                    this.isLoading = false;
                },
                    errData => { this.closeSearch(); this.isLoading = false; });
            }
        }
    }

    private onReleaseHoldClick() {

        if (!this.gridData || this.gridData.total == 0) {
            this.showMessage(UserMessages.NoRecordForReleaseError);
            return;
        }

        if (this.selectedGridRows && this.selectedGridRows.length == 0) {
            this.showMessage(UserMessages.NoSelectedRecordForReleaseError);
            return
        }
        else if (this.gridAssignArray.length === 1 && this.gridAssignArray !== null) {
            if (this.gridAssignArray.findIndex(x => x.activeIndicatorDesc.toLowerCase() === ActiveIndicator.No) > -1) {
                this.showMessage(UserMessages.StakeHolderUpHoldStatusError);
            }
            else {
                this.isLoading = true;
                this.isReleaseHoldSearch = true;
                this.releaseDetail = new Entity();
                this.getReleaseDetails(this.gridAssignArray[0]);
            }
        }
    }

    private onUpdateHoldClick() {
        if (!this.gridData || this.gridData.total == 0) {
            this.showMessage(UserMessages.NoRecordForExtensionError);
            return;
        }
        if (this.selectedGridRows && this.selectedGridRows.length == 0) {
            this.showMessage(UserMessages.NoSelectedRecordForExtensionError);
            return;
        }
        if (this.selectedGridRows.length > 0) {
            if (this.gridAssignArray.findIndex(x => x.activeIndicatorDesc.toLowerCase() === ActiveIndicator.No) > -1) {
                this.showMessage(UserMessages.StakeHolderUpHoldStatusError);
            }
            else {
                this.getExtendDetailsList();
            }
        }
    }

    private closeChild() {
        this.mode = null;
        this.close();
        if (this.selectedRow)
            this.onSelectrow(this.selectedRow);
    }

    private toggleAdvanceSearch() {
        this.SetSpliterHeight(this.windowCurrentHeight);
        this.globalSettings.isSearchReset = false;
        this.getInputfocusElem();
    }

    public postClearFlyOffSearch(source) {
        switch (source) {
            case 'stakeholder':
                this.searchModelEntity.stakeHolderName = null;
                this.searchModelEntity.stakeHolderId = null;
                this.searchModelEntity.stakeHolderRoleId = null;
                break;
            case 'contractgroup':
                this.searchModelEntity.contractGroupId = null;
                this.searchModelEntity.contractGroupName = null;
                break;
            case 'contractSearch':
                this.searchModelEntity.contractId = null;
                this.searchModelEntity.contractName = null;
                break;
            case 'stkName':
                this.entity.stakeHolderId = null;
                this.entity.stakeHolderRoleId = null;
                this.entity.stakeHolderName = null;
                break;
            case 'contract':
                this.entity.contractGroupId = null;
                this.entity.contractGroupName = null;
                this.entity.contractId = null;
                this.entity.contractName = null;
                break;
        }
    }

    private onClearSrchPeriodEndDate() {
        this.searchModelEntity.periodEnd = this.searchPeriodenddate = this.searchModelEntity.dayId = null;
    }

    private onClearPeriodEnd() {
        this.entity.periodEnd = this.periodenddate = null;
    }

    private onClickBack() {
        this.globalSettings.currentScreen.routelink = this.backURL;
        this.navigateToParentChildPage(this.globalSettings, this.zone);
    }
}

class Entity {
    stakeHolderId: number;
    stakeHolderRoleId: number;
    stakeHolderName: string;
    contractGroupId: number;
    contractGroupName: string
    contractId: number;
    contractName: string;
    contractNumber: string;
    groupTypeId: number;
    groupTypeName: string;
    participantName: string;
    payeeName: string;
    periodEnd: string;
    holdTypeDescription: string;
    dayId: number;
    reasonId: number;
    reasonName: string;
    contractHold: boolean;
    payeeHold: boolean;
    stakeHolderHold: boolean;
    activeIndicator: boolean;
    summaryIndicator: boolean;
    holdType: string;
    periodFrom: string;
    periodTo: string;
    addressId: number;
    payeeId: number;
    amountOnHold: number;
    addressOnHold: string;
    comments: string;
    createdBy: string;
    createdDt: string;
    revisedBy: string;
    revisedDt: string;
    parentHoldId: number;
    childHoldId: number;
    Flag: number;
    extendDateIndicator: string;
    rowIndicator: number;
    formattedHoldId: string;
    activeIndicatorDesc: string;
}

class LocalVariables {
    selectedGroupNameData: string = StakeholderOnHoldConstant.None;
    selectedReasonNameData: string;
    selectedAddressData: ItemDataInteger;
    selectedPayeeNameData: string;
    selectedReleasedAsOfDate: ItemDataComplex;
    selectedSearchReasonNameData: string = StakeholderOnHoldConstant.None;
    contractGroupId: number;
    contractGroupName: string;
    stakeHolderId: number;
    stakeHolderRoleId: number;
    stakeHolderName: string;
    selectedTextAddressData: string
    selectedReleaseDateData: ItemDataComplex;
}
const stakeholderOnholdGridModel = [
    {
        field: 'parentHoldId',
        title: 'ParentHoldId',
        filterable: false,
        hidden: true
    }, {
        field: 'contractGroupName',
        title: 'Group',
        width: 120,
        filterable: true
    }, {
        field: 'contractName',
        title: 'Contract',
        width: 200,
        filterable: true
    }, {
        field: 'participantName',
        title: 'Participant',
        width: 200,
        filterable: true
    }, {
        field: 'payeeName',
        title: 'Stakeholder / Payee',
        width: 200,
        filterable: true
    },
    {
        field: 'periodEnd',
        title: 'Period End',
        width: 100,
        filterable: true
    },
    {
        field: 'holdTypeDescription',
        title: 'Hold Type',
        width: 50,
        filterable: true
    },
    {
        field: 'activeIndicatorDesc',
        title: 'Active',
        width: 50,
        filterable: true
    },
    {
        field: 'amountOnHold',
        title: 'Amount On Hold',
        width: 50,
        filterable: true,
        format: "{0:n2}",
        filter: 'numeric'
    },
    {
        field: 'addressOnHold',
        title: 'Address On hold',
        width: 50,
        filterable: true
    },
    {
        field: 'routingStatus',
        title: 'Routing Status',
        width: 100,
        filterable: true
    },
    {
        field: 'statementType',
        title: 'Stmt Type',
        width: 50,
        filterable: true
    },
    {
        field: 'reasonName',
        title: 'Reason',
        width: 100,
        filterable: true
    },
    {
        field: 'comments',
        title: 'Comments',
        width: 200,
        filterable: true
    },
    {
        field: 'releasedAsOfDate',
        title: 'Released As/Of',
        width: 50,
        filterable: true
    },
    {
        field: 'revisedBy',
        title: 'Released By',
        width: 50,
        filterable: true
    },
    {
        field: 'revisedDate',
        title: 'Released Date',
        width: 50,
        filterable: true
    }
];

const stakeholderOnholdReleaseGridModel = [
    {
        field: 'childHoldId',
        title: 'childHoldId',
        hidden: true,
        filterable: false
    },
    {
        field: 'dayId',
        title: 'DayId',
        hidden: true,
        filterable: false
    },
    {
        field: 'contractGroupName',
        title: 'Group',
        width: 120,
        filterable: true
    },
    {
        field: 'contractNumber',
        title: 'Contract',
        width: 100,
        filterable: true
    }, {
        field: 'participantName',
        title: 'Participant',
        width: 200,
        filterable: true
    }, {
        field: 'payeeName',
        title: 'Payee',
        width: 100,
        filterable: true
    },
    {
        field: 'periodEnd',
        title: 'Period End',
        width: 75,
        filterable: true
    },
    {
        field: 'amountOnHold',
        title: 'Amount On Hold',
        width: 100,
        filterable: true
    },
    {
        field: 'activeIndicatorDesc',
        title: 'In FCA',
        width: 50,
        filterable: true
    }
];

enum FlyOffEnum {
    StakeholderSearch = 1,
    ContractGroupSearch = 2,
    ContractSearch = 3
}