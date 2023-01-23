import { Component, ViewContainerRef, Renderer } from '@angular/core';
import { Router } from '@angular/router';
import { BaseComponent, ItemData } from '../../common/base.component';
import { ParisDBService, AuthenticationService, AutocompleteService } from '../../../../providers/providers.component';
import { DialogService } from '@progress/kendo-angular-dialog';
import { ToastsManager, ToastOptions } from 'ng2-toastr/ng2-toastr';
import { GlobalSettings } from '../../../config/global-settings';
import { ToasterType, UserMessages, ApiActionName, Formats, ErrorEntity } from '../../common/constants';
import { GridDataResult, DataStateChangeEvent } from "@progress/kendo-angular-grid";
import { State, process } from "@progress/kendo-data-query";

@Component({
    selector: 'datastagingrequeststatus',
    templateUrl: './datastagingrequeststatus.component.html',    
    host: { '(window:resize)': 'onWindowResize($event)' }
})

export class DataStagingRequestStatusComponent extends BaseComponent {
    private localvariables: LocalVariables;
    private requestedByTypeData: Array<ItemData>;
    private sourceTypeData: Array<ItemData>;
    private actionTypeData: Array<ItemData>;
    private requestStatusTypeData: Array<ItemData>;
    private customGridData: GridDataResult;
    private customeGridResult: any[];
    private stateCustomGrid: State = { skip: this.state.skip, take: this.state.take };
    private customConfig = this.cloneGridConfig();
    private isOpenedErrorList: boolean = false;

    constructor(public _router: Router, public aservice: AuthenticationService, public _message: DialogService, public toastr: ToastsManager, public vcr: ViewContainerRef, public toastrOptions: ToastOptions, private globalSettings: GlobalSettings, public service: ParisDBService, private autoservice: AutocompleteService, private renderer: Renderer) {
        super(_router, aservice, _message, toastr, vcr, toastrOptions, service);
        this.isLoading = true;
        this.resetContainers();
        this.fillAutoComplete();
        this.onRequestDateChange(new Date());
    }

    ngOnInit() {
        this.overrideActualAccessControl(true, true, true);
        this.setWindowAccessId(this.globalSettings);
        this.SetSpliterHeight(window.innerHeight);
        this.windowCurrentHeight = window.innerHeight;
        this.customConfig.height = 300;
        if (this.globalSettings.dataStagingUserSelection.PeriodEndDate) {
            this.searchModel.PeriodEndDate = this.globalSettings.dataStagingUserSelection.PeriodEndDate;
            this.searchModel.FormatedPeriodEndDate = this.ConvertToStringDateFormat(this.searchModel.PeriodEndDate);
            this.searchModel.PeriodEndDayId = this.convertDateToYYYYMMDDFormat(this.searchModel.PeriodEndDate);
        }
    }

    ngDoCheck() {
        this.config.height = this.setGridViewHeight(50);
    }

    ngOnDestroy() {
        this.globalSettings.isSearchReset = false;
    }

    private resetContainers() {
        this.searchModel = new SearchContext();
        this.entity = new Entity();
        this.localvariables = new LocalVariables();
    }

    private fillAutoComplete() {
        this.getRequestedByTypeList();
        this.getSourceTypeList();
        this.getActionTypeList();
        this.getRequestStatusTypeList();
    }

    private getRequestedByTypeList() {
        this.autoservice.GetListItemData({}, ApiActionName.GetDataStagingConsoleUserList).subscribe(result => {
            this.requestedByTypeData = result.json();
            this.localvariables.selectedRequestedByData = this.getFirstItemDataFromContainer(this.requestedByTypeData)
            this.searchModel.RequestedBy = null;
        }, errData => { this.isLoading = false });
    }

    private getSourceTypeList() {
        this.autoservice.GetListItemData({ ItemValue: DSRequestStatusConstant.SourceCodeIndicator, ItemData: DSRequestStatusConstant.SourceCodeIndicator }, ApiActionName.GetDataStagingSourceCodesTypeList).subscribe(result => {
            this.sourceTypeData = result.json();
            this.localvariables.selectedSourceData = this.getFirstItemDataFromContainer(this.sourceTypeData);
            this.searchModel.SourceCodeId = null;
        }, errData => { this.isLoading = false });
    }

