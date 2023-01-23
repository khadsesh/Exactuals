import { Component, ViewContainerRef } from '../../angular.component';
import { Router } from '@angular/router';
import { BaseComponent, ItemDataInteger } from '../../common/base.component';
import { ParisDBService, AuthenticationService, AutocompleteService } from '../../../../providers/providers.component';
import { GlobalSettings } from '../../../config/global-settings';
import { DialogService } from "../../kendo.component";
import { ToastsManager, ToastOptions } from 'ng2-toastr/ng2-toastr';
import { ApiActionName, UserMessages, Formats } from '../../common/constants';
import { forkJoin } from 'rxjs/observable/forkJoin';

@Component({
    selector: 'stmtincomingactivefrequency',
    templateUrl: './stmtincomingactivefrequency.component.html',
    host: { '(window:resize)': 'onWindowResize($event)' }
})

export class StmtIncomingActiveFrequencyComponent extends BaseComponent {
    private frequencyCodeList: Array<ItemDataInteger>;
    private selectedMenuData: string;
    private headerResult: any;

    constructor(public _router: Router, public aservice: AuthenticationService, public _message: DialogService, public toastr: ToastsManager, public vcr: ViewContainerRef, public toastrOptions: ToastOptions, private globalSettings: GlobalSettings, public service: ParisDBService, private autoservice: AutocompleteService) {
        super(_router, aservice, _message, toastr, vcr, toastrOptions, service);
        this.isLoading = true;
        this.selectedMenuData = "Active Frequency";
        this.entity = new Entity();
        this.searchModel = [];
    }

    ngOnInit() {
        this.SetSpliterHeight(window.innerHeight);
        this.windowCurrentHeight = window.innerHeight;
        this.overrideActualAccessControl(true, false, true);
        this.setWindowAccessId(this.globalSettings);
        this.searchModel.contractId = JSON.parse(localStorage.getItem("stmtIncomingGroupMetadata")).contractId;
        this.getHeader();
        this.getStmtFrequency();
    }

    private getHeader() {
        this.isLoading = true;
        this.service.SearchDataForDetail(this.searchModel, "StmtIncomingGroup").subscribe(result => {
            if (result.json().message.status)
                this.headerResult = result.json().entity;
            else
                this.showMessage(result.json().message.lastUserMessage, UserMessages.showMessageTitle, result.json().message.userMessages);
            this.isLoading = false;
        },
            function (error) { this.isLoading = false; });
    }

    private getStmtFrequency() {
        forkJoin([
            this.autoservice.GetListItemData({ ItemData: 'PART_FREQ', itemValue: '1' }, ApiActionName.GetMarketSystemCodeDescriptionList),
            this.service.SearchData(this.searchModel, this.controllerName)
        ]).subscribe(results => {
            this.frequencyCodeList = results[0].json();
            this.bindGrid(results[1].json());
            this.isLoading = false;
        }, errData => { this.isLoading = false });
    }

    ngDoCheck() {
        this.config.height = this.setGridViewHeight(50);
    }

    public postonSelectGridRow(e) {
        this.postGridRowClick(e);
    }

    public postonDoubleClickGridRow(e) {
        this.postGridRowClick(e);
    }

    private postGridRowClick(e) {
        this.entity.contractId = this.searchModel.contractId;
        this.getGridSelectedRecord(this.entity);
    }

    public postSelectedRecord() {
        this.entity.selectedFrequencyCodeData = this.getItemData(this.frequencyCodeList, this.entity.stmtFrequencyCode);
        this.entity.selectedPeriodEndDate = this.ConvertToDateFormat(this.entity.periodEndDate);
        this.entity.dayId = this.convertDateToYYYYMMDDFormat(this.entity.selectedPeriodEndDate);
        this.entity.stmtFrequencyOld = this.entity.stmtFrequencyCode;
        this.entity.contractId = this.searchModel.contractId;
    }

    private onFrequencyCodeChange(value) {
        this.entity.stmtFrequencyCode = value ? value : null;
        this.entity.selectedFrequencyCodeData = this.getItemData(this.frequencyCodeList, value, null);
    }

    private onPeriodEndDateChange(value) {
        value = this.setLastDayOfMonth(value);
        this.entity.selectedPeriodEndDate = value;
        this.entity.periodEndDate = this.ConvertToStringDateFormatFullLength(value);
    }

    private onClearPeriodEndDate() {
        this.entity.periodEndDate = this.entity.selectedPeriodEndDate = this.entity.dayId = null;
    }

    private onClickSave() {
        this.entity.dayId = this.convertDateToYYYYMMDDFormat(this.entity.selectedPeriodEndDate);
        this.isLoading = true;
        this.service.GetData({ IsValidDate: this.entity.dayId }, "SharedServices", "GetDateValidationResult").subscribe(result => {
            if (result.json().entity)
                this.onClickSaveRecord(this.entity);
            else
                this.showMessage("Please enter a valid Period End Date").subscribe(result => {
                    this.setFocusAfterValidation("periodEndDate");
                });
            this.isLoading = false;
        }, errData => { this.isLoading = false; });
    }

    private onClickCancel() {
        this.close();
        if (this.selectedRow)
            this.onSelectGridRow(this.selectedRow);
    }

    public postInsertUpdateGrid() {
        this.selectedRow = null;
        this.mode = null;
        this.getGridData(this.searchModel);
    }

    public processGridResultBeforeLoadData() {
        this.GridResult.forEach((d) => {
            if (d.periodEndDate != null)
                d.periodEndDate = new Date(this.datePipe.transform(d.periodEndDate, Formats.DateFormat));
        });
    }

    GridModel = [{ field: 'dayId', title: 'Day Id', width: 20, filterable: true, hidden: true },
    { field: 'stmtFrequency', title: 'Frequency', width: 20, filterable: true, hidden: true },
    { field: 'frequencyDesc', title: 'Frequency', width: 100, filterable: true },
    { field: 'periodEndDate', title: 'Period End Date', width: 100, filterable: true, format: "{0:MM/dd/yyyy}", filter: 'date' }];
}

class Entity {
    frequencyCode: string = null;
    stmtFrequencyOld: string = null
    selectedFrequencyCodeData: string;
    periodEndDate: string = null;
    selectedPeriodEndDate: Date = null;
    dayId: string = null;
    nbrOfPeriods: number = null;
    contractId: number = null;
}