import { Component, ViewContainerRef, NgZone, Router, Renderer2, ViewChild, ElementRef } from '../../angular.component';
import { DialogService, CheckableSettings, SelectableSettings, GridDataResult, State, process, DataStateChangeEvent } from "../../kendo.component";
import { BaseComponent, ItemData } from '../../common/base.component';
import { ParisDBService, AuthenticationService, AutocompleteService } from '../../../../providers/providers.component';
import { GlobalSettings } from '../../../config/global-settings';
import { ToastsManager, ToastOptions } from 'ng2-toastr/ng2-toastr';
import { ToasterType, ApiActionName, UserMessages } from '../../common/constants';
import { BaseTreeComponent, SelectedNode } from '../../common/basetree.component';

@Component({
    selector: 'setuppictureanalysisheadings',
    templateUrl: './setuppictureanalysisheadings.component.html',
    host: { '(window:resize)': 'onWindowResize($event)' }
})

export class SetupPictureAnalysisHeadingsComponent extends BaseTreeComponent {
    private statementId: number;
    private selectedTreeNodeData: any;
    private picAnalysisMetadata: any;
    private isOpenAssignRemove: boolean = false;
    public gridAssignData: Array<Entity>;
    public gridAssignDataResult: GridDataResult;
    public gridUnAssignData: Array<Entity>;
    public gridUnAssignDataResult: GridDataResult;
    private gridAssignState: State = { skip: this.state.skip, take: this.state.take };
    private gridUnAssignState: State = { skip: this.state.skip, take: this.state.take };
    private gridUnAssignConfig = this.cloneGridConfig();
    private gridAssignConfig = this.cloneGridConfig();
    public gridAssignArray: Array<Entity>;
    public gridUnAssignArray: Array<Entity>;
    @ViewChild("topResultCtrlDlg") topResultCtrlDlgELem: ElementRef;

    public checkableSetting: CheckableSettings = {
        checkChildren: false,
        enabled: false,
        checkParents: false
    }

    constructor(public _router: Router, public aservice: AuthenticationService, public _message: DialogService, public toastr: ToastsManager, public vcr: ViewContainerRef, public toastrOptions: ToastOptions, private globalSettings: GlobalSettings, public service: ParisDBService, public zone: NgZone, private autoservice: AutocompleteService, private renderer: Renderer2) {
        super(_router, aservice, _message, toastr, vcr, toastrOptions, service);
        this.treeEntity = new TreeEntity();
        this.entity = new Entity();
        this.gridUnAssignConfig.selectable.mode = 'multiple';
        this.gridUnAssignConfig.selectable.checkboxOnly = true;
        this.gridAssignConfig.selectable.mode = 'multiple';
        this.gridAssignConfig.selectable.checkboxOnly = true;
        this.gridAssignData = new Array<Entity>();
        this.gridUnAssignData = new Array<Entity>();
        this.gridAssignArray = new Array<Entity>();
        this.gridUnAssignArray = new Array<Entity>();
        this.getLocalStorageValues();
    }

    ngOnInit() {
        this.setWindowAccessId(this.globalSettings);
        this.SetSpliterHeight(window.innerHeight);
        this.windowCurrentHeight = window.innerHeight;
        if (!this.searchModel)
            this.searchModel = [];
        if (this.searchModel && this.searchModel.contractNumber == undefined)
            this.searchModel.contractNumber = '';
        this.treeSearch();
    }

    ngDoCheck() {
        this.SetSpliterHeight(window.innerHeight);
        this.windowCurrentHeight = window.innerHeight;
        this.treeViewHeight = this.setTreeViewHeight(50 + this.topResultCtrlElementView.nativeElement.offsetHeight);
    }

    ngAfterViewInit() {
        this.resizeFlyOffSearch(60, this.renderer);
    }

    public onWindowResize(event) {
        this.resizeFlyOffSearch(60, this.renderer);
    }

    public resizeFlyOffSearch(extraPadd, render) {
        if (this.topResultCtrlDlgELem != undefined) {
            const prntH = render.parentNode(this.topResultCtrlDlgELem.nativeElement);
            setTimeout(() => {
                this.gridAssignConfig.height = prntH.offsetHeight - (this.topResultCtrlDlgELem.nativeElement.offsetHeight + extraPadd);
                this.gridUnAssignConfig.height = prntH.offsetHeight - (this.topResultCtrlDlgELem.nativeElement.offsetHeight + extraPadd);
            }, 100);
        }
    }

    private getNaturalSourceHeight(e) {
        this.naturalSrce = e;
    }

