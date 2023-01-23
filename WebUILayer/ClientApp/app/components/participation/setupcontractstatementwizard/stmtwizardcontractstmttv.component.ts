import { Component, ViewContainerRef, Router, NgZone } from '../../angular.component';
import { BaseComponent, ItemData } from '../../common/base.component';
import { ParisDBService, AuthenticationService, AutocompleteService } from '../../../../providers/providers.component';
import { DialogService } from '../../kendo.component';
import { GlobalSettings } from '../../../config/global-settings';
import { ToastsManager, ToastOptions } from 'ng2-toastr/ng2-toastr';
import { forkJoin } from "rxjs/observable/forkJoin";
import { StatementWizardBase, ContractTypes } from "./stmtwizardbase.component";
import { Formats } from '../../common/constants';

@Component({
    selector: 'contractstmttv',
    templateUrl: './stmtwizardcontractstmttv.component.html',
    host: { '(window:resize)': 'onWindowResize($event)' }
})

export class ContractStatementTVComponent extends StatementWizardBase {
    private autoDataSource: AutoDataSource;
    private localVariables: LocalVariables;
    private listItems: any;
    private isOpenUpdatePercent: boolean = false;
    private isOpenUpdateInterest: boolean = false;
    private isOpenAssignProd: boolean = false;

    constructor(public _router: Router, public autoService: AutocompleteService, public aservice: AuthenticationService, public _message: DialogService, public toastr: ToastsManager, public vcr: ViewContainerRef, public toastrOptions: ToastOptions, private globalSettings: GlobalSettings, public service: ParisDBService, public zone: NgZone) {
        super(_router, aservice, _message, toastr, vcr, toastrOptions, service, zone);
        this.entity = new Entity();
        this.autoDataSource = new AutoDataSource();
        this.localVariables = new LocalVariables();
    }

    ngOnInit() {
        this.overrideActualAccessControl(true, false, true);
        this.setWindowAccessId(this.globalSettings);
        this.SetSpliterHeight(window.innerHeight);
        this.isLoading = true;
        this.getStmtWizardLocalStorage();
        this.fillAutoCompleteAndGrid();
        this.listItems = this.getMultiStateProgressBarList("TV", 2);
    }

    ngDoCheck() {
        this.SetSpliterHeight(window.innerHeight - this.naturalSrce);
        this.windowCurrentHeight = window.innerHeight;
        this.config.height = this.setGridViewHeight(50);
    }

    private getNaturalSourceHeight(e) {
        this.naturalSrce = e;
    }

    public setEntity() {
        this.entity.contractId = this.stmtWizardDetails.contractId;
        this.entity.wizardId = this.stmtWizardDetails.wizardId;
    }

    private onRollupToTypeDataChange(value) {
        this.localVariables.selectedRollupTo = this.getItemData(this.autoDataSource.rollupToTypeData, value, null);
        this.entity.rollUpStmtId = value;
    }
    private onSameTermAsTypeDataChange(value) {
        this.localVariables.selectedSameTermAs = this.getItemData(this.autoDataSource.sameTermAsTypeData, value, null);
        this.entity.sameAsStmtId = value;
    }
    private onLikeStatementTypeDataChange(value) {
        this.localVariables.selectedLikeStatement = this.getItemData(this.autoDataSource.likeStatementTypeData, value, null);
        this.entity.likeStmtId = value;
    }
    private onStatementTypeDataChange(value) {
        this.localVariables.selectedStatementTemplate = this.getItemData(this.autoDataSource.statementTemplateTypeData, value, null);
        this.entity.stmtId = value;
    }
    private onFeeTemplateTypeDataChange(value) {
        this.localVariables.selectedFeeTemplate = this.getItemData(this.autoDataSource.feeTemplateTypeData, value, null);
        this.entity.feeTemplateId = value;
    }
    public postSelectedRecord() {
        this.localVariables.selectedRollupTo = this.getItemData(this.autoDataSource.rollupToTypeData, this.entity.rollUpStmtId, null);
        this.localVariables.selectedSameTermAs = this.getItemData(this.autoDataSource.sameTermAsTypeData, this.entity.sameAsStmtId, null);
        this.localVariables.selectedLikeStatement = this.getItemData(this.autoDataSource.likeStatementTypeData, this.entity.likeStmtId, null);
        this.localVariables.selectedStatementTemplate = this.getItemData(this.autoDataSource.statementTemplateTypeData, this.entity.stmtId, null);
        this.localVariables.selectedFeeTemplate = this.getItemData(this.autoDataSource.feeTemplateTypeData, this.entity.feeTemplateId, null);
    }

    public postInsertUpdateGrid() {
        this.setEntity();
        this.getGridData({ wizardId: this.entity.wizardId });
    }

    private fillAutoCompleteAndGrid() {
        this.isLoading = true;
        this.setEntity();
        forkJoin([this.service.SearchData({ wizardId: this.entity.wizardId }, this.controllerName),
        this.autoService.GetListItemData({ itemValue: this.entity.wizardId }, "GetRollupToList"),
        this.autoService.GetListItemData({ itemValue: this.entity.wizardId }, "GetSameTermAsList"),
        this.autoService.GetListItemData({ itemValue: this.entity.contractId }, "GetExistingStmtList"),
        this.autoService.GetListItemData({ itemValue: this.entity.contractId }, "GetTemplateList"),
        this.autoService.GetListItemData({}, "GetFeeTemplateList")
        ]).subscribe(results => {
            this.bindGrid(results[0]);
            this.autoDataSource.rollupToTypeData = results[1].json();
            this.autoDataSource.sameTermAsTypeData = results[2].json();
            this.autoDataSource.likeStatementTypeData = results[3].json();
            this.autoDataSource.statementTemplateTypeData = results[4].json();
            this.autoDataSource.feeTemplateTypeData = results[5].json();
            this.isLoading = false;
        },
            error => {
                this.isLoading = false;
            });
    }

