import { Component, ViewContainerRef, Renderer } from '@angular/core';
import { Router } from '@angular/router';
import { BaseComponent, ItemData } from '../../common/base.component';
import { ParisDBService, AuthenticationService, AutocompleteService } from '../../../../providers/providers.component';
import { DialogService } from '@progress/kendo-angular-dialog';
import { ToastsManager, ToastOptions } from 'ng2-toastr/ng2-toastr';
import { GlobalSettings } from '../../../config/global-settings';
import { ToasterType, ApiActionName, UserMessages, SchFeederSysStatus, GridRecordNavDirection, SearchSetting, Formats } from '../../common/constants';
import { GridDataResult, DataStateChangeEvent } from "@progress/kendo-angular-grid";
import { State, process } from "@progress/kendo-data-query";

@Component({
    selector: 'schedulingfeedersystemstatus',
    templateUrl: './schedulingfeedersystemstatus.component.html',
    host: { '(window:resize)': 'onWindowResize($event)' }
})

export class SchedulingFeederSystemStatusComponent extends BaseComponent {

    private localvariables: LocalVariables;
    private calendarSourceTypeData: Array<ItemData>;
    private frequencySourceTypeData: Array<ItemData>;
    private feederSystemSourceTypeData: Array<ItemData>;
    private customGridData: GridDataResult;
    private customeGridResult: any[];
    private stateDetailGrid: State = { skip: this.state.skip, take: this.state.take };
    private sourceStatusConfig = this.cloneGridConfig();

    private lastPaggingDirection: string;

    constructor(public _router: Router, public aservice: AuthenticationService, public _message: DialogService, public toastr: ToastsManager, public vcr: ViewContainerRef, public toastrOptions: ToastOptions, private globalSettings: GlobalSettings, public service: ParisDBService, private autoservice: AutocompleteService, private renderer: Renderer) {
        super(_router, aservice, _message, toastr, vcr, toastrOptions, service);
        this.isLoading = true;
        this.preservesearchcontext = true;
        this.reInitializeContainers();
        this.fillAutoComplete();
    }

    ngOnInit() {
        this.overrideActualAccessControl(true, true, true);
        this.setWindowAccessId(this.globalSettings, true);
        this.SetSpliterHeight(window.innerHeight);
        this.windowCurrentHeight = window.innerHeight;
        this.sourceStatusConfig.height = 300;
        this.GetPreferenceDetails();
    }

    ngDoCheck() {
        this.config.height = this.setGridViewHeight(50);
    }

    ngOnDestroy() {
        this.globalSettings.isSearchReset = false;
    }

    public postGetPreferenceDetails() {
        this.localvariables.selectedCalenderSourceTypeData = this.getItemDataFromContainer(this.calendarSourceTypeData, this.searchModel.CalenderSourceCode);
        this.localvariables.selectedFeederSystemSourceTypeData = this.getItemDataFromContainer(this.feederSystemSourceTypeData, this.searchModel.FeederSystemCode);
        this.localvariables.selectedFrequencySourceTypeData = this.getItemDataFromContainer(this.frequencySourceTypeData, this.searchModel.FrequencyCode);
        this.searchModel.FromDate = this.ConvertToDateFormat(this.searchModel.FormatedFromDate);
        this.searchModel.ToDate = this.ConvertToDateFormat(this.searchModel.FormatedToDate);
        this.searchModel.PreserveSearchContext = false;
        this.searchModel.Direction = GridRecordNavDirection.Current;
        this.gridSearch();
        this.searchModel.PreserveSearchContext = true;
    }

    private reInitializeContainers() {
        this.localvariables = new LocalVariables();
        this.searchModel = new SearchContext();
    }

    private fillAutoComplete() {
        this.getSystemCalendarSourceTypeList();
        this.getSystemFrequencySourceTypeList();
        this.getFeederSystemSourceTypeList();
    }

