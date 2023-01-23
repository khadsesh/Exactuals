import { Component, ViewContainerRef, DoCheck, Renderer } from '@angular/core';
import { Router } from '@angular/router';
import { BaseComponent, ItemData } from '../../common/base.component';
import { ParisDBService, AuthenticationService, AutocompleteService } from '../../../../providers/providers.component';
import { DialogService } from '@progress/kendo-angular-dialog';
import { ToastsManager, ToastOptions } from 'ng2-toastr/ng2-toastr';
import { GlobalSettings } from '../../../config/global-settings';
import { ApiActionName, UserMessages, Formats, SystemSourceCodesFeeder, SchFeederSysStatus } from '../../common/constants';
import { DatePipe } from '@angular/common';
@Component({
    selector: 'schedulingfeedersystem',
    templateUrl: './schedulingfeedersystem.component.html',
    host: { '(window:resize)': 'onWindowResize($event)' }
})

export class SchedulingFeederSystemComponent extends BaseComponent {
    private sourceFeederData: ItemData[];
    private sourceCalenderData: ItemData[];
    private localVariables: LocalVariables;

    constructor(public _router: Router, public aservice: AuthenticationService, public _message: DialogService, public toastr: ToastsManager, public vcr: ViewContainerRef, public toastrOptions: ToastOptions, private globalSettings: GlobalSettings, public service: ParisDBService, private autoservice: AutocompleteService, private renderer: Renderer) {
        super(_router, aservice, _message, toastr, vcr, toastrOptions, service);
        this.isLoading = true;
        this.preservesearchcontext = true;
        this.reinitializeContainers();
        this.sourceFeederData = this.sourceCalenderData = new Array<ItemData>();
        this.fillAutoComplete();
    }

    ngOnInit() {
        this.overrideActualAccessControl(false, false, true);
        this.setWindowAccessId(this.globalSettings);
        this.SetSpliterHeight(window.innerHeight);
    }

    ngDoCheck() {
        this.config.height = this.setGridViewHeight(50);
    }

    ngOnDestroy() {
        this.globalSettings.isSearchReset = false;
    }

    public postGetPreferenceDetails() {
        if (this.searchModel) {
            this.getGridData(this.searchModel);
            this.searchModel.PreserveSearchContext = true;
            this.searchModel.FeederSystemCode ? this.searchModel.FeederSystemCode : null;
            this.localVariables.selectedCalenderSourceCode = this.getItemDataFromContainer(this.sourceCalenderData, this.searchModel.CalenderSourceCode);
        }
    }

    private reinitializeContainers() {
        this.searchModel = new SearchContext();
        this.localVariables = new LocalVariables();
        this.entity = new Entity();
    }

    private fillAutoComplete() {
        this.getFeederSystemList();
        this.getCalenderSourceCodeList();
    }

    private onClickSearch() {
        if ((this.searchModel.FeederSystemCode && !this.searchModel.CalenderSourceCode) || (!this.searchModel.FeederSystemCode && this.searchModel.CalenderSourceCode)) {
            this.mode = null;
            this.searchModel.PreserveSearchContext = this.preservesearchcontext;
            this.getGridData(this.searchModel);
        }
        else
            this.showMessage('Only one of the sources should be selected');
    }

    private onClickReset() {
        this.onClickResetSearch(this.globalSettings, this.renderer);
        this.reinitializeContainers();
    }

    public processGridResultBeforeLoadData() {
        var datePipe = new DatePipe('en-US');
        this.GridResult.forEach((d) => {
            if (d.expireDate != null)
                d.expireDate = new Date(datePipe.transform(d.expireDate, Formats.DateFormat));
            if (d.effectiveDate != null)
                d.effectiveDate = new Date(datePipe.transform(d.effectiveDate, Formats.DateFormat));
        });
    }

    public postLoadGridData() {
        this.setButtonPanelAccess(false, false, true);
        this.localVariables.selectedCalenderSourceCodeAUD = this.getItemDataFromContainer(this.sourceCalenderData, this.GridResult[0].calenderSourceCode);
    }

    public postonSelectGridRow(e) {
        this.getRecordDetail(e);
    }

    private getRecordDetail(e) {
        this.getGridSelectedRecord({ feederSystemCode: e.dataItem.feederSystemCode });
    }

    public postSelectedRecord() {
        this.localVariables.selectedCalenderSourceCodeAUD = this.getItemDataFromContainer(this.sourceCalenderData, this.entity.calenderSourceCode);
    }

    public postonDoubleClickGridRow(e) {
        this.getRecordDetail(e)
    }

    private onClickUpdate() {
        this.globalSettings.isSearchReset = false;
        this.onClickUpdateRecord();
        this.localVariables.selectedEffectiveDate = this.ConvertToDateFormat(this.entity.effectiveDate);
        this.localVariables.selectedExpireDate = this.ConvertToDateFormat(this.entity.expireDate);
    }

