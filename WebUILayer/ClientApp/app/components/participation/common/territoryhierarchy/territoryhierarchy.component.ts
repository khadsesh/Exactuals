import { Component, Input, Output, EventEmitter, NgZone, ViewContainerRef, Router } from '../../../angular.component';
import { CheckableSettings, SelectableSettings, DialogService } from "../../../kendo.component";
import { BaseComponent, ItemData, ItemDataWithSort } from "../../../../components/common/base.component";
import { ToasterType, UserMessages, ApiActionName, TerritaryTypeConstants, TreeNode } from "../../../../components/common/constants";
import { ParisDBService, AuthenticationService, AutocompleteService } from '../../../../../providers/providers.component';
import { ToastsManager, ToastOptions } from 'ng2-toastr/ng2-toastr';

@Component({
    selector: 'territory-hierarchy',
    template: require('./territoryhierarchy.component.html'),
})

export class TerritoryHierarchyComponent extends BaseComponent {
    @Input('mode') mode: string = '';
    public localvariables: LocalVariables;
    public territoryTypeData: Array<ItemData>;
    public territoryLanguageTypeData: Array<ItemData>;
    private autoDataSource: AutoDataSource;
    private currentNode: any;
    @Output('onTreeNodeClick') onTreeNodeClick = new EventEmitter<any>();
    @Output('onToRegionSelect') onToRegionSelect = new EventEmitter<any>();
    @Output('onIdentifyNewGridRowSelect') onIdentifyNewGridRowSelect = new EventEmitter<any>();
    @Output('onMassMoveTreeNodeChecked') onMassMoveTreeNodeChecked = new EventEmitter<any>();
    @Output('onTerritoryTypeSelected') onTerritoryTypeSelected = new EventEmitter<any>();
    @Input('treeViewHeight') treeViewHeight;
    @Input('gridViewHeight') gridViewHeight;

    private localSearchContext: LocalSearchContext;
    private checkableSetting: CheckableSettings = {
        checkChildren: false,
        enabled: false,
        checkParents: false,
    }
    public treeConfig = {
        DisplayField: 'nodeDescription', IdField: 'nodeId', ParentIdField: 'nodeParentId', selectByIdField: 'nodeId', checkByIdField: 'nodeId',
        expandByIdField: 'nodeId', ExpandedMode: "{ mode: 'multiple' }", isHierarchicalData: true, childNodes: 'childNodes'
    }

    constructor(public AutoService: AutocompleteService, public aservice: AuthenticationService, public _router: Router, private zone: NgZone, _message: DialogService, public toastr: ToastsManager, vcr: ViewContainerRef, public toastrOptions: ToastOptions, public service: ParisDBService) {
        super(_router, aservice, _message, toastr, vcr, toastrOptions, service);
        this.isLoading = true;
        this.controllerName = 'SetupContractTerrHierarchy';
        this.entity = new Entity();
        this.autoDataSource = new AutoDataSource();
        this.localvariables = new LocalVariables();
        this.localSearchContext = new LocalSearchContext();
    }

    ngOnInit() {
        this.setTogglePanel(true, false, false);
        this.searchModel = localStorage.getItem("selectedContractGroup") ? JSON.parse(localStorage.getItem("selectedContractGroup")) : null;
        this.fillAutoComplete();
        if (this.mode == "Mass Move") {
            this.checkableSetting = {
                checkChildren: true,
                enabled: true,
                checkParents: false,
                mode: 'multiple'
            }
        }
    }

    ngAfterViewInit() {
        this.config.height = this.gridViewHeight;
    }

    ngDoCheck() {
        this.config.height = this.gridViewHeight;
    }

    private fillAutoComplete() {
        this.getTerritoryTypeList();
        this.getTerritoryLanguageTypeList();
        if (this.mode == "Mass Move") {
            this.getToRegionList();
            this.onTerritoryGroupChange('SHOWALL_FOR_MASSMOVE');
        }
        else
            this.getTerritoryGroupTypeList()
    }

    public refreshTreeNode() {
        this.currentNode = null;
        this.onTerritoryGroupChange(this.entity.rootTerritory);
    }

    private getTerritoryLanguageTypeList() {
        this.AutoService.GetListItemData({ itemValue: 0, itemData: TerritaryTypeConstants.Lang, sortOrder: 1 }, ApiActionName.GetTerritoryTypeLangList).subscribe(result => {
            this.territoryLanguageTypeData = result.json();
            this.localvariables.selectedTerritoryLanguageTypeData = "ALL";
            this.localvariables.selectedTerritoryLanguageTypeValue = this.getItemValueFromContainer(this.territoryTypeData, this.localvariables.selectedTerritoryLanguageTypeData);
        });
    }

