import { Component, Inject, ViewEncapsulation, NgZone, AfterViewInit, ViewContainerRef, ViewChild } from '@angular/core';
import { Router, ActivatedRoute } from '@angular/router';
import { GroupDescriptor, process, State } from '@progress/kendo-data-query';
import { GridComponent, GridDataResult, DataStateChangeEvent, RowClassArgs } from '@progress/kendo-angular-grid';
import { DialogService } from '@progress/kendo-angular-dialog';
import { BaseComponent, ItemData } from '../../common/base.component';
import { ToasterType, ApiActionName, AssignedUnassigned, UserMessages, SystemCodeConstants, SecurityUserAssignConstants, ApplicationId, Formats } from '../../common/constants';
import { ParisDBService, AuthenticationService, AutocompleteService } from '../../../../providers/providers.component';
import { FormsModule, ControlValueAccessor } from '@angular/forms';
import { ToastsManager, ToastOptions } from 'ng2-toastr/ng2-toastr';
import { GlobalSettings } from '../../../config/global-settings';
import { SupervisorSearchComponent } from "../../flyoffsearch/supervisorsearch.component";
import { NumberFormatStyle, DecimalPipe } from '@angular/common';
@Component({
    selector: 'securityuser',
    templateUrl: './securityuser.component.html',
    encapsulation: ViewEncapsulation.None,
    host: {
        '(window:resize)': 'onWindowResize($event)'
    }
})

export class SecurityUserComponent extends BaseComponent {
    private columns = securityUserGridModel;
    private departmentTypeData: Array<ItemData>;
    private jobTypeData: Array<ItemData>;
    private applicationTypeData: Array<ItemData>;
    private roleTypeData: Array<ItemData>;
    private reassignFromTypeData: Array<ItemData>
    private reassignToTypeData: Array<ItemData>
    private localvariables: LocalVariables;
    private terminationDate: Date;
    private checked: boolean = false;
    private isAssignCurrentRole: boolean = true;
    private isGridSelected: boolean = false;
    private selectedDepartmentData: string;
    private selectedApplicationvalue: number;
    private departmentId: number;
    private department: string;
    private jobTitleCodeId: number = 0;
    private selectedSupervisor: { userId: string, userName: string };
    private selectedBackupUser: { userId: string, userName: string };
    private isOpenedSearch: boolean = false;
    private flyoffSearchUserMode: FlyoffSerachUser = FlyoffSerachUser.None;
    private isUserAssignOpen: boolean = false;
    private unAssignedUsers: ItemData[] = new Array<ItemData>();
    private assignedUsers: ItemData[];
    private unAssignedUsersItem: ItemData[];
    private assignedUsersItem: ItemData[] = new Array<ItemData>();
    private showAssignUser: boolean = false;
    private userAssignData: UserAssignData;
    private showContract: boolean = false;
    private reassignToSelectedValue: string
    private rdPeriod: string = "";
    private showrdPeriod: boolean = false;
    private selectedFromSystemUserId: string
    private selectedToSystemUserId: string
    private showReassignContracts: boolean = false;
    private showAssignRemove: boolean = false;
    //---------------------------------------------------
    private dualDataSource: Array<ItemData>;
    private dualSelectedDataSource: Array<ItemData>;
    private initialSelectedDataSource: Array<ItemData> = new Array<ItemData>();
    private initialleftDataSource: Array<ItemData> = new Array<ItemData>();
    //--------------------------------------------------

    private showGrid: boolean = false;
    private allowButtonPanel: boolean = false;

    public domainData: Array<ItemData>;
    private domain: string;
    private domainId: number;
    //private selectedDomainData: string;

    @ViewChild(SupervisorSearchComponent) supervisorSearchComponent

    constructor(public service: ParisDBService, public AutoService: AutocompleteService, public aservice: AuthenticationService, public _router: Router, private zone: NgZone, private _message: DialogService, private route: ActivatedRoute, public toastr: ToastsManager, vcr: ViewContainerRef, public toastrOptions: ToastOptions, private globalSettings: GlobalSettings) {
        super(_router, aservice, _message, toastr, vcr, toastrOptions, service);
        this.isLoading = true;
        this.localvariables = new LocalVariables();
        this.entity = new Entity();
        this.userAssignData = new UserAssignData();
        this.localvariables.selectedDepartmentData = "";
        this.localvariables.selectedJobData = "";
        this.reassignToTypeData = new Array<ItemData>();
        this.reassignFromTypeData = new Array<ItemData>();
        this.GridResult = new Array<Entity>();
        this.config.rowCallback = this.changeGridRowColor;
        this.localvariables.selectedDomainData = "";
    }

