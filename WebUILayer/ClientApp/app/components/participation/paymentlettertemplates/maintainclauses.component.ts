import { ElementRef, ViewChild, Renderer } from '@angular/core';
import { Component, ViewContainerRef, NgZone, Router } from '../../angular.component';
import { DialogService, GridDataResult, DataStateChangeEvent, process, State } from '../../kendo.component';
import { BaseComponent } from '../../common/base.component';
import { ParisDBService, AuthenticationService } from '../../../../providers/providers.component';
import { GlobalSettings } from '../../../config/global-settings';
import { ToastsManager, ToastOptions } from 'ng2-toastr/ng2-toastr';
import { ApiActionName, UserMessages } from '../../common/constants';
import { AutocompleteService } from '../../../../providers/AutocompleteService';

@Component({
    selector: 'payment-mentmaintainclauses',
    templateUrl: './maintainclauses.component.html',
    host: { '(window:resize)': 'onWindowResize($event)' }
})

export class PaymentMaintainClausesComponent extends BaseComponent {
    private customGridResult: any[];
    private customGridData: GridDataResult;
    private customGridState: State = { skip: this.state.skip, take: this.state.take };
    private isOpenMergeFields: boolean = false;
    readonly letterTemplatesUrl: string = "/participation/payment-lettertemplates";
    private caretpos: boolean = false;
    @ViewChild('clauseNameTxt') clauseNameTxtRef;

    constructor(public _router: Router, public aservice: AuthenticationService, public _message: DialogService, public toastr: ToastsManager, public vcr: ViewContainerRef, public toastrOptions: ToastOptions, private globalSettings: GlobalSettings, public service: ParisDBService, private autoservice: AutocompleteService, private zone: NgZone, private renderer: Renderer, private elemref: ElementRef) {
        super(_router, aservice, _message, toastr, vcr, toastrOptions, service);
        this.isLoading = true;
        this.entity = new Entity();
        this.customGridConfig = this.cloneGridConfig();
    }

    ngOnInit() {
        this.setWindowAccessId(this.globalSettings);
        this.SetSpliterHeight(window.innerHeight);
        this.windowCurrentHeight = window.innerHeight;
        this.getGridData({});
    }

    ngDoCheck() {
        this.config.height = this.setGridViewHeight(50);
    }

    public postonSelectGridRow(e) {
        this.getGridSelectedRecord({ ClauseId: e.dataItem.clauseId });
    }

    public postonDoubleClickGridRow(e) {
        this.getGridSelectedRecord({ ClauseId: e.dataItem.clauseId });
    }

    private onClickAdd() {
        this.entity = new Entity();
        this.onClickAddRecord();
    }

    private onClickSave() {
        this.onClickSaveRecord(this.entity);
    }

    public postInsertUpdateGrid() {
        this.getGridData({});
    }

    public postonDeleteGridRow() {
        this.getGridData({});
    }

    private getGridDataCustom() {
        this.isLoading = true;
        this.customGridData = null;
        this.customGridResult = null;
        if (this.mode != UserMessages.PageModeEdit)
            this.selectedRow = null;
        this.autoservice.GetListItemData({ ItemData: "MERGE_FIELD" }, ApiActionName.GetSystemCodesList).subscribe(result => {
            if (result.json()) {
                let data = result.json();
                let i = 0;
                data.forEach((d) => { d.myIndex = i; i++; });
                this.customGridResult = data;
            }
            if (this.customGridResult)
                this.customGridData = { data: this.customGridResult, total: this.customGridResult.length };
            else
                this.customGridData = { data: this.entity, total: 0 };
            this.isLoading = false;
        }, errData => { this.isLoading = false });
    }

    private onSelectGridRowCustom(e) {
        this.entity.mergeField = e.dataItem.itemData;
    }

    private onDoubleClickGridRowCustom(e) {
        this.isOpenMergeFields = false;
        this.entity.mergeField = e.dataItem.itemData;
        if (this.clauseNameTxtRef.nativeElement.selectionStart || this.clauseNameTxtRef.nativeElement.selectionStart == '0') {
            let textValue = this.clauseNameTxtRef.nativeElement.value;
            let textBefore = textValue.substring(0, this.clauseNameTxtRef.nativeElement.selectionStart);
            let textAfter = textValue.substring(this.clauseNameTxtRef.nativeElement.selectionStart, textValue.length);
            let textNew = this.entity.mergeField;
            this.entity.clauseText = textBefore + textNew + textAfter;
        }
    }

    private dataStateChangeCustom(state: DataStateChangeEvent): void {
        this.customGridState = state;
        this.customGridData = process(this.customGridResult, this.customGridState);
    }

    private resetFilterCustom(): void {
        this.customGridState.filter = undefined;
        this.customGridData = { data: this.customGridResult, total: this.customGridResult.length };
    }

    private onClickBack() {
        this.globalSettings.currentScreen.routelink = this.letterTemplatesUrl;
        this.navigateToParentChildPage(this.globalSettings, this.zone);
        this.isLoading = false;
    }

    private closeMergeFields() {
        this.isOpenMergeFields = false;
    }

    private openMergeFields() {
        if (this.caretpos) {
            this.entity.mergeField = null;
            this.isOpenMergeFields = true;
            this.getGridDataCustom();
        }
        else
            this.showMessage("Please click on the clause text to set an insertion point for the merge field").subscribe(result => {
                this.setFocusAfterValidation("clauseText", "HTML");
            });
    }

    private mergeFieldsOk() {
        if (this.entity.mergeField) {
            this.isOpenMergeFields = false;
            if (this.clauseNameTxtRef.nativeElement.selectionStart || this.clauseNameTxtRef.nativeElement.selectionStart == '0') {
                let textValue = this.clauseNameTxtRef.nativeElement.value;
                let textBefore = textValue.substring(0, this.clauseNameTxtRef.nativeElement.selectionStart);
                let textAfter = textValue.substring(this.clauseNameTxtRef.nativeElement.selectionStart, textValue.length);
                let textNew = this.entity.mergeField;
                this.entity.clauseText = textBefore + textNew + textAfter;
            }
        }
        else
            this.showMessage("Please select a merge field");
    }

    private closeChild() {
        this.close();
        if (this.selectedRow)
            this.onSelectGridRow(this.selectedRow);
    }

    public postclickUpdateRecord() {
        this.caretpos = false;
        this.entity.clauseText = this.entity.clauseText ? this.entity.clauseText.replace(/&lt/gi, '<').replace(/&gt/gi, '>').replace(/<br>/gi, '\n') : null;
    }

    public postOnReturn() {
        this.entity.clauseText = this.entity.clauseText ? this.entity.clauseText.replace(/</gi, '&lt').replace(/>/gi, '&gt').replace(/\n/gi, '<br>') : null;
    }

    onfocusClauseText() {
        this.caretpos = true;
    }

    GridModel = [{ field: 'clauseName', title: 'Clause Name', width: 200 },
    { field: 'clauseText', title: 'Clause Text', width: 400 },
    { field: 'boldIndicator', title: 'Bold', width: "50", template: true }];

    CustomGridModel = [{ field: 'itemData', title: 'Merge Field', width: "250" }];
}

class Entity {
    boldIndicator: boolean;
    mergeField: string;
    clauseText: string = '';
    clauseName: string;
}