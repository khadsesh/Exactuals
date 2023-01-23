import { Component, Inject, ViewEncapsulation, AfterViewInit, NgZone, ViewContainerRef, ViewChild, ElementRef, DoCheck, Renderer, OnDestroy } from '@angular/core';
import { Router, ActivatedRoute } from '@angular/router';
import { GroupDescriptor, process, State } from '@progress/kendo-data-query';
import { GridComponent, GridDataResult, DataStateChangeEvent } from '@progress/kendo-angular-grid';
import { DialogService } from '@progress/kendo-angular-dialog';
import { BaseComponent, ItemData } from '../../common/base.component';
import { ToasterType, SystemCodeConstants, UserMessages, ApiActionName, Formats } from '../../common/constants';
import { ParisDBService, AuthenticationService, AutocompleteService } from '../../../../providers/providers.component';
import { FormsModule, ControlValueAccessor } from '@angular/forms';
import { ToastsManager, ToastOptions } from 'ng2-toastr/ng2-toastr';
import { GlobalSettings } from "../../../config/global-settings";
import { DatePipe, DecimalPipe } from '@angular/common';
import { CalendarSearchComponent } from "../../flyoffsearch/calendarsearch.component";

@Component({
    selector: 'financialinterestrate',
    templateUrl: './financialinterestrate.component.html',
    encapsulation: ViewEncapsulation.None,
    host: {
        '(window:resize)': 'onWindowResize($event)'
    }
})
export class FinancialInterestRateComponent extends BaseComponent {
    private columns = interestRateGridModel;
    private financialIndexData: Array<{ itemValue: string, itemData: string }>;
    private rateFrequencyData: Array<{ itemValue: string, itemData: string }>;
    private rateSourceData: Array<{ itemValue: string, itemData: string }>;
    private localvariables: LocalVariables;
    private searchModelEntity: InterestRateEntity;
    private isPeriodVisible: boolean = true;
    private isOpenedSearch: boolean = false;
    private isCalendarOpenSearch: boolean = false;
    private selectedFrequency: string;
    private periodDate: Date;
    public maskFormat: string = "99.999999";
    private flyOffSearchMode: string;
    @ViewChild('advanceSearchElm') advanceSearchElementView: ElementRef;
    @ViewChild(CalendarSearchComponent) calendarSearchComponent;


    constructor(public service: ParisDBService, public AutoService: AutocompleteService, public aservice: AuthenticationService, public _router: Router, private zone: NgZone, private _message: DialogService, private route: ActivatedRoute, public toastr: ToastsManager, vcr: ViewContainerRef, public toastrOptions: ToastOptions, private globalSettings: GlobalSettings, private renderer: Renderer) {
        super(_router, aservice, _message, toastr, vcr, toastrOptions, service);
        this.globalSettings.isSearchReset = false;
        this.fillAutoComplete();
        this.searchModelEntity = new InterestRateEntity();
        this.entity = new InterestRateEntity();
        this.localvariables = new LocalVariables();

    }

    ngOnInit() {
        this.panSizeMarginForChildPage = -4;
        this.SetSpliterHeight(window.innerHeight);
        this.windowCurrentHeight = window.innerHeight;
        this.sub = this.route.params.subscribe(params => {
            if (this.globalSettings != null && this.globalSettings.routeWinIdMapping != null) {
                var detail = this.globalSettings.routeWinIdMapping.find(i => i.routeLink == this.currenturl);
                if (detail != null) {
                    this.buttonPanelAccess.WindowId = detail.winid;
                    this.buttonPanelAccess.EncruptedWindowId = detail.winidencrypted;
                    this.setButtonPanelAccess(true, true, true);
                }
            }
        });
    }

    ngDoCheck() {
        this.config.height = this.setGridViewHeight(50);
    }

    ngOnDestroy() {
        this.globalSettings.isSearchReset = false;
    }

    private fillAutoComplete() {
        this.getFinancialIndex();
        this.getRateFrequency();
        this.getRateSource();
    }

    private getFinancialIndex(): void {
        this.searchModel = { itemValue: 1, itemData: SystemCodeConstants.FINANCIAL_INDEX };
        this.AutoService.GetListItemData(this.searchModel, ApiActionName.GetMktSystemCodeList).subscribe(result => {
            this.financialIndexData = result.json();
        }, errData => { });
    }

