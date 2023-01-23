import { Component, ViewContainerRef, Router, Input, Output, EventEmitter } from '../../../angular.component';
import { DialogService, CheckableSettings, SelectableSettings } from '../../../kendo.component';
import { ParisDBService, AuthenticationService } from '../../../../../providers/providers.component';
import { GlobalSettings } from '../../../../config/global-settings';
import { ToastsManager, ToastOptions } from 'ng2-toastr/ng2-toastr';
import { UserMessages, ApiActionName } from '../../../common/constants';
import { BaseTreeComponent } from '../../../common/basetree.component';

@Component({
    selector: 'definition',
    templateUrl: './definition.component.html',
    host: { '(window:resize)': 'onWindowResize($event)' }
})
export class SetupProductDetailItemHierDefinitionComponent extends BaseTreeComponent {
    @Input('mode') mode;
    @Input('nodeId') nodeId;
    @Input('nodeId1') nodeId1;
    @Input('calledFrom') calledFrom;
    @Output('onSaveSuccess') onSaveSuccess = new EventEmitter<any>();
    @Output('onDeleteSuccess') onDeleteSuccess = new EventEmitter<any>();
    @Output("onclickCancel") onclickCancel = new EventEmitter<any>();
    @Input('kpScrollHeight') kpScrollHeight;
    @Input('productId') productId;

    private tempFlyOffData: any;
    public isOpenSearch: boolean = false;
    public mySelection: any = [];
    public checkableSetting: CheckableSettings = {
        checkChildren: false,
        checkParents: false,
        enabled: true,
        mode: 'multiple'
    }

    constructor(public _router: Router, public aservice: AuthenticationService, public _message: DialogService, public toastr: ToastsManager, public vcr: ViewContainerRef, public toastrOptions: ToastOptions, private globalSettings: GlobalSettings, public service: ParisDBService) {
        super(_router, aservice, _message, toastr, vcr, toastrOptions, service);
        this.isLoading = true;
        this.entity = new Entity();
        this.treeEntity = new TreeEntity();
        this.controllerName = "SetupProductDetailItemHierarchy";
        this.config.selectable.mode = 'multiple';
        this.config.selectable.checkboxOnly = true;
        this.treeconfig.checkByIdField = "nodeId1";
        this.config.height = 200;
    }

    ngOnInit() {
        this.setWindowAccessId(this.globalSettings);
        this.setEntity();
        if (this.mode != UserMessages.PageModeAdd) 
            this.getSelectedRecord();
        this.getGrid();
    }

    private getGrid() {
        this.service.SearchData({ productId: this.entity.productId, nodeParentDescription: this.entity.setupProductDetailItemHierDefinitionEntity.nodeParentDescription }, this.controllerName).subscribe(result => {
            if (result.json().message.status) 
                this.GridResult = result.json().entityList;
            else
                this.showMessage(result.json().message.lastUserMessage, UserMessages.showMessageTitle, result.json().message.userMessages);
            this.loadData();
            this.postLoadGridData();
            this.isLoading = false;
        }, errData => { this.disableSaveButton = true; this.isLoading = false });
    }

    private setEntity() {
        this.entity.nodeType = this.calledFrom;
        this.entity.nodeId1 = this.nodeId1;
        this.entity.productId = this.productId;
        var selectedItemHierarchyNode = JSON.parse(localStorage.getItem("selectedItemHierarchyNode"));
        if (selectedItemHierarchyNode) 
            this.entity.setupProductDetailItemHierDefinitionEntity.nodeParentDescription = selectedItemHierarchyNode.nodeParentDescription;
        this.entity.flag = this.mode == UserMessages.PageModeAdd ? this.ActionFlags.Add : this.ActionFlags.Update;
    }

    private getSelectedRecord() {
        this.isLoading = true;
        this.service.SearchDataForDetail({ nodeId1: this.entity.nodeId1, nodeType: this.entity.nodeType }, this.controllerName).subscribe(result => {
            if (result.json().message.status) {
                this.entity.setupProductDetailItemHierDefinitionEntity = result.json().entity.setupProductDetailItemHierDefinitionEntity;
                this.entity.setupProductDetailItemHierDefinitionEntity.distPercentage = this.entity.setupProductDetailItemHierDefinitionEntity.distPercentage == null ? this.entity.setupProductDetailItemHierDefinitionEntity.distPercentage : Math.round(this.entity.setupProductDetailItemHierDefinitionEntity.distPercentage * 100);
                this.entity.setupProductDetailItemHierDefinitionEntity.distPercentageFormatted = this.entity.setupProductDetailItemHierDefinitionEntity.distPercentage + " % ";
                this.setEntity();
            }
            else
                this.showMessage(result.json().message.lastUserMessage, UserMessages.showMessageTitle, result.json().message.userMessages);
            this.isLoading = false;
        },
            function (error) { this.isLoading = false; });
    }

    public postLoadGridData() {
        this.mySelection = [];
        this.mySelection = this.GridResult.filter(o => o.selection == 1);
        this.onMultiselect(this.mySelection);
    }

