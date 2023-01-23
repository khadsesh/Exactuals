import { Component, Inject, ViewEncapsulation, NgZone, AfterViewInit, ViewContainerRef, DoCheck, ElementRef, ViewChild, Renderer, OnDestroy } from '@angular/core';
import { Router, ActivatedRoute } from '@angular/router';
import { aggregateBy, process, State } from '@progress/kendo-data-query';
import { GridComponent, GridDataResult, DataStateChangeEvent } from '@progress/kendo-angular-grid';
import { DialogService } from '@progress/kendo-angular-dialog';
import { BaseComponent, ItemData } from '../../common/base.component';
import { ToasterType, SystemCodeConstants, Formats, UserMessages, StakeHolderCoporatorIndicator, ApiActionName, SearchSetting, StakeHolderConstants, CorporateIndicatorConstants, defaultDeliveryMethod } from '../../common/constants';
import { ParisDBService, AuthenticationService, AutocompleteService } from '../../../../providers/providers.component';
import { FormsModule, ControlValueAccessor } from '@angular/forms';
import { ToastsManager, ToastOptions } from 'ng2-toastr/ng2-toastr';
import { GlobalSettings } from '../../../config/global-settings';
import { DatePipe } from "@angular/common";
import { forEach } from '@angular/router/src/utils/collection';

@Component({
    selector: 'stakeholder',
    templateUrl: './stakeholder.component.html',
    encapsulation: ViewEncapsulation.None,
    host: {
        '(window:resize)': 'onWindowResize($event)'
    }
})

export class StakeHolderComponent extends BaseComponent {

    private columns = stakeHolderGridMasterModel;
    private vendorColumns = vendorGridModel;
    private taxIdTypeData: Array<ItemData>;
    private taxIdUpdateTypeData: Array<ItemData>;
    private stakeHolderRoleTypeData: Array<ItemData>;
    private statementDeliveryMethodData: Array<ItemData>;
    private localvariables: LocalVariables;
    private gridResultVendor: any;
    private gridDataVendor: GridDataResult;
    private gridDataVendorConfig = this.cloneGridConfig();

    @ViewChild('advanceSearchElm') advanceSearchElementView: ElementRef;

    constructor(public service: ParisDBService, private AutoService: AutocompleteService, public aservice: AuthenticationService, public _router: Router, private zone: NgZone, private _message: DialogService, private route: ActivatedRoute, public toastr: ToastsManager, vcr: ViewContainerRef, public toastrOptions: ToastOptions, private globalSettings: GlobalSettings, private renderer: Renderer) {
        super(_router, aservice, _message, toastr, vcr, toastrOptions, service);
        this.gridDataVendorConfig.height = 300;
        this.globalSettings.isSearchReset = false;
        this.localvariables = new LocalVariables();
        this.searchModel = new searchContext();
        this.statementDeliveryMethodData = new Array<ItemData>();
        this.config.groupable = true;
        this.fillAutocomplete();
    }

