import { Component, ViewContainerRef, DoCheck, Renderer } from '@angular/core';
import { Router } from '@angular/router';
import { BaseComponent, ItemData } from '../../common/base.component';
import { ParisDBService, AuthenticationService, AutocompleteService } from '../../../../providers/providers.component';
import { DialogService } from '@progress/kendo-angular-dialog';
import { GlobalSettings } from '../../../config/global-settings';
import { UserMessages, ApiActionName, ActionFlags, GridSelectionMode, Formats, ErrorEntity } from '../../common/constants';
import { GridDataResult, DataStateChangeEvent, RowClassArgs } from "@progress/kendo-angular-grid";
import { State, process } from "@progress/kendo-data-query";
import { ToastsManager, ToastOptions } from 'ng2-toastr/ng2-toastr';
import { DatePipe } from "@angular/common";

@Component({
    selector: 'datastagingconsole',
    templateUrl: './datastagingconsole.component.html',
    host: { '(window:resize)': 'onWindowResize($event)' }
})
export class DataStagingConsoleComponent extends BaseComponent {
    private localVariables: LocalVariables;
    private dependencyEntity: DataStagingConsoleCheckDependencyEntity;
    private actionTypeData: Array<ItemData>;
    private mySelection: Object[] = [];
    private dependencyList: DataStagingConsoleCheckDependencyEntity[] = [];
    private columns: any;
    private customGridData: GridDataResult;
    private customeGridResult: any[];
    private stateDetailGrid: State = { skip: this.state.skip, take: this.state.take };
    private disableError = false;
    private rollForwardDetailEntity: DataStagingConsoleRollForwardDetailEntity;

    private mainActionContainer: Array<any>;
    private periodEndDateTypeData: Array<ItemData>;
    public sourceStatusConfig = this.cloneGridConfig();

    constructor(public _router: Router, public aservice: AuthenticationService, public _message: DialogService, public vcr: ViewContainerRef, private globalSettings: GlobalSettings, public service: ParisDBService, private autoservice: AutocompleteService, private renderer: Renderer, public toastr: ToastsManager, public toastrOptions: ToastOptions, ) {
        super(_router, aservice, _message, null, vcr, null, service);
        this.isLoading = true;
        this.config.selectable.mode = GridSelectionMode.Multiple.mode;
        this.windowCurrentHeight = window.innerHeight;
        this.reInitialiseContainers();
        this.fillAutocomplete();
        this.sourceStatusConfig.rowCallback = this.changeGridRowColor;
        this.sourceStatusConfig.height = 300;
        this.globalSettings.isSearchReset = false;
    }

    ngOnInit() {
        this.overrideActualAccessControl(true, true, true);
        this.setWindowAccessId(this.globalSettings);
        this.SetSpliterHeight(window.innerHeight);
        this.windowCurrentHeight = window.innerHeight;
    }

    ngDoCheck() {
        this.config.height = this.setGridViewHeight(50);
    }

    ngOnDestroy() {
        this.globalSettings.isSearchReset = false;
    }

    private changeGridRowColor(context: RowClassArgs) {
        return {
            red: true
        };
    }

    private fillAutocomplete() {
        this.getPeriodEndDateTypeList();
        this.getActionTypeList();
    }

    private fillActionAutoComplete(mainActionContainer) {
        this.actionTypeData = new Array<ItemData>();
        if (window.innerWidth <= 768) {
            for (var i = 0; i < mainActionContainer.length; i++) {
                if (mainActionContainer[i].sortOrder <= 8) {
                    this.actionTypeData.push(mainActionContainer[i]);
                }
            }
        }
        else {
            this.actionTypeData = mainActionContainer;
        }
        this.localVariables.selectedActionData = this.searchModel.ActionTaskId ? this.getItemDataFromContainer(this.actionTypeData, this.searchModel.ActionTaskId) : '';
    }

    private getPeriodEndDateTypeList() {
        let item: ItemData;
        this.periodEndDateTypeData = new Array<ItemData>();
        let currentMonth: number = new Date().getMonth();
        let currentYear: number = new Date().getFullYear();
        let date: Date;
        for (let i = 0; i < 12; i++) {
            date = new Date(currentYear, currentMonth - i + 1, 0);
            item = new ItemData();
            item.itemValue = this.convertDateToYYYYMMDDFormat(date);
            item.itemData = this.ConvertToStringDateFormatFullLength(date);
            this.periodEndDateTypeData.push(item);
            if (this.globalSettings.dataStagingUserSelection.PeriodEndDate && this.globalSettings.dataStagingUserSelection.PeriodEndDate.getTime() == date.getTime()) {
                this.searchModel.PeriodEndDate = this.globalSettings.dataStagingUserSelection.PeriodEndDate;
                this.localVariables.selectedPeriodEndDate = this.ConvertToStringDateFormatFullLength(this.globalSettings.dataStagingUserSelection.PeriodEndDate);
                this.searchModel.PeriodEndDayId = this.convertDateToYYYYMMDDFormat(this.searchModel.PeriodEndDate);
            }
        }
    }

