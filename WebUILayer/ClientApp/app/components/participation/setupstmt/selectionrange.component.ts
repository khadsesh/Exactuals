import { Component, ViewContainerRef, Router, Input, Output, EventEmitter } from '../../angular.component';
import { DialogService } from '../../kendo.component';
import { BaseComponent } from '../../common/base.component';
import { ParisDBService, AuthenticationService } from '../../../../providers/providers.component';
import { GlobalSettings } from '../../../config/global-settings';
import { ToastsManager, ToastOptions } from 'ng2-toastr/ng2-toastr';
import { UserMessages } from '../../common/constants';

@Component({
    selector: 'selectionrange',
    templateUrl: './selectionrange.component.html',
    host: { '(window:resize)': 'onWindowResize($event)' }
})
export class SelectionRangeComponent extends BaseComponent {
    @Input('mode') mode;
    @Input('kpScrollHeight') kpScrollHeight;
    @Output('onSaveSuccess') onSaveSuccess = new EventEmitter<any>();
    @Output('onDeleteSuccess') onDeleteSuccess = new EventEmitter<any>();
    @Output("onclickCancel") onclickCancel = new EventEmitter<any>();

    constructor(public _router: Router, public aservice: AuthenticationService, public _message: DialogService, public toastr: ToastsManager, public vcr: ViewContainerRef, public toastrOptions: ToastOptions, private globalSettings: GlobalSettings, public service: ParisDBService) {
        super(_router, aservice, _message, toastr, vcr, toastrOptions, service);
        this.entity = new Entity();
        this.controllerName = "SetupStmt";
    }

    ngOnInit() {
        this.setEntity();
        if (this.mode != "Add") {
            this.getSelectedRecord();
        }
    }

    private setEntity() {
        let selectedNode = localStorage.getItem("selectedSetupStmtNode") ? JSON.parse(localStorage.getItem("selectedSetupStmtNode")) : null;
        this.entity.nodeType = selectedNode.nodeType;
        this.entity.nodeId = selectedNode.nodeId;
        this.entity.nodeId1 = selectedNode.nodeId1;
        this.entity.nodeParentId1 = selectedNode.nodeParentId1;
        this.entity.statementId = selectedNode.rootId;
        this.entity.flag = this.mode == "Add" ? this.ActionFlags.Add : this.ActionFlags.Update;
    }

    private getSelectedRecord(): void {
        this.isLoading = true;
        this.service.SearchDataForDetail(this.entity, this.controllerName).subscribe(result => {
            if (result.json().message.status) {
                this.entity.setupStmtSelectionRangeEntity = result.json().entity.setupStmtSelectionRangeEntity;
                this.getInputfocusElem();
            }
            else
                this.showMessage(result.json().message.lastUserMessage, UserMessages.showMessageTitle, result.json().message.userMessages);
            this.isLoading = false;
        },
            function (error) { this.isLoading = false; });
    }

    private onClickSave() {
        if (this.entity.setupStmtSelectionRangeEntity.fromProductNumber.toString().length < 8) {
            this.showMessage("Please enter a eight characters From Product Number").subscribe(result => {
                this.setFocusAfterValidation("fromProductNumber");
            });
            return false;
        }
        if (this.entity.setupStmtSelectionRangeEntity.toProductNumber.toString().length < 8) {
            this.showMessage("Please enter a eight digit To Product Number").subscribe(result => {
                this.setFocusAfterValidation("toProductNumber");
            });
            return false;
        }
        this.isLoading = true;
        this.entity.nodeId1 = this.mode == "Add" ? null : this.entity.nodeId1;
        this.service.InsertUpdateData(this.entity, this.controllerName).subscribe(result => {
            this.message = result.json();
            if (this.message.status) {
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

    private onClickDelete() {
        if (this.mode == "Delete")
            this.showConfirmation('Do you Want to delete the selected Range?').subscribe(result => {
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

    closeChild() {
        this.onclickCancel.emit();
    }
}
class Entity {
    nodeType: string;
    nodeId: any;
    nodeId1: number;
    nodeParentId1: number;
    contractGroupId: string;
    setupStmtSelectionRangeEntity: SetupStmtSelectionRangeEntity = new SetupStmtSelectionRangeEntity();
}
class SetupStmtSelectionRangeEntity {
    fromProductNumber: string;
    toProductNumber: string;
    productNumberType: string = "HV";
}