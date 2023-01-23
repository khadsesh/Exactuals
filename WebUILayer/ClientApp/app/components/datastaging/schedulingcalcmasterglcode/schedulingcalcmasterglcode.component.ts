import { Component, ViewContainerRef, ViewChild } from '@angular/core';
import { Router } from '@angular/router';
import { BaseComponent, ItemData } from '../../common/base.component';
import { ParisDBService, AuthenticationService, AutocompleteService } from '../../../../providers/providers.component';
import { DialogService } from '@progress/kendo-angular-dialog';
import { ToastsManager, ToastOptions } from 'ng2-toastr/ng2-toastr';
import { GlobalSettings } from '../../../config/global-settings';
import { ToasterType, UserMessages, ApiActionName, ActionFlags, ModuleId, SearchOtherItem, DefaultSelections } from '../../common/constants';
import { TreeModule, TREE_ACTIONS, KEYS, IActionMapping, ITreeOptions, ITreeState } from 'angular-tree-component';
import { GLItemCodeSearchComponent } from "../../flyoffsearch/glitemcodesearch.component";

@Component({
    selector: 'schedulingcalcmasterglcode',
    templateUrl: './schedulingcalcmasterglcode.component.html',
    host: { '(window:resize)': 'onWindowResize($event)' }
})

export class SchedulingCalcMasterGLCodeComponent extends BaseComponent {
    private sourceCodeAutoDataList: Array<ItemData>;
    private isOpenedSearch: boolean = false;
    private localVariables: LocalVariables;
    private glSelectedRow: any;
    private options: any;
    private isTreeOpenedSearch: boolean = false;
    private treeState: ITreeState;
    private readonly defaultGLIndicator: number = 1;
    @ViewChild(GLItemCodeSearchComponent) glItemCodeSearch: GLItemCodeSearchComponent;

    constructor(public _router: Router, public aservice: AuthenticationService, public _message: DialogService, public toastr: ToastsManager, public vcr: ViewContainerRef, public toastrOptions: ToastOptions, private globalSettings: GlobalSettings, public service: ParisDBService, private autoservice: AutocompleteService) {
        super(_router, aservice, _message, toastr, vcr, toastrOptions, service);
        this.isLoading = true;
        this.getCalcMasterSourceTypeList();
        this.entity = new Entity();
        this.localVariables = new LocalVariables();
        this.options = {
            displayField: 'itemDescription',
            isExpandedField: 'expanded',
            idField: 'childKey',
            childrenField: 'childItem',
            actionMapping: {
                mouse: {
                    dblClick: (tree, node, $event) => {
                    },
                    click: (tree, node, $event) => {
                        this.localVariables.isTreeNodeSelected = true;
                        this.localVariables.tempGLItemCode = node.data.key1;
                        this.treeState = {
                            activeNodeIds: node.id,
                            expandedNodeIds: this.SetTreeNodeAsActive(node.path),
                            focusedNodeId: node.id,
                            hiddenNodeIds: {}
                        }
                    }
                }
            },
            nodeHeight: 23
        }
    }

    ngOnInit() {
        this.setWindowAccessId(this.globalSettings);
        this.SetSpliterHeight(window.innerHeight);
    }

    ngDoCheck() {
        this.config.height = this.setGridViewHeight(50);
    }

    private gridSearch() {
        this.getGridData(this.entity);
    }

    private getCalcMasterSourceTypeList() {
        this.autoservice.GetListItemData({}, ApiActionName.GetCalcMasterR2MSourceList).subscribe(result => {
            this.isLoading = false;
            this.sourceCodeAutoDataList = result.json();
            if (this.globalSettings.dataStagingUserSelection.SourceCode) {
                if ((this.sourceCodeAutoDataList ? this.sourceCodeAutoDataList.findIndex(i => i.itemValue == this.globalSettings.dataStagingUserSelection.SourceCode) : -1) >= 0)
                    this.localVariables.selectedSourceData = this.globalSettings.dataStagingUserSelection.SourceCode;

            }
            else
                this.localVariables.selectedSourceData = this.getItemDataFromContainer(this.sourceCodeAutoDataList, DefaultSelections.DataStagingSelectedSource);
            this.entity.source = this.localVariables.selectedSourceData;
            this.gridSearch();
            this.getGLItemCode();
        }, errData => { this.isLoading = false; });
    }

