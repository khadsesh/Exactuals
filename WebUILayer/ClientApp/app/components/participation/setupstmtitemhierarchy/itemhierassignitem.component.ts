import { Component, ViewContainerRef, AfterViewInit, Input, Output, EventEmitter, Router } from '../../angular.component';
import { BaseComponent } from '../../common/base.component';
import { ParisDBService, AuthenticationService, FlyOffSearchService } from '../../../../providers/providers.component';
import { DialogService, GridDataResult, State, DataStateChangeEvent, process } from "../../kendo.component";
import { ToastsManager, ToastOptions } from 'ng2-toastr/ng2-toastr';
import { ToasterType, UserMessages } from '../../common/constants';

@Component({
    selector: 'setupstmtItemHier-assignitem',
    templateUrl: './itemhierassignitem.component.html',
    host: { '(window:resize)': 'onWindowResize($event)' }
})

export class SetupStmtItemHierAssignItemComponent extends BaseComponent {
    private okButtonModeSave: any = false;
    private customGridResult: any[];
    private customGridData: GridDataResult;
    private customGridState: State = { skip: this.state.skip, take: this.state.take };
    public highlightedRowsCustom: any[] = [];
    @Input('stmtId') stmtId: any;
    @Input('moduleType') moduleType: any = 3;
    @Output('onSaveSuccess') onSaveSuccess = new EventEmitter<any>();
    @Output('onDeleteSuccess') onDeleteSuccess = new EventEmitter<any>();
    @Output('onclickCancel') onclickCancel = new EventEmitter<any>();

    constructor(public fservice: FlyOffSearchService, public router: Router, public aservice: AuthenticationService, public _message: DialogService, public toastr: ToastsManager, public vcr: ViewContainerRef, public toastrOptions: ToastOptions, public service: ParisDBService) {
        super(router, aservice, _message, toastr, vcr, toastrOptions, service);
        this.entity = new Entity();
        this.controllerName = 'SetupStmtItemHierarchy';
        this.customGridConfig = this.cloneGridConfig();
    }

    ngOnInit() {
        this.entity.statementId = this.stmtId;
    }

    private onClickSearch() {
        this.isLoading = true;
        this.gridData = null;
        this.GridResult = null;
        this.fservice.SearchGLItem({ itemCode: this.entity.itemCode, itemDescription: this.entity.itemDescription, ModuleType: 3, statementId: this.stmtId, GLIND: 5 }).subscribe(result => {
            if (result.json().message.status) {
                this.GridResult = result.json().entityList;
                this.loadData();
                this.postLoadGridData();
            }
            else {
                this.showMessage(result.json().message.lastUserMessage, UserMessages.showMessageTitle, result.json().message.userMessages);
                this.loadData();
            }
            this.isLoading = false;
        }, errData => { this.isLoading = false });
    }

    private onClickReset() {
        this.entity.itemCode = this.entity.itemDescription = this.entity.selectedItemCode = null;
        this.gridData = null;
        this.GridResult = null;
        this.customGridData = null;
        this.customGridResult = null;
    }

    private onBackClicked() {
        this.customGridData = null;
        this.customGridResult = null;
        this.okButtonModeSave = false;
    }

    public onSelectGridRow(e) {
        this.entity.selectedItemCode = e.dataItem.itemCode;
    }

    public onDoubleClickGridRow(e) {
        this.onSelectGridRow(e);
        this.onClickSave();
    }

    private closeChild() {
        this.onclickCancel.emit();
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
        if (this.okButtonModeSave) {
            if (this.customGridResult) {
                this.isLoading = true;
                let itemCodeStr = "";
                this.customGridResult.forEach((d) => { itemCodeStr = (itemCodeStr != "" ? itemCodeStr + "|" : "") + d.itemCode; });
                this.entity.itemHierAssignItemEntity.push({ itemDescription: itemCodeStr, parentLevelNumber: 2 });
                this.service.InsertUpdateData(this.entity, this.controllerName).subscribe(result => {
                    this.message = result.json();
                    if (this.message.status) {
                        this.onSaveSuccess.emit(this.message);
                        this.isLoading = false;
                    }
                    else {
                        this.showMessage(this.message.lastUserMessage, UserMessages.showMessageTitle, this.message.userMessages);
                        this.disableSaveButton = false;
                    }
                    this.isLoading = false;
                }, function (error) { this.isLoading = false; });
            }
            else
                this.showMessage("No Item Code to save");
        }
        else
            this.getGridDataCustom();
    }

    private getGridDataCustom() {
        this.isLoading = true;
        this.customGridData = null;
        this.customGridResult = null;
        this.okButtonModeSave = true;
        if (this.mode != UserMessages.PageModeEdit)
            this.selectedRow = null;
        this.service.SearchDataForDetail({ nodeType: "AssignItem", statementId: this.stmtId, nodeId1: 1, nodeId: this.entity.selectedItemCode }, this.controllerName).subscribe(result => {
            if (result.json().message.status) {
                this.customGridResult = result.json().entity.itemHierAssignItemEntity;
            }
            else {
                this.showMessage(result.json().message.lastUserMessage, UserMessages.showMessageTitle, result.json().message.userMessages);
            }
            if (this.customGridResult)
                this.customGridData = { data: this.customGridResult, total: this.customGridResult.length };
            else
                this.customGridData = { data: this.entity, total: 0 };
            this.isLoading = false;
        }, errData => { this.isLoading = false });
    }

    gridModel = [{ field: 'itemCode', title: 'Item Code', width: 100, filterable: true },
    { field: 'itemDescription', title: 'Description', width: 80, filterable: true }
    ];

    customGridModel = [{ field: 'itemCode', title: 'Item Code', width: 100, filterable: true },
    { field: 'itemDescription', title: 'Description', width: 80, filterable: true },
    { field: 'commonCode', title: 'Item Type', width: 80, filterable: true }
    ];
}

class Entity {
    statementId: number;
    nodeType: string = "AssignItem";
    itemCode: string;
    itemDescription: string;
    selectedItemCode: string;
    itemHierAssignItemEntity: any = [];
}