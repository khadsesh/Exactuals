import { Injectable, trigger, transition, style, animate, state, ViewContainerRef, ElementRef, ViewChild, isDevMode, HostListener } from '@angular/core';
import { GroupDescriptor, process, State } from '@progress/kendo-data-query';
import { GridComponent, GridDataResult, DataStateChangeEvent, RowClassArgs, SelectableSettings } from '@progress/kendo-angular-grid';
import { DialogModule, DialogService, DialogRef, DialogCloseResult, DialogResult } from '@progress/kendo-angular-dialog';
import { Observable } from "rxjs/Rx";
import { Router } from '@angular/router';
import { ControllerURLMapperComponent } from '../common/controllerurlmapper.component';
import { ParisDBService, AuthenticationService } from "../../../providers/providers.component";
import { ToastsManager, ToastOptions } from 'ng2-toastr/ng2-toastr';
import { DatePipe } from '@angular/common';
import { MessageComponent } from '../common/message.component';
import { environmentSettings, KeyCodes } from '../common/constants';
import { ActionFlags, UserPreferences, SpliterConfig, UserMessages, SearchSetting, ToasterType, ApiActionName, Formats } from "./constants";
import { MinusSignToParens } from './custompipe';
import * as jsPDF from 'jspdf';
import 'jspdf-autotable';
import { saveAs } from 'file-saver';
import { MenuItems } from './contextmenu.component';
import { ControlWidth } from '../../directives/controlwidth.directive';

@Injectable()
export abstract class BaseComponent extends ControllerURLMapperComponent implements IDate {
    public customGridConfig: any;
    public logoImage = require("../../../assets/paris_logo_n.png");
    public ogLogo = require("../../../assets/paramount_logo.png")
    public state: State = { skip: 0, take: 20 };
    public GridResult: any[];
    public gridData: GridDataResult;
    public currenturl: string = "/home";
    public searchModel: any;
    ActionFlags: typeof ActionFlags = ActionFlags;
    SearchSetting: typeof SearchSetting = SearchSetting;
    UserPreferences: typeof UserPreferences = UserPreferences;
    preferences: UserPreferences;
    public entity: any;
    public treeEntity: any;
    public message: any;
    public confirmResult: any;
    public isLoading: boolean = false;
    public pageIsInAddEditMode: boolean = false;
    public sub: any;
    public buttonPanelAccess = new ButtonPanelAccess();
    public actualButtonPanelMatrix: ButtonPanelAccess;
    private overrideActualAccessMatrix: ButtonPanelAccess;
    public togglePanel = new TogglePanel();
    public preservesearchcontext: boolean = false;
    public datePipe = new DatePipe('en-US');
    public decimalFormatingForPipe: string = '0.2';
    public disableSaveButton: boolean = false;
    public windowCurrentHeight: number;
    public selectedRow: any;
    public splitHeight: any;
    public kpScrollHeight: any;
    public panSize: number = 0;
    public panSizeMarginForChildPage: number = 0;
    public spliterSepratorSize: number = 10;
    protected mode: string;
    protected minDate: Date = new Date(1970, 0, 1);
    public treeViewHeight: number;
    public isChildComponentRowSelected: boolean = false;
    public currencyPrecision: number = 5;
    public nodes: any;
    public highlightedRows: any[] = [];
    public selectedMenuValue: string;
    public naturalSrce: number = 0;
    public isDownloading: boolean = false;
    public enviOptions = environmentSettings;
    public menuItems: Array<MenuItems> = [];
    public splitterCurrentPosition: any;
    public selectedMenuItem = {
        menuItem: {
            displayName: "", isEnable: false
        },
        dataItem: ""
    };
    public noOfRowsToAddList: Array<{ itemValue: string, itemData: string }> = [{ itemData: "1", itemValue: "1" }, { itemData: "2", itemValue: "2" }, { itemData: "5", itemValue: "5" }, { itemData: "10", itemValue: "10" }];
    @ViewChild('naturalSource') naturalSourceElementView: ElementRef;
    @ViewChild('topResultCtrl') topResultCtrlElementView: ElementRef;
    @ViewChild('topResultDlgCtrl') topResultDlgCtrlElem: ElementRef;
    @ViewChild('advanceSearchElm') advanceSearchElementView: ElementRef;
    @ViewChild('spliAreaHeight') splitAreaHeightElem: ElementRef;
    @ViewChild(ControlWidth) controlWidth: ControlWidth;
    maskInd: any;

    ConvertToStringDateFormat(dt: Date): string {
        if (dt == null || dt == undefined)
            return '';
        if (dt instanceof Date)
            return dt.toLocaleDateString('en-US').replace(/\u200E/g, '');
        else
            return dt;
    }

    ConvertToStringDateFormatFullLength(dt: Date): string {
        if (dt == null || dt == undefined)
            return '';
        if (dt instanceof Date) {
            var mm = dt.getMonth() + 1;
            var dd = dt.getDate();
            return [(mm > 9 ? '' : '0') + mm + '/',
            (dd > 9 ? '' : '0') + dd + '/',
            dt.getFullYear(),
            ].join('');
        }
        else
            return dt;
    }

    ConvertToDateFormat(dt: string): Date {
        if (dt != null)
            return new Date(dt);
        return null;

    }

    public config = {
        pageSize: 20, skip: 0, take: 20, groupable: false, sortable: true, pageable: false, filterable: true, selectable: {
            checkboxOnly: false,
            enabled: true,
            mode: 'single'
        }, height: 500, dynamicHeader: false, subGrid: {
            isSubgrid: false,
            hideHeader: false,
            isStatic: true,
            subGridModel: []
        },
        allPagespdfExport: true, allDataExcelExport: "allData", resizable: true, rowCallback: this.gridrowCallback, id: 'table', screenName: "Home", headerContextMenu: false
    }

    public treeconfig = {
        DisplayField: 'nodeDescription', IdField: 'myIndex', ParentIdField: 'nodeParentId', expandByIdField: 'myIndex', checkByIdField: 'myIndex', selectByIdField: 'myIndex',
        ExpandedMode: "{ mode: 'multiple' }", isHierarchicalData: true, childNodes: 'childNodes', screenName: "Home"
    }

    public group: any[];

    private contractSetupMenuData: Array<{ itemValue: string, itemData: string }> = [{ itemData: "Contract Hierarchy", itemValue: "/participation/setup-contract" },
    { itemData: "Statement Frequency", itemValue: '/participation/setup-contract-stmt-frequency' },
    { itemData: "Active Frequency", itemValue: '/participation/setup-contract-active-frequency' }, { itemData: "Statement Processing Order", itemValue: '/participation/setup-contract-stmt-proc-order' },
    { itemData: "Territory Hierarchy", itemValue: '/participation/setup-contract-terrhierarchy' }, { itemData: " Adjustment Report ", itemValue: '/participation/setup-contract-adjustment-report' }
    ];

    public statementSetupMenuData: Array<{ itemValue: string, itemData: string }> = [{ itemData: "Statement Hierarchy", itemValue: "/participation/setup-stmt" },
    { itemData: "Statement Format", itemValue: "/participation/setup-stmt-format" }, { itemData: "Item Hierarchy", itemValue: "/participation/setup-stmt-itemhierarchy" },
    { itemData: "Schedule A Hierarchy", itemValue: "/participation/setup-stmt-schdahierarchy" }, { itemData: "Adjustment Report", itemValue: "/participation/setup-contract-adjustment-report" },
    { itemData: "Conversion", itemValue: "/participation/setup-stmt-conversion" }, { itemData: "3rd Party Participations", itemValue: "/participation/setup-stmt-3rdParty" },
    { itemData: "Item Snapshot", itemValue: "/participation/setup-stmt-itemsnapshot" }];

