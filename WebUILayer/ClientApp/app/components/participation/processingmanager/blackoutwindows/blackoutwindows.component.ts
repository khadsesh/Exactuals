import { Component, ViewContainerRef, Router, Renderer2 } from '../../../angular.component';
import { BaseComponent, ItemData } from '../../../common/base.component';
import { ParisDBService, AuthenticationService, AutocompleteService } from '../../../../../providers/providers.component';
import { DialogService } from '../../../kendo.component';
import { GlobalSettings } from '../../../../config/global-settings';
import { ToastsManager, ToastOptions } from 'ng2-toastr/ng2-toastr';
import { ApiActionName, Formats } from '../../../common/constants';
import { forkJoin } from 'rxjs/observable/forkJoin';

@Component({
    selector: 'blackoutwindows',
    templateUrl: './blackoutwindows.component.html',
    host: { '(window:resize)': 'onWindowResize($event)' }
})

export class BlackoutWindowsComponent extends BaseComponent {
    private autoDataSource: AutoDataSource;

    constructor(public _router: Router, public aservice: AuthenticationService, public _message: DialogService, public toastr: ToastsManager, public vcr: ViewContainerRef, public toastrOptions: ToastOptions, private globalSettings: GlobalSettings, public service: ParisDBService, private autoservice: AutocompleteService, private renderer: Renderer2) {
        super(_router, aservice, _message, toastr, vcr, toastrOptions, service);
        this.renderer.addClass(document.body, "app-full-view");
        this.isLoading = true;
        this.entity = new Entity();
        this.searchModel = [];
        this.autoDataSource = new AutoDataSource();
    }

    ngDoCheck() {
        this.config.height = this.setGridViewHeight(50);
    }

    ngOnInit() {
        this.globalSettings.routeWinIdMapping = [];
        this.globalSettings.routeWinIdMapping.push({ routeLink: this.currenturl, winid: 0, winidencrypted: null, buttonpanelaccess: null, pageName: "Blackout Windows" });
        this.setWindowAccessId(this.globalSettings);
        this.SetSpliterHeight(window.innerHeight);
        this.fillAutocomplete();
    }

    private fillAutocomplete() {
        this.isLoading = true;
        forkJoin([this.service.SearchData({}, this.controllerName),
        this.autoservice.GetListItemData({}, ApiActionName.GetOrdinalNumberList),
        this.autoservice.GetListItemData({}, ApiActionName.GetWeekdaysList),
        this.autoservice.GetListItemData({}, ApiActionName.GetEndingAsOfList),
        this.autoservice.GetListItemData({}, ApiActionName.GetRecurringTypeList)]).subscribe(results => {
            this.bindGrid(results[0]);
            this.autoDataSource.monthlyFrequencyList = results[1].json();
            this.autoDataSource.yearlyFrequencyList = results[1].json();
            this.autoDataSource.monthlyWeekdayList = results[2].json();
            this.autoDataSource.yearlyWeekdayList = results[2].json();
            this.autoDataSource.yearlyEveryMonthList = results[3].json();
            this.autoDataSource.yearlymonthList = results[3].json();
            this.autoDataSource.recurrTypeList = results[4].json();
            this.isLoading = false;
        }, errData => { this.isLoading = false });
    }

    private bindAutoCompleteValues() {
        this.entity.monthlyFrequencyDesc = this.getItemData(this.autoDataSource.monthlyFrequencyList, this.entity.monthlyRecurTheOrdinals);
        this.entity.monthlyWeekDesc = this.getItemData(this.autoDataSource.monthlyWeekdayList, this.entity.monthlyRecurTheWeek);
        this.entity.yearlyEveryMonthDesc = this.getItemData(this.autoDataSource.yearlyEveryMonthList, this.entity.yearlyRecurEveryMonth);
        this.entity.yearlyFrequencyDesc = this.getItemData(this.autoDataSource.yearlyFrequencyList, this.entity.yearlyRecurTheOrdinals);
        this.entity.yearlyWeekDesc = this.getItemData(this.autoDataSource.yearlyWeekdayList, this.entity.yearlyRecurTheWeek);
        this.entity.yearlyMonthDesc = this.getItemData(this.autoDataSource.yearlymonthList, this.entity.yearlyRecurTheMonth);
    }

