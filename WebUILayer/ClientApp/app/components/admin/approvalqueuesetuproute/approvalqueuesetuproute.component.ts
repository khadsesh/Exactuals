import { Component, Inject, ViewEncapsulation, NgZone, AfterViewInit, ViewContainerRef, DoCheck } from '@angular/core';
import { Router, ActivatedRoute } from '@angular/router';
import { GroupDescriptor, process, State } from '@progress/kendo-data-query';
import { GridComponent, GridDataResult, DataStateChangeEvent } from '@progress/kendo-angular-grid';
import { DialogService } from '@progress/kendo-angular-dialog';
import { BaseComponent, ItemData } from '../../common/base.component';
import { SystemCodeConstants, Formats, UserMessages, StakeHolderCoporatorIndicator, ApiActionName, ToasterType } from '../../common/constants';
import { ParisDBService, AuthenticationService, AutocompleteService } from '../../../../providers/providers.component';
import { FormsModule, ControlValueAccessor } from '@angular/forms';
import { ToastsManager, ToastOptions } from 'ng2-toastr/ng2-toastr';
import { GlobalSettings } from '../../../config/global-settings';

@Component({
    selector: 'approvalqueuesetuproute',
    templateUrl: './approvalqueuesetuproute.component.html',
    encapsulation: ViewEncapsulation.None,
    host: {
        '(window:resize)': 'onWindowResize($event)'
    }
})

export class ApprovalQueueSetuprouteComponent extends BaseComponent {
    private approvalItemModel: any;
    private columns = GridModel;
    private departmentTypeData: Array<ItemData>;
    private routeTypeData: Array<ItemData>;
    private skillLevelTypeData: Array<ItemData>;
    private reviewByTypeData: Array<ItemData>;
    private localVariables: LocalVariables;

    constructor(public service: ParisDBService, private AutoService: AutocompleteService, public aservice: AuthenticationService, public _router: Router, private zone: NgZone, public _message: DialogService, private route: ActivatedRoute, public toastr: ToastsManager, vcr: ViewContainerRef, public toastrOptions: ToastOptions, private globalSettings: GlobalSettings) {
        super(_router, aservice, _message, toastr, vcr, toastrOptions, service);
        this.entity = new Entity();
        this.localVariables = new LocalVariables();
        this.globalSettings.setupRoutId = 0;
    }

    ngOnInit() {
        this.panSizeMarginForChildPage = -4;
        this.setTogglePanel(true, false, false);
        this.windowCurrentHeight = window.innerHeight;
        this.SetSpliterHeight(window.innerHeight);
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
        this.searchApprovalQueue();
        this.fillAutoComplete();
    }

    ngDoCheck() {
        this.config.height = this.setGridViewHeight(50);
    }

    fillAutoComplete() {
        this.getDepartmentList();
        this.getRouteTypeList();
        this.getSkillLevelList();
        this.getReviewList();
    }

    onSelectrow(e) {
        this.setEventPreAction(e);
        this.ChangePanSizeToHalf();
    }

    onDoubleClick(e) {
        this.setEventPreAction(e);
        this.ChangePanSizeToMin();
    }

    private setEventPreAction(e) {
        this.selectedRow = e;
        this.entity = e.dataItem;
        this.globalSettings.setupRoutId = e.dataItem.routeId;
        this.getApprovalRouteDetail();
        this.setTogglePanel(true, true, false);
    }

    onActivitiesClick() {
        if (this.selectedRow && this.globalSettings.setupRoutId > 0) {
            this.globalSettings.currentScreen.routelink = "/admin/admin-appq-route-activities";
            this.globalSettings.winTagId = this.controllerurlMapper.find(i => i.itemURL === this.globalSettings.currentScreen.routelink).winTagId;
            this.globalSettings.winTagDesc = this.controllerurlMapper.find(i => i.itemURL === this.globalSettings.currentScreen.routelink).winTagDesc;
            this.zone.run(() =>
                this._router.navigate(['/admin/admin-appq-route-activities']));
        }
        else {
            this.showMessage(UserMessages.RouteSelectionError);
            this.isLoading = false;
        }
    }

    private onClickAdd() {
        this.entity = new Entity();
        this.entity.Flag = this.ActionFlags.Add;
        this.mode = UserMessages.PageModeAdd;
        this.localVariables = new LocalVariables();
        this.setTogglePanel(true, false, true);
        this.ChangePanSizeToMin();
        this.disableAllButtons();
        this.selectedRow = null;
        this.highlightedRows = [];
    }