    ngOnInit() {
        this.SetSpliterHeight(window.innerHeight);
        this.windowCurrentHeight = window.innerHeight;
        this.isLoading = true;
        if (this.globalSettings != null && this.globalSettings.routeWinIdMapping != null) {
            var detail = this.globalSettings.routeWinIdMapping.find(i => i.routeLink == this.currenturl);
            if (detail != null) {
                this.buttonPanelAccess.WindowId = detail.winid;
                this.buttonPanelAccess.EncruptedWindowId = detail.winidencrypted;
                this.buttonPanelAccess.DisableEdit = true;
                this.buttonPanelAccess.DisableDelete = true;
                this.GetWindowAccessForUserRole();
            }
        }
        this.preservesearchcontext = true;
        this.entity = new Entity();
        if (this.globalSettings.mySelections.StakeHolderId != undefined || this.globalSettings.mySelections.StakeHolderId != null) {
            this.setTogglePanel(true, true, false);
            this.searchModel.Indicator = '1';
            this.getStakeHolderDetail(this.globalSettings.mySelections.StakeHolderId);
            this.ChangePanSizeToHalf();
            this.isLoading = false;
        }
        if (this.preservesearchcontext) {
            this.sub = this.route.params.subscribe(params => {
                this.isLoading = true;
                this.searchModel.PreserveSearchContext = this.preservesearchcontext;
                this.service.GetData({ "preferenceKey": "SearchDefinition" }, this.controllerName, ApiActionName.GetUserPreferences).subscribe(result => {
                    if (result.json().preferenceValue == null) {
                        this.isLoading = false;
                        this.searchModel.Indicator = 1;
                    }
                    else {
                        this.searchModel = JSON.parse(result.json().preferenceValue);
                        this.localvariables.isHolderDisabled = this.searchModel.Indicator == 1 ? true : false;
                        if (this.searchModel.TaxIndicator)
                            this.searchModel.selectedTaxIdData = this.taxIdTypeData.length > 0 ? this.taxIdTypeData.find(i => i.itemValue == this.searchModel.TaxIndicator).itemData : '';
                        else
                            this.searchModel.selectedTaxIdData = 'ALL';
                        this.setRoleTypeVariable();
                        this.searchStakeHolder();
                        this.getInputfocusElem();
                    }
                    this.collapseAdvanceSearch();
                });
            });
        }
    }

    ngDoCheck() {
        this.config.height = this.setGridViewHeight(50);
    }

    ngOnDestroy() {
        this.globalSettings.isSearchReset = false;
    }

    private fillAutocomplete() {
        this.getTaxIdTypeList();
        this.getTaxIdUpdateTypeList();
        this.getStakeHolderRoleTypeList();
        this.getStatementDeliveryMethodTypeList();
    }

    private getTaxIdTypeList() {
        this.taxIdTypeData = new Array<ItemData>();
        this.AutoService.GetListItemData({ itemValue: 0, itemData: SystemCodeConstants.TAXID_TYPE, sortOrder: '1' }, ApiActionName.GetSystemCodesList).subscribe(result => {
            this.taxIdTypeData = result.json();
        }, errData => { });
    }

    private getTaxIdUpdateTypeList() {
        this.taxIdTypeData = new Array<ItemData>();
        this.AutoService.GetListItemData({ itemValue: 0, itemData: SystemCodeConstants.TAXID_TYPE, sortOrder: '0' }, ApiActionName.GetSystemCodesList).subscribe(result => {
            this.taxIdUpdateTypeData = result.json();
        }, errData => { });
    }

    private setRoleTypeVariable() {
        if (this.searchModel.Type != null) {
            this.localvariables.selectedStakeHolderRoleData = this.stakeHolderRoleTypeData.length > 0 ? this.stakeHolderRoleTypeData.find(i => i.itemValue == this.searchModel.Type).itemData : '';
            this.localvariables.selectedStakeHolderRoleValue = this.searchModel.Type;
        }
    }

    private getStatementDeliveryMethodTypeList() {
        this.AutoService.GetListItemData({ itemValue: 0, itemData: SystemCodeConstants.STMT_DELIVERY_TYPE }, ApiActionName.GetSystemCodesList).subscribe(result => {
            this.statementDeliveryMethodData = result.json();
        }, errData => { });
    }

    private getStakeHolderRoleTypeList() {
        this.stakeHolderRoleTypeData = new Array<ItemData>();
        this.AutoService.GetListItemData({ itemValue: 0, itemData: SystemCodeConstants.STK_ROLE }, ApiActionName.GetSystemCodesList).subscribe(result => {
            this.stakeHolderRoleTypeData = result.json();
        }, errData => { });
    }

