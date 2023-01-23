import { Component, ViewContainerRef, AfterViewInit, Input, Output, EventEmitter, Router } from '../../angular.component';
import { BaseComponent, ItemData } from '../../common/base.component';
import { ParisDBService, AuthenticationService, AutocompleteService } from '../../../../providers/providers.component';
import { DialogService } from "../../kendo.component";
import { ToastsManager, ToastOptions } from 'ng2-toastr/ng2-toastr';
import { ToasterType, UserMessages, Formats, ApiActionName } from '../../common/constants';
import { forkJoin } from 'rxjs/observable/forkJoin';
import { Observable } from "rxjs/Observable";
@Component({
    selector: 'setupstmtItemHier-calcproductioncostinterest',
    templateUrl: './itemhiercalculateproductioncostinterest.component.html',
    host: { '(window:resize)': 'onWindowResize($event)' }
})

export class SetupStmtItemHierCalcProductionCostInterestComponent extends BaseComponent {
    private flyOffMode: string = '';
    private tempFlyoffRow: any;
    private autoDataSource: AutoDataSource;
    private showDependency: Boolean;
    @Input('mode') mode;
    @Input('versionId') versionId;
    @Input('header') header;
    @Input('itemCode') itemCode;
    @Input('kpScrollHeight') kpScrollHeight;
    @Output('onSaveSuccess') onSaveSuccess = new EventEmitter<any>();
    @Output('onDeleteSuccess') onDeleteSuccess = new EventEmitter<any>();
    @Output('onclickCancel') onclickCancel = new EventEmitter<any>();

    constructor(public router: Router, public aservice: AuthenticationService, public _message: DialogService, public toastr: ToastsManager, public vcr: ViewContainerRef, public toastrOptions: ToastOptions, public service: ParisDBService, private autoservice: AutocompleteService) {
        super(router, aservice, _message, toastr, vcr, toastrOptions, service);
        this.isLoading = true;
        this.entity = new Entity();
        this.autoDataSource = new AutoDataSource();
        this.controllerName = 'SetupStmtItemHierarchy';
    }

    ngOnInit() {
        this.setEntity();
        this.fillAutocomplete();
    }

    private fillAutocomplete() {
        forkJoin([this.autoservice.GetListItemData({ ItemData: 'ITEM_CATEGORY' }, ApiActionName.GetSystemCodeListCommonCode),
        this.autoservice.GetListItemData({ itemData: "INT_RPT_FORMAT", itemValue: 1 }, ApiActionName.GetMarketSystemCodeDescriptionList),
        this.autoservice.GetListItemData({ sortOrder: 3 }, ApiActionName.GetInterestRateFreqList),
        this.autoservice.GetListItemData({}, ApiActionName.GetMaxOperatorList)]).subscribe(results => {
            this.autoDataSource.CategoryData = results[0].json();
            this.autoDataSource.ReportFormatData = results[1].json();
            this.autoDataSource.IndexData = results[2].json();
            this.autoDataSource.OperatorData = results[3].json();
            this.getSelectedRecord();
            this.isLoading = false;
        }, errData => { this.isLoading = false });
    }

    private setEntity() {
        let selectedNode = localStorage.getItem("selectedSetupStmtItemHierarchy") ? JSON.parse(localStorage.getItem("selectedSetupStmtItemHierarchy")) : null;
        let selectedSetupStmtNode = localStorage.getItem("selectedSetupStmtNode") ? JSON.parse(localStorage.getItem("selectedSetupStmtNode")) : null;
        let selectedContractGroup = localStorage.getItem("selectedContractGroup") ? JSON.parse(localStorage.getItem("selectedContractGroup")) : null;
        this.entity.contractId = selectedContractGroup.contractId;
        this.entity.statementId = selectedSetupStmtNode.rootId;
        this.entity.nodeType = selectedNode.nodeType;
        this.entity.nodeId = selectedNode.nodeId;
        this.entity.nodeId1 = selectedNode.nodeId1;
        this.entity.nodeParentId1 = selectedNode.nodeParentId1;
        this.entity.versionId = this.versionId;
        this.entity.flag = this.mode == "Add" ? this.ActionFlags.Add : this.ActionFlags.Update;
    }

    private getSelectedRecord(): void {
        this.isLoading = true;
        this.service.SearchDataForDetail({ versionId: this.mode == "Add" ? null : this.versionId, statementId: this.entity.statementId, nodeType: this.entity.nodeType }, this.controllerName).subscribe(result => {
            if (result.json().message.status)
                this.setLocalvariables(result.json().entity);
            else
                this.showMessage(result.json().message.lastUserMessage, UserMessages.showMessageTitle, result.json().message.userMessages);
            this.isLoading = false;
        },
            function (error) { this.isLoading = false; });

    }