    private gridSearch() {
        this.getGridData(this.searchModel);
    }

    private getActionTypeList() {
        this.autoservice.GetListItemData({}, ApiActionName.GetDataStagingConsoleActionList).subscribe(result => {
            this.isLoading = false;
            this.mainActionContainer = result.json();
            this.fillActionAutoComplete(this.mainActionContainer);
        }, errData => { this.isLoading = false; });
    }

    private getClosePeriod() {
        this.isLoading = true;
        this.gridData = null;
        this.GridResult = null;
        this.service.GetData({ PeriodEndDayId: this.searchModel.PeriodEndDayId }, this.controllerName, ApiActionName.GetClosePeriodRecordList).subscribe(result => {
            this.message = result.json().message;
            if (this.message.status) {
                this.localVariables.showSelectAllCheckBox = false;
                this.GridResult = result.json().entityList;
                this.onReturn();
                this.GridResult.forEach((d) => {
                    if (d.runDate != null)
                        d.runDate = new Date(this.datePipe.transform(d.runDate, Formats.DateTimeFormat));
                });
                this.loadData();
                this.columns = this.getGridModel();
            }
            else
                this.showMessage(this.message.lastUserMessage, UserMessages.showMessageTitle);
            this.isLoading = false;
        }, errData => { this.isLoading = false });
    }

    private getDependencyList() {
        this.isLoading = true;
        this.service.GetData({ SourceCode: this.dependencyEntity.sourceCode }, this.controllerName, ApiActionName.GetDependencyRecordList).subscribe(result => {
            this.message = result.json().message;
            if (this.message.status) {
                this.dependencyList = result.json().entityList;
            }
            else
                this.showMessage(this.message.lastUserMessage, UserMessages.showMessageTitle);
            this.isLoading = false;
        }, errData => { this.isLoading = false });
    }

    private getRollForwardDetail() {
        this.isLoading = true;
        this.service.GetData({ DayId: this.searchModel.PeriodEndDayId }, this.controllerName, ApiActionName.GetRollForwardDetail).subscribe(result => {
            this.message = result.json().message;
            if (this.message.status) {
                this.rollForwardDetailEntity = result.json().entity;
                this.entity.dataStagingConsoleUpdateEntity.rollForwardDayId = this.rollForwardDetailEntity.nextMonthDayId;
            }
            else
                this.showMessage(this.message.lastUserMessage, UserMessages.showMessageTitle);
            this.isLoading = false;
        }, errData => { this.isLoading = false });
    }

    private UpdateClosePeriod() {
        this.isLoading = true;
        this.service.PostData({ PeriodEndDayId: this.searchModel.PeriodEndDayId }, this.controllerName, ApiActionName.DataStagingConsoleUpdateClosePeriod).subscribe(result => {
            this.message = result.json();
            if (this.message.status) {
                this.getClosePeriod();
            }
            else
                this.showMessage(this.message.lastUserMessage, UserMessages.showMessageTitle);
            this.isLoading = false;
        }, errData => { this.isLoading = false });
    }

    private onPeriodEndDateChange(value) {
        this.searchModel.PeriodEndDayId = value;
        this.localVariables.selectedPeriodEndDate = this.getItemDataFromContainer(this.periodEndDateTypeData, value);
        this.globalSettings.dataStagingUserSelection.PeriodEndDate = this.searchModel.PeriodEndDate = this.ConvertToDateFormat(this.localVariables.selectedPeriodEndDate);
        this.onEndDateChange(this.globalSettings.dataStagingUserSelection.PeriodEndDate);
    }

    private onActionTypeChange(value) {
        this.searchModel.ActionTaskId = value ? value : null;
        this.localVariables.selectedActionData = this.getItemDataFromContainer(this.actionTypeData, value);
        this.enableDisableSourceType()
    }

    private onMultiselect(selectedItems) {
        this.mySelection = selectedItems;
    }

    private onSelectAllChange(selectAllState) {
        this.localVariables.selectAll = (selectAllState == 'checked') ? 1 : 0;
    }

    private onSelectrow(e) {
        this.selectedRow = e;
        this.entity = e.dataItem;
        this.ChangePanSizeToMax();
        this.setTogglePanel(true, false, false);
    }

    private onMonthlyDateSelected() {
        this.entity.dataStagingConsoleUpdateEntity.rollForwardDayId = this.rollForwardDetailEntity.nextMonthDayId;
    }

    private onQuaterlyDateSelected() {
        this.entity.dataStagingConsoleUpdateEntity.rollForwardDayId = this.rollForwardDetailEntity.nextQuaterDayId;
    }

    private customLoadData() {
        this.customGridData = { data: this.customeGridResult, total: this.customeGridResult.length };
    }

