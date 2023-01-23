import { Component, ViewContainerRef, NgZone, AfterViewInit, Router } from '../../angular.component';
import { DialogService, CheckableSettings, SelectableSettings } from "../../kendo.component";
import { BaseComponent, ItemData, ItemDataInteger } from '../../common/base.component';
import { ParisDBService, AuthenticationService, AutocompleteService } from '../../../../providers/providers.component';
import { GlobalSettings } from '../../../config/global-settings';
import { ToastsManager, ToastOptions } from 'ng2-toastr/ng2-toastr';
import { ToasterType, ApiActionName, UserMessages, AppsettingsModel, KeyCodes } from '../../common/constants';
import { MenuItems } from "../../common/contextmenu.component";
import { forkJoin } from 'rxjs/observable/forkJoin';
import { BaseTreeComponent, SelectedNode } from '../../common/basetree.component';
import { HostListener } from '@angular/core';

@Component({
    selector: 'setup-stmt-itemhierarchy',
    templateUrl: './setupstmtitemhierarchy.component.html',
    host: { '(window:resize)': 'onWindowResize($event)' }
})

export class SetupStmtItemHierarchy extends BaseTreeComponent {
    private isOpenedSearch: boolean = false;
    private itemCode: any;
    private versionId: any;
    private parentVersionId: any;
    private stmtId: any;
    private dialogTitle: string = '';
    private expressionDialogTitle: string = '';
    private selectedContractGroup: any;
    private headerSetupContract: string = '';
    private minMaxId: any;
    private itemDescription: string;
    private headerData: any;
    private searchItemContext: SearchItemContext;
    private kpScrollHeightSet: number;
    private recoupStatementId: any;
    private recoupItemCode: any;
    private recoupSequenceNumber: any;
    private pageSource: string = '';
    private isSearchRequired: boolean = true;
    private preserveMyIndex: boolean = false;
    private rowHeading: string = '';
    private columnHeading: string = '';
    private searchNewNode: any = false;
    public checkableSetting: CheckableSettings = {
        checkChildren: false,
        enabled: false,
        checkParents: false
    }

    constructor(public _router: Router, public aservice: AuthenticationService, public _message: DialogService, public toastr: ToastsManager, public vcr: ViewContainerRef, public toastrOptions: ToastOptions, private globalSettings: GlobalSettings, public service: ParisDBService, public zone: NgZone, private autoservice: AutocompleteService) {
        super(_router, aservice, _message, toastr, vcr, toastrOptions, service);
        this.isLoading = true;
        this.treeEntity = new TreeEntity();
        this.localStorageSelectedNodeName = "selectedSetupStmtItemHierarchy";
        this.selectedNode = new SelectedNode();
        this.selectedMenuValue = '/participation/setup-stmt-itemhierarchy';
        this.controllerName = "SetupStmtItemHierarchy";
        this.treeconfig.screenName = "Item Hierarchy";
        this.menuItems = [{ displayName: 'Assign Item', index: 1, isEnable: false, shortCutKey: 'Alt + G' },
        { displayName: 'New Version', index: 2, isEnable: false },
        { displayName: 'Expression', index: 3, isEnable: true },
        { displayName: 'Royalty Rates', index: 4, isEnable: true },
        { displayName: 'Fees', index: 5, isEnable: true, shortCutKey: 'Alt + L' },
        { displayName: 'Drill Down', index: 6, isEnable: true, shortCutKey: 'Alt +O' },
        { displayName: 'View', index: 7, isEnable: true, shortCutKey: 'Alt + V' },
        { displayName: 'Copy Attributes', index: 8, isEnable: true },
        { displayName: 'Copy Item', index: 9, isEnable: true }];
    }

