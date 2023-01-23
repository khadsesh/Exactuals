import { Component, ViewContainerRef, AfterViewInit, Input, Output, EventEmitter, Router } from '../../angular.component';
import { BaseComponent } from '../../common/base.component';
import { ParisDBService, AuthenticationService } from '../../../../providers/providers.component';
import { DialogService } from "../../kendo.component";
import { ToastsManager, ToastOptions } from 'ng2-toastr/ng2-toastr';
import { ToasterType, UserMessages } from '../../common/constants';

@Component({
    selector: 'setupstmtItemHier-recoupablestmt',
    templateUrl: './itemhierrecoupablestmt.component.html',
    host: { '(window:resize)': 'onWindowResize($event)' }
})

export class SetupStmtItemHierRecoupableStatementComponent extends BaseComponent {
    private flyOffMode: string = '';
    private tempFlyoffRow: any;
    @Input('itemCode') itemCode;
    @Input('recoupStatementId') recoupStatementId;
    @Input('recoupItemCode') recoupItemCode;
    @Input('mode') mode;
    @Input('recoupSequenceNumber') recoupSequenceNumber;
    @Input('kpScrollHeight') kpScrollHeight;
    @Output('onSaveSuccess') onSaveSuccess = new EventEmitter<any>();
    @Output('onDeleteSuccess') onDeleteSuccess = new EventEmitter<any>();
    @Output('onclickCancel') onclickCancel = new EventEmitter<any>();

    constructor(public router: Router, public aservice: AuthenticationService, public _message: DialogService, public toastr: ToastsManager, public vcr: ViewContainerRef, public toastrOptions: ToastOptions, public service: ParisDBService) {
        super(router, aservice, _message, toastr, vcr, toastrOptions, service);
        this.isLoading = true;
        this.entity = new Entity();
        this.controllerName = 'SetupStmtItemHierarchy';
    }

    ngOnInit() {
        this.setEntity();        
    }

    private setEntity() {
        let selectedNode = localStorage.getItem("selectedSetupStmtItemHierarchy") ? JSON.parse(localStorage.getItem("selectedSetupStmtItemHierarchy")) : null;
        let selectedSetupStmtNode = localStorage.getItem("selectedSetupStmtNode") ? JSON.parse(localStorage.getItem("selectedSetupStmtNode")) : null;
        let selectedContractGroup = localStorage.getItem("selectedContractGroup") ? JSON.parse(localStorage.getItem("selectedContractGroup")) : null;
        this.entity.contractId = selectedContractGroup.contractId;
        this.entity.statementId = selectedSetupStmtNode.rootId;
        this.entity.nodeType = selectedNode.nodeType;
        this.entity.nodeId = selectedNode.nodeId;
        this.entity.nodeId1 = selectedNode.nodeId1;
        this.entity.nodeParentId1 = selectedNode.nodeParentId1;
        this.entity.itemCode = this.itemCode;
        this.entity.flag = this.mode == "Add" ? this.ActionFlags.Add : this.ActionFlags.Update;
        this.entity.recoupStmtId = this.recoupStatementId;
        this.entity.recoupItemCode = this.recoupItemCode;
        this.entity.itemHierRecoupableStmtEntity.recoupSequenceNumber = this.recoupSequenceNumber;
        if (this.mode != "Add")
            this.getDetail();
        this.isLoading = false;
    }

    private getDetail(): void {
        this.isLoading = true;
        this.service.SearchDataForDetail({ statementId: this.entity.statementId, itemCode: this.entity.itemCode, nodeType: "RCP", recoupStmtId: this.entity.recoupStmtId, recoupItemCode: this.entity.recoupItemCode }, this.controllerName).subscribe(result => {
            if (result.json().message.status) {
                this.entity.itemHierRecoupableStmtEntity = result.json().entity.itemHierRecoupableStmtEntity;
                this.entity.itemHierRecoupableStmtEntity.recoupSequenceNumber = this.recoupSequenceNumber;
            }
            else
                this.showMessage(result.json().message.lastUserMessage, UserMessages.showMessageTitle, result.json().message.userMessages);
            this.isLoading = false;
        },
            function (error) { this.isLoading = false; });
    }

    private onClickSearch() {
        this.isLoading = true;
        this.service.SearchDataForDetail({ refStmtId: this.entity.refStmtId, statementId: this.entity.statementId, nodeType: "RCP_GridResult" }, this.controllerName).subscribe(result => {
            if (result.json().message.status) {
                this.GridResult = result.json().entity.itemHierRecoupableStmtEntityList[0].formatDynamicData;
                this.preLoadGridData();
            }
            else
                this.showMessage(result.json().message.lastUserMessage, UserMessages.showMessageTitle, result.json().message.userMessages);
            this.loadData();
            this.isLoading = false;
        },
            function (error) { this.isLoading = false; });
    }

