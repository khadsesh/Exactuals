import { Component, ViewContainerRef, Input, Output, ViewChild, EventEmitter, Router } from '../../angular.component';
import { BaseComponent, ItemData } from '../../common/base.component';
import { ParisDBService, AuthenticationService, AutocompleteService } from '../../../../providers/providers.component';
import { DialogService } from "../../kendo.component";
import { ToastsManager, ToastOptions } from 'ng2-toastr/ng2-toastr';
import { ToasterType, UserMessages, Formats, ApiActionName, PaymentType } from '../../common/constants';
import { forkJoin } from "rxjs/observable/forkJoin";

@Component({
    selector: 'setupstmtItemHier-advance',
    templateUrl: './itemhieradvance.component.html',
    host: { '(window:resize)': 'onWindowResize($event)' }
})

export class SetupStmtItemHierAdvanceComponent extends BaseComponent {
    private flyOffMode: string = '';
    private tempFlyoffRow: any;
    private autoDataSource: AutoDataSource;
    private effectiveDateFromHeader: string;
    private showReport: Boolean;
    private showDependency: Boolean;
    @Input('mode') mode;
    @Input('versionId') versionId;
    @Input('itemCode') itemCode;
    @Input('kpScrollHeight') kpScrollHeight;
    @Input('header') header;
    @Output('onSaveSuccess') onSaveSuccess = new EventEmitter<any>();
    @Output('onDeleteSuccess') onDeleteSuccess = new EventEmitter<any>();
    @Output('onclickCancel') onclickCancel = new EventEmitter<any>();
    @ViewChild('pdf') pdf;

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
        this.entity.itemHierAdvanceEntity.effectiveDateFormatted = localStorage.getItem("selectedContractGroup") ? JSON.parse(localStorage.getItem("selectedContractGroup")).effectiveDate : null;
        this.entity.itemHierAdvanceEntity.effectiveDate = this.ConvertToDateFormat(this.entity.itemHierAdvanceEntity.effectiveDateFormatted);
    }

    private fillAutocomplete() {
        this.isLoading = true;
        forkJoin([this.autoservice.GetListItemData({ ItemData: 'ADVANCE_TYPE', itemValue: '1' }, ApiActionName.GetSystemCodeListCommonCode),
        this.autoservice.GetListItemData({ ItemData: 'PAYMENT_ACTION', itemValue: '1' }, ApiActionName.GetSystemCodeListCommonCode),
        this.autoservice.GetListItemData({ ItemData: 'FINANCIAL_INDEX', itemValue: '1' }, ApiActionName.GetSystemCodeListCommonCode),
        this.autoservice.GetListItemData({ ItemData: 'INDEX_RATE_SOURCE', itemValue: '1' }, ApiActionName.GetSystemCodeListCommonCode),
        this.service.GetData({ contractId: this.entity.contractId, cGFlag: 'C' }, "SharedServices", "GetCotractGroupHeader"),
        this.autoservice.GetListItemData({}, ApiActionName.GetMaxOperatorList)
        ]).subscribe(results => {
            this.autoDataSource.advanceTypeList = results[0].json();
            this.autoDataSource.paymentList = results[1].json();
            this.autoDataSource.indexList = results[2].json();
            this.autoDataSource.indexRateSourceList = results[3].json();
            this.autoDataSource.participantList = [{ itemValue: results[4].json().entity.parStakeRoleId, itemData: results[4].json().entity.participantName }];
            this.effectiveDateFromHeader = results[4].json().entity.effectiveDate;
            this.entity.itemHierAdvanceEntity.selectedParticipantType = this.getFirstItemDataFromContainer(this.autoDataSource.participantList);
            this.entity.itemHierAdvanceEntity.participantStkRoleId = this.getFirstItemValueFromContainer(this.autoDataSource.participantList);
            let tempOperatorData = [];
            results[5].json().forEach(d => {
                if (d.itemData == "+" || d.itemData == "*") {
                    tempOperatorData.push(d);
                }
            });
            this.autoDataSource.operatorList = tempOperatorData;
            if (this.mode != "Add") {
                this.getSelectedRecord();
            }
            else
                this.isLoading = false;
        }, errData => { this.isLoading = false });
    }

    private getSelectedRecord(): void {
        this.isLoading = true;
        this.service.SearchDataForDetail({ versionId: this.versionId, nodeType: this.entity.nodeType }, this.controllerName).subscribe(result => {
            if (result.json().message.status)
                this.setLocalvariables(result.json().entity);
            else
                this.showMessage(result.json().message.lastUserMessage, UserMessages.showMessageTitle, result.json().message.userMessages);
            this.isLoading = false;
        },
            function (error) { this.isLoading = false; });
    }

    private setLocalvariables(resultEntity) {
        this.entity.itemHierAdvanceEntity = resultEntity.itemHierAdvanceEntity;
        if (this.entity.itemHierAdvanceEntity.staticRate == null)
            this.entity.itemHierAdvanceEntity.indexStaticIndicator = true;
        else this.entity.itemHierAdvanceEntity.indexStaticIndicator = false;
        if (this.entity.itemHierAdvanceEntity.daysInYearNumber == 360)
            this.entity.itemHierAdvanceEntity.daysInYearIndicator = true;
        else if (this.entity.itemHierAdvanceEntity.daysInYearNumber == 365)
            this.entity.itemHierAdvanceEntity.daysInYearIndicator = false;
        else this.entity.itemHierAdvanceEntity.daysInYearIndicator = null;
        if (this.entity.itemHierAdvanceEntity.checkDateFormatted != null || this.entity.itemHierAdvanceEntity.eventCode == "FORGIVEADVINT") {
            this.entity.itemHierAdvanceEntity.disableControls = true;
            this.entity.itemHierAdvanceEntity.disableCharge = true;
            this.entity.itemHierAdvanceEntity.hideButton = "y";
        }
        else {
            this.entity.itemHierAdvanceEntity.disableControls = false;
            this.entity.itemHierAdvanceEntity.disableCharge = false;
        }
        this.entity.itemHierAdvanceEntity.effectiveDate = this.ConvertToDateFormat(resultEntity.itemHierAdvanceEntity.effectiveDateFormatted);
        this.entity.itemHierAdvanceEntity.expirationDate = this.ConvertToDateFormat(resultEntity.itemHierAdvanceEntity.expirationDateFormatted);
        this.entity.itemHierAdvanceEntity.checkDate = this.ConvertToDateFormat(resultEntity.itemHierAdvanceEntity.checkDateFormatted);
        this.entity.itemHierAdvanceEntity.selectedAdvanceType = this.getItemData(this.autoDataSource.advanceTypeList, this.entity.itemHierAdvanceEntity.advanceTypeCode, null);
        this.entity.itemHierAdvanceEntity.selectedParticipantType = this.getItemData(this.autoDataSource.participantList, this.entity.itemHierAdvanceEntity.participantStkRoleId, null);
        this.entity.itemHierAdvanceEntity.selectedIndex = this.getItemData(this.autoDataSource.indexList, this.entity.itemHierAdvanceEntity.financialIndexCode, null);
        this.entity.itemHierAdvanceEntity.selectedIndexRateSource = this.getItemData(this.autoDataSource.indexRateSourceList, this.entity.itemHierAdvanceEntity.indexRateSourceCode, null);
        this.entity.itemHierAdvanceEntity.selectedPayment = this.getItemData(this.autoDataSource.paymentList, this.entity.itemHierAdvanceEntity.paymentActionCode, null);
        this.getInputfocusElem();
    }

    private onEffectiveDateClear() {
        this.entity.itemHierAdvanceEntity.effectiveDateFormatted = this.entity.itemHierAdvanceEntity.effectiveDate = null;
    }

    private onEffectiveDateChange(value) {
        this.entity.itemHierAdvanceEntity.effectiveDate = value;
        this.entity.itemHierAdvanceEntity.effectiveDateFormatted = value ? this.ConvertToStringDateFormatFullLength(value) : null;
    }

    private onExpirationDateClear() {
        this.entity.itemHierAdvanceEntity.expirationDateFormatted = this.entity.itemHierAdvanceEntity.expirationDate = null;
    }

    private onExpirationDateChange(value) {
        this.entity.itemHierAdvanceEntity.effectiveDate = value;
        this.entity.itemHierAdvanceEntity.effectiveDateFormatted = value ? this.ConvertToStringDateFormatFullLength(value) : null;
    }

    private onCheckDateClear() {
        this.entity.itemHierAdvanceEntity.checkDateFormatted = this.entity.itemHierAdvanceEntity.checkDate = null;
    }

    private onCheckDateChange(value) {
        this.entity.itemHierAdvanceEntity.checkDate = value;
        this.entity.itemHierAdvanceEntity.checkDateFormatted = value ? this.ConvertToStringDateFormatFullLength(value) : null;
    }

    private onAdvanceTypeChange(value) {
        this.entity.itemHierAdvanceEntity.advanceTypeCode = value;
        this.entity.itemHierAdvanceEntity.selectedAdvanceType = this.getItemData(this.autoDataSource.advanceTypeList, value, null);
        if (this.entity.itemHierAdvanceEntity.selectedAdvanceType == "CONTRACTUAL") {
            this.entity.itemHierAdvanceEntity.disableCharge = true;
            this.entity.itemHierAdvanceEntity.adminFeeIndicator = true;
            this.onPaymentTypeChange(null);
        }
        if (this.entity.itemHierAdvanceEntity.selectedAdvanceType == "NON-CONTRACTUAL") {
            this.entity.itemHierAdvanceEntity.disableCharge = false;
            this.entity.itemHierAdvanceEntity.adminFeeIndicator = false;
            if (this.entity.itemHierAdvanceEntity.checkDateFormatted == null) {
                this.entity.itemHierAdvanceEntity.checkDateFormatted = this.effectiveDateFromHeader
                this.entity.itemHierAdvanceEntity.checkDate = this.ConvertToDateFormat(this.effectiveDateFromHeader);
            }
            this.onPaymentTypeChange(PaymentType.Paid);
        }
        if (this.entity.itemHierAdvanceEntity.selectedAdvanceType == "FIXED-COMPENSATION") {
            this.entity.itemHierAdvanceEntity.adminFeeIndicator = false;
            this.entity.itemHierAdvanceEntity.disableCharge = true;
            if (this.entity.itemHierAdvanceEntity.checkDateFormatted == null) {
                this.entity.itemHierAdvanceEntity.checkDateFormatted = this.effectiveDateFromHeader;
                this.entity.itemHierAdvanceEntity.checkDate = this.ConvertToDateFormat(this.effectiveDateFromHeader);
            }
            this.onPaymentTypeChange(PaymentType.Paid);
        }
    }

    private onParticipantTypeChange(value) {
        this.entity.itemHierAdvanceEntity.participantStkRoleId = value;
        this.entity.itemHierAdvanceEntity.selectedParticipantType = this.getItemData(this.autoDataSource.participantList, value, null);
    }

    private onPaymentTypeChange(value) {
        this.entity.itemHierAdvanceEntity.paymentActionCode = value;
        this.entity.itemHierAdvanceEntity.selectedPayment = this.getItemData(this.autoDataSource.paymentList, value, null);
    }

    private onIndexMarginClick() {
        this.entity.itemHierAdvanceEntity.staticRate = null;
    }

    private onStaticRateClick() {
        this.onIndexTypeChange(null);
        this.onIndexRateSourceTypeChange(null);
        this.onOperator1Change(null);
        this.onOperator2Change(null);
        this.entity.itemHierAdvanceEntity.marginRate1 = null;
        this.entity.itemHierAdvanceEntity.marginRate2 = null;
    }

    private onRecoupInterestChange() {
        if (this.entity.itemHierAdvanceEntity.recoupInterestIndicator == false) {
            this.entity.itemHierAdvanceEntity.indexStaticIndicator = null;
            this.entity.itemHierAdvanceEntity.reportText = null;
            this.entity.itemHierAdvanceEntity.daysInYearIndicator = null;
            this.entity.itemHierAdvanceEntity.contactName = null;
            this.entity.itemHierAdvanceEntity.stmtItemDescription2 = null;
        }
        else {
            this.entity.itemHierAdvanceEntity.indexStaticIndicator = null;
            this.entity.itemHierAdvanceEntity.reportText = "Interest";
            this.entity.itemHierAdvanceEntity.daysInYearIndicator = null;
            this.entity.itemHierAdvanceEntity.contactName = null;
            this.entity.itemHierAdvanceEntity.stmtItemDescription2 = null;
        }
    }

    private onOperator1Change(value) {
        this.entity.itemHierAdvanceEntity.marginOperator1 = value;
    }

    private onOperator2Change(value) {
        this.entity.itemHierAdvanceEntity.marginOperator2 = value;
    }

    private onIndexTypeChange(value) {
        this.entity.itemHierAdvanceEntity.financialIndexCode = value;
        this.entity.itemHierAdvanceEntity.selectedIndex = this.getItemData(this.autoDataSource.indexList, value, null);
    }

    private onIndexRateSourceTypeChange(value) {
        this.entity.itemHierAdvanceEntity.indexRateSourceCode = value;
        this.entity.itemHierAdvanceEntity.selectedIndexRateSource = this.getItemData(this.autoDataSource.indexRateSourceList, value, null);
    }

    private checkFormValid() {
        if (!this.entity.itemHierAdvanceEntity.recoupInterestIndicator)
            return (!this.entity.itemHierAdvanceEntity.stmtItemCode || !this.entity.itemHierAdvanceEntity.stmtItemDescription1 || !this.entity.itemHierAdvanceEntity.effectiveDateFormatted || !this.entity.itemHierAdvanceEntity.selectedAdvanceType || !this.entity.itemHierAdvanceEntity.selectedParticipantType
                || !this.entity.itemHierAdvanceEntity.advanceAmount || !this.entity.itemHierAdvanceEntity.daysToPayNumber)
        else if (this.entity.itemHierAdvanceEntity.recoupInterestIndicator && this.entity.itemHierAdvanceEntity.indexStaticIndicator == null)
            return (!this.entity.itemHierAdvanceEntity.stmtItemCode || !this.entity.itemHierAdvanceEntity.stmtItemDescription1 || !this.entity.itemHierAdvanceEntity.effectiveDateFormatted || !this.entity.itemHierAdvanceEntity.selectedAdvanceType || !this.entity.itemHierAdvanceEntity.selectedParticipantType
                || !this.entity.itemHierAdvanceEntity.advanceAmount || !this.entity.itemHierAdvanceEntity.daysToPayNumber
                || this.entity.itemHierAdvanceEntity.daysInYearIndicator == null || this.entity.itemHierAdvanceEntity.indexStaticIndicator == null
                || !this.entity.itemHierAdvanceEntity.contactName || !this.entity.itemHierAdvanceEntity.reportText || !this.entity.itemHierAdvanceEntity.stmtItemDescription2)
        else if (this.entity.itemHierAdvanceEntity.recoupInterestIndicator && this.entity.itemHierAdvanceEntity.indexStaticIndicator == true)
            return (!this.entity.itemHierAdvanceEntity.stmtItemCode || !this.entity.itemHierAdvanceEntity.stmtItemDescription1 || !this.entity.itemHierAdvanceEntity.effectiveDateFormatted || !this.entity.itemHierAdvanceEntity.selectedAdvanceType || !this.entity.itemHierAdvanceEntity.selectedParticipantType
                || !this.entity.itemHierAdvanceEntity.advanceAmount || !this.entity.itemHierAdvanceEntity.daysToPayNumber
                || this.entity.itemHierAdvanceEntity.daysInYearIndicator == null || !this.entity.itemHierAdvanceEntity.contactName || !this.entity.itemHierAdvanceEntity.reportText || !this.entity.itemHierAdvanceEntity.stmtItemDescription2
                || !this.entity.itemHierAdvanceEntity.selectedIndex || !this.entity.itemHierAdvanceEntity.selectedIndexRateSource || !this.entity.itemHierAdvanceEntity.marginOperator1
                || !this.entity.itemHierAdvanceEntity.marginRate1)
        else if (this.entity.itemHierAdvanceEntity.recoupInterestIndicator && this.entity.itemHierAdvanceEntity.indexStaticIndicator == false)
            return (!this.entity.itemHierAdvanceEntity.stmtItemCode || !this.entity.itemHierAdvanceEntity.stmtItemDescription1 || !this.entity.itemHierAdvanceEntity.effectiveDateFormatted || !this.entity.itemHierAdvanceEntity.selectedAdvanceType || !this.entity.itemHierAdvanceEntity.selectedParticipantType
                || !this.entity.itemHierAdvanceEntity.advanceAmount || !this.entity.itemHierAdvanceEntity.daysToPayNumber
                || this.entity.itemHierAdvanceEntity.daysInYearIndicator == null || !this.entity.itemHierAdvanceEntity.contactName || !this.entity.itemHierAdvanceEntity.reportText || !this.entity.itemHierAdvanceEntity.stmtItemDescription2
                || !this.entity.itemHierAdvanceEntity.staticRate)
    }

    private onClickSave() {
        this.saveData(false);
    }

    private onClickForgiveInterest() {
        this.saveData(true);
    }

    private saveData(forgiveInterestIndicator) {
        if (this.validateFields()) {
            this.isLoading = true;
            this.entity.itemHierAdvanceEntity.forgiveInterestIndicator = forgiveInterestIndicator;
            this.service.InsertUpdateData(this.entity, this.controllerName).subscribe(result => {
                this.message = result.json();
                if (this.message.status)
                {
                    this.message.itemCode = this.entity.itemHierAdvanceEntity.stmtItemCode;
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
        else
            return false;
    }

    private validateFields() {
        if (!this.IsAlphaNumeric(this.entity.itemHierAdvanceEntity.stmtItemCode)) {
            this.showMessage('Item Code accepts only Alpha Numeric').subscribe(result => {
                this.setFocusAfterValidation("itemCode", "HTML");
            });
            return;
        }
        if (this.entity.itemHierAdvanceEntity.effectiveDate && !this.isValidDateRange("Effective Date", this.entity.itemHierAdvanceEntity.effectiveDate))
            return;
        if (this.entity.itemHierAdvanceEntity.expirationDate && !this.isValidDateRange("Expiration Date", this.entity.itemHierAdvanceEntity.expirationDate))
            return;
        if (this.entity.itemHierAdvanceEntity.checkDate && !this.isValidDateRange("Check Date", this.entity.itemHierAdvanceEntity.checkDate))
            return;
        if (this.entity.itemHierAdvanceEntity.effectiveDate != null && this.entity.itemHierAdvanceEntity.expirationDate != null && this.entity.itemHierAdvanceEntity.expirationDate < this.entity.itemHierAdvanceEntity.effectiveDate) {
            this.showMessage("Expiration Date should be greater than or equal to Effective Date").subscribe(result => {
                this.setFocusAfterValidation("expirationDate");
            });
            return;
        }
        if (!this.validateDate(this.entity.itemHierAdvanceEntity.expirationDateFormatted)) {
            if (this.entity.itemHierAdvanceEntity.expirationDateFormatted == Formats.DatePlaceHolder)
                this.entity.itemHierAdvanceEntity.expirationDateFormatted = null;
            else {
                this.showMessage("Invalid Expiration Date ").subscribe(result => {
                    this.setFocusAfterValidation("expirationDate");
                });
                return;
            }
        }
        if (!this.validateDate(this.entity.itemHierAdvanceEntity.checkDateFormatted)) {
            if (this.entity.itemHierAdvanceEntity.checkDateFormatted == Formats.DatePlaceHolder)
                this.entity.itemHierAdvanceEntity.checkDateFormatted = null;
            else {
                this.showMessage("Invalid Check Date ").subscribe(result => {
                    this.setFocusAfterValidation("checkDate");
                });
                return;
            }
        }
        if (this.entity.itemHierAdvanceEntity.effectiveDate && this.entity.itemHierAdvanceEntity.expirationDate && this.entity.itemHierAdvanceEntity.expirationDate < this.entity.itemHierAdvanceEntity.effectiveDate) {
            this.showMessage(UserMessages.ExpirationDateError).subscribe(result => {
                this.setFocusAfterValidation("expirationDate");
            });
            return;
        }
        if (this.entity.itemHierAdvanceEntity.selectedPayment == "PAID" && this.entity.itemHierAdvanceEntity.checkDateFormatted == null) {
            this.showMessage("Please enter check date when Payment is paid").subscribe(result => {
                this.setFocusAfterValidation("checkDate");
            });
            return;
        }
        if (this.entity.itemHierAdvanceEntity.selectedPayment == null && this.entity.itemHierAdvanceEntity.checkDateFormatted != null) {
            this.showMessage("Please select Payment Type when check date is entered").subscribe(result => {
                this.setFocusAfterValidation("paymentType");
            });
            return;
        }
        if (this.entity.itemHierAdvanceEntity.daysToPayNumber == null && this.entity.itemHierAdvanceEntity.selectedPayment != "PAID") {
            this.showMessage("Please enter Mail within ... days").subscribe(result => {
                this.setFocusAfterValidation("mailDays");
            });
            return;
        }
        if (this.entity.itemHierAdvanceEntity.recoupInterestIndicator == true && this.entity.itemHierAdvanceEntity.indexStaticIndicator == true && this.entity.itemHierAdvanceEntity.marginOperator1 == null && this.entity.itemHierAdvanceEntity.marginOperator2 == null) {
            this.showMessage("Please select at least one Margin operator").subscribe(result => {
                this.setFocusAfterValidation("marginOperator1");
            });
            return;
        }
        if (this.entity.itemHierAdvanceEntity.recoupInterestIndicator == true && this.entity.itemHierAdvanceEntity.indexStaticIndicator == true && this.entity.itemHierAdvanceEntity.marginOperator1 != null && this.entity.itemHierAdvanceEntity.marginRate1 == null) {
            this.showMessage("Please enter Margin Rate").subscribe(result => {
                this.setFocusAfterValidation("marginRate1");
            });
            return;
        }
        if (this.entity.itemHierAdvanceEntity.recoupInterestIndicator == true && this.entity.itemHierAdvanceEntity.indexStaticIndicator == true && this.entity.itemHierAdvanceEntity.marginOperator2 != null && this.entity.itemHierAdvanceEntity.marginRate2 == null) {
            this.showMessage("Please enter Margin Rate").subscribe(result => {
                this.setFocusAfterValidation("marginRate2");
            });
            return;
        }
        if (this.entity.itemHierAdvanceEntity.recoupInterestIndicator == true && this.entity.itemHierAdvanceEntity.indexStaticIndicator == true && this.entity.itemHierAdvanceEntity.marginOperator1 == null && this.entity.itemHierAdvanceEntity.marginRate1 != null) {
            this.showMessage("Please select an operator before entering the amount").subscribe(result => {
                this.setFocusAfterValidation("marginOperator1");
            });
            return;
        }
        if (this.entity.itemHierAdvanceEntity.recoupInterestIndicator == true && this.entity.itemHierAdvanceEntity.indexStaticIndicator == true && this.entity.itemHierAdvanceEntity.marginOperator2 == null && this.entity.itemHierAdvanceEntity.marginRate2 != null) {
            this.showMessage("Please select an operator before entering the amount").subscribe(result => {
                this.setFocusAfterValidation("marginOperator2");
            });
            return;
        }
        if (this.entity.itemHierAdvanceEntity.daysInYearIndicator == true)
            this.entity.itemHierAdvanceEntity.daysInYearNumber = 360;
        else if (this.entity.itemHierAdvanceEntity.daysInYearIndicator == false)
            this.entity.itemHierAdvanceEntity.daysInYearNumber = 360;
        else if (this.entity.itemHierAdvanceEntity.daysInYearIndicator == null)
            this.entity.itemHierAdvanceEntity.daysInYearNumber = null;
        return true;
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
            case "company":
                this.entity.itemHierAdvanceEntity.contactName = e.dataItem.name;
                this.entity.itemHierAdvanceEntity.contactStkRoleId = e.dataItem.stakeHolderRoleId;
                break;
            case "stmtItem":
                this.entity.itemHierAdvanceEntity.stmtItemDescription2 = e.dataItem.statementItemCode;
                break;
            default: break;
        }
        this.getInputfocusElem();
        this.closeSearch();
    }

    public postClearFlyOffSearch(source) {
        switch (source) {
            case "company":
                this.entity.itemHierAdvanceEntity.contactName = null;
                break;
            case "stmtItem":
                this.entity.itemHierAdvanceEntity.stmtItemDescription2 = null;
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

    private closeReport() {
        this.showReport = false;
    }

    private onClickDelete() {
        if (this.mode == "Delete") {
            this.showConfirmation('Do you want to delete the selected Advance?').subscribe(result => {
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
    itemHierAdvanceEntity: ItemHierAdvanceEntity = new ItemHierAdvanceEntity();
}

class ItemHierAdvanceEntity {
    eventCode: string;
    stmtItemCode: string;
    stmtItemDescription1: string;
    effectiveDateFormatted: string;
    expirationDateFormatted: string;
    advanceTypeCode: number;
    advanceAmount: number;
    participantStkRoleId: number;
    participantName: string;
    partShareItemCode: string;
    daysToPayNumber: number;
    adminFeeIndicator: Boolean;
    recoupInterestIndicator: Boolean;
    paymentActionCode: number;
    staticRate: number;
    financialIndexCode: number;
    indexRateSourceCode: number;
    calSourceCode: string;
    dayId: string;
    marginOperator1: string;
    marginRate1: number;
    marginOperator2: string;
    marginRate2: number;
    reportText: string;
    daysInYearNumber: number;
    contactStkRoleId: number;
    daysBeforePenalty: number;
    checkDateFormatted: string;
    stmtItemDescription2: string;
    contactName: string;
    checkDate: Date;
    expirationDate: Date;
    effectiveDate: Date;
    selectedAdvanceType: string;
    selectedParticipantType: string;
    daysInYearIndicator: Boolean;
    selectedIndex: string;
    selectedPayment: string;
    selectedIndexRateSource: string;
    disableCharge: Boolean;
    indexStaticIndicator: Boolean;
    forgiveInterestIndicator: Boolean;
    disableControls: Boolean;
    disableForgive: Boolean;
    hideButton: string;
    fullStmtNumber: string;
    stmtDescription: string;
    itemCode: string;
    itemDescription: string;
    destination: string;
}

class AutoDataSource {
    advanceTypeList: Array<ItemData>;
    participantList: Array<ItemData>;
    paymentList: Array<ItemData>;
    indexList: Array<ItemData>;
    operatorList: Array<ItemData>;
    indexRateSourceList: Array<ItemData>;
}