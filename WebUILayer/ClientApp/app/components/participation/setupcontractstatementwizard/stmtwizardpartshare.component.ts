import { Component, ViewContainerRef, Router, NgZone } from '../../angular.component';
import { BaseComponent, ItemData } from '../../common/base.component';
import { ParisDBService, AuthenticationService, AutocompleteService } from '../../../../providers/providers.component';
import { DialogService, GridDataResult, State, DataStateChangeEvent, process } from '../../kendo.component';
import { GlobalSettings } from '../../../config/global-settings';
import { ToastsManager, ToastOptions } from 'ng2-toastr/ng2-toastr';
import { UserMessages, ApiActionName } from "../../common/constants";
import { forkJoin } from 'rxjs/observable/forkJoin';
import { StatementWizardBase, ContractTypes } from './stmtwizardbase.component';

@Component({
    selector: 'stmtwizardpartshare',
    templateUrl: './stmtwizardpartshare.component.html',
    host: { '(window:resize)': 'onWindowResize($event)' },
})

export class StmtWizardPartShareComponent extends StatementWizardBase {
    private localVariables: LocalVariables;
    private breakevenEventTypeData: Array<ItemData>;
    private plusTimesTypeData: Array<ItemData>;
    private netStmtTypeData: Array<ItemData>;
    private customGridResult: any[];
    private customGridData: GridDataResult;
    private customGridState: State = { skip: this.state.skip, take: this.state.take };
    public highlightedRowsCustom: any[] = [];
    private isOpenSearch: boolean = false;
    private listItems: any;
    public amtFieldsIds = [0, 3];
    public customAmtFieldsIds = [1, 4, 5, 8];

    constructor(public _router: Router, public aservice: AuthenticationService, public _message: DialogService, public vcr: ViewContainerRef, private globalSettings: GlobalSettings, public service: ParisDBService, private autoservice: AutocompleteService, public zone: NgZone, public toastr: ToastsManager, public toastrOptions: ToastOptions) {
        super(_router, aservice, _message, toastr, vcr, toastrOptions, service, zone);
        this.entity = new Entity();
        this.localVariables = new LocalVariables();
        this.customGridConfig = this.cloneGridConfig();
    }

    ngOnInit() {
        this.setWindowAccessId(this.globalSettings);
        this.SetSpliterHeight(window.innerHeight);
        this.getStmtWizardLocalStorage();
        this.setEntity();
        if (this.entity.wizardType == "TV") {
            this.getTVWizardId();
        }
        else
            this.getGridData(null);
        this.fillAutocomplete();
        this.getCaption();
        this.setMultiProgressBar();
    }

    ngDoCheck() {
        this.SetSpliterHeight(window.innerHeight - this.naturalSrce);
        this.windowCurrentHeight = window.innerHeight;
        this.config.height = this.setGridViewHeight(135) / 2;
        this.customGridConfig.height = this.setGridViewHeight(135) / 2;
    }

    ngOnDestroy() {
        this.globalSettings.isSearchReset = false;
    }

    private getNaturalSourceHeight(e) {
        this.naturalSrce = e;
    }

    public postWizardTVStmt() {
        this.setEntity();
        this.getGridData(null);
    }

    private setMultiProgressBar() {
        if (this.entity.wizardType == "TV")
            this.listItems = this.getMultiStateProgressBarList("TV", 5);
        else if (this.entity.ctype == ContractTypes.Gross)
            this.listItems = this.getMultiStateProgressBarList(ContractTypes.Gross, 4);
        else if (this.entity.ctype == ContractTypes.Net)
            this.listItems = this.getMultiStateProgressBarList(ContractTypes.Net, 4);
        else if ((this.entity.ctype == ContractTypes.Breakeven || this.entity.ctype == ContractTypes.AGBreakeven) && ((this.entity.breakevenFixedId && !this.entity.breakevenRollingId) || (!this.entity.breakevenFixedId && this.entity.breakevenRollingId)))
            this.listItems = this.getMultiStateProgressBarList("BREAKEVENFixedOrRolling", 6);
        else if ((this.entity.ctype == ContractTypes.Breakeven || this.entity.ctype == ContractTypes.AGBreakeven) && (this.entity.breakevenFixedId && this.entity.breakevenRollingId))
            this.listItems = this.getMultiStateProgressBarList("BREAKEVENFixedAndRolling", 7);
    }