    private onClickSave() {        
        if (this.mode == "Add") {
            if (!(this.entity.itemHierRecoupableStmtEntity.rowIndex >= 0 && this.entity.itemHierRecoupableStmtEntity.columnNumber >= 1 && (this.entity.itemHierRecoupableStmtEntity.recoupItemCode && this.entity.itemHierRecoupableStmtEntity.recoupItemCode.length > 0))) {
                this.showMessage('Please select a cell which has an item associated with it');
                return false;
            }
        }
        this.isLoading = true;
        this.service.InsertUpdateData(this.entity, this.controllerName).subscribe(result => {
            this.message = result.json();
            if (this.message.status)
                this.onSaveSuccess.emit(this.message);
            else {
                this.showMessage(this.message.lastUserMessage, UserMessages.showMessageTitle, this.message.userMessages);
                this.disableSaveButton = false;
            }
            this.isLoading = false;
        },
            function (error) { this.isLoading = false; });
    }

    private openFlyoffSearch() {
        this.flyOffMode = "Stmt";
        this.tempFlyoffRow = null;
    }

    private onClickFlyoff(e) {
        this.tempFlyoffRow = e;
    }

    public postClearFlyOffSearch() {
        this.entity.itemHierRecoupableStmtEntity.obligationNumber = this.entity.refStmtId = null;
    }

    private closeSearch() {
        this.flyOffMode = "";
        this.tempFlyoffRow = null;
    }

    private ondblClickflyoff(e) {
        this.entity.itemHierRecoupableStmtEntity.obligationNumber = e.dataItem.obligationNumber;
        this.entity.refStmtId = e.dataItem.statementId;
        this.flyOffMode = "";
    }

    private onFlyOffOk() {
        if (!this.tempFlyoffRow) {
            this.showMessage(UserMessages.okselectRecord);
            return;
        }
        this.ondblClickflyoff(this.tempFlyoffRow);
    }

    private closeChild() {
        this.onclickCancel.emit();
    }

    public preLoadGridData() {
        this.GridModel = [];
        this.GridModel.push({ field: "description", title: "Description", width: 70, filterable: true, alignment: 'text-left' });
        for (let colName of Object.keys(this.GridResult[this.GridResult.length - 1])) {
            if (colName != "description")
                this.GridModel.push({ field: colName, title: this.GridResult[this.GridResult.length - 1][colName], width: 30, filterable: true, hidden: (colName.indexOf("column") >= 0 || (colName == "rowNbr")) ? true : false, alignment: 'text-left' });
            this.GridResult = this.GridResult.map((i, index) => {
                i.myIndex = index + 1;
                return i;
            });
        }
        this.GridResult.splice(this.GridResult.length - 1);
    }

    public postLoadGridData() {
        setTimeout(() => {
            let table: any = document.querySelectorAll('.k-grid-content table')[1];
            this.GridResult.forEach((d) => {
                if (d.column3.length > 1) {
                    for (var i = 0; i < d.column3.length; i++) {
                        if (d.column3.charAt(i) == "1")
                            table.rows[d.myIndex - 1].cells[i + 1].classList.add('cellColorRed');
                    }
                }
            });
        });
    }

    public onSelectGridRow(e) {
        this.entity.itemHierRecoupableStmtEntity.rowNumber = e.dataItem.rowNbr;
        this.entity.itemHierRecoupableStmtEntity.columnNumber = e.columnIndex;
        this.entity.itemHierRecoupableStmtEntity.rowIndex = e.rowIndex;
        this.entity.itemHierRecoupableStmtEntity.recoupItemCode = e.dataItem[e.column.field];
    }

    private onClickDelete() {
        if (this.mode == "Delete") {
            this.showConfirmation('Do you Want to delete the selected Recoupable Statement?').subscribe(result => {
                this.confirmResult = result;
                if (this.confirmResult.value) {
                    this.isLoading = true;
                    this.service.DeleteByEntity(this.entity, this.controllerName).subscribe(result => {
                        this.message = result.json();
                        this.onDeleteSuccess.emit(this.message);
                    },
                        function (error) { this.isLoading = false; });
                }
            });
        }
        else
            this.closeChild();
        this.isLoading = false;
    }
    GridModel = [];
}

class Entity {
    nodeType: string;
    nodeId: any;
    nodeId1: number;
    nodeParentId1: number;
    statementId: number;
    versionId: number;
    itemCode: string;
    contractId: number;
    recoupStmtId: number;
    recoupItemCode: string;
    refStmtId: number;
    rowNumber: number;
    columnSequenceNumber: number;
    itemHierRecoupableStmtEntity: ItemHierRecoupableStmtEntity = new ItemHierRecoupableStmtEntity();
}

class ItemHierRecoupableStmtEntity {
    itemDescription: string;
    obligationNumber: string;
    recoupDescription: string;
    recoupPercent: number;
    stmtId: number;
    stmtItemCode: string;
    recoupStmtId: number;
    recoupItemCode: string = null;
    rowLabel: string;
    stmtIndicator: number;
    refIndicator: number;
    columnLabel: string;
    itemCode: string;
    refStmtId: number;
    recoupSequenceNumber: number;
}