    private onSourceCodeAutoDataChange(value) {
        this.entity.source = this.globalSettings.dataStagingUserSelection.SourceCode = this.localVariables.selectedSourceData = value;
        this.mode = null;
        this.gridSearch();
        this.getGLItemCode();
    }

    private getGLItemCode() {
        this.isLoading = true;
        this.service.GetData(this.entity, this.controllerName, ApiActionName.GetSchedulingCalcMasterGLCodeItemCode).subscribe(result => {
            this.isLoading = false;
            if (result.json().message.status)
                this.localVariables.glItemCode = result.json().entity ? result.json().entity.glItemCode : '';
            else
                this.showToastrMessage(result.json().message.lastUserMessage, '', ToasterType.Info);
            this.getInputfocusElem();
        }, errData => { this.isLoading = false });
    }

    private ondblClickGLItem(e) {
        this.glSelectedRow = e.dataItem;
        if (this.localVariables.glSearchDetail == SearchOtherItem.GLSearchModuleTypeAdmin) {
            this.glCodeSearchSelect();
        }
    }

    private onSelectClickGLItem(e) {
        this.glSelectedRow = e.dataItem;
    }

    private glCodeSearchSelect() {
        if (this.glItemCodeSearch.isChildComponentRowSelected) {
            this.isLoading = true;
            if (this.localVariables.glSearchDetail == SearchOtherItem.GLSearchModuleTypeDatastaging && this.glSelectedRow) {
                this.entity = this.glSelectedRow;
                this.entity.reverseSignAdd = Number(this.entity.reverseSignAdd);
                this.entity.reverseSign = this.entity.reverseSignAdd;
                this.entity.Flag = ActionFlags.Add;
                this.entity.source = this.localVariables.selectedSourceData;
                this.onClickSave();
            }
            else if (this.localVariables.glSearchDetail == SearchOtherItem.GLSearchModuleTypeAdmin && this.glSelectedRow) {
                this.glCodeTreeSearchSelect(this.glSelectedRow.rootItem, this.glSelectedRow.itemCode);
            }
            this.closeSearch();
        }
        else
            this.showMessage(UserMessages.okselectRecord);
    }

    public postonSelectGridRow(e) {
        this.processGridSelect(e);
    }

    public postSelectedRecord() {
        if (!this.entity) {
            this.entity = new Entity();
            this.entity.itemCode = this.localVariables.itemCode;
            this.localVariables.itemCode = '';
        }
    }

    public postonDoubleClickGridRow(e) {
        this.processGridSelect(e);
    }

    private processGridSelect(e) {
        this.isLoading = true;
        this.entity.Flag = ActionFlags.Update;
        this.entity.itemCode = this.localVariables.itemCode = e.dataItem.glItemCode;
        this.entity.moduleType = this.defaultGLIndicator;
        this.entity.glind = ModuleId.Admin;
        this.getGridSelectedRecord(this.entity);
    }

    private openGLCodeTreeSearch() {
        this.localVariables.isTreeNodeSelected = false;
        this.isOpenedSearch = true;
        this.localVariables.glSearchDetail = SearchOtherItem.GLSearchModuleTypeAdmin;
    }

    private closeTreeSearch() {
        this.isTreeOpenedSearch = false;
    }

    private closeSearch() {
        this.glSelectedRow = null;
        this.isOpenedSearch = false;
        if (this.localVariables.glSearchDetail == SearchOtherItem.GLSearchModuleTypeDatastaging) {
            this.setTogglePanel(true, false, false);
            this.ChangePanSizeToMax();
        }
    }

    private onClickAdd() {
        this.entity.source = this.localVariables.selectedSourceData;
        this.localVariables.glSearchDetail = SearchOtherItem.GLSearchModuleTypeDatastaging;
        this.isOpenedSearch = true;
        this.selectedRow = null;
        this.highlightedRows = [];
    }