    constructor(public _router: Router, private _service: AuthenticationService, public dialogService: DialogService, public toastr: ToastsManager, public vcr: ViewContainerRef, public toastrOptions: ToastOptions, public service: ParisDBService) {
        super();
        this.currenturl = _router.url;
        this.panSize = SpliterConfig.PanSizeMaxHeight;
        this.init();
        this.maskInd = sessionStorage.maskInd;
    }

    init() {
        this.controllerName = this.controllerurlMapper.find(i => i.itemURL === this.currenturl).itemController;
        this.buttonPanelAccess.windowTag = this.controllerurlMapper.find(i => i.itemURL === this.currenturl).winTagId;
    }

    close() {
        this.pageIsInAddEditMode = false;
        if (this.mode == UserMessages.PageModeEdit) {
            this.setTogglePanel(true, true, false);
            this.ChangePanSizeToHalf();
            this.setButtonAccessFromActualPageMatrix();
            this.highlightedRows = [];
            if (this.selectedRow && this.selectedRow.dataItem) {
                this.highlightedRows.push(this.selectedRow.dataItem.myIndex);
            }
        }
        else {
            this.onReturn();
        }
    }

    setTogglePanel(showResult: boolean, showDetail: boolean, showUpdate: boolean) {
        this.togglePanel.ShowPanelResult = showResult;
        this.togglePanel.showPanelDetail = showDetail;
        this.togglePanel.showPanelUpdate = showUpdate;
    }

    loadData(): void {
        if (this.GridResult) {
            this.processGridResultBeforeLoadData();
            this.gridData = { data: this.GridResult, total: this.GridResult.length };
        }
        else
            this.gridData = { data: [], total: 0 };
    }

    public loadDataCustom(griddata) {
        return griddata ? { data: griddata, total: griddata.length } : { data: [], total: 0 };
    }

    resetFilter(): void {
        this.state.filter = undefined;
        this.gridData = { data: this.GridResult, total: this.GridResult.length };
    }

    resetGridState(): void {
        this.state = { skip: 0, take: 20, sort: [], filter: { logic: 'and', filters: [] } };
    }

    public dataStateChange(state: DataStateChangeEvent): void {
        this.state = state;
        this.gridData = process(this.GridResult, this.state);
        this.group = this.state.group;
    }

    getUTCDate(date) {
        return new Date(Date.UTC(date.getFullYear(), date.getMonth(), date.getDate(), date.getHours(), date.getMinutes()))
    }

    differenceWith(array1, array2, prop) {
        return array1.filter(o1 => array2.filter(o2 => o2[prop] === o1[prop]).length === 0);
    }

    public showMessage(content: string, title: string = UserMessages.showMessageTitle, userMessages: Array<string> = null, messageFailed: boolean = false): Observable<DialogResult> {
        const dialog: DialogRef = this.dialogService.open({
            content: MessageComponent,
            actions: [
                { text: "Ok", primary: true }
            ],
            minWidth: 320
        });
        this.handleDialogClose(dialog);
        const messageInfo = dialog.content.instance;
        messageInfo.message = content;
        if (userMessages || messageFailed) {
            messageInfo.userMessages = userMessages ? userMessages.slice(0, userMessages.length - 1) : null;
            messageInfo.title = "Application Error(s)";
            messageInfo.templateType = "error";
        }
        else
            messageInfo.userMessages = null;
        return dialog.result;
    }

    public showConfirmation(content: string = "Are you sure to delete the selected record(s)?", title: string = "Confirmation Message") {
        this.setActiveElementBlur();
        const dialogDeletconfirm: DialogRef = this.dialogService.open({
            content: MessageComponent,
            actions: [
                { text: "Yes", value: true, primary: true },
                { text: "No", value: false }
            ],
            minWidth: 320
        });
        const messageInfo = dialogDeletconfirm.content.instance;
        messageInfo.message = content;
        messageInfo.title = "Application Confirmation Message";
        return dialogDeletconfirm.result;
    }

    public showToastrMessage(content: string, title: string = "Information / Warning", toastertype: ToasterType) {
        this.toastr.setRootViewContainerRef(this.vcr);
        this.toastrOptions.toastLife = 5000;
        this.toastrOptions.positionClass = "toast-top-center";
        this.toastrOptions.showCloseButton = true;
        switch (toastertype) {
            case ToasterType.Success:
                this.toastr.success(content, title, this.toastrOptions);
                break;
            case ToasterType.Error:
                this.toastr.error(content, title, this.toastrOptions);
                break;
            case ToasterType.Warning:
                this.toastr.warning(content, title, this.toastrOptions);
                break;
            case ToasterType.Info:
                this.toastr.info(content, title, this.toastrOptions);
                break;
            default:
                break;
        }
    }

    public handleDialogClose(dlg) {
        this.setActiveElementBlur();
        document.addEventListener("keydown", keyDownTextField, false);
        function keyDownTextField(e) {
            var keyCode = e.keyCode;
            if (keyCode == 13) {
                dlg.close();
                document.removeEventListener('keydown', keyDownTextField, false);
            }
        }
    }

    public GetWindowAccessForUserRole(): void {
        if (this.actualButtonPanelMatrix)
            this.setButtonAccessFromActualPageMatrix();
        else if (this.buttonPanelAccess.EncruptedWindowId != "0" && this.buttonPanelAccess.EncruptedWindowId != "undefined" && (this.buttonPanelAccess.EncruptedWindowId != undefined || this.buttonPanelAccess.PageName)) {
            this._service.GetWindowAccessForUserRole({ EncruptedWindowId: this.buttonPanelAccess.EncruptedWindowId, pageName: this.buttonPanelAccess.PageName, windowTag: this.buttonPanelAccess.windowTag }).subscribe(result => {
                if (result.json().message.status) {
                    var access = result.json().entityList[0];
                    this.actualButtonPanelMatrix = new ButtonPanelAccess();
                    if (!access) {
                        access = [];
                        access.allowInsert = access.allowDelete = access.allowUpdate = access.allowCopy = access.allowView = false;
                    }
                    this.actualButtonPanelMatrix.AllowAdd = (this.overrideActualAccessMatrix && this.overrideActualAccessMatrix.DisableAdd) ? false : access.allowInsert;
                    this.actualButtonPanelMatrix.AllowDelete = (this.overrideActualAccessMatrix && this.overrideActualAccessMatrix.DisableDelete) ? false : access.allowDelete;
                    this.actualButtonPanelMatrix.AllowEdit = (this.overrideActualAccessMatrix && this.overrideActualAccessMatrix.DisableEdit) ? false : access.allowUpdate;
                    this.actualButtonPanelMatrix.AllowCopy = access.allowCopy;
                    this.actualButtonPanelMatrix.AllowView = access.allowView;
                    this.setButtonAccessFromActualPageMatrix();
                    this.postGetWindowAccessForUserRoleSuccess();
                }
                else {
                    this.showMessage(result.json().message.lastUserMessage);
                    this.isLoading = false;
                }
            }, errData => { this.isLoading = false; });
        }
        else {
            this.disableAllButtons();
            this.service.PostData({ errorSource: 'GetWindowAccessForUserRole', errorDetail: 'unable to fetch data for GetWindowAccessForUserRole due to data missing', errorStackTrace: JSON.stringify(this.buttonPanelAccess) }, 'SharedServices', 'LogClientError').subscribe(result => { }, errData => { });
        }
    }

    public postGetWindowAccessForUserRoleSuccess() { }

    public overrideActualAccessControl(disableAdd: boolean, disableEdit: boolean, disableDelete: boolean) {
        this.overrideActualAccessMatrix = new ButtonPanelAccess();
        this.overrideActualAccessMatrix.DisableAdd = disableAdd;
        this.overrideActualAccessMatrix.DisableEdit = disableEdit;
        this.overrideActualAccessMatrix.DisableDelete = disableDelete;
    }

