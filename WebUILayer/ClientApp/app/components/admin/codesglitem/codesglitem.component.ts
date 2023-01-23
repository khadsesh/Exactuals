import { Component, Inject, ViewEncapsulation, NgZone, AfterViewInit, ViewContainerRef, ViewChild, ElementRef, Renderer2, DoCheck } from '@angular/core';
import { DatePipe } from '@angular/common';
import { Router, ActivatedRoute } from '@angular/router';
import { DialogService } from '@progress/kendo-angular-dialog';
import { GroupDescriptor, process, State } from '@progress/kendo-data-query';
import { GridComponent, GridDataResult, DataStateChangeEvent } from '@progress/kendo-angular-grid';
import { BaseComponent, ButtonPanelAccess, ItemData } from '../../common/base.component';
import { Formats, ToasterType, UserMessages, ApiActionName, CodesGLItemConstants, GridSelectionMode } from '../../common/constants';
import { ParisDBService, AuthenticationService, AutocompleteService } from '../../../../providers/providers.component';
import { FormsModule, ControlValueAccessor } from '@angular/forms';
import { ToastsManager, ToastOptions } from 'ng2-toastr/ng2-toastr';
import { GlobalSettings } from '../../../config/global-settings';
import { TreeModule, TREE_ACTIONS, KEYS, IActionMapping, ITreeOptions, ITreeState } from 'angular-tree-component';
import { GLItemCodeSearchComponent } from "../../flyoffsearch/glitemcodesearch.component";

@Component({
    selector: 'codesglitem',
    templateUrl: './codesglitem.component.html',
    encapsulation: ViewEncapsulation.None,
    host: {
        '(window:resize)': 'onWindowResize($event)'
    }
})

export class CodesGLItemComponent extends BaseComponent implements DoCheck {

    public isOpenedSearch: boolean = false;
    public isGlItemOpenSearch: boolean = false;
    public nodes: any;
    private options: any;
    public salesCategoryTypeData: ItemData[] = new Array<ItemData>();
    public statementSectionTypeData: ItemData[] = new Array<ItemData>();
    public sectionOperatorTypeData: ItemData[] = new Array<ItemData>();
    public unitOfMeasurementTypeData: ItemData[] = new Array<ItemData>();
    public glSourceTypeData: ItemData[] = new Array<ItemData>();
    private localvariables: LocalVariables;
    private showAssignGLtoItem: boolean = false;
    private showGLItemActivityDate: boolean = false;
    public dualDataSource: Array<ItemData> = null;
    public dualSelectedDataSource: Array<ItemData> = null;
    private columns = GLitemActivityDateGridModel;
    private isGlItemMoveTo: boolean = false;
    public gridAssignData: Array<Entity>;
    public gridUnAssignData: Array<Entity>;
    public AssignUnAssignColumns = AssignUnAssignGridModel;
    public gridAssignArray: Array<Entity>;
    public gridUnAssignArray: Array<Entity>;
    public gridGLActivityDateArray: Array<Entity>;
    public gridActivitySelection: Object[] = [];
    public gridUnAssignSelection: Object[] = [];
    public gridAssignSelection: Object[] = [];
    public glAssignSearchItemDescription: GLAssignSearchItemDescription;
    private treeState: ITreeState;
    @ViewChild(GLItemCodeSearchComponent) glItemCodeSearchComponent;
    @ViewChild('topResultCtrlDlg') topResultCtrlDlgElementView: ElementRef;
    @ViewChild('topResultCtrlNxtDlg') topResultCtrlNxtDlgElementView: ElementRef;
    public gridAssignDataResult: GridDataResult;
    public gridUnAssignDataResult: GridDataResult;
    private gridAssignState: State = { skip: this.state.skip, take: this.state.take };
    private gridUnAssignState: State = { skip: this.state.skip, take: this.state.take };
    private gridUnAssignConfig = this.cloneGridConfig();
    private gridAssignConfig = this.cloneGridConfig();
    public allowAssign: boolean = false;
    public allowRemove: boolean = false;

    public releaseconfig = {
        pageSize: 20, skip: 0, take: 20, groupable: false, sortable: true, pageable: false, filterable: true, selectable: {
            checkboxOnly: false,
            mode: 'single'
        }, height: 500,
        allPagespdfExport: true, allDataExcelExport: "allData", resizable: true, rowCallback: this.gridrowCallback
    }

    public activitydateconfig = {
        pageSize: 20, skip: 0, take: 20, groupable: false, sortable: true, pageable: false, filterable: true, selectable: {
            checkboxOnly: false,
            mode: 'single'
        }, height: 500,
        allPagespdfExport: true, allDataExcelExport: "allData", resizable: true, rowCallback: this.gridrowCallback
    }