    private onClickUpdate() {
        if (this.selectedRow) {
            this.isLoading = true;
            this.entity.Flag = this.ActionFlags.Update;
            this.mode = UserMessages.PageModeEdit;
            this.localVariables.selectedDepartmentTypeData = this.entity.departmentDescription ? this.departmentTypeData.length > 0 ? this.departmentTypeData.find(i => i.itemValue === this.entity.responsibleDepartmentCode).itemData : '' : '';
            this.localVariables.selectedRouteTypeData = this.entity.routeType ? this.routeTypeData.length > 0 ? this.routeTypeData.find(i => i.itemValue === this.entity.routeTypeCode).itemData : '' : '';
            this.localVariables.selectedSkillLevelTypeData = this.entity.skillDescription ? this.skillLevelTypeData.length > 0 ? this.skillLevelTypeData.find(i => i.itemValue === this.entity.skillLevelCode).itemData : '' : '';
            this.localVariables.selectedReviewByTypeData = this.entity.reviewBy ? this.reviewByTypeData.length > 0 ? this.reviewByTypeData.find(i => i.itemValue === this.entity.reviewByCode).itemData : '' : '';
            this.setTogglePanel(true, false, true);
            this.ChangePanSizeToMin();
            this.disableAllButtons();
            this.isLoading = false;
            this.setGridScrollPosition();
        }
        else {
            this.entity = new Entity();
            this.showMessage(UserMessages.OnEditNoRecordSelectedError);
        }
    }

    private onClickDelete() {
        if (this.entity.routeId) {
            this.showConfirmation().subscribe(result => {
                this.confirmResult = result;
                if (this.confirmResult.value) {
                    this.entity.Flag = this.ActionFlags.Delete;
                    this.deleteRoute();
                    this.setTogglePanel(true, false, false);
                    this.ChangePanSizeToMax();
                }
            });
        }
        else
            this.showMessage(UserMessages.OnDeleteNoRecordSelectedError);
    }

    private onClickSave() {
        this.isLoading = true;
        this.insertUpdateRoute();
    }

