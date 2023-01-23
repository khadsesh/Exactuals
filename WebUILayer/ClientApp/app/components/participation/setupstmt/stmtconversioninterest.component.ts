import { Component, ViewContainerRef, AfterViewInit, Output, EventEmitter, Router, Input } from '../../angular.component';
import { BaseComponent, ItemData } from '../../common/base.component';
import { ParisDBService, AuthenticationService, AutocompleteService } from '../../../../providers/providers.component';
import { DialogService } from "../../kendo.component";
import { ToastsManager, ToastOptions } from 'ng2-toastr/ng2-toastr';
import { ToasterType, UserMessages, Formats } from '../../common/constants';
import { forkJoin } from "rxjs/observable/forkJoin";

@Component({
    selector: 'setupstmtconversioninterest',
    templateUrl: './stmtconversioninterest.component.html',
    host: { '(window:resize)': 'onWindowResize($event)' }
})

export class SetupStmtConversionInterestComponent extends BaseComponent {
    @Input("disableFields") disableFields: Boolean;
    @Output('onSaveSuccess') onSaveSuccess = new EventEmitter<any>();
    @Output('onclickCancel') onclickCancel = new EventEmitter<any>();
    private convertedDate: string;

    constructor(public router: Router, public aservice: AuthenticationService, public _message: DialogService, public toastr: ToastsManager, public vcr: ViewContainerRef, public toastrOptions: ToastOptions, public service: ParisDBService, private autoservice: AutocompleteService) {
        super(router, aservice, _message, toastr, vcr, toastrOptions, service);
        this.entity = new Entity();
    }

    ngOnInit() {
        this.setEntity();
        this.getSelectedRecord();
    }

    private setEntity() {
        if (localStorage.getItem("selectedSetupStmtNode"))
            this.entity.stmtId = JSON.parse(localStorage.getItem("selectedSetupStmtNode")).rootId;
        this.entity.actionType = "Interest";
    }
    private getSelectedRecord(): void {
        this.isLoading = true;
        forkJoin([this.service.SearchDataForDetail({ StmtId: this.entity.stmtId, actionType: "Interest" }, "StmtConversion"),
        this.service.GetData({ "contractId": this.entity.stmtId, "cGFlag": 'S' }, "SharedServices", "GetCotractGroupHeader")]).subscribe(results => {
            this.bindHeaderRecord(results[1]);
            if (results[0].json().message.status)
                this.setLocalvariables(results[0].json().entity);
            else {
                this.showMessage(results[0].json().message.lastUserMessage, UserMessages.showMessageTitle, results[0].json().message.userMessages);
                this.onClickedCancel();
            }
            this.isLoading = false;
        },
            function (error) { this.isLoading = false; })
    };

    private bindHeaderRecord(result) {
        if (result.json().message.status) {
            this.convertedDate = result.json().entity.conversionPeriodEnding;
        }
        else
            this.showMessage(result.json().message.lastUserMessage, UserMessages.showMessageTitle, result.json().message.userMessages);
    }

    private setLocalvariables(resultEntity) {
        this.entity.stmtConversionInterestEntity = resultEntity.stmtConversionInterestEntity;
        if (this.entity.stmtConversionInterestEntity.interestAsOfDateFormatted == null)
            this.entity.stmtConversionInterestEntity.interestAsOfDateFormatted = this.convertedDate;
        this.entity.stmtConversionInterestEntity.selectedInterestDate = this.ConvertToDateFormat(resultEntity.stmtConversionInterestEntity.interestAsOfDateFormatted);
        this.onConversionAmountChange();
        this.onAdministrativeFeeChange();
        this.onPrincipalChange();
        this.onInterestChange();
    }

    private onInterestDateChange(value) {
        this.entity.stmtConversionInterestEntity.selectedInterestDate = value;
        this.entity.stmtConversionInterestEntity.interestAsOfDateFormatted = value ? this.ConvertToStringDateFormatFullLength(value) : null;
    }

    private onInterestDateClear() {
        this.entity.stmtConversionInterestEntity.selectedInterestDate = this.entity.stmtConversionInterestEntity.interestAsOfDateFormatted = undefined;
    }