    ngOnInit() {
        this.SetSpliterHeight(window.innerHeight);
        this.windowCurrentHeight = window.innerHeight;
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
        if (this.globalSettings.adminSecuritySelectedAppId == 0)
            this.globalSettings.adminSecuritySelectedAppId = this.globalSettings.selectedModuleAppIdFromLandingPage;
        this.FillAutocomplete();
    }

    ngDoCheck() {
        this.config.height = this.setGridViewHeight(50);
    }

    private FillAutocomplete() {
        this.getApplicationTypeList();
        this.getDepartmentTypeList();
        this.getJobTypeList();
        this.getDomainTypeList();       
    }

    private getDepartmentTypeList(): void {
        this.AutoService.GetListItemData({ itemValue: 0, itemData: SystemCodeConstants.DEPT }, ApiActionName.GetSystemCodeList).subscribe(result => {
            this.departmentTypeData = result.json();
        }, errData => { });
    }

    private getApplicationTypeList(): void {
        this.AutoService.GetListItemData({ value: null, label: null, sort: null }, ApiActionName.GetApplicationList).subscribe(result => {
            this.applicationTypeData = result.json();
            if (this.globalSettings.adminSecuritySelectedAppId > 0) {
                this.localvariables.appSelectedValue = this.getItemDataFromContainer(this.applicationTypeData, this.globalSettings.adminSecuritySelectedAppId);
                this.getRoleTypeList();
            }
            else
                this.isLoading = false;
        }, errData => { this.isLoading = false; });
    }

    private getRoleTypeList(): void {
        this.isLoading = true;
        this.localvariables.roleSelectedData = '';
        this.localvariables.roleSelectedValue = 0;
        this.AutoService.GetListItemData({ itemValue: this.globalSettings.adminSecuritySelectedAppId, itemData: "" }, ApiActionName.GetRoleList).subscribe(result => {
            this.roleTypeData = result.json();
            this.isLoading = false;
        }, errData => { this.isLoading = false; });
    }

    private getFromReassignContractTypeList(): void {
        this.AutoService.GetListItemData({ itemData: SecurityUserAssignConstants.From, itemValue: this.globalSettings.adminSecuritySelectedAppId }, ApiActionName.GetReassignContractList).subscribe(result => {
            this.reassignFromTypeData = result.json();
            if (this.entity.userId != null && this.entity.userId != 0) {
                this.localvariables.reassignFromSelectedData = (this.reassignFromTypeData && this.reassignFromTypeData.length > 0) ? this.reassignFromTypeData.find(i => i.itemValue === this.entity.userId).itemData : '';
                this.localvariables.reassignFromSelectedValue = this.entity.userId;
            }
        }, errData => { });
    }

    private getToReassignContractTypeList(): void {
        this.AutoService.GetListItemData({ itemData: SecurityUserAssignConstants.To, itemValue: this.globalSettings.adminSecuritySelectedAppId }, ApiActionName.GetReassignContractList).subscribe(result => {
            this.reassignToTypeData = result.json();
        }, errData => { });
    }

    private getJobTypeList(): void {
        this.AutoService.GetListItemData({ itemValue: 0, itemData: "JOB_TITLE" }, ApiActionName.GetSystemCodeList).subscribe(result => {
            this.jobTypeData = result.json();
        }, errData => { });
    }

    private getDomainTypeList(): void {
        this.AutoService.GetListItemData({ itemValue: 0, itemData: "DOMAIN_TYPE" }, ApiActionName.GetSystemCodeList).subscribe(result => {
            this.domainData = result.json();
        }, errData => { });
    }

    private setDefaultValues() {
        this.localvariables.selectedDomainData = this.getItemData(this.domainData, this.entity.DomainId, null);
        this.domainId = this.entity.DomainId;
    }