    private searchStakeHolder(): void {
        if (!this.ValidateSearch()) {
            this.isLoading = true;
            if (this.mode != UserMessages.PageModeEdit)
                this.selectedRow = null;
            this.searchModel.StakeHolderId = null;
            this.localvariables.isNewStackholder = false;
            this.service.SearchData(this.searchModel, this.controllerName).subscribe(result => {
                this.isLoading = false;
                if (result.json().message.status) {
                    this.GridResult = result.json().entityList;
                    this.preLoadGridData();
                    this.disableEditDeletewithNoResult();
                    this.loadData();
                    if (this.searchModel.Indicator == 1)
                        this.columns = stakeHolderGridMasterModel;
                    else
                        this.columns = stakeHolderGridRoleModel;
                    if (this.selectedRow)
                        this.onSelectrow(this.selectedRow);
                    else
                        this.onReturn();
                    this.disableEditDeletewithNoResult();
                }
                else
                    this.showMessage(result.json().message.lastUserMessage);
            },
                errData => { this.isLoading = false; });
        }
    }

    public preLoadGridData() {
        if (this.GridResult && this.maskInd === 'true') {
            this.GridResult.forEach(item => {
                item.taxId = this.maskTaxId(item.taxId);
                item.ssn = this.maskSSN(item.ssn);
            });
        }
    }

    private getStakeHolderDetail(stakeHolderId) {
        this.isLoading = true;
        this.service.SearchDataForDetail({ StakeHolderId: stakeHolderId }, this.controllerName).subscribe(result => {
            this.isLoading = false;
            if (result.json().message.status) {
                this.entity = result.json().entity;
                this.entity.formatedDateOfDeath = this.ConvertToDateFormat(this.entity.dateOfDeath);
                this.localvariables.firstName = this.entity.firstName;
                this.localvariables.middleName = this.entity.middleName;
                this.localvariables.lastName = this.entity.lastName;
                this.entity.Flag = this.ActionFlags.Update;
                this.localvariables.selectedtaxIdValue = this.entity.taxIdTypeCode;
                this.entity.statementDeliveryMethodCode = this.entity.statementDeliveryMethodCode ? this.entity.statementDeliveryMethodCode : defaultDeliveryMethod.POSTAL;
                this.localvariables.selectedStatementDeliveryData = this.statementDeliveryMethodData.length > 0 ? this.statementDeliveryMethodData.find(i => i.itemValue == (this.entity.statementDeliveryMethodCode)).itemData : null;
                this.localvariables.selectedTaxIdData = this.entity.commonCode
                this.localvariables.selectedStatementDeliveryValue = this.entity.statementDeliveryMethodCode;
                if (!this.togglePanel.showPanelUpdate)
                    this.getVendorDetails(this.entity);
                this.globalSettings.mySelections.StakeHolderId = this.entity.stakeHolderId;
                this.globalSettings.mySelections.StakeHolderRoleId = this.entity.stakeHolderRoleId;

            }
            else {
                this.showMessage(result.json().message.lastUserMessage);
            }
        },
            errData => { this.isLoading = false; });
    }

    private getVendorDetails(entity) {
        this.isLoading = true;
        this.searchModel.Type = entity.corporateIndicator ? CorporateIndicatorConstants.Corp : CorporateIndicatorConstants.Ind;
        this.searchModel.StakeHolderId = entity.stakeHolderId;
        this.service.GetData(this.searchModel, this.controllerName, ApiActionName.GetVendorDetails).subscribe(result => {
            this.isLoading = false;
            if (result.json().message.status) {
                this.gridResultVendor = result.json().entityList;
                this.preLoadVendorGridData();
                this.gridDataVendor = { data: this.gridResultVendor, total: this.gridResultVendor.length };
                this.searchModel.Type = null;
                this.searchModel.StakeHolderId = null;
            }
            else {
                this.searchModel.Type = null;
                this.searchModel.StakeHolderId = null;
                this.showMessage(result.json().message.lastUserMessage);
                this.buttonPanelAccess.AllowEdit = false;
                this.buttonPanelAccess.AllowDelete = false;
            }
        },
            errData => { this.isLoading = false; }
        );
    }

    public preLoadVendorGridData(): any {
        if (this.gridResultVendor && this.maskInd === 'true') {
            this.gridResultVendor.forEach(item => {
                item.taxId = item.taxId ? this.maskTaxId(item.taxId) : null;
                item.ssn = item.ssn ? this.maskSSN(item.ssn) : null;
            });
        }
    }