    private getRateFrequency(): void {
        this.searchModel = { itemValue: 1, itemData: SystemCodeConstants.INDEX_RATE_FREQ };
        this.AutoService.GetListItemData(this.searchModel, ApiActionName.GetMktSystemCodeList).subscribe(result => {
            this.rateFrequencyData = result.json();
        }, errData => { });
    }

    private getRateSource(): void {
        this.searchModel = { itemValue: 1, itemData: SystemCodeConstants.INDEX_RATE_SOURCE };
        this.AutoService.GetListItemData(this.searchModel, ApiActionName.GetMktSystemCodeList).subscribe(result => {
            this.rateSourceData = result.json();
        }, errData => { });
    }

    private onSearchFinancialIndexChange(value) {
        this.searchModelEntity.financialIndexId = value;
        this.searchModelEntity.period = null;
        this.searchModelEntity.dayId = null;
        if (value)
            this.localvariables.selectedSearchFinancialIndexData = (value !== '' && this.financialIndexData.length > 0) ? this.financialIndexData.find(i => i.itemValue === value).itemData : '';
        else
            this.localvariables.selectedSearchFinancialIndexData = null;
    }

    private onFinancialIndexChange(value) {
        this.entity.financialIndexId = value;
        this.localvariables.selectedFinancialIndex = (value !== '' && this.financialIndexData.length > 0) ? this.financialIndexData.find(i => i.itemValue === value).itemData : '';
    }

    private onSearchRateFrequencyChange(value) {
        this.searchModelEntity.rateFrequencyId = value;
        this.searchModelEntity.period = null;
        this.searchModelEntity.dayId = null;
        if (value)
            this.localvariables.selectedSearchRateFrequencyData = (value !== '' && this.rateFrequencyData.length > 0) ? this.rateFrequencyData.find(i => i.itemValue === value).itemData : '';
        else
            this.localvariables.selectedSearchRateFrequencyData = null;
        this.selectedFrequency = this.localvariables.selectedSearchRateFrequencyData;
    }

    private onRateFrequencyChange(value) {
        this.entity.rateFrequencyId = value;
        this.localvariables.selectedRateFrequency = (value !== '' && this.rateFrequencyData.length > 0) ? this.rateFrequencyData.find(i => i.itemValue === value).itemData : '';
        this.selectedFrequency = this.localvariables.selectedRateFrequency;
    }

    private onSearchRateSourceChange(value) {
        this.searchModelEntity.rateSourceId = value;
        if (value)
            this.localvariables.selectedSearchRateSourceData = (value !== '' && this.rateSourceData.length > 0) ? this.rateSourceData.find(i => i.itemValue === value).itemData : '';
        else
            this.localvariables.selectedSearchRateSourceData = null;
        this.searchModelEntity.period = null;
        this.searchModelEntity.dayId = null;
    }

    private onRateSourceChange(value) {
        this.entity.rateSourceId = value;
        this.localvariables.selectedRateSource = (value !== '' && this.rateSourceData.length > 0) ? this.rateSourceData.find(i => i.itemValue === value).itemData : '';
    }

    private onInterestRateChange(value) {
        this.entity.rate = value ? (value.length > 2 ?
            value.slice(0, 2).replace(/\s/g, '') + "." + value.substring(2, value.length).replace(/\s/g, '') : value) : null;
    }

    private onClickSearch() {
        this.mode = null;
        this.onReturn();
        this.entity = new Entity();
        if (this.searchModelEntity.financialIndexId === null || this.searchModelEntity.rateFrequencyId === null ||
            this.searchModelEntity.rateSourceId === null || this.searchModelEntity.dayId === null ||
            this.searchModelEntity.financialIndexId === undefined || this.searchModelEntity.rateFrequencyId === undefined ||
            this.searchModelEntity.rateSourceId === undefined || this.searchModelEntity.dayId === undefined) {
            this.showMessage(UserMessages.MandatoryFieldsError);
            return;
        }
        this.gridData = null;
        this.isLoading = true;
        this.searchInterestRateDetails();
        this.ChangePanSizeToMax();
    }