    private onSelectClickflyoffSearchUser(e) {
        this.localvariables.selectedFlyoffUserId = e.dataItem.userId;
        this.localvariables.selectedFlyoffUserName = e.dataItem.userName;
    }

    private ondblClickflyoffSearchUser(e) {
        switch (this.flyoffSearchUserMode) {
            case FlyoffSerachUser.Supervisor:
                this.entity.supervisorUserName = e.dataItem.userName;
                this.entity.SupervisorUserId = e.dataItem.userId;
                break;
            case FlyoffSerachUser.BackupUser:
                this.entity.backupUserName = e.dataItem.userName;
                this.entity.backupUser = e.dataItem.userId;
                break;
            default: break;
        }
        this.getInputfocusElem();
        this.isOpenedSearch = false;
        this.flyoffSearchUserMode = FlyoffSerachUser.None;
    }

    private flyoffSearchUserOk() {
        if (!this.localvariables.selectedFlyoffUserId || !this.supervisorSearchComponent.isChildComponentRowSelected) {
            this.showMessage(UserMessages.okselectRecord);
            return false;
        }

        switch (this.flyoffSearchUserMode) {
            case FlyoffSerachUser.Supervisor:
                {
                    this.entity.supervisorUserName = this.localvariables.selectedFlyoffUserName;
                    this.entity.SupervisorUserId = this.localvariables.selectedFlyoffUserId;
                }
                break;
            case FlyoffSerachUser.BackupUser:
                this.entity.backupUserName = this.localvariables.selectedFlyoffUserName;
                this.entity.backupUser = this.localvariables.selectedFlyoffUserId;
                break;
            default: break;
        }
        this.getInputfocusElem();
        this.isOpenedSearch = false;
        this.flyoffSearchUserMode = FlyoffSerachUser.None;
        this.localvariables.selectedFlyoffUserName = null;
        this.localvariables.selectedFlyoffUserId = null;
    }

    private searchSecurityUser(): void {
        this.isLoading = true;
        this.globalSettings.adminSecuritySelectedRoleId = this.localvariables.roleSelectedValue;
        this.service.SearchData({ ApplicationId: this.globalSettings.adminSecuritySelectedAppId, RoleId: this.globalSettings.adminSecuritySelectedRoleId, UnAssignedIndex: this.checked ? 1 : 0 }, this.controllerName).subscribe(result => {
            this.allowButtonPanel = true;
            if (result.json().message.status) {
                this.GridResult = result.json().entityList;
                this.loadData();
                this.showAssignRemove = true;
                this.showReassignContracts = true;
                if (this.mode != UserMessages.PageModeEdit)
                    this.entity = new Entity();
                this.isLoading = false;
                this.disableEditDeletewithNoResult();
                if (this.selectedRow)
                    this.onSelectrow(this.selectedRow);
                else
                    this.onReturn();
            }
            else {
                this.isLoading = false;
                this.showToastrMessage(result.json().message.lastUserMessage, '', ToasterType.Info);
            }
        }, errData => { this.isLoading = false; });

    }

    private searchSecurityUserDetail(): void {
        this.isLoading = true;
        this.service.SearchDataForDetail({ ApplicationId: this.globalSettings.adminSecuritySelectedAppId, RoleId: this.globalSettings.adminSecuritySelectedRoleId, UserId: this.entity.userId }, this.controllerName).subscribe(result => {
            this.isLoading = false;
            this.entity = result.json().entity;
            this.entity.flag = this.ActionFlags.Update;
            this.localvariables.selectedDepartmentData = this.departmentTypeData.length > 0 ? this.departmentTypeData.filter(data => data.itemValue == this.entity.departmentId)[0].itemData : '';
            this.departmentId = this.entity.departmentId;
            this.localvariables.selectedJobData = this.jobTypeData.length > 0 ? this.jobTypeData.filter(data => data.itemValue == this.entity.jobTitleCode)[0].itemData : '';
            this.jobTitleCodeId = this.entity.jobTitleCode;
            this.terminationDate = this.entity.termDate == null ? null : new Date(this.entity.termDate);
            this.localvariables.selectedDomainData = this.domainData.length > 0 ? this.domainData.filter(data => data.itemValue == this.entity.domainId)[0].itemData : '';
            this.setGridScrollPosition();
        },
            errData => { this.isLoading = false; });
    }