    private getCaption() {
        if (this.entity.wizardType == "TV") {
            if (this.entity.ctype == ContractTypes.AGBreakeven)
                this.localVariables.caption = "Accountable Gross";
            else
                this.localVariables.caption = "Gross Proceeds";
        }
        else {
            switch (this.entity.ctype) {
                case ContractTypes.Net:
                    this.localVariables.caption = "Net Proceeds";
                    break;
                case ContractTypes.Gross:
                    this.localVariables.caption = "Gross Proceeds";
                    break;
                case ContractTypes.AGBreakeven:
                    this.localVariables.caption = "Accountable Gross";
                    break;
                default:
                    this.localVariables.caption = "Gross Proceeds";
            }
        }
    }

    public getGridData(entity) {
        this.isLoading = true;
        forkJoin([this.service.SearchData({ wizardType: this.entity.wizardType, wizardId: this.entity.wizardId, wizardTVStmtId: this.entity.wizardTVStmtId, Indicator: 2 }, this.controllerName), this.service.SearchData({ wizardType: this.entity.wizardType, wizardId: this.entity.wizardId, wizardTVStmtId: this.entity.wizardTVStmtId, Indicator: 1 }, this.controllerName)]).subscribe(results => {
            this.bindGrid(results[0]);
            this.bindGridCustom(results[1]);
            if ((results[0].json().entityList.length > 0 || results[1].json().entityList.length > 0)) {
                this.buttonPanelAccess.DisableEdit = false;
                this.buttonPanelAccess.DisableDelete = false;
                this.GetWindowAccessForUserRole();
            }
            else {
                this.buttonPanelAccess.DisableEdit = true;
                this.buttonPanelAccess.DisableDelete = true;
                this.GetWindowAccessForUserRole();
            }
            this.isLoading = false;
        }, errData => { this.isLoading = false });
    }

    public bindGridCustom(result) {
        this.customGridData = null;
        this.customGridResult = null;
        if (this.mode != UserMessages.PageModeEdit)
            this.selectedRow = null;
        if (result.json().message.status) {
            this.customGridResult = result.json().entityList;
            if (this.selectedRow)
                this.onSelectGridRow(this.selectedRow);
            else
                this.onReturn();
            this.disableEditDeletewithNoResult();
            this.postLoadGridData();
        }
        else {
            this.showMessage(result.json().message.lastUserMessage, UserMessages.showMessageTitle, result.json().message.userMessages);
        }
        if (this.customGridResult)
            this.customGridData = { data: this.customGridResult, total: this.customGridResult.length };
        else
            this.customGridData = { data: this.entity, total: 0 };
        this.isLoading = false;
    }

    private fillAutocomplete() {
        this.getPlusTimesData();
        this.getBreakevenEventData();
        this.getNetStmtListData();
    }

    private getPlusTimesData() {
        this.autoservice.GetListItemData({}, ApiActionName.GetPlusTimesList).subscribe(result => {
            this.plusTimesTypeData = result.json();
        }, errData => { this.isLoading = false; });
    }

    private getBreakevenEventData() {
        this.autoservice.GetListItemData({ ItemValue: this.entity.wizardId, ItemData: this.entity.ctype == ContractTypes.AGBreakeven ? "A" : "G" }, ApiActionName.GetBreakStmtList).subscribe(result => {
            this.breakevenEventTypeData = result.json();
        }, errData => { this.isLoading = false; });
    }

    private getNetStmtListData() {
        this.autoservice.GetListItemData({ ItemValue: this.entity.wizardId, ItemData: "A" }, ApiActionName.GetBreakStmtList).subscribe(result => {
            this.netStmtTypeData = result.json();
        }, errData => { this.isLoading = false; });
    }

