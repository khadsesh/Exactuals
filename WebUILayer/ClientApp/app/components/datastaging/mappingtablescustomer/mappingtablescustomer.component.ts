import { Component, ViewContainerRef, DoCheck } from '@angular/core';
import { Router } from '@angular/router';
import { BaseComponent } from '../../common/base.component';
import { ParisDBService, AuthenticationService } from '../../../../providers/providers.component';
import { DialogService } from '@progress/kendo-angular-dialog';
import { GlobalSettings } from '../../../config/global-settings';
import { UserMessages, Formats } from '../../common/constants';
import { GridDataResult, DataStateChangeEvent } from '@progress/kendo-angular-grid';
import { process, State } from '@progress/kendo-data-query';

@Component({
    selector: 'mappingtablescustomer',
    templateUrl: './mappingtablescustomer.component.html',
    host: { '(window:resize)': 'onWindowResize($event)' },
})

export class MappingTablesCustomerComponent extends BaseComponent {
    private localVariables: LocalVariables;
    private customGridResult: any[];
    private customGridData: GridDataResult;
    private customGridState: State = { skip: this.state.skip, take: this.state.take };
    public highlightedRowsFeeder: any[] = [];

    constructor(public _router: Router, public aservice: AuthenticationService, public _message: DialogService, public vcr: ViewContainerRef, private globalSettings: GlobalSettings, public service: ParisDBService) {
        super(_router, aservice, _message, null, vcr, null, service);
        this.windowCurrentHeight = window.innerHeight;
        this.resetContainer();
        this.customGridConfig = this.cloneGridConfig();
    }

    ngOnInit() {
        this.setWindowAccessId(this.globalSettings);
        this.SetSpliterHeight(window.innerHeight);
        this.setButtonPanelAccess(true, true, true);
    }

    ngDoCheck() {
        this.config.height = this.setGridViewHeight(80);
        this.customGridConfig.height = this.setGridViewHeight(80);
    }

    ngOnDestroy() {
        this.globalSettings.isSearchReset = false;
    }

    private onClickSearch() {
        this.setButtonPanelAccess(true, true, true);
        this.gridSearch();
    }