    private bindRadioButtons() {
        let event: any = {};
        event.currentTarget = {};
        event.currentTarget.value = this.entity.recurEndOption = this.entity.recurNoEndDate ? "1" : this.entity.recurEndAfter ? "2" : this.entity.recurWithEndDate ? "3" : "3";
        this.OnRecurEndOptionChange(event);
        event.currentTarget.value = this.entity.recurDailyOption = this.entity.dailyRecurDay == true ? "Every" : this.entity.dailyEveryWeekday == true ? "EveryWeekday" : "Every";
        this.onRecurDailyOptionChange(event);
        event.currentTarget.value = this.entity.recurMonthlyOption = this.entity.monthlyRecurDay == "1" ? "Day" : "The";
        this.onRecurMonthlyOptionChange(event);
        event.currentTarget.value = this.entity.recurYearlyOption = this.entity.yearlyRecurEvery == true ? "Every" : "The";
        this.onRecurYearlyOptionChange(event);
    }

    private onRecurrTypeChange(value) {
        this.searchModel.recurrType = value ? value : null;
        this.searchModel.selectedRecurrTypeData = this.getItemData(this.autoDataSource.recurrTypeList, value);
    }

    private onClickSearch() {
        this.getGridData(this.searchModel);
    }

    private onClickReset() {
        this.entity = new Entity();
        this.searchModel = [];
        this.onClickResetSearch(this.globalSettings, this.renderer);
        this.getGridData(this.searchModel);
    }

    public postonSelectGridRow(e) {
        this.getGridSelectedRecord({ blackoutId: this.entity.blackoutId });
    }