    private searchInterestRateDetails() {
        this.isLoading = true;
        this.service.SearchData(this.searchModelEntity, this.controllerName).subscribe(result => {
            this.isLoading = false;
            if (result.json().message.status) {
                this.GridResult = result.json().entityList;
                this.setButtonPanelAccess(false, false, true);
                var datePipe = new DatePipe('en-US');
                var format = new DecimalPipe('en-US');
                this.GridResult.forEach((d) => {
                    if (d.rate != null)
                        d.rate = format.transform(d.rate, "2.6-6");
                    if (d.expirationDate != null)
                        d.expirationDate = new Date(datePipe.transform(d.expirationDate, Formats.DateFormat));
                    if (d.effectiveDate != null)
                        d.effectiveDate = new Date(datePipe.transform(d.effectiveDate, Formats.DateFormat));
                });
                this.loadData();
                if (this.selectedRow)
                    this.onSelectrow(this.selectedRow);
                else
                    this.onReturn();
                this.disableEditDeletewithNoResult();
            }
            else {

                this.showToastrMessage(result.json().message.lastUserMessage, '', ToasterType.Error);
            }
        },
            errData => { this.isLoading = false; });
    }

    private onSelectrow(e) {
        this.ChangePanSizeToHalf();
        this.setEventPreAction(e);
    }

    private ondblClickrow(e) {
        this.ChangePanSizeToMin();
        this.setEventPreAction(e);
    }

    private setEventPreAction(e) {
        this.selectedRow = e;
        this.setTogglePanel(true, true, false);
        this.entity = e.dataItem;
        this.entity.financialIndexId = this.searchModelEntity.financialIndexId;
        this.entity.rateFrequencyId = this.searchModelEntity.rateFrequencyId;
        this.entity.rateSourceId = this.searchModelEntity.rateSourceId;
        this.getInterestRateDetail();
    }

    private onClickAdd() {
        this.setTogglePanel(false, true, true);
        this.mode = UserMessages.PageModeAdd;
        this.entity = new InterestRateEntity();
        this.isPeriodVisible = false;
        this.entity.flag = this.ActionFlags.Add;
        this.setFormFieldsOnAdd()
        this.ChangePanSizeToMin();
        this.disableAllButtons();
        this.selectedRow = null;
        this.highlightedRows = [];
    }

    private onClickUpdate() {
        if (this.selectedRow) {
            this.mode = UserMessages.PageModeEdit;
            this.entity.flag = this.ActionFlags.Update;
            this.isPeriodVisible = false
            this.setTogglePanel(true, true, true);
            this.ChangePanSizeToMin();
            this.disableAllButtons();
            this.setGridScrollPosition();
        }
        else {
            this.entity = new InterestRateEntity();
            this.showMessage(UserMessages.OnEditNoRecordSelectedError);
        }
    }

    private getInterestRateDetail() {
        this.isLoading = true;
        this.searchModel = {
            financialIndexId: this.entity.financialIndexId,
            rateFrequencyId: this.entity.rateFrequencyId,
            rateSourceId: this.entity.rateSourceId,
            dayId: this.entity.dayId,
            flag: this.entity.flag
        };
        this.service.SearchDataForDetail(this.searchModel, this.controllerName).subscribe(result => {
            if (result.json().message.status) {
                this.entity = result.json().entity;
                this.localvariables.selectedFinancialIndex = this.financialIndexData.length > 0 ? this.financialIndexData.find(i => i.itemValue === this.entity.financialIndexId).itemData : '';
                this.localvariables.selectedRateFrequency = this.rateFrequencyData.length > 0 ? this.rateFrequencyData.find(i => i.itemValue === this.entity.rateFrequencyId).itemData : '';
                this.localvariables.selectedRateSource = this.rateSourceData.length > 0 ? this.rateSourceData.find(i => i.itemValue === this.entity.rateSourceId).itemData : '';
                this.entity.period = result.json().entity.period.trim();
                this.entity.rate = new DecimalPipe('en-US').transform(result.json().entity.rate, "2.6-6");
                this.periodDate = this.entity.period == null ? null : new Date(this.entity.period.split('-')[1].trim());
                this.isLoading = false;
                this.setGridScrollPosition();
            }
            else {
                this.isLoading = false;;
                this.showMessage(result.json().message.lastUserMessage);
            }
        },
            errData => { this.isLoading = false; });
    }

    private onClickReset() {
        this.searchModelEntity = new InterestRateEntity();
        this.localvariables = new LocalVariables();
        this.GridResult = null;
        this.gridData = null;
        this.entity = null;
        this.mode = null;
        this.globalSettings.isSearchReset = true;
        Array.from(document.querySelectorAll('.mask-text')).forEach(item => {
            this.renderer.setElementClass(item, 'focused', false);
            this.renderer.setElementAttribute(item.children[0], 'value', "");
        });
        this.setTogglePanel(true, false, false);
        this.setButtonPanelAccess(true, true, true);
        this.ChangePanSizeToMax();
        this.service.DeleteUserPrefernces({ "preferenceKey": "SearchDefinition" }, this.controllerName).subscribe(result => {
            this.showToastrMessage(result.json().lastUserMessage, "Information", ToasterType.Info);
        });
    }