    protected setButtonAccessFromActualPageMatrix() {
        if (this.actualButtonPanelMatrix) {
            this.buttonPanelAccess.AllowAdd = this.buttonPanelAccess.DisableAdd ? false : this.actualButtonPanelMatrix.AllowAdd;
            this.buttonPanelAccess.AllowCopy = this.actualButtonPanelMatrix.AllowCopy;
            this.buttonPanelAccess.AllowDelete = this.buttonPanelAccess.DisableDelete ? false : this.actualButtonPanelMatrix.AllowDelete;
            this.buttonPanelAccess.AllowEdit = this.buttonPanelAccess.DisableEdit ? false : this.actualButtonPanelMatrix.AllowEdit;
            this.buttonPanelAccess.AllowView = this.actualButtonPanelMatrix.AllowView;
        }
        else
            this.disableAllButtons();
        this.postSetButtonPanelAccess();
    }

    public postSetButtonPanelAccess() { };

    protected disableAllButtons() {
        this.buttonPanelAccess.AllowAdd = false;
        this.buttonPanelAccess.AllowCopy = false;
        this.buttonPanelAccess.AllowDelete = false;
        this.buttonPanelAccess.AllowEdit = false;
        this.buttonPanelAccess.AllowView = false;
    }

    public setWindowAccessId(globalSettings: any, defaultAdd: boolean = false) {
        if (globalSettings != null && globalSettings.routeWinIdMapping != null) {
            var detail = globalSettings.routeWinIdMapping.find(i => i.routeLink == this.currenturl);
            if (detail != null) {
                this.buttonPanelAccess.WindowId = detail.winid;
                this.buttonPanelAccess.EncruptedWindowId = detail.winidencrypted;
                this.buttonPanelAccess.PageName = detail.pageName;
                this.setButtonPanelAccess(defaultAdd, true, true);
            }
        }
    }

    public SetSpliterHeight(windowInnerHeight) {
        var diffHeight = 0;
        if (this.naturalSourceElementView != undefined) {
            diffHeight = this.naturalSourceElementView.nativeElement.offsetHeight;
            this.splitHeight = windowInnerHeight - (diffHeight + SpliterConfig.HeaderHeightForNS);
        }
        else {
            this.splitHeight = windowInnerHeight - (diffHeight + SpliterConfig.HeaderHeight);
        }
        if (this.advanceSearchElementView != undefined) {
            diffHeight = this.advanceSearchElementView.nativeElement.offsetHeight;
            this.splitHeight = this.splitHeight - (diffHeight + 10);
        }
    }

    public adjstVAEPanelHeighIntHorzMode(windowInnerHeight) {
        let nsHeight = 0,
            kFooterHeight = 0;
        if (this.naturalSourceElementView != undefined) {
            nsHeight = this.naturalSourceElementView.nativeElement.offsetHeight;
            if (document.querySelector(".kendo-panel-footer") != undefined) {
                kFooterHeight = (<HTMLElement>document.querySelector(".kendo-panel-footer")).offsetHeight;
            }
            let totalHeightToMinus = nsHeight + kFooterHeight + SpliterConfig.HeaderHeightForNS;
            this.kpScrollHeight = windowInnerHeight - (totalHeightToMinus);
        }
        else {
            if (document.querySelector(".kendo-panel-footer") != undefined) {
                kFooterHeight = (<HTMLElement>document.querySelector(".kendo-panel-footer")).offsetHeight;
            }
            let totalHeightToMinus = nsHeight + kFooterHeight + SpliterConfig.HeaderHeight;
            this.kpScrollHeight = windowInnerHeight - (totalHeightToMinus);
        }
    }

    public ChangePanSizeToHalf() {
        if (this.splitterCurrentPosition)
            this.panSize = this.splitterCurrentPosition;
        else
            this.panSize = SpliterConfig.PanSizeHalfHeight;
        if (window.innerWidth >= 768)
            if (document.querySelector('kendo-dialog') == undefined || (document.querySelector('kendo-dialog') != undefined &&
                document.querySelector('kendo-dialog').classList.contains("hide")))
                this.enviOptions.toggleMainMenu = false;
    }

    public ChangePanSizeToMax(togglemenu: boolean = false) {
        this.panSize = SpliterConfig.PanSizeMaxHeight;
        if (window.innerWidth >= 768)
            if (document.querySelector('kendo-dialog') == undefined || (document.querySelector('kendo-dialog') != undefined &&
                document.querySelector('kendo-dialog').classList.contains("hide")))
                this.enviOptions.toggleMainMenu = false;
    }

    public ChangePanSizeToMin() {
        this.panSize = (SpliterConfig.PanSizeMinHeight + this.panSizeMarginForChildPage);
        if (window.innerWidth >= 768)
            this.enviOptions.toggleMainMenu = true;
    }

    public onDrag(data) {
        this.splitterCurrentPosition = this.panSize = data[0];
        if (this.controlWidth)
            this.controlWidth.splitResize();
    }

    public gridrowCallback(context: RowClassArgs) { }

    public setPansize(flag: string) {
        if (flag == "Add")
            this.ChangePanSizeToMax();
        else
            this.ChangePanSizeToHalf();
    }

    public onReturn() {
        if (this.mode == UserMessages.PageModeEdit) {
            this.setTogglePanel(true, true, false);
            this.ChangePanSizeToHalf();
        }
        else {
            this.setTogglePanel(true, false, false);
            this.ChangePanSizeToMax();
            this.selectedRow = null
            this.highlightedRows = [];
        }
        if (this.entity)
            this.entity.Flag = 0;
        this.setButtonAccessFromActualPageMatrix();
        this.postOnReturn();
        this.mode = null;
    }

    public postOnReturn() {
    }

    public tDropdwnActiveFunc(event) {
        event.target.classList.toggle("t-dropdwn-active");
        event.target.classList.toggle("icon-disble-filter");
    }

    public SetTreeNodeAsActive(nodepath: any) {
        const nodeIds = {};
        nodepath.forEach((nodeId) => {
            nodeIds[nodeId] = true;
        });
        return nodeIds;
    }

    public resizeFlyOffSearch(extraPadd, render) {
        setTimeout(() => {
            if (this.topResultCtrlElementView != undefined) {
                const prntH = render.parentNode(this.topResultCtrlElementView.nativeElement);
                this.config.height = prntH.offsetHeight - (this.topResultCtrlElementView.nativeElement.offsetHeight + extraPadd);
            }
            if (this.topResultDlgCtrlElem != undefined) {
                const prntH = render.parentNode(this.topResultDlgCtrlElem.nativeElement);
                this.customGridConfig.height = prntH.offsetHeight - (this.topResultDlgCtrlElem.nativeElement.offsetHeight + extraPadd);
            }
        }, 100);
    }

    public disableEditDeletewithNoResult() {
        if (this.GridResult && this.GridResult.length > 0) {
            this.buttonPanelAccess.DisableEdit = false;
            this.buttonPanelAccess.DisableDelete = false;
            this.GetWindowAccessForUserRole();
        }
        else {
            this.buttonPanelAccess.DisableEdit = true;
            this.buttonPanelAccess.DisableDelete = true;
            this.GetWindowAccessForUserRole();
            this.ChangePanSizeToMax();
        }
    }

