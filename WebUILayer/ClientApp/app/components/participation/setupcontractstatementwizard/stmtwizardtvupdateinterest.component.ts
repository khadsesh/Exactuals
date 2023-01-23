import { Component, ViewContainerRef, Router, NgZone, Output, EventEmitter, Input } from '../../angular.component';
import { BaseComponent, ItemData } from '../../common/base.component';
import { ParisDBService, AuthenticationService } from '../../../../providers/providers.component';
import { DialogService } from '../../kendo.component';
import { GlobalSettings } from '../../../config/global-settings';
import { ToastsManager, ToastOptions } from 'ng2-toastr/ng2-toastr';
import { UserMessages, ToasterType, ApiActionName } from "../../common/constants";
import { AutocompleteService } from "../../../../providers/AutocompleteService";
import { Observable } from "rxjs/Observable";
import { StatementWizardBase, ContractTypes } from './stmtwizardbase.component';
import { forkJoin } from 'rxjs/observable/forkJoin';

@Component({
    selector: 'stmtwizardtvupdateinterest',
    templateUrl: './stmtwizardtvupdateinterest.component.html',
    host: { '(window:resize)': 'onWindowResize($event)' }
})

export class StmtWizardTvUpdateInterestComponent extends StatementWizardBase {
    private autoDataSource: AutoDataSource;
    private localvariables: LocalVariables;
    private listItems: any;

    constructor(public _router: Router, public autoService: AutocompleteService, public aservice: AuthenticationService, public _message: DialogService, public toastr: ToastsManager, public vcr: ViewContainerRef, public toastrOptions: ToastOptions, private globalSettings: GlobalSettings, public service: ParisDBService, public zone: NgZone) {
        super(_router, aservice, _message, toastr, vcr, toastrOptions, service, zone);
        this.entity = new Entity();
        this.localvariables = new LocalVariables();
        this.autoDataSource = new AutoDataSource();
    }

    @Input('WizardInterestItemId') WizardInterestItemId;
    @Input('StmtId') StmtId;
    @Output('onSaveSuccess') onSaveSuccess = new EventEmitter<any>();
    @Output('onClickCancel') onClickCancel = new EventEmitter<any>();

    ngOnInit() {
        this.overrideActualAccessControl(true, false, true);
        this.setWindowAccessId(this.globalSettings);
        this.fillAutoCompleteAndGetDetail();
    }

    private fillAutoCompleteAndGetDetail() {
        this.isLoading = true;
        forkJoin([this.autoService.GetListItemData({ itemData: "INT_RPT_FORMAT", itemValue: 1 }, ApiActionName.GetMarketSystemCodeDescriptionList),
        this.autoService.GetListItemData({ sortOrder: 3 }, "GetInterestRateFreqList"),
        this.autoService.GetListItemData({}, "GetMaxOperatorList"),
        this.service.SearchDataForDetail({ WizardInterestItemId: this.WizardInterestItemId, StmtId: this.StmtId }, "StmtWizardTVUpdateInterest")]).subscribe(results => {
            this.autoDataSource.reportFormatTypeData = results[0].json();
            this.autoDataSource.indexTypeData = results[1].json();
            this.autoDataSource.operatorTypeData = results[2].json();
            this.entity = results[3].json().entity;
            this.postFillResults();
        },
            error => {
                this.isLoading = false;
            });
    }