    private onClickUpdate() {
        this.entity.source = this.localVariables.selectedSourceData;
        this.onClickUpdateRecord();
    }

    private onClickSaveGLItemCode() {
        this.isLoading = true;
        this.entity.Flag = ActionFlags.Update;
        this.entity.glItemCode = this.localVariables.glItemCode;
        this.postInsertUpdateGLItemCode();
    }

    private onClickSave() {
        this.entity.reverseSign = Number(this.entity.reverseSign);
        this.onClickSaveRecord(this.entity);
    }

    public postInsertUpdateGrid() {
        this.gridSearch();
    }

    private onClickDelete() {
        this.onClickDeleteRecord();
    }

    public postonDeleteGridRow() {
        this.entity.source = this.localVariables.selectedSourceData;
        this.gridSearch();
    }

    private postInsertUpdateGLItemCode() {
        this.service.PostData(this.entity, this.controllerName, ApiActionName.PostSaveOutputGLCode).subscribe(result => {
            this.message = result.json();
            this.isLoading = false;
            if (this.message.status) {
                this.showToastrMessage(this.message.lastUserMessage, '', ToasterType.Success);
                this.getGLItemCode();
            }
            else {
                this.isLoading = false;
                this.showMessage(this.message.lastUserMessage, UserMessages.showMessageTitle, this.message.userMessages);
            }
        }, errData => { this.isLoading = false; });
    }

    private closeChild() {
        this.close();
        if (this.selectedRow)
            this.onSelectGridRow(this.selectedRow);
    }

    private glCodeTreeSearchSelect(itemCode, glItemCode) {
        this.getTreeData({ ItemCode: itemCode, GLItemCode: glItemCode }, 'CodesGLItem');
    }

    public postLoadTreeData(searchContext: any) {
        this.expandTillNode(searchContext.GLItemCode);
        this.isTreeOpenedSearch = true;
    }

    private expandTillNode(itemCode) {
        if (itemCode) {
            var node: NodeDetail = new NodeDetail();
            node.id = itemCode.trim();
            var data = this.getNodeFullPath(this.nodes[0], itemCode.trim());
            if (data.nodeFullPath) {
                node.path = data.nodeFullPath;
                var temp: any;
                temp = node;
                this.treeState = {
                    activeNodeIds: temp.id,
                    expandedNodeIds: this.SetTreeNodeAsActive(temp.path),
                    focusedNodeId: temp.id,
                    hiddenNodeIds: {}
                }
            }
        }
    }

    private getNodeFullPath(o, value) {
        if (o.childKey === value)
            return o;
        var result, p;
        for (var i = 0; i < o.childItem.length; i++) {
            result = this.getNodeFullPath(o.childItem[i], value);
            if (result)
                return result;
        }
        return result;
    }

    private glCodeTreeNodeSelect() {
        if (this.localVariables.isTreeNodeSelected) {
            this.localVariables.glItemCode = this.localVariables.tempGLItemCode;
            this.isTreeOpenedSearch = false;
            this.getInputfocusElem();
        }
        else
            this.showMessage(UserMessages.okselectRecord);
    }

    GridModel = [
        {
            field: 'glItemCode',
            title: 'GL Items',
            width: 100,
            filterable: true,
        },
        {
            field: 'reverseSign',
            title: 'Reverse Sign',
            width: 150,
            filterable: false,
            template: '<input type="checkbox" [checked]="dataItem.reverseSign" disabled />'
        },
    ];
}

class Entity {
    glItemCode: string;
    reverseSign: number;
    hvArCalcRulesGLId: number;
    source: string;
    Flag: number;
    itemCode: string;
    itemDescription: string;
    reverseSignAdd: number;
    glIND: number;
    moduleType: number;
}

class LocalVariables {
    selectedSourceData: string;
    glItemCode: string;
    glSearchDetail: string;
    tempGLItemCode: string;
    itemCode: string;
    isTreeNodeSelected: boolean = false;
}

class NodeDetail {
    id: string = "";
    path: Array<string> = [];
}