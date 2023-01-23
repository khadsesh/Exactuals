import { Component, ViewContainerRef, Input, Output, EventEmitter, Router } from '../../angular.component';
import { BaseComponent, ItemData } from '../../common/base.component';
import { ParisDBService, AuthenticationService } from '../../../../providers/providers.component';
import { DialogService } from "../../kendo.component";
import { ToastsManager, ToastOptions } from 'ng2-toastr/ng2-toastr';
import { ToasterType, UserMessages} from '../../common/constants';

@Component({
    selector: 'stmt-document',
    templateUrl: './stmtdocument.component.html',
    host: { '(window:resize)': 'onWindowResize($event)' }
})

export class SetupStmtDocumentComponent extends BaseComponent {
    private mappedDocumentList: Array<ItemData> = new Array<ItemData>();
    private initialMappedDocumentList: Array<ItemData> = new Array<ItemData>();
    private unMappedDocumentList: Array<ItemData> = new Array<ItemData>();
    private isAdjustmentReport: boolean;
    private selectedContractGroup: any;
    private setupDocumentSelectionEntity: any;
    private periodEnddate: string;

    @Input('mode') mode;
    @Input('stmtId') stmtId;
    @Input('dayId') dayId;
    @Input() templateType;
    @Input('kpScrollHeight') kpScrollHeight;
    @Output('onSaveSuccess') onSaveSuccess = new EventEmitter<any>();
    @Output('onDeleteSuccess') onDeleteSuccess = new EventEmitter<any>();
    @Output('onclickCancel') onclickCancel = new EventEmitter<any>();
    
    constructor(public router: Router, public aservice: AuthenticationService, public _message: DialogService, public toastr: ToastsManager, public vcr: ViewContainerRef, public toastrOptions: ToastOptions, public service: ParisDBService) {
        super(router, aservice, _message, toastr, vcr, toastrOptions, service);
        this.entity = new Entity();
        this.setupDocumentSelectionEntity = new SetupDocumentSelectionEntity();
        this.controllerName = 'SetupStmt';
        this.isLoading = true;
    }

    ngOnInit() {
        this.setEntity();
        this.getSelectedRecord();
    }

    private setEntity() {
        if (this.stmtId && this.dayId) {
            this.entity.nodeId = this.entity.nodeId1 = this.entity.nodeParentId1 = this.stmtId;
            this.entity.dayId = this.dayId;
            this.isAdjustmentReport = true;
            this.entity.nodeType="SDOC";
            this.service.GetData({ "contractId": this.stmtId, "cGFlag": 'S'}, "SharedServices", "GetCotractGroupHeader").subscribe(result => {
            this.selectedContractGroup = result.json().entity;
            this.periodEnddate = this.convertDayIdTommddyyyy(this.dayId.toString());
                    if (localStorage.getItem("selectedContractGroup")) {
                        this.selectedContractGroup.contractGroupName = JSON.parse(localStorage.getItem("selectedContractGroup")).contractGroupName;
                    }
        }, errData => { this.isLoading = false });
            this.getDocumentSelectionOverridden();
        }
        else{
            let selectedSetupStmtNode = localStorage.getItem("selectedSetupStmtNode") ? JSON.parse(localStorage.getItem("selectedSetupStmtNode")) : null;
            this.entity.nodeType = selectedSetupStmtNode.nodeType;
            this.entity.nodeId = this.entity.nodeId1 = this.entity.nodeParentId1 = selectedSetupStmtNode.nodeId1;
            }
            this.entity.flag = this.mode == "Add" ? this.ActionFlags.Add : this.ActionFlags.Update;
    }

