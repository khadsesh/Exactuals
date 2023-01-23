import { Component, Inject, ViewEncapsulation, NgZone, AfterViewInit, ViewContainerRef } from '@angular/core';
import { Router, ActivatedRoute } from '@angular/router';
import { GroupDescriptor, process, State } from '@progress/kendo-data-query';
import { GridComponent, GridDataResult, DataStateChangeEvent } from '@progress/kendo-angular-grid';
import { DialogService } from '@progress/kendo-angular-dialog';
import { BaseComponent, ItemData, ItemDataComplex } from '../../common/base.component';
import { ToasterType, SystemCodeConstants, UserMessages, ApiActionName, ControllerName } from '../../common/constants';
import { ParisDBService, AuthenticationService, AutocompleteService } from '../../../../providers/providers.component';
import { FormsModule, ControlValueAccessor } from '@angular/forms';
import { ToastsManager, ToastOptions } from 'ng2-toastr/ng2-toastr';
import { GlobalSettings } from "../../../config/global-settings";

@Component({
    selector: 'stakeholderemail',
    templateUrl: './stakeholderemail.component.html',
    encapsulation: ViewEncapsulation.None,
    host: {
        '(window:resize)': 'onWindowResize($event)'
    }
})

export class StakeHolderEmailComponent extends BaseComponent {
    private localvariables: LocalVariables;
    private stakeHolderRoleTypeData: Array<ItemDataComplex>;
    private emailTypeData: Array<ItemData>;
    private columns = stakeholderEmailGridModel;
    private isDefaultIndicator: boolean = false;
    private emailId: number;

    constructor(public service: ParisDBService, public AutoService: AutocompleteService, public aservice: AuthenticationService, public _router: Router, private zone: NgZone, private _message: DialogService, private route: ActivatedRoute, public toastr: ToastsManager, vcr: ViewContainerRef, public toastrOptions: ToastOptions, private globalSettings: GlobalSettings) {
        super(_router, aservice, _message, toastr, vcr, toastrOptions, service);
        this.entity = new Entity();
        this.localvariables = new LocalVariables();
        this.isLoading = true;
        this.emailTypeData = new Array<ItemData>();
        this.stakeHolderRoleTypeData = new Array<ItemDataComplex>();
    }

    ngOnInit() {
        this.panSizeMarginForChildPage = 4;
        this.SetSpliterHeight(window.innerHeight);
        this.windowCurrentHeight = window.innerHeight;
        if (this.globalSettings.mySelections.StakeHolderId != undefined) {
            this.FillAutoComplete();
            this.sub = this.route.params.subscribe(params => {
                if (this.globalSettings != null && this.globalSettings.routeWinIdMapping != null) {
                    var detail = this.globalSettings.routeWinIdMapping.find(i => i.routeLink == this.currenturl);
                    if (detail != null) {
                        this.buttonPanelAccess.WindowId = detail.winid;
                        this.buttonPanelAccess.EncruptedWindowId = detail.winidencrypted;
                        this.GetWindowAccessForUserRole();
                    }
                }
            });
        }
        else {
            this.showToastrMessage(UserMessages.StakeholderEmailSelectionError, '', ToasterType.Info);
            this.isLoading = false;
        }
    }

    ngDoCheck() {
        this.config.height = this.setGridViewHeight(50);
    }

    private getStakeHolderRolesTypeList() {
        this.entity.stakeholderId = this.globalSettings.mySelections.StakeHolderId;
        this.service.SearchData({ StakeHolderId: this.entity.stakeholderId }, ControllerName.StakeHolderRole).subscribe(result => {
            if (result.json().message.status) {
                for (let i = 0; i < result.json().entityList.length; i++) {
                    this.stakeHolderRoleTypeData.push({ itemData: result.json().entityList[i].commonCode, itemValue: result.json().entityList[i].systemCode, itemAbbreviation: result.json().entityList[i].stakeHolderRoleId })
                }
            }
            else
                this.showMessage(result.json().message.lastUserMessage);
            this.isLoading = false;
            if (this.stakeHolderRoleTypeData.length > 0) {
                this.localvariables.selectedStakeHolderRoleValue = this.stakeHolderRoleTypeData[0].itemData;
                this.entity.stakeholderRoleCode = this.stakeHolderRoleTypeData[0].itemValue;
                this.entity.stakeholderRoleId = this.stakeHolderRoleTypeData[0].itemAbbreviation;
                this.getStakeHolderEmails();
            }
        },
            errData => { this.isLoading = false; });
    }

