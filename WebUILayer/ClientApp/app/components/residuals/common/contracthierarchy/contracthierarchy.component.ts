import { Component, ViewContainerRef, NgZone, AfterViewInit, Router, HostListener, ViewEncapsulation, Input, Output, EventEmitter } from '../../../angular.component';
import { DialogService, SelectableSettings, CheckableSettings } from "../../../kendo.component";
import { ParisDBService, AuthenticationService } from '../../../../../providers/providers.component';
import { GlobalSettings } from '../../../../config/global-settings';
import { ToastsManager, ToastOptions } from 'ng2-toastr/ng2-toastr';
import { ToasterType, ApiActionName, UserMessages } from '../../../common/constants';
import { BaseTreeComponent, SelectedNode } from '../../../common/basetree.component';

@Component({
    selector: 'contract-hier',
    templateUrl: './contracthierarchy.component.html',
    encapsulation: ViewEncapsulation.None
})

export class ContractHierResComponent extends BaseTreeComponent {
    public checkableSetting: CheckableSettings = {
        checkChildren: false,
        enabled: false,
        checkParents: false
    }
    @Input('mode') mode: string = "";
    @Input('treeViewHeight') treeViewHeight;
    @Output('onNodeSelect') onNodeSelect = new EventEmitter<any>();
    private newlyNodeAdded: any;

    constructor(public _router: Router, public aservice: AuthenticationService, public _message: DialogService, public toastr: ToastsManager, public vcr: ViewContainerRef, public toastrOptions: ToastOptions, public service: ParisDBService) {
        super(_router, aservice, _message, toastr, vcr, toastrOptions, service);
        this.isLoading = true;
        this.searchModel = {};
        this.treeEntity = new TreeEntity();
        this.entity = new Entity();
        this.controllerName = "RulesGuildObligationContractHier";
        this.treeconfig.screenName = "Contract Hierarchy";
        this.localStorageSelectedNodeName = "selectedGuild";
    }

    ngOnInit() {
        this.getContractHierarchyTree(null);
    }

    public getContractHierarchyTree(newNode) {
        this.newlyNodeAdded = newNode;
        this.searchModel = localStorage.getItem(this.localStorageSelectedNodeName) ? JSON.parse(localStorage.getItem(this.localStorageSelectedNodeName)) : {};
        this.GetTreeData({});
    }

    public postGetTreeData() {
        if (!this.searchModel.myIndex && this.treeEntity.treeNodes.length > 0)
            this.treeEntity.expandedKeys = [0];
        else if (this.searchModel.myIndex && this.treeEntity.treeNodes.length > 0) {
            let node = this.getNodesBySearchCriteria({ childNodes: this.treeEntity.treeNodes }, this.searchModel.nodeId, "nodeId");
            if (!node)
                node = this.getNodesBySearchCriteria({ childNodes: this.treeEntity.treeNodes }, this.searchModel.guildStkRoleId, "guildStkRoleId");
            if (node) {
                this.searchModel.myIndex = node.myIndex;
                this.treeEntity.selectedKeys = [];
                this.treeEntity.selectedKeys = [node.myIndex];
                this.updateGuildLocalStorage({ dataItem: node });
                this.treeEntity.expandedKeys = [];
                node.nodeFullPath.forEach(i => this.treeEntity.expandedKeys.push(i));
            }
        }
        if (this.newlyNodeAdded) {
            let keyValue, keyName;
            if (this.newlyNodeAdded.nodeType == 'CONT' || this.newlyNodeAdded.nodeType == 'CON') {
                if (this.newlyNodeAdded.mode == 'Add') {
                    keyValue = this.newlyNodeAdded.primaryKey;
                    keyName = "nodeId1";
                }
                if (this.newlyNodeAdded.mode == 'Delete') {
                    keyValue = this.searchModel.guildStkRoleId;
                    keyName = "guildStkRoleId"
                }
            }
            if (this.newlyNodeAdded.nodeType == 'CONTGLD' || this.newlyNodeAdded.nodeType == 'CONTNM' || this.newlyNodeAdded.nodeType == 'CONTVER') {
                if (this.newlyNodeAdded.mode == 'Add') {
                    keyValue = this.newlyNodeAdded.primaryKey;
                    keyName = "contractVersionId";
                }
                if (this.newlyNodeAdded.mode == 'Delete') {
                    keyValue = this.searchModel.nodeId1;
                    keyName = "nodeId1"
                }
            }
            if (this.newlyNodeAdded.mode == 'Add' || this.newlyNodeAdded.mode == 'Delete') {
                let node = this.getNodesBySearchCriteria({ childNodes: this.treeEntity.treeNodes }, keyValue, keyName);
                this.treeEntity.selectedKeys = [node.myIndex];
                this.treeEntity.expandedKeys = node.nodeFullPath;
                this.onTreeNodeSelect({ dataItem: node });
            }
        }
    }

    private onTreeNodeSelect(e) {
        this.onNodeSelect.emit(e);
    }

    public updateGuildLocalStorage(e) {
        localStorage.setItem(this.localStorageSelectedNodeName, JSON.stringify({
            "contractVersionId": e.dataItem.contractVersionId, "guildStkRoleId": e.dataItem.guildStkRoleId, "myIndex": e.dataItem.myIndex, "flag": e.dataItem.flag,
            "nodeDescription": e.dataItem.nodeDescription, "nodeId": e.dataItem.nodeId, "nodeId1": e.dataItem.nodeId1,
            "nodeLevelNumber": e.dataItem.nodeLevelNumber, "nodeLevelNumber2": e.dataItem.nodeLevelNumber2, "nodeLevelNumber3": e.dataItem.nodeLevelNumber3,
            "nodeParentId": e.dataItem.nodeParentId, "nodeParentId1": e.dataItem.nodeParentId1, "nodeType": e.dataItem.nodeType, "versionNameId": e.dataItem.versionNameId
        }));
    }

    public expandContractTreeNode(e) {
        this.expandNodeAndChild(e);
    }

    private onExpandNode(expandedNodes) {
        this.treeEntity.treeNodes.forEach(d => { this.removeChildFromExpand(d, expandedNodes) });
    }

    private removeChildFromExpand(item, expandedNodes) {
        if (item.childNodes && item.childNodes.length > 0) {
            if (expandedNodes.filter(d => d == item.myIndex).length == 0) {
                this.treeEntity.expandedNotReqKeys = [];
                this.getChildNodeId(item);
                this.treeEntity.expandedKeys = this.treeEntity.expandedKeys.filter(x => !this.treeEntity.expandedNotReqKeys.includes(x));
                this.treeEntity.expandedNotReqKeys = [];
            }
            else
                for (var i = 0; i < item.childNodes.length; i++)
                    this.removeChildFromExpand(item.childNodes[i], expandedNodes);
        }
    }

    private getChildNodeId(item) {
        this.treeEntity.expandedNotReqKeys.push(item.myIndex);
        if (item.childNodes && item.childNodes.length > 0)
            item.childNodes.forEach(d => { this.getChildNodeId(d) });
        return;
    }
}

class TreeEntity {
    expandAllNodes: boolean = false;
    expandedKeys: any[] = [];
    selectedKeys: any[] = [];
    treeNodes: any[];
    selection: SelectableSettings = { mode: 'multiple' };
    expandedNotReqKeys: any[] = [];
}

class Entity {
}