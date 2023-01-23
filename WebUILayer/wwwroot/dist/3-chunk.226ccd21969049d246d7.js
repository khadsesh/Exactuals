webpackJsonp([3],{

/***/ 1707:
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
Object.defineProperty(__webpack_exports__, "__esModule", { value: true });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "ProcessingManagerModule", function() { return ProcessingManagerModule; });
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_0__angular_component__ = __webpack_require__(49);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_1__kendo_component__ = __webpack_require__(66);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_2__common_pariscommon_Module__ = __webpack_require__(422);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_3__flyoffsearch_flyoffsearch_module__ = __webpack_require__(820);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_4__common_loader_module__ = __webpack_require__(253);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_5__processingmanager_blackoutWindows_blackoutwindows_component__ = __webpack_require__(1849);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_6__processingmanager_contractgrouppriority_contractgrouppriority_component__ = __webpack_require__(1850);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_7__processingmanager_processingqueue_processingqueue_component__ = __webpack_require__(1853);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_8__processingmanager_processingqueuehistory_processingqueuehistory_component__ = __webpack_require__(1854);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_9__processingmanager_routeapproval_routeapproval_component__ = __webpack_require__(1855);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_10__processingmanager_printestatements_printestatements_component__ = __webpack_require__(1852);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_11__processingmanager_deliverymanager_deliverymanager_component__ = __webpack_require__(1851);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_12__directives_parisdirective_module__ = __webpack_require__(423);
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};













var ProcessingManagerModule = (function () {
    function ProcessingManagerModule() {
    }
    return ProcessingManagerModule;
}());
ProcessingManagerModule = __decorate([
    __webpack_require__.i(__WEBPACK_IMPORTED_MODULE_0__angular_component__["a" /* NgModule */])({
        declarations: [
            __WEBPACK_IMPORTED_MODULE_5__processingmanager_blackoutWindows_blackoutwindows_component__["a" /* BlackoutWindowsComponent */], __WEBPACK_IMPORTED_MODULE_6__processingmanager_contractgrouppriority_contractgrouppriority_component__["a" /* ContractGroupPriorityComponent */], __WEBPACK_IMPORTED_MODULE_7__processingmanager_processingqueue_processingqueue_component__["a" /* ProcessingQueueComponent */], __WEBPACK_IMPORTED_MODULE_8__processingmanager_processingqueuehistory_processingqueuehistory_component__["a" /* ProcessingQueueHistoryComponent */], __WEBPACK_IMPORTED_MODULE_11__processingmanager_deliverymanager_deliverymanager_component__["a" /* DeliveryManagerComponent */],
            __WEBPACK_IMPORTED_MODULE_9__processingmanager_routeapproval_routeapproval_component__["a" /* ProMgrRouteApprovalComponent */], __WEBPACK_IMPORTED_MODULE_10__processingmanager_printestatements_printestatements_component__["a" /* PrintStatementComponent */],
        ],
        imports: [
            __WEBPACK_IMPORTED_MODULE_0__angular_component__["b" /* FormsModule */], __WEBPACK_IMPORTED_MODULE_0__angular_component__["c" /* CommonModule */], __WEBPACK_IMPORTED_MODULE_0__angular_component__["d" /* AngularSplitModule */], __WEBPACK_IMPORTED_MODULE_0__angular_component__["e" /* AngularDraggableModule */],
            __WEBPACK_IMPORTED_MODULE_1__kendo_component__["a" /* InputsModule */], __WEBPACK_IMPORTED_MODULE_1__kendo_component__["b" /* ButtonsModule */], __WEBPACK_IMPORTED_MODULE_1__kendo_component__["d" /* DatePickerModule */], __WEBPACK_IMPORTED_MODULE_1__kendo_component__["c" /* DialogModule */], __WEBPACK_IMPORTED_MODULE_1__kendo_component__["e" /* ExcelModule */], __WEBPACK_IMPORTED_MODULE_1__kendo_component__["f" /* GridModule */], __WEBPACK_IMPORTED_MODULE_1__kendo_component__["g" /* AutoCompleteModule */], __WEBPACK_IMPORTED_MODULE_1__kendo_component__["h" /* PDFExportModule */],
            __WEBPACK_IMPORTED_MODULE_2__common_pariscommon_Module__["a" /* ParisCommonModule */], __WEBPACK_IMPORTED_MODULE_12__directives_parisdirective_module__["a" /* ParisDirectiveModule */], __WEBPACK_IMPORTED_MODULE_3__flyoffsearch_flyoffsearch_module__["a" /* FlyoffSearchModule */], __WEBPACK_IMPORTED_MODULE_4__common_loader_module__["a" /* LoaderModule */],
            __WEBPACK_IMPORTED_MODULE_0__angular_component__["f" /* RouterModule */].forChild([
                { path: 'promgr-processing-queue', component: __WEBPACK_IMPORTED_MODULE_7__processingmanager_processingqueue_processingqueue_component__["a" /* ProcessingQueueComponent */] },
                { path: 'promgr-processing-queue-history', component: __WEBPACK_IMPORTED_MODULE_8__processingmanager_processingqueuehistory_processingqueuehistory_component__["a" /* ProcessingQueueHistoryComponent */] },
                { path: 'promgr-blackout-windows', component: __WEBPACK_IMPORTED_MODULE_5__processingmanager_blackoutWindows_blackoutwindows_component__["a" /* BlackoutWindowsComponent */] },
                { path: 'promgr-contract-group-priority', component: __WEBPACK_IMPORTED_MODULE_6__processingmanager_contractgrouppriority_contractgrouppriority_component__["a" /* ContractGroupPriorityComponent */] },
                { path: 'promgr-route-approval', component: __WEBPACK_IMPORTED_MODULE_9__processingmanager_routeapproval_routeapproval_component__["a" /* ProMgrRouteApprovalComponent */] },
                { path: 'print-e-statements', component: __WEBPACK_IMPORTED_MODULE_10__processingmanager_printestatements_printestatements_component__["a" /* PrintStatementComponent */] },
                { path: 'delivery-manager', component: __WEBPACK_IMPORTED_MODULE_11__processingmanager_deliverymanager_deliverymanager_component__["a" /* DeliveryManagerComponent */] },
            ])
        ],
        exports: []
    })
], ProcessingManagerModule);



/***/ }),

/***/ 1849:
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "a", function() { return BlackoutWindowsComponent; });
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_0__angular_component__ = __webpack_require__(49);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_1__common_base_component__ = __webpack_require__(17);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_2__providers_providers_component__ = __webpack_require__(7);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_3__kendo_component__ = __webpack_require__(66);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_4__config_global_settings__ = __webpack_require__(25);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_5_ng2_toastr_ng2_toastr__ = __webpack_require__(11);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_5_ng2_toastr_ng2_toastr___default = __webpack_require__.n(__WEBPACK_IMPORTED_MODULE_5_ng2_toastr_ng2_toastr__);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_6__common_constants__ = __webpack_require__(13);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_7_rxjs_observable_forkJoin__ = __webpack_require__(118);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_7_rxjs_observable_forkJoin___default = __webpack_require__.n(__WEBPACK_IMPORTED_MODULE_7_rxjs_observable_forkJoin__);
var __extends = (this && this.__extends) || (function () {
    var extendStatics = Object.setPrototypeOf ||
        ({ __proto__: [] } instanceof Array && function (d, b) { d.__proto__ = b; }) ||
        function (d, b) { for (var p in b) if (b.hasOwnProperty(p)) d[p] = b[p]; };
    return function (d, b) {
        extendStatics(d, b);
        function __() { this.constructor = d; }
        d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
    };
})();
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};