    private getStakeHolderEmails() {
        this.isLoading = true;
        this.entity.stakeholderId = this.globalSettings.mySelections.StakeHolderId;
        this.service.SearchData(this.entity, this.controllerName).subscribe(result => {
            if (result.json().message.status) {
                this.GridResult = result.json().entityList;
                this.preLoadGridData();
                this.loadData();
                this.disableEditDeletewithNoResult();
                if (this.emailId) {
                    this.selectedRow = { dataItem: this.GridResult.find(i => i.emailId == this.emailId) };
                    this.highlightedRows = [];
                    this.highlightedRows.push(this.selectedRow.dataItem.myIndex);
                    if (this.selectedRow)
                        this.onSelectrow(this.selectedRow);
                }
                else
                    this.onReturn();
            }
            else
                this.showMessage(result.json().message.lastUserMessage);
            this.isLoading = false;
        },
            errData => { this.isLoading = false; }
        );
    }

    public preLoadGridData() {
        if (this.GridResult && this.maskInd === 'true') {
            this.GridResult.forEach(item => {
                item.emailAddress = this.maskEmail(item.emailAddress);
            });
        }
    }

    private getEmailTypeList() {
        this.AutoService.GetListItemData({ itemValue: 0, itemData: SystemCodeConstants.EMAIL_TYPE }, ApiActionName.GetSystemCodesList).subscribe(result => {
            this.emailTypeData = result.json();
        }, errData => { this.isLoading = false; });
    }

    private FillAutoComplete() {
        this.getStakeHolderRolesTypeList();
        this.getEmailTypeList();
    }

    private getStakeHolderEmailDetails() {
        this.isLoading = true;
        this.service.SearchDataForDetail(this.entity, this.controllerName).subscribe(result => {
            if (result.json().message.status) {
                this.entity = result.json().entity;
                this.entity.flag = this.ActionFlags.Update;
                this.entity.defaultIndicator = this.isDefaultIndicator;
                this.entity.emailType = this.getItemDataFromContainer(this.emailTypeData, this.entity.systemCode);
                this.isLoading = false;
                this.localvariables.selectedEmailData = this.entity.emailType;
                this.localvariables.selectedEmailValue = this.entity.systemCode;
                this.setGridScrollPosition();
                this.mode = null;
            }
            else {
                this.showMessage(result.json().message.lastUserMessage);
                this.isLoading = false;
            }
        },
            errData => { this.isLoading = false; }
        );
    }

    private insertUpdateStakeholderEmail() {
        this.isLoading = true;
        this.entity.stakeholderId = this.globalSettings.mySelections.StakeHolderId;
        this.entity.stakeholderRoleCode = this.getItemValueFromContainer(this.stakeHolderRoleTypeData, this.localvariables.selectedStakeHolderRoleValue);
        this.entity.stakeholderRoleId = this.stakeHolderRoleTypeData ? this.stakeHolderRoleTypeData.find(i => i.itemData == this.localvariables.selectedStakeHolderRoleValue).itemAbbreviation : '';
        this.service.InsertUpdateData(this.entity, this.controllerName).subscribe(result => {
            this.isDefaultIndicator = this.entity.defaultIndicator;
            this.isLoading = false;
            this.disableSaveButton = false;
            this.message = result.json();
            if (this.message.status) {
                this.close();
                this.getStakeHolderEmails();
                this.showToastrMessage(this.message.lastUserMessage, '', ToasterType.Success);
                this.setButtonAccessFromActualPageMatrix();
            }
            else
                this.showMessage(this.message.lastUserMessage, UserMessages.showMessageTitle, this.message.userMessages);
        }, errData => {
            this.isLoading = false;
        });
    }