    private getSystemCalendarSourceTypeList() {
        this.localvariables.selectedCalenderSourceTypeData = "";
        this.autoservice.GetListItemData({ ItemValue: SchFeederSysStatus.CalenderSource, ItemData: this.searchModel.FinancialIndicator }, ApiActionName.GetSystemCalendarSourceCodes).subscribe(result => {
            this.calendarSourceTypeData = result.json();
            this.localvariables.selectedCalenderSourceTypeData = this.getFirstItemDataFromContainer(this.calendarSourceTypeData);
            this.searchModel.CalenderSourceCode = this.getFirstItemValueFromContainer(this.calendarSourceTypeData)
        }, errData => { this.isLoading = false; });
    }

    private getSystemFrequencySourceTypeList() {
        this.localvariables.selectedFrequencySourceTypeData = "";
        this.autoservice.GetListItemData({ ItemValue: SchFeederSysStatus.Frequency, ItemData: null }, ApiActionName.GetSystemFrequencySourceCodes).subscribe(result => {
            this.frequencySourceTypeData = result.json();
        }, errData => { this.isLoading = false; });
    }

    private getFeederSystemSourceTypeList() {
        this.isLoading = true;
        this.localvariables.selectedFeederSystemSourceTypeData = "";
        this.autoservice.GetListItemData({ ItemValue: SchFeederSysStatus.FeederSystem, ItemData: this.searchModel.FinancialIndicator }, ApiActionName.GetFeederSystemSourceCodes).subscribe(result => {
            this.feederSystemSourceTypeData = result.json();
            this.isLoading = false;
        }, errData => { this.isLoading = false; });
    }

    private gridSearch() {
        if (this.searchModel.FromDate > this.searchModel.ToDate) {
            this.showMessage(UserMessages.FromToDateValidation);
            return;
        }
        if (this.getDateDifferenceInYears(this.searchModel.ToDate, this.searchModel.FromDate) > 1) {
            this.showMessage(UserMessages.OneYearDateRange);
            return;
        }
        this.getGridData(this.searchModel);
    }

    private onCalendarSourceTypeChange(value) {
        if (value) {
            this.searchModel.CalenderSourceCode = value;
            this.searchModel.FeederSystemCode = undefined;
            this.searchModel.FrequencyCode = undefined;
            this.localvariables.selectedFeederSystemSourceTypeData = null;
            this.localvariables.selectedFrequencySourceTypeData = null;
            this.localvariables.selectedCalenderSourceTypeData = this.getItemDataFromContainer(this.calendarSourceTypeData, value);
        }
        else
            this.searchModel.CalenderSourceCode = null;

    }

    private onFeederSystemSourceTypeChange(value) {
        if (value) {
            this.searchModel.FeederSystemCode = value;
            this.searchModel.CalenderSourceCode = undefined;
            this.searchModel.FrequencyCode = undefined;
            this.localvariables.selectedFrequencySourceTypeData = null;
            this.localvariables.selectedCalenderSourceTypeData = null;
            this.localvariables.selectedFeederSystemSourceTypeData = this.getItemDataFromContainer(this.feederSystemSourceTypeData, value);
        }
        else
            this.searchModel.FeederSystemCode = null;

    }

    private onFrequencySourceTypeChange(value) {
        if (value) {
            this.searchModel.FrequencyCode = value;
            this.searchModel.FeederSystemCode = undefined;
            this.searchModel.CalenderSourceCode = undefined;
            this.localvariables.selectedFeederSystemSourceTypeData = null;
            this.localvariables.selectedCalenderSourceTypeData = null;
            this.localvariables.selectedFrequencySourceTypeData = this.getItemDataFromContainer(this.frequencySourceTypeData, value);
        }
        else
            this.searchModel.FrequencyCode = null;

    }

    private onFromDateChange(value) {
        this.searchModel.FromDate = value;
        this.searchModel.FormatedFromDate = this.ConvertToStringDateFormat(value);
    }

    private onToDateChange(value) {
        this.searchModel.ToDate = value;
        this.searchModel.FormatedToDate = this.ConvertToStringDateFormat(value);
    }

    private onClearFromDate() {
        this.searchModel.FromDate = this.searchModel.FormatedFromDate = undefined;
    }

    private onClearToDate() {
        this.searchModel.ToDate = this.searchModel.FormatedToDate = undefined;
    }