    private resetFilterDetailGrid() {
        this.stateDetailGrid.filter = undefined;
        this.customGridData = { data: this.customeGridResult, total: this.customeGridResult.length };
    }

    private dataStateChangeDetailGrid(state: DataStateChangeEvent): void {
        this.stateDetailGrid = state;
        this.customGridData = process(this.customeGridResult, this.stateDetailGrid);
    }

    private reInitialiseContainers() {
        this.searchModel = new SearchContext();
        this.entity = new Entity();
        this.localVariables = new LocalVariables();
        this.dependencyEntity = new DataStagingConsoleCheckDependencyEntity();
        this.enableDisableSourceType();
    }

    private getGridModel() {
        this.isLoading = true;
        this.disableError = false;
        switch (this.searchModel.ActionTaskId) {
            case DatastagingConsoleConstant.ErrorReprocess:
                this.globalSettings.winTagDesc = "ERROR REPROCESS LIST";
                this.globalSettings.winTagId = "NPSS3730";
                return this.ErrprReprocessGridModel;
            case DatastagingConsoleConstant.SuspendAccept:
                this.globalSettings.winTagDesc = "ACCEPT LIST";
                this.globalSettings.winTagId = "NPSS3740";
                return this.SuspendAcceptGridModel;
            case DatastagingConsoleConstant.RollForward:
                this.globalSettings.winTagDesc = "ROLL FORWARD LIST";
                this.globalSettings.winTagId = "NPSS3687";
                return this.RollForwardGridModel;
            case DatastagingConsoleConstant.Sum:
                this.globalSettings.winTagDesc = "SUM LIST";
                this.globalSettings.winTagId = "NPSS3750";
                return this.SumGridModel;
            case DatastagingConsoleConstant.ReSum:
                this.globalSettings.winTagDesc = "SUM LIST";
                this.globalSettings.winTagId = "NPSS3750";
                return this.ReSumGridModel;
            case DatastagingConsoleConstant.Finalize:
                this.globalSettings.winTagDesc = "FINALIZE LIST";
                this.globalSettings.winTagId = "NPSS3770";
                return this.FinalizeGridModel;
            case DatastagingConsoleConstant.FullBackOut:
                this.globalSettings.winTagDesc = "FULL BACKOUT LIST";
                this.globalSettings.winTagId = "NPSS3680";
                return this.FullBackoutGridModel;
            case DatastagingConsoleConstant.ClosePeriod:
                this.globalSettings.winTagDesc = "CLOSE PERIOD";
                this.globalSettings.winTagId = "NPSS3780";
                this.disableError = true;
                return this.ClosePeriodGridModel;
            case DatastagingConsoleConstant.Calculate:
                this.globalSettings.winTagDesc = "CALCULATE LIST";
                this.globalSettings.winTagId = "NPSS3680";
                return this.CalculateGridModel;
            case DatastagingConsoleConstant.ConvertCurrency:
                this.globalSettings.winTagDesc = "CONVERT CURRENCY LIST";
                this.globalSettings.winTagId = "NPSS3755";
                return this.ConvertCurrencyGridModel;
            default:
                this.globalSettings.winTagDesc = "DATA STAGING CONSOLE";
                this.globalSettings.winTagId = "NPSS0003";
                break;
        }
        this.isLoading = false;
    }

    private setControlStates(isAutomaticSourceDisabled: boolean, isManualSourceDisabled: boolean, isCalculatedSourceDisabled: boolean, isUsageSourceDisabled: boolean, ProcessModeId: boolean, isProcessModeIdDisabled: boolean, SourceTypeCode: number, ) {
        this.localVariables.isAutomaticSourceDisabled = isAutomaticSourceDisabled;
        this.localVariables.isManualSourceDisabled = isManualSourceDisabled;
        this.localVariables.isCalculatedSourceDisabled = isCalculatedSourceDisabled;
        this.localVariables.isUsageSourceDisabled = isUsageSourceDisabled;
        this.localVariables.isProcessModeIdDisabled = isProcessModeIdDisabled
        this.searchModel.ProcessModeId = ProcessModeId;
        this.searchModel.SourceTypeCode = SourceTypeCode;
    }