    public postSelectedRecord() {
        if (this.entity.recurrType == "One Time") {
            this.entity.monthlyRecurTheOrdinals = 1;
            this.entity.monthlyRecurTheWeek = 2;
            this.entity.yearlyRecurEveryMonth = 1;
            this.entity.yearlyRecurTheOrdinals = 1;
            this.entity.yearlyRecurTheWeek = 2;
            this.entity.yearlyRecurTheMonth = 1;
        }
        if (this.entity.recurrType == "Daily") {
            this.entity.monthlyRecurDay = "1";
            this.entity.monthlyRecurTheOrdinals = 1;
            this.entity.monthlyRecurTheWeek = 2;
            this.entity.yearlyRecurEvery = true;
            this.entity.yearlyRecurEveryMonth = 1;
            this.entity.yearlyRecurTheOrdinals = 1;
            this.entity.yearlyRecurTheWeek = 2;
            this.entity.yearlyRecurTheMonth = 1;
        }
        if (this.entity.recurrType == "Weekly") {
            this.entity.dailyRecurDay = true;
            this.entity.monthlyRecurDay = "1";
            this.entity.monthlyRecurTheOrdinals = 1;
            this.entity.monthlyRecurTheWeek = 2;
            this.entity.yearlyRecurEvery = true;
            this.entity.yearlyRecurEveryMonth = 1;
            this.entity.yearlyRecurTheOrdinals = 1;
            this.entity.yearlyRecurTheWeek = 2;
            this.entity.yearlyRecurTheMonth = 1;
        }
        if (this.entity.recurrType == "Monthly") {
            this.entity.dailyRecurDay = true;
            this.entity.yearlyRecurEvery = true;
            this.entity.yearlyRecurEveryMonth = 1;
            this.entity.yearlyRecurTheOrdinals = 1;
            this.entity.yearlyRecurTheWeek = 2;
            this.entity.yearlyRecurTheMonth = 1;
            if (this.entity.monthlyRecurDay == "1") {
                this.entity.monthlyRecurTheOrdinals = 1;
                this.entity.monthlyRecurTheWeek = 2;
            }
        }
        if (this.entity.recurrType == "Yearly") {
            this.entity.dailyRecurDay = true;
            this.entity.monthlyRecurDay = "1";
            this.entity.monthlyRecurTheOrdinals = 1;
            this.entity.monthlyRecurTheWeek = 2;
            if (this.entity.yearlyRecurEvery == true) {
                this.entity.yearlyRecurTheOrdinals = 1;
                this.entity.yearlyRecurTheWeek = 2;
                this.entity.yearlyRecurTheMonth = 1;
            }
            else
                this.entity.yearlyRecurEveryMonth = 1;
        }
        if (this.entity.recurStartTimeFormatted == "00:00:00") {
            this.entity.recurStartTime = null;
            this.entity.recurStartTimeFormatted = null;
        }
        if (this.entity.recurEndTimeFormatted == "00:00:00") {
            this.entity.recurEndTime = null;
            this.entity.recurEndTimeFormatted = null;
        }
        this.entity.startWindowDate = this.ConvertToDateFormat(this.entity.startWindow);
        this.entity.startWindowDt = this.ConvertToStringDateFormatFullLength(this.entity.startWindowDate);
        this.entity.startWindowTime = this.ConvertToDateFormat(this.entity.startWindow);
        this.entity.endWindowDate = this.ConvertToDateFormat(this.entity.endWindow);
        this.entity.endWindowDt = this.ConvertToStringDateFormatFullLength(this.entity.endWindowDate);
        this.entity.endWindowTime = this.ConvertToDateFormat(this.entity.endWindow);
        this.entity.startWindowTm = this.entity.startWindowDate ? this.ConvertToStringTimeFormat(this.entity.startWindowDate.toTimeString(), true) : null;
        this.entity.endWindowTm = this.entity.endWindowDate ? this.ConvertToStringTimeFormat(this.entity.endWindowDate.toTimeString(), true) : null;
        this.entity.recurRangeStartDate = this.ConvertToDateFormat(this.entity.recurRangeStartDateFormatted);
        this.entity.recurRangeStartDateFormatted = this.ConvertToStringDateFormatFullLength(this.entity.recurRangeStartDate);
        this.entity.recurRangeEndDate = this.ConvertToDateFormat(this.entity.recurRangeEndDateFormatted);
        this.entity.recurRangeEndDateFormatted = this.ConvertToStringDateFormatFullLength(this.entity.recurRangeEndDate);
        if (this.entity.recurStartTimeFormatted && this.entity.recurEndTimeFormatted) {
            this.entity.recurStartTime = this.ConvertToDateFormat(this.entity.recurRangeStartDateFormatted + " " + this.entity.recurStartTimeFormatted);
            this.entity.recurStartTimeFormatted = this.entity.isRecur ? this.ConvertToStringTimeFormat(this.entity.recurStartTimeFormatted, false) : "";
            this.entity.recurEndTime = this.ConvertToDateFormat(this.entity.recurRangeEndDateFormatted + " " + this.entity.recurEndTimeFormatted);
            this.entity.recurEndTimeFormatted = this.entity.isRecur ? this.ConvertToStringTimeFormat(this.entity.recurEndTimeFormatted, false) : "";
        }
        this.bindRadioButtons();
        this.bindAutoCompleteValues();
    }

    private onChangeStartDate(value) {
        this.entity.startWindowDate = value;
        this.entity.startWindowDt = value ? this.ConvertToStringDateFormatFullLength(value) : null;
    }

    private onClearStartDate() {
        this.entity.startWindowDate = this.entity.startWindowDt = null;
    }

    private onChangeEndDate(value) {
        this.entity.endWindowDate = value;
        this.entity.endWindowDt = value ? this.ConvertToStringDateFormatFullLength(value) : null;
    }

    private onClearEndDate() {
        this.entity.endWindowDt = this.entity.endWindowDate = null;
    }

    private onChangeStartTime(value) {
        this.entity.startWindowTime = value;
        this.entity.startWindowTm = value ? this.ConvertToStringTimeFormat(value.toTimeString(), true) : null;
    }

    private onChangeEndTime(value) {
        this.entity.endWindowTime = value;
        this.entity.endWindowTm = value ? this.ConvertToStringTimeFormat(value.toTimeString(), true) : null;
    }

    private onChangeRecurStartTime(value) {
        this.entity.recurStartTime = value;
        this.entity.recurStartTimeFormatted = value ? this.ConvertToStringTimeFormat(value.toTimeString(), false) : null;
    }

    private onChangeRecurEndTime(value) {
        this.entity.recurEndTime = value;
        this.entity.recurEndTimeFormatted = value ? this.ConvertToStringTimeFormat(value.toTimeString(), false) : null;
    }