    ngOnInit() {
        this.setWindowAccessId(this.globalSettings);
        let nodeData = JSON.parse(localStorage.getItem(this.localStorageSelectedNodeName));
        if (nodeData && nodeData.rootId != "StmtFormat")
            localStorage.removeItem(this.localStorageSelectedNodeName);
        else if (nodeData && nodeData.rootId == "StmtFormat") {
            this.pageSource = "StmtFormat";
            this.itemCode = nodeData.nodeParentId;
            this.rowHeading = nodeData.rowHeading;
            this.columnHeading = nodeData.columnHeading;
        }
        localStorage.removeItem("selectedSetupStmtItemHierRoyaltyRate");
        let searchStmtModel = JSON.parse(localStorage.getItem("selectedSetupStmtNode"));
        this.isLoading = true;
        this.service.GetData({ "contractId": searchStmtModel ? searchStmtModel.rootId : null, "cGFlag": 'S' }, "SharedServices", "GetCotractGroupHeader").subscribe(result => {
            if (result.json().message.status)
                this.headerData = result.json().entity;
            this.isLoading = false;
        }, errData => { this.isLoading = false });
        let searchModelContract = JSON.parse(localStorage.getItem("selectedContractGroup"));
        if (searchModelContract && searchModelContract.groupId == 0) {
            this.isSearchRequired = false;
            let menuData = [];
            this.statementSetupMenuData.forEach(d => { if (d.itemData == "Statement Hierarchy" || d.itemData == "Statement Format" || d.itemData == "Item Hierarchy" || d.itemData == "Schedule A Hierarchy") menuData.push(d); });
            this.statementSetupMenuData = menuData;
        }
    }

    public postGetWindowAccessForUserRoleSuccess() {
        this.getItemHierarcyNodeData(null, this.itemCode);
        this.setButtonPanelAccess(true, true, true);
    }

    public postSetButtonPanelAccess() {
        if (this.actualButtonPanelMatrix.AllowAdd)
            this.menuItems.forEach(d => { if (d.displayName == "Assign Item" || d.displayName == "New Version") d.isEnable = true; });
    }

    ngDoCheck() {
        this.SetSpliterHeight(window.innerHeight - this.naturalSrce);
        this.windowCurrentHeight = window.innerHeight;
        this.treeViewHeight = this.setTreeViewHeight(50 + this.topResultCtrlElementView.nativeElement.offsetHeight);
        this.adjstVAEPanelHeighIntHorzMode(window.innerHeight - (this.naturalSrce + 40));
        this.kpScrollHeightSet = this.kpScrollHeight;
    }

    ngOnDestroy() {
        this.selectedMenuItem.menuItem.displayName = "";
    }

    private getNaturalSourceHeight(e) {
        this.naturalSrce = e;
    }

    private onTreeNodeSelect(e) {
        localStorage.setItem(this.localStorageSelectedNodeName, JSON.stringify({
            "nodeId": e.dataItem.nodeId,
            "nodeId1": e.dataItem.nodeId1,
            "nodeParentId": e.dataItem.nodeParentId, "nodeParentId1": e.dataItem.nodeParentId1,
            "nodeType": e.dataItem.nodeType, "nodeDescription": e.dataItem.nodeDescription, "contractNumber": e.dataItem.nodeId,
            "rootId": e.dataItem.nodeParentId1, "myIndex": e.dataItem.myIndex
        }));
        this.selectedNode = JSON.parse(localStorage.getItem(this.localStorageSelectedNodeName));
        if (e.dataItem.nodeLevelNumber == 15 && this.itemCode != e.dataItem.nodeId1) {
            this.itemCode = e.dataItem.nodeId1;
            this.getItemHierarcyNodeData(null, e.dataItem.nodeId1);
        }
        this.handelButtonAccess();
        this.versionId = e.dataItem.versionId;
        if ((this.selectedNode.nodeType == "CONT" && this.selectedNode.nodeParentId != "CONTITM") ||
            (this.selectedNode.nodeType == "CONS" && this.selectedNode.nodeParentId != "CONSITM") ||
            (this.selectedNode.nodeType == "GL" && this.selectedNode.nodeParentId != "GLITM") ||
            (this.selectedNode.nodeType == "ADV" && this.selectedNode.nodeParentId != "ADVITM") ||
            (this.selectedNode.nodeType == "BON" && this.selectedNode.nodeParentId != "BONITM") ||
            (this.selectedNode.nodeType == "CELL" && this.selectedNode.nodeParentId != "GCELL") ||
            (this.selectedNode.nodeType == "DUE" && this.selectedNode.nodeParentId != "DUE") ||
            (this.selectedNode.nodeType == "FEE" && this.selectedNode.nodeParentId != "CALFEE") ||
            (this.selectedNode.nodeType == "GRS" && this.selectedNode.nodeParentId != "CALGRS") ||
            (this.selectedNode.nodeType == "HV" && this.selectedNode.nodeParentId != "HVR") ||
            (this.selectedNode.nodeType == "INT" && this.selectedNode.nodeParentId != "INTITM") ||
            (this.selectedNode.nodeType == "RES" && this.selectedNode.nodeParentId != "CALRES") ||
            (this.selectedNode.nodeType == "TDS" && this.selectedNode.nodeParentId != "CALTDS") ||
            (this.selectedNode.nodeType == "TOT" && this.selectedNode.nodeParentId != "TOTA"))
            this.parentVersionId = this.selectedNode.nodeId1;
        this.minMaxId = (e.dataItem.nodeType == "ALL" && e.dataItem.minMaxId) ? e.dataItem.minMaxId : null;
        if (this.selectedNode.nodeType == "RCP") {
            this.recoupStatementId = e.dataItem.recoupStatementId;
            this.recoupItemCode = e.dataItem.recoupItemCd;
            this.recoupSequenceNumber = e.dataItem.recoupSequemceNumber;
        }
    }

