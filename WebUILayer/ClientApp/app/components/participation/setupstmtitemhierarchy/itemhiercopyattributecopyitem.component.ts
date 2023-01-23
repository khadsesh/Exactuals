import { Component, ViewContainerRef, AfterViewInit, Input, Output, EventEmitter, Router, ViewEncapsulation, Renderer2, ViewChild, ElementRef } from '../../angular.component';
import { BaseComponent } from '../../common/base.component';
import { ParisDBService, AuthenticationService, AutocompleteService } from '../../../../providers/providers.component';
import { DialogService, GridDataResult, State, DataStateChangeEvent, process } from "../../kendo.component";
import { ToastsManager, ToastOptions } from 'ng2-toastr/ng2-toastr';
import { ToasterType, UserMessages, ApiActionName, GridSelectionMode } from '../../common/constants';
import { RowClassArgs } from "@progress/kendo-angular-grid/dist/es/rendering/common/row-class";

@Component({
    selector: 'setupstmtItemHier-copyitemcopyattributes',
    templateUrl: './itemhiercopyattributecopyitem.component.html',
    host: { '(window:resize)': 'onWindowResize($event)' }
})

export class SetupStmtItemHierCopyItemCopyAttributesComponent extends BaseComponent {
    @Input('mode') mode;
    @Input('stmtId') stmtId: any;
    @Input('versionId') versionId;

    @Input('calledFrom') calledFrom: any;
    @Input('itemCode') itemCode: any;
    @Input('itemCopyIndictor') itemCopyIndictor: any;
    private selectedGridRows: Object[] = [];

    private customGridResult: any[];
    private customGridData: GridDataResult;
    private customGridState: State = { skip: this.state.skip, take: this.state.take };
    public highlightedRowsCustom: any[] = [];
    @ViewChild('topResultCtrlFlyof') topResultCtrlFlyofElementView: ElementRef;
    @ViewChild('itemProp') itemPropElementView: ElementRef;

    @Output('onSaveSuccess') onSaveSuccess = new EventEmitter<any>();
    @Output('onclickCancel') onclickCancel = new EventEmitter<any>();
    public contractDataMySelection: Object[] = [];
    public contractDataConfig: any;
    private contractDataGridResult: any[];
    private contractDataGridData: GridDataResult;
    private contractDataGridState: State = { skip: this.state.skip, take: this.state.take };

    constructor(public router: Router, public aservice: AuthenticationService, public _message: DialogService, public toastr: ToastsManager, public vcr: ViewContainerRef, public toastrOptions: ToastOptions, public service: ParisDBService, private autoservice: AutocompleteService, private renderer: Renderer2) {
        super(router, aservice, _message, toastr, vcr, toastrOptions, service);
        this.entity = new Entity();
        this.selectedGridRows = [];
        this.controllerName = 'SetupStmtItemHierarchy';
        this.customGridConfig = this.cloneGridConfig();
        this.customGridConfig.rowCallback = this.changeGridRowColor;
        this.config.selectable.mode = GridSelectionMode.Multiple.mode;
        this.config.selectable.checkboxOnly = false;
        this.contractDataConfig = this.cloneGridConfig();
        this.contractDataConfig.selectable.mode = 'multiple';
        this.contractDataConfig.selectable.checkboxOnly = false;
        this.contractDataConfig.sortable = false;
    }

    ngOnInit() {
        this.entity.statementId = this.stmtId;
        this.entity.nodeType = this.mode.replace(' ', '');
        this.fillAutocomplete();
    }

    onWindowResize(e) {
        this.resizeFlyOffSearch(30);
    }

    public resizeFlyOffSearch(extraPadd) {
        if (this.topResultCtrlFlyofElementView != undefined) {
            const prntH = this.renderer.parentNode(this.topResultCtrlFlyofElementView.nativeElement);
            setTimeout(() => {
                if (this.contractDataGridData) {
                    this.contractDataConfig.height = prntH.offsetHeight - (extraPadd + 80 + this.itemPropElementView.nativeElement.offsetHeight);   
                }
                if (this.gridData) {
                    this.contractDataConfig.height = 150;
                    this.config.height = (prntH.offsetHeight - (this.topResultCtrlFlyofElementView.nativeElement.offsetHeight + extraPadd));
                }
                if (this.customGridData) {
                    this.customGridConfig.height = (prntH.offsetHeight - (this.topResultCtrlFlyofElementView.nativeElement.offsetHeight + extraPadd));
                }
            }, 100);
        }
    }