    constructor(public service: ParisDBService, public AutoService: AutocompleteService, public aservice: AuthenticationService, public _router: Router, private zone: NgZone, private _message: DialogService, private route: ActivatedRoute, public toastr: ToastsManager, vcr: ViewContainerRef, public toastrOptions: ToastOptions, private globalSettings: GlobalSettings, private renderer: Renderer2) {
        super(_router, aservice, _message, toastr, vcr, toastrOptions, service);
        this.entity = new Entity();
        this.localvariables = new LocalVariables();
        this.gridAssignData = new Array<Entity>();
        this.gridUnAssignData = new Array<Entity>();
        this.gridAssignArray = new Array<Entity>();
        this.gridUnAssignArray = new Array<Entity>();
        this.gridGLActivityDateArray = new Array<Entity>();
        this.glAssignSearchItemDescription = new GLAssignSearchItemDescription();
        this.salesCategoryTypeList();
        this.statementSectionTypeList();
        this.sectionOperatorTypeList();
        this.unitOfMeasurementTypeList();
        this.glSourceTypeList();
        this.config.selectable.mode = 'multiple';
        this.gridActivitySelection = [];
        this.gridUnAssignSelection = [];
        this.gridAssignSelection = [];



        this.options = {
            displayField: 'itemDescription',
            isExpandedField: 'expanded',
            idField: 'childKey',
            childrenField: 'childItem',
            actionMapping: {
                mouse: {
                    dblClick: (tree, node, $event) => {
                        if (node.hasChildren) TREE_ACTIONS.TOGGLE_EXPANDED(tree, node, $event);
                    },
                    click: (tree, node, $event) => {
                        this.ProcessNodeClick(tree, node, $event);
                        this.treeState = {
                            activeNodeIds: node.id,
                            expandedNodeIds: this.SetTreeNodeAsActive(node.path),
                            focusedNodeId: node.id,
                            hiddenNodeIds: {}
                        }
                    }
                }
            },
            nodeHeight: 23
        }
    }

    ngOnInit() {
        this.SetSpliterHeight(window.innerHeight);
        this.windowCurrentHeight = window.innerHeight;
        this.setTogglePanel(true, false, false);
        this.disableSaveButton = false;
        if (this.globalSettings != null && this.globalSettings.routeWinIdMapping != null) {
            var detail = this.globalSettings.routeWinIdMapping.find(i => i.routeLink == this.currenturl);
            if (detail != null) {
                this.buttonPanelAccess.WindowId = detail.winid;
                this.buttonPanelAccess.EncruptedWindowId = detail.winidencrypted;
                this.setButtonPanelAccess(false, true, true);
            }
        }
    }

    ngDoCheck() {
        this.treeViewHeight = this.setTreeViewHeight(this.topResultCtrlElementView.nativeElement.offsetHeight + 50);
        this.config.height = this.setGridViewHeight(50);
    }

    ngAfterViewInit() {
        this.resizeReleaseFlyOffSearch(35, this.renderer);
    }

    onWindowResize(event) {
        this.SetSpliterHeight(window.innerHeight);
        this.windowCurrentHeight = window.innerHeight;
        this.resizeReleaseFlyOffSearch(35, this.renderer);
    }

    public resizeReleaseFlyOffSearch(extraPadd, render) {
        if (this.topResultCtrlDlgElementView != undefined) {
            const prntH = render.parentNode(this.topResultCtrlDlgElementView.nativeElement);
            setTimeout(() => {
                this.releaseconfig.height = prntH.offsetHeight - (this.topResultCtrlDlgElementView.nativeElement.offsetHeight + extraPadd);
            }, 100);
        }

        if (this.topResultCtrlNxtDlgElementView != undefined) {
            const prntH = render.parentNode(this.topResultCtrlNxtDlgElementView.nativeElement);
            setTimeout(() => {
                this.activitydateconfig.height = prntH.offsetHeight - (this.topResultCtrlNxtDlgElementView.nativeElement.offsetHeight + extraPadd);
            }, 100);

        }
    }

    public GetParent(node) {
        if (node.isRoot == true)
            this.localvariables.selectedRootParentName = node.children[0].data.level == 1 ? node.children[0].data.childKey : node.children[0].data.itemDescription;
        else
            this.GetParent(node.parent)
    }

    private handleNewNodeAdded(tree) {
        if (this.localvariables.parentNodeOfModifiedItem != '') {
            this.localvariables.isSearch = true;
            this.processAssignRemoveFlag(tree.treeModel.getNodeById(this.localvariables.parentNodeOfModifiedItem));
            this.expandTillNode(this.localvariables.parentNodeOfModifiedItem);
            this.localvariables.parentNodeOfModifiedItem = '';
        }
        else if (this.localvariables.isTreeAvailable && this.entity.glItemCode)
            this.processAssignRemoveFlag(tree.treeModel.getNodeById(this.entity.glItemCode.trim()));
        else
            this.processAssignRemoveFlag(tree.treeModel.getNodeById(this.entity.itemCode));
    }

    private processAssignRemoveFlag(node) {
        if (node) {
            this.localvariables.allowAssignRemove = false;
            if (node.children.length > 0) {
                if ((node.children[0].myIndex == 0 && node.children[0].data.typeIndex == 'I') || (node.children[0].data.typeIndex == 'G'))
                    this.localvariables.allowAssignRemove = true;
            }
            else {
                if (node.data.typeIndex == 'I')
                    this.localvariables.allowAssignRemove = true;
            }
            if (this.localvariables.isSearch) {
                this.ProcessNodeClick(null, node, null);
                this.localvariables.isSearch = false;
            }
        }
    }

    private ProcessNodeClick(tree: any, node: any, event: any) {
        if (!this.localvariables.isSearch) {
            this.processAssignRemoveFlag(node);
        }
        if (!node.isRoot) {
            this.localvariables.selectedParentNodeName = node.parent.data.childKey;
            this.localvariables.selectedGLItemCodeToMove = node.data.childKey;
            this.localvariables.itemLevelNumber = node.data.level;
            this.localvariables.itemDescription = node.data.itemDescription;
            this.GetParent(node);
            this.localvariables.GLIndicator = node.data.glind;
            this.localvariables.TypeIndicator = node.data.typeIndex;
            if (this.localvariables.TypeIndicator != CodesGLItemConstants.TypeIndicator) {
                this.getGLItemDetail({ ItemCode: node.data.childKey });
                this.buttonPanelAccess.DisableEdit = false;
                if (this.localvariables.GLIndicator == CodesGLItemConstants.GLIndicator) {
                    this.entity.itemCode = this.localvariables.selectedRootParentName;
                    this.entity.glItemCode = this.localvariables.selectedGLItemCodeToMove;
                    this.nodes = null;
                    this.onReturn();
                    this.getItemCode();
                    node.setActiveAndVisible();
                    node.toggleExpanded();
                    this.buttonPanelAccess.DisableAdd = true;
                    this.buttonPanelAccess.DisableDelete = true;
                    this.GetWindowAccessForUserRole();
                }
                else {
                    node.setActiveAndVisible();
                    node.toggleExpanded();
                    this.buttonPanelAccess.DisableAdd = false;
                    this.buttonPanelAccess.DisableDelete = false;
                    this.GetWindowAccessForUserRole();
                }
            }
            if (this.localvariables.TypeIndicator == CodesGLItemConstants.TypeIndicator) {
                this.setButtonPanelAccess(this.buttonPanelAccess.DisableAdd, true, this.buttonPanelAccess.DisableDelete)
            }

        }
        else {
            this.onReturn();
            this.entity = new Entity();
        }
        this.localvariables.rootItemCode = node.data.nodeFullPath;
    }

