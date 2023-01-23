import { Component, ViewContainerRef, Router, Input, NgZone } from '../../../angular.component';
import { DialogService, CheckableSettings, SelectableSettings } from "../../../kendo.component";
import { ParisDBService, AuthenticationService } from '../../../../../providers/providers.component';
import { GlobalSettings } from '../../../../config/global-settings';
import { ToastsManager, ToastOptions } from 'ng2-toastr/ng2-toastr';
import { ToasterType, UserMessages } from '../../../common/constants';
import { forkJoin } from 'rxjs/observable/forkJoin';
import { BaseTreeComponent, SelectedNode } from '../../../common/basetree.component';

@Component({
    selector: 'itemhierarchy-res-common',
    templateUrl: './setupproductdetailitemhierarchy.component.html',
    host: { '(window:resize)': 'onWindowResize($event)' }
})

export class ItemHierResCommonComponent extends BaseTreeComponent {
    public kpScrollHeightSet: number;
    public checkAccess: any;
    public lowestLevelIndicator: string = "N";
    public mySelection: any = [];
    public openCopyProduct: boolean = false;
    private newNodePrimaryKey: string;
    public headerForMode: string = '';
    @Input('productId') productId;
    @Input('mpmNumber') mpmNumber;
    @Input('productTitle') productTitle;

    public scrollObj: any = {
        scrollToNode: null,
        scrollPos: 0,
        treePos: null,
        treeDataIndex: null
    }

    public checkableSetting: CheckableSettings = {
        checkChildren: false,
        enabled: false,
        checkParents: false
    }

    constructor(public _router: Router, public aservice: AuthenticationService, public _message: DialogService, public toastr: ToastsManager, public vcr: ViewContainerRef, public toastrOptions: ToastOptions, private globalSettings: GlobalSettings, public service: ParisDBService, private zone: NgZone) {
        super(_router, aservice, _message, toastr, vcr, toastrOptions, service);
        this.isLoading = true;
        this.treeEntity = new TreeEntity();
        this.localStorageSelectedNodeName = "selectedItemHierarchyNode";
        this.selectedNode = new SelectedNode();
        this.treeconfig.screenName = "Rules Filter List";
    }

    ngOnInit() {
        this.setWindowAccessId(this.globalSettings);
        this.windowCurrentHeight = window.innerHeight;
        this.config.selectable.mode = 'multiple';
        this.fillData();
    }

    private fillData() {
        this.getItemHierarcyNodeData();
        forkJoin([this.service.GetData({ winTagId: this.buttonPanelAccess.windowTag }, "SharedServices", "CheckScreenAccess"),
        this.service.GetData({ productId: this.productId }, "SharedServices", "GetProductLowestLevelDetail")]).subscribe(results => {
            this.checkAccess = results[0].json().message.status ? results[0].json().message.outParam[0].paramValue : 'N';
            this.lowestLevelIndicator = results[1].json().entity.lowestLevelIndicator;
        }, errData => { this.isLoading = false });
    }

    ngDoCheck() {
        this.zone.runOutsideAngular(() => {
            this.treeViewHeight = this.setTreeViewHeight(90);
            this.SetSpliterHeight(window.innerHeight);
            this.adjstVAEPanelHeighIntHorzMode(window.innerHeight - 40);
            this.kpScrollHeightSet = this.kpScrollHeight;
        });
    }

    ngOnDestroy() {
        this.selectedMenuItem.menuItem.displayName = "";
    }

    private onTreeNodeSelect(e) {
        localStorage.setItem(this.localStorageSelectedNodeName, JSON.stringify({
            "nodeId": e.dataItem.nodeId,
            "nodeId1": e.dataItem.nodeId1,
            "nodeParentId": e.dataItem.nodeParentId, "nodeParentId1": e.dataItem.nodeParentId1,
            "nodeType": e.dataItem.nodeType, "nodeDescription": e.dataItem.nodeDescription, "contractNumber": e.dataItem.nodeId,
            "rootId": e.dataItem.nodeParentId1, "myIndex": e.dataItem.myIndex, "nodeParentDescription": e.dataItem.extraInfo
        }));
        this.selectedNode = JSON.parse(localStorage.getItem(this.localStorageSelectedNodeName));
        this.handelButtonAccess();
        if (e.selectedNodeElem) {
            this.scrollObj.scrollToNode = e.selectedNodeElem;
            this.scrollObj.treePos = this.scrollObj.scrollToNode.closest(".tree-vert-scroll");
            this.scrollObj.scrollPos = this.scrollObj.scrollToNode.closest(".tree-vert-scroll").scrollTop;
            this.scrollObj.treeDataIndex = e.index;
        }
    }