    private fillAutocomplete() {
        this.isLoading = true;
        this.autoservice.GetListItemData({ ItemValue: this.stmtId }, ApiActionName.GetStmtItemUpdateContractList).subscribe(result => {
            this.contractDataGridResult = result.json();
            this.contractDataGridResult = this.contractDataGridResult.map((i, index) => { i.myIndex = index + 1; return i; });
            this.contractDataGridData = this.loadDataCustom(this.contractDataGridResult);
            this.autoResizeDataContainers();
            this.contractDataGridResult.forEach(d => {
                if (this.entity.selectedContractlst != "")
                    this.entity.selectedContractlst = this.entity.selectedContractlst + "~" + d.itemValue;
                else
                    this.entity.selectedContractlst = d.itemValue;
            });
            this.contractDataMySelection = this.contractDataGridResult;
            this.isLoading = false;
        }, errData => { this.isLoading = false });
    }

    private onContractClearClicked() {
        this.contractDataMySelection = [];
        this.entity.selectedContractlst = null;
        this.gridData = null;
        this.GridResult = null;
        this.selectedGridRows = null;
        if (this.calledFrom == 'item_hier') {
            this.entity.copyItem.copyInclexclIndicator = false;
            this.entity.copyItem.copyMinMaxIndicator = false;
            this.entity.copyItem.copyExpressionIndicator = false;
        }
    }

    private onContractOkClicked() {
        this.isLoading = true;
        this.gridData = null;
        this.GridResult = null;
        this.service.SearchDataForDetail({ nodeType: this.entity.nodeType, statementId: this.stmtId, nodeId: this.entity.selectedContractlst }, this.controllerName).subscribe(result => {
            if (result.json().message.status) {
                this.GridResult = result.json().entity.itemHierCopyItemEntity;
                this.selectedGridRows = this.GridResult;
                this.loadData();
                this.autoResizeDataContainers();
            }
            else {
                this.showMessage(result.json().message.lastUserMessage, UserMessages.showMessageTitle, result.json().message.userMessages);
                this.loadData();
            }
            this.isLoading = false;
        }, errData => { this.isLoading = false });
    }

    private onMultiSelectGrid(dataItem) {
        this.selectedGridRows = dataItem;
    }

    private dataStateChangeCustom(state: DataStateChangeEvent): void {
        this.customGridState = state;
        this.customGridData = process(this.customGridResult, this.customGridState);
    }

    private resetFilterCustom(): void {
        this.customGridState.filter = undefined;
        this.customGridData = { data: this.customGridResult, total: this.customGridResult.length };
    }

    private onClickSave() {
        this.isLoading = true;
        let stmtIdDescription = "";

        this.selectedGridRows.forEach((d) => { stmtIdDescription = (stmtIdDescription != "" ? stmtIdDescription + "~" : "") + (d as Entity).statementId; });
        if (this.calledFrom == "stmt_hier") {
            this.entity.copyItem.copyInclexclIndicator = true;
            this.entity.copyItem.copyMinMaxIndicator = false;
            this.entity.copyItem.copyExpressionIndicator = false;
            this.entity.copyItem.copyEventIndicator = false;
            this.entity.copyItem.copyAdjIndicator = false;
        }
        this.service.InsertUpdateData({
            Flag: this.ActionFlags.Update, nodeType: this.entity.nodeType, statementId: this.stmtId, versionId: this.versionId
            , ItemHierCopyItemEntity: [{
                statementDescription: stmtIdDescription, copyEventIndicator: this.entity.copyItem.copyEventIndicator, copyInclexclIndicator: this.entity.copyItem.copyInclexclIndicator,
                copyMinMaxIndicator: this.entity.copyItem.copyMinMaxIndicator, copyAdjIndicator: this.entity.copyItem.copyAdjIndicator, copyExpressionIndicator: this.entity.copyItem.copyExpressionIndicator,
            }]
        }, this.controllerName).subscribe(result => {
            this.message = result.json();
            if (this.message.status) {
                this.customGridResult = this.message.outParam;
                this.customGridData = { data: this.customGridResult, total: this.customGridResult.length };
                this.autoResizeDataContainers();
                this.isLoading = false;
            }
            else {
                this.showMessage(this.message.lastUserMessage, UserMessages.showMessageTitle, this.message.userMessages);
                this.disableSaveButton = false;
            }
            this.isLoading = false;
        }, function (error) { this.isLoading = false; });
    }