    private getPresentationTemp() {
        this.isLoading = true;
        var indicator;
        if (this.entity.wizardType == "TV") {
            indicator = 1;
        }
        else {
            indicator = this.entity.ctype == ContractTypes.Gross || this.entity.ctype == ContractTypes.Net ? 1 : 0
        }
        this.service.GetData({ wizardType: this.entity.wizardType, wizardId: this.entity.wizardId, wizardTVStmtId: this.entity.wizardTVStmtId, Indicator: indicator }, this.controllerName, "GetPresentationTemplate").subscribe(result => {
            if (result.json().message.status && result.json().entity) {
                this.localVariables.stmtId = result.json().entity.statementId;
            }
            else {
                this.localVariables.stmtId = null;
            }
            this.isLoading = false;
        }, errData => { this.isLoading = false });
    }

    public postonSelectGridRow(e) {
        this.postGridRowClick(e);
    }

    public postonDoubleClickGridRow(e) {
        this.postGridRowClick(e);
    }

    public postonDeleteGridRow() {
        this.getGridData(null);
    }

    public postGridRowClick(e) {
        this.setEntity();
        this.localVariables.participantShareId = this.entity.participantShareId;
        this.getGridSelectedRecord({ WizardType: this.entity.wizardType, ParticipantShareId: this.entity.participantShareId });
    }

    public postOnReturn() {
        this.highlightedRowsCustom = [];
    }

    public postSelectedRecord() {
        this.entity.participantShareId = this.localVariables.participantShareId;
        this.onBreakevenEventChange(this.entity.breakevenStatementId);
        this.onGrossProceedsFromChange(this.entity.fromBreakevenStatementId);
        this.onPlusTimesFromChange(this.entity.fromActionCode);
        this.onGrossProceedsToChange(this.entity.toBreakevenStatementId);
        this.onPlusTimesToChange(this.entity.toActionCode);
        this.setGridScrollPosition();
        this.setEntity();
    }

    private onClickAdd() {
        this.entity = new Entity();
        this.setEntity();
        this.getPresentationTemp();
        this.onClickAddRecord();
    }

    private onClickUpdate() {
        this.getPresentationTemp();
        this.onClickUpdateRecord();
    }

    private onClickSave() {
        this.entity.participantShareId = this.localVariables.participantShareId;
        this.setEntity();
        if (this.checkFormValid()) {
            this.setLabels();
            this.entity.labelLine1 = this.entity.labelLine1 == "" ? null : this.entity.labelLine1;
            this.entity.labelLine2 = this.entity.labelLine2 == "" ? null : this.entity.labelLine2;
            this.entity.labelLine3 = this.entity.labelLine3 == "" ? null : this.entity.labelLine3;
            this.onClickSaveRecord(this.entity);
        }
    }

