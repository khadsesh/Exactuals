import { Component, ViewContainerRef, NgZone, Router, Input, Output, EventEmitter } from '../../angular.component';
import { DialogService } from '../../kendo.component';
import { BaseComponent, ItemData } from '../../common/base.component';
import { ParisDBService, AuthenticationService, AutocompleteService } from '../../../../providers/providers.component';
import { GlobalSettings } from '../../../config/global-settings';
import { ToastsManager, ToastOptions } from 'ng2-toastr/ng2-toastr';
import { UserMessages, ApiActionName, Formats, ToasterType, ActionFlags } from '../../common/constants';
import { forkJoin } from "rxjs/observable/forkJoin";

@Component({
    selector: 'stmtconversiondate',
    templateUrl: './stmtconversiondates.component.html',
    host: { '(window:resize)': 'onWindowResize($event)' }
})
export class StmtConversionDateComponent extends BaseComponent {
    @Output('onSaveSuccess') onSaveSuccess = new EventEmitter<any>();
    @Output("onclickCancel") onclickCancel = new EventEmitter<any>();
    @Input("actionType") actionType: any;
    @Input("disableFields") disableFields: Boolean;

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
        this.entity.actionType = "ConvDate";
    }

    private getSelectedRecord(): void {
        this.isLoading = true;
        forkJoin([this.service.SearchDataForDetail({ StmtId: this.entity.stmtId, ActionType: this.entity.actionType, CallInd: "2" }, this.controllerName),
        this.service.SearchDataForDetail({ StmtId: this.entity.stmtId, ActionType: this.entity.actionType, CallInd: "1" }, "StmtConversion")]).subscribe(results => {
            if (results[0].json().message.status)
                this.bindRecord(results[0].json().entity);
            if (results[1].json().message.status)
                this.entity.stmtConversionDateEntity.processInd = results[1].json().entity.stmtConversionDateEntity.processInd;
            this.isLoading = false;
        },
            function (error) { this.isLoading = false; })
    }

    private bindRecord(entity: any) {
        this.entity.stmtConversionDateEntity = entity.stmtConversionDateEntity;
        this.entity.stmtConversionDateEntity.selectedPeriodEndDate = this.ConvertToDateFormat(this.entity.stmtConversionDateEntity.periodEndDate);
        this.entity.stmtConversionDateEntity.selectedconversionDate = this.ConvertToDateFormat(this.entity.stmtConversionDateEntity.conversionDate);
        this.entity.stmtConversionDateEntity.selectedbreakevenDate = this.ConvertToDateFormat(this.entity.stmtConversionDateEntity.breakevenDate);
    }

    private onClickSave() {
        this.isLoading = true;
        forkJoin([this.service.GetData({ IsValidDate: (this.entity.stmtConversionDateEntity.selectedPeriodEndDate) ? this.convertDateToYYYYMMDDFormat(this.entity.stmtConversionDateEntity.selectedPeriodEndDate) : null }, "SharedServices", "GetDateValidationResult"),
        this.service.GetData({ IsValidDate: (this.entity.stmtConversionDateEntity.selectedconversionDate) ? this.convertDateToYYYYMMDDFormat(this.entity.stmtConversionDateEntity.selectedconversionDate) : null }, "SharedServices", "GetDateValidationResult"),
        this.service.GetData({ IsValidDate: (this.entity.stmtConversionDateEntity.selectedbreakevenDate) ? this.convertDateToYYYYMMDDFormat(this.entity.stmtConversionDateEntity.selectedbreakevenDate) : null }, "SharedServices", "GetDateValidationResult")
        ]).subscribe(results => {
            if (!results[0].json().entity) {
                this.isLoading = false;
                this.showMessage('Please enter a valid Statement Period ending Date').subscribe(result => {
                    this.setFocusAfterValidation("periodEndDate");
                });
            }
            else if (!results[1].json().entity) {
                this.isLoading = false;
                this.showMessage("Please enter a valid Converted to PARIS date").subscribe(result => {
                    this.setFocusAfterValidation("conversionDate");
                });
            }
            else if (!results[2].json().entity) {
                this.isLoading = false;
                this.showMessage("Please enter a valid Breakeven Date").subscribe(result => {
                    this.setFocusAfterValidation("breakevenDate");
                });
            }
            else
                this.saveRecord();
        },
            function (error) { this.isLoading = false; });
    }

    private saveRecord() {
        this.entity.flag = ActionFlags.Update;
        this.service.InsertUpdateData(this.entity, this.controllerName).subscribe(result => {
            this.message = result.json();
            if (this.message.status) {
                this.onSaveSuccess.emit(this.message);
                this.entity.stmtConversionDateEntity = null;
            }
            else {
                this.showMessage(this.message.lastUserMessage, UserMessages.showMessageTitle, this.message.userMessages);
                this.disableSaveButton = false;
            }
            this.isLoading = false;
        },
            function (error) { this.isLoading = false; });
    }

    private onperiodEndDateChange(value) {
        value = this.setLastDayOfMonth(value);
        this.entity.stmtConversionDateEntity.selectedPeriodEndDate = value;
        this.entity.stmtConversionDateEntity.periodEndDate = value ? this.ConvertToStringDateFormatFullLength(value) : null;
    }

    private onconversionDateChange(value) {
        this.entity.stmtConversionDateEntity.selectedconversionDate = value;
        this.entity.stmtConversionDateEntity.conversionDate = value ? this.ConvertToStringDateFormatFullLength(value) : null;
    }

    private onbreakevenDateChange(value) {
        this.entity.stmtConversionDateEntity.selectedbreakevenDate = value;
        this.entity.stmtConversionDateEntity.breakevenDate = value ? this.ConvertToStringDateFormatFullLength(value) : null;
    }

    private onperiodEndDateClear(value) {
        this.entity.stmtConversionDateEntity.periodEndDate = this.entity.stmtConversionDateEntity.selectedPeriodEndDate = null;
    }

    private onconversionDateClear(value) {
        this.entity.stmtConversionDateEntity.conversionDate = this.entity.stmtConversionDateEntity.selectedconversionDate = null;
    }

    private onbreakevenDateClear(value) {
        this.entity.stmtConversionDateEntity.breakevenDate = this.entity.stmtConversionDateEntity.selectedbreakevenDate = null;
    }

    closeChild() {
        this.onclickCancel.emit();
    }
}

class Entity {
    actionType: string;
    stmtId: string = null;
    flag: any;
    callInd: string;
    stmtConversionDateEntity: StmtConversionDateEntity = new StmtConversionDateEntity();
}

class StmtConversionDateEntity {
    periodEndDate: any;
    selectedPeriodEndDate: Date;
    conversionDate: any;
    selectedconversionDate: Date;
    breakevenDate: any;
    selectedbreakevenDate: Date;
    convStmtNbr: any;
    processInd: string;    
}