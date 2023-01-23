import { Component, ViewContainerRef, DoCheck, Renderer } from '@angular/core';
import { Router } from '@angular/router';
import { BaseComponent, ItemData } from '../../common/base.component';
import { ParisDBService, AuthenticationService, AutocompleteService } from '../../../../providers/providers.component';
import { DialogService } from '@progress/kendo-angular-dialog';
import { ToastsManager, ToastOptions } from 'ng2-toastr/ng2-toastr';
import { GlobalSettings } from '../../../config/global-settings';
import { ApiActionName, SchedulingSuspendedConstant, GridRecordNavDirection, SearchSetting, UserMessages } from '../../common/constants';
import { MinusSignToParens } from '../../common/custompipe';

@Component({
    selector: 'schedulingsuspendedsource',
    templateUrl: './schedulingsuspendedsource.component.html',
    host: { '(window:resize)': 'onWindowResize($event)' }
})

export class SchedulingSuspendedSourceComponent extends BaseComponent {
    private sourceCodeTypeData: Array<ItemData>;
    private scheduleDateTypeData: Array<ItemData>;
    private scheduleDateTimeTypeData: Array<ItemData>;
    private sortTypeData: Array<ItemData>;
    private localVariables: LocalVarialbles;
    private suspendedStatusEntity: SuspendedStatusEntity;
    private fieldSourceColumnListEntity: any;
    private lastPaggingDirection: string;

    constructor(public _router: Router, public aservice: AuthenticationService, public _message: DialogService, public toastr: ToastsManager, public vcr: ViewContainerRef, public toastrOptions: ToastOptions, private globalSettings: GlobalSettings, public service: ParisDBService, private autoservice: AutocompleteService, private renderer: Renderer) {
        super(_router, aservice, _message, toastr, vcr, toastrOptions, service);
        this.isLoading = true;
        this.preservesearchcontext = true;
        this.reinitializeContainers();
        this.getSourceCodeTypeList();
    }

    ngOnInit() {
        this.overrideActualAccessControl(true, true, true);
        this.setWindowAccessId(this.globalSettings, true);
        this.SetSpliterHeight(window.innerHeight);
        if (this.preservesearchcontext)
            this.GetPreferenceDetails();
    }

    ngDoCheck() {
        this.config.height = this.setGridViewHeight(80);
    }

    private reinitializeContainers() {
        this.searchModel = new SearchContext();
        this.localVariables = new LocalVarialbles();
        this.entity = new Entity();
    }

    public postGetPreferenceDetails() {
        if (this.searchModel) {
            this.localVariables.loadGridAfterSortTypeList = true;
            this.localVariables.selectedSourceCodeTypeData = this.getItemDataFromContainer(this.sourceCodeTypeData, this.searchModel.SourceCode);
            this.searchModel.Direction = GridRecordNavDirection.Current;
            this.fillAutoComplete();
            this.getSuspendedStatus();
            this.gridSearch();
        }
    }

    private fillAutoComplete() {
        this.getScheduleDateTypeList();
        this.getScheduleDateTimeTypeList();
        this.getSortTypeList();
    }

    private onClickSearch() {
        this.mode = null;  
        this.searchModel.Direction = GridRecordNavDirection.Current;
        this.gridSearch();
        this.getSuspendedStatus();
    }

    private onClickReset() {
        this.onClickResetSearch(this.globalSettings, this.renderer);
        this.reinitializeContainers();
        this.suspendedStatusEntity = this.fieldSourceColumnListEntity = this.scheduleDateTypeData = this.scheduleDateTimeTypeData = this.sortTypeData = null;
        this.onReturn();
    }

    private getSourceCodeTypeList() {
        this.isLoading = true;
        this.autoservice.GetListItemData(null, ApiActionName.GetSuspendedSourceCodeTypeList).subscribe(result => {
            this.sourceCodeTypeData = result.json();
            if (this.searchModel.SourceCode)
                this.localVariables.selectedSourceCodeTypeData = this.getItemDataFromContainer(this.sourceCodeTypeData, this.searchModel.SourceCode);
            this.isLoading = false;
        }, errData => { this.isLoading = false; });
    }

    private getScheduleDateTypeList() {
        this.isLoading = true;
        this.autoservice.GetListItemData({ itemValue: SchedulingSuspendedConstant.Date, itemData: this.searchModel.SourceCode }, ApiActionName.GetSuspendedScheduleDateTypeList).subscribe(result => {
            this.scheduleDateTypeData = result.json();
            if (this.searchModel.ScheduleId)
                this.localVariables.selectedScheduleDateTypeData = this.getItemDataFromContainer(this.scheduleDateTypeData, this.searchModel.ScheduleId);
            this.isLoading = false;
        }, errData => { this.isLoading = false; });
    }