    public setButtonPanelAccess(disableAdd, disableEdit, disableDelete) {
        this.buttonPanelAccess.DisableAdd = disableAdd;
        this.buttonPanelAccess.DisableEdit = disableEdit;
        this.buttonPanelAccess.DisableDelete = disableDelete;
        if (this.GridResult && this.GridResult.length == 0) {
            if (!this.buttonPanelAccess.DisableEdit)
                this.buttonPanelAccess.DisableEdit = true;
            if (!this.buttonPanelAccess.DisableDelete)
                this.buttonPanelAccess.DisableDelete = true;
        }
        this.GetWindowAccessForUserRole();
    }

    public getItemDataFromContainer(lstContainer, value) {
        return value ? lstContainer && lstContainer.length > 0 ? (lstContainer.find(i => i.itemValue == value) != null ? lstContainer.find(i => i.itemValue == value).itemData : '') : '' : '';
    }

    public getItemValueFromContainer(lstContainer, data) {
        return data ? lstContainer && lstContainer.length > 0 ? (lstContainer.find(i => i.itemData.trim() == data.trim()) != null ? lstContainer.find(i => i.itemData.trim() == data.trim()).itemValue : 0) : 0 : 0;
    }

    public getFirstItemDataFromContainer(lstContainer) {
        return lstContainer ? lstContainer.length > 0 ? lstContainer[0].itemData : '' : ''
    }

    public getFirstItemValueFromContainer(lstContainer) {
        return lstContainer ? lstContainer.length > 0 ? lstContainer[0].itemValue : '' : ''
    }

    public getItemAbbrivationFromContainer(lstContainer: Array<ItemDataComplex>, value: string) {
        return value ? lstContainer && lstContainer.length > 0 ? (lstContainer.find(i => i.itemValue.trim() == value.trim()) != null ? lstContainer.find(i => i.itemValue.trim() == value.trim()).itemAbbreviation : '') : '' : '';
    }

    public getItemFromContainer(lstContainer, value: string, isStringValue: boolean = true) {
        if (isStringValue)
            return (lstContainer.find(i => i.itemValue.trim() == value.trim()));
        else
            return (lstContainer.find(i => i.itemValue == value));
    }

    public setTreeViewHeight(extraPadding: number): number {
        if (this.splitAreaHeightElem != undefined)
            return this.splitAreaHeightElem.nativeElement.offsetHeight - (extraPadding);

    }

    public setGridViewHeight(extraPadding: number): number {
        let result = 0;
        if (this.splitAreaHeightElem != undefined) {
            result = this.splitAreaHeightElem.nativeElement.offsetHeight - (extraPadding)
        }
        if (this.topResultCtrlElementView != undefined) {
            result = this.splitAreaHeightElem.nativeElement.offsetHeight - (extraPadding + this.topResultCtrlElementView.nativeElement.offsetHeight);
        }
        return result;
    }

    public getGridData(searchContext: any) {
        this.isLoading = true;
        this.gridData = null;
        this.GridResult = null;
        if (this.mode != UserMessages.PageModeEdit)
            this.selectedRow = null;
        this.service.SearchData(searchContext, this.controllerName).subscribe(result => {
            if (result.json().message.status) {
                this.GridResult = result.json().entityList;
                if (this.selectedRow)
                    this.onSelectGridRow(this.selectedRow);
                else
                    this.onReturn();
                this.disableEditDeletewithNoResult();
                this.preLoadGridData();
                this.loadData();
                this.postLoadGridData();
            }
            else {
                this.showMessage(result.json().message.lastUserMessage, UserMessages.showMessageTitle, result.json().message.errorSource ? result.json().message.userMessages : null, result.json().message.errorSource ? true : false);
                this.loadData();
            }
            this.isLoading = false;
        }, errData => { this.isLoading = false });
    }

    public bindGrid(result) {
        this.gridData = null;
        this.GridResult = null;
        if (this.mode != UserMessages.PageModeEdit)
            this.selectedRow = null;
        this.message = result.json != undefined ? result.json().message : result.message;
        if (this.message.status) {
            this.GridResult = result.entityList ? result.entityList : result.json().entityList;
            if (this.selectedRow)
                this.onSelectGridRow(this.selectedRow);
            else
                this.onReturn();
            this.disableEditDeletewithNoResult();
            this.preLoadGridData();
            this.loadData();
            this.postLoadGridData();
        }
        else {
            this.showMessage(this.message.lastUserMessage, UserMessages.showMessageTitle, this.message.userMessages);
            this.loadData();
        }
    }

    public processGridResultBeforeLoadData() { }

    public getGridSelectedRecord(searchContext): void {
        this.isLoading = true;
        this.service.SearchDataForDetail(searchContext, this.controllerName).subscribe(result => {
            if (result.json().message.status)
                this.entity = result.json().entity;
            else if (!result.json().message.status && (result.json().message.lastUserMessage == '' || result.json().message.lastUserMessage == 'No User Messages Set')) {
                this.isLoading = false;
            }
            else {
                this.isLoading = false;
                this.showMessage(result.json().message.lastUserMessage, UserMessages.showMessageTitle, result.json().message.userMessages);
            }  
            this.postSelectedRecord();
            this.isLoading = false;
        },
            function (error) { this.isLoading = false; });
    }

    public deleteGridSelectedRecord(): void {
        this.isLoading = true;
        this.service.DeleteByEntity(this.entity, this.controllerName).subscribe(result => {
            this.message = result.json();
            if (this.message.status) {
                this.setTogglePanel(true, false, false);
                this.ChangePanSizeToMax();
                this.mode = null;
                this.showToastrMessage(this.message.lastUserMessage, '', ToasterType.Success);
                this.selectedRow = null;
                this.highlightedRows = [];
                this.postonDeleteGridRow();
            }
            else
                this.showMessage(this.message.lastUserMessage, UserMessages.showMessageTitle, this.message.userMessages);
            this.isLoading = false;
        },
            function (error) { this.isLoading = false; });
    }

    public getTreeData(searchContext: any, controllerName = this.controllerName) {
        this.service.SearchData(searchContext, controllerName).subscribe(result => {
            if (result.json().message.status) {
                this.nodes = result.json().entityList[0].treeViewData;
                this.isLoading = false;
                this.onReturn();
                this.postLoadTreeData(searchContext);
            }
            else {
                this.showToastrMessage(result.json().message.lastUserMessage, '', ToasterType.Info);
                this.isLoading = false;
            }
        }, errData => { this.isLoading = false; });
    }

    public postLoadGridData() { }

    public preLoadGridData() { }

    public postLoadTreeData(searchContext: any) { }

    public postSelectedRecord() { }

    public postonSelectGridRow(e) { }

    public postonDoubleClickGridRow(e) { }

    public postclickAddRecord() { }

    public postclickUpdateRecord() { }

    public postInsertUpdateGrid() { }

    public postInsertUpdateFailGrid() { }

    public postonDeleteGridRow() { }

    public onSelectGridRow(e) {
        this.ChangePanSizeToHalf();
        this.setDataItem(e);
        this.postonSelectGridRow(e);
    }

    public onDoubleClickGridRow(e) {
        this.ChangePanSizeToMin();
        this.setDataItem(e);
        this.postonDoubleClickGridRow(e);
    }

    public setDataItem(e) {
        this.selectedRow = e;
        this.entity = e.dataItem;
        this.setTogglePanel(true, true, false);
        this.setGridScrollPositionRightClick(e);
    }

    public onClickAddRecord() {
        this.disableAllButtons();
        this.mode = UserMessages.PageModeAdd;
        this.entity.Flag = this.ActionFlags.Add;
        this.setTogglePanel(true, true, true);
        this.selectedRow = null;
        this.ChangePanSizeToMin();
        this.postclickAddRecord();
        this.highlightedRows = [];
    }

