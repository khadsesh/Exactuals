import { Component, Inject, ViewEncapsulation, NgZone, AfterViewInit, ViewContainerRef, DoCheck } from '@angular/core';
import { Router, ActivatedRoute } from '@angular/router';
import { GroupDescriptor, process, State } from '@progress/kendo-data-query';
import { GridComponent, GridDataResult, DataStateChangeEvent, RowClassArgs } from '@progress/kendo-angular-grid';
import { DialogService } from '@progress/kendo-angular-dialog';
import { BaseComponent, ItemData } from '../../common/base.component';
import { ToasterType, ApiActionName, AssignedUnassigned, SystemCodeConstants, WindowType, UserMessages } from '../../common/constants';
import { ParisDBService, AuthenticationService, AutocompleteService } from '../../../../providers/providers.component';
import { FormsModule, ControlValueAccessor } from '@angular/forms';
import { ToastsManager, ToastOptions } from 'ng2-toastr/ng2-toastr';
import { GlobalSettings } from '../../../config/global-settings';

@Component({
    selector: 'securitywindow',
    templateUrl: './securitywindow.component.html',
    encapsulation: ViewEncapsulation.None,    
    host: {
        '(window:resize)': 'onWindowResize($event)'
    }
})
export class SecurityWindowComponent extends BaseComponent {

    public columns = securityWindowGridModel;

    public roleAutoData: Array<{ itemValue: number, itemData: string }>;
    public applicationAutoData: Array<{ itemValue: number, itemData: string }>;
    public windowTypeData: Array<ItemData>;
    public mode: string;

    public unAssignedWindow: ItemData[] = new Array<ItemData>();
    public assignedWindows: ItemData[];
    public unAssignedWindowItem: ItemData[];
    public assignedWindowItem: ItemData[] = new Array<ItemData>();
    public showAssignWindow: boolean = false;

    public reassignFromData: Array<ItemData>
    public reassignToData: Array<ItemData>
    public reassignFromSelectedValue: string
    public reassignToSelectedValue: string

    public showAssignRemove: boolean = false;
    //---------------------------------------------------
    public dualDataSource: Array<ItemData>;
    public dualSelectedDataSource: Array<ItemData>;
    public initialSelectedDataSource: Array<ItemData> = new Array<ItemData>();
    public initialleftDataSource: Array<ItemData> = new Array<ItemData>();
    //--------------------------------------------------
    public showGrid: boolean = false;
    private localvariables: LocalVariables;
    private inputFieldAccessMetrix: Matrix;

    public isOpenedSearch: boolean = false;
    public flyoffSearchIsForDetail: boolean = true;
    WindowType: typeof WindowType = WindowType;

    constructor(public service: ParisDBService, public AutoService: AutocompleteService, public aservice: AuthenticationService, public _router: Router, private zone: NgZone, private _message: DialogService, private route: ActivatedRoute, public toastr: ToastsManager, vcr: ViewContainerRef, public toastrOptions: ToastOptions, private globalSettings: GlobalSettings) {
        super(_router, aservice, _message, toastr, vcr, toastrOptions, service);
        this.entity = new Entity();
        this.localvariables = new LocalVariables();
        if (this.globalSettings.adminSecuritySelectedAppId == 0)
            this.globalSettings.adminSecuritySelectedAppId = this.globalSettings.selectedModuleAppIdFromLandingPage;
        this.reassignToData = new Array<ItemData>();
        this.reassignFromData = new Array<ItemData>();
        this.GridResult = new Array<Entity>();

        if (this.globalSettings.adminSecuritySelectedRoleId > 0)
            this.localvariables.selectedRoleValue = this.globalSettings.adminSecuritySelectedRoleId;
        this.getApplicationAutoData();
        this.setTogglePanel(false, false, false);
        this.getWindowTypeList();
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
    }

    ngDoCheck() {
        this.config.height = this.setGridViewHeight(50);
    }

