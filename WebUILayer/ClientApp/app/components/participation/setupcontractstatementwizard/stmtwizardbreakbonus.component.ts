import { Component, ViewContainerRef, Router, NgZone } from '../../angular.component';
import { BaseComponent, ItemData } from '../../common/base.component';
import { ParisDBService, AuthenticationService, AutocompleteService } from '../../../../providers/providers.component';
import { DialogService } from '../../kendo.component';
import { GlobalSettings } from '../../../config/global-settings';
import { ToastsManager, ToastOptions } from 'ng2-toastr/ng2-toastr';
import { forkJoin } from "rxjs/observable/forkJoin";
import { StatementWizardBase, ContractTypes } from "./stmtwizardbase.component";
import { Formats, ApiActionName } from '../../common/constants';

@Component({
    selector: 'setupcontractbreakbonus',
    templateUrl: './stmtwizardbreakbonus.component.html',
    host: { '(window:resize)': 'onWindowResize($event)' }
})

export class StmtWizardBreakBonusComponent extends StatementWizardBase {
    private autoDataSource: AutoDataSource;
    private localVariables: LocalVariables;
    private listItems: any;
    public amtFieldsIds = [0, 6];

    constructor(public _router: Router, public autoService: AutocompleteService, public aservice: AuthenticationService, public _message: DialogService, public toastr: ToastsManager, public vcr: ViewContainerRef, public toastrOptions: ToastOptions, private globalSettings: GlobalSettings, public service: ParisDBService, public zone: NgZone) {
        super(_router, aservice, _message, toastr, vcr, toastrOptions, service, zone);
        this.entity = new Entity();
        this.localVariables = new LocalVariables();
        this.autoDataSource = new AutoDataSource();
    }

    ngOnInit() {
        this.setWindowAccessId(this.globalSettings);
        this.SetSpliterHeight(window.innerHeight);
        this.isLoading = true;
        this.getStmtWizardLocalStorage();
        this.setEntity();
        if (this.entity.wizardType == "TV") {
            this.getTVWizardId();
        }
        else
            this.fillAutoCompleteAndGrid();
        this.setMultiProgressBar();
    }

    ngDoCheck() {
        this.SetSpliterHeight(window.innerHeight - this.naturalSrce);
        this.windowCurrentHeight = window.innerHeight;
        this.config.height = this.setGridViewHeight(50);
    }

    private getNaturalSourceHeight(e) {
        this.naturalSrce = e;
    }

    private setMultiProgressBar() {
        if (this.entity.wizardType == "TV")
            this.listItems = this.getMultiStateProgressBarList("TV", 6);
        else if ((this.entity.ctype == ContractTypes.Breakeven || this.entity.ctype == ContractTypes.AGBreakeven) && ((this.entity.breakevenFixedId && !this.entity.breakevenRollingId) || (!this.entity.breakevenFixedId && this.entity.breakevenRollingId)))
            this.listItems = this.getMultiStateProgressBarList("BREAKEVENFixedOrRolling", 7);
        else if ((this.entity.ctype == ContractTypes.Breakeven || this.entity.ctype == ContractTypes.AGBreakeven) && (this.entity.breakevenFixedId && this.entity.breakevenRollingId))
            this.listItems = this.getMultiStateProgressBarList("BREAKEVENFixedAndRolling", 8);
    }