    public onClickUpdateRecord() {
        if (this.selectedRow) {
            this.disableAllButtons();
            this.mode = UserMessages.PageModeEdit;
            this.entity.Flag = this.ActionFlags.Update;
            this.setTogglePanel(true, true, true);
            this.ChangePanSizeToMin();
            this.postclickUpdateRecord();
            this.setGridScrollPosition();

        }
        else
            this.showMessage(UserMessages.SelectRowFromGrid, UserMessages.showMessageTitle);
    }

    public onClickDeleteRecord(confirmationMessageContent?: string) {
        if (this.selectedRow) {
            this.showConfirmation(confirmationMessageContent).subscribe(result => {
                this.confirmResult = result;
                if (this.confirmResult.value) {
                    this.deleteGridSelectedRecord();
                }
            });
        }
        else
            this.showMessage(UserMessages.OnDeleteNoRecordSelectedError);
    }

    public onClickSaveRecord(newUpdatedEntity) {
        this.disableSaveButton = true;
        this.isLoading = true;
        this.service.InsertUpdateData(newUpdatedEntity, this.controllerName).subscribe(result => {
            this.message = result.json();
            this.disableSaveButton = false;
            if (this.message.status) {
                this.close();
                this.postInsertUpdateGrid();
                if (this.message.userMessages.length == 1)
                    this.showToastrMessage(this.message.lastUserMessage, '', ToasterType.Success);
            }
            else {
                this.showMessage(this.message.lastUserMessage, UserMessages.showMessageTitle, this.message.userMessages).subscribe(result => {
                    this.postInsertUpdateFailGrid();
                });
            }
            this.isLoading = false;
            this.setButtonAccessFromActualPageMatrix();
        },
            function (error) { this.isLoading = false; this.setButtonAccessFromActualPageMatrix(); });
    }

    public onClickResetSearch(globalSettings: any, renderer: any) {
        this.GridResult = null;
        this.gridData = null;
        this.mode = null;
        this.togglePanel.showAdvancedSearch = false;
        globalSettings.isSearchReset = true;
        this.onReset();
        if (this.preservesearchcontext) {
            this.service.DeleteUserPrefernces({ "preferenceKey": "SearchDefinition" }, this.controllerName).subscribe(result => {
                this.showToastrMessage(result.json().lastUserMessage, "Information", ToasterType.Info);
            });
        }
        this.setWindowAccessId(globalSettings);
    }

    public clearFlyOffSearch(event, source) {
        event.target.previousElementSibling.previousElementSibling.value = "";
        const elem = event.target.parentNode.querySelector(".cust-side-btn");
        elem.setAttribute("tabindex", "0");
        elem.focus();
        function handler(e) {
            elem.removeEventListener("keydown", handler);
            elem.removeEventListener("click", handler);
            elem.removeAttribute("tabindex");
            if (e.key == "Enter")
                setTimeout(function () { elem.click(); }, 100);
        }
        elem.addEventListener('keydown', handler, false);
        elem.addEventListener('click', handler, false);
        this.postClearFlyOffSearch(source);
    }

    public postClearFlyOffSearch(source) {
    }

    public onWindowResize(event) {
        this.SetSpliterHeight(window.innerHeight);
        this.windowCurrentHeight = window.innerHeight;

    }

    public setActiveElementBlur() {
        if (document.activeElement)
            (<HTMLElement>document.activeElement).blur();
    }

    public getInputfocusElem() {
    }

    public IsAlphaNumeric(data) {
        let pattern = new RegExp("^[a-zA-Z0-9_]*$");
        return pattern.test(data);
    }

    public GetPreferenceDetails() {
        this.isLoading = true;
        this.service.GetData({ "preferenceKey": "SearchDefinition" }, this.controllerName, ApiActionName.GetUserPreferences).subscribe(result => {
            if (result.json().preferenceValue == null)
                this.isLoading = false;
            else {
                this.searchModel = JSON.parse(result.json().preferenceValue)
                this.postGetPreferenceDetails();
            }
        }, errData => { this.isLoading = false });
    }

    protected postGetPreferenceDetails() { }

    public onReset() {
        this.pageIsInAddEditMode = false;
        this.onReturn();
    }

    public populateMySelection(mySelectionContainer) {
        mySelectionContainer = [];
        let j: number = 0;
        for (var i = 1; i <= this.GridResult.length; i++) {
            if (this.GridResult[i - 1].checked == true) {
                j++;
                mySelectionContainer[j] = this.GridResult[i - 1];
            }
        }
    }

    public getDateDifferenceInYears(FromDate, ToDate) {
        var diff = (FromDate.getTime() - ToDate.getTime()) / 1000;
        diff /= (60 * 60 * 24);
        return Math.abs(diff / 365);
    }

    public convertDateToYYYYMMDDFormat(date: Date, seprator = '') {
        return (date.getFullYear().toString() + seprator + ("0" + (date.getMonth() + 1).toString()).slice(-2) + seprator + ("0" + date.getDate().toString()).slice(-2))
    }

    public getDateDifferenceInHHHMMSS(fromDate, toDate, fmt: string = "") {
        if (fromDate && toDate && toDate > fromDate) {
            var seconds = (toDate.getTime() - fromDate.getTime()) / 1000;
            var hours = parseInt((seconds / 3600).toString());
            seconds = seconds % 3600;
            var minutes = parseInt((seconds / 60).toString());
            seconds = seconds % 60;
            if (fmt == "hrsminssecs")
                return ((hours.toString() + " hrs ") + (minutes.toString() + " mins ") + (seconds.toString() + " secs"));
            else
                return (((hours.toString().length == 1 ? "00" : (hours.toString().length == 2 ? "0" : "")) + hours.toString()) + ":" + ((minutes.toString().length == 1 ? "0" : "") + minutes.toString()) + ":" + (((seconds.toString().length == 1 ? "0" : "") + seconds.toString())));
        }
        else
            return (fmt == "" ? "000:00:00" : "0 hrs 0 mins 0 secs");
    }

    public navigateToParentChildPage(globalSettings: any, zone: any) {
        let window = this.controllerurlMapper.find(i => i.itemURL == globalSettings.currentScreen.routelink);
        globalSettings.winTagId = window.winTagId;
        globalSettings.winTagDesc = window.winTagDesc;
        zone.run(() =>
            this._router.navigate([globalSettings.currentScreen.routelink]));
    }

    public setTreeScrollPosition() {
        setTimeout(() => {
            if (document.querySelector(".node-content-wrapper-focused") != undefined) {
                let focusedNode = <HTMLElement>document.querySelector(".node-content-wrapper-focused");
                document.querySelector(".tree-vert-scroll").scrollTop = focusedNode.offsetTop;
            }
        }, 50);
    }

    public setGridScrollPosition() {
        setTimeout(() => {
            if (document.querySelector(".k-state-selected") != undefined) {
                let selectedRow = (<HTMLScriptElement[]><any>document.querySelectorAll(".k-state-selected"));
                let selectedVirtualContent = (<HTMLScriptElement[]><any>document.querySelectorAll(".k-virtual-content"));
                for (let i = 0; i < selectedVirtualContent.length; i++) {
                    if (selectedRow[i])
                        selectedRow[i].scrollIntoView({ block: "start", inline: "start" });
                    if (document.querySelector("context-menu kendo-popup") != undefined)
                        (<HTMLElement>document.querySelector("context-menu kendo-popup")).style.top = selectedRow[i].getBoundingClientRect().top + "px";
                }
            }
        }, 50);
    }

    public setScrollPosition(id) {
        setTimeout(() => {
            let selectedRow = (<HTMLScriptElement><any>document.querySelector("[id = " + id + "]"));
            if (selectedRow)
                selectedRow.scrollIntoView({ block: "start", inline: "start" });
        }, 50);
    }