    private getTerritoryTypeList() {
        this.AutoService.GetListItemData({ itemValue: 0, itemData: TerritaryTypeConstants.Type, sortOrder: 1 }, ApiActionName.GetTerritoryTypeLangList).subscribe(result => {
            this.territoryTypeData = result.json();
            this.localvariables.selectedTerritoryTypeData = "ALL";
            this.localvariables.selectedTerritoryTypeValue = this.getItemValueFromContainer(this.territoryTypeData, this.localvariables.selectedTerritoryTypeData);
        });
    }

    public getTerritoryGroupTypeList() {
        this.currentNode = null;
        this.entity.treeNodes = null;
        this.entity.rootTerritory = null;
        this.localvariables.selectedTerritoryGroupData = null;
        this.isLoading = true;
        this.service.SearchData({ ContractId: this.searchModel.contractId, RootTerritoryCode: 'LISTALL' }, this.controllerName).subscribe(result => {
            let data = result.json().entityList;
            this.autoDataSource.territoryGroupTypeData = new Array<ItemDataWithSort>();
            for (var i = 0; i < data.length; i++)
                this.autoDataSource.territoryGroupTypeData.push({ itemData: data[i].nodeDescription, itemValue: data[i].territoryCode, sort: data[i].territoryCode.toLowerCase() == "ww" ? 0 : 1 });
            this.autoDataSource.territoryGroupTypeData.sort(function (a, b) {
                return a.sort - b.sort;
            }
            );

            if (this.mode == "Identify New" && this.autoDataSource.territoryGroupTypeData) {
                this.entity.rootTerritory = this.localvariables.selectedTerritoryGroupValue = this.autoDataSource.territoryGroupTypeData[0].itemValue;
                this.localvariables.selectedTerritoryGroupData = this.getItemDataFromContainer(this.autoDataSource.territoryGroupTypeData, this.autoDataSource.territoryGroupTypeData[0].itemValue);
                this.onTerritoryGroupChange(this.entity.rootTerritory);
            }
            this.isLoading = false;
        });
    }

    private getToRegionList() {
        this.service.SearchData({ ContractId: this.searchModel.contractId, RootTerritoryCode: 'SHOWALL_ONLY_Z_AND_R' }, this.controllerName).subscribe(result => {
            let data = result.json().entityList;
            this.autoDataSource.toRegionData = new Array<ItemData>();
            for (var i = 0; i < data.length; i++)
                this.autoDataSource.toRegionData.push({ itemData: data[i].nodeDescription, itemValue: data[i].territoryCode });
            this.autoDataSource.toRegionData.push({ itemData: "Root", itemValue: "xrootx" });
            this.isLoading = false;
        });
    }

    private onToRegionDataChange(value: any) {
        this.entity.selectedToRegionId = value ? value : null;
        this.entity.selectedToRegionData = this.getItemDataFromContainer(this.autoDataSource.toRegionData, value);
        this.onToRegionSelect.emit(this.entity.selectedToRegionId);
    }

    private onTerritoryGroupChange(value: any) {
        if (value != null) {
            this.entity.rootTerritory = this.localvariables.selectedTerritoryGroupValue = value;
            this.localvariables.selectedTerritoryGroupData = this.getItemDataFromContainer(this.autoDataSource.territoryGroupTypeData, value);
            this.isLoading = true;
            this.service.SearchTreeData({ ContractId: this.searchModel.contractId, RootTerritoryCode: value }, this.controllerName).subscribe(result => {
                if (result.json().message.status) {
                    this.currentNode = null;
                    this.entity.treeNodes = result.json().entityList;
                    if (this.mode == "Identify New") {
                        this.gridData = null;
                        this.GridResult = null;
                        this.selectedRow = null;
                        this.onIdentifyNewGridRowSelect.emit(this.selectedRow);
                        this.service.SearchData({ ContractId: this.searchModel.contractId, mode: 'Identify New' }, this.controllerName).subscribe(result => {
                            if (result.json().message.status) {
                                this.GridResult = result.json().entityList;
                                this.loadData();
                            }
                            else {
                                this.showMessage(result.json().message.lastUserMessage, UserMessages.showMessageTitle, result.json().message.userMessages);
                                this.loadData();
                            }
                            this.isLoading = false;
                        }, errData => { this.isLoading = false });
                    }
                    else {
                        this.isLoading = false;
                        this.setTogglePanel(true, false, false);
                        this.ChangePanSizeToMax();
                    }
                }
                else {
                    this.showToastrMessage(result.json().message.lastUserMessage, '', ToasterType.Info);
                    this.isLoading = false;
                }
            },
                errData => { this.isLoading = false; });
            this.onTerritoryTypeSelected.emit(value);
        }
        else {
            this.entity.treeNodes = null;
            this.onTerritoryTypeSelected.emit(value);
        }
    }