    private insertUpdateStakeHolderDetail(): void {
        this.localvariables.isNewStackholder = false;
        this.isLoading = true;
        this.service.InsertUpdateData(this.entity, this.controllerName).subscribe(result => {
            this.isLoading = false;
            this.message = result.json();
            this.disableSaveButton = false;
            if (this.message.status) {
                if (this.entity.Flag == this.ActionFlags.Add) {
                    this.entity.stakeHolderId = this.message.primaryKey;
                    this.globalSettings.mySelections.StakeHolderId = this.message.primaryKey;
                    this.globalSettings.mySelections.StakeHolderName = this.entity.corporateIndicator == true ? this.entity.corporateName : (this.entity.lastName + ', ' + (this.entity.firstName == undefined ? '' : this.entity.firstName).trim() + ' ' + (this.entity.middleName == undefined ? '' : this.entity.middleName)).trim();
                    this.localvariables.isNewStackholder = true;
                    this.setTogglePanel(false, true, false);
                    this.ChangePanSizeToMin();
                    this.gridData = null;
                    this.getStakeHolderDetail(this.globalSettings.mySelections.StakeHolderId);
                }
                else {
                    this.getStakeHolderDetail(this.entity.stakeHolderId);
                    this.searchStakeHolder();
                    this.setTogglePanel(true, true, false);
                    this.setPansize(this.mode);
                    this.close();
                }

                this.showToastrMessage(this.message.lastUserMessage, '', ToasterType.Success);
                this.setButtonAccessFromActualPageMatrix();
            }
            else
                this.showMessage(this.message.lastUserMessage, UserMessages.showMessageTitle, this.message.userMessages);
        },
            errData => {
                this.isLoading = false;
            });
    }

    private deleteStakeHolder(entity): void {
        this.isLoading = true;
        this.disableAllButtons();
        this.service.DeleteByEntity(entity, this.controllerName).subscribe(result => {
            this.message = result.json();
            this.isLoading = false;
            if (this.message.status) {
                this.globalSettings.mySelections.StakeHolderId = null;
                this.showToastrMessage(this.message.lastUserMessage, '', ToasterType.Success);
                this.selectedRow = null;
                this.highlightedRows = [];
                this.searchStakeHolder();
            }
            else
                this.showMessage(this.message.lastUserMessage, UserMessages.showMessageTitle, this.message.userMessages);
            this.setButtonAccessFromActualPageMatrix();
        },
            function (error) {
                this.setButtonAccessFromActualPageMatrix();
                this.isLoading = false;
            });
    }

    private onRoleRadioClick() {
        this.localvariables.isHolderDisabled = false;
    }

    private onMasterRadioClick() {
        this.localvariables.isHolderDisabled = true;
    }

    private onRdCorporateBusinessClick() {
        this.entity.corporateIndicator = true;
        this.localvariables.selectedtaxIdValue = StakeHolderCoporatorIndicator.TaxIdBusinessValue.toString();
        this.localvariables.selectedTaxIdData = StakeHolderCoporatorIndicator.TaxIdBusinessData;
        this.entity.firstName = "";
        this.entity.lastName = "";
        this.entity.middleName = "";
    }

    private onRdCorporateIndividualClick() {
        this.entity.corporateIndicator = false;
        this.localvariables.selectedTaxIdData = StakeHolderCoporatorIndicator.TaxIdIndividualData;
        this.localvariables.selectedtaxIdValue = StakeHolderCoporatorIndicator.TaxIdIndividualValue.toString();
        this.entity.firstName = this.localvariables.firstName;
        this.entity.middleName = this.localvariables.middleName;
        this.entity.lastName = this.localvariables.lastName;
        this.entity.corporateName = "";
    }

    private onTaxIdValueChange(value: any) {
        this.searchModel.TaxIndicator = value;
        this.searchModel.selectedTaxIdData = this.getItemDataFromContainer(this.taxIdTypeData, value)
    }

    private onStakeHolderRoleChange(value: any) {
        this.searchModel.Type = value;
        this.localvariables.selectedStakeHolderRoleValue = value;
        this.localvariables.selectedStakeHolderRoleData = this.getItemDataFromContainer(this.stakeHolderRoleTypeData, value);
    }