    private fillAutoCompleteAndGrid() {
        this.isLoading = true;
        forkJoin([this.autoService.GetListItemData({ itemData: "BONUS_TYPE", itemValue: 1 }, ApiActionName.GetMarketSystemCodeDescriptionList),
        this.autoService.GetListItemData({ itemData: "ADVANCE_TYPE", itemValue: 1 }, ApiActionName.GetMarketSystemCodeDescriptionList),
        this.autoService.GetListItemData({ itemData: "BONUS_ITEMS", itemValue: 1 }, ApiActionName.GetMarketSystemCodeDescriptionList),
        this.autoService.GetListItemData({}, "GetEventList"),
        this.service.GetData({ contractId: this.entity.contractId, cGFlag: 'C' }, "SharedServices", "GetCotractGroupHeader"),
        this.autoService.GetListItemData({ itemValue: this.entity.wizardId, itemData: this.entity.ctype == ContractTypes.AGBreakeven ? "A" : "G" }, "GetBreakStmtList"),
        this.service.SearchData(this.entity, this.controllerName)]).subscribe(results => {
            this.autoDataSource.bonusTypeData = results[0].json();
            this.autoDataSource.advanceTypeData = results[1].json();
            this.autoDataSource.paidWhenTypeData = results[2].json();
            this.autoDataSource.eventTypeData = results[3].json();
            this.autoDataSource.participantTypeData = [{ itemValue: results[4].json().entity.parStakeRoleId, itemData: results[4].json().entity.participantName }];
            this.autoDataSource.breakevenEventTypeData = results[5].json();
            this.bindGrid(results[6]);
            this.isLoading = false;
        },
            error => {
                this.isLoading = false;
            });
    }

    public checkFormValid() {
        if (this.entity.paymentTypeInd)
            this.localVariables.selectedAdvanceType = null;
        if (!this.entity.paymentTypeInd)
            this.localVariables.selectedBonusType = null;
        if (this.entity.bonusAmount > 0) {
            if (!this.numberRangeValidation(this.entity.bonusAmount, 0, 999999999999.99, "Amount"))
                return false;
        }
        if (this.entity.wizardType == "TV") {
            if (this.entity.maxBonusAmt > 0) {
                if (!this.numberRangeValidation(this.entity.maxBonusAmt, 0, 999999999999.99, "Maximum Amount"))
                    return false;
            }
            if (this.entity.maxBonusAmt < this.entity.bonusAmount) {
                this.showMessage("Maximum amount has to be greater than Bonus amount").subscribe(result => {
                    this.setFocusAfterValidation("maxAmount");
                });
                return false;
            }
        }
        if (this.localVariables.selectedAdvanceType == "CONTRACTUAL" || this.localVariables.selectedBonusType == "CONTRACTUAL") {
            if (!this.entity.grossProceedsAmount && !this.localVariables.selectedPaidWhen && !this.entity.eventCode && !this.localVariables.selectedBreakEven) {
                this.showMessage('Please select Item/event/Breakeven').subscribe(result => {
                    this.setFocusAfterValidation("paidWhen");
                });
                return false;
            }
        }
        if (((this.entity.grossProceedsAmount > 0 || this.localVariables.selectedPaidWhen) && (this.entity.eventCode > 0 || this.localVariables.selectedBreakEven) && (this.entity.eventCode > 0 || this.localVariables.selectedBreakEven))) {
            this.showMessage('Can select only one of Item/event/Breakeven').subscribe(result => {
                this.setFocusAfterValidation("paidWhen");
            });
            return false;
        }
        if ((!this.entity.grossProceedsAmount && this.localVariables.selectedPaidWhen)) {
            this.showMessage('Please select an Item and enter an Amount').subscribe(result => {
                this.setFocusAfterValidation("grossProceedsAmount");
            });
            return false;
        }
        if ((this.entity.grossProceedsAmount > 0 && !this.localVariables.selectedPaidWhen)) {
            this.showMessage('Please select an Item and enter an Amount').subscribe(result => {
                this.setFocusAfterValidation("paidWhen");
            });
            return false;
        }
        if (this.entity.grossProceedsAmount > 0) {
            if (!this.numberRangeValidation(this.entity.grossProceedsAmount, 0, 999999999999.99, "Amount"))
                return false;
        }
        if (this.entity.wizardType == "TV") {
            if (this.entity.dateIndicator != null) {
                var cursel;
                if (this.entity.dateIndicator == false)
                    cursel = "Current Period"
                else
                    cursel = "Today"
                if ((!this.localVariables.bonusDateConstant) && (!this.localVariables.selectedDateItem)) {
                    this.showMessage("A date has to be entered or selected from the dropdown for " + cursel).subscribe(result => {
                        this.setFocusAfterValidation("BonusDate");
                    });
                    return false;
                }
                if ((this.localVariables.bonusDateConstant) && (this.localVariables.selectedDateItem)) {
                    this.showMessage("Please enter only one date for " + cursel).subscribe(result => {
                        this.setFocusAfterValidation("BonusDate");
                    });
                    return false;
                }
                if (((this.entity.plusNbrOfYears) && (this.entity.plusNbrOfMonths) && (this.entity.plusNbrOfDays)) ||
                    ((this.entity.plusNbrOfYears) && (this.entity.plusNbrOfMonths)) || ((this.entity.plusNbrOfYears) && (this.entity.plusNbrOfDays)) ||
                    ((this.entity.plusNbrOfMonths) && (this.entity.plusNbrOfDays))) {
                    this.showMessage("Plus Years, Months and Days cannot be entered at the same time").subscribe(result => {
                        this.setFocusAfterValidation("plusYears");
                    });
                    return false;
                }
                if (((this.entity.everyNbrOfYears) && (this.entity.everyNbrOfMonths) && (this.entity.everyNbrOfDays)) ||
                    ((this.entity.everyNbrOfYears) && (this.entity.everyNbrOfMonths)) || ((this.entity.everyNbrOfYears) && (this.entity.everyNbrOfDays)) ||
                    ((this.entity.everyNbrOfMonths) && (this.entity.everyNbrOfDays))) {
                    this.showMessage("Every Years, Months and Days cannot be entered at the same time").subscribe(result => {
                        this.setFocusAfterValidation("everyYears");
                    });
                    return false;
                }
            }
        }
        if (this.localVariables.selectedAdvanceType == "NON-CONTRACTUAL") {
            if (!this.entity.paidInd) {
                this.showMessage('Previously paid has to be checked for Non Contractual Advance');
                return false;
            }
        }
        if (this.entity.paidInd && (!this.entity.checkDate)) {
            this.showMessage('Please enter check date when Previously paid').subscribe(result => {
                this.setFocusAfterValidation("checkDate");
            });
            return false;
        }
        if ((!this.entity.paidInd) && (this.entity.checkDate)) {
            this.showMessage('Please check Previously paid when check date is entered');
            return false;
        }
        if (!this.entity.paidInd) {
            if (!this.entity.numberOfMailDays) {
                this.showMessage("Please enter Mail within ... days").subscribe(result => {
                    this.setFocusAfterValidation("numberOfMailDays");
                });
                return false;
            }
        }
        return true;
    }