    private getScheduleDateTimeTypeList() {
        this.isLoading = true;
        this.autoservice.GetListItemData({ sourceCode: this.searchModel.SourceCode, itemData: SchedulingSuspendedConstant.DateTime, scheduleId: this.searchModel.ScheduleId }, ApiActionName.GetSuspendedScheduleDateTimeTypeList).subscribe(result => {
            this.scheduleDateTimeTypeData = result.json();
            if (this.searchModel.SourceScheduleId)
                this.localVariables.selectedScheduleDateTimeTypeData = this.getItemDataFromContainer(this.scheduleDateTimeTypeData, this.searchModel.SourceScheduleId);
            else {
                this.localVariables.selectedScheduleDateTimeTypeData = this.getFirstItemDataFromContainer(this.scheduleDateTimeTypeData);
                this.searchModel.SourceScheduleId = this.getFirstItemValueFromContainer(this.scheduleDateTimeTypeData);
            }
            this.isLoading = false;
        }, errData => { this.isLoading = false; });
    }

    private getSortTypeList() {
        this.isLoading = true;
        this.autoservice.GetListItemData({ itemValue: SchedulingSuspendedConstant.DisplayAllColumn, itemData: this.searchModel.SourceCode }, ApiActionName.GetSuspendedSortTypeList).subscribe(result => {
            this.sortTypeData = result.json();
            if (this.localVariables.loadGridAfterSortTypeList) {
                this.localVariables.loadGridAfterSortTypeList = false;
            }
            if (this.searchModel.SortColumnName)
                this.localVariables.selectedSortTypeData = this.getItemDataFromContainer(this.sortTypeData, this.searchModel.SortColumnName);
            else {
                this.localVariables.selectedSortTypeData = this.getFirstItemDataFromContainer(this.sortTypeData);
                this.searchModel.SortColumnName = this.getFirstItemValueFromContainer(this.sortTypeData);
            }
            this.isLoading = false;
        }, errData => { this.isLoading = false; });
    }

    private gridSearch() {
        this.getGridData({
            SourceScheduleId: this.searchModel.SourceScheduleId,
            DeleteIndicator: this.searchModel.DeleteIndicator,
            Direction: this.searchModel.Direction,
            SortColumnName: this.searchModel.SortColumnName,
            ScheduleId: this.searchModel.ScheduleId,
            SourceCode: this.searchModel.SourceCode,
            OldSortColumnValue: this.searchModel.OldSortColumnValue,
            OldErrorId: this.searchModel.OldErrorId,
            PreserveSearchContext: this.preservesearchcontext
        });
    }

    public postLoadGridData() {
        this.isLoading = true;
        if (this.GridResult && this.GridResult.length > 0) {
            if (this.sortTypeData)
                for (let i = 0; i < this.sortTypeData.length; i++) {
                    let columnFieldName = "errorDataColumn"
                    if (i == 4) { break; }
                    this.GridModel.find(f => f.field == columnFieldName + (i + 1).toString()).title = this.sortTypeData[i].itemData;
                }
        }
        this.isLoading = false;
    }

    private getSuspendedStatus() {
        this.isLoading = true;
        this.service.GetData(
            {
                SourceScheduleId: this.searchModel.SourceScheduleId,
                DeleteIndicator: this.searchModel.DeleteIndicator
            }, this.controllerName, ApiActionName.GetSuspendedStatus).subscribe(result => {
                this.isLoading = false;
                if (result.json().message.status)
                    this.suspendedStatusEntity = result.json().entity;
                else
                    this.showMessage(this.message.lastUserMessage);
            }
            ,
            errData => { this.isLoading = false; });
    }

    private onSourceCodeTypeChange(value: any) {
        if (value) {
            this.searchModel.SourceCode = value;
            this.localVariables.selectedScheduleDateTypeData = '';
            this.localVariables.selectedSourceCodeTypeData = this.getItemDataFromContainer(this.sourceCodeTypeData, value);
            this.searchModel.ScheduleId = undefined;
            this.resetVariables();
            this.getScheduleDateTypeList();
        }
        else
            this.searchModel.SourceCode = null;
    }

    private resetVariables() {
        this.localVariables.selectedScheduleDateTimeTypeData = this.localVariables.selectedSortTypeData = '';
        this.searchModel.SourceScheduleId = this.searchModel.SortColumnName = undefined;
    }

    private onScheduleDateTypeChange(value: any) {
        if (value) {
            this.searchModel.ScheduleId = value;
            this.resetVariables();
            this.getScheduleDateTimeTypeList();
            this.getSortTypeList();
            this.localVariables.selectedScheduleDateTypeData = this.getItemDataFromContainer(this.scheduleDateTypeData, value);
        }
        else
            this.searchModel.ScheduleId = null;
    }