    private onRdFinancialDataClick() {
        this.searchModel = new SearchContext();
        this.searchModel.FinancialIndicator = 1;
        this.gridData = null;
        this.fillAutoComplete();
    }

    private onRdNonFinancialDataClick() {
        this.searchModel = new SearchContext();
        this.searchModel.FinancialIndicator = 0;
        this.gridData = null;
        this.fillAutoComplete();
    }

    private validateSearch(): boolean {
        return !((this.searchModel.FromDate && this.searchModel.ToDate) && (this.searchModel.CalenderSourceCode || this.searchModel.FeederSystemCode || this.searchModel.FrequencyCode))
    }

    private onClickSearch() {
        if (this.searchModel.FromDate && !this.isValidDateRange("From Date", this.searchModel.FromDate))
            return;
        if (this.searchModel.ToDate && !this.isValidDateRange("To Date", this.searchModel.ToDate))
            return;
        this.mode = null;
        this.searchModel.PreserveSearchContext = true;
        this.searchModel.Direction = GridRecordNavDirection.Current;
        this.gridSearch();
    }

    private onClickReset() {
        this.onClickResetSearch(this.globalSettings, this.renderer);
        this.reInitializeContainers();
        this.localvariables.selectedCalenderSourceTypeData = this.getFirstItemDataFromContainer(this.calendarSourceTypeData);
        this.searchModel.CalenderSourceCode = this.getFirstItemValueFromContainer(this.calendarSourceTypeData)
    }

    public postonSelectGridRow(e) {
        if (e.dataItem.formattedScheduleDate)
            this.getRecordDetail(e)
        else
            this.showMessage(UserMessages.StatusNotScheduled);
    }

    public postSelectedRecord() {
        if (this.entity && this.entity.feederSystemStatusDetailList) {
            this.customeGridResult = this.entity.feederSystemStatusDetailList;
            this.customLoadData();
        }
    }

    private getRecordDetail(e) {
        if (e.dataItem) {
            if (e.dataItem.sourceScheduleId) {
                this.getGridSelectedRecord({
                    sourceScheduleId: e.dataItem.sourceScheduleId,
                });
            }
            else {
                if (e.dataItem.scheduleId) {
                    this.getGridSelectedRecord({
                        scheduleId: e.dataItem.scheduleId
                    });
                }
                else {
                    this.getGridSelectedRecord({
                        sourceCode: e.dataItem.sourceCode,
                        dayId: e.dataItem.scheduleDate,
                    });
                }
            }
        }
    }

    private customLoadData() {
        this.customGridData = { data: this.customeGridResult, total: this.customeGridResult.length };
    }

    private resetFilterDetailGrid() {
        this.stateDetailGrid.filter = undefined;
        this.customLoadData();
    }