    private onClickSave() {
        if (this.entity.stmtConversionInterestEntity.interestAsOfDateFormatted && !this.isValidDateRange("Interest As/Of Date", this.entity.stmtConversionInterestEntity.selectedInterestDate))
            return false;
        this.isLoading = true;
        this.service.GetData({ IsValidDate: this.convertDateToYYYYMMDDFormat(this.entity.stmtConversionInterestEntity.selectedInterestDate) }, "SharedServices", "GetDateValidationResult").subscribe(result => {
            if (!result.json().entity) {
                this.isLoading = false;
                this.showMessage('Please enter a valid Interest As/Of Date').subscribe(result => {
                    this.setFocusAfterValidation("interestDate");
                    return;
                });
            }
            else {
                this.isLoading = false;
                if (this.entity.stmtConversionInterestEntity.applyRedPrincipalAndInterestSum) {
                    this.showConfirmation('Prodcuers share doesnot tally with total. Do you want to save?').subscribe(result => {
                        this.confirmResult = result;
                        if (this.confirmResult.value) {
                            this.saveData();
                        }
                    });
                }
                else this.saveData();
            }
        },
            function (error) { this.isLoading = false; });
       
    }

    private saveData() {
        this.isLoading = true;
        this.service.InsertUpdateData(this.entity, "StmtConversion").subscribe(result => {
            this.message = result.json();
            if (this.message.status)
                this.onSaveSuccess.emit(this.message);
            else {
                this.showMessage(this.message.lastUserMessage, UserMessages.showMessageTitle, this.message.userMessages);
                this.disableSaveButton = false;
            }
            this.isLoading = false;
        },
            function (error) { this.isLoading = false; });
    }

    private onConversionAmountChange() {
        if (this.entity.stmtConversionInterestEntity.participationsAmount == null)
            this.entity.stmtConversionInterestEntity.participationsAmount = 0;
        if (this.entity.stmtConversionInterestEntity.directCostAmount == null)
            this.entity.stmtConversionInterestEntity.directCostAmount = 0;
        if (this.entity.stmtConversionInterestEntity.intrestBfTermDealAmount == null)
            this.entity.stmtConversionInterestEntity.intrestBfTermDealAmount = 0;
        this.entity.stmtConversionInterestEntity.conversionAmountSum = 0;
        if (this.entity.stmtConversionInterestEntity.includeGrossPartIndicator)
            this.entity.stmtConversionInterestEntity.conversionAmountSum += this.entity.stmtConversionInterestEntity.participationsAmount;
        if (this.entity.stmtConversionInterestEntity.includeDircostIndicator)
            this.entity.stmtConversionInterestEntity.conversionAmountSum += this.entity.stmtConversionInterestEntity.directCostAmount;
        if (this.entity.stmtConversionInterestEntity.includeTermDealIndicator)
            this.entity.stmtConversionInterestEntity.conversionAmountSum += this.entity.stmtConversionInterestEntity.intrestBfTermDealAmount;
        this.CalculateTotalCostOfProductionSum();
    }

    private onAdministrativeFeeChange() {
        if (this.entity.stmtConversionInterestEntity.interestbfPartAdmFee == null)
            this.entity.stmtConversionInterestEntity.interestbfPartAdmFee = 0;
        if (this.entity.stmtConversionInterestEntity.interestBfDirectCostFeeAmount == null)
            this.entity.stmtConversionInterestEntity.interestBfDirectCostFeeAmount = 0;
        if (this.entity.stmtConversionInterestEntity.interestBfTermDealFeeAmount == null)
            this.entity.stmtConversionInterestEntity.interestBfTermDealFeeAmount = 0;
        this.entity.stmtConversionInterestEntity.administrativeFeeSum = 0;
        if (this.entity.stmtConversionInterestEntity.includeGrossPartFeeIndicator)
            this.entity.stmtConversionInterestEntity.administrativeFeeSum += this.entity.stmtConversionInterestEntity.interestbfPartAdmFee;
        if (this.entity.stmtConversionInterestEntity.includeDirectCostFeeIndicator)
            this.entity.stmtConversionInterestEntity.administrativeFeeSum += this.entity.stmtConversionInterestEntity.interestBfDirectCostFeeAmount;
        if (this.entity.stmtConversionInterestEntity.includeTermDealFeeIndicator)
            this.entity.stmtConversionInterestEntity.administrativeFeeSum += this.entity.stmtConversionInterestEntity.interestBfTermDealFeeAmount;
        this.CalculateTotalCostOfProductionSum();
    }

    private CalculateTotalCostOfProductionSum() {
        if (this.entity.stmtConversionInterestEntity.conversionAmountSum == null)
            this.entity.stmtConversionInterestEntity.conversionAmountSum = 0;
        if (this.entity.stmtConversionInterestEntity.administrativeFeeSum == null)
            this.entity.stmtConversionInterestEntity.administrativeFeeSum = 0;
        this.entity.stmtConversionInterestEntity.totalCostOfProductionSum = this.entity.stmtConversionInterestEntity.conversionAmountSum + this.entity.stmtConversionInterestEntity.administrativeFeeSum;
    }