    private getActionTypeList() {
        this.autoservice.GetListItemData({ sortOrder: '1' }, ApiActionName.GetDataStagingConsoleActionList).subscribe(result => {
            this.actionTypeData = result.json();
            this.localvariables.selectedActionData = this.getFirstItemDataFromContainer(this.actionTypeData);
            this.searchModel.ActionTaskId = null;
        }, errData => { this.isLoading = false });
    }

    private getRequestStatusTypeList() {
        this.isLoading = true;
        this.autoservice.GetListItemData({}, ApiActionName.GetDataStagingConsoleRequestStatusList).subscribe(result => {
            this.isLoading = false;
            this.requestStatusTypeData = result.json();
            this.localvariables.selectedRequestStatusData = this.getFirstItemDataFromContainer(this.requestStatusTypeData);
            this.searchModel.RequestStatusId = null;
        }, errData => { this.isLoading = false });
    }

    private updateProcessMode() {
        this.isLoading = true;
        this.service.GetData({ requestId: this.localvariables.requestId }, this.controllerName, ApiActionName.DataStagingUpdateProcessMode).subscribe(result => {
            this.isLoading = false;
            this.message = result.json();
            if (this.message.status) {
                this.showToastrMessage(this.message.lastUserMessage, '', ToasterType.Success);
                this.gridSearch();
            }
            else
                this.showMessage(this.message.lastUserMessage, UserMessages.showMessageTitle, this.message.userMessages);
        },
            errData => { this.isLoading = false; });
    }

    private updateRequestStatus() {
        this.isLoading = true;
        this.service.GetData({ requestId: this.localvariables.requestId }, this.controllerName, ApiActionName.DataStagingUpdateRequestStatus).subscribe(result => {
            this.isLoading = false;
            this.message = result.json();
            if (this.message.status) {
                this.showToastrMessage(this.message.lastUserMessage, '', ToasterType.Success);
                this.gridSearch();
            }
            else
                this.showMessage(this.message.lastUserMessage, UserMessages.showMessageTitle, this.message.userMessages);
        },
            errData => { this.isLoading = false; });
    }

    private onPeriodEndDateChange(value) {
        this.searchModel.PeriodEndDate = this.globalSettings.dataStagingUserSelection.PeriodEndDate = value;
        this.searchModel.FormatedPeriodEndDate = this.ConvertToStringDateFormat(value);
        if (value)
            this.searchModel.PeriodEndDayId = this.convertDateToYYYYMMDDFormat(value);
    }

    private onPeriodEndDateClear() {
        this.searchModel.PeriodEndDate = this.searchModel.FormatedPeriodEndDate = this.searchModel.PeriodEndDayId = this.globalSettings.dataStagingUserSelection.PeriodEndDate = undefined;
    }

    private onRequestDateChange(value) {
        this.searchModel.RequestDate = value;
        this.searchModel.FormatedRequestDate = this.ConvertToStringDateFormat(value);
        if (value)
            this.searchModel.RequestedDayId = this.convertDateToYYYYMMDDFormat(value);
    }

    private onRequestDateClear() {
        this.searchModel.RequestDate = this.searchModel.FormatedRequestDate = this.searchModel.RequestedDayId = undefined;
    }

    private onRequestedByTypeChange(value) {
        this.searchModel.RequestedBy = value;
        this.localvariables.selectedRequestedByData = this.searchModel.RequestedBy == null ? DSRequestStatusConstant.ALL : this.getItemDataFromContainer(this.requestedByTypeData, this.searchModel.RequestedBy);
    }

    private onSourceTypeChange(value) {
        this.searchModel.SourceCodeId = value;
        this.localvariables.selectedSourceData = this.searchModel.SourceCodeId == null ? DSRequestStatusConstant.ALL : this.getItemDataFromContainer(this.sourceTypeData, this.searchModel.SourceCodeId);
    }

    private onActionTypeChange(value) {
        this.searchModel.ActionTaskId = value;
        this.localvariables.selectedActionData = this.searchModel.ActionTaskId == null ? DSRequestStatusConstant.ALL : this.getItemDataFromContainer(this.actionTypeData, this.searchModel.ActionTaskId);
    }

    private onRequestStatusChange(value) {
        this.searchModel.RequestStatusId = value;
        this.localvariables.selectedRequestStatusData = this.searchModel.RequestStatusId == null ? DSRequestStatusConstant.ALL : this.getItemDataFromContainer(this.requestStatusTypeData, this.searchModel.RequestStatusId);
    }

