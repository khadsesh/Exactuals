import { Component, Inject, ViewEncapsulation, NgZone, AfterViewInit, ViewContainerRef, DoCheck, Renderer2, OnInit, EventEmitter } from '@angular/core';
import { Router, ActivatedRoute } from '@angular/router';
import { GroupDescriptor, process, State } from '@progress/kendo-data-query';
import { GridComponent, GridDataResult, DataStateChangeEvent, RowClassArgs, SelectableSettings } from '@progress/kendo-angular-grid';
import { DialogService } from '@progress/kendo-angular-dialog';
import { BaseComponent, ItemData, ItemDataComplex } from '../../common/base.component';
import { ToasterType, SystemCodeConstants, Formats, UserMessages, SearchSetting, StakeHolderCoporatorIndicator, ApiActionName, ActivityAssignRespUser } from '../../common/constants';
import { ParisDBService, AuthenticationService, AutocompleteService } from '../../../../providers/providers.component';
import { FormsModule, ControlValueAccessor } from '@angular/forms';
import { ToastsManager, ToastOptions } from 'ng2-toastr/ng2-toastr';
import { GlobalSettings } from '../../../config/global-settings';
import { NumberFormatStyle, DecimalPipe } from '@angular/common';
@Component({
    selector: 'approvalqueuesetuprouteactivities',
    templateUrl: './approvalqueuesetuprouteactivities.component.html',
    styleUrls: ['./approvalqueuesetuprouteactivities.component.css'],
    encapsulation: ViewEncapsulation.None,    
    host: {
        '(window:resize)': 'onWindowResize($event)'
    }
})

export class ApprovalQueueSetuprouteActivitiesComponent extends BaseComponent {
    private routeId: number;
    private pCallMode: number;
    private showAssignWindow: boolean = false;
    private approvalQueueActivitiesAssignRespUser: ApprovalQueueActivitiesAssignRespUser;
    private thUserListTypeData: ItemData[];
    private hvUserListTypeData: ItemData[];
    private tvUserTypeData: ItemData[];
    private lnUserTypeData: ItemData[];
    private cpUserTypeData: ItemData[];
    private approvalItemModel: any;
    private columns = GridModel;
    private isGridSelected: boolean;
    private departmentTypeData: Array<ItemData>;
    private jobTypeData: Array<ItemData>;
    private approvalTypeData: Array<ItemData>;
    private initialTypeData: Array<ItemData>;
    private statusInProgTypeData: Array<ItemData>;
    private activityTypeData: Array<ItemData>;
    private userTypeData: Array<ItemData>;
    private localVariables: LocalVariables;
    private headerEntity: HeaderEntity;
    private clicks = 0;

    constructor(public service: ParisDBService, private AutoService: AutocompleteService, public aservice: AuthenticationService, public _router: Router, private zone: NgZone, private _message: DialogService, private route: ActivatedRoute, public toastr: ToastsManager, vcr: ViewContainerRef, public toastrOptions: ToastOptions, private globalSettings: GlobalSettings, private renderer: Renderer2) {
        super(_router, aservice, _message, toastr, vcr, toastrOptions, service);
        this.entity = new Entity();
        this.localVariables = new LocalVariables();
        this.headerEntity = new HeaderEntity();
        this.approvalQueueActivitiesAssignRespUser = new ApprovalQueueActivitiesAssignRespUser();
        this.thUserListTypeData = new Array<ItemData>();
        this.hvUserListTypeData = new Array<ItemData>();
        this.tvUserTypeData = new Array<ItemData>();
        this.lnUserTypeData = new Array<ItemData>();
        this.cpUserTypeData = new Array<ItemData>();
        this.isGridSelected = false;
    }

    public ngAfterViewInit(): void {
    }

    ngDoCheck() {
        this.config.height = this.setGridViewHeight(50);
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
        this.getApprovalRouteDetail();
        this.searchApprovalQueueActivities();
        this.fillAutoComplete();
    }

    fillAutoComplete() {
        this.getDepartmentList();
        this.getJobList();
        this.getApprovalList();
        this.getInitialList();
        this.getStatusInProglList();
        this.getActivityList();
        this.getUserList();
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
        this.GetApprovalQueueActivitiesDetail();
        this.setTogglePanel(true, true, false);
        this.isGridSelected = true;
    }

