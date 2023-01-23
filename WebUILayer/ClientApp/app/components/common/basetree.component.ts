import { Injectable, ViewContainerRef, NgZone, AfterViewInit, Router } from '../angular.component';
import { DialogService, CheckableSettings, SelectableSettings } from "../kendo.component";
import { ParisDBService, AuthenticationService } from "../../../providers/providers.component";
import { ToastsManager, ToastOptions } from 'ng2-toastr/ng2-toastr';
import { BaseComponent } from '../common/base.component'
import { SpliterConfig, ToasterType, UserMessages } from "./constants";

@Injectable()
export abstract class BaseTreeComponent extends BaseComponent {
    public selectedNode: SelectedNode;
    public localStorageSelectedNodeName: any = 'selectedNode';

    constructor(public _router: Router, public aservice: AuthenticationService, public _message: DialogService, public toastr: ToastsManager, public vcr: ViewContainerRef, public toastrOptions: ToastOptions, public service: ParisDBService/*, private globalSettings: GlobalSettings, public zone: NgZone, private autoservice: AutocompleteService*/) {
        super(_router, aservice, _message, toastr, vcr, toastrOptions, service);
    }

    public GetTreeData(searchModel) {
        this.isLoading = true;
        this.treeEntity.treeNodes = null;
        this.service.SearchTreeData(
            searchModel
            , this.controllerName).subscribe(result => {
                if (result.json().message.status && result.json().entityList.length > 0) {
                    this.entity.expandedKeys = [];
                    this.getTreeNodeFullPath({ childNodes: result.json().entityList });
                    this.treeEntity.selectedKeys = [];
                    this.treeEntity.selectedKeys.push(this.searchModel.myIndex);
                    this.treeEntity.treeNodes = result.json().entityList;
                    this.postGetTreeData();
                }
                else
                    this.showToastrMessage(result.json().message.lastUserMessage, '', ToasterType.Info);
                this.isLoading = false;
            },
                errData => { this.isLoading = false; });
    }

    public bindTree(result) {
        if (result.json().message.status) {
            this.treeEntity.expandedKeys = [];
            this.getTreeNodeFullPath({ childNodes: result.json().entityList });
            this.treeEntity.selectedKeys = [];
            this.treeEntity.selectedKeys.push(this.searchModel.myIndex);
            this.treeEntity.treeNodes = result.json().entityList;
            let prevselectedNodeRootId = this.selectedNode.rootId ? this.selectedNode.rootId : null; //PRS-666
            this.selectedNode = this.getNodesBySearchCriteria({ childNodes: result.json().entityList }, this.searchModel.myIndex);
            if (this.selectedNode) {
                localStorage.setItem(this.localStorageSelectedNodeName, JSON.stringify({
                    "nodeId": this.selectedNode.nodeId, "nodeId1": this.selectedNode.nodeId1, "nodeParentId": this.selectedNode.nodeParentId, "nodeParentId1": this.selectedNode.nodeParentId1,
                    "nodeType": this.selectedNode.nodeType, "nodeDescription": this.selectedNode.nodeDescription,
                    "rootId": prevselectedNodeRootId ? prevselectedNodeRootId : this.selectedNode.nodeId1, //PRS-666
                    "myIndex": this.searchModel.myIndex
                }));
            }
            if (this.treeEntity.expandAllNodes)
                this.onTreeNodeExpand(true);
            this.postBindTree();
        }
        else
            this.showToastrMessage(result.json().message.lastUserMessage, '', ToasterType.Info);
        this.isLoading = false;
    }

    public getTreeNodeFullPath(item) {
        if (item.myIndex != undefined && item.myIndex == this.searchModel.myIndex) {
            this.treeEntity.expandedKeys = item.nodeFullPath;
            this.treeEntity.expandedKeys.push(item.myIndex);
            if (item.childNodes)
                item.childNodes.forEach(d => { this.treeEntity.expandedKeys.push(d.myIndex) });
        }
        if (item.childNodes && item.childNodes.length > 0) {
            for (var i = 0; i < item.childNodes.length; i++) {
                this.getTreeNodeFullPath(item.childNodes[i])
                if (this.treeEntity.expandedKeys.length > 0)
                    break;
            }
        }
        return;
    }

    public onTreeNodeExpand(status) {
        this.treeEntity.expandAllNodes = status;
        this.treeEntity.expandedKeys = [];
        if (this.treeEntity.expandAllNodes)
            this.treeEntity.treeNodes.forEach(d => { this.expandNodeAndChild(d) });
    }

    public expandNodeAndChild(item) {
        this.treeEntity.expandedKeys.push(item.myIndex);
        if (item.childNodes && item.childNodes.length > 0) {
            for (var i = 0; i < item.childNodes.length; i++) {
                this.expandNodeAndChild(item.childNodes[i]);
            }
        }
    }

    public onClickAddNode() {
        this.disableAllButtons();
        this.mode = UserMessages.PageModeAdd;
        this.setTogglePanel(true, true, true);
        this.ChangePanSizeToMin();
        this.postClickAddNode();
    }

    public onClickUpdateNode() {
        if (this.selectedNode) {
            this.disableAllButtons();
            this.mode = UserMessages.PageModeEdit;
            this.setTogglePanel(true, true, true);
            this.ChangePanSizeToMin();
            this.postClickUpdateNode();
        }
        else
            this.showMessage(UserMessages.SelectRowFromGrid, UserMessages.showMessageTitle);
    }

    public onClickDeleteNode() {
        if (this.selectedNode) {
            this.disableAllButtons();
            this.mode = UserMessages.PageModeDelete;
            this.setTogglePanel(true, true, true);
            this.ChangePanSizeToMin();
        }
        else
            this.showMessage(UserMessages.SelectRowFromGrid, UserMessages.showMessageTitle);
    }

    public postBindTree() { }

    public postGetTreeData() { }

    public close() {
        this.setTogglePanel(true, false, false);
        this.ChangePanSizeToMax();
        this.setButtonAccessFromActualPageMatrix();
        this.mode = null;
        this.postonClose();
    }

    public postClickAddNode() { }
    public postClickUpdateNode() { }
    public postInsertUpdateNode() { }
    public postDeleteNode() { }
    public postNodeSelectedRecord() { }
    public postonClose() { }

    public getNodesBySearchCriteria(item, keyVal, keyName = "myIndex"): any {
        if (item[keyName] == keyVal)
            return item;
        else if (item.childNodes && item.childNodes.length > 0) {
            var node;
            for (var i = 0; i < item.childNodes.length; i++) {
                node = this.getNodesBySearchCriteria(item.childNodes[i], keyVal, keyName);
                if (node)
                    break;
            }
            return node;
        }
    }
}

export class SelectedNode {
    nodeType: string;
    contractNumber: string;
    nodeDescription: string;
    nodeId: any;
    nodeId1: number;
    nodeParentId: string;
    nodeParentId1: string;
    rootId: any;
    myIndex: any;
}