    private insertUpdateSecurityUser(): void {
        this.isLoading = true;
        this.entity.DepartmentId = this.departmentId;
        this.entity.Department = this.department;
        this.entity.JobTitleCode = this.jobTitleCodeId;
        this.entity.ApplicationId = this.globalSettings.adminSecuritySelectedAppId;
        this.entity.RoleId = this.globalSettings.adminSecuritySelectedRoleId;
        this.entity.SessionId = true;
        this.entity.DomainId = this.domainId;
        this.service.InsertUpdateData(this.entity, this.controllerName).subscribe(result => {
            this.isLoading = false;
            this.message = result.json();
            if (this.message.status) {
                this.terminationDate = this.entity.termDate = this.entity.TermDate == null ? null : new Date(this.entity.TermDate);
                this.close();
                this.searchSecurityUser();
                this.showToastrMessage(this.message.lastUserMessage, '', ToasterType.Success);
                this.setButtonAccessFromActualPageMatrix();
            }
            else
                this.showMessage(this.message.lastUserMessage, UserMessages.showMessageTitle, this.message.userMessages);
        },
            errData => {
                this.isLoading = false
            });
    }

    private deleteSecurityUser(): void {
        this.disableAllButtons();
        this.service.DeleteByEntity(this.entity, this.controllerName).subscribe(result => {
            this.message = result.json();
            if (this.message.status) {
                this.selectedRow = null;
                this.highlightedRows = [];
                this.searchSecurityUser();
                this.showToastrMessage(this.message.lastUserMessage, '', ToasterType.Success);
            }
            else
                this.showMessage(this.message.lastUserMessage, UserMessages.showMessageTitle, this.message.userMessages);
            this.setButtonAccessFromActualPageMatrix();
        },
            errData => {
                this.setButtonAccessFromActualPageMatrix();
            });
    }

    private loadSecurityUserAssign(): void {
        this.assignedUsers = new Array<ItemData>();
        this.unAssignedUsers = new Array<ItemData>();
        this.service.GetData({ ApplicationId: this.globalSettings.adminSecuritySelectedAppId, RoleId: this.globalSettings.adminSecuritySelectedRoleId }, this.controllerName, ApiActionName.LoadSecurityUserAssign).subscribe(result => {
            this.dualDataSource = new Array<ItemData>();
            this.dualSelectedDataSource = new Array<ItemData>();
            if (result.json().message.status) {
                this.entity = result.json().entityList;
                for (var i = 0; i < this.entity.length; i++) {
                    if (this.entity[i].userName) {
                        this.dualDataSource.push({ itemData: this.entity[i].userName, itemValue: this.entity[i].systemUserId });
                        if (this.entity[i].status == AssignedUnassigned.Assigned) {
                            this.dualSelectedDataSource.push({ itemData: this.entity[i].userName, itemValue: this.entity[i].systemUserId });
                        }
                    }
                }
                this.initialSelectedDataSource = this.dualSelectedDataSource.slice();
            }
        },
            errData => { });
    }

    private updateSecurityUserResidualContract(data): void {
        this.service.PostData(data, this.controllerName, ApiActionName.UpdateSecurityUserResidualContract).subscribe(result => {
            this.message = result.json();
            if (this.message.status) {
                this.showToastrMessage(this.message.lastUserMessage, '', ToasterType.Success);
                this.showContract = false;
            }
            else {
                this.showContract = false;
            }
        },
            function (error) {
                this.showContract = false;
            });
    }

    private updateSecurityUserContract(data): void {
        this.service.PostData(data, this.controllerName, ApiActionName.UpdateSecurityUserContract).subscribe(result => {
            this.message = result.json();
            if (this.message.status) {
                this.showContract = false;
                this.showToastrMessage(this.message.lastUserMessage, '', ToasterType.Success);
            }
            else {
                this.showContract = false;
            }
        },
            function (error) {
                this.showContract = false;
            });
    }