    private onClickSave() {
        if (this.entity.financialIndexId === null || this.entity.rateFrequencyId === null || this.entity.rateSourceId === null || this.entity.dayId === null || this.entity.rate === null) {
            this.showMessage(UserMessages.MandatoryFieldsError);
            return;
        }
        this.isLoading = true;
        this.insertUpdateInterestRateDetail();
    }

    private insertUpdateInterestRateDetail(): void {
        this.service.InsertUpdateData(this.entity, this.controllerName).subscribe(result => {
            this.message = result.json();
            this.isLoading = false;
            if (this.message.status) {
                this.close();
                this.showToastrMessage(this.message.lastUserMessage, '', ToasterType.Success);
                this.searchInterestRateDetails();
                this.entity.rate = new DecimalPipe('en-US').transform(this.entity.rate, "2.6-6");
                this.setButtonAccessFromActualPageMatrix();
            }
            else {
                this.isLoading = false;
                this.showMessage(this.message.lastUserMessage, UserMessages.showMessageTitle, this.message.userMessages);
            }
        },
            errData => {
                this.isLoading = false;
            });
    }

    private onClickCancel() {
        this.entity = new InterestRateEntity();
        this.mode = "";
        this.close();
    }

    private getPeriodForNextDay() {
        this.isPeriodVisible = false;
        this.searchModel = {
            financialIndexId: this.getItemValueFromContainer(this.financialIndexData, this.localvariables.selectedFinancialIndex),
            rateFrequencyId: this.getItemValueFromContainer(this.rateFrequencyData, this.localvariables.selectedRateFrequency),
            rateSourceId: this.getItemValueFromContainer(this.rateSourceData, this.localvariables.selectedRateSource),
        };
        this.isLoading = true;
        this.service.GetData(this.searchModel, this.controllerName, ApiActionName.GetFinancialInterestRateNextDay).subscribe(result => {
            if (result.json().message.status && result.json().entity !== null) {
                this.entity.period = result.json().entity.period;
                this.entity.dayId = result.json().entity.dayId;
                this.isPeriodVisible = result.json().entity.dayId === 0 ? true : false;
                this.isLoading = false;
            }
            else
                this.isLoading = false;

        }, errData => { this.isLoading = false; });

    }

    private checkFormValid() {
        if (this.entity.financialIndexId
            && this.entity.rateFrequencyId
            && this.entity.rateSourceId
            && this.entity.dayId
            && this.entity.rate)
            return false;
        else
            return true;
    }

    private openCalendarFlyoffSearch(searchMode) {
        this.flyOffSearchMode = searchMode;
        this.isOpenedSearch = true;
        this.isCalendarOpenSearch = true;
    }

    private closeSearch() {
        this.isOpenedSearch = false;
        this.isCalendarOpenSearch = false;
    }

    private periodSearchSelect() {
        if (!this.localvariables.frequency || !this.calendarSearchComponent.isChildComponentRowSelected) {
            this.localvariables.frequency = null;
            this.showMessage(UserMessages.okselectRecord);
            return;
        }
        else {
            this.calculatePeriod(this.localvariables.period, this.localvariables.frequency.trim())
            this.localvariables.period = null;
            this.getInputfocusElem();
            this.closeSearch();
        }
    }

    private onSelectCalendar(e) {
        this.localvariables.frequency = e.dataItem.frequency;
        this.localvariables.period = e.dataItem.period;
    }

    private selectCalendarDate(e) {
        this.calculatePeriod(e.dataItem.period, e.dataItem.frequency);
        this.getInputfocusElem();
        this.closeSearch();
    }

    private calculatePeriod(period: string, frequency: string) {
        var calendarDate = new Date(period);
        if ((this.mode === UserMessages.PageModeAdd || this.mode === UserMessages.PageModeEdit) && this.flyOffSearchMode != 's') {
            this.localvariables.selectedRateFrequency = frequency.trim();
            this.entity.dayId = parseInt(calendarDate.getFullYear().toString() + ("0" + (calendarDate.getMonth() + 1).toString()).slice(-2) + ("0" + calendarDate.getUTCDate().toString()).slice(-2));
            this.entity.period = this.displayDateFormat(frequency, calendarDate);
        }
        else {
            this.localvariables.selectedSearchRateFrequencyData = frequency.trim();
            this.searchModelEntity.dayId = parseInt(calendarDate.getFullYear().toString() + ("0" + (calendarDate.getMonth() + 1).toString()).slice(-2) + ("0" + calendarDate.getUTCDate().toString()).slice(-2));
            this.searchModelEntity.period = this.displayDateFormat(frequency, calendarDate);
        }
    }

