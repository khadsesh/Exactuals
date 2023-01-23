import { Component, Inject, ViewEncapsulation, NgZone, AfterViewInit, ViewContainerRef, DoCheck } from '@angular/core';
import { Router, ActivatedRoute } from '@angular/router';
import { GroupDescriptor, process, State } from '@progress/kendo-data-query';
import { GridComponent, GridDataResult, DataStateChangeEvent } from '@progress/kendo-angular-grid';
import { DialogService } from '@progress/kendo-angular-dialog';
import { BaseComponent, ItemData, ButtonPanelAccess, ItemDataComplex } from '../../common/base.component';
import { ToasterType, SystemCodeConstants, ControllerName, UserMessages, ActionFlags, ApiActionName, StakeHolderConstants } from '../../common/constants';
import { ParisDBService, AuthenticationService, AutocompleteService } from '../../../../providers/providers.component';
import { FormsModule, ControlValueAccessor } from '@angular/forms';
import { ToastsManager, ToastOptions } from 'ng2-toastr/ng2-toastr';
import { GlobalSettings } from '../../../config/global-settings';

@Component({
    selector: 'stakeholderphone',
    templateUrl: './stakeholderphone.component.html',
    encapsulation: ViewEncapsulation.None,
    host: {
        '(window:resize)': 'onWindowResize($event)'
    }
})

export class StakeHolderPhoneComponent extends BaseComponent {

    private columns = GridModel;
    private stakeHolderRoleTypeData: Array<ItemData>;
    private phoneTypeData: Array<ItemData>;
    private localvariables: LocalVariables;
    private isDefaultIndicator: boolean = false;
    private phoneId: number;

    constructor(public service: ParisDBService, private AutoService: AutocompleteService, public aservice: AuthenticationService, public _router: Router, private zone: NgZone, private _message: DialogService, private route: ActivatedRoute, public toastr: ToastsManager, vcr: ViewContainerRef, public toastrOptions: ToastOptions, private globalSettings: GlobalSettings) {
        super(_router, aservice, _message, toastr, vcr, toastrOptions, service);
        this.entity = new Entity();
        this.isLoading = true;
        this.localvariables = new LocalVariables();
        this.stakeHolderRoleTypeData = new Array<ItemData>();
    }

    ngOnInit() {
        this.panSizeMarginForChildPage = 4;
        this.SetSpliterHeight(window.innerHeight);
        this.windowCurrentHeight = window.innerHeight;
        if (this.globalSettings.mySelections.StakeHolderId != undefined) {
            this.sub = this.route.params.subscribe(params => {
                if (this.globalSettings != null && this.globalSettings.routeWinIdMapping != null) {
                    var detail = this.globalSettings.routeWinIdMapping.find(i => i.routeLink == this.currenturl);
                    if (detail != null) {
                        this.buttonPanelAccess.WindowId = detail.winid;
                        this.buttonPanelAccess.EncruptedWindowId = detail.winidencrypted;
                        this.GetWindowAccessForUserRole();
                    }
                }
                else
                    this.isLoading = false;
            });
            this.FillAutoComplete();
        }
        else {
            this.isLoading = false;
            this.showToastrMessage(UserMessages.StakeholderPhoneSelectionError, '', ToasterType.Info);
        }
    }

    ngDoCheck() {
        this.config.height = this.setGridViewHeight(50);
    }

    private getStakeHolderPhoneDetails() {
        this.isLoading = true;
        this.entity.stakeholderID = this.globalSettings.mySelections.StakeHolderId;
        this.service.SearchData({ StakeholderId: this.entity.stakeholderID, StakeholderRoleId: this.entity.stakeHolderRoleId, Check: SystemCodeConstants.PHONE, StakeholderRoleDes: this.entity.StakeholderRoleDes }, this.controllerName).subscribe(result => {
            if (result.json().message.status) {
                this.GridResult = result.json().entityList;
                this.preLoadGridData();
                this.loadData();
                this.disableEditDeletewithNoResult();
                if (this.entity.flag != this.ActionFlags.Update)
                    this.entity = new Entity();
                if (this.phoneId) {
                    this.selectedRow = { dataItem: this.GridResult.find(i => i.phoneId == this.phoneId) };
                    this.highlightedRows = [];
                    this.highlightedRows.push(this.selectedRow.dataItem.myIndex);
                    if (this.selectedRow)
                        this.onSelectrow(this.selectedRow);
                }
                else
                    this.onReturn();
            }
            else {
                this.showToastrMessage(UserMessages.StakeholderPhoneSelectionError, '', ToasterType.Info);
            }
            this.isLoading = false;
        }, errData => { this.isLoading = false; });
    }