    private onStatementDeliveryMethodValuechange(value: any) {
        this.localvariables.selectedStatementDeliveryValue = value;
        this.localvariables.selectedStatementDeliveryData = this.getItemDataFromContainer(this.statementDeliveryMethodData, value);
    }

    private onTaxIdValueChangeUpdate(value: any) {
        this.localvariables.selectedtaxIdValue = value;
        this.localvariables.selectedTaxIdData = this.getItemDataFromContainer(this.taxIdUpdateTypeData, value);
    }

    private onDeathDateChange(value) {
        this.entity.dateOfDeath = this.ConvertToStringDateFormat(value);
        this.entity.formatedDateOfDeath = value;
    }

    private onSelectrow(e) {
        if (this.ValidateNonSelectableEmplRecord(e)) {
            this.selectedRow = e;
            this.entity = e.dataItem;
            this.localvariables.emplClassId = this.entity.emplClassId
            this.ChangePanSizeToHalf();
            this.setTogglePanel(true, true, false);
            this.getStakeHolderDetail(this.entity.stakeHolderId);
            this.globalSettings.mySelections.StakeHolderId = this.entity.stakeHolderId;
            this.globalSettings.mySelections.StakeHolderRoleId = this.entity.stakeHolderRoleId;
            this.globalSettings.mySelections.StakeHolderName = this.entity.name;
            this.setGridScrollPosition();
        }
    }

    private onDoubleClick(e) {
        this.selectedRow = e;
        if (this.ValidateNonSelectableEmplRecord(e)) {
            this.entity = e.dataItem;
            this.ChangePanSizeToMin();
            this.setTogglePanel(true, true, false);
            this.getStakeHolderDetail(this.entity.stakeHolderId);
        }

    }

    private ValidateNonSelectableEmplRecord(e: any) {
        if (e.dataItem.emplRecord == StakeHolderConstants.NonSelectableEmplRecord && e.dataItem.role == StakeHolderConstants.NonSelectableRole) {
            this.showMessage(UserMessages.StakeHolderPrimaryPayeeSelectionError);
            this.onReturn();
            this.entity = new Entity();
            return false;
        }
        else
            return true;
    }

    private onClickSearch() {
        this.localvariables.isNewStackholder = false;
        if (!this.togglePanel.showAdvancedSearch) {
            this.searchModel.MiddleName = "";
            this.searchModel.selectedTaxIdData = 'ALL';
            this.localvariables.selectedTaxIdData = "";
            this.localvariables.selectedtaxIdValue = "";
            this.searchModel.TaxId = "";
            this.searchModel.EmplClassId = "";
            this.searchModel.SapVendorId = "";
        }
        if (this.ValidateSearch())
            this.showMessage(UserMessages.StakeholderSearchError);
        else {
            if (this.searchModel.LastName && this.searchModel.LastName.trim().length > 0 && this.searchModel.LastName.trim().length < SearchSetting.MinimumLettersForSearch)
                this.showMessage(UserMessages.SearchMinLengthError);
            else {
                this.mode = null;
                this.collapseAdvanceSearch();
                this.gridData = null;
                this.GridResult = null;
                this.isLoading = true;
                this.entity = new Entity();
                this.searchModel.PreserveSearchContext = this.preservesearchcontext;
                this.setTogglePanel(true, false, false);
                this.ChangePanSizeToMax();
                this.searchStakeHolder();
            }
        }
        this.SetSpliterHeight(this.windowCurrentHeight);
    }

    private onClickAdd() {
        this.setTogglePanel(false, true, true);
        this.mode = UserMessages.PageModeAdd;
        this.entity = new Entity();
        this.entity.Flag = this.ActionFlags.Add;
        this.localvariables = new LocalVariables();
        this.ChangePanSizeToMin();
        this.onRdCorporateIndividualClick();
        this.entity.formatedDateOfDeath = null;
        this.entity.foreignEntity = false;
        this.entity.nonCalifCorp = false;
        this.localvariables.selectedStatementDeliveryData = StakeHolderConstants.DefaultStatementDeliveryMethod;
        this.localvariables.selectedStatementDeliveryValue = this.statementDeliveryMethodData.length > 0 ? this.statementDeliveryMethodData.find(i => i.itemData.trim() == (StakeHolderConstants.DefaultStatementDeliveryMethod)).itemValue : null;
        this.disableAllButtons();
        this.selectedRow = null;
        this.highlightedRows = [];
    }

