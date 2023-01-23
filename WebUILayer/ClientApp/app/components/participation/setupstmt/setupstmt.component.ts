import { Component, ViewContainerRef, NgZone, AfterViewInit, Router, HostListener } from '../../angular.component';
import { DialogService, CheckableSettings, SelectableSettings } from "../../kendo.component";
import { BaseComponent, ItemData, ItemDataInteger } from '../../common/base.component';
import { ParisDBService, AuthenticationService, AutocompleteService } from '../../../../providers/providers.component';
import { GlobalSettings } from '../../../config/global-settings';
import { ToastsManager, ToastOptions } from 'ng2-toastr/ng2-toastr';
import { ToasterType, ApiActionName, UserMessages, AppsettingsModel, KeyCodes } from '../../common/constants';
import { MenuItems } from "../../common/contextmenu.component";
import { forkJoin } from 'rxjs/observable/forkJoin';
import { BaseTreeComponent, SelectedNode } from '../../common/basetree.component';

@Component({
    selector: 'setupstmt',
    templateUrl: './setupstmt.component.html',
    host: { '(window:resize)': 'onWindowResize($event)' }
})

export class SetupStmtComponent extends BaseTreeComponent {
    private isOpenedSearch: boolean = false;
    private isOpenedStmtCopyDlg: boolean = false;
    private dialogTitle: string = '';
    private selectedContractGroup: any;
    private headerSetupContract: string = '';
    private isOpenedCopyIncExcDlg: boolean = false;
    private isSearchRequired: boolean = true;
    private kpScrollHeightSet: number;
    private updateMyIndexForSearchSel = false;

    public checkableSetting: CheckableSettings = {
        checkChildren: false,
        enabled: false,
        checkParents: false
    }

    constructor(public _router: Router, public aservice: AuthenticationService, public _message: DialogService, public toastr: ToastsManager, public vcr: ViewContainerRef, public toastrOptions: ToastOptions, private globalSettings: GlobalSettings, public service: ParisDBService, public zone: NgZone, private autoservice: AutocompleteService) {
        super(_router, aservice, _message, toastr, vcr, toastrOptions, service);
        this.isLoading = true;
        this.treeEntity = new TreeEntity();
        this.localStorageSelectedNodeName = "selectedSetupStmtNode";
        this.selectedNode = new SelectedNode();
        this.selectedMenuValue = '/participation/setup-stmt';
        this.treeconfig.screenName = "Setup Statement";
        this.menuItems = [{ displayName: 'Format', index: 1, isEnable: true, shortCutKey: 'Alt + R' },
        { displayName: 'Conversion', index: 2, isEnable: true, shortCutKey: 'Alt + N' },
        { displayName: 'Statement Copy', index: 3, isEnable: false, shortCutKey: 'Alt + C' },
        { displayName: 'Wizard Order', index: 4, isEnable: true },
        { displayName: 'Template Management', index: 5, isEnable: true },
        { displayName: 'Item Snapshot', index: 6, isEnable: true },
        { displayName: 'View', index: 7, isEnable: true, shortCutKey: 'Alt + V' },
        { displayName: 'Copy Inc/Excl', index: 8, isEnable: true }];
    }

    ngOnInit() {
        this.setWindowAccessId(this.globalSettings);
        this.SetSpliterHeight(window.innerHeight);
        this.windowCurrentHeight = window.innerHeight;            
    }

    public postGetWindowAccessForUserRoleSuccess() {
        this.setButtonPanelAccess(true, true, true);
        let searchModelContract = JSON.parse(localStorage.getItem("selectedContractGroup"));    
        if (searchModelContract && searchModelContract.groupId == 0) {
            this.isLoading = true;
            this.isSearchRequired = false;
            let menuData = [];
            this.statementSetupMenuData.forEach(d => { if (d.itemData == "Statement Hierarchy" || d.itemData == "Statement Format" || d.itemData == "Item Hierarchy" || d.itemData == "Schedule A Hierarchy") menuData.push(d); });
            this.statementSetupMenuData = menuData;
            this.service.GetData({ "contractId": 0, "cGFlag": 'C' }, "SharedServices", "GetCotractGroupHeader").subscribe(result => {
                if (result.json().message.status) {
                    this.entity = result.json().entity;
                    localStorage.setItem("selectedContractGroup", JSON.stringify({
                        "contractGroupName": this.entity.contractGroupDescription, "groupId": 0, "contractNumber": this.entity.obligationNumber,
                        "contractId": 0, "stakeHolderName": this.entity.participantName,
                        "parJobCategoryDesc": this.entity.parJobCategoryDesc, "parDeptCode": this.entity.parDeptCode, "contractType": this.entity.contractType,
                        "cgFlag": 'C', "obligationNumber": this.entity.obligationNumber, "nodeDescription": this.entity.obligationNumber + " " + this.entity.participantName, "nodeId": 0,
                        "numberOfBreakevens": this.entity.numberOfBreakevens, "effectiveDate": this.entity.effectiveDate
                    }));
                    this.selectedContractGroup = JSON.parse(localStorage.getItem("selectedContractGroup"));
                }
                this.isLoading = false;
            }, errData => { this.isLoading = false });
        }
        this.getStmtNodeData();        
    }