    public checkFormValid() {
        if (this.entity.participantShareAmount != null && this.entity.participantShareAmount >= 0) {
            if (this.entity.participantShareAmount && !this.numberRangeValidation(this.entity.participantShareAmount, 0, 999999999999.99, "Participant Amount"))
                return false;
            if (this.entity.paidEveryAmount == undefined || this.entity.paidEveryAmount == null) {
                this.showMessage('Please enter Paid Every Amount').subscribe(result => {
                    this.setFocusAfterValidation("PaidEveryAmount");
                });
                return false;
            }
            if (this.entity.paidEveryAmount && !this.numberRangeValidation(this.entity.paidEveryAmount, 0, 999999999999.99, "Paid Every Amount"))
                return false;
            if (this.entity.itemCode == undefined || this.entity.itemCode == null) {
                this.showMessage('Please select a item code').subscribe(result => {
                    this.setFocusAfterValidation("glItemCode", "HTML");
                });
                return false;
            }
            if (this.entity.overAmount == undefined || this.entity.overAmount == null) {
                this.showMessage('Please enter Over Amount').subscribe(result => {
                    this.setFocusAfterValidation("OverAmount");
                });
                return false;
            }
            if (this.entity.overAmount && !this.numberRangeValidation(this.entity.overAmount, 0, 999999999999.99, "Paid Over Amount"))
                return false;
            if ((this.entity.overAmount != null && this.entity.overAmount >= 0) && this.localVariables.selectedBreakevenEvent) {
                this.showMessage('Please select either a breakeven event or Paid over amount').subscribe(result => {
                    this.setFocusAfterValidation("breakevenEvent");
                });
                return false;
            }
            if ((this.entity.participantSharePercent != null && this.entity.participantSharePercent >= 0) || (this.entity.fromGrossProceedsAmount != null && this.entity.fromGrossProceedsAmount >= 0) || this.entity.fromBreakevenStatementId || this.entity.fromActionCode || (this.entity.fromPlusAmount != null && this.entity.fromPlusAmount >= 0) || (this.entity.toGrossProceedsAmount != null && this.entity.toGrossProceedsAmount >= 0) || this.entity.toBreakevenStatementId || this.entity.toActionCode || (this.entity.toPlusAmount != null && this.entity.toPlusAmount >= 0)) {
                this.showMessage('Only one of the participant share type is allowed').subscribe(result => {
                    this.setFocusAfterValidation("ParticipantShare");
                });
                return false;
            }
        }
        else {
            if (this.entity.participantSharePercent == undefined || this.entity.participantSharePercent == null) {
                this.showMessage('Please enter Participant Share').subscribe(result => {
                    this.setFocusAfterValidation("ParticipantShare");
                });
                return false;
            }
            if (this.entity.participantSharePercent && !this.numberRangeValidation(this.entity.participantSharePercent, 0, 100, "Participant Share"))
                return false;
            if ((this.entity.fromGrossProceedsAmount == undefined || this.entity.fromGrossProceedsAmount == null) && !this.localVariables.selectedGrossProceedsFrom) {
                this.showMessage('Please enter either From ' + this.localVariables.caption + ' Amount or select ' + this.localVariables.caption + ' at Breakeven').subscribe(result => {
                    this.setFocusAfterValidation("fromGrossProceedsAmount");
                });
                return false;
            }
            if ((this.entity.fromGrossProceedsAmount != null && this.entity.fromGrossProceedsAmount >= 0) && (this.entity.fromBreakevenStatementId || this.entity.fromActionCode || (this.entity.fromPlusAmount != null && this.entity.fromPlusAmount >= 0))) {
                this.showMessage('Cannot select both From ' + this.localVariables.caption + ' Amount and From ' + this.localVariables.caption + ' At').subscribe(result => {
                    this.setFocusAfterValidation("fromGrossProceedsAmount");
                });
                return false;
            }
            if (this.entity.fromGrossProceedsAmount && !this.numberRangeValidation(this.entity.fromGrossProceedsAmount, 0, 999999999999.99, 'From ' + this.localVariables.caption + ' Amount'))
                return false;
            if (this.localVariables.selectedGrossProceedsFrom) {
                if ((!this.entity.fromActionCode && (this.entity.fromPlusAmount != null && this.entity.fromPlusAmount >= 0))) {
                    this.showMessage('Please select/deselect both From Plus/Times and Amount').subscribe(result => {
                        this.setFocusAfterValidation("fromActionCode");
                    });
                    return false;
                }
                if ((this.entity.fromActionCode && (this.entity.fromPlusAmount == undefined || this.entity.fromPlusAmount == null))) {
                    this.showMessage('Please select/deselect both From Plus/Times and Amount').subscribe(result => {
                        this.setFocusAfterValidation("fromPlusAmount");
                    });
                    return false;
                }
                if (this.entity.fromPlusAmount && !this.numberRangeValidation(this.entity.fromPlusAmount, 0, 999999999999.99, 'From ' + this.localVariables.caption + ' At Amount'))
                    return false;
            }
            if ((this.entity.toGrossProceedsAmount != null && this.entity.toGrossProceedsAmount >= 0) && (this.entity.toBreakevenStatementId || this.entity.toActionCode || this.entity.toPlusAmount)) {
                this.showMessage('Cannot select both To ' + this.localVariables.caption + ' Amount and To ' + this.localVariables.caption + ' At').subscribe(result => {
                    this.setFocusAfterValidation("toGrossProceedsAmount");
                });
                return false;
            }
            if (this.entity.toGrossProceedsAmount && !this.numberRangeValidation(this.entity.toGrossProceedsAmount, 0, 999999999999.99, 'To ' + this.localVariables.caption + ' Amount'))
                return false;
            if (this.localVariables.selectedGrossProceedsTo) {
                if ((!this.entity.toActionCode && (this.entity.toPlusAmount != null && this.entity.toPlusAmount >= 0))) {
                    this.showMessage('Please select/deselect both From Plus/Times and Amount').subscribe(result => {
                        this.setFocusAfterValidation("toActionCode");
                    });
                    return false;
                }
                if ((this.entity.toActionCode && (this.entity.toPlusAmount == undefined || this.entity.toPlusAmount == null))) {
                    this.showMessage('Please select/deselect both From Plus/Times and Amount').subscribe(result => {
                        this.setFocusAfterValidation("toPlusAmount");
                    });
                    return false;
                }
                if (this.entity.toPlusAmount && !this.numberRangeValidation(this.entity.toPlusAmount, 0, 999999999999.99, 'To ' + this.localVariables.caption + ' At Amount'))
                    return false;
            }
        }
        return true;
    }

