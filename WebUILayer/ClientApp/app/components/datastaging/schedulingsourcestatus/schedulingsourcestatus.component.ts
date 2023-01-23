import { Component, ViewContainerRef, Renderer } from '@angular/core';
import { Router, ActivatedRoute } from '@angular/router';
import { DialogService } from '@progress/kendo-angular-dialog';
import { BaseComponent, ItemData } from '../../common/base.component';
import { Formats, ToasterType, UserMessages, ApiActionName, GridRecordNavDirection, SystemCalendarSourceCodes, SystemSourceCodes, SearchSetting } from '../../common/constants';
import { ParisDBService, AuthenticationService, AutocompleteService } from '../../../../providers/providers.component';
import { ToastsManager, ToastOptions } from 'ng2-toastr/ng2-toastr';
import { GlobalSettings } from '../../../config/global-settings';
import { GridDataResult, DataStateChangeEvent } from '@progress/kendo-angular-grid';
import { process, State } from '@progress/kendo-data-query';

@Component({
    selector: 'schedulingsourcestatus',
    templateUrl: './schedulingsourcestatus.component.html',
    host: { '(window:resize)': 'onWindowResize($event)' }
})

export class SchedulingSourceStatusComponent extends BaseComponent {
    private frequencyCodeData: ItemData[];
    private sourceCodeData: ItemData[];
    private localVariables: LocalVarialbles;
    private gridSourceStatusDetailData: GridDataResult;
    private gridSourceStatusDetailResult: any[];
    private stateSourceStatusDetail: State = { skip: this.state.skip, take: this.state.take };
    private sourceStatusDetailconfig = this.cloneGridConfig();
    private lastPaggingDirection: string;

    constructor(public service: ParisDBService, private autoservice: AutocompleteService, public aservice: AuthenticationService, public _router: Router, public _message: DialogService, private route: ActivatedRoute, public toastr: ToastsManager, public vcr: ViewContainerRef, public toastrOptions: ToastOptions, private globalSettings: GlobalSettings, private renderer: Renderer) {
        super(_router, aservice, _message, toastr, vcr, toastrOptions, service);
        this.isLoading = true;
        this.frequencyCodeData = this.sourceCodeData = new Array<ItemData>();
        this.gridSourceStatusDetailData = null;
        this.clearCommonContainers();
        this.entity = new Entity();
        this.preservesearchcontext = true;
        this.fillAutoComplete();
    }

    ngOnInit() {
        this.overrideActualAccessControl(true, true, true);
        this.setWindowAccessId(this.globalSettings, true);
        this.SetSpliterHeight(window.innerHeight);
        this.windowCurrentHeight = window.innerHeight;
        this.sourceStatusDetailconfig.height = 300;
        this.GetPreferenceDetails();
    }

    ngDoCheck() {
        this.config.height = this.setGridViewHeight(50);
    }

    public postGetPreferenceDetails() {
        this.localVariables.selectedSourceCodeData = this.searchModel.SourceCode;
        this.localVariables.selectedFrequencyCodeData = this.getItemDataFromContainer(this.frequencyCodeData, this.searchModel.FrequencyCode);
        this.searchModel.FromDate = this.ConvertToDateFormat(this.searchModel.FormattedFromDate);
        this.searchModel.ToDate = this.ConvertToDateFormat(this.searchModel.FormattedToDate);
        this.searchModel.PreserveSearchContext = false;
        this.searchModel.Direction = GridRecordNavDirection.Current;
        this.searchSchedulingSourceStatus();
        this.searchModel.PreserveSearchContext = true;
    }

    private onFinancialRadioClick(value) {
        this.clearCommonContainers();
        this.gridData = null;
        this.searchModel.financialIndicator = this.searchModel.FinancialIndicator = value;
        this.searchModel.FromDate = this.searchModel.ToDate = '';
        this.onReturn();
        this.getSourceCodeTypeList();
    }

    private clearCommonContainers() {
        this.searchModel = new SearchContext();
        this.localVariables = new LocalVarialbles();
    }

    private getFrequencyCodeTypeList() {
        this.autoservice.GetListItemData({ itemValue: SystemCalendarSourceCodes.FrequencyCode }, ApiActionName.GetSystemFrequencySourceCodes).subscribe(result => {
            this.frequencyCodeData = result.json();
        }, errData => { this.isLoading = false; });
    }

    private getSourceCodeTypeList() {
        this.isLoading = true;
        this.autoservice.GetListItemData({ itemValue: SystemSourceCodes.SourceCode, itemData: this.searchModel.FinancialIndicator }, ApiActionName.GetSystemSourceCodes).subscribe(result => {
            this.sourceCodeData = result.json();
            this.isLoading = false;
        }, errData => { this.isLoading = false; });
    }

