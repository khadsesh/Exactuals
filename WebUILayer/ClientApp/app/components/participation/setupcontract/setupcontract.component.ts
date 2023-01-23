import { Component, ViewContainerRef, NgZone, AfterViewInit, Router, HostListener } from '../../angular.component';
import { DialogService, CheckableSettings, SelectableSettings } from "../../kendo.component";
import { BaseComponent, ItemData, ItemDataInteger } from '../../common/base.component';
import { ParisDBService, AuthenticationService, AutocompleteService } from '../../../../providers/providers.component';
import { GlobalSettings } from '../../../config/global-settings';
import { ToastsManager, ToastOptions } from 'ng2-toastr/ng2-toastr';
import { ToasterType, ApiActionName, UserMessages, AppsettingsModel, KeyCodes } from '../../common/constants';
import { MenuItems } from "../../common/contextmenu.component";
import { forkJoin } from 'rxjs/observable/forkJoin';
import { SetupContractStmtCopyComponent } from "./setupcontractstmtcopy.component";
import { BaseTreeComponent, SelectedNode } from '../../common/basetree.component';

@Component({
    selector: 'setupcontract',
    templateUrl: './setupcontract.component.html',
    host: {
        '(window:resize)': 'onWindowResize($event)'
    }
})

export class SetupContractComponent extends BaseTreeComponent {
    private isOpenedSearch: boolean = false;
    private isOpenedStmtCopyDlg: boolean = false;
    private isOpenedCopyContractDlg: boolean = false;
    private dialogTitle: string = '';
    private isOpenedSnapshotDlg: boolean = false;
    private selectedContractGroup: any;
    private isOpenedOverrideRouteDlg: boolean = false;
    private headerSetupContract: string = '';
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
        this.selectedNode = new SelectedNode();
        this.selectedMenuValue = '/participation/setup-contract';
        this.treeconfig.screenName = "Setup Contract";
        this.menuItems = [{ displayName: 'History', index: 1, isEnable: true, shortCutKey: 'Alt + H' },
        { displayName: 'Statement Wizard', index: 2, isEnable: false, shortCutKey: 'Alt + W' },
        { displayName: 'Statement Copy', index: 3, isEnable: false, shortCutKey: 'Alt + C' },
        { displayName: 'View', index: 4, isEnable: true, shortCutKey: 'Alt + V' },
        { displayName: 'Snapshot', index: 5, isEnable: false },
        { displayName: 'Contract Hold', index: 6, isEnable: false },
        { displayName: 'Copy Contract', index: 7, isEnable: true, shortCutKey: 'Alt + F' },
        { displayName: 'Comments', index: 8, isEnable: true, shortCutKey: 'Alt + M' },
        { displayName: 'Abstract', index: 9, isEnable: true },
        { displayName: 'Override Route', index: 10, isEnable: true, shortCutKey: 'Alt + O' }
        ];
    }

    ngOnInit() {
        this.setWindowAccessId(this.globalSettings);
        this.SetSpliterHeight(window.innerHeight);
        this.windowCurrentHeight = window.innerHeight;        
        localStorage.removeItem("adjustmentReportMetadata");
    }

    public postGetWindowAccessForUserRoleSuccess()
    {
        this.setButtonPanelAccess(false, true, true);
        this.getContractGroupData();       
    }

    public postSetButtonPanelAccess() {
        if (this.actualButtonPanelMatrix.AllowAdd)
            this.menuItems.forEach(d => {
                if (d.displayName == "Statement Wizard" || d.displayName == "Statement Copy" || d.displayName == "Contract Hold")
                    d.isEnable = true;
            });
    }

    ngDoCheck() {
        this.SetSpliterHeight(window.innerHeight - this.naturalSrce);
        this.windowCurrentHeight = window.innerHeight;
        this.treeViewHeight = this.setTreeViewHeight(50);
        this.adjstVAEPanelHeighIntHorzMode(window.innerHeight - (this.naturalSrce + 40));
        this.kpScrollHeightSet = this.kpScrollHeight;
    }

    ngOnDestroy() {
        this.selectedMenuItem.menuItem.displayName = "";
    }

    private getNaturalSourceHeight(e) {
        this.naturalSrce = e;
    }

    private getContractProductReport(e) {
        console.log("i'm here");
        console.log(e);
        console.log(this.entity);
        console.log(this.searchModel);
        this.isLoading = true;
        this.searchModel.nodeType = "GetContractGroupProductReport";

        this.service.GetData(this.searchModel, "SetupContract", "SearchDataForDetail").subscribe((result) => {
            if (result.json().message.status) {
                console.log("the run was good");
                let file_name = "contract_group_product_report_" + this.searchModel.groupId + ".xlsx";
                this.downLoadFileAndDeleteOffDrive(file_name, "PARISDownloads");
            }
            else {
                this.showMessage(result.json().message.lastUserMessage, UserMessages.showMessageTitle, result.json().message.errorSource ? result.json().message.userMessages : null, result.json().message.errorSource ? true : false);
                this.loadData();
            }

            this.isLoading = false;
        }, errData => {
            this.isLoading = false
        });


    }

    private onContractGroupSelect(e) {
        this.close();
        this.updateMyIndexForSearchSel = true;
        this.getContractGroupData();
    }

    private onTreeNodeSelect(e) {
        localStorage.setItem("selectedNode", JSON.stringify({
            "nodeId": e.dataItem.nodeId, "nodeId1": e.dataItem.nodeId1, "nodeParentId": e.dataItem.nodeParentId, "nodeParentId1": e.dataItem.nodeType == 'CC' ? e.dataItem.payeeId : e.dataItem.nodeParentId1,
            "nodeType": e.dataItem.nodeType, "nodeDescription": e.dataItem.nodeDescription, "myIndex": e.dataItem.myIndex
        }));
        this.selectedNode = JSON.parse(localStorage.getItem("selectedNode"));
        if (e.dataItem.nodeId1 && e.dataItem.nodeType == 'CO' && this.selectedNode.nodeId != JSON.parse(localStorage.getItem("selectedContractGroup")).contractNumber) {
            this.searchModel = JSON.parse(localStorage.getItem("selectedContractGroup"));
            localStorage.setItem("selectedContractGroup", JSON.stringify({
                "contractGroupName": this.searchModel.contractGroupName, "groupId": this.searchModel.groupId, "contractNumber": e.dataItem.nodeId,
                "contractId": e.dataItem.nodeId1, "stakeHolderName": this.searchModel.stakeHolderName,
                "parJobCategoryDesc": this.searchModel.parJobCategoryDesc, "parDeptCode": this.searchModel.parDeptCode, "contractType": '',
                "obligationNumber": '',
                "nodeDescription": e.dataItem.nodeDescription, "nodeId": e.dataItem.nodeId,
                "cgFlag": this.searchModel.cgFlag, "myIndex": e.dataItem.myIndex
            }));
            this.getContractGroupData();
        }
        e.dataItem.nodeId1 ? (e.dataItem.nodeType == 'PD' ? this.setButtonPanelAccess(true, false, false) : this.setButtonPanelAccess(false, false, false)) : (e.dataItem.nodeType == 'IP' ? this.setButtonPanelAccess(true, true, true) : this.setButtonPanelAccess(false, true, true));
    }

    public onMenuItemClicked(e) {
        if (!this.selectedNode) {
            this.showMessage("Please select a node to perform an action");
            this.selectedMenuItem.menuItem.displayName = "";
            return;
        }
        this.selectedMenuItem.menuItem.displayName = e.menuItem.displayName;
        this.selectedMenuItem.menuItem.isEnable = this.menuItems.length > 0 ? this.menuItems.find(i => i.displayName == this.selectedMenuItem.menuItem.displayName) ? this.menuItems.find(i => i.displayName == this.selectedMenuItem.menuItem.displayName).isEnable : false : false;
        if (this.selectedMenuItem.menuItem.isEnable)
            switch (e.menuItem.displayName) {
                case "History":
                    {
                        if (this.selectedNode.nodeType == 'CO' && this.selectedNode.nodeId1 > 0) {
                            this.globalSettings.currentScreen.routelink = "/participation/setup-contract-history";
                            this.navigateToParentChildPage(this.globalSettings, this.zone);
                        }
                        else {
                            this.showMessage("Please select a Contract");
                            this.selectedMenuItem.menuItem.displayName = "";
                        }
                        break;
                    }
                case "Statement Copy":
                    {
                        if (this.selectedNode.nodeType == 'ST' && this.selectedNode.nodeId1 > 0) {
                            this.isOpenedStmtCopyDlg = true;
                            this.dialogTitle = e.menuItem.displayName;
                        }
                        else {
                            this.showMessage("Please select a Statement");
                            this.selectedMenuItem.menuItem.displayName = "";
                        }
                        break;
                    }
                case "Copy Contract":
                    {
                        this.isOpenedCopyContractDlg = true;
                        this.dialogTitle = e.menuItem.displayName;
                        break;
                    }
                case "Snapshot":
                    {
                        if ((this.selectedNode.nodeType == 'CO' || this.selectedNode.nodeType == 'CG') && this.selectedNode.nodeId1 > 0) {
                            this.isOpenedSnapshotDlg = true;
                            this.dialogTitle = e.menuItem.displayName;
                        }
                        else {
                            this.showMessage("Please select a Contract");
                            this.selectedMenuItem.menuItem.displayName = "";
                        }
                        break;
                    }
                case "Statement Wizard":
                    {
                        let selectedContract = JSON.parse(localStorage.getItem('selectedContractGroup'));
                        if (!selectedContract.stakeHolderName) {
                            this.showMessage("Please add a Participant before creating a Wizard");
                        }
                        else if ((this.selectedNode.nodeType == 'CO') && this.selectedNode.nodeId1 > 0) {
                            localStorage.setItem("setupContractStmtWizard", JSON.stringify({}));
                            this.globalSettings.currentScreen.routelink = "/participation/setup-contract-stmt-wizard";
                            this.navigateToParentChildPage(this.globalSettings, this.zone);
                        }
                        else {
                            this.showMessage("Please select a Contract");
                            this.selectedMenuItem.menuItem.displayName = "";
                        }
                        break;
                    }
                case "Comments":
                    {
                        this.globalSettings.currentScreen.routelink = "/participation/setup-contract-comments";
                        this.navigateToParentChildPage(this.globalSettings, this.zone);
                        break;
                    }
                case "Contract Hold":
                    {
                        if ((this.selectedNode.nodeType == 'CO' || this.selectedNode.nodeType == 'PY') && this.selectedNode.nodeId1 > 0) {
                            this.globalSettings.currentScreen.routelink = "/participation/setup-contract-hold";
                            this.navigateToParentChildPage(this.globalSettings, this.zone);
                        }
                        else {
                            this.selectedMenuItem.menuItem.displayName = "";
                            this.showMessage("Please select a Contract or a Payee");
                        }
                        break;
                    }
                case "Abstract":
                    {
                        if ((this.selectedNode.nodeType == 'CO' || this.selectedNode.nodeType == 'CG' || this.selectedNode.nodeType == 'IC') && this.selectedNode.nodeId1 > 0)
                            this.onClickAbstract();
                        else {
                            this.selectedMenuItem.menuItem.displayName = "";
                            this.showMessage("Please select a Contract Group or a Contract or an Incoming Contract");
                        }
                        break;
                    }
                case "Override Route":
                    {
                        if ((this.selectedNode.nodeType == 'CG') && this.selectedNode.nodeId1 > 0) {
                            this.isOpenedOverrideRouteDlg = true;
                            this.dialogTitle = e.menuItem.displayName;
                        }
                        else {
                            this.selectedMenuItem.menuItem.displayName = "";
                            this.showMessage("Please select a Contract Group");
                        }
                        break;
                    }
                case "View":
                    {
                        if (this.selectedNode.nodeId1 > 0) {
                            this.setHeaderSetupContract();
                            this.mode = UserMessages.PageModeView;
                            this.setTogglePanel(true, true, true);
                            this.ChangePanSizeToMin();
                        }
                        else {
                            this.selectedMenuItem.menuItem.displayName = "";
                            this.showMessage("Cannot view at this level");
                        }
                    }
                default:
            }
        else
            this.selectedMenuItem.menuItem.displayName = "";
    }

    private getContractGroupData(message = null) {
        this.controllerName = "SetupContractHierarchy";
        this.isLoading = true;
        this.searchModel = JSON.parse(localStorage.getItem("selectedContractGroup"));
        if (!this.searchModel)
            this.searchModel = {};
        let headerSearchModel = { contractId: null, cgFlag: null };
        if (message && message.primaryKey) {
            this.updateSearchModelForNewGroup(message);
            headerSearchModel.contractId = message.primaryKey;
            headerSearchModel.cgFlag = "G";
        }
        else if (this.searchModel.groupId) {
            if (this.searchModel.contractId == 0) {
                headerSearchModel.contractId = this.searchModel.groupId;
                headerSearchModel.cgFlag = "G";
            }
            else {
                headerSearchModel.contractId = this.searchModel.contractId;
                headerSearchModel.cgFlag = "C";
            }
        }
        forkJoin([this.service.SearchTreeData((message && message.primaryKey) ? { "groupId": message.primaryKey, "parDeptCode": message.parDeptCode } : this.searchModel, this.controllerName),
        this.service.GetData(headerSearchModel, "SharedServices", "GetCotractGroupHeader")]).subscribe(results => {
            let myIndex: any = -1;
            if (message && message.primaryKey) {
                this.searchModel.contractNumber = results[1].json().entity.obligationNumber;
                let node = this.getNodesBySearchCriteria({ childNodes: results[0].json().entityList }, message.primaryKey, "nodeId1");
                if (node)
                    myIndex = node.myIndex;
            }
            else if (this.updateMyIndexForSearchSel == true) {
                this.updateMyIndexForSearchSel = false;
                let node = this.getNodesBySearchCriteria({ childNodes: results[0].json().entityList }, this.searchModel.contractId, "nodeId1");
                if (node)
                    myIndex = node.myIndex;
            }
            if (myIndex == -1) {
                let node = this.getNodesBySearchCriteria({ childNodes: results[0].json().entityList }, this.searchModel.contractId ? this.searchModel.contractId : this.searchModel.groupId, "nodeId1");
                if (node)
                    myIndex = node.myIndex;
            }
            this.searchModel.myIndex = myIndex > -1 ? myIndex : 0;
            this.bindTree(results[0]);
            this.getContractHeader(results[1], myIndex);
            if (this.selectedNode) {
                this.selectedNode.nodeId1 ? this.setButtonPanelAccess(false, false, false) : this.setButtonPanelAccess(false, true, true);
            }
            if (!this.searchModel.groupId)
                this.isOpenedSearch = true;
            if (headerSearchModel.cgFlag == "C") {
                this.service.GetData({ contractId: this.searchModel.groupId, cgFlag: 'G' }, "SharedServices", "GetCotractGroupHeader").subscribe(result => {
                    this.handleOverrideRouteAccess(!result.json().entity.toTransmitIndicator);
                    this.isLoading = false;
                }, errData => { this.isLoading = false });
            }
            else if (headerSearchModel.cgFlag == "G" && headerSearchModel.contractId ) {
                this.handleOverrideRouteAccess(!results[1].json().entity.toTransmitIndicator);
                this.isLoading = false;
            }
        }, errData => { this.isLoading = false });
    }

    private handleOverrideRouteAccess(isEnable)
    {
        this.menuItems.filter(o => o.displayName == "Override Route")[0].isEnable = isEnable;        
    }

    private updateSearchModelForNewGroup(message) {
        if (this.selectedNode.nodeType == "CG") {
            this.searchModel.groupId = message.primaryKey;
            this.searchModel.contractId = null;
            this.searchModel.ParDeptCode = message.parDeptCode;
            this.searchModel.contractGroupName = message.contractGroupDescription;
            this.searchModel.cgFlag = "G";
        }
        else if (this.selectedNode.nodeId == "CO") {
            this.searchModel.contractId = message.primaryKey;
            this.searchModel.cgFlag = "C";
        }
    }

    private getContractHeader(result, myIndex) {
        localStorage.setItem("selectedContractGroup", JSON.stringify({
            "contractGroupName": this.searchModel.contractGroupName, "groupId": this.searchModel.groupId, "contractNumber": this.searchModel.contractNumber,
            "contractId": this.searchModel.contractId, "stakeHolderName": result.json().entity ? result.json().entity.participantName : "",
            "parJobCategoryDesc": result.json().entity ? result.json().entity.parJobCategoryDesc : "", "parDeptCode": result.json().entity ? result.json().entity.parDeptCode : "", "contractType": result.json().entity ? result.json().entity.contractType : "",
            "cgFlag": this.searchModel.cgFlag, "obligationNumber": result.json().entity ? result.json().entity.obligationNumber : "", "nodeDescription": this.searchModel.contractNumber + " " + (result.json().entity ? result.json().entity.participantName : ""), "nodeId": this.searchModel.nodeId,
            "numberOfBreakevens": result.json().entity ? result.json().entity.numberOfBreakevens : "", "effectiveDate": result.json().entity ? result.json().entity.effectiveDate : "", "myIndex": myIndex
        }));
        this.selectedContractGroup = JSON.parse(localStorage.getItem("selectedContractGroup"));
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
            this.getContractGroupData(message);
            this.close();
            this.closeDlg();
        }
        else
            this.showMessage(message.lastUserMessage, UserMessages.showMessageTitle, message.userMessages);
    }

    public postInsertUpdateNode() {
        this.getContractGroupData();
    }

    private closeDlg() {
        this.dialogTitle = '';
        this.isOpenedStmtCopyDlg = false;
        this.isOpenedCopyContractDlg = false;
        this.isOpenedSnapshotDlg = false;
        this.isOpenedOverrideRouteDlg = false;
        this.selectedMenuItem.menuItem.displayName = "";
    }

    private onClickAbstract() {
        let abstractResult;
        this.isLoading = true;
        this.service.SearchDataForDetail({ nodeId1: this.searchModel.contractId, nodeType: 'Abstract' }, 'SetupContract').subscribe(result => {
            if (result.json().message.status) {
                abstractResult = result.json().entity;
                if (abstractResult.abstractEntity) {
                    let arrFilePart = abstractResult.abstractEntity.abstractURL.split('/');
                    this.downLoadFile(arrFilePart[arrFilePart.length - 1], "PARAbstractPdfPath");
                }
                else
                    this.showMessage("An Abstract has not been uploaded for this contract.");
            }
            else
                this.showMessage(result.json().message.lastUserMessage, UserMessages.showMessageTitle, result.json().message.userMessages);
            this.isLoading = false;
        }, errData => { this.isLoading = false; });
    }

    public postClickAddNode() {
        if (this.selectedNode.nodeType == 'ST' && this.selectedContractGroup.stakeHolderName == null) {
            this.showMessage("Please add a Participant before adding a Statement");
            this.close();
        }
    }

    private setHeaderSetupContract() {
        this.headerSetupContract = "";
        switch (this.selectedNode.nodeType) {
            case "CG":
                this.headerSetupContract = "Contract Group Detail";
                break;
            case "CO":
                this.headerSetupContract = "Contract Detail";
                break;
            case "PA":
                this.headerSetupContract = "Participant Detail";
                break;
            case "BC":
                this.headerSetupContract = "BCC Detail";
                break;
            case "FS":
                this.headerSetupContract = "FSO Detail";
                break;
            case "PY":
                this.headerSetupContract = "Payee Detail";
                break;
            case "CC":
                this.headerSetupContract = "CC Detail";
                break;
            case "ST":
                this.headerSetupContract = "Statement Detail";
                break;
            case "RV":
                this.headerSetupContract = "Contract Revisions";
                break;
            case "PG":
                this.headerSetupContract = "Contract Group Product Detail";
                break;
            case "PR":
                this.headerSetupContract = "Contract Group Product Detail";
                break;
            case "PC":
                this.headerSetupContract = "Product Update";
                break;
            case "PD":
                this.headerSetupContract = "Contract Product Detail";
                break;
            case "IC":
                this.headerSetupContract = "IC Detail";
                break;
        }
        this.getInputfocusElem();
    }

    @HostListener('window:keydown', ['$event']) handleShortcutKey(evt) {
        if (evt.altKey) {
            if (!evt) evt = event;
            evt.preventDefault();
            if (this.selectedMenuItem.menuItem.displayName == "") {
                switch (evt.keyCode) {
                    case KeyCodes.H:
                        this.selectedMenuItem.menuItem.displayName = "History";
                        this.selectedMenuItem.menuItem.isEnable = this.menuItems.length > 0 ? this.menuItems.find(i => i.displayName == this.selectedMenuItem.menuItem.displayName) ? this.menuItems.find(i => i.displayName == this.selectedMenuItem.menuItem.displayName).isEnable : false : false;
                        this.onMenuItemClicked(this.selectedMenuItem);
                        break;
                    case KeyCodes.W:
                        this.selectedMenuItem.menuItem.displayName = "Statement Wizard";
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
                    case KeyCodes.F:
                        this.selectedMenuItem.menuItem.displayName = "Copy Contract";
                        this.selectedMenuItem.menuItem.isEnable = this.menuItems.length > 0 ? this.menuItems.find(i => i.displayName == this.selectedMenuItem.menuItem.displayName) ? this.menuItems.find(i => i.displayName == this.selectedMenuItem.menuItem.displayName).isEnable : false : false;
                        this.onMenuItemClicked(this.selectedMenuItem);
                        break;
                    case KeyCodes.M:
                        this.selectedMenuItem.menuItem.displayName = "Comments";
                        this.selectedMenuItem.menuItem.isEnable = this.menuItems.length > 0 ? this.menuItems.find(i => i.displayName == this.selectedMenuItem.menuItem.displayName) ? this.menuItems.find(i => i.displayName == this.selectedMenuItem.menuItem.displayName).isEnable : false : false;
                        this.onMenuItemClicked(this.selectedMenuItem);
                        break;
                    case KeyCodes.O:
                        this.selectedMenuItem.menuItem.displayName = "Override Route";
                        this.selectedMenuItem.menuItem.isEnable = this.menuItems.length > 0 ? this.menuItems.find(i => i.displayName == this.selectedMenuItem.menuItem.displayName) ? this.menuItems.find(i => i.displayName == this.selectedMenuItem.menuItem.displayName).isEnable : false : false;
                        this.onMenuItemClicked(this.selectedMenuItem);
                        break;
                    default:
                }
            }
        }      

    }

    postonClose() {
        this.selectedMenuItem.menuItem.displayName = "";
    }

    public postBindTree() {
        let product = this.getNodesBySearchCriteria(this.treeEntity.treeNodes.length > 0 ? this.treeEntity.treeNodes[0] : null, "PG", "nodeId");
        if (product)
            this.treeEntity.expandedKeys.push(product.myIndex)
    }
}

class TreeEntity {
    expandAllNodes: boolean = false;
    expandedKeys: any[] = [];
    selectedKeys: any[] = [];
    treeNodes: any[];
    selection: SelectableSettings = { mode: 'multiple' };
}
class ContractStmt {
    flag: any;
}