    public setGridScrollPositionRightClick(e) {
        setTimeout(() => {
            if (e.originalEvent) {
                let selectedRow = e.originalEvent.target.parentElement;
                if (selectedRow.classList.contains("k-state-selected")) {
                    selectedRow.scrollIntoView({ block: "start", inline: "start" });
                    if (document.querySelector("context-menu kendo-popup") != undefined) {
                        let elm = (<HTMLElement>document.querySelector("context-menu kendo-popup"));
                        let gridElem = selectedRow.closest(".k-grid-virtual").getBoundingClientRect();
                        elm.style.top = selectedRow.getBoundingClientRect().top + "px";
                        let contextMenuPos = elm.getBoundingClientRect().top + elm.getBoundingClientRect().height;
                        let gridXPosition = gridElem.height + gridElem.top;
                        if (contextMenuPos > gridXPosition)
                            elm.style.top = (selectedRow.getBoundingClientRect().top - elm.getBoundingClientRect().height) + "px";
                        if (elm.getBoundingClientRect().top < 0)
                            elm.style.top = (-(elm.getBoundingClientRect().top)) + "px";
                    }
                }
            }
        }, 50);
    }

    public cloneGridConfig() {
        return {
            pageSize: this.config.pageSize, skip: this.config.skip, take: this.config.take, groupable: this.config.groupable, sortable: this.config.sortable, pageable: this.config.pageable, filterable: this.config.filterable,
            selectable: {
                checkboxOnly: this.config.selectable.checkboxOnly,
                mode: this.config.selectable.mode
            }, subGrid: {
                isSubgrid: this.config.subGrid.isSubgrid,
                hideHeader: this.config.subGrid.hideHeader,
                isStatic: this.config.subGrid.isStatic,
                subGridModel: this.config.subGrid.subGridModel
            }, height: this.config.height,
            allPagespdfExport: this.config.allPagespdfExport, allDataExcelExport: this.config.allDataExcelExport, resizable: this.config.resizable, rowCallback: this.gridrowCallback
        }
    }

    public isValidDateRange(label: string, startDate: Date, startRange: number = 1900, endRange: number = 2078): boolean {
        if (startDate.getFullYear() > endRange || startDate.getFullYear() < startRange) {
            this.showMessage(label + " " + "Year should range between " + startRange + " and " + endRange);
            return false;
        }
        return true;
    }

    public ConvertToStringDate(dateString: string, seperator: string = "/"): string {
        if (dateString) {
            let parts = dateString.split(seperator)
            if (parts.length == 3) {
                let result = new Array();
                parts.forEach((p, i) => {
                    i <= 1 ? result.push(("0" + p).slice(-2)) : result.push(p);
                });
                return result.join(seperator);
            }
            else return null;
        }
        else
            return null
    }

    public validateDate(dateString) {
        if (dateString) {
            var monthfield = dateString.split("/")[0];
            var dayfield = dateString.split("/")[1];
            var yearfield = dateString.split("/")[2];
            var dayobj = new Date(yearfield, monthfield - 1, dayfield)
            if ((dayobj.getMonth() + 1 != monthfield) || (dayobj.getDate() != dayfield) || (dayobj.getFullYear() != yearfield))
                return false;
            else
                return true;
        }
        else
            return true;
    }

    public loaderActivator(value) {
        this.isLoading = value;
    }

    public getItemData(lstContainer, value, defaultData = '') {
        return lstContainer && lstContainer.length > 0 ? (lstContainer.find(i => i.itemValue == value) != null ? lstContainer.find(i => i.itemValue == value).itemData : defaultData) : defaultData;
    }

    public getItemValue(lstContainer, data, defaultValue = 0) {
        return lstContainer && lstContainer.length > 0 ? (lstContainer.find(i => i.itemData.trim() == data.trim()) != null ? lstContainer.find(i => i.itemData.trim() == data.trim()).itemValue : defaultValue) : defaultValue;
    }

    protected onClickPDF(columns, data, checkboxRefColumn, reportHeader = null) {
        if (this.isDownloading)
            return false;
        this.isDownloading = true;
        let columnForReports = [];
        var rows = [];

        if (checkboxRefColumn)
            columnForReports.push({ title: "Selected", dataKey: checkboxRefColumn, format: 'bool' })

        columns.forEach((d) => {
            if (!d.hidden && d.width > 0) {
                if (d.template)
                    columnForReports.push({ title: d.title, dataKey: d.field, format: 'bool' })
                else if (d.format == '{0:d}')
                    columnForReports.push({ title: d.title, dataKey: d.field, format: 'date' })
                else if (d.format == '{0:MM/dd/yyyy HH:mm:ss}')
                    columnForReports.push({ title: d.title, dataKey: d.field, format: 'dateTime' })
                else if (d.filter == 'numeric')
                    columnForReports.push({ title: d.title, dataKey: d.field, format: 'numeric', type: d.format });
                else
                    columnForReports.push({ title: d.title, dataKey: d.field, format: '' })
            }
        });

        var pdfData = JSON.parse(JSON.stringify(data));

        for (var i = 0; i < pdfData.length; i++) {
            columnForReports.forEach((d) => {
                if (pdfData[i][d.dataKey] == null)
                    pdfData[i][d.dataKey] = '';
                else
                    switch (d.format) {
                        case 'bool':
                            pdfData[i][d.dataKey] = (pdfData[i][d.dataKey] == 'true' || pdfData[i][d.dataKey] == '1') ? 'Yes' : 'No';
                            break;
                        case 'date':
                            var datePipe = new DatePipe('en-US');
                            pdfData[i][d.dataKey] = this.ConvertToStringDateFormat(new Date(datePipe.transform(pdfData[i][d.dataKey], Formats.DateFormat)));
                            break;
                        case 'dateTime':
                            var datePipe = new DatePipe('en-US');
                            pdfData[i][d.dataKey] = this.ConvertToStringDateTimeFormat(new Date(datePipe.transform(pdfData[i][d.dataKey], Formats.DateTimeFormat)));
                            break;
                        case 'numeric':
                            let minusPipe = new MinusSignToParens();
                            if (d.type == '{0:n}')
                                pdfData[i][d.dataKey] = pdfData[i][d.dataKey] > 0 ? 0 : minusPipe.numberWithCommas(pdfData[i][d.dataKey]);
                            else if (d.type == '{0:n2}') {
                                let minusPipe = new MinusSignToParens();
                                pdfData[i][d.dataKey] = minusPipe.transform(pdfData[i][d.dataKey]);
                            }
                            else if (d.type == '{0:d}')
                                pdfData[i][d.dataKey] = this.currencyFormat(pdfData[i][d.dataKey]);
                            break;
                        default:
                            pdfData[i][d.dataKey] = pdfData[i][d.dataKey].toString().replace("’", "'");
                            break;
                    }
            });
        }

        var vfontSize = 8;
        if (columnForReports.length > 11) { vfontSize = 7; }
        var doc = new jsPDF('l', 'pt');
        var totalPagesExp = "{total_pages_count_string}";
        var tableHeight = 0;
        var headerColWidth = 0;
        if (reportHeader)
            headerColWidth = Math.max.apply(Math, reportHeader.map(function (o) { return o.name.length; })) + 64;
        var pageContent = function (data) {
            if (reportHeader) {
                var x = data.settings.margin.left;
                var y = 20;
                var str = "Page " + data.pageCount;
                var pageHeight = doc.internal.pageSize.height || doc.internal.pageSize.getHeight();
                doc.setFontSize(10);
                doc.setTextColor(100);
                reportHeader.forEach((d) => {
                    if (!d.name)
                        doc.text(d.value, d.alignment == "center" ? (doc.internal.pageSize.getWidth() / 2) - (doc.getStringUnitWidth(d.name + d.value) * doc.internal.getFontSize() / 2) : x, y);
                    else {
                        doc.setFontStyle("bold");
                        doc.text(d.name, d.alignment == "center" ? (doc.internal.pageSize.getWidth() / 2) - (doc.getStringUnitWidth(d.name + d.value) * doc.internal.getFontSize() / 2) : x, y);
                        doc.setFontStyle("normal");
                        doc.text(d.value ? d.value : '', d.alignment == "center" ? ((doc.internal.pageSize.getWidth() / 2) - (doc.getStringUnitWidth(d.name + d.value) * doc.internal.getFontSize() / 2) + headerColWidth) : (x + headerColWidth), y);
                    }
                    y = y + 10;
                });
                if (typeof doc.putTotalPages === 'function')
                    str = str + " of " + totalPagesExp;
                doc.text(str, x, y);
            }
        }
        if (reportHeader) {
            reportHeader.forEach((d) => {
                tableHeight = tableHeight + doc.getTextDimensions(d.value).h;
            });
        }

        doc.autoTable(columnForReports, pdfData, {
            styles: {
                overflow: 'linebreak',
                fontSize: vfontSize,
            },
            theme: 'grid',
            tableWidth: 'auto',
            columnWidth: 'auto',
            margin: { top: reportHeader ? (tableHeight + 20) : 10, bottom: 10, left: 10, right: 10 },
            pageBreak: 'auto',
            headerStyles: { fillColor: isDevMode() ? [191, 87, 0] : [0, 113, 181] },
            addPageContent: reportHeader ? pageContent : '',
        });

        if (typeof doc.putTotalPages === 'function') {
            doc.putTotalPages(totalPagesExp);
        }
        doc.save('GridPDFData.pdf');
        columnForReports = rows = pdfData = null;
        this.isDownloading = false;
    }