var BlackoutWindowsComponent = (function (_super) {
    __extends(BlackoutWindowsComponent, _super);
    function BlackoutWindowsComponent(_router, aservice, _message, toastr, vcr, toastrOptions, globalSettings, service, autoservice, renderer) {
        var _this = _super.call(this, _router, aservice, _message, toastr, vcr, toastrOptions, service) || this;
        _this._router = _router;
        _this.aservice = aservice;
        _this._message = _message;
        _this.toastr = toastr;
        _this.vcr = vcr;
        _this.toastrOptions = toastrOptions;
        _this.globalSettings = globalSettings;
        _this.service = service;
        _this.autoservice = autoservice;
        _this.renderer = renderer;
        _this.GridModel = [{ field: 'description', title: 'Description', width: 150, filterable: true },
            { field: 'startWindow', title: 'Start Date', width: 120, filterable: true, },
            { field: 'endWindow', title: 'End Date', width: 120, filterable: true },
            { field: 'recurrType', title: 'Occurs', width: 100, filterable: true, },
            { field: 'comments', title: 'Comments', width: 200 }];
        _this.renderer.addClass(document.body, "app-full-view");
        _this.isLoading = true;
        _this.entity = new Entity();
        _this.searchModel = [];
        _this.autoDataSource = new AutoDataSource();
        return _this;
    }
    BlackoutWindowsComponent.prototype.ngDoCheck = function () {
        this.config.height = this.setGridViewHeight(50);
    };
    BlackoutWindowsComponent.prototype.ngOnInit = function () {
        this.globalSettings.routeWinIdMapping = [];
        this.globalSettings.routeWinIdMapping.push({ routeLink: this.currenturl, winid: 0, winidencrypted: null, buttonpanelaccess: null, pageName: "Blackout Windows" });
        this.setWindowAccessId(this.globalSettings);
        this.SetSpliterHeight(window.innerHeight);
        this.fillAutocomplete();
    };
    BlackoutWindowsComponent.prototype.fillAutocomplete = function () {
        var _this = this;
        this.isLoading = true;
        __webpack_require__.i(__WEBPACK_IMPORTED_MODULE_7_rxjs_observable_forkJoin__["forkJoin"])([this.service.SearchData({}, this.controllerName),
            this.autoservice.GetListItemData({}, __WEBPACK_IMPORTED_MODULE_6__common_constants__["h" /* ApiActionName */].GetOrdinalNumberList),
            this.autoservice.GetListItemData({}, __WEBPACK_IMPORTED_MODULE_6__common_constants__["h" /* ApiActionName */].GetWeekdaysList),
            this.autoservice.GetListItemData({}, __WEBPACK_IMPORTED_MODULE_6__common_constants__["h" /* ApiActionName */].GetEndingAsOfList),
            this.autoservice.GetListItemData({}, __WEBPACK_IMPORTED_MODULE_6__common_constants__["h" /* ApiActionName */].GetRecurringTypeList)]).subscribe(function (results) {
            _this.bindGrid(results[0]);
            _this.autoDataSource.monthlyFrequencyList = results[1].json();
            _this.autoDataSource.yearlyFrequencyList = results[1].json();
            _this.autoDataSource.monthlyWeekdayList = results[2].json();
            _this.autoDataSource.yearlyWeekdayList = results[2].json();
            _this.autoDataSource.yearlyEveryMonthList = results[3].json();
            _this.autoDataSource.yearlymonthList = results[3].json();
            _this.autoDataSource.recurrTypeList = results[4].json();
            _this.isLoading = false;
        }, function (errData) { _this.isLoading = false; });
    };
    BlackoutWindowsComponent.prototype.bindAutoCompleteValues = function () {
        this.entity.monthlyFrequencyDesc = this.getItemData(this.autoDataSource.monthlyFrequencyList, this.entity.monthlyRecurTheOrdinals);
        this.entity.monthlyWeekDesc = this.getItemData(this.autoDataSource.monthlyWeekdayList, this.entity.monthlyRecurTheWeek);
        this.entity.yearlyEveryMonthDesc = this.getItemData(this.autoDataSource.yearlyEveryMonthList, this.entity.yearlyRecurEveryMonth);
        this.entity.yearlyFrequencyDesc = this.getItemData(this.autoDataSource.yearlyFrequencyList, this.entity.yearlyRecurTheOrdinals);
        this.entity.yearlyWeekDesc = this.getItemData(this.autoDataSource.yearlyWeekdayList, this.entity.yearlyRecurTheWeek);
        this.entity.yearlyMonthDesc = this.getItemData(this.autoDataSource.yearlymonthList, this.entity.yearlyRecurTheMonth);
    };
    BlackoutWindowsComponent.prototype.bindRadioButtons = function () {
        var event = {};
        event.currentTarget = {};
        event.currentTarget.value = this.entity.recurEndOption = this.entity.recurNoEndDate ? "1" : this.entity.recurEndAfter ? "2" : this.entity.recurWithEndDate ? "3" : "3";
        this.OnRecurEndOptionChange(event);
        event.currentTarget.value = this.entity.recurDailyOption = this.entity.dailyRecurDay == true ? "Every" : this.entity.dailyEveryWeekday == true ? "EveryWeekday" : "Every";
        this.onRecurDailyOptionChange(event);
        event.currentTarget.value = this.entity.recurMonthlyOption = this.entity.monthlyRecurDay == "1" ? "Day" : "The";
        this.onRecurMonthlyOptionChange(event);
        event.currentTarget.value = this.entity.recurYearlyOption = this.entity.yearlyRecurEvery == true ? "Every" : "The";
        this.onRecurYearlyOptionChange(event);
    };
    BlackoutWindowsComponent.prototype.onRecurrTypeChange = function (value) {
        this.searchModel.recurrType = value ? value : null;
        this.searchModel.selectedRecurrTypeData = this.getItemData(this.autoDataSource.recurrTypeList, value);
    };
    BlackoutWindowsComponent.prototype.onClickSearch = function () {
        this.getGridData(this.searchModel);
    };
    BlackoutWindowsComponent.prototype.onClickReset = function () {
        this.entity = new Entity();
        this.searchModel = [];
        this.onClickResetSearch(this.globalSettings, this.renderer);
        this.getGridData(this.searchModel);
    };
    BlackoutWindowsComponent.prototype.postonSelectGridRow = function (e) {
        this.getGridSelectedRecord({ blackoutId: this.entity.blackoutId });
    };
    BlackoutWindowsComponent.prototype.postSelectedRecord = function () {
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
    };
    BlackoutWindowsComponent.prototype.onChangeStartDate = function (value) {
        this.entity.startWindowDate = value;
        this.entity.startWindowDt = value ? this.ConvertToStringDateFormatFullLength(value) : null;
    };
    BlackoutWindowsComponent.prototype.onClearStartDate = function () {
        this.entity.startWindowDate = this.entity.startWindowDt = null;
    };
    BlackoutWindowsComponent.prototype.onChangeEndDate = function (value) {
        this.entity.endWindowDate = value;
        this.entity.endWindowDt = value ? this.ConvertToStringDateFormatFullLength(value) : null;
    };
    BlackoutWindowsComponent.prototype.onClearEndDate = function () {
        this.entity.endWindowDt = this.entity.endWindowDate = null;
    };
    BlackoutWindowsComponent.prototype.onChangeStartTime = function (value) {
        this.entity.startWindowTime = value;
        this.entity.startWindowTm = value ? this.ConvertToStringTimeFormat(value.toTimeString(), true) : null;
    };
    BlackoutWindowsComponent.prototype.onChangeEndTime = function (value) {
        this.entity.endWindowTime = value;
        this.entity.endWindowTm = value ? this.ConvertToStringTimeFormat(value.toTimeString(), true) : null;
    };
    BlackoutWindowsComponent.prototype.onChangeRecurStartTime = function (value) {
        this.entity.recurStartTime = value;
        this.entity.recurStartTimeFormatted = value ? this.ConvertToStringTimeFormat(value.toTimeString(), false) : null;
    };
    BlackoutWindowsComponent.prototype.onChangeRecurEndTime = function (value) {
        this.entity.recurEndTime = value;
        this.entity.recurEndTimeFormatted = value ? this.ConvertToStringTimeFormat(value.toTimeString(), false) : null;
    };
    BlackoutWindowsComponent.prototype.onChangeRecurStartDate = function (value) {
        this.entity.recurRangeStartDate = value;
        this.entity.recurRangeStartDateFormatted = value ? this.ConvertToStringDateFormatFullLength(value) : null;
    };
    BlackoutWindowsComponent.prototype.onClearRecurStartDate = function () {
        this.entity.recurRangeStartDate = this.entity.recurRangeStartDateFormatted = null;
    };
    BlackoutWindowsComponent.prototype.onChangeRecurEndDate = function (value) {
        this.entity.recurRangeEndDate = value;
        this.entity.recurRangeEndDateFormatted = value ? this.ConvertToStringDateFormatFullLength(value) : null;
    };
    BlackoutWindowsComponent.prototype.onClearRecurEndDate = function () {
        this.entity.recurRangeEndDate = this.entity.recurRangeEndDateFormatted = null;
    };
    BlackoutWindowsComponent.prototype.onMonthlyFrequencyChange = function (value) {
        this.entity.monthlyRecurTheOrdinals = value ? value : null;
        this.entity.monthlyFrequencyDesc = this.getItemDataFromContainer(this.autoDataSource.monthlyFrequencyList, value);
    };
    BlackoutWindowsComponent.prototype.onMonthlyWeekDayChange = function (value) {
        this.entity.monthlyRecurTheWeek = value ? value : null;
        this.entity.monthlyWeekDesc = this.getItemDataFromContainer(this.autoDataSource.monthlyWeekdayList, value);
    };
    BlackoutWindowsComponent.prototype.onYearlyEveryMonthChange = function (value) {
        this.entity.yearlyRecurEveryMonth = value ? value : null;
        this.entity.yearlyEveryMonthDesc = this.getItemDataFromContainer(this.autoDataSource.yearlyEveryMonthList, value);
    };
    BlackoutWindowsComponent.prototype.onYearlyFrequencyChange = function (value) {
        this.entity.yearlyRecurTheOrdinals = value ? value : null;
        this.entity.yearlyFrequencyDesc = this.getItemDataFromContainer(this.autoDataSource.yearlyFrequencyList, value);
    };
    BlackoutWindowsComponent.prototype.onYearlyWeekDayChange = function (value) {
        this.entity.yearlyRecurTheWeek = value ? value : null;
        this.entity.yearlyWeekDesc = this.getItemDataFromContainer(this.autoDataSource.yearlyWeekdayList, value);
    };
    BlackoutWindowsComponent.prototype.onYearlyMonthChange = function (value) {
        this.entity.yearlyRecurTheMonth = value ? value : null;
        this.entity.yearlyMonthDesc = this.getItemDataFromContainer(this.autoDataSource.yearlymonthList, value);
    };
    BlackoutWindowsComponent.prototype.OnRecurEndOptionChange = function (event) {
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
    };
    BlackoutWindowsComponent.prototype.onRecurDailyOptionChange = function (event) {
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
    };
    BlackoutWindowsComponent.prototype.onRecurMonthlyOptionChange = function (event) {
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
    };
    BlackoutWindowsComponent.prototype.onRecurYearlyOptionChange = function (event) {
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
    };
    BlackoutWindowsComponent.prototype.onClickDelete = function () {
        this.onClickDeleteRecord();
    };
    BlackoutWindowsComponent.prototype.setDefaults = function () {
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
    };
    BlackoutWindowsComponent.prototype.onClickAdd = function () {
        this.entity = new Entity();
        this.onClickAddRecord();
    };
    BlackoutWindowsComponent.prototype.postclickAddRecord = function () {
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
    };
    BlackoutWindowsComponent.prototype.postonDeleteGridRow = function () {
        this.onClickSearch();
    };
    BlackoutWindowsComponent.prototype.checkFormValid = function () {
        return (!this.entity.description ||
            (!this.entity.isRecur && (!this.entity.startWindowDate || !this.entity.startWindowTime || !this.entity.endWindowDate || !this.entity.endWindowTime))
            || (this.entity.isRecur && (!this.entity.recurRangeStartDate || !this.entity.recurStartTime || !this.entity.recurEndTime))
            || (this.entity.recurEndOption == "3" && !this.entity.recurRangeEndDate)
            || (this.entity.isRecur && (this.entity.recurrType == 'Monthly' && this.entity.recurMonthlyOption == 'The' && (!this.entity.monthlyFrequencyDesc || !this.entity.monthlyWeekDesc)))
            || (this.entity.isRecur && (this.entity.recurrType == 'Yearly' && this.entity.recurYearlyOption == 'The' && (!this.entity.yearlyFrequencyDesc || !this.entity.yearlyWeekDesc || !this.entity.yearlyMonthDesc)))
            || (this.entity.isRecur && (this.entity.recurrType == 'Yearly' && this.entity.recurYearlyOption == 'Every' && (!this.entity.yearlyEveryMonthDesc)))
            || this.disableSaveButton);
    };
    BlackoutWindowsComponent.prototype.onClickSave = function () {
        var _this = this;
        if ((this.entity.isRecur && (this.entity.recurEndOption == "2" && !this.entity.recurEndAfterOccurences))) {
            this.showMessage('Number of Occurences cannot be Empty').subscribe(function (result) {
                _this.setFocusAfterValidation("recurEndAfterOccurences");
            });
            return;
        }
        if (!this.entity.isRecur && (this.entity.endWindowDate < this.entity.startWindowDate)) {
            this.showMessage('End Date Cannot be less than the Start Date').subscribe(function (result) {
                _this.setFocusAfterValidation("EndDate");
            });
            return;
        }
        if (this.entity.recurEndOption == "3" && (this.entity.recurRangeEndDate < this.entity.recurRangeStartDate)) {
            this.showMessage('End Date Cannot be less than the Start Date').subscribe(function (result) {
                _this.setFocusAfterValidation("recurRangeEndDate");
            });
            return;
        }
        if (this.entity.recurrType == "Daily" && (this.entity.dailyRecurDay && !this.entity.dailyRecurEveryNumberOfDays)) {
            this.showMessage('Recurring Number of Days field cannot be Empty or less than 1').subscribe(function (result) {
                _this.setFocusAfterValidation("dailyRecurEveryNumberOfDays");
            });
            return;
        }
        if ((this.entity.recurrType == "Weekly") && !this.entity.weeklyRecurEveryNumberOfWeeks) {
            this.showMessage('Recurring Number of Week(s) field cannot be Empty').subscribe(function (result) {
                _this.setFocusAfterValidation("weeklyRecurEveryNumberOfWeeks");
            });
            return;
        }
        if ((this.entity.recurrType == "Weekly") && (!this.entity.weeklyRecurMonday && !this.entity.weeklyRecurTuesday && !this.entity.weeklyRecurWednesday && !this.entity.weeklyRecurThursday && !this.entity.weeklyRecurFriday && !this.entity.weeklyRecurSaturday && !this.entity.weeklyRecurSunday)) {
            this.showMessage('No Days Selected');
            return;
        }
        if (this.entity.recurrType == "Monthly") {
            if (this.entity.monthlyRecurDay == "1" && !this.entity.monthlyRecurDayOfEvery) {
                this.showMessage('Recurring Day of Month field cannot be Empty').subscribe(function (result) {
                    _this.setFocusAfterValidation("monthlyRecurDayOfEvery");
                });
                return;
            }
            if (this.entity.monthlyRecurDay == "1" && !this.entity.monthlyRecurDayMonths) {
                this.showMessage('Recurring Every Number of Months field cannot be Empty or less than 1').subscribe(function (result) {
                    _this.setFocusAfterValidation("monthlyRecurDayMonths");
                });
                return;
            }
            if (this.entity.recurMonthlyOption == "The" && !this.entity.monthlyRecurTheofEveryMonths) {
                this.showMessage('Recurring Number of Months field cannot be Empty or less than 1').subscribe(function (result) {
                    _this.setFocusAfterValidation("monthlyRecurTheofEveryMonths");
                });
                return;
            }
        }
        if (this.entity.recurrType == "Yearly" && (this.entity.yearlyRecurEvery && !this.entity.yearlyRecurDayOfMonth)) {
            this.showMessage('Recurring Day of Month field cannot be Empty or less than 1').subscribe(function (result) {
                _this.setFocusAfterValidation("yearlyRecurDayOfMonth");
            });
            return;
        }
        this.entity.recurStartTimeFormatted = this.entity.isRecur ? this.ConvertToStringTimeFormat(this.entity.recurStartTimeFormatted, false) : "";
        this.entity.recurEndTimeFormatted = this.entity.isRecur ? this.ConvertToStringTimeFormat(this.entity.recurEndTimeFormatted, false) : "";
        this.entity.startWindow = this.entity.startWindowDt + " " + this.entity.startWindowTm;
        this.entity.endWindow = this.entity.endWindowDt + " " + this.entity.endWindowTm;
        this.checkForRecurring();
        this.onClickSaveRecord(this.entity);
    };
    BlackoutWindowsComponent.prototype.postInsertUpdateGrid = function () {
        this.getGridData({});
    };
    BlackoutWindowsComponent.prototype.closeChild = function () {
        this.close();
        if (this.selectedRow)
            this.onSelectGridRow(this.selectedRow);
    };
    BlackoutWindowsComponent.prototype.onChangeIsRecurring = function (val) {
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
    };
    BlackoutWindowsComponent.prototype.checkForRecurring = function () {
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
        if (this.entity.recurEndOption != "3")
            this.entity.recurRangeEndDateFormatted = "";
    };
    return BlackoutWindowsComponent;
}(__WEBPACK_IMPORTED_MODULE_1__common_base_component__["a" /* BaseComponent */]));
BlackoutWindowsComponent = __decorate([
    __webpack_require__.i(__WEBPACK_IMPORTED_MODULE_0__angular_component__["k" /* Component */])({
        selector: 'blackoutwindows',
        template: __webpack_require__(2218),
        host: { '(window:resize)': 'onWindowResize($event)' }
    }),
    __metadata("design:paramtypes", [typeof (_a = typeof __WEBPACK_IMPORTED_MODULE_0__angular_component__["l" /* Router */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_0__angular_component__["l" /* Router */]) === "function" && _a || Object, typeof (_b = typeof __WEBPACK_IMPORTED_MODULE_2__providers_providers_component__["a" /* AuthenticationService */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_2__providers_providers_component__["a" /* AuthenticationService */]) === "function" && _b || Object, typeof (_c = typeof __WEBPACK_IMPORTED_MODULE_3__kendo_component__["j" /* DialogService */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_3__kendo_component__["j" /* DialogService */]) === "function" && _c || Object, typeof (_d = typeof __WEBPACK_IMPORTED_MODULE_5_ng2_toastr_ng2_toastr__["ToastsManager"] !== "undefined" && __WEBPACK_IMPORTED_MODULE_5_ng2_toastr_ng2_toastr__["ToastsManager"]) === "function" && _d || Object, typeof (_e = typeof __WEBPACK_IMPORTED_MODULE_0__angular_component__["m" /* ViewContainerRef */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_0__angular_component__["m" /* ViewContainerRef */]) === "function" && _e || Object, typeof (_f = typeof __WEBPACK_IMPORTED_MODULE_5_ng2_toastr_ng2_toastr__["ToastOptions"] !== "undefined" && __WEBPACK_IMPORTED_MODULE_5_ng2_toastr_ng2_toastr__["ToastOptions"]) === "function" && _f || Object, typeof (_g = typeof __WEBPACK_IMPORTED_MODULE_4__config_global_settings__["a" /* GlobalSettings */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_4__config_global_settings__["a" /* GlobalSettings */]) === "function" && _g || Object, typeof (_h = typeof __WEBPACK_IMPORTED_MODULE_2__providers_providers_component__["b" /* ParisDBService */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_2__providers_providers_component__["b" /* ParisDBService */]) === "function" && _h || Object, typeof (_j = typeof __WEBPACK_IMPORTED_MODULE_2__providers_providers_component__["c" /* AutocompleteService */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_2__providers_providers_component__["c" /* AutocompleteService */]) === "function" && _j || Object, typeof (_k = typeof __WEBPACK_IMPORTED_MODULE_0__angular_component__["s" /* Renderer2 */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_0__angular_component__["s" /* Renderer2 */]) === "function" && _k || Object])
], BlackoutWindowsComponent);

var Entity = (function () {
    function Entity() {
        this.startWindowDate = new Date();
        this.endWindowDate = new Date();
        this.startWindowTime = new Date();
        this.endWindowTime = new Date();
        this.recurStartTime = new Date();
        this.recurEndTime = new Date();
        this.recurRangeStartDate = new Date();
        this.recurRangeEndDate = new Date();
        this.recurNoEndDate = false;
        this.recurEndAfter = false;
        this.recurWithEndDate = false;
    }
    return Entity;
}());
var AutoDataSource = (function () {
    function AutoDataSource() {
    }
    return AutoDataSource;
}());
var _a, _b, _c, _d, _e, _f, _g, _h, _j, _k;


/***/ }),

/***/ 1850:
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "a", function() { return ContractGroupPriorityComponent; });
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_0__angular_component__ = __webpack_require__(49);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_1__common_base_component__ = __webpack_require__(17);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_2__providers_providers_component__ = __webpack_require__(7);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_3__kendo_component__ = __webpack_require__(66);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_4__config_global_settings__ = __webpack_require__(25);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_5_ng2_toastr_ng2_toastr__ = __webpack_require__(11);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_5_ng2_toastr_ng2_toastr___default = __webpack_require__.n(__WEBPACK_IMPORTED_MODULE_5_ng2_toastr_ng2_toastr__);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_6__common_constants__ = __webpack_require__(13);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_7_rxjs_observable_forkJoin__ = __webpack_require__(118);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_7_rxjs_observable_forkJoin___default = __webpack_require__.n(__WEBPACK_IMPORTED_MODULE_7_rxjs_observable_forkJoin__);
var __extends = (this && this.__extends) || (function () {
    var extendStatics = Object.setPrototypeOf ||
        ({ __proto__: [] } instanceof Array && function (d, b) { d.__proto__ = b; }) ||
        function (d, b) { for (var p in b) if (b.hasOwnProperty(p)) d[p] = b[p]; };
    return function (d, b) {
        extendStatics(d, b);
        function __() { this.constructor = d; }
        d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
    };
})();
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};








var ContractGroupPriorityComponent = (function (_super) {
    __extends(ContractGroupPriorityComponent, _super);
    function ContractGroupPriorityComponent(_router, autoService, zone, aservice, renderer, _message, toastr, vcr, toastrOptions, globalSettings, service) {
        var _this = _super.call(this, _router, aservice, _message, toastr, vcr, toastrOptions, service) || this;
        _this._router = _router;
        _this.autoService = autoService;
        _this.zone = zone;
        _this.aservice = aservice;
        _this.renderer = renderer;
        _this._message = _message;
        _this.toastr = toastr;
        _this.vcr = vcr;
        _this.toastrOptions = toastrOptions;
        _this.globalSettings = globalSettings;
        _this.service = service;
        _this.toggle = false;
        _this.GridModel = [
            { field: 'contractGroup', title: 'Contract Group', width: 200, filterable: true },
            { field: 'priorityCode', title: 'Priority', width: 100, filterable: true, alignment: 'text-center' },
            { field: 'frequency', title: 'Frequency', width: 100, filterable: true, alignment: 'text-center' },
            { field: 'daysDue', title: 'Days Due', width: 100, filterable: true, alignment: 'text-center', format: "{0:d}", filter: 'numeric' },
            { field: 'reviewManager', title: 'Review Manager', width: 130, filterable: true, alignment: 'text-center' },
            { field: 'processingTime', title: 'Processing Time (Seconds)', width: 100, filterable: true, alignment: 'text-center', format: "{0:d}", filter: 'numeric' }
        ];
        _this.renderer.addClass(document.body, "app-full-view");
        _this.isLoading = true;
        _this.entity = new Entity();
        return _this;
    }
    ContractGroupPriorityComponent.prototype.ngOnInit = function () {
        this.globalSettings.routeWinIdMapping = [];
        this.globalSettings.routeWinIdMapping.push({ routeLink: this.currenturl, winid: 0, winidencrypted: null, buttonpanelaccess: null, pageName: "Contract Group Priority" });
        this.overrideActualAccessControl(true, false, true);
        this.setWindowAccessId(this.globalSettings);
        this.SetSpliterHeight(window.innerHeight);
        this.fillAutoComplete();
    };
    ContractGroupPriorityComponent.prototype.fillAutoComplete = function () {
        var _this = this;
        __webpack_require__.i(__WEBPACK_IMPORTED_MODULE_7_rxjs_observable_forkJoin__["forkJoin"])([
            this.autoService.GetListItemData({}, __WEBPACK_IMPORTED_MODULE_6__common_constants__["h" /* ApiActionName */].GetPriorityStatustList),
            this.service.SearchData({}, this.controllerName)
        ]).subscribe(function (results) {
            _this.priorityAutoList = results[0].json();
            _this.priorityAutoUpdateList = results[0].json();
            _this.bindGrid(results[1].json());
            _this.isLoading = false;
        }, function (errData) { _this.isLoading = false; });
    };
    ContractGroupPriorityComponent.prototype.postonSelectGridRow = function (e) {
        this.buttonPanelAccess.AllowEdit = true;
    };
    ContractGroupPriorityComponent.prototype.onClickSearch = function () {
        this.entity.isfiltered = true;
        this.getGridData(this.entity);
    };
    ContractGroupPriorityComponent.prototype.onClickReset = function () {
        this.entity = new Entity();
        this.onClickResetSearch(this.globalSettings, this.renderer);
        this.getGridData(this.entity);
    };
    ContractGroupPriorityComponent.prototype.onPriorityStatusChange = function (value) {
        this.entity.priorityCodeSearch = value ? value : null;
    };
    ContractGroupPriorityComponent.prototype.onClickUpdate = function () {
        this.onClickUpdateRecord();
    };
    ContractGroupPriorityComponent.prototype.onPriorityUpdateStatusChange = function (value) {
        this.entity.priorityCode = value ? value : null;
    };
    ContractGroupPriorityComponent.prototype.ngDoCheck = function () {
        this.config.height = this.setGridViewHeight(50);
    };
    ContractGroupPriorityComponent.prototype.onClickSave = function () {
        this.onClickSaveRecord(this.entity);
    };
    ContractGroupPriorityComponent.prototype.closeChild = function () {
        this.close();
        if (this.selectedRow)
            this.onSelectGridRow(this.selectedRow);
    };
    return ContractGroupPriorityComponent;
}(__WEBPACK_IMPORTED_MODULE_1__common_base_component__["a" /* BaseComponent */]));
ContractGroupPriorityComponent = __decorate([
    __webpack_require__.i(__WEBPACK_IMPORTED_MODULE_0__angular_component__["k" /* Component */])({
        selector: 'contractgrouppriority',
        template: __webpack_require__(2219),
        host: { '(window:resize)': 'onWindowResize($event)' }
    }),
    __metadata("design:paramtypes", [typeof (_a = typeof __WEBPACK_IMPORTED_MODULE_0__angular_component__["l" /* Router */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_0__angular_component__["l" /* Router */]) === "function" && _a || Object, typeof (_b = typeof __WEBPACK_IMPORTED_MODULE_2__providers_providers_component__["c" /* AutocompleteService */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_2__providers_providers_component__["c" /* AutocompleteService */]) === "function" && _b || Object, typeof (_c = typeof __WEBPACK_IMPORTED_MODULE_0__angular_component__["o" /* NgZone */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_0__angular_component__["o" /* NgZone */]) === "function" && _c || Object, typeof (_d = typeof __WEBPACK_IMPORTED_MODULE_2__providers_providers_component__["a" /* AuthenticationService */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_2__providers_providers_component__["a" /* AuthenticationService */]) === "function" && _d || Object, typeof (_e = typeof __WEBPACK_IMPORTED_MODULE_0__angular_component__["s" /* Renderer2 */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_0__angular_component__["s" /* Renderer2 */]) === "function" && _e || Object, typeof (_f = typeof __WEBPACK_IMPORTED_MODULE_3__kendo_component__["j" /* DialogService */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_3__kendo_component__["j" /* DialogService */]) === "function" && _f || Object, typeof (_g = typeof __WEBPACK_IMPORTED_MODULE_5_ng2_toastr_ng2_toastr__["ToastsManager"] !== "undefined" && __WEBPACK_IMPORTED_MODULE_5_ng2_toastr_ng2_toastr__["ToastsManager"]) === "function" && _g || Object, typeof (_h = typeof __WEBPACK_IMPORTED_MODULE_0__angular_component__["m" /* ViewContainerRef */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_0__angular_component__["m" /* ViewContainerRef */]) === "function" && _h || Object, typeof (_j = typeof __WEBPACK_IMPORTED_MODULE_5_ng2_toastr_ng2_toastr__["ToastOptions"] !== "undefined" && __WEBPACK_IMPORTED_MODULE_5_ng2_toastr_ng2_toastr__["ToastOptions"]) === "function" && _j || Object, typeof (_k = typeof __WEBPACK_IMPORTED_MODULE_4__config_global_settings__["a" /* GlobalSettings */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_4__config_global_settings__["a" /* GlobalSettings */]) === "function" && _k || Object, typeof (_l = typeof __WEBPACK_IMPORTED_MODULE_2__providers_providers_component__["b" /* ParisDBService */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_2__providers_providers_component__["b" /* ParisDBService */]) === "function" && _l || Object])
], ContractGroupPriorityComponent);

var Entity = (function () {
    function Entity() {
        this.processingTime = null;
        this.isfiltered = false;
    }
    return Entity;
}());
var _a, _b, _c, _d, _e, _f, _g, _h, _j, _k, _l;


/***/ }),

/***/ 1851:
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "a", function() { return DeliveryManagerComponent; });
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_0__angular_component__ = __webpack_require__(49);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_1__common_base_component__ = __webpack_require__(17);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_2__providers_providers_component__ = __webpack_require__(7);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_3__kendo_component__ = __webpack_require__(66);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_4__config_global_settings__ = __webpack_require__(25);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_5_ng2_toastr_ng2_toastr__ = __webpack_require__(11);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_5_ng2_toastr_ng2_toastr___default = __webpack_require__.n(__WEBPACK_IMPORTED_MODULE_5_ng2_toastr_ng2_toastr__);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_6_rxjs_observable_forkJoin__ = __webpack_require__(118);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_6_rxjs_observable_forkJoin___default = __webpack_require__.n(__WEBPACK_IMPORTED_MODULE_6_rxjs_observable_forkJoin__);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_7__common_constants__ = __webpack_require__(13);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_8__common_custompipe__ = __webpack_require__(424);
var __extends = (this && this.__extends) || (function () {
    var extendStatics = Object.setPrototypeOf ||
        ({ __proto__: [] } instanceof Array && function (d, b) { d.__proto__ = b; }) ||
        function (d, b) { for (var p in b) if (b.hasOwnProperty(p)) d[p] = b[p]; };
    return function (d, b) {
        extendStatics(d, b);
        function __() { this.constructor = d; }
        d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
    };
})();
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};









var DeliveryManagerComponent = (function (_super) {
    __extends(DeliveryManagerComponent, _super);
    function DeliveryManagerComponent(_router, aservice, _message, toastr, vcr, toastrOptions, globalSettings, service, renderer, autoservice) {
        var _this = _super.call(this, _router, aservice, _message, toastr, vcr, toastrOptions, service) || this;
        _this._router = _router;
        _this.aservice = aservice;
        _this._message = _message;
        _this.toastr = toastr;
        _this.vcr = vcr;
        _this.toastrOptions = toastrOptions;
        _this.globalSettings = globalSettings;
        _this.service = service;
        _this.renderer = renderer;
        _this.autoservice = autoservice;
        _this.mySelection = [];
        _this.flyOffMode = '';
        _this.flyOffTitle = '';
        _this.commentWindowMode = '';
        _this.enableButtonAccess = false;
        _this.customGridState = { skip: _this.state.skip, take: _this.state.take };
        _this.customHighlightedRows = [];
        _this.rowClass = function (args) { return ({ 'text-danger': args.dataItem.dueDate != args.dataItem.emailDate }); };
        _this.GridModel = [
            { field: 'contractGroupDescription', title: 'Contract Group', width: 150, filterable: true },
            { field: 'participantName', title: 'Participant', width: 150, filterable: true, template: '<a href="javascript:void(0)" (click)="onLinkClicked(dataItem)">{{dataItem.participantName}}</a>' },
            { field: 'payeeName', title: 'Payee Name', width: 150, filterable: true },
            { field: 'deliveryMethod', title: 'Delivery Method', width: 100, filterable: true },
            { field: 'contactName', title: 'Contract Name', width: 100, filterable: true },
            { field: 'contactType', title: 'Contact Type', width: 100, filterable: true },
            { field: 'dayIdDate', title: 'Period End Date', width: 100, filterable: true },
            { field: 'dueDate', title: 'Due Date', width: 100, filterable: true },
            { field: 'totalAmountDue', title: 'Amount Due', width: 100, filterable: true, alignment: 'text-right' },
            { field: 'emailStatus', title: 'Delivery Status', width: 100, filterable: true },
            { field: 'emailDate', title: 'Delivery Date', width: 100, filterable: true },
            { field: 'paymentStatus', title: 'Payment Status', width: 100, filterable: true },
            { field: 'paymentDate', title: 'Payment Date', width: 100, filterable: true },
            { field: 'detail', title: 'Detail', width: 50, filterable: true, template: '<a href="javascript:void(0)" (click)="onLinkClicked(dataItem)">{{dataItem.detail}}</a>' }
        ];
        _this.customGridModel = [
            { field: 'emailToAddress', title: 'Email Address', width: 100, filterable: true },
            { field: 'comments', title: 'Comments', width: 300, filterable: true },
            { field: 'esdCancelComment', title: 'Cancel Comments', width: 100, filterable: true },
            { field: 'commonCode', title: 'Delivery Method', width: 80, filterable: true },
            { field: 'distributionSystem', title: 'Distribution System', width: 50, filterable: true },
            { field: 'vendorEmployee', title: 'Vendor / Stakeholder', width: 50, filterable: true },
            { field: 'checkNumber', title: 'Check #', width: 50, filterable: true },
            { field: 'checkDate', title: 'Check Date', width: 50, filterable: true }
        ];
        _this.isLoading = true;
        _this.renderer.addClass(document.body, "app-full-view");
        _this.searchModel = new SearchContext();
        _this.autoDataSource = new AutoDataSource();
        _this.entity = new Entity();
        _this.config.selectable.mode = 'multiple';
        _this.config.selectable.checkboxOnly = true;
        _this.config.pageable = true;
        _this.config.pageSize = 100;
        _this.customGridConfig = _this.cloneGridConfig();
        _this.customGridConfig.height = 300;
        _this.config.rowCallback = _this.rowClass;
        return _this;
    }
    DeliveryManagerComponent.prototype.ngOnInit = function () {
        this.globalSettings.routeWinIdMapping = [];
        this.globalSettings.routeWinIdMapping.push({ routeLink: this.currenturl, winid: 0, winidencrypted: null, buttonpanelaccess: null, pageName: "Delivery Manager" });
        this.setWindowAccessId(this.globalSettings);
        this.SetSpliterHeight(window.innerHeight);
        this.windowCurrentHeight = window.innerHeight;
        this.fillAutocomplete();
    };
    DeliveryManagerComponent.prototype.ngDoCheck = function () {
        this.config.height = this.setGridViewHeight(50);
    };
    DeliveryManagerComponent.prototype.onWindowResize = function (e) {
        this.resizeFlyOffSearch(30, this.renderer);
    };
    DeliveryManagerComponent.prototype.postSetButtonPanelAccess = function () {
        if (this.actualButtonPanelMatrix.AllowAdd || this.actualButtonPanelMatrix.AllowEdit)
            this.enableButtonAccess = true;
    };
    DeliveryManagerComponent.prototype.fillAutocomplete = function () {
        var _this = this;
        __webpack_require__.i(__WEBPACK_IMPORTED_MODULE_6_rxjs_observable_forkJoin__["forkJoin"])([
            this.autoservice.GetListItemData({}, __WEBPACK_IMPORTED_MODULE_7__common_constants__["h" /* ApiActionName */].GetEmailStatusList),
            this.service.SearchData({ actionType: "PymtAutocomplete" }, this.controllerName)
        ]).subscribe(function (results) {
            _this.autoDataSource.emailStatusList = results[0].json();
            _this.searchModel.selectedEmailStatusData = _this.getItemData(_this.autoDataSource.emailStatusList, _this.searchModel.emailStatusCode, null);
            if (results[1].json().entityList[0].formatDynamicData[0]) {
                results[1].json().entityList[0].formatDynamicData[0].forEach(function (d) {
                    _this.autoDataSource.paymentStatusList.push({ itemValue: d.system_cd, itemData: d.common_cd.trim() });
                });
            }
            if (results[1].json().entityList[0].formatDynamicData[1]) {
                results[1].json().entityList[0].formatDynamicData[1].forEach(function (d) {
                    _this.autoDataSource.contractTypeList.push({ itemValue: d.system_cd, itemData: d.common_cd.trim() });
                });
                _this.searchModel.selectedContactTypeData = _this.getItemData(_this.autoDataSource.contractTypeList, _this.searchModel.contactTypeCode, null);
            }
            if (results[1].json().entityList[0].formatDynamicData[2]) {
                results[1].json().entityList[0].formatDynamicData[2].forEach(function (d) {
                    _this.autoDataSource.deliveryMethodList.push({ itemValue: d.system_cd, itemData: d.common_cd.trim() });
                });
            }
            _this.searchModel.actionType = "GridData";
            _this.getGridData(_this.searchModel);
        }, function (errData) { _this.isLoading = false; });
    };
    DeliveryManagerComponent.prototype.onClickSearch = function () {
        this.mySelection = [];
        if (this.searchModel.formattedPeriodStartDate && !this.isValidDateRange("Period Start Date", this.searchModel.formattedPeriodStartDate, 1980, 2099))
            return;
        if (this.searchModel.formattedPeriodEndDate && !this.isValidDateRange("Period End Date", this.searchModel.formattedPeriodEndDate, 1980, 2099))
            return;
        if (this.searchModel.formattedDueDateStart && !this.isValidDateRange("Due Start Date", this.searchModel.formattedDueDateStart, 1980, 2099))
            return;
        if (this.searchModel.formattedDueDateEnd && !this.isValidDateRange("Due End Date", this.searchModel.formattedDueDateEnd, 1980, 2099))
            return;
        if (this.searchModel.formattedStmtDateStart && !this.isValidDateRange("Delivery Start Date", this.searchModel.formattedStmtDateStart, 1980, 2099))
            return;
        if (this.searchModel.formattedStmtDateEnd && !this.isValidDateRange("Delivery End Date", this.searchModel.formattedStmtDateEnd, 1980, 2099))
            return;
        if (this.searchModel.formattedPaymentDateStart && !this.isValidDateRange("Payment Start Date", this.searchModel.formattedPaymentDateStart, 1980, 2099))
            return;
        if (this.searchModel.formattedPaymentDateEnd && !this.isValidDateRange("Payment End Date", this.searchModel.formattedPaymentDateEnd, 1980, 2099))
            return;
        this.searchModel.actionType = "GridData";
        this.getGridData(this.searchModel);
    };
    DeliveryManagerComponent.prototype.onClickReset = function () {
        this.searchModel = new SearchContext();
        this.entity = new Entity();
        this.searchModel.selectedContactTypeData = this.getItemData(this.autoDataSource.contractTypeList, this.searchModel.contactTypeCode, null);
        this.searchModel.selectedEmailStatusData = this.getItemData(this.autoDataSource.emailStatusList, this.searchModel.emailStatusCode, null);
    };
    DeliveryManagerComponent.prototype.preLoadGridData = function () {
        if (this.GridResult)
            this.GridResult.forEach(function (d) { d.detail = "View"; });
    };
    DeliveryManagerComponent.prototype.processGridResultBeforeLoadData = function () {
        var minusPipe = new __WEBPACK_IMPORTED_MODULE_8__common_custompipe__["a" /* MinusSignToParens */]();
        if (this.GridResult)
            this.GridResult.forEach(function (d) {
                if (d.totalAmountDue != null)
                    d.totalAmountDue = minusPipe.transformWithDollor(d.totalAmountDue);
                if (d.totalAmountDue == "$0.00")
                    d.totalAmountDue = "N/A";
            });
    };
    DeliveryManagerComponent.prototype.getCustomGridData = function (e) {
        var _this = this;
        this.isLoading = true;
        this.service.SearchData({ esdDeliveryRequestId: e.dataItem.esdDeliveryRequestId, actionType: "View" }, this.controllerName).subscribe(function (result) {
            if (result.json().message.status) {
                _this.customGridResult = result.json().entityList[0].deliveryManagerViewEntity;
                _this.customGridData = _this.loadDataCustom(_this.customGridResult);
                _this.searchModel.detail = true;
                _this.searchModel.obligationHeader = result.json().entityList[0].deliveryManagerViewEntity[0].obligation;
                _this.resizeFlyOffSearch(30, _this.renderer);
            }
            else {
                _this.showMessage(result.json().message.lastUserMessage, __WEBPACK_IMPORTED_MODULE_7__common_constants__["a" /* UserMessages */].showMessageTitle, result.json().message.userMessages);
                _this.customGridData = _this.loadDataCustom(_this.customGridResult);
            }
            _this.isLoading = false;
        }, function (errData) { _this.isLoading = false; });
    };
    DeliveryManagerComponent.prototype.dataStateChangeCustom = function (state) {
        this.customGridState = state;
        this.customGridData = __webpack_require__.i(__WEBPACK_IMPORTED_MODULE_3__kendo_component__["k" /* process */])(this.customGridResult, this.customGridState);
    };
    DeliveryManagerComponent.prototype.resetFilterCustom = function () {
        this.customGridState.filter = undefined;
        this.customGridData = { data: this.customGridResult, total: this.customGridResult.length };
    };
    DeliveryManagerComponent.prototype.onMultiselectContract = function (SelectItems) {
        this.mySelection = SelectItems;
    };
    DeliveryManagerComponent.prototype.toggleAdvanceSearch = function () {
        this.SetSpliterHeight(this.windowCurrentHeight);
    };
    DeliveryManagerComponent.prototype.onContractTypeChange = function (value) {
        this.searchModel.contactTypeCode = value;
        this.searchModel.selectedContactTypeData = this.getItemData(this.autoDataSource.contractTypeList, this.searchModel.contactTypeCode, null);
    };
    DeliveryManagerComponent.prototype.onDeliveryMethodChange = function (value) {
        this.searchModel.stmtDeliveryTypeCode = value;
        this.searchModel.selectedStmtDeliveryTypeData = this.getItemData(this.autoDataSource.deliveryMethodList, this.searchModel.stmtDeliveryTypeCode, null);
    };
    DeliveryManagerComponent.prototype.onEmailStatusChange = function (value) {
        this.searchModel.emailStatusCode = value;
        this.searchModel.selectedEmailStatusData = this.getItemData(this.autoDataSource.emailStatusList, this.searchModel.emailStatusCode, null);
    };
    DeliveryManagerComponent.prototype.onPaymentStatusChange = function (value) {
        this.searchModel.paymentStatusCode = value;
        this.searchModel.selectedPaymentStatusData = this.getItemData(this.autoDataSource.paymentStatusList, this.searchModel.paymentStatusCode, null);
    };
    DeliveryManagerComponent.prototype.onContractGroupSearchChange = function (value) {
        this.searchModel.contractGroupName = value === '' ? null : value;
    };
    DeliveryManagerComponent.prototype.onPayeeSearchChange = function (value) {
        this.searchModel.payeeName = value === '' ? null : value;
    };
    DeliveryManagerComponent.prototype.onChangePeriodStartDate = function (value) {
        this.searchModel.formattedPeriodStartDate = value ? value : null;
        this.searchModel.periodStartDate = value ? this.ConvertToStringDateFormatFullLength(this.searchModel.formattedPeriodStartDate) : null;
        this.searchModel.dayIdStart = value ? this.convertDateToYYYYMMDDFormat(this.searchModel.formattedPeriodStartDate) : null;
    };
    DeliveryManagerComponent.prototype.onClearPeriodStartDate = function () {
        this.searchModel.periodStartDate = this.searchModel.formattedPeriodStartDate = this.searchModel.dayIdStart = null;
    };
    DeliveryManagerComponent.prototype.onChangePeriodEndDate = function (value) {
        value = this.setLastDayOfMonth(value);
        this.searchModel.formattedPeriodEndDate = value ? value : null;
        this.searchModel.periodEndDate = value ? this.ConvertToStringDateFormatFullLength(this.searchModel.formattedPeriodEndDate) : null;
        this.searchModel.dayIdEnd = value ? this.convertDateToYYYYMMDDFormat(this.searchModel.formattedPeriodEndDate) : null;
    };
    DeliveryManagerComponent.prototype.onClearPeriodEndDate = function () {
        this.searchModel.periodEndDate = this.searchModel.formattedPeriodEndDate = this.searchModel.dayIdEnd = null;
    };
    DeliveryManagerComponent.prototype.onChangeDueDateEnd = function (value) {
        this.searchModel.formattedDueDateEnd = value ? value : null;
        this.searchModel.dueDateEnd = value ? this.ConvertToStringDateFormatFullLength(this.searchModel.formattedDueDateEnd) : null;
    };
    DeliveryManagerComponent.prototype.onClearDueDateEnd = function () {
        this.searchModel.dueDateEnd = this.searchModel.formattedDueDateEnd = null;
    };
    DeliveryManagerComponent.prototype.onChangeDueDateStart = function (value) {
        this.searchModel.formattedDueDateStart = value ? value : null;
        this.searchModel.dueDateStart = value ? this.ConvertToStringDateFormatFullLength(this.searchModel.formattedDueDateStart) : null;
    };
    DeliveryManagerComponent.prototype.onClearDueDateStart = function () {
        this.searchModel.dueDateStart = this.searchModel.formattedDueDateStart = null;
    };
    DeliveryManagerComponent.prototype.onChangePaymentDateStart = function (value) {
        this.searchModel.formattedPaymentDateStart = value ? value : null;
        this.searchModel.paymentDateStart = value ? this.ConvertToStringDateFormatFullLength(this.searchModel.formattedPaymentDateStart) : null;
    };
    DeliveryManagerComponent.prototype.onClearPaymentDateStart = function () {
        this.searchModel.paymentDateStart = this.searchModel.formattedPaymentDateStart = null;
    };
    DeliveryManagerComponent.prototype.onChangePaymentDateEnd = function (value) {
        this.searchModel.formattedPaymentDateEnd = value ? value : null;
        this.searchModel.paymentDateEnd = value ? this.ConvertToStringDateFormatFullLength(this.searchModel.formattedPaymentDateEnd) : null;
    };
    DeliveryManagerComponent.prototype.onClearPaymentDateEnd = function () {
        this.searchModel.paymentDateEnd = this.searchModel.formattedPaymentDateEnd = null;
    };
    DeliveryManagerComponent.prototype.onChangeStmtDateStart = function (value) {
        this.searchModel.formattedStmtDateStart = value ? value : null;
        this.searchModel.stmtDateStart = value ? this.ConvertToStringDateFormatFullLength(this.searchModel.formattedStmtDateStart) : null;
    };
    DeliveryManagerComponent.prototype.onClearStmtDateStart = function () {
        this.searchModel.stmtDateStart = this.searchModel.formattedStmtDateStart = null;
    };
    DeliveryManagerComponent.prototype.onChangeStmtDateEnd = function (value) {
        this.searchModel.formattedStmtDateEnd = value ? value : null;
        this.searchModel.stmtDateEnd = value ? this.ConvertToStringDateFormatFullLength(this.searchModel.formattedStmtDateEnd) : null;
    };
    DeliveryManagerComponent.prototype.onClearStmtDateEnd = function () {
        this.searchModel.stmtDateEnd = this.searchModel.formattedStmtDateEnd = null;
    };
    DeliveryManagerComponent.prototype.onChangeDeliveryDate = function (value) {
        this.searchModel.formattedDeliveryDate = value ? value : null;
        this.searchModel.deliveryDate = value ? this.ConvertToStringDateFormatFullLength(this.searchModel.formattedDeliveryDate) : null;
    };
    DeliveryManagerComponent.prototype.onClearDeliveryDate = function () {
        this.searchModel.deliveryDate = this.searchModel.formattedDeliveryDate = null;
    };
    DeliveryManagerComponent.prototype.openFlyoffSearch = function (mode) {
        var _this = this;
        if (mode == 'contractgroupSearch' && (this.searchModel.contractGroupName == undefined || this.searchModel.contractGroupName == null)) {
            this.showMessage("Contract group field cannot be left blank").subscribe(function (result) {
                _this.setFocusAfterValidation("contractgroupSearch", "HTML");
            });
            return;
        }
        if (mode == 'payee' && (this.searchModel.payeeName == undefined || this.searchModel.payeeName == null)) {
            this.showMessage("Payee field cannot be left blank").subscribe(function (result) {
                _this.setFocusAfterValidation("payee", "HTML");
            });
            return;
        }
        this.flyOffMode = mode;
        switch (this.flyOffMode) {
            case "contractgroupSearch":
                this.flyOffTitle = "Select Contract Group";
                break;
            case "payee":
                this.flyOffTitle = "Select Payee";
                break;
            default: break;
        }
    };
    DeliveryManagerComponent.prototype.postClearFlyOffSearch = function (source) {
        switch (source) {
            case "contractgroupSearch":
                this.searchModel.contractGroupName = null;
                this.searchModel.contractGroupId = null;
                break;
            case "payee":
                this.searchModel.payeeId = null;
                this.searchModel.payeeName = null;
                break;
            default: break;
        }
    };
    DeliveryManagerComponent.prototype.closeSearch = function () {
        this.flyOffMode = "";
        this.flyOffTitle = "";
        this.tempFlyoffRow = null;
        this.commentWindowMode = "";
        this.searchModel.detail = false;
    };
    DeliveryManagerComponent.prototype.onClickflyoff = function (e) {
        this.tempFlyoffRow = e;
    };
    DeliveryManagerComponent.prototype.ondblClickflyoff = function (e) {
        switch (this.flyOffMode) {
            case "contractgroupSearch":
                this.searchModel.contractGroupId = e.dataItem.contractGroupId;
                this.searchModel.contractGroupName = e.dataItem.contractGroupName;
                break;
            case "payee":
                this.searchModel.payeeId = e.dataItem.payeeId;
                this.searchModel.payeeName = e.dataItem.payeeName;
                break;
            default: break;
        }
        this.getInputfocusElem();
        this.closeSearch();
    };
    DeliveryManagerComponent.prototype.onFlyOffOk = function () {
        if (!this.tempFlyoffRow) {
            this.showMessage(__WEBPACK_IMPORTED_MODULE_7__common_constants__["a" /* UserMessages */].okselectRecord);
            return;
        }
        this.ondblClickflyoff(this.tempFlyoffRow);
    };
    DeliveryManagerComponent.prototype.onLinkClicked = function (e) {
        var _this = this;
        if (e.column == "participantName") {
            this.isLoading = true;
            var pdfResult_1;
            this.service.GetData({ payeeId: e.dataItem.payeeId, groupId: e.dataItem.groupId, dayId: e.dataItem.dayId }, "SharedServices", "GetParticipantPDF").subscribe(function (result) {
                if (result.json().message.status) {
                    pdfResult_1 = result.json().entity;
                    if (pdfResult_1)
                        _this.downLoadFile(pdfResult_1.finalPackageFileName, "ContractPackagePath");
                    else
                        _this.showMessage("The PDF statement package is not available!");
                }
                else
                    _this.showMessage(result.json().message.lastUserMessage, __WEBPACK_IMPORTED_MODULE_7__common_constants__["a" /* UserMessages */].showMessageTitle, result.json().message.userMessages);
                _this.isLoading = false;
            }, function (errData) { _this.isLoading = false; });
        }
        if (e.column == "detail") {
            this.getCustomGridData(e);
        }
    };
    DeliveryManagerComponent.prototype.onClickHoldStmt = function () {
        this.entity.comments = null;
        if (this.mySelection.length > 0)
            this.commentWindowMode = "HoldStmt";
        else
            this.showMessage("Please select atleast one item for processing.");
    };
    DeliveryManagerComponent.prototype.onClickReleaseStmt = function () {
        if (this.mySelection.length > 0) {
            this.isLoading = true;
            this.entity.deliveryManagerUpdateEntity = [];
            var errorMessage = false;
            for (var i = 0; i < this.mySelection.length; i++) {
                if (this.mySelection[i].emailStatus == "On Hold")
                    this.entity.deliveryManagerUpdateEntity.push({ payeeId: this.mySelection[i].payeeId, groupId: this.mySelection[i].groupId, dayIdEnd: this.mySelection[i].dayId });
                else
                    errorMessage = true;
            }
            if (this.entity.deliveryManagerUpdateEntity.length > 0)
                this.onClickSaveRecord({ deliveryManagerUpdateEntity: this.entity.deliveryManagerUpdateEntity, actionType: "ReleaseStmt" });
            if (errorMessage == true) {
                this.showMessage("Only the requests with status On Hold can be released");
                this.isLoading = false;
            }
        }
        else
            this.showMessage("Please select atleast one item for processing.");
    };
    DeliveryManagerComponent.prototype.onClickCancelStmt = function () {
        this.entity.comments = null;
        if (this.mySelection.length > 0) {
            this.commentWindowMode = "CancelStmt";
        }
        else
            this.showMessage("Please select atleast one item for processing.");
    };
    DeliveryManagerComponent.prototype.onClickHoldPayment = function () {
        if (this.mySelection.length > 0) {
            this.isLoading = true;
            this.entity.deliveryManagerUpdateEntity = [];
            var errorMessage = false;
            var noTransactionError = false;
            for (var i = 0; i < this.mySelection.length; i++) {
                if (this.mySelection[i].paymentStatus != "PYMT CANCELED") {
                    if (this.mySelection[i].multiProductIndicator != null) {
                        if (this.mySelection[i].multiProductIndicator == 0) {
                            if (this.mySelection[i].tranId != null)
                                this.entity.deliveryManagerUpdateEntity.push({ tranId: this.mySelection[i].tranId });
                            else
                                noTransactionError = true;
                        }
                        else if (this.mySelection[i].multiProductIndicator == 1)
                            this.entity.deliveryManagerUpdateEntity.push({
                                multiProductIndicator: this.mySelection[i].multiProductIndicator, stmtId: this.mySelection[i].stmtId,
                                payeeId: this.mySelection[i].payeeId, dayId: this.mySelection[i].dayId
                            });
                    }
                    else
                        noTransactionError = true;
                }
                else
                    errorMessage = true;
            }
            if (this.entity.deliveryManagerUpdateEntity.length > 0)
                this.onClickSaveRecord({ deliveryManagerUpdateEntity: this.entity.deliveryManagerUpdateEntity, paymentStatusCode: this.getItemValue(this.autoDataSource.paymentStatusList, "PYMT HELD", null), paymentStatus: "PYMT HELD", actionType: "HoldPymt" });
            if (errorMessage == true || noTransactionError == true) {
                var userMsg = "<ul>";
                errorMessage == true ? userMsg += "<li>" + "Cannot place a canceled pymt to Hold." + "</li>" : null;
                noTransactionError == true ? userMsg += "<li>" + "No Transaction found related to this payee." + "</li>" : null;
                userMsg += "</ul>";
                this.isLoading = false;
                this.showMessage(userMsg);
            }
        }
        else
            this.showMessage("Please select atleast one item for processing.");
    };
    DeliveryManagerComponent.prototype.onClickReleasePayment = function () {
        if (this.mySelection.length > 0) {
            this.isLoading = true;
            this.entity.deliveryManagerUpdateEntity = [];
            var errorMessage = false;
            var noTransactionError = false;
            for (var i = 0; i < this.mySelection.length; i++) {
                if (this.mySelection[i].paymentStatus != "PYMT CANCELED") {
                    if (this.mySelection[i].multiProductIndicator != null) {
                        if (this.mySelection[i].multiProductIndicator == 0) {
                            if (this.mySelection[i].tranId != null) {
                                if (this.mySelection[i].paymentStatus != "PYMT BATCHED" && this.mySelection[i].paymentStatus != "PYMT POSTED" && this.mySelection[i].paymentStatus != "PYMT CANCELED")
                                    this.entity.deliveryManagerUpdateEntity.push({ tranId: this.mySelection[i].tranId });
                            }
                            else
                                noTransactionError = true;
                        }
                        else if (this.mySelection[i].multiProductIndicator == 1)
                            this.entity.deliveryManagerUpdateEntity.push({
                                multiProductIndicator: this.mySelection[i].multiProductIndicator, stmtId: this.mySelection[i].stmtId,
                                payeeId: this.mySelection[i].payeeId, dayId: this.mySelection[i].dayId
                            });
                    }
                    else
                        noTransactionError = true;
                }
                else
                    errorMessage = true;
            }
            if (this.entity.deliveryManagerUpdateEntity.length > 0)
                this.onClickSaveRecord({ deliveryManagerUpdateEntity: this.entity.deliveryManagerUpdateEntity, paymentStatusCode: this.getItemValue(this.autoDataSource.paymentStatusList, "PYMT RELEASED", null), paymentStatus: "PYMT RELEASED", actionType: "HoldPymt" });
            if (errorMessage == true || noTransactionError == true) {
                var userMsg = "<ul>";
                errorMessage == true ? userMsg += "<li>" + "Canceled Payment cannot be Released." + "</li>" : null;
                noTransactionError == true ? userMsg += "<li>" + "No Transaction found related to this payee." + "</li>" : null;
                userMsg += "</ul>";
                this.isLoading = false;
                this.showMessage(userMsg);
            }
        }
        else
            this.showMessage("Please select atleast one item for processing.");
    };
    DeliveryManagerComponent.prototype.onClickCancelPayment = function () {
        var _this = this;
        if (this.mySelection.length > 0) {
            this.entity.deliveryManagerUpdateEntity = [];
            var errorMessage_1 = false;
            var noTransactionError_1 = false;
            this.showConfirmation('Cancellation of these Payments cannot be undone. <br/> Do you want to proceed?').subscribe(function (result) {
                _this.confirmResult = result;
                if (_this.confirmResult.value) {
                    for (var i = 0; i < _this.mySelection.length; i++) {
                        if (_this.mySelection[i].paymentStatus != "PYMT CANCELED") {
                            if (_this.mySelection[i].multiProductIndicator != null) {
                                if (_this.mySelection[i].multiProductIndicator == 0) {
                                    if (_this.mySelection[i].tranId != null)
                                        _this.entity.deliveryManagerUpdateEntity.push({ tranId: _this.mySelection[i].tranId });
                                    else
                                        noTransactionError_1 = true;
                                }
                                else if (_this.mySelection[i].multiProductIndicator == 1)
                                    _this.entity.deliveryManagerUpdateEntity.push({
                                        multiProductIndicator: _this.mySelection[i].multiProductIndicator, stmtId: _this.mySelection[i].stmtId,
                                        payeeId: _this.mySelection[i].payeeId, dayId: _this.mySelection[i].dayId
                                    });
                            }
                            else
                                noTransactionError_1 = true;
                        }
                        else
                            errorMessage_1 = true;
                    }
                    if (_this.entity.deliveryManagerUpdateEntity.length > 0)
                        _this.onClickSaveRecord({ deliveryManagerUpdateEntity: _this.entity.deliveryManagerUpdateEntity, paymentStatusCode: _this.getItemValue(_this.autoDataSource.paymentStatusList, "PYMT CANCELED", null), paymentStatus: "PYMT CANCELED", actionType: "HoldPymt" });
                    if (errorMessage_1 == true || noTransactionError_1 == true) {
                        var userMsg = "<ul>";
                        errorMessage_1 == true ? userMsg += "<li>" + "Not all records could be updated because their current status was Canceled" + "</li>" : null;
                        noTransactionError_1 == true ? userMsg += "<li>" + "No Transaction found related to this payee." + "</li>" : null;
                        userMsg += "</ul>";
                        _this.showMessage(userMsg);
                    }
                }
            });
        }
        else
            this.showMessage("Please select atleast one item for processing.");
    };
    DeliveryManagerComponent.prototype.onClickUpdateDate = function () {
        if (this.mySelection.length > 0) {
            this.isLoading = true;
            this.entity.deliveryManagerUpdateEntity = [];
            if (this.searchModel.formattedDeliveryDate && !this.isValidDateRange("Delivery Date", this.searchModel.formattedDeliveryDate, 1980, 2099))
                return;
            var errorMessage = false;
            for (var i = 0; i < this.mySelection.length; i++) {
                if (this.mySelection[i].emailStatus == "Pending" || this.mySelection[i].emailStatus == "On Hold" || this.mySelection[i].emailStatus == "Not Approved")
                    this.entity.deliveryManagerUpdateEntity.push({
                        payeeId: this.mySelection[i].payeeId, groupId: this.mySelection[i].groupId, dayId: this.mySelection[i].dayId,
                        emailDate: this.searchModel.deliveryDate, esdDeliveryRequestId: this.mySelection[i].esdDeliveryRequestId,
                        paymentStatus: this.mySelection[i].paymentStatus
                    });
                else
                    errorMessage = true;
            }
            if (this.entity.deliveryManagerUpdateEntity.length > 0)
                this.onClickSaveRecord({ deliveryManagerUpdateEntity: this.entity.deliveryManagerUpdateEntity, actionType: "UpdateDate" });
            if (errorMessage == true) {
                this.isLoading = false;
                this.showMessage("Not all records could be updated because their current status was Sent,Canceled,Invalid Email or Failed");
            }
        }
        else
            this.showMessage("Please select atleast one item for processing.");
    };
    DeliveryManagerComponent.prototype.onClickSubmit = function () {
        var errorMessage = false;
        this.isLoading = true;
        this.entity.deliveryManagerUpdateEntity = [];
        this.entity.UpdateDateEntity = [];
        switch (this.commentWindowMode) {
            case "HoldStmt":
                for (var i = 0; i < this.mySelection.length; i++) {
                    if (this.mySelection[i].emailStatus == "Pending" || this.mySelection[i].emailStatus == "Not Approved" || this.mySelection[i].emailStatus == "Brief Not Approved")
                        this.entity.deliveryManagerUpdateEntity.push({ payeeId: this.mySelection[i].payeeId, groupId: this.mySelection[i].groupId, dayIdEnd: this.mySelection[i].dayId });
                    else
                        errorMessage = true;
                }
                if (this.entity.deliveryManagerUpdateEntity.length > 0)
                    this.onClickSaveRecord({ deliveryManagerUpdateEntity: this.entity.deliveryManagerUpdateEntity, comments: this.entity.comments, actionType: "HoldStmt" });
                if (errorMessage == true) {
                    this.isLoading = false;
                    this.showMessage("Only the requests with status Pending or Not Approved can be placed On Hold");
                }
                break;
            case "CancelStmt":
                for (var i = 0; i < this.mySelection.length; i++) {
                    if (this.mySelection[i].emailStatus != "Sent" && this.mySelection[i].emailStatus != "Canceled" && this.mySelection[i].emailStatus != "Failed" && this.mySelection[i].emailStatus != "To Be Mailed" && this.mySelection[i].emailStatus != "Invalid Email") {
                        this.entity.deliveryManagerUpdateEntity.push({ payeeId: this.mySelection[i].payeeId, groupId: this.mySelection[i].groupId, dayIdEnd: this.mySelection[i].dayId });
                        if (this.mySelection[i].emailDate) {
                            var emailDate = this.ConvertToDateFormat(this.mySelection[i].emailDate);
                            var CurrentDate = new Date();
                            var cutOffTime = 15 * 60;
                            if (((emailDate.getTime() - CurrentDate.getTime()) <= 0) && (cutOffTime < (CurrentDate.getHours() * 60 + CurrentDate.getMinutes()))) {
                                CurrentDate.setDate(CurrentDate.getDate() + 1);
                                this.entity.UpdateDateEntity.push({
                                    payeeId: this.mySelection[i].payeeId, groupId: this.mySelection[i].groupId, dayId: this.mySelection[i].dayId,
                                    emailDate: this.ConvertToStringDateFormatFullLength(CurrentDate), esdDeliveryRequestId: this.mySelection[i].esdDeliveryRequestId,
                                    paymentStatus: this.mySelection[i].paymentStatus
                                });
                            }
                        }
                    }
                    else
                        errorMessage = true;
                }
                if (this.entity.deliveryManagerUpdateEntity.length > 0)
                    this.onClickSaveRecord({ deliveryManagerUpdateEntity: this.entity.deliveryManagerUpdateEntity, comments: this.entity.comments, actionType: "CancelStmt" });
                if (this.entity.UpdateDateEntity.length > 0)
                    this.onClickSaveRecord({ deliveryManagerUpdateEntity: this.entity.UpdateDateEntity, actionType: "UpdateDate" });
                if (errorMessage == true) {
                    this.isLoading = false;
                    this.showMessage("Not all records could be updated because their current status was Sent,Failed,Not approved,Invalid Email or Canceled");
                }
                break;
            default: break;
        }
        this.closeSearch();
    };
    DeliveryManagerComponent.prototype.postInsertUpdateGrid = function () {
        var _this = this;
        if (this.message.userMessages.length > 1) {
            this.showMessage(this.message.lastUserMessage, "Summary").subscribe(function (result) {
                _this.confirmResult = result;
                if (_this.confirmResult.primary)
                    _this.onClickSearch();
            });
        }
        else
            this.onClickSearch();
    };
    return DeliveryManagerComponent;
}(__WEBPACK_IMPORTED_MODULE_1__common_base_component__["a" /* BaseComponent */]));
__decorate([
    __webpack_require__.i(__WEBPACK_IMPORTED_MODULE_0__angular_component__["q" /* ViewChild */])('topResultCtrlFlyOff'),
    __metadata("design:type", typeof (_a = typeof __WEBPACK_IMPORTED_MODULE_0__angular_component__["r" /* ElementRef */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_0__angular_component__["r" /* ElementRef */]) === "function" && _a || Object)
], DeliveryManagerComponent.prototype, "topResultCtrlFlyOffElementView", void 0);
DeliveryManagerComponent = __decorate([
    __webpack_require__.i(__WEBPACK_IMPORTED_MODULE_0__angular_component__["k" /* Component */])({
        selector: 'deliverymanager',
        template: __webpack_require__(2220),
        host: { '(window:resize)': 'onWindowResize($event)' }
    }),
    __metadata("design:paramtypes", [typeof (_b = typeof __WEBPACK_IMPORTED_MODULE_0__angular_component__["l" /* Router */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_0__angular_component__["l" /* Router */]) === "function" && _b || Object, typeof (_c = typeof __WEBPACK_IMPORTED_MODULE_2__providers_providers_component__["a" /* AuthenticationService */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_2__providers_providers_component__["a" /* AuthenticationService */]) === "function" && _c || Object, typeof (_d = typeof __WEBPACK_IMPORTED_MODULE_3__kendo_component__["j" /* DialogService */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_3__kendo_component__["j" /* DialogService */]) === "function" && _d || Object, typeof (_e = typeof __WEBPACK_IMPORTED_MODULE_5_ng2_toastr_ng2_toastr__["ToastsManager"] !== "undefined" && __WEBPACK_IMPORTED_MODULE_5_ng2_toastr_ng2_toastr__["ToastsManager"]) === "function" && _e || Object, typeof (_f = typeof __WEBPACK_IMPORTED_MODULE_0__angular_component__["m" /* ViewContainerRef */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_0__angular_component__["m" /* ViewContainerRef */]) === "function" && _f || Object, typeof (_g = typeof __WEBPACK_IMPORTED_MODULE_5_ng2_toastr_ng2_toastr__["ToastOptions"] !== "undefined" && __WEBPACK_IMPORTED_MODULE_5_ng2_toastr_ng2_toastr__["ToastOptions"]) === "function" && _g || Object, typeof (_h = typeof __WEBPACK_IMPORTED_MODULE_4__config_global_settings__["a" /* GlobalSettings */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_4__config_global_settings__["a" /* GlobalSettings */]) === "function" && _h || Object, typeof (_j = typeof __WEBPACK_IMPORTED_MODULE_2__providers_providers_component__["b" /* ParisDBService */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_2__providers_providers_component__["b" /* ParisDBService */]) === "function" && _j || Object, typeof (_k = typeof __WEBPACK_IMPORTED_MODULE_0__angular_component__["s" /* Renderer2 */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_0__angular_component__["s" /* Renderer2 */]) === "function" && _k || Object, typeof (_l = typeof __WEBPACK_IMPORTED_MODULE_2__providers_providers_component__["c" /* AutocompleteService */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_2__providers_providers_component__["c" /* AutocompleteService */]) === "function" && _l || Object])
], DeliveryManagerComponent);

var Entity = (function () {
    function Entity() {
        this.deliveryManagerUpdateEntity = [];
        this.UpdateDateEntity = [];
    }
    return Entity;
}());
var SearchContext = (function () {
    function SearchContext() {
        this.contactTypeCode = __WEBPACK_IMPORTED_MODULE_7__common_constants__["D" /* DeliveryManagerConst */].ContactTypeCode;
        this.rowCountLimit = 2000;
        this.emailStatusCode = __WEBPACK_IMPORTED_MODULE_7__common_constants__["D" /* DeliveryManagerConst */].EmailStatusCode;
    }
    return SearchContext;
}());
var AutoDataSource = (function () {
    function AutoDataSource() {
        this.emailStatusList = [];
        this.paymentStatusList = [];
        this.contractTypeList = [];
        this.deliveryMethodList = [];
    }
    return AutoDataSource;
}());
var _a, _b, _c, _d, _e, _f, _g, _h, _j, _k, _l;


/***/ }),

/***/ 1852:
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "a", function() { return PrintStatementComponent; });
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_0__angular_component__ = __webpack_require__(49);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_1__common_base_component__ = __webpack_require__(17);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_2__providers_providers_component__ = __webpack_require__(7);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_3__kendo_component__ = __webpack_require__(66);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_4__config_global_settings__ = __webpack_require__(25);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_5_ng2_toastr_ng2_toastr__ = __webpack_require__(11);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_5_ng2_toastr_ng2_toastr___default = __webpack_require__.n(__WEBPACK_IMPORTED_MODULE_5_ng2_toastr_ng2_toastr__);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_6__common_constants__ = __webpack_require__(13);
var __extends = (this && this.__extends) || (function () {
    var extendStatics = Object.setPrototypeOf ||
        ({ __proto__: [] } instanceof Array && function (d, b) { d.__proto__ = b; }) ||
        function (d, b) { for (var p in b) if (b.hasOwnProperty(p)) d[p] = b[p]; };
    return function (d, b) {
        extendStatics(d, b);
        function __() { this.constructor = d; }
        d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
    };
})();
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};







var PrintStatementComponent = (function (_super) {
    __extends(PrintStatementComponent, _super);
    function PrintStatementComponent(_router, aservice, _message, toastr, vcr, toastrOptions, globalSettings, service, renderer) {
        var _this = _super.call(this, _router, aservice, _message, toastr, vcr, toastrOptions, service) || this;
        _this._router = _router;
        _this.aservice = aservice;
        _this._message = _message;
        _this.toastr = toastr;
        _this.vcr = vcr;
        _this.toastrOptions = toastrOptions;
        _this.globalSettings = globalSettings;
        _this.service = service;
        _this.renderer = renderer;
        _this.openFlyoff = false;
        _this.mySelection = [];
        _this.GridModel = [{ field: 'statement_code', title: 'Contract Name', width: 100, filterable: true },
            { field: 'stmt_name', title: 'Statement', width: 100, filterable: true },
            { field: 'stmt_Package', title: 'Statement Package Selection', width: 80, filterable: true },
            { field: 'copies', title: 'Number Of Copies', width: 90, filterable: true, alignment: 'text-center', format: '{0:d}', filter: 'numeric' },
            { field: 'stmt', title: 'Statement', width: 55, filterable: false, template: '<input type="checkbox"[checked] = "dataItem.stmt" disabled />', alignment: 'text-center' },
            { field: 'schaITD', title: 'Schedule A-Inception To Date', width: 80, filterable: false, template: '<input type="checkbox"[checked] = "dataItem.schaITD" disabled />', alignment: 'text-center' },
            { field: 'schaColl', title: 'Schedule A-Collapsed', width: 80, filterable: false, template: '<input type="checkbox"[checked] = "dataItem.schaColl" disabled />', alignment: 'text-center' },
            { field: 'schaP', title: 'Schedule A-Current Period', width: 80, filterable: false, template: '<input type="checkbox"[checked] = "dataItem.schaP" disabled />', alignment: 'text-center' },
            { field: 'homevideo', title: 'Home Video Royalty', width: 75, filterable: false, template: '<input type="checkbox"[checked] = "dataItem.homevideo" disabled />', alignment: 'text-center' },
            { field: 'Gross', title: 'Gross Participation', width: 80, filterable: false, template: '<input type="checkbox"[checked] = "dataItem.Gross" disabled />', alignment: 'text-center' },
            { field: 'Residual', title: 'Residuals', width: 50, filterable: false, template: '<input type="checkbox"[checked] = "dataItem.Residual" disabled />', alignment: 'text-center' },
            { field: 'prodcost', title: 'Production Cost Interest', width: 80, filterable: false, template: '<input type="checkbox"[checked] = "dataItem.prodcost" disabled />', alignment: 'text-center' },
            { field: 'direct', title: 'Direct Cost', width: 60, filterable: false, template: '<input type="checkbox"[checked] = "dataItem.direct" disabled />', alignment: 'text-center' }];
        _this.isLoading = true;
        _this.renderer.addClass(document.body, "app-full-view");
        _this.entity = new Entity();
        _this.config.selectable.mode = 'multiple';
        _this.config.selectable.checkboxOnly = true;
        return _this;
    }
    PrintStatementComponent.prototype.ngOnInit = function () {
        this.globalSettings.routeWinIdMapping = [];
        this.globalSettings.routeWinIdMapping.push({ routeLink: this.currenturl, winid: 0, winidencrypted: null, buttonpanelaccess: null, pageName: "PRINT E-STATEMENTS" });
        this.setWindowAccessId(this.globalSettings);
        this.SetSpliterHeight(window.innerHeight);
        this.isLoading = false;
    };
    PrintStatementComponent.prototype.ngDoCheck = function () {
        this.config.height = this.setGridViewHeight(50);
    };
    PrintStatementComponent.prototype.onPeriodEndDateChange = function (value) {
        value = this.setLastDayOfMonth(value);
        this.entity.periodEndDate = value;
        this.entity.periodEndDateFormatted = value ? this.ConvertToStringDateFormatFullLength(value) : null;
    };
    PrintStatementComponent.prototype.onPeriodEndDateClear = function () {
        this.entity.periodEndDate = this.entity.periodEndDateFormatted = null;
    };
    PrintStatementComponent.prototype.onClickGetStatements = function () {
        var _this = this;
        if (this.entity.groupId) {
            this.checkIfESDDocExists();
            this.getGridData(this.entity);
        }
        else
            this.showMessage("Kindly Select the Contract Group").subscribe(function (result) {
                _this.setFocusAfterValidation("contractgroupSearch", "HTML");
            });
    };
    PrintStatementComponent.prototype.checkIfESDDocExists = function () {
        var _this = this;
        this.service.SearchDataForDetail({ groupId: this.entity.groupId, dayId: this.convertDateToYYYYMMDDFormat(this.entity.periodEndDate) }, this.controllerName).subscribe(function (result) {
            if (result.json().message.status) {
                _this.entity.esdDocCount = result.json().message.outParam[0].paramValue;
            }
            else
                _this.showMessage(result.json().message.lastUserMessage, __WEBPACK_IMPORTED_MODULE_6__common_constants__["a" /* UserMessages */].showMessageTitle, result.json().message.userMessages);
        }, function (errData) { _this.isLoading = false; });
    };
    PrintStatementComponent.prototype.getGridData = function (entity) {
        var _this = this;
        this.isLoading = true;
        entity.dayId = this.convertDateToYYYYMMDDFormat(this.entity.periodEndDate);
        this.service.SearchData(entity, this.controllerName).subscribe(function (result) {
            if (result.json().message.status) {
                var tableCoverLetter = [];
                var tableResult = [];
                if (result.json().entityList[0] && result.json().entityList[0].formatDynamicData[5]) {
                    tableResult = {
                        message: result.json().message,
                        entityList: result.json().entityList[0].formatDynamicData[5]
                    };
                }
                if (result.json().entityList[0] && result.json().entityList[0].formatDynamicData[6]) {
                    tableCoverLetter = result.json().entityList[0].formatDynamicData[6];
                }
                if (tableResult.entityList.length != 0) {
                    _this.entity.transmitStatus = (tableResult.entityList[0].toTransmit) == 1 ? "Yes" : "No";
                    var errorMsg = "<ul>";
                    if ((tableResult.entityList[0].toTransmit) == 1) {
                        if (tableCoverLetter.length != 0) {
                            for (var i = 0; i < tableCoverLetter.length; i++) {
                                if (tableCoverLetter[i].file_move_ind == 0 && tableCoverLetter[i].to_transmit_ind == 1 && tableCoverLetter[i].file_status.trim() != "MOVED_SUCCESSFULL") {
                                    errorMsg += "<li> Cover Letter " + tableCoverLetter[i].file_name + " has not been moved to Statement Package folder.</li>";
                                }
                            }
                        }
                    }
                    if (errorMsg.length > 4) {
                        errorMsg += "</ul>";
                        _this.showMessage(errorMsg, "Error list");
                    }
                }
                _this.bindGrid(tableResult);
            }
            else
                _this.showMessage(result.json().message.lastUserMessage, __WEBPACK_IMPORTED_MODULE_6__common_constants__["a" /* UserMessages */].showMessageTitle, result.json().message.userMessages);
            _this.isLoading = false;
        }, function (errData) { _this.isLoading = false; });
    };
    PrintStatementComponent.prototype.postLoadGridData = function () {
        this.mySelection = [];
        var j = 0;
        for (var i = 0; i < this.GridResult.length; i++) {
            if (this.GridResult[i].checked) {
                this.mySelection[j] = this.GridResult[i];
                j++;
            }
        }
    };
    PrintStatementComponent.prototype.onClickPrint = function () {
        if (this.mySelection.length == 0) {
            this.showMessage(__WEBPACK_IMPORTED_MODULE_6__common_constants__["a" /* UserMessages */].SelectRowFromGrid);
        }
        else {
            this.isLoading = true;
            this.entity.selectedStatement = [];
            for (var i = 0; i < this.mySelection.length; i++) {
                var tempGrid = void 0;
                tempGrid = this.mySelection[i];
                this.entity.selectedStatement.push({ statementCode: tempGrid.statement_code, contractNumber: tempGrid.contractNumber, reportName: tempGrid.reportname, coverLetter: tempGrid.coverLetter, copies: tempGrid.noOfCopies });
            }
            this.entity.actionName = "PrintStatement";
            this.onClickSaveRecord(this.entity);
        }
    };
    PrintStatementComponent.prototype.postInsertUpdateGrid = function () {
        var _this = this;
        this.entity.msgList = this.message.userMessages;
        if (this.entity.msgList.length > 1) {
            var userMsg_1 = "<ul>";
            this.entity.msgList.forEach(function (msg) { msg != "UserInfo" ? userMsg_1 += "<li>" + msg + "</li>" : null; });
            userMsg_1 += "</ul>";
            this.showMessage(userMsg_1, __WEBPACK_IMPORTED_MODULE_6__common_constants__["a" /* UserMessages */].showMessageTitle).subscribe(function (result) {
                if (result)
                    _this.getGridData(_this.entity);
            });
        }
    };
    PrintStatementComponent.prototype.onClickApplyChanges = function () {
        this.entity.selectedStatement = [];
        this.entity.actionName = "ESDDeliveryRequest";
        this.entity.selectedStatement = this.GridResult;
        for (var i = 0; i < this.entity.selectedStatement.length; i++) {
            this.entity.selectedStatement[i].groupId = this.entity.groupId;
            this.entity.selectedStatement[i].dayId = this.convertDateToYYYYMMDDFormat(this.entity.periodEndDate);
            this.entity.selectedStatement[i].reportName = this.GridResult[i].reportname;
            if (this.mySelection.indexOf(this.entity.selectedStatement[i]) >= 0)
                this.entity.selectedStatement[i].status = true;
            else
                this.entity.selectedStatement[i].status = false;
        }
        this.updateESDDeliveryDoc(this.entity);
    };
    PrintStatementComponent.prototype.updateESDDeliveryDoc = function (entity) {
        var _this = this;
        this.isLoading = true;
        this.service.InsertUpdateData(entity, this.controllerName).subscribe(function (result) {
            _this.message = result.json();
            if (_this.message.status) {
                _this.entity.msgList = _this.message.userMessages;
                if (_this.entity.msgList.length > 1) {
                    var userMsg_2 = "<ul>";
                    _this.entity.msgList.forEach(function (msg) { msg != "UserInfo" ? userMsg_2 += "<li>" + msg + "</li>" : null; });
                    userMsg_2 += "</ul>";
                    _this.isLoading = false;
                    _this.showMessage(userMsg_2, __WEBPACK_IMPORTED_MODULE_6__common_constants__["a" /* UserMessages */].showMessageTitle).subscribe(function (result) {
                        if (result)
                            _this.getGridData(_this.entity);
                    });
                }
            }
            else {
                _this.isLoading = false;
                _this.showMessage(_this.message.lastUserMessage, __WEBPACK_IMPORTED_MODULE_6__common_constants__["a" /* UserMessages */].showMessageTitle, _this.message.userMessages).subscribe(function (result) {
                    if (result)
                        _this.getGridData(_this.entity);
                });
                ;
            }
        }, function (error) { this.isLoading = false; });
    };
    PrintStatementComponent.prototype.onContractGroupSearchChange = function (value) {
        this.entity.contractGroupSearch = value === '' ? null : value;
    };
    PrintStatementComponent.prototype.closeSearch = function () {
        this.openFlyoff = false;
        this.tempFlyoffSelectedRowData = null;
    };
    PrintStatementComponent.prototype.openFlyoffSearch = function (mode) {
        this.openFlyoff = true;
    };
    PrintStatementComponent.prototype.onClickFlyoffRow = function (e) {
        this.tempFlyoffSelectedRowData = e;
    };
    PrintStatementComponent.prototype.ondblClickFlyoffRow = function (e) {
        this.entity.groupId = e.dataItem.contractGroupId;
        this.entity.contractGroupSearch = e.dataItem.contractGroupName;
        this.closeSearch();
    };
    PrintStatementComponent.prototype.onFlyOffOk = function () {
        if (!this.tempFlyoffSelectedRowData) {
            this.showMessage(__WEBPACK_IMPORTED_MODULE_6__common_constants__["a" /* UserMessages */].okselectRecord);
            return;
        }
        this.ondblClickFlyoffRow(this.tempFlyoffSelectedRowData);
    };
    PrintStatementComponent.prototype.postClearFlyOffSearch = function (source) {
        this.entity.groupId = null;
        this.entity.contractGroupSearch = null;
    };
    PrintStatementComponent.prototype.onClickReset = function () {
        this.entity = new Entity();
        this.onClickResetSearch(this.globalSettings, this.renderer);
    };
    PrintStatementComponent.prototype.onMultiselectContract = function (selectItems) {
        this.mySelection = selectItems;
    };
    PrintStatementComponent.prototype.onSelectAllChange = function (selectAllState) { };
    return PrintStatementComponent;
}(__WEBPACK_IMPORTED_MODULE_1__common_base_component__["a" /* BaseComponent */]));
PrintStatementComponent = __decorate([
    __webpack_require__.i(__WEBPACK_IMPORTED_MODULE_0__angular_component__["k" /* Component */])({
        selector: 'printestatements',
        template: __webpack_require__(2221),
        host: { '(window:resize)': 'onWindowResize($event)' }
    }),
    __metadata("design:paramtypes", [typeof (_a = typeof __WEBPACK_IMPORTED_MODULE_0__angular_component__["l" /* Router */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_0__angular_component__["l" /* Router */]) === "function" && _a || Object, typeof (_b = typeof __WEBPACK_IMPORTED_MODULE_2__providers_providers_component__["a" /* AuthenticationService */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_2__providers_providers_component__["a" /* AuthenticationService */]) === "function" && _b || Object, typeof (_c = typeof __WEBPACK_IMPORTED_MODULE_3__kendo_component__["j" /* DialogService */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_3__kendo_component__["j" /* DialogService */]) === "function" && _c || Object, typeof (_d = typeof __WEBPACK_IMPORTED_MODULE_5_ng2_toastr_ng2_toastr__["ToastsManager"] !== "undefined" && __WEBPACK_IMPORTED_MODULE_5_ng2_toastr_ng2_toastr__["ToastsManager"]) === "function" && _d || Object, typeof (_e = typeof __WEBPACK_IMPORTED_MODULE_0__angular_component__["m" /* ViewContainerRef */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_0__angular_component__["m" /* ViewContainerRef */]) === "function" && _e || Object, typeof (_f = typeof __WEBPACK_IMPORTED_MODULE_5_ng2_toastr_ng2_toastr__["ToastOptions"] !== "undefined" && __WEBPACK_IMPORTED_MODULE_5_ng2_toastr_ng2_toastr__["ToastOptions"]) === "function" && _f || Object, typeof (_g = typeof __WEBPACK_IMPORTED_MODULE_4__config_global_settings__["a" /* GlobalSettings */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_4__config_global_settings__["a" /* GlobalSettings */]) === "function" && _g || Object, typeof (_h = typeof __WEBPACK_IMPORTED_MODULE_2__providers_providers_component__["b" /* ParisDBService */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_2__providers_providers_component__["b" /* ParisDBService */]) === "function" && _h || Object, typeof (_j = typeof __WEBPACK_IMPORTED_MODULE_0__angular_component__["s" /* Renderer2 */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_0__angular_component__["s" /* Renderer2 */]) === "function" && _j || Object])
], PrintStatementComponent);

var Entity = (function () {
    function Entity() {
        this.esdDocCount = 0;
    }
    return Entity;
}());
var _a, _b, _c, _d, _e, _f, _g, _h, _j;


/***/ }),

/***/ 1853:
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "a", function() { return ProcessingQueueComponent; });
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_0__angular_component__ = __webpack_require__(49);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_1__common_base_component__ = __webpack_require__(17);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_2__providers_providers_component__ = __webpack_require__(7);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_3__kendo_component__ = __webpack_require__(66);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_4__config_global_settings__ = __webpack_require__(25);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_5_ng2_toastr_ng2_toastr__ = __webpack_require__(11);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_5_ng2_toastr_ng2_toastr___default = __webpack_require__.n(__WEBPACK_IMPORTED_MODULE_5_ng2_toastr_ng2_toastr__);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_6__common_constants__ = __webpack_require__(13);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_7_rxjs_observable_forkJoin__ = __webpack_require__(118);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_7_rxjs_observable_forkJoin___default = __webpack_require__.n(__WEBPACK_IMPORTED_MODULE_7_rxjs_observable_forkJoin__);
var __extends = (this && this.__extends) || (function () {
    var extendStatics = Object.setPrototypeOf ||
        ({ __proto__: [] } instanceof Array && function (d, b) { d.__proto__ = b; }) ||
        function (d, b) { for (var p in b) if (b.hasOwnProperty(p)) d[p] = b[p]; };
    return function (d, b) {
        extendStatics(d, b);
        function __() { this.constructor = d; }
        d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
    };
})();
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};








var ProcessingQueueComponent = (function (_super) {
    __extends(ProcessingQueueComponent, _super);
    function ProcessingQueueComponent(_router, autoService, zone, aservice, renderer, _message, toastr, vcr, toastrOptions, globalSettings, service) {
        var _this = _super.call(this, _router, aservice, _message, toastr, vcr, toastrOptions, service) || this;
        _this._router = _router;
        _this.autoService = autoService;
        _this.zone = zone;
        _this.aservice = aservice;
        _this.renderer = renderer;
        _this._message = _message;
        _this.toastr = toastr;
        _this.vcr = vcr;
        _this.toastrOptions = toastrOptions;
        _this.globalSettings = globalSettings;
        _this.service = service;
        _this.enableButtonAccess = false;
        _this.openDailog = false;
        _this.clearFilter = false;
        _this.GridModel = [{ field: 'processingOrder', title: 'Order', width: 100, filterable: true, format: "{0:d}", filter: 'numeric' },
            { field: 'priority', title: 'Priority', width: 100, filterable: true },
            { field: 'groupName', title: 'Name', width: 200, filterable: true },
            {
                field: 'holdIndicator', title: 'Hold Indicator', width: 100, filterable: true,
                template: '<input type="checkbox"[checked] = "dataItem.holdIndicator" disabled />'
            },
            { field: 'jobStatus', title: 'Batch Status', width: 200, filterable: true },
            { field: 'processingPeriod', title: 'Period', width: 200, filterable: true, filter: 'date', format: "{0:MM/dd/yyyy}", },
            { field: 'assignedUser', title: 'Manager', width: 200, filterable: true },
            { field: 'submitDate', title: 'Submitted', width: 200, filter: 'date', format: "{0:MM/dd/yyyy HH:mm:ss}", filterable: true },
            { field: 'completedDate', title: 'Completed', width: 200, filter: 'date', format: "{0:MM/dd/yyyy HH:mm:ss}", filterable: true }];
        _this.isLoading = true;
        _this.renderer.addClass(document.body, 'app-full-view');
        _this.enviOptions.toggleMainMenu = false;
        _this.entity = new Entity();
        _this.config.rowCallback = _this.changeGridRowColor;
        _this.autoDataSource = new AutoDataSource();
        _this.menuItems = [{ displayName: 'Move Up', index: 1, isEnable: false },
            { displayName: 'Move Down', index: 2, isEnable: false },
            { displayName: 'Move To Position', index: 3, isEnable: false },
            { displayName: 'Move To Top', index: 4, isEnable: false },
            { displayName: 'Move To Bottom', index: 5, isEnable: false },
            { displayName: 'Hold', index: 6, isEnable: false },
            { displayName: 'Unhold', index: 7, isEnable: false }];
        return _this;
    }
    ProcessingQueueComponent.prototype.ngOnInit = function () {
        this.globalSettings.routeWinIdMapping = [];
        this.globalSettings.routeWinIdMapping.push({ routeLink: this.currenturl, winid: 0, winidencrypted: null, buttonpanelaccess: null, pageName: "Processing Queue" });
        this.setWindowAccessId(this.globalSettings);
        this.SetSpliterHeight(window.innerHeight);
        this.fillAutoComplete();
    };
    ProcessingQueueComponent.prototype.fillAutoComplete = function () {
        var _this = this;
        __webpack_require__.i(__WEBPACK_IMPORTED_MODULE_7_rxjs_observable_forkJoin__["forkJoin"])([this.autoService.GetListItemData({}, __WEBPACK_IMPORTED_MODULE_6__common_constants__["h" /* ApiActionName */].GetProMgrQueuePeriod),
            this.autoService.GetListItemData({}, __WEBPACK_IMPORTED_MODULE_6__common_constants__["h" /* ApiActionName */].GetProMgrQueueStatus),]).subscribe(function (results) {
            _this.autoDataSource.period = results[0].json();
            _this.entity.period = _this.autoDataSource.period[0].itemValue;
            _this.autoDataSource.status = results[1].json();
            _this.autoDataSource.status.push({ itemData: 'All', itemValue: null });
            _this.getGridData({});
            _this.getBatchData();
        }, function (errData) { _this.isLoading = false; });
    };
    ProcessingQueueComponent.prototype.ngDoCheck = function () {
        this.config.height = this.setGridViewHeight(50);
    };
    ProcessingQueueComponent.prototype.postSetButtonPanelAccess = function () {
        if (this.actualButtonPanelMatrix.AllowAdd || this.actualButtonPanelMatrix.AllowEdit) {
            this.enableButtonAccess = true;
            this.menuItems.forEach(function (d) { d.isEnable = true; });
        }
    };
    ProcessingQueueComponent.prototype.changeGridRowColor = function (context) {
        return context.dataItem.submitDate != null ? "grey" : "";
    };
    ProcessingQueueComponent.prototype.getBatchData = function () {
        var _this = this;
        this.isLoading = true;
        this.service.SearchDataForDetail({ status: this.entity.batchstatus, actionType: "StartStop" }, this.controllerName).subscribe(function (result) {
            if (result.json().message.status) {
                _this.entity.currentStatus = result.json().message.outParam[0].paramValue;
                if (_this.entity.currentStatus == 'ON')
                    _this.entity.onOffIndicator = true;
                else
                    _this.entity.onOffIndicator = false;
            }
            else
                _this.showMessage(result.json().message.lastUserMessage, __WEBPACK_IMPORTED_MODULE_6__common_constants__["a" /* UserMessages */].showMessageTitle, result.json().message.userMessages);
            _this.isLoading = false;
        }, function (errData) { _this.isLoading = false; });
    };
    ProcessingQueueComponent.prototype.onPeriodTypeChange = function (value) {
        this.entity.period = value ? value : null;
    };
    ProcessingQueueComponent.prototype.onStatusTypeChange = function (value) {
        this.entity.status = value ? value : null;
    };
    ProcessingQueueComponent.prototype.onClickSearch = function () {
        this.clearFilter = true;
        this.entity.holdIndicator = undefined;
        this.getGridData({ contractGroup: this.entity.contractGroup, period: this.entity.period, status: this.entity.status, manager: this.entity.manager, gridFlag: this.entity.gridFlag });
    };
    ProcessingQueueComponent.prototype.onClickStartStop = function (value) {
        this.entity.batchstatus = value ? value : null;
        this.getBatchData();
    };
    ProcessingQueueComponent.prototype.onClickHold = function (value) {
        var _this = this;
        this.isLoading = true;
        this.entity.updateAction = value ? value : null;
        this.entity.actionType = "HoldStatus";
        this.service.InsertUpdateData(this.entity, this.controllerName).subscribe(function (result) {
            _this.disableSaveButton = true;
            _this.message = result.json();
            if (_this.message.status) {
                setTimeout(function () {
                    _this.showToastrMessage(_this.message.lastUserMessage, '', __WEBPACK_IMPORTED_MODULE_6__common_constants__["b" /* ToasterType */].Success);
                }, 1000);
                if (_this.entity.contractGroup != null || _this.entity.period != null || _this.entity.status || _this.entity.manager)
                    _this.getGridData({ contractGroup: _this.entity.contractGroup, period: _this.entity.period, status: _this.entity.status, manager: _this.entity.manager, gridFlag: _this.entity.gridFlag });
                else {
                    _this.getGridData({});
                }
            }
            else {
                _this.showMessage(_this.message.lastUserMessage, __WEBPACK_IMPORTED_MODULE_6__common_constants__["a" /* UserMessages */].showMessageTitle, _this.message.userMessages);
                _this.isLoading = false;
            }
        }, function (errData) { _this.disableSaveButton = true; _this.isLoading = false; });
    };
    ProcessingQueueComponent.prototype.onClickAction = function (value) {
        var _this = this;
        this.isLoading = true;
        this.entity.updateAction = value ? value : null;
        this.service.SearchDataForDetail({ queueId: this.entity.queueId, actionType: "MaxOrder" }, this.controllerName).subscribe(function (result) {
            if (result.json().message.status) {
                var msg = "";
                _this.entity.maxProcessingOrder = result.json().entity.maxOrderEntity.maxProcessingOrder;
                if (_this.entity.updateAction == 'Move Up') {
                    if (_this.entity.queueOrder == 1)
                        msg = "CANNOT MOVE UP. Contract Group already at the First Position.";
                    else
                        _this.getActionData();
                }
                else if (_this.entity.updateAction == 'Move Down') {
                    if (_this.entity.queueOrder == _this.entity.maxProcessingOrder)
                        msg = "CANNOT MOVE DOWN. Contract Group already at the Last position.";
                    else
                        _this.getActionData();
                }
                else if (_this.entity.updateAction == 'Move To Position') {
                    _this.entity.queueOrder = _this.entity.position;
                    _this.getActionData();
                }
                else if (_this.entity.updateAction == 'Move To Top') {
                    if (_this.entity.queueOrder == 1)
                        msg = "CANNOT MOVE UP. Contract Group already at the First Position.";
                    else
                        _this.getActionData();
                }
                else if (_this.entity.updateAction == 'Move To Bottom') {
                    if (_this.entity.queueOrder == _this.entity.maxProcessingOrder)
                        msg = "CANNOT MOVE DOWN. Contract Group already at the Last position.";
                    else
                        _this.getActionData();
                }
                if (msg != "") {
                    _this.showMessage(msg);
                    _this.isLoading = false;
                }
            }
            else {
                _this.showMessage(result.json().message.lastUserMessage, __WEBPACK_IMPORTED_MODULE_6__common_constants__["a" /* UserMessages */].showMessageTitle, result.json().message.userMessages);
                _this.isLoading = false;
            }
        }, function (errData) { _this.isLoading = false; });
    };
    ProcessingQueueComponent.prototype.onMenuItemClicked = function (e) {
        switch (e.menuItem.displayName) {
            case "Move Up":
            case "Move Down":
            case "Move To Top":
            case "Move To Bottom":
                this.onClickAction(e.menuItem.displayName);
                break;
            case "Move To Position":
                this.openDailog = true;
                break;
            case "Hold":
            case "Unhold":
                this.onClickHold(e.menuItem.displayName);
                break;
            default:
                break;
        }
    };
    ProcessingQueueComponent.prototype.getActionData = function () {
        var _this = this;
        this.service.SearchDataForDetail({ actionType: "Action", queueId: this.entity.queueId, queueOrder: (this.entity.updateAction == 'Move Up' || this.entity.updateAction == 'Move Down' || this.entity.updateAction == 'Move To Position') ? this.entity.queueOrder : null, updateAction: this.entity.updateAction }, this.controllerName).subscribe(function (result) {
            if (result.json().message.status) {
                _this.entity.dependant = result.json().message.outParam[0].paramValue;
                _this.entity.paraentConGroup = result.json().message.outParam[1].paramValue;
                _this.entity.parentProcessingOrder = result.json().message.outParam[2].paramValue;
                if (!_this.entity.parentProcessingOrder)
                    _this.entity.parentProcessingOrder = 0;
                if (_this.entity.dependant == 'no')
                    _this.updateActionData();
                else {
                    _this.isLoading = false;
                    _this.showMessage("Contract Group Cannot be moved. Contract Group Dependant on " + _this.entity.paraentConGroup + " (Processing Order : " + _this.entity.parentProcessingOrder + " )");
                }
            }
            else {
                _this.isLoading = false;
                _this.showMessage(result.json().message.lastUserMessage, __WEBPACK_IMPORTED_MODULE_6__common_constants__["a" /* UserMessages */].showMessageTitle, result.json().message.userMessages);
            }
        }, function (errData) { _this.isLoading = false; });
    };
    ProcessingQueueComponent.prototype.updateActionData = function () {
        var _this = this;
        this.isLoading = true;
        this.entity.actionType = "ProcessingOrder";
        switch (this.entity.updateAction) {
            case "Move Up":
                this.entity.processingOrder = this.entity.queueOrder - 1;
                break;
            case "Move Down":
                this.entity.processingOrder = this.entity.queueOrder + 1;
                break;
            case "Move To Top":
                this.entity.processingOrder = 1;
                break;
            case "Move To Bottom":
                this.entity.processingOrder = this.entity.maxProcessingOrder;
                break;
            case "Move To Position":
                this.entity.queueOrder = this.entity.queueOrderUpdate;
                this.entity.processingOrder = this.entity.position;
                this.entity.updateAction = 'ChangeProcOrder';
                break;
            default:
                break;
        }
        this.service.InsertUpdateData(this.entity, this.controllerName).subscribe(function (result) {
            _this.disableSaveButton = true;
            _this.message = result.json();
            if (_this.message.status) {
                setTimeout(function () {
                    _this.showToastrMessage('Processing Order has been changed Successfully', '', __WEBPACK_IMPORTED_MODULE_6__common_constants__["b" /* ToasterType */].Success);
                }, 1000);
                if (_this.entity.contractGroup != null || _this.entity.period != null || _this.entity.status || _this.entity.manager) {
                    _this.getGridData({ contractGroup: _this.entity.contractGroup, period: _this.entity.period, status: _this.entity.status, manager: _this.entity.manager, gridFlag: _this.entity.gridFlag });
                }
                else {
                    _this.getGridData({});
                }
                _this.closeDlg();
            }
            else {
                _this.showMessage(_this.message.lastUserMessage, __WEBPACK_IMPORTED_MODULE_6__common_constants__["a" /* UserMessages */].showMessageTitle, _this.message.userMessages);
                _this.isLoading = false;
            }
        }, function (errData) { _this.disableSaveButton = true; _this.isLoading = false; });
    };
    ProcessingQueueComponent.prototype.onSelectGridRow = function (e) {
        this.entity.queueId = e.dataItem.queueId;
        this.entity.queueOrder = this.entity.position = this.entity.queueOrderUpdate = e.dataItem.processingOrder;
        this.entity.holdIndicator = e.dataItem.holdIndicator;
        this.entity.submitDate = e.dataItem.submitDate;
        if (this.actualButtonPanelMatrix.AllowEdit) {
            this.entity.holdIndicator ? this.menuItems.forEach(function (d) { if (d.displayName == "Hold")
                d.isEnable = false; }) : this.menuItems.forEach(function (d) {
                if (d.displayName == "Unhold")
                    d.isEnable = false;
            });
            if ((!this.entity.submitDate && !this.clearFilter) || (!this.entity.contractGroup && !this.entity.status && !this.entity.manager && !this.entity.submitDate && this.clearFilter))
                this.menuItems.forEach(function (d) {
                    if (d.displayName == "Move Up" || d.displayName == "Move Down" || d.displayName == "Move To Position" || d.displayName == "Move To Top" || d.displayName == "Move To Bottom")
                        d.isEnable = true;
                });
            else if (!this.entity.submitDate && this.clearFilter) {
                this.menuItems.forEach(function (d) {
                    if (d.displayName == "Move Up" || d.displayName == "Move Down")
                        d.isEnable = false;
                    else if (d.displayName == "Move To Position" || d.displayName == "Move To Top" || d.displayName == "Move To Bottom")
                        d.isEnable = true;
                });
            }
            else
                this.menuItems.forEach(function (d) {
                    if (d.displayName == "Move Up" || d.displayName == "Move Down" || d.displayName == "Move To Position" || d.displayName == "Move To Top" || d.displayName == "Move To Bottom")
                        d.isEnable = true;
                });
        }
    };
    ProcessingQueueComponent.prototype.onClickReset = function () {
        this.entity = new Entity();
        this.entity.period = this.autoDataSource.period[0].itemValue;
        this.getGridData({});
    };
    ProcessingQueueComponent.prototype.closeDlg = function () {
        this.openDailog = false;
    };
    ProcessingQueueComponent.prototype.processGridResultBeforeLoadData = function () {
        var _this = this;
        if (this.GridResult)
            this.GridResult.forEach(function (d) {
                if (d.completedDate != null)
                    d.completedDate = new Date(_this.datePipe.transform(d.completedDate, __WEBPACK_IMPORTED_MODULE_6__common_constants__["i" /* Formats */].DateTimeFormat));
                if (d.submitDate != null)
                    d.submitDate = new Date(_this.datePipe.transform(d.submitDate, __WEBPACK_IMPORTED_MODULE_6__common_constants__["i" /* Formats */].DateTimeFormat));
                if (d.processingPeriod != null)
                    d.processingPeriod = new Date(_this.datePipe.transform(d.processingPeriod, __WEBPACK_IMPORTED_MODULE_6__common_constants__["i" /* Formats */].DateFormat));
            });
    };
    return ProcessingQueueComponent;
}(__WEBPACK_IMPORTED_MODULE_1__common_base_component__["a" /* BaseComponent */]));
ProcessingQueueComponent = __decorate([
    __webpack_require__.i(__WEBPACK_IMPORTED_MODULE_0__angular_component__["k" /* Component */])({
        selector: 'processingqueue',
        template: __webpack_require__(2222),
        host: { '(window:resize)': 'onWindowResize($event)' }
    }),
    __metadata("design:paramtypes", [typeof (_a = typeof __WEBPACK_IMPORTED_MODULE_0__angular_component__["l" /* Router */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_0__angular_component__["l" /* Router */]) === "function" && _a || Object, typeof (_b = typeof __WEBPACK_IMPORTED_MODULE_2__providers_providers_component__["c" /* AutocompleteService */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_2__providers_providers_component__["c" /* AutocompleteService */]) === "function" && _b || Object, typeof (_c = typeof __WEBPACK_IMPORTED_MODULE_0__angular_component__["o" /* NgZone */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_0__angular_component__["o" /* NgZone */]) === "function" && _c || Object, typeof (_d = typeof __WEBPACK_IMPORTED_MODULE_2__providers_providers_component__["a" /* AuthenticationService */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_2__providers_providers_component__["a" /* AuthenticationService */]) === "function" && _d || Object, typeof (_e = typeof __WEBPACK_IMPORTED_MODULE_0__angular_component__["s" /* Renderer2 */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_0__angular_component__["s" /* Renderer2 */]) === "function" && _e || Object, typeof (_f = typeof __WEBPACK_IMPORTED_MODULE_3__kendo_component__["j" /* DialogService */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_3__kendo_component__["j" /* DialogService */]) === "function" && _f || Object, typeof (_g = typeof __WEBPACK_IMPORTED_MODULE_5_ng2_toastr_ng2_toastr__["ToastsManager"] !== "undefined" && __WEBPACK_IMPORTED_MODULE_5_ng2_toastr_ng2_toastr__["ToastsManager"]) === "function" && _g || Object, typeof (_h = typeof __WEBPACK_IMPORTED_MODULE_0__angular_component__["m" /* ViewContainerRef */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_0__angular_component__["m" /* ViewContainerRef */]) === "function" && _h || Object, typeof (_j = typeof __WEBPACK_IMPORTED_MODULE_5_ng2_toastr_ng2_toastr__["ToastOptions"] !== "undefined" && __WEBPACK_IMPORTED_MODULE_5_ng2_toastr_ng2_toastr__["ToastOptions"]) === "function" && _j || Object, typeof (_k = typeof __WEBPACK_IMPORTED_MODULE_4__config_global_settings__["a" /* GlobalSettings */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_4__config_global_settings__["a" /* GlobalSettings */]) === "function" && _k || Object, typeof (_l = typeof __WEBPACK_IMPORTED_MODULE_2__providers_providers_component__["b" /* ParisDBService */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_2__providers_providers_component__["b" /* ParisDBService */]) === "function" && _l || Object])
], ProcessingQueueComponent);

var Entity = (function () {
    function Entity() {
        this.batchstatus = null;
    }
    return Entity;
}());
var AutoDataSource = (function () {
    function AutoDataSource() {
    }
    return AutoDataSource;
}());
var _a, _b, _c, _d, _e, _f, _g, _h, _j, _k, _l;


/***/ }),

/***/ 1854:
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "a", function() { return ProcessingQueueHistoryComponent; });
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_0__angular_component__ = __webpack_require__(49);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_1__common_base_component__ = __webpack_require__(17);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_2__providers_providers_component__ = __webpack_require__(7);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_3__kendo_component__ = __webpack_require__(66);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_4__config_global_settings__ = __webpack_require__(25);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_5_ng2_toastr_ng2_toastr__ = __webpack_require__(11);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_5_ng2_toastr_ng2_toastr___default = __webpack_require__.n(__WEBPACK_IMPORTED_MODULE_5_ng2_toastr_ng2_toastr__);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_6__common_constants__ = __webpack_require__(13);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_7_rxjs_observable_forkJoin__ = __webpack_require__(118);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_7_rxjs_observable_forkJoin___default = __webpack_require__.n(__WEBPACK_IMPORTED_MODULE_7_rxjs_observable_forkJoin__);
var __extends = (this && this.__extends) || (function () {
    var extendStatics = Object.setPrototypeOf ||
        ({ __proto__: [] } instanceof Array && function (d, b) { d.__proto__ = b; }) ||
        function (d, b) { for (var p in b) if (b.hasOwnProperty(p)) d[p] = b[p]; };
    return function (d, b) {
        extendStatics(d, b);
        function __() { this.constructor = d; }
        d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
    };
})();
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};








var ProcessingQueueHistoryComponent = (function (_super) {
    __extends(ProcessingQueueHistoryComponent, _super);
    function ProcessingQueueHistoryComponent(_router, AutoService, zone, aservice, renderer, _message, toastr, vcr, toastrOptions, globalSettings, service) {
        var _this = _super.call(this, _router, aservice, _message, toastr, vcr, toastrOptions, service) || this;
        _this._router = _router;
        _this.AutoService = AutoService;
        _this.zone = zone;
        _this.aservice = aservice;
        _this.renderer = renderer;
        _this._message = _message;
        _this.toastr = toastr;
        _this.vcr = vcr;
        _this.toastrOptions = toastrOptions;
        _this.globalSettings = globalSettings;
        _this.service = service;
        _this.GridModel = [
            { field: 'groupName', title: 'Group Name', width: 150, filterable: true },
            { field: 'dayID', title: 'Period', width: 100, filterable: true, format: "{0:MM/dd/yyyy}", filter: 'date' },
            { field: 'changeDate', title: 'Change Date', width: 100, filterable: true, format: "{0:MM/dd/yyyy}", filter: 'date' },
            { field: 'comments', title: 'Comments', width: 200, filterable: true },
            { field: 'jobStatus', title: 'Status', width: 110, filterable: true },
            { field: 'actualSubmitDate', title: 'Actual Submit Date', width: 130, filterable: true, format: "{0:MM/dd/yyyy HH:mm:ss}", filter: 'date' },
            { field: 'completedDate', title: 'Completed Date', width: 130, filterable: true, format: "{0:MM/dd/yyyy HH:mm:ss}", filter: 'date' }
        ];
        _this.renderer.addClass(document.body, "app-full-view");
        _this.isLoading = true;
        _this.entity = new Entity();
        return _this;
    }
    ProcessingQueueHistoryComponent.prototype.ngOnInit = function () {
        this.setWindowAccessId(this.globalSettings);
        this.SetSpliterHeight(window.innerHeight);
        this.fillAutoComplete();
    };
    ProcessingQueueHistoryComponent.prototype.ngDoCheck = function () {
        this.config.height = this.setGridViewHeight(50);
    };
    ProcessingQueueHistoryComponent.prototype.fillAutoComplete = function () {
        var _this = this;
        __webpack_require__.i(__WEBPACK_IMPORTED_MODULE_7_rxjs_observable_forkJoin__["forkJoin"])([
            this.AutoService.GetListItemData({}, __WEBPACK_IMPORTED_MODULE_6__common_constants__["h" /* ApiActionName */].GetProMgrQueuePeriod),
            this.AutoService.GetListItemData({}, __WEBPACK_IMPORTED_MODULE_6__common_constants__["h" /* ApiActionName */].GetProMgrQueueHistStatus),
        ]).subscribe(function (results) {
            _this.period = results[0].json();
            _this.entity.period = _this.period[0].itemValue;
            _this.status = results[1].json();
            _this.status.push({ itemData: 'All', itemValue: null });
            _this.getGridData({});
        }, function (errData) { _this.isLoading = false; });
    };
    ProcessingQueueHistoryComponent.prototype.onPeriodTypeChange = function (value) {
        this.entity.period = value ? value : null;
    };
    ProcessingQueueHistoryComponent.prototype.onStatusTypeChange = function (value) {
        this.entity.status = value ? value : null;
    };
    ProcessingQueueHistoryComponent.prototype.onClickSearch = function () {
        this.getGridData({ contractGroup: this.entity.contractGroup, period: this.entity.period, status: this.entity.status, });
    };
    ProcessingQueueHistoryComponent.prototype.onClickReset = function () {
        this.entity = new Entity();
        this.getGridData({});
    };
    ProcessingQueueHistoryComponent.prototype.processGridResultBeforeLoadData = function () {
        var _this = this;
        if (this.GridResult)
            this.GridResult.forEach(function (d) {
                if (d.completedDate != null)
                    d.completedDate = new Date(_this.datePipe.transform(d.completedDate, __WEBPACK_IMPORTED_MODULE_6__common_constants__["i" /* Formats */].DateTimeFormat));
                if (d.actualSubmitDate != null)
                    d.actualSubmitDate = new Date(_this.datePipe.transform(d.actualSubmitDate, __WEBPACK_IMPORTED_MODULE_6__common_constants__["i" /* Formats */].DateTimeFormat));
                if (d.dayID != null)
                    d.dayID = new Date(_this.datePipe.transform(d.dayID, __WEBPACK_IMPORTED_MODULE_6__common_constants__["i" /* Formats */].DateFormat));
            });
    };
    return ProcessingQueueHistoryComponent;
}(__WEBPACK_IMPORTED_MODULE_1__common_base_component__["a" /* BaseComponent */]));
ProcessingQueueHistoryComponent = __decorate([
    __webpack_require__.i(__WEBPACK_IMPORTED_MODULE_0__angular_component__["k" /* Component */])({
        selector: 'processingqueuehistory',
        template: __webpack_require__(2223),
        host: { '(window:resize)': 'onWindowResize($event)' }
    }),
    __metadata("design:paramtypes", [typeof (_a = typeof __WEBPACK_IMPORTED_MODULE_0__angular_component__["l" /* Router */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_0__angular_component__["l" /* Router */]) === "function" && _a || Object, typeof (_b = typeof __WEBPACK_IMPORTED_MODULE_2__providers_providers_component__["c" /* AutocompleteService */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_2__providers_providers_component__["c" /* AutocompleteService */]) === "function" && _b || Object, typeof (_c = typeof __WEBPACK_IMPORTED_MODULE_0__angular_component__["o" /* NgZone */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_0__angular_component__["o" /* NgZone */]) === "function" && _c || Object, typeof (_d = typeof __WEBPACK_IMPORTED_MODULE_2__providers_providers_component__["a" /* AuthenticationService */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_2__providers_providers_component__["a" /* AuthenticationService */]) === "function" && _d || Object, typeof (_e = typeof __WEBPACK_IMPORTED_MODULE_0__angular_component__["s" /* Renderer2 */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_0__angular_component__["s" /* Renderer2 */]) === "function" && _e || Object, typeof (_f = typeof __WEBPACK_IMPORTED_MODULE_3__kendo_component__["j" /* DialogService */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_3__kendo_component__["j" /* DialogService */]) === "function" && _f || Object, typeof (_g = typeof __WEBPACK_IMPORTED_MODULE_5_ng2_toastr_ng2_toastr__["ToastsManager"] !== "undefined" && __WEBPACK_IMPORTED_MODULE_5_ng2_toastr_ng2_toastr__["ToastsManager"]) === "function" && _g || Object, typeof (_h = typeof __WEBPACK_IMPORTED_MODULE_0__angular_component__["m" /* ViewContainerRef */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_0__angular_component__["m" /* ViewContainerRef */]) === "function" && _h || Object, typeof (_j = typeof __WEBPACK_IMPORTED_MODULE_5_ng2_toastr_ng2_toastr__["ToastOptions"] !== "undefined" && __WEBPACK_IMPORTED_MODULE_5_ng2_toastr_ng2_toastr__["ToastOptions"]) === "function" && _j || Object, typeof (_k = typeof __WEBPACK_IMPORTED_MODULE_4__config_global_settings__["a" /* GlobalSettings */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_4__config_global_settings__["a" /* GlobalSettings */]) === "function" && _k || Object, typeof (_l = typeof __WEBPACK_IMPORTED_MODULE_2__providers_providers_component__["b" /* ParisDBService */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_2__providers_providers_component__["b" /* ParisDBService */]) === "function" && _l || Object])
], ProcessingQueueHistoryComponent);

var Entity = (function () {
    function Entity() {
    }
    return Entity;
}());
var _a, _b, _c, _d, _e, _f, _g, _h, _j, _k, _l;


/***/ }),

/***/ 1855:
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "a", function() { return ProMgrRouteApprovalComponent; });
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_0__angular_component__ = __webpack_require__(49);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_1__common_base_component__ = __webpack_require__(17);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_2__providers_providers_component__ = __webpack_require__(7);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_3__kendo_component__ = __webpack_require__(66);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_4__config_global_settings__ = __webpack_require__(25);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_5_ng2_toastr_ng2_toastr__ = __webpack_require__(11);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_5_ng2_toastr_ng2_toastr___default = __webpack_require__.n(__WEBPACK_IMPORTED_MODULE_5_ng2_toastr_ng2_toastr__);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_6__common_constants__ = __webpack_require__(13);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_7__common_custompipe__ = __webpack_require__(424);
var __extends = (this && this.__extends) || (function () {
    var extendStatics = Object.setPrototypeOf ||
        ({ __proto__: [] } instanceof Array && function (d, b) { d.__proto__ = b; }) ||
        function (d, b) { for (var p in b) if (b.hasOwnProperty(p)) d[p] = b[p]; };
    return function (d, b) {
        extendStatics(d, b);
        function __() { this.constructor = d; }
        d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
    };
})();
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};








var ProMgrRouteApprovalComponent = (function (_super) {
    __extends(ProMgrRouteApprovalComponent, _super);
    function ProMgrRouteApprovalComponent(_router, zone, aservice, renderer, _message, toastr, vcr, toastrOptions, globalSettings, service, autoservice) {
        var _this = _super.call(this, _router, aservice, _message, toastr, vcr, toastrOptions, service) || this;
        _this._router = _router;
        _this.zone = zone;
        _this.aservice = aservice;
        _this.renderer = renderer;
        _this._message = _message;
        _this.toastr = toastr;
        _this.vcr = vcr;
        _this.toastrOptions = toastrOptions;
        _this.globalSettings = globalSettings;
        _this.service = service;
        _this.autoservice = autoservice;
        _this.mySelection = [];
        _this.openRejectPanel = false;
        _this.openApprovePanel = false;
        _this.openCommentsPanel = false;
        _this.appsettingsData = new __WEBPACK_IMPORTED_MODULE_6__common_constants__["q" /* AppsettingsModel */]();
        _this.GridModel = [
            { field: 'contractGroupDesc', title: 'Contract Group', width: 250, filterable: true },
            { field: 'participant', title: 'Participant', width: 200, filterable: true, template: '<a href="javascript:void(0)" (click)="onLinkClicked(dataItem)">{{dataItem.participant}}</a>' },
            { field: 'dayIdFormtted', title: 'Period End', width: 70, filterable: true },
            { field: 'dueDate', title: 'Due Date', width: 70, filterable: true },
            { field: 'currentPayment', title: 'Current Participation', width: 100, filterable: true, alignment: 'text-right' },
            { field: 'participations', title: 'ITD Participation', width: 90, filterable: true, alignment: 'text-right' },
            { field: 'ultimates', title: 'Ultimates', width: 100, filterable: true, alignment: 'text-right' },
            { field: 'history', title: 'History', width: 100, filterable: true, template: '<a href="javascript:void(0)" (click)="onLinkClicked(dataItem)">{{dataItem.history}}</a>' },
            { field: 'view', title: 'Comments', width: 100, filterable: true, template: '<a href="javascript:void(0)" (click)="onLinkClicked(dataItem)">{{dataItem.view}}</a>' }
        ];
        _this.SubGridModel = [
            { field: 'stmtDesc', title: 'Summary', width: 55, filterable: true },
            { field: 'productTitle', title: 'Product Title', width: 260, filterable: true },
            { field: 'currentParticipation', title: 'Current Participation', width: 60, filterable: true, alignment: 'text-right' },
            { field: 'itdParticipation', title: 'ITD Participation', width: 55, filterable: true, alignment: 'text-right' },
            { field: 'amount', title: 'Amount', width: 175, filterable: true, alignment: 'text-right' }
        ];
        _this.CustomGridModel = [
            { field: 'createdDate', title: 'Created Date', width: 100, filterable: true },
            { field: 'createdby', title: 'Created By', width: 100, filterable: true },
            { field: 'status', title: 'Reason', width: 100, filterable: true },
            { field: 'commentDescription', title: 'Comments', width: 100, filterable: true }
        ];
        _this.payeeGridModel = [
            { field: 'payeeName', title: 'Payee Name', width: 150, filterable: true },
            { field: 'finalPackageFileName', title: 'File Name', width: 150, filterable: true, template: '<a href="javascript:void(0)" (click)="onLinkClicked(dataItem)">{{dataItem.finalPackageFileName}}</a>' },
        ];
        _this.renderer.addClass(document.body, "app-full-view");
        _this.entity = new Entity();
        _this.isLoading = true;
        _this.customGridConfig = _this.cloneGridConfig();
        _this.payeeGridConfig = _this.cloneGridConfig();
        _this.config.rowCallback = _this.changeGridRowColor;
        _this.config.resizable = false;
        return _this;
    }
    ProMgrRouteApprovalComponent.prototype.ngOnInit = function () {
        var _this = this;
        this.setWindowAccessId(this.globalSettings);
        this.SetSpliterHeight(window.innerHeight);
        this.windowCurrentHeight = window.innerHeight;
        this.customGridConfig.height = 300;
        this.isLoading = true;
        this.config.selectable.mode = "multiple";
        this.config.subGrid.hideHeader = true;
        this.config.subGrid.isSubgrid = true;
        this.config.subGrid.subGridModel = this.SubGridModel;
        this.entity.mode = "SummaryList";
        this.getGridData(this.entity);
        this.service.GetDatafromJSONFile("ClientConfiguration").subscribe(function (result) {
            _this.appsettingsData = result.json();
        }, function (errData) { });
    };
    ProMgrRouteApprovalComponent.prototype.ngDoCheck = function () {
        this.config.height = this.setGridViewHeight(50);
    };
    ProMgrRouteApprovalComponent.prototype.onWindowResize = function () {
        this.resizeFlyOffSearch(30, this.renderer);
    };
    ProMgrRouteApprovalComponent.prototype.preLoadGridData = function () {
        this.GridResult.forEach(function (value, index) {
            var detail = value;
            var minusPipe = new __WEBPACK_IMPORTED_MODULE_7__common_custompipe__["a" /* MinusSignToParens */]();
            detail.history = "History";
            detail.view = "View";
            detail.currentPayment = minusPipe.transformWithDollor(detail.currentPayment);
            if (detail.currentPayment == "$0.00")
                detail.currentPayment = "N/A";
            detail.participations = minusPipe.transformWithDollor(detail.participations);
            if (detail.participations == "$0.00")
                detail.participations = "N/A";
            detail.ultimates = minusPipe.transformWithDollor(detail.ultimates);
            if (detail.ultimates == "$0.00")
                detail.ultimates = "N/A";
            if (detail.boldInd == "0" && (detail.approvalStatus == "TO_APPROVE" || detail.approvalStatus == "APPROVAL_IN_PROGRESS"))
                detail.checkIndicator = true;
            for (var i = 0; i < detail.subGridData.length; i++) {
                detail.subGridData[i].currentParticipation = minusPipe.transformWithDollor(detail.subGridData[i].currentParticipation);
                if (detail.subGridData[i].currentParticipation == "$0.00")
                    detail.subGridData[i].currentParticipation = "N/A";
                detail.subGridData[i].itdParticipation = minusPipe.transformWithDollor(detail.subGridData[i].itdParticipation);
                if (detail.subGridData[i].itdParticipation == "$0.00")
                    detail.subGridData[i].itdParticipation = "N/A";
                detail.subGridData[i].amount = minusPipe.transformWithDollor(detail.subGridData[i].amount);
                if (detail.subGridData[i].amount == "$0.00")
                    detail.subGridData[i].amount = "N/A";
            }
        });
    };
    ProMgrRouteApprovalComponent.prototype.postLoadGridData = function () {
        var _this = this;
        this.mySelection = [];
        var j = 0;
        this.GridResult.forEach(function (d) {
            if (d.checkIndicator == true) {
                _this.mySelection[j] = d;
                j++;
            }
        });
    };
    ProMgrRouteApprovalComponent.prototype.changeGridRowColor = function (context) {
        return {
            red: context.dataItem.amtExeedInd == '1',
            textBold: (context.dataItem.boldInd == '0' && (context.dataItem.approvalStatus == 'TO_APPROVE' || context.dataItem.approvalStatus == 'APPROVAL_IN_PROGRESS'))
        };
    };
    ProMgrRouteApprovalComponent.prototype.fillAutocomplete = function () {
        var _this = this;
        this.isLoading = true;
        this.autoservice.GetListItemData({ ItemData: this.entity.autoCompleteItemData, ItemValue: 1 }, __WEBPACK_IMPORTED_MODULE_6__common_constants__["h" /* ApiActionName */].GetMarketSystemCodeDescriptionList).subscribe(function (result) {
            _this.reasonList = result.json();
            _this.isLoading = false;
        }, function (errData) { _this.isLoading = false; });
    };
    ProMgrRouteApprovalComponent.prototype.onMultiselect = function (selectedItems) {
        this.mySelection = selectedItems;
    };
    ProMgrRouteApprovalComponent.prototype.onReasonTypeDataChange = function (value) {
        this.entity.selectedReason = this.getItemData(this.reasonList, value, null);
        this.entity.reasonCode = value;
    };
    ProMgrRouteApprovalComponent.prototype.onClickReject = function () {
        if (this.validateRejectConditions()) {
            this.entity.autoCompleteItemData = "REJECT_REASON";
            this.fillAutocomplete();
            this.openRejectPanel = true;
        }
    };
    ProMgrRouteApprovalComponent.prototype.validateRejectConditions = function () {
        var _this = this;
        var uniqueGroupIds = [];
        if (this.mySelection && this.mySelection.length > 0) {
            this.mySelection.forEach(function (value, index) {
                var detail = value;
                if (index < _this.mySelection.length && (uniqueGroupIds.length == 0 || !uniqueGroupIds.find(function (i) { return i == detail.groupId; }))) {
                    uniqueGroupIds.push(detail.groupId);
                }
            });
        }
        if (uniqueGroupIds.length > 1) {
            this.showMessage("Please select only one contract group for rejection.");
            return false;
        }
        else {
            var participantName_1 = "";
            var groupIdLst_1 = new Array();
            var contractIds_1 = "";
            this.mySelection.forEach(function (value, index) {
                var detail = value;
                if (detail.boldInd == "1" && participantName_1 == "") {
                    participantName_1 = detail.participant + ":";
                }
            });
            this.entity.reworkDescription = participantName_1;
            this.mySelection.forEach(function (value, index) {
                var detail = value;
                if (index < _this.mySelection.length) {
                    if (groupIdLst_1.indexOf(detail.groupId) == -1 && (detail.boldInd == "1" || detail.approvalStatus == "TO REVIEW" || detail.approvalStatus == "IN_REVIEW")) {
                        contractIds_1 = contractIds_1 + detail.routeControlId + "~";
                        groupIdLst_1.push(detail.groupId);
                    }
                }
            });
            if (contractIds_1 != "") {
                contractIds_1.substring(0, contractIds_1.lastIndexOf("~"));
                this.entity.rejectRouteIds = contractIds_1.substring(0, contractIds_1.lastIndexOf("~"));
            }
            else
                this.entity.rejectRouteIds = contractIds_1;
        }
        return true;
    };
    ProMgrRouteApprovalComponent.prototype.onClickRejectOk = function () {
        var _this = this;
        this.isLoading = true;
        this.entity.reworkDescription = this.entity.reworkDescription + " " + this.entity.rejectComments;
        this.entity.mode = "Rework";
        this.service.InsertUpdateData(this.entity, this.controllerName).subscribe(function (result) {
            _this.message = result.json();
            _this.disableSaveButton = false;
            if (_this.message.status) {
                _this.showToastrMessage(_this.message.lastUserMessage, '', __WEBPACK_IMPORTED_MODULE_6__common_constants__["b" /* ToasterType */].Success);
            }
            else {
                _this.showMessage(_this.message.lastUserMessage, __WEBPACK_IMPORTED_MODULE_6__common_constants__["a" /* UserMessages */].showMessageTitle, _this.message.userMessages).subscribe(function (result) {
                    if (result)
                        _this.postInsertUpdateGrid();
                });
            }
            _this.closeSearch();
            _this.postInsertUpdateGrid();
            _this.isLoading = false;
        }, function (error) { this.isLoading = false; });
    };
    ProMgrRouteApprovalComponent.prototype.onClickApprove = function () {
        var _this = this;
        if (this.validateApproveConditions()) {
            var contractGroupStatusList_1 = new Array();
            var contractGroupApprovalList_1 = new Array();
            var contractGroupUltList_1 = new Array();
            var contractGroupApprovalUltList_1 = new Array();
            this.entity.statusRouteIds = "";
            this.entity.approvalRouteIds = "";
            this.entity.approveUltExcRouteIds = "";
            this.entity.approveUltRouteIds = "";
            this.mySelection.forEach(function (value, index) {
                var detail = value;
                if (index < _this.mySelection.length) {
                    if (contractGroupStatusList_1.indexOf(detail.groupId + "~" + detail.dayId) == -1 && (detail.boldInd == "1" || detail.approvalStatus == "TO REVIEW" || detail.approvalStatus == "IN_REVIEW")) {
                        contractGroupStatusList_1.push(detail.groupId + "~" + detail.dayId);
                        _this.entity.statusRouteIds += detail.routeControlId + "~~";
                    }
                    if (contractGroupApprovalList_1.indexOf(detail.groupId) == -1 && (detail.boldInd == "1" || (detail.approvalStatus == "TO REVIEW" || detail.approvalStatus == "IN_REVIEW"))) {
                        contractGroupApprovalList_1.push(detail.groupId);
                        _this.entity.approvalRouteIds += detail.routeControlId + "~";
                    }
                    if (contractGroupUltList_1.indexOf(detail.groupId + "~" + detail.dayId) == -1 && (detail.boldInd == "1" || (detail.approvalStatus == "TO REVIEW" || detail.approvalStatus == "IN_REVIEW"))) {
                        if (detail.amtExeedInd == "1") {
                            contractGroupUltList_1.push(detail.groupId + "~" + detail.dayId + "~" + "TRUE");
                            if (contractGroupApprovalUltList_1.indexOf(detail.groupId) == -1 && (detail.boldInd == "1" || (detail.approvalStatus == "TO REVIEW" || detail.approvalStatus == "IN_REVIEW"))) {
                                contractGroupApprovalUltList_1.push(detail.groupId);
                                _this.entity.approveUltExcRouteIds += detail.routeControlId + "~";
                            }
                        }
                    }
                    if (contractGroupUltList_1.indexOf(detail.groupId + "~" + detail.dayId) == -1 && (detail.boldInd == "1" || (detail.approvalStatus == "TO REVIEW" || detail.approvalStatus == "IN_REVIEW"))) {
                        if (detail.amtExeedInd == "0") {
                            contractGroupUltList_1.push(detail.groupId + "~" + detail.dayId + "~" + "FALSE");
                            if (!contractGroupApprovalUltList_1.push(detail.groupId) && (detail.boldInd == "1" || (detail.approvalStatus == "TO REVIEW" || detail.approvalStatus == "IN_REVIEW"))) {
                                contractGroupApprovalUltList_1.push(detail.groupId);
                                _this.entity.approveUltRouteIds += detail.routeControlId + "~";
                            }
                        }
                    }
                }
            });
            this.entity.approvalRouteIds = this.entity.approvalRouteIds.substring(0, this.entity.approvalRouteIds.lastIndexOf("~"));
            contractGroupStatusList_1.forEach(function (value, index) {
                if (index < contractGroupStatusList_1.length) {
                    if (contractGroupUltList_1.indexOf(value + "~" + "TRUE") != -1)
                        _this.entity.panelIndicator = true;
                }
            });
            if (this.entity.panelIndicator) {
                this.entity.autoCompleteItemData = "ULT_EXCEED_RSN";
                this.fillAutocomplete();
                this.openApprovePanel = true;
            }
            else {
                this.entity.mode = "Approve";
                this.isLoading = true;
                this.service.InsertUpdateData(this.entity, this.controllerName).subscribe(function (result) {
                    _this.message = result.json();
                    _this.disableSaveButton = false;
                    if (_this.message.status) {
                        _this.showToastrMessage(_this.message.lastUserMessage, '', __WEBPACK_IMPORTED_MODULE_6__common_constants__["b" /* ToasterType */].Success);
                        _this.postInsertUpdateGrid();
                    }
                    else
                        _this.showMessage(_this.message.lastUserMessage, __WEBPACK_IMPORTED_MODULE_6__common_constants__["a" /* UserMessages */].showMessageTitle, _this.message.userMessages).subscribe(function (result) {
                            if (result)
                                _this.postInsertUpdateGrid();
                        });
                    _this.isLoading = false;
                }, function (error) { this.isLoading = false; });
            }
        }
    };
    ProMgrRouteApprovalComponent.prototype.validateApproveConditions = function () {
        var _this = this;
        var uniqueGroupIds = [];
        if (this.mySelection && this.mySelection.length > 0) {
            this.mySelection.forEach(function (value, index) {
                var detail = value;
                if (index < _this.mySelection.length && (uniqueGroupIds.length == 0 || !uniqueGroupIds.find(function (i) { return i == detail.groupId; }))) {
                    uniqueGroupIds.push(detail.groupId);
                }
            });
        }
        var selectionResult = this.mySelection;
        var _loop_1 = function (i) {
            var totalGridRecords = (this_1.GridResult.filter(function (item) { return (item.groupId == uniqueGroupIds[i]); })).length;
            var selectedRecords = (selectionResult.filter(function (item) { return (item.groupId == uniqueGroupIds[i]); })).length;
            if (totalGridRecords != selectedRecords) {
                this_1.showMessage("Please select all the contracts within the contract group for approval to proceed");
                return { value: false };
            }
        };
        var this_1 = this;
        for (var i = 0; i < uniqueGroupIds.length; i++) {
            var state_1 = _loop_1(i);
            if (typeof state_1 === "object")
                return state_1.value;
        }
        return true;
    };
    ProMgrRouteApprovalComponent.prototype.onClickApproveOk = function () {
        var _this = this;
        this.isLoading = true;
        this.entity.mode = "ApproveUltimates";
        this.service.InsertUpdateData(this.entity, this.controllerName).subscribe(function (result) {
            _this.message = result.json();
            _this.disableSaveButton = false;
            if (_this.message.status) {
                _this.showToastrMessage(_this.message.lastUserMessage, '', __WEBPACK_IMPORTED_MODULE_6__common_constants__["b" /* ToasterType */].Success);
            }
            else {
                _this.showMessage(_this.message.lastUserMessage, __WEBPACK_IMPORTED_MODULE_6__common_constants__["a" /* UserMessages */].showMessageTitle, _this.message.userMessages).subscribe(function (result) {
                    if (result)
                        _this.postInsertUpdateGrid();
                });
            }
            _this.closeSearch();
            _this.postInsertUpdateGrid();
            _this.isLoading = false;
        }, function (error) { this.isLoading = false; });
    };
    ProMgrRouteApprovalComponent.prototype.onLinkItemClicked = function (e) {
        var _this = this;
        var hgt = 400;
        var wdt = 980;
        if (e.column == "participant") {
            this.isLoading = true;
            this.participantName = e.dataItem.participant;
            this.service.GetData({ payeeId: e.dataItem.payeeId, groupId: e.dataItem.groupId, dayId: e.dataItem.dayId }, "SharedServices", "GetParticipantPDFList").subscribe(function (result) {
                if (result.json().message.status) {
                    _this.pdfResult = result.json().entityList;
                    if (_this.pdfResult)
                        if (_this.pdfResult.length > 1) {
                            _this.openMultiplePayees = true;
                            _this.payeeGridData = { data: _this.pdfResult, total: _this.pdfResult.length };
                        }
                        else
                            _this.downLoadFile(_this.pdfResult[0].finalPackageFileName, "ContractPackagePath");
                    else
                        _this.showMessage("The PDF statement package is not available!");
                }
                else
                    _this.showMessage(result.json().message.lastUserMessage, __WEBPACK_IMPORTED_MODULE_6__common_constants__["a" /* UserMessages */].showMessageTitle, result.json().message.userMessages);
                _this.isLoading = false;
            }, function (errData) { _this.isLoading = false; });
        }
        if (e.column == "history") {
            this.isLoading = true;
            var winLeft = (screen.width - wdt) / 2;
            var winTop = (screen.height - hgt) / 2;
            window.open(this.appsettingsData.ssrsReportSetting.ssrsReportServerUrl + this.appsettingsData.database.databaseName + "%2fParticipations% 2fApproval+ History+Report&Pgroupid=" + e.dataItem.groupId + "&Pdayid=" + e.dataItem.dayId, "rpt", 'dependent=yes, alwaysRaised=yes, height=' + hgt + ', location=no, menubar=no, resizable=yes, scrollbars=yes, titlebar=no, toolbar=no, width=' + wdt + ', top=' + winTop + ', left=' + winLeft);
            this.isLoading = false;
        }
        if (e.column == "view") {
            this.isLoading = true;
            this.openCommentsPanel = true;
            this.service.SearchData({ groupId: e.dataItem.groupId, dayId: e.dataItem.dayId, mode: "Comments" }, this.controllerName).subscribe(function (result) {
                if (result.json().message.status) {
                    _this.openCommentsPanel = true;
                    _this.customGridResult = result.json().entityList;
                    _this.customGridData = { data: _this.customGridResult, total: _this.customGridResult.length };
                }
                else {
                    _this.showMessage(result.json().message.lastUserMessage, __WEBPACK_IMPORTED_MODULE_6__common_constants__["a" /* UserMessages */].showMessageTitle, result.json().message.userMessages);
                    _this.customGridData = { data: _this.entity, total: 0 };
                }
                _this.resizeFlyOffSearch(30, _this.renderer);
                _this.isLoading = false;
            }, function (errData) { _this.isLoading = false; });
        }
    };
    ProMgrRouteApprovalComponent.prototype.onFileClicked = function (e) {
        this.downLoadFile(e.dataItem.finalPackageFileName, "ContractPackagePath");
    };
    ProMgrRouteApprovalComponent.prototype.postInsertUpdateGrid = function () {
        this.entity.mode = "SummaryList";
        this.getGridData(this.entity);
    };
    ProMgrRouteApprovalComponent.prototype.closeSearch = function () {
        this.openRejectPanel = false;
        this.openApprovePanel = false;
        this.openCommentsPanel = false;
        this.openMultiplePayees = false;
        this.entity.selectedReason = null;
        this.entity.reasonCode = null;
        this.entity.rejectComments = null;
        this.entity.approveComments = null;
        this.customGridData = null;
        this.reasonList = null;
        this.entity.autoCompleteItemData = null;
    };
    return ProMgrRouteApprovalComponent;
}(__WEBPACK_IMPORTED_MODULE_1__common_base_component__["a" /* BaseComponent */]));
ProMgrRouteApprovalComponent = __decorate([
    __webpack_require__.i(__WEBPACK_IMPORTED_MODULE_0__angular_component__["k" /* Component */])({
        selector: 'promgr-routeapproval',
        template: __webpack_require__(2224),
        host: { '(window:resize)': 'onWindowResize($event)' }
    }),
    __metadata("design:paramtypes", [typeof (_a = typeof __WEBPACK_IMPORTED_MODULE_0__angular_component__["l" /* Router */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_0__angular_component__["l" /* Router */]) === "function" && _a || Object, typeof (_b = typeof __WEBPACK_IMPORTED_MODULE_0__angular_component__["o" /* NgZone */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_0__angular_component__["o" /* NgZone */]) === "function" && _b || Object, typeof (_c = typeof __WEBPACK_IMPORTED_MODULE_2__providers_providers_component__["a" /* AuthenticationService */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_2__providers_providers_component__["a" /* AuthenticationService */]) === "function" && _c || Object, typeof (_d = typeof __WEBPACK_IMPORTED_MODULE_0__angular_component__["s" /* Renderer2 */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_0__angular_component__["s" /* Renderer2 */]) === "function" && _d || Object, typeof (_e = typeof __WEBPACK_IMPORTED_MODULE_3__kendo_component__["j" /* DialogService */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_3__kendo_component__["j" /* DialogService */]) === "function" && _e || Object, typeof (_f = typeof __WEBPACK_IMPORTED_MODULE_5_ng2_toastr_ng2_toastr__["ToastsManager"] !== "undefined" && __WEBPACK_IMPORTED_MODULE_5_ng2_toastr_ng2_toastr__["ToastsManager"]) === "function" && _f || Object, typeof (_g = typeof __WEBPACK_IMPORTED_MODULE_0__angular_component__["m" /* ViewContainerRef */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_0__angular_component__["m" /* ViewContainerRef */]) === "function" && _g || Object, typeof (_h = typeof __WEBPACK_IMPORTED_MODULE_5_ng2_toastr_ng2_toastr__["ToastOptions"] !== "undefined" && __WEBPACK_IMPORTED_MODULE_5_ng2_toastr_ng2_toastr__["ToastOptions"]) === "function" && _h || Object, typeof (_j = typeof __WEBPACK_IMPORTED_MODULE_4__config_global_settings__["a" /* GlobalSettings */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_4__config_global_settings__["a" /* GlobalSettings */]) === "function" && _j || Object, typeof (_k = typeof __WEBPACK_IMPORTED_MODULE_2__providers_providers_component__["b" /* ParisDBService */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_2__providers_providers_component__["b" /* ParisDBService */]) === "function" && _k || Object, typeof (_l = typeof __WEBPACK_IMPORTED_MODULE_2__providers_providers_component__["c" /* AutocompleteService */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_2__providers_providers_component__["c" /* AutocompleteService */]) === "function" && _l || Object])
], ProMgrRouteApprovalComponent);

var Entity = (function () {
    function Entity() {
        this.checkIndicator = false;
        this.panelIndicator = false;
    }
    return Entity;
}());
var _a, _b, _c, _d, _e, _f, _g, _h, _j, _k, _l;


/***/ }),

/***/ 2218:
/***/ (function(module, exports) {

module.exports = "<div class=\"split-widget\" [style.height.px]=\"splitHeight\">\r\n    <split direction=\"vertical\" [gutterSize]=\"spliterSepratorSize\" (dragEnd)=\"onDrag($event)\">\r\n        <split-area [size]=\"panSize\" #spliAreaHeight>\r\n            <div class=\"kendo-panel kendo-panel-default\" [class.disable-uppanel]=\"togglePanel.showPanelUpdate\">\r\n                <div class=\"kendo-panel-heading\">\r\n                    <b> Blackout Windows </b>\r\n                    <buttonpanel (onClickAdd)=\"onClickAdd()\" (onClickUpdate)=\"onClickUpdateRecord()\" (onClickDelete)=\"onClickDelete()\" [PanelAccess]=\"buttonPanelAccess\"></buttonpanel>\r\n                </div>\r\n                <div class=\"kendo-panel-body\">\r\n                    <section class=\"top-result-ctrl\" #topResultCtrl>\r\n                        <div class=\"row\">\r\n                            <div class=\"col-xs-6 col-sm-3\">\r\n                                <div class=\"form-group\">\r\n                                    <div class=\"mask-text data-clear-button\">\r\n                                        <input type=\"text\" name=\"Description\" inputfocus [(ngModel)]=\"searchModel.description\" />\r\n                                        <label class=\"control-label\" for=\"ContractGroup\"> Description </label>\r\n                                        <i class=\"bar\"></i>\r\n                                    </div>\r\n                                </div>\r\n                            </div>\r\n                            <div class=\"col-xs-6 col-sm-3\">\r\n                                <div class=\"form-group\">\r\n                                    <div class=\"mask-text \">\r\n                                        <autocompletelist [(AutodataSource)]=\"autoDataSource.recurrTypeList\" (onValueChange)=\"onRecurrTypeChange($event)\" [selectedValue]=\"searchModel.selectedRecurrTypeData\" [istoggle]=\"'true'\" class=\"cust-widget \"></autocompletelist>\r\n                                        <label class=\"control-label\"> Recurrence  Type </label>\r\n                                        <i class=\"bar\"></i>\r\n                                    </div>\r\n                                </div>\r\n                            </div>\r\n                            <div class=\"col-xs-12 col-sm-6 col-sm-3\">\r\n                                <div class=\"form-group\">\r\n                                    <searchresetbuttonpanel (onSearchClick)=\"onClickSearch()\" (onResetClick)=\"onClickReset()\" class=\"sr-notfor-ns\"></searchresetbuttonpanel>\r\n                                </div>\r\n                            </div>\r\n                        </div>\r\n                    </section>\r\n                    <div class=\"clearfix\"> </div>\r\n                    <div class=\"row\">\r\n                        <div class=\"col-xs-12\">\r\n                            <gridview *ngIf=\"gridData\" [data]=\"gridData\" [config]=\"config\" [columns]=\"GridModel\" [state]=\"state\" (onSelectrow)=\"onSelectGridRow($event)\" (ondblClickrow)=\"onDoubleClickGridRow($event)\"\r\n                                      (resetFilter)=\"resetFilter()\" (dataStateChange)=\"dataStateChange($event)\" [(highlightedRow)]=\"highlightedRows\"></gridview>\r\n                        </div>\r\n                    </div>\r\n                </div>\r\n            </div>\r\n        </split-area>\r\n        <split-area [size]=\"100-panSize\">\r\n            <div class=\"kendo-panel kendo-panel-default\" *ngIf=\"togglePanel.showPanelUpdate || togglePanel.showPanelDetail\">\r\n                <div class=\"kendo-panel-heading\" data-panel=\"data-panel\">\r\n                    <b>Details</b>\r\n                    <span data-tooltip-left=\"Return\" class=\"pull-right p-btn-return \" (click)=\"onReturn();\">\r\n                        <i class=\"glyphicon glyphicon-share-alt\"> </i>\r\n                    </span>\r\n                    <span *ngIf=\"togglePanel.showPanelUpdate\" class=\" pull-right mode-label\">\r\n                        <small> Mode : </small>  <span class=\"label label-info\">{{mode}}</span>\r\n                    </span>\r\n                </div>\r\n                <div class=\"kendo-panel-body view-panel\">\r\n                    <div class=\"fix-panel\" [hidden]=\"togglePanel.showPanelUpdate\">\r\n                        <div class=\"row\">\r\n                            <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                                <div class=\"form-group\">\r\n                                    <strong class=\"vp-title\">Description:</strong>\r\n                                    <p class=\"vp-value\">{{entity?.description}}</p>\r\n                                </div>\r\n                            </div>\r\n                            <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                                <div class=\"form-group\">\r\n                                    <strong class=\"vp-title\">Comments:</strong>\r\n                                    <p class=\"vp-value\">{{entity?.comments}}</p>\r\n                                </div>\r\n                            </div>\r\n                            <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                                <div class=\"form-group\">\r\n                                    <strong class=\"vp-title\">Start Date:</strong>\r\n                                    <p class=\"vp-value\">{{entity?.startWindow}}</p>\r\n                                </div>\r\n                            </div>\r\n                            <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                                <div class=\"form-group\">\r\n                                    <strong class=\"vp-title\">End Date:</strong>\r\n                                    <p class=\"vp-value\">{{entity?.endWindow}}</p>\r\n                                </div>\r\n                            </div>\r\n                        </div>\r\n                        <div class=\"short-divider\">\r\n                            <hr />\r\n                        </div>\r\n                        <div class=\"row\">\r\n                            <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                                <div class=\"form-group\">\r\n                                    <label class=\"control control-checkbox pad0\">\r\n                                        Recurrence Pattern:\r\n                                    </label>\r\n                                    <label class=\"control control-checkbox\">\r\n                                        Is Recurring\r\n                                        <input type=\"checkbox\" [checked]=\"entity?.isRecur\" disabled>\r\n                                        <div class=\"control-indicator\"></div>\r\n                                    </label>\r\n                                </div>\r\n                            </div>\r\n                        </div>\r\n                        <div class=\"short-divider\">\r\n                            <hr />\r\n                        </div>\r\n                        <div class=\"row\">\r\n                            <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                                <div class=\"form-group\">\r\n                                    <strong class=\"vp-title\">Start Date:</strong>\r\n                                    <p class=\"vp-value\">{{entity?.recurRangeStartDateFormatted}}</p>\r\n                                </div>\r\n                            </div>\r\n                            <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                                <div class=\"form-group\">\r\n                                    <strong class=\"vp-title\">Start Time:</strong>\r\n                                    <p class=\"vp-value\">{{entity?.recurStartTimeFormatted}}</p>\r\n                                </div>\r\n                            </div>\r\n                            <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                                <div class=\"form-group\">\r\n                                    <strong class=\"vp-title\">End Time:</strong>\r\n                                    <p class=\"vp-value\">{{entity?.recurEndTimeFormatted}}</p>\r\n                                </div>\r\n                            </div>\r\n                        </div>\r\n                        <div class=\"short-divider\">\r\n                            <hr />\r\n                        </div>\r\n                        <div class=\"row\">\r\n                            <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                                <div class=\"form-group control-inline-row\">\r\n                                    <label class=\"control control-radio radio-inline\">\r\n                                        No End Date\r\n                                        <input type=\"radio\" name=\"recurNoEndDate\" [(ngModel)]=\"entity.recurNoEndDate\" [value]=\"true\" [disabled]=\"true\" />\r\n                                        <div class=\"control-indicator\"></div>\r\n                                    </label>\r\n                                </div>\r\n                            </div>\r\n                            <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                                <div class=\"row\">\r\n                                    <div class=\"col-xs-6\">\r\n                                        <div class=\"form-group control-inline-row\">\r\n                                            <label class=\"control control-radio radio-inline\">\r\n                                                End After\r\n                                                <input type=\"radio\" name=\"recurNoEndDate\" [(ngModel)]=\"entity.recurEndAfter\" [value]=\"true\" [disabled]=\"true\" />\r\n                                                <div class=\"control-indicator\"></div>\r\n                                            </label>\r\n                                        </div>\r\n                                    </div>\r\n                                    <div class=\"col-xs-6\">\r\n                                        <div class=\"form-group\">\r\n                                            <strong class=\"vp-title\">Occurences:</strong>\r\n                                            <p class=\"vp-value\">{{entity?.recurEndAfterOccurences}}</p>\r\n                                        </div>\r\n                                    </div>\r\n                                </div>\r\n                            </div>\r\n\r\n                            <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                                <div class=\"row\">\r\n                                    <div class=\"col-xs-6\">\r\n                                        <div class=\"form-group control-inline-row\">\r\n                                            <label class=\"control control-radio radio-inline\">\r\n                                                End Date\r\n                                                <input type=\"radio\" name=\"recurNoEndDate\" [(ngModel)]=\"entity.recurWithEndDate\" [value]=\"true\" [disabled]=\"true\" />\r\n                                                <div class=\"control-indicator\"></div>\r\n                                            </label>\r\n                                        </div>\r\n                                    </div>\r\n                                    <div class=\"col-xs-6\">\r\n                                        <div class=\"form-group\">\r\n                                            <strong class=\"vp-title\">End Date:</strong>\r\n                                            <p class=\"vp-value\">{{entity?.recurRangeEndDateFormatted}}</p>\r\n                                        </div>\r\n                                    </div>\r\n                                </div>\r\n                            </div>\r\n\r\n                        </div>\r\n                        <div class=\"short-divider\">\r\n                            <hr />\r\n                        </div>\r\n                        <div class=\"row\">\r\n                            <div class=\"col-xs-12\">\r\n                                <div class=\"form-group control-inline-row\">\r\n                                    <label class=\"control control-radio radio-inline\">\r\n                                        Daily\r\n                                        <input type=\"radio\" name=\"recurFrequencyView\" [(ngModel)]=\"entity.recurrType\" [value]=\"'Daily'\" [disabled]=\"true\" />\r\n                                        <div class=\"control-indicator\"></div>\r\n                                    </label>\r\n                                    <label class=\"control control-radio radio-inline\">\r\n                                        Weekly\r\n                                        <input type=\"radio\" name=\"recurFrequencyView\" [(ngModel)]=\"entity.recurrType\" [value]=\"'Weekly'\" [disabled]=\"true\" />\r\n                                        <div class=\"control-indicator\"></div>\r\n                                    </label>\r\n                                    <label class=\"control control-radio radio-inline\">\r\n                                        Monthly\r\n                                        <input type=\"radio\" name=\"recurFrequencyView\" [(ngModel)]=\"entity.recurrType\" [value]=\"'Monthly'\" [disabled]=\"true\" />\r\n                                        <div class=\"control-indicator\"></div>\r\n                                    </label>\r\n                                    <label class=\"control control-radio radio-inline\">\r\n                                        Yearly\r\n                                        <input type=\"radio\" name=\"recurFrequencyView\" [(ngModel)]=\"entity.recurrType\" [value]=\"'Yearly'\" [disabled]=\"true\" />\r\n                                        <div class=\"control-indicator\"></div>\r\n                                    </label>\r\n                                </div>\r\n                            </div>\r\n                        </div>\r\n                        <div class=\"short-divider\">\r\n                            <hr />\r\n                        </div>\r\n\r\n                        <ng-container *ngIf=\"entity.recurrType == 'Daily'\">\r\n                            <div class=\"row\">\r\n                                <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                                    <div class=\"form-group control-inline-row\">\r\n                                        <label class=\"control control-radio radio-inline\">\r\n                                            Every\r\n                                            <input type=\"radio\" name=\"recurDailyOptionView\" [(ngModel)]=\"entity.recurDailyOption\" value=\"Every\" [disabled]=\"true\" />\r\n                                            <div class=\"control-indicator\"></div>\r\n                                        </label>\r\n                                    </div>\r\n                                </div>\r\n                                <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                                    <div class=\"form-group\">\r\n                                        <strong class=\"vp-title\"> Days</strong>\r\n                                        <p class=\"vp-value\">{{entity?.dailyRecurEveryNumberOfDays}}</p>\r\n                                    </div>\r\n                                </div>\r\n                            </div>\r\n                            <div class=\"row\">\r\n                                <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                                    <div class=\"form-group control-inline-row\">\r\n                                        <label class=\"control control-radio radio-inline\">\r\n                                            Every weekdays\r\n                                            <input type=\"radio\" name=\"recurDailyOptionView\" [(ngModel)]=\"entity.recurDailyOption\" value=\"EveryWeekday\" [disabled]=\"true\" />\r\n                                            <div class=\"control-indicator\"></div>\r\n                                        </label>\r\n                                    </div>\r\n                                </div>\r\n                            </div>\r\n                        </ng-container>\r\n                        <ng-container *ngIf=\"entity.recurrType == 'Weekly'\">\r\n                            <div class=\"row\">\r\n                                <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                                    <div class=\"form-group\">\r\n                                        <strong class=\"vp-title\"> Recover Every Week(s) on</strong>\r\n                                        <p class=\"vp-value\">{{entity?.weeklyRecurEveryNumberOfWeeks}}</p>\r\n                                    </div>\r\n                                </div>\r\n                                <div class=\"col-xs-12 col-sm-9\">\r\n                                    <div class=\"form-group control-inline-row\">\r\n                                        <label class=\"control control-checkbox checkbox-inline\">\r\n                                            Monday\r\n                                            <input type=\"checkbox\" [checked]=\"entity?.weeklyRecurMonday\" disabled>\r\n                                            <div class=\"control-indicator\"></div>\r\n                                        </label>\r\n                                        <label class=\"control control-checkbox checkbox-inline\">\r\n                                            Tuesday\r\n                                            <input type=\"checkbox\" [checked]=\"entity?.weeklyRecurTuesday\" disabled>\r\n                                            <div class=\"control-indicator\"></div>\r\n                                        </label>\r\n                                        <label class=\"control control-checkbox checkbox-inline\">\r\n                                            Wednesday\r\n                                            <input type=\"checkbox\" [checked]=\"entity?.weeklyRecurWednesday\" disabled>\r\n                                            <div class=\"control-indicator\"></div>\r\n                                        </label>\r\n                                        <label class=\"control control-checkbox checkbox-inline\">\r\n                                            Thursday\r\n                                            <input type=\"checkbox\" [checked]=\"entity?.weeklyRecurThursday\" disabled>\r\n                                            <div class=\"control-indicator\"></div>\r\n                                        </label>\r\n                                        <label class=\"control control-checkbox checkbox-inline\">\r\n                                            Friday\r\n                                            <input type=\"checkbox\" [checked]=\"entity?.weeklyRecurFriday\" disabled>\r\n                                            <div class=\"control-indicator\"></div>\r\n                                        </label>\r\n                                        <label class=\"control control-checkbox checkbox-inline\">\r\n                                            Saturday\r\n                                            <input type=\"checkbox\" [checked]=\"entity?.weeklyRecurSaturday\" disabled>\r\n                                            <div class=\"control-indicator\"></div>\r\n                                        </label>\r\n                                        <label class=\"control control-checkbox checkbox-inline\">\r\n                                            Sunday\r\n                                            <input type=\"checkbox\" [checked]=\"entity?.weeklyRecurSunday\" disabled>\r\n                                            <div class=\"control-indicator\"></div>\r\n                                        </label>\r\n                                    </div>\r\n                                </div>\r\n                            </div>\r\n                        </ng-container>\r\n                        <ng-container *ngIf=\"entity.recurrType== 'Monthly'\">\r\n                            <div class=\"row\">\r\n                                <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                                    <div class=\"form-group control-inline-row\">\r\n                                        <label class=\"control control-radio radio-inline\">\r\n                                            Day\r\n                                            <input type=\"radio\" name=\"recurMonthlyOptionView\" [(ngModel)]=\"entity.recurMonthlyOption\" value=\"Day\" [disabled]=\"true\" />\r\n                                            <div class=\"control-indicator\"></div>\r\n                                        </label>\r\n                                    </div>\r\n                                </div>\r\n                                <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                                    <strong class=\"vp-title\"> of every   </strong>\r\n                                    <p class=\"vp-value\" *ngIf=\"entity.recurMonthlyOption == 'Day'\">{{entity?.monthlyRecurDayOfEvery}}</p>\r\n                                </div>\r\n                                <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                                    <strong class=\"vp-title\"> month(s)</strong>\r\n                                    <p class=\"vp-value\" *ngIf=\"entity.recurMonthlyOption == 'Day'\">{{entity?.monthlyRecurDayMonths}}</p>\r\n                                </div>\r\n                            </div>\r\n                            <div class=\"row\">\r\n                                <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                                    <div class=\"form-group control-inline-row\">\r\n                                        <label class=\"control control-radio radio-inline\">\r\n                                            The\r\n                                            <input type=\"radio\" name=\"recurMonthlyOptionView\" [(ngModel)]=\"entity.recurMonthlyOption\" value=\"The\" [disabled]=\"true\" />\r\n                                            <div class=\"control-indicator\"></div>\r\n                                        </label>\r\n                                    </div>\r\n                                </div>\r\n                                <ng-container *ngIf=\"entity.recurMonthlyOption == 'The'\">\r\n                                    <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                                        <strong class=\"vp-title\"> </strong>\r\n                                        <p class=\"vp-value\">{{entity?.monthlyFrequencyDesc}}</p>\r\n                                    </div>\r\n                                    <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                                        <strong class=\"vp-title\">of every</strong>\r\n                                        <p class=\"vp-value\">{{entity?.monthlyWeekDesc}}</p>\r\n                                    </div>\r\n                                    <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                                        <strong class=\"vp-title\"> month(s)</strong>\r\n                                        <p class=\"vp-value\">{{entity?.monthlyRecurTheofEveryMonths}}</p>\r\n                                    </div>\r\n                                </ng-container>\r\n                            </div>\r\n                        </ng-container>\r\n                        <ng-container *ngIf=\"entity.recurrType == 'Yearly'\">\r\n                            <div class=\"row\">\r\n                                <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                                    <div class=\"form-group control-inline-row\">\r\n                                        <label class=\"control control-radio radio-inline\">\r\n                                            Every\r\n                                            <input type=\"radio\" name=\"recurYearlyOptionView\" [(ngModel)]=\"entity.recurYearlyOption\" value=\"Every\" [disabled]=\"true\" />\r\n                                            <div class=\"control-indicator\"></div>\r\n                                        </label>\r\n                                    </div>\r\n                                </div>\r\n                                <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                                    <strong class=\"vp-title\"></strong>\r\n                                    <p class=\"vp-value\" *ngIf=\"entity.recurYearlyOption == 'Every'\">{{entity?.yearlyEveryMonthDesc}}</p>\r\n                                </div>\r\n                                <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                                    <strong class=\"vp-title\"></strong>\r\n                                    <p class=\"vp-value\" *ngIf=\"entity.recurYearlyOption == 'Every'\">{{entity?.yearlyRecurDayOfMonth}}</p>\r\n                                </div>\r\n                            </div>\r\n                            <div class=\"row\">\r\n                                <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                                    <div class=\"form-group control-inline-row\">\r\n                                        <label class=\"control control-radio radio-inline\">\r\n                                            The\r\n                                            <input type=\"radio\" name=\"recurYearlyOptionView\" [(ngModel)]=\"entity.recurYearlyOption\" value=\"The\" [disabled]=\"true\" />\r\n                                            <div class=\"control-indicator\"></div>\r\n                                        </label>\r\n                                    </div>\r\n                                </div>\r\n                                <ng-container *ngIf=\"entity.recurYearlyOption == 'The'\">\r\n                                    <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                                        <strong class=\"vp-title\"></strong>\r\n                                        <p class=\"vp-value\">{{entity?.yearlyFrequencyDesc}}</p>\r\n                                    </div>\r\n                                    <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                                        <strong class=\"vp-title\"> </strong>\r\n                                        <p class=\"vp-value\">{{entity?.yearlyWeekDesc}}</p>\r\n                                    </div>\r\n                                    <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                                        <strong class=\"vp-title\"> </strong>\r\n                                        <p class=\"vp-value\">{{entity?.yearlyMonthDesc}}</p>\r\n                                    </div>\r\n                                </ng-container>\r\n                            </div>\r\n                        </ng-container>\r\n                    </div>\r\n                    <div class=\"ad-ed-panel\" [hidden]=\"!togglePanel.showPanelUpdate\">\r\n                        <div class=\"row\">\r\n                            <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                                <div class=\"form-group\">\r\n                                    <div class=\"mask-text\">\r\n                                        <input name=\"Description\" type=\"text\" #Description=\"ngModel\" [(ngModel)]=\"entity.description\" inputfocus required />\r\n                                        <label class=\"control-label\" for=\"Description\"> Description <span class=\"k-required\">*</span> </label>\r\n                                        <i class=\"bar\"></i>\r\n                                    </div>\r\n                                </div>\r\n                            </div>\r\n                            <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                                <div class=\"form-group\">\r\n                                    <div class=\"mask-text\">\r\n                                        <input name=\"Comments\" type=\"text\" #Comments=\"ngModel\" [(ngModel)]=\"entity.comments\" inputfocus />\r\n                                        <label class=\"control-label\" for=\"Comments\"> Comments </label>\r\n                                        <i class=\"bar\"></i>\r\n                                    </div>\r\n                                </div>\r\n                            </div>\r\n                            <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                                <div class=\"row\">\r\n                                    <div class=\"col-xs-6\">\r\n                                        <div class=\"form-group\">\r\n                                            <div class=\"mask-text cust-text-focus\">\r\n                                                <datepicker id=\"StartDate\" [(datepickerValue)]=\"entity.startWindowDate\" (onChange)=\"onChangeStartDate($event)\" (onClear)=\"onClearStartDate($event)\" [(ngModel)]=\"entity.startWindowDt\" ngDefaultControl name=\"StartDate\" [isDisabled]=\"entity.isRecur==true\" class=\"cust-widget\" required></datepicker>\r\n                                                <label class=\"control-label\">Start Date <span *ngIf=\"!entity.isRecur\" class=\"k-required\">*</span> </label>\r\n                                                <i class=\"bar\"></i>\r\n                                            </div>\r\n                                        </div>\r\n                                    </div>\r\n                                    <div class=\"col-xs-6\">\r\n                                        <div class=\"form-group\">\r\n                                            <div class=\"mask-text cust-text-focus\">\r\n                                                <timepicker id=\"StartTime\" [(timepickerValue)]=\"entity.startWindowTime\" (onChange)=\"onChangeStartTime($event)\" [(ngModel)]=\"entity.StartTimeTm\" ngDefaultControl name=\"StartTime\" [isDisabled]=\"entity.isRecur==true\" class=\"cust-widget\"></timepicker>\r\n                                                <label class=\"control-label\">Start Time <span *ngIf=\"!entity.isRecur\" class=\"k-required\">*</span></label>\r\n                                                <i class=\"bar\"></i>\r\n                                            </div>\r\n                                        </div>\r\n                                    </div>\r\n                                </div>\r\n                            </div>\r\n                            <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                                <div class=\"row\">\r\n                                    <div class=\"col-xs-6\">\r\n                                        <div class=\"form-group\">\r\n                                            <div class=\"mask-text cust-text-focus\">\r\n                                                <datepicker id=\"EndDate\" [(datepickerValue)]=\"entity.endWindowDate\" (onChange)=\"onChangeEndDate($event)\" (onClear)=\"onClearEndDate($event)\" [(ngModel)]=\"entity.endWindowDt\" ngDefaultControl name=\"EndDate\" [isDisabled]=\"entity.isRecur==true\" class=\"cust-widget\" required></datepicker>\r\n                                                <label class=\"control-label\">End Date <span *ngIf=\"!entity.isRecur\" class=\"k-required\">*</span> </label>\r\n                                                <i class=\"bar\"></i>\r\n                                            </div>\r\n                                        </div>\r\n                                    </div>\r\n                                    <div class=\"col-xs-6\">\r\n                                        <div class=\"form-group\">\r\n                                            <div class=\"mask-text cust-text-focus\">\r\n                                                <timepicker id=\"EndTime\" [(timepickerValue)]=\"entity.endWindowTime\" (onChange)=\"onChangeEndTime($event)\" [(ngModel)]=\"entity.endWindowTm\" ngDefaultControl name=\"EndTime\" [isDisabled]=\"entity.isRecur==true\" class=\"cust-widget\"></timepicker>\r\n                                                <label class=\"control-label\">End Time <span *ngIf=\"!entity.isRecur\" class=\"k-required\">*</span> </label>\r\n                                                <i class=\"bar\"></i>\r\n                                            </div>\r\n                                        </div>\r\n                                    </div>\r\n                                </div>\r\n                            </div>\r\n                        </div>\r\n                        <div class=\"short-divider\">\r\n                            <hr />\r\n                        </div>\r\n                        <div class=\"row\">\r\n                            <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                                <div class=\"form-group\">\r\n                                    <label class=\"control control-checkbox pad0\">\r\n                                        Recurrence Pattern:\r\n                                    </label>\r\n                                    <label class=\"control control-checkbox\">\r\n                                        Is Recurring\r\n                                        <input type=\"checkbox\" name=\"isRecur\" [checked]=\"entity.isRecur\" [(ngModel)]=\"entity.isRecur\" [value]=\"true\" (change)=\"onChangeIsRecurring($event)\">\r\n                                        <div class=\"control-indicator\"></div>\r\n                                    </label>\r\n                                </div>\r\n                            </div>\r\n                        </div>\r\n                        <div class=\"short-divider\">\r\n                            <hr />\r\n                        </div>\r\n                        <div class=\"row\">\r\n                            <div class=\"col-xs-4 col-sm-6 col-md-3\">\r\n                                <div class=\"form-group\">\r\n                                    <div class=\"mask-text cust-text-focus\">\r\n                                        <datepicker name=\"recurRangeStartDate\" id=\"RecurStartDate\" [(datepickerValue)]=\"entity.recurRangeStartDate\" (onChange)=\"onChangeRecurStartDate($event)\" (onClear)=\"onClearRecurStartDate($event)\" [(ngModel)]=\"entity.recurRangeStartDateFormatted\" ngDefaultControl class=\"cust-widget\" [isDisabled]=\"!entity.isRecur\" required></datepicker>\r\n                                        <label class=\"control-label\">Start Date <span *ngIf=\"entity.isRecur\" class=\"k-required\">*</span></label>\r\n                                        <i class=\"bar\"></i>\r\n                                    </div>\r\n                                </div>\r\n                            </div>\r\n                            <div class=\"col-xs-4 col-sm-6 col-md-3\">\r\n                                <div class=\"form-group\">\r\n                                    <div class=\"mask-text cust-text-focus\">\r\n                                        <timepicker id=\"RecurStartTime\" [(timepickerValue)]=\"entity.recurStartTime\" [formatPlaceHolder]=\"'narrow'\" (onChange)=\"onChangeRecurStartTime($event)\" [(ngModel)]=\"entity.recurStartTimeFormatted\" ngDefaultControl name=\"StartTime\" class=\"cust-widget\" [isDisabled]=\"!entity.isRecur\"></timepicker>\r\n                                        <label class=\"control-label\">Start Time <span *ngIf=\"entity.isRecur\" class=\"k-required\">*</span></label>\r\n                                        <i class=\"bar\"></i>\r\n                                    </div>\r\n                                </div>\r\n                            </div>\r\n                            <div class=\"col-xs-4 col-sm-6 col-md-3\">\r\n                                <div class=\"form-group\">\r\n                                    <div class=\"mask-text cust-text-focus\">\r\n                                        <timepicker id=\"RecurEndTime\" [(timepickerValue)]=\"entity.recurEndTime\" (onChange)=\"onChangeRecurEndTime($event)\" [(ngModel)]=\"entity.recurEndTimeFormatted\" ngDefaultControl name=\"EndTime\" class=\"cust-widget\" [isDisabled]=\"!entity.isRecur\"></timepicker>\r\n                                        <label class=\"control-label\">End Time <span *ngIf=\"entity.isRecur\" class=\"k-required\">*</span></label>\r\n                                        <i class=\"bar\"></i>\r\n                                    </div>\r\n                                </div>\r\n                            </div>\r\n                        </div>\r\n                        <div class=\"row\">\r\n                            <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                                <div class=\"form-group\">\r\n                                    <label class=\"control control-radio radio-inline\">\r\n                                        No End Date\r\n                                        <input type=\"radio\" name=\"recurEndOption\" [(ngModel)]=\"entity.recurEndOption\" value=\"1\" (click)=\"OnRecurEndOptionChange($event)\" [disabled]=\"!entity.isRecur\">\r\n                                        <div class=\"control-indicator\"></div>\r\n                                    </label>\r\n                                </div>\r\n                            </div>\r\n                            <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                                <div class=\"row\">\r\n                                    <div class=\"col-xs-6\">\r\n                                        <div class=\"form-group\">\r\n                                            <label class=\"control control-radio radio-inline\">\r\n                                                End After\r\n                                                <input type=\"radio\" name=\"recurEndOption\" [(ngModel)]=\"entity.recurEndOption\" value=\"2\" (click)=\"OnRecurEndOptionChange($event)\" [disabled]=\"!entity.isRecur\">\r\n                                                <div class=\"control-indicator\"></div>\r\n                                            </label>\r\n                                        </div>\r\n                                    </div>\r\n                                    <div class=\"col-xs-6\">\r\n                                        <div class=\"form-group\">\r\n                                            <div class=\"mask-text focused cust-widget\">\r\n                                                <kendo-numerictextbox name=\"recurEndAfterOccurences\" [format]=\"'#'\" [value]=\"entity.recurEndAfterOccurences\" [autoCorrect]=\"false\" [(ngModel)]=\"entity.recurEndAfterOccurences\" [disabled]=\"!entity.isRecur\"></kendo-numerictextbox>\r\n                                                <label class=\"control-label\">Occurences <span *ngIf=\"entity.isRecur && entity.recurEndOption == '2'\" class=\"k-required\">*</span></label>\r\n                                                <i class=\"bar\"></i>\r\n                                            </div>\r\n                                        </div>\r\n                                    </div>\r\n                                </div>\r\n                            </div>\r\n\r\n                            <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                                <div class=\"row\">\r\n                                    <div class=\"col-xs-6\">\r\n                                        <div class=\"form-group\">\r\n                                            <label class=\"control control-radio radio-inline\">\r\n                                                End Date\r\n                                                <input type=\"radio\" name=\"recurEndOption\" [(ngModel)]=\"entity.recurEndOption\" value=\"3\" (click)=\"OnRecurEndOptionChange($event)\" [disabled]=\"!entity.isRecur\">\r\n                                                <div class=\"control-indicator\"></div>\r\n                                            </label>\r\n                                        </div>\r\n                                    </div>\r\n                                    <div class=\"col-xs-6\">\r\n                                        <div class=\"form-group\">\r\n                                            <div class=\"mask-text cust-text-focus\">\r\n                                                <datepicker name=\"recurRangeEndDate\" id=\"recurRangeEndDate\" [(datepickerValue)]=\"entity.recurRangeEndDate\" (onChange)=\"onChangeRecurEndDate($event)\" (onClear)=\"onClearRecurEndDate($event)\" [(ngModel)]=\"entity.recurRangeEndDateFormatted\" ngDefaultControl class=\"cust-widget\" [isDisabled]=\"!entity.isRecur\" required></datepicker>\r\n                                                <label class=\"control-label\">End Date <span *ngIf=\"entity.isRecur && entity.recurEndOption == '3'\" class=\"k-required\">*</span></label>\r\n                                                <i class=\"bar\"></i>\r\n                                            </div>\r\n                                        </div>\r\n                                    </div>\r\n                                </div>\r\n                            </div>\r\n\r\n                        </div>\r\n                        <div class=\"short-divider\">\r\n                            <hr />\r\n                        </div>\r\n\r\n\r\n\r\n                        <div class=\"row\">\r\n                            <div class=\"col-xs-12\">\r\n                                <div class=\"form-group control-inline-row\">\r\n                                    <label class=\"control control-radio radio-inline\">\r\n                                        Daily\r\n                                        <input type=\"radio\" name=\"recurFrequency\" [(ngModel)]=\"entity.recurrType\" [disabled]=\"!entity.isRecur\" [value]=\"'Daily'\">\r\n                                        <div class=\"control-indicator\"></div>\r\n                                    </label>\r\n                                    <label class=\"control control-radio radio-inline\">\r\n                                        Weekly\r\n                                        <input type=\"radio\" name=\"recurFrequency\" [(ngModel)]=\"entity.recurrType\" [disabled]=\"!entity.isRecur\" [value]=\"'Weekly'\">\r\n                                        <div class=\"control-indicator\"></div>\r\n                                    </label>\r\n                                    <label class=\"control control-radio radio-inline\">\r\n                                        Monthly\r\n                                        <input type=\"radio\" name=\"recurFrequency\" [(ngModel)]=\"entity.recurrType\" [disabled]=\"!entity.isRecur\" [value]=\"'Monthly'\">\r\n                                        <div class=\"control-indicator\"></div>\r\n                                    </label>\r\n                                    <label class=\"control control-radio radio-inline\">\r\n                                        Yearly\r\n                                        <input type=\"radio\" name=\"recurFrequency\" [(ngModel)]=\"entity.recurrType\" [disabled]=\"!entity.isRecur\" [value]=\"'Yearly'\">\r\n                                        <div class=\"control-indicator\"></div>\r\n                                    </label>\r\n                                </div>\r\n                            </div>\r\n                        </div>\r\n\r\n                        <div class=\"short-divider\">\r\n                            <hr />\r\n                        </div>\r\n\r\n                        <div class=\"row\">\r\n                            <div class=\"col-xs-12 col-md-9\">\r\n                                <ng-container *ngIf=\"entity.recurrType == 'Daily'\">\r\n                                    <div class=\"row\">\r\n                                        <div class=\"col-xs-12 col-sm-4 \">\r\n                                            <div class=\"row\">\r\n                                                <div class=\"col-xs-6\">\r\n                                                    <div class=\"form-group\">\r\n                                                        <label class=\"control control-radio radio-inline\">\r\n                                                            Every\r\n                                                            <input type=\"radio\" name=\"recurDailyOption\" [(ngModel)]=\"entity.recurDailyOption\" value=\"Every\" (click)=\"onRecurDailyOptionChange($event)\" [disabled]=\"!entity.isRecur\">\r\n                                                            <div class=\"control-indicator\"></div>\r\n                                                        </label>\r\n                                                    </div>\r\n                                                </div>\r\n                                                <div class=\"col-xs-6\">\r\n                                                    <div class=\"form-group\">\r\n                                                        <div class=\"mask-text focused cust-widget\">\r\n                                                            <kendo-numerictextbox name=\"dailyRecurEveryNumberOfDays\" [value]=\"entity.dailyRecurEveryNumberOfDays\" [autoCorrect]=\"true\" [(ngModel)]=\"entity.dailyRecurEveryNumberOfDays\" [disabled]=\"!entity.isRecur\" [format]=\"'#'\"></kendo-numerictextbox>\r\n                                                            <label class=\"control-label\">day(s) <span *ngIf=\"entity.isRecur && entity.recurrType == 'Daily' && entity.recurDailyOption =='Every'\" class=\"k-required\">*</span></label>\r\n                                                            <i class=\"bar\"></i>\r\n                                                        </div>\r\n                                                    </div>\r\n                                                </div>\r\n                                            </div>\r\n                                        </div>\r\n                                        <div class=\"col-xs-6 col-sm-8 col-md-3\">\r\n                                            <div class=\"form-group\">\r\n                                                <label class=\"control control-radio radio-inline\">\r\n                                                    Every weekday\r\n                                                    <input type=\"radio\" name=\"recurDailyOption\" [(ngModel)]=\"entity.recurDailyOption\" value=\"EveryWeekday\" (click)=\"onRecurDailyOptionChange($event)\" [disabled]=\"!entity.isRecur\">\r\n                                                    <div class=\"control-indicator\"></div>\r\n                                                </label>\r\n                                            </div>\r\n                                        </div>\r\n                                    </div>\r\n                                </ng-container>\r\n\r\n                                <ng-container *ngIf=\"entity.recurrType == 'Weekly'\">\r\n                                    <div class=\"row\">\r\n                                        <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                                            <div class=\"form-group\">\r\n                                                <div class=\"mask-text focused cust-widget\">\r\n                                                    <kendo-numerictextbox name=\"weeklyRecurEveryNumberOfWeeks\" [value]=\"entity.weeklyRecurEveryNumberOfWeeks\" [format]=\"'#'\" [min]=\"0\" [max]=\"99\" [autoCorrect]=\"true\" [(ngModel)]=\"entity.weeklyRecurEveryNumberOfWeeks\" [disabled]=\"!entity.isRecur\"></kendo-numerictextbox>\r\n                                                    <label class=\"control-label\">Recur Every Week(s) on <span *ngIf=\"entity.isRecur && entity.recurrType == 'Weekly'\" class=\"k-required\">*</span></label>\r\n                                                    <i class=\"bar\"></i>\r\n                                                </div>\r\n                                            </div>\r\n                                        </div>\r\n                                        <div class=\"col-md-9\">\r\n                                            <div class=\"form-group control-inline-row\">\r\n                                                <label class=\"control control-checkbox checkbox-inline\">\r\n                                                    Monday\r\n                                                    <input type=\"checkbox\" name=\"weeklyRecurMonday\" [checked]=\"entity.weeklyRecurMonday\" [(ngModel)]=\"entity.weeklyRecurMonday\">\r\n                                                    <div class=\"control-indicator\"></div>\r\n                                                </label>\r\n                                                <label class=\"control control-checkbox checkbox-inline\">\r\n                                                    Tuesday\r\n                                                    <input type=\"checkbox\" name=\"weeklyRecurTuesday\" [checked]=\"entity.weeklyRecurTuesday\" [(ngModel)]=\"entity.weeklyRecurTuesday\">\r\n                                                    <div class=\"control-indicator\"></div>\r\n                                                </label>\r\n                                                <label class=\"control control-checkbox checkbox-inline\">\r\n                                                    Wednesday\r\n                                                    <input type=\"checkbox\" name=\"weeklyRecurWednesday\" [checked]=\"entity.weeklyRecurWednesday\" [(ngModel)]=\"entity.weeklyRecurWednesday\">\r\n                                                    <div class=\"control-indicator\"></div>\r\n                                                </label>\r\n                                                <label class=\"control control-checkbox checkbox-inline\">\r\n                                                    Thursday\r\n                                                    <input type=\"checkbox\" name=\"weeklyRecurThursday\" [checked]=\"entity.weeklyRecurThursday\" [(ngModel)]=\"entity.weeklyRecurThursday\">\r\n                                                    <div class=\"control-indicator\"></div>\r\n                                                </label>\r\n                                                <label class=\"control control-checkbox checkbox-inline\">\r\n                                                    Friday\r\n                                                    <input type=\"checkbox\" name=\"weeklyRecurFriday\" [checked]=\"entity.weeklyRecurFriday\" [(ngModel)]=\"entity.weeklyRecurFriday\">\r\n                                                    <div class=\"control-indicator\"></div>\r\n                                                </label>\r\n                                                <label class=\"control control-checkbox checkbox-inline\">\r\n                                                    Saturday\r\n                                                    <input type=\"checkbox\" name=\"weeklyRecurSaturday\" [checked]=\"entity.weeklyRecurSaturday\" [(ngModel)]=\"entity.weeklyRecurSaturday\">\r\n                                                    <div class=\"control-indicator\"></div>\r\n                                                </label>\r\n                                                <label class=\"control control-checkbox checkbox-inline\">\r\n                                                    Sunday\r\n                                                    <input type=\"checkbox\" name=\"weeklyRecurSunday\" [checked]=\"entity.weeklyRecurSunday\" [(ngModel)]=\"entity.weeklyRecurSunday\">\r\n                                                    <div class=\"control-indicator\"></div>\r\n                                                </label>\r\n                                            </div>\r\n                                        </div>\r\n                                    </div>\r\n                                </ng-container>\r\n                                <ng-container *ngIf=\"entity.recurrType== 'Monthly'\">\r\n                                    <div class=\"row\">\r\n                                        <div class=\"col-xs-12 col-sm-4\">\r\n                                            <div class=\"row\">\r\n                                                <div class=\"col-xs-4\">\r\n                                                    <div class=\"form-group\">\r\n                                                        <label class=\"control control-radio radio-inline\">\r\n                                                            Day\r\n                                                            <input type=\"radio\" name=\"recurMonthlyOption\" [(ngModel)]=\"entity.recurMonthlyOption\" value=\"Day\" (click)=\"onRecurMonthlyOptionChange($event)\" [disabled]=\"!entity.isRecur\">\r\n                                                            <div class=\"control-indicator\"></div>\r\n                                                        </label>\r\n                                                    </div>\r\n                                                </div>\r\n                                                <div class=\"col-xs-4\">\r\n                                                    <div class=\"form-group\">\r\n                                                        <div class=\"mask-text focused cust-widget\">\r\n                                                            <kendo-numerictextbox name=\"monthlyRecurDayOfEvery\" [value]=\"entity.monthlyRecurDayOfEvery\" [min]=\"0\" [max]=\"99\" [autoCorrect]=\"false\" [format]=\"'#'\" [(ngModel)]=\"entity.monthlyRecurDayOfEvery\" [disabled]=\"!entity. isRecur\"></kendo-numerictextbox>\r\n                                                            <label class=\"control-label\">of every <span *ngIf=\"entity.isRecur && entity.recurrType == 'Monthly' && entity.recurMonthlyOption == 'Day'\" class=\"k-required\">*</span> </label>\r\n                                                            <i class=\"bar\"></i>\r\n                                                        </div>\r\n                                                    </div>\r\n                                                </div>\r\n                                                <div class=\"col-xs-4\">\r\n                                                    <div class=\"form-group\">\r\n                                                        <div class=\"mask-text focused cust-widget\">\r\n                                                            <kendo-numerictextbox name=\"monthlyRecurDayMonths\" [value]=\"entity.monthlyRecurDayMonths\" [min]=\"0\" [max]=\"99\" [autoCorrect]=\"false\" [format]=\"'#'\" [(ngModel)]=\"entity.monthlyRecurDayMonths\" [disabled]=\"!entity. isRecur\"></kendo-numerictextbox>\r\n                                                            <label class=\"control-label\">month(s) <span *ngIf=\"entity.isRecur && entity.recurrType == 'Monthly'&& entity.recurMonthlyOption == 'Day'\" class=\"k-required\">*</span></label>\r\n                                                            <i class=\"bar\"></i>\r\n                                                        </div>\r\n                                                    </div>\r\n                                                </div>\r\n                                            </div>\r\n                                        </div>\r\n                                        <div class=\"col-xs-12 col-sm-4\">\r\n                                            <div class=\"row\">\r\n                                                <div class=\"col-xs-4\">\r\n                                                    <div class=\"form-group\">\r\n                                                        <label class=\"control control-radio radio-inline\">\r\n                                                            The\r\n                                                            <input type=\"radio\" name=\"recurMonthlyOption\" [(ngModel)]=\"entity.recurMonthlyOption\" value=\"The\" (click)=\"onRecurMonthlyOptionChange($event)\" [disabled]=\"!entity.isRecur\">\r\n                                                            <div class=\"control-indicator\"></div>\r\n                                                        </label>\r\n                                                    </div>\r\n                                                </div>\r\n                                                <div class=\"col-xs-4\">\r\n                                                    <div class=\"form-group\">\r\n                                                        <div class=\"mask-text\">\r\n                                                            <autocompletelist [(AutodataSource)]=\"autoDataSource.monthlyFrequencyList\" [(selectedValue)]=\"entity.monthlyFrequencyDesc\" (onValueChange)=\"onMonthlyFrequencyChange($event)\" [istoggle]=\"'true'\" [AutoReset]=\"'true'\" class=\"cust-widget\"></autocompletelist>\r\n                                                            <label class=\"control-label\"> <span *ngIf=\"entity.isRecur && entity.recurrType == 'Monthly' && entity.recurMonthlyOption =='The'\" class=\"k-required\">*</span></label>\r\n                                                            <i class=\"bar\"></i>\r\n                                                        </div>\r\n                                                    </div>\r\n                                                </div>\r\n                                                <div class=\"col-xs-4\">\r\n                                                    <div class=\"form-group\">\r\n                                                        <div class=\"mask-text\">\r\n                                                            <autocompletelist [(AutodataSource)]=\"autoDataSource.monthlyWeekdayList\" [(selectedValue)]=\"entity.monthlyWeekDesc\" (onValueChange)=\"onMonthlyWeekDayChange($event)\" [istoggle]=\"'true'\" [AutoReset]=\"'true'\" class=\"cust-widget\"></autocompletelist>\r\n                                                            <label class=\"control-label\"><span *ngIf=\"entity.isRecur && entity.recurrType == 'Monthly' && entity.recurMonthlyOption =='The'\" class=\"k-required\">*</span> </label>\r\n                                                            <i class=\"bar\"></i>\r\n                                                        </div>\r\n                                                    </div>\r\n                                                </div>\r\n                                            </div>\r\n                                        </div>\r\n                                        <div class=\"col-xs-12 col-sm-4\">\r\n                                            <div class=\"row\">\r\n                                                <div class=\"col-xs-12 col-sm-6\">\r\n                                                    <div class=\"form-group\">\r\n                                                        <div class=\"mask-text focused cust-widget\">\r\n                                                            <kendo-numerictextbox name=\"monthlyRecurTheofEveryMonths\" [value]=\"entity.monthlyRecurTheofEveryMonths\" [min]=\"0\" [max]=\"99\" [autoCorrect]=\"true\" [format]=\"'#'\" [(ngModel)]=\"entity.monthlyRecurTheofEveryMonths\"></kendo-numerictextbox>\r\n                                                            <label class=\"control-label\">of every month(s) <span *ngIf=\"entity.isRecur && entity.recurrType == 'Monthly' && entity.recurMonthlyOption =='The'\" class=\"k-required\">*</span></label>\r\n                                                            <i class=\"bar\"></i>\r\n                                                        </div>\r\n                                                    </div>\r\n                                                </div>\r\n                                            </div>\r\n                                        </div>\r\n                                    </div>\r\n                                </ng-container>\r\n\r\n                                <ng-container *ngIf=\"entity.recurrType == 'Yearly'\">\r\n                                    <div class=\"row\">\r\n                                        <div class=\"col-xs-12 col-md-4\">\r\n                                            <div class=\"row\">\r\n                                                <div class=\"col-xs-4\">\r\n                                                    <div class=\"form-group\">\r\n                                                        <label class=\"control control-radio radio-inline\">\r\n                                                            Every\r\n                                                            <input type=\"radio\" name=\"recurYearlyOption\" [(ngModel)]=\"entity.recurYearlyOption\" value=\"Every\" (click)=\"onRecurYearlyOptionChange($event)\" [disabled]=\"!entity.isRecur\">\r\n                                                            <div class=\"control-indicator\"></div>\r\n                                                        </label>\r\n                                                    </div>\r\n                                                </div>\r\n                                                <div class=\"col-xs-4\">\r\n                                                    <div class=\"form-group\">\r\n                                                        <div class=\"mask-text\">\r\n                                                            <autocompletelist [(AutodataSource)]=\"autoDataSource.yearlyEveryMonthList\" [(selectedValue)]=\"entity.yearlyEveryMonthDesc\" (onValueChange)=\"onYearlyEveryMonthChange($event)\" [istoggle]=\"'true'\" [AutoReset]=\"'true'\" class=\"cust-widget\" [Disabled]=\"!entity.isRecur\"></autocompletelist>\r\n                                                            <label class=\"control-label\"> <span *ngIf=\"entity.isRecur && entity.recurrType == 'Yearly' && entity.recurYearlyOption=='Every'\" class=\"k-required\">*</span></label>\r\n                                                            <i class=\"bar\"></i>\r\n                                                        </div>\r\n                                                    </div>\r\n                                                </div>\r\n                                                <div class=\"col-xs-4\">\r\n                                                    <div class=\"form-group\">\r\n                                                        <div class=\"mask-text focused cust-widget\">\r\n                                                            <kendo-numerictextbox name=\"yearlyRecurDayOfMonth\" [value]=\"entity.yearlyRecurDayOfMonth\" [autoCorrect]=\"false\" [(ngModel)]=\"entity.yearlyRecurDayOfMonth\" [disabled]=\"!entity.isRecur\" [format]=\"'#'\"></kendo-numerictextbox>\r\n                                                            <label class=\"control-label\"> <span *ngIf=\"entity.isRecur && entity.recurrType == 'Yearly' && entity.recurYearlyOption=='Every'\" class=\"k-required\">*</span> </label>\r\n                                                            <i class=\"bar\"></i>\r\n                                                        </div>\r\n                                                    </div>\r\n                                                </div>\r\n                                            </div>\r\n                                        </div>\r\n                                        <div class=\"col-xs-8 col-sm-6 col-md-4\">\r\n                                            <div class=\"row\">\r\n                                                <div class=\"col-xs-4\">\r\n                                                    <div class=\"form-group\">\r\n                                                        <label class=\"control control-radio radio-inline\">\r\n                                                            The\r\n                                                            <input type=\"radio\" name=\"recurYearlyOption\" [(ngModel)]=\"entity.recurYearlyOption\" value=\"The\" (click)=\"onRecurYearlyOptionChange($event)\" [disabled]=\"!entity.isRecur\">\r\n                                                            <div class=\"control-indicator\"></div>\r\n                                                        </label>\r\n                                                    </div>\r\n                                                </div>\r\n                                                <div class=\"col-xs-4\">\r\n                                                    <div class=\"form-group\">\r\n                                                        <div class=\"mask-text\">\r\n                                                            <autocompletelist [(AutodataSource)]=\"autoDataSource.yearlyFrequencyList\" [(selectedValue)]=\"entity.yearlyFrequencyDesc\" (onValueChange)=\"onYearlyFrequencyChange($event)\" [istoggle]=\"'true'\" [AutoReset]=\"'true'\" class=\"cust-widget\" [Disabled]=\"!entity.isRecur\"></autocompletelist>\r\n                                                            <label class=\"control-label\"> <span *ngIf=\"entity.isRecur && entity.recurrType == 'Yearly' && entity.recurYearlyOption=='The'\" class=\"k-required\">*</span></label>\r\n                                                            <i class=\"bar\"></i>\r\n                                                        </div>\r\n                                                    </div>\r\n                                                </div>\r\n                                                <div class=\"col-xs-4\">\r\n                                                    <div class=\"form-group\">\r\n                                                        <div class=\"mask-text\">\r\n                                                            <autocompletelist [(AutodataSource)]=\"autoDataSource.yearlyWeekdayList\" [(selectedValue)]=\"entity.yearlyWeekDesc\" (onValueChange)=\"onYearlyWeekDayChange($event)\" [istoggle]=\"'true'\" [AutoReset]=\"'true'\" class=\"cust-widget\" [Disabled]=\"!entity.isRecur\"></autocompletelist>\r\n                                                            <label class=\"control-label\"> <span *ngIf=\"entity.isRecur && entity.recurrType == 'Yearly'&& entity.recurYearlyOption=='The'\" class=\"k-required\">*</span></label>\r\n                                                            <i class=\"bar\"></i>\r\n                                                        </div>\r\n                                                    </div>\r\n                                                </div>\r\n                                            </div>\r\n                                        </div>\r\n                                        <div class=\"col-xs-4\">\r\n                                            <div class=\"row\">\r\n                                                <div class=\"col-xs-12 col-sm-6\">\r\n                                                    <div class=\"form-group\">\r\n                                                        <div class=\"mask-text\">\r\n                                                            <autocompletelist [(AutodataSource)]=\"autoDataSource.yearlymonthList\" [(selectedValue)]=\"entity.yearlyMonthDesc\" (onValueChange)=\"onYearlyMonthChange($event)\" [istoggle]=\"'true'\" [AutoReset]=\"'true'\" class=\"cust-widget\" [Disabled]=\"!entity.isRecur\"></autocompletelist>\r\n                                                            <label class=\"control-label\"> <span *ngIf=\"entity.isRecur && entity.recurrType == 'Yearly'&& entity.recurYearlyOption=='The'\" class=\"k-required\">*</span></label>\r\n                                                            <i class=\"bar\"></i>\r\n                                                        </div>\r\n                                                    </div>\r\n                                                </div>\r\n                                            </div>\r\n                                        </div>\r\n                                    </div>\r\n                                </ng-container>\r\n                            </div>\r\n                        </div>\r\n\r\n                    </div>\r\n                </div>\r\n                <div class=\"kendo-panel-footer\" *ngIf=\"togglePanel.showPanelUpdate\">\r\n                    <savecancelbuttonpanel [disableSaveButton]=\"checkFormValid()\" (onSaveClick)=\"onClickSave()\" (onCancelClick)=\"closeChild()\"></savecancelbuttonpanel>\r\n                </div>\r\n            </div>\r\n        </split-area>\r\n    </split>\r\n</div>\r\n<loader *ngIf=\"isLoading\"></loader> ";

/***/ }),

/***/ 2219:
/***/ (function(module, exports) {

module.exports = "<div class=\"split-widget\" [style.height.px]=\"splitHeight\">\r\n    <split direction=\"vertical\" [gutterSize]=\"spliterSepratorSize\" (dragEnd)=\"onDrag($event)\">\r\n        <split-area [size]=\"panSize\" #spliAreaHeight>\r\n            <div class=\"kendo-panel kendo-panel-default\" [class.disable-uppanel]=\"togglePanel.showPanelUpdate\">\r\n                <div class=\"kendo-panel-heading\">\r\n                    <b> Contract Group Priority List </b>\r\n                    <buttonpanel (onClickUpdate)=\"onClickUpdate()\" [PanelAccess]=\"buttonPanelAccess\"></buttonpanel>\r\n                </div>\r\n                <div class=\"kendo-panel-body\">\r\n                    <section class=\"top-result-ctrl\" #topResultCtrl>\r\n                        <div class=\"row\">\r\n                            <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                                <div class=\"form-group\">\r\n                                    <div class=\"mask-text data-clear-button\">\r\n                                        <input type=\"text\" name=\"ContractGroup\" inputfocus [(ngModel)]=\"entity.contractGroup\" />\r\n                                        <label class=\"control-label\" for=\"ContractGroup\"> Contract Group </label>\r\n                                        <i class=\"bar\"></i>\r\n                                    </div>\r\n                                </div>\r\n                            </div>\r\n                            <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                                <div class=\"form-group\">\r\n                                    <div class=\"mask-text \">\r\n                                        <autocompletelist [(AutodataSource)]=\"priorityAutoList\" (onValueChange)=\"onPriorityStatusChange($event)\" [selectedValue]=\"entity.priorityCodeSearch\" [istoggle]=\"'true'\" class=\"cust-widget \"></autocompletelist>\r\n                                        <label class=\"control-label\"> Priority </label>\r\n                                        <i class=\"bar\"></i>\r\n                                    </div>\r\n                                </div>\r\n                            </div>\r\n                            <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                                <div class=\"form-group\">\r\n                                    <searchresetbuttonpanel (onSearchClick)=\"onClickSearch()\" (onResetClick)=\"onClickReset()\" class=\"sr-notfor-ns\"></searchresetbuttonpanel>\r\n                                </div>\r\n                            </div>\r\n                        </div>\r\n                    </section>\r\n                    <div class=\"clearfix\"> </div>\r\n                    <div class=\"row\">\r\n                        <div class=\"col-xs-12\">\r\n                            <gridview *ngIf=\"gridData\" [data]=\"gridData\" [config]=\"config\" [columns]=\"GridModel\" [state]=\"state\" (onSelectrow)=\"onSelectGridRow($event)\" (ondblClickrow)=\"onSelectGridRow($event)\" (resetFilter)=\"resetFilter()\" (dataStateChange)=\"dataStateChange($event)\"></gridview>\r\n                        </div>\r\n                    </div>\r\n                </div>\r\n            </div>\r\n        </split-area>\r\n        <split-area [size]=\"100-panSize\" *ngIf=\"togglePanel.showPanelUpdate || togglePanel.showPanelDetail\">\r\n            <div class=\"kendo-panel kendo-panel-default\" *ngIf=\"togglePanel.showPanelUpdate || togglePanel.showPanelDetail\">\r\n                <div class=\"kendo-panel-heading\" data-panel=\"data-panel\">\r\n                    <b>Contract Group Priority Detail</b>\r\n                    <span data-tooltip-left=\"Return\" class=\"pull-right p-btn-return \" (click)=\"onReturn();\">\r\n                        <i class=\"glyphicon glyphicon-share-alt\"> </i>\r\n                    </span>\r\n                    <span *ngIf=\"togglePanel.showPanelUpdate\" class=\" pull-right mode-label\">\r\n                        <small> Mode : </small>  <span class=\"label label-info\">{{mode}}</span>\r\n                    </span>\r\n                </div>\r\n                <div class=\"kendo-panel-body view-panel\">\r\n                    <div class=\"fix-panel\" [hidden]=\"togglePanel.showPanelUpdate\">\r\n                        <div class=\"row\">\r\n                            <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                                <div class=\"form-group\">\r\n                                    <strong class=\"vp-title\">Contract Group:</strong>\r\n                                    <p class=\"vp-value\">{{entity?.contractGroup}}</p>\r\n                                </div>\r\n                            </div>\r\n                            <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                                <div class=\"form-group\">\r\n                                    <strong class=\"vp-title\">Priority Code:</strong>\r\n                                    <p class=\"vp-value\">{{entity?.priorityCode}}</p>\r\n                                </div>\r\n                            </div>\r\n                            <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                                <div class=\"form-group\">\r\n                                    <strong class=\"vp-title\">Frequency:</strong>\r\n                                    <p class=\"vp-value\">{{entity?.frequency}}</p>\r\n                                </div>\r\n                            </div>\r\n                        </div>\r\n                    </div>\r\n                    <div class=\"ad-ed-panel\" [hidden]=\"!togglePanel.showPanelUpdate\">\r\n                        <div class=\"row\">\r\n                            <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                                <div class=\"form-group\">\r\n                                    <div class=\"mask-text\">\r\n                                        <autocompletelist [(AutodataSource)]=\"priorityAutoUpdateList\" (onValueChange)=\"onPriorityUpdateStatusChange($event)\" [selectedValue]=\"entity.priorityCode\" [istoggle]=\"'true'\" class=\"cust-widget \"></autocompletelist>\r\n                                        <label class=\"control-label\"> Priority </label>\r\n                                        <i class=\"bar\"></i>\r\n                                    </div>\r\n                                </div>\r\n                            </div>\r\n                        </div>\r\n                    </div>\r\n                </div>\r\n                <div class=\"kendo-panel-footer\" *ngIf=\"togglePanel.showPanelUpdate\">\r\n                    <savecancelbuttonpanel [disableSaveButton]=\"disableSaveButton\" (onSaveClick)=\"onClickSave()\" (onCancelClick)=\"closeChild()\"></savecancelbuttonpanel>\r\n                </div>\r\n            </div>\r\n        </split-area>\r\n    </split>\r\n</div>\r\n<loader *ngIf=\"isLoading\"></loader>";

/***/ }),

/***/ 2220:
/***/ (function(module, exports) {

module.exports = "<div class=\"row\">\r\n    <div class=\"natural-source\" #naturalSource>\r\n        <div class=\"text-center center-block ns-all-controls lg-ns-ctrl two-lvl-ctrl\">\r\n            <div class=\"row\">\r\n                <div class=\"col-xs-6 col-md-2\">\r\n                    <div class=\"form-group\">\r\n                        <div class=\"mask-text data-clear-button\">\r\n                            <input type=\"text\" name=\"contractgroupSearch\" [ngModel]=\"searchModel.contractGroupName\" (ngModelChange)=\"onContractGroupSearchChange($event)\" inputfocus />\r\n                            <label class=\"control-label\" for=\"contractgroup\"> Contract Group</label>\r\n                            <span class=\"k-icon k-clear-value k-i-close\" title=\"clear\" (click)=\"clearFlyOffSearch($event,'contractgroupSearch')\">\r\n                            </span>\r\n                            <span class=\"cust-side-btn\" (click)=\"openFlyoffSearch('contractgroupSearch')\" title=\"Flyoff Search\">\r\n                                <span class=\"k-icon k-i-find-and-replace\"></span>\r\n                            </span>\r\n                            <i class=\"bar\"></i>\r\n                        </div>\r\n                    </div>\r\n                </div>\r\n                <div class=\"col-xs-6 col-md-2\">\r\n                    <div class=\"form-group\">\r\n                        <div class=\"mask-text data-clear-button\">\r\n                            <input type=\"text\" name=\"payee\" [ngModel]=\"searchModel.payeeName\" (ngModelChange)=\"onPayeeSearchChange($event)\" inputfocus />\r\n                            <label class=\"control-label\" for=\"payee\"> Payee</label>\r\n                            <span class=\"k-icon k-clear-value k-i-close\" title=\"clear\" (click)=\"clearFlyOffSearch($event,'payee')\">\r\n                            </span>\r\n                            <span class=\"cust-side-btn\" (click)=\"openFlyoffSearch('payee')\" title=\"Flyoff Search\">\r\n                                <span class=\"k-icon k-i-find-and-replace\"></span>\r\n                            </span>\r\n                            <i class=\"bar\"></i>\r\n                        </div>\r\n                    </div>\r\n                </div>\r\n                <div class=\"col-xs-6 col-md-2\">\r\n                    <div class=\"form-group\">\r\n                        <div class=\"mask-text\">\r\n                            <autocompletelist [(AutodataSource)]=\"autoDataSource.contractTypeList\" [(selectedValue)]=\"searchModel.selectedContactTypeData\" (onValueChange)=\"onContractTypeChange($event)\" [AutoReset]=\"'true'\" [istoggle]=\"'true'\" class=\"cust-widget\"></autocompletelist>\r\n                            <label class=\"control-label\">Contact Type </label>\r\n                            <i class=\"bar\"></i>\r\n                        </div>\r\n                    </div>\r\n                </div>\r\n                <div class=\"col-xs-6 col-md-2\">\r\n                    <div class=\"form-group\">\r\n                        <div class=\"mask-text\">\r\n                            <autocompletelist [(AutodataSource)]=\"autoDataSource.deliveryMethodList\" [(selectedValue)]=\"searchModel.selectedStmtDeliveryTypeData\" (onValueChange)=\"onDeliveryMethodChange($event)\" [AutoReset]=\"'true'\" [istoggle]=\"'true'\" class=\"cust-widget\"></autocompletelist>\r\n                            <label class=\"control-label\">Delivery Method </label>\r\n                            <i class=\"bar\"></i>\r\n                        </div>\r\n                    </div>\r\n                </div>\r\n                <div class=\"col-xs-12 col-sm-6 col-md-2\">\r\n                    <div class=\"form-group\">\r\n                        <searchresetbuttonpanel [AllowSearch]=\"false\" (onSearchClick)=\"onClickSearch()\" (onResetClick)=\"onClickReset()\"></searchresetbuttonpanel>\r\n                    </div>\r\n                </div>\r\n                <div class=\"col-xs-12 col-sm-6 col-sm-offset-3 col-md-2 col-md-offset-0\">\r\n                    <div class=\"form-group\">\r\n                        <span class=\"ad-search\"> Advance Search </span>\r\n                        <kendo-switch [(ngModel)]=\"togglePanel.showAdvancedSearch\" (click)=\"toggleAdvanceSearch()\"></kendo-switch>\r\n                    </div>\r\n                </div>\r\n            </div>\r\n        </div>\r\n    </div>\r\n</div>\r\n<div class=\"kendo-panel kendo-panel-default\" *ngIf=\"togglePanel.showAdvancedSearch\" #advanceSearchElm>\r\n    <div class=\"kendo-panel-heading\" data-panel=\"data-panel\">\r\n        <b> Advance Search</b>\r\n    </div>\r\n    <div class=\"kendo-panel-body\">\r\n        <div class=\"row\">\r\n            <div class=\"col-xs-6 col-md-2\">\r\n                <div class=\"form-group\">\r\n                    <div class=\"mask-text\">\r\n                        <autocompletelist [(AutodataSource)]=\"autoDataSource.emailStatusList\" [(selectedValue)]=\"searchModel.selectedEmailStatusData\" (onValueChange)=\"onEmailStatusChange($event)\" [AutoReset]=\"'true'\" [istoggle]=\"'true'\" class=\"cust-widget\"></autocompletelist>\r\n                        <label class=\"control-label\">Delivery Status</label>\r\n                        <i class=\"bar\"></i>\r\n                    </div>\r\n                </div>\r\n            </div>\r\n            <div class=\"col-xs-6 col-md-2\">\r\n                <div class=\"form-group\">\r\n                    <div class=\"mask-text\">\r\n                        <autocompletelist [(AutodataSource)]=\"autoDataSource.paymentStatusList\" [(selectedValue)]=\"searchModel.selectedPaymentStatusData\" (onValueChange)=\"onPaymentStatusChange($event)\" [AutoReset]=\"'true'\" [istoggle]=\"'true'\" class=\"cust-widget\"></autocompletelist>\r\n                        <label class=\"control-label\">Payment Status</label>\r\n                        <i class=\"bar\"></i>\r\n                    </div>\r\n                </div>\r\n            </div>\r\n            <div class=\"col-xs-6 col-md-2\">\r\n                <div class=\"form-group\">\r\n                    <div class=\"mask-text cust-text-focus\">\r\n                        <datepicker id=\"periodStartDate\" [(datepickerValue)]=\"searchModel.formattedPeriodStartDate\" (onClear)=\"onClearPeriodStartDate()\" (onChange)=\"onChangePeriodStartDate($event)\" [(ngModel)]=\"searchModel.periodStartDate\" ngDefaultControl class=\" cust-widget\"></datepicker>\r\n                        <label class=\"control-label\"> Period Start Date</label>\r\n                        <i class=\"bar\"></i>\r\n                    </div>\r\n                </div>\r\n            </div>\r\n            <div class=\"col-xs-6 col-md-2\">\r\n                <div class=\"form-group\">\r\n                    <div class=\"mask-text cust-text-focus\">\r\n                        <datepicker id=\"periodEndDate\" [(datepickerValue)]=\"searchModel.formattedPeriodEndDate\" (onClear)=\"onClearPeriodEndDate()\" (onChange)=\"onChangePeriodEndDate($event)\" [(ngModel)]=\"searchModel.periodEndDate\" ngDefaultControl class=\" cust-widget\"></datepicker>\r\n                        <label class=\"control-label\"> Period End Date </label>\r\n                        <i class=\"bar\"></i>\r\n                    </div>\r\n                </div>\r\n            </div>\r\n            <div class=\"col-xs-6 col-md-2\">\r\n                <div class=\"form-group\">\r\n                    <div class=\"mask-text cust-text-focus\">\r\n                        <datepicker id=\"dueDateStart\" [(datepickerValue)]=\"searchModel.formattedDueDateStart\" (onClear)=\"onClearDueDateStart()\" (onChange)=\"onChangeDueDateStart($event)\" [(ngModel)]=\"searchModel.dueDateStart\" ngDefaultControl class=\" cust-widget\"></datepicker>\r\n                        <label class=\"control-label\"> Due Start Date </label>\r\n                        <i class=\"bar\"></i>\r\n                    </div>\r\n                </div>\r\n            </div>\r\n            <div class=\"col-xs-6 col-md-2\">\r\n                <div class=\"form-group\">\r\n                    <div class=\"mask-text cust-text-focus\">\r\n                        <datepicker id=\"dueDateEnd\" [(datepickerValue)]=\"searchModel.formattedDueDateEnd\" (onClear)=\"onClearDueDateEnd()\" (onChange)=\"onChangeDueDateEnd($event)\" [(ngModel)]=\"searchModel.dueDateEnd\" ngDefaultControl class=\" cust-widget\"></datepicker>\r\n                        <label class=\"control-label\"> Due End Date </label>\r\n                        <i class=\"bar\"></i>\r\n                    </div>\r\n                </div>\r\n            </div>\r\n        </div>\r\n        <div class=\"row\">\r\n            <div class=\"col-xs-6 col-md-2\">\r\n                <div class=\"form-group\">\r\n                    <div class=\"mask-text cust-text-focus\">\r\n                        <datepicker id=\"stmtDateStart\" [(datepickerValue)]=\"searchModel.formattedStmtDateStart\" (onClear)=\"onClearStmtDateStart()\" (onChange)=\"onChangeStmtDateStart($event)\" [(ngModel)]=\"searchModel.stmtDateStart\" ngDefaultControl class=\" cust-widget\"></datepicker>\r\n                        <label class=\"control-label\"> Delivery Start Date </label>\r\n                        <i class=\"bar\"></i>\r\n                    </div>\r\n                </div>\r\n            </div>\r\n            <div class=\"col-xs-6 col-md-2\">\r\n                <div class=\"form-group\">\r\n                    <div class=\"mask-text cust-text-focus\">\r\n                        <datepicker id=\"stmtDateEnd\" [(datepickerValue)]=\"searchModel.formattedStmtDateEnd\" (onClear)=\"onClearStmtDateEnd()\" (onChange)=\"onChangeStmtDateEnd($event)\" [(ngModel)]=\"searchModel.stmtDateEnd\" ngDefaultControl class=\" cust-widget\"></datepicker>\r\n                        <label class=\"control-label\"> Delivery End Date </label>\r\n                        <i class=\"bar\"></i>\r\n                    </div>\r\n                </div>\r\n            </div>\r\n            <div class=\"col-xs-6 col-md-2\">\r\n                <div class=\"form-group\">\r\n                    <div class=\"mask-text cust-text-focus\">\r\n                        <datepicker id=\"paymentDateStart\" [(datepickerValue)]=\"searchModel.formattedPaymentDateStart\" (onClear)=\"onClearPaymentDateStart()\" (onChange)=\"onChangePaymentDateStart($event)\" [(ngModel)]=\"searchModel.paymentDateStart\" ngDefaultControl class=\" cust-widget\"></datepicker>\r\n                        <label class=\"control-label\"> Payment Start Date </label>\r\n                        <i class=\"bar\"></i>\r\n                    </div>\r\n                </div>\r\n            </div>\r\n            <div class=\"col-xs-6 col-md-2\">\r\n                <div class=\"form-group\">\r\n                    <div class=\"mask-text cust-text-focus\">\r\n                        <datepicker id=\"paymentDateEnd\" [(datepickerValue)]=\"searchModel.formattedPaymentDateEnd\" (onClear)=\"onClearPaymentDateEnd()\" (onChange)=\"onChangePaymentDateEnd($event)\" [(ngModel)]=\"searchModel.paymentDateEnd\" ngDefaultControl class=\" cust-widget\"></datepicker>\r\n                        <label class=\"control-label\"> Payment End Date </label>\r\n                        <i class=\"bar\"></i>\r\n                    </div>\r\n                </div>\r\n            </div>\r\n            <div class=\"col-xs-12 col-sm-6 col-md-2\">\r\n                <div class=\"form-group\">\r\n                    <div class=\"mask-text focused cust-widget\">\r\n                        <kendo-numerictextbox name=\"amountGreat\" #daysBeforePenalty=\"ngModel\" [format]=\"'n2'\" [value]=\"searchModel.amountGreat\" [(ngModel)]=\"searchModel.amountGreat\">\r\n                        </kendo-numerictextbox>\r\n                        <label class=\"control-label\">Amount Range From </label>\r\n                        <i class=\"bar\"></i>\r\n                    </div>\r\n                </div>\r\n            </div>\r\n            <div class=\"col-xs-12 col-sm-6 col-md-2\">\r\n                <div class=\"form-group\">\r\n                    <div class=\"mask-text focused cust-widget\">\r\n                        <kendo-numerictextbox name=\"amountSmall\" #daysBeforePenalty=\"ngModel\" [format]=\"'n2'\" [value]=\"searchModel.amountSmall\" [(ngModel)]=\"searchModel.amountSmall\">\r\n                        </kendo-numerictextbox>\r\n                        <label class=\"control-label\">Amount Range To </label>\r\n                        <i class=\"bar\"></i>\r\n                    </div>\r\n                </div>\r\n            </div>\r\n        </div>\r\n    </div>\r\n</div>\r\n<div class=\"split-widget\" [style.height.px]=\"splitHeight\">\r\n    <split direction=\"vertical\" [gutterSize]=\"spliterSepratorSize\" [disabled]=\"false\" (dragEnd)=\"onDrag($event)\">\r\n        <split-area [size]=\"panSize\" #spliAreaHeight>\r\n            <div class=\"kendo-panel kendo-panel-default\" [class.disable-uppanel]=\"togglePanel.showPanelUpdate\">\r\n                <div class=\"kendo-panel-heading\" data-panel=\"data-panel\">\r\n                    <b>Delivery Manager</b>\r\n                </div>\r\n                <div class=\"kendo-panel-body\" [hidden]=\"!togglePanel.ShowPanelResult\">\r\n                    <section class=\"top-result-ctrl\" #topResultCtrl>\r\n\r\n                        <div class=\"inline-control\">\r\n                            <div class=\"inline-group form-group\"><button (click)=\"onClickHoldStmt()\" kendoButton [primary]=\"true\" [disabled]=\"((!gridData?.total>0) || !(enableButtonAccess))\">Hold Statement</button></div>\r\n                            <div class=\"inline-group form-group\"><button (click)=\"onClickReleaseStmt()\" kendoButton [primary]=\"true\" [disabled]=\"((!gridData?.total>0) || !(enableButtonAccess))\">Release Statement</button></div>\r\n                            <div class=\"inline-group form-group\"><button (click)=\"onClickCancelStmt()\" kendoButton [primary]=\"true\" [disabled]=\"((!gridData?.total>0) || !(enableButtonAccess))\">Cancel Statement</button></div>\r\n                            <div class=\"inline-group form-group\"><button (click)=\"onClickHoldPayment()\" kendoButton [primary]=\"true\" [disabled]=\"((!gridData?.total>0) || !(enableButtonAccess))\">Hold Payment</button></div>\r\n                            <div class=\"inline-group form-group\"><button (click)=\"onClickReleasePayment()\" kendoButton [primary]=\"true\" [disabled]=\"((!gridData?.total>0) || !(enableButtonAccess))\">Release Payment</button></div>\r\n                            <div class=\"inline-group form-group\"><button (click)=\"onClickCancelPayment()\" kendoButton [primary]=\"true\" [disabled]=\"((!gridData?.total>0) || !(enableButtonAccess))\">Cancel Payment</button></div>\r\n                            <div class=\"inline-group vertical-divider hidden-xs hidden-sm\">\r\n                                <i class=\"k-icon k-i-more-vertical\"></i>\r\n                                <i class=\"k-icon k-i-more-vertical\"></i>\r\n                            </div>\r\n                            <div class=\"clearfix visible-sm-inline\"> </div>\r\n                            <div class=\"inline-group col-xs-6 col-md-2 float-none row \">\r\n                                <div class=\"form-group resetMarg\">\r\n                                    <div class=\"mask-text\">\r\n                                        <datepicker id=\"deliveryDate\" [(datepickerValue)]=\"searchModel.formattedDeliveryDate\" (onClear)=\"onClearDeliveryDate()\" (onChange)=\"onChangeDeliveryDate($event)\" [(ngModel)]=\"searchModel.deliveryDate\" ngDefaultControl class=\" cust-widget\" [isDisabled]=\"((!gridData?.total>0) || !enableButtonAccess)\"></datepicker>\r\n                                        <label class=\"control-label\"> Delivery Date </label>\r\n                                        <i class=\"bar\"></i>\r\n                                    </div>\r\n                                </div>\r\n                            </div>\r\n                            <div class=\"inline-group col-xs-6 col-md-2 float-none row form-group \">\r\n                                <button (click)=\"onClickUpdateDate()\" kendoButton [primary]=\"true\" [disabled]=\"((!gridData?.total>0) || (!searchModel.deliveryDate) || (!enableButtonAccess))\">Update Date</button>\r\n                            </div>\r\n                        </div>\r\n                    </section>\r\n                    <div class=\"clearfix\"> </div>\r\n                    <div class=\"row\">\r\n                        <div class=\"col-xs-12\">\r\n                            <gridviewcomplex *ngIf=\"gridData\" [data]=\"gridData\" [config]=\"config\" [columns]=\"GridModel\" [state]=\"state\" [selectAll]=\"true\" [(mySelection)]=\"mySelection\" (onMultiSelect)=\"onMultiselectContract($event)\" (resetFilter)=\"resetFilter()\" (dataStateChange)=\"dataStateChange($event)\" (onLinkClick)=\"onLinkClicked($event)\"></gridviewcomplex>\r\n                        </div>\r\n                    </div>\r\n                </div>\r\n            </div>\r\n        </split-area>\r\n    </split>\r\n</div>\r\n<kendo-dialog title={{flyOffTitle}} *ngIf=\"flyOffMode !=''\" (close)=\"closeSearch()\" class=\"cust-kendo-dialog edit-dialog lg-dialog\" [ngDraggable]=\"draggable\" [handle]=\"myHandle\">\r\n    <div class=\"dlg-draggable \" #myHandle>\r\n    </div>\r\n    <div class=\"cust-kendo-content minHeight\">\r\n        <contractgroupsearch *ngIf=\"flyOffMode =='contractgroupSearch'\" (ondblClickContractGroupRow)=\"ondblClickflyoff($event)\" [ContractGroup]=\"searchModel.contractGroupName\" (onselContractGroupRow)=\"onClickflyoff($event)\"></contractgroupsearch>\r\n        <payeesearch *ngIf=\"flyOffMode =='payee'\" (ondblClickPayeeRow)=\"ondblClickflyoff($event)\" [selectedPayee]=\"searchModel.payeeName\" (onselPayeeRow)=\"onClickflyoff($event)\"></payeesearch>\r\n    </div>\r\n    <div class=\"cust-kendo-dialog-buttons text-right\">\r\n        <button class=\"k-button k-primary\" (click)=\"onFlyOffOk()\">OK</button>\r\n        <button class=\"k-button\" (click)=\"closeSearch()\">Cancel</button>\r\n    </div>\r\n</kendo-dialog>\r\n<kendo-dialog title=\"Information / Warning\" *ngIf=\"commentWindowMode !=''\" (close)=\"closeSearch()\" class=\"cust-kendo-dialog edit-dialog\" [ngDraggable]=\"draggable\" [handle]=\"myHandle\">\r\n    <div class=\"dlg-draggable \" #myHandle>\r\n    </div>\r\n    <div class=\"cust-kendo-content\">\r\n        <div class=\"row\">\r\n            <div class=\"col-xs-12 form-group\" *ngIf=\"commentWindowMode =='CancelStmt'\">\r\n                <div class=\"alert  alert-info allow-wrap\">\r\n                    <strong>Note!</strong> Cancellation of these statements cannot be undone. Do you want to proceed?\r\n                </div>\r\n            </div>\r\n            <div class=\"col-xs-12\">\r\n                <div class=\"form-group\">\r\n                    <div class=\"mask-text\">\r\n                        <textarea rows=\"2\" id=\"comment\" [(ngModel)]=\"entity.comments\" name=\"comment\" inputfocus></textarea>\r\n                        <label class=\"control-label\">Comment <span class=\"k-required\">*</span></label>\r\n                        <i class=\"bar\"></i>\r\n                    </div>\r\n                </div>\r\n            </div>\r\n        </div>\r\n    </div>\r\n    <div class=\"cust-kendo-dialog-buttons text-right\">\r\n        <button class=\"k-button k-primary\" (click)=\"onClickSubmit()\" [disabled]=\"(!entity.comments)\">Submit</button>\r\n        <button class=\"k-button\" (click)=\"closeSearch()\">Cancel</button>\r\n    </div>\r\n</kendo-dialog>\r\n<kendo-dialog title=\"Delivery Manager Detail\" *ngIf=\"searchModel?.detail\" (close)=\"closeSearch()\" class=\"cust-kendo-dialog edit-dialog lg-dialog\" [ngDraggable]=\"draggable\" [handle]=\"myHandle\">\r\n    <div class=\"dlg-draggable \" #myHandle>\r\n    </div>\r\n    <div class=\"cust-kendo-content minHeight\">\r\n        <section class=\"top-result-ctrl\" #topResultDlgCtrl>\r\n            <div class=\"row\">\r\n                <div class=\"col-xs-6 col-md-3 view-panel\">\r\n                    <div class=\"form-group\">\r\n                        <strong class=\"vp-title\">Contract Number :</strong>\r\n                        <p class=\"vp-value\">{{searchModel?.obligationHeader}}</p>\r\n                    </div>\r\n                </div>\r\n            </div>\r\n        </section>\r\n        <div class=\"clearfix\"></div>\r\n        <div class=\"row\">\r\n            <div class=\"col-xs-12\">\r\n                <gridview *ngIf=\"customGridData\" [data]=\"customGridData\" [config]=\"customGridConfig\" [columns]=\"customGridModel\" [state]=\"customGridState\" (resetFilter)=\"resetFilterCustom()\" (dataStateChange)=\"dataStateChangeCustom($event)\" [(highlightedRow)]=\"customHighlightedRows\"></gridview>\r\n            </div>\r\n        </div>\r\n    </div>\r\n</kendo-dialog>\r\n<loader *ngIf=\"isLoading\"></loader>";

/***/ }),

/***/ 2221:
/***/ (function(module, exports) {

module.exports = "<div class=\"row\">\r\n    <div class=\"natural-source\" #naturalSource>\r\n        <div class=\"text-center center-block ns-all-controls\">\r\n            <div class=\"row\">\r\n                <div class=\"col-xs-12 col-sm-6 col-md-3 col-md-offset-2\">\r\n                    <div class=\"form-group\">\r\n                        <div class=\"mask-text data-clear-button\">\r\n                            <input type=\"text\" name=\"contractgroupSearch\" [(ngModel)]=\"entity.contractGroupSearch\" (ngModelChange)=\"onContractGroupSearchChange($event)\" inputfocus required />\r\n                            <label class=\"control-label\" for=\"contractgroup\"> Contract Group <span class=\"k-required\"> * </span> </label>\r\n                            <span class=\"k-icon k-clear-value k-i-close\" title=\"clear\" (click)=\"clearFlyOffSearch($event,'contractgroupSearch')\">\r\n                            </span>\r\n                            <span class=\"cust-side-btn\" (click)=\"openFlyoffSearch('contractgroupSearch')\" title=\"Flyoff Search\">\r\n                                <span class=\"k-icon k-i-find-and-replace\"></span>\r\n                            </span>\r\n                            <i class=\"bar\"></i>\r\n                        </div>\r\n                    </div>\r\n                </div>\r\n                <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                    <div class=\"form-group\">\r\n                        <div class=\"mask-text cust-text-focus\">\r\n                            <datepicker id=\"period\" [(datepickerValue)]=\"entity.periodEndDate\" (onClear)=\"onPeriodEndDateClear($event)\" (onChange)=\"onPeriodEndDateChange($event)\" [(ngModel)]=\"entity.periodEndDateFormatted\" ngDefaultControl name=\"period\" class=\" cust-widget\" required></datepicker>\r\n                            <label class=\"control-label\"> Period <span class=\"k-required\"> * </span> </label>\r\n                            <i class=\"bar\"></i>\r\n                        </div>\r\n                    </div>\r\n                </div>\r\n                <div class=\"col-xs-12 col-sm-6 col-md-3 \">\r\n                    <div class=\"form-group\">\r\n                        <div class=\"btn-txt-grp\">\r\n                            <button class=\"k-button k-primary ns-btn lt-control \" [disabled]=\"!entity.periodEndDate || !entity.contractGroupSearch\" (click)=\"onClickGetStatements()\">Get Statements</button>\r\n                            <button class=\"k-button ns-btn btn-srch-reset rt-control\" (click)=\"onClickReset()\">Reset</button>\r\n                        </div>\r\n                    </div>\r\n                </div>\r\n            </div>\r\n        </div>\r\n    </div>\r\n</div>\r\n<div class=\"split-widget\" [style.height.px]=\"splitHeight\">\r\n    <split direction=\"vertical\" [gutterSize]=\"spliterSepratorSize\" (dragEnd)=\"onDrag($event)\">\r\n        <split-area [size]=\"panSize\" #spliAreaHeight>\r\n            <div class=\"kendo-panel kendo-panel-default\" [class.disable-uppanel]=\"togglePanel.showPanelUpdate\">\r\n                <div class=\"kendo-panel-heading\">\r\n                    <b> Print E-Statements </b>\r\n                </div>\r\n                <div class=\"kendo-panel-body\">\r\n                    <section class=\"top-result-ctrl\" #topResultCtrl>\r\n                        <div class=\"inline-control form-group\">\r\n                            <div class=\"inline-group\"><button (click)=\"onClickApplyChanges()\" kendoButton [primary]=\"true\" [disabled]=\"!(entity.esdDocCount > 0 && (buttonPanelAccess.AllowEdit || buttonPanelAccess.AllowAdd))\">Apply Changes</button></div>\r\n                            <div class=\"inline-group\"><button (click)=\"onClickPrint()\" kendoButton [primary]=\"true\" [disabled]=\"!(GridResult?.length>0)\">Print</button></div>\r\n                        </div>\r\n                        <div class=\"row\" *ngIf=\"GridResult?.length>0\">\r\n                            <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                                <strong class=\"vp-title\">To Transmit Status : {{entity.transmitStatus}}</strong>\r\n                            </div>\r\n                        </div>\r\n                    </section>\r\n                    <div class=\"clearfix\"> </div>\r\n                    <div class=\"row\">\r\n                        <div class=\"col-xs-12\">\r\n                            <gridviewcomplex *ngIf=\"gridData\" [data]=\"gridData\" [config]=\"config\" [columns]=\"GridModel\" [state]=\"state\" [selectAll]=\"'true'\" [(mySelection)]=\"mySelection\" (onMultiSelect)=\"onMultiselectContract($event)\" (onselectAllChange)=\"onSelectAllChange($event)\" (resetFilter)=\"resetFilter()\" (dataStateChange)=\"dataStateChange($event)\"></gridviewcomplex>\r\n                        </div>\r\n                    </div>\r\n                </div>\r\n            </div>\r\n        </split-area>\r\n    </split>\r\n</div>\r\n<kendo-dialog title=\"Contract Group Search\" *ngIf=\"openFlyoff\" (close)=\"closeSearch()\" class=\"cust-kendo-dialog edit-dialog lg-dialog\" [ngDraggable]=\"draggable\" [handle]=\"myHandle\">\r\n    <div class=\"dlg-draggable \" #myHandle>\r\n    </div>\r\n    <contractgroupsearch (ondblClickContractGroupRow)=\"ondblClickFlyoffRow($event)\" [ContractGroup]=\"entity.contractGroupSearch\" (onselContractGroupRow)=\"onClickFlyoffRow($event)\"></contractgroupsearch>\r\n    <div class=\"cust-kendo-dialog-buttons text-right\">\r\n        <button class=\"k-button k-primary\" (click)=\"onFlyOffOk()\">OK</button>\r\n        <button class=\"k-button\" (click)=\"closeSearch()\">Cancel</button>\r\n    </div>\r\n</kendo-dialog>\r\n<loader *ngIf=\"isLoading\"></loader>";

/***/ }),

/***/ 2222:
/***/ (function(module, exports) {

module.exports = "<div class=\"row\">\r\n    <div class=\"natural-source\" #naturalSource>\r\n        <div class=\"center-block ns-all-controls\">\r\n            <div class=\"row\">\r\n                <div class=\"col-xs-12 col-sm-6 col-md-3 \">\r\n                    <div class=\"form-group\">\r\n                        <div class=\"mask-text\">\r\n                            <input type=\"text\" name=\"ContractGroup\" inputfocus [(ngModel)]=\"entity.contractGroup\" />\r\n                            <label class=\"control-label\" for=\"ContractGroup\"> Contract Group </label>\r\n                            <i class=\"bar\"></i>\r\n                        </div>\r\n                    </div>\r\n                </div>\r\n                <div class=\"col-xs-12 col-sm-6 col-md-3 col-lg-3\">\r\n                    <div class=\"col-xs-6\">\r\n                        <div class=\"form-group\">\r\n                            <div class=\"mask-text \">\r\n                                <autocompletelist [(AutodataSource)]=\"autoDataSource.period\" (onValueChange)=\"onPeriodTypeChange($event)\" [selectedValue]=\"entity.period\" [istoggle]=\"'true'\" class=\"cust-widget \"></autocompletelist>\r\n                                <label class=\"control-label\"> Period</label>\r\n                                <i class=\"bar\"></i>\r\n                            </div>\r\n                        </div>\r\n                    </div>\r\n                    <div class=\"col-xs-6\">\r\n                        <div class=\"form-group\">\r\n                            <div class=\"mask-text \">\r\n                                <autocompletelist [(AutodataSource)]=\"autoDataSource.status\" (onValueChange)=\"onStatusTypeChange($event)\" [selectedValue]=\"entity.status\" [istoggle]=\"'true'\" class=\"cust-widget \"></autocompletelist>\r\n                                <label class=\"control-label\"> Status</label>\r\n                                <i class=\"bar\"></i>\r\n                            </div>\r\n                        </div>\r\n                    </div>\r\n                </div>\r\n                <div class=\"col-xs-12 col-sm-6 col-md-2 col-lg-3\">\r\n                    <div class=\"form-group\">\r\n                        <div class=\"mask-text \">\r\n                            <input type=\"text\" name=\"Manager\" inputfocus [(ngModel)]=\"entity.manager\" />\r\n                            <label class=\"control-label form-inlin\"> Manager</label>\r\n                            <i class=\"bar\"></i>\r\n                        </div>\r\n                    </div>\r\n                </div>\r\n                <div class=\"col-xs-12 col-xs-offset-4 col-sm-6 col-sm-offset-0 col-md-3 col-lg-3\">\r\n                    <searchresetbuttonpanel (onSearchClick)=\"onClickSearch()\" (onResetClick)=\"onClickReset()\"></searchresetbuttonpanel>\r\n                </div>\r\n            </div>\r\n        </div>\r\n    </div>\r\n</div>\r\n<div class=\"split-widget\" [style.height.px]=\"splitHeight\">\r\n    <split direction=\"vertical\" [gutterSize]=\"spliterSepratorSize\" (dragEnd)=\"onDrag($event)\">\r\n        <split-area [size]=\"panSize\" #spliAreaHeight>\r\n            <div class=\"kendo-panel kendo-panel-default\" [class.disable-uppanel]=\"togglePanel.showPanelUpdate\">\r\n                <div class=\"kendo-panel-heading\">\r\n                    <b> Processing Queue </b>\r\n                </div>\r\n                <div class=\"kendo-panel-body\">\r\n                    <section class=\"top-result-ctrl\" #topResultCtrl>\r\n                        <div class=\"row\">\r\n                            <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                                <div class=\"form-group\">\r\n                                    <label>Batch Submission: </label>\r\n\r\n\r\n                                    <button (click)=\"onClickStartStop('ON')\" kendoButton [primary]=\"true\" [disabled]=\"((entity.onOffIndicator)|| !(enableButtonAccess))\">Start</button>\r\n                                    <button (click)=\"onClickStartStop('OFF')\" kendoButton [primary]=\"true\" [disabled]=\"((!entity.onOffIndicator)|| !(enableButtonAccess))\">Stop</button>\r\n                                </div>\r\n                            </div>\r\n                        </div>\r\n                    </section>\r\n                    <div class=\"clearfix\"> </div>\r\n                    <div class=\"row\">\r\n                        <div class=\"col-xs-12\">\r\n                            <gridview *ngIf=\"gridData\" [data]=\"gridData\" [config]=\"config\" [columns]=\"GridModel\" [state]=\"state\"\r\n                                      (onSelectrow)=\"onSelectGridRow($event)\" (ondblClickrow)=\"onSelectGridRow($event)\" (resetFilter)=\"resetFilter()\"\r\n                                      (dataStateChange)=\"dataStateChange($event)\" (onClickContextMenu)=\"onMenuItemClicked($event)\" [isContextMenu]=\"true\" [menuItems]=\"menuItems\"></gridview>\r\n                        </div>\r\n                    </div>\r\n                </div>\r\n            </div>\r\n        </split-area>\r\n    </split>\r\n</div>\r\n<kendo-dialog title=\"Move To Position\" *ngIf=\"openDailog\" (close)=\"closeDlg()\" class=\"cust-kendo-dialog edit-dialog\" [ngDraggable]=\"draggable\" [handle]=\"myHandle\">\r\n    <div class=\"dlg-draggable \" #myHandle>\r\n    </div>\r\n    <div class=\"cust-kendo-content\">\r\n        <div class=\"col-xs-12 col-md-6\">\r\n            <div class=\"form-group\">\r\n                <div class=\"mask-text focused cust-widget\">\r\n                    <kendo-numerictextbox [value]=\"entity.position\" [autoCorrect]=\"false\" [(ngModel)]=\"entity.position\" [format]=\"'#'\"></kendo-numerictextbox>\r\n                    <label class=\"control-label\">Enter New Processing Order</label>\r\n                    <i class=\"bar\"></i>\r\n                </div>\r\n            </div>\r\n        </div>\r\n    </div>\r\n    <div class=\"cust-kendo-dialog-buttons text-right\">\r\n        <button (click)=\"onClickAction('Move To Position')\" kendoButton [primary]=\"true\">Update Queue</button>\r\n    </div>\r\n</kendo-dialog>\r\n<loader *ngIf=\"isLoading\"></loader>";

/***/ }),

/***/ 2223:
/***/ (function(module, exports) {

module.exports = "<div class=\"row\">\r\n    <div class=\"natural-source\" #naturalSource>\r\n        <div class=\"center-block ns-all-controls\">\r\n            <div class=\"row\">\r\n                <div class=\"col-xs-12 col-sm-6 col-md-3 \">\r\n                    <div class=\"form-group\">\r\n                        <div class=\"mask-text data-clear-button\">\r\n                            <input type=\"text\" name=\"ContractGroup\" inputfocus [(ngModel)]=\"entity.contractGroup\" />\r\n                            <label class=\"control-label\" for=\"ContractGroup\"> Contract Group </label>\r\n                            <i class=\"bar\"></i>\r\n                        </div>\r\n                    </div>\r\n                </div>\r\n                <div class=\"col-xs-12 col-sm-6 col-md-3 col-lg-3\">\r\n                    <div class=\"col-xs-6\">\r\n                        <div class=\"form-group\">\r\n                            <div class=\"mask-text \">\r\n                                <autocompletelist [(AutodataSource)]=\"period\" (onValueChange)=\"onPeriodTypeChange($event)\" [selectedValue]=\"entity.period\" [istoggle]=\"'true'\" class=\"cust-widget \"></autocompletelist>\r\n                                <label class=\"control-label\"> Period</label>\r\n                                <i class=\"bar\"></i>\r\n                            </div>\r\n                        </div>\r\n                    </div>\r\n                    <div class=\"col-xs-6\">\r\n                        <div class=\"form-group\">\r\n                            <div class=\"mask-text \">\r\n                                <autocompletelist [(AutodataSource)]=\"status\" (onValueChange)=\"onStatusTypeChange($event)\" [selectedValue]=\"entity.status\" [istoggle]=\"'true'\" class=\"cust-widget \"></autocompletelist>\r\n                                <label class=\"control-label\"> Status</label>\r\n                                <i class=\"bar\"></i>\r\n                            </div>\r\n                        </div>\r\n                    </div>\r\n                </div>\r\n                <div class=\"col-xs-12 col-sm-6 col-md-2 col-lg-3\">\r\n                    <div class=\"form-group\">\r\n                        <div class=\"mask-text \">\r\n                            <input type=\"text\" name=\"Manager\" inputfocus [(ngModel)]=\"entity.manager\" />\r\n                            <label class=\"control-label\"> Manager</label>\r\n                            <i class=\"bar\"></i>\r\n                        </div>\r\n                    </div>\r\n                </div>\r\n                <div class=\"col-xs-12 col-xs-offset-4 col-sm-6 col-sm-offset-0 col-md-3 col-lg-3\">\r\n                    <searchresetbuttonpanel (onSearchClick)=\"onClickSearch()\" (onResetClick)=\"onClickReset()\"></searchresetbuttonpanel>\r\n                </div>\r\n            </div>\r\n        </div>\r\n    </div>\r\n</div>\r\n<div class=\"split-widget\" [style.height.px]=\"splitHeight\" *ngIf=\"gridData\">\r\n    <split direction=\"vertical\" [gutterSize]=\"spliterSepratorSize\" (dragEnd)=\"onDrag($event)\">\r\n        <split-area [size]=\"panSize\" #spliAreaHeight>\r\n            <div class=\"kendo-panel kendo-panel-default\" [class.disable-uppanel]=\"togglePanel.showPanelUpdate\">\r\n                <div class=\"kendo-panel-heading\">\r\n                    <b> Processing Queue History </b>\r\n                </div>\r\n                <div class=\"kendo-panel-body\">\r\n                    <div class=\"row\">\r\n                        <div class=\"col-xs-12\">\r\n                            <gridview *ngIf=\"gridData\" [data]=\"gridData\" [config]=\"config\" [columns]=\"GridModel\" [state]=\"state\" (onSelectrow)=\"onSelectGridRow($event)\" (ondblClickrow)=\"onSelectGridRow($event)\" (resetFilter)=\"resetFilter()\" (dataStateChange)=\"dataStateChange($event)\"></gridview>\r\n                        </div>\r\n                    </div>\r\n                </div>\r\n            </div>\r\n        </split-area>\r\n    </split>\r\n</div>\r\n<loader *ngIf=\"isLoading\"></loader>";

/***/ }),

/***/ 2224:
/***/ (function(module, exports) {

module.exports = "<div class=\"split-widget\" [style.height.px]=\"splitHeight\">\r\n    <split direction=\"vertical\" [gutterSize]=\"spliterSepratorSize\" (dragEnd)=\"onDrag($event)\" [disabled]=\"true\">\r\n        <split-area [size]=\"panSize\" #spliAreaHeight>\r\n            <div class=\"kendo-panel kendo-panel-default\" [class.disable-uppanel]=\"togglePanel.showPanelUpdate\">\r\n                <div class=\"kendo-panel-heading\" data-panel=\"data-panel\">\r\n                    <div class=\"row\">\r\n                        <div class=\"col-xs-4\"><b>Route Approval</b></div>\r\n                    </div>\r\n                </div>\r\n                <div class=\"kendo-panel-body \">\r\n                    <section class=\"top-result-ctrl\" #topResultCtrl>\r\n                        <div class=\"inline-control form-group\">\r\n                            <div class=\"inline-group\"><button (click)=\"onClickApprove()\" [disabled]=\"(GridResult == null || GridResult.length == 0 || mySelection.length == 0)\" kendoButton [primary]=\"true\">Approve</button></div>\r\n                            <div class=\"inline-group\">\r\n                                <button (click)=\"onClickReject()\" [disabled]=\"(GridResult == null || GridResult.length == 0 || mySelection.length == 0)\" kendoButton [primary]=\"true\">Reject</button>\r\n                            </div>\r\n                        </div>\r\n                    </section>\r\n                    <div class=\"clearfix\"></div>\r\n                    <div class=\"row\">\r\n                        <div class=\"col-xs-12\">\r\n                            <gridviewcomplex *ngIf=\"gridData || gridData?.total>0\" [data]=\"gridData\" [config]=\"config\" [columns]=\"GridModel\" [state]=\"state\" (onSelectrow)=\"onSelectGridRow($event)\" (resetFilter)=\"resetFilter()\" (dataStateChange)=\"dataStateChange($event)\" [selectAll]=\"'true'\" [(mySelection)]=\"mySelection\" (onMultiSelect)=\"onMultiselect($event)\" (onLinkClick)=\"onLinkItemClicked($event)\"></gridviewcomplex>\r\n                        </div>\r\n                    </div>\r\n                </div>\r\n            </div>\r\n        </split-area>\r\n    </split>\r\n</div>\r\n<kendo-dialog title=\"Reject Reason\" *ngIf=\"openRejectPanel\" (close)=\"closeSearch()\" class=\"cust-kendo-dialog edit-dialog\" [ngDraggable]=\"draggable\" [handle]=\"myHandle\">\r\n    <div class=\"dlg-draggable \" #myHandle>\r\n    </div>\r\n    <div class=\"cust-kendo-content\">\r\n        <div class=\"row\">\r\n            <div class=\"col-xs-12\">\r\n                <div class=\"form-group\">\r\n                    <div class=\"mask-text\">\r\n                        <autocompletelist [(AutodataSource)]=\"reasonList\" [(selectedValue)]=\"entity.selectedReason\" (onValueChange)=\"onReasonTypeDataChange($event)\" [istoggle]=\"'true'\" [AutoReset]=\"'true'\" class=\"cust-widget\" required></autocompletelist>\r\n                        <label class=\"control-label\">Reason <span class=\"k-required\">*</span></label>\r\n                        <i class=\"bar\"></i>\r\n                    </div>\r\n                </div>\r\n            </div>\r\n            <div class=\"col-xs-12\">\r\n                <div class=\"form-group\">\r\n                    <div class=\"mask-text\">\r\n                        <textarea rows=\"2\" id=\"RejectComment\" [(ngModel)]=\"entity.rejectComments\" name=\"rejectComments\" maxlength=\"255\" inputfocus></textarea>\r\n                        <label class=\"control-label\">Comments <span class=\"k-required\">*</span></label>\r\n                        <i class=\"bar\"></i>\r\n                    </div>\r\n                </div>\r\n            </div>\r\n        </div>\r\n    </div>\r\n    <div class=\"cust-kendo-dialog-buttons text-right\">\r\n        <button class=\"k-button k-primary\" (click)=\"onClickRejectOk()\" [disabled]=\"!entity.rejectComments ||!entity.selectedReason\">OK</button>\r\n        <button class=\"k-button\" (click)=\"closeSearch()\">Cancel</button>\r\n    </div>\r\n</kendo-dialog>\r\n<kendo-dialog title=\"Ultimates Override Reason\" *ngIf=\"openApprovePanel\" (close)=\"closeSearch()\" class=\"cust-kendo-dialog edit-dialog\" [ngDraggable]=\"draggable\" [handle]=\"myHandle\">\r\n    <div class=\"dlg-draggable \" #myHandle>\r\n    </div>\r\n    <div class=\"cust-kendo-content\">\r\n        <div class=\"row\">\r\n            <div class=\"col-xs-12\">\r\n                <div class=\"form-group\">\r\n                    <div class=\"mask-text\">\r\n                        <autocompletelist [(AutodataSource)]=\"reasonList\" [(selectedValue)]=\"entity.selectedReason\" (onValueChange)=\"onReasonTypeDataChange($event)\" [istoggle]=\"'true'\" [AutoReset]=\"'true'\" class=\"cust-widget\" required></autocompletelist>\r\n                        <label class=\"control-label\">Reason <span class=\"k-required\">*</span></label>\r\n                        <i class=\"bar\"></i>\r\n                    </div>\r\n                </div>\r\n            </div>\r\n            <div class=\"col-xs-12\">\r\n                <div class=\"form-group\">\r\n                    <div class=\"mask-text\">\r\n                        <textarea rows=\"2\" id=\"approveComment\" [(ngModel)]=\"entity.approveComments\" name=\"approveComment\" maxlength=\"255\" inputfocus></textarea>\r\n                        <label class=\"control-label\">Comments <span class=\"k-required\">*</span></label>\r\n                        <i class=\"bar\"></i>\r\n                    </div>\r\n                </div>\r\n            </div>\r\n        </div>\r\n    </div>\r\n    <div class=\"cust-kendo-dialog-buttons text-right\">\r\n        <button class=\"k-button k-primary\" (click)=\"onClickApproveOk()\" [disabled]=\"!entity.approveComments ||!entity.selectedReason \">OK</button>\r\n        <button class=\"k-button\" (click)=\"closeSearch()\">Cancel</button>\r\n    </div>\r\n</kendo-dialog>\r\n<kendo-dialog title=\" Comments Summary\" *ngIf=\"openCommentsPanel\" (close)=\"closeSearch()\" class=\"cust-kendo-dialog edit-dialog lg-dialog\" [ngDraggable]=\"draggable\" [handle]=\"myHandle\">\r\n    <div class=\"dlg-draggable \" #myHandle>\r\n    </div>\r\n    <div class=\"cust-kendo-content minHeight\">\r\n        <section class=\"top-result-ctrl\" #topResultDlgCtrl></section>\r\n        <div class=\"clearfix\"></div>\r\n        <div class=\"row\">\r\n            <div class=\"col-xs-12\">\r\n                <gridview *ngIf=\"customGridData\" [data]=\"customGridData\" [config]=\"customGridConfig\" [columns]=\"CustomGridModel\" [state]=\"state\"></gridview>\r\n            </div>\r\n        </div>\r\n    </div>\r\n</kendo-dialog>\r\n<kendo-dialog title=\"Statement Packages for multiple Payees\" *ngIf=\"openMultiplePayees\" (close)=\"closeSearch()\" class=\"cust-kendo-dialog edit-dialog lg-dialog\" [ngDraggable]=\"draggable\" [handle]=\"myHandle\">\r\n    <div class=\"dlg-draggable \" #myHandle>\r\n    </div>\r\n    <div class=\"cust-kendo-content minHeight\">\r\n        <div class=\"row\"> {{participantName}}</div>\r\n        <div class=\"row\">\r\n            <div class=\"col-xs-12\">\r\n                <gridviewcomplex *ngIf=\"payeeGridData\" [data]=\"payeeGridData\" [config]=\"payeeGridConfig\" [columns]=\"payeeGridModel\" [state]=\"state\" (onLinkClick)=\"onFileClicked($event)\"></gridviewcomplex>\r\n            </div>\r\n        </div>\r\n    </div>\r\n</kendo-dialog>\r\n\r\n<loader *ngIf=\"isLoading\"></loader>\r\n";

/***/ })

});
//# sourceMappingURL=3-chunk.226ccd21969049d246d7.js.map