    private onChangeRecurStartDate(value) {
        this.entity.recurRangeStartDate = value;
        this.entity.recurRangeStartDateFormatted = value ? this.ConvertToStringDateFormatFullLength(value) : null;
    }

    private onClearRecurStartDate() {
        this.entity.recurRangeStartDate = this.entity.recurRangeStartDateFormatted = null;
    }

    private onChangeRecurEndDate(value) {
        this.entity.recurRangeEndDate = value;
        this.entity.recurRangeEndDateFormatted = value ? this.ConvertToStringDateFormatFullLength(value) : null;
    }

    private onClearRecurEndDate() {
        this.entity.recurRangeEndDate = this.entity.recurRangeEndDateFormatted = null;
    }

    private onMonthlyFrequencyChange(value) {
        this.entity.monthlyRecurTheOrdinals = value ? value : null;
        this.entity.monthlyFrequencyDesc = this.getItemDataFromContainer(this.autoDataSource.monthlyFrequencyList, value);
    }

    private onMonthlyWeekDayChange(value) {
        this.entity.monthlyRecurTheWeek = value ? value : null;
        this.entity.monthlyWeekDesc = this.getItemDataFromContainer(this.autoDataSource.monthlyWeekdayList, value);
    }

    private onYearlyEveryMonthChange(value) {
        this.entity.yearlyRecurEveryMonth = value ? value : null;
        this.entity.yearlyEveryMonthDesc = this.getItemDataFromContainer(this.autoDataSource.yearlyEveryMonthList, value);
    }

    private onYearlyFrequencyChange(value) {
        this.entity.yearlyRecurTheOrdinals = value ? value : null;
        this.entity.yearlyFrequencyDesc = this.getItemDataFromContainer(this.autoDataSource.yearlyFrequencyList, value);
    }

    private onYearlyWeekDayChange(value) {
        this.entity.yearlyRecurTheWeek = value ? value : null;
        this.entity.yearlyWeekDesc = this.getItemDataFromContainer(this.autoDataSource.yearlyWeekdayList, value);
    }

    private onYearlyMonthChange(value) {
        this.entity.yearlyRecurTheMonth = value ? value : null;
        this.entity.yearlyMonthDesc = this.getItemDataFromContainer(this.autoDataSource.yearlymonthList, value);
    }

    private OnRecurEndOptionChange(event) {
        switch (event.currentTarget.value) {
            case "1":
                this.entity.recurNoEndDate = true;
                this.entity.recurEndAfter = false;
                this.entity.recurWithEndDate = false;
                break;
            case "2":
                this.entity.recurNoEndDate = false;
                this.entity.recurEndAfter = true;
                this.entity.recurWithEndDate = false;
                break;
            case "3":
                this.entity.recurNoEndDate = false;
                this.entity.recurEndAfter = false;
                this.entity.recurWithEndDate = true;
                break;
            default: break;
        }
    }

    private onRecurDailyOptionChange(event) {
        switch (event.currentTarget.value) {
            case "Every":
                this.entity.dailyRecurDay = true;
                this.entity.dailyEveryWeekday = false;
                break;
            case "EveryWeekday":
                this.entity.dailyRecurDay = false;
                this.entity.dailyEveryWeekday = true;
                break;
            default: break;
        }
    }

    private onRecurMonthlyOptionChange(event) {
        switch (event.currentTarget.value) {
            case "Day":
                this.entity.monthlyRecurDay = "1";
                this.entity.monthlyRecurThe = false;
                break;
            case "The":
                this.entity.monthlyRecurDay = "";
                this.entity.monthlyRecurThe = true;
                break;
            default: break;
        }
    }

    private onRecurYearlyOptionChange(event) {
        switch (event.currentTarget.value) {
            case "Every":
                this.entity.yearlyRecurEvery = true;
                this.entity.yearlyRecurThe = false;
                break;
            case "The":
                this.entity.yearlyRecurEvery = false;
                this.entity.yearlyRecurThe = true;
                break;
            default: break;
        }
    }

    private onClickDelete() {
        this.onClickDeleteRecord();
    }

