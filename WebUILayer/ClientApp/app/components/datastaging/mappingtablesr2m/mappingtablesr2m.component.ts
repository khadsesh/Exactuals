import { Component, NgZone, ViewContainerRef, DoCheck } from '@angular/core';
import { Router } from '@angular/router';
import { BaseComponent } from '../../common/base.component';
import { ParisDBService, AuthenticationService } from '../../../../providers/providers.component';
import { DialogService } from '@progress/kendo-angular-dialog';
import { ToastsManager, ToastOptions } from 'ng2-toastr/ng2-toastr';
import { GlobalSettings } from '../../../config/global-settings';
import { ToasterType, UserMessages, Formats } from '../../common/constants';
import { GridDataResult, DataStateChangeEvent } from '@progress/kendo-angular-grid';
import { process, State } from '@progress/kendo-data-query';

@Component({
    selector: 'mappingtablesr2m',
    templateUrl: './mappingtablesr2m.component.html',
    host: { '(window:resize)': 'onWindowResize($event)' }
})

export class MappingTablesR2MComponent extends BaseComponent {
    private localVariables: LocalVariables;
    private customGridResult: any[];
    private customGridData: GridDataResult;
    private customGridState: State = { skip: this.state.skip, take: this.state.take };
    public highlightedRowsFeeder: any[] = [];

    private readonly childPageUrl: string = "/datastaging/datastg-map-r2m-maint";

    constructor(public service: ParisDBService, public aservice: AuthenticationService, public _router: Router, public _message: DialogService, public toastr: ToastsManager, public vcr: ViewContainerRef, public toastrOptions: ToastOptions, private globalSettings: GlobalSettings, private zone: NgZone) {
        super(_router, aservice, _message, toastr, vcr, toastrOptions, service);
        this.resetContainer();
        this.localVariables.displayEffectiveDate = new Date();
        this.preservesearchcontext = true;
        this.localVariables.r2MIndicator = R2MConstants.RC;
        this.customGridConfig = this.cloneGridConfig();
    }

    ngOnInit() {
        this.setWindowAccessId(this.globalSettings, true);
        this.SetSpliterHeight(window.innerHeight);
        if (this.globalSettings.dataStagingUserSelection.mappingtabler2mfeederSystem && this.globalSettings.dataStagingUserSelection.mappingtabler2mfeederSystem != R2MConstants.OPS)
            this.localVariables.r2MIndicator = this.globalSettings.dataStagingUserSelection.mappingtabler2mfeederSystem;
        else
            this.GetPreferenceDetails();
    }

    ngDoCheck() {
        this.config.height = this.setGridViewHeight(80);
        this.customGridConfig.height = this.setGridViewHeight(80);
    }

    public postGetPreferenceDetails() {
        if (this.searchModel.Indicator == R2MConstants.SAP) {
            this.localVariables.r2MIndicator = this.globalSettings.dataStagingUserSelection.mappingtabler2mfeederSystem = R2MConstants.SAP;
        }
        this.isLoading = false;
    }

    private resetContainer() {
        this.searchModel = new SearchContext();
        this.localVariables = new LocalVariables();
        this.entity = new Entity();
        this.gridData = this.customGridData = null;
    }

    private onR2MIndicatorRadioClick(event) {
        this.globalSettings.dataStagingUserSelection.mappingtabler2mfeederSystem = this.localVariables.r2MIndicator = event.currentTarget.value;
        this.entity = new Entity();
        this.entity.indicator = this.localVariables.r2MIndicator;
        this.gridData = this.customGridData = null;
        this.setTogglePanel(true, false, false);
    }

    private onClickSearch() {
        this.searchModel.Indicator = this.entity.indicator;
        this.searchModel.PreserveSearchContext = this.preservesearchcontext;
        this.entity = new Entity();
        if (this.localVariables.displayEffectiveDate && this.localVariables.r2MIndicator) {
            this.setButtonPanelAccess(true, true, true);
            this.gridData = this.customGridData = this.selectedRow = null;
            this.onReturn();
            this.gridSearch();
        }
    }

    private gridSearch() {
        this.getGridData({
            preservesearchcontext: this.searchModel.PreserveSearchContext,
            indicator: (
                this.localVariables.r2MIndicator == R2MConstants.RC ? (R2MConstants.RC) :
                    (this.localVariables.r2MIndicator == R2MConstants.SAP ? (R2MConstants.SAP) :
                        (this.localVariables.r2MIndicator == R2MConstants.OPS ? (R2MConstants.OPS) : '')
                    ))
            , effectiveDate: this.ConvertToStringDateFormat(this.localVariables.displayEffectiveDate)
        });
        this.getGridDataCustom();
    }