    private dataStateChangeDetailGrid(state: DataStateChangeEvent): void {
        this.stateDetailGrid = state;
        this.customGridData = process(this.customeGridResult, this.stateDetailGrid);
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
            this.gridSearch();
            this.searchModel.PreserveSearchContext = true;
        }
        else
            this.showMessage(UserMessages.NoMoreRecordError);
    }

    private onSelectCustomGridRow(e) { }

    private onDoubleClickCustomGridRow(e) { }

    public processGridResultBeforeLoadData() {
        this.GridResult.forEach((d) => {
            if (d.formattedScheduleDate != null)
                d.formattedScheduleDate = new Date(this.datePipe.transform(d.formattedScheduleDate, Formats.DateFormat));
            if (d.sourceScheduleDateTime != null)
                d.sourceScheduleDateTime = new Date(this.datePipe.transform(d.sourceScheduleDateTime, Formats.DateTimeFormat));
            if (d.currentStatusDate != null)
                d.currentStatusDate = new Date(this.datePipe.transform(d.currentStatusDate, Formats.DateTimeFormat));
        });
    }

    GridModel = [
        {
            field: 'sourceCode',
            title: 'Source Code',
            width: 100,
            filterable: true,
        }
        ,
        {
            title: 'Feeder System',
            field: 'feederSystemCode',
            width: 100,
            filterable: true,
        },
        {
            title: 'Calendar Source Code',
            field: 'calenderSourceCode',
            width: 130,
            filterable: true,
        },
        {
            title: 'Frequency Code',
            field: 'frequency',
            width: 100,
            filterable: true,
        },
        {
            title: 'Schedule Date',
            field: 'formattedScheduleDate',
            width: 100,
            filterable: true,
            filter: "date",
            format: "{0:d}"
        },
        {
            title: 'Schedule Date Time',
            field: 'sourceScheduleDateTime',
            width: 130,
            filterable: true,
            filter: "date",
            format: "{0:MM/dd/yyyy HH:mm:ss}"
        },
        {
            title: 'Source Type Code',
            field: 'sourceType',
            width: 130,
            filterable: true,
        },
        {
            title: 'Current Status Code',
            field: 'currentStatus',
            width: 130,
            filterable: true,
        },
        {
            title: 'Current Status Date',
            field: 'currentStatusDate',
            width: 130,
            filterable: true,
            filter: "date",
            format: "{0:MM/dd/yyyy HH:mm:ss}"
        },

        {
            title: 'Quantity Type Code',
            field: 'quantityType',
            width: 130,
            filterable: true,
        },
        {
            title: 'Control Dollar Amount',
            field: 'controlDollarAmount',
            width: 130,
            filterable: true,
            format: "{0:n2}",
            filter: 'numeric',
            alignment: 'text-right',
        },
        {
            title: 'Control Unit Amount',
            field: 'controlUnitAmount',
            width: 130,
            filterable: true,
            format: "{0:n2}",
            filter: 'numeric',
            alignment: 'text-right',
        },
        {
            title: 'Control Count',
            field: 'controlCount',
            width: 80,
            filterable: true,
            format: '{0:n}',
            filter: 'numeric',
            alignment: 'text-right',
        },
        {
            title: 'Actual Dollar Amount',
            field: 'actualDollarAmount',
            width: 130,
            filterable: true,
            format: "{0:n2}",
            filter: 'numeric',
            alignment: 'text-right',
        },
        {
            title: 'Actual Unit Amount',
            field: 'actualUnitAmount',
            width: 130,
            filterable: true,
            format: "{0:n2}",
            filter: 'numeric',
            alignment: 'text-right',
        },
        {
            title: 'Actual Count',
            field: 'actualCount',
            width: 80,
            filterable: true,
            format: '{0:n}',
            filter: 'numeric',
            alignment: 'text-right',
        },
        {
            title: 'Failed Dollar Amount',
            field: 'failedDollarAmount',
            width: 130,
            filterable: true,
            format: "{0:n2}",
            filter: 'numeric',
            alignment: 'text-right',
        },
        {
            title: 'Failed Unit Amount',
            field: 'failedUnitAmount',
            width: 130,
            filterable: true,
            format: "{0:n2}",
            filter: 'numeric',
            alignment: 'text-right',
        },
        {
            title: 'Failed Count',
            field: 'failedCount',
            width: 80,
            filterable: true,
            format: '{0:n}',
            filter: 'numeric',
            alignment: 'text-right',
        },
        {
            title: 'Day ID',
            field: 'scheduleDate',
            width: 50,
            filterable: true,
            hidden: true
        },
    ];

    DetailGridModel = [
        {
            field: 'sourceStatus',
            title: 'Status',
            width: 200,
            filterable: true,
        }, {
            field: 'statusDateTime',
            title: 'Status Date/Time',
            width: 200,
            filterable: true,
            filter: "date",
            format: "{0:MM/dd/yyyy HH:mm:ss}"
        }];
}

class LocalVariables {
    selectedFrequencySourceTypeData: string;
    selectedFeederSystemSourceTypeData: string;
    selectedCalenderSourceTypeData: string;
}

class SearchContext {
    FromDate: Date;
    ToDate: Date;
    FormatedFromDate: string;
    FormatedToDate: string;
    CalenderSourceCode: string;
    FeederSystemCode: string;
    FrequencyCode: number;
    FinancialIndicator: number = 1;
    Direction: string;
    OldSourceCode: string;
    OldFeederSystemCode: string;
    OldCalenderSourceCode: string;
    OldFrequency: string;
    OldScheduleDate: string;
    PreserveSearchContext: boolean = false;
}