    private setLabels() {
        if (!this.checkFormValid())
            return false;
        var desc_str;
        if (!this.entity.bonusLabel1 || this.entity.bonusLabel1 == "") {
            var advance_bonus_caption = '';
            if (this.entity.paymentTypeInd)
                advance_bonus_caption = " Bonus";
            else {
                if (this.localVariables.selectedAdvanceType == "CONTRACTUAL")
                    advance_bonus_caption = " Advance";
                else if (this.localVariables.selectedAdvanceType == "NON-CONTRACTUAL")
                    advance_bonus_caption = " Advance";
                else
                    advance_bonus_caption = "Fixed Compensation Advance";
            }
            this.entity.bonusLabel1 = "$" + this.shimZeros(this.entity.bonusAmount) + advance_bonus_caption;
            if (this.localVariables.selectedPaidWhen != null) {
                this.entity.bonusLabel2 = "when " + this.localVariables.selectedPaidWhen;
                this.entity.bonusLabel3 = "equals $" + this.shimZeros(this.entity.grossProceedsAmount);
            }
            else if (this.localVariables.selectedEvent != null)
                this.entity.bonusLabel2 = "at " + this.localVariables.selectedEvent;
            else if (this.localVariables.selectedBreakEven != null)
                this.entity.bonusLabel2 = "at " + this.localVariables.selectedBreakEven;
            else if (this.entity.wizardType == "TV" && this.entity.dateIndicator != null) {
                var seltype, seldt;
                if (this.entity.dateIndicator == false) {
                    seltype = "Current Period";
                }
                else {
                    seltype = "Today";
                }
                if (this.localVariables.selectedDateItem) {
                    seldt = this.localVariables.selectedDateItem;
                }
                else {
                    seldt = this.entity.bonusDateConstant;
                }
                this.entity.bonusLabel1 = this.entity.bonusLabel1 + " Paid";
                this.entity.bonusLabel2 = "when " + seltype + " " + this.localVariables.selectedDateOperator + " " + seldt;
                this.entity.bonusLabel3 = "";
                if (this.entity.plusNbrOfYears)
                    this.entity.bonusLabel2 = this.entity.bonusLabel2 + " + " + this.entity.plusNbrOfYears + " Years";
                else if (this.entity.plusNbrOfMonths)
                    this.entity.bonusLabel2 = this.entity.bonusLabel2 + " + " + this.entity.plusNbrOfMonths + " Months";
                else if (this.entity.everyNbrOfDays)
                    this.entity.bonusLabel2 = this.entity.bonusLabel2 + " + " + this.entity.everyNbrOfDays + " Days";

                if ((this.entity.everyNbrOfYears) || (this.entity.everyNbrOfMonths) || (this.entity.everyNbrOfDays)) {
                    if (this.entity.everyNbrOfYears)
                        this.entity.bonusLabel3 = "and every " + this.entity.everyNbrOfYears + " years thereafter";
                    else if (this.entity.everyNbrOfMonths)
                        this.entity.bonusLabel3 = "and every " + this.entity.everyNbrOfMonths + " months thereafter";
                    else if (this.entity.everyNbrOfDays)
                        this.entity.bonusLabel3 = "and every " + this.entity.everyNbrOfDays + " days thereafter";

                }
                if (this.entity.maxBonusAmt)
                    this.entity.bonusLabel3 = this.entity.bonusLabel3 + " for a max of $" + this.entity.maxBonusAmt;
            }
            var allInOne = 0;
            if (this.entity.bonusLabel1)
                allInOne = parseFloat(this.entity.bonusLabel1.length);
            if (this.entity.bonusLabel2)
                allInOne += parseFloat(this.entity.bonusLabel2.length);
            if (this.entity.bonusLabel3)
                allInOne += parseFloat(this.entity.bonusLabel3.length);
            var line1len = 0;
            if (this.entity.bonusLabel1)
                line1len = parseFloat(this.entity.bonusLabel1.length);
            if (this.entity.bonusLabel2)
                line1len += parseFloat(this.entity.bonusLabel2.length);
            var line2len = 0;
            if (this.entity.bonusLabel2)
                line2len = parseFloat(this.entity.bonusLabel2.length);
            if (this.entity.bonusLabel3)
                line2len += parseFloat(this.entity.bonusLabel3.length);
            if (this.localVariables.selectedAdvanceType == "FIXED-COMPENSATION") {
                desc_str = advance_bonus_caption;
                this.entity.bonusLabel1 = desc_str;
                this.entity.bonusLabel2 = "";
                this.entity.bonusLabel3 = "";
            }
            else if (this.localVariables.selectedAdvanceType == "NON-CONTRACTUAL") {
                desc_str = this.entity.bonusLabel1;
                if (this.entity.checkDate != null)
                    desc_str = desc_str + " (" + this.entity.checkDate + ")";
                this.entity.bonusLabel1 = desc_str;
                this.entity.bonusLabel2 = "";
                this.entity.bonusLabel3 = "";
            }
            if (allInOne <= 58) {
                this.entity.bonusLabel1 = this.entity.bonusLabel1 + " " + this.entity.bonusLabel2 + " " + this.entity.bonusLabel3;
                this.entity.bonusLabel2 = "";
                this.entity.bonusLabel3 = "";
            }
            else if (line1len <= 59) {
                this.entity.bonusLabel1 = this.entity.bonusLabel1 + " " + this.entity.bonusLabel2;
                this.entity.bonusLabel2 = "   " + this.entity.bonusLabel3;
                this.entity.bonusLabel3 = "";
            }
            else if (line2len <= 56) {
                this.entity.bonusLabel1 = this.entity.bonusLabel1;
                this.entity.bonusLabel2 = "   " + this.entity.bonusLabel2 + " " + this.entity.bonusLabel3;
                this.entity.bonusLabel3 = "";
            }
            else {
                this.entity.bonusLabel1 = this.entity.bonusLabel1;
                this.entity.bonusLabel2 = "   " + this.entity.bonusLabel2;
                this.entity.bonusLabel3 = "   " + this.entity.bonusLabel3;
            }
        }
    }