    public postLoadGridData() {
        this.setButtonPanelAccess(true, true, true);
        this.setTogglePanel(true, false, false);
        this.ChangePanSizeToMax();
        this.highlightedRows = [];
    }

    private getGridDataCustom() {
        this.isLoading = true;
        this.customGridData = null;
        this.customGridResult = null;
        if (this.mode != UserMessages.PageModeEdit)
            this.selectedRow = null;
        this.service.SearchData({
            indicator: (
                this.localVariables.r2MIndicator == R2MConstants.RC ? (R2MConstants.RCPA) :
                    (this.localVariables.r2MIndicator == R2MConstants.SAP ? (R2MConstants.SAPPA) :
                        (this.localVariables.r2MIndicator == R2MConstants.OPS ? (R2MConstants.OPSPA) : '')
                    ))
            , effectiveDate: this.ConvertToStringDateFormat(this.localVariables.displayEffectiveDate)
        }, this.controllerName).subscribe(result => {
            if (result.json().message.status) {
                this.customGridResult = result.json().entityList;
                if (this.mode != UserMessages.PageModeEdit)
                    this.onReturn();
                if (this.selectedRow)
                    this.onSelectGridRowCustom(this.selectedRow);
            }
            else {
                this.showMessage(result.json().message.lastUserMessage, UserMessages.showMessageTitle, result.json().message.userMessages);
            }
            if (this.customGridResult)
                this.customGridData = { data: this.customGridResult, total: this.customGridResult.length };
            else
                this.customGridData = { data: this.entity, total: 0 };
            this.isLoading = false;
        }, errData => { this.isLoading = false });
    }

    private onSelectGridRowCustom(e) {
        if (!this.selectedRow.dataItem.map && this.entity.r2MCode) {
            this.entity.parisR2MCode = e.dataItem.parisR2MCode;
            this.entity.parisR2MDescription = e.dataItem.parisR2MDescription;
            this.setButtonPanelAccess(false, true, true);
        }
        else if (this.selectedRow.dataItem.map)
            this.setButtonPanelAccess(true, false, true);
        else
            this.setButtonPanelAccess(true, true, true);
    }

    public postonSelectGridRow(e) {
        this.postGridRowClick(e);
    }

    public postonDoubleClickGridRow(e) {
        this.postGridRowClick(e);
    }

    public postGridRowClick(e) {
        if (e.dataItem.r2MCode && e.dataItem.map) {
            var result = this.customGridData.data.find(i => i.parisR2MCode === this.entity.xrefR2mCode || i.parisR2MCode == this.entity.r2MCode);
            if (result) {
                this.highlightedRows = [];
                this.highlightedRows.push(result.myIndex);
                this.entity.parisR2MCode = result.parisR2MCode;
                this.entity.parisR2MDescription = result.parisR2MDescription;
                this.setButtonPanelAccess(true, false, true);
                this.getDetails();
            }
        }
        else {
            this.highlightedRows = [];
            this.setButtonPanelAccess(true, true, true);
        }
    }

    public postOnReturn() {
        this.setButtonPanelAccess(true, true, true);
        this.highlightedRowsFeeder = [];
    }

    private getDetails() {
        this.getGridSelectedRecord({ indicator: this.localVariables.r2MIndicator, R2MCode: this.entity.r2MCode, ParisR2MCode: this.entity.parisR2MCode, FeederEffectiveDate: this.entity.feederEffectiveDate });
    }

    public postSelectedRecord() {
        if (this.entity) {
            this.localVariables.selectedBeginDate = this.ConvertToDateFormat(this.entity.xrefEffectiveDate);
            this.localVariables.selectedEndDate = this.ConvertToDateFormat(this.entity.xrefExpiryDate);
        }
        this.setGridScrollPosition();
    }

    private dataStateChangeCustom(state: DataStateChangeEvent): void {
        this.customGridState = state;
        this.customGridData = process(this.customGridResult, this.customGridState);
    }

    private resetFilterCustom(): void {
        this.customGridState.filter = undefined;
        this.customGridData = { data: this.customGridResult, total: this.customGridResult.length };
    }