    private onScheduleDateTimeTypeChange(value: any) {
        if (value) {
            this.searchModel.SourceScheduleId = value;
            this.localVariables.selectedScheduleDateTimeTypeData = this.getItemDataFromContainer(this.scheduleDateTimeTypeData, value);
        }
        else {
            this.searchModel.SourceScheduleId = null;
        }
    }

    private onSortTypeChange(value: any) {
        if (value) {
            this.searchModel.SortColumnName = value;
            this.localVariables.selectedSortTypeData = this.getItemDataFromContainer(this.sortTypeData, value);
        }
        else {
            this.searchModel.SortColumnName = null;
        }
    }

    public postonDoubleClickGridRow(e) {
        this.getRecordDetail(e);
    }

    public postonSelectGridRow(e) {
        this.getRecordDetail(e);
    }

    private getRecordDetail(e) {
        this.getGridSelectedRecord({
            suspendId: this.entity.suspendId,
            sourceCode: this.searchModel.SourceCode
        });
    }

    private onClickFirst() {
        this.lastPaggingDirection = '';
        this.processGridReBind(GridRecordNavDirection.First);
    }

    private onClickPrevious() {
        this.lastPaggingDirection = '';
        this.processGridReBind(GridRecordNavDirection.Previous);
    }

    private onClickNext() {
        if (this.lastPaggingDirection == GridRecordNavDirection.Last) {
            this.showMessage(UserMessages.PaggingRevertingMsg).subscribe(result => {
                this.lastPaggingDirection = '';
                this.searchModel.Direction = GridRecordNavDirection.Current;
                this.gridSearch();
            });
        }
        else {
            this.lastPaggingDirection = '';
            this.processGridReBind(GridRecordNavDirection.Next);
        }
    }

    private onClickLast() {
        this.lastPaggingDirection = GridRecordNavDirection.Last;
        this.processGridReBind(GridRecordNavDirection.Last);
    }

    private processGridReBind(direction) {
        this.searchModel.Direction = direction;
        let index = this.gridData.total;
        if (index > SearchSetting.DBPaggingSize || (direction == GridRecordNavDirection.Previous || direction == GridRecordNavDirection.First || direction == GridRecordNavDirection.Last)) {
            let rowIndex = 0;
            if (this.searchModel.Direction != GridRecordNavDirection.Previous) {
                rowIndex = index - 1;
            }
            this.searchModel.OldSortColumnValue = this.gridData.data[rowIndex].errorDataColumn1;
            this.searchModel.OldErrorId = this.gridData.data[rowIndex].suspendId;
            this.searchModel.PreserveSearchContext = false;
            this.gridSearch();
            this.searchModel.PreserveSearchContext = true;
        }
        else
            this.showMessage(UserMessages.NoMoreRecordError);
    }

    GridModel = [{ field: 'errorDescription', title: 'Error Description', width: 150, filterable: true },
    { field: 'amount', title: 'Amount', width: 150, filterable: true, filter: "numeric", format: "{0:n2}", alignment: 'text-right' },
    { field: 'suspendId', title: 'Sgenno', width: 150, filterable: true, filter: "numeric" },
    { field: 'deleteIndicator', title: 'Delete Indicator', width: 150, filterable: true },
    { field: 'errorDataColumn1', title: 'PI_PIC_NBR_TYPE', width: 150, filterable: true },
    { field: 'errorDataColumn2', title: 'PI_PIC_NBR', width: 150, filterable: true },
    { field: 'errorDataColumn3', title: 'PI_PIC_TITLE', width: 150, filterable: true },
    { field: 'errorDataColumn4', title: 'GL_ACCT_CD', width: 150, filterable: true },
    { field: 'errorDataColumn5', title: 'Extra Columns', width: 150, filterable: true }
    ];
}

class SearchContext {
    SourceCode: string;
    DeleteIndicator: boolean = true;
    SourceScheduleId: number;
    ScheduleId: number;
    SortColumnName: string;
    Direction: string;
    OldSortColumnValue: string;
    OldErrorId: number;

}

class Entity {
    errorCode: string;
    amount: number;
    errorDescription: string;
    sourceCode: string;
    deleteIndicator: boolean;
    suspendId: number;
    scheduleId: number;
    sortColumnName: string;
}

class SuspendedStatusEntity {
    debitDollar: number;
    creditDollar: number;
    debitDollarCount: number;
    creditDollarCount: number;
    debitUnit: number;
    creditUnit: number;
    debitUnitCount: number;
    creditUnitCount: number;
}

class FieldSourceColumnListEntity extends Entity {
    effectiveDate: Date;
    sequenceNumber: number;
    columnHeading: string;
    fieldlength: number;
}

class LocalVarialbles {
    selectedSourceCodeTypeData: string;
    selectedScheduleDateTypeData: string;
    selectedScheduleDateTimeTypeData: string;
    selectedSortTypeData: string;
    loadGridAfterSortTypeList: boolean = false;
}