    public postonSelectGridRow(e) {
        this.setEntity();
        this.getGridSelectedRecord({ wizardType: this.entity.wizardType, bonusId: this.entity.bonusId });
        this.localVariables.bonusId = this.entity.bonusId;
    }

    public postSelectedRecord() {
        this.localVariables.selectedAdvanceType = this.getItemData(this.autoDataSource.advanceTypeData, this.entity.advanceTypeCode, null);
        this.localVariables.selectedBonusType = this.getItemData(this.autoDataSource.bonusTypeData, this.entity.advanceTypeCode, null);
        this.localVariables.selectedPaidWhen = this.getItemData(this.autoDataSource.paidWhenTypeData, this.entity.bonusItemCode, null);
        this.localVariables.selectedParticipantType = JSON.parse(localStorage.getItem("selectedContractGroup")).stakeHolderName;
        this.localVariables.selectedBreakEven = this.getItemData(this.autoDataSource.breakevenEventTypeData, this.entity.breakevenStatementId, null);
        this.setEntity();
        if (this.entity.checkDate) {
            this.entity.checkDate = this.ConvertToDateFormat(this.entity.checkDate);
            this.entity.checkDate = this.ConvertToStringDateFormatFullLength(this.entity.checkDate);
            this.localVariables.checkDate = this.ConvertToDateFormat(this.entity.checkDate);
        }
        this.entity.bonusId = this.localVariables.bonusId;
        this.localVariables.selectedDateOperator = this.getItemData(this.autoDataSource.dateOperatorTypeData, this.entity.bonusDateOprerator, null);
        this.localVariables.selectedDateItem = this.getItemData(this.autoDataSource.bonusDateItemTypeData, this.entity.bonusDateItemCode, null);
    }