    private setLabels() {
        if (!this.entity.lineLabel1 || this.entity.lineLabel1 == "") {
            if (!this.checkFormValid())
                return false;
            if (this.entity.participantShareAmount != null && this.entity.participantShareAmount >= 0) {
                this.entity.labelLine1 = "$" + this.shimZeros(this.entity.participantShareAmount);
                if ((this.entity.breakevenStatementId) && (this.entity.itemCode == undefined || this.entity.itemCode == null)) {
                    this.entity.labelLine1 = this.entity.labelLine1 + " On " + this.localVariables.selectedNetStmt + " $F";
                }
                else {
                    this.entity.labelLine1 = this.entity.labelLine1 + " Paid Every $" + this.shimZeros(this.entity.paidEveryAmount) + " of";
                    if (this.entity.overAmount == undefined || this.entity.overAmount == null) {
                        this.entity.labelLine2 = this.localVariables.statementItemDesc + " Over "
                        this.entity.labelLine3 = this.localVariables.selectedNetStmt + " $F"
                    }
                    else {
                        this.entity.labelLine2 = this.localVariables.statementItemDesc + " Over $" + this.shimZeros(this.entity.overAmount);
                    }
                }
                this.entity.labelLine1 = this.entity.labelLine1;
                this.entity.labelLine2 = "   " + this.entity.labelLine2;
                if (this.entity.labelLine3 && this.entity.labelLine3.length > 0)
                    this.entity.labelLine3 = "   " + this.entity.labelLine3;
                return true;
            }

            if (this.entity.participantSharePercent != null && this.entity.participantSharePercent >= 0)
                this.entity.labelLine1 = this.shimZeros(this.entity.participantSharePercent) + "% of " + this.localVariables.caption;

            if (this.entity.fromGrossProceedsAmount == 1.00 || this.entity.fromGrossProceedsAmount == 1)
                this.entity.labelLine2 = "from First Dollar";
            else if (this.entity.fromGrossProceedsAmount != null && this.entity.fromGrossProceedsAmount >= 0) {
                if ((this.entity.toGrossProceedsAmount == undefined || this.entity.toGrossProceedsAmount == null) && !this.localVariables.selectedGrossProceedsTo) {
                    this.entity.labelLine2 = "in excess of $" + this.shimZeros(this.entity.fromGrossProceedsAmount);
                }
                else
                    this.entity.labelLine2 = "from $" + this.shimZeros(this.entity.fromGrossProceedsAmount);
            }
            else if (this.localVariables.selectedGrossProceedsFrom) {
                if ((this.entity.toGrossProceedsAmount == undefined || this.entity.toGrossProceedsAmount == null) && !this.localVariables.selectedGrossProceedsTo) {
                    this.entity.labelLine2 = "in excess of " + this.localVariables.selectedGrossProceedsFrom;
                    if (!this.entity.fromActionCode)
                        this.entity.labelLine2 = this.entity.labelLine2 + " $F";
                }
                else {
                    this.entity.labelLine2 = "from " + this.localVariables.selectedGrossProceedsFrom;
                    if (!this.entity.fromActionCode)
                        this.entity.labelLine2 = this.entity.labelLine2 + " $F";
                }
                if (this.entity.fromActionCode) {
                    this.entity.labelLine2 = this.entity.labelLine2 + " " + this.entity.fromActionCode + " $" + this.shimZeros(this.entity.fromPlusAmount);
                    this.entity.labelLine2 = this.entity.labelLine2 + " $F";
                }
            }

            if (this.entity.toGrossProceedsAmount != null && this.entity.toGrossProceedsAmount >= 0) {
                this.entity.labelLine3 = "to $" + this.shimZeros(this.entity.toGrossProceedsAmount);
            }

            if (this.localVariables.selectedGrossProceedsTo) {
                this.entity.labelLine3 = "to " + this.localVariables.selectedGrossProceedsTo;
                if (!this.entity.toActionCode)
                    this.entity.labelLine3 = this.entity.labelLine3 + " $T";
            }
            if (this.entity.toActionCode) {
                this.entity.labelLine3 = this.entity.labelLine3 + " " + this.entity.toActionCode + " $" + this.shimZeros(this.entity.toPlusAmount);
                this.entity.labelLine3 = this.entity.labelLine3 + " $T";
            }

            var allInOne = 0;
            if (this.entity.labelLine1)
                allInOne = parseFloat(this.entity.labelLine1.length);
            if (this.entity.labelLine2)
                allInOne += parseFloat(this.entity.labelLine2.length);
            if (this.entity.labelLine3)
                allInOne += parseFloat(this.entity.labelLine3.length);

            var line1len = 0;
            if (this.entity.labelLine1)
                line1len = parseFloat(this.entity.labelLine1.length);
            if (this.entity.labelLine2)
                line1len += parseFloat(this.entity.labelLine2.length);

            var line2len = 0;
            if (this.entity.labelLine2)
                line2len = parseFloat(this.entity.labelLine2.length);
            if (this.entity.labelLine3)
                line2len += parseFloat(this.entity.labelLine3.length);

            if (allInOne <= 58) {
                this.entity.labelLine1 = this.entity.labelLine1 + " " + this.entity.labelLine2 + " " + this.entity.labelLine3;
                this.entity.labelLine2 = "";
                this.entity.labelLine3 = "";
            }
            else if (line1len <= 59) {
                this.entity.labelLine1 = this.entity.labelLine1 + " " + this.entity.labelLine2;
                this.entity.labelLine2 = "   " + this.entity.labelLine3;
                this.entity.labelLine3 = "";
            }
            else if (line2len <= 56) {
                this.entity.labelLine1 = this.entity.labelLine1;
                this.entity.labelLine2 = "   " + this.entity.labelLine2 + " " + this.entity.labelLine3;
                this.entity.labelLine3 = "";
            }
            else {
                this.entity.labelLine1 = this.entity.labelLine1;
                this.entity.labelLine2 = "   " + this.entity.labelLine2;
                this.entity.labelLine3 = "   " + this.entity.labelLine3;
            }

            var descr2_len = 0
            if (this.entity.labelLine2)
                descr2_len = this.entity.labelLine2.length;
            if (descr2_len > 0) {
                if (this.entity.labelLine2.substr(descr2_len - 2, descr2_len - 1) == '$F') {
                    this.entity.labelLine1 = this.entity.labelLine1;
                    this.entity.labelLine2 = "   " + this.entity.labelLine2;
                    if (this.entity.labelLine3 && this.entity.labelLine3.length > 0)
                        this.entity.labelLine3 = "   " + this.entity.labelLine3;
                }
            }
        }
    }