    public currencyFormat(num) {
        return num.toFixed(2).replace(/(\d)(?=(\d{3})+(?!\d))/g, "1,")
    }

    public ConvertToStringDateTimeFormat(dt: Date): string {
        if (dt == null || dt == undefined)
            return '';
        if (dt instanceof Date)
            return dt.toLocaleDateString('en-US').replace(/\u200E/g, '') + dt.toLocaleTimeString('en-US', { hour12: false });
        else
            return dt;
    }

    public shimZeros(value: number): string {
        if (value == null || value == undefined)
            return '';
        else
            return value.toString();
    }

    public numberRangeValidation(input: number, min: number, max: number, msg: string): boolean {
        if (!(input >= min && input <= max)) {
            this.showMessage(msg + ' should range only between ' + min.toLocaleString(undefined, { minimumFractionDigits: 0, maximumFractionDigits: 4 }) + ' and ' + max.toLocaleString(undefined, { minimumFractionDigits: 0, maximumFractionDigits: 4 }));
            return false;
        }
        else
            return true;
    }


    public numberRangeValidationWithFocus(input: number, minRange: number, maxRange: number, msg: string, ctrlIdToFocus: string): boolean {
        if (input != null && !(input >= minRange && input <= maxRange)) {
            this.showMessage(msg).subscribe(result => {
                this.setFocusAfterValidation(ctrlIdToFocus);
            });
            return false;
        }
        else
            return true;
    }

    public getDaysDue(freqcode) {
        if (freqcode == "1475" || freqcode == "1362" || freqcode == "1534")
            return 120;
        else if (freqcode == "1361")
            return 45;
        else if (freqcode == "1363")
            return 60;
    }

    public convertDayIdTommddyyyy(dayId) {
        return dayId.length == 8 ? dayId.slice(4, 6) + "/" + dayId.slice(2, 4) + "/" + dayId.slice(0, 4) : "";
    }

    public onMenuItemClicked(e) {
    }

    public ConvertToStringTimeFormat(value: string, includeSec: boolean): string {
        var H = +value.substring(0, 2);
        var h = H % 12 || 12;
        var ampm = (H < 12 || H === 24) ? " AM" : " PM";
        if (includeSec)
            return (h + value.substr(value.indexOf(":"), 3) + value.substr(value.lastIndexOf(":"), 3) + ampm);
        else
            return (value = h + value.substr(value.indexOf(":"), 3) + ampm);
    }

    public downloadS3File(fileName, appKeyName, displayFileName: string = null) {
        this.isLoading = true;
        this.service.GetBlobData({ appKeyName: appKeyName, fileName: fileName }, this.controllerName, "DownloadS3File").subscribe((blob) => {
            let header = blob.headers.toJSON();
            if ((header['content-type'] && (header["content-type"][0] == "application/json; charset=utf-8")) || (header["Content-Type"] && (header["Content-Type"][0] == "application/json; charset=utf-8"))) {
                var reader = new FileReader();
                let msgText;
                reader.onload = function (e) { msgText = reader.result; };
                reader.readAsText(blob._body);
                setTimeout(() => {
                    this.message = JSON.parse(msgText);
                    if (this.message && this.message.status == false)
                        this.showMessage(this.message.lastUserMessage, UserMessages.showMessageTitle, this.message.userMessages);
                }, 300);
            }
            else
                saveAs(blob._body, displayFileName ? displayFileName : fileName, { type: 'application/octet-stream' });
            this.postDownloadFile(fileName);
            this.isLoading = false;
        }, errData => { this.isLoading = false; });
    }


    public downLoadFile(fileName, appKeyName, displayFileName: string = null) {
        this.isLoading = true;
        this.service.GetBlobData({ appKeyName: appKeyName, fileName: fileName }, this.controllerName, "DownloadFile").subscribe((blob) => {
            let header = blob.headers.toJSON();
            if ((header['content-type'] && (header["content-type"][0] == "application/json; charset=utf-8")) || (header["Content-Type"] && (header["Content-Type"][0] == "application/json; charset=utf-8"))) {
                var reader = new FileReader();
                let msgText;
                reader.onload = function (e) { msgText = reader.result; };
                reader.readAsText(blob._body);
                setTimeout(() => {
                    this.message = JSON.parse(msgText);
                    if (this.message && this.message.status == false)
                        this.showMessage(this.message.lastUserMessage, UserMessages.showMessageTitle, this.message.userMessages);
                }, 300);
            }
            else
                saveAs(blob._body, displayFileName ? displayFileName : fileName, { type: 'application/octet-stream' });
            this.postDownloadFile(fileName);
            this.isLoading = false;
        }, errData => { this.isLoading = false; });
    }

    public downLoadFileAndDeleteOffDrive(fileName, appKeyName, displayFileName: string = null) {
        this.isLoading = true;
        this.service.GetBlobData({ appKeyName: appKeyName, fileName: fileName }, this.controllerName, "DownloadFileThenDelete").subscribe((blob) => {
            let header = blob.headers.toJSON();
            if ((header['content-type'] && (header["content-type"][0] == "application/json; charset=utf-8")) || (header["Content-Type"] && (header["Content-Type"][0] == "application/json; charset=utf-8"))) {
                var reader = new FileReader();
                let msgText;
                reader.onload = function (e) { msgText = reader.result; };
                reader.readAsText(blob._body);
                setTimeout(() => {
                    this.message = JSON.parse(msgText);
                    if (this.message && this.message.status == false)
                        this.showMessage(this.message.lastUserMessage, UserMessages.showMessageTitle, this.message.userMessages);
                }, 300);
            }
            else
                saveAs(blob._body, displayFileName ? displayFileName : fileName, { type: 'application/octet-stream' });
            this.postDownloadFile(fileName);
            this.isLoading = false;
        }, errData => { this.isLoading = false; });
    }
    public postDownloadFile(fileName: string) { }

