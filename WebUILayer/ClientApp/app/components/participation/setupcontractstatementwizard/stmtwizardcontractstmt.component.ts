import { Component, ViewContainerRef, Router, NgZone } from '../../angular.component';
import { BaseComponent, ItemData } from '../../common/base.component';
import { ParisDBService, AuthenticationService } from '../../../../providers/providers.component';
import { DialogService } from '../../kendo.component';
import { GlobalSettings } from '../../../config/global-settings';
import { ToastsManager, ToastOptions } from 'ng2-toastr/ng2-toastr';
import { UserMessages } from "../../common/constants";
import { AutocompleteService } from "../../../../providers/AutocompleteService";
import { StatementWizardBase, ContractTypes } from './stmtwizardbase.component';

@Component({
    selector: 'stmtwizardcontractstmt',
    templateUrl: './stmtwizardcontractstmt.component.html',
    host: { '(window:resize)': 'onWindowResize($event)' }
})

export class StmtWizardContractStmtComponent extends StatementWizardBase {
    private localVariables: LocalVariables;
    private distributionActionTypeData: Array<ItemData>;
    private listItems: any;
    public amtFieldsIds = [3];

    constructor(public _router: Router, public autoService: AutocompleteService, public aservice: AuthenticationService, public _message: DialogService, public toastr: ToastsManager, public vcr: ViewContainerRef, public toastrOptions: ToastOptions, private globalSettings: GlobalSettings, public service: ParisDBService, public zone: NgZone) {
        super(_router, aservice, _message, toastr, vcr, toastrOptions, service, zone);
        this.entity = new Entity();
        this.localVariables = new LocalVariables();
    }

    ngOnInit() {
        this.overrideActualAccessControl(true, false, true);
        this.setWindowAccessId(this.globalSettings);
        this.SetSpliterHeight(window.innerHeight);
        this.getStmtWizardLocalStorage();
        this.setEntity();
        this.getDistributionAction();
        this.getGridData({ wizardId: this.entity.wizardId });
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
        if ((this.entity.ctype == ContractTypes.Breakeven || this.entity.ctype == ContractTypes.AGBreakeven) && ((this.entity.breakevenFixedId && !this.entity.breakevenRollingId) || (!this.entity.breakevenFixedId && this.entity.breakevenRollingId)))
            this.listItems = this.getMultiStateProgressBarList("BREAKEVENFixedOrRolling", 5);
        else if ((this.entity.ctype == ContractTypes.Breakeven || this.entity.ctype == ContractTypes.AGBreakeven) && (this.entity.breakevenFixedId && this.entity.breakevenRollingId))
            this.listItems = this.getMultiStateProgressBarList("BREAKEVENFixedAndRolling", 6);
    }

    private getDistributionAction() {
        this.isLoading = true;
        this.autoService.GetListItemData({ itemData: "DIST_ACTION" }, "GetSystemCodeListCommonCode").subscribe(result => {
            this.distributionActionTypeData = result.json();
        }, errData => { this.isLoading = false; });
        this.isLoading = false;
    }

    public postonSelectGridRow(e) {
        this.localVariables.groupBreakevenId = this.entity.groupBreakevenId;
        this.setEntity();
        this.getGridSelectedRecord({ groupBreakevenId: this.entity.groupBreakevenId, contractId: this.entity.contractId })
    }

    public postSelectedRecord() {
        this.onDistributionActionChange(this.entity.action);
        if (this.entity.distfeePct && this.localVariables.selectedActionData == ">") {
            let fixedRolling = this.entity.breakTypeCode == "F" ? "Fixed" : "Rolling";
            this.entity.stmtDescription = fixedRolling + " Breakeven with " + this.entity.distfeePct + " % Fees";
            this.entity.nextDescription = this.entity.distfeePct + "%";
        }
        if (this.localVariables.selectedActionData == "=") {
            this.entity.stmtDescription = "Actual Breakeven";
        }
        this.setEntity();
    }

    private onDistributionActionChange(value) {
        this.localVariables.selectedActionData = this.getItemData(this.distributionActionTypeData, value, null);
        this.entity.action = value;
    }