    onBack() {
        this.globalSettings.currentScreen.routelink = "/admin/admin-appq-route";
        this.globalSettings.winTagId = this.controllerurlMapper.find(i => i.itemURL === this.globalSettings.currentScreen.routelink).winTagId;
        this.globalSettings.winTagDesc = this.controllerurlMapper.find(i => i.itemURL === this.globalSettings.currentScreen.routelink).winTagDesc;
        this.zone.run(() =>
            this._router.navigate(['/admin/admin-appq-route']));
    }

    onReSequenceClick() {
        if (this.gridData.data.length > 1) {
            this.entity.stringSequence = "";
            var datasourcedata = this.gridData.data;
            let RowNumber: number = 0;
            for (var i = 0; i < this.gridData.data.length; i++) {
                var dataitem = datasourcedata[i].sequenceNBR;
                RowNumber = i + 1;
                if (i == datasourcedata.length - 1) {
                    this.entity.stringSequence = this.entity.stringSequence + dataitem + '=' + RowNumber;
                }
                else {
                    this.entity.stringSequence = this.entity.stringSequence + dataitem + '=' + RowNumber + '|';
                }
            }
            this.PostApprovalQueueReSequence();
        }
    }

    onAssignRespUserClick() {
        if (!this.isGridSelected) {
            this.showMessage(UserMessages.ActivitiesSelectionError);
            this.isLoading = false;
            return;
        }
        if (this.entity.fullName != null && this.entity.fullName != '' && this.entity.fullName != ActivityAssignRespUser.AssignRespUserFullNameCheck) {
            this.showMessage(UserMessages.AssignRespUserError);
            this.isLoading = false;
            return;
        }
        else {
            this.showAssignWindow = true;
            this.getUserListWithParam();
            this.GetActivitiesAssignRespUserDetail();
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
        if (this.selectedRow && this.localVariables.selectedrouteActivityId) {
            this.isLoading = true;
            this.entity.Flag = this.ActionFlags.Update;
            this.mode = UserMessages.PageModeEdit;
            this.entity.routeActivityId = this.localVariables.selectedrouteActivityId;
            this.localVariables.selectedActivityTypeData = this.entity.activityId ? this.activityTypeData.length > 0 ? this.activityTypeData.find(i => i.itemValue == this.entity.activityId).itemData : '' : '';
            this.localVariables.selectedDepartmentTypeData = this.entity.respDeptCode ? this.departmentTypeData.length > 0 ? this.departmentTypeData.find(i => i.itemValue == this.entity.respDeptCode).itemData : '' : '';
            this.localVariables.selectedRoleTypeData = this.entity.respJobTitlecode ? this.jobTypeData.length > 0 ? this.jobTypeData.find(i => i.itemValue == this.entity.respJobTitlecode).itemData : '' : '';
            this.localVariables.selectedApprovalTypeData = this.entity.approverLevelCode ? this.approvalTypeData.length > 0 ? this.approvalTypeData.find(i => i.itemValue == this.entity.approverLevelCode).itemData : '' : '';
            this.localVariables.selectedInStatusTypeData = this.entity.initialStatusCode ? this.initialTypeData.length > 0 ? this.initialTypeData.find(i => i.itemValue == this.entity.initialStatusCode).itemData : '' : '';
            this.localVariables.selectedStatusInProgTypeData = this.entity.statusCodeInProgress ? this.statusInProgTypeData.length > 0 ? this.statusInProgTypeData.find(i => i.itemValue == this.entity.statusCodeInProgress).itemData : '' : '';
            this.localVariables.selectedAssignedUserTypeData = this.entity.systemUserId ? this.userTypeData.length > 0 ? this.userTypeData.find(i => i.itemValue == this.entity.systemUserId).itemData : '' : '';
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
        if (this.localVariables.selectedrouteActivityId) {
            this.showConfirmation().subscribe(result => {
                this.confirmResult = result;
                if (this.confirmResult.value) {
                    this.entity.Flag = this.ActionFlags.Delete;
                    this.deleteActivity();
                }
            });
        }
        else
            this.showMessage(UserMessages.OnDeleteNoRecordSelectedError);
    }

    private onClickSave() {
        this.isLoading = true;
        this.entity.routeID = this.globalSettings.setupRoutId;
        this.insertUpdateActivity();
    }

    private deleteActivity() {
        this.disableAllButtons();
        this.service.DeleteByEntity({ RouteActivityId: this.localVariables.selectedrouteActivityId }, this.controllerName).subscribe(result => {
            this.message = result.json();
            if (this.message.status) {
                this.selectedRow = null;
                this.highlightedRows = [];
                this.searchApprovalQueueActivities();
                this.showToastrMessage(this.message.lastUserMessage, '', ToasterType.Success);
                this.setTogglePanel(true, false, false);
                this.ChangePanSizeToMax();
            }
            else
                this.showMessage(this.message.lastUserMessage, UserMessages.showMessageTitle, this.message.userMessages);
            this.setButtonAccessFromActualPageMatrix();

        }, errData => {
            this.setButtonAccessFromActualPageMatrix();
            this.isLoading = false;
        });
    }

    private insertUpdateActivity() {
        this.service.InsertUpdateData(this.entity, this.controllerName).subscribe(result => {
            this.isLoading = false;
            this.disableSaveButton = false;
            this.message = result.json();
            if (this.message.status) {
                this.showToastrMessage(this.message.lastUserMessage, '', ToasterType.Success);
                this.searchApprovalQueueActivities();
                this.entity = new Entity();
                this.localVariables = new LocalVariables();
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

    public onOkAssignRespUserWindow() {
        this.saveApprovalQueueActivitiesAssignRespUser();
    }

    public onCloseAssignWindow() {
        this.showAssignWindow = false;
    }

    public onCloseAssignUnassignedWindow() {
        this.showAssignWindow = false;
    }

    getApprovalRouteDetail() {
        this.isLoading = true;
        this.entity.routeId = this.globalSettings.setupRoutId;
        this.service.SearchDataForDetail({ RouteId: this.globalSettings.setupRoutId }, this.controllerName).subscribe(result => {
            if (result.json().message.status) {
                this.isLoading = false;
                this.entity = result.json().entity;
                this.headerEntity = this.entity;
            } else {
                this.showToastrMessage(result.json().message.lastUserMessage, '', ToasterType.Info);
                this.isLoading = false;
            }
        },
            errData => { this.isLoading = false; });
    }

    searchApprovalQueueActivities() {
        this.isLoading = true;
        this.entity.callmode = 2;
        this.service.SearchData({ RouteId: this.globalSettings.setupRoutId, CallMode: this.entity.callmode }, this.controllerName).subscribe(result => {
            if (result.json().message.status) {
                if (result.json().entityList.length > 0) {
                    this.GridResult = result.json().entityList;
                    if (this.selectedRow)
                        this.onSelectrow(this.selectedRow);
                    else
                        this.onReturn();
                    this.disableEditDeletewithNoResult();
                    this.loadData();
                }
                else
                    this.showMessage(UserMessages.ActivitiesSequenceExistError);
                this.isLoading = false;
            }
            else {
                this.showToastrMessage(result.json().message.lastUserMessage, '', ToasterType.Info);
                this.isLoading = false;
            }
        },
            errData => { this.isLoading = false; });
    }

    GetActivitiesAssignRespUserDetail() {
        this.isLoading = true;
        this.service.GetData({ RouteActivityId: this.entity.routeActivityId }, this.controllerName, ApiActionName.GetApprovalQueueActivitiesAssignRespUserList).subscribe(result => {
            this.approvalQueueActivitiesAssignRespUser = result.json();
            this.approvalQueueActivitiesAssignRespUser.routeActivityId = this.entity.routeActivityId;
            {
                this.localVariables.selectedTHUserList = this.approvalQueueActivitiesAssignRespUser.thDefaultUserId ? this.thUserListTypeData.length > 0 ? this.thUserListTypeData.find(i => i.itemValue == this.approvalQueueActivitiesAssignRespUser.thDefaultUserId).itemData : '' : '';
                this.localVariables.selectedHVUserList = this.approvalQueueActivitiesAssignRespUser.hvDefaultUserId ? this.hvUserListTypeData.length > 0 ? this.thUserListTypeData.find(i => i.itemValue == this.approvalQueueActivitiesAssignRespUser.hvDefaultUserId).itemData : '' : '';
                this.localVariables.selectedTVUserList = this.approvalQueueActivitiesAssignRespUser.tvDefaultUserId ? this.tvUserTypeData.length > 0 ? this.thUserListTypeData.find(i => i.itemValue == this.approvalQueueActivitiesAssignRespUser.tvDefaultUserId).itemData : '' : '';
                this.localVariables.selectedLNUserList = this.approvalQueueActivitiesAssignRespUser.lnDefaultUserId ? this.lnUserTypeData.length > 0 ? this.thUserListTypeData.find(i => i.itemValue == this.approvalQueueActivitiesAssignRespUser.lnDefaultUserId).itemData : '' : '';
                this.localVariables.selectedCPUserList = this.approvalQueueActivitiesAssignRespUser.cpDefaultUserId ? this.cpUserTypeData.length > 0 ? this.thUserListTypeData.find(i => i.itemValue == this.approvalQueueActivitiesAssignRespUser.cpDefaultUserId).itemData : '' : '';
            }
            this.isLoading = false;
        },
            errData => { this.isLoading = false; });
    }

    PostApprovalQueueReSequence() {
        this.isLoading = true;
        this.service.PostData({ RouteId: this.globalSettings.setupRoutId, StringSequence: this.entity.stringSequence }, this.controllerName, ApiActionName.UpdateApprovalQueueResequence).subscribe(result => {
            this.message = result.json();
            if (this.message.status) {
                this.showToastrMessage(this.message.lastUserMessage, '', ToasterType.Success);                
                this.isLoading = false;
            }
            else {                
                this.showMessage(this.message.lastUserMessage, UserMessages.showMessageTitle, this.message.userMessages);
                this.isLoading = false;
            }
        },
            errData => { this.isLoading = false; });
    }

    public saveApprovalQueueActivitiesAssignRespUser() {
        this.isLoading = true;
        this.service.PostData(this.approvalQueueActivitiesAssignRespUser, this.controllerName, ApiActionName.UpdateApprovalQueueActivitiesAssignRespUser).subscribe(result => {
            this.message = result.json();
            if (this.message.status) {
                this.isLoading = false;
                this.showMessage(this.message.lastUserMessage);
                this.showAssignWindow = false;
                this.searchApprovalQueueActivities();
            }
            else {
                this.isLoading = false;
                this.showToastrMessage(result.json().message.lastUserMessage, '', ToasterType.Info);
            }
        },
            function (error) { this.isLoading = false; });
    }

    public GetApprovalQueueActivitiesDetail() {
        this.isLoading = true;
        this.localVariables.selectedrouteActivityId = this.entity.routeActivityId;
        this.service.GetData({ RouteActivityId: this.entity.routeActivityId }, this.controllerName, ApiActionName.GetApprovalQueueActivitiesDetail).subscribe(result => {
            this.entity = result.json();
            this.entity.routeActivityId = this.localVariables.selectedrouteActivityId;
            this.localVariables.selectedActivityTypeData = this.entity.activityId ? this.activityTypeData.length > 0 ? this.activityTypeData.find(i => i.itemValue == this.entity.activityId).itemData : '' : '';
            this.localVariables.selectedDepartmentTypeData = this.entity.respDeptCode ? this.departmentTypeData.length > 0 ? this.departmentTypeData.find(i => i.itemValue == this.entity.respDeptCode).itemData : '' : '';
            this.localVariables.selectedRoleTypeData = this.entity.respJobTitlecode ? this.jobTypeData.length > 0 ? this.jobTypeData.find(i => i.itemValue == this.entity.respJobTitlecode).itemData : '' : '';
            this.localVariables.selectedApprovalTypeData = this.entity.approverLevelCode ? this.approvalTypeData.length > 0 ? this.approvalTypeData.find(i => i.itemValue == this.entity.approverLevelCode).itemData : '' : '';
            this.localVariables.selectedInStatusTypeData = this.entity.initialStatusCode ? this.initialTypeData.length > 0 ? this.initialTypeData.find(i => i.itemValue == this.entity.initialStatusCode).itemData : '' : '';
            this.localVariables.selectedStatusInProgTypeData = this.entity.statusCodeInProgress ? this.statusInProgTypeData.length > 0 ? this.statusInProgTypeData.find(i => i.itemValue == this.entity.statusCodeInProgress).itemData : '' : '';
            this.localVariables.selectedAssignedUserTypeData = this.entity.systemUserId ? this.userTypeData.length > 0 ? this.userTypeData.find(i => i.itemValue == this.entity.systemUserId).itemData : '' : '';
            this.isLoading = false;
            this.setGridScrollPosition();
        },
            errData => { this.isLoading = false; });
    }

    private getDepartmentList() {
        this.AutoService.GetListItemData({ itemValue: 0, itemData: SystemCodeConstants.DEPT }, ApiActionName.GetSystemCodeList).subscribe(result => {
            this.departmentTypeData = result.json();
        }, errData => { this.isLoading = false; });
    }

    private getJobList() {
        this.AutoService.GetListItemData({ itemValue: 0, itemData: SystemCodeConstants.JOB_TITLE }, ApiActionName.GetSystemCodeList).subscribe(result => {
            this.jobTypeData = result.json();
        }, errData => { this.isLoading = false; });
    }

    private getApprovalList() {
        this.AutoService.GetListItemData({ itemValue: 0, itemData: SystemCodeConstants.APPROVAL_LEVEL }, ApiActionName.GetSystemCodeList).subscribe(result => {
            this.approvalTypeData = result.json();
        }, errData => { this.isLoading = false; });
    }

    private getInitialList() {
        this.AutoService.GetListItemData({ itemValue: 0, itemData: SystemCodeConstants.INITIAL_STATUS }, ApiActionName.GetSystemCodeList).subscribe(result => {
            this.initialTypeData = result.json();
        }, errData => { this.isLoading = false; });
    }

    private getStatusInProglList() {
        this.AutoService.GetListItemData({ itemValue: 0, itemData: SystemCodeConstants.STATUS_IN_PROG }, ApiActionName.GetSystemCodeList).subscribe(result => {
            this.statusInProgTypeData = result.json();
        }, errData => { this.isLoading = false; });
    }

    private getActivityList() {
        this.AutoService.GetListItemData(this.approvalItemModel, ApiActionName.GetActivityList).subscribe(result => {
            this.activityTypeData = result.json();
        }, errData => { this.isLoading = false; });
    }

    private getUserList() {
        this.AutoService.GetListItemData(this.approvalItemModel, ApiActionName.GetUserList).subscribe(result => {
            this.userTypeData = result.json();
        }, errData => { this.isLoading = false; });
    }

    private getUserListWithParam() {
        this.isLoading = true;
        this.AutoService.GetListItemData({ itemData: this.entity.respJobTitlecode }, ApiActionName.GetUserList).subscribe(result => {
            this.thUserListTypeData = result.json();
            this.hvUserListTypeData = result.json();
            this.tvUserTypeData = result.json();
            this.lnUserTypeData = result.json();
            this.cpUserTypeData = result.json();
            this.isLoading = false;
        }, errData => { this.isLoading = false; });
    }

    private oncpUserTypeChange(value) {
        if (value) {
            this.approvalQueueActivitiesAssignRespUser.cpDefaultUserId = value;
            this.localVariables.selectedCPUserList = this.getItemDataFromContainer(this.cpUserTypeData, value);
        }
    }

    private onhvUserTypeChange(value) {
        if (value) {
            this.approvalQueueActivitiesAssignRespUser.hvDefaultUserId = value;
            this.localVariables.selectedHVUserList = this.getItemDataFromContainer(this.hvUserListTypeData, value);
        }
    }

    private onthUserTypeChange(value) {
        if (value) {
            this.approvalQueueActivitiesAssignRespUser.thDefaultUserId = value;
            this.localVariables.selectedTHUserList = this.getItemDataFromContainer(this.thUserListTypeData, value);
        }
    }

    private ontvUserTypeChange(value) {
        if (value) {
            this.approvalQueueActivitiesAssignRespUser.tvDefaultUserId = value;
            this.localVariables.selectedTVUserList = this.getItemDataFromContainer(this.tvUserTypeData, value);
        }
    }

    private onlnUserTypeChange(value) {
        if (value) {
            this.approvalQueueActivitiesAssignRespUser.lnDefaultUserId = value;
            this.localVariables.selectedLNUserList = this.getItemDataFromContainer(this.lnUserTypeData, value);
        }
    }

    private onActivityTypeChange(value) {
        this.entity.activityId = value;
        this.localVariables.selectedActivityTypeData = this.getItemDataFromContainer(this.activityTypeData, value);
    }

    private onDepartmentTypeChange(value) {
        this.entity.respDeptCode = value;
        this.localVariables.selectedDepartmentTypeData = this.getItemDataFromContainer(this.departmentTypeData, value);
    }

    private onJobTypeChange(value) {
        this.entity.respJobTitlecode = value;
        this.localVariables.selectedRoleTypeData = this.getItemDataFromContainer(this.jobTypeData, value);
    }

    private onApprovalTypeChange(value) {
        this.entity.approverLevelCode = value;
        this.localVariables.selectedApprovalTypeData = this.getItemDataFromContainer(this.approvalTypeData, value);
    }

    private onInitialTypeChange(value) {
        this.entity.initialStatusCode = value;
        this.localVariables.selectedInStatusTypeData = this.getItemDataFromContainer(this.initialTypeData, value);
    }

    private onStatusInProgTypeChange(value) {
        this.entity.statusCodeInProgress = value;
        this.localVariables.selectedStatusInProgTypeData = this.getItemDataFromContainer(this.statusInProgTypeData, value);
    }

    private onUserTypeChange(value) {
        this.entity.systemUserId = value;
        this.localVariables.selectedAssignedUserTypeData = this.getItemDataFromContainer(this.userTypeData, value);
    }

    closeChild() {
        this.close();
        if (this.selectedRow)
            this.onSelectrow(this.selectedRow);
    }
}

const GridModel = [{
    field: 'departmentDescription',
    title: 'Department',
    width: 70,
    filterable: true
}, {
    field: 'resJobTitle',
    title: 'Role',
    width: 90,
    filterable: true
}, {
    field: 'activityDescription',
    title: 'Activity',
    width: 150,
    filterable: true
}, {
    field: 'approvalLevelCode',
    title: 'Approver',
    width: 90,
    filterable: true
}, {
    field: 'initStatus',
    title: 'In Status',
    width: 70,
    filterable: true
}, {
    field: 'statusInProgress',
    title: 'In Progress Status',
    width: 150,
    filterable: true
}, {
    field: 'fullName',
    title: 'Assigned User',
    width: 150,
    filterable: true,
}, {
    field: 'approvalLimit',
    title: 'Approval Limit',
    width: 120,
    filterable: true,
    format: "{0:n}",
    filter: 'numeric'
}, {
    field: 'sequenceNBR',
    title: 'sequenceNBR',
    hidden: true
}, {
    field: 'routeActivityId',
    title: 'routeActivityId',
    hidden: true
}, {
    field: 'seq_nbr',
    title: 'seq_nbr',
    hidden: true
}
]

class HeaderEntity {
    routeDescription: string;
    departmentDescription: string;
    routeType: string;
    skillDescription: string;
    reviewBy: string;
};

class LocalVariables {
    selectedActivityTypeData: string;
    selectedDepartmentTypeData: string;
    selectedRoleTypeData: string;
    selectedApprovalTypeData: string;
    selectedInStatusTypeData: string;
    selectedStatusInProgTypeData: string;
    selectedAssignedUserTypeData: string;
    selectedrouteActivityId: number;
    selectedTHUserList: string = "";
    selectedHVUserList: string = "";
    selectedTVUserList: string = "";
    selectedLNUserList: string = "";
    selectedCPUserList: string = "";
};

class Entity {
    routeId: number;
    callMode: number;
    routeDescription: string;
    departmentDescription: string;
    routeType: string;
    skillDescription: string;
    reviewBy: string;
    sequenceNBR: number;
    routeActivityId: number;
    resJobTitle: string;
    activityDescription: string;
    approvalLevelCode: string;
    initStatus: string;
    statusInProgress: string;
    fullName: string;
    approvallimit: number;
    stringSequence: string;
    activityId: number;
    respDeptCode: string;
    respJobTitlecode: string;
    approverLevelCode: string;
    initialStatusCode: string;
    statusCodeInProgress: string;
    systemUserId: string;
    approvalLimit: number;
    deptUserExistIndicator: string;
};

class ApprovalQueueActivitiesAssignRespUser {
    routeActivityId: number;
    routeDescription: string;
    activityDescription: string;
    activityDepartment: string;
    activityJobTitle: string;
    jobTitleCode: string;
    cpDefaultUserId: string;
    hvDefaultUserId: string;
    thDefaultUserId: string;
    tvDefaultUserId: string;
    lnDefaultUserId: string;
    respJobTitlecode: number;
};

