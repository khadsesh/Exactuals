import { Component, ViewContainerRef, Router, NgZone } from '../../angular.component';
import { BaseComponent, ItemData } from '../../common/base.component';
import { ParisDBService, AuthenticationService } from '../../../../providers/providers.component';
import { DialogService } from '../../kendo.component';
import { GlobalSettings } from '../../../config/global-settings';
import { ToastsManager, ToastOptions } from 'ng2-toastr/ng2-toastr';
import { UserMessages } from "../../common/constants";
import { AutocompleteService } from "../../../../providers/AutocompleteService";
import { Observable } from "rxjs/Observable";
import { StatementWizardBase, ContractTypes } from './stmtwizardbase.component';

@Component({
    selector: 'stmtwizardgrossstmtterms',
    templateUrl: './stmtwizardgrossstmtterms.component.html',
    host: { '(window:resize)': 'onWindowResize($event)' }
})

export class StmtWizardGrossStmtTermsComponent extends StatementWizardBase {
    private localvariables: LocalVariables;
    private isOpenSearch: boolean = false;
    private listItems: any;
    public amtFieldsIds = [2];

    constructor(public _router: Router, public autoService: AutocompleteService, public aservice: AuthenticationService, public _message: DialogService, public toastr: ToastsManager, public vcr: ViewContainerRef, public toastrOptions: ToastOptions, private globalSettings: GlobalSettings, public service: ParisDBService, public zone: NgZone) {
        super(_router, aservice, _message, toastr, vcr, toastrOptions, service, zone);
        this.entity = new Entity();
        this.localvariables = new LocalVariables();
    }

    ngOnInit() {
        this.overrideActualAccessControl(true, false, true);
        this.setWindowAccessId(this.globalSettings);
        this.getStmtWizardLocalStorage();
        this.setEntity();
        this.setMultiProgressBar();
        if (this.entity.wizardType == "TV")
            this.getTVWizardId();
        else
            this.getGridData(this.entity);
    }

    ngDoCheck() {
        this.SetSpliterHeight(window.innerHeight - this.naturalSrce);
        this.windowCurrentHeight = window.innerHeight;
        this.config.height = this.setGridViewHeight(50);
    }

    private getNaturalSourceHeight(e) {
        this.naturalSrce = e;
    }

    public postWizardTVStmt() {
        this.setEntity();
        this.getGridData(this.entity);
    }

    private setMultiProgressBar() {
        if (this.entity.wizardType == "TV")
            this.listItems = this.getMultiStateProgressBarList("TV", 3);
        else if (this.entity.ctype == ContractTypes.Gross)
            this.listItems = this.getMultiStateProgressBarList(ContractTypes.Gross, 2);
        else if (this.entity.ctype == ContractTypes.Breakeven || this.entity.ctype == ContractTypes.AGBreakeven)
            this.listItems = this.getMultiStateProgressBarList("BREAKEVENFixedOrRolling", 2);
    }

    public postonSelectGridRow(e) {
        this.localvariables.grossNetId = this.entity.grossNetId;
        this.localvariables.wizardTVTermsId = this.entity.wizardTVTermsId;
        this.setEntity();
        this.getGridSelectedRecord(this.entity)
    }

    public postSelectedRecord() {
        this.setEntity();
    }

    private onClickSave() {
        this.setEntity();
        this.entity.grossNetId = this.localvariables.grossNetId;
        this.entity.wizardTVTermsId = this.localvariables.wizardTVTermsId;
        if (this.checkFormValid()) {
            this.entity.minmaxFlatAmmount = this.entity.minmaxFlatAmmount == "" ? null : this.entity.minmaxFlatAmmount;
            this.entity.minmaxPct = this.entity.minmaxPct == "" ? null : this.entity.minmaxPct;
            this.entity.minmaxItemCode = this.entity.minmaxItemCode == "" ? null : this.entity.minmaxItemCode;
            this.entity.minmaxRate = this.entity.minmaxRate == "" ? null : this.entity.minmaxRate;
            this.onClickSaveRecord(this.entity);
        }
    }

    public postInsertUpdateGrid() {
        this.setEntity();
        this.getGridData(this.entity);
    }

    public checkFormValid() {
        if (this.entity.minmaxFlatAmmount && !this.numberRangeValidation(this.entity.minmaxFlatAmmount, 0, 999999999999.99, "Maximum Amount"))
            return false;
        if (this.entity.minmaxPct && !this.numberRangeValidation(this.entity.minmaxPct, 0, 100, "Percent"))
            return false;
        if (this.entity.minmaxFlatAmmount && (this.entity.minmaxPct || this.entity.minmaxItemCode)) {
            this.showMessage('Cannot have both Amount and Percent of Item').subscribe(result => {
                this.setFocusAfterValidation("minmaxFlatAmmount");
            });
            return false;
        }
        if ((this.entity.minmaxPct && !this.entity.minmaxItemCode)) {
            this.showMessage('Both Percent and Item should either have values or null').subscribe(result => {
                this.setFocusAfterValidation("minmaxItemCode", "HTML");
            });
            return false;
        }
        if ((!this.entity.minmaxPct && this.entity.minmaxItemCode)) {
            this.showMessage('Both Percent and Item should either have values or null').subscribe(result => {
                this.setFocusAfterValidation("minmaxPct");
            });
            return false;
        }
        if (this.entity.minmaxRate && !this.numberRangeValidation(this.entity.minmaxRate, 0, 999.99, "Rate"))
            return false;
        return true;
    }

