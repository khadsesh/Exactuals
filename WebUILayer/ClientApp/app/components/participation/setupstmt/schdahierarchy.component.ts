import { Component, ViewContainerRef, NgZone, Router } from '../../angular.component';
import { DialogService, CheckableSettings, SelectableSettings } from "../../kendo.component";
import { BaseComponent, ItemData } from '../../common/base.component';
import { ParisDBService, AuthenticationService, AutocompleteService } from '../../../../providers/providers.component';
import { GlobalSettings } from '../../../config/global-settings';
import { ToastsManager, ToastOptions } from 'ng2-toastr/ng2-toastr';
import { ToasterType, ApiActionName, UserMessages } from '../../common/constants';
import { BaseTreeComponent, SelectedNode } from '../../common/basetree.component';

@Component({
    selector: 'schdahierarchy',
    templateUrl: './schdahierarchy.component.html',
    host: { '(window:resize)': 'onWindowResize($event)' }
})

export class SetupStmtSchdAHierarchyComponent extends BaseTreeComponent {
    private autoDataSource: AutoDataSource;
    private statementId: number;
    private kpScrollHeightSet: number;

    public checkableSetting: CheckableSettings = {
        checkChildren: false,
        enabled: false,
        checkParents: false
    }

    constructor(public _router: Router, public aservice: AuthenticationService, public _message: DialogService, public toastr: ToastsManager, public vcr: ViewContainerRef, public toastrOptions: ToastOptions, private globalSettings: GlobalSettings, public service: ParisDBService, public zone: NgZone, private autoservice: AutocompleteService) {
        super(_router, aservice, _message, toastr, vcr, toastrOptions, service);
        this.treeEntity = new TreeEntity();
        this.entity = new Entity();
        this.autoDataSource = new AutoDataSource();
        this.selectedMenuValue = '/participation/setup-stmt-schdahierarchy';
        this.statementSetupMenuData.splice(6, 1);
    }

    ngOnInit() {
        this.setWindowAccessId(this.globalSettings);
        this.SetSpliterHeight(window.innerHeight);
        this.windowCurrentHeight = window.innerHeight;
        this.getStatementId();
        this.fillAutoComplete();
        if (!this.searchModel)
            this.searchModel = [];
        if (this.searchModel && this.searchModel.contractNumber == undefined)
            this.searchModel.contractNumber = '';
        this.treeSearch();
        let searchModelContract = JSON.parse(localStorage.getItem("selectedContractGroup"));
        if (searchModelContract && searchModelContract.groupId == 0) {            
            let menuData = [];
            this.statementSetupMenuData.forEach(d => { if (d.itemData == "Statement Hierarchy" || d.itemData == "Statement Format" || d.itemData == "Item Hierarchy" || d.itemData == "Schedule A Hierarchy") menuData.push(d); });
            this.statementSetupMenuData = menuData;
        }
    }

    ngDoCheck() {
        this.SetSpliterHeight(window.innerHeight - this.naturalSrce);
        this.windowCurrentHeight = window.innerHeight;
        this.treeViewHeight = this.setTreeViewHeight(50 + this.topResultCtrlElementView.nativeElement.offsetHeight);
        this.adjstVAEPanelHeighIntHorzMode(window.innerHeight - (this.naturalSrce + 40));
        this.kpScrollHeightSet = this.kpScrollHeight;

    }

    private getNaturalSourceHeight(e) {
        this.naturalSrce = e;
    }

    private treeSearch() {
        this.GetTreeData({ statementId: this.entity.statementId });
        this.setButtonPanelAccess(false, true, true);
    }

    private fillAutoComplete() {
        this.isLoading = true;
        this.autoservice.GetListItemData({ itemData: "SCHA_COL_TYPE", itemValue: 1 }, ApiActionName.GetMarketSystemCodeDescriptionList).subscribe(result => {
            this.autoDataSource.columnTypeData = result.json();
        }, errData => { this.isLoading = false; });
        this.isLoading = false;
    }

