import { Component, ViewContainerRef, Router, NgZone } from '../../angular.component';
import { BaseComponent } from '../../common/base.component';
import { ParisDBService, AuthenticationService } from '../../../../providers/providers.component';
import { DialogService } from '../../kendo.component';
import { GlobalSettings } from '../../../config/global-settings';
import { ToastsManager, ToastOptions } from 'ng2-toastr/ng2-toastr';
import { StatementWizardBase, ContractTypes } from './stmtwizardbase.component';

@Component({
    selector: 'stmtwizardfinalize',
    templateUrl: './stmtwizardfinalize.component.html',
    host: { '(window:resize)': 'onWindowResize($event)' }
})

export class StmtWizardFinalizeComponent extends StatementWizardBase {
    private showDeleteList: boolean = false;
    public mySelection: Object[] = [];
    private selectall: boolean;
    private listItems: any;

    constructor(public _router: Router, public aservice: AuthenticationService, public _message: DialogService, public toastr: ToastsManager, public vcr: ViewContainerRef, public toastrOptions: ToastOptions, private globalSettings: GlobalSettings, public service: ParisDBService, public zone: NgZone) {
        super(_router, aservice, _message, toastr, vcr, toastrOptions, service, zone);
        this.entity = new Entity();
        this.config.selectable.mode = 'multiple';
    }

    ngOnInit() {
        this.overrideActualAccessControl(true, true, true);
        this.setWindowAccessId(this.globalSettings);
        this.getStmtWizardLocalStorage();
        this.setEntity();
        this.getGridData(this.entity);
        this.setMultiProgressBar();
    }

    ngDoCheck() {
        this.SetSpliterHeight(window.innerHeight - this.naturalSrce);
        this.windowCurrentHeight = window.innerHeight;
        this.config.height = this.setGridViewHeight(150);
    }

    private getNaturalSourceHeight(e) {
        this.naturalSrce = e;
    }

    private setMultiProgressBar() {
        if (this.entity.wizardType == "TV")
            this.listItems = this.getMultiStateProgressBarList("TV", 7);
        else if (this.entity.ctype == ContractTypes.Gross)
            this.listItems = this.getMultiStateProgressBarList(ContractTypes.Gross, 6);
        else if (this.entity.ctype == ContractTypes.Net)
            this.listItems = this.getMultiStateProgressBarList(ContractTypes.Net, 6);
        else if (this.entity.ctype == ContractTypes.Bonus)
            this.listItems = this.getMultiStateProgressBarList(ContractTypes.Bonus, 3);
        else if ((this.entity.ctype == ContractTypes.Breakeven || this.entity.ctype == ContractTypes.AGBreakeven) && ((this.entity.breakevenFixedId && !this.entity.breakevenRollingId) || (!this.entity.breakevenFixedId && this.entity.breakevenRollingId)))
            this.listItems = this.getMultiStateProgressBarList("BREAKEVENFixedOrRolling", 8);
        else if ((this.entity.ctype == ContractTypes.Breakeven || this.entity.ctype == ContractTypes.AGBreakeven) && (this.entity.breakevenFixedId && this.entity.breakevenRollingId))
            this.listItems = this.getMultiStateProgressBarList("BREAKEVENFixedAndRolling", 9);
    }

    public postLoadGridData() {
        this.mySelection = [];
        if (this.entity.ctype == ContractTypes.Breakeven || this.entity.ctype == ContractTypes.AGBreakeven) {
            for (let i = 0; i < this.GridResult.length; i++) {
                this.mySelection[i] = this.GridResult[i];
            }
        }
    }

    private onClickFinalize() {
        if (this.GridResult.length > 0) {
            this.getGridData(this.entity)
            this.showDeleteList = true;
        }
        else {
            this.onClickSaveRecord(this.entity);
        }
    }

    private onMultiselectProduct(SelectItems) {
        this.mySelection = SelectItems;
    }

    private onSelectAllChange(selectAllState) {
        this.selectall = selectAllState == 'checked' ? true : false;
    }

    private onClickSave() {
        if (this.mySelection && this.mySelection.length > 0) {
            this.entity.stmtDeleteList = "";
            for (let index = 0; index < this.mySelection.length; index++) {
                let detail = this.mySelection[index] as Entity;
                if (detail.obligationIndicator == "Y") {
                    this.showMessage("Cannot delete an Obligation Statement");
                    return;
                }
                else {
                    if (index < this.mySelection.length - 1)
                        this.entity.stmtDeleteList += detail.stmtId + "~";
                    else
                        this.entity.stmtDeleteList += detail.stmtId;
                }
            }
            this.onClickSaveRecord(this.entity);
            this.showDeleteList = false;
        }
        else {
            this.onClickSaveRecord(this.entity);
            this.showDeleteList = false;
        }
    }

    public postInsertUpdateGrid() {
        localStorage.removeItem("setupContractStmtWizard");
        this.showMessage("Update Successful", "User Info").subscribe(result => {
            this.onNextClick('/participation/setup-contract', this.globalSettings, this.zone);
        });
    }

    private onClickBack() {
        if (this.entity.wizardType == "TV") {
            this.onBackClick('/participation/setup-contract-breakbonus', this.globalSettings, this.zone);
        }
        else if (this.entity.ctype == ContractTypes.Gross || this.entity.ctype == ContractTypes.Net || this.entity.ctype == ContractTypes.Bonus) {
            this.onBackClick('/participation/setup-contract-bonus-list', this.globalSettings, this.zone);
        }
        else if (this.entity.ctype == ContractTypes.AGBreakeven || this.entity.ctype == ContractTypes.Breakeven) {
            this.onBackClick('/participation/setup-contract-breakbonus', this.globalSettings, this.zone);
        }
    }

    private onClickCancel() {
        this.onCancelClick(this.entity.wizardId, this.entity.contractId, this.globalSettings, this.zone);
    }

    private onCancelGrid() {
        this.showDeleteList = false;
    }

    GridModel = [{ title: 'Statement', width: 150, field: 'statement', filterable: true },
    { field: 'netGrossIndicator', title: 'Net / Gross', width: 80, filterable: true },
    { field: 'participantName', title: 'Participant', width: 100, filterable: true },
    { field: 'obligationIndicator', title: 'Obligation Statement', width: 100, filterable: true }]
}

class Entity {
    wizardId: number;
    breakevenContractIndicator: string;
    stmtDeleteList: string;
    stmtId: number;
    obligationIndicator: string;
    checkedIndicator: boolean;
    contractId: number;
    ctype: string;
    load: string;
    breakevenFixedId: number;
    breakevenRollingId: number;
    netTemplateId: number;
    grossTemplateId: number;
    wizardType: string;
}