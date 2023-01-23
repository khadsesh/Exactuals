import { Component, Inject, ViewEncapsulation, NgZone, AfterViewInit, ViewContainerRef, ViewChild, DoCheck } from '@angular/core';
import { DatePipe, DecimalPipe } from '@angular/common';
import { Router, ActivatedRoute } from '@angular/router';
import { DialogService } from '@progress/kendo-angular-dialog';
import { GroupDescriptor, process, State } from '@progress/kendo-data-query';
import { GridComponent, GridDataResult, DataStateChangeEvent } from '@progress/kendo-angular-grid';
import { BaseComponent, ButtonPanelAccess, ItemData, ItemDataComplex } from '../../common/base.component';
import { Formats, ToasterType, UserMessages, ApiActionName, CodesGLItemConstants, GridSelectionMode, SystemCodeConstants, FinancialtblsCurrencyRateConstants } from '../../common/constants';
import { ParisDBService, AuthenticationService, AutocompleteService } from '../../../../providers/providers.component';
import { FormsModule, ControlValueAccessor } from '@angular/forms';
import { ToastsManager, ToastOptions } from 'ng2-toastr/ng2-toastr';
import { GlobalSettings } from '../../../config/global-settings';
import { CalendarSearchComponent } from "../../flyoffsearch/calendarsearch.component";

@Component({
    selector: 'financialtblscurrencyrate',
    templateUrl: './financialtblscurrencyrate.component.html',
    encapsulation: ViewEncapsulation.None,    
    host: {
        '(window:resize)': 'onWindowResize($event)'
    }
})

export class FinancialTblsCurrencyRateComponent extends BaseComponent {

    private columns = GridModel;
    private exchangeRateFrequencyTypeData: Array<ItemData>;
    private exchangeRateSourceTypeData: Array<ItemData>;
    private localvariables: LocalVariables;
    private startingPeriodTypeData: Array<ItemData>;
    private currencySymbolTypeData: Array<ItemDataComplex>;
    private isOpenedSearch: boolean = false;
    private isCalendarOpenSearch: boolean = false;
    private isPeriodVisible: boolean = true;
    private selectedFrequency: string
    public maskFormat: string = "9.999999";
    private flyoffSearchMode: string;
    @ViewChild(CalendarSearchComponent) calendarSearchComponent;

    constructor(public service: ParisDBService, public AutoService: AutocompleteService, public aservice: AuthenticationService, public _router: Router, private zone: NgZone, private _message: DialogService, private route: ActivatedRoute, public toastr: ToastsManager, vcr: ViewContainerRef, public toastrOptions: ToastOptions, private globalSettings: GlobalSettings) {
        super(_router, aservice, _message, toastr, vcr, toastrOptions, service);
        this.isLoading = true;
        this.localvariables = new LocalVariables();
        this.FillAutoComplete();
    }