    public preLoadGridData() {
        if (this.GridResult && this.maskInd === 'true') {
            this.GridResult.forEach(item => {
                item.domesticPhoneNumber = this.maskPhoneNo(item.domesticPhoneNumber);
            });
        }
    }

    private getPhoneTypeList() {
        this.AutoService.GetListItemData({ itemValue: 0, itemData: SystemCodeConstants.PHONE_TYPE }, ApiActionName.GetSystemCodesList).subscribe(result => {
            this.phoneTypeData = result.json();
        }, errData => { this.isLoading = false; });
    }

    private getStakeholderPhoneDetail() {
        this.isLoading = true;
        this.service.SearchDataForDetail(this.entity, this.controllerName).subscribe(result => {
            if (result.json().message.status) {
                this.entity = result.json().entity;
                this.entity.defaultIndicator = this.isDefaultIndicator;
                this.localvariables.selectedPhoneTypeData = this.entity.phoneType;
                this.localvariables.selectedPhoneTypeValue = this.getItemValueFromContainer(this.phoneTypeData, this.entity.phoneType.trim());
                this.setGridScrollPosition();
                this.mode = null;
            }
            else
                this.showToastrMessage(result.json().message.lastUserMessage, '', ToasterType.Error);
            this.isLoading = false;
            this.entity.flag = ActionFlags.Update;
        }, errData => { this.isLoading = false; });
    }

    private getStakeHolderRolesTypeList() {
        this.service.SearchData({ stakeHolderId: this.globalSettings.mySelections.StakeHolderId }, ControllerName.StakeHolderRole).subscribe(result => {
            if (result.json().message.status) {
                for (let i = 0; i < result.json().entityList.length; i++)
                    this.stakeHolderRoleTypeData.push({ itemData: result.json().entityList[i].commonCode, itemValue: result.json().entityList[i].stakeHolderRoleId })
            }
            else
                this.showMessage(result.json().message.lastUserMessage);
            this.isLoading = false;
            if (this.stakeHolderRoleTypeData) {
                this.localvariables.selectedStakeHolderRoleData = this.stakeHolderRoleTypeData[0].itemData;
                this.localvariables.selectedStakeHolderRoleValue = Number.parseInt(this.stakeHolderRoleTypeData[0].itemValue);
                this.entity.stakeHolderRoleId = this.localvariables.selectedStakeHolderRoleValue;
                this.getStakeHolderPhoneDetails();
                this.setTogglePanel(true, false, false);
            }
        }, errData => { this.isLoading = false; });
    }

    private FillAutoComplete() {
        this.getStakeHolderRolesTypeList();
        this.getPhoneTypeList();
    }

    private insertUpdateStakeHolderPhone() {
        this.isLoading = true;
        this.entity.stakeHolderId = this.globalSettings.mySelections.StakeHolderId;
        this.entity.stakeHolderRoleId = this.localvariables.selectedStakeHolderRoleValue;
        this.entity.phoneTypeId = this.localvariables.selectedPhoneTypeValue;
        this.service.InsertUpdateData(this.entity, this.controllerName).subscribe(result => {
            this.isDefaultIndicator = this.entity.defaultIndicator;
            this.disableSaveButton = false;
            this.message = result.json();
            if (this.message.status) {
                this.getStakeHolderPhoneDetails();
                this.close();
                this.showToastrMessage(this.message.lastUserMessage, '', ToasterType.Success);
                this.setButtonAccessFromActualPageMatrix();
            }
            else
                this.showMessage(this.message.lastUserMessage, UserMessages.showMessageTitle, this.message.userMessages);
            this.isLoading = false;
        }, errData => {
            this.isLoading = false; this.disableSaveButton = false;
        });
    }

    private deleteStakeHolderEmail() {
        this.isLoading = true;
        this.disableAllButtons();
        this.entity.stakeHolderId = this.globalSettings.mySelections.StakeHolderId;
        this.entity.stakeHolderRoleId = this.localvariables.selectedStakeHolderRoleValue;
        this.entity.phoneTypeId = this.localvariables.selectedPhoneTypeValue;
        this.service.DeleteByEntity(this.entity, this.controllerName).subscribe(result => {
            this.message = result.json();
            if (this.message.status) {
                this.selectedRow = null;
                this.highlightedRows = [];
                this.getStakeHolderPhoneDetails();
                this.showToastrMessage(this.message.lastUserMessage, '', ToasterType.Success);
            }
            else
                this.showMessage(this.message.lastUserMessage, UserMessages.showMessageTitle, this.message.userMessages);
            this.isLoading = false;
            this.setButtonAccessFromActualPageMatrix();
        }, errData => {
            this.setButtonAccessFromActualPageMatrix();
            this.isLoading = false;
        });
    }

