import { Component, Input, Output, AfterViewInit, EventEmitter, ViewEncapsulation, NgZone, ViewContainerRef, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { InputsModule } from '@progress/kendo-angular-inputs';
import { DropDownsModule } from '@progress/kendo-angular-dropdowns';
import { BaseComponent, ButtonPanelAccess, ItemData, ItemDataWithSort } from "./base.component";
import { Formats, ToasterType, UserMessages, ApiActionName, CodesGLItemConstants, GridSelectionMode, TerritaryTypeConstants, TerritoryGroupTypeConstants, TreeNode } from "./constants";
import { GroupDescriptor, process, State } from '@progress/kendo-data-query';
import { GridModule, GridComponent, GridDataResult, DataStateChangeEvent } from '@progress/kendo-angular-grid';
import { DialogModule, DialogService } from '@progress/kendo-angular-dialog';
import { ParisDBService, AuthenticationService, AutocompleteService, FlyOffSearchService } from '../../../providers/providers.component';
import { ToastsManager, ToastOptions } from 'ng2-toastr/ng2-toastr';
import { GlobalSettings } from "../../config/global-settings";
import { TreeModule, TREE_ACTIONS, KEYS, IActionMapping, ITreeOptions, ITreeState } from 'angular-tree-component';
import { TreeViewComponent } from "./treeview.component";

@Component({
    selector: 'territorycodes',
    template: require('./territorycodes.component.html'),
})
export class TerritoryCodesComponent extends BaseComponent {
    public nodes: any;
    public exportToExcelData: any;
    public mode: string = "";
    public localvariables: LocalVariables;
    public territoryTypeData: Array<ItemData>;
    public territoryLanguageTypeData: Array<ItemData>;
    public territoryGroupTypeData: Array<ItemDataWithSort> = [];
    private treeOptions: any;
    private treeNode: TreeNode
    public treeState: ITreeState;
    @Input('calledFromFlyOff') calledFromFlyOff;

    @Output('onTreeNodeClick')
    onTreeNodeClick = new EventEmitter<any>();

    @Output('onTerritoryTypeSelected')
    onTerritoryTypeSelected = new EventEmitter<any>();

    private localSearchContext: LocalSearchContext;
    @ViewChild(TreeViewComponent) treeViewComponent;

    constructor(public fservice: FlyOffSearchService, public AutoService: AutocompleteService, public aservice: AuthenticationService, public _router: Router, private zone: NgZone, _message: DialogService, public toastr: ToastsManager, vcr: ViewContainerRef, public toastrOptions: ToastOptions, public service: ParisDBService) {
        super(_router, aservice, _message, toastr, vcr, toastrOptions, service);
        this.isLoading = true;
        this.entity = new Entity();
        this.localvariables = new LocalVariables();
        this.localSearchContext = new LocalSearchContext();
        this.treeOptions = {
            displayField: 'shortName',
            isExpandedField: 'expanded',
            idField: 'territoryId',
            childrenField: 'childItem',
            actionMapping: {
                mouse: {
                    dblClick: (tree, node, $event) => {
                        if (node.hasChildren) TREE_ACTIONS.TOGGLE_EXPANDED(tree, node, $event);
                    },
                    click: (tree, node, $event) => {
                        if (this.nodes != null) {
                            this.treeNode = new TreeNode();
                            this.treeNode.currentNode = node.data.territoryId;
                            this.treeNode.parentNode = node.parent.data.territoryId;
                            this.treeNode.territoryCode = node.data.territoryId;
                            this.treeNode.territoryName = node.data.shortName;
                            this.treeNode.levelNumber = node.data.levelNo;
                            this.treeNode.territoryTypeCode = node.data.territoryTypeCode
                        }
                        this.treeState = {
                            activeNodeIds: node.id,
                            expandedNodeIds: this.SetTreeNodeAsActive(node.path),
                            focusedNodeId: node.id,
                            hiddenNodeIds: {}
                        }
                        this.onTreeNodeClick.emit(this.treeNode);
                    }
                }
            },
            nodeHeight: 23,
            allowDrag: (node) => {
                return false;
            },
            allowDrop: (node) => {
                return false;
            }
        }
    }

    ngOnInit() {
        this.setTogglePanel(true, false, false);
        if (this.calledFromFlyOff && this.calledFromFlyOff == "Residuals") {
            this.entity.calledFromFlyOff = "Residuals";
            this.entity.territoryId = "5";
        }
        this.fillAutoComplete();
    }

    private fillAutoComplete() {
        this.getTerritoryTypeList();
        this.getTerritoryLanguageTypeList();
        this.getTerritoryGroupTypeList();
    }

    private getTerritoryLanguageTypeList() {
        this.AutoService.GetListItemData({ itemValue: 0, itemData: TerritaryTypeConstants.Lang, sortOrder: 1 }, ApiActionName.GetTerritoryTypeLangList).subscribe(result => {
            this.territoryLanguageTypeData = result.json();
            this.localvariables.selectedTerritoryLanguageTypeData = "ALL";
            this.localvariables.selectedTerritoryLanguageTypeValue = this.getItemValueFromContainer(this.territoryLanguageTypeData, this.localvariables.selectedTerritoryLanguageTypeData);
        });
    }

    private getTerritoryTypeList() {
        this.AutoService.GetListItemData({ itemValue: 0, itemData: TerritaryTypeConstants.Type, sortOrder: 1 }, ApiActionName.GetTerritoryTypeLangList).subscribe(result => {
            this.territoryTypeData = result.json();
            this.localvariables.selectedTerritoryTypeData = "ALL";
            this.localvariables.selectedTerritoryTypeValue = this.getItemValueFromContainer(this.territoryTypeData, this.localvariables.selectedTerritoryTypeData);
        });
    }

    private getTerritoryGroupTypeList() {
        if (this.calledFromFlyOff == "Residuals") {
            this.fservice.SearchTerritoryCodes({ calledFromFlyOff: this.entity.calledFromFlyOff, territoryId: this.entity.territoryId, rootTerritory: "LISTALL" }).subscribe(result => {
                if (result.json().message.status) {
                    result.json().entityList.forEach((d) => {
                        this.territoryGroupTypeData.push({ itemValue: d.territoryCode, itemData: d.shortName, sort: null });
                        this.onTerritoryGroupChange(this.getFirstItemValueFromContainer(this.territoryGroupTypeData));
                    });
                }
                else
                    this.showToastrMessage(result.json().message.lastUserMessage, '', ToasterType.Info);
                this.isLoading = false;
            }, errData => { this.isLoading = false; });
        }
        else {
            this.AutoService.GetListItemData({ itemValue: 0, itemData: TerritoryGroupTypeConstants.LISTALL }, ApiActionName.GetTerritoryGroupList).subscribe(result => {
                this.territoryGroupTypeData = result.json();
                for (var i = 0; i < this.territoryGroupTypeData.length; i++)
                    this.territoryGroupTypeData[i].sort = this.territoryGroupTypeData[i].itemValue.toLowerCase() == "ww" ? 0 : 1;
                this.territoryGroupTypeData.sort(function (a, b) {
                    return a.sort - b.sort;
                }
                );
                this.isLoading = false;
            });
        }
    }

    private getTerritoryCodes() {
        this.isLoading = true;
        this.fservice.SearchTerritoryCodes(this.entity).subscribe(result => {
            if (result.json().message.status) {
                this.nodes = result.json().entityList[0].treeViewData;
                this.exportToExcelData = result.json().entityList[0].exportToExelData;
                if (this.territoryTypeData && this.territoryLanguageTypeData) {
                    for (var i = 0; i < this.exportToExcelData.length; i++) {
                        this.exportToExcelData[i].territoryTypeCode = this.getItemDataFromContainer(this.territoryTypeData, this.exportToExcelData[i].territoryTypeCode);
                        this.exportToExcelData[i].languageCode = this.getItemDataFromContainer(this.territoryLanguageTypeData, this.exportToExcelData[i].languageCode);
                    }
                }

                this.isLoading = false;
                this.setTogglePanel(true, false, false);
                this.ChangePanSizeToMax();
            }
            else {
                this.showToastrMessage(result.json().message.lastUserMessage, '', ToasterType.Info);
                this.isLoading = false;
            }
        },
            errData => { this.isLoading = false; });
    }

    private onTerritoryGroupChange(value: any) {
        if (this.treeViewComponent)
            this.treeViewComponent.expandTreeNodes = false;
        if (value != null) {
            this.entity.rootTerritory = this.localvariables.selectedTerritoryGroupValue = value;
            this.localvariables.selectedTerritoryGroupData = this.getItemDataFromContainer(this.territoryGroupTypeData, value);
            this.getTerritoryCodes();
            this.onTerritoryTypeSelected.emit(value);
        }
        else {
            this.nodes = null;
            this.onTerritoryTypeSelected.emit(value);
        }
        this.localvariables.selectedTerritoryLanguageTypeData = "ALL";
        this.localvariables.selectedTerritoryLanguageTypeValue = this.getItemValueFromContainer(this.territoryLanguageTypeData, this.localvariables.selectedTerritoryLanguageTypeData);
        this.localvariables.selectedTerritoryTypeData = "ALL";
        this.localvariables.selectedTerritoryTypeValue = this.getItemValueFromContainer(this.territoryTypeData, this.localvariables.selectedTerritoryTypeData);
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
        if (this.nodes) {
            this.isLoading = true;
            if (this.localvariables.territoryName.trim() == "" && this.localvariables.territoryCode.trim() == "" && this.localvariables.selectedTerritoryLanguageTypeValue == "" && this.localvariables.selectedTerritoryTypeValue == "") {
                this.showMessage(UserMessages.GenericSeachCriteria);
            }
            else {
                var node: any;
                if (this.localvariables.territoryName.trim() == this.localSearchContext.territoryName && this.localvariables.territoryCode.trim() == this.localSearchContext.territoryCode && this.localvariables.selectedTerritoryLanguageTypeValue.trim() == this.localSearchContext.selectedTerritoryLanguageTypeValue && this.localvariables.selectedTerritoryTypeValue.trim() == this.localSearchContext.selectedTerritoryTypeValue) {
                    if ((this.localSearchContext.currentNodeIndex + 1) >= this.localSearchContext.nodes.length)
                        this.showMessage(this.calledFromFlyOff == "Residuals" ? UserMessages.NoRecordFound : UserMessages.TerritoryListSearchNoMoreOccurrences);
                    else {
                        this.localSearchContext.currentNodeIndex++;
                        node = this.localSearchContext.nodes[this.localSearchContext.currentNodeIndex];
                        this.treeState = {
                            activeNodeIds: node.id,
                            expandedNodeIds: this.SetTreeNodeAsActive(node.path),
                            focusedNodeId: node.id,
                            hiddenNodeIds: {}
                        }
                    }
                }
                else {
                    this.localSearchContext.selectedTerritoryLanguageTypeValue = this.localvariables.selectedTerritoryLanguageTypeValue.trim();
                    this.localSearchContext.selectedTerritoryTypeValue = this.localvariables.selectedTerritoryTypeValue.trim();
                    this.localSearchContext.territoryCode = this.localvariables.territoryCode.trim();
                    this.localSearchContext.territoryName = this.localvariables.territoryName.trim();
                    this.localSearchContext.currentNodeIndex = -1;
                    this.localSearchContext.nodes = [];
                    this.getNodesBySearchCriteria(this.nodes[0]);
                    if (this.localSearchContext.nodes && this.localSearchContext.nodes.length > 0) {
                        this.localSearchContext.currentNodeIndex++;
                        node = this.localSearchContext.nodes[this.localSearchContext.currentNodeIndex];
                        this.treeState = {
                            activeNodeIds: node.id,
                            expandedNodeIds: this.SetTreeNodeAsActive(node.path),
                            focusedNodeId: node.id,
                            hiddenNodeIds: {}
                        }
                    }
                    else {
                        this.showMessage(this.calledFromFlyOff == "Residuals" ? UserMessages.NoRecordFound : UserMessages.TerritoryListSearchNoOccurrences);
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
            node.id = item.territoryId;
            node.path = item.nodeFullPath;
            this.localSearchContext.nodes.push(node);
        }
        if (item.childItem && item.childItem.length > 0) {
            for (var i = 0; i < item.childItem.length; i++) {
                this.getNodesBySearchCriteria(item.childItem[i])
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

        if (this.localvariables.territoryName.trim() != "" && node.territoryName) {
            recFound = node.territoryName.toUpperCase().search(this.localvariables.territoryName.toUpperCase()) > -1 ? true : recFound;
        }

        if (this.localvariables.selectedTerritoryLanguageTypeValue.trim() != "" && node.languageCode) {
            recFound = node.languageCode.trim().toUpperCase() == this.localvariables.selectedTerritoryLanguageTypeValue.trim().toUpperCase() ? true : recFound;
        }
        return recFound;
    }

    private onClickReset() {
        this.localvariables.territoryCode = this.localvariables.territoryName = "";
        this.localvariables.selectedTerritoryLanguageTypeData = "ALL";
        this.localvariables.selectedTerritoryLanguageTypeValue = this.getItemValueFromContainer(this.territoryLanguageTypeData, this.localvariables.selectedTerritoryLanguageTypeData);
        this.localvariables.selectedTerritoryTypeData = "ALL";
        this.localvariables.selectedTerritoryTypeValue = this.getItemValueFromContainer(this.territoryTypeData, this.localvariables.selectedTerritoryTypeData);
    }

    public fillTerritoryGroupTypeList() {
        this.getTerritoryGroupTypeList();
    }

    public reloadTerritoryTypes(territoryCode: string) {
        if (territoryCode)
            this.localvariables.selectedTerritoryGroupData = this.territoryGroupTypeData.find(e => e.itemValue.trim() == territoryCode.trim()).itemData;
        this.onTerritoryGroupChange(territoryCode);
    }

    public clearTree() {
        this.treeState = {
            activeNodeIds: null,
            expandedNodeIds: null,
            focusedNodeId: null,
            hiddenNodeIds: null
        }
    }

    public setRowHiglightForTC() {
        this.setTreeScrollPosition();
    }


}

class Entity {
    rootTerritory: string;
    territoryName: string;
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