    private gridSearch() {
        this.entity = new Entity();
        this.localvariables.currentStatus = null;
        this.localvariables.requestId = null;
        this.localvariables.currentAction = null;
        this.getGridData(this.searchModel);
    }

    private toggleAdvanceSearch() {
        this.SetSpliterHeight(this.windowCurrentHeight);
        this.globalSettings.isSearchReset = false;
    }

    private onClickSearch() {
        if (!this.validateDate(this.searchModel.FormatedRequestDate)) {
            if (this.searchModel.FormatedRequestDate == Formats.DatePlaceHolder)
                this.searchModel.FormatedRequestDate = null;
            else {
                this.showMessage("Invalid Requested Date");
                return;
            }
        }
        this.mode = null;
        this.gridSearch();
    }

    public processGridResultBeforeLoadData() {
        this.GridResult.forEach((d) => {
            if (d.beginDate != null)
                d.beginDate = new Date(this.datePipe.transform(d.beginDate, Formats.DateTimeFormat));
            if (d.endDate != null)
                d.endDate = new Date(this.datePipe.transform(d.endDate, Formats.DateTimeFormat));
            if (d.revisedDate != null)
                d.revisedDate = new Date(this.datePipe.transform(d.revisedDate, Formats.DateTimeFormat));
            if (d.createdDate != null)
                d.createdDate = new Date(this.datePipe.transform(d.createdDate, Formats.DateTimeFormat));
        });
    }

    private onClickReset() {
        this.onClickResetSearch(this.globalSettings, this.renderer);
        this.resetContainers();
    }

    private onClickChangeMode() {
        if (this.localvariables && this.localvariables.currentStatus && this.localvariables.currentStatus == DSRequestStatusConstant.ReadyRequest)
            this.updateProcessMode();
        else
            this.showMessage(DSRequestStatusConstant.DSChangeModeError);
    }

    private onClickViewErrors() {
        if (this.localvariables && this.localvariables.currentStatus && (this.localvariables.currentStatus == DSRequestStatusConstant.CompleteWithError || this.localvariables.currentStatus == DSRequestStatusConstant.ValidatedWithError)) {
            this.isOpenedErrorList = true;
            this.getGridSelectedRecord({ requestId: this.localvariables.requestId });
        }
        else
            this.showMessage(UserMessages.DSViewErrorValidationMsg);
    }

    private closeSearch() {
        this.isOpenedErrorList = false;
    }

    private customLoadData() {
        this.customGridData = { data: this.customeGridResult, total: this.customeGridResult.length };
    }

    private resetFilterCustomGrid() {
        this.stateCustomGrid.filter = undefined;
        this.customGridData = { data: this.customeGridResult, total: this.customeGridResult.length };
    }

    private dataStateChangeCustomGrid(state: DataStateChangeEvent): void {
        this.stateCustomGrid = state;
        this.customGridData = process(this.customeGridResult, this.stateCustomGrid);
    }

    private onClickChangeStatus() {
        var isChangeValid: boolean = true;

        console.log(this.localvariables.currentAction);//Remove this

        if (this.localvariables && this.localvariables.currentStatus && this.localvariables.currentAction) {
            if (this.localvariables.currentAction != DSRequestStatusConstant.RevenueMatrixCode) {
                if (this.localvariables.currentStatus == DSRequestStatusConstant.InProcess) {
                    isChangeValid = false;
                    this.showConfirmation(UserMessages.DSChangeStatusConfirm).subscribe(result => {
                        this.confirmResult = result;
                        isChangeValid = this.confirmResult.value;
                        if (this.confirmResult.value) {
                            this.updateRequestStatus();
                        }
                    })
                }
                else
                    this.showMessage(DSRequestStatusConstant.DSChangeStatusError);
            }
            else if (this.localvariables.currentAction == DSRequestStatusConstant.RevenueMatrixCode) {
                if (this.localvariables.currentStatus == DSRequestStatusConstant.ValidatedWithError) {
                    isChangeValid = false;
                    this.showConfirmation(UserMessages.DSRevenueMatrixChangeStatusConfirm).subscribe(result => {
                        this.confirmResult = result;
                        isChangeValid = this.confirmResult.value;
                        if (this.confirmResult.value) {
                            this.updateRequestStatus();
                        }
                    })
                }
                else
                    this.showMessage(DSRequestStatusConstant.DSRevenueMatrixChangeStatusError);
            }
        }
    }

