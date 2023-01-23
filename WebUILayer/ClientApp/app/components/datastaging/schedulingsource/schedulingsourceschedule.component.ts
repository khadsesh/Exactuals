import { Component, NgZone, ViewContainerRef, DoCheck } from '@angular/core';
import { Router } from '@angular/router';
import { BaseComponent, ItemData } from '../../common/base.component';
import { ParisDBService, AuthenticationService, AutocompleteService } from '../../../../providers/providers.component';
import { DialogService } from '@progress/kendo-angular-dialog';
import { ToastsManager, ToastOptions } from 'ng2-toastr/ng2-toastr';
import { GlobalSettings } from '../../../config/global-settings';
import { ApiActionName, UserMessages, SystemFrequencySourceCodes, Formats } from '../../common/constants';

@Component({
    selector: 'schedulingsourceschedule',
    templateUrl: './schedulingsourceschedule.component.html',
    host: { '(window:resize)': 'onWindowResize($event)' }
})

export class SchedulingSourceScheduleComponent extends BaseComponent {

    private localVariables: LocalVariables;
    private sourceTypeData: Array<ItemData>;
    constructor(public _router: Router, public aservice: AuthenticationService, public _message: DialogService, public toastr: ToastsManager, public vcr: ViewContainerRef, public toastrOptions: ToastOptions, private zone: NgZone, private globalSettings: GlobalSettings, public service: ParisDBService, private autoservice: AutocompleteService) {
        super(_router, aservice, _message, toastr, vcr, toastrOptions, service);
        this.isLoading = true;
        this.entity = new Entity();
        this.searchModel = new SearchContext();
        this.localVariables = new LocalVariables();
        this.searchModel.displayStartDate = new Date();
        this.getSourceTypeCodeList();
    }

    private ngOnInit() {
        this.setWindowAccessId(this.globalSettings);
        this.SetSpliterHeight(window.innerHeight);
        this.gridSearch();
    }

    private ngDoCheck() {
        this.config.height = this.setGridViewHeight(50);
    }

    private gridSearch() {
        if (this.globalSettings.dataStagingUserSelection.sourceCode)
            this.getGridData({ SourceCode: this.globalSettings.dataStagingUserSelection.sourceCode, scheduleDate: this.ConvertToStringDateFormat(this.searchModel.displayStartDate) });
        else
            this.onBack();
    }

    public postLoadGridData() {
        this.GridResult.forEach((d) => {
            if (d.scheduleDate != null)
                d.scheduleDate = new Date(this.datePipe.transform(d.scheduleDate, Formats.DateFormat));
        });
    }

    private onRetrieve() {
        if (!this.validateDate(this.searchModel.startDate)) {
            if (this.searchModel.startDate == Formats.DatePlaceHolder)
                this.searchModel.startDate = null;
            else {
                this.showMessage("Invalid Start Date ");
                return;
            }
        }
        if (this.globalSettings.dataStagingUserSelection.sourceCode && this.localVariables.selectedRetrievescheduleDateAUD)
            this.getGridData({ SourceCode: this.globalSettings.dataStagingUserSelection.sourceCode, scheduleDate: this.searchModel.startDate });
    }

    public postonSelectGridRow(e) {
        this.getGridSelectedRecord({ sourceCode: this.globalSettings.dataStagingUserSelection.sourceCode, feederCode: this.globalSettings.dataStagingUserSelection.feederSystemCode, scheduleId: e.dataItem.scheduleId });
    }

    public postonDoubleClickGridRow(e) {
        this.getGridSelectedRecord({ sourceCode: this.globalSettings.dataStagingUserSelection.sourceCode, feederCode: this.globalSettings.dataStagingUserSelection.feederSystemCode, scheduleId: e.dataItem.scheduleId });
    }

    public postSelectedRecord() {
        this.localVariables.selectedscheduleDateAUD = this.ConvertToDateFormat(this.entity.dayId);
        this.localVariables.selectedSourceTypeData = this.getItemDataFromContainer(this.sourceTypeData, this.entity.sourceTypeCodeOverride);
    }

    private onClickAdd() {
        this.entity = new Entity();
        this.localVariables = new LocalVariables();
        this.onClickAddRecord();
    }

    public postclickAddRecord() { this.getSourceTypeCodeList(); }