    public postSetButtonPanelAccess() {
        if (this.isSearchRequired == true) {
            this.menuItems = this.menuItems.filter(item => item.displayName !== "Wizard Order");
            this.menuItems = this.menuItems.filter(item => item.displayName !== "Template Management");
            if (this.actualButtonPanelMatrix.AllowAdd)
                this.menuItems.forEach(d => { if (d.displayName == "Statement Copy") d.isEnable = true; });
        }
        else {
            this.menuItems = [{ displayName: 'Format', index: 1, isEnable: true, shortCutKey: 'Alt + R' },
            { displayName: 'Wizard Order', index: 4, isEnable: true },
            { displayName: 'Template Management', index: 5, isEnable: true },
            { displayName: 'Item Snapshot', index: 6, isEnable: true },
            { displayName: 'View', index: 7, isEnable: true, shortCutKey: 'Alt + V' },
            { displayName: 'Copy Inc/Excl', index: 8, isEnable: true }];
        }
    }

    ngDoCheck() {
        this.SetSpliterHeight(window.innerHeight - this.naturalSrce);
        this.windowCurrentHeight = window.innerHeight;
        this.treeViewHeight = this.setTreeViewHeight(130 - this.topResultCtrlElementView.nativeElement.offsetHeight);
        this.adjstVAEPanelHeighIntHorzMode(window.innerHeight - (this.naturalSrce + 40));
        this.kpScrollHeightSet = this.kpScrollHeight;
    }

    ngOnDestroy() {
        this.selectedMenuItem.menuItem.displayName = "";
    }

    private getNaturalSourceHeight(e) {
        this.naturalSrce = e;
    }

    private onStmtFlyoffSelect(e) {
        this.close();
        this.updateMyIndexForSearchSel = true;
        this.getContractGroupData();
        this.getStmtNodeData();
    }

    private getContractGroupData(message = null) {
        if (localStorage.getItem("selectedContractGroup")) {
            this.isLoading = true;
            let searchModelContract = JSON.parse(localStorage.getItem("selectedContractGroup"));
            this.service.GetData(searchModelContract, "SharedServices", "GetCotractGroupHeader").subscribe(result => {
                if (result.json().message.status) {
                    localStorage.setItem("selectedContractGroup", JSON.stringify({
                        "contractGroupName": searchModelContract.contractGroupName, "groupId": searchModelContract.groupId, "contractNumber": result.json().entity.obligationNumber,
                        "contractId": searchModelContract.contractId, "stakeHolderName": result.json().entity.participantName,
                        "parJobCategoryDesc": result.json().entity.parJobCategoryDesc, "parDeptCode": result.json().entity.parDeptCode, "contractType": result.json().entity.contractType,
                        "cgFlag": searchModelContract.cgFlag, "obligationNumber": result.json().entity.obligationNumber, "nodeDescription": searchModelContract.contractNumber + " " + result.json().entity.participantName, "nodeId": searchModelContract.nodeId,
                        "numberOfBreakevens": result.json().entity.numberOfBreakevens, "effectiveDate": result.json().entity.effectiveDate
                    }));
                    this.selectedContractGroup = JSON.parse(localStorage.getItem("selectedContractGroup"));
                }
                this.isLoading = false;
            }, errData => { this.isLoading = false });
        }
    }

    private onTreeNodeSelect(e) {
        this.selectedNode = JSON.parse(localStorage.getItem(this.localStorageSelectedNodeName));
        let oldNodeId = this.selectedNode ? this.selectedNode.nodeId1 : 0;
        localStorage.setItem(this.localStorageSelectedNodeName, JSON.stringify({
            "nodeId": e.dataItem.nodeId,
            "nodeId1": (e.dataItem.nodeType == "PROD" && e.dataItem.nodeId.indexOf('PROD') > -1) ? e.dataItem.nodeId.replace("PROD", "") : e.dataItem.statementId,
            "nodeParentId": e.dataItem.nodeParentId, "nodeParentId1": e.dataItem.nodeType == "STMT" ? e.dataItem.nodeId1 : this.selectedNode.nodeParentId1,
            "nodeType": e.dataItem.nodeType, "nodeDescription": e.dataItem.nodeDescription,
            "rootId": e.dataItem.nodeType == "STMT" ? e.dataItem.statementId : this.selectedNode.rootId, "myIndex": e.dataItem.myIndex
        }));
        this.selectedNode = JSON.parse(localStorage.getItem(this.localStorageSelectedNodeName));
        if (oldNodeId != e.dataItem.nodeId1 && e.dataItem.nodeType == "STMT")
            this.getStmtNodeData();
        this.setButtonAccessAsperNodeType(e);
    }