    private enableDisableSourceType() {
        if (!this.searchModel.ActionTaskId) {
            this.setControlStates(true, true, true, true, true, true, null);
        }
        else if (this.searchModel.ActionTaskId == DatastagingConsoleConstant.SuspendAccept) {
            this.setControlStates(false, false, true, true, true, false, DatastagingConsoleConstant.AutomaticSource);
        }
        else if (this.searchModel.ActionTaskId == DatastagingConsoleConstant.Finalize || this.searchModel.ActionTaskId == DatastagingConsoleConstant.Unsuspend) {
            this.setControlStates(false, true, true, true, true, false, DatastagingConsoleConstant.AutomaticSource);

        }
        else if (this.searchModel.ActionTaskId == DatastagingConsoleConstant.ErrorReprocess) {
            this.setControlStates(false, false, true, true, true, false, DatastagingConsoleConstant.AutomaticSource);

        }
        else if (this.searchModel.ActionTaskId == DatastagingConsoleConstant.RollForward) {
            this.setControlStates(true, false, true, true, true, false, DatastagingConsoleConstant.ManualSource);
        }
        else if (this.searchModel.ActionTaskId == DatastagingConsoleConstant.Sum || this.searchModel.ActionTaskId == DatastagingConsoleConstant.FullBackOut) {
            this.setControlStates(false, false, true, true, true, false, DatastagingConsoleConstant.AutomaticSource);
        }
        else if (this.searchModel.ActionTaskId == DatastagingConsoleConstant.ClosePeriod) {
            this.setControlStates(true, true, true, true, false, true, null);
        }
        else if (this.searchModel.ActionTaskId == DatastagingConsoleConstant.ConvertCurrency) {
            this.setControlStates(false, true, true, true, true, false, DatastagingConsoleConstant.AutomaticSource);
        }
        else {
            this.setControlStates(false, false, true, true, true, false, DatastagingConsoleConstant.AutomaticSource);
        }
    }

    private validateSearch() {
        return !this.searchModel.PeriodEndDate || !this.searchModel.ActionTaskId || (this.searchModel.ActionTaskId == DatastagingConsoleConstant.ClosePeriod ? false : !this.searchModel.SourceTypeCode);
    }

    private onClickRadioAutomaticSource() {
        this.searchModel.SourceTypeCode = DatastagingConsoleConstant.AutomaticSource;
    }

    private onClickRadioManualSource() {
        this.searchModel.SourceTypeCode = DatastagingConsoleConstant.ManualSource;
    }

    private onClickSearch() {
        if (this.searchModel.ActionTaskId == DatastagingConsoleConstant.ClosePeriod)
            this.getClosePeriod();
        else {
            this.mySelection = [];
            this.localVariables.showSelectAllCheckBox = true;
            this.gridSearch();
        }
    }

    public postLoadGridData() {
        this.dependencyEntity.sourceCode = '';
        var datePipe = new DatePipe('en-US');
        this.GridResult.forEach((d) => {
            if (d.loadDate != null)
                d.loadDate = new Date(datePipe.transform(d.loadDate, Formats.DateTimeFormat));
            if (d.sumDate != null)
                d.sumDate = new Date(datePipe.transform(d.sumDate, Formats.DateTimeFormat));
            if (d.runDate != null)
                d.runDate = new Date(datePipe.transform(d.runDate, Formats.DateTimeFormat));
            if (d.convertDate != null)
                d.convertDate = new Date(datePipe.transform(d.convertDate, Formats.DateTimeFormat));
            this.dependencyEntity.sourceCode += d.sourceCode + "|";
        });
        this.mySelection = [];
        this.columns = this.getGridModel();
        if (this.searchModel.ActionTaskId == DatastagingConsoleConstant.Finalize)
            this.getDependencyList();
    }

    private onClickReset() {
        this.onClickResetSearch(this.globalSettings, this.renderer);
        this.reInitialiseContainers();
    }

    private onClickSubmit() {
        if ((this.mySelection == null || this.mySelection.length == 0) && this.searchModel.ActionTaskId != DatastagingConsoleConstant.ClosePeriod) {
            this.showMessage(UserMessages.TempDataStagingselectSourceError);
            return;
        }
        if (this.searchModel.ActionTaskId == DatastagingConsoleConstant.ReSum || this.searchModel.ActionTaskId == DatastagingConsoleConstant.ConvertCurrency) {
            if (!this.validateGridSelectedRow()) {
                this.showMessage('FHVAR and POPS are related sources. Can not Process both Sources together.Please deselect one on them');
                return;
            }
        }
        this.entity.dataStagingConsoleUpdateEntity = new DataStagingConsoleUpdateEntity();
        switch (this.searchModel.ActionTaskId) {
            case DatastagingConsoleConstant.RollForward:
                this.getRollForwardDetail();
                return;
            case DatastagingConsoleConstant.ClosePeriod:
                this.UpdateClosePeriod();
                return;
            case DatastagingConsoleConstant.Finalize:
                this.checkDependencyOnFinalize();
                return;
            default:
                this.setDataStagingConsoleUpdateEntity();
                this.onClickSaveRecord({ flag: this.ActionFlags.Update, dataStagingConsoleUpdateEntity: this.entity.dataStagingConsoleUpdateEntity });
        }
    }

    public postInsertUpdateGrid() {
        this.gridSearch();
    }