    public postInsertUpdateGrid() {
        this.gridData = this.customGridData;
        this.getGridData(null);
    }

    private dataStateChangeCustom(state: DataStateChangeEvent): void {
        this.customGridState = state;
        this.customGridData = process(this.customGridResult, this.customGridState);
    }

    private resetFilterCustom(): void {
        this.customGridState.filter = undefined;
        this.customGridData = { data: this.customGridResult, total: this.customGridResult.length };
    }

    private onClickSelectGLItem() {
        this.isOpenSearch = true;
    }

    private onClickFlyoffOk() {
        if (!this.localVariables.selectedItemCode) {
            this.showMessage(UserMessages.okselectRecord);
            return;
        }
        this.entity.itemCode = this.localVariables.selectedItemCode;
        this.localVariables.selectedItemCode = null;
        this.getInputfocusElem();
        this.closeSearch();
    }

    private onSelGLItemRow(e) {
        this.setItemCode(e)
    }

    private onDblClickGLItemRow(e) {
        this.setItemCode(e);
        this.entity.itemCode = this.localVariables.selectedItemCode;
        this.localVariables.selectedItemCode = null;
        this.getInputfocusElem();
        this.closeSearch();
    }

    private setItemCode(e) {
        this.localVariables.selectedItemCode = e.dataItem.statementItemCode.trim();
        this.localVariables.statementItemDesc = e.dataItem.statementItemDesc.trim();
    }

