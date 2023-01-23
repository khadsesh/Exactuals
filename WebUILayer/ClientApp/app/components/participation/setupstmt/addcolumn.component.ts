import { Component, ViewContainerRef, Router, Input, Output, EventEmitter } from '../../angular.component';
import { DialogService } from '../../kendo.component';
import { BaseComponent, ItemData } from '../../common/base.component';
import { ParisDBService, AuthenticationService, AutocompleteService } from '../../../../providers/providers.component';
import { GlobalSettings } from '../../../config/global-settings';
import { ToastsManager, ToastOptions } from 'ng2-toastr/ng2-toastr';
import { UserMessages, ApiActionName, ToasterType } from '../../common/constants';
import { forkJoin } from "rxjs/observable/forkJoin";

@Component({
    selector: 'addcolumn',
    templateUrl: './addcolumn.component.html',
    host: { '(window:resize)': 'onWindowResize($event)' }
})
export class AddColumnComponent extends BaseComponent {
    @Output('onSaveSuccess') onSaveSuccess = new EventEmitter<any>();
    @Output("onclickCancel") onclickCancel = new EventEmitter<any>();
    @Output('onDeleteSuccess') onDeleteSuccess = new EventEmitter<any>();
    @Input("windoFlag") windoFlag: any;
    @Input("columnSeqNbr") columnSeqNbr: any;
    @Input('mode') mode;
    private colContentList: Array<ItemData>;

    constructor(public _router: Router, public aservice: AuthenticationService, public _message: DialogService, public toastr: ToastsManager, public vcr: ViewContainerRef, public toastrOptions: ToastOptions, private globalSettings: GlobalSettings, public service: ParisDBService, private autoservice: AutocompleteService) {
        super(_router, aservice, _message, toastr, vcr, toastrOptions, service);
        this.entity = new Entity();
        this.controllerName = "Format";
    }

    ngOnInit() {
        this.setEntity();
        this.getColContentList();
    }

    private setEntity() {
        if (localStorage.getItem("selectedSetupStmtNode")) {
            this.searchModel = JSON.parse(localStorage.getItem("selectedSetupStmtNode"));
            this.entity.windoFlag = this.windoFlag;
            this.entity.StmtId = this.searchModel.rootId;
            this.entity.columnSeqNbr = this.columnSeqNbr;
        }
        this.entity.flag = this.mode == "Add" ? this.ActionFlags.Add : this.ActionFlags.Update;
    }

    private getColContentList() {
        this.isLoading = true;
        forkJoin([this.autoservice.GetListItemData({ ItemData: 'Column_Content', itemValue: '1' }, ApiActionName.GetMarketSystemCodeDescriptionList),
        this.service.GetData({ StmtId: this.entity.StmtId, ColumnSeqNbr: this.columnSeqNbr, "windoFlag": this.windoFlag }, this.controllerName, ApiActionName.SearchDataForDetail)]).subscribe(results => {
            this.colContentList = results[0].json();
            this.bindDetailRecord(results[1]);
            this.isLoading = false;
        }, errData => { this.isLoading = false });
    }

    private bindDetailRecord(result) {
        if (result.json().message.status) {
            if (this.mode != "Add") {
                this.entity.addColumnEntity = result.json().entity.addColumnEntity;
                this.entity.addColumnEntity.selectedColContentData = this.getItemData(this.colContentList, this.entity.addColumnEntity.columnContentCd, null);
                this.isLoading = false;
            }
        }
        else
            this.showMessage(result.json().message.lastUserMessage, UserMessages.showMessageTitle, result.json().message.userMessages);
    }

    private onColContentChange(value) {
        this.entity.addColumnEntity.columnContentCd = value ? value : null;
        this.entity.addColumnEntity.selectedColContentData = this.getItemData(this.colContentList, value, null);
    }

    private onClickSave() {
        this.isLoading = true;
        this.service.InsertUpdateData(this.entity, this.controllerName).subscribe(result => {
            this.message = result.json();
            if (this.message.status) {
                this.onSaveSuccess.emit(this.message);
                this.entity.addColumnEntity = null;
            }
            else {
                this.showMessage(this.message.lastUserMessage, UserMessages.showMessageTitle, this.message.userMessages);
                this.disableSaveButton = false;
            }
            this.isLoading = false;
        },
            function (error) { this.isLoading = false; });
    }

    closeChild() {
        this.onclickCancel.emit();
    }

    private onClickDelete() {
        if (this.mode == "Delete")
            this.showConfirmation().subscribe(result => {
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
        else
            this.closeChild();
        this.isLoading = false;
    }
}

class Entity {
    windoFlag: string;
    stmtId: string;
    flag: any;
    columnSeqNbr: any;
    addColumnEntity: AddColumnEntity = new AddColumnEntity();
}

class AddColumnEntity {
    columnLabel: string = null;
    columnContentCd: any;
    selectedColContentData: string;
    printInd: boolean;
}