    private setButtonAccessAsperNodeType(e) {
        switch (e.dataItem.nodeType) {
            case 'STMT':
                e.dataItem.nodeId != e.dataItem.nodeType ? this.setButtonPanelAccess(false, false, false) : this.setButtonPanelAccess(false, true, true);
                break;
            case 'SDOC':
                this.setButtonPanelAccess(true, false, true);
                break;
            default:
                e.dataItem.nodeId != e.dataItem.nodeType ? this.setButtonPanelAccess(true, false, false) : this.setButtonPanelAccess(false, true, true);
                break;
        }
    }

    public onMenuItemClicked(e) {
        this.selectedMenuItem.menuItem.displayName = e.menuItem.displayName;
        this.selectedMenuItem.menuItem.isEnable = this.menuItems.length > 0 ? this.menuItems.find(i => i.displayName == this.selectedMenuItem.menuItem.displayName) ? this.menuItems.find(i => i.displayName == this.selectedMenuItem.menuItem.displayName).isEnable : false : false;
        if (this.selectedMenuItem.menuItem.isEnable)
            switch (e.menuItem.displayName) {
                case "Format":
                    if (this.selectedNode && this.selectedNode.nodeType == 'STMT' && this.selectedNode.nodeDescription != "Statements")
                        this.zone.run(() =>
                            this._router.navigate(['/participation/setup-stmt-format']))
                    else {
                        this.selectedMenuItem.menuItem.displayName = "";
                        this.showMessage("Please Select a Statement to Format");
                    }
                    break;
                case "Conversion":
                    if (this.selectedNode && this.selectedNode.nodeType == 'STMT' && this.selectedNode.nodeDescription != "Statements")
                        this.zone.run(() =>
                            this._router.navigate(['/participation/setup-stmt-conversion']))
                    else {
                        this.selectedMenuItem.menuItem.displayName = "";
                        this.showMessage("Please Select a Statement");
                    }
                    break;
                case "Statement Copy":
                    if (this.selectedNode && this.selectedNode.nodeType == 'STMT' && this.selectedNode.nodeId1 > 0 && this.selectedNode.nodeId != "STMT") {
                        this.isOpenedStmtCopyDlg = true;
                        this.dialogTitle = e.menuItem.displayName;
                    }
                    else {
                        this.selectedMenuItem.menuItem.displayName = "";
                        this.showMessage("Please select a Statement");
                    }
                    break;
                case "Item Snapshot":
                    if (this.selectedNode && this.selectedNode.nodeType == 'STMT' && this.selectedNode.nodeId1 > 0 && this.selectedNode.nodeDescription != "Statements") {
                        this.globalSettings.currentScreen.routelink = "/participation/setup-stmt-itemsnapshot";
                        this.navigateToParentChildPage(this.globalSettings, this.zone);
                    }
                    else {
                        this.selectedMenuItem.menuItem.displayName = "";
                        this.showMessage("Please select a statement");
                    }
                    break;
                case "View":
                    if (this.selectedNode && this.selectedNode.nodeId != this.selectedNode.nodeType) {
                        this.setHeaderSetupContract();
                        this.mode = UserMessages.PageModeView;
                        this.setTogglePanel(true, true, true);
                        this.ChangePanSizeToMin();
                    }
                    else {
                        this.selectedMenuItem.menuItem.displayName = "";
                        this.showMessage("Cannot view at this level");
                    }
                    break;
                case "Copy Inc/Excl":
                    this.isOpenedCopyIncExcDlg = true;
                    break;
                case "Wizard Order":
                    this.globalSettings.currentScreen.routelink = "/participation/setup-templates-stmt-wizard-order";
                    this.navigateToParentChildPage(this.globalSettings, this.zone);
                    break;
                case "Template Management":
                    localStorage.setItem("setupStmtTempMgmtMetaData", JSON.stringify({ "calledFrom": "Setup-Stmt" }));
                    this.globalSettings.currentScreen.routelink = "/participation/setup-templates-terr-template-mgmt";
                    this.navigateToParentChildPage(this.globalSettings, this.zone);
                    break;
                default:
            }
        else
            this.selectedMenuItem.menuItem.displayName = "";
    }

