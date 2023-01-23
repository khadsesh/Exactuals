import { Component, ViewContainerRef, NgZone, Router, ViewChild, Renderer2,ElementRef } from '../../angular.component';
import { DialogService, GridDataResult, DataStateChangeEvent, process, State } from '../../kendo.component';
import { BaseComponent } from '../../common/base.component';
import { ParisDBService, AuthenticationService, AutocompleteService } from '../../../../providers/providers.component';
import { GlobalSettings } from '../../../config/global-settings';
import { ToastsManager, ToastOptions } from 'ng2-toastr/ng2-toastr';
import { ApiActionName, UserMessages, ToasterType } from '../../common/constants';

@Component({
    selector: 'adjustmentreport-coverletterlistclauses',
    templateUrl: './adjustmentreportcoverletterlistclauses.component.html',
    host: { '(window:resize)': 'onWindowResize($event)' }
})

export class AdjustmentReportCoverLetterListClausesComponent extends BaseComponent {
    private mergeFieldsGridResult: any[];
    private mergeFieldsGridData: GridDataResult;
    private mergeFieldsGridState: State = { skip: this.state.skip, take: this.state.take };
    private mergeFieldsGridConfig = this.cloneGridConfig();
    private clausesGridResult: any[];
    private clausesGridData: GridDataResult;
    private clausesGridState: State = { skip: this.state.skip, take: this.state.take };
    private clausesGridConfig = this.cloneGridConfig();
    private isOpenMergeFields: boolean = false;
    private isOpenClauses: boolean = false;
    private caretpos: boolean = false;
    private tempSelection: any = [];
    @ViewChild('clauseNameTxt') clauseNameTxtRef;
    @ViewChild('topResultMergeFieldsGridCnfgCtrl') topResultMergeFieldsGridCnfgCtrlEl: ElementRef;
    @ViewChild('topResultClausesGridDataCtrl') topResultClausesGridDataCtrlEl: ElementRef;

    constructor(public _router: Router, public aservice: AuthenticationService, public _message: DialogService, public toastr: ToastsManager, public vcr: ViewContainerRef, public toastrOptions: ToastOptions, private globalSettings: GlobalSettings, public service: ParisDBService, private autoservice: AutocompleteService, private zone: NgZone, private renderer: Renderer2) {
        super(_router, aservice, _message, toastr, vcr, toastrOptions, service);
        this.isLoading = true;
        this.entity = new Entity();
    }

    ngOnInit() {
        this.setWindowAccessId(this.globalSettings);
        this.SetSpliterHeight(window.innerHeight);
        this.windowCurrentHeight = window.innerHeight;
        if (localStorage.getItem("adjustmentReportMetadata")) {
            this.searchModel = JSON.parse(localStorage.getItem("adjustmentReportMetadata"));
            this.getGridData({ LetterId: this.searchModel.letterId });
        }
        else {
            this.showMessage('Please select a Contract from Payees');
            this.isLoading = false;
        }
    }

    ngDoCheck()
    {
        this.config.height = this.setGridViewHeight(50);
    }

    public resizeFlyOffSearch(extraPadd, render) {
        setTimeout(() => {
            if (this.topResultMergeFieldsGridCnfgCtrlEl != undefined) {
                const prntH = render.parentNode(this.topResultMergeFieldsGridCnfgCtrlEl.nativeElement);
                this.mergeFieldsGridConfig.height = prntH.offsetHeight - (this.topResultMergeFieldsGridCnfgCtrlEl.nativeElement.offsetHeight + extraPadd);
            }
            if (this.topResultClausesGridDataCtrlEl != undefined) {
                const prntH = render.parentNode(this.topResultClausesGridDataCtrlEl.nativeElement);
                this.clausesGridConfig.height = prntH.offsetHeight - (this.topResultClausesGridDataCtrlEl.nativeElement.offsetHeight + extraPadd);
            }
        }, 100);
    }