    public postSelectedRecord() {
        this.customeGridResult = this.entity.dataStagingRequestStatusErrorEntity.lstErrorDesc;
        this.customLoadData();
    }

    private onSelectrow(e) {
        this.localvariables.currentStatus = e.dataItem.currentStatus;
        this.localvariables.requestId = e.dataItem.requestId;
        this.localvariables.currentAction = e.dataItem.actionTask;
    }

    private closeChild() {
        this.close();
    }

    private collapseAdvanceSearch() {
        this.togglePanel.showAdvancedSearch = (this.searchModel.ActionTaskId || this.searchModel.RequestedDayId || this.searchModel.RequestStatusId);
        setTimeout(() => {
            this.SetSpliterHeight(window.innerHeight);
        });
    }

    GridModel = [
        {
            field: 'requestId',
            title: 'Request Id',
            width: 100,
            filterable: true,
            format: '{0:d}',
            filter: 'numeric',
        },
        {
            field: 'sourceCode',
            title: 'Source',
            width: 120,
            filterable: true,
        },
        {
            field: 'productTitle',
            title: 'Product',
            width: 100,
            filterable: true,
        },
        {
            field: 'actionTask',
            title: 'Action',
            width: 100,
            filterable: true,
        },
        {
            field: 'processMode',
            title: 'Mode',
            width: 80,
            filterable: true,
        },
        {
            field: 'currentStatus',
            title: 'Current Status',
            width: 100,
            filterable: true,
        },
        {
            field: 'beginDate',
            title: 'Start Date',
            width: 100,
            filterable: true,
            filter: "date",
            format: "{0:MM/dd/yyyy HH:mm:ss}",
        },
        {
            field: 'endDate',
            title: 'End Date',
            width: 100,
            filterable: true,
            filter: "date",
            format: "{0:MM/dd/yyyy HH:mm:ss}",
        },
        {
            field: 'createdby',
            title: 'Request By',
            width: 100,
            filterable: true,
        },
        {
            field: 'createdDate',
            title: 'Request Date',
            width: 100,
            filterable: true,
            filter: "date",
            format: "{0:MM/dd/yyyy HH:mm:ss}",
        },
        {
            field: 'revisedBy',
            title: 'Revised By',
            width: 100,
            filterable: true,
        },
        {
            field: 'revisedDate',
            title: 'Revised Date',
            width: 100,
            filterable: true,
            filter: "date",
            format: "{0:MM/dd/yyyy HH:mm:ss}",
        }
    ];

    CustomGridModel = [
        {
            field: 'errorDescription',
            title: 'Error Description',
            width: 300,
            filterable: true,
        },
    ]
}

class SearchContext {
    PeriodEndDate: Date;
    FormatedPeriodEndDate: string;
    RequestDate: Date;
    FormatedRequestDate: string;
    RequestedBy: string;
    PeriodEndDayId: number;
    ActionTaskId: number;
    RequestedDayId: number;
    RequestStatusId: number;
    SourceCodeId: number;
    ProcessModeId: boolean = true;
}

class Entity {

}

class LocalVariables {
    selectedRequestedByData: string = DSRequestStatusConstant.ALL;
    selectedSourceData: string = DSRequestStatusConstant.ALL;
    selectedActionData: string = DSRequestStatusConstant.ALL;
    selectedRequestStatusData: string = DSRequestStatusConstant.ALL;
    requestId: number;
    currentStatus: string;
    currentAction: string;
    dataStagingRequestStatusErrorEntity: ErrorEntity;
}

const DSRequestStatusConstant = {
    SourceCodeIndicator: 9,
    SourceCodeFinancialIndicator: 1,
    ReadyRequest: "READY",
    CompleteWithError: "COMPLETE W/ ERRORS",
    ValidatedWithError: "VALIDATED W/ ERRORS",
    InProcess: "IN PROCESS",
    ALL: "ALL",
    DSChangeModeError: "To Change Process Mode: Please select a Source with Request Status in 'Ready'.",
    DSChangeStatusError: "To Change Status: Please select a Source with Request Status 'In Process'",
    RevenueMatrixCode: 'RES_REV_MATRIX',
    DSRevenueMatrixChangeStatusError: "To Change Status: Please select a revenue matrix record with Request Status 'VALIDATED W/ ERRORS'",
}