    private setDefaults() {
        this.entity.recurEndAfterOccurences = this.mode == "Edit" ? 0 : 1;
        this.entity.recurrType = "One Time";
        this.entity.dailyRecurDay = this.mode == "Edit" ? true : false;
        this.entity.dailyRecurEveryNumberOfDays = this.mode == "Edit" ? 0 : 1;
        this.entity.dailyEveryWeekday = false;
        this.entity.weeklyRecurEveryNumberOfWeeks = this.mode == "Edit" ? 0 : 1;
        this.entity.weeklyRecurMonday = false;
        this.entity.weeklyRecurTuesday = false;
        this.entity.weeklyRecurWednesday = false;
        this.entity.weeklyRecurThursday = false;
        this.entity.weeklyRecurFriday = false;
        this.entity.weeklyRecurSaturday = false;
        this.entity.weeklyRecurSunday = false;
        this.entity.monthlyRecurDay = "1";
        this.entity.monthlyRecurThe = false;
        this.entity.monthlyRecurTheOrdinals = 1;
        this.entity.monthlyRecurTheWeek = 2;
        this.entity.monthlyRecurTheofEveryMonths = this.mode == "Edit" ? 0 : 1;
        this.entity.monthlyRecurDayOfEvery = this.mode == "Edit" ? 0 : 1;
        this.entity.monthlyRecurDayMonths = this.mode == "Edit" ? 0 : 1;
        this.entity.yearlyRecurEvery = true;
        this.entity.yearlyRecurThe = false;
        this.entity.yearlyRecurEveryMonth = 1;
        this.entity.yearlyRecurTheOrdinals = 1;
        this.entity.yearlyRecurTheWeek = 2;
        this.entity.yearlyRecurTheMonth = 1;
        this.entity.yearlyRecurDayOfMonth = this.mode == "Edit" ? 0 : 1;
        this.bindAutoCompleteValues();
        this.bindRadioButtons();

    }

    public onClickAdd() {
        this.entity = new Entity();
        this.onClickAddRecord();
    }

    public postclickAddRecord() {
        this.entity.blackoutId = null;
        this.entity.startWindowDt = this.ConvertToStringDateFormat(this.entity.startWindowDate);
        this.entity.startWindowTm = this.ConvertToStringTimeFormat(this.entity.startWindowTime.toTimeString(), true);
        this.entity.endWindowDt = this.ConvertToStringDateFormat(this.entity.startWindowDate);
        this.entity.endWindowTm = this.ConvertToStringTimeFormat(this.entity.startWindowTime.toTimeString(), true);
        this.entity.recurRangeStartDateFormatted = this.ConvertToStringDateFormat(this.entity.recurRangeStartDate);
        this.entity.recurRangeEndDateFormatted = this.ConvertToStringDateFormat(this.entity.recurRangeEndDate);
        this.entity.recurStartTimeFormatted = this.ConvertToStringTimeFormat(this.entity.recurStartTime.toTimeString(), false);
        this.entity.recurEndTime = new Date(this.entity.recurEndTime.setMinutes(this.entity.recurStartTime.getMinutes() + 1));
        this.entity.recurEndTimeFormatted = this.ConvertToStringTimeFormat(this.entity.recurEndTime.toTimeString(), false);
        this.setDefaults();
    }

    public postonDeleteGridRow() {
        this.onClickSearch();
    }

    private checkFormValid(): boolean {
        return (!this.entity.description ||
            (!this.entity.isRecur && (!this.entity.startWindowDate || !this.entity.startWindowTime || !this.entity.endWindowDate || !this.entity.endWindowTime))
            || (this.entity.isRecur && (!this.entity.recurRangeStartDate || !this.entity.recurStartTime || !this.entity.recurEndTime))
            || (this.entity.recurEndOption == "3" && !this.entity.recurRangeEndDate)
            || (this.entity.isRecur && (this.entity.recurrType == 'Monthly' && this.entity.recurMonthlyOption == 'The' && (!this.entity.monthlyFrequencyDesc || !this.entity.monthlyWeekDesc)))
            || (this.entity.isRecur && (this.entity.recurrType == 'Yearly' && this.entity.recurYearlyOption == 'The' && (!this.entity.yearlyFrequencyDesc || !this.entity.yearlyWeekDesc || !this.entity.yearlyMonthDesc)))
            || (this.entity.isRecur && (this.entity.recurrType == 'Yearly' && this.entity.recurYearlyOption == 'Every' && (!this.entity.yearlyEveryMonthDesc)))
            || this.disableSaveButton)
    }