    private onClickCopyItem() {
        this.isLoading = true;
        let stmtIdDescription = "";
        this.selectedGridRows.forEach((d) => { stmtIdDescription = (stmtIdDescription != "" ? stmtIdDescription + "~" : "") + (d as Entity).statementId; });
        if (this.calledFrom == "stmt_hier") {
            this.entity.copyItem.copyInclexclIndicator = true;
            this.entity.copyItem.copyMinMaxIndicator = false;
            this.entity.copyItem.copyExpressionIndicator = false;
            this.entity.copyItem.copyEventIndicator = false;
            this.entity.copyItem.copyAdjIndicator = false;
        }
        this.service.InsertUpdateData({
            Flag: this.ActionFlags.Update, nodeType: "CopyItemUpdate", statementId: this.stmtId, versionId: this.versionId
            , ItemHierCopyItemEntity: [{
                statementDescription: stmtIdDescription, copyEventIndicator: this.entity.copyItem.copyEventIndicator, copyInclexclIndicator: this.entity.copyItem.copyInclexclIndicator,
                copyMinMaxIndicator: this.entity.copyItem.copyMinMaxIndicator, copyAdjIndicator: this.entity.copyItem.copyAdjIndicator, copyExpressionIndicator: this.entity.copyItem.copyExpressionIndicator,
            }]
        }, this.controllerName).subscribe(result => {
            this.message = result.json();
            if (this.message.status) {
                this.message.primaryKey = "SuccessCopyIncExcl";
                this.onSaveSuccess.emit(this.message);
            }
            else {
                this.showMessage(this.message.lastUserMessage, UserMessages.showMessageTitle, this.message.userMessages);
                this.disableSaveButton = false;
            }
            this.isLoading = false;
        }, function (error) { this.isLoading = false; });
    }

    private closeChild() {
        this.onclickCancel.emit();
    }

    private changeGridRowColor(context: RowClassArgs) {
        return {
            red: context.dataItem.errorIndicatorDescr == 'Y'
        };
    }

    public onMultiselectContractData(SelectItems) {
        this.contractDataMySelection = SelectItems;
        this.entity.selectedContractlst = '';
        this.contractDataMySelection.forEach((d) => {
            this.entity.selectedContractlst = this.entity.selectedContractlst + d['itemValue'] + "~";
        });
        this.entity.selectedContractlst = this.entity.selectedContractlst.replace(/~\s*$/, '');
    }

    gridModel = [{ field: 'obligationNumber', title: 'Obligation Number', width: 100, filterable: true },
    { field: 'stackholderName', title: 'Participant', width: 80, filterable: true },
    { field: 'statementDescription', title: 'Statement Description', width: 80, filterable: true }
    ];

    customGridModel = [{ field: 'statementDescription', title: 'Statement', width: 80, filterable: true },
    { field: 'itemDescription', title: 'Item Description', width: 100, filterable: true },
    { field: 'comments', title: 'Comments', width: 80, filterable: true }
    ];

    ContractDataGridModel = [{ field: 'itemData', title: 'Contract(s)', width: 200, filterable: true }];
}

class Entity {
    statementId: number;
    selectedContracts: any = [];
    selectedContractlst: any = "";
    nodeType: string = "";
    selectedItemCode: string;
    copyItem: CopyItem = new CopyItem();
}

class CopyItem {
    copyInclexclIndicator: boolean = true;
    copyMinMaxIndicator: boolean = true;
    copyExpressionIndicator: boolean = true;
    copyEventIndicator: boolean = false;
    copyAdjIndicator: boolean = false;
}