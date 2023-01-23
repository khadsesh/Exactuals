import { Component, ViewContainerRef, Router, NgZone, Output, Input, EventEmitter } from '../../angular.component';
import { BaseComponent, ItemData } from '../../common/base.component';
import { ParisDBService, AuthenticationService, AutocompleteService } from '../../../../providers/providers.component';
import { DialogService } from '../../kendo.component';
import { GlobalSettings } from '../../../config/global-settings';
import { ToastsManager, ToastOptions } from 'ng2-toastr/ng2-toastr';
import { forkJoin } from "rxjs/observable/forkJoin";
import { StatementWizardBase, ContractTypes } from "./stmtwizardbase.component";
import { Formats, UserMessages, ToasterType } from '../../common/constants';

@Component({
    selector: 'stmtwizardtvupdatepercent',
    templateUrl: './stmtwizardtvupdatepercent.component.html',
    host: { '(window:resize)': 'onWindowResize($event)' }
})

export class StmtwizardtvupdatepercentComponent extends StatementWizardBase {
    private localVariables: LocalVariables;
    private isOpenSearch: boolean = false;
    private listItems: any;
    constructor(public _router: Router, public autoService: AutocompleteService, public aservice: AuthenticationService, public _message: DialogService, public toastr: ToastsManager, public vcr: ViewContainerRef, public toastrOptions: ToastOptions, private globalSettings: GlobalSettings, public service: ParisDBService, public zone: NgZone) {
        super(_router, aservice, _message, toastr, vcr, toastrOptions, service, zone);
        this.entity = new Entity();
        this.localVariables = new LocalVariables();
    }

    @Input('wizardTvStmtId') wizardTvStmtId;
    @Output('onSaveSuccess') onSaveSuccess = new EventEmitter<any>();
    @Output('onClickCancel') onClickCancel = new EventEmitter<any>();

    ngOnInit() {
        this.overrideActualAccessControl(true, false, true);
        this.setWindowAccessId(this.globalSettings);
        this.SetSpliterHeight(window.innerHeight);
        this.getGridData({ wizardTvStmtId: this.wizardTvStmtId });
    }

    public getGridData(searchContext: any) {
        this.isLoading = true;
        this.gridData = null;
        this.GridResult = null;
        if (this.mode != UserMessages.PageModeEdit)
            this.selectedRow = null;
        this.service.SearchData(searchContext, "StmtWizardTvUpdatePercent").subscribe(result => {
            if (result.json().message.status) {
                this.GridResult = result.json().entityList[0].stmtWizardTVUpdatePercentEntityList;
                if (this.selectedRow)
                    this.onSelectGridRow(this.selectedRow);
                else
                    this.onReturn();
                this.disableEditDeletewithNoResult();
                this.loadData();
                this.postLoadGridData();
            }
            else {
                this.showMessage(result.json().message.lastUserMessage, UserMessages.showMessageTitle, result.json().message.userMessages);
                this.loadData();
            }
            this.isLoading = false;
        }, errData => { this.isLoading = false });
    }

    private onSelGLItemRow(e) {
        this.setItemCode(e)
    }

    private onDblClickGLItemRow(e) {
        this.setItemCode(e);
        this.GridResult[this.localVariables.rowIndex].allocPctItemCd = e.dataItem.statementItemCode.trim();
        this.getInputfocusElem();
        this.closeSearch();
    }

    private setItemCode(e) {
        this.localVariables.selectedallocPctItemCd = e.dataItem.statementItemCode.trim();
    }

    private closeSearch() {
        this.isOpenSearch = false;
    }

    public onClickSelectItem(rowIndex, value) {
        this.entity.stmtTemplate = this.GridResult[rowIndex].stmtTemplate;
        this.localVariables.rowIndex = rowIndex;
        this.isOpenSearch = true;
    }

    private onClickFlyoffOk() {
        if (!this.localVariables.selectedallocPctItemCd) {
            this.showMessage(UserMessages.okselectRecord);
            return;
        }
        this.GridResult[this.localVariables.rowIndex].allocPctItemCd = this.localVariables.selectedallocPctItemCd;
        this.localVariables.selectedallocPctItemCd = null;
        this.getInputfocusElem();
        this.closeSearch();
    }

    private onClickSave() {
        this.disableSaveButton = true;
        this.isLoading = true;
        this.entity.StmtWizardTVUpdatePercentEntityList = this.GridResult;
        this.entity.Flag = this.entity.flag = this.ActionFlags.Update;
        this.service.InsertUpdateData(this.entity, "StmtWizardTvUpdatePercent").subscribe(result => {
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
}

class Entity {
    wizardStmtProductsId: number;
    stmtTemplate: number;
    productId: number;
    productTitle: string;
    allocPct: number;
    stmtPct: string;
    actualPct: string;
    allocPctItemCd: string;
    contractId: number;
    wizardId: number;
    minmaxItemCode: number;
    wizardTvStmtId: number;
    StmtWizardTVUpdatePercentEntityList: any;
    Flag: any;
    flag: any;
}

class LocalVariables {
    selectedallocPctItemCd: string;
    rowIndex: number;
}