    private onClickUpdate() {
        this.globalSettings.isSearchReset = false;
        this.setGridScrollPosition();
        if (this.selectedRow) {
            this.mode = UserMessages.PageModeEdit;
            this.setTogglePanel(true, true, true);
            this.ChangePanSizeToMin();
            if (this.localvariables.isNewStackholder) {
                this.getStakeHolderDetail(this.entity.stakeHolderId);
            }
            if (!this.localvariables.selectedStatementDeliveryData) {
                this.localvariables.selectedStatementDeliveryData = StakeHolderConstants.DefaultStatementDeliveryMethod;
                this.localvariables.selectedStatementDeliveryValue = this.statementDeliveryMethodData.length > 0 ? this.statementDeliveryMethodData.find(i => i.itemData.trim() == (StakeHolderConstants.DefaultStatementDeliveryMethod)).itemValue : null;
            }
            this.disableAllButtons();
        }
        else {
            this.entity = new Entity();
            this.showMessage(UserMessages.OnEditNoRecordSelectedError);
        }
    }

    private onClickDelete() {
        if (this.selectedRow && this.entity.stakeHolderId != null && this.entity.stakeHolderId != "") {
            this.showConfirmation().subscribe(result => {
                this.confirmResult = result;
                if (this.confirmResult.value)
                    this.deleteStakeHolder(this.entity);
            });
        }
        else
            this.showMessage(UserMessages.OnDeleteNoRecordSelectedError);
    }

    private onClickReset() {
        this.searchModel = new searchContext();
        this.searchModel.Indicator = 1;
        this.globalSettings.mySelections.StakeHolderId = undefined;
        this.globalSettings.mySelections.StakeHolderName = undefined;
        this.globalSettings.mySelections.StakeHolderRoleId = undefined;
        this.togglePanel.showAdvancedSearch = false;
        this.localvariables = new LocalVariables();
        this.GridResult = null;
        this.gridData = null;
        this.entity = null;
        this.mode = null;
        this.globalSettings.isSearchReset = true;
        Array.from(document.querySelectorAll('.mask-text')).forEach(item => {
            this.renderer.setElementClass(item, 'focused', false);
            this.renderer.setElementAttribute(item.children[0], 'value', "");
        });

        this.close();
        this.service.DeleteUserPrefernces({ "preferenceKey": "SearchDefinition" }, this.controllerName).subscribe(result => {
            this.showToastrMessage(result.json().lastUserMessage, "Information", ToasterType.Info);
        });
        this.buttonPanelAccess.DisableDelete = true;
        this.buttonPanelAccess.DisableEdit = true;
        this.GetWindowAccessForUserRole();
    }

    private onClickSave() {
        if (this.entity.corporateIndicator && (this.entity.corporateName == null || this.entity.corporateName == "")) {
            this.showMessage(UserMessages.StakeholderDetailSaveErrorWithBuisness);
            return;
        }
        else if (!this.entity.corporateIndicator && (this.entity.lastName == null || this.entity.lastName.trim() == '')) {
            this.showMessage(UserMessages.StakeholderDetailSaveErrorWithIndividual);
            return;
        }
        else if (this.localvariables.emplClassId && this.entity.sapVendorId) {
            this.showMessage(UserMessages.StakeholderDetailEmplClassSapVendorError);
            return;
        }
        this.entity.statementDeliveryMethodCode = Number(this.localvariables.selectedStatementDeliveryValue);
        this.entity.taxIdTypeCode = this.localvariables.selectedtaxIdValue;
        if (!this.validateDate(this.entity.dateOfDeath)) {
            if (this.entity.dateOfDeath == Formats.DatePlaceHolder)
                this.entity.dateOfDeath = null;
            else {
                this.showMessage("Invalid Date of Death");
                return;
            }
        }
        if (this.entity.formatedDateOfDeath && !this.isValidDateRange("Date of Death", this.entity.formatedDateOfDeath))
            return;
        this.entity.formatedDateOfDeath = this.ConvertToDateFormat(this.entity.dateOfDeath);
        this.disableSaveButton = true;
        this.isLoading = true;
        this.insertUpdateStakeHolderDetail();
    }

