import { Component, ViewContainerRef, Router, Input, Output, EventEmitter, Renderer2 } from '../../angular.component';
import { DialogService } from '../../kendo.component';
import { BaseComponent, ItemData } from '../../common/base.component';
import { ParisDBService, AuthenticationService } from '../../../../providers/providers.component';
import { GlobalSettings } from '../../../config/global-settings';
import { ToastsManager, ToastOptions } from 'ng2-toastr/ng2-toastr';
import { UserMessages, ApiActionName, ToasterType } from '../../common/constants';
import { forkJoin } from 'rxjs/observable/forkJoin';
@Component({
    selector: 'assignitem',
    templateUrl: './assignitem.component.html',
    host: { '(window:resize)': 'onWindowResize($event)' }
})
export class AssignItemComponent extends BaseComponent {
    @Output('onSaveSuccess') onSaveSuccess = new EventEmitter<any>();
    @Output("onclickCancel") onclickCancel = new EventEmitter<any>();
    @Input("windoFlag") windoFlag: any;
    @Input("searchModel") searchModel: any;
    @Input("rowNumber") rowNumber: any;
    @Input("columnSeqNbr") columnSeqNbr: any;
    @Input("levelIndicator") levelIndicator: any;
    
    constructor(public _router: Router, public aservice: AuthenticationService, public _message: DialogService, public toastr: ToastsManager, public vcr: ViewContainerRef, public toastrOptions: ToastOptions, private globalSettings: GlobalSettings, public service: ParisDBService, private render: Renderer2) {
        super(_router, aservice, _message, toastr, vcr, toastrOptions, service);
        this.isLoading = true;
        this.entity = new Entity();
        this.controllerName = "Format";
    }

    ngOnInit() {
        this.selectedRow = null;
        this.setEntity()
        forkJoin([this.service.GetData({ "StmtId": this.entity.StmtId, "windoFlag": this.windoFlag }, this.controllerName, ApiActionName.SearchDataForDetail)]).subscribe(results => {
            let result = results[0];
            result.message = results[0].json().message;
            result.entityList = results[0].json().entity.assignItemEntityList;
            this.bindGrid(result);
            this.isLoading = false;
        }, errData => { this.isLoading = false });

    }

    ngAfterViewInit() {
        this.resizeFlyOffSearch(20, this.render);
    }

    onWindowResize(event) {
        this.resizeFlyOffSearch(20, this.render);
    }

    private setEntity() {
        if (localStorage.getItem("selectedSetupStmtNode")) {
            this.entity.windoFlag = this.windoFlag;
            this.entity.StmtId = JSON.parse(localStorage.getItem("selectedSetupStmtNode")).rootId;
            this.entity.flag = this.ActionFlags.Add;
            this.entity.rowNumber = this.rowNumber;
            this.entity.columnSeqNbr = this.columnSeqNbr;
        }
    }

    private onClickSave() {
        this.disableSaveButton = true;
        this.isLoading = true;
        this.entity = new Entity();
        this.setEntity();
        this.entity.assignItemEntity.stmtItemCd = this.selectedRow.dataItem.stmtItemCd;
        this.entity.assignItemEntity.levelInd = this.levelIndicator;
        this.service.InsertUpdateData(this.entity, this.controllerName).subscribe(result => {
            this.message = result.json();
            if (this.message.status) {
                this.entity.assignItemEntity = null;
                this.onSaveSuccess.emit(this.message);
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

    GridModel = [
        { field: 'stmtItemCd', title: 'Item Code', width: 200, filterable: true },
        { field: 'stmtItemDesc', title: 'Description', width: 200, filterable: true }
    ]
}

class Entity {
    windoFlag: string;
    stmtId: string;
    flag: any;
    rowNumber: any;
    columnSeqNbr: any;
    assignItemEntity: AssignItemEntity = new AssignItemEntity();
}

class AssignItemEntity {
    stmtItemCd: string = '';
    levelInd: number = 1;
}