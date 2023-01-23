import { Component, ViewContainerRef, Router, Input, Output, EventEmitter } from '../../angular.component';
import { DialogService } from '../../kendo.component';
import { ParisDBService, AuthenticationService } from '../../../../providers/providers.component';
import { ToastsManager, ToastOptions } from 'ng2-toastr/ng2-toastr';
import { UserMessages } from '../../common/constants';
import { BaseComponent } from '../../common/base.component';
import { forkJoin } from 'rxjs/observable/forkJoin';

@Component({
    selector: 'contract-contractsres',
    templateUrl: './contractcontractsres.component.html',
    host: { '(window:resize)': 'onWindowResize($event)' }
})
export class ContractContractsResComponent extends BaseComponent {
    @Input('mode') mode;
    @Input('guildStkRoleId') guildStkRoleId;
    @Input('nodeId1') nodeId1;
    @Input('calledFrom') calledFrom;
    @Output('onSaveSuccess') onSaveSuccess = new EventEmitter<any>();
    @Output('onDeleteSuccess') onDeleteSuccess = new EventEmitter<any>();
    @Output("onclickCancel") onclickCancel = new EventEmitter<any>();
    @Input("kpHeight") kpHeight: any;

    constructor(public _router: Router, public aservice: AuthenticationService, public _message: DialogService, public toastr: ToastsManager, public vcr: ViewContainerRef, public toastrOptions: ToastOptions, public service: ParisDBService) {
        super(_router, aservice, _message, toastr, vcr, toastrOptions, service);
        this.isLoading = true;
        this.entity = new Entity();
        this.controllerName = "RulesContractHierarchy";
    }

    ngOnInit() {
        this.setEntity();
        this.getData();
    }

    private setEntity() {
        this.entity.guildStkRoleId = this.guildStkRoleId;
        this.entity.nodeId1 = this.nodeId1;
        this.entity.nodeType = this.calledFrom;
        this.entity.flag = this.mode == "Add" ? this.ActionFlags.Add : this.ActionFlags.Update;
    }

    private getData() {
        forkJoin([this.service.GetData({ guildStkRoleId: this.entity.guildStkRoleId, mode: 'G' }, "SharedServices", "GetResidualContractHeader"),
        this.service.SearchDataForDetail({ guildStkRoleId: this.entity.guildStkRoleId, nodeId1: this.entity.nodeId1, nodeType: this.calledFrom, mode: this.mode == 'Add' ? 'a' : (this.mode == 'Edit' ? 'e' : 'd') }, this.controllerName)]).subscribe(results => {
            if (results[0].json().message.status)
                this.entity.guildName = results[0].json().entity ? results[0].json().entity.guildName : null;
            else
                this.showMessage(results[0].json().message.lastUserMessage, UserMessages.showMessageTitle, results[0].json().message.userMessages);
            if (results[1].json().message.status) {
                this.entity.rulesContractContractEntity = results[1].json().entity ? results[1].json().entity.rulesContractContractEntity : null;
                if (this.mode == 'Add') {
                    this.entity.rulesContractContractEntity.effectiveDate = this.entity.rulesContractContractEntity.newEffectiveDate
                    this.entity.rulesContractContractEntity.effectiveDateSelected = this.ConvertToDateFormat(this.entity.rulesContractContractEntity.newEffectiveDate);
                }
                else {
                    this.entity.rulesContractContractEntity.effectiveDateSelected = this.ConvertToDateFormat(this.entity.rulesContractContractEntity.effectiveDate);
                    this.entity.rulesContractContractEntity.expirationDateSelected = this.ConvertToDateFormat(this.entity.rulesContractContractEntity.expirationDate);
                }
            }
            else
                this.showMessage(results[1].json().message.lastUserMessage, UserMessages.showMessageTitle, results[1].json().message.userMessages);
            this.isLoading = false;
        }, errData => { this.isLoading = false });
    }

    public onChangeDatepicker(value, source) {
        switch (source) {
            case 'effectiveDate':
                this.entity.rulesContractContractEntity.effectiveDateSelected = value ? value : null;
                this.entity.rulesContractContractEntity.effectiveDate = value ? this.ConvertToStringDateFormatFullLength(value) : null;
                break;
            case 'expirationDate':
                this.entity.rulesContractContractEntity.expirationDateSelected = value ? value : null;
                this.entity.rulesContractContractEntity.expirationDate = value ? this.ConvertToStringDateFormatFullLength(value) : null;
                break;
            default: break;
        }
    }

    public onClearDatepicker(value, source) {
        switch (source) {
            case 'effectiveDate':
                this.entity.rulesContractContractEntity.effectiveDateSelected = this.entity.rulesContractContractEntity.effectiveDate = null;
                break;
            case 'expirationDate':
                this.entity.rulesContractContractEntity.expirationDateSelected = this.entity.rulesContractContractEntity.expirationDate = null;
                break;
            default: break;
        }
    }

    public onClickSave() {
        if (this.entity.rulesContractContractEntity.effectiveDateSelected && !this.isValidDateRange("Effective Date", this.entity.rulesContractContractEntity.effectiveDateSelected))
            return;
        if (this.entity.rulesContractContractEntity.expirationDateSelected && !this.isValidDateRange("Expiration Date", this.entity.rulesContractContractEntity.expirationDateSelected))
            return;
        if (this.entity.rulesContractContractEntity.effectiveDateSelected && this.entity.rulesContractContractEntity.expirationDateSelected && this.entity.rulesContractContractEntity.expirationDateSelected < this.entity.rulesContractContractEntity.effectiveDateSelected) {
            this.showMessage(UserMessages.ExpirationDateError).subscribe(result => {
                this.setFocusAfterValidation("ExpirationDate");
            });
            return;
        }
        this.isLoading = true;
        this.disableSaveButton = true;
        this.service.InsertUpdateData(this.entity, this.controllerName).subscribe(result => {
            this.message = result.json();
            if (this.message.status) {
                this.message.primaryKey = this.mode == 'Add' ? this.message.outParam[0].paramValue : this.entity.nodeId1;
                this.message.mode = this.mode;
                this.onSaveSuccess.emit(this.message);
            }
            else
                this.showMessage(this.message.lastUserMessage, UserMessages.showMessageTitle, this.message.userMessages);
            this.disableSaveButton = false;
            this.isLoading = false;
        }, function (error) { this.isLoading = false; this.disableSaveButton = false; });
    }

    public onClickDelete() {
        if (this.mode == "Delete")
            this.showConfirmation('Deleting a guild agreement will delete all contract versions within the agreement. Want to Proceed?').subscribe(result => {
                this.confirmResult = result;
                if (this.confirmResult.value) {
                    this.isLoading = true;
                    this.service.DeleteByEntity(this.entity, this.controllerName).subscribe(result => {
                        this.message = result.json();
                        this.message.mode = this.mode;
                        this.onDeleteSuccess.emit(this.message);
                        this.isLoading = false;
                    },
                        function (error) { this.isLoading = false; });
                }
            });
        else
            this.closeChild();
    }

    public closeChild() {
        this.onclickCancel.emit();
    }
}

class Entity {
    rulesContractContractEntity: any = [];
}