    private displayDateFormat(frequency, calendarDate) {
        var formatDate = null;
        switch (frequency) {
            case 'DAILY':
                formatDate = this.setDateFormat(calendarDate) + " - " + this.setDateFormat(calendarDate);
                break;
            case 'WEEKLY':
                var weekStart = new Date(new Date(calendarDate).setDate(calendarDate.getUTCDate() - 6));
                formatDate = this.setDateFormat(weekStart) + " - " + this.setDateFormat(calendarDate);
                break;
            case 'MONTHLY':
                var monthStart = new Date(calendarDate.getFullYear(), calendarDate.getMonth(), 1);
                formatDate = this.setDateFormat(monthStart) + " - " + this.setDateFormat(calendarDate);
                break;
            case 'QUARTERLY':
                var quarterStart = new Date(calendarDate.getFullYear(), calendarDate.getMonth() - 2, 1);
                formatDate = this.setDateFormat(quarterStart) + " - " + this.setDateFormat(calendarDate);
                break;
            case 'YEARLY':
                var yearStart = new Date(calendarDate.getFullYear(), 0, 1);
                formatDate = this.setDateFormat(yearStart) + " - " + this.setDateFormat(calendarDate);
                break;
        }
        return formatDate;
    }

    private setDateFormat(displayDate) {
        return ("0" + (displayDate.getMonth() + 1).toString()).slice(-2) + "/" + ("0" + displayDate.getDate().toString()).slice(-2) + "/" + displayDate.getFullYear().toString()
    }


    private setFormFieldsOnAdd() {
        this.localvariables.selectedFinancialIndex = this.localvariables.selectedSearchFinancialIndexData;
        this.localvariables.selectedRateFrequency = this.localvariables.selectedSearchRateFrequencyData;
        this.localvariables.selectedRateSource = this.localvariables.selectedSearchRateSourceData;
        this.entity.financialIndexId = this.getItemValueFromContainer(this.financialIndexData, this.localvariables.selectedFinancialIndex);
        this.entity.rateFrequencyId = this.getItemValueFromContainer(this.rateFrequencyData, this.localvariables.selectedRateFrequency);
        this.entity.rateSourceId = this.getItemValueFromContainer(this.rateSourceData, this.localvariables.selectedRateSource);
        this.getPeriodForNextDay();
    }

    closeChild() {
        this.close();
        if (this.mode == UserMessages.PageModeAdd)
            this.entity = new Entity();
        if (this.selectedRow)
            this.onSelectrow(this.selectedRow);
    }

    public onReturnChild() {
        this.onReturn();
        if (this.mode == UserMessages.PageModeAdd)
            this.entity = new Entity();
    }

    public postClearFlyOffSearch(source) {
        this.searchModelEntity.dayId = null;
        this.searchModelEntity.period = null;
    }
}
export class Entity {
    financialIndexId: number;
    rateFrequencyId: number;
    rateSourceId: number;
    dayId: number;
    flag: number;
}
export class InterestRateEntity extends Entity {
    effectiveDate: string;
    expirationDate: string;
    rate: number;
    period: string;
}

export class LocalVariables {
    selectedFinancialIndex: string;
    selectedRateFrequency: string;
    selectedRateSource: string;
    selectedSearchFinancialIndexData: string;
    selectedSearchRateFrequencyData: string;
    selectedSearchRateSourceData: string;
    frequency: string;
    period: string;
}

export const interestRateGridModel = [
    {
        field: 'dayId',
        title: 'Day ID',
        hidden: true,
        filterable: false
    },
    {
        field: 'effectiveDate',
        title: 'Effective Date',
        width: 100,
        filterable: true,
        filter: "date",
        format: "{0:d}",
    }, {
        field: 'expirationDate',
        title: 'Expiration Date',
        width: 100,
        filterable: true,
        filter: "date",
        format: "{0:d}",
    }, {
        field: 'rate',
        title: 'Rate',
        width: 100,
        filterable: true
    }
];