    private postFillResults() {
        this.isLoading = true;
        if (this.mode != "Add")
            this.onIndexChange(this.entity.itemHierCalculateProductCostInterestEntity.financialIndexCode);
        if (this.entity.itemHierCalculateProductCostInterestEntity.directCost) {
            if (this.entity.itemHierCalculateProductCostInterestEntity.directCost.split("~")[1])
                this.entity.itemHierCalculateProductCostInterestEntity.applyRedDirectCost = true;
            this.entity.itemHierCalculateProductCostInterestEntity.directCost = this.entity.itemHierCalculateProductCostInterestEntity.directCost.split("~")[0];
        }
        if (this.entity.itemHierCalculateProductCostInterestEntity.directCostAdministrativeFee) {
            if (this.entity.itemHierCalculateProductCostInterestEntity.directCostAdministrativeFee.split("~")[1])
                this.entity.itemHierCalculateProductCostInterestEntity.applyRedDirectCostAdmFee = true;
            this.entity.itemHierCalculateProductCostInterestEntity.directCostAdministrativeFee = this.entity.itemHierCalculateProductCostInterestEntity.directCostAdministrativeFee.split("~")[0];
        }
        if (this.entity.itemHierCalculateProductCostInterestEntity.grossPart) {
            if (this.entity.itemHierCalculateProductCostInterestEntity.grossPart.split("~")[1])
                this.entity.itemHierCalculateProductCostInterestEntity.applyRedGrossPart = true;
            this.entity.itemHierCalculateProductCostInterestEntity.grossPart = this.entity.itemHierCalculateProductCostInterestEntity.grossPart.split("~")[0];
        }
        if (this.entity.itemHierCalculateProductCostInterestEntity.grossPartAdministrativeFee) {
            if (this.entity.itemHierCalculateProductCostInterestEntity.grossPartAdministrativeFee.split("~")[1])
                this.entity.itemHierCalculateProductCostInterestEntity.applyRedGrossPartAdmFee = true;
            this.entity.itemHierCalculateProductCostInterestEntity.grossPartAdministrativeFee = this.entity.itemHierCalculateProductCostInterestEntity.grossPartAdministrativeFee.split("~")[0];
        }
        if (this.entity.itemHierCalculateProductCostInterestEntity.producerShare) {
            if (this.entity.itemHierCalculateProductCostInterestEntity.producerShare.split("~")[1])
                this.entity.itemHierCalculateProductCostInterestEntity.applyRedProducerShare = true;
            this.entity.itemHierCalculateProductCostInterestEntity.producerShare = this.entity.itemHierCalculateProductCostInterestEntity.producerShare.split("~")[0];
        }
        if (this.entity.itemHierCalculateProductCostInterestEntity.producerShareAdj) {
            if (this.entity.itemHierCalculateProductCostInterestEntity.producerShareAdj.split("~")[1])
                this.entity.itemHierCalculateProductCostInterestEntity.applyRedProducerShareAdj = true;
            this.entity.itemHierCalculateProductCostInterestEntity.producerShareAdj = this.entity.itemHierCalculateProductCostInterestEntity.producerShareAdj.split("~")[0];
        }
        if (this.entity.itemHierCalculateProductCostInterestEntity.overBudgetCostNoInt) {
            if (this.entity.itemHierCalculateProductCostInterestEntity.overBudgetCostNoInt.split("~")[1])
                this.entity.itemHierCalculateProductCostInterestEntity.applyRedOverBudgetCostNoInt = true;
            this.entity.itemHierCalculateProductCostInterestEntity.overBudgetCostNoInt = this.entity.itemHierCalculateProductCostInterestEntity.overBudgetCostNoInt.split("~")[0];
        }
        if (this.entity.itemHierCalculateProductCostInterestEntity.directCostAdministrativeRate) {
            if (this.entity.itemHierCalculateProductCostInterestEntity.directCostAdministrativeRate.split("~")[1])
                this.entity.itemHierCalculateProductCostInterestEntity.applyRedDirectCostAdmRate = true;
            this.entity.itemHierCalculateProductCostInterestEntity.directCostAdministrativeRate = this.entity.itemHierCalculateProductCostInterestEntity.directCostAdministrativeRate.split("~")[0];
        }
        if (this.entity.itemHierCalculateProductCostInterestEntity.grossPartAdministrativeRate) {
            if (this.entity.itemHierCalculateProductCostInterestEntity.grossPartAdministrativeRate.split("~")[1])
                this.entity.itemHierCalculateProductCostInterestEntity.applyRedGrossPartAdmRate = true;
            this.entity.itemHierCalculateProductCostInterestEntity.grossPartAdministrativeRate = this.entity.itemHierCalculateProductCostInterestEntity.grossPartAdministrativeRate.split("~")[0];
        }
        if (this.entity.itemHierCalculateProductCostInterestEntity.termDealCosts) {
            if (this.entity.itemHierCalculateProductCostInterestEntity.termDealCosts.split("~")[1])
                this.entity.itemHierCalculateProductCostInterestEntity.applyRedTermDealCosts = true;
            this.entity.itemHierCalculateProductCostInterestEntity.termDealCosts = this.entity.itemHierCalculateProductCostInterestEntity.termDealCosts.split("~")[0];
        }
        if (this.entity.itemHierCalculateProductCostInterestEntity.termDealAdministrativeFee) {
            if (this.entity.itemHierCalculateProductCostInterestEntity.termDealAdministrativeFee.split("~")[1])
                this.entity.itemHierCalculateProductCostInterestEntity.applyRedTermDealAdmFee = true;
            this.entity.itemHierCalculateProductCostInterestEntity.termDealAdministrativeFee = this.entity.itemHierCalculateProductCostInterestEntity.termDealAdministrativeFee.split("~")[0];
        }
        if (this.entity.itemHierCalculateProductCostInterestEntity.termDealAdministrativeRate) {
            if (this.entity.itemHierCalculateProductCostInterestEntity.termDealAdministrativeRate.split("~")[1])
                this.entity.itemHierCalculateProductCostInterestEntity.applyRedTermDealAdmRate = true;
            this.entity.itemHierCalculateProductCostInterestEntity.termDealAdministrativeRate = this.entity.itemHierCalculateProductCostInterestEntity.termDealAdministrativeRate.split("~")[0];
        }
        this.getInputfocusElem();
        this.isLoading = false;
    }