    openItemCodeFlyoffSearch() {
        this.isOpenedSearch = true;
        this.isGlItemOpenSearch = true;
        this.localvariables.glItemCode = null;
    }

    closeSearch() {
        this.isOpenedSearch = false;
        this.isGlItemOpenSearch = false;
        this.isGlItemMoveTo = false;
        this.localvariables.selectedGLItemflyoffTemp = null;
    }

    GLcodeSearchSelect() {
        if (this.glItemCodeSearchComponent.isChildComponentRowSelected && this.localvariables && this.localvariables.selectedGLItemflyoffTemp) {
            this.localvariables.isSearch = true;
            this.localvariables.isTreeAvailable = true;
            this.entity.glItemCode = this.localvariables.selectedGLItemflyoffTemp.dataItem.itemCode;
            this.entity.itemCode = this.localvariables.selectedGLItemflyoffTemp.dataItem.rootItem;
            this.localvariables.selectedItemCode = this.entity.itemCode;
            this.localvariables.glItemCode = this.entity.glItemCode;
            if (!this.isGlItemMoveTo)
                this.localvariables.selectedGLItemCode = this.localvariables.selectedGLItemflyoffTemp.dataItem.itemCode;
            this.localvariables.selectedGLItemCodeToMoveParent = this.localvariables.selectedGLItemflyoffTemp.dataItem.itemCode;
        }
        if (!this.localvariables.glItemCode || !this.glItemCodeSearchComponent.isChildComponentRowSelected) {
            this.showMessage(UserMessages.okselectRecord);
            return;
        }
        if (!this.isGlItemMoveTo) {
            this.nodes = null;
            this.getItemCode();
        }
        else
            this.getGLItemDetail({ ItemCode: this.entity.glItemCode });
        this.getInputfocusElem();
        this.isOpenedSearch = false;
        this.isGlItemOpenSearch = false;
    }

    ondblClickGLItem(e) {
        this.localvariables.isSearch = true;
        this.localvariables.isTreeAvailable = true;
        this.entity.glItemCode = e.dataItem.itemCode
        this.entity.itemCode = e.dataItem.rootItem;
        this.localvariables.selectedItemCode = this.entity.itemCode;
        this.localvariables.selectedGLItemCodeToMoveParent = e.dataItem.itemCode;
        this.localvariables.glItemCode = this.entity.glItemCode;
        if (!this.isGlItemMoveTo) {
            this.localvariables.selectedGLItemCode = e.dataItem.itemCode;
            this.nodes = null;
            this.getItemCode();
        }
        else
            this.getGLItemDetail({ ItemCode: this.entity.glItemCode });
        this.getInputfocusElem();
        this.isOpenedSearch = false;
        this.isGlItemOpenSearch = false;
    }

    onSelectClickGLItem(e) {
        this.localvariables.selectedGLItemflyoffTemp = e;
    }

    getItemCode() {
        this.isLoading = true;
        this.localvariables.rootItemCode = null;
        this.service.SearchData(this.entity, this.controllerName).subscribe(result => {
            if (result.json().message.status) {
                this.isLoading = false;
                if (result.json().entityList[0]) {
                    this.nodes = result.json().entityList[0].treeViewData;
                    this.onReturn();
                    if (!this.localvariables.isTreeAvailable)
                        this.expandTillNode(this.entity.itemCode);
                    else
                        this.expandTillNode(this.entity.glItemCode);
                    if (this.localvariables.heightlightMovedNode) {
                        this.localvariables.heightlightMovedNode = false;
                        this.expandTillNode(this.localvariables.selectedGLItemCodeToMove);
                    }
                    if (this.entity.Flag == this.ActionFlags.Add) {
                        this.expandTillNode(this.entity.itemCode);
                    }
                }
                else
                    this.setButtonPanelAccess(false, true, true);
            }
            else {
                this.showToastrMessage(result.json().message.lastUserMessage, '', ToasterType.Info);
                this.isLoading = false;
            }
        }, errData => { this.isLoading = false; });
    }

    private expandTillNode(itemCode) {
        if (itemCode) {
            var node: NodeDetail = new NodeDetail();
            node.id = itemCode.trim();
            var data = this.getNodeFullPath(this.nodes[0], itemCode.trim());
            if (data.nodeFullPath) {
                node.path = data.nodeFullPath;
                var temp: any;
                temp = node;
                this.treeState = {
                    activeNodeIds: temp.id,
                    expandedNodeIds: this.SetTreeNodeAsActive(temp.path),
                    focusedNodeId: temp.id,
                    hiddenNodeIds: {}
                }
            }
        }
    }