    private onBonusTypeDataChange(value) {
        this.localVariables.selectedBonusType = this.getItemData(this.autoDataSource.bonusTypeData, value, null);
        this.entity.advanceTypeCode = value;
        this.onParticipantTypeDataChange(null);
        this.entity.grossProceedsAmount = null;
        this.onEventTypeDataChange(null);
        this.onBreakevenTypeDataChange(null);
        this.localVariables.disableEvent = this.localVariables.disableEquals = this.localVariables.disablePaidWhen = this.localVariables.disableBreakevenEvent = false;
    }

    private onAdvanceTypeDataChange(value) {
        this.localVariables.selectedAdvanceType = this.getItemData(this.autoDataSource.advanceTypeData, value, null);
        this.entity.advanceTypeCode = value;
        if (this.localVariables.selectedAdvanceType) {
            switch (this.localVariables.selectedAdvanceType.toUpperCase()) {
                case "CONTRACTUAL":
                    this.entity.chargeNetPartInd = this.localVariables.disableCharge = true;
                    this.onParticipantTypeDataChange(null);
                    this.entity.grossProceedsAmount = null;
                    this.onEventTypeDataChange(null);
                    this.onEventTypeDataChange(null);
                    this.onBreakevenTypeDataChange(null);
                    this.localVariables.disablePreviouslyPaid = this.localVariables.disableEvent = this.localVariables.disableEquals = this.localVariables.disablePaidWhen = this.localVariables.disableBreakevenEvent = false;
                    break;
                case "NON-CONTRACTUAL":
                    this.localVariables.disableCharge = this.entity.chargeNetPartInd = false;
                    this.onParticipantTypeDataChange(null);
                    this.entity.grossProceedsAmount = null;
                    this.onEventTypeDataChange(null);
                    this.onBreakevenTypeDataChange(null);
                    this.entity.paidInd = this.localVariables.disableEvent = this.localVariables.disableEquals = this.localVariables.disablePaidWhen = this.localVariables.disableBreakevenEvent = true;
                    if (this.entity.checkDate == null) {
                        this.entity.checkDate = JSON.parse(localStorage.getItem("selectedContractGroup")).effectiveDate;
                        this.localVariables.checkDate = this.ConvertToDateFormat(this.entity.checkDate);
                    }
                    break;
                case "FIXED-COMPENSATION":
                    this.entity.chargeNetPartInd = false;
                    this.localVariables.disableCharge = true;
                    this.onParticipantTypeDataChange(null);
                    this.entity.grossProceedsAmount = null;
                    this.onEventTypeDataChange(null);
                    this.onBreakevenTypeDataChange(null);
                    this.entity.paidInd = this.localVariables.disableEvent = this.localVariables.disableEquals = this.localVariables.disablePaidWhen = this.localVariables.disableBreakevenEvent = true;
                    if (this.entity.checkDate == null) {
                        this.entity.checkDate = JSON.parse(localStorage.getItem("selectedContractGroup")).effectiveDate;
                        this.localVariables.checkDate = this.ConvertToDateFormat(this.entity.checkDate);
                    }
                    break;
                default: break;
            }
        }
    }