    private handelButtonAccess() {
        this.setButtonPanelAccess(true, true, true);
        let allowAdd = false;
        let allowEdit = false;
        let allowDelete = false;
        let productId = this.productId ? this.productId : "";
        if (this.lowestLevelIndicator == 'Y') {
            switch (this.selectedNode.nodeType) {
                case 'ITM':
                case 'ITMSUB':
                case 'TITMSUB':
                    this.headerForMode = 'Item Detail';
                    allowAdd = true;
                    if (this.selectedNode.nodeType == 'ITMSUB' || this.selectedNode.nodeType == 'TITMSUB')
                        allowEdit = true;
                    if (this.selectedNode.nodeType == 'ITMSUB')
                        allowDelete = true;
                    this.setButtonPanelAccess(!allowAdd, !allowEdit, !allowDelete);
                    break;
                case 'IADJ':
                case 'IADJSUB':
                case 'DADJSUB':
                    this.headerForMode = 'Adjustment Detail';
                    this.setButtonPanelAccess(false, true, true);
                    break;
            }
            if (productId == "") {
                switch (this.selectedNode.nodeType) {
                    case 'ITMDEF':
                    case 'TITMDEF':
                    case 'ITMDEFSUB':
                    case 'TITMDEFSUB':
                        this.headerForMode = 'Definition Item Maintenace';
                        if (this.selectedNode.nodeType != "ITMDEFSUB")
                            allowAdd = true;
                        if (this.selectedNode.nodeType == "ITMDEFSUB" || this.selectedNode.nodeType == "TITMDEFSUB") {
                            allowAdd = false;
                            allowEdit = allowDelete = true;
                        }
                        this.setButtonPanelAccess(!allowAdd, !allowEdit, !allowDelete);
                        break;
                }
            }
            else {
                switch (this.selectedNode.nodeType) {
                    case 'ITMDEF':
                    case 'ITMDEFSUB':
                        this.headerForMode = 'Definition Item Maintenace';
                        if (this.selectedNode.nodeType != "ITMDEFSUB")
                            allowAdd = true;
                        else if (this.selectedNode.nodeType == "ITMDEFSUB") {
                            allowAdd = false;
                            allowEdit = allowDelete = true;
                        }
                        this.setButtonPanelAccess(!allowAdd, !allowEdit, !allowDelete);
                        break;
                }
            }
            if (productId == "") {
                switch (this.selectedNode.nodeType) {
                    case 'TINCEXC':
                    case 'TITMINCEXC':
                    case 'TINCEXCSUB':
                    case 'INCEXC':
                    case 'ITMINCEXC':
                    case 'INCEXCSUB':
                        this.headerForMode = 'Product Include/Exclude Detail';
                        allowAdd = true;
                        if (this.selectedNode.nodeType == 'INCEXCSUB' || this.selectedNode.nodeType == 'TINCEXCSUB') {
                            allowAdd = false;
                            allowEdit = allowDelete = true;
                        }
                        this.setButtonPanelAccess(!allowAdd, !allowEdit, !allowDelete);
                        break;
                }
            }
            else {
                switch (this.selectedNode.nodeType) {
                    case 'INCEXC':
                    case 'ITMINCEXC':
                    case 'INCEXCSUB':
                        this.headerForMode = 'Product Include/Exclude Detail';
                        allowAdd = true;
                        if (this.selectedNode.nodeType == 'INCEXCSUB') {
                            allowAdd = false;
                            allowEdit = allowDelete = true;
                        }
                        this.setButtonPanelAccess(!allowAdd, !allowEdit, !allowDelete);
                        break;
                    case 'TITMINCEXC':
                        this.setButtonPanelAccess(false, true, true);
                        break;
                }
            }
        }
        else {
            switch (this.selectedNode.nodeType) {
                case 'IADJ':
                case 'IADJSUB':
                case 'DADJSUB':
                    this.headerForMode = 'Adjustment Detail';
                    this.setButtonPanelAccess(false, true, true);
                    break;
            }
        }
    }

    private ondblClickTreeNode(e) {
        this.onTreeNodeSelect(e);
        if (this.selectedNode.nodeId1 > 0 && (this.selectedNode.nodeType == 'IADJSUB' || this.selectedNode.nodeType == 'DADJSUB')) {
            this.mode = UserMessages.PageModeView;
            this.setTogglePanel(true, true, true);
            this.ChangePanSizeToMin();
        }
    }