    private getLocalStorageValues() {
        this.picAnalysisMetadata = JSON.parse(localStorage.getItem("setupPictureAnalysis"));
        switch (this.picAnalysisMetadata.mode) {
            case "Schedule 1A":
                this.picAnalysisMetadata.rptCode = this.entity.rptCode = "S1A";
                this.selectedMenuValue = "/participation/setup-picture-analysis-schedule1A";
                this.globalSettings.winTagDesc = "SCHEDULE 1A, ORGANIZE COLUMN HEADINGS";
                break;
            case "Schedule 1B":
                this.picAnalysisMetadata.rptCode = this.entity.rptCode = "S1B";
                this.selectedMenuValue = "/participation/setup-picture-analysis-schedule1B";
                this.globalSettings.winTagDesc = "SCHEDULE 1B, ORGANIZE COLUMN HEADINGS";
                break;
            case "Schedule 1":
                this.picAnalysisMetadata.rptCode = this.entity.rptCode = "S1";
                this.selectedMenuValue = "/participation/setup-picture-analysis-schedule1";
                this.globalSettings.winTagDesc = "SCHEDULE 1, ORGANIZE COLUMN HEADINGS";
                break;
            default:
                this.picAnalysisMetadata.rptCode = this.entity.rptCode = "";
                this.selectedMenuValue = "/participation/setup-picture-analysis";
                break;
        }
    }

    private treeSearch() {
        this.GetTreeData({ rptCode: this.entity.rptCode });
        this.setButtonPanelAccess(true, true, true);
    }

    public postGetTreeData() {
        this.onTreeNodeExpand(true);
    }

    private onTreeNodeSelect(e) {
        this.selectedTreeNodeData = this.selectedNode = e.dataItem;
        if (this.selectedNode.nodeType == "CH")
            this.picAnalysisMetadata.level = this.entity.level = 3;
        else if (this.selectedNode.nodeType == "SH")
            this.picAnalysisMetadata.level = this.entity.level = 2;
        else if (this.selectedNode.nodeType == "GH")
            this.picAnalysisMetadata.level = this.entity.level = 1;
        this.entity.columnId = e.dataItem.nodeId1;
        this.entity.columnId == null ? this.setButtonPanelAccess(false, true, true) : this.setButtonPanelAccess(false, false, false);
        if (this.entity.columnId)
            this.getGridSelectedRecord({ rptCode: this.entity.rptCode, columnId: this.entity.columnId, level: this.entity.level });
    }

    public postSelectedRecord() {
        this.setEntity();
        this.ChangePanSizeToHalf();
        this.setTogglePanel(true, true, false);
        this.setTreeScrollPosition();
    }

    public onClickAdd() {
        this.entity.spIndicator = 0;
        this.entity.description = null;
        this.entity.columnId = 0;
        this.entity.Flag = this.ActionFlags.Add;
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
                this.setEntity();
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
        this.setEntity();
        this.onClickSaveRecord(this.entity);
    }

    public setEntity() {
        this.entity.rptCode = this.picAnalysisMetadata.rptCode;
        this.entity.column1Id = this.selectedTreeNodeData.column1Id;
        this.entity.column2Id = this.selectedTreeNodeData.column2Id;
        this.entity.column3Id = this.selectedTreeNodeData.column3Id;
        this.entity.level = this.picAnalysisMetadata.level;
    }

    private onClickBack() {
        this.globalSettings.currentScreen.routelink = this.selectedMenuValue;
        this.navigateToParentChildPage(this.globalSettings, this.zone);
    }

    private onClickAssignItem() {
        if (!this.selectedTreeNodeData || !this.selectedTreeNodeData.nodeLevelNumber) {
            this.showMessage("Please select a column");
            return false;
        }
        else if (this.picAnalysisMetadata.level != 3 || !this.selectedTreeNodeData.nodeId1) {
            this.showMessage("An Item cannot be assigned at this level");
            return false;
        }
        else {
            this.onClickReset();
            this.gridAssignData = new Array<Entity>();
            this.gridUnAssignData = new Array<Entity>();
            this.gridAssignDataResult = this.loadDataCustom(this.gridAssignData);
            this.gridUnAssignDataResult = this.loadDataCustom(this.gridUnAssignData);
            this.entity.assignRemoveEntity = [];
            this.isOpenAssignRemove = true;
            this.GetAssignData();
        }
    }

    private GetAssignData() {
        this.setEntity();
        this.isLoading = true;
        this.entity.unassignInd = false;
        this.service.SearchData(this.entity, this.controllerName).subscribe(result => {
            if (result.json().message.status) {
                this.gridAssignData = result.json().entityList;
            }
            else
                this.showMessage(result.json().message.lastUserMessage);
            this.gridAssignDataResult = this.loadDataCustom(this.gridAssignData);
            this.isLoading = false;
        }, errData => { this.isLoading = false; });
    }

    private GetUnAssignData() {
        this.isLoading = true;
        this.entity.unassignInd = true;
        this.service.SearchData(this.entity, this.controllerName).subscribe(result => {
            if (result.json().message.status) {
                this.gridUnAssignData = result.json().entityList;
                this.entity.assignRemoveEntity = new Array<AssignRemove>();
            }
            else
                this.showMessage(result.json().message.lastUserMessage);
            this.gridUnAssignDataResult = this.loadDataCustom(this.gridUnAssignData);
            this.isLoading = false;
        }, errData => { this.isLoading = false; });
    }