    private ondblClickTreeNode(e) {
        if (e.dataItem.nodeType == "ADJ" && e.dataItem.nodeId1 && !isNaN(e.dataItem.nodeId1)) {
            localStorage.setItem("setupStmtAdjustmentHistoryMetaData", JSON.stringify({
                "calledFrom": "StmtItemHierarchy", "itemCode": this.itemCode
            }));
            this.globalSettings.currentScreen.routelink = "/participation/setup-stmt-itemhierarchy-adjustment-history";
            this.navigateToParentChildPage(this.globalSettings, this.zone);
        }
        else
            this.onTreeNodeSelect(e);
    }

    private handelButtonAccess() {
        (this.selectedNode && this.selectedNode.nodeType != "GL") ? ((this.selectedNode.nodeId1 && !isNaN(this.selectedNode.nodeId1) && this.selectedNode.nodeType != "ADJ") ? this.setButtonPanelAccess(false, false, false) : this.setButtonPanelAccess(false, true, true)) : this.setButtonPanelAccess(true, true, true);
    }

    public postBindTree() {
        if (this.selectedNode && this.treeEntity) {
            this.treeEntity.selectedKeys = [];
            let newKey = this.treeEntity.expandedKeys[this.treeEntity.expandedKeys.indexOf(this.selectedNode.myIndex) + 1];
            newKey = (newKey && !this.preserveMyIndex) ? newKey : this.selectedNode.myIndex;
            this.treeEntity.selectedKeys.push(newKey);
            this.preserveMyIndex = false;
            this.onTreeNodeSelect({ dataItem: this.getNodesBySearchCriteria({ childNodes: this.treeEntity.treeNodes }, newKey) });
        }
        else
            this.handelButtonAccess();
    }