    public setFocusAfterValidation(inputName: string, elType: string = 'KENDO') {
        if (elType.toUpperCase() == "KENDO")
            (<HTMLElement>(document.querySelector('[name="' + inputName + '"] input'))).focus();
        else if (elType.toUpperCase() == "KENDODROPDOWN")
            (<HTMLElement>(document.querySelector('[name="' + inputName + '"] span[tabindex]'))).focus();
        else
            (<HTMLElement>(document.querySelector('[name="' + inputName + '"]'))).focus();
    }

    public validateLastDayOfMonth(date: Date, datePickerName: string, errorMessage: string = "Please enter a valid Period End Date"): boolean {
        var x: any = (new Date(date.getFullYear(), date.getMonth() + 1, 1));
        if (this.ConvertToStringDateFormatFullLength(date) != this.ConvertToStringDateFormatFullLength(new Date(x - 1))) {
            this.showMessage(errorMessage).subscribe(result => {
                this.setFocusAfterValidation(datePickerName);
            });
            return false;
        }
        else
            return true;
    }

    public setLastDayOfMonth(date: Date) {
        if (!date)
            return date;
        var x: any = (new Date(date.getFullYear(), date.getMonth() + 1, 1));
        return new Date(x - 1);
    }

    protected prepareMultiselectValue(value) {
        let multiSelectValue: string = '';
        let multiSelectData: any = [];
        if (value && value.length > 0) {
            value.forEach(d => {
                multiSelectData.push({ itemData: d.itemData, itemValue: d.itemValue });
                multiSelectValue = multiSelectValue + <string>d.itemValue + "~";
            });
            multiSelectValue = multiSelectValue.replace(/~\s*$/, '');
        }
        return [multiSelectData, multiSelectValue == '' ? null : multiSelectValue];
    }

    public autoResizeDataContainers() {
        var evt = window.document.createEvent('UIEvents');
        evt.initUIEvent('resize', true, false, window, 0);
        var tempInterval = setInterval(setGridHeight, 200);
        var counter = 0;
        function setGridHeight() {
            window.dispatchEvent(evt);
            counter++;
            if (counter == 3) {
                clearInterval(tempInterval);
            }
        }
    }

    public setScrollToBottom(className: string) {
        setTimeout(() => {
            if (document.querySelector(className) != undefined) {
                var scrollHeight = (<HTMLElement>document.querySelector(className)).scrollHeight;
                (<HTMLElement>document.querySelector(className)).scrollTo(0, scrollHeight);
            }
        });
    }

    public setScrollToCenterOfView(fieldName: string) {
        setTimeout(() => {
            let scrollRow = (<HTMLElement>(document.querySelector('[name="' + fieldName + '"]')));
            if (scrollRow)
                scrollRow.scrollIntoView({ block: "center" });
        });
    }

    public updateProductLocalStorage(e) {
        localStorage.removeItem("setupTalentPayeeBeneficMetaData");
        localStorage.setItem("selectedProduct", JSON.stringify({
            "productId": e.dataItem.productId, "productTitle": e.dataItem.productTitle, "mpmNumber": e.dataItem.mpmNumber, "type": e.dataItem.type,
            "productType": e.dataItem.productType, "seriesTitle": e.dataItem.seriesTitle, "seasonTitle": e.dataItem.seasonTitle, "productSearchType": e.dataItem.productSearchType,
            "tvIndicator": e.dataItem.tvIndicator, "principalPhotography": e.dataItem.formatedPhotoBeginDate, "madeForDescription": e.dataItem.madeForDescription, "episodeTitle": e.dataItem.episodeTitle
        }));
    }

    public maskSSN(val: any, format = 'X'): any {
        if (!val)
            return val;
        else {
            let res = val, //grabs the value
                len = res.toString().length, //grabs the length
                max = 9, //sets a max chars
                stars = len > 0 ? len > 1 ? len > 2 ? len > 3 ? len > 4 ? 'XXX-XX-' : 'XXX-X' : 'XXX-' : 'XX' : 'X' : '', //this provides the masking and formatting
                result = stars + 'XXXX'; //res.toString().substring(7); //this is the result
            return result;
        }
    }

    public maskTaxId(val: any, format = 'X'): any {
        if (!val)
            return val;
        else {
            let res = val, //grabs the value
                len = res.toString().length, //grabs the length
                max = 9, //sets a max chars
                stars = len > 0 ? len > 1 ? len > 2 ? len > 3 ? len > 4 ? 'XXX-XX-' : 'XXX-X' : 'XXX-' : 'XX' : 'X' : '', //this provides the masking and formatting
                result = stars + 'XXXX' //res.toString().substring(7); //this is the result
            return result;
        }
    }

    public maskPhoneNo(val: any, format = 'X'): any {
        if (!val)
            return val;
        else {
            let res = val, //grabs the value
                len = res.toString().length, //grabs the length
                max = 9, //sets a max chars
                stars = len > 0 ? len > 1 ? len > 2 ? len > 3 ? len > 4 ? 'XXX-XXX-' : 'XXX-X' : 'XXX-' : 'XX' : 'X' : '', //this provides the masking and formatting
                result = stars + 'XXXX';//res.toString().substring(7); //this is the result
            return result;
        }
    }

    private censorWord(str): string {
        return str[0] + "X".repeat(str.length - 2) + str.slice(-1);
    }

    public maskEmail(val: any, format = 'X'): any {
        if (!val)
            return val;
        else {
            var arr = val.split("@");
            return this.censorWord(arr[0]) + "@" + this.censorWord(arr[1]);
        }
    }

    public maskAddress(val: any, format = 'X'): any {
        if (!val)
            return val;
        else {
            const str_array = val.split(' ');
            let maskStr = '';
            for (var i = 0; i < str_array.length; i++) {
                maskStr += new Array(str_array[i].length).join('X') + ' ';
            }
            return val[0] + maskStr + val.substr(val.length - 4, 4);
        }
    }

    public maskStreet(val: any, format = 'X') {
        if (!val)
            return val;
        else {
            let str = '';
            var streetaddress = val.split(',');
            streetaddress.forEach((id) => {
                str = str + id[0] + new Array(id.length - 2).join('X');
            });
            return str;
        }
    }

    public isInt(n: any): boolean {
        return Number(n) === Number(n) && Number(n) % 1 === 0;
    }

    public isFloat(n: any): boolean {
        return Number(n) === Number(n) && Number(n) % 1 !== 0;
    }

    public isNumber(n: any): boolean {
        return Number(n) === Number(n)
    }
}

interface IDate {
    ConvertToDateFormat(msg: string): Date;
    ConvertToStringDateFormat(msg: Date): string;
}

export class ItemData {
    itemValue: string;
    itemData: string;
}

export class ItemDataInteger {
    itemValue: number;
    itemData: string;
}

export class ItemDataComplex {
    itemValue: string;
    itemData: string;
    itemAbbreviation: string;
}

export class ItemDataWithSort {
    itemValue: string;
    itemData: string;
    sort: number;
}

export class ButtonPanelAccess {
    ApplicationRoleId: number;
    WindowId: number;
    EncruptedWindowId: string;
    AllowAdd: boolean = false;
    AllowEdit: boolean = false;
    AllowDelete: boolean = false;
    AllowReset: boolean = false;
    AllowSearch: boolean = false;
    AllowCopy: boolean = false;
    AllowView: boolean = false;
    DisableAdd: boolean = false;
    DisableEdit: boolean = false;
    DisableDelete: boolean = false;
    PageName: string;
    windowTag: string;
}

export class TogglePanel {
    ShowPanelResult: boolean = true;
    showPanelUpdate: boolean = false;
    showAdvancedSearch: boolean = false;
    showPanelDetail: boolean = false;
}

export class TreeNode {
    parentNode: string;
    currentNode: string;
    territoryCode: string;
    territoryName: string;
    levelNumber: number;
    territoryTypeCode: string;
    shortName: string;
}