    getGLItemDetail(searchModel) {
        this.isLoading = true;
        this.service.SearchDataForDetail(searchModel, this.controllerName).subscribe(result => {
            if (result.json().message.status) {
                this.entity = result.json().entity;
                this.localvariables.selectedUnitOfMeasurementTypeData = this.entity.unitOfMeasurementCode ? this.unitOfMeasurementTypeData.find(i => i.itemValue === this.entity.unitOfMeasurementCode).itemData : '';
                this.localvariables.selectedSalesCategoryTypeData = this.entity.salesCategoryCode ? this.salesCategoryTypeData.find(i => i.itemValue === this.entity.salesCategoryCode).itemData : '';
                this.localvariables.selectedStatementSectionTypeData = this.entity.statementSectionCode ? this.statementSectionTypeData.find(i => i.itemValue === this.entity.statementSectionCode).itemData : '';
                this.localvariables.selectedSectionOperatorTypeData = this.entity.sectionOperator ? this.sectionOperatorTypeData.find(i => i.itemValue === this.entity.sectionOperator).itemData : '';
                if (this.isGlItemMoveTo) {
                    this.isGlItemMoveTo = false;
                    this.entity.moveGLItem = new MoveToEntity();
                    this.entity.moveGLItem.FromItemCode = this.localvariables.selectedGLItemCodeToMove;
                    this.entity.moveGLItem.FromParentItemCode = this.localvariables.selectedParentNodeName;
                    this.entity.moveGLItem.ToItemCode = this.localvariables.selectedGLItemCodeToMoveParent;
                    this.entity.moveGLItem.ToItemLevel = this.entity.parentLevelNumber;
                    this.postCodesGLItemMoveTo();
                }
                else
                    this.isLoading = false;
            }
            else {
                this.showMessage(result.json().message.lastUserMessage);
                this.isLoading = false;
            }
        }, errData => { this.isLoading = false; });
    }

    salesCategoryTypeList() {
        this.AutoService.GetListItemData({ itemValue: 0, itemData: "SALES_CATEGORY" }, ApiActionName.GetSystemCodesList).subscribe(result => {
            this.salesCategoryTypeData = result.json();
        }, errData => { this.isLoading = false; });
    }

    private statementSectionTypeList() {
        this.AutoService.GetListItemData({ itemValue: 0, itemData: "STMT_SECTION" }, ApiActionName.GetSystemCodesList).subscribe(result => {
            this.statementSectionTypeData = result.json();
        }, errData => { this.isLoading = false; });
    }

    private sectionOperatorTypeList() {
        this.AutoService.GetListItemData({ itemValue: 0, itemData: "ADD_SUB" }, ApiActionName.GetSystemCodesList).subscribe(result => {
            this.sectionOperatorTypeData = result.json();
        }, errData => { this.isLoading = false; });
    }

    private unitOfMeasurementTypeList() {
        this.AutoService.GetListItemData(null, ApiActionName.GetGLLocationList).subscribe(result => {
            this.unitOfMeasurementTypeData = result.json();
        }, errData => { this.isLoading = false; });
    }

    private glSourceTypeList() {
        this.AutoService.GetListItemData(null, ApiActionName.GetGLSourceList).subscribe(result => {
            this.glSourceTypeData = result.json();
        }, errData => { this.isLoading = false; });
    }

    private GetGLItemAssignData() {
        this.service.GetData({ ItemCode: this.entity.itemCode }, this.controllerName, ApiActionName.CodesGLItemGetGLItemToAssign).subscribe(result => {
            if (result.json().message.status) {
                this.gridAssignData = result.json().entityList;
                this.allowRemove = this.gridAssignData.length > 0 ? true : false;
                this.resizeReleaseFlyOffSearch(35, this.renderer);
                this.isLoading = false;
            }
            else {
                this.showMessage(result.json().message.lastUserMessage);
                this.isLoading = false;
            }
            this.gridAssignDataResult = this.loadDataCustom(this.gridAssignData);            
        }, errData => { this.isLoading = false; });
    }

    private GetGLItemUnAssignData() {
        this.entity.Flag = this.ActionFlags.Search;
        this.service.PostData(this.entity, this.controllerName, ApiActionName.CodesGLItemGetGLItemToUnAssign).subscribe(result => {
            if (result.json().message.status) {
                this.gridUnAssignData = result.json().entityList;
                this.allowAssign = this.gridUnAssignData.length > 0 ? true : false;
                this.entity = new Entity();
                this.entity.itemCode = this.localvariables.selectedGLItemCodeToMove;
                this.entity.gLItemAssignRemove = new Array<GLItemAssignRemove>();
                this.isLoading = false;
            }
            else {
                this.showMessage(result.json().message.lastUserMessage);
                this.isLoading = false;
            }
            this.gridUnAssignDataResult = this.loadDataCustom(this.gridUnAssignData);
        }, errData => { this.isLoading = false; });
    }

    private GetGLItemActivityDate() {
        this.service.GetData({ ItemCode: this.entity.itemCode }, this.controllerName, ApiActionName.CodesGLItemGetGLItemActivityDate).subscribe(result => {
            this.dualDataSource = new Array<ItemData>();
            this.dualSelectedDataSource = new Array<ItemData>();
            if (result.json().message.status) {
                this.GridResult = result.json().entityList;
                this.isLoading = false;
                this.GridResult.forEach((d) => {
                    var datePipe = new DatePipe('en-US');
                    if (d.formattedExpirationDate != null)
                        d.expirationDate = new Date(datePipe.transform(d.formattedExpirationDate, Formats.DateFormat));
                    if (d.formattedEffectiveDate != null)
                        d.effectiveDate = new Date(datePipe.transform(d.formattedEffectiveDate, Formats.DateFormat));
                });
                this.loadData();
                this.resizeReleaseFlyOffSearch(35, this.renderer);
            }
            else {
                this.showMessage(result.json().message.lastUserMessage);
                this.isLoading = false;
            }
        }, errData => { this.isLoading = false; });
    }