    private onIndexChange(value) {
        this.entity.itemHierCalculateProductCostInterestEntity.financialIndexCode = value;
        this.entity.itemHierCalculateProductCostInterestEntity.selectedIndexData = this.getItemData(this.autoDataSource.IndexData, value, null);
        if (this.entity.itemHierCalculateProductCostInterestEntity.selectedIndexData == "FLAT RATE") {
            this.entity.itemHierCalculateProductCostInterestEntity.disableSource = this.entity.itemHierCalculateProductCostInterestEntity.disableFrequency = true;
            this.entity.itemHierCalculateProductCostInterestEntity.indexRateSourceCode = this.entity.itemHierCalculateProductCostInterestEntity.indexRateFreqCode = null;
            this.entity.itemHierCalculateProductCostInterestEntity.selectedSourceData = this.entity.itemHierCalculateProductCostInterestEntity.selectedFrequencyData = null;
        }
        else {
            this.entity.itemHierCalculateProductCostInterestEntity.disableSource = this.entity.itemHierCalculateProductCostInterestEntity.disableFrequency = false;
            this.autoservice.GetListItemData({ itemValue: this.entity.itemHierCalculateProductCostInterestEntity.financialIndexCode, sortOrder: 1 }, ApiActionName.GetInterestRateFreqList).subscribe(result => {
                this.autoDataSource.frequencyData = result.json();
                this.onFrequencyDataChange(this.autoDataSource.frequencyData[0].itemValue);
                this.isLoading = false;
            }, errData => { this.isLoading = false; });
        }
    }

    private onFrequencyDataChange(value) {
        this.entity.itemHierCalculateProductCostInterestEntity.indexRateFreqCode = value;
        this.entity.itemHierCalculateProductCostInterestEntity.selectedFrequencyData = this.getItemData(this.autoDataSource.frequencyData, value, null);
        this.autoservice.GetListItemData({ itemValue: this.entity.itemHierCalculateProductCostInterestEntity.financialIndexCode, itemData: value, sortOrder: 2 }, ApiActionName.GetInterestRateFreqList).subscribe(result => {
            this.autoDataSource.SourceData = result.json();
            this.onSourceChange(this.autoDataSource.SourceData[0].itemValue);
            this.isLoading = false;
        }, errData => { this.isLoading = false; });
    }

    private setLocalvariables(resultEntity) {
        this.entity.itemHierCalculateProductCostInterestEntity = resultEntity.itemHierCalculateProductCostInterestEntity;
        this.entity.itemHierCalculateProductCostInterestEntity.effectiveDate = this.ConvertToDateFormat(resultEntity.itemHierCalculateProductCostInterestEntity.effectiveDateFormatted);
        this.entity.itemHierCalculateProductCostInterestEntity.expirationDate = this.ConvertToDateFormat(resultEntity.itemHierCalculateProductCostInterestEntity.expirationDateFormatted);
        this.entity.itemHierCalculateProductCostInterestEntity.recoupedDate = this.ConvertToDateFormat(resultEntity.itemHierCalculateProductCostInterestEntity.recoupedDateFormatted);
        this.entity.itemHierCalculateProductCostInterestEntity.intStartDate = this.ConvertToDateFormat(resultEntity.itemHierCalculateProductCostInterestEntity.intStartDateFormatted);
        this.entity.itemHierCalculateProductCostInterestEntity.selectedCategoryData = this.getItemData(this.autoDataSource.CategoryData, this.entity.itemHierCalculateProductCostInterestEntity.itemCategoryCode, null);
        this.entity.itemHierCalculateProductCostInterestEntity.selectedReportFormat = this.getItemData(this.autoDataSource.ReportFormatData, this.entity.itemHierCalculateProductCostInterestEntity.reportFormatCode, null);
        this.entity.itemHierCalculateProductCostInterestEntity.selectedFrequencyData = this.getItemData(this.autoDataSource.frequencyData, this.entity.itemHierCalculateProductCostInterestEntity.indexRateFreqCode, null);
        this.entity.itemHierCalculateProductCostInterestEntity.selectedIndexData = this.getItemData(this.autoDataSource.IndexData, this.entity.itemHierCalculateProductCostInterestEntity.financialIndexCode, null);
        this.entity.itemHierCalculateProductCostInterestEntity.recoupedInd == '0' ? this.entity.itemHierCalculateProductCostInterestEntity.recoupedIndOfBoolType = false : this.entity.itemHierCalculateProductCostInterestEntity.recoupedIndOfBoolType = true;
        this.entity.itemHierCalculateProductCostInterestEntity.tvInd == '0' ? this.entity.itemHierCalculateProductCostInterestEntity.tvIndOfBoolType = false : this.entity.itemHierCalculateProductCostInterestEntity.tvIndOfBoolType = true;
        if (this.mode == "Add") {
            this.entity.itemHierCalculateProductCostInterestEntity.totalOnlyIndicator = true;
            this.entity.itemHierCalculateProductCostInterestEntity.interestFormulaMidIndicator = true;
            this.entity.itemHierCalculateProductCostInterestEntity.daysInYear360Indicator = true;
            this.entity.itemHierCalculateProductCostInterestEntity.effectiveDateFormatted = JSON.parse(localStorage.getItem("selectedContractGroup")).effectiveDate;
            this.entity.itemHierCalculateProductCostInterestEntity.effectiveDate = this.ConvertToDateFormat(this.entity.itemHierCalculateProductCostInterestEntity.effectiveDateFormatted);
            if (!this.entity.itemHierCalculateProductCostInterestEntity.tvIndOfBoolType) {
                this.entity.itemHierCalculateProductCostInterestEntity.includeTermDealIndicator = true;
                this.entity.itemHierCalculateProductCostInterestEntity.includeDirectCostFeeIndicator = true;
                this.entity.itemHierCalculateProductCostInterestEntity.includeGrossPartFeeIndicator = true;
                this.entity.itemHierCalculateProductCostInterestEntity.includeTermDealFeeIndicator = true;
            }
        }
        this.postFillResults();
        this.getInputfocusElem();
    }