    public postBindTree() {
        if (this.treeEntity) {
            this.treeEntity.treeNodes.forEach(d => { this.assignNodeColor(d) });
            if (this.searchModel.myIndex == 0) {
                let node = this.getNodesBySearchCriteria({ childNodes: this.treeEntity.treeNodes }, "Itm1", "nodeId");
                if (node) {
                    this.treeEntity.expandedKeys = node.nodeFullPath;
                    this.treeEntity.expandedKeys.push(node.myIndex);
                }
            }
            else if (this.newNodePrimaryKey) {
                let node = this.getNodesBySearchCriteria({ childNodes: this.treeEntity.treeNodes }, this.newNodePrimaryKey, this.newNodePrimaryKey.indexOf("D") == 0 ? 'nodeId' : 'nodeId1');
                if (node) {
                    this.treeEntity.expandedNotReqKeys = [];
                    if (node.childNodes && node.childNodes.length > 0)
                        node.childNodes.forEach(d => { this.getChildNodeId(d) });
                    this.treeEntity.expandedKeys = this.treeEntity.expandedKeys.filter(x => !this.treeEntity.expandedNotReqKeys.includes(x));
                    this.treeEntity.expandedNotReqKeys = [];
                    this.onTreeNodeSelect({ dataItem: node });
                }
                this.newNodePrimaryKey = null;
            }
        }
        setTimeout(() => {
            if (this.scrollObj.treePos) {
                this.scrollObj.treePos.scrollTop = this.scrollObj.scrollPos; if (this.scrollObj.treePos.querySelector("[data-treeindex='" + this.scrollObj.treeDataIndex + "']")) {
                    this.scrollObj.treePos.querySelector("[data-treeindex='" + this.scrollObj.treeDataIndex + "'].k-in").classList.add("k-state-focused");
                }
                else {
                    var tempIndex = this.scrollObj.treeDataIndex;
                    var tempArr = tempIndex.split('_');
                    tempIndex = tempArr[0] + '_' + tempArr[1] + '_' + tempArr[2];
                    if (this.scrollObj.treePos.querySelector("[data-treeindex='" + tempIndex + "']")) {
                        this.scrollObj.treePos.querySelector("[data-treeindex='" + tempIndex + "'].k-in").classList.add("k-state-focused");
                    }
                }
            }
        }, 2000);
        this.handelButtonAccess();
    }

    private getChildNodeId(item) {
        this.treeEntity.expandedNotReqKeys.push(item.myIndex);
        if (item.childNodes && item.childNodes.length > 0)
            item.childNodes.forEach(d => { this.getChildNodeId(d) });
        return;
    }

    private assignNodeColor(item) {
        if (item.nodeType == "TGITMSUB" || item.nodeType == "TITMSUB" && this.productId != "")
            item.nodeForeColor = 'rgb(58,124,175)';
        else if (item.nodeType == "IADJSUB" || item.nodeType == "DADJSUB" || item.nodeType == "INCEXCSUB") {
            let oneLUpParent = this.getNodesBySearchCriteria(this.treeEntity.treeNodes[0], item.nodeFullPath[item.nodeFullPath.length - 2]);
            if (oneLUpParent && oneLUpParent.nodeForeColor == 'rgb(58,124,175)')
                oneLUpParent.nodeForeColor = 'rgb(255, 0, 0)';
        }
        if (item.childNodes && item.childNodes.length > 0)
            item.childNodes.forEach(d => { this.assignNodeColor(d) });
    }

    private getItemHierarcyNodeData() {
        this.isLoading = true;
        this.service.SearchTreeData({ "productId": this.productId }, "SetupProductDetailItemHierarchyTree").subscribe(results => {
            if (!this.searchModel)
                this.searchModel = { contractNumber: '', myIndex: 0 };
            if (this.newNodePrimaryKey) {
                let node = this.getNodesBySearchCriteria({ childNodes: results.json().entityList }, this.newNodePrimaryKey, (this.newNodePrimaryKey.indexOf("D") == 0 || this.newNodePrimaryKey.indexOf("Iadj") == 0 )? 'nodeId' : 'nodeId1');
                if (node) {
                    if (node.nodeType.indexOf('INCEXC') > -1 || node.nodeType == 'ITM' || node.nodeType == 'ITMSUB' || node.nodeType == 'TITMSUB' || this.newNodePrimaryKey.indexOf("D") == 0 || node.nodeType == 'IADJ')                        
                        this.searchModel = { contractNumber: this.newNodePrimaryKey, myIndex: node.myIndex };                                                
                }                
            }
            this.bindTree(results);
            this.isLoading = false;
        }, errData => { this.isLoading = false });
    }