    private closeSearch() {
        this.isOpenSearch = false;
    }

    private onBreakevenEventChange(value) {
        this.entity.breakevenStatementId = value ? value : null;
        this.localVariables.selectedBreakevenEvent = this.getItemData(this.breakevenEventTypeData, value, null);
        this.localVariables.selectedNetStmt = this.getItemData(this.netStmtTypeData, this.entity.breakevenStatementId, null);
    }

    private onGrossProceedsFromChange(value) {
        this.entity.fromBreakevenStatementId = value ? value : null;
        this.localVariables.selectedGrossProceedsFrom = this.getItemData(this.breakevenEventTypeData, value, null);
    }

    private onPlusTimesFromChange(value) {
        this.entity.fromActionCode = value;
    }

    private onGrossProceedsToChange(value) {
        this.entity.toBreakevenStatementId = value ? value : null;
        this.localVariables.selectedGrossProceedsTo = this.getItemData(this.breakevenEventTypeData, value, null);
    }

    private onPlusTimesToChange(value) {
        this.entity.toActionCode = value ? value : null;
    }

    private onSelectRowCustom(e) {
        this.highlightedRows = [];
        this.onSelectGridRow(e);
    }

    private onDoubleClickRowCustom(e) {
        this.highlightedRows = [];
        this.onDoubleClickGridRow(e);
    }

    private onSelectRow(e) {
        this.highlightedRowsCustom = [];
        this.onSelectGridRow(e);
    }

    private onDoubleClickRow(e) {
        this.highlightedRowsCustom = [];
        this.onDoubleClickGridRow(e);
    }

    public postClearFlyOffSearch(source) {
        this.localVariables.selectedItemCode = this.entity.itemCode = null;
    }

    private onClickBack() {
        if (this.entity.wizardType == "TV" || this.entity.ctype == ContractTypes.Gross || this.entity.ctype == ContractTypes.Net) {
            this.onBackClick('/participation/setup-contract-royalty-rate-override', this.globalSettings, this.zone);
        }
        else if (this.entity.ctype == ContractTypes.AGBreakeven || this.entity.ctype == ContractTypes.Breakeven) {
            this.onBackClick('/participation/setup-contract-breakeven', this.globalSettings, this.zone);
        }
    }

    private onClickNext() {
        if (this.entity.wizardType == "TV") {
            this.onNextClick('/participation/setup-contract-breakbonus', this.globalSettings, this.zone);
        }
        else if (this.entity.ctype == ContractTypes.Gross || this.entity.ctype == ContractTypes.Net) {
            this.onNextClick('/participation/setup-contract-bonus-list', this.globalSettings, this.zone);
        }
        else if (this.entity.ctype == ContractTypes.Breakeven || this.entity.ctype == ContractTypes.AGBreakeven) {
            this.onNextClick('/participation/setup-contract-breakbonus', this.globalSettings, this.zone);
        }
    }