    private getStatementId() {
        if (this.statementId) {
            this.entity.statementId = this.statementId;
        }
        else if (localStorage.getItem("selectedSetupStmtNode")) {
            this.entity.statementId = this.statementId = JSON.parse(localStorage.getItem("selectedSetupStmtNode")).rootId;
        }
        else {
            this.showMessage("Please select a Statement");
            this.globalSettings.currentScreen.routelink = "/participation/setup-stmt";
            this.navigateToParentChildPage(this.globalSettings, this.zone);
        }
    }

    private onTreeNodeSelect(e) {
        this.selectedNode = e.dataItem;
        this.entity.columnId = e.dataItem.nodeId1;
        this.entity.columnId == null ? this.setButtonPanelAccess(false, true, true) : this.setButtonPanelAccess(false, false, false);
        if (this.entity.columnId)
            this.getGridSelectedRecord({ columnId: this.entity.columnId });
    }

    public postSelectedRecord() {
        this.getStatementId();
        this.onColumnTypeDataChange(this.entity.columnTypeCode);
    }

    public onClickAdd() {
        this.entity = new Entity();
        this.entity.Flag = this.ActionFlags.Add;
        this.getStatementId();
        this.onClickAddNode();
    }

    public onClickUpdate() {
        this.entity.Flag = this.ActionFlags.Update;
        this.onClickUpdateNode();
    }

    public onClickDelete() {
        this.entity.Flag = this.ActionFlags.Delete;
        this.onClickDeleteNode();
    }

    private onClickDeleteOk() {
        this.showConfirmation().subscribe(result => {
            this.confirmResult = result;
            if (this.confirmResult.value) {
                this.isLoading = true;
                this.service.DeleteByEntity(this.entity, this.controllerName).subscribe(result => {
                    this.message = result.json();
                    if (this.message.status) {
                        this.setTogglePanel(true, false, false);
                        this.ChangePanSizeToMax();
                        this.mode = null;
                        this.showToastrMessage(this.message.lastUserMessage, '', ToasterType.Success);
                        this.treeSearch();
                    }
                    else
                        this.showMessage(this.message.lastUserMessage, UserMessages.showMessageTitle, this.message.userMessages);
                    this.isLoading = false;
                },
                    function (error) { this.isLoading = false; });
            }
        });
    }

    public postInsertUpdateGrid() {
        this.treeSearch();
    }

    private onClickSave() {
        if (!this.entity.columnHeading1 && !this.entity.columnHeading2 && !this.entity.columnHeading3) {
            this.showMessage('Please enter at least one Heading Line').subscribe(result => {
                this.setFocusAfterValidation("columnHeading1", "HTML");
            });
            return false;
        }
        this.onClickSaveRecord(this.entity);
    }

    private onColumnTypeDataChange(value) {
        this.entity.columnTypeCode = value ? value : null;
        this.entity.selectedColumnType = this.getItemData(this.autoDataSource.columnTypeData, value, null);
    }

    private onClickColumnOrder() {
        this.globalSettings.currentScreen.routelink = "/participation/setup-stmt-schdahierarchy-columnorder";
        this.navigateToParentChildPage(this.globalSettings, this.zone);
    }

    private onClickRowOrder() {
        this.globalSettings.currentScreen.routelink = "/participation/setup-stmt-schdahierarchy-roworder";
        this.navigateToParentChildPage(this.globalSettings, this.zone);
    }

    private onClickView() {
        this.entity.Flag = null;
        if (this.entity.columnId > 0) {
            this.mode = UserMessages.PageModeView;
            this.ChangePanSizeToHalf();
            this.setTogglePanel(true, true, false);
            this.setTreeScrollPosition();
        }
        else
            this.showMessage("Cannot view at this level");
    }

    public postGetTreeData() {
        this.onTreeNodeExpand(true);
    }
}

class TreeEntity {
    expandAllNodes: boolean = true;
    expandedKeys: any[] = [];
    selectedKeys: any[] = [];
    treeNodes: any[];
    selection: SelectableSettings = { mode: 'multiple' };
}

class Entity {
    columnCode: string;
    selectedColumnType: string;
    columnHeading1: string;
    columnHeading2: string;
    columnHeading3: string;
    columnTypeCode: number;
    columnId: number;
    statementId: number;
}

class AutoDataSource {
    columnTypeData: Array<ItemData>;
}