    private onPaidWhenDataChange(value) {
        this.localVariables.selectedPaidWhen = this.getItemData(this.autoDataSource.paidWhenTypeData, value, null);
        this.entity.bonusItemCode = value;
    }
    private onParticipantTypeDataChange(value) {
        this.localVariables.selectedParticipantType = this.getItemData(this.autoDataSource.participantTypeData, value, null);
        this.entity.participantStkRoleId = value;
    }

    private onEventTypeDataChange(value) {
        this.localVariables.selectedEvent = this.getItemData(this.autoDataSource.eventTypeData, value, null);
        this.entity.eventCode = value;
    }
    private onBreakevenTypeDataChange(value) {
        this.localVariables.selectedBreakEven = this.getItemData(this.autoDataSource.breakevenEventTypeData, value, null);
        this.entity.BreakevenStatementId = value;
    }

    private onChangeCheckDate(value) {
        this.localVariables.checkDate = value;
        this.entity.checkDate = this.ConvertToStringDateFormatFullLength(value);
    }

    private onCheckDateClear() {
        this.entity.checkDate = this.localVariables.checkDate = null;
    }

    private onClickAdd() {
        this.entity = new Entity();
        this.localVariables.selectedAdvanceType = this.localVariables.selectedBonusType = this.localVariables.selectedPaidWhen = this.localVariables.checkDate = this.localVariables.selectedParticipantType = this.localVariables.selectedEvent = null;
        this.localVariables.selectedDateOperator = this.localVariables.bonusDateConstant = this.localVariables.selectedDateItem = null;
        this.localVariables.selectedParticipantType = this.getFirstItemDataFromContainer(this.autoDataSource.participantTypeData);
        this.entity.participantStkRoleId = this.getFirstItemValueFromContainer(this.autoDataSource.participantTypeData);
        this.setEntity();
        this.onBonusClick();
        this.onClickAddRecord();
    }