    public onMenuItemClicked(e) {
        this.selectedMenuItem.menuItem.displayName = e.menuItem.displayName;
        this.selectedMenuItem.menuItem.isEnable = this.menuItems.length > 0 ? this.menuItems.find(i => i.displayName == this.selectedMenuItem.menuItem.displayName) ? this.menuItems.find(i => i.displayName == this.selectedMenuItem.menuItem.displayName).isEnable : false : false;
        switch (e.menuItem.displayName) {
            case "Assign Item":
                this.dialogTitle = "Assign Item"
                break;
            case "New Version":
                this.dialogTitle = "New Version"
                break;
            case "Expression":
                if ((this.selectedNode.nodeId1 && !isNaN(this.selectedNode.nodeId1))
                    && !(this.selectedNode.nodeType == "ADJ" || this.selectedNode.nodeType == "EXC" || this.selectedNode.nodeType == "ADV" || this.selectedNode.nodeType == "BON" || this.selectedNode.nodeType == "RES"
                        || this.selectedNode.nodeType == "FEE" || this.selectedNode.nodeType == "TDS" || this.selectedNode.nodeType == "CELL" || this.selectedNode.nodeType == "INT" || this.selectedNode.nodeType == "GRS" || this.selectedNode.nodeType == "GL"
                        || this.selectedNode.nodeType == "CONS" || this.selectedNode.nodeType == "ROY")) {
                    this.dialogTitle = "Expression";
                    this.expressionDialogTitle = "Statement Expression Builder For : " + this.itemCode + ' - ' + this.selectedNode.nodeDescription;
                }
                else {
                    this.selectedMenuItem.menuItem.displayName = "";
                    this.showMessage("An expression cannot be assigned at this level");
                    return false;
                }
                break;
            case "Royalty Rates":
                if (this.selectedNode.nodeType == "HV" && this.versionId) {
                    localStorage.setItem("selectedSetupStmtItemHierRoyaltyRate", JSON.stringify({
                        "versionId": this.versionId, "stmtId": this.stmtId, contractId: null
                    }));
                    this.globalSettings.currentScreen.routelink = "/participation/setup-stmt-itemhierarchy-royaltyrate";
                    this.navigateToParentChildPage(this.globalSettings, this.zone);
                }
                else {
                    this.selectedMenuItem.menuItem.displayName = "";
                    this.showMessage("Please Select a Homevideo Royalty Item Version");
                }
                break;
            case "Fees":
                let backUrl = "/participation/setup-stmt-itemhierarchy";
                localStorage.setItem("setupStmtFeeMetaData", JSON.stringify({
                    "rowIndex": null, "columnIndex": null, "backUrl": backUrl, "calledFrom": "StmtItemHierarchy"
                }));
                if (this.selectedNode && this.selectedNode.nodeType == "FEE" && this.versionId) {
                    this.globalSettings.currentScreen.routelink = "/participation/setup-stmt-itemhierarchy-fees";
                    this.navigateToParentChildPage(this.globalSettings, this.zone);
                }
                else {
                    this.selectedMenuItem.menuItem.displayName = "";
                    this.showMessage("Please Select a Fee Item Version");
                }
                break;
            case "Drill Down":
                if ((this.selectedNode.nodeType == "CONT" || this.selectedNode.nodeType == "CONS") && this.selectedNode.nodeId1 != null) {
                    this.globalSettings.currentScreen.routelink = "/participation/setup-stmt-itemhierarchy-drilldown";
                    this.navigateToParentChildPage(this.globalSettings, this.zone);
                }
                else {
                    this.selectedMenuItem.menuItem.displayName = "";
                    this.showMessage("Please select either Contract or Constant item");
                }
                break;
            case "Copy Attributes":
                if ((this.selectedNode.nodeId1 && !this.selectedNode.rootId && !isNaN(this.selectedNode.nodeId1)) &&
                    !(this.selectedNode.nodeType == "ADJ" || this.selectedNode.nodeType == "EXC" || this.selectedNode.nodeType == "ADV" || this.selectedNode.nodeType == "BON"
                        || this.selectedNode.nodeType == "RES" || this.selectedNode.nodeType == "FEE" || this.selectedNode.nodeType == "TDS" || this.selectedNode.nodeType == "CELL"
                        || this.selectedNode.nodeType == "INT" || this.selectedNode.nodeType == "GRS" || this.selectedNode.nodeType == "GL" || this.selectedNode.nodeType == "CONS"
                        || this.selectedNode.nodeType == "ROY" || this.selectedNode.nodeType == "EXC" || this.selectedNode.nodeType == "EVT" || this.selectedNode.nodeType == "MMX" || this.selectedNode.nodeType == "ADJ"))
                    this.dialogTitle = "Copy Attributes";
                else {
                    this.selectedMenuItem.menuItem.displayName = "";
                    this.showMessage("Please select an Item Version");
                }
                break;
            case "Copy Item":
                if (this.selectedNode.nodeId1 && !this.selectedNode.rootId && !isNaN(this.selectedNode.nodeId1))
                    this.dialogTitle = "Copy Item";
                else {
                    this.selectedMenuItem.menuItem.displayName = "";
                    this.showMessage("Please select an Item Version");
                }
                break;
            case "View":
                if (this.selectedNode.nodeId1 > 0) {
                    this.mode = UserMessages.PageModeView;
                    this.setTogglePanel(true, true, true);
                    this.ChangePanSizeToMin();
                    this.setHeaderSetupContract();
                }
                else {
                    this.showMessage("Cannot view at this level");
                    this.selectedMenuItem.menuItem.displayName = "";
                }
                break;
            default: break;
        }
    }

    private getItemHierarcyNodeData(versionId = null, itemCode = null) {
        if (localStorage.getItem("selectedSetupStmtNode") || localStorage.getItem(this.localStorageSelectedNodeName)) {
            let searchStmtModel = JSON.parse(localStorage.getItem("selectedSetupStmtNode"));
            this.searchModel = JSON.parse(localStorage.getItem(this.localStorageSelectedNodeName));
            if (this.mode == "Add" && (this.selectedNode.nodeType == 'CONT' || this.selectedNode.nodeType == 'CONS') && versionId)
                this.searchModel.contractNumber = itemCode;
            this.isLoading = true;
            this.service.SearchTreeData({ "statementId": searchStmtModel ? searchStmtModel.rootId : null, VersionId: versionId, itemCode: itemCode }, "SetupStmtItemHierarchyTree").subscribe(results => {
                if (!this.searchModel)
                    this.searchModel = { contractNumber: '', myIndex: -1 };
                else if (this.pageSource == "StmtFormat" || this.searchNewNode == true) {
                    let node = this.getNodesBySearchCriteria({ childNodes: results.json().entityList }, itemCode, "nodeId");
                    if (node)
                        this.searchModel = { contractNumber: itemCode, myIndex: this.searchNewNode == true ? node.childNodes[0].myIndex : node.myIndex };
                    this.searchNewNode = false;
                }
                this.bindTree(results);
                this.stmtId = searchStmtModel.rootId;
                this.isLoading = false;
            }, errData => { this.isLoading = false });
        }
        else {
            this.isOpenedSearch = true;
            this.isLoading = false;
        }
    }