    public getApplicationAutoData(): void {
        this.searchModel = { value: 0, label: "", sort: "1" };
        this.AutoService.GetListItemData(this.searchModel, ApiActionName.GetApplicationList).subscribe(result => {
            this.applicationAutoData = result.json();
            if (this.globalSettings.adminSecuritySelectedAppId > 0) {
                this.localvariables.selectedApplicationData = this.getItemDataFromContainer(this.applicationAutoData, this.globalSettings.adminSecuritySelectedAppId);
                this.getRoleData();
            }
            else
                this.isLoading = false;

        }, errData => { this.isLoading = false; });
    }

    public getRoleData(): void {
        this.isLoading = true;
        this.searchModel = { itemValue: this.globalSettings.adminSecuritySelectedAppId, itemData: "" };
        this.AutoService.GetListItemData(this.searchModel, ApiActionName.GetRoleList).subscribe(result => {
            let roleData = result.json();
            var results = roleData;
            this.roleAutoData = new Array();
            for (var i = 0; i < results.length; i++) {
                this.roleAutoData.push({ itemData: results[i].itemData, itemValue: results[i].itemValue });
            }
            if (this.localvariables.selectedRoleValue > 0) {
                this.localvariables.selectedRoleData = this.getItemDataFromContainer(this.roleAutoData, this.globalSettings.adminSecuritySelectedRoleId);
                this.searchSecurityWindow();
            }
            else {
                this.isLoading = false;
            }
        }, errData => { this.isLoading = false; });
    }

