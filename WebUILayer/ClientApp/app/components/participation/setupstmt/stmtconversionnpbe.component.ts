import { Component, ViewContainerRef, NgZone, Router, Input, Output, EventEmitter } from '../../angular.component';
import { DialogService } from '../../kendo.component';
import { BaseComponent, ItemData } from '../../common/base.component';
import { ParisDBService, AuthenticationService, AutocompleteService } from '../../../../providers/providers.component';
import { GlobalSettings } from '../../../config/global-settings';
import { ToastsManager, ToastOptions } from 'ng2-toastr/ng2-toastr';
import { UserMessages, ApiActionName, Formats, ToasterType } from '../../common/constants';
import { forkJoin } from "rxjs/observable/forkJoin";

@Component({
    selector: 'stmtconversionnpbe',
    templateUrl: './stmtconversionnpbe.component.html',
    host: { '(window:resize)': 'onWindowResize($event)' }
})
export class StmtConversionNPBEComponent extends BaseComponent {
    @Input("disableFields") disableFields: Boolean;
    @Output('onSaveSuccess') onSaveSuccess = new EventEmitter<any>();
    @Output("onclickCancel") onclickCancel = new EventEmitter<any>();

    constructor(public _router: Router, public aservice: AuthenticationService, public _message: DialogService, public toastr: ToastsManager, public vcr: ViewContainerRef, public toastrOptions: ToastOptions, private globalSettings: GlobalSettings, public service: ParisDBService, private zone: NgZone, private autoservice: AutocompleteService) {
        super(_router, aservice, _message, toastr, vcr, toastrOptions, service);
        this.entity = new Entity();
        this.controllerName = "StmtConversion";
    }

    ngOnInit() {
        this.setEntity();
        this.getSelectedRecord();
    }

    private setEntity() {
        if (localStorage.getItem("selectedSetupStmtNode"))
            this.entity.stmtId = JSON.parse(localStorage.getItem("selectedSetupStmtNode")).nodeId1;
        this.entity.actionType = "Breakeven";
    }

    private getSelectedRecord(): void {
        this.isLoading = true;
        forkJoin([this.service.SearchDataForDetail({ StmtId: this.entity.stmtId, ActionType: this.entity.actionType }, this.controllerName)]).subscribe(results => {
            if (results[0].json().message.status) {
                this.entity.stmtConversionNPBEEntity = results[0].json().entity.stmtConversionNPBEEntity;
                this.entity.stmtConversionNPBEEntity.selectedbreakevenDate = this.ConvertToDateFormat(this.entity.stmtConversionNPBEEntity.breakevenDate);
            }
            else
                this.showMessage(results[0].json().message.lastUserMessage, UserMessages.showMessageTitle, results[0].json().message.userMessages);
            this.isLoading = false;
        },
            function (error) { this.isLoading = false; })
    };

    private onClickSave() {
        this.isLoading = true;
        this.service.GetData({ IsValidDate: this.entity.stmtConversionNPBEEntity.selectedbreakevenDate ? this.convertDateToYYYYMMDDFormat(this.entity.stmtConversionNPBEEntity.selectedbreakevenDate) : null }, "SharedServices", "GetDateValidationResult").subscribe(result => {
            if (result.json().entity)
                this.saveRecord();
            else {
                this.showMessage("Please enter a valid Breakeven Date").subscribe(result => {
                    this.setFocusAfterValidation("breakevenDate");
                });
                this.isLoading = false;
            }
        }, errData => { this.isLoading = false; });
    }

    private saveRecord() {
        this.service.InsertUpdateData(this.entity, this.controllerName).subscribe(result => {
            this.message = result.json();
            if (this.message.status) {
                this.onSaveSuccess.emit(this.message);
                this.entity.stmtConversionNPBEEntity = null;
            }
            else {
                this.showMessage(this.message.lastUserMessage, UserMessages.showMessageTitle, this.message.userMessages);
                this.disableSaveButton = false;
            }
            this.isLoading = false;
        },
            function (error) { this.isLoading = false; });
    }
    private onbreakevenDateChange(value) {
        this.entity.stmtConversionNPBEEntity.selectedbreakevenDate = value;
        this.entity.stmtConversionNPBEEntity.breakevenDate = value ? this.ConvertToStringDateFormatFullLength(value) : null;
    }

    private onbreakevenDateClear(value) {
        this.entity.stmtConversionNPBEEntity.breakevenDate = this.entity.stmtConversionNPBEEntity.selectedbreakevenDate = null;
    }
    closeChild() {
        this.onclickCancel.emit();
    }
}


class Entity {
    actionType: string;
    stmtId: string = null;
    flag: any;
    stmtConversionNPBEEntity: StmtConversionNPBEEntity = new StmtConversionNPBEEntity();
}

class StmtConversionNPBEEntity {
    breakevenGrspartAmt: any = null;
    brkAcctGrossAmt: any = null;
    breakevenDate: any = null;
    selectedbreakevenDate: Date;
}