    private onClickViewErrors() {
        if (this.entity && this.entity.requestStatus && (this.entity.requestStatus.trim() == "COMPLETE W/ ERRORS" || this.entity.requestStatus.trim() == "VALIDATED W/ ERRORS"))
            this.getGridSelectedRecord({ requestId: this.entity.requestId })
        else
            this.showMessage(UserMessages.DSViewErrorValidationMsg)
    }

    public postSelectedRecord() {
        this.ChangePanSizeToHalf();
        this.setTogglePanel(true, true, false);
        this.customeGridResult = this.entity.dataStagingRequestStatusErrorEntity.lstErrorDesc;
        this.customLoadData();
    }

    private onCloseTargetPeriod() {
        this.rollForwardDetailEntity = null;
    }

    private onOkTargetPeriod() {
        if (!this.rollForwardDetailEntity.nextMonthDayId && !this.rollForwardDetailEntity.nextQuaterDayId) {
            this.showMessage("Please select a Target Period End Date");
            return;
        }
        this.setDataStagingConsoleUpdateEntity();
        this.onClickSaveRecord({ flag: this.ActionFlags.Update, dataStagingConsoleUpdateEntity: this.entity.dataStagingConsoleUpdateEntity });
        this.rollForwardDetailEntity = null;
    }

    private setDataStagingConsoleUpdateEntity() {
        this.entity.dataStagingConsoleUpdateEntity.periodEndDayId = this.searchModel.PeriodEndDayId;
        this.entity.dataStagingConsoleUpdateEntity.actionTaskId = this.searchModel.ActionTaskId;
        this.entity.dataStagingConsoleUpdateEntity.processMode = this.searchModel.ProcessModeId;
        this.entity.dataStagingConsoleUpdateEntity.detailRowString = this.getDetailRowString();
    }

    private getDetailRowString(): string {
        var detailString = "";
        this.mySelection.forEach((value, index) => {
            let detail = value as Entity;
            if (this.searchModel.ActionTaskId == DatastagingConsoleConstant.FullBackOut)
                detailString += detail.sourceCode + "~" + (detail.scheduleId ? detail.scheduleId : '0') + "~" + (detail.sourceScheduleId ? detail.sourceScheduleId : '0') + "~" + (detail.productId ? detail.productId : '') + "|";
            else
                detailString += detail.sourceCode + "~" + (detail.scheduleId ? detail.scheduleId : '0') + "~" + (detail.sourceScheduleId ? detail.sourceScheduleId : '0') + "|";
        });
        return detailString;
    }

    private checkDependencyOnFinalize() {
        this.localVariables.confirmationMessage = "<ul>";
        this.localVariables.dependentSources = this.localVariables.dependencyMessage = '';
        this.mySelection.forEach((value, index) => {
            for (var i = 0; i < this.dependencyList.length; i++) {
                var detail = value as DataStagingConsoleCheckDependencyEntity;
                if (detail.sourceCode == this.dependencyList[i].definitionSourceCode) {
                    if (this.localVariables.dependencyMessage.indexOf(this.dependencyList[i].sourceCode) < 0)
                        this.localVariables.dependencyMessage += this.dependencyList[i].sourceCode + ", ";
                }
                if (this.localVariables.dependentSources.indexOf(this.dependencyList[i].sourceCode) < 0)
                    this.localVariables.dependentSources += this.dependencyList[i].sourceCode + ", ";
            }
            if (this.localVariables.dependencyMessage) {
                this.localVariables.confirmationMessage += "<li>" + ("The source(s) " + this.localVariables.dependencyMessage.substring(0, this.localVariables.dependencyMessage.length - 2) + " is/are dependent on " + detail.sourceCode + ".") + "</li>";
                this.localVariables.dependencyMessage = '';
            }
        });
        if (this.localVariables.confirmationMessage.length > 4)
            this.showConfirmation(this.localVariables.confirmationMessage + "</ul>" + "<span class='text-info'> Note! If you continue, make sure you BACK OUT and then CALCULATE " + this.localVariables.dependentSources.substring(0, this.localVariables.dependentSources.length - 2) + " afterwards. Please click \"Yes to continue or No to cancel.\"</span>", "Confirmation Message").subscribe(result => {
                this.confirmResult = result;
                if (this.confirmResult.value) {
                    this.setDataStagingConsoleUpdateEntity();
                    this.onClickSaveRecord({ flag: this.ActionFlags.Update, dataStagingConsoleUpdateEntity: this.entity.dataStagingConsoleUpdateEntity });
                }
            });
        else {
            this.setDataStagingConsoleUpdateEntity();
            this.onClickSaveRecord({ flag: this.ActionFlags.Update, dataStagingConsoleUpdateEntity: this.entity.dataStagingConsoleUpdateEntity });
        }
    }

    private validateGridSelectedRow(): boolean {
        let fhvarPresent: boolean = false;
        let popsPresent: boolean = false;
        this.mySelection.forEach((value, index) => {
            let detail = value as Entity;
            if (detail.sourceCode.toUpperCase().indexOf("FHVAR") > 0) {
                fhvarPresent = true;
            }
            if (detail.sourceCode.trim().toUpperCase().indexOf("POPS") > 0) {
                popsPresent = true;
            }
        });
        if (fhvarPresent && popsPresent) {
            return false;
        }
        return true;
    }

