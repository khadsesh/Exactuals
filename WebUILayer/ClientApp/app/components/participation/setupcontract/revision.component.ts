import { Component, ViewContainerRef, Router, Renderer, Input, Output, EventEmitter } from '../../angular.component';
import { DialogService, } from '../../kendo.component';
import { BaseComponent } from '../../common/base.component';
import { ParisDBService, AuthenticationService } from '../../../../providers/providers.component';
import { ToastsManager, ToastOptions } from 'ng2-toastr/ng2-toastr';
import { UserMessages } from '../../common/constants';

@Component({
    selector: 'revision',
    templateUrl: './revision.component.html',
    host: { '(window:resize)': 'onWindowResize($event)' }
})

export class RevisionComponent extends BaseComponent {

    @Input('mode') mode;
    @Input('kpScrollHeight') kpScrollHeight;
    @Output('onSaveSuccess') onSaveSuccess = new EventEmitter<any>();
    @Output("onclickCancel") onclickCancel = new EventEmitter<any>();
    @Output("onDeleteSuccess") onDeleteSuccess = new EventEmitter<any>();

    constructor(public router: Router, public aservice: AuthenticationService, public _message: DialogService, public toastr: ToastsManager, public vcr: ViewContainerRef, public toastrOptions: ToastOptions, public service: ParisDBService) {
        super(router, aservice, _message, toastr, vcr, toastrOptions, service);
        this.entity = new Entity();
        this.controllerName = 'SetupContract';
    }

    ngOnInit() {
        this.setEntity();
        if (this.mode != "Add") {
            this.isLoading = true;
            this.service.SearchDataForDetail(this.entity, this.controllerName).subscribe
                (result => {
                    if (result.json().message.status) {
                        this.entity.revisionEntity = result.json().entity.revisionEntity;
                        this.entity.revisionEntity.selectedRevisedDate = this.ConvertToDateFormat(this.entity.revisionEntity.revisionDate);
                        this.getInputfocusElem();
                    }
                    this.isLoading = false;
                },
                errData => {
                    this.disableSaveButton = false;
                    this.isLoading = false;
                });
        }
    }

    private onClickSave() {
        if (this.entity.revisionEntity.selectedRevisedDate && !this.isValidDateRange("Date Revised", this.entity.revisionEntity.selectedRevisedDate))
            return;
        this.insertUpdate();
    }

    private insertUpdate() {
        this.disableSaveButton = true;
        this.isLoading = true;
        this.service.InsertUpdateData(this.entity, this.controllerName).subscribe(result => {
            this.disableSaveButton = false;
            this.message = result.json();
            if (this.message.status) {
                this.onSaveSuccess.emit(this.message);
            }
            else
                this.showMessage(this.message.lastUserMessage, UserMessages.showMessageTitle, this.message.userMessages);
            this.isLoading = false;
        },
            errData => {
                this.disableSaveButton = false;
                this.isLoading = false;
            });
    }

    private checkFormValid(): boolean {
        return (!this.entity.revisionEntity.revisionDate || !this.entity.revisionEntity.revisionSource || !this.entity.revisionEntity.revisionDesc || this.disableSaveButton);
    }

    private onChangeRevisedDate(value) {
        this.entity.revisionEntity.revisionDate = value ? this.ConvertToStringDateFormatFullLength(value) : null;
        this.entity.revisionEntity.selectedRevisedDate = value;
    }

    private onClearRevisedDate() {
        this.entity.revisionEntity.revisionDate = this.entity.revisionEntity.selectedRevisedDate = null;
    }

    private onClickDelete() {
        if (this.mode == "Delete")
            this.showConfirmation('Do you Want to delete the selected Revision?').subscribe(result => {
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

    private closeChild() {
        this.onclickCancel.emit();
    }

    private setEntity() {
        let selectedContractGroup = localStorage.getItem("selectedContractGroup") ? JSON.parse(localStorage.getItem("selectedContractGroup")) : null;
        let selectedNode = localStorage.getItem("selectedNode") ? JSON.parse(localStorage.getItem("selectedNode")) : null;
        this.entity.nodeType = selectedNode.nodeType;
        this.entity.nodeId = selectedNode.nodeId;
        this.entity.nodeId1 = selectedNode.nodeId1;
        this.entity.contractId = selectedContractGroup.contractId;
        this.entity.groupId = selectedContractGroup.groupId;
        this.entity.flag = this.mode == "Add" ? this.ActionFlags.Add : this.ActionFlags.Update;
    }
}

class Entity {
    nodeType: string;
    nodeId: any;
    nodeId1: number;
    groupId: string;
    contractId: string;
    revisionEntity: RevisionEntity = new RevisionEntity();
}

class RevisionEntity {
    revisionDate: string;
    revisionSource: string;
    revisionDesc: string;
    selectedRevisedDate: Date;
}