    ngOnInit() {
        this.panSizeMarginForChildPage = 4;
        this.SetSpliterHeight(window.innerHeight);
        this.windowCurrentHeight = window.innerHeight;
        this.entity = new Entity();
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

    private FillAutoComplete() {
        this.getExchangeRatefrequencyTypeList();
        this.getExchangeRateSourceTypeList();
        this.getCurrencyTypeList();
    }

    private getExchangeRatefrequencyTypeList() {
        this.AutoService.GetListItemData({ itemValue: 0, itemData: SystemCodeConstants.EXCHANGE_RATE_FREQ }, ApiActionName.GetSystemCodeList).subscribe(result => {
            this.exchangeRateFrequencyTypeData = result.json();
            this.isLoading = false;
        }, errData => { this.isLoading = false; });
    }

    private getExchangeRateSourceTypeList() {
        this.AutoService.GetListItemData({ itemValue: 0, itemData: SystemCodeConstants.EXCHANGE_RATE_SOURCE }, ApiActionName.GetSystemCodeList).subscribe(result => {
            this.exchangeRateSourceTypeData = result.json();
        }, errData => { });
    }

    private getCurrencyTypeList() {
        this.AutoService.GetListItemData({ itemValue: 0, itemData: SystemCodeConstants.CRCY }, ApiActionName.GetComplexSystemCodeList).subscribe(result => {
            this.currencySymbolTypeData = result.json();
        }, errData => { });
    }

    private getFinancialTablesCurrencyRates() {
        this.isLoading = true;
        this.service.GetData(
            {
                exchangeRateFrequencyCode: this.localvariables.selectedSearchExchangeRateFrequencyValue,
                exchangeRateSourceCode: this.localvariables.selectedSearchExchangeRateSourceValue,
                dayId: this.localvariables.selectedSearchStartingPeriodValue
            }
            , this.controllerName, ApiActionName.GetFinancialTablesCurrencyRates).subscribe(result => {
                this.isLoading = false;
                if (result.json().message.status) {
                    this.GridResult = result.json().entityList;
                    this.setButtonPanelAccess(false, false, true);
                    var datePipe = new DatePipe('en-US');
                    var format = new DecimalPipe('en-US');
                    this.GridResult.forEach((d) => {
                        if (d.usdEquivalent != null)
                            d.usdEquivalent = format.transform(d.usdEquivalent, "1.6-6");
                        if (d.otherCurrency != null)
                            d.otherCurrency = format.transform(d.otherCurrency, "1.6-6");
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
                    this.showMessage(result.json().message.lastUserMessage);
                }
            },
            errData => { this.isLoading = false; });
    }

    private getFinancialTablesCurrencyDetail() {
        this.isLoading = true;
        this.entity.exchangeRateFrequencyCode = this.localvariables.selectedSearchExchangeRateFrequencyValue;
        this.entity.exchangeRateSourceCode = this.localvariables.selectedSearchExchangeRateSourceValue;
        this.service.GetData(this.entity, this.controllerName, ApiActionName.GetFinancialTablesCurrencyDetail).subscribe(result => {
            if (result.json().message.status) {
                this.isLoading = false;
                this.entity = result.json().entity;
                this.localvariables.selectedExchangeRateFrequencyValue = this.localvariables.selectedSearchExchangeRateFrequencyValue;
                this.localvariables.selectedExchangeRateSourceValue = this.localvariables.selectedSearchExchangeRateSourceValue;
                this.localvariables.selectedCurrencySymbolValue = this.entity.currencycode;
                this.localvariables.selectedStartingPeriodValue = this.localvariables.selectedSearchStartingPeriodValue;
                this.entity.usdEquivalent = new DecimalPipe('en-US').transform(this.entity.usdEquivalent, "1.6-6");
            }
            else {
                this.showMessage(result.json().message.lastUserMessage);
                this.isLoading = false;
            }
        },
            errData => { this.isLoading = false; });
    }

    private getNextDateInterval() {
        this.isPeriodVisible = false;

        if (!this.localvariables.selectedExchangeRateFrequencyValue || !this.localvariables.selectedExchangeRateSourceValue) {
            return;
        }
        this.isLoading = true;
        this.service.GetData(
            {
                exchangeRateFrequencyCode: this.localvariables.selectedExchangeRateFrequencyValue,
                exchangeRateSourceCode: this.localvariables.selectedExchangeRateSourceValue
            }, this.controllerName, ApiActionName.GetNextDateInterval).subscribe(result => {
                if (result.json().message.status) {
                    this.isLoading = false;
                    this.entity.financialTblsNextTableEntity = new FinancialTblsNextTableEntity();
                    this.entity.financialTblsNextTableEntity.conversionDate = result.json().entity.conversionDate;
                    this.entity.financialTblsNextTableEntity.dayId = result.json().entity.dayId;
                    var periodId = new Number(this.entity.financialTblsNextTableEntity.dayId).toString();
                    this.isPeriodVisible = (parseInt(periodId.slice(0, 4)) < new Date().getUTCFullYear() || periodId === null || periodId === undefined || periodId === '') ? true : false;
                    this.localvariables.selectedStartingPeriodData = this.isPeriodVisible ? "" : this.entity.financialTblsNextTableEntity.conversionDate;
                    this.localvariables.selectedStartingPeriodValue = this.isPeriodVisible ? "" : periodId;
                    this.getInputfocusElem();
                }
                else {
                    this.showMessage(result.json().message.lastUserMessage);
                    this.isLoading = false;
                }
            },
            errData => { this.isLoading = false; });
    }

    private insertUpdateCurrencyDetails() {
        this.entity.exchangeRateFrequencyCode = this.localvariables.selectedExchangeRateFrequencyValue;
        this.entity.exchangeRateSourceCode = this.localvariables.selectedExchangeRateSourceValue;
        this.entity.currencycode = this.localvariables.selectedCurrencySymbolValue;
        this.entity.dayId = this.localvariables.selectedStartingPeriodValue;
        this.entity.Flag = this.mode == UserMessages.PageModeAdd ? this.ActionFlags.Add : this.ActionFlags.Update;
        this.service.InsertUpdateData(this.entity, this.controllerName).subscribe(result => {
            this.disableSaveButton = false;
            this.isLoading = false;
            this.message = result.json();
            if (this.message.status) {
                this.getFinancialTablesCurrencyRates();
                this.entity.usdEquivalent = new DecimalPipe('en-US').transform(this.entity.usdEquivalent, "1.6-6");
                this.mode = null;
                this.close();
                this.showToastrMessage(this.message.lastUserMessage, '', ToasterType.Success);
                this.setButtonAccessFromActualPageMatrix();
            }
            else
                this.showMessage(this.message.lastUserMessage, UserMessages.showMessageTitle, this.message.userMessages);
        },
            function (error) {
                this.isLoading = false;
            });
    }

    private onExchangeRateFrequencyChange(value: any) {
        this.localvariables.selectedSearchStartingPeriodData = null;
        this.localvariables.selectedSearchStartingPeriodValue = null;
        this.entity.exchangeRateFrequencyCode = this.localvariables.selectedSearchExchangeRateFrequencyValue = value;
        this.selectedFrequency = "";
        if (value) {
            this.localvariables.selectedSearchExchangeRateFrequencyData = this.exchangeRateFrequencyTypeData.length > 0 ? this.exchangeRateFrequencyTypeData.find(i => i.itemValue == value).itemData : null;
            this.selectedFrequency = this.localvariables.selectedSearchExchangeRateFrequencyData;
        }
    }

    private onExchangeRateFrequencyChangeUpdate(value: any) {
        this.entity.exchangeRateFrequencyCode = this.localvariables.selectedExchangeRateFrequencyValue = value;
        if (value && this.mode === UserMessages.PageModeAdd) {
            this.localvariables.selectedExchangeRateFrequencyData = this.exchangeRateFrequencyTypeData.length != null ? this.exchangeRateFrequencyTypeData.find(i => i.itemValue == value).itemData : null;
            this.selectedFrequency = this.localvariables.selectedExchangeRateFrequencyData;
            this.getNextDateInterval();
        }
    }

    private onExchangeRateSourceChange(value: any) {
        if (value) {
            this.entity.exchangeRateSourceCode = this.localvariables.selectedSearchExchangeRateSourceValue = value;
            this.localvariables.selectedSearchExchangeRateSourceData = this.exchangeRateSourceTypeData.length != null ? this.exchangeRateSourceTypeData.find(i => i.itemValue == value).itemData : null;
        }
        else {
            this.entity.exchangeRateSourceCode = null;
            this.localvariables.selectedSearchExchangeRateSourceData = "";
            this.localvariables.selectedSearchExchangeRateSourceValue = "";
        }
    }

    private onExchangeRateSourceChangeUpdate(value: any) {
        this.entity.exchangeRateSourceCode = this.localvariables.selectedExchangeRateSourceValue = value;
        if (value) {
            this.localvariables.selectedExchangeRateSourceData = this.exchangeRateSourceTypeData.length != null ? this.exchangeRateSourceTypeData.find(i => i.itemValue == value).itemData : null;
            if (value && this.mode === UserMessages.PageModeAdd) {
                this.getNextDateInterval();
            }
        }
        this.localvariables.selectedExchangeRateSourceData = "";
    }

    private onCurrencySymbolChange(value: any) {
        if (value) {
            var currency = this.entity.commonCode === null ? null : this.currencySymbolTypeData.find(i => i.itemValue === value);
            this.localvariables.selectedCurrencySymbolValue = currency.itemValue;
            this.localvariables.currencyDescription = currency.itemAbbreviation;
            this.localvariables.selectedCurrencySymbolData = currency.itemData;
        }
        else {
            this.localvariables.selectedCurrencySymbolValue = null;
            this.localvariables.currencyDescription = null;
            this.localvariables.selectedCurrencySymbolData = '';
        }
    }

    private onBlurUsdToCurrencyChange(value: any) {
        if (this.entity && this.entity.usdEquivalent && this.entity.usdEquivalent != 0) {
            this.entity.otherCurrency = (1 / this.entity.usdEquivalent).toFixed(this.currencyPrecision);
            this.getInputfocusElem();
        }
    }

    private onBlurCurrencyToUsdChange(value: any) {
        if (this.entity && this.entity.otherCurrency && this.entity.otherCurrency != 0) {
            this.entity.usdEquivalent = (1 / this.entity.otherCurrency).toFixed(this.currencyPrecision);
            this.getInputfocusElem();
        }
    }

    private onClickAdd() {
        this.mode = UserMessages.PageModeAdd;
        this.entity = new Entity();
        this.entity.Flag = this.ActionFlags.Add;
        this.SetLocalVariablesFromEntity();
        this.setTogglePanel(true, true, true);
        this.ChangePanSizeToMin();
        this.isPeriodVisible = false;
        this.getNextDateInterval();
        this.disableAllButtons();
        this.selectedRow = null;
        this.highlightedRows = [];
    }

    private onClickUpdate() {
        if (this.selectedRow) {
            this.setTogglePanel(true, true, true);
            this.ChangePanSizeToMin();
            this.entity.Flag = this.ActionFlags.Update;
            this.mode = UserMessages.PageModeEdit;
            this.SetLocalVariablesFromEntity();
            this.isPeriodVisible = false;
            this.disableAllButtons();
        }
        else {
            this.entity = new Entity();
            this.showMessage(UserMessages.OnEditNoRecordSelectedError);
        }
    }

    private onSelectrow(e) {
        this.selectedRow = e;
        this.ChangePanSizeToHalf();
        this.entity = e.dataItem;
        var period = this.entity.dayId.toString().slice(4, 6) + "/" + this.entity.dayId.toString().slice(6, 8) + "/" + this.entity.dayId.toString().substr(0, 4);
        this.localvariables.selectedStartingPeriodData = this.displayDateFormat(this.localvariables.selectedSearchExchangeRateFrequencyData, new Date(period));
        this.getFinancialTablesCurrencyDetail();
        this.setTogglePanel(true, true, false);
    }

    private onDoubleClick(e) {
        this.selectedRow = e;
        this.ChangePanSizeToMin();
        this.entity = e.dataItem;
        var period = this.entity.dayId.toString().slice(4, 6) + "/" + this.entity.dayId.toString().slice(6, 8) + "/" + this.entity.dayId.toString().substr(0, 4);
        this.localvariables.selectedStartingPeriodData = this.displayDateFormat(this.localvariables.selectedSearchExchangeRateFrequencyData, new Date(period));
        this.getFinancialTablesCurrencyDetail();
        this.setTogglePanel(true, true, false);
    }

    private onClickRetrieve() {
        this.mode=null;
        this.getFinancialTablesCurrencyRates();
    }

    private onClickSave() {
        this.insertUpdateCurrencyDetails();
    }

    private onClickApply() {
        if (this.entity && !this.entity.otherCurrency) {
            this.entity.otherCurrency = 1 / this.entity.usdEquivalent
        }
        else if (this.entity && !this.entity.usdEquivalent) {
            this.entity.usdEquivalent = 1 / this.entity.otherCurrency
        }
    }

    private SetLocalVariablesFromEntity() {
        if (this.mode == UserMessages.PageModeEdit) {
            this.localvariables.selectedExchangeRateSourceData = this.entity.exchangeRateSourceDescription;
            this.localvariables.selectedExchangeRateFrequencyData = this.entity.exchangeRateFrequencyDescription;
            var currency = this.entity.commonCode === null ? null : this.currencySymbolTypeData.find(i => i.itemData.trim() === (this.entity.commonCode.trim()));
            if (currency){
            this.localvariables.selectedCurrencySymbolValue = currency.itemValue;
            this.localvariables.currencyDescription = currency.itemAbbreviation;
            }
            this.localvariables.selectedCurrencySymbolData = this.entity.commonCode;
            this.localvariables.selectedExchangeRateFrequencyValue = this.entity.exchangeRateFrequencyDescription === null ? "" : this.exchangeRateFrequencyTypeData.find(i => i.itemData.trim() === (this.entity.exchangeRateFrequencyDescription.trim())).itemValue;
        }

        else if (this.mode == UserMessages.PageModeAdd) {
            this.localvariables.currencyDescription = "";
            this.localvariables.selectedCurrencySymbolValue = "";
            this.localvariables.selectedCurrencySymbolData = "";
            this.localvariables.selectedExchangeRateSourceData = this.localvariables.selectedSearchExchangeRateSourceData;
            this.localvariables.selectedExchangeRateSourceValue = this.getItemValueFromContainer(this.exchangeRateSourceTypeData, this.localvariables.selectedSearchExchangeRateSourceData);
            this.localvariables.selectedExchangeRateFrequencyData = this.localvariables.selectedSearchExchangeRateFrequencyData;
            this.localvariables.selectedExchangeRateFrequencyValue = this.getItemValueFromContainer(this.exchangeRateFrequencyTypeData, this.localvariables.selectedExchangeRateFrequencyData);
        }
    }

    private openCalendarFlyoffSearch(searchMode) {
        this.flyoffSearchMode = searchMode;
        this.isOpenedSearch = true;
        this.isCalendarOpenSearch = true;
    }

    private closeSearch() {
        this.isOpenedSearch = false;
        this.isCalendarOpenSearch = false;
    }

    private onSelectCalendar(e) {
        this.entity = e.dataItem;
    }

    private selectCalendarDate(e) {
        this.calculatePeriod(e.dataItem.period, e.dataItem.frequency);
        this.getInputfocusElem();
        this.closeSearch();
    }

    private currencyRateSelect() {
        if (!(this.entity && this.entity.frequency) || !this.calendarSearchComponent.isChildComponentRowSelected) {
            this.showMessage(UserMessages.okselectRecord);
            return false;
        }
        this.calculatePeriod(this.entity.period, this.entity.frequency.trim())
        this.entity.frequency = null;
        this.getInputfocusElem();
        this.closeSearch();
    }

    private calculatePeriod(period: string, frequency: string) {
        var calendarDate = new Date(period);
        if ((this.mode === UserMessages.PageModeAdd || this.mode === UserMessages.PageModeEdit) && this.flyoffSearchMode != 's') {
            this.localvariables.selectedExchangeRateFrequencyData = frequency.trim();
            this.localvariables.selectedStartingPeriodValue = calendarDate.getFullYear().toString() + ("0" + (calendarDate.getMonth() + 1).toString()).slice(-2) + ("0" + calendarDate.getUTCDate().toString()).slice(-2);
            this.localvariables.selectedStartingPeriodData = this.displayDateFormat(frequency, calendarDate);
        }
        else {
            this.localvariables.selectedSearchExchangeRateFrequencyData = frequency.trim();
            this.localvariables.selectedSearchStartingPeriodValue = calendarDate.getFullYear().toString() + ("0" + (calendarDate.getMonth() + 1).toString()).slice(-2) + ("0" + calendarDate.getDate().toString()).slice(-2);
            this.localvariables.selectedSearchStartingPeriodData = this.displayDateFormat(frequency, calendarDate);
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

    private checkFormValid() {
        if (!this.localvariables.selectedExchangeRateFrequencyValue
            || !this.localvariables.selectedExchangeRateSourceValue
            || !this.localvariables.selectedCurrencySymbolValue
            || !this.entity.usdEquivalent
            || !this.entity.otherCurrency)
            return true;
        else
            return false;
    }

    private closeChild() {
        this.close();
        if (this.selectedRow)
            this.onSelectrow(this.selectedRow);
    }

    public postClearFlyOffSearch(source) {
        switch (source) {
            case "searchStartingPeriod":
                this.localvariables.selectedSearchStartingPeriodValue = null;
                break;
            case "startingPeriod":
                this.localvariables.selectedStartingPeriodValue = null;
                break;
            default: break;
        }
    }
}

const GridModel = [
    {
        field: 'dayId',
        title: 'dayId',
        filterable: false,
        hidden: true
    },
    {
        field: 'currencycode',
        title: 'currencycode',
        width: 0,
        filterable: true,
        hidden: true
    },
    {
        field: 'effectiveDate',
        title: 'Effective Date',
        width: 120,
        filterable: true,
        filter: "date",
        format: "{0:d}",
    }, {
        field: 'expirationDate',
        title: 'Expiration Date',
        width: 120,
        filterable: true,
        filter: "date",
        format: "{0:d}",
    }, {
        field: 'commonCode',
        title: 'Currency Symbol',
        width: 120,
        filterable: true
    }, {
        field: 'systemCodeDescription',
        title: 'Description',
        width: 150,
        filterable: true
    }, {
        field: 'usdEquivalent',
        title: 'USD to Other Currency',
        width: 150,
        filterable: true
    }, {
        field: 'otherCurrency',
        title: 'Other Currency to USD',
        width: 150,
        filterable: true
    },
    {
        field: 'exchangeRateUnit',
        title: 'Rate Unit',
        width: 150,
        filterable: true
    }
]

class Entity {
    dayId: number;
    exchangeRateFrequencyDescription: string;
    exchangeRateFrequencyCode: string;
    exchangeRateSourceDescription: string;
    exchangeRateSourceCode: number;
    commonCode: string;
    systemCodeDescription: string;
    usdEquivalent: number;
    otherCurrency: number;
    currencycode: number;
    effectiveDate: string;
    expirationDate: string;
    exchangeRateUnit: number;
    financialTblsNextTableEntity: FinancialTblsNextTableEntity;
    Flag: number;
};

class FinancialTblsNextTableEntity {
    dayId: number;
    conversionDate: string;
}

class LocalVariables {
    selectedExchangeRateFrequencyData: string;
    selectedExchangeRateFrequencyValue: string;
    selectedSearchExchangeRateFrequencyData: string
    selectedSearchExchangeRateFrequencyValue: string
    selectedExchangeRateSourceData: string;
    selectedExchangeRateSourceValue: string;
    selectedSearchExchangeRateSourceData: string;
    selectedSearchExchangeRateSourceValue: string;
    selectedStartingPeriodData: string;
    selectedStartingPeriodValue: string;
    selectedCurrencySymbolData: string;
    selectedCurrencySymbolValue: string;
    selectedSearchStartingPeriodData: string;
    selectedSearchStartingPeriodValue: string;
    currencyDescription: string = "";
}