    private saveSecurityUserAssign(data): void {
        this.service.PostData(data, this.controllerName, ApiActionName.SaveSecurityUserAssign).subscribe(result => {
            this.isLoading = false;
            this.message = result.json();
            if (this.message.status) {
                this.searchSecurityUser();
                this.onCloseAssignUser();
            }
            else {
                this.showMessage(this.message.lastUserMessage, UserMessages.showMessageTitle, this.message.userMessages);
                this.onCloseAssignUser();
            }
        },
            function (error) {
                this.isLoading = false;
                this.onCloseAssignUser();
            });
    }

    private onApplicationChange(value) {
        this.globalSettings.adminSecuritySelectedAppId = value;
        this.localvariables.appSelectedValue = this.getItemDataFromContainer(this.applicationTypeData, value);
        this.getRoleTypeList();
    }

    private onApplicationFilter(value) {
    }

    private onRoleChange(value) {
        this.localvariables.roleSelectedValue = value;
        this.localvariables.roleSelectedData = this.getItemDataFromContainer(this.roleTypeData, value);
    }

    private onRoleFilter(value) {
    }

    private onClickAdd() {
        if (this.allowButtonPanel) {
            this.mode = UserMessages.PageModeAdd;
            this.entity = new Entity();
            this.terminationDate = null;
            this.entity.flag = this.ActionFlags.Add;
            this.localvariables.selectedDepartmentData = null;
            this.localvariables.selectedJobData = null;
            this.setTogglePanel(true, false, true);
            this.ChangePanSizeToMin();
            this.disableAllButtons();
            this.selectedRow = null;
            this.highlightedRows = [];
            this.setDefaultValues();
        }
        else {
            this.showMessage(UserMessages.SecurityUserAddMandatorySelect);
        }
    }

    private onClickUpdate() {
        if (this.selectedRow) {
            this.getDepartmentTypeList();
            this.getJobTypeList();
            this.mode = UserMessages.PageModeEdit;
            this.entity.flag = this.ActionFlags.Update;
            this.setTogglePanel(true, true, true);
            this.ChangePanSizeToMin();
            this.disableAllButtons();
            this.setGridScrollPosition();
            this.getDomainTypeList();
        }
        else {
            this.showMessage(UserMessages.OnEditNoRecordSelectedError);
        }
    }

    private onClickDelete() {
        if (this.selectedRow && this.entity.userId != null && this.entity.userId != "") {
            this.entity.ApplicationId = this.globalSettings.adminSecuritySelectedAppId;
            this.entity.RoleId = this.globalSettings.adminSecuritySelectedRoleId;
            this.entity.userId = this.entity.userId.trim();
            this.showConfirmation().subscribe(result => {
                this.confirmResult = result;
                if (this.confirmResult.value)
                    this.deleteSecurityUser();
            });
        }
        else {
            this.showMessage(UserMessages.OnDeleteNoRecordSelectedError);
            return false;
        }
    }

    private onClickSearch() {
        if (this.globalSettings.adminSecuritySelectedAppId == 0 || this.localvariables.roleSelectedValue == 0) {
            this.showMessage(UserMessages.SecurityUserAddMandatorySearch);
            return;
        }
        this.mode=null;
        this.searchSecurityUser();
        this.ChangePanSizeToMax();
        this.entity = new Entity();
    }

    private onClickReset() {
        this.pageIsInAddEditMode = false;
        this.isGridSelected = false;
    }

    private onClickSave() {
        if (this.terminationDate && !this.isValidDateRange("Termination Date", this.terminationDate))
            return;
        if (!this.validateDate(this.entity.TermDate)) {
            if (this.entity.TermDate == Formats.DatePlaceHolder)
                this.entity.TermDate = null;
            else {
                this.showMessage("Invalid Termination Date");
                return;
            }
        }
        if (this.entity.userBill >= 0.01 && this.entity.userBill <= 999.99) {
            this.insertUpdateSecurityUser();
        }
        else {
            this.showMessage(UserMessages.SecurityUserHourlyRate);
        }
    }

    private onSelectrow(e) {
        this.selectedRow = e;
        this.entity = e.dataItem;
        this.searchSecurityUserDetail();
        this.ChangePanSizeToHalf();
        this.setTogglePanel(true, true, false);
    }