    private onClickSave() {
        if ((this.entity.isRecur && (this.entity.recurEndOption == "2" && !this.entity.recurEndAfterOccurences))) {
            this.showMessage('Number of Occurences cannot be Empty').subscribe(result => {
                this.setFocusAfterValidation("recurEndAfterOccurences");
            });
            return;
        }
        if (!this.entity.isRecur && (this.entity.endWindowDate < this.entity.startWindowDate)) {
            this.showMessage('End Date Cannot be less than the Start Date').subscribe(result => {
                this.setFocusAfterValidation("EndDate");
            });
            return;
        }
        if (this.entity.recurEndOption == "3" && (this.entity.recurRangeEndDate < this.entity.recurRangeStartDate)) {
            this.showMessage('End Date Cannot be less than the Start Date').subscribe(result => {
                this.setFocusAfterValidation("recurRangeEndDate");
            });
            return;
        }
        if (this.entity.recurrType == "Daily" && (this.entity.dailyRecurDay && !this.entity.dailyRecurEveryNumberOfDays)) {
            this.showMessage('Recurring Number of Days field cannot be Empty or less than 1').subscribe(result => {
                this.setFocusAfterValidation("dailyRecurEveryNumberOfDays");
            });
            return;
        }
        if ((this.entity.recurrType == "Weekly") && !this.entity.weeklyRecurEveryNumberOfWeeks) {
            this.showMessage('Recurring Number of Week(s) field cannot be Empty').subscribe(result => {
                this.setFocusAfterValidation("weeklyRecurEveryNumberOfWeeks");
            });
            return;
        }
        if ((this.entity.recurrType == "Weekly") && (!this.entity.weeklyRecurMonday && !this.entity.weeklyRecurTuesday && !this.entity.weeklyRecurWednesday && !this.entity.weeklyRecurThursday && !this.entity.weeklyRecurFriday && !this.entity.weeklyRecurSaturday && !this.entity.weeklyRecurSunday)) {
            this.showMessage('No Days Selected');
            return;
        }
        if (this.entity.recurrType == "Monthly") {
            if (this.entity.monthlyRecurDay == "1" && !this.entity.monthlyRecurDayOfEvery) {
                this.showMessage('Recurring Day of Month field cannot be Empty').subscribe(result => {
                    this.setFocusAfterValidation("monthlyRecurDayOfEvery");
                });
                return;
            }
            if (this.entity.monthlyRecurDay == "1" && !this.entity.monthlyRecurDayMonths) {
                this.showMessage('Recurring Every Number of Months field cannot be Empty or less than 1').subscribe(result => {
                    this.setFocusAfterValidation("monthlyRecurDayMonths");
                });
                return;
            }
            if (this.entity.recurMonthlyOption == "The" && !this.entity.monthlyRecurTheofEveryMonths) {
                this.showMessage('Recurring Number of Months field cannot be Empty or less than 1').subscribe(result => {
                    this.setFocusAfterValidation("monthlyRecurTheofEveryMonths");
                });
                return;
            }
        }
        if (this.entity.recurrType == "Yearly" && (this.entity.yearlyRecurEvery && !this.entity.yearlyRecurDayOfMonth)) {
            this.showMessage('Recurring Day of Month field cannot be Empty or less than 1').subscribe(result => {
                this.setFocusAfterValidation("yearlyRecurDayOfMonth");
            });
            return;
        }
        this.entity.recurStartTimeFormatted = this.entity.isRecur ? this.ConvertToStringTimeFormat(this.entity.recurStartTimeFormatted, false) : "";
        this.entity.recurEndTimeFormatted = this.entity.isRecur ? this.ConvertToStringTimeFormat(this.entity.recurEndTimeFormatted, false) : "";
        this.entity.startWindow = this.entity.startWindowDt + " " + this.entity.startWindowTm;
        this.entity.endWindow = this.entity.endWindowDt + " " + this.entity.endWindowTm;
        this.checkForRecurring();
        this.onClickSaveRecord(this.entity);
    }

    public postInsertUpdateGrid() {
        this.getGridData({});
    }

    private closeChild() {
        this.close();
        if (this.selectedRow)
            this.onSelectGridRow(this.selectedRow);
    }