    private postFillResults() {
        this.isLoading = true;
        this.localvariables.recoupedDate = this.ConvertToDateFormat(this.entity.recoupedDate);
        this.onIndexChange(this.entity.financialIndexCode);
        this.onReportFormatChange(this.entity.reportFormatCode);
        if (this.entity.directCost) {
            if (this.entity.directCost.split("~")[1])
                this.localvariables.applyRedDirectCost = true;
            this.entity.directCost = this.entity.directCost.split("~")[0];
        }
        if (this.entity.directCostAdmFee) {
            if (this.entity.directCostAdmFee.split("~")[1])
                this.localvariables.applyRedDirectCostAdmFee = true;
            this.entity.directCostAdmFee = this.entity.directCostAdmFee.split("~")[0];
        }
        if (this.entity.grossPart) {
            if (this.entity.grossPart.split("~")[1])
                this.localvariables.applyRedGrossPart = true;
            this.entity.grossPart = this.entity.grossPart.split("~")[0];
        }
        if (this.entity.grossPartAdmFee) {
            if (this.entity.grossPartAdmFee.split("~")[1])
                this.localvariables.applyRedGrossPartAdmFee = true;
            this.entity.grossPartAdmFee = this.entity.grossPartAdmFee.split("~")[0];
        }
        if (this.entity.producerShare) {
            if (this.entity.producerShare.split("~")[1])
                this.localvariables.applyRedProducerShare = true;
            this.entity.producerShare = this.entity.producerShare.split("~")[0];
        }
        if (this.entity.producerShareAdj) {
            if (this.entity.producerShareAdj.split("~")[1])
                this.localvariables.applyRedProducerShareAdj = true;
            this.entity.producerShareAdj = this.entity.producerShareAdj.split("~")[0];
        }
        if (this.entity.overBudgetCostNoInt) {
            if (this.entity.overBudgetCostNoInt.split("~")[1])
                this.localvariables.applyRedOverBudgetCostNoInt = true;
            this.entity.overBudgetCostNoInt = this.entity.overBudgetCostNoInt.split("~")[0];
        }
        if (this.entity.directCostAdmRate) {
            if (this.entity.directCostAdmRate.split("~")[1])
                this.localvariables.applyRedDirectCostAdmRate = true;
            this.entity.directCostAdmRate = this.entity.directCostAdmRate.split("~")[0];
        }
        if (this.entity.grossPartAdmRate) {
            if (this.entity.grossPartAdmRate.split("~")[1])
                this.localvariables.applyRedGrossPartAdmRate = true;
            this.entity.grossPartAdmRate = this.entity.grossPartAdmRate.split("~")[0];
        }
        if (this.entity.termDealCosts) {
            if (this.entity.termDealCosts.split("~")[1])
                this.localvariables.applyRedTermDealCosts = true;
            this.entity.termDealCosts = this.entity.termDealCosts.split("~")[0];
        }
        if (this.entity.termDealAdmFee) {
            if (this.entity.termDealAdmFee.split("~")[1])
                this.localvariables.applyRedTermDealAdmFee = true;
            this.entity.termDealAdmFee = this.entity.termDealAdmFee.split("~")[0];
        }
        if (this.entity.termDealAdmRate) {
            if (this.entity.termDealAdmRate.split("~")[1])
                this.localvariables.applyRedTermDealAdmRate = true;
            this.entity.termDealAdmRate = this.entity.termDealAdmRate.split("~")[0];
        }
    }

    private onIndexChange(value) {
        this.entity.financialIndexCode = value;
        this.localvariables.selectedIndexData = this.getItemData(this.autoDataSource.indexTypeData, value, null);
        if (this.localvariables.selectedIndexData == "FLAT RATE") {
            this.localvariables.disableFlatRate = false;
            this.localvariables.disableSource = this.localvariables.disableFrequency = true;
            this.entity.indexRateSourceCode = this.entity.indexRateFreqCode = null;
            this.localvariables.selectedSourceData = this.localvariables.selectedFrequencyData = null;
            this.isLoading = false; 
        }
        else {
            this.localvariables.disableFlatRate = true;
            this.localvariables.disableSource = this.localvariables.disableFrequency = false;
            this.autoService.GetListItemData({ itemValue: this.entity.financialIndexCode, sortOrder: 1 }, "GetInterestRateFreqList").subscribe(result => {
                this.autoDataSource.frequencyTypeData = result.json();
                this.onFrequencyChange(this.autoDataSource.frequencyTypeData[0].itemValue);
            }, errData => { this.isLoading = false; });
        }
    }