    private ValidateSearch(): boolean {
        var status: boolean = (
            !this.searchModel.FirstName
            && !this.searchModel.MiddleName
            && !this.searchModel.LastName
            && !this.searchModel.CorporateName
            && !this.searchModel.TaxId
            && !this.searchModel.EmplClassId
            && !this.searchModel.SapVendorId
        )
        if (status) {
            let selectedRoleId = "0"
            selectedRoleId = this.searchModel.Type;
            if (selectedRoleId != "0") {
                this.searchModel.Type = selectedRoleId;
                this.setRoleTypeVariable();
            }
        }
        return status;
    }

    private toggleAdvanceSearch() {
        this.SetSpliterHeight(this.windowCurrentHeight);
        this.globalSettings.isSearchReset = false;
    }

    private collapseAdvanceSearch() {
        if ((this.searchModel.MiddleName != null && this.searchModel.MiddleName.trim() != "") ||
            (this.searchModel.TaxId != null && this.searchModel.TaxId.trim() != "") ||
            (this.searchModel.EmplClassId != null && this.searchModel.EmplClassId.trim() != "") ||
            (this.searchModel.SapVendorId != null && this.searchModel.SapVendorId.trim() != "") ||
            (this.searchModel.ProductId != null && this.searchModel.ProductId.trim() != "") ||
            (!this.localvariables.isHolderDisabled && this.searchModel.Type != null && this.searchModel.Type != "0")) this.togglePanel.showAdvancedSearch = true;
        else
            this.togglePanel.showAdvancedSearch = false;
        setTimeout(() => {
            this.SetSpliterHeight(window.innerHeight);
        });
    }

    private closeChild() {
        this.close();
        this.mode = "";
        if (this.selectedRow)
            this.onSelectrow(this.selectedRow);
    }

    private onClearDeathDate() {
        this.entity.dateOfDeath = this.entity.formatedDateOfDeath = null;
    }
}

const stakeHolderGridMasterModel = [
    {
        field: 'stakeHolderId',
        title: 'stakeHolderId',
        width: 0,
        filterable: true,
        hidden: true
    },
    {
        field: 'name',
        title: 'Name',
        width: 200,
        filterable: true
    }, {
        field: 'role',
        title: 'Role',
        width: 150,
        filterable: true
    }, {
        field: 'taxId',
        title: 'Tax Id',
        width: 110,
        filterable: true,
        alignment: 'text-center'
    }, {
        field: 'emplClass',
        title: 'Empl Class',
        width: 90,
        filterable: true
    }, {
        field: 'emplClassId',
        title: 'Empl Id',
        width: 110,
        filterable: true,
        alignment: 'text-center'
    }, {
        field: 'ssn',
        title: 'SSN',
        width: 110,
        filterable: true
    }, {
        field: 'vendorId',
        title: 'GEAC VendorId',
        width: 110,
        filterable: true
    }, {
        field: 'emplRecord',
        title: 'Empl Rcd',
        width: 110,
        filterable: true
    }, {
        field: 'sapVendorId',
        title: 'SAP VendorId ',
        width: 110,
        filterable: true
    }

];


