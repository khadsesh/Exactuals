import { Component, ViewContainerRef, Router, Input, Output, EventEmitter } from '../../angular.component';
import { DialogService } from '../../kendo.component';
import { ParisDBService, AuthenticationService, AutocompleteService } from '../../../../providers/providers.component';
import { ToastsManager, ToastOptions } from 'ng2-toastr/ng2-toastr';
import { UserMessages, ApiActionName, Formats } from '../../common/constants';
import { BaseComponent, ItemDataInteger } from '../../common/base.component';
import { forkJoin } from 'rxjs/observable/forkJoin';

@Component({
    selector: 'contract-guildres',
    templateUrl: './contractguildres.component.html',
    host: { '(window:resize)': 'onWindowResize($event)' }
})
export class ContractGuildResComponent extends BaseComponent {
    @Input('mode') mode;
    @Input('guildStkRoleId') guildStkRoleId;
    @Input('calledFrom') calledFrom;
    @Output('onSaveSuccess') onSaveSuccess = new EventEmitter<any>();
    @Output('onDeleteSuccess') onDeleteSuccess = new EventEmitter<any>();
    @Output("onclickCancel") onclickCancel = new EventEmitter<any>();
    @Input("kpHeight") kpHeight: any;
    public testPymtList: Array<ItemDataInteger>;

    constructor(public _router: Router, public aservice: AuthenticationService, public _message: DialogService, public toastr: ToastsManager, public vcr: ViewContainerRef, public toastrOptions: ToastOptions, public service: ParisDBService, private autoservice: AutocompleteService) {
        super(_router, aservice, _message, toastr, vcr, toastrOptions, service);
        this.isLoading = true;
        this.entity = new Entity();
        this.controllerName = "RulesContractHierarchy";
    }

    ngOnInit() {
        this.setEntity();
        if (this.mode == 'View')
            this.getGridSelectedRecord({ guildStkRoleId: this.guildStkRoleId, nodeType: this.calledFrom });
        else
            this.getData();
    }

    private setEntity() {
        this.entity.guildStkRoleId = this.guildStkRoleId;
        this.entity.nodeType = this.calledFrom;
        this.entity.flag = this.mode == "Add" ? this.ActionFlags.Add : this.ActionFlags.Update;
    }

    private getData() {
        forkJoin([this.autoservice.GetListItemData({ ItemData: "RES_TEST_PYMT", ItemValue: 1 }, ApiActionName.GetMarketSystemCodeDescriptionList),
        this.service.GetData({ guildStkRoleId: this.entity.guildStkRoleId, mode: 'G' }, "SharedServices", "GetResidualContractHeader"),
        this.service.SearchDataForDetail({ guildStkRoleId: this.entity.guildStkRoleId, nodeType: this.calledFrom }, this.controllerName)]).subscribe(results => {
            this.testPymtList = results[0].json();
            if (results[1].json().message.status)
                this.entity.guildName = results[1].json().entity ? results[1].json().entity.guildName : null;
            else
                this.showMessage(results[1].json().message.lastUserMessage, UserMessages.showMessageTitle, results[1].json().message.userMessages);
            if (results[2].json().message.status) {
                this.entity.rulesContractGuildEntity = results[2].json().entity ? (results[2].json().entity.rulesContractGuildEntity ? results[2].json().entity.rulesContractGuildEntity : {}) : {};
                this.entity.rulesContractGuildEntity.selectedTestPymtData = this.getItemData(this.testPymtList, this.entity.rulesContractGuildEntity.testPymtCode, null);
                this.entity.rulesContractGuildEntity.guildEffectiveDateSelected = this.ConvertToDateFormat(this.entity.rulesContractGuildEntity.guildEffectiveDate);
            }
            else
                this.showMessage(results[2].json().message.lastUserMessage, UserMessages.showMessageTitle, results[2].json().message.userMessages);
            this.isLoading = false;
        }, errData => { this.isLoading = false });
    }

    public onChangeAutoComplete(value) {
        this.entity.rulesContractGuildEntity.testPymtCode = value ? value : null;
        this.entity.rulesContractGuildEntity.selectedTestPymtData = this.getItemData(this.testPymtList, value, null);
    }

    public onChangeDatepicker(value) {
        this.entity.rulesContractGuildEntity.guildEffectiveDateSelected = value ? value : null;
        this.entity.rulesContractGuildEntity.guildEffectiveDate = value ? this.ConvertToStringDateFormatFullLength(value) : null;
    }

    public onClearDatepicker(value) {
        this.entity.rulesContractGuildEntity.guildEffectiveDateSelected = this.entity.rulesContractGuildEntity.guildEffectiveDate = null;
    }

    public onClickSave() {
        if (!this.numberRangeValidationWithFocus(this.entity.rulesContractGuildEntity.pymtMinThresholdAmount, 0.01, 999999999999.99, 'Guild Payment Minimum should range only between 0.01 and 999,999,999,999.99', "PymtMinThresholdAmount"))
            return false;
        if (this.entity.rulesContractGuildEntity.guildEffectiveDateSelected && !this.isValidDateRange("Effective Date", this.entity.rulesContractGuildEntity.guildEffectiveDateSelected))
            return;
        if (!this.validateDate(this.entity.rulesContractGuildEntity.guildEffectiveDate)) {
            if (this.entity.rulesContractGuildEntity.guildEffectiveDate == Formats.DatePlaceHolder)
                this.entity.rulesContractGuildEntity.guildEffectiveDate = null;
            else {
                this.showMessage("Invalid First Residuals Agreement Date").subscribe(result => {
                    this.setFocusAfterValidation("GuildEffectiveDate");
                });
                return;
            }
        }
        this.isLoading = true;
        this.disableSaveButton = true;
        this.service.InsertUpdateData(this.entity, this.controllerName).subscribe(result => {
            this.message = result.json();
            if (this.message.status)
                this.onSaveSuccess.emit(this.message);
            else
                this.showMessage(this.message.lastUserMessage, UserMessages.showMessageTitle, this.message.userMessages);
            this.disableSaveButton = false;
            this.isLoading = false;
        }, function (error) { this.isLoading = false; this.disableSaveButton = false; });
    }

    public onClickDelete() {
        if (this.mode == "Delete")
            this.showConfirmation('Do you Want to delete the selected Guild?').subscribe(result => {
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
    }

    public closeChild() {
        this.onclickCancel.emit();
    }

    public postSelectedRecord()
    {
        if (!this.entity.rulesContractGuildEntity)
            this.entity.rulesContractGuildEntity = {};
    }

    public refreshView(guildStkRoleId,mode) {
        this.guildStkRoleId = guildStkRoleId;
        this.mode = mode;
        this.setEntity();
        if (this.mode == 'View')
            this.getGridSelectedRecord({ guildStkRoleId: this.guildStkRoleId, nodeType: this.calledFrom });
        else
            this.getData();
    }
}

class Entity {
    rulesContractGuildEntity: any = {};
}