    private getStmtNodeData() {
        this.controllerName = "SetupStmtHierarchy";
        let searchContractGroupModel = JSON.parse(localStorage.getItem("selectedContractGroup"));
        this.searchModel = JSON.parse(localStorage.getItem(this.localStorageSelectedNodeName));
        if ((searchContractGroupModel && searchContractGroupModel.contractId != null) || this.searchModel) {
            this.isLoading = true;
            this.service.SearchTreeData({ "contractId": searchContractGroupModel ? searchContractGroupModel.contractId : (this.searchModel ? this.searchModel.nodeParentId1 : null), "statementId": this.searchModel ? this.searchModel.rootId : null }, this.controllerName).subscribe(result => {
                if (!this.searchModel)
                    this.searchModel = [];
                if (this.updateMyIndexForSearchSel == true || (this.searchModel && !this.searchModel.myIndex)) {
                    this.updateMyIndexForSearchSel = false;
                    let node = this.getNodesBySearchCriteria({ childNodes: result.json().entityList }, this.searchModel.contractNumber, "nodeId");
                    this.searchModel.myIndex = node ? node.myIndex : 0;
                }
                this.bindTree(result);
                if (this.searchModel.rootId) {
                    this.setButtonAccessAsperNodeType({ dataItem: { nodeId: this.searchModel.nodeId, nodeType: this.searchModel.nodeType } });
                }
                else
                    if (result.json().message.status && result.json().entityList[0].childNodes)
                        this.onTreeNodeSelect({ dataItem: result.json().entityList[0].childNodes[0] });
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
                if (this.mode == "Delete" && this.selectedNode.nodeType == "STMT")
                    localStorage.removeItem(this.localStorageSelectedNodeName);
                this.getStmtNodeData();
            }
            this.close();
            this.closeDlg();
        }
        else
            this.showMessage(message.lastUserMessage, UserMessages.showMessageTitle, message.userMessages);
    }

    public postInsertUpdateNode() {
        this.getStmtNodeData();
    }

    private closeDlg() {
        this.dialogTitle = '';
        this.isOpenedStmtCopyDlg = false;
        this.isOpenedCopyIncExcDlg = false;
        this.selectedMenuItem.menuItem.displayName = "";
    }

    public postClickAddNode() {
    }

    private setHeaderSetupContract() {
        switch (this.selectedNode.nodeType) {
            case "PROD":
                this.headerSetupContract = "Product";
                break;
            case "SEL":
                this.headerSetupContract = "SEL";
                break;
            case "STMT":
                this.headerSetupContract = "Statement";
                break;
            case "STMTDET":
                this.headerSetupContract = "Statement Detail";
                break;
            case "PRODSRCH":
                this.headerSetupContract = "Product Search";
                break;
            case "SELDET":
                this.headerSetupContract = "SELDET";
                break;
            case "EXC":
                this.headerSetupContract = "Include Exclude";
                break;
            case "EXECDET":
                this.headerSetupContract = "EXECDET";
                break;
            case "EXECHV":
                this.headerSetupContract = "EXECHV";
                break;
            case "SELE":
                this.headerSetupContract = "Selection Range";
                break;
            case "SDOC":
                this.headerSetupContract = "Document Selection";
                break;
        }
    }

    private onClickBack() {
        this.globalSettings.currentScreen.routelink = "/participation/setup-templates";
        this.navigateToParentChildPage(this.globalSettings, this.zone);
    }

    postonClose() {
        this.selectedMenuItem.menuItem.displayName = "";
    }

    @HostListener('window:keydown', ['$event']) handleShortcutKey(evt) {
        if (evt.altKey) {
            if (!evt) evt = event;
            evt.preventDefault();
            if (this.selectedMenuItem.menuItem.displayName == "") {
                switch (evt.keyCode) {
                    case KeyCodes.R:
                        this.selectedMenuItem.menuItem.displayName = "Format";
                        this.selectedMenuItem.menuItem.isEnable = this.menuItems.length > 0 ? this.menuItems.find(i => i.displayName == this.selectedMenuItem.menuItem.displayName) ? this.menuItems.find(i => i.displayName == this.selectedMenuItem.menuItem.displayName).isEnable : false : false;
                        this.onMenuItemClicked(this.selectedMenuItem);
                        break;
                    case KeyCodes.N:
                        this.selectedMenuItem.menuItem.displayName = "Conversion";
                        this.selectedMenuItem.menuItem.isEnable = this.menuItems.length > 0 ? this.menuItems.find(i => i.displayName == this.selectedMenuItem.menuItem.displayName) ? this.menuItems.find(i => i.displayName == this.selectedMenuItem.menuItem.displayName).isEnable : false : false;
                        this.onMenuItemClicked(this.selectedMenuItem);
                        break;
                    case KeyCodes.C:
                        this.selectedMenuItem.menuItem.displayName = "Statement Copy";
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