    private ondblClickrow(e) {
        this.selectedRow = e;
        this.entity = e.dataItem;
        this.searchSecurityUserDetail();
        this.setTogglePanel(true, true, false);
        this.ChangePanSizeToMin();
    }

    private onDepChange(value) {
        if (value) {
            this.departmentId = value;
            this.department = this.departmentTypeData.find(data => data.itemValue == value).itemData;
            this.localvariables.selectedDepartmentData = this.department;
        }
        else {
            this.departmentId = null;
            this.department = null;
            this.localvariables.selectedDepartmentData = null;
        }
    }

    private onJobChange(value) {
        if (value) {
            this.jobTitleCodeId = value;
            this.localvariables.selectedJobData = this.jobTypeData.find(data => data.itemValue == value).itemData;;
        }
        else {
            this.jobTitleCodeId = null;
            this.localvariables.selectedJobData = null;
        }
    }

    private onDomainChange(value) {
        if (value) {
            this.domainId = value;
            this.domain = this.domainData.find(data => data.itemValue == value).itemData;
            this.localvariables.selectedDomainData = this.domain;
        }
        else {
            this.domainId = null;
            this.domain = null;
            this.localvariables.selectedDomainData = null;
        }
    }

    private openSupervisorFlyoffSearch() {
        this.isOpenedSearch = true;
        this.flyoffSearchUserMode = FlyoffSerachUser.Supervisor;
    }

    private openBackupUserFlyoffSearch() {
        this.isOpenedSearch = true;
        this.flyoffSearchUserMode = FlyoffSerachUser.BackupUser;
    }

    private closeSearch() {
        this.isOpenedSearch = false;
        this.flyoffSearchUserMode = FlyoffSerachUser.None;
        this.localvariables.selectedFlyoffUserName = "";
        this.localvariables.selectedFlyoffUserId = 0;
    }

    private onAssignRemoveClick() {
        this.showAssignUser = true;
        this.loadSecurityUserAssign();
    }

    private onCloseAssignUser() {
        this.showAssignUser = false;
        this.userAssignData = new UserAssignData();
    }

    private onOkAssignUser() {
        var leftItems = this.differenceWith(this.initialSelectedDataSource, this.dualSelectedDataSource, "itemValue");
        var rightItems = this.differenceWith(this.dualSelectedDataSource, this.initialSelectedDataSource, "itemValue");
        this.createUserAssignData(leftItems, rightItems);
        this.saveSecurityUserAssign(this.userAssignData.assignData);
    }

    private createUserAssignData(leftItems: Array<ItemData>, rightItems: Array<ItemData>) {
        for (var i = 0; i < leftItems.length; i++) {
            var entity = new Entity();
            entity.UnAssignId = leftItems[i].itemValue;
            entity.AssignId = null;
            entity.RoleId = this.globalSettings.adminSecuritySelectedRoleId;
            entity.ApplicationId = this.globalSettings.adminSecuritySelectedAppId;
            this.userAssignData.assignData.push(entity);
        }
        for (var i = 0; i < rightItems.length; i++) {
            var entity = new Entity();
            entity.UnAssignId = null
            entity.AssignId = rightItems[i].itemValue;;
            entity.RoleId = this.globalSettings.adminSecuritySelectedRoleId;
            entity.ApplicationId = this.globalSettings.adminSecuritySelectedAppId;
            this.userAssignData.assignData.push(entity);
        }
    }

    private onCloseReAssignContract() {
        this.showContract = false;
    }

    private onOkReAssignContract() {
        var entity = new Entity();
        entity.FromSystemUserId = this.localvariables.reassignFromSelectedValue;
        entity.ToSystemUserId = this.localvariables.reassignToSelectedValue;
        if (this.globalSettings.adminSecuritySelectedAppId == ApplicationId.RESIDUALS) {
            this.updateSecurityUserResidualContract(entity);
        }
        else {
            if (!this.rdPeriod) {
                this.showMessage(UserMessages.SelectValue);
                return;
            }
            entity.CurrentPeriodInd = this.rdPeriod;
            this.updateSecurityUserContract(entity);
        }

    }