    private onClickAdd() {
        this.entity = new Entity();
        this.localvariables.selectedSalesCategoryTypeData = '';
        this.localvariables.selectedSectionOperatorTypeData = '';
        this.localvariables.selectedStatementSectionTypeData = '';
        this.localvariables.selectedUnitOfMeasurementTypeData = '';
        if (this.localvariables.isTreeAvailable) {
            this.entity.parentKey = this.localvariables.selectedGLItemCodeToMove;
            this.entity.parentLevelNumber = this.localvariables.itemLevelNumber;
        }
        else
            this.entity.parentKey = null;
        this.entity.Flag = this.ActionFlags.Add;
        this.mode = UserMessages.PageModeAdd;
        this.setTogglePanel(true, false, true);
        this.ChangePanSizeToHalf();
        this.getInputfocusElem();
        this.disableAllButtons();
    }

    private onClickUpdate() {
        this.setTreeScrollPosition();
        if (this.entity.itemCode) {
            this.selectedRow = 'selected';
            this.entity.Flag = this.ActionFlags.Update;
            this.mode = UserMessages.PageModeEdit;
            this.localvariables.selectedParentNodeName = this.localvariables.selectedParentNodeName ? this.localvariables.selectedParentNodeName : this.entity.itemCode;
            this.entity.parentKey = this.localvariables.selectedParentNodeName;
            this.setTogglePanel(true, false, true);
            this.ChangePanSizeToMin();
            this.disableAllButtons();
        }
        else
            this.showMessage(UserMessages.OnEditNoRecordSelectedError);
    }

    private onClickDelete() {
        if (this.entity.itemCode) {
            this.showConfirmation().subscribe(result => {
                this.confirmResult = result;
                if (this.confirmResult.value) {
                    this.entity.Flag = this.ActionFlags.Delete;
                    this.deleteGLItemCode();
                }
            });
        }
        else
            this.showMessage(UserMessages.OnDeleteNoRecordSelectedError);
    }

    private onCloseAssignGLtoItem() {
        this.showAssignGLtoItem = false;
        this.gridUnAssignData = new Array<Entity>();
        this.glAssignSearchItemDescription = new GLAssignSearchItemDescription();
    }

    private onCloseGLItemActivityDate() {
        this.showGLItemActivityDate = false;
        this.gridActivitySelection = [];
    }

    private onAssignRemoveClick() {
        if (this.localvariables.allowAssignRemove) {
            this.localvariables.selectedglSourceTypeData = null;
            this.gridAssignData = [];
            this.gridUnAssignData = [];
            this.entity.gLItemAssignRemove = [];
            this.gridUnAssignDataResult = this.loadDataCustom(this.gridUnAssignData);  
            this.allowRemove = false;
            this.isLoading = true;
            this.entity.gLSearchItemDescription = new GLAssignSearchItemDescription();
            this.showAssignGLtoItem = true;    
            this.GetGLItemAssignData();
        }
        else
            this.showMessage(UserMessages.CodesGLItemAssignError);
    }

    private onActivityDateClick() {
        if (this.localvariables.allowAssignRemove) {
            this.entity.effectiveDate = null;
            this.isLoading = true;
            this.showGLItemActivityDate = true;
            this.GetGLItemActivityDate();
        }
        else
            this.showMessage(UserMessages.CodesGLItemActivityDateError);
    }

    private onMoveToClick() {
        if (this.localvariables.TypeIndicator == CodesGLItemConstants.TypeIndicator)
            this.showMessage(UserMessages.CodesGLItemMoveError);
        else {
            this.isGlItemMoveTo = true;
            this.isOpenedSearch = true;
            this.isGlItemOpenSearch = true;
        }
    }

    private onClickSave() {
        if (!this.IsAlphaNumeric(this.entity.itemCode)) {
            this.showMessage(UserMessages.ItemCodeAlphaNumeric);
            return false;
        }
        this.insertUpdateCodesGLItem();
        this.setTogglePanel(true, true, false);
        this.ChangePanSizeToHalf();
    }

    private insertUpdateCodesGLItem() {
        this.isLoading = true;
        this.service.InsertUpdateData(this.entity, this.controllerName).subscribe(result => {
            this.disableSaveButton = false;
            this.message = result.json();
            if (this.message.status) {
                this.showToastrMessage(this.message.lastUserMessage, '', ToasterType.Success);
                if (this.localvariables.isTreeAvailable) {
                    this.entity.itemCode = this.localvariables.selectedItemCode;
                }
                this.nodes = null;
                this.localvariables.parentNodeOfModifiedItem = this.entity.parentKey;
                this.getItemCode();
                this.setButtonAccessFromActualPageMatrix();
            }
            else {
                this.showMessage(this.message.lastUserMessage, UserMessages.showMessageTitle, this.message.userMessages);
                this.isLoading = false;
                this.close();
            }
        }, errData => {
            this.isLoading = false;
        });
    }

    private postCodesGLItemActivityDate() {
        this.entity.Flag = this.ActionFlags.Update;
        this.service.PostData(this.entity, this.controllerName, ApiActionName.CodesGLItemPostGLItemActivityDate).subscribe(result => {
            this.message = result.json();
            if (this.message.status) {
                this.GetGLItemActivityDate();
                this.showToastrMessage(this.message.lastUserMessage, '', ToasterType.Success);
            }
            else {
                this.isLoading = false;
                this.showMessage(this.message.lastUserMessage);
            }
        }, errData => { this.isLoading = false; });
    }