    public onWindowResize(e) {
        this.resizeFlyOffSearch(30, this.renderer);
    }

    public postonSelectGridRow(e) {
        this.searchModel.seqNbr = this.entity.seqNbr;
        this.getGridSelectedRecord({ LetterId: this.searchModel.letterId, SeqNbr: e.dataItem.seqNbr });
    }

    public postonDoubleClickGridRow(e) {
        this.searchModel.seqNbr = this.entity.seqNbr;
        this.getGridSelectedRecord({ LetterId: this.searchModel.letterId, SeqNbr: e.dataItem.seqNbr });
    }

    public postSelectedRecord() {
        this.entity.letterId = this.searchModel.letterId;
        this.entity.seqNbr = this.searchModel.seqNbr;
    }

    private onClickAdd() {
        this.entity = new Entity();
        this.entity.letterId = this.searchModel.letterId;
        this.onClickAddRecord();
    }

    private onClickSave() {
        this.onClickSaveRecord(this.entity);
    }

    public postInserUpdateGrid() {
        this.getGridData({ LetterId: this.searchModel.letterId });
    }

    public postonDeleteGridRow() {
        this.getGridData({ LetterId: this.searchModel.letterId });
    }

    private getGridDataMergeFields() {
        this.isLoading = true;
        this.mergeFieldsGridData = null;
        this.mergeFieldsGridResult = null;
        if (this.mode != UserMessages.PageModeEdit)
            this.selectedRow = null;
        this.autoservice.GetListItemData({ ItemData: "MERGE_FIELD" }, ApiActionName.GetSystemCodesList).subscribe(result => {
            if (result.json()) {
                let data = result.json();
                let i = 0;
                data.forEach((d) => { d.myIndex = i; i++; });
                this.mergeFieldsGridResult = data;
            }
            if (this.mergeFieldsGridResult)
                this.mergeFieldsGridData = { data: this.mergeFieldsGridResult, total: this.mergeFieldsGridResult.length };
            else
                this.mergeFieldsGridData = { data: this.entity, total: 0 };
            this.isOpenMergeFields = true;
            this.isLoading = false;
            this.resizeFlyOffSearch(30, this.renderer);
        }, errData => { this.isLoading = false });
    }

    private onSelectGridRowMergeFields(e) {
        this.entity.mergeField = e.dataItem.itemData;
    }