    private onReAssignContractsClick() {
        this.rdPeriod = "";
        this.localvariables.reassignFromSelectedValue = "";
        this.localvariables.reassignToSelectedValue = "";
        if (this.globalSettings.adminSecuritySelectedAppId == ApplicationId.RESIDUALS) {
            this.showrdPeriod = false;
            this.rdPeriod = "";
        }
        else {
            this.showrdPeriod = true;
        }
        this.showContract = true;
        this.rdPeriod = SystemCodeConstants.CURRENT_AND_FUTURE_PERIODS;
        this.getFromReassignContractTypeList();
        this.getToReassignContractTypeList();
    }

    private onReassignFromValuechange(value: any) {
        this.localvariables.reassignFromSelectedValue = value;
        this.localvariables.reassignFromSelectedData = this.getItemDataFromContainer(this.reassignFromTypeData, value);
    }

    private onReassignToValuechange(value: any) {
        this.localvariables.reassignToSelectedValue = value;
        this.localvariables.reassignToSelectedData = this.getItemDataFromContainer(this.reassignToTypeData, value);
    }

    private changeGridRowColor(context: RowClassArgs) {
        return {
            red: context.dataItem.active == 'N',
            green: context.dataItem.active == 'Y'
        };
    }

    private closeChild() {
        this.close();
        if (this.selectedRow)
            this.onSelectrow(this.selectedRow);
    }

    public clearTerminationDate() {
        this.terminationDate = this.entity.TermDate = null;
    }

    private onTerminationDateChange(value) {
        this.terminationDate = value;
        this.entity.TermDate = this.ConvertToStringDateFormat(value);
    }

    public postClearFlyOffSearch(source) {
        switch (source) {
            case "Supervisor":
                this.entity.supervisorUserName = null;
                this.entity.SupervisorUserId = null;
                break;
            case "BackupUser":
                this.entity.backupUserName = null;
                this.entity.backupUser = null;
                break;
            default: break;
        }
    }
}

export class Entity {
    UserName: string;
    UserId: string;
    Active: string;
    Department: string;
    ApplicationId: number;
    RoleId: number;
    UnAssignedIndex: number;
    FirstName: string;
    LastName: string;
    MiddleName: string;
    DepartmentId: number;
    TermDate: string;
    PhonNo: string;
    emailId: string;
    SessionId: boolean;
    UserBill: number;
    MinDailyHours: number;
    JobTitleCode: number;
    ApprovalLimitAmount: number;
    BackupUser: string;
    BackupUserName: string;
    SupervisorUserId: string;
    supervisorUserName: string;
    SkillLevelCode: number;
    SSOId: string;
    AuthorizedSigneeIndex: boolean;
    LetterTitle1: string;
    LetterTitle2: string;
    SignatureFileName: string;
    DefaultSigneeIndex: boolean;
    Flag: number;
    AssignId: string;
    UnAssignId: string;
    SystemUserId: string;
    ToSystemUserId: string;
    FromSystemUserId: string;
    CurrentPeriodInd: string;
    DomainName: string;
    DomainId: number = parseInt(SystemCodeConstants.DOMAIN_TYPE_CODE);
}

const securityUserGridModel = [{
    field: 'userName',
    title: 'User Name',
    width: 320,
    filterable: true
}, {
    field: 'domainName',
    title: 'Domain',
    width: 150,
    filterable: true
}, {
    field: 'userId',
    title: 'User Id',
    width: 150,
    filterable: true
}, {
    field: 'active',
    title: 'Active',
    width: 150,
    filterable: true
}, {
    field: 'department',
    title: 'Department',
    width: 150,
    filterable: true
}];

export class LocalVariables {
    selectedWindowTypeValue: number;
    selectedWindowTypeData: string;
    selectedFlyoffUserId: number;
    selectedFlyoffUserName: string;
    appSelectedValue: string;
    roleSelectedData: string;
    roleSelectedValue: number = 0;
    selectedDepartmentData: string;
    reassignFromSelectedValue: string;
    reassignToSelectedValue: string;
    reassignFromSelectedData: string;
    reassignToSelectedData: string;
    selectedJobData: string;
    selectedDomainData: string;
}

class UserAssignData {
    assignData: Array<Entity> = new Array<Entity>();
}

enum FlyoffSerachUser {
    None = 0,
    Supervisor = 1,
    BackupUser = 2
}



