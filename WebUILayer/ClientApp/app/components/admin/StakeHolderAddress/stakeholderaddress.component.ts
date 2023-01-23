import { Component, Inject, ViewEncapsulation, NgZone, AfterViewInit, ViewContainerRef, DoCheck } from '@angular/core';
import { Router, ActivatedRoute } from '@angular/router';
import { GroupDescriptor, process, State } from '@progress/kendo-data-query';
import { GridComponent, GridDataResult, DataStateChangeEvent } from '@progress/kendo-angular-grid';
import { TreeModule, TREE_ACTIONS, KEYS, IActionMapping, ITreeOptions } from 'angular-tree-component';
import { DialogService } from '@progress/kendo-angular-dialog';
import { BaseComponent, ButtonPanelAccess, ItemData } from '../../common/base.component';
import { ToasterType, SystemCodeConstants, ControllerName, UserMessages, ApiActionName, GridSelectionMode, StakeHolderConstants } from '../../common/constants';
import { ParisDBService, AuthenticationService, AutocompleteService } from '../../../../providers/providers.component';
import { FormsModule, ControlValueAccessor } from '@angular/forms';
import { ToastsManager, ToastOptions } from 'ng2-toastr/ng2-toastr';
import { GlobalSettings } from '../../../config/global-settings';

@Component({
    selector: 'stakeholderaddress',
    templateUrl: './stakeholderaddress.component.html',
    encapsulation: ViewEncapsulation.None,
    host: {
        '(window:resize)': 'onWindowResize($event)'
    }
})

export class StakeHolderAddressComponent extends BaseComponent {

    private columns = GridModel;
    private stakeHolderModel: searchContext;
    private addressTypeData: Array<ItemData>;
    private domesticStateData: Array<ItemData>;
    private stakeHolderRoleTypeData: Array<ItemData>;
    private localvariables: LocalVariables;
    private addrId: number;