    private onUnitOfMeasurementTypeChange(value) {
        this.entity.unitOfMeasurementCode = value;
        this.localvariables.selectedUnitOfMeasurementTypeData = this.getItemDataFromContainer(this.unitOfMeasurementTypeData, value);
    }

    private onSalesCategoryTypeChange(value) {
        this.entity.salesCategoryCode = value;
        this.localvariables.selectedSalesCategoryTypeData = this.getItemDataFromContainer(this.salesCategoryTypeData, value);
    }

    private onStatementSectionTypeChange(value) {
        this.entity.statementSectionCode = value;
        this.localvariables.selectedStatementSectionTypeData = this.getItemDataFromContainer(this.statementSectionTypeData, value);
    }

    private onSectionOperatorTypeChange(value) {
        this.entity.sectionOperator = value;
        this.localvariables.selectedSectionOperatorTypeData = this.getItemDataFromContainer(this.sectionOperatorTypeData, value);
    }

    private onGLSourceTypeChange(value) {
        this.glAssignSearchItemDescription.GLSourceCode = value;
        this.localvariables.selectedglSourceTypeData = this.getItemDataFromContainer(this.glSourceTypeData, value);
    }

    private onEffectiveDateChange(value) {
        this.entity.effectiveDate = value;
        this.entity.formattedEffectiveDate = value ? this.ConvertToStringDateFormat(value) : null;
    }

    private onEffectiveDateClear(value) {
        this.entity.effectiveDate = this.entity.formattedEffectiveDate = null;
    }

    private onExpirationDateChange(value) {
        this.entity.expirationDate = value;
        this.entity.formattedExpirationDate = value ? this.ConvertToStringDateFormat(value) : null;
    }

    private onExpirationDateClear(value) {
        this.entity.expirationDate = this.entity.formattedExpirationDate = null;
    }

    private onSelectrow(e) {
        if (e.selected) {
            this.entity = this.GridResult[e.index];
        }
        else {
            this.entity = new Entity();
        }
    }

    private onMultiselectActivity(itemCollectionActivity) {
        this.gridGLActivityDateArray = itemCollectionActivity;
    }

    private onApplyGLItemActivityDate() {
        if (this.entity.effectiveDate && !this.isValidDateRange("Effective Date", this.entity.effectiveDate))
            return;
        if (this.entity.expirationDate && !this.isValidDateRange("Expiration Date", this.entity.expirationDate))
            return;
        if (!this.validateDate(this.entity.formattedExpirationDate)) {
            if (this.entity.formattedExpirationDate == Formats.DatePlaceHolder)
                this.entity.formattedExpirationDate = null;
            else {
                this.showMessage("Invalid Expiration Date");
                return;
            }
        }
        if (this.entity.expirationDate != undefined && (this.entity.expirationDate < this.entity.effectiveDate))
            this.showMessage(UserMessages.CodesGLItemActivityDateComparisonError);
        else {
            if (this.gridGLActivityDateArray.length > 0) {
                this.isLoading = true;
                this.entity.itemCode = this.localvariables.selectedGLItemCodeToMove;
                this.entity.glItemList = new Array<EditDetail>();
                for (var i = 0; i < this.gridGLActivityDateArray.length; i++) {
                    this.entity.glItemList[i] = new EditDetail();
                    this.entity.glItemList[i].GLCode = this.gridGLActivityDateArray[i].glCode.trim();
                    this.entity.glItemList[i].GLSourceCode = this.gridGLActivityDateArray[i].glSourceCode.trim();
                }
                this.postCodesGLItemActivityDate();
            }
            else
                this.showMessage(UserMessages.SelectRowFromGrid);
        }
        this.gridActivitySelection = [];
    }

    private postCodesGLItemMoveTo() {
        this.service.PostData(this.entity, this.controllerName, ApiActionName.CodesGLItemPostGLItemMoveTo).subscribe(result => {
            this.message = result.json();
            if (this.message.status) {
                this.showToastrMessage(this.message.lastUserMessage, '', ToasterType.Success);
                this.entity.itemCode = this.localvariables.selectedItemCode;
                this.entity.glItemCode = this.localvariables.selectedGLItemCode;
                this.localvariables.heightlightMovedNode = true;
                this.getItemCode();
            }
            else {
                this.isLoading = false;
                this.showMessage(this.message.lastUserMessage, UserMessages.showMessageTitle, this.message.userMessages);
            }
        }, errData => { this.isLoading = false; });
    }

    private getNodeFullPath(o, value) {
        if (o.childKey === value) {
            return o;
        }
        var result, p;
        for (var i = 0; i < o.childItem.length; i++) {
            result = this.getNodeFullPath(o.childItem[i], value);
            if (result) {
                return result;
            }
        }
        return result;
    }

