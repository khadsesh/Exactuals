import { Component, Inject, ViewEncapsulation, NgZone, AfterViewInit, ViewContainerRef, DoCheck } from '@angular/core';
import { Router, ActivatedRoute } from '@angular/router';
import { DatePipe } from '@angular/common';
import { GroupDescriptor, process, State } from '@progress/kendo-data-query';
import { GridComponent, GridDataResult, DataStateChangeEvent } from '@progress/kendo-angular-grid';
import { DialogService } from '@progress/kendo-angular-dialog';
import { BaseComponent, ItemData, ButtonPanelAccess, ItemDataComplex } from '../../common/base.component';
import { Formats, ToasterType, SearchSetting, SystemCodeConstants, UserMessages, ApiActionName, AssignedUnassigned } from '../../common/constants';
import { ParisDBService, AuthenticationService, AutocompleteService } from '../../../../providers/providers.component';
import { FormsModule, ControlValueAccessor } from '@angular/forms';
import { ToastsManager, ToastOptions } from 'ng2-toastr/ng2-toastr';
import { GlobalSettings } from '../../../config/global-settings';

@Component({
    selector: 'securityrole',
    templateUrl: './securityrole.component.html',
    encapsulation: ViewEncapsulation.None,
    host: {
        '(window:resize)': 'onWindowResize($event)'
    }
})

export class SecurityRoleComponent extends BaseComponent {
    private columns = GridModel;
    private localvariables: LocalVariables;
    private applicationTypeData: Array<ItemData>;
    private copyDetailTypeData: Array<ItemData>;
    private showAssignRemove: boolean = false;
    private securityRoleAssignData: SecurityRoleAssignData;
    private dualDataSource: Array<ItemData>;
    private dualSelectedDataSource: Array<ItemData>;
    private initialSelectedDataSource: Array<ItemData> = new Array<ItemData>();
    private initialleftDataSource: Array<ItemData> = new Array<ItemData>();

    constructor(public service: ParisDBService, public AutoService: AutocompleteService, public aservice: AuthenticationService, public _router: Router, private zone: NgZone, private _message: DialogService, private route: ActivatedRoute, public toastr: ToastsManager, vcr: ViewContainerRef, public toastrOptions: ToastOptions, private globalSettings: GlobalSettings) {
        super(_router, aservice, _message, toastr, vcr, toastrOptions, service);
        this.isLoading = true;
    }