const stakeHolderGridRoleModel = [{
    field: 'stakeHolderId',
    title: 'stakeHolderId',
    width: 0,
    filterable: true,
    hidden: true
}, {
    field: 'name',
    title: 'Name',
    width: 200,
    filterable: true
}, {
    field: 'commonCode',
    title: 'Role',
    width: 150,
    filterable: true
}, {
    field: 'taxId',
    title: 'Tax Id',
    width: 110,
    filterable: true
}, {
    field: 'emplClass',
    title: 'Empl Class',
    width: 90,
    filterable: true
}, {
    field: 'emplClassId',
    title: 'Empl Id',
    width: 110,
    filterable: true
}, {
    field: 'ssn',
    title: 'SSN',
    width: 110,
    filterable: true
}, {
    field: 'vendorId',
    title: 'GEAC VendorId',
    width: 110,
    filterable: true
}, {
    field: 'emplRecord',
    title: 'Empl Rcd',
    width: 110,
    filterable: true
}, {
    field: 'sapVendorId',
    title: 'SAP VendorId ',
    width: 110,
    filterable: true
}

];

const vendorGridModel = [{
    field: 'vendorId',
    title: 'vendorId',
    width: 0,
    filterable: true
}, {
    field: 'talentName',
    title: 'Talent Name',
    width: 180,
    filterable: true
}, {
    field: 'ssn',
    title: 'SSN',
    width: 110,
    filterable: true
}, {
    field: 'corporationName',
    title: 'Corporation Name',
    width: 130,
    filterable: true
}, {
    field: 'taxId',
    title: 'Tax ID',
    width: 110,
    filterable: true
}, {
    field: 'emplClass',
    title: 'Empl Class',
    width: 90,
    filterable: true
}, {
    field: 'emplClassId',
    title: 'Empl ID',
    width: 110,
    filter: 'numeric',
    filterable: true
}, {
    field: 'vendorId',
    title: 'Vendor ID',
    width: 110,
    filterable: true
}, {
    field: 'emplRecord',
    title: 'Empl Rcd',
    width: 110,
    filterable: true
}, {
    field: 'newFlag',
    title: 'Flag',
    width: 110,
    filterable: true
}];

class Entity {
    corporateIndicator: boolean;
    dir: number;
    nonCaCorp: boolean;
    statementDeliveryMethodCode: number;
    stakeHolderId: number;
    name: string;
    role: string;
    nameId: number;
    taxId: string;
    emplClass: string;
    talent: string;
    sSN: string;
    talentNameId: string;
    stakeHolderRoleCode: number;
    stakeHolderRoleId: number;
    emailAddress: string;
    emailId: string;
    commonCode: string;
    vendorId: string;
    emplRecord: number;
    newFlag: number;
    type: string;
    taxIndicator: number;
    productId: string;
    indicator: number;
    caller: string;
    sapVendorId: string;
    firstName: string;
    lastName: string;
    middlName: string;
    dateOfDeath: string;
    FormatedDateOfDeath: Date;
    taxIdTypeCode: number;
    corporateName: string;
    foreignEntity: boolean;
    NonCalifCorp: boolean;
    statementDeliveryMethod: string;
    emplStatus: number;
    corporationName: string;
    talentName: string;
    relatedStakeHolderId: number;
    legacyId: string;
    emplClassId: number;
    Flag: number;

}

class searchContext {
    StakeHolderId: number;
    FirstName: string;
    LastName: string;
    MiddleName: string;
    CorporateName: string;
    Type: number;
    TaxId: string;
    TaxIndicator: number;
    ProductId: string;
    Indicator: number;
    Caller: string;
    EmplClassId: string;
    SAPVendorId: string;
    TaxIdTypeCode: number;
    CorporateInd: boolean;
    Dir: number;
    ForeignEntity: boolean;
    NonCaCorp: boolean;
    StatementDeliveryMethod: number;
    PreserveSearchContext: boolean = false;
    selectedTaxIdData: string = 'ALL';
};

class LocalVariables {
    selectedtaxIdValue: string;
    selectedTaxIdData: string;
    selectedStakeHolderRoleData: string = "ALL";
    selectedStakeHolderRoleValue: string;
    isHolderDisabled: boolean = true;
    selectedStatementDeliveryValue: string;
    selectedStatementDeliveryData: string;
    firstName: string;
    middleName: string;
    lastName: string;
    isNewStackholder: boolean = false;
    emplClassId: number;
}