    private deleteStakeHolderEmail() {
        this.isLoading = true;
        this.disableAllButtons();
        this.entity.stakeholderId = this.globalSettings.mySelections.StakeHolderId;
        this.entity.stakeholderRoleId = this.stakeHolderRoleTypeData.find(i => i.itemData == this.localvariables.selectedStakeHolderRoleValue).itemAbbreviation;
        this.service.DeleteByEntity(this.entity, this.controllerName).subscribe(result => {
            this.message = result.json();
            this.isLoading = false;
            if (this.message.status) {
                this.selectedRow = null;
                this.highlightedRows = [];
                this.getStakeHolderEmails();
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

    private onStakeHolderRoleChange(value) {
        this.mode = null;
        this.entity.stakeholderRoleCode = value;
        this.localvariables.selectedStakeHolderRoleValue = this.getItemDataFromContainer(this.stakeHolderRoleTypeData, value)
        this.entity.stakeholderRoleId = this.stakeHolderRoleTypeData.length > 0 ? this.stakeHolderRoleTypeData.find(i => i.itemValue == value).itemAbbreviation : 0;
        this.getStakeHolderEmails();
        this.onReturn();
    }

    private onEmailChange(value) {
        this.localvariables.selectedEmailValue = this.entity.systemCode = value;
        this.localvariables.selectedEmailData = this.getItemDataFromContainer(this.emailTypeData, value);
    }

    private onSelectrow(e) {
        this.setEventParams(e);
        this.ChangePanSizeToHalf();
    }

    private ondblClickrow(e) {
        this.setEventParams(e);
        this.ChangePanSizeToMin();
    }

    private onClickAdd() {
        this.mode = UserMessages.PageModeAdd;
        this.entity = new Entity();
        this.localvariables.selectedEmailData = '';
        this.localvariables.selectedEmailValue = 0;
        this.entity.flag = this.ActionFlags.Add;
        this.setTogglePanel(true, false, true);
        this.ChangePanSizeToMin();
        this.disableAllButtons();
        this.selectedRow = null;
        this.highlightedRows = [];
    }

    private onClickUpdate() {
        if (this.selectedRow) {
            this.setTogglePanel(true, true, true);
            this.ChangePanSizeToMin();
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
        this.insertUpdateStakeholderEmail();
    }

    private onClickDelete() {
        this.entity.stakeholderRoleCode = this.getItemValueFromContainer(this.stakeHolderRoleTypeData, this.localvariables.selectedStakeHolderRoleValue);
        this.entity.stakeholderRoleId = this.stakeHolderRoleTypeData.length > 0 ? this.stakeHolderRoleTypeData.find(i => i.itemData == this.localvariables.selectedStakeHolderRoleValue).itemAbbreviation : 0;
        if (this.selectedRow && this.entity.emailId) {
            this.showConfirmation().subscribe(result => {
                this.confirmResult = result;
                if (this.confirmResult.value)
                    this.deleteStakeHolderEmail();
            });
        }
        else
            this.showMessage(UserMessages.OnDeleteNoRecordSelectedError);
    }

    private setEventParams(e) {
        this.selectedRow = e;
        this.entity = e.dataItem;
        this.emailId = e.dataItem.emailId;
        if (this.mode != UserMessages.PageModeEdit)
            this.isDefaultIndicator = this.entity.defaultIndicator;
        this.setTogglePanel(true, true, false);
        this.getStakeHolderEmailDetails();
    }

    private closeChild() {
        this.close();
        if (this.selectedRow)
            this.onSelectrow(this.selectedRow);
    }
}

const stakeholderEmailGridModel = [{
    field: 'emailId',
    title: 'emailId',
    width: 0,
    filterable: true,
    hidden: true
}, {
    field: 'defaultIndicator',
    title: 'Default',
    width: 100,
    filterable: true,
    hidden: false,
    template: '<input type="checkbox"[checked] = "dataItem.defaultIndicator" disabled />'
}, {
    field: 'emailAddress',
    title: 'Email Address',
    width: 360,
    filterable: true,
    hidden: false
},
{
    field: 'emailType',
    title: 'Type',
    width: 200,
    filterable: true,
    hidden: false
}
];

class Entity {
    stakeholderId: number;
    stakeholderRoleId: number;
    defaultIndicator: boolean;
    stakeholderRoleCode: number;
    emailId: number;
    emailAddress: string;
    emailType: string;
    flag: number;
}

class LocalVariables {
    selectedStakeHolderRoleValue: string;
    selectedStakeHolderRoleData: string;
    selectedEmailValue: number;
    selectedEmailData: string = '';
}