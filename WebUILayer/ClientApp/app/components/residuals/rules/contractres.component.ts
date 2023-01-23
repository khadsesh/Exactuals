import { Component, ViewContainerRef, Router, ViewChild, Input } from '../../angular.component';
import { ParisDBService, AuthenticationService, AutocompleteService } from '../../../../providers/providers.component';
import { GlobalSettings } from '../../../config/global-settings';
import { ToastsManager, ToastOptions } from 'ng2-toastr/ng2-toastr';
import { DialogService } from "../../kendo.component";
import { ContractHierResComponent } from '../common/contracthierarchy/contracthierarchy.component';
import { ToasterType, UserMessages } from '../../common/constants';
import { BaseTreeComponent, SelectedNode } from '../../common/basetree.component';
import { ContractGuildResComponent } from "./contractguildres.component";

@Component({
    selector: 'contractres',
    templateUrl: './contractres.component.html',
    host: { '(window:resize)': 'onWindowResize($event)' }
})
export class ContractResComponent extends BaseTreeComponent {
    @ViewChild(ContractGuildResComponent) contractGuildResComponent;
    public selectedMenuValue: any;
    public contractVersionId: number;
    public guildStkRoleId: number;
    public headerRulesContract: string = '';
    @ViewChild(ContractHierResComponent) contractHier;

    constructor(public _router: Router, public aservice: AuthenticationService, public _message: DialogService, public toastr: ToastsManager, public vcr: ViewContainerRef, public toastrOptions: ToastOptions, private globalSettings: GlobalSettings, public service: ParisDBService, private autoservice: AutocompleteService) {
        super(_router, aservice, _message, toastr, vcr, toastrOptions, service);
        this.selectedMenuValue = { itemData: "Contract Hierarchy", itemValue: "/residuals/rules/contract" };
        this.selectedNode = new SelectedNode();
    }

    ngOnInit() {
        this.setWindowAccessId(this.globalSettings);
        this.SetSpliterHeight(window.innerHeight);
    }

    ngDoCheck() {
        this.SetSpliterHeight(window.innerHeight);
        this.treeViewHeight = this.setTreeViewHeight(50);
        this.adjstVAEPanelHeighIntHorzMode(window.innerHeight - 40);
    }

    public postGetWindowAccessForUserRoleSuccess() {
        let selectedGuild = localStorage.getItem("selectedGuild") ? JSON.parse(localStorage.getItem("selectedGuild")) : null;
        if (selectedGuild) {
            this.selectedNode = selectedGuild;
            this.contractVersionId = selectedGuild.contractVersionId;
            this.guildStkRoleId = selectedGuild.guildStkRoleId;
            this.setHeaderRulesContract();
            this.handelButtonAccess();
        }
        else
            this.setButtonPanelAccess(true, true, true);
    }

    public onTreeNodeSelect(e) {         
        this.contractHier.updateGuildLocalStorage(e);
        localStorage.removeItem("selectedGuildContractHeader");
        let selectedGuild = JSON.parse(localStorage.getItem("selectedGuild"));
        this.selectedNode = selectedGuild;
        this.contractVersionId = selectedGuild.contractVersionId;
        this.guildStkRoleId = selectedGuild.guildStkRoleId;
        this.handelButtonAccess();
        this.setHeaderRulesContract();
        if (this.selectedNode.nodeType == 'GLD') {
            this.contractHier.treeEntity.expandedKeys = [0];
            this.contractHier.expandContractTreeNode(e.dataItem);
            this.mode = UserMessages.PageModeView;
            this.setTogglePanel(true, true, false);
            this.ChangePanSizeToMin();
            if (this.contractGuildResComponent)
                this.contractGuildResComponent.refreshView(this.guildStkRoleId, this.mode);        
        }
        else {
            this.setTogglePanel(true, false, false);
            this.ChangePanSizeToMax();
        }
    }

    private handelButtonAccess() {
        switch (this.selectedNode.nodeType) {
            case "TOP":
                if (this.contractVersionId)
                    this.setButtonPanelAccess(true, false, false);
                else
                    this.setButtonPanelAccess(true, true, true);
                break;
            case "GLD":
                if (this.guildStkRoleId)
                    this.setButtonPanelAccess(true, false, true);
                else
                    this.setButtonPanelAccess(true, true, true);
                break;
            case "CON":
                if (this.selectedNode.nodeId1)
                    this.setButtonPanelAccess(false, false, false);
                else
                    this.setButtonPanelAccess(false, true, true);
                break;
            case "CONT":
                if (this.selectedNode.nodeId1)
                    this.setButtonPanelAccess(false, false, false);
                else
                    this.setButtonPanelAccess(false, true, true);
                break;
            case "CONTGLD":
                if (this.contractVersionId)
                    this.setButtonPanelAccess(false, false, false);
                else
                    this.setButtonPanelAccess(false, true, true);
                break;
            case "CONTNM":
                if (this.contractVersionId)
                    this.setButtonPanelAccess(false, false, false);
                else
                    this.setButtonPanelAccess(false, true, true);
                break;
            case "CONTVER":
                if (this.contractVersionId)
                    this.setButtonPanelAccess(false, false, false);
                else
                    this.setButtonPanelAccess(false, true, true);
                break;
        }
    }

    public onclickSaveSuccess(message) {
        if (message.status) {
            this.showToastrMessage(message.lastUserMessage, '', ToasterType.Success);
            this.close();
            this.contractHier.getContractHierarchyTree({ primaryKey: message.primaryKey, mode: message.mode, nodeType: this.selectedNode.nodeType });
        }
        else
            this.showMessage(message.lastUserMessage, UserMessages.showMessageTitle, message.userMessages);
    }

    private setHeaderRulesContract() {
        this.headerRulesContract = "";
        switch (this.selectedNode.nodeType) {
            case "TOP":
                this.headerRulesContract = "";
                break;
            case "GLD":
                this.headerRulesContract = "Edit a Guild";
                break;
            case "CON":
                this.headerRulesContract = "Guild Agreement";
                break;
            case "CONT":
                this.headerRulesContract = "Guild Agreement";
                break;
            case "CONTGLD":
                this.headerRulesContract = "Contract Version";
            case "CONTNM":
                this.headerRulesContract = "Contract Version";
            case "CONTVER":
                this.headerRulesContract = "Contract Version";
                break;
        }
    }

    public postClickUpdateNode()
    {
        if (this.contractGuildResComponent)
            this.contractGuildResComponent.refreshView(this.guildStkRoleId, this.mode);
    }
}