    private onFrequencyChange(value) {
        this.entity.indexRateFreqCode = value;
        this.localvariables.selectedFrequencyData = this.getItemData(this.autoDataSource.frequencyTypeData, value, null);
        this.autoService.GetListItemData({ itemValue: this.entity.financialIndexCode, itemData: value, sortOrder: 2 }, "GetInterestRateFreqList").subscribe(result => {
            this.autoDataSource.sourceTypeData = result.json();
            this.onSourceChange(this.autoDataSource.sourceTypeData[0].itemValue);
            this.isLoading = false;
        }, errData => { this.isLoading = false; });
    }

    private onSourceChange(value) {
        this.entity.indexRateSourceCode = value;
        this.localvariables.selectedSourceData = this.getItemData(this.autoDataSource.sourceTypeData, value, null);
    }

    private onReportFormatChange(value) {
        this.entity.reportFormatCode = value;
        this.localvariables.selectedReportFormat = this.getItemData(this.autoDataSource.reportFormatTypeData, value, null);
    }

    private onOperator1Change(value) {
        this.entity.marginOperator1 = value;
    }

    private onOperator2Change(value) {
        this.entity.marginOperator2 = value;
    }

    private onMaxOperator1Change(value) {
        this.entity.maxOperator1 = value;
    }

    private onMaxOperator2Change(value) {
        this.entity.maxOperator2 = value;
    }

