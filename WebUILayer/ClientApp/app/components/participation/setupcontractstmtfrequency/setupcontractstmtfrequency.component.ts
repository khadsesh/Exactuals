import { Component, ViewContainerRef, ViewChild, NgZone } from '../../angular.component';
import { Router } from '@angular/router';
import { BaseComponent, ItemDataInteger } from '../../common/base.component';
import { ParisDBService, AuthenticationService, AutocompleteService } from '../../../../providers/providers.component';
import { GlobalSettings } from '../../../config/global-settings';
import { DialogService } from "../../kendo.component";
import { ToastsManager, ToastOptions } from 'ng2-toastr/ng2-toastr';
import { ToasterType, ApiActionName, Formats } from '../../common/constants';


@Component({
    selector: 'setupcontractstmtfrequency',
    templateUrl: './setupcontractstmtfrequency.component.html',
    host: { '(window:resize)': 'onWindowResize($event)' }
})

export class SetupContractStmtFrequencyComponent extends BaseComponent {
    private frequencyCode: Array<ItemDataInteger>;
    private myIndex: number;
    private headerData: any;

    constructor(public _router: Router, public aservice: AuthenticationService, public _message: DialogService, public toastr: ToastsManager, public vcr: ViewContainerRef, public toastrOptions: ToastOptions, private globalSettings: GlobalSettings, public service: ParisDBService, private autoservice: AutocompleteService, private zone: NgZone) {
        super(_router, aservice, _message, toastr, vcr, toastrOptions, service);
        this.isLoading = true;
        this.selectedMenuValue = '/participation/setup-contract-stmt-frequency';
        this.getFrequencyCode();
    }

    ngOnInit() {
        this.SetSpliterHeight(window.innerHeight);
        this.windowCurrentHeight = window.innerHeight;
        this.overrideActualAccessControl(true, false, true);
        this.setWindowAccessId(this.globalSettings);
        if (localStorage.getItem("selectedContractGroup")) {
            this.searchModel = JSON.parse(localStorage.getItem("selectedContractGroup"));
            this.service.GetData({ "contractId": this.searchModel.contractId, "cGFlag": 'C' }, "SharedServices", "GetCotractGroupHeader").subscribe(result => {
                if (result.json().message.status) {
                    this.headerData = result.json().entity;
                    this.getStmtFrequency();
                }
            }, errData => { this.isLoading = false });
        }
        else {
            this.showMessage('Please select a Contract Group');
            this.isLoading = false;
        }
    }

    ngDoCheck() {
        this.SetSpliterHeight(window.innerHeight - this.naturalSrce);
        this.windowCurrentHeight = window.innerHeight;
        this.config.height = this.setGridViewHeight(50);
    }

    private getNaturalSourceHeight(e) {
        this.naturalSrce = e;
    }

    private getStmtFrequency() {
        this.getGridData({ "contractId": this.searchModel.contractId, "indicator": 'C' });
    }

    private getFrequencyCode() {
        this.autoservice.GetListItemData({ ItemData: 'PART_FREQ', itemValue: '1' }, ApiActionName.GetSystemCodesList).subscribe(result => {
            this.frequencyCode = result.json();
            this.isLoading = false;
        }, errData => { this.isLoading = false; });
    }

    public postonSelectGridRow(e) {
        this.postGridRowClick(e);
    }

    public postonDoubleClickGridRow(e) {
        this.postGridRowClick(e);
    }

    private postGridRowClick(e) {
        this.entity.contractId = this.searchModel.contractId;
        this.entity.indicator = 'C';
        this.myIndex = this.entity.myIndex;
        this.searchModel.beginIndicator = e.dataItem.beginIndicator;
        this.getGridSelectedRecord(this.entity);
    }

    public postSelectedRecord() {
        this.entity.groupid = this.searchModel.groupId
        this.entity.contractId = this.searchModel.contractId;
        this.entity.indicator = 'C';
        this.entity.myIndex = this.myIndex;
        this.entity.frequencyCodeData = this.getItemData(this.frequencyCode, this.entity.stmtfrequencyCode);
        this.entity.dayIdFormatted = this.ConvertToDateFormat(this.entity.dayId);
        this.entity.stmtFrequencyOld = this.entity.stmtfrequencyCode;
        this.entity.dayIdOld = this.entity.dayId;
        if (this.entity.myIndex == this.GridResult.length - 1)
            this.entity.lastIndicator = 1
        else
            this.entity.lastIndicator = 0;
        this.entity.beginIndicator = this.searchModel.beginIndicator;
        this.getInputfocusElem();
    }

    private onFrequencyCodeChange(value) {
        this.entity.stmtfrequencyCode = value ? value : null;
        this.entity.frequencyCodeData = this.getItemDataFromContainer(this.frequencyCode, value);
        this.entity.daysDue = this.getDaysDue(value);
        this.getInputfocusElem();
    }

    private onPeriodEndDateChange(value) {
        value = this.setLastDayOfMonth(value);
        this.entity.dayIdFormatted = value;
        this.entity.dayId = this.ConvertToStringDateFormatFullLength(value);
    }

    private onClearPeriodEndDate() {
        this.entity.dayId = this.entity.dayIdFormatted = null;
    }

    private onClickSave() {
        this.isLoading = true;
        this.service.GetData({ IsValidDate: this.convertDateToYYYYMMDDFormat(this.entity.dayIdFormatted) }, "SharedServices", "GetDateValidationResult").subscribe(result => {
            if (result.json().entity)
                this.onClickSaveRecord(this.entity);
            else {
                this.isLoading = false;
                this.showMessage("Please enter a valid Period End Date").subscribe(result => {
                    this.setFocusAfterValidation("periodEndDate");
                });
            }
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
        this.getStmtFrequency();
    }

    private ondContractGroupSelect(e) {
        this.globalSettings.currentScreen.routelink = "/participation/setup-contract";
        this.navigateToParentChildPage(this.globalSettings, this.zone);
    }

    public postLoadGridData() {
        if (this.headerData.obligationExistIndicator == 'Y')
            this.setButtonPanelAccess(true, true, true);
    }

    private onClickUpdateDate(value) {
        this.entity.updatedate = value ? 1 : null;
    }

    public processGridResultBeforeLoadData() {
        if (this.GridResult)
            this.GridResult.forEach((d) => {
                if (d.dayId != null)
                    d.periodEndDate = new Date(this.datePipe.transform(d.dayId, Formats.DateFormat));
            });
    }

    GridModel = [{ field: 'stmtFrequency', title: 'Frequency', width: 140, filterable: true },
    { field: 'periodEndDate', title: 'Period End Date', width: 140, filterable: true, filter: "date", format: "{0:MM/dd/yyyy}" },
    { field: 'daysDue', title: 'Days Due', width: 100, filterable: true, filter: "numeric", format: "{0:d}" }]
}

class Entity {
    firstStmtDetail: string;
    contractGroupDesc: string;
    calcSource: string;
    stmtFrequency: string;
    dayId: string;
    beginIndicator: number;
    daysDue: number;
    contractId: number;
    indicator: string;
    commonCode: string;
    stmtfrequencyCode: number;
    numberOfPeriod: string;
    updatedate: number;
    groupid: number;
    frequencyCodeData: number;
    dayIdFormatted: Date;
    stmtFrequencyOld: number;
    dayIdOld: string;
    lastIndicator: number;
    updateDateBool: boolean;
}