    private onTerritoryTypeChange(value) {
        this.localvariables.selectedTerritoryTypeValue = value;
        this.localvariables.selectedTerritoryTypeData = this.getItemDataFromContainer(this.territoryTypeData, value);
    }

    private onTerritoryLanguageTypeChange(value) {
        this.localvariables.selectedTerritoryLanguageTypeValue = value;
        this.localvariables.selectedTerritoryLanguageTypeData = this.getItemDataFromContainer(this.territoryLanguageTypeData, value);
    }

    private onClickSearch() {
        if (this.entity.treeNodes) {
            this.isLoading = true;
            if (this.localvariables.territoryName.trim() == "" && this.localvariables.territoryCode.trim() == "" && this.localvariables.selectedTerritoryLanguageTypeValue == "" && this.localvariables.selectedTerritoryTypeValue == "") {
                this.showMessage(UserMessages.GenericSeachCriteria).subscribe(result => {
                    this.setFocusAfterValidation("TerritoryName", "HTML");
                });
            }
            else {
                var node: any;
                if (this.localvariables.territoryName.trim() == this.localSearchContext.territoryName && this.localvariables.territoryCode.trim() == this.localSearchContext.territoryCode && this.localvariables.selectedTerritoryLanguageTypeValue == this.localSearchContext.selectedTerritoryLanguageTypeValue && this.localvariables.selectedTerritoryTypeValue.trim() == this.localSearchContext.selectedTerritoryTypeValue) {
                    if ((this.localSearchContext.currentNodeIndex + 1) >= this.localSearchContext.nodes.length)
                        this.showMessage(UserMessages.TerritoryListSearchNoMoreOccurrences);
                    else {
                        this.localSearchContext.currentNodeIndex++;
                        node = this.localSearchContext.nodes[this.localSearchContext.currentNodeIndex];
                        this.entity.selectedKeys = [];
                        this.entity.selectedKeys.push(node.id);
                    }
                }
                else {
                    this.localSearchContext.selectedTerritoryLanguageTypeValue = this.localvariables.selectedTerritoryLanguageTypeValue;
                    this.localSearchContext.selectedTerritoryTypeValue = this.localvariables.selectedTerritoryTypeValue;
                    this.localSearchContext.territoryCode = this.localvariables.territoryCode.trim();
                    this.localSearchContext.territoryName = this.localvariables.territoryName.trim();
                    this.localSearchContext.currentNodeIndex = -1;
                    this.localSearchContext.nodes = [];
                    this.getNodesBySearchCriteria(this.entity.treeNodes[0]);
                    if (this.localSearchContext.nodes && this.localSearchContext.nodes.length > 0) {
                        this.localSearchContext.currentNodeIndex++;
                        node = this.localSearchContext.nodes[this.localSearchContext.currentNodeIndex];
                        this.entity.selectedKeys = [];
                        this.entity.selectedKeys.push(node.id);
                        node.path.forEach(d => { this.entity.expandedKeys.push(d) });
                    }
                    else {
                        this.showMessage(UserMessages.TerritoryListSearchNoOccurrences);
                    }
                }
            }
            this.isLoading = false;
        }
        else {
            this.showMessage(UserMessages.TerritoryListSearchMandat);
        }
    }

    private getNodesBySearchCriteria(item) {
        if (this.ValidateNodeForSearch(item)) {
            var node = new NodeDetail();
            node.id = item.nodeId;
            node.path = item.nodeFullPath;
            this.localSearchContext.nodes.push(node);
        }
        if (item.childNodes && item.childNodes.length > 0) {
            for (var i = 0; i < item.childNodes.length; i++) {
                this.getNodesBySearchCriteria(item.childNodes[i])
            }
        }
        return;
    }

    private ValidateNodeForSearch(node: any): boolean {
        var recFound = false;
        if (this.localvariables.selectedTerritoryTypeValue.trim() != "" && node.territoryTypeCode) {
            recFound = node.territoryTypeCode.trim().toUpperCase() == this.localvariables.selectedTerritoryTypeValue.trim().toUpperCase() ? true : false;
        }

        if (this.localvariables.territoryCode.trim() != "" && node.territoryId) {
            recFound = node.territoryId.toUpperCase().search(this.localvariables.territoryCode.toUpperCase()) > -1 ? true : recFound;
        }

        if (this.localvariables.territoryName.trim() != "" && node.nodeDescription) {
            recFound = node.nodeDescription.toUpperCase().search(this.localvariables.territoryName.toUpperCase()) > -1 ? true : recFound;
        }

        if (this.localvariables.selectedTerritoryLanguageTypeValue != "" && node.languageCode) {
            recFound = node.languageCode.trim().toUpperCase() == this.localvariables.selectedTerritoryLanguageTypeValue ? true : recFound;
        }
        return recFound;
    }