    private validateFields() {
        if (this.entity.flatRate && !this.numberRangeValidation(this.entity.flatRate, 0, 99.9999, "Flat Rate"))
            return false;
        if (!this.entity.marginOperator1 && this.entity.marginRate1) {
            this.showMessage("Margin Operator 1 has to be selected to enter Margin Rate1").subscribe(result => {
                this.setFocusAfterValidation("marginOperator1");
            });
            return false;
        }
        if (this.entity.marginOperator1 && (this.entity.marginRate1 != 0 && !this.entity.marginRate1)) {
            this.showMessage("Margin Rate1 has to be entered if Margin Operator1 is selected").subscribe(result => {
                this.setFocusAfterValidation("marginRate1");
            });
            return false;
        }
        if (!this.entity.marginOperator2 && this.entity.marginRate2) {
            this.showMessage("Margin Operator 2 has to be selected to enter Margin Rate2").subscribe(result => {
                this.setFocusAfterValidation("marginRate2");
            });
            return false;
        }
        if (!this.entity.maxOperator1 && this.entity.maxRate1) {
            this.showMessage("Max Operator 1 has to be selected to enter Max Rate1").subscribe(result => {
                this.setFocusAfterValidation("maxOperator1");
            });
            return false;
        }
        if (this.entity.maxOperator1 && (this.entity.maxRate1 != 0 && !this.entity.maxRate1)) {
            this.showMessage("Max Rate1 has to be entered if Max Operator1 is selected").subscribe(result => {
                this.setFocusAfterValidation("maxRate1");
            });
            return false;
        }
        if (!this.entity.maxOperator2 && this.entity.maxRate2) {
            this.showMessage("Max Operator 2 has to be selected to enter Max Rate2").subscribe(result => {
                this.setFocusAfterValidation("maxOperator2");
            });
            return false;
        }
        if (this.entity.minimumRate && !this.numberRangeValidation(this.entity.minimumRate, 0, 99.9999, "Min Rate"))
            return false;
        if (this.entity.maximumRate && !this.numberRangeValidation(this.entity.maximumRate, 0, 99.9999, "Max Rate"))
            return false;
        if (this.entity.maxRate1 && !this.numberRangeValidation(this.entity.maxRate1, 0, 999.9999, "Max Rate1"))
            return false;
        if (this.entity.maxRate2 && !this.numberRangeValidation(this.entity.maxRate2, 0, 999.9999, "Max Rate2"))
            return false;
        if (this.localvariables.applyRedDirectCost) {
            this.showMessage("Direct Cost Principle Options item is not valid").subscribe(result => {
                this.setFocusAfterValidation("DirectCost","HTML");
            });
            return false;
        }
        if (this.localvariables.applyRedDirectCostAdmFee) {
            this.showMessage("Direct Cost Administrative Fees item is not valid").subscribe(result => {
                this.setFocusAfterValidation("DirectAdmFee", "HTML");
            });
            return false;
        }
        if (this.localvariables.applyRedDirectCostAdmRate) {
            this.showMessage("Direct Cost Administrative Rates item is not valid").subscribe(result => {
                this.setFocusAfterValidation("DirectAdmRate", "HTML");
            });
            return false;
        }
        if (this.localvariables.applyRedGrossPart) {
            this.showMessage("Gross Participations Principle Options item is not valid").subscribe(result => {
                this.setFocusAfterValidation("GrossPart", "HTML");
            });
            return false;
        }
        if (this.localvariables.applyRedGrossPartAdmFee) {
            this.showMessage("Gross Participations Administrative Fees item is not valid").subscribe(result => {
                this.setFocusAfterValidation("GrossAdmFee", "HTML");
            });
            return false;
        }
        if (this.localvariables.applyRedGrossPartAdmRate) {
            this.showMessage("Gross Participations Administrative Rates item is not valid").subscribe(result => {
                this.setFocusAfterValidation("GrossAdmRate", "HTML");
            });
            return false;
        }
        if (this.localvariables.applyRedTermDealCosts) {
            this.showMessage("Term Deal Costs Principle Options item is not valid").subscribe(result => {
                this.setFocusAfterValidation("TermsPart", "HTML");
            });
            return false;
        }
        if (this.localvariables.applyRedTermDealAdmFee) {
            this.showMessage("Term Deal Costs Administrative Fees item is not valid").subscribe(result => {
                this.setFocusAfterValidation("TermsAdmFee", "HTML");
            });
            return false;
        }
        if (this.localvariables.applyRedTermDealAdmRate) {
            this.showMessage("Term Deal Costs Administrative Rates item is not valid").subscribe(result => {
                this.setFocusAfterValidation("TermsRate", "HTML");
            });
            return false;
        }
        if (this.localvariables.applyRedOverBudgetCostNoInt) {
            this.showMessage("Over Budget item is not valid").subscribe(result => {
                this.setFocusAfterValidation("OverBudget", "HTML");
            });
            return false;
        }
        if (this.localvariables.applyRedProducerShare) {
            this.showMessage("Producer Share item is not valid").subscribe(result => {
                this.setFocusAfterValidation("ProdShr", "HTML");
            });
            return false;
        }
        if (this.localvariables.applyRedProducerShareAdj) {
            this.showMessage("Producer Share Adjustment item is not valid").subscribe(result => {
                this.setFocusAfterValidation("ProdShrAdj", "HTML");
            });
            return false;
        }
        return true;
    }

    private checkFormValid() {
        return ((this.localvariables.selectedIndexData != "FLAT RATE" && !this.localvariables.selectedFrequencyData) || (this.localvariables.selectedIndexData != "FLAT RATE" && !this.localvariables.selectedSourceData) || !this.localvariables.selectedIndexData || !this.localvariables.selectedReportFormat || !this.entity.directCost || !this.entity.directCostAdj || !this.entity.directCostAdmFee ||
            !this.entity.grossPart || !this.entity.grossPartAdmFee || !this.entity.grossPartAdmRate ||
            !this.entity.termDealCosts || !this.entity.termDealAdmFee || !this.entity.termDealAdmRate ||
            !this.entity.overBudgetCostNoInt || !this.entity.producerShare || !this.entity.producerShareAdj)
    }

    private onClickSave() {
        if (this.validateFields())
            this.onSaveUpdateInterest();
        else
            return false;
    }