    public searchSecurityWindow(): void {
        this.isLoading = true;
        this.globalSettings.adminSecuritySelectedRoleId = this.localvariables.selectedRoleValue;
        this.searchModel = { ApplicationId: this.globalSettings.adminSecuritySelectedAppId, RoleId: this.globalSettings.adminSecuritySelectedRoleId };
        this.service.SearchData(this.searchModel, this.controllerName).subscribe(result => {
            if (result.json().message.status) {
                this.GridResult = result.json().entityList;
                this.loadData();
                this.showGrid = true;
                this.showAssignRemove = true;
                this.setTogglePanel(true, false, false);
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
        },
            errData => { this.isLoading = false; });
    }

    public loadSecurityWindowAssign(): void {
        this.isLoading = true;
        this.searchModel = { ApplicationId: this.globalSettings.adminSecuritySelectedAppId, RoleId: this.globalSettings.adminSecuritySelectedRoleId };
        this.entity.applicationId = this.globalSettings.adminSecuritySelectedAppId;
        this.entity.roleId = this.globalSettings.adminSecuritySelectedRoleId;
        this.service.GetData(this.searchModel, this.controllerName, ApiActionName.SecurityWindowAssignStatus).subscribe(result => {
            this.dualDataSource = new Array<ItemData>();
            this.dualSelectedDataSource = new Array<ItemData>();
            if (result.json().message.status) {
                let localentityList = result.json().entityList;
                for (var i = 0; i < localentityList.length; i++) {
                    this.dualDataSource.push({ itemData: localentityList[i].windowDescription, itemValue: localentityList[i].windowId });
                    if (localentityList[i].status == AssignedUnassigned.Assigned) {
                        this.dualSelectedDataSource.push({ itemData: localentityList[i].windowDescription, itemValue: localentityList[i].windowId });
                    }
                }
                this.initialSelectedDataSource = this.dualSelectedDataSource.slice();
                this.isLoading = false;
                localentityList = null;
            }
        },
            errData => { this.isLoading = false; });
    }

    private saveSecurityWindowAssign(): void {
        this.service.PostData(this.entity, this.controllerName, ApiActionName.SaveSecurityWindowAssignUnassign).subscribe(result => {
            this.message = result.json();
            this.onCloseAssignUnassignedWindow();
            this.searchSecurityWindow();
            if (this.message.status)
                this.showToastrMessage(this.message.lastUserMessage, '', ToasterType.Success);
            else {                
                this.showMessage(this.message.lastUserMessage, UserMessages.showMessageTitle, this.message.userMessages);
                this.isLoading = false;
            }
        },
            function (error) {
                this.onCloseAssignUser();
            });
        this.searchSecurityWindow();
    }

    public onApplicationChange(value) {
        this.roleAutoData = new Array();
        this.globalSettings.adminSecuritySelectedAppId = value;
        this.localvariables.selectedApplicationData = this.getItemDataFromContainer(this.applicationAutoData, value);
        this.localvariables.selectedRoleValue = 0;
        this.localvariables.selectedRoleData = "";
        this.getRoleData();
    }

    public onApplicationFilter(value) {
    }

    public onRoleChange(value) {
        this.localvariables.selectedRoleValue = value;
        this.localvariables.selectedRoleData = this.getItemDataFromContainer(this.roleAutoData, value);
    }

    public onRoleFilter(value) {
    }
    
    public onClickSearch() {
        if (this.globalSettings.adminSecuritySelectedAppId == 0 || this.localvariables.selectedRoleValue == 0) {
            this.showMessage(UserMessages.SecurityUserAddMandatorySearch);
            return;
        }
        this.mode=null;
        this.gridData = null;
        this.searchSecurityWindow();
        this.ChangePanSizeToMax();
    }

    public onClickAdd() {
        this.entity = new Entity();
        this.entity.Flag = this.ActionFlags.Add;
        this.entity.assignToCurrentRole = true;
        this.mode = UserMessages.PageModeAdd;
        this.setTogglePanel(true, false, true);
        this.ChangePanSizeToHalf();
        this.inputFieldAccessMetrix = new Matrix();
        this.setInputFieldAccessAttributes();

        this.localvariables.selectedWindowTypeValue = 0;
        this.localvariables.selectedWindowTypeData = "";

        this.localvariables.selectedWindowId = 0;
        this.localvariables.selectedWindowName = "";
        this.disableAllButtons();
        this.selectedRow = null;
        this.highlightedRows = [];
    }

    public onClickUpdate() {
        if (this.selectedRow) {
            this.entity.Flag = this.ActionFlags.Update;
            this.mode = UserMessages.PageModeEdit;
            this.setTogglePanel(true, true, true);
            this.ChangePanSizeToMin();
            this.inputFieldAccessMetrix = new Matrix();
            this.localvariables.selectedWindowTypeValue = this.entity.windowTypeCode;
            this.localvariables.selectedWindowTypeData = this.entity.windowTypeDesc;
            this.localvariables.selectedWindowId = this.entity.windowTypeCode;
            this.setInputFieldAccessAttributes();
            this.disableAllButtons();
            this.setGridScrollPosition();
        }
        else {
            this.showMessage(UserMessages.OnEditNoRecordSelectedError);
        }
    }

    public onClickSave() {
        this.disableSaveButton = true;
        this.isLoading = true;
        this.insertUpdateSecurityWindow();
    }

    public onClickDelete() {
        if (this.selectedRow && this.entity.windowId) {
            this.showConfirmation().subscribe(result => {
                this.confirmResult = result;
                if (this.confirmResult.value) {
                    this.entity.Flag = this.ActionFlags.Delete;
                    this.deleteSecurityWindow();
                }
            });
        }
        else
            this.showMessage(UserMessages.OnDeleteNoRecordSelectedError);
    }

    private insertUpdateSecurityWindow(): void {
        this.entity.ApplicationId = this.globalSettings.adminSecuritySelectedAppId;
        this.entity.RoleId = this.globalSettings.adminSecuritySelectedRoleId;
        this.entity.WindowTypeCode = this.localvariables.selectedWindowTypeValue;
        this.service.InsertUpdateData(this.entity, this.controllerName).subscribe(result => {
            this.disableSaveButton = false;
            this.isLoading = false;
            this.message = result.json();
            if (this.message.status) {
                this.searchSecurityWindow();
                this.setTogglePanel(true, true, false);
                this.ChangePanSizeToMax();
                this.showToastrMessage(this.message.lastUserMessage, '', ToasterType.Success);
                this.setButtonAccessFromActualPageMatrix();
            }
            else
                this.showMessage(this.message.lastUserMessage, UserMessages.showMessageTitle, this.message.userMessages);

        },
            function (error) {
                this.disableSaveButton = false;
                this.isLoading = false;
            });
    }

    public deleteSecurityWindow(): void {
        this.isLoading = true;
        this.disableAllButtons();
        this.service.DeleteByEntity(this.entity, this.controllerName).subscribe(result => {
            this.message = result.json();
            this.isLoading = false;
            if (this.message.status) {
                this.selectedRow = null;
                this.highlightedRows = [];
                this.searchSecurityWindow();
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

    public onAssignRemoveClick() {
        this.showAssignWindow = true;
        this.loadSecurityWindowAssign();
    }

    public onCloseAssignUnassignedWindow() {
        this.showAssignWindow = false;
        this.entity.assignUnassignList = new Array<WindowAssignUnAssignedStatus>();
        this.cleanListContainers();
    }

    private cleanListContainers() {
        this.dualDataSource = new Array<ItemData>();
        this.dualSelectedDataSource = new Array<ItemData>();
        this.initialSelectedDataSource = new Array<ItemData>();
        this.initialleftDataSource = new Array<ItemData>();
    }

    public onOkAssignUnassignedWindow() {
        var leftItems = this.differenceWith(this.initialSelectedDataSource, this.dualSelectedDataSource, "itemValue");
        var rightItems = this.differenceWith(this.dualSelectedDataSource, this.initialSelectedDataSource, "itemValue");
        this.createWindowAssignData(leftItems, rightItems);
        this.saveSecurityWindowAssign();
    }

    private createWindowAssignData(leftItems: Array<ItemData>, rightItems: Array<ItemData>) {
        this.entity.assignUnassignList = new Array<WindowAssignUnAssignedStatus>();
        for (var i = 0; i < leftItems.length; i++) {
            var windowAssignUnAssignedStatus = new WindowAssignUnAssignedStatus();
            windowAssignUnAssignedStatus.windowId = parseInt(leftItems[i].itemValue);
            windowAssignUnAssignedStatus.status = false;
            windowAssignUnAssignedStatus.windowDescription = leftItems[i].itemData;
            this.entity.assignUnassignList.push(windowAssignUnAssignedStatus);
        }
        for (var i = 0; i < rightItems.length; i++) {
            var windowAssignUnAssignedStatus = new WindowAssignUnAssignedStatus();
            windowAssignUnAssignedStatus.windowId = parseInt(rightItems[i].itemValue);
            windowAssignUnAssignedStatus.status = true;
            windowAssignUnAssignedStatus.windowDescription = rightItems[i].itemData;
            this.entity.assignUnassignList.push(windowAssignUnAssignedStatus);
        }
    }

    public onSelectrow(e) {
        this.selectedRow = e;
        this.ChangePanSizeToHalf();
        this.setTogglePanel(true, true, false);
        this.entity = e.dataItem;
        this.getWindowDetail();
    }

    public onDoubleClick(e) {
        this.selectedRow = e;
        this.ChangePanSizeToMax();
        this.setTogglePanel(true, true, false);
        this.entity = e.dataItem;
        this.getWindowDetail();
    }

    private getWindowTypeList() {
        this.isLoading = true;
        this.searchModel = { itemValue: 0, itemData: SystemCodeConstants.WINDOW_TYPE };
        this.AutoService.GetListItemData(this.searchModel, ApiActionName.GetSystemCodesList).subscribe(result => {
            this.windowTypeData = result.json();
            this.isLoading = false;
        }, errData => { this.isLoading = false; });
    }

    public onWindowTypeChange(value: any) {
        this.localvariables.selectedWindowTypeValue = value;
        this.localvariables.selectedWindowTypeData = this.getItemDataFromContainer(this.windowTypeData, value);
        this.setInputFieldAccessAttributes();

        this.entity.insertIndicator = false;
        this.entity.updateIndicator = false;
        this.entity.copyIndicator = false;
        this.entity.deleteIndicator = false;
    }

    private setInputFieldAccessAttributes() {
        this.inputFieldAccessMetrix.winTagCheckBoxDisable = false;
        this.inputFieldAccessMetrix.otherCheckBoxDisable = true;
        this.inputFieldAccessMetrix.pageResidesAtDisable = true;
        this.inputFieldAccessMetrix.imageFileNameDisable = false;

        this.entity.pageName = "";
        switch (this.localvariables.selectedWindowTypeValue) {
            case WindowType.PrimaryTab: {
                this.inputFieldAccessMetrix.otherCheckBoxDisable = true;

                this.entity.detailWindowName = "";
                this.entity.detailWindowId = 0;
                this.entity.searchWindowName = "";
                this.entity.searchWindowId = 0;
                this.entity.imageFileName = "";

                break;
            }
            case WindowType.SecondaryTab: {
                this.inputFieldAccessMetrix.otherCheckBoxDisable = true;

                this.entity.detailWindowName = "";
                this.entity.detailWindowId = 0;
                this.entity.searchWindowName = "";
                this.entity.searchWindowId = 0;

                break;
            }
            case WindowType.Window: {
                this.inputFieldAccessMetrix.winTagCheckBoxDisable = true;
                this.inputFieldAccessMetrix.imageFileNameDisable = true;
                this.inputFieldAccessMetrix.otherCheckBoxDisable = false;
                this.inputFieldAccessMetrix.pageResidesAtDisable = false;

                this.entity.imageFileName = "";
                this.entity.tabIndicator = false;
                break;
            }
            case WindowType.Homepage: {
                this.inputFieldAccessMetrix.otherCheckBoxDisable = true;

                this.entity.detailWindowName = "";
                this.entity.detailWindowId = 0;
                this.entity.searchWindowName = "";
                this.entity.searchWindowId = 0;
                this.entity.imageFileName = "";

                break;
            }
            default: {

                break;
            }
        }
    }

    private getWindowDetail(): void {
        this.isLoading = true;
        this.service.SearchDataForDetail(this.entity, this.controllerName).subscribe(result => {
            if (result.json().message.status) {
                let windowTypeDesc = this.entity.windowTypeDesc;
                this.entity = result.json().entity;
                this.entity.windowTypeDesc = windowTypeDesc;
                this.isLoading = false;
                this.setGridScrollPosition();
            }
            else {
                this.showMessage(result.json().message.lastUserMessage);
                this.isLoading = false;
            }
        },
            errData => { this.isLoading = false; });
    }

    public openAssociatedDetailWindowFlyoffSearch() {
        this.isOpenedSearch = true;
        this.flyoffSearchIsForDetail = true;
    }

    public openAssociatedSearchWindowFlyoffSearch() {
        this.isOpenedSearch = true;
        this.flyoffSearchIsForDetail = false;
    }

    public closeSearch() {
        this.isOpenedSearch = false;
    }

    public flyoffSearchWindowItemSelect() {
        if (!(this.localvariables.selectedWindowId && this.localvariables.selectedWindowName)) {
            this.showMessage(UserMessages.okselectRecord);
            return false;
        }
        if (this.flyoffSearchIsForDetail) {
            this.entity.detailWindowName = this.localvariables.selectedWindowName;
            this.entity.detailWindowId = this.localvariables.selectedWindowId;
        }
        else {
            this.entity.searchWindowName = this.localvariables.selectedWindowName;
            this.entity.searchWindowId = this.localvariables.selectedWindowId;
        }
        this.localvariables.selectedWindowId = null;
        this.localvariables.selectedWindowName = null;
        this.getInputfocusElem();
        this.isOpenedSearch = false;
    }

    public ondblClickflyoffSearchWindow(e) {

        if (this.flyoffSearchIsForDetail) {
            this.entity.detailWindowName = e.dataItem.windowDescription;
            this.entity.detailWindowId = e.dataItem.windowId;
        }
        else {
            this.entity.searchWindowName = e.dataItem.windowDescription;
            this.entity.searchWindowId = e.dataItem.windowId;

        }
        this.getInputfocusElem();
        this.isOpenedSearch = false;
    }

    public onSelectClickflyoffSearchWindow(e) {
        this.localvariables.selectedWindowId = e.dataItem.windowId;
        this.localvariables.selectedWindowName = e.dataItem.windowDescription;
    }

    closeChild() {
        this.close();
        if (this.selectedRow)
            this.onSelectrow(this.selectedRow);
    }

    public postClearFlyOffSearch(source) {
        switch (source) {
            case "detailWindowName":
                this.entity.detailWindowName = null;
                this.entity.detailWindowId = null;
                break;
            case "searchWindowName":
                this.entity.searchWindowName = null;
                this.entity.searchWindowId = null;
                break;
            default: break;
        }
    }
}

export class Entity {
    windowId: number;
    windowDescription: string;
    windowTag: string;
    status: string;
    pageName: string;
    reportDescription: string
    detailWindowId: number;
    searchWindowId: number;
    applicationId: number;
    roleId: number;
    tabIndicator: number;
    viewIndicator: boolean = false;
    insertIndicator: boolean = false;
    updateIndicator: boolean = false;
    deleteIndicator: boolean = false;
    copyIndicator: boolean = false;
    assignToCurrentRole: boolean = false;
    applicationRoleId: number;
    windowTypeDesc: string;
    windowTypeCode: string;
    imageFileName: string;
    searchWindowName: string;
    detailWindowName: string;
    assignUnassignList: Array<WindowAssignUnAssignedStatus> = new Array<WindowAssignUnAssignedStatus>();
    createdby: string;
    createdDate: string;
    revisedBy: string;
    revisedDate: string;
}

export class WindowAssignUnAssignedStatus {
    windowId: number;
    status: boolean;
    windowDescription: string;
}

export const securityWindowGridModel = [{
    field: 'windowId',
    title: 'windowId',
    width: 0,
    filterable: true,
    hidden: true
}, {
    field: 'windowTag',
    title: 'Win Tag',
    width: 20,
    filterable: true
}, {
    field: 'windowDescription',
    title: 'Window Description',
    width: 160,
    filterable: true
}, {
    field: 'windowTypeDesc',
    title: 'Window Type',
    width: 30,
    filterable: true
}, {
    field: 'viewIndicator',
    title: 'View',
    width: 20,
    filterable: true,
    template: '<input type="checkbox"[checked] = "dataItem.viewIndicator" disabled />'
}, {
    field: 'insertIndicator',
    title: 'Insert',
    width: 20,
    filterable: false,
    template: '<input type="checkbox"[checked] = "dataItem.insertIndicator" disabled />'
}, {
    field: 'updateIndicator',
    title: 'UPD',
    width: 20,
    filterable: false,
    template: '<input type="checkbox"[checked] = "dataItem.updateIndicator" disabled />'
}, {
    field: 'deleteIndicator',
    title: 'Delete',
    width: 20,
    filterable: false,
    template: '<input type="checkbox"[checked] = "dataItem.deleteIndicator" disabled />'
}, {
    field: 'copyIndicator',
    title: 'Copy',
    width: 20,
    filterable: false,
    template: '<input type="checkbox"[checked] = "dataItem.copyIndicator" disabled />'
}
];

export class LocalVariables {
    selectedWindowTypeValue: number;
    selectedWindowTypeData: string;

    selectedWindowId: number;
    selectedWindowName: string;

    selectedApplicationData: string;
    selectedRoleData: string;
    selectedRoleValue: number = 0;
}
export class Matrix {
    pageResidesAtDisable: boolean = true;
    imageFileNameDisable: boolean = true;
    winTagCheckBoxDisable: boolean = true;
    otherCheckBoxDisable: boolean = true;
}