    private deleteRoute() {
        this.isLoading = true;
        this.disableAllButtons();
        this.service.DeleteByEntity({ RouteId: this.entity.routeId }, this.controllerName).subscribe(result => {
            this.message = result.json();
            this.isLoading = false;
            if (this.message.status) {
                this.selectedRow = null;
                this.highlightedRows = [];
                this.searchApprovalQueue();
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

    private insertUpdateRoute() {
        this.service.InsertUpdateData(this.entity, this.controllerName).subscribe(result => {
            this.isLoading = false;
            this.disableSaveButton = false;
            this.message = result.json();
            if (this.message.status) {
                this.showToastrMessage(this.message.lastUserMessage, '', ToasterType.Success);
                this.searchApprovalQueue();
                this.entity = new Entity();
                this.setTogglePanel(true, false, false);
                this.ChangePanSizeToMax();
                this.setButtonAccessFromActualPageMatrix();
            }
            else
                this.showMessage(this.message.lastUserMessage, UserMessages.showMessageTitle, this.message.userMessages);
        }, errData => {
            this.isLoading = false;
        });
    }

    private onDepartmentTypeChange(value) {
        this.entity.responsibleDepartmentCode = value;
        this.localVariables.selectedDepartmentTypeData = this.getItemDataFromContainer(this.departmentTypeData, value);
    }

    private onRouteTypeDataChange(value) {
        this.entity.routeTypeCode = value;
        this.localVariables.selectedRouteTypeData = this.getItemDataFromContainer(this.routeTypeData, value);
    }

    private onSkillLevelTypeChange(value) {
        this.entity.skillLevelCode = value;
        this.localVariables.selectedSkillLevelTypeData = this.getItemDataFromContainer(this.skillLevelTypeData, value);
    }

    private onReviewByTypeChange(value) {
        this.entity.reviewByCode = value;
        this.localVariables.selectedReviewByTypeData = this.getItemDataFromContainer(this.reviewByTypeData, value);
    }

    private getDepartmentList() {
        this.AutoService.GetListItemData({ itemValue: 0, itemData: SystemCodeConstants.DEPT }, ApiActionName.GetSystemCodeList).subscribe(result => {
            this.departmentTypeData = result.json();
        }, errData => { this.isLoading = false; });
    }

    private getRouteTypeList() {
        this.AutoService.GetListItemData({ itemValue: 0, itemData: SystemCodeConstants.ROUTE_TYPE }, ApiActionName.GetSystemCodeList).subscribe(result => {
            this.routeTypeData = result.json();
        }, errData => { this.isLoading = false; });
    }

    private getSkillLevelList() {
        this.AutoService.GetListItemData({ itemValue: 0, itemData: SystemCodeConstants.skill_level }, ApiActionName.GetSystemCodeList).subscribe(result => {
            this.skillLevelTypeData = result.json();
        }, errData => { this.isLoading = false; });
    }

    private getReviewList() {
        this.AutoService.GetListItemData({ itemValue: 0, itemData: SystemCodeConstants.JOB_TITLE }, ApiActionName.GetSystemCodeList).subscribe(result => {
            this.reviewByTypeData = result.json();
        }, errData => { this.isLoading = false; });
    }

    private searchApprovalQueue() {
        this.isLoading = true;
        this.service.SearchData(this.approvalItemModel, this.controllerName).subscribe(result => {
            if (result.json().message.status) {
                this.GridResult = result.json().entityList;
                if (this.selectedRow)
                    this.onSelectrow(this.selectedRow);
                else
                    this.onReturn();
                this.disableEditDeletewithNoResult();
                this.loadData();
                this.isLoading = false;
            }
            else {
                this.showToastrMessage(result.json().message.lastUserMessage, '', ToasterType.Info);
                this.isLoading = false;
            }
        },
            errData => { this.isLoading = false; });
    }

    private getApprovalRouteDetail() {
        this.isLoading = true;
        this.service.SearchDataForDetail({ RouteId: this.entity.routeId }, this.controllerName).subscribe(result => {
            if (result.json().message.status) {
                this.entity = result.json().entity;
                this.entity.departmentDescription = this.entity.responsibleDepartmentCode ? this.departmentTypeData.length > 0 ? this.departmentTypeData.find(i => i.itemValue == this.entity.responsibleDepartmentCode).itemData : '' : '';
                this.entity.routeType = this.entity.routeTypeCode ? this.routeTypeData.length > 0 ? this.routeTypeData.find(i => i.itemValue == this.entity.routeTypeCode).itemData : '' : '';
                this.entity.skillDescription = this.entity.skillLevelCode ? this.skillLevelTypeData.length > 0 ? this.skillLevelTypeData.find(i => i.itemValue == this.entity.skillLevelCode).itemData : '' : '';
                this.entity.reviewBy = this.entity.reviewByCode ? this.reviewByTypeData.length > 0 ? this.reviewByTypeData.find(i => i.itemValue == this.entity.reviewByCode).itemData : '' : '';
                this.isLoading = false;
                this.setGridScrollPosition();
            } else {
                this.showToastrMessage(result.json().message.lastUserMessage, '', ToasterType.Info);
                this.isLoading = false;
            }
        }, errData => { this.isLoading = false; });
    }

    closeChild() {
        this.close();
        if (this.selectedRow)
            this.onSelectrow(this.selectedRow);
    }
}

const GridModel = [
    {
        field: 'routeId',
        title: 'Route Id',
        filterable: false,
        hidden: true,
    },
    {
        field: 'routeDescription',
        title: 'Route Desc',
        width: 200,
        filterable: true,
        hidden: false,
    }, {
        field: 'departmentDescription',
        title: 'Department',
        width: 170,
        filterable: true,
        hidden: false
    }, {
        field: 'routeType',
        title: 'Route Type',
        width: 170,
        filterable: true,
        hidden: false
    }, {
        field: 'skillDescription',
        title: 'Skill Level',
        width: 100,
        filterable: true,
        hidden: false
    }, {
        field: 'reviewBy',
        title: 'Review By',
        width: 100,
        filterable: true,
        hidden: false
    }
]

class LocalVariables {
    selectedDepartmentTypeData: string;
    selectedRouteTypeData: string;
    selectedSkillLevelTypeData: string;
    selectedReviewByTypeData: string;
}

class Entity {
    routeId: any;
    routeDescription: string;
    departmentDescription: string;
    routeType: string;
    skillDescription: string;
    reviewBy: string;
    majorSort: number;
    responsibleDepartmentCode: string;
    routeTypeCode: string;
    skillLevelCode: string;
    reviewByCode: string;
}