    public postonSelectGridRow(e) {
        this.getGridSelectedRecord({ wizardTvStmtId: this.entity.wizardTvStmtId });
        this.localVariables.wizardInterestItemId = this.entity.wizardInterestItemId;
        this.localVariables.stmtTypeCode = this.entity.stmtTypeCode;
        this.localVariables.stmtId = this.entity.stmtId;
        this.localVariables.wizardTvStmtId = this.entity.wizardTvStmtId;
        this.localVariables.productId = this.entity.productId;
    }

    public postonDoubleClickGridRow(e) {
        this.getGridSelectedRecord({ wizardTvStmtId: this.entity.wizardTvStmtId });
        this.localVariables.wizardTvStmtId = this.entity.wizardTvStmtId;
    }

    private onClickSave() {
        this.entity.wizardTvStmtId = this.localVariables.wizardTvStmtId;
        this.onClickSaveRecord(this.entity);
    }

    private onClickBack() {
        this.onBackClick('/participation/setup-contract-stmt-wizard', this.globalSettings, this.zone);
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

    private onClickUpdPercent() {
        if (this.checkSeasonSelection()) {
            if (this.localVariables.productId == 0 || !this.localVariables.productId) {
                this.showMessage('Product not assigned yet. Please select a season which has a product assigned to it.');
                return false;
            }
            this.isOpenUpdatePercent = true;
        }
    }

    private onClickAssignProd() {
        if (this.checkSeasonSelection())
            this.isOpenAssignProd = true;
    }

    private checkSeasonSelection() {
        if (!this.selectedRow) {
            this.showMessage('Please select a Season');
            return false;
        }
        if (this.localVariables.stmtTypeCode != 'SEASON') {
            this.showMessage('Can assign/update product only to a Season statement. Please select a Season');
            return false;
        }
        return true;
    }

    private onClickUpdInterest() {
        if (!this.selectedRow) {
            this.showMessage('Please select a Statement');
            return false;
        }
        if (this.entity.sameAsStmtId != 0 && this.entity.sameAsStmtId) {
            this.showMessage('Cannot update interest when the selected statement is same as another statement');
            return false;
        }
        if (this.localVariables.wizardInterestItemId == 0 || !this.localVariables.wizardInterestItemId) {
            this.showMessage('No interest item defined for this statement. Please select a statement which uses an interest item');
            return false;
        }
        this.isOpenUpdateInterest = true;
    }

    private onClickCancelDialog() {
        this.isOpenUpdatePercent = false;
        this.isOpenAssignProd = false;
        this.isOpenUpdateInterest = false;
    }

    private onSaveSuccess() {
        this.onClickCancelDialog();
        this.postInsertUpdateGrid();
    }

    private onClickNext() {
        this.onNextClick('/participation/setup-contract-gross-stmt-terms', this.globalSettings, this.zone);
    }


    GridModel = [{ field: 'obligationNbr', title: 'Statement Number', width: 100, filterable: true, },
    { field: 'stmtDesc', title: 'Statement Name', width: 100, filterable: true, },
    { field: 'sameAsStmtId', title: 'Same as Stmt', width: 100, filterable: true, },
    { field: 'rollUp', title: 'Rollup to Stmt', width: 100, filterable: true, },
    { field: 'productTitle', title: 'Product', width: 150, filterable: true, },
    { field: 'allocPct', title: 'Pct to Apply', width: 100, filterable: true, format: '{0:n2}', filter: 'numeric' },
    { field: 'stmtPct', title: 'Contract Episodes(Hrs)', width: 100, filterable: true, format: '{0:n2}', filter: 'numeric' },
    { field: 'actualPct', title: 'Actual Episodes(Hrs)', width: 100, filterable: true, format: '{0:n2}', filter: 'numeric' },
    { field: 'likeStmt', title: 'Like Statement ', width: 100, filterable: true, },
    { field: 'feeTemplate', title: 'Fee Template', width: 100, filterable: true, }]
}

class Entity {
    feeTemplate: string;
    likeStmt: string;
    productTitle: string;
    actualPct: number;
    stmtPct: number;
    allocPct: number;
    sameAsStmtId: string;
    stmtDesc: string;
    obligationNbr: string;
    contractId: number;
    wizardTvStmtId: number;
    rollUpStmtId: number;
    likeStmtId: string;
    stmtId: number;
    feeTemplateId: number;
    wizardId: number;
    rollUp: string;
    wizardInterestItemId: number;
}

class LocalVariables {
    selectedRollupTo: string;
    selectedSameTermAs: string;
    selectedLikeStatement: string;
    selectedStatementTemplate: string;
    selectedFeeTemplate: string;
    wizardTvStmtId: number;
    wizardInterestItemId: number;
    stmtId: number;
    stmtTypeCode: string;
    productId: number;
}
class AutoDataSource {
    rollupToTypeData: Array<ItemData>;
    sameTermAsTypeData: Array<ItemData>;
    likeStatementTypeData: Array<ItemData>;
    statementTemplateTypeData: Array<ItemData>;
    feeTemplateTypeData: Array<ItemData>;
}