    private onClickSave() {
        if (!this.checkFormValid())
            return;
        this.setLabels();
        this.entity.bonusLabel1 = this.entity.bonusLabel1 == "" ? null : this.entity.bonusLabel1;
        this.entity.bonusLabel2 = this.entity.bonusLabel2 == "" ? null : this.entity.bonusLabel2;
        this.entity.bonusLabel3 = this.entity.bonusLabel3 == "" ? null : this.entity.bonusLabel3;
        if (!this.validateDate(this.entity.checkDate)) {
            if (this.entity.checkDate == Formats.DatePlaceHolder)
                this.entity.checkDate = null;
            else {
                this.showMessage("Invalid Check Date ").subscribe(result => {
                    this.setFocusAfterValidation("checkDate");
                });
                return;
            }
        }
        if (this.entity.wizardType == "TV" && !this.validateDate(this.entity.bonusDateConstant)) {
            if (this.entity.bonusDateConstant == Formats.DatePlaceHolder)
                this.entity.bonusDateConstant = null;
            else {
                this.showMessage("Invalid Bonus Date ").subscribe(result => {
                    this.setFocusAfterValidation("BonusDate");
                });
                return;
            }
        }
        this.onClickSaveRecord(this.entity);
    }

    public postInsertUpdateGrid() {
        this.getGridData(this.entity);
    }

    public postonDeleteGridRow() {
        this.getGridData(this.entity);
    }

    private onBonusClick() {
        this.entity.chargeNetPartInd = this.localVariables.disableAdvance = this.entity.paymentTypeInd = true;
        this.localVariables.disableCharge = this.localVariables.disableBonus = false;
        this.onAdvanceTypeDataChange(null);
    }

    private onAdvanceClick() {
        this.entity.chargeNetPartInd = this.localVariables.disableCharge = this.localVariables.disableAdvance = this.entity.paymentTypeInd = false;
        this.onBonusTypeDataChange(null);
        this.localVariables.disableBonus = true;
    }

    private onClickBack() {
        this.onBackClick('/participation/setup-contract-break-part-share', this.globalSettings, this.zone);
    }

    private onClickNext() {
        this.onNextClick('/participation/setup-contract-finalize', this.globalSettings, this.zone);
    }

    private onClickCancel() {
        this.setEntity();
        this.onCancelClick(this.entity.wizardId, this.entity.contractId, this.globalSettings, this.zone);
    }

    private closeChild() {
        this.close();
        if (this.selectedRow)
            this.onSelectGridRow(this.selectedRow);
    }

    public postWizardTVStmt() {
        this.isLoading = true;
        this.setEntity();
        this.getDateOperatorList();
        this.getBonusDateItemList();
        this.fillAutoCompleteAndGrid();
        this.isLoading = false;
    }

    private getDateOperatorList() {
        this.autoService.GetListItemData({}, ApiActionName.GetDateOperatorList).subscribe(result => {
            this.autoDataSource.dateOperatorTypeData = result.json();
        }, errData => { this.isLoading = false; });
    }

    private getBonusDateItemList() {
        this.autoService.GetListItemData({ itemData: "BONUS_DATE_ITEMS", itemValue: 1 }, ApiActionName.GetMarketSystemCodeDescriptionList).subscribe(result => {
            this.autoDataSource.bonusDateItemTypeData = result.json();
        }, errData => { this.isLoading = false; });
    }

    private onDateOperatorDataChange(value) {
        this.entity.bonusDateOprerator = value;
        this.localVariables.selectedDateOperator = this.getItemData(this.autoDataSource.dateOperatorTypeData, value, null);
    }

    private onChangeBonusDate(value) {
        this.localVariables.bonusDateConstant = value;
        this.entity.bonusDateConstant = this.ConvertToStringDateFormatFullLength(value);
    }

    private onBonusDateClear() {
        this.entity.bonusDateConstant = this.localVariables.bonusDateConstant = null;
    }