    private onDoubleClickGridRowMergeFields(e) {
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

    private dataStateChangeMergeFields(state: DataStateChangeEvent): void {
        this.mergeFieldsGridState = state;
        this.mergeFieldsGridData = process(this.mergeFieldsGridResult, this.mergeFieldsGridState);
    }

    private resetFilterMergeFields(): void {
        this.mergeFieldsGridState.filter = undefined;
        this.mergeFieldsGridData = { data: this.mergeFieldsGridResult, total: this.mergeFieldsGridResult.length };
    }

    private onClickBack() {
        this.globalSettings.currentScreen.routelink = "/participation/setup-adjustmentsreport-coverletter";
        this.navigateToParentChildPage(this.globalSettings, this.zone);
        this.isLoading = false;
    }

    private closeDialog() {
        this.isOpenClauses = this.isOpenMergeFields = false;
    }

    private openMergeFields() {
        if (this.caretpos) {
            this.entity.mergeField = null;
            this.getGridDataMergeFields();
        }
        else
            this.showMessage("Please click on the clause text to set an insertion point for the merge field").subscribe(result => {
                this.setFocusAfterValidation("clauseText", "HTML");
            });
    }

    private mergeFieldsOkClick() {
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

    private onClickResequence() {
        if (this.gridData.total > 1) {
            this.entity.letterId = this.searchModel.letterId;
            this.entity.stringSequence = "";
            var datasourcedata = this.gridData.data;
            for (var oldIndex = 0; oldIndex < this.gridData.data.length; oldIndex++) {
                let newIndex = datasourcedata.findIndex(d => d.myIndex == oldIndex);
                if (oldIndex == datasourcedata.length - 1)
                    this.entity.stringSequence = this.entity.stringSequence + (oldIndex + 1) + '=' + (newIndex + 1);
                else
                    this.entity.stringSequence = this.entity.stringSequence + (oldIndex + 1) + '=' + (newIndex + 1) + '|';
            }
            this.updateListClausesReSequence();
        }
    }

    private updateListClausesReSequence() {
        this.entity.calledFrom = "Resequence";
        this.isLoading = true;
        this.service.InsertUpdateData(this.entity, this.controllerName).subscribe(result => {
            this.message = result.json();
            if (this.message.status) {
                this.showToastrMessage(this.message.lastUserMessage, '', ToasterType.Success);
                this.getGridData({ LetterId: this.searchModel.letterId });
            }
            else
                this.showMessage(this.message.lastUserMessage, UserMessages.showMessageTitle, this.message.userMessages);
            this.isLoading = false;
        }, errData => { this.isLoading = false });
    }

    private openFlyoffSearch() {
        this.getGridDataClauses()
    }

    private getGridDataClauses() {
        this.isLoading = true;
        this.clausesGridData = null;
        this.clausesGridResult = null;
        if (this.mode != UserMessages.PageModeEdit)
            this.selectedRow = null;
        this.service.SearchData({ CalledFrom: "ListClausesDetail", TemplateId: this.searchModel.templateId }, this.controllerName).subscribe(result => {
            if (result.json().message.status) {
                this.clausesGridResult = result.json().entityList;
            }
            else
                this.showMessage(result.json().message.lastUserMessage, UserMessages.showMessageTitle, result.json().message.userMessages);
            if (this.clausesGridResult)
                this.clausesGridData = { data: this.clausesGridResult, total: this.clausesGridResult.length };
            else
                this.clausesGridData = { data: this.entity, total: 0 };
            this.isOpenClauses = true;
            this.isLoading = false;
            this.resizeFlyOffSearch(30, this.renderer);
        }, errData => { this.isLoading = false });
    }

    private onSelectGridRowClauses(e) {
        this.tempSelection = e;
    }

    private onDoubleClickGridRowClauses(e) {
        this.isOpenClauses = false;
        this.entity.clauseName = e.dataItem.clauseName;
        this.entity.clauseText = e.dataItem.clauseText;
    }

    private dataStateChangeClauses(state: DataStateChangeEvent): void {
        this.clausesGridState = state;
        this.clausesGridData = process(this.clausesGridResult, this.clausesGridState);
    }

    private resetFilterClauses(): void {
        this.clausesGridState.filter = undefined;
        this.clausesGridData = { data: this.clausesGridResult, total: this.clausesGridResult.length };
    }

    private clausesOkClick() {
        if (this.tempSelection) {
            this.isOpenClauses = false;
            this.onDoubleClickGridRowClauses(this.tempSelection);
        }
        else
            this.showMessage(UserMessages.okselectRecord);
    }

    public postClearFlyOffSearch() {
        this.entity.clauseName = this.entity.clauseText = null;
    }

    onfocusClauseText() {
        this.caretpos = true;
    }

    GridModel = [{ field: 'seqNbr', title: 'Sequence', width: 80, alignment: 'text-center', filterable: true, format: '{0:d}', filter: 'numeric' },
    { field: 'clauseText', title: 'Clause', width: 200, filterable: true },
    { field: 'boldIndicator', title: 'Bold', width: 80, template: true, filterable: false }];

    MergeFieldsGridModel = [{ field: 'itemData', title: 'Merge Field', width: 50, filterable: true }];

    ClausesGridModel = [{ field: 'clauseName', title: 'Name', width: 25, filterable: true },
    { field: 'clauseText', title: 'Text', width: 100, filterable: true }];
}

class Entity {
}