    private deleteGLItemCode() {
        this.isLoading = true;
        this.disableAllButtons();
        this.entity.parentKey = this.localvariables.selectedParentNodeName;
        this.service.DeleteByEntity(this.entity, this.controllerName).subscribe(result => {
            this.message = result.json();
            if (this.message.status) {
                this.onReturn();
                this.showToastrMessage(this.message.lastUserMessage, '', ToasterType.Success);
                this.entity.itemCode = this.localvariables.rootItemCode && this.localvariables.rootItemCode.length > 1 ? this.localvariables.rootItemCode[1] : this.localvariables.selectedParentNodeName;
                this.entity.glItemCode = this.localvariables.rootItemCode && this.localvariables.rootItemCode.length > 1 ? this.localvariables.rootItemCode[1] : this.localvariables.selectedParentNodeName;
                if (this.localvariables.rootItemCode && this.localvariables.rootItemCode.length >= 2)
                    this.localvariables.parentNodeOfModifiedItem = this.localvariables.rootItemCode[this.localvariables.rootItemCode.length - 2];
                this.nodes = null;
                this.getItemCode();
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

    private onAssignRemoveSearch() {
        this.glAssignSearchItemDescription.ItemCode = (this.entity.itemCode == undefined || this.entity.itemCode == null) ? this.glAssignSearchItemDescription.ItemCode : this.entity.itemCode;
        if ((this.glAssignSearchItemDescription.Level1) || (this.glAssignSearchItemDescription.Level2) || (this.glAssignSearchItemDescription.Level3) ||
            (this.glAssignSearchItemDescription.Level4) || (this.glAssignSearchItemDescription.Level5) || (this.glAssignSearchItemDescription.Level6) ||
            (this.glAssignSearchItemDescription.GLCode) || (this.glAssignSearchItemDescription.GLDescription)) {
            this.isLoading = true;
            this.entity.gLSearchItemDescription = this.glAssignSearchItemDescription;
            this.allowAssign = false;
            this.GetGLItemUnAssignData();
        }
        else
            this.showMessage(UserMessages.CodesGLItemActivityDateSearchError);

    }

    private onMultiselectAssign(itemCollectionAssign) {
        this.gridUnAssignArray = itemCollectionAssign;
    }

    private onMultiselectUnAssign(itemCollectionUnAssign) {
        this.gridAssignArray = itemCollectionUnAssign;
    }

    private onAssignGLtoItem() {
        if (this.allowAssign) {
            if (this.gridAssignArray.length > 0) {
                var glItemAssignRemoveEntity: GLItemAssignRemove;
                var index: number;
                for (var i = 0; i < this.gridAssignArray.length; i++) {
                    index = this.entity.gLItemAssignRemove.findIndex(ind => (ind.GLSource.trim() == this.gridAssignArray[i].glSourceCode.trim() && ind.GLCode.trim() == this.gridAssignArray[i].glCode.trim()));
                    if (index > -1) {
                        this.entity.gLItemAssignRemove.splice(index, 1);
                    }
                    else {
                        glItemAssignRemoveEntity = new GLItemAssignRemove();
                        glItemAssignRemoveEntity.GLCode = this.gridAssignArray[i].glCode;
                        glItemAssignRemoveEntity.GLSource = this.gridAssignArray[i].glSourceCode;
                        glItemAssignRemoveEntity.Mode = true;
                        this.entity.gLItemAssignRemove.push(glItemAssignRemoveEntity);
                    }
                    this.gridAssignData.push(this.gridAssignArray[i]);
                    var indexOfItem = this.gridUnAssignData.findIndex(item => item.glCode === this.gridAssignArray[i].glCode);
                    this.gridUnAssignData.splice(indexOfItem, 1);
                }
                this.gridUnAssignDataResult = this.loadDataCustom(this.gridUnAssignData);
                this.gridAssignDataResult = this.loadDataCustom(this.gridAssignData);
                this.gridUnAssignSelection = [];
                this.gridAssignArray = new Array<Entity>();
            }
        }
        else
            this.showMessage("No items to Assign");
    }

    private onRemoveGLtoItem() {
        if (this.allowRemove) {
            if (this.entity.gLItemAssignRemove == null) {
                this.entity = new Entity();
                this.entity.itemCode = this.localvariables.selectedGLItemCodeToMove;
                this.entity.gLItemAssignRemove = new Array<GLItemAssignRemove>();
            }
            if (this.gridUnAssignArray.length > 0) {
                var glItemAssignRemoveEntity: GLItemAssignRemove;
                var index: number;
                for (var i = 0; i < this.gridUnAssignArray.length; i++) {
                    index = this.entity.gLItemAssignRemove.findIndex(ind => (ind.GLSource.trim() == this.gridUnAssignArray[i].glSourceCode.trim() && ind.GLCode.trim() == this.gridUnAssignArray[i].glCode.trim()));
                    if (index > -1) {
                        this.entity.gLItemAssignRemove.splice(index, 1);
                    }
                    else {
                        glItemAssignRemoveEntity = new GLItemAssignRemove();
                        glItemAssignRemoveEntity.GLCode = this.gridUnAssignArray[i].glCode;
                        glItemAssignRemoveEntity.GLSource = this.gridUnAssignArray[i].glSourceCode;
                        glItemAssignRemoveEntity.Mode = false;
                        this.entity.gLItemAssignRemove.push(glItemAssignRemoveEntity);
                        this.gridUnAssignData.push(this.gridUnAssignArray[i]);
                    }
                    var indexOfItem = this.gridAssignData.findIndex(item => item.glCode === this.gridUnAssignArray[i].glCode);
                    this.gridAssignData.splice(indexOfItem, 1);
                }
                this.gridUnAssignDataResult = this.loadDataCustom(this.gridUnAssignData);
                this.gridAssignDataResult = this.loadDataCustom(this.gridAssignData);
                this.gridAssignSelection = [];
                this.gridUnAssignArray = new Array<Entity>();
            }
        }
        else
            this.showMessage("No items to Remove");
    }

    private postCodesGLItemAssignRemove() {
        this.service.PostData(this.entity, this.controllerName, ApiActionName.CodesGLItemPostGLItemAssignRemove).subscribe(result => {
            this.message = result.json();
            if (this.message.status) {
                this.showToastrMessage(this.message.lastUserMessage, '', ToasterType.Success);
                this.gridAssignData = new Array<Entity>();
                this.gridUnAssignData = new Array<Entity>();
                this.showAssignGLtoItem = false;
                this.isLoading = false;
                this.entity.itemCode = this.localvariables.selectedRootParentName;
                this.entity.glItemCode = this.localvariables.selectedGLItemCodeToMove;
                this.getItemCode();
            }
            else {
                this.isLoading = false;
                this.showMessage(this.message.lastUserMessage, UserMessages.showMessageTitle, this.message.userMessages);
            }
        }, errData => { this.isLoading = false; });
    }

    private onOKAssignGLtoItem() {
        if (this.entity.gLItemAssignRemove && this.entity.gLItemAssignRemove.length > 0) {
            this.isLoading = true;
            this.postCodesGLItemAssignRemove();
        }
        else
            this.onCloseAssignGLtoItem();
    }

    public postClearFlyOffSearch(GLItemCode) {
        this.nodes = null;
        this.entity = new Entity();
        this.localvariables = new LocalVariables();
        this.setButtonPanelAccess(false, true, true);
    }

    public postOnReturn() {
        this.setTogglePanel(true, false, false);
        this.ChangePanSizeToMax();
    }

    private dataStateChangeAssign(state: DataStateChangeEvent): void {
        this.gridAssignState = state;
        this.gridAssignDataResult = process(this.gridAssignData, this.gridAssignState);
    }

    private resetFilterAssign(): void {
        this.gridAssignState.filter = undefined;
        this.gridAssignDataResult = { data: this.gridAssignData, total: this.gridAssignData.length };
    }

    private dataStateChangeUnAssign(state: DataStateChangeEvent): void {
        this.gridUnAssignState = state;
        this.gridUnAssignDataResult = process(this.gridUnAssignData, this.gridUnAssignState);
    }

    private resetFilterUnAssign(): void {
        this.gridUnAssignState.filter = undefined;
        this.gridUnAssignDataResult = { data: this.gridUnAssignData, total: this.gridUnAssignData.length };
    }
}

export class Entity {
    itemCode: string;
    itemDescription: string;
    itemCategoryCode: string;
    glItemCode: string;
    childKey: string;
    parentKey: string;
    level: number;
    typeIndex: string;
    key1: string;
    key2: string;
    glind: string;
    parentLevelNumber: number;
    eventCode: string;
    expressionId: number;
    unitOfMeasurementCode: string;
    autoInd: boolean;
    salesCategoryCode: number;
    statementSectionCode: number;
    sectionOperator: number;
    formattedEffectiveDate: string;
    formattedExpirationDate: string;
    glDescription: string;
    glCode: string;
    glSourceCode: string;
    levelStr: string;
    Flag: number;
    effectiveDate: Date;
    expirationDate: Date;
    glItemList: EditDetail[] = new Array<EditDetail>();
    moveGLItem: MoveToEntity = new MoveToEntity();
    gLSearchItemDescription: GLAssignSearchItemDescription = new GLAssignSearchItemDescription();
    gLItemAssignRemove: GLItemAssignRemove[] = new Array<GLItemAssignRemove>();
}

export class MoveToEntity {
    FromParentItemCode: string;
    FromItemCode: string;
    ToItemCode: string;
    ToItemLevel: number;
}

export const GLitemActivityDateGridModel = [{
    field: 'glCode',
    title: 'GL Code',
    width: 100,
    filterable: true,
    hidden: false
}, {
    field: 'effectiveDate',
    title: 'Eff Date',
    width: 150,
    filterable: true,
    filter: "date",
    format: "{0:d}",
    hidden: false
}, {
    field: 'expirationDate',
    title: 'Exp Date',
    width: 150,
    filterable: true,
    filter: "date",
    format: "{0:d}",
    hidden: false
}, {
    field: 'glDescription',
    title: 'Description',
    width: 200,
    filterable: true,
    hidden: false
}];

export const AssignUnAssignGridModel = [{
    field: 'glSourceCode',
    title: 'GL SRC',
    width: 90,
    filterable: true,
    hidden: false
}, {
    field: 'glCode',
    title: 'GL Code',
    width: 70,
    filterable: true,
    hidden: false
}, {
    field: 'glDescription',
    title: 'Description',
    width: 150,
    filterable: true,
    hidden: false
}];

export class LocalVariables {
    selectedUnitOfMeasurementTypeData: string;
    selectedSalesCategoryTypeData: string; selectedStatementSectionTypeData: string;
    selectedSectionOperatorTypeData: string;
    selectedGLItemCode: string;
    selectedGLItemCodeToMove: string;
    selectedParentNodeName: string;
    selectedEffectiveDate: Date;
    selectedExpirationDate: Date;
    selectedItemCode: string;
    selecteParentLevelNumber: number;
    selectedRootParentName: string;
    GLIndicator: number;
    TypeIndicator: string;
    selectedGLItemCodeToMoveParent: string;
    itemDescription: string;
    gLSearchItemSource: string;
    gLSearchItemCode: string;
    heightlightMovedNode: boolean = false;
    isTreeAvailable: boolean;
    glItemCode: string;
    allowAssignRemove: boolean = false;
    itemLevelNumber: number;
    isSearch: boolean = false;
    rootItemCode: Array<string> = new Array<string>();
    parentNodeOfModifiedItem: string = '';
    selectedglSourceTypeData: string = '';
    selectedGLItemflyoffTemp: any = null;
}

export class EditDetail {
    GLSourceCode: string;
    GLCode: string;
}

export class GLAssignSearchItemDescription {
    GLSourceCode: string;
    GLCode: string;
    GLDescription: string;
    Level1: string;
    Level2: string;
    Level3: string;
    Level4: string;
    Level5: string;
    Level6: string;
    ItemCode: string;
    CountAIndicator: number;
}

export class GLItemAssignRemove {
    GLSource: string;
    GLCode: string;
    Mode: boolean;
}

class NodeDetail {
    id: string = "";
    path: Array<string> = [];
}