    private closeChild() {
        this.close();
    }

    public onEndDateChange(value) {
        this.searchModel.PeriodEndDate = this.globalSettings.dataStagingUserSelection.PeriodEndDate = value;
        this.localVariables.selectedPeriodEndDate = this.ConvertToStringDateFormatFullLength(this.searchModel.PeriodEndDate);
        this.searchModel.PeriodEndDayId = this.convertDateToYYYYMMDDFormat(this.searchModel.PeriodEndDate);
    }

    public onEndDateClear() {
        this.searchModel.PeriodEndDate = this.localVariables.selectedPeriodEndDate = this.globalSettings.dataStagingUserSelection.PeriodEndDate = this.searchModel.PeriodEndDayId = undefined;
    }

    ErrprReprocessGridModel = [{ field: 'errorReprocessIndicator', title: 'Reprocess', width: 100, filterable: true, media: 'md' },
    { field: 'sourceCode', title: 'Source', width: 100, filterable: true, },
    { field: 'scheduleId', title: 'Schedule Id', width: 120, filterable: true, format: '{0:d}', filter: 'numeric', media: 'md' },
    { field: 'sourceScheduleId', title: 'Source Schedule Id', width: 120, filterable: true, format: '{0:d}', filter: 'numeric', media: 'md' },
    { field: 'loadDate', title: 'Load Date', width: 120, filterable: true, filter: "date", format: "{0:MM/dd/yyyy HH:mm:ss}", media: 'md' },
    { field: 'currentStatus', title: 'Source Status', width: 100, filterable: true, media: 'md' },
    { field: 'requestStatus', title: 'Request Status', width: 100, filterable: true, media: 'md' },
    { field: 'requestId', title: 'Request Id', width: 100, filterable: true, format: '{0:n}', filter: 'numeric', media: 'md' },
    { field: 'displayScheduleId', title: 'Display Schedule Id', width: 100, filterable: true, format: '{0:d}', filter: 'numeric', media: 'md' },
    { field: 'displaySourceScheduleID', title: 'Display Source Schedule Id', width: 100, filterable: true, format: '{0:n}', filter: 'numeric', media: 'md' }]

    SuspendAcceptGridModel = [{ field: 'sourceCode', title: 'Source', width: 100, filterable: true, },
    { field: 'loadDate', title: 'Load Date', width: 120, filterable: true, filter: "date", format: "{0:MM/dd/yyyy HH:mm:ss}", media: 'md', },
    { field: 'productTitle', title: 'Product', width: 100, filterable: true, media: 'md', },
    { field: 'productId', title: 'Product Id', width: 100, filterable: true, format: '{0:d}', filter: 'numeric', media: 'md', },
    { field: 'currentStatus', title: 'Source Status', width: 100, filterable: true, media: 'md', },
    { field: 'requestStatus', title: 'Request Status', width: 100, filterable: true, media: 'md', },
    { field: 'displayScheduleId', title: 'Schedule Id', width: 100, filterable: true, format: '{0:d}', filter: 'numeric', media: 'md', },
    { field: 'tempdsAmount', title: 'Temp DS Amount', width: 100, filterable: true, format: "{0:n2}", filter: 'numeric', alignment: 'text-right', media: 'md', },
    { field: 'errorAmount', title: 'Error Amount', width: 100, filterable: true, format: '{0:n2}', filter: 'numeric', alignment: 'text-right', media: 'md', },
    { field: 'validRecordCount', title: 'Valid Record Count', width: 100, filterable: true, format: '{0:n}', filter: 'numeric', alignment: 'text-right', media: 'md', },
    { field: 'errorRecordCount', title: 'Error Record Count', width: 100, filterable: true, format: '{0:n}', filter: 'numeric', alignment: 'text-right', media: 'md', }];

    RollForwardGridModel = [{ field: 'sourceCode', title: 'Source', width: 100, filterable: true, },
    { field: 'loadDate', title: 'Load Date', width: 120, filterable: true, filter: "date", format: "{0:MM/dd/yyyy HH:mm:ss}", media: 'md' },
    { field: 'productId', title: 'Product Id', width: 120, filterable: true, format: '{0:d}', filter: 'numeric', media: 'md' },
    { field: 'productTitle', title: 'Product', width: 120, filterable: true, media: 'md' },
    { field: 'currentStatus', title: 'Source Status', width: 100, filterable: true, media: 'md' },
    { field: 'requestStatus', title: 'Request Status', width: 100, filterable: true, media: 'md' },
    { field: 'requestId', title: 'Request Id', width: 100, filterable: true, format: '{0:d}', filter: 'numeric', media: 'md' }];