    public onMultiselect(SelectItems) {
        this.mySelection = SelectItems;
        let multiProductValue: string = '';
        let multiProductData: any = [];
        if (SelectItems.length > 0) {
            SelectItems.forEach(d => {
                multiProductData.push({ productStr: d.productId });
                multiProductValue = multiProductValue + <string>d.productItemId + "|";
            });
            multiProductValue == '' ? null : multiProductValue;
        }
        this.entity.setupProductDetailItemHierDefinitionEntity.definitionStr = multiProductValue;
    }

    public openFlyoffSearch() {
        this.isOpenSearch = true;
    }

    public closeSearch() {
        setTimeout(() => { this.setFocusAfterValidation('glItemCode', 'HTML') });
        this.isOpenSearch = false;
        this.tempFlyOffData = null;
    }

    public onClickflyoff(e) {
        this.tempFlyOffData = e;
    }

    public ondblClickflyoff(e) {
        this.entity.setupProductDetailItemHierDefinitionEntity.itemCode = e.dataItem.itemCode;
        this.getInputfocusElem();
        this.closeSearch();
        this.getTree();
        this.getGrid();
    }

    public onFlyOffOk() {
        if (!this.tempFlyOffData) {
            this.showMessage(UserMessages.okselectRecord);
            return;
        }
        this.ondblClickflyoff(this.tempFlyOffData);
    }

    public postClearFlyOffSearch(source) {
        this.entity.setupProductDetailItemHierDefinitionEntity.itemCode = null;
        this.treeEntity = new TreeEntity();
    }

    private getTree() {
        this.searchModel = JSON.parse(localStorage.getItem(this.localStorageSelectedNodeName));
        this.isLoading = true;
        this.service.SearchTreeData({ "itemCode": this.entity.setupProductDetailItemHierDefinitionEntity.itemCode }, "SetupProductDetailItemHierDefinitionTree").subscribe(results => {
            if (!this.searchModel)
                this.searchModel = { contractNumber: '', myIndex: 0 };
            this.bindTree(results);
            this.isLoading = false;
        }, errData => { this.isLoading = false });
    }

    public onCheckedKeysChange(e) {
        this.entity.checkedNodes = e;
    }

    public onClickSelectAll(status) {
        this.treeEntity.selectAll = status;
        this.treeEntity.checkedNodes = this.entity.checkedNodes = this.treeEntity.selectedKeys = [];
        if (this.treeEntity.selectAll)
            this.selectAllTreeNodes(this.treeEntity.treeNodes);
    }

    private selectAllTreeNodes(nodes) {
        nodes.forEach((d) => {
            if (!this.entity.checkedNodes.find(i => i == d.nodeId1))
                this.entity.checkedNodes.push(d.nodeId1);
            if (d.childNodes)
                this.selectAllTreeNodes(d.childNodes);
        });
    }

    public onClickSave() {
        if (this.entity.checkedNodes.length != 0) {
            let checkedItemList = [];
            this.entity.checkedNodes.forEach(d => { checkedItemList.push("GL." + d); });
            this.entity.setupProductDetailItemHierDefinitionEntity.definitionStr = this.entity.setupProductDetailItemHierDefinitionEntity.definitionStr + checkedItemList.join("|") + '|';
        }
        if (this.mode != UserMessages.PageModeEdit && this.mySelection.length == 0 && this.entity.setupProductDetailItemHierDefinitionEntity.definitionStr == "") {
            this.showMessage("Please select atleast an item code from the list").subscribe(result => {
                this.setFocusAfterValidation("glItemCode", "HTML");
            });
            return false;
        }
        this.isLoading = true;
        this.service.InsertUpdateData(this.entity, this.controllerName).subscribe(result => {
            this.message = result.json();
            if (this.message.status) {
                this.message.primaryKey = this.nodeId;
                this.onSaveSuccess.emit(this.message);
            }
            else
                this.showMessage(this.message.lastUserMessage, UserMessages.showMessageTitle, this.message.userMessages);
            this.disableSaveButton = false;
            this.isLoading = false;
        }, function (error) { this.isLoading = false; this.disableSaveButton = false; });
    }

    public onClickDelete() {
        if (this.mode == UserMessages.PageModeDelete)
            this.showConfirmation('Do you want to delete the selected Definition?').subscribe(result => {
                this.confirmResult = result;
                if (this.confirmResult.value) {
                    this.isLoading = true;
                    this.service.DeleteByEntity(this.entity, this.controllerName).subscribe(result => {
                        this.message = result.json();
                        this.onDeleteSuccess.emit(this.message);
                        this.isLoading = false;
                    },
                        function (error) { this.isLoading = false; });
                }
            });
        else
            this.closeChild();
        this.isLoading = false;
    }

    public closeChild() {
        this.onclickCancel.emit();
    }

    GridModel = [{ field: 'itemCodeList', title: 'Item Code', width: 250, filterable: true },
    { field: 'itemDescription', title: 'Item Description', width: 250, filterable: true }];
}

class Entity {
    checkedNodes: any = [];
    setupProductDetailItemHierDefinitionEntity: SetupProductDetailItemHierDefinitionEntity = new SetupProductDetailItemHierDefinitionEntity();
}

class SetupProductDetailItemHierDefinitionEntity {
    itemTypeIndicator: number = 1;
    distPercentage: number = 100;
}

class TreeEntity {
    expandAllNodes: boolean = false;
    expandedKeys: any[] = [];
    selectedKeys: any[] = [];
    treeNodes: any[];
    selection: SelectableSettings = { mode: 'multiple' };
}