    public postclickUpdateRecord() { this.getSourceTypeCodeList(); }

    private onClickDelete() {
        this.onClickDeleteRecord();
    }

    public postonDeleteGridRow() {
        this.gridSearch();
    }

    private onClickSave() {
        if (!this.validateDate(this.entity.scheduleDate)) {
            if (this.entity.scheduleDate == Formats.DatePlaceHolder)
                this.entity.scheduleDate = null;
            else {
                this.showMessage("Invalid Schedule Date");
                return;
            }
        }
        this.entity.sourceCode = this.globalSettings.dataStagingUserSelection.sourceCode;
        this.entity.calculateSourceCode = this.globalSettings.dataStagingUserSelection.calculateSourceCode;
        this.onClickSaveRecord(this.entity);
    }

    public postInsertUpdateGrid() {
        this.gridSearch();
    }

    private onChangeStartDate(value) {
        this.searchModel.displayStartDate = this.localVariables.selectedRetrievescheduleDateAUD = value;
        this.searchModel.startDate = this.ConvertToStringDateFormat(value);
    }

    private onClearStartDate(value) {
        this.searchModel.startDate = this.searchModel.displayStartDate = this.localVariables.selectedRetrievescheduleDateAUD = null;
    }

    private getSourceTypeCodeList() {
        this.autoservice.GetListItemData({ itemValue: SystemFrequencySourceCodes.SourceType }, ApiActionName.GetSystemFrequencySourceCodes).subscribe(result => {
            this.isLoading = false;
            this.sourceTypeData = result.json();
            if (this.entity.Flag == this.ActionFlags.Update && this.entity.noSourceIndicator) {
                this.sourceTypeData = this.sourceTypeData.filter(i => i.itemValue == this.entity.sourceTypeCodeOverride);
                this.localVariables.selectedSourceTypeData = this.getFirstItemDataFromContainer(this.sourceTypeData);

            }
        }, errData => { this.isLoading = false; });
    }

    private onSourceTypeChange(value) {
        this.entity.sourceTypeCodeOverride = value ? value : null
    }

    private onChangescheduleDateAUD(value) {
        this.localVariables.selectedscheduleDateAUD = value;
        this.entity.dayId = this.entity.scheduleDate = this.ConvertToStringDateFormat(value);
    }

    private onClearscheduleDateAUD(value) {
        this.localVariables.selectedscheduleDateAUD = this.entity.scheduleDate = null;
    }

    private onBack() {
        this.globalSettings.currentScreen.routelink = "/datastaging/datastg-scd-source";
        this.navigateToParentChildPage(this.globalSettings, this.zone);
    }

    private closeChild() {
        this.close();
        if (this.selectedRow)
            this.onSelectGridRow(this.selectedRow);
    }

    GridModel = [
        {
            field: 'scheduleDate',
            title: 'Schedule Date',
            width: 50,
            filter: "date",
            format: "{0:d}",
            filterable: true,
        },
        {
            field: 'sourceFrequency',
            title: 'Source Frequency',
            width: 50,
            filterable: true,
        },
        {
            field: 'sourceType',
            title: 'Source Type',
            width: 50,
            filterable: true,
        },
        {
            field: 'sourceTypeOverride',
            title: 'Override Source Type',
            width: 50,
            filterable: true,
        },
        {
            field: 'noColumnName',
            title: 'No Source',
            width: 50,
            filterable: true,
        },
        {
            field: 'scheduleId',
            title: 'Schedule Id',
            width: 50,
            filterable: true,
            filter: 'numeric'
        }];
}

class LocalVariables {
    selectedSourceTypeData: string;
    selectedscheduleDateAUD: Date;
    selectedRetrievescheduleDateAUD: Date;
}

class Entity {
    sourceCode: string;
    scheduleDate: string;
    sourceFrequency: string;
    sourceType: string;
    sourceTypeOverride: string;
    noColumnName: string;
    scheduleId: number;
    scheduledate: Date;
    feederCode: string;
    calculateSourceCode: string;
    noSourceIndicator: boolean;
    dayId: string;
    sourceTypeCodeOverride: number;
    sourceScheduleId: number;
    sourceCount: number;
}

class SearchContext {
    startDate: string;
    displayStartDate: Date;
}