    ngOnInit() {
        this.SetSpliterHeight(window.innerHeight);
        this.windowCurrentHeight = window.innerHeight;
        this.localvariables = new LocalVariables();
        if (this.globalSettings.adminSecuritySelectedAppId == 0)
            this.globalSettings.adminSecuritySelectedAppId = this.globalSettings.selectedModuleAppIdFromLandingPage;
        this.FillAutoComplete();
        this.entity = new Entity();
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

    ngDoCheck() {
        this.config.height = this.setGridViewHeight(50);
    }

    private FillAutoComplete() {
        this.getApplicationTypeList();
        this.getCopyDetailsFromTypeList()
    }

    private getApplicationTypeList() {
        this.isLoading = true;
        this.AutoService.GetListItemData(null, ApiActionName.GetApplicationList).subscribe(result => {
            this.applicationTypeData = result.json();
            if (this.globalSettings.adminSecuritySelectedAppId > 0) {
                this.entity.applicationId = this.localvariables.selectedApplicationValue = this.globalSettings.adminSecuritySelectedAppId.toString();
                this.localvariables.selectedApplicationData = this.getItemDataFromContainer(this.applicationTypeData, this.entity.applicationId);
                this.getSecurityRoles();
            }
            else
                this.isLoading = false;
        }, errData => { this.isLoading = false; });
    }

    private getCopyDetailsFromTypeList() {
        this.isLoading = true;
        this.copyDetailTypeData = new Array<ItemData>();
        this.AutoService.GetListItemData({ itemValue: this.localvariables.selectedApplicationValue, itemData: "", sortOrder: 0 }, ApiActionName.GetRoleList).subscribe(result => {
            this.isLoading = false;
            this.copyDetailTypeData = result.json();

        }, errData => { this.isLoading = false; });
    }

    private getSecurityRoles() {
        this.isLoading = true;
        this.service.GetData({ applicationId: this.globalSettings.adminSecuritySelectedAppId }, this.controllerName, ApiActionName.GetSecurityRoles).subscribe(result => {
            if (result.json().message.status) {
                this.GridResult = result.json().entityList;
                this.loadData();
                if (this.selectedRow)
                    this.onSelectrow(this.selectedRow);
                else
                    this.onReturn();
                this.disableEditDeletewithNoResult();
                this.isLoading = false;
            }
            else {
                this.showMessage(result.json().message.lastUserMessage);
                this.isLoading = false;
            }
        },
            errData => { this.isLoading = false; });
    }

    private getSecurityRoleDetail() {
        this.isLoading = true;
        this.service.GetData(this.entity, this.controllerName, ApiActionName.GetSecurityRoleDetail).subscribe(result => {
            if (result.json().message.status) {
                this.isLoading = false;
                this.entity = result.json().entity;
                this.entity.applicationId = this.localvariables.selectedApplicationValue;
                this.disableEditDeletewithNoResult();
                this.setGridScrollPosition();
            }
            else {
                this.showMessage(result.json().message.lastUserMessage);
                this.isLoading = false;
            }
        },
            errData => { this.isLoading = false; });
    }

    private insertUpdateSecurityRole(): void {
        this.isLoading = true;
        this.entity.roleCopy = this.localvariables.selectedCopyDetailValue;
        this.service.InsertUpdateData(this.entity, this.controllerName).subscribe(result => {
            this.disableSaveButton = false;
            this.isLoading = false;
            this.message = result.json();
            if (this.message.status) {
                this.getSecurityRoles();
                this.close();
                this.showToastrMessage(this.message.lastUserMessage, '', ToasterType.Success);
                this.setButtonAccessFromActualPageMatrix();
            }
            else
                this.showMessage(this.message.lastUserMessage, UserMessages.showMessageTitle, this.message.userMessages);
        },
            function (error) {
                this.isLoading = false;
            });
    }

    private deleteSecurityRole(): void {
        this.isLoading = true;
        this.disableAllButtons();
        this.service.DeleteByEntity(this.entity, this.controllerName).subscribe(result => {
            this.isLoading = false;
            this.message = result.json();
            if (this.message.status) {
                this.selectedRow = null;
                this.highlightedRows = [];
                this.entity = new Entity();
                this.getSecurityRoles();
                this.showToastrMessage(this.message.lastUserMessage, '', ToasterType.Success);
            }
            else
                this.showMessage(this.message.lastUserMessage, UserMessages.showMessageTitle, this.message.userMessages);
            this.setButtonAccessFromActualPageMatrix();
        },
            errData => {
                this.setButtonAccessFromActualPageMatrix();
                this.isLoading = false;
            });


    }

    private addRemoveSecurityRoleData(data): void {
        this.isLoading = true;
        this.service.PostData(data, this.controllerName, ApiActionName.UpadateSecurityRoleAssign).subscribe(result => {
            this.isLoading = false;
            this.message = result.json();
            if (this.message.status) {
                this.onCloseAssignRemove();
                this.entity.applicationId = this.localvariables.selectedApplicationValue;
                this.getSecurityRoles();
                this.showToastrMessage(this.message.lastUserMessage, '', ToasterType.Success);
            }
            else {
                this.showMessage(this.message.lastUserMessage, UserMessages.showMessageTitle, this.message.userMessages);
            }
        }
            ,
            errData => { this.isLoading = false; });
    }

    private getSecurityRoleAssign(): void {
        this.isLoading = true;
        this.service.GetData({ ApplicationId: this.localvariables.selectedApplicationValue }, this.controllerName, ApiActionName.GetSecurityRoleAssign).subscribe(result => {
            this.isLoading = false;
            this.dualDataSource = new Array<ItemData>();
            this.dualSelectedDataSource = new Array<ItemData>();
            if (result.json().message.status) {
                this.entity = result.json().entityList;
                for (var i = 0; i < this.entity.length; i++) {
                    this.dualDataSource.push({ itemData: this.entity[i].roleDescription, itemValue: this.entity[i].roleId });
                    if (this.entity[i].status == AssignedUnassigned.Assigned) {
                        this.dualSelectedDataSource.push({ itemData: this.entity[i].roleDescription, itemValue: this.entity[i].roleId });
                    }
                }
                this.initialSelectedDataSource = this.dualSelectedDataSource.slice();
            }

            else {
                this.isLoading = false;
            }

        },
            errData => { this.isLoading = false; });
    }

    private onApplicationChange(value: any) {
        this.entity.applicationId = this.localvariables.selectedApplicationValue = value;
        this.globalSettings.adminSecuritySelectedAppId = value == undefined ? 0 : this.entity.applicationId;
        if (this.globalSettings.adminSecuritySelectedAppId > 0) {
            this.mode = null;
            this.selectedRow = null;
            this.getSecurityRoles();
        }
        else {
            this.gridData = null;
            this.entity = new Entity();
        }
        this.localvariables.selectedApplicationData = this.getItemDataFromContainer(this.applicationTypeData, value);
    }

    private onCopyDetailTypeChange(value: any) {
        this.entity.RoleCopy = value;
        this.localvariables.selectedCopyDetailValue = value;
        this.localvariables.selectedCopyDetailData = this.getItemDataFromContainer(this.copyDetailTypeData, value);
    }

    private onOkAssignRemove() {
        var leftItems = this.differenceWith(this.initialSelectedDataSource, this.dualSelectedDataSource, "itemValue");
        var rightItems = this.differenceWith(this.dualSelectedDataSource, this.initialSelectedDataSource, "itemValue");
        this.createSecurityRoleAssignData(leftItems, rightItems);
        this.addRemoveSecurityRoleData(this.securityRoleAssignData.assignData);

    }

    private createSecurityRoleAssignData(leftItems: Array<ItemData>, rightItems: Array<ItemData>) {
        this.securityRoleAssignData = new SecurityRoleAssignData();
        for (var i = 0; i < leftItems.length; i++) {
            var entity = new Entity();
            entity.unassignRoleId = Number(leftItems[i].itemValue);
            entity.assignRoleId = null;
            entity.applicationId = Number(this.localvariables.selectedApplicationValue);
            this.securityRoleAssignData.assignData.push(entity);
        }
        for (var i = 0; i < rightItems.length; i++) {
            var entity = new Entity();
            entity.unassignRoleId = null
            entity.assignRoleId = Number(rightItems[i].itemValue);
            entity.applicationId = Number(this.localvariables.selectedApplicationValue);
            this.securityRoleAssignData.assignData.push(entity);
        }
    }

    private onCloseAssignRemove() {
        this.showAssignRemove = false;
    }

    private onAssignRemoveClick() {
        this.showAssignRemove = true;
        this.getSecurityRoleAssign();
        this.ChangePanSizeToMax();
    }

    private onClickSave() {
        this.disableSaveButton = true;
        this.isLoading = true;
        this.entity.applicationId = this.localvariables.selectedApplicationValue;
        this.entity.roleId = this.localvariables.roleId;
        this.entity.roleCopy = this.localvariables.selectedCopyDetailData;
        this.insertUpdateSecurityRole();
    }

    private onSelectrow(e) {
        this.selectedRow = e;
        this.entity = e.dataItem;
        this.entity.applicationId = this.localvariables.selectedApplicationValue;
        this.localvariables.roleId = this.entity.roleId;
        this.getSecurityRoleDetail();
        this.setTogglePanel(true, true, false);
        this.ChangePanSizeToHalf();
        this.globalSettings.adminSecuritySelectedRoleId = this.entity.roleId;
    }

    private onDoubleClick(e) {
        this.selectedRow = e;
        this.entity = e.dataItem;
        this.entity.applicationId = this.localvariables.selectedApplicationValue;
        this.localvariables.roleId = this.entity.roleId;
        this.getSecurityRoleDetail();
        this.setTogglePanel(true, true, false);
        this.ChangePanSizeToMin();
        this.globalSettings.adminSecuritySelectedRoleId = this.entity.roleId;
    }

    private onClickAdd() {
        this.mode = UserMessages.PageModeAdd;
        this.entity = new Entity();
        this.entity.Flag = this.ActionFlags.Add;
        this.entity.roleId = null;
        this.entity.assignTo = true;
        this.setTogglePanel(true, false, true);
        this.ChangePanSizeToHalf();
        this.localvariables.selectedCopyDetailData = "";
        this.localvariables.selectedCopyDetailValue = "";
        this.disableAllButtons();
        this.selectedRow = null;
        this.highlightedRows = [];
    }

    private onClickUpdate() {
        if (this.selectedRow) {
            this.setTogglePanel(true, true, true);
            this.entity.Flag = this.ActionFlags.Update;
            this.localvariables.roleId = this.entity.roleId;
            this.localvariables.selectedCopyDetailValue = this.entity.roleCopy;
            this.localvariables.selectedCopyDetailData = this.entity.roleCopy ? this.copyDetailTypeData.length > 0 ? this.copyDetailTypeData.find(i => i.itemValue === this.entity.roleCopy).itemData : '' : '';
            this.entity.applicationId = null;
            this.entity.roleId = null;
            this.mode = UserMessages.PageModeEdit;
            this.ChangePanSizeToHalf();
            this.getInputfocusElem();
            this.disableAllButtons();
            this.setGridScrollPosition();
        }
        else {
            this.entity = new Entity();
            this.showMessage(UserMessages.OnEditNoRecordSelectedError);
        }
    }

    private onClickDelete() {
        if (this.selectedRow && this.entity.roleId) {
            this.showConfirmation().subscribe(result => {
                this.confirmResult = result;
                if (this.confirmResult.value) {
                    this.entity.applicationId = this.localvariables.selectedApplicationValue;
                    this.entity.roleId = this.localvariables.roleId;
                    this.entity.roleCopy = this.localvariables.selectedCopyDetailData;
                    this.deleteSecurityRole();
                }
            });
        }
        else
            this.showMessage(UserMessages.OnDeleteNoRecordSelectedError);
    }

    closeChild() {
        this.close();
        if (this.selectedRow)
            this.onSelectrow(this.selectedRow);
    }

}

export class SecurityRoleAssignData {
    public assignData: Array<Entity> = new Array<Entity>();
}

export const GridModel = [{
    field: 'roleId',
    title: 'roleId',
    width: 0,
    filterable: true,
    hidden: true
},
{
    field: 'roleDescription',
    title: 'Role Description',
    width: 200,
    filterable: true,
},
{
    field: 'maskedInd',
    title: 'PII Mask Indicator',
    width: 150,
    filterable: true,
    hidden: false,
    template: '<input type="checkbox" [checked] = "dataItem.maskedInd" />'
}]


export class Entity {
    roleId: string
    roleDescription: string
    status: string;
    applicationId: number;
    assignTo: boolean;
    maskedInd: boolean;
    roleCopy: number;
    assignRoleId: number;
    unassignRoleId: number;
};

export class LocalVariables {
    selectedApplicationData: string;
    selectedApplicationValue: string;
    selectedCopyDetailValue: string;
    selectedCopyDetailData: string;
    applicationId: number;
    roleId: number;
}