    private onDoubleClick(e) {
        this.setEventParams(e);
        this.ChangePanSizeToMin();
    }

    private onSelectrow(e) {
        this.setEventParams(e);
        this.ChangePanSizeToHalf();
    }

    private setEventParams(e) {
        this.selectedRow = e;
        this.entity = e.dataItem;
        this.phoneId = e.dataItem.phoneId;
        this.setTogglePanel(true, true, false);
        if (this.mode != UserMessages.PageModeEdit)
            this.isDefaultIndicator = this.entity.defaultIndicator;
        this.getStakeholderPhoneDetail();
    }

    private onStakeHolderRoleChange(value) {
        this.mode = null;
        this.entity.stakeHolderRoleId = value;
        this.localvariables.selectedStakeHolderRoleValue = value;
        this.localvariables.selectedStakeHolderRoleData = this.getItemDataFromContainer(this.stakeHolderRoleTypeData, value);
        this.getStakeHolderPhoneDetails();
        this.onReturn();
    }

    private onPhoneTypeChange(value) {
        this.localvariables.selectedPhoneTypeValue = value;
        this.localvariables.selectedPhoneTypeData = this.getItemDataFromContainer(this.phoneTypeData, value);
    }

    private onChkDomesticChange(value) {
        if (value)
            this.entity.foreignPhoneNumber = '';
        else
            this.entity.domesticPhoneNumber = '';
    }

    private onClickAdd() {
        this.mode = UserMessages.PageModeAdd;
        this.entity = new Entity();
        this.localvariables.selectedPhoneTypeData = StakeHolderConstants.PhoneType;
        this.localvariables.selectedPhoneTypeValue = this.getItemValueFromContainer(this.phoneTypeData, this.localvariables.selectedPhoneTypeData);
        this.entity.flag = this.ActionFlags.Add;
        this.setTogglePanel(true, false, true);
        this.ChangePanSizeToMin();
        this.disableAllButtons();
        this.selectedRow = null;
        this.highlightedRows = [];
    }

    private onClickDelete() {
        if (this.selectedRow && this.entity.phoneId != null && this.entity.phoneId != 0) {
            this.showConfirmation().subscribe(result => {
                this.confirmResult = result;
                if (this.confirmResult.value)
                    this.deleteStakeHolderEmail();
            });
        }
        else
            this.showMessage(UserMessages.OnDeleteNoRecordSelectedError);
    }

    private onClickUpdate() {
        if (this.selectedRow) {
            this.setTogglePanel(true, true, true);
            this.ChangePanSizeToMin();
            this.entity.flag = this.ActionFlags.Update;
            this.mode = UserMessages.PageModeEdit;
            this.disableAllButtons();
            this.setGridScrollPosition();
        }
        else {
            this.entity = new Entity();
            this.showMessage(UserMessages.OnEditNoRecordSelectedError);
        }
    }

    private onClickSave() {
        this.disableSaveButton = true;
        this.insertUpdateStakeHolderPhone();
    }

    private closeChild() {
        this.close();
        if (this.selectedRow)
            this.onSelectrow(this.selectedRow);
    }
}

const GridModel = [{
    field: 'defaultIndicator',
    title: 'Default',
    width: 150,
    filterable: true,
    hidden: false,
    template: '<input type="checkbox"[checked] = "dataItem.defaultIndicator" disabled />'
}, {
    field: 'domesticPhoneNumber',
    title: 'Phone Number',
    width: 360,
    filterable: true,
    hidden: false
}, {
    field: 'phoneType',
    title: 'Phone Type',
    width: 360,
    filterable: true,
    hidden: false
}
]

class Entity {
    phoneId: number;
    stakeholderId: number;
    stakeholderRoleId: number;
    stakeholderRoleDes: number;
    domesticPhoneNumber: string;
    foreignPhoneNumber: string;
    phoneTypeId: number;
    phoneType: string;
    domesticIndicator: boolean = true;
    defaultIndicator: boolean;
    flag: number;
};

class LocalVariables {
    selectedStakeHolderRoleValue: number;
    selectedStakeHolderRoleData: string;
    selectedPhoneTypeValue: number;
    selectedPhoneTypeData: string;
}