    SumGridModel = [{ field: 'sourceCode', title: 'Source', width: 100, filterable: true },
    { field: 'scheduleId', title: 'Schedule Id', width: 120, filterable: true, format: '{0:n}', filter: 'numeric', media: 'md' },
    { field: 'sourceScheduleId', title: 'Source Schedule Id', width: 120, filterable: true, format: '{0:n}', filter: 'numeric', media: 'md' },
    { field: 'loadDate', title: 'Load Date', width: 120, filterable: true, filter: "date", format: "{0:MM/dd/yyyy HH:mm:ss}", media: 'md' },
    { field: 'currentStatus', title: 'Source Status', width: 100, filterable: true, media: 'md' },
    { field: 'requestStatus', title: 'Request Status', width: 100, filterable: true, media: 'md' },
    { field: 'requestId', title: 'Request Id', width: 100, filterable: true, format: '{0:n}', filter: 'numeric', media: 'md' }];

    ReSumGridModel = [{ field: 'sourceCode', title: 'Source', width: 100, filterable: true },
    { field: 'scheduleId', title: 'Schedule Id', width: 120, filterable: true, format: '{0:d}', filter: 'numeric', media: 'md' },
    { field: 'sourceScheduleId', title: 'Source Schedule Id', width: 120, filterable: true, format: '{0:d}', filter: 'numeric', media: 'md' },
    { field: 'sumDate', title: 'Last Sum Date', width: 120, filterable: true, filter: "date", format: "{0:MM/dd/yyyy HH:mm:ss}", media: 'md' },
    { field: 'currentStatus', title: 'Source Status', width: 100, filterable: true, media: 'md' },
    { field: 'requestStatus', title: 'Request Status', width: 100, filterable: true, media: 'md' },
    { field: 'requestId', title: 'Request Id', width: 100, filterable: true, format: '{0:d}', filter: 'numeric', media: 'md' },
    { field: 'runRevenueMatrix', title: 'Run Revenue Matrix', width: 100, filterable: true, template: '<input type="checkbox" [checked] = "dataItem.runRevenueMatrix" disabled />' }];

    FinalizeGridModel = [{ field: 'finalizeIndicator', title: 'finalizeIndicator', width: 0, filterable: true },
    { field: 'sourceCode', title: 'Source', width: 100, filterable: true },
    { field: 'scheduleId', title: 'Schedule Id', width: 120, filterable: true, format: '{0:d}', filter: 'numeric', media: 'md' },
    { field: 'sourceScheduleId', title: 'Source Schedule Id', width: 120, filterable: true, format: '{0:d}', filter: 'numeric', media: 'md' },
    { field: 'loadDate', title: 'Load Date', width: 120, filterable: true, filter: "date", format: "{0:MM/dd/yyyy HH:mm:ss}", media: 'md' },
    { field: 'currentStatus', title: 'Source Status', width: 100, filterable: true },
    { field: 'requestStatus', title: 'Request Status', width: 100, filterable: true, media: 'md' },
    { field: 'requestId', title: 'Request Id', width: 100, filterable: true, format: '{0:d}', filter: 'numeric', media: 'md' }];

    FullBackoutGridModel = [{ field: 'unloadIndicator', title: 'unloadIndicator', width: 0, filterable: true },
    { field: 'sourceCode', title: 'Source', width: 100, filterable: true },
    { field: 'loadDate', title: 'Load Date', width: 120, filterable: true, filter: "date", format: "{0:MM/dd/yyyy HH:mm:ss}", media: 'md' },
    { field: 'productId', title: 'Product Id', width: 120, filterable: true, format: '{0:d}', filter: 'numeric', media: 'md' },
    { field: 'productTitle', title: 'Product', width: 120, filterable: true, media: 'md' },
    { field: 'currentStatus', title: 'Source Status', width: 100, filterable: true, media: 'md' },
    { field: 'requestStatus', title: 'Request Status', width: 100, filterable: true, media: 'md' },
    { field: 'requestId', title: 'Request Id', width: 100, filterable: true, format: '{0:d}', filter: 'numeric', media: 'md' }];

    ClosePeriodGridModel = [{ field: 'sourceCode', title: 'Source', width: 100, filterable: true },
    { field: 'runDate', title: 'Summed Date', width: 100, filterable: true, filter: "date", format: "{0:MM/dd/yyyy HH:mm:ss}", media: 'md' },
    { field: 'summedAmount', title: 'Summed Amount', width: 100, filterable: true, format: '{0:n}', filter: 'numeric', media: 'md' },
    { field: 'requiredForPeriodClose', title: 'Required For Period Close', width: 100, filterable: true, template: '<input type="checkbox" [checked] = "dataItem.requiredForPeriodClose" disabled />' }];