    private fillAutoComplete() {
        this.getFrequencyCodeTypeList();
        this.getSourceCodeTypeList();
    }

    private onSourceCodeTypeChange(value) {
        this.searchModel.SourceCode = value;
        this.localVariables.selectedSourceCodeData = value ? this.getItemDataFromContainer(this.sourceCodeData, value): null;
        this.searchModel.FrequencyCode = this.localVariables.selectedFrequencyCodeData = null;
    }

    private onFrequencyCodeTypeChange(value) {
        this.searchModel.FrequencyCode = value;
        this.localVariables.selectedFrequencyCodeData = value ? this.getItemDataFromContainer(this.frequencyCodeData, value) : null;
        this.searchModel.SourceCode = this.localVariables.selectedSourceCodeData = null;
    }

    private onFromDateChange(value) {
        this.searchModel.FormattedFromDate = this.ConvertToStringDateFormat(value);
        this.searchModel.FromDate = value;
    }

    private onFromDateClear() {
        this.searchModel.FormattedFromDate = this.searchModel.FromDate = undefined;
    }

    private onToDateClear() {
        this.searchModel.FormattedToDate = this.searchModel.toDate = undefined;
    }

    private onToDateChange(value) {
        this.searchModel.FormattedToDate = this.ConvertToStringDateFormat(value);
        this.searchModel.ToDate = value;
    }

    private validateSearch(): boolean {
        return !((this.searchModel.FromDate && this.searchModel.ToDate) && (this.searchModel.SourceCode || this.searchModel.FrequencyCode))
    }

    private onClickSearch() {
        this.mode = null;        
        this.searchModel.PreserveSearchContext = true;
        this.searchModel.Direction = GridRecordNavDirection.Current;
        this.searchSchedulingSourceStatus();
    }

    private onClickReset() {
        this.onClickResetSearch(this.globalSettings, this.renderer);
        this.clearCommonContainers();
        this.entity = new Entity();
    }

    private searchSchedulingSourceStatus() {
        if (this.searchModel.FromDate > this.searchModel.ToDate) {
            this.showMessage(UserMessages.FromToDateValidation);
            return;
        }
        if (this.getDateDifferenceInYears(this.searchModel.ToDate, this.searchModel.FromDate) > 1) {
            this.gridData = null;
            this.showMessage(UserMessages.OneYearDateRange);
            return;
        }
        this.getGridData(this.searchModel);
    }

    public processGridResultBeforeLoadData() {
        this.GridResult.forEach((d) => {
            if (d.formattedScheduleDate != null)
                d.formattedScheduleDate = new Date(this.datePipe.transform(d.formattedScheduleDate, Formats.DateFormat));
        });
    }

    public postonSelectGridRow(e) {
        if (e.dataItem.scheduleDate)
            this.processGridSelect(e);
        else
            this.showMessage(UserMessages.StatusNotScheduled);
    }