    private onEffectiveDateClear() {
        this.entity.itemHierCalculateProductCostInterestEntity.effectiveDateFormatted = this.entity.itemHierCalculateProductCostInterestEntity.effectiveDate = null;
    }

    private onEffectiveDateChange(value) {
        this.entity.itemHierCalculateProductCostInterestEntity.effectiveDate = value;
        this.entity.itemHierCalculateProductCostInterestEntity.effectiveDateFormatted = value ? this.ConvertToStringDateFormatFullLength(value) : null;
    }

    private onExpirationDateClear() {
        this.entity.itemHierCalculateProductCostInterestEntity.expirationDate = this.entity.itemHierCalculateProductCostInterestEntity.expirationDateFormatted = null;
    }

    private onExpirationDateChange(value) {
        this.entity.itemHierCalculateProductCostInterestEntity.expirationDate = value;
        this.entity.itemHierCalculateProductCostInterestEntity.expirationDateFormatted = value ? this.ConvertToStringDateFormatFullLength(value) : null;
    }

    private onIntStartDateClear() {
        this.entity.itemHierCalculateProductCostInterestEntity.intStartDate = this.entity.itemHierCalculateProductCostInterestEntity.intStartDateFormatted = null;
    }

    private onIntStartDateChange(value) {
        this.entity.itemHierCalculateProductCostInterestEntity.intStartDate = value;
        this.entity.itemHierCalculateProductCostInterestEntity.intStartDateFormatted = value ? this.ConvertToStringDateFormatFullLength(value) : null;
    }

    private onRecoupedDateClear() {
        this.entity.itemHierCalculateProductCostInterestEntity.recoupedDate = this.entity.itemHierCalculateProductCostInterestEntity.recoupedDateFormatted = null;
    }

    private onRecoupedDateChange(value) {
        this.entity.itemHierCalculateProductCostInterestEntity.recoupedDate = value;
        this.entity.itemHierCalculateProductCostInterestEntity.recoupedDateFormatted = value ? this.ConvertToStringDateFormatFullLength(value) : null;
    }

    private onReportFormatDataChange(value) {
        this.entity.itemHierCalculateProductCostInterestEntity.reportFormatCode = value;
        this.entity.itemHierCalculateProductCostInterestEntity.selectedReportFormat = this.getItemData(this.autoDataSource.ReportFormatData, value, null);
        if (this.entity.itemHierCalculateProductCostInterestEntity.selectedReportFormat == "Television - Direct Cost") {
            this.entity.itemHierCalculateProductCostInterestEntity.includeDirectCostIndicator = true;
            this.entity.itemHierCalculateProductCostInterestEntity.includeGrossPartIndicator = false;
            this.entity.itemHierCalculateProductCostInterestEntity.tvIndOfBoolType = true;
        }
        else if (this.entity.itemHierCalculateProductCostInterestEntity.selectedReportFormat == "Television - Cost Deficit") {
            this.entity.itemHierCalculateProductCostInterestEntity.includeDirectCostIndicator = true;
            this.entity.itemHierCalculateProductCostInterestEntity.includeGrossPartIndicator = true;
            this.entity.itemHierCalculateProductCostInterestEntity.tvIndOfBoolType = true;
        }
        else {
            this.entity.itemHierCalculateProductCostInterestEntity.includeDirectCostIndicator = false;
            this.entity.itemHierCalculateProductCostInterestEntity.includeGrossPartIndicator = false;
            this.entity.itemHierCalculateProductCostInterestEntity.tvIndOfBoolType = false;
        }
    }

    private onSourceChange(value) {
        this.entity.itemHierCalculateProductCostInterestEntity.indexRateSourceCode = value;
        this.entity.itemHierCalculateProductCostInterestEntity.selectedSourceData = this.getItemData(this.autoDataSource.SourceData, value, null);
    }

    private onOperator1Change(value) {
        this.entity.itemHierCalculateProductCostInterestEntity.marginOperator1 = value;
    }

    private onOperator2Change(value) {
        this.entity.itemHierCalculateProductCostInterestEntity.marginOperator2 = value;
    }

    private onMaxOperator1Change(value) {
        this.entity.itemHierCalculateProductCostInterestEntity.maxoperator1 = value;
    }

    private onMaxOperator2Change(value) {
        this.entity.itemHierCalculateProductCostInterestEntity.maxoperator2 = value;
    }

    private checkFormValid() {
        return ((this.entity.itemHierCalculateProductCostInterestEntity.selectedIndexData != "FLAT RATE" && !this.entity.itemHierCalculateProductCostInterestEntity.selectedFrequencyData) ||
            (this.entity.itemHierCalculateProductCostInterestEntity.selectedIndexData != "FLAT RATE" && !this.entity.itemHierCalculateProductCostInterestEntity.selectedSourceData) ||
            !this.entity.itemHierCalculateProductCostInterestEntity.selectedIndexData || !this.entity.itemHierCalculateProductCostInterestEntity.selectedReportFormat ||
            !this.entity.itemHierCalculateProductCostInterestEntity.itemCode || !this.entity.itemHierCalculateProductCostInterestEntity.stmtItemDescription || !this.entity.itemHierCalculateProductCostInterestEntity.effectiveDateFormatted
            || !this.entity.itemHierCalculateProductCostInterestEntity.directCost || !this.entity.itemHierCalculateProductCostInterestEntity.directCostAdministrativeFee || !this.entity.itemHierCalculateProductCostInterestEntity.directCostAdministrativeRate ||
            !this.entity.itemHierCalculateProductCostInterestEntity.grossPart || !this.entity.itemHierCalculateProductCostInterestEntity.grossPartAdministrativeFee || !this.entity.itemHierCalculateProductCostInterestEntity.grossPartAdministrativeRate ||
            !this.entity.itemHierCalculateProductCostInterestEntity.termDealCosts || !this.entity.itemHierCalculateProductCostInterestEntity.termDealAdministrativeFee || !this.entity.itemHierCalculateProductCostInterestEntity.termDealAdministrativeRate ||
            !this.entity.itemHierCalculateProductCostInterestEntity.overBudgetCostNoInt || !this.entity.itemHierCalculateProductCostInterestEntity.producerShare || !this.entity.itemHierCalculateProductCostInterestEntity.producerShareAdj)
    }