    constructor(public service: ParisDBService, private AutoService: AutocompleteService, public aservice: AuthenticationService, public _router: Router, private zone: NgZone, private _message: DialogService, private route: ActivatedRoute, public toastr: ToastsManager, vcr: ViewContainerRef, public toastrOptions: ToastOptions, private globalSettings: GlobalSettings) {
        super(_router, aservice, _message, toastr, vcr, toastrOptions, service);
        this.localvariables = new LocalVariables();
        this.entity = new Entity();
        this.stakeHolderModel = new searchContext();
        this.stakeHolderRoleTypeData = new Array<ItemData>();
        this.isLoading = true;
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
                        this.FillAutocomplete();
                    }
                }
            });
        }
        else {
            this.isLoading = false;
            this.showToastrMessage(UserMessages.StakeholderAddressSelectionError, '', ToasterType.Info);
        }
    }


    ngDoCheck() {
        this.config.height = this.setGridViewHeight(50);
    }

    private getAddressTypeList() {
        this.AutoService.GetListItemData({ itemValue: 0, itemData: SystemCodeConstants.ADDR_TYPE }, ApiActionName.GetSystemCodesList).subscribe(result => {
            this.addressTypeData = result.json();
        }, errData => { this.isLoading = false; });
    }

    private getDomesticStateList() {
        this.AutoService.GetListItemData({ itemValue: 0, itemData: SystemCodeConstants.DOMESTIC_STATE }, ApiActionName.GetSystemCodesList).subscribe(result => {
            this.domesticStateData = result.json();
        }, errData => { this.isLoading = false; });
    }

    private getStakeHolderRolesTypeList() {
        this.entity.pStkid = this.globalSettings.mySelections.StakeHolderId;
        this.service.SearchData({ StakeHolderId: this.entity.pStkid }, ControllerName.StakeHolderRole).subscribe(result => {
            if (result.json().message.status) {
                for (let i = 0; i < result.json().entityList.length; i++) {
                    this.stakeHolderRoleTypeData.push({ itemData: result.json().entityList[i].commonCode, itemValue: result.json().entityList[i].stakeHolderRoleId })
                }
            }
            else
                this.showMessage(result.json().message.lastUserMessage);
            if (this.stakeHolderRoleTypeData != null && this.stakeHolderRoleTypeData.length > 0) {
                this.localvariables.selectedStakeHolderRoleValue = this.stakeHolderRoleTypeData[0].itemValue;
                this.localvariables.selectedStakeHolderRoleData = this.stakeHolderRoleTypeData[0].itemData;
                this.getStakeHolderAddress();
            }
            else
                this.isLoading = false;
        }, errData => { this.isLoading = false; });
    }

    private FillAutocomplete() {
        this.getAddressTypeList();
        this.getDomesticStateList();
        this.getStakeHolderRolesTypeList();
    }

    private ondomesticStateTypeChange(value) {
        this.entity.domesticStateCd = value;
        this.localvariables.selectedDomesticStateData = this.getItemDataFromContainer(this.domesticStateData, value);
    }

    private onaddressTypeChange(value) {
        this.entity.addrType = value;
        this.localvariables.selectedAddressTypeData = this.getItemDataFromContainer(this.addressTypeData, value);
    }

    private onStakeHolderRoleChange(value) {
        this.localvariables.selectedStakeHolderRoleValue = value;
        this.localvariables.selectedStakeHolderRoleData = this.getItemDataFromContainer(this.stakeHolderRoleTypeData, value);
        this.entity.addrId = '';
        this.mode = null;
        this.getStakeHolderAddress();
        this.onReturn();
    }

    private ondomesticIndChange(value) {
        if (value) {
            this.entity.country = StakeHolderConstants.AddressDefaultCountry;
            this.entity.foreignState = '';
        }
        else
            this.entity.country = '';
    }

    public preLoadGridData() {
        if (this.GridResult && this.maskInd === 'true') {
            this.GridResult.forEach(item => {
                item.address = this.maskAddress(item.address);
            });
        }
    }

    private getStakeHolderAddress() {
        this.isLoading = true;
        this.stakeHolderModel.pStkid = this.globalSettings.mySelections.StakeHolderId;
        this.stakeHolderModel.pStkRoleId = Number(this.localvariables.selectedStakeHolderRoleValue);
        this.stakeHolderModel.pChk = SystemCodeConstants.ADDRESS;
        this.stakeHolderModel.pRolecd = null;
        this.service.SearchData(this.stakeHolderModel, this.controllerName).subscribe(result => {
            if (result.json().message.status) {
                this.GridResult = result.json().entityList;
                this.preLoadGridData();
                this.loadData();
                this.isLoading = false;
                this.disableEditDeletewithNoResult();
                if (this.addrId) {
                    this.selectedRow = { dataItem: this.GridResult.find(i => i.addrId == this.addrId) };
                    this.highlightedRows = [];
                    this.highlightedRows.push(this.selectedRow.dataItem.myIndex);
                    if (this.selectedRow)
                        this.onSelectrow(this.selectedRow);
                }
                else
                    this.onReturn();
            }
            else {
                this.showMessage(this.message.lastUserMessage);
                this.isLoading = false;
            }
        }, errData => { this.isLoading = false; });
    }

    private onSelectrow(e) {
        this.setEventParams(e);
        this.ChangePanSizeToHalf();
    }

    private onDoubleClick(e) {
        this.setEventParams(e);
        this.ChangePanSizeToMin();
    }

    private setEventParams(e) {
        this.selectedRow = e;
        this.entity = e.dataItem;
        this.addrId = e.dataItem.addrId;
        this.getStakeHolderAddressDetails();
        this.setTogglePanel(true, true, false);
    }

    private getStakeHolderAddressDetails() {
        this.isLoading = true;
        this.service.SearchDataForDetail({ addrId: this.entity.addrId, stkRoleCd: this.localvariables.selectedStakeHolderRoleValue }, this.controllerName).subscribe(result => {
            if (result.json().message.status) {
                this.entity = result.json().entity;
                this.entity.pStkid = this.globalSettings.mySelections.StakeHolderId;
                this.entity.pStkRoleId = this.localvariables.selectedStakeHolderRoleValue;
                this.entity.flag = this.ActionFlags.Update;
                this.entity.addrType = this.entity.systemCd;
                this.localvariables.selectedAddressTypeData = this.entity.systemCd != null ? this.addressTypeData.length > 0 ? this.addressTypeData.find(i => i.itemValue == (this.entity.systemCd)).itemData : "" : "";
                this.localvariables.selectedDomesticStateData = this.entity.domesticStateCd != null ? this.domesticStateData.length > 0 ? this.domesticStateData.find(i => i.itemValue == (this.entity.domesticStateCd)).itemData : "" : "";
                this.setGridScrollPosition();
            }
            else
                this.showMessage(this.message.lastUserMessage);
            this.isLoading = false;
        }, errData => { this.isLoading = false });
    }

    private insertUpdateStakeHolderAddress() {
        this.entity.domesticStateCd = this.entity.domesticInd ? this.entity.domesticStateCd : '';
        this.service.InsertUpdateData(this.entity, this.controllerName).subscribe(result => {
            this.disableSaveButton = false;
            this.message = result.json();
            if (this.message.status) {
                this.close();
                this.getStakeHolderAddress();
                if (this.entity.flag == this.ActionFlags.Update) {
                    this.getStakeHolderAddressDetails();
                }
                this.showToastrMessage(this.message.lastUserMessage, '', ToasterType.Success);
                this.setButtonAccessFromActualPageMatrix();
            }
            else
                this.showMessage(this.message.lastUserMessage, UserMessages.showMessageTitle, this.message.userMessages);
            this.isLoading = false;
        }, errData => {
            this.isLoading = false
        });
    }

    private deleteStakeholderAddressDetail() {
        this.entity.domesticStateCd = this.entity.domesticInd ? this.entity.domesticStateCd : '';
        this.disableAllButtons();
        this.service.DeleteByEntity(this.entity, this.controllerName).subscribe(result => {
            this.message = result.json();
            if (this.message.status) {
                this.selectedRow = null;
                this.highlightedRows = [];
                this.getStakeHolderAddress();
                this.showToastrMessage(this.message.lastUserMessage, '', ToasterType.Success);
            }
            else
                this.showMessage(this.message.lastUserMessage, UserMessages.showMessageTitle, this.message.userMessages);
            this.setButtonAccessFromActualPageMatrix();
        }, errData => {
            this.setButtonAccessFromActualPageMatrix();
            this.isLoading = false;
        });
    }

    private onClickAdd() {
        this.mode = UserMessages.PageModeAdd;
        this.entity = new Entity();
        this.entity.flag = this.ActionFlags.Add;
        this.entity.pStkid = this.globalSettings.mySelections.StakeHolderId;
        this.entity.pStkRoleId = this.localvariables.selectedStakeHolderRoleValue;
        this.localvariables.selectedDomesticStateData = StakeHolderConstants.AddressDomesticStateData;
        this.localvariables.selectedAddressTypeData = StakeHolderConstants.AddressDefaultAddressType;
        this.entity.addrType = this.addressTypeData.length > 0 ? this.addressTypeData.find(i => i.itemData.trim() == (this.localvariables.selectedAddressTypeData)).itemValue : '';
        this.entity.domesticStateCd = this.domesticStateData.length > 0 ? this.domesticStateData.find(i => i.itemData.trim() == (this.localvariables.selectedDomesticStateData)).itemValue : '';
        this.entity.domesticInd = true;
        this.entity.country = StakeHolderConstants.AddressDefaultCountry;
        this.entity.defaultInd = false;
        this.setTogglePanel(true, false, true);
        this.ChangePanSizeToMin();
        this.disableAllButtons();
        this.selectedRow = null;
        this.highlightedRows = [];
    }

    private onClickUpdate() {
        if (this.selectedRow) {
            this.setTogglePanel(true, true, true);
            this.entity.flag = this.ActionFlags.Update;
            this.mode = UserMessages.PageModeEdit;
            this.ChangePanSizeToMin();
            this.disableAllButtons();
        }
        else {
            this.entity = new Entity();
            this.showMessage(UserMessages.OnEditNoRecordSelectedError);
        }
    }

    private onClickDelete() {
        if (this.selectedRow && this.entity.addrId) {
            this.showConfirmation().subscribe(result => {
                this.confirmResult = result;
                if (this.confirmResult.value)
                    this.deleteStakeholderAddressDetail();
            });
        }
        else
            this.showMessage(UserMessages.OnDeleteNoRecordSelectedError);
    }

    private onClickSave() {
        this.disableSaveButton = true;
        this.isLoading = true;
        this.insertUpdateStakeHolderAddress();
    }

    closeChild() {
        this.close();
        if (this.selectedRow)
            this.onSelectrow(this.selectedRow);
    }

}
const GridModel = [{
    field: 'defaultAdd',
    title: 'Default Ind',
    width: 150,
    filterable: true,
    hidden: false,
    template: '<input type="checkbox"[checked] = "dataItem.defaultAdd" disabled />'
}, {
    field: 'address',
    title: 'Address',
    width: 360,
    filterable: true,
    hidden: false
}, {
    field: 'addrType',
    title: 'Address Type',
    width: 360,
    filterable: true,
    hidden: false
}
]

class searchContext {
    pStkid: number
    pStkRoleId: number
    pChk: string
    pRolecd: number
};

class Entity {
    addrId: number;
    pStkid: number;
    pStkRoleId: number;
    defaultInd: boolean;
    addrType: string;
    addr1: string;
    addr2: string;
    addr3: string;
    addr4: string;
    domesticInd: boolean;
    city: string;
    foreignState: string;
    country: string;
    zip: string;
    commonCd: string;
    systemCd: number;
    flag: number;
};

class LocalVariables {
    selectedAddressTypeData: string; selectedDomesticStateData: string;
    selectedStakeHolderRoleValue: string; selectedStakeHolderRoleData: string;
}