    public onClickAdd() {
        this.mode = UserMessages.PageModeAdd;
        this.onClickAddNode();
        this.setHeaderSetupContract();
    }

    public onClickUpdate() {
        this.mode = UserMessages.PageModeEdit;
        this.onClickUpdateNode();
        this.setHeaderSetupContract();
    }

    public onClickDelete() {
        this.mode = UserMessages.PageModeDelete;
        this.onClickDeleteNode();
        this.setHeaderSetupContract();
    }

    private onclickSaveSuccess(message) {
        if (message.status) {
            this.showToastrMessage(message.lastUserMessage, '', ToasterType.Success);
            if (message.primaryKey != "SuccessCopyIncExcl") {
                this.preserveMyIndex = true;
                if (this.mode == "Add" && message && message.primaryKey) {
                    this.versionId = message.primaryKey;
                    this.searchNewNode = true;
                    this.itemCode = message.itemCode ? message.itemCode : this.itemCode;
                }
                if (this.itemCode) {
                    this.getItemHierarcyNodeData(this.versionId, this.itemCode);
                }
                else
                    this.getItemHierarcyNodeData();
            }
            this.close();
            this.closeDlg();
        }
        else
            this.showMessage(message.lastUserMessage, UserMessages.showMessageTitle, message.userMessages);
    }

    public postInsertUpdateNode() {
        this.getItemHierarcyNodeData();
    }

    private closeDlg() {
        this.dialogTitle = '';
        this.selectedMenuItem.menuItem.displayName = "";
    }

    public postClickAddNode() {
    }

    private setHeaderSetupContract() {
        switch (this.selectedNode.nodeType) {
            case "ADV":
                this.headerSetupContract = "Advance";
                break;
            case "BON":
                this.headerSetupContract = "Bonus Detail";
                break;
            case "CONT":
                this.headerSetupContract = "Item Detail";
                break;
            case "CONS":
                this.headerSetupContract = "Item Detail";
                break;
            case "INT":
                this.headerSetupContract = "Calc Production Cost Interest";
                break;
            case "ALL":
                this.headerSetupContract = "Allocation";
                break;
            case "RCP":
                this.headerSetupContract = "Statement Item Recoupment Detail";
                break;
            case "MMX":
                this.headerSetupContract = "Min Max";
                break;
            case "EXC":
                this.headerSetupContract = "Include-Exclude";
                break;
            case "EXC-HV":
                this.headerSetupContract = "Include-Exclude";
                break;
            case "EVT":
                this.headerSetupContract = "Event";
                break;
            case "CELL":
                this.headerSetupContract = "Get Cell";
                break;
            case "TDS":
                this.headerSetupContract = "Setup Term Deals Share";
                break;
            case "RES":
                this.headerSetupContract = "Calculate Residuals";
                break;
            case "GRS":
                this.headerSetupContract = "Setup Gross Participation";
                break;
            case "HV":
                this.headerSetupContract = "Home Video Royalties Item Detail";
                break;
            case "FEE":
                this.headerSetupContract = "Calculate Fees Function";
                break;
            case "DUE":
                this.headerSetupContract = "Get Due";
                break;
            case "TOT":
                this.headerSetupContract = "Total";
                break;
            case "ADJ":
                this.headerSetupContract = "Adjustments";
                break;
            case "ROY":
                this.headerSetupContract = "Home Video Royalties Item Detail";
                break;
            default:
                this.headerSetupContract = this.selectedNode.nodeType;
                break;
        }
    }

    public onContractGroupSelect() {
        this.globalSettings.currentScreen.routelink = "/participation/setup-stmt";
        this.navigateToParentChildPage(this.globalSettings, this.zone);
    }

    private onClickReset() {
        this.itemDescription = null;
        this.searchItemContext = null;
    }