    public onClickProductVersion() {
        if (this.selectedNode.nodeType != "TITMSUB" && this.selectedNode.nodeType != "TITMDEF") {
            this.showMessage("Please select a template Item", "");
            return false;
        }
        this.isLoading = true;
        this.service.InsertUpdateData({ "NodeType": "ProductVersion", productId: this.productId, nodeParentDescription: JSON.parse(localStorage.getItem(this.localStorageSelectedNodeName)).nodeParentDescription }, this.controllerName).subscribe(result => {
            this.message = result.json();
            if (this.message.status) {
                this.close();
                this.getItemHierarcyNodeData();
                if (this.message.userMessages.length == 1)
                    this.showToastrMessage(this.message.lastUserMessage, '', ToasterType.Success);
            }
            else
                this.showMessage(this.message.lastUserMessage, UserMessages.showMessageTitle, this.message.userMessages);
            this.isLoading = false;
        }, function (error) { this.isLoading = false; });

    }

    public onClickCopyProduct() {
        this.openCopyProduct = true;
        this.entity = new Entity();
        this.mySelection = [];
        this.getGridSelectedRecord({ "NodeType": "CopyProduct", nodeId1: this.productId });
    }

    public postSelectedRecord() {
        this.GridResult = this.entity.setupProductDetailItemHierCopyProductEntity
        this.gridData = this.loadDataCustom(this.GridResult);
    }

    public onMultiselect(selectedItems) {
        this.mySelection = selectedItems;
    }

    public onClickOk() {
        if (this.mySelection.length == 0) {
            this.showMessage('Please check at least one episode to copy', UserMessages.showMessageTitle);
            return false;
        }
        let rowData = "";
        this.mySelection.forEach(d => {
            rowData = rowData + d.productId + "|";
        });
        this.isLoading = true;
        this.service.InsertUpdateData({ nodeType: 'CopyProduct', nodeId1: this.productId, nodeParentDescription: rowData }, this.controllerName).subscribe(result => {
            this.message = result.json();
            if (this.message.status) {
                this.openCopyProduct = false;
                this.getItemHierarcyNodeData();
            }
            else
                this.showMessage(this.message.lastUserMessage, UserMessages.showMessageTitle, this.message.userMessages);
            this.isLoading = false;
        }, function (error) { this.isLoading = false; this.disableSaveButton = false; });
    }

    private closeSearch() {
        this.openCopyProduct = false;
    }

    public onClickCancel() {
        this.openCopyProduct = false;
    }

    public onClickAdd() {
        this.mode = UserMessages.PageModeAdd;
        this.onClickAddNode();
    }

    public onClickUpdate() {
        this.mode = UserMessages.PageModeEdit;
        this.onClickUpdateNode();
    }

    public onClickDelete() {
        this.mode = UserMessages.PageModeDelete;
        this.onClickDeleteNode();
    }

    private onclickSaveSuccess(message) {
        if (message.status) {
            this.showToastrMessage(message.lastUserMessage, '', ToasterType.Success);
            if (this.mode == UserMessages.PageModeAdd)
                if (message && message.primaryKey)
                    this.newNodePrimaryKey = message.primaryKey.toString();
                else
                    this.searchModel = { contractNumber: '', myIndex: 0 };
            this.close();
            this.getItemHierarcyNodeData();
        }
        else
            this.showMessage(message.lastUserMessage, UserMessages.showMessageTitle, message.userMessages);
    }

    public postInsertUpdateNode() {
        this.getItemHierarcyNodeData();
    }

    private setNodeColor(e) {
        return e.nodeForeColor ? e.nodeForeColor : '';
    }

    public refreshTree() {
        this.treeEntity = new TreeEntity();
        this.selectedNode = new SelectedNode();
        this.close();
        this.fillData();
    }

    GridModel = [{ field: 'productTitle', title: 'Season', width: 80, filterable: true },
    { field: 'productTitle1', title: 'Episode', width: 80, filterable: true }]
}

class Entity { }

class TreeEntity {
    expandAllNodes: boolean = false;
    expandedKeys: any[] = [];
    selectedKeys: any[] = [];
    treeNodes: any[];
    selection: SelectableSettings = { mode: 'multiple' };
    expandedNotReqKeys: any[] = [];
}