    CalculateGridModel = [{ field: 'unloadIndicator', title: 'unloadIndicator', width: 0, filterable: true },
    { field: 'sourceCode', title: 'Source', width: 100, filterable: true },
    { field: 'scheduleId', title: 'Schedule Id', width: 120, filterable: true, format: '{0:d}', filter: 'numeric', media: 'md' },
    { field: 'sourceScheduleId', title: 'Source Schedule Id', width: 120, filterable: true, format: '{0:d}', filter: 'numeric', media: 'md' },
    { field: 'loadDate', title: 'Load Date', width: 120, filterable: true, filter: "date", format: "{0:MM/dd/yyyy HH:mm:ss}", media: 'md' },
    { field: 'currentStatus', title: 'Source Status', width: 100, filterable: true, media: 'md' },
    { field: 'requestStatus', title: 'Request Status', width: 100, filterable: true, media: 'md' },
    { field: 'requestId', title: 'Request Id', width: 100, filterable: true, format: '{0:d}', filter: 'numeric', media: 'md' }]

    ConvertCurrencyGridModel = [{ field: 'convertIndicator', title: 'unloadIndicator', width: 0, filterable: true },
    { field: 'sourceCode', title: 'Source', width: 100, filterable: true },
    { field: 'scheduleId', title: 'Schedule Id', width: 120, filterable: true, format: '{0:d}', filter: 'numeric', media: 'md' },
    { field: 'sourceScheduleId', title: 'Source Schedule Id', width: 120, filterable: true, format: '{0:d}', filter: 'numeric', media: 'md' },
    { field: 'convertDate', title: 'Last Convert Date', width: 120, filterable: true, filter: "date", format: "{0:MM/dd/yyyy HH:mm:ss}", media: 'md' },
    { field: 'currentStatus', title: 'Source Status', width: 100, filterable: true, media: 'md' },
    { field: 'requestStatus', title: 'Request Status', width: 100, filterable: true, media: 'md' },
    { field: 'requestId', title: 'Request Id', width: 100, filterable: true, format: '{0:d}', filter: 'numeric', media: 'md' }]

    CustomGridModel = [{ field: 'errorDescription', title: 'Error Description', width: 300, filterable: true }]
}

class SearchContext {
    PeriodEndDate: Date;
    ActionTaskId: number;
    ProcessModeId: boolean = true;
    SourceTypeCode: number = DatastagingConsoleConstant.AutomaticSource;
}

class DataStagingConsoleBase {
    sourceCode: string;
}

class Entity extends DataStagingConsoleBase {
    loadIndicator: string;
    scheduleId: number;
    sourceScheduleId: number;
    dayId: number;
    requestStatus: string;
    requestId: number;
    runRevenueMatrix: number;
    convertDate: Date;
    loadDate: Date;
    productId: number;
    productTitle: string;
    sumDate: Date;
    dataStagingConsoleUpdateEntity: DataStagingConsoleUpdateEntity
    dataStagingRequestStatusErrorEntity: ErrorEntity
}

class DataStagingConsoleClosePeriodEntity extends DataStagingConsoleBase {
    RunDate: Date;
    requiredForPeriodClose: number;
    PeriodEndDayId: number;
}

class DataStagingConsoleUpdateEntity {
    periodEndDayId: number;
    actionTaskId: number;
    processMode: number;
    detailRowString: string;
    rollForwardDayId: number;
}

class DataStagingConsoleClosePeriodUpdateEntity {
    PeriodEndDayId: number;
}

class DataStagingConsoleCheckDependencyEntity extends DataStagingConsoleBase {
    definitionSourceCode: string;
}

class DataStagingConsoleRollForwardDetailEntity {
    fromPeriodEndDate: string;
    nextMonthDayId: number;
    nextMonthEndDate: string;
    nextQuaterDayId: number;
    nextQuaterEndDate: string;
    disableQuarterEndIndicator: string;
    dayId: number;
}

class LocalVariables {
    selectedActionData: string;
    selectAll: number;
    sourceTypeCode: number;
    showSelectAllCheckBox: boolean = true;
    selectedPeriodEndDate: string;
    isAutomaticSourceDisabled: boolean = false;
    isManualSourceDisabled: boolean = false;
    isCalculatedSourceDisabled: boolean = false;
    isUsageSourceDisabled: boolean = false;
    isProcessModeIdDisabled: boolean = false;
    dependencyMessage: string;
    dependentSources: string;
    confirmationMessage: string;
}

const DatastagingConsoleConstant =
    {
        ManualSource: 1005,
        AutomaticSource: 1006,
        CalculatedSource: 2436,
        UsageSource: 252,
        SuspendAccept: 2247,
        RollForward: 2186,
        Finalize: 2250,
        ErrorReprocess: 2246,
        Sum: 2248,
        Unsuspend: "** not - found **",
        FullBackOut: 2251,
        ClosePeriod: 61,
        ConvertCurrency: 2771,
        ReSum: 2249,
        Calculate: 2601,
    }