    public onSaveUpdateInterest() {
        this.disableSaveButton = true;
        this.isLoading = true;
        this.entity.Flag = this.ActionFlags.Update;
        this.service.InsertUpdateData(this.entity, "StmtWizardTVUpdateInterest").subscribe(result => {
            this.message = result.json();
            this.disableSaveButton = false;
            if (this.message.status) {
                this.showToastrMessage(this.message.lastUserMessage, '', ToasterType.Success);
                this.onSaveSuccess.emit();
            }
            else
                this.showMessage(this.message.lastUserMessage, UserMessages.showMessageTitle, this.message.userMessages);
            this.isLoading = false;
            this.setButtonAccessFromActualPageMatrix();
        },
            function (error) { this.isLoading = false; this.setButtonAccessFromActualPageMatrix(); });
    }

    private onClickedCancel() {
        this.onClickCancel.emit();
    }

    private onChangeRecoupDate(value) {
        this.localvariables.recoupedDate = value;
        this.entity.recoupedDate = this.ConvertToStringDateFormatFullLength(value);
    }
}

class Entity {
    wizardInterestItemId: number;
    versionId: number;
    stmtId: number;
    itemCode: string;
    stmtItemDescription: string;
    itemCategoryCode: number;
    companyStkRoleId: number;
    reportFormatCode: number;
    nterestFormulaMidInd: number;
    daysInYearInd: number;
    financialIndexCode: number;
    indexRateFreqCode: number;
    indexRateSourceCode: number;
    flatRate: number;
    marginOperator1: string;
    marginRate1: number;
    marginOperator2: string
    marginRate2: number;
    minimumRate: number;
    maximumRate: number;
    maxRate1: number;
    maxRate2: number;
    maxOperator1: string;
    maxOperator2: string;
    adjRate: string;
    directCost: string;
    directCostAdj: string;
    directCostAdmFee: string;
    grossPart: string;
    includeGrossPartInd: boolean;
    grossPartAdmFee: string;
    producerShare: string;
    producerShareAdj: string;
    termDealCostsNoInt: string;
    overBudgetCostNoInt: string;
    corporateName: string;
    commonCode: string;
    excludeInd: boolean;
    totalOnlyInd: boolean;
    directCostAdmRate: string;
    grossPartAdmRate: string;
    termDealCosts: string;
    termDealAdmFee: string;
    termDealAdmRate: string;
    recoupedDate: string;
    includeDirectCostInd: boolean;
    includeDirectCostFeeInd: boolean;
    includeGrossPartFeeInd: boolean;
    includeTermDealInd: boolean;
    includeTermDealFeeInd: boolean;
    recoupInd: boolean;
    tVInd: boolean;
    revertToTemplate: boolean;
}

class LocalVariables {
    selectedIndexData: string;
    selectedFrequencyData: string;
    selectedSourceData: string;
    selectedReportFormat: string;
    applyRedDirectCost: boolean = false;
    applyRedDirectCostAdmFee: boolean = false;
    applyRedGrossPart: boolean = false;
    applyRedGrossPartAdmFee: boolean = false;
    applyRedProducerShare: boolean = false;
    applyRedProducerShareAdj: boolean = false;
    applyRedOverBudgetCostNoInt: boolean = false;
    applyRedDirectCostAdmRate: boolean = false;
    applyRedGrossPartAdmRate: boolean = false;
    applyRedTermDealCosts: boolean = false;
    applyRedTermDealAdmFee: boolean = false;
    applyRedTermDealAdmRate: boolean = false;
    disableFrequency: boolean = false;
    disableSource: boolean = false;
    disableFlatRate: boolean = false;
    recoupedDate: Date;
}

class AutoDataSource {
    reportFormatTypeData: Array<ItemData>;
    indexTypeData: Array<ItemData>;
    frequencyTypeData: Array<ItemData>;
    sourceTypeData: Array<ItemData>;
    operatorTypeData: Array<ItemData>;
}