    private onClickReset() {
        this.localvariables = new LocalVariables();
        this.localSearchContext = new LocalSearchContext();

        this.localvariables.selectedTerritoryLanguageTypeData = "ALL";
        this.localvariables.selectedTerritoryLanguageTypeValue = this.getItemValueFromContainer(this.territoryTypeData, this.localvariables.selectedTerritoryLanguageTypeData);

        this.localvariables.selectedTerritoryTypeData = "ALL";
        this.localvariables.selectedTerritoryTypeValue = this.getItemValueFromContainer(this.territoryTypeData, this.localvariables.selectedTerritoryTypeData);

        this.entity.expandedKeys = [];
        this.entity.selectedKeys = [];
        this.entity.expandAllNodes = false;

    }

    public fillTerritoryGroupTypeList() {
        this.getTerritoryGroupTypeList();
    }

    public reloadTerritoryTypes(territoryCode: string) {
        if (territoryCode)
            this.localvariables.selectedTerritoryGroupData = this.autoDataSource.territoryGroupTypeData.find(e => e.itemValue.trim() == territoryCode.trim()).itemData;
        this.onTerritoryGroupChange(territoryCode);
    }

    public setRowHiglightForTC() {
        this.setTreeScrollPosition();
    }

    private getAllNodeIdToExpand(node) {
        this.entity.expandedKeys.push(node.nodeId);
        if (node.childNodes)
            node.childNodes.forEach((d) => {
                this.entity.expandedKeys.push(d.nodeId);
                this.getAllNodeIdToExpand(d);
            });
    }

    private onClickExpandTree(status) {
        this.entity.expandAllNodes = status;
        this.entity.expandedKeys = [];
        if (this.entity.expandAllNodes) {
            this.entity.treeNodes.forEach((d) => {
                this.getAllNodeIdToExpand(d);
            });
        }
    }

    private onTreeNodeSelect(e) {
        this.entity.selectedKeys = [];
        this.entity.selectedKeys.push(e.dataItem.nodeId);
        this.currentNode = e.dataItem;
        if (this.mode != "Mass Move")
            this.onTreeNodeClick.emit(e);
    }

    public handelOncheckedKeysChange(e) {
        this.entity.checkedNodes = e;
        this.onMassMoveTreeNodeChecked.emit(e);
    }

    public onGridRowSelect(e) {
        this.selectedRow = e;
        this.onIdentifyNewGridRowSelect.emit(this.selectedRow);
    }

    GridModel = [{ field: 'territoryTypeCode', title: 'Type', width: 30, filterable: true, },
    { field: 'nodeId', title: 'New Code', width: 50, filterable: true, },
    { field: 'nodeDescription', title: 'Description', width: 80, filterable: true, },
    { field: 'rootTerritoryCode', title: 'Parent Description', width: 80, filterable: true, }];

}

class Entity {
    selectAll: boolean = false;
    expandAllNodes: boolean = false;
    expandedKeys: any[] = [];
    selectedKeys: any[] = [];
    checkedNodes: any[] = [];
    treeNodes: any[];
    selection: SelectableSettings = { mode: 'single' };
    rootTerritory: string;
    territoryName: string;
    selectedToRegionId: string;
    selectedToRegionData: string;
}


class LocalVariables {
    selectedTerritoryLanguageTypeData: string = "";
    selectedTerritoryLanguageTypeValue: string = "";
    selectedTerritoryTypeData: string = "";
    selectedTerritoryTypeValue: string = "";
    selectedTerritoryGroupData: string;
    selectedTerritoryGroupValue: string;
    parentNode: string;
    currentNode: string;
    territoryCode: string = "";
    territoryName: string = "";
}

class LocalSearchContext {
    selectedTerritoryLanguageTypeValue: string = "";
    selectedTerritoryTypeValue: string = "";
    territoryCode: string = "";
    territoryName: string = "";
    currentNodeIndex: number;
    nodes: Array<NodeDetail> = [];
}

class NodeDetail {
    id: string = "";
    path: Array<string> = [];
}

class AutoDataSource {
    territoryGroupTypeData: Array<ItemDataWithSort>;
    toRegionData: Array<ItemData>;
}