    private validateFields() {
        if (!this.IsAlphaNumeric(this.entity.itemHierCalculateProductCostInterestEntity.itemCode)) {
            this.showMessage('ItemCode accepts only Alpha Numeric').subscribe(result => {
                this.setFocusAfterValidation("itemtxt", "HTML");
            });
            return false;
        }
        if (this.entity.itemHierCalculateProductCostInterestEntity.flatRate && !this.numberRangeValidation(this.entity.itemHierCalculateProductCostInterestEntity.flatRate, 0, 99.9999, "Flat Rate"))
            return false;
        if (!this.entity.itemHierCalculateProductCostInterestEntity.marginOperator1 && this.entity.itemHierCalculateProductCostInterestEntity.marginRate1) {
            this.showMessage("Margin Operator 1 has to be selected to enter Margin Rate1").subscribe(result => {
                this.setFocusAfterValidation("marginOperator1");
            });
            return false;
        }
        if (this.entity.itemHierCalculateProductCostInterestEntity.marginOperator1 && (this.entity.itemHierCalculateProductCostInterestEntity.marginRate1 != 0 && !this.entity.itemHierCalculateProductCostInterestEntity.marginRate1)) {
            this.showMessage("Margin Rate1 has to be entered if Margin Operator1 is selected").subscribe(result => {
                this.setFocusAfterValidation("marginRate1");
            });
            return false;
        }
        if (!this.entity.itemHierCalculateProductCostInterestEntity.marginOperator2 && this.entity.itemHierCalculateProductCostInterestEntity.marginRate2) {
            this.showMessage("Margin Operator 2 has to be selected to enter Margin Rate2").subscribe(result => {
                this.setFocusAfterValidation("marginOperator2");
            });
            return false;
        }
        if (!this.entity.itemHierCalculateProductCostInterestEntity.maxoperator1 && this.entity.itemHierCalculateProductCostInterestEntity.maxRate1) {
            this.showMessage("Max Operator 1 has to be selected to enter Max Rate1").subscribe(result => {
                this.setFocusAfterValidation("maxoperator1");
            });
            return false;
        }
        if (this.entity.itemHierCalculateProductCostInterestEntity.maxoperator1 && (this.entity.itemHierCalculateProductCostInterestEntity.maxRate1 != 0 && !this.entity.itemHierCalculateProductCostInterestEntity.maxRate1)) {
            this.showMessage("Max Rate1 has to be entered if Max Operator1 is selected").subscribe(result => {
                this.setFocusAfterValidation("maxRate1");
            });
            return false;
        }
        if (!this.entity.itemHierCalculateProductCostInterestEntity.maxoperator2 && this.entity.itemHierCalculateProductCostInterestEntity.maxRate2) {
            this.showMessage("Max Operator 2 has to be selected to enter Max Rate2").subscribe(result => {
                this.setFocusAfterValidation("maxoperator2");
            });
            return false;
        }
        if (this.entity.itemHierCalculateProductCostInterestEntity.minimumRate && !this.numberRangeValidation(this.entity.itemHierCalculateProductCostInterestEntity.minimumRate, 0, 99.9999, "Min Rate"))
            return false;
        if (this.entity.itemHierCalculateProductCostInterestEntity.maximumRate && !this.numberRangeValidation(this.entity.itemHierCalculateProductCostInterestEntity.maximumRate, 0, 99.9999, "Max Rate"))
            return false;
        if (this.entity.itemHierCalculateProductCostInterestEntity.maxRate1 && !this.numberRangeValidation(this.entity.itemHierCalculateProductCostInterestEntity.maxRate1, 0, 999.9999, "Max Rate1"))
            return false;
        if (this.entity.itemHierCalculateProductCostInterestEntity.maxRate2 && !this.numberRangeValidation(this.entity.itemHierCalculateProductCostInterestEntity.maxRate2, 0, 999.9999, "Max Rate2"))
            return false;
        if (this.entity.itemHierCalculateProductCostInterestEntity.applyRedDirectCost) {
            this.showMessage("Direct Cost Principle Options item is not valid").subscribe(result => {
                this.setFocusAfterValidation("directCost", "HTML");
            });
            return false;
        }
        if (this.entity.itemHierCalculateProductCostInterestEntity.applyRedDirectCostAdmFee) {
            this.showMessage("Direct Cost Administrative Fees item is not valid").subscribe(result => {
                this.setFocusAfterValidation("directCostAdministrativeFee", "HTML");
            });
            return false;
        }
        if (this.entity.itemHierCalculateProductCostInterestEntity.applyRedDirectCostAdmRate) {
            this.showMessage("Direct Cost Administrative Rates item is not valid").subscribe(result => {
                this.setFocusAfterValidation("directCostAdministrativeRate", "HTML");
            });
            return false;
        }
        if (this.entity.itemHierCalculateProductCostInterestEntity.applyRedGrossPart) {
            this.showMessage("Gross Participations Principle Options item is not valid").subscribe(result => {
                this.setFocusAfterValidation("grossPart", "HTML");
            });
            return false;
        }
        if (this.entity.itemHierCalculateProductCostInterestEntity.applyRedGrossPartAdmFee) {
            this.showMessage("Gross Participations Administrative Fees item is not valid").subscribe(result => {
                this.setFocusAfterValidation("grossPartAdministrativeFee", "HTML");
            });
            return false;
        }
        if (this.entity.itemHierCalculateProductCostInterestEntity.applyRedGrossPartAdmRate) {
            this.showMessage("Gross Participations Administrative Rates item is not valid").subscribe(result => {
                this.setFocusAfterValidation("grossPartAdministrativeRate", "HTML");
            });
            return false;
        }
        if (this.entity.itemHierCalculateProductCostInterestEntity.applyRedTermDealCosts) {
            this.showMessage("Term Deal Costs Principle Options item is not valid").subscribe(result => {
                this.setFocusAfterValidation("termDealCosts", "HTML");
            });
            return false;
        }
        if (this.entity.itemHierCalculateProductCostInterestEntity.applyRedTermDealAdmFee) {
            this.showMessage("Term Deal Costs Administrative Fees item is not valid").subscribe(result => {
                this.setFocusAfterValidation("termDealAdministrativeFee", "HTML");
            });
            return false;
        }
        if (this.entity.itemHierCalculateProductCostInterestEntity.applyRedTermDealAdmRate) {
            this.showMessage("Term Deal Costs Administrative Rates item is not valid").subscribe(result => {
                this.setFocusAfterValidation("termDealAdministrativeRate", "HTML");
            });
            return false;
        }
        if (this.entity.itemHierCalculateProductCostInterestEntity.applyRedOverBudgetCostNoInt) {
            this.showMessage("Over Budget item is not valid").subscribe(result => {
                this.setFocusAfterValidation("overBudget", "HTML");
            });
            return false;
        }
        if (this.entity.itemHierCalculateProductCostInterestEntity.applyRedProducerShare) {
            this.showMessage("Producer Share item is not valid").subscribe(result => {
                this.setFocusAfterValidation("producerShare", "HTML");
            });
            return false;
        }
        if (this.entity.itemHierCalculateProductCostInterestEntity.applyRedProducerShareAdj) {
            this.showMessage("Producer Share Adjustment item is not valid").subscribe(result => {
                this.setFocusAfterValidation("producerShareAdj", "HTML");
            });
            return false;
        }
        if (this.entity.itemHierCalculateProductCostInterestEntity.effectiveDateFormatted && !this.isValidDateRange("Effective Date", this.entity.itemHierCalculateProductCostInterestEntity.effectiveDate))
            return false;
        if (this.entity.itemHierCalculateProductCostInterestEntity.expirationDateFormatted && !this.isValidDateRange("Expiration Date", this.entity.itemHierCalculateProductCostInterestEntity.expirationDate))
            return false;
        if (this.entity.itemHierCalculateProductCostInterestEntity.recoupedDateFormatted && !this.isValidDateRange("Recouped Date", this.entity.itemHierCalculateProductCostInterestEntity.recoupedDate))
            return false;
        if (this.entity.itemHierCalculateProductCostInterestEntity.intStartDateFormatted && !this.isValidDateRange("Int Start Date", this.entity.itemHierCalculateProductCostInterestEntity.intStartDate))
            return false;
        if (!this.validateDate(this.entity.itemHierCalculateProductCostInterestEntity.expirationDateFormatted)) {
            if (this.entity.itemHierCalculateProductCostInterestEntity.expirationDateFormatted == Formats.DatePlaceHolder)
                this.entity.itemHierCalculateProductCostInterestEntity.expirationDateFormatted = null;
            else {
                this.showMessage("Invalid Expiration Date ").subscribe(result => {
                    this.setFocusAfterValidation("expirationDate");
                });
                return false;
            }
        }
        if (!this.validateDate(this.entity.itemHierCalculateProductCostInterestEntity.intStartDateFormatted)) {
            if (this.entity.itemHierCalculateProductCostInterestEntity.intStartDateFormatted == Formats.DatePlaceHolder)
                this.entity.itemHierCalculateProductCostInterestEntity.intStartDateFormatted = null;
            else {
                this.showMessage("Invalid Int. Start Date ").subscribe(result => {
                    this.setFocusAfterValidation("intStartDate");
                });
                return false;
            }
        }
        if (!this.validateDate(this.entity.itemHierCalculateProductCostInterestEntity.recoupedDateFormatted)) {
            if (this.entity.itemHierCalculateProductCostInterestEntity.recoupedDateFormatted == Formats.DatePlaceHolder)
                this.entity.itemHierCalculateProductCostInterestEntity.recoupedDateFormatted = null;
            else {
                this.showMessage("Invalid Recouped Date ").subscribe(result => {
                    this.setFocusAfterValidation("recoupedDate");
                });
                return false;
            }
        }
        if (this.entity.itemHierCalculateProductCostInterestEntity.effectiveDate != null && this.entity.itemHierCalculateProductCostInterestEntity.expirationDate != null && this.entity.itemHierCalculateProductCostInterestEntity.expirationDate < this.entity.itemHierCalculateProductCostInterestEntity.effectiveDate) {
            this.showMessage("Expiration Date should be greater than or equal to Effective Date").subscribe(result => {
                this.setFocusAfterValidation("expirationDate");
            });
            return false;
        }
        return true;
    }