    private onClickSearch() {
        if (!this.entity.itemCodeLike && !this.entity.itemDescLike)
            this.showMessage("Please enter at least one value").subscribe(result => {
                this.setFocusAfterValidation("ItemCode", "HTML");
            });
        else
            this.GetUnAssignData();
    }

    private onClickReset() {
        this.entity.itemCodeLike = this.entity.itemDescLike = null;
    }

    private onMultiselectAssign(itemCollectionAssign) {
        this.gridUnAssignArray = itemCollectionAssign;
    }

    private onMultiselectUnAssign(itemCollectionUnAssign) {
        this.gridAssignArray = itemCollectionUnAssign;
    }

    private onClickAssign() {
        if (this.gridAssignArray.length > 0) {
            var assignRemove: AssignRemove;
            var index: number;
            for (var i = 0; i < this.gridAssignArray.length; i++) {
                index = this.entity.assignRemoveEntity.findIndex(ind => (ind.AssignItemCode == this.gridAssignArray[i].itemCode));
                if (index > -1)
                    this.entity.assignRemoveEntity.splice(index, 1);
                else {
                    assignRemove = new AssignRemove();
                    assignRemove.AssignItemCode = this.gridAssignArray[i].itemCode;
                    assignRemove.Mode = true;
                    this.entity.assignRemoveEntity.push(assignRemove);
                }
                this.gridAssignData.push(this.gridAssignArray[i]);
                var indexOfItem = this.gridUnAssignData.findIndex(item => item.itemCode == this.gridAssignArray[i].itemCode);
                this.gridUnAssignData.splice(indexOfItem, 1);
            }
            this.gridUnAssignDataResult = this.loadDataCustom(this.gridUnAssignData);
            this.gridAssignDataResult = this.loadDataCustom(this.gridAssignData);
            this.gridAssignArray = new Array<Entity>();
        }
    }

    private onClickRemove() {
        if (this.entity.assignRemoveEntity == null)
            this.entity.assignRemoveEntity = new Array<AssignRemove>();
        if (this.gridUnAssignArray.length > 0) {
            var assignRemove: AssignRemove;
            var index: number;
            for (var i = 0; i < this.gridUnAssignArray.length; i++) {
                index = this.entity.assignRemoveEntity.findIndex(ind => (ind.AssignItemCode == this.gridUnAssignArray[i].itemCode));
                if (index > -1)
                    this.entity.assignRemoveEntity.splice(index, 1);
                else {
                    assignRemove = new AssignRemove();
                    assignRemove.UnassignItemCode = this.gridUnAssignArray[i].itemCode;
                    assignRemove.Mode = false;
                    this.entity.assignRemoveEntity.push(assignRemove);
                }
                this.gridUnAssignData.push(this.gridUnAssignArray[i]);
                var indexOfItem = this.gridAssignData.findIndex(item => item.itemCode == this.gridUnAssignArray[i].itemCode);
                this.gridAssignData.splice(indexOfItem, 1);
            }
            this.gridUnAssignDataResult = this.loadDataCustom(this.gridUnAssignData);
            this.gridAssignDataResult = this.loadDataCustom(this.gridAssignData);
            this.gridUnAssignArray = new Array<Entity>();
        }
    }

    private onOKAssignUnassign() {
        this.isLoading = true;
        this.service.PostData(this.entity, this.controllerName, ApiActionName.UpdateAssignUnassignList).subscribe(result => {
            this.message = result.json();
            if (this.message.status) {
                this.showToastrMessage(this.message.lastUserMessage, '', ToasterType.Success);
                this.gridAssignData = new Array<Entity>();
                this.gridUnAssignData = new Array<Entity>();
            }
            else
                this.showMessage(this.message.lastUserMessage, UserMessages.showMessageTitle, this.message.userMessages);
            this.closeDlg();
            this.isLoading = false;
        }, errData => { this.isLoading = false; });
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

    private onSelectAllUnassign(selectAllState) { }
    private onSelectAllAssign(selectAllState) { }

    private closeDlg() {
        this.isOpenAssignRemove = false;
    }

    AssignUnAssignColumns = [{ field: 'itemCode', title: 'Item Code', width: 140, filterable: true },
    { field: 'itemDesc', title: 'Description', width: 180, filterable: true }];
}

class TreeEntity {
    expandAllNodes: boolean = true;
    expandedKeys: any[] = [];
    selectedKeys: any[] = [];
    treeNodes: any[];
    selection: SelectableSettings = { mode: 'multiple' };
}

class Entity {
    columnId: number;
    level: number;
    rptCode: string;
    description: string;
    spIndicator: number;
    column1Id: number;
    column2Id: number;
    column3Id: number;
    itemCode: string;
    unassignInd: boolean = false;
    itemCodeLike: string;
    itemDescLike: string;
    assignRemoveEntity: AssignRemove[] = new Array<AssignRemove>();
}

class AssignRemove {
    AssignItemCode: string;
    UnassignItemCode: string;
    Mode: boolean;
}