    private onClickReset() {
        this.resetContainer();
        this.setTogglePanel(true, false, false);
        this.setButtonPanelAccess(true, true, true);
    }

    private onEffectiveDateChange(value) {
        this.localVariables.displayEffectiveDate = value;
        this.localVariables.formattedEffectiveDate = this.ConvertToStringDateFormatFullLength(value);
    }

    private onEffectiveDateClear(value) {
        this.localVariables.displayEffectiveDate = this.localVariables.formattedEffectiveDate = null;
    }

    private onChangeBeginDate(value) {
        this.localVariables.selectedBeginDate = value;
        this.entity.xrefEffectiveDate = this.ConvertToStringDateFormatFullLength(value);
    }

    private onClearBeginDate(value) {
        this.entity.xrefEffectiveDate = this.localVariables.selectedBeginDate = null;
    }

    private onChangeEndDate(value) {
        this.localVariables.selectedEndDate = value;
        this.entity.xrefExpiryDate = this.ConvertToStringDateFormatFullLength(value);
    }

    private onClearEndDate(value) {
        this.entity.xrefExpiryDate = this.localVariables.selectedEndDate = null;
    }

    private onClickSave() {
        if (this.localVariables.selectedBeginDate && !this.isValidDateRange("Begin Date", this.localVariables.selectedBeginDate))
            return;
        if (this.localVariables.selectedEndDate && !this.isValidDateRange("End Date", this.localVariables.selectedEndDate))
            return;
        if (this.localVariables.selectedBeginDate != null && this.localVariables.selectedEndDate != null && this.localVariables.selectedEndDate < this.localVariables.selectedBeginDate) {
            this.showMessage(UserMessages.EndDateError);
            return false;
        }
        if (!this.validateDate(this.entity.xrefExpiryDate)) {
            if (this.entity.xrefExpiryDate == Formats.DatePlaceHolder)
                this.entity.xrefExpiryDate = null;
            else {
                this.showMessage("Invalid End Date");
                return;
            }
        }
        this.onClickSaveRecord(this.entity);
    }

    private onClickAdd() {
        this.localVariables.selectedBeginDate = this.localVariables.selectedEndDate = this.entity.xrefEffectiveDate = this.entity.xrefExpiryDate = null;
        this.onClickAddRecord();
        this.entity.indicator = this.localVariables.r2MIndicator;
    }

    private onClickUpdate() {
        this.selectedRow ? this.onClickUpdateRecord() : this.showMessage(UserMessages.OnEditNoRecordSelectedError);
        this.entity.indicator = this.localVariables.r2MIndicator;
    }

    public postInsertUpdateGrid() {
        this.gridData = this.customGridData = this.selectedRow = null;
        this.gridSearch();
        this.setButtonPanelAccess(true, true, true);
        this.setTogglePanel(true, false, false);
        this.ChangePanSizeToMax();
    }

    private onClickR2MMaint() {
        this.globalSettings.currentScreen.routelink = this.childPageUrl;
        this.navigateToParentChildPage(this.globalSettings, this.zone);
    }

    GridModel = [{ field: 'r2MCode', title: 'R2M', width: 25, filterable: true, },
    { field: 'r2MDescription', title: 'Description', width: 50, filterable: true, },
    { field: 'map', title: 'Map', width: 25, filterable: true, },
    { field: 'xrefR2mCode', title: 'xrefR2mCode', width: 25, filterable: true, hidden: true }];

    CustomGridModel = [{ field: 'parisR2MCode', title: 'R2M', width: 25, filterable: true, },
    { field: 'parisR2MDescription', title: 'Description', width: 50, filterable: true, },
    { field: 'map', title: 'Map', width: 25, filterable: true, }];
}

class Entity {
    r2MCode: string;
    r2MDescription: string;
    feederEffectiveDate: string;
    parisR2MCode: string;
    parisR2MDescription: string;
    xrefEffectiveDate: string;
    xrefExpiryDate: string;
    map: string;
    xrefR2mCode: string;
    indicator: string;
}

class LocalVariables {
    displayEffectiveDate: Date;
    formattedEffectiveDate: string;
    selectedBeginDate: Date;
    selectedEndDate: Date;
    r2MIndicator: string;
}

const R2MConstants = {
    RC: "RC",
    RCPA: "RCPA",
    SAP: "SAP",
    SAPPA: "SAPPA",
    OPS: "OPS",
    OPSPA: "OPSPA"
}

class SearchContext {
    Indicator: string = '';
}