    private onClickSave() {
        if (this.validateFields())
            this.onSaveUpdateInterest();
        else
            return false;
    }

    public onSaveUpdateInterest() {
        this.isLoading = true;
        this.service.InsertUpdateData(this.entity, this.controllerName).subscribe(result => {
            this.message = result.json();
            if (this.message.status) {
                this.message.itemCode = this.entity.itemHierCalculateProductCostInterestEntity.itemCode;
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

    private openFlyoffSearch(mode) {
        this.flyOffMode = mode;
    }

    private closeSearch() {
        this.flyOffMode = "";
        this.tempFlyoffRow = null;
    }

    private onClickFlyoff(e) {
        this.tempFlyoffRow = e;
    }

    private ondblClickflyoff(e) {
        switch (this.flyOffMode) {
            case "directCost":
                this.entity.itemHierCalculateProductCostInterestEntity.directCost = e.dataItem.statementItemCode;
                this.entity.itemHierCalculateProductCostInterestEntity.applyRedDirectCost = false;
                break;
            case "directCostAdministrativeFee":
                this.entity.itemHierCalculateProductCostInterestEntity.directCostAdministrativeFee = e.dataItem.statementItemCode;
                this.entity.itemHierCalculateProductCostInterestEntity.applyRedDirectCostAdmFee = false;
                break;
            case "directCostAdministrativeRate":
                this.entity.itemHierCalculateProductCostInterestEntity.directCostAdministrativeRate = e.dataItem.statementItemCode;
                this.entity.itemHierCalculateProductCostInterestEntity.applyRedDirectCostAdmRate = false;
                break;
            case "grossPart":
                this.entity.itemHierCalculateProductCostInterestEntity.grossPart = e.dataItem.statementItemCode;
                this.entity.itemHierCalculateProductCostInterestEntity.applyRedGrossPart = false;
                break;
            case "grossPartAdministrativeFee":
                this.entity.itemHierCalculateProductCostInterestEntity.grossPartAdministrativeFee = e.dataItem.statementItemCode;
                this.entity.itemHierCalculateProductCostInterestEntity.applyRedGrossPartAdmFee = false;
                break;
            case "grossPartAdministrativeRate":
                this.entity.itemHierCalculateProductCostInterestEntity.grossPartAdministrativeRate = e.dataItem.statementItemCode;
                this.entity.itemHierCalculateProductCostInterestEntity.applyRedGrossPartAdmRate = false;
                break;
            case "termDealCosts":
                this.entity.itemHierCalculateProductCostInterestEntity.termDealCosts = e.dataItem.statementItemCode;
                this.entity.itemHierCalculateProductCostInterestEntity.applyRedTermDealCosts = false;
                break;
            case "termDealAdministrativeFee":
                this.entity.itemHierCalculateProductCostInterestEntity.termDealAdministrativeFee = e.dataItem.statementItemCode;
                this.entity.itemHierCalculateProductCostInterestEntity.applyRedTermDealAdmFee = false;
                break;
            case "termDealAdministrativeRate":
                this.entity.itemHierCalculateProductCostInterestEntity.termDealAdministrativeRate = e.dataItem.statementItemCode;
                this.entity.itemHierCalculateProductCostInterestEntity.applyRedTermDealAdmRate = false;
                break;
            case "overBudgetCostNoInt":
                this.entity.itemHierCalculateProductCostInterestEntity.overBudgetCostNoInt = e.dataItem.statementItemCode;
                this.entity.itemHierCalculateProductCostInterestEntity.applyRedOverBudgetCostNoInt = false;
                break;
            case "producerShare":
                this.entity.itemHierCalculateProductCostInterestEntity.producerShare = e.dataItem.statementItemCode;
                this.entity.itemHierCalculateProductCostInterestEntity.applyRedProducerShare = false;
                break;
            case "producerShareAdj":
                this.entity.itemHierCalculateProductCostInterestEntity.producerShareAdj = e.dataItem.statementItemCode;
                this.entity.itemHierCalculateProductCostInterestEntity.applyRedProducerShareAdj = false;
                break;
            default: break;
        }
        this.getInputfocusElem();
        this.closeSearch();
    }

    public postClearFlyOffSearch(source) {
        switch (source) {
            case "directCost":
                this.entity.itemHierCalculateProductCostInterestEntity.directCost = null;
                this.entity.itemHierCalculateProductCostInterestEntity.applyRedDirectCost = false;
                break;
            case "directCostAdministrativeFee":
                this.entity.itemHierCalculateProductCostInterestEntity.directCostAdministrativeFee = null;
                this.entity.itemHierCalculateProductCostInterestEntity.applyRedDirectCostAdmFee = false;
                break;
            case "directCostAdministrativeRate":
                this.entity.itemHierCalculateProductCostInterestEntity.directCostAdministrativeRate = null;
                this.entity.itemHierCalculateProductCostInterestEntity.applyRedDirectCostAdmRate = false;
                break;
            case "grossPart":
                this.entity.itemHierCalculateProductCostInterestEntity.grossPart = null;
                this.entity.itemHierCalculateProductCostInterestEntity.applyRedGrossPart = false;
                break;
            case "grossPartAdministrativeFee":
                this.entity.itemHierCalculateProductCostInterestEntity.grossPartAdministrativeFee = null;
                this.entity.itemHierCalculateProductCostInterestEntity.applyRedGrossPartAdmFee = false;
                break;
            case "grossPartAdministrativeRate":
                this.entity.itemHierCalculateProductCostInterestEntity.grossPartAdministrativeRate = null;
                this.entity.itemHierCalculateProductCostInterestEntity.applyRedGrossPartAdmRate = false;
                break;
            case "termDealCosts":
                this.entity.itemHierCalculateProductCostInterestEntity.termDealCosts = null;
                this.entity.itemHierCalculateProductCostInterestEntity.applyRedTermDealCosts = false;
                break;
            case "termDealAdministrativeFee":
                this.entity.itemHierCalculateProductCostInterestEntity.termDealAdministrativeFee = null;
                this.entity.itemHierCalculateProductCostInterestEntity.applyRedTermDealAdmFee = false;
                break;
            case "termDealAdministrativeRate":
                this.entity.itemHierCalculateProductCostInterestEntity.termDealAdministrativeRate = null;
                this.entity.itemHierCalculateProductCostInterestEntity.applyRedTermDealAdmRate = false;
                break;
            case "overBudgetCostNoInt":
                this.entity.itemHierCalculateProductCostInterestEntity.overBudgetCostNoInt = null;
                this.entity.itemHierCalculateProductCostInterestEntity.applyRedOverBudgetCostNoInt = false;
                break;
            case "producerShare":
                this.entity.itemHierCalculateProductCostInterestEntity.producerShare = null;
                this.entity.itemHierCalculateProductCostInterestEntity.applyRedProducerShare = false;
                break;
            case "producerShareAdj":
                this.entity.itemHierCalculateProductCostInterestEntity.producerShareAdj = null;
                this.entity.itemHierCalculateProductCostInterestEntity.applyRedProducerShareAdj = false;
                break;
            default: break;
        }
    }

    private onClickFlyoffOk() {
        if (!this.tempFlyoffRow) {
            this.showMessage(UserMessages.okselectRecord);
            return;
        }
        this.ondblClickflyoff(this.tempFlyoffRow);
    }

    private closeChild() {
        this.onclickCancel.emit();
    }

    private onClickDelete() {
        if (this.mode == "Delete") {
            this.showConfirmation('Do you want to delete the selected Calculate Production Cost Interest?').subscribe(result => {
                this.confirmResult = result;
                if (this.confirmResult.value) {
                    this.isLoading = true;
                    this.service.SearchDataForDetail({ statementId: this.entity.statementId, nodeType: "ItemDeletion", itemCode: this.itemCode, Indicator: 1 }, this.controllerName).subscribe(result => {
                        if (!result.json().message.status) {
                            this.showDependency = true;
                            this.isLoading = false;
                        }
                        else
                            this.service.DeleteByEntity(this.entity, this.controllerName).subscribe(result => {
                                this.onDeleteSuccess.emit(result.json());
                                this.isLoading = false;
                            }, function (error) { this.isLoading = false; });

                    }, function (error) { this.isLoading = false; });
                }
            })
        }
        else
            this.closeChild();
    }

    private onClickClose() {
        this.showDependency = false;
    }
}

class Entity {
    nodeType: string;
    nodeId: any;
    nodeId1: number;
    nodeParentId1: number;
    statementId: number;
    versionId: number;
    itemCode: string;
    contractId: number;
    flag: number;
    itemHierCalculateProductCostInterestEntity: ItemHierCalculateProductCostInterestEntity = new ItemHierCalculateProductCostInterestEntity();
}

class ItemHierCalculateProductCostInterestEntity {
    versionId: number;
    stmtId: number;
    itemCode: string;
    stmtItemDescription: string;
    itemCategoryCode: string;
    effectiveDateFormatted: string;
    expirationDateFormatted: string;
    companyStkRoleId: string;
    reportFormatCode: number;
    interestFormulaMidIndicator: Boolean;
    daysInYear360Indicator: Boolean;
    financialIndexCode: number;
    indexRateFreqCode: number;
    indexRateSourceCode: number;
    marginOperator1: string;
    marginRate1: number;
    marginOperator2: string;
    marginRate2: number;
    adjRate: string;
    directCost: string;
    noColumnName3: string;
    directCostAdministrativeFee: string;
    grossPart: string;
    includeGrossPartIndicator: Boolean;
    grossPartAdministrativeFee: string;
    producerShare: string;
    producerShareAdj: string;
    noColumnName4: string;
    overBudgetCostNoInt: string;
    corporateName: string;
    commonCode: string;
    excludeFromCalcIndicator: Boolean;
    totalOnlyIndicator: Boolean = true;
    directCostAdministrativeRate: string;
    grossPartAdministrativeRate: string;
    termDealCosts: string;
    termDealAdministrativeFee: string;
    termDealAdministrativeRate: string;
    includeDirectCostIndicator: Boolean;
    includeDirectCostFeeIndicator: Boolean;
    includeGrossPartFeeIndicator: Boolean;
    includeTermDealIndicator: Boolean;
    includeTermDealFeeIndicator: Boolean;
    minimumRate: number;
    maximumRate: number;
    flatRate: number;
    recoupedInd: string;
    recoupedDateFormatted: string;
    maxRate1: number;
    maxRate2: number;
    maxoperator1: string;
    maxoperator2: string;
    tVInd: string;
    intStartDateFormatted: string;
    createdby: string;
    createdDate: string;
    selectedIndexData: string;
    selectedFrequencyData: string;
    selectedSourceData: string;
    selectedReportFormat: string;
    selectedOperator1: string;
    selectedOperator2: string;
    selectedMaxOperator1: string;
    selectedMaxOperator2: string;
    applyRedDirectCost: boolean;
    applyRedDirectCostAdmFee: boolean;
    applyRedGrossPart: boolean;
    applyRedGrossPartAdmFee: boolean;
    applyRedProducerShare: boolean;
    applyRedProducerShareAdj: boolean;
    applyRedOverBudgetCostNoInt: boolean;
    applyRedDirectCostAdmRate: boolean;
    applyRedGrossPartAdmRate: boolean;
    applyRedTermDealCosts: boolean;
    applyRedTermDealAdmFee: boolean;
    applyRedTermDealAdmRate: boolean;
    disableFrequency: boolean;
    disableSource: boolean;
    disableFlatRate: boolean;
    recoupedDate: Date;
    effectiveDate: Date;
    expirationDate: Date;
    intStartDate: Date;
    selectedCategoryData: string;
    recoupedIndOfBoolType: Boolean;
    tvIndOfBoolType: Boolean;
}

class AutoDataSource {
    CategoryData: Array<ItemData>;
    ReportFormatData: Array<ItemData>;
    IndexData: Array<ItemData>;
    frequencyData: Array<ItemData>;
    SourceData: Array<ItemData>;
    OperatorData: Array<ItemData>;
}