    private onClickCancel() {
        this.onCancelClick(this.entity.wizardId, this.entity.contractId, this.globalSettings, this.zone);
    }

    private closeChild() {
        this.close();
        if (this.selectedRow)
            this.onSelectGridRow(this.selectedRow);
    }

    GridModel = [{ field: 'participantAmount', title: 'Participant Amount', width: 150, filterable: true, alignment: 'text-right', format: "#,0.00;(#,0.00)", filter: 'numeric' },
    { field: 'paidEveryAmount', title: 'Paid Every', width: 150, filterable: true, alignment: 'text-right', format: '{0:n2}', filter: 'numeric' },
    { field: 'item', title: 'Item', width: 100, filterable: true, },
    { field: 'overAmount', title: 'Over Amount', width: 150, filterable: true, alignment: 'text-right', format: "#,0.00;(#,0.00)", filter: 'numeric' },
    { field: 'breakevenStmtId', title: 'Breakeven Event', width: 150, filterable: true, }];

    CustomGridModel = [{ field: 'participantSharePercent', title: 'Part Share Pct', width: 150, filterable: true, alignment: 'text-right', format: '{0:n5}', filter: 'numeric' },
    { field: 'fromGrossProceedsAmount', title: 'From Gross Proceeds Amount', width: 150, filterable: true, alignment: 'text-right', format: "#,0.00;(#,0.00)", filter: 'numeric' },
    { field: 'statementDesc', title: 'From Gross Proceeds at Breakeven', width: 150, filterable: true, },
    { field: 'fromActionCode', title: '+ or *', width: 50, filterable: true, },
    { field: 'fromPlusAmout', title: 'Amount', width: 50, filterable: true, alignment: 'text-right', format: "#,0.00;(#,0.00)", filter: 'numeric' },
    { field: 'toGrossProceedsAmount', title: 'To Gross Proceeds Amount', width: 100, filterable: true, alignment: 'text-right', format: "#,0.00;(#,0.00)", filter: 'numeric' },
    { field: 'statementDesc1', title: 'To Gross Proceeds at Breakeven', width: 100, filterable: true, },
    { field: 'toActionCode', title: '+ or *', width: 80, filterable: true, },
    { field: 'toPlusAmount', title: 'Amount', width: 80, filterable: true, alignment: 'text-right', format: "#,0.00;(#,0.00)", filter: 'numeric' },
    { field: 'lineNumber', title: 'Line Number', width: 100, filterable: true, },
    { field: 'labelLine1', title: 'Participant share Label', width: 150, filterable: true, }];
}

class Entity {
    wizardId: number;
    participantShareId: number;
    statementId: number;
    participantShareAmount: number;
    paidEveryAmount: number;
    ItemCode: number;
    overAmount: number;
    participantSharePercent: number;
    fromGrossProceedsAmount: number;
    fromBreakevenStatementId: number;
    fromActionCode: number;
    fromPlusAmount: number;
    toGrossProceedsAmount: number;
    toBreakevenStatementId: number;
    toActionCode: number;
    toPlusAmount: number;
    ctype: string;
    load: string;
    contractId: number;
    breakevenFixedId: number;
    breakevenRollingId: number;
    netTemplateId: number;
    grossTemplateId: number;
    wizardType: string;
    wizardTVStmtId: number;
}

class LocalVariables {
    stmtId: number;
    selectedItemCode: string;
    statementItemDesc: string;
    breakevenEventData: string;
    selectedBreakevenEvent: string;
    selectedPlusTimesFrom: string;
    selectedPlusTimesTo: string;
    selectedGrossProceedsFrom: string;
    selectedGrossProceedsTo: string;
    caption: string;
    participantShareId: number;
    selectedNetStmt: string;
}