    public onClickSelectItem() {
        this.isOpenSearch = true;
    }

    private onClickFlyoffOk() {
        if (!this.localvariables.selectedMinmaxItemCode) {
            this.showMessage(UserMessages.okselectRecord);
            return;
        }
        this.entity.minmaxItemCode = this.localvariables.selectedMinmaxItemCode;
        this.localvariables.selectedMinmaxItemCode = null;
        this.getInputfocusElem();
        this.closeSearch();
    }

    private onSelGLItemRow(e) {
        this.setItemCode(e)
    }

    private onDblClickGLItemRow(e) {
        this.setItemCode(e);
        this.entity.minmaxItemCode = e.dataItem.statementItemCode.trim();
        this.getInputfocusElem();
        this.closeSearch();
    }

    private setItemCode(e) {
        this.localvariables.selectedMinmaxItemCode = e.dataItem.statementItemCode.trim();
    }

    private closeSearch() {
        this.isOpenSearch = false;
    }

    private onClickNext() {
        this.getStmtWizardLocalStorage();
        this.setEntity();
        if (this.entity.wizardType == "TV")
            this.onNextClick('/participation/setup-contract-royalty-rate-override', this.globalSettings, this.zone);
        var localStorageValues = JSON.parse(localStorage.getItem("setupContractStmtWizard"));
        if (this.entity.ctype == ContractTypes.Gross) {
            this.onNextClick('/participation/setup-contract-royalty-rate-override', this.globalSettings, this.zone);
        }
        else if (this.entity.ctype == ContractTypes.Breakeven || this.entity.ctype == ContractTypes.AGBreakeven) {
            if (this.entity.breakevenFixedId) {
                localStorage.setItem("setupContractStmtWizard", JSON.stringify({ "contractId": localStorageValues.contractId, "ctype": localStorageValues.ctype, "wizardId": localStorageValues.wizardId, "breakevenFixedId": localStorageValues.breakevenFixedId, "breakevenRollingId": localStorageValues.breakevenRollingId, "grossTemplateId": localStorageValues.grossTemplateId, "netTemplateId": localStorageValues.netTemplateId, "load": "F" }));
                this.onNextClick('/participation/setup-contract-net-stmt-terms/loadF', this.globalSettings, this.zone);
            }
            else {
                localStorage.setItem("setupContractStmtWizard", JSON.stringify({ "contractId": localStorageValues.contractId, "ctype": localStorageValues.ctype, "wizardId": localStorageValues.wizardId, "breakevenFixedId": localStorageValues.breakevenFixedId, "breakevenRollingId": localStorageValues.breakevenRollingId, "grossTemplateId": localStorageValues.grossTemplateId, "netTemplateId": localStorageValues.netTemplateId, "load": "R" }));
                this.onNextClick('/participation/setup-contract-net-stmt-terms/loadR', this.globalSettings, this.zone);
            }
        }
    }

    private onClickBack() {
        if (this.entity.wizardType == "TV") {
            this.onBackClick('/participation/setup-contract-stmt-tv', this.globalSettings, this.zone);
        }
        else
            this.onBackClick('/participation/setup-contract-stmt-wizard', this.globalSettings, this.zone);
    }

    private onClickCancel() {
        this.onCancelClick(this.entity.wizardId, this.entity.contractId, this.globalSettings, this.zone);
    }

    private closeChild() {
        this.close();
        if (this.selectedRow)
            this.onSelectGridRow(this.selectedRow);
    }

    GridModel = [{ title: 'Item Description', width: 80, field: 'statementItemDesc', filterable: true, },
    { field: 'itemExcludeIndicator', title: 'Exclude', width: 50, template: '<input type="checkbox"[checked] = "dataItem.itemExcludeIndicator" />' },
    { field: 'minmaxFlatAmmount', title: 'Maximum Flat Amount', width: 100, filterable: true, format: "#,0.00;(#,0.00)", filter: 'numeric', alignment: 'text-right' },
    { field: 'minmaxPct', title: 'Maximum Percent Of', width: 100, filterable: true, format: '{0:n4}', filter: 'numeric', alignment: 'text-right' },
    { field: 'minmaxItemCode', title: 'Item', width: 100, filterable: true, },
    { field: 'minmaxRate', title: 'Rate Percent', width: 100, filterable: true, format: '{0:n2}', filter: 'numeric', alignment: 'text-right' }];
}

class Entity {
    statementId: number;
    statementItemDesc: string;
    minmaxFlatAmmount: number;
    minmaxPct: number;
    minmaxItemCode: string;
    minmaxRate: number;
    grossNetId: number;
    itemExcludeIndicator: boolean;
    wizardId: number;
    ctype: string;
    load: string;
    contractId: number;
    breakevenFixedId: number;
    breakevenRollingId: number;
    netTemplateId: number;
    grossTemplateId: number;
    wizardTVStmtId: number;
    selectedObligation: string;
    wizardType: string;
}

class LocalVariables {
    selectedMinmaxItemCode: string;
    grossNetId: number;
    wizardTVTermsId: number;
}