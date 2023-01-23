import { Component, ViewContainerRef, Router, Output, Input, EventEmitter, Renderer2 } from '../../angular.component';
import { BaseComponent } from '../../common/base.component';
import { ParisDBService, AuthenticationService } from '../../../../providers/providers.component';
import { DialogService } from '@progress/kendo-angular-dialog';
import { ToastsManager, ToastOptions } from 'ng2-toastr/ng2-toastr';
import { UserMessages } from '../../common/constants';
import { GlobalSettings } from '../../../config/global-settings';

@Component({
    selector: 'itemref',
    templateUrl: './stmtformatitemref.component.html',
    host: { '(window:resize)': 'onWindowResize($event)' }
})

export class StmtFormatItemRefComponent extends BaseComponent {
    private isOpenedSearch: boolean;
    private tempEntity: any;
    @Input("windoFlag") windoFlag: any;
    @Input("rowNumber") rowNumber: any;
    @Input("columnSeqNbr") columnSeqNbr: any;
    @Input("itemCode") itemCode: any;
    @Output('onSaveSuccess') onSaveSuccess = new EventEmitter<any>();
    @Output("onclickCancel") onclickCancel = new EventEmitter<any>();

    constructor(public _router: Router, public aservice: AuthenticationService, public _message: DialogService, public toastr: ToastsManager, public vcr: ViewContainerRef, public toastrOptions: ToastOptions, public service: ParisDBService, private globalSettings: GlobalSettings, private Renderer: Renderer2) {
        super(_router, aservice, _message, toastr, vcr, toastrOptions, service);
        this.isLoading = true;
        this.entity = new Entity();
    }

    ngOnInit() {
        this.setWindowAccessId(this.globalSettings);
        this.setEntity();
        if (this.itemCode == "y") {
            this.getRefStmtId();
        }
    }

    ngAfterViewInit() {
        this.resizeFlyOffSearch(20, this.Renderer);
    }

    onWindowResize(event) {
        this.resizeFlyOffSearch(20, this.Renderer);
    }

    private getRefStmtId() {
        this.isLoading = true;
        this.service.SearchDataForDetail({ windoFlag: this.windoFlag, StmtId: this.entity.stmtId, RowNumber: this.entity.rowNumber, ColumnSeqNbr: this.entity.columnSeqNbr }, this.controllerName).subscribe(result => {
            if (result.json().message.status)
                this.entity.refStmtId = result.json().entity.itemRefEntity.refStmtId;
            else
                this.showMessage(result.json().message.lastUserMessage, UserMessages.showMessageTitle, result.json().message.userMessages);
            this.service.GetData({ ContractId: this.entity.refStmtId, CGFlag: "S" }, "SharedServices", "GetCotractGroupHeader").subscribe(result => {
                if (result.json().message.status)
                    this.entity.obligationNumber = result.json().entity.obligationNumber;
            });
            this.getGridData();
        },
            function (error) { this.isLoading = false; });
    }

    private setEntity() {
        this.entity.stmtId = JSON.parse(localStorage.getItem("selectedSetupStmtNode")).rootId;
        this.entity.rowNumber = this.rowNumber;
        this.entity.columnSeqNbr = this.columnSeqNbr;
        this.entity.windoFlag = this.windoFlag;
        this.isLoading = false;
    }

    private onClickSearch() {
        this.getGridData();
    }

    public getGridData() {
        this.isLoading = true;
        this.service.SearchData({ windoFlag: this.windoFlag, StmtId: this.entity.refStmtId, RefStmtId: this.entity.stmtId, RowNumber: this.rowNumber, ColumnSeqNbr: this.columnSeqNbr }, this.controllerName).subscribe(result => {
            if (result.json().message.status && result.json().entityList[0]) {
                let gridResult = result.json().entityList[0].formatDynamicData;
                gridResult.message = result.json().message;
                gridResult.entityList = result.json().entityList[0].formatDynamicData;
                this.bindGrid(gridResult);
            }
            else {
                this.bindGrid(result);
            }
            this.isLoading = false;
        }, errData => { this.isLoading = false });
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

    private onClickCancel() {
        this.onclickCancel.emit();
    }

    private ondblClickStmt(e) {
        this.entity.obligationNumber = e.dataItem.obligationNumber;
        this.entity.refStmtId = e.dataItem.statementId;
        this.isOpenedSearch = false;
    }

    private selectStmt(e) {
        this.tempEntity = e.dataItem;
    }

    private onclickOk() {
        if (this.tempEntity) {
            this.entity.obligationNumber = this.tempEntity.obligationNumber;
            this.entity.refStmtId = this.tempEntity.statementId;
            this.isOpenedSearch = false;
            this.tempEntity = null;
        }
        else
            this.showMessage(UserMessages.okselectRecord);
    }

    private closeSearch() {
        this.isOpenedSearch = false;
    }

    private openFlyoffSearch() {
        this.isOpenedSearch = true;
        this.tempEntity = null;
    }

    public postClearFlyOffSearch(source) {
        this.entity.refStmtId = this.entity.obligationNumber = null;
        this.GridResult = this.gridData = null;
    }

    private onClickApply() {
        if (!this.validateCell()) {
            return;
        }
        this.entity.itemRefEntity.action = "a";
        this.onClickSaveRecord(this.entity);
    }

    private onClickRemove() {
        if (!this.validateCell()) {
            return;
        }
        this.entity.itemRefEntity.action = "d";
        this.onClickSaveRecord(this.entity);
    }

    private validateCell() {
        if (!(this.entity.itemRefEntity.rowIndex >= 0 && this.entity.itemRefEntity.refColumnNbr >= 1 && (this.entity.itemRefEntity.cellText && this.entity.itemRefEntity.cellText.length > 0))) {
            this.showMessage('Please select a cell which has an item associated with it');
            return false;
        }
        this.entity.Flag = this.entity.flag = this.ActionFlags.Update;
        return true;
    }

    public onSelectGridRow(e) {
        this.entity.itemRefEntity.refRowNbr = e.dataItem.rowNbr;
        this.entity.itemRefEntity.refColumnNbr = e.columnIndex;
        this.entity.itemRefEntity.rowIndex = e.rowIndex;
        this.entity.itemRefEntity.cellText = e.dataItem[e.column.field];
    }

    public postInserUpdateGrid() {
        this.entity.itemRefEntity.action == "a" ? this.message.userMessages.push("ItemRef-Apply") : this.message.userMessages.push("ItemRef-Remove");
        if (this.message.userMessages.indexOf("ItemRef-Remove") >= 0)
            this.getGridData();
        this.onSaveSuccess.emit(this.message);
    }

    GridModel = [];
}

class Entity {
    columnSeqNbr: number;
    rowNumber: number;
    refStmtId: number;
    obligationNumber: string;
    windoFlag: string;
    itemRefEntity: ItemRefEntity = new ItemRefEntity();
}

class ItemRefEntity {
    refColumnNbr: number;
    refRowNbr: number;
    action: string;
    cellText: string;
}