    private onClickSearch() {
        if (!this.itemDescription) {
            this.showMessage("Please Enter Criteria").subscribe(result => {
                this.setFocusAfterValidation("itemDescription", "HTML");
            });
            return;
        }
        if (this.searchItemContext && this.searchItemContext.itemDesc == this.itemDescription) {
            this.searchItemContext.node = null;
            this.searchItemContext.currentIndex = 0;
        }
        else
            this.searchItemContext = new SearchItemContext();
        this.treeEntity.treeNodes.forEach(d => { if (!this.searchItemContext.node) this.searchTree(d) });
        if (this.searchItemContext.node)
            this.onTreeNodeSelect(this.searchItemContext.node);
        else
            this.showMessage(this.searchItemContext.itemDesc ? "No More Occurrences" : " No Occurrences");
    }

    private searchTree(item) {
        if (item.nodeDescription.toUpperCase().search(this.itemDescription.toUpperCase()) > -1) {
            this.searchItemContext.currentIndex++;
            if (this.searchItemContext.currentIndex > this.searchItemContext.lastIndex) {
                this.searchItemContext.node = { dataItem: item, index: null };
                this.searchItemContext.itemDesc = this.itemDescription;
                this.searchItemContext.lastIndex = this.searchItemContext.lastIndex + 1;
                return;
            }
        }
        if (item.childNodes && item.childNodes.length > 0) {
            for (var i = 0; i < item.childNodes.length; i++) {
                if (this.searchItemContext.node)
                    return;
                this.searchTree(item.childNodes[i]);
            }
        }
    }

    postonClose() {
        this.selectedMenuItem.menuItem.displayName = "";
    }

    public closeDialog(mode) {
        if (mode == "Refresh")
            this.itemCode ? this.getItemHierarcyNodeData(this.versionId, this.itemCode) : this.getItemHierarcyNodeData();
        this.closeDlg();
        this.close();
    }

    @HostListener('window:keydown', ['$event']) handleShortcutKey(evt) {
        if (evt.altKey) {
            if (!evt) evt = event;
            evt.preventDefault();
            if (this.selectedMenuItem.menuItem.displayName == "") {
                switch (evt.keyCode) {
                    case KeyCodes.G:
                        this.selectedMenuItem.menuItem.displayName = "Assign Item";
                        this.selectedMenuItem.menuItem.isEnable = this.menuItems.length > 0 ? this.menuItems.find(i => i.displayName == this.selectedMenuItem.menuItem.displayName) ? this.menuItems.find(i => i.displayName == this.selectedMenuItem.menuItem.displayName).isEnable : false : false;
                        this.onMenuItemClicked(this.selectedMenuItem);
                        break;
                    case KeyCodes.L:
                        this.selectedMenuItem.menuItem.displayName = "Fees";
                        this.selectedMenuItem.menuItem.isEnable = this.menuItems.length > 0 ? this.menuItems.find(i => i.displayName == this.selectedMenuItem.menuItem.displayName) ? this.menuItems.find(i => i.displayName == this.selectedMenuItem.menuItem.displayName).isEnable : false : false;
                        this.onMenuItemClicked(this.selectedMenuItem);
                        break;
                    case KeyCodes.O:
                        this.selectedMenuItem.menuItem.displayName = "Drill Down";
                        this.selectedMenuItem.menuItem.isEnable = this.menuItems.length > 0 ? this.menuItems.find(i => i.displayName == this.selectedMenuItem.menuItem.displayName) ? this.menuItems.find(i => i.displayName == this.selectedMenuItem.menuItem.displayName).isEnable : false : false;
                        this.onMenuItemClicked(this.selectedMenuItem);
                        break;
                    case KeyCodes.V:
                        this.selectedMenuItem.menuItem.displayName = "View";
                        this.selectedMenuItem.menuItem.isEnable = this.menuItems.length > 0 ? this.menuItems.find(i => i.displayName == this.selectedMenuItem.menuItem.displayName) ? this.menuItems.find(i => i.displayName == this.selectedMenuItem.menuItem.displayName).isEnable : false : false;
                        this.onMenuItemClicked(this.selectedMenuItem);
                        break;
                    default:
                }
            }
        }

    }
}

class TreeEntity {
    expandAllNodes: boolean = false;
    expandedKeys: any[] = [];
    selectedKeys: any[] = [];
    treeNodes: any[];
    selection: SelectableSettings = { mode: 'multiple' };
}

class SearchItemContext {
    lastIndex: number = 0;
    currentIndex: number = 0;
    itemDesc: string;
    node: any;
}