    private onClickAdd() {
        this.entity = new Entity();
        this.localVariables.selectedEffectiveDate = this.localVariables.selectedExpireDate = null;
        this.localVariables.selectedCalenderSourceCodeAUD = this.getFirstItemDataFromContainer(this.sourceCalenderData);
        this.entity.calenderSourceCode = this.getFirstItemValueFromContainer(this.sourceCalenderData);
        this.onClickAddRecord();
    }

    private closeChild() {
        this.close();
        if (this.selectedRow)
            this.onSelectGridRow(this.selectedRow);
    }

    private onClickSave() {
        if (this.localVariables.selectedEffectiveDate && !this.isValidDateRange("Begin Date", this.localVariables.selectedEffectiveDate))
            return;
        if (this.localVariables.selectedExpireDate && !this.isValidDateRange("End Date", this.localVariables.selectedExpireDate))
            return;
        if (this.localVariables.selectedExpireDate != null && (this.localVariables.selectedEffectiveDate > this.localVariables.selectedExpireDate)) {
            this.showMessage(UserMessages.ExpirationDateError);
            return;
        }
        if (!this.validateDate(this.entity.expireDate)) {
            if (this.entity.expireDate == Formats.DatePlaceHolder)
                this.entity.expireDate = null;
            else {
                this.showMessage("Invalid Expiration Date ");
                return;
            }
        }
        this.onClickSaveRecord(this.entity);
    }

    public postInsertUpdateGrid() {
        this.getGridData(this.searchModel);
        this.isLoading = true;
        this.getFeederSystemList();
    }

    private onCalenderSourceCodeListChange(value) {
        this.entity.calenderSourceCode = value ? value : null;
        this.localVariables.selectedCalenderSourceCodeAUD = value ? this.getItemDataFromContainer(this.sourceCalenderData, value) : null;
    }

    private onEffectiveDateChange(value) {
        this.localVariables.selectedEffectiveDate = value;
        this.entity.effectiveDate = value ? this.ConvertToStringDateFormat(value) : null;
    }

    private onExpireDateChange(value) {
        this.localVariables.selectedExpireDate = value;
        this.entity.expireDate = value ? this.ConvertToStringDateFormat(value) : null;
    }

    private onClearEffectiveDate(value) {
        this.entity.effectiveDate = this.localVariables.selectedEffectiveDate = null;
    }

    private onClearExpireDate(value) {
        this.entity.expireDate = this.localVariables.selectedExpireDate = null;
    }

    private onFeederSystemCodeChange(value) {
        this.searchModel.FeederSystemCode = value ? value : null;
    }

    private onCalenderSourceCodeChange(value) {
        this.searchModel.CalenderSourceCode = value ? value : null;
        this.localVariables.selectedCalenderSourceCode = value ? this.getItemDataFromContainer(this.sourceCalenderData, value) : null;
    }

    private getFeederSystemList() {
        this.autoservice.GetListItemData({ itemValue: SystemSourceCodesFeeder.FeederSystem }, ApiActionName.GetFeederSystemList).subscribe(result => {
            this.sourceFeederData = result.json();
            this.isLoading = false;
        }, errData => { this.isLoading = false; });
    }

    private getCalenderSourceCodeList() {
        this.autoservice.GetListItemData({ itemValue: SchFeederSysStatus.CalenderSource, ItemData: SchFeederSysStatus.NonFinancialData }, ApiActionName.GetSystemCalendarSourceCodes).subscribe(result => {
            this.sourceCalenderData = result.json();
            if (this.preservesearchcontext) {
                this.GetPreferenceDetails();
            }
            this.isLoading = false;
        }, errData => { this.isLoading = false; });
    }

    GridModel = [{ field: 'feederSystemCode', title: 'Feeder System', width: 100, filterable: true },
    { field: 'feederSystemDescription', title: 'Feeder Sytem Description', width: 100, filterable: true },
    { field: 'calenderSourceCode', title: 'Calendar', width: 150, filterable: true },
    { field: 'effectiveDate', title: 'Begin Date', width: 150, filterable: true, filter: "date", format: "{0:d}" },
    { field: 'expireDate', title: 'End Date', width: 150, filterable: true, filter: "date", format: "{0:d}" }];
}

class Entity {
    feederSystemCode: string;
    feederSystemDescription: string;
    calenderSourceCode: string;
    effectiveDate: string;
    expireDate: string;
}

class LocalVariables {
    selectedCalenderSourceCode: string;
    selectedCalenderSourceCodeAUD: string;
    selectedEffectiveDate: Date;
    selectedExpireDate: Date;
}

class SearchContext {
    FeederSystemCode: string;
    CalenderSourceCode: string;
}