    private getSelectedRecord() {
        this.isLoading = true;
        this.service.SearchDataForDetail(this.entity, this.controllerName).subscribe
            (result => {
                if (result.json().message.status) {
                    let mappinglst = result.json().entity.stmtDocumentEntity.assignedDocList;
                    mappinglst.forEach(d => {
                        this.mappedDocumentList.push({ itemData: d.document, itemValue: d.documentId });
                        this.unMappedDocumentList.push({ itemData: d.document, itemValue: d.documentId });
                    });
                    mappinglst = result.json().entity.stmtDocumentEntity.unAssignedDocList;
                    mappinglst.forEach(d => {
                        this.unMappedDocumentList.push({ itemData: d.document, itemValue: d.documentId });
                    });
                    this.initialMappedDocumentList = this.mappedDocumentList.slice();
                    this.isLoading = false;
                }
            }, errData => { this.isLoading = false; });
    }

    private closeChild() {
        this.onclickCancel.emit();
    }

    private onClickSave() {
        this.insertUpdate();
    }

    private insertUpdate() {
        this.isLoading = true;
        this.disableSaveButton = true;
        var leftItems = this.differenceWith(this.initialMappedDocumentList, this.mappedDocumentList, "itemValue");
        var rightItems = this.differenceWith(this.mappedDocumentList, this.initialMappedDocumentList, "itemValue");
        this.entity.stmtDocumentEntity.assignedDocList = [];
        this.entity.stmtDocumentEntity.unAssignedDocList = [];
        leftItems.forEach(d => { this.entity.stmtDocumentEntity.unAssignedDocList.push({ document: d.itemData, documentId: d.itemValue }) });
        rightItems.forEach(d => { this.entity.stmtDocumentEntity.assignedDocList.push({ document: d.itemData, documentId: d.itemValue }) });
        this.service.InsertUpdateData(this.entity, this.controllerName).subscribe(result => {
            this.disableSaveButton = false;
            this.message = result.json();
            this.isLoading = false;
            if (this.message.status) {
                if (this.stmtId && this.dayId) {
                    this.updateStmtDocumentPeriod();
                }
                this.onSaveSuccess.emit(this.message);
            }
            else
                this.showMessage(this.message.lastUserMessage, UserMessages.showMessageTitle, this.message.userMessages);
        },
            errData => {
                this.disableSaveButton = false;
                this.isLoading = false;
            });
    }

    private updateStmtDocumentPeriod() {
        this.isLoading = true;
        this.service.PostData({ stmtId: this.stmtId, dayId: this.dayId, resetIndicator: this.setupDocumentSelectionEntity.resetIndicator }, this.controllerName, "UpdateStmtDocumentPeriod").subscribe(result => {
            this.message = result.json();
            if (this.message.status) {
            }
            this.isLoading = false;
        }, errData => { this.isLoading = false });
    }

    private getDocumentSelectionOverridden() {
        this.isLoading = true;
        this.service.GetData({ stmtId: this.stmtId, dayId: this.dayId },
            this.controllerName, "getDocumentSelectionOverridden").subscribe(result => {
                if (result.json()) {
                    if (result.json().overRiddenIndicator == 'N') {
                        this.setupDocumentSelectionEntity.overRiddenIndicator = false;
                        this.setupDocumentSelectionEntity.resetIndicator = true;
                    }
                    else {
                        this.setupDocumentSelectionEntity.overRiddenIndicator = true;
                        this.setupDocumentSelectionEntity.resetIndicator = false;
                    }
                }
                this.isLoading = false;
            }, errData => { this.isLoading = false; });
    }

    private setScrollHeight(val)
    {
        let styles = {
            'height': this.templateType == 'kendoPanel' ? this.kpScrollHeight+"px" : "auto"
        }
        return styles;
    }
}

class Entity {
    nodeType: string;
    nodeId: number;
    nodeId1: number;
    nodeParentId1: number;
    stmtDocumentEntity: StmtDocumentEntity = new StmtDocumentEntity();
}

class StmtDocumentEntity {
    assignedDocList: any = [];
    unAssignedDocList: any = [];
}

class SetupDocumentSelectionEntity {
    private resetIndicator: boolean;
    private overRiddenIndicator: boolean;
}