    private processGridSelect(e) {
        this.entity.scheduleId = e.dataItem.scheduleId;
        this.entity.SourceCode = null;
        this.getSchedulingSourceStatusDetail();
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
                this.searchSchedulingSourceStatus();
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
            if (this.searchModel.Direction == GridRecordNavDirection.Previous) {
                this.searchModel.OldSourceCode = this.gridData.data[0].sourceCode;
                this.searchModel.OldFeederSystemCode = this.gridData.data[0].feederSystemCode;
                this.searchModel.OldCalenderSourceCode = this.gridData.data[0].calenderSourceCode;
                this.searchModel.OldFrequency = this.gridData.data[0].frequencyCode;
                this.searchModel.OldScheduleDate = this.gridData.data[0].scheduleDate;
            } else {
                this.searchModel.OldSourceCode = this.gridData.data[index - 1].sourceCode;
                this.searchModel.OldFeederSystemCode = this.gridData.data[index - 1].feederSystemCode;
                this.searchModel.OldCalenderSourceCode = this.gridData.data[index - 1].calenderSourceCode;
                this.searchModel.OldFrequency = this.gridData.data[index - 1].frequencyCode;
                this.searchModel.OldScheduleDate = this.gridData.data[index - 1].scheduleDate;
            }
            this.searchModel.PreserveSearchContext = false;
            this.searchSchedulingSourceStatus();
            this.searchModel.PreserveSearchContext = true;
        }
        else
            this.showMessage(UserMessages.NoMoreRecordError);
    }

    private getSchedulingSourceStatusDetail() {
        this.isLoading = true;
        this.service.GetData(this.entity, this.controllerName, 'GetSourceStatusDetails').subscribe(result => {
            if (result.json().message.status) {
                this.gridSourceStatusDetailResult = result.json().entityList;
                this.gridSourceStatusDetailData = { data: this.gridSourceStatusDetailResult, total: this.gridSourceStatusDetailResult.length };
            }
            else
                this.showToastrMessage(result.json().message.lastUserMessage, '', ToasterType.Info);
            this.isLoading = false;
        }, errData => { this.isLoading = false; });
    }

    private dataStateChangeSourceStatusDetail(state: DataStateChangeEvent): void {
        this.stateSourceStatusDetail = state;
        this.gridSourceStatusDetailData = process(this.gridSourceStatusDetailResult, this.stateSourceStatusDetail);
    }

    private resetFilterSourceStatusDetail(): void {
        this.stateSourceStatusDetail.filter = undefined;
        this.gridSourceStatusDetailData = { data: this.gridSourceStatusDetailResult, total: this.gridSourceStatusDetailResult.length };
    }

    private onSelectCustomGridRow(e) { }

    private onDoubleClickCustomGridRow(e) { }

    GridModel = [
        { field: 'sourceCode', title: 'Source Code', width: 150, filterable: true, },
        { field: 'formattedScheduleDate', title: 'Schedule Date', width: 150, filterable: true, filter: "date", format: "{0:d}", },
        { field: 'currentStatus', title: 'Current Status Code', width: 150, filterable: true, },
        { field: 'currentStatusDate', title: 'Current Status Date', width: 150, filterable: true, filter: "date", format: "{0:d}"},
        { field: 'feederSystemCode', title: 'Feeder System Code', width: 150, filterable: true, },
        { field: 'calenderSourceCode', title: 'Calendar Source Code', width: 150, filterable: true, },
        { field: 'frequency', title: 'Frequency Code', width: 150, filterable: true, },
        { field: 'sourceScheduleDateTime', title: 'Schedule Date Time', width: 150, filterable: true, filter: "date", format: "{0:MM/dd/yyyy HH:mm:ss}" },
        { field: 'sourceType', title: 'Source Type Code', width: 150, filterable: true, },
        { field: 'quantityType', title: 'Quantity Type Code', width: 150, filterable: true, },
        { field: 'controlDollarAmount', title: 'Control Dollar Amount', width: 150, filterable: true, format: "{0:n2}", filter: 'numeric', alignment: 'text-right', },
        { field: 'controlUnitAmount', title: 'Control Unit Amount', width: 150, filterable: true, format: "{0:n2}", filter: 'numeric', alignment: 'text-right', },
        { field: 'controlCount', title: 'Control Count', width: 150, filterable: true, format: '{0:n}', filter: 'numeric', alignment: 'text-right', },
        { field: 'actualDollarAmount', title: 'Actual Dollar Amount', width: 150, filterable: true, format: "{0:n2}", filter: 'numeric', alignment: 'text-right', },
        { field: 'actualUnitAmount', title: 'Actual Unit Amount', width: 150, filterable: true, format: "{0:n2}", filter: 'numeric', alignment: 'text-right', },
        { field: 'actualCount', title: 'Actual Count', width: 150, filterable: true, format: '{0:n}', filter: 'numeric', alignment: 'text-right', },
        { field: 'failedDollarAmount', title: 'Failed Dollar Amount', width: 150, filterable: true, format: "{0:n2}", filter: 'numeric', alignment: 'text-right', },
        { field: 'failedUnitAmount', title: 'Failed Unit Amount', width: 150, filterable: true, format: "{0:n2}", filter: 'numeric', alignment: 'text-right', },
        { field: 'failedCount', title: 'Failed Count', width: 150, filterable: true, format: '{0:n}', filter: 'numeric', alignment: 'text-right', }];

    DetailGridModel = [
        { field: 'sourceStatus', title: 'Status', width: 150, filterable: true, },
        { field: 'statusDateTime', title: 'Status Date/Time', width: 150, filterable: true, filter: "date", format: "{0:MM/dd/yyyy HH:mm:ss}"}];
}

class Entity {
    SourceCode: string;
    scheduleId: number;
}

class LocalVarialbles {
    selectedFrequencyCodeData: string ;
    selectedSourceCodeData: string ;
}

class SearchContext {
    FromDate: Date;
    FormattedFromDate: string;
    ToDate: Date;
    FormattedToDate: string;
    FinancialIndicator: number = 1;
    SourceCode: string;
    FrequencyCode: number;
    PreserveSearchContext: boolean = false;
    OldSourceCode: string;
    OldFeederSystemCode: string;
    OldCalenderSourceCode: string;
    OldFrequency: number;
    OldScheduleDate: string;
    Direction: string = GridRecordNavDirection.Current;

}