    private onChangeIsRecurring(val) {
        if (this.entity.isRecur == true && ((this.mode == "Add") || (this.selectedRow && (!this.selectedRow.dataItem.recurStartTimeFormatted || !this.selectedRow.dataItem.recurEndTimeFormatted)))) {
            this.entity.recurStartTime = new Date();
            this.entity.recurEndTime = new Date();
            this.entity.recurStartTimeFormatted = this.ConvertToStringTimeFormat(this.entity.recurStartTime.toTimeString(), false);
            this.entity.recurEndTime = new Date(this.entity.recurEndTime.setMinutes(this.entity.recurStartTime.getMinutes() + 1));
            this.entity.recurEndTimeFormatted = this.ConvertToStringTimeFormat(this.entity.recurEndTime.toTimeString(), false);
            this.entity.recurrType = "Daily";
        }
        if (this.entity.isRecur == true && (this.selectedRow && this.selectedRow.dataItem.recurrType == "One Time"))
            this.setDefaults();
    }

    private checkForRecurring() {
        if (this.entity.isRecur == false) {
            this.entity.recurrType = "One Time";
            this.entity.recurNoEndDate = false;
            this.entity.recurEndAfter = false;
            this.entity.recurWithEndDate = false;
            this.entity.recurEndAfterOccurences = null;
            this.entity.dailyRecurDay = true;
            this.entity.dailyEveryWeekday = false;
            this.entity.dailyRecurEveryNumberOfDays = null;
            this.entity.weeklyRecurEveryNumberOfWeeks = null;
            this.entity.weeklyRecurMonday = false;
            this.entity.weeklyRecurTuesday = false;
            this.entity.weeklyRecurWednesday = false;
            this.entity.weeklyRecurThursday = false;
            this.entity.weeklyRecurFriday = false;
            this.entity.weeklyRecurSaturday = false;
            this.entity.weeklyRecurSunday = false;
            this.entity.monthlyRecurDay = null;
            this.entity.monthlyRecurThe = false;
            this.entity.monthlyRecurTheOrdinals = null;
            this.entity.monthlyRecurTheWeek = null;
            this.entity.monthlyRecurTheofEveryMonths = null;
            this.entity.monthlyRecurDayOfEvery = null;
            this.entity.monthlyRecurDayMonths = null;
            this.entity.yearlyRecurEvery = false;
            this.entity.yearlyRecurThe = false;
            this.entity.yearlyRecurTheOrdinals = null;
            this.entity.yearlyRecurTheWeek = null;
            this.entity.yearlyRecurTheMonth = null;
            this.entity.yearlyRecurEveryMonth = null;
            this.entity.yearlyRecurDayOfMonth = null;
        }
        this.entity.dailyNumberOfOccurences = null;
        this.entity.weeklyNumberOfOccurrences = null;
        this.entity.monthlyNumberOfOccurrences = null;
        this.entity.numberOfYearlyOccurrences = null;
        if (this.entity.recurEndOption != "3") this.entity.recurRangeEndDateFormatted = "";
    }

    GridModel = [{ field: 'description', title: 'Description', width: 150, filterable: true },
    { field: 'startWindow', title: 'Start Date', width: 120, filterable: true, },
    { field: 'endWindow', title: 'End Date', width: 120, filterable: true },
    { field: 'recurrType', title: 'Occurs', width: 100, filterable: true, },
    { field: 'comments', title: 'Comments', width: 200 }];
}

class Entity {
    startWindowDate: Date = new Date();
    endWindowDate: Date = new Date();
    startWindowTime: Date = new Date();
    endWindowTime: Date = new Date();
    recurStartTime: Date = new Date();
    recurEndTime: Date = new Date();
    recurRangeStartDate: Date = new Date();
    recurRangeEndDate: Date = new Date();
    recurNoEndDate: boolean = false;
    recurEndAfter: boolean = false;
    recurWithEndDate: boolean = false;
}

class AutoDataSource {
    monthlyFrequencyList: Array<ItemData>;
    monthlyWeekdayList: Array<ItemData>;
    yearlyEveryMonthList: Array<ItemData>;
    yearlyFrequencyList: Array<ItemData>;
    yearlyWeekdayList: Array<ItemData>;
    yearlymonthList: Array<ItemData>;
    recurrTypeList: Array<ItemData>;
}