    private onDateItemsDataChange(value) {
        this.entity.bonusDateItemCode = value;
        this.localVariables.selectedDateItem = this.getItemData(this.autoDataSource.bonusDateItemTypeData, value, null);
    }

    GridModel = [{ field: 'bonusAmount', title: 'Payment Amount', width: 100, filterable: true, alignment: 'text-right', format: "#,0.00;(#,0.00)", filter: 'numeric' },
    { field: 'paymentType', title: 'Advance Bonus', width: 100, filterable: true, },
    { field: 'commonCode', title: 'Payment Type', width: 100, filterable: true, },
    { field: 'previouslyPaid', title: 'Previously Paid', width: 100, filterable: true, },
    { field: 'checkDate', title: 'Check Date', width: 80, filterable: true, },
    { field: 'commonCode1', title: 'Payment Based on Item', width: 150, filterable: true, },
    { field: 'grossProceedsAmount', title: 'Item Amount', width: 100, filterable: true, alignment: 'text-right', format: "#,0.00;(#,0.00)", filter: 'numeric' },
    { field: 'eventCode', title: 'Payment Based on Event', width: 100, filterable: true, },
    { field: 'statementDescription', title: 'Payment Based on Breakeven', width: 100, filterable: true, },
    { field: 'chargeNetParticipants', title: 'Charge Net', width: 100, filterable: true, },
    { field: 'numberOfMailDays', title: 'Days to Mail ', width: 100, filterable: true, format: '{0:d}', filter: 'numeric' },
    { field: 'lineNumber', title: 'Label Line', width: 80, filterable: true, format: '{0:d}', filter: 'numeric' },
    { field: 'bonusLabel1', title: 'Bonus / Advance Description', width: 300, filterable: true, }];
}

class Entity {
    checkDate: string;
    bonusId: number;
    wizardId: number;
    bonusAmount: number;
    bonusItemCode: number;
    grossProceedsAmount: number;
    eventCode: number;
    bonusLabel1: string = "";
    bonusLabel2: string = "";
    bonusLabel3: string = "";
    participantStkRoleId: number;
    paymentTypeInd: boolean;
    advanceTypeCode: number;
    paidInd: boolean;
    numberOfMailDays: number;
    breakevenStatementId: number;
    chargeNetPartInd: boolean;
    ctype: string;
    load: string;
    contractId: number;
    breakevenFixedId: number;
    breakevenRollingId: number;
    netTemplateId: number;
    grossTemplateId: number;
    wizardType: string;
    dateIndicator: boolean;
    bonusDateItemCode: number;
    bonusDateConstant: string;
    bonusDateOprerator: string;
    plusNbrOfYears: number;
    plusNbrOfMonths: number;
    plusNbrOfDays: number;
    everyNbrOfYears: number;
    everyNbrOfMonths: number;
    everyNbrOfDays: number;
    maxBonusAmt: number;
    wizardTVStmtId: number;
}

class LocalVariables {
    selectedAdvanceType: string;
    selectedBonusType: string;
    selectedPaidWhen: string;
    checkDate: Date;
    selectedParticipantType: string;
    selectedEvent: string;
    selectedBreakEven: string;
    disableBonus: boolean;
    disableAdvance: boolean;
    disableCharge: boolean;
    disablePaidWhen: boolean;
    disableEvent: boolean;
    disableBreakevenEvent: boolean;
    disableEquals: boolean;
    disablePreviouslyPaid: boolean;
    bonusId: number;
    selectedDateOperator: string;
    bonusDateConstant: Date;
    selectedDateItem: string;
}

class AutoDataSource {
    bonusTypeData: Array<ItemData>;
    advanceTypeData: Array<ItemData>;
    paidWhenTypeData: Array<ItemData>;
    eventTypeData: Array<ItemData>;
    participantTypeData: Array<ItemData>;
    breakevenEventTypeData: Array<ItemData>;
    dateOperatorTypeData: Array<ItemData>;
    bonusDateItemTypeData: Array<ItemData>;
}