    private gridSearch() {
        this.getGridData({ gridIndicator: "c", effectiveDate: this.searchModel.EffectiveDate });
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
        this.service.SearchData({ gridIndicator: "r", effectiveDate: this.searchModel.EffectiveDate }, this.controllerName).subscribe(result => {
            if (result.json().message.status) {
                this.customGridResult = result.json().entityList;
                if (this.mode != UserMessages.PageModeEdit)
                    this.onReturn();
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
        this.entity.dataOriginSourceCode = e.dataItem.dataOriginSourceCode;
        this.entity.dataOriginDescription = e.dataItem.dataOriginDescription;
        this.entity.dataOriginCode = e.dataItem.dataOriginCode;
        this.entity.originType = e.dataItem.originType;
        this.ChangePanSizeToHalf();
        this.setTogglePanel(true, true, false);
        if (!this.localVariables.mapIndicator && this.entity.customerNumber)
            this.setButtonPanelAccess(false, true, true);
        else if (this.localVariables.mapIndicator)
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
        this.getDetails();
        this.localVariables.mapIndicator = null;
        if (e.dataItem.customerNumber && e.dataItem.mapIndicator) {
            this.localVariables.mapIndicator = this.entity.mapIndicator;
            var result = this.customGridData.data.find(i => i.dataOriginSourceCode === this.entity.dataOriginSourceCode && i.dataOriginCode == this.entity.dataOriginCode);
            if (result) {
                this.highlightedRows = [];
                this.highlightedRows.push(result.myIndex);
                this.setButtonPanelAccess(true, false, true);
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
        this.getGridSelectedRecord({ customerNumber: this.entity.customerNumber, dataOriginSourceCode: this.entity.dataOriginSourceCode, dataOriginCode: this.entity.dataOriginCode });
    }

    public postSelectedRecord() {
        this.localVariables.selectedBeginDate = this.ConvertToDateFormat(this.entity.xrefEffectiveDate);
        if (!this.entity.xrefExpireDate)
            this.entity.xrefExpireDate = "01/01/2079";
        this.localVariables.selectedEndDate = this.ConvertToDateFormat(this.entity.xrefExpireDate)
        this.setGridScrollPosition();
    }

    private onClickAdd() {
        this.localVariables.selectedBeginDate = this.entity.xrefEffectiveDate = null;
        this.entity.xrefExpireDate = "01/01/2079";
        this.localVariables.selectedEndDate = this.ConvertToDateFormat(this.entity.xrefExpireDate);
        this.onClickAddRecord();
    }

    private onClickUpdate() {
        this.onClickUpdateRecord();
        this.setButtonPanelAccess(true, false, true);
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
        if (!this.validateDate(this.entity.xrefExpireDate)) {
            if (this.entity.xrefExpireDate == Formats.DatePlaceHolder)
                this.entity.xrefExpireDate = null;
            else {
                this.showMessage("Invalid End Date");
                return;
            }
        }
        this.showConfirmation(UserMessages.SaveConfirmMsg).subscribe(result => {
            this.confirmResult = result;
            if (this.confirmResult.value)
                this.onClickSaveRecord(this.entity);
        });
    }

    public postInsertUpdateGrid() {
        this.gridData = this.customGridData = this.selectedRow = null;
        this.gridSearch();
        this.setButtonPanelAccess(true, true, true);
        this.setTogglePanel(true, false, false);
        this.ChangePanSizeToMax();
    }

    private dataStateChangeCustom(state: DataStateChangeEvent): void {
        this.customGridState = state;
        this.customGridData = process(this.customGridResult, this.customGridState);
    }

    private resetFilterCustom(): void {
        this.customGridState.filter = undefined;
        this.customGridData = { data: this.customGridResult, total: this.customGridResult.length };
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
        this.entity.xrefExpireDate = this.ConvertToStringDateFormatFullLength(value);
    }

    private onClearEndDate(value) {
        this.entity.xrefExpireDate = this.localVariables.selectedEndDate = null;
    }

    private onEffectiveDateChange(value) {
        this.searchModel.FormatedEffectiveDate = value;
        this.searchModel.EffectiveDate = this.ConvertToStringDateFormat(value);
    }

    private onEffectiveDateClear() {
        this.searchModel.FormatedEffectiveDate = this.searchModel.EffectiveDate = undefined;
    }

    private onClickReset() {
        this.resetContainer();
        this.setTogglePanel(true, false, false);
        this.setButtonPanelAccess(true, true, true);
    }

    private resetContainer() {
        this.entity = new Entity();
        this.searchModel = new SearchContext();
        this.localVariables = new LocalVariables();
        this.gridData = this.customGridData = null;
    }

    GridModel = [{ field: 'mapIndicator', title: 'Map', width: 50, filterable: true, },
    { field: 'customerName', title: 'Customer Name', width: 120, filterable: true, },
    { field: 'customerNumber', title: 'Customer Number', width: 120, filterable: true, },
    { field: 'dataOriginSourceCode', title: 'Origin Source', width: 120, filterable: true, },
    { field: 'dataOriginCode', title: 'Origin Code', width: 120, filterable: true, }];

    CustomGridModel = [{ field: 'mapIndicator', title: 'Map', width: 70, filterable: true, },
    { field: 'dataOriginDescription', title: 'Origin Description', width: 120, filterable: true, },
    { field: 'dataOriginCode', title: 'Origin Code', width: 100, filterable: true, filter: 'numeric' },
    { field: 'originType', title: 'Origin Type', width: 120, filterable: true, }];
}

class SearchContext {
    FormatedEffectiveDate: Date;
    EffectiveDate: string;
}

class Entity {
    dataOriginDescription: string;
    originType: string;
    mapIndicator: string;
    dataOriginSourceCode: string;
    dataOriginCode: number;
    customerName: string;
    customerNumber: string;
    xrefExpireDate: string;
    xrefEffectiveDate: string;
}

class LocalVariables {
    mapIndicator: string;
    selectedBeginDate: Date;
    selectedEndDate: Date;
}