    private onClickSave() {
        this.entity.groupBreakevenId = this.localVariables.groupBreakevenId;
        this.setEntity();
        if (this.checkFormValid()) {
            this.entity.ctype == ContractTypes.AGBreakeven ? this.entity.grossNetInd = "Y" : this.entity.grossNetInd = "N";
            this.entity.distfeePct = this.entity.distfeePct == "" ? null : this.entity.distfeePct;
            this.entity.hvRoyaltySellthruPct = this.entity.hvRoyaltySellthruPct == "" ? null : this.entity.hvRoyaltySellthruPct;
            this.entity.hvRoyaltyRentalPct = this.entity.hvRoyaltyRentalPct == "" ? null : this.entity.hvRoyaltyRentalPct;
            this.entity.stmtDescription = this.entity.stmtDescription == "" ? null : this.entity.stmtDescription;
            this.onClickSaveRecord(this.entity);
        }
    }

    public postInsertUpdateGrid() {
        this.setEntity();
        this.getGridData({ wizardId: this.entity.wizardId });
    }

    public checkFormValid() {
        if (this.entity.hVRoyaltyRentalPct && !this.numberRangeValidation(this.entity.hVRoyaltyRentalPct, 0, 100, "Home Video - Rental"))
            return false;
        if (this.entity.hVRoyaltySellthruPct && !this.numberRangeValidation(this.entity.hVRoyaltySellthruPct, 0, 100, "Home Video - Sell Thru"))
            return false;
        if (this.entity.action) {
            if (this.entity.distfeePct && !this.numberRangeValidation(this.entity.distfeePct, 0, 100, "Distribution Percent"))
                return false;
        }
        return true;
    }

    private onClickNext() {
        this.onNextClick('/participation/setup-contract-break-part-share', this.globalSettings, this.zone);
    }

    private onClickBack() {
        this.onBackClick('/participation/setup-contract-royalty-rate-override', this.globalSettings, this.zone);
    }

    private onClickCancel() {
        this.onCancelClick(this.entity.wizardId, this.entity.contractId, this.globalSettings, this.zone);
    }

    private closeChild() {
        this.close();
        if (this.selectedRow)
            this.onSelectGridRow(this.selectedRow);
    }

    GridModel = [{ field: 'stmtNumber', title: 'Statement Number', width: 80, filterable: true, },
    { field: 'sequenceNumber', title: 'Sequence Number', width: 50, filterable: true, alignment: 'text-center' },
    { field: 'action', title: 'Action', width: 50, filterable: true, alignment: 'text-center' },
    { field: 'distfeePct', title: 'Override', width: 80, filterable: true, filter: 'numeric', alignment: 'text-right', format: "#,0.0000;(#,0.0000)" },
    { field: 'hvRoyaltyRentalPct', title: 'HV Rental %', width: 80, filterable: true, format: '{0:n4}', filter: 'numeric', alignment: 'text-right' },
    { field: 'hvRoyaltySellthruPct', title: 'HV SellThru %', width: 80, filterable: true, format: '{0:n4}', filter: 'numeric', alignment: 'text-right' },
    { field: 'prorate', title: 'Pro Rate Exp', width: 80, filterable: true, },
    { field: 'fixedRollingInd', title: 'Fixed or Rolling', width: 80, filterable: true, },
    { field: 'stmtDescription', title: 'Statement Name', width: 100, filterable: true, },
    { field: 'triggerEvent', title: 'Triggering Event', width: 100, filterable: true, },];
}

class Entity {
    groupBreakevenId: number;
    wizardId: number;
    stmtDescription: string;
    nextDescription: string;
    hVRoyaltyRentalPct: number;
    hVRoyaltySellthruPct: number;
    distfeePct: number;
    ctype: string;
    load: string;
    contractId: number;
    breakevenFixedId: number;
    breakevenRollingId: number;
    netTemplateId: number;
    grossTemplateId: number;
}

class LocalVariables {
    groupBreakevenId: number;
    selectedActionData: string;
    disableFixedRolling: string;
}