    private onPrincipalAndInterestChange() {
        if (this.entity.stmtConversionInterestEntity.interestBfRecoupedPrincipal == null)
            this.entity.stmtConversionInterestEntity.interestBfRecoupedPrincipal = 0;
        if (this.entity.stmtConversionInterestEntity.interestBfRecoupedInterest == null)
            this.entity.stmtConversionInterestEntity.interestBfRecoupedInterest = 0;
        if (this.entity.stmtConversionInterestEntity.producerShareAmount == null)
            this.entity.stmtConversionInterestEntity.producerShareAmount = 0;
        this.entity.stmtConversionInterestEntity.recoupedPrincipalAndInterestSum = this.entity.stmtConversionInterestEntity.interestBfRecoupedPrincipal + this.entity.stmtConversionInterestEntity.interestBfRecoupedInterest;
        if (((this.entity.stmtConversionInterestEntity.interestBfRecoupedPrincipal) + (this.entity.stmtConversionInterestEntity.interestBfRecoupedInterest)) != (this.entity.stmtConversionInterestEntity.producerShareAmount))
            this.entity.stmtConversionInterestEntity.applyRedPrincipalAndInterestSum = true;
        else
            this.entity.stmtConversionInterestEntity.applyRedPrincipalAndInterestSum = false;
    }

    private onPrincipalChange() {
        if (this.entity.stmtConversionInterestEntity.interestBfRecoupedPrincipal == null)
            this.entity.stmtConversionInterestEntity.interestBfRecoupedPrincipal = 0;
        if (this.entity.stmtConversionInterestEntity.interestBfUnrecoupedPrincipal == null)
            this.entity.stmtConversionInterestEntity.interestBfUnrecoupedPrincipal = 0;
        this.entity.stmtConversionInterestEntity.principalSum = this.entity.stmtConversionInterestEntity.interestBfRecoupedPrincipal + this.entity.stmtConversionInterestEntity.interestBfUnrecoupedPrincipal;
        this.onPrincipalAndInterestChange();
    }

    private onInterestChange() {
        if (this.entity.stmtConversionInterestEntity.interestBfRecoupedInterest == null)
            this.entity.stmtConversionInterestEntity.interestBfRecoupedInterest = 0;
        if (this.entity.stmtConversionInterestEntity.interestBfUnrecoupedInterest == null)
            this.entity.stmtConversionInterestEntity.interestBfUnrecoupedInterest = 0;
        this.entity.stmtConversionInterestEntity.interestSum = this.entity.stmtConversionInterestEntity.interestBfRecoupedInterest + this.entity.stmtConversionInterestEntity.interestBfUnrecoupedInterest;
        this.onPrincipalAndInterestChange();
    }
    private onClickedCancel() {
        this.onclickCancel.emit();
    }
}

class Entity {
    stmtId: number;
    statementItemCode: string;
    rowNumber: number;
    label: string;
    rowLabel: string;
    conversionSourceCode: string;
    sourceAmount: number;
    itdAmount: number;
    controlAmount: number;
    difference: number;
    rowSequenceNumber: number;
    columnNumber: number;
    dayId: number;
    productId: number;
    actionType: string;
    stmtConversionInterestEntity: StmtConversionInterestEntity = new StmtConversionInterestEntity();
}

class StmtConversionInterestEntity {
    versionId: number;
    participationsAmount: number;
    includeGrossPartIndicator: Boolean;
    interestbfPartAdmFee: number;
    includeGrossPartFeeIndicator: Boolean;
    directCostAmount: number;
    includeDircostIndicator: Boolean;
    interestBfDirectCostFeeAmount: number;
    includeDirectCostFeeIndicator: Boolean;
    intrestBfTermDealAmount: number;
    includeTermDealIndicator: Boolean;
    interestBfTermDealFeeAmount: number;
    includeTermDealFeeIndicator: Boolean;
    interestBfRecoupedPrincipal: number;
    interestBfUnrecoupedPrincipal: number;
    interestBfRecoupedInterest: number;
    interestBfUnrecoupedInterest: number;
    producerShareAmount: number;
    interestAsOfDateFormatted: string;
    selectedInterestDate: Date;
    conversionAmountSum: number;
    administrativeFeeSum: number;
    totalCostOfProductionSum: number;
    principalSum: number;
    interestSum: number;
    recoupedPrincipalAndInterestSum: number;
    applyRedPrincipalAndInterestSum: Boolean;
}

