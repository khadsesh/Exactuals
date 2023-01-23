webpackJsonp([5],{

/***/ 1727:
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "a", function() { return SetupPictureAnalysisComponent; });
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_0__angular_component__ = __webpack_require__(49);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_1__common_base_component__ = __webpack_require__(17);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_2__config_global_settings__ = __webpack_require__(25);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_3_ng2_toastr_ng2_toastr__ = __webpack_require__(11);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_3_ng2_toastr_ng2_toastr___default = __webpack_require__.n(__WEBPACK_IMPORTED_MODULE_3_ng2_toastr_ng2_toastr__);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_4__providers_providers_component__ = __webpack_require__(7);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_5__kendo_component__ = __webpack_require__(66);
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






var SetupPictureAnalysisComponent = (function (_super) {
    __extends(SetupPictureAnalysisComponent, _super);
    function SetupPictureAnalysisComponent(_router, aservice, _message, toastr, vcr, toastrOptions, globalSettings, zone) {
        var _this = _super.call(this, _router, aservice, _message, toastr, vcr, toastrOptions, null) || this;
        _this._router = _router;
        _this.aservice = aservice;
        _this._message = _message;
        _this.toastr = toastr;
        _this.vcr = vcr;
        _this.toastrOptions = toastrOptions;
        _this.globalSettings = globalSettings;
        _this.zone = zone;
        return _this;
    }
    SetupPictureAnalysisComponent.prototype.ngOnInit = function () {
    };
    SetupPictureAnalysisComponent.prototype.onPictureAnalysisOptionChange = function (value, mode) {
        if (value) {
            localStorage.setItem("setupPictureAnalysis", JSON.stringify({
                "mode": mode
            }));
            this.globalSettings.currentScreen.routelink = value;
            this.navigateToParentChildPage(this.globalSettings, this.zone);
        }
    };
    return SetupPictureAnalysisComponent;
}(__WEBPACK_IMPORTED_MODULE_1__common_base_component__["a" /* BaseComponent */]));
__decorate([
    __webpack_require__.i(__WEBPACK_IMPORTED_MODULE_0__angular_component__["i" /* Input */])('selectedMenuValue'),
    __metadata("design:type", Object)
], SetupPictureAnalysisComponent.prototype, "selectedMenuValue", void 0);
SetupPictureAnalysisComponent = __decorate([
    __webpack_require__.i(__WEBPACK_IMPORTED_MODULE_0__angular_component__["k" /* Component */])({
        selector: 'setup-pictureanalysis',
        template: __webpack_require__(1729),
        host: { '(window:resize)': 'onWindowResize($event)' }
    }),
    __metadata("design:paramtypes", [typeof (_a = typeof __WEBPACK_IMPORTED_MODULE_0__angular_component__["l" /* Router */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_0__angular_component__["l" /* Router */]) === "function" && _a || Object, typeof (_b = typeof __WEBPACK_IMPORTED_MODULE_4__providers_providers_component__["a" /* AuthenticationService */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_4__providers_providers_component__["a" /* AuthenticationService */]) === "function" && _b || Object, typeof (_c = typeof __WEBPACK_IMPORTED_MODULE_5__kendo_component__["j" /* DialogService */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_5__kendo_component__["j" /* DialogService */]) === "function" && _c || Object, typeof (_d = typeof __WEBPACK_IMPORTED_MODULE_3_ng2_toastr_ng2_toastr__["ToastsManager"] !== "undefined" && __WEBPACK_IMPORTED_MODULE_3_ng2_toastr_ng2_toastr__["ToastsManager"]) === "function" && _d || Object, typeof (_e = typeof __WEBPACK_IMPORTED_MODULE_0__angular_component__["m" /* ViewContainerRef */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_0__angular_component__["m" /* ViewContainerRef */]) === "function" && _e || Object, typeof (_f = typeof __WEBPACK_IMPORTED_MODULE_3_ng2_toastr_ng2_toastr__["ToastOptions"] !== "undefined" && __WEBPACK_IMPORTED_MODULE_3_ng2_toastr_ng2_toastr__["ToastOptions"]) === "function" && _f || Object, typeof (_g = typeof __WEBPACK_IMPORTED_MODULE_2__config_global_settings__["a" /* GlobalSettings */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_2__config_global_settings__["a" /* GlobalSettings */]) === "function" && _g || Object, typeof (_h = typeof __WEBPACK_IMPORTED_MODULE_0__angular_component__["o" /* NgZone */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_0__angular_component__["o" /* NgZone */]) === "function" && _h || Object])
], SetupPictureAnalysisComponent);

var _a, _b, _c, _d, _e, _f, _g, _h;


/***/ }),

/***/ 1728:
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "a", function() { return SetupPictureAnalysisModule; });
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_0__angular_component__ = __webpack_require__(49);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_1__setuppictureanalysis_component__ = __webpack_require__(1727);
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};


var SetupPictureAnalysisModule = (function () {
    function SetupPictureAnalysisModule() {
    }
    return SetupPictureAnalysisModule;
}());
SetupPictureAnalysisModule = __decorate([
    __webpack_require__.i(__WEBPACK_IMPORTED_MODULE_0__angular_component__["a" /* NgModule */])({
        declarations: [__WEBPACK_IMPORTED_MODULE_1__setuppictureanalysis_component__["a" /* SetupPictureAnalysisComponent */]],
        imports: [__WEBPACK_IMPORTED_MODULE_0__angular_component__["b" /* FormsModule */]],
        exports: [__WEBPACK_IMPORTED_MODULE_1__setuppictureanalysis_component__["a" /* SetupPictureAnalysisComponent */]]
    })
], SetupPictureAnalysisModule);



/***/ }),

/***/ 1729:
/***/ (function(module, exports) {

module.exports = "<div class=\"row\">\r\n    <div class=\"natural-source\" >\r\n        <div class=\"center-block ns-all-controls\">\r\n            <div class=\"view-panel\">\r\n                <div class=\"row\">\r\n                    <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                        <div class=\"form-group\">\r\n                            <label class=\"control control-radio radio-inline\">\r\n                                Schedule 1A\r\n                                <input type=\"radio\" name=\"pictureAnalysisOption\" [value]=\"'/participation/setup-picture-analysis-schedule1A'\" [(ngModel)]=\"selectedMenuValue\" (change)=\"onPictureAnalysisOptionChange('/participation/setup-picture-analysis-schedule1A','Schedule 1A')\">\r\n                                <div class=\"control-indicator\"></div>\r\n                            </label>\r\n                        </div>\r\n                    </div>\r\n                    <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                        <div class=\"form-group\">\r\n                            <label class=\"control control-radio radio-inline\">\r\n                                Schedule 1B\r\n                                <input type=\"radio\" name=\"pictureAnalysisOption\" [value]=\"'/participation/setup-picture-analysis-schedule1B'\" [(ngModel)]=\"selectedMenuValue\" (change)=\"onPictureAnalysisOptionChange('/participation/setup-picture-analysis-schedule1B','Schedule 1B')\">\r\n                                <div class=\"control-indicator\"></div>\r\n                            </label>\r\n                        </div>\r\n                    </div>\r\n                    <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                        <div class=\"form-group\">\r\n                            <label class=\"control control-radio radio-inline\">\r\n                                Schedule 1\r\n                                <input type=\"radio\" name=\"pictureAnalysisOption\" [value]=\"'/participation/setup-picture-analysis-schedule1'\" [(ngModel)]=\"selectedMenuValue\" (change)=\"onPictureAnalysisOptionChange('/participation/setup-picture-analysis-schedule1','Schedule 1')\">\r\n                                <div class=\"control-indicator\"></div>\r\n                            </label>\r\n                        </div>\r\n                    </div>\r\n                    <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                        <div class=\"form-group\">\r\n                            <label class=\"control control-radio radio-inline\">\r\n                                Profitability Analysis\r\n                                <input type=\"radio\" name=\"pictureAnalysisOption\" [value]=\"'/participation/setup-picture-analysis-prof-analysis'\" [(ngModel)]=\"selectedMenuValue\" (change)=\"onPictureAnalysisOptionChange('/participation/setup-picture-analysis-prof-analysis','Profitability Analysis')\">\r\n                                <div class=\"control-indicator\"></div>\r\n                            </label>\r\n                        </div>\r\n                    </div>\r\n                </div>\r\n            </div>\r\n        </div>\r\n    </div>\r\n</div>\r\n";

/***/ }),

/***/ 1737:
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
Object.defineProperty(__webpack_exports__, "__esModule", { value: true });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "SetupPictureAnalysisScheduleModule", function() { return SetupPictureAnalysisScheduleModule; });
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_0__angular_component__ = __webpack_require__(49);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_1__kendo_component__ = __webpack_require__(66);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_2__common_loader_module__ = __webpack_require__(253);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_3__common_pariscommon_Module__ = __webpack_require__(422);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_4__directives_parisdirective_module__ = __webpack_require__(423);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_5__setuppictureanalysisschedule_component__ = __webpack_require__(1926);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_6__setuppictureanalysis_module__ = __webpack_require__(1728);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_7__setuppictureanalysislabelcode_component__ = __webpack_require__(1921);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_8__setuppictureanalysischannels_component__ = __webpack_require__(1918);
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};









var SetupPictureAnalysisScheduleModule = (function () {
    function SetupPictureAnalysisScheduleModule() {
    }
    return SetupPictureAnalysisScheduleModule;
}());
SetupPictureAnalysisScheduleModule = __decorate([
    __webpack_require__.i(__WEBPACK_IMPORTED_MODULE_0__angular_component__["a" /* NgModule */])({
        declarations: [__WEBPACK_IMPORTED_MODULE_5__setuppictureanalysisschedule_component__["a" /* SetupPictureAnalysisScheduleComponent */], __WEBPACK_IMPORTED_MODULE_7__setuppictureanalysislabelcode_component__["a" /* SetupPictureAnalysisLabelCode */], __WEBPACK_IMPORTED_MODULE_8__setuppictureanalysischannels_component__["a" /* SetupPictureAnalysisChannels */]],
        imports: [
            __WEBPACK_IMPORTED_MODULE_0__angular_component__["b" /* FormsModule */], __WEBPACK_IMPORTED_MODULE_0__angular_component__["c" /* CommonModule */], __WEBPACK_IMPORTED_MODULE_0__angular_component__["d" /* AngularSplitModule */], __WEBPACK_IMPORTED_MODULE_0__angular_component__["e" /* AngularDraggableModule */],
            __WEBPACK_IMPORTED_MODULE_1__kendo_component__["a" /* InputsModule */], __WEBPACK_IMPORTED_MODULE_1__kendo_component__["b" /* ButtonsModule */], __WEBPACK_IMPORTED_MODULE_1__kendo_component__["d" /* DatePickerModule */], __WEBPACK_IMPORTED_MODULE_1__kendo_component__["c" /* DialogModule */], __WEBPACK_IMPORTED_MODULE_1__kendo_component__["e" /* ExcelModule */], __WEBPACK_IMPORTED_MODULE_1__kendo_component__["f" /* GridModule */], __WEBPACK_IMPORTED_MODULE_1__kendo_component__["g" /* AutoCompleteModule */], __WEBPACK_IMPORTED_MODULE_1__kendo_component__["h" /* PDFExportModule */],
            __WEBPACK_IMPORTED_MODULE_3__common_pariscommon_Module__["a" /* ParisCommonModule */], __WEBPACK_IMPORTED_MODULE_4__directives_parisdirective_module__["a" /* ParisDirectiveModule */], __WEBPACK_IMPORTED_MODULE_2__common_loader_module__["a" /* LoaderModule */], __WEBPACK_IMPORTED_MODULE_6__setuppictureanalysis_module__["a" /* SetupPictureAnalysisModule */],
            __WEBPACK_IMPORTED_MODULE_0__angular_component__["f" /* RouterModule */].forChild([{ path: '', component: __WEBPACK_IMPORTED_MODULE_5__setuppictureanalysisschedule_component__["a" /* SetupPictureAnalysisScheduleComponent */] }])
        ],
        exports: [__WEBPACK_IMPORTED_MODULE_5__setuppictureanalysisschedule_component__["a" /* SetupPictureAnalysisScheduleComponent */], __WEBPACK_IMPORTED_MODULE_7__setuppictureanalysislabelcode_component__["a" /* SetupPictureAnalysisLabelCode */], __WEBPACK_IMPORTED_MODULE_8__setuppictureanalysischannels_component__["a" /* SetupPictureAnalysisChannels */]]
    })
], SetupPictureAnalysisScheduleModule);



/***/ }),

/***/ 1918:
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "a", function() { return SetupPictureAnalysisChannels; });
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_0__angular_component__ = __webpack_require__(49);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_1__common_base_component__ = __webpack_require__(17);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_2__providers_providers_component__ = __webpack_require__(7);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_3__progress_kendo_angular_dialog__ = __webpack_require__(21);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_4_ng2_toastr_ng2_toastr__ = __webpack_require__(11);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_4_ng2_toastr_ng2_toastr___default = __webpack_require__.n(__WEBPACK_IMPORTED_MODULE_4_ng2_toastr_ng2_toastr__);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_5_rxjs_observable_forkJoin__ = __webpack_require__(118);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_5_rxjs_observable_forkJoin___default = __webpack_require__.n(__WEBPACK_IMPORTED_MODULE_5_rxjs_observable_forkJoin__);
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







var SetupPictureAnalysisChannels = (function (_super) {
    __extends(SetupPictureAnalysisChannels, _super);
    function SetupPictureAnalysisChannels(_router, aservice, _message, toastr, vcr, toastrOptions, service, zone) {
        var _this = _super.call(this, _router, aservice, _message, toastr, vcr, toastrOptions, null) || this;
        _this._router = _router;
        _this.aservice = aservice;
        _this._message = _message;
        _this.toastr = toastr;
        _this.vcr = vcr;
        _this.toastrOptions = toastrOptions;
        _this.service = service;
        _this.zone = zone;
        _this.onSaveSuccess = new __WEBPACK_IMPORTED_MODULE_0__angular_component__["h" /* EventEmitter */]();
        _this.onclickCancel = new __WEBPACK_IMPORTED_MODULE_0__angular_component__["h" /* EventEmitter */]();
        _this.controllerName = 'SetupPictureAnalysisSchedule';
        _this.entity = new Entity();
        _this.isLoading = true;
        return _this;
    }
    SetupPictureAnalysisChannels.prototype.ngOnInit = function () {
        this.setEntity();
        this.getAssignUnassignRecord();
    };
    SetupPictureAnalysisChannels.prototype.setEntity = function () {
        this.entity.rptCode = this.rptCode;
        this.entity.rowNumber = this.rowNumber;
    };
    SetupPictureAnalysisChannels.prototype.getAssignUnassignRecord = function () {
        var _this = this;
        this.isLoading = true;
        this.assignedChannels = new Array();
        this.unassignedChannels = new Array();
        this.initialMappedChannels = null;
        __webpack_require__.i(__WEBPACK_IMPORTED_MODULE_5_rxjs_observable_forkJoin__["forkJoin"])([this.service.SearchData({ rptCode: this.rptCode, rowNumber: this.rowNumber, mode: "Channel", assignInd: 'U' }, this.controllerName),
            this.service.SearchData({ rptCode: this.rptCode, rowNumber: this.rowNumber, mode: "Channel", assignInd: 'A' }, this.controllerName)]).subscribe(function (results) {
            if (results[0].json().message.status) {
                results[0].json().entityList.forEach(function (d) {
                    _this.unassignedChannels.push({ itemData: d.distChannelDesc, itemValue: d.distChannelId });
                });
            }
            else
                _this.showMessage(results[0].json().message.lastUserMessage, __WEBPACK_IMPORTED_MODULE_6__common_constants__["a" /* UserMessages */].showMessageTitle, results[0].json().message.userMessages);
            if (results[1].json().message.status) {
                results[1].json().entityList.forEach(function (d) {
                    _this.assignedChannels.push({ itemData: d.distChannelDesc, itemValue: d.distChannelId });
                    _this.unassignedChannels.push({ itemData: d.distChannelDesc, itemValue: d.distChannelId });
                });
                _this.initialMappedChannels = _this.assignedChannels.slice();
            }
            else
                _this.showMessage(results[1].json().message.lastUserMessage, __WEBPACK_IMPORTED_MODULE_6__common_constants__["a" /* UserMessages */].showMessageTitle, results[1].json().message.userMessages);
            _this.isLoading = false;
        }, function (errData) { _this.isLoading = false; });
    };
    SetupPictureAnalysisChannels.prototype.onClickSave = function () {
        var _this = this;
        this.isLoading = true;
        this.disableSaveButton = true;
        this.entity.assignRemoveEntity = [];
        this.differenceWith(this.initialMappedChannels, this.assignedChannels, "itemValue").forEach(function (d) { _this.entity.assignRemoveEntity.push({ status: "U", distId: d.itemValue }); });
        this.differenceWith(this.assignedChannels, this.initialMappedChannels, "itemValue").forEach(function (d) { _this.entity.assignRemoveEntity.push({ status: "A", distId: d.itemValue }); });
        this.entity.mode = "Channel";
        this.service.PostData(this.entity, this.controllerName, "AssignUnassign").subscribe(function (result) {
            _this.disableSaveButton = false;
            _this.message = result.json();
            _this.isLoading = false;
            if (_this.message.status) {
                _this.onSaveSuccess.emit(_this.message);
            }
            else
                _this.showMessage(_this.message.lastUserMessage, __WEBPACK_IMPORTED_MODULE_6__common_constants__["a" /* UserMessages */].showMessageTitle, _this.message.userMessages);
        }, function (errData) {
            _this.disableSaveButton = false;
            _this.isLoading = false;
        });
    };
    SetupPictureAnalysisChannels.prototype.closeChild = function () {
        this.onclickCancel.emit();
    };
    return SetupPictureAnalysisChannels;
}(__WEBPACK_IMPORTED_MODULE_1__common_base_component__["a" /* BaseComponent */]));
__decorate([
    __webpack_require__.i(__WEBPACK_IMPORTED_MODULE_0__angular_component__["i" /* Input */])('rptCode'),
    __metadata("design:type", Object)
], SetupPictureAnalysisChannels.prototype, "rptCode", void 0);
__decorate([
    __webpack_require__.i(__WEBPACK_IMPORTED_MODULE_0__angular_component__["i" /* Input */])('rowNumber'),
    __metadata("design:type", Object)
], SetupPictureAnalysisChannels.prototype, "rowNumber", void 0);
__decorate([
    __webpack_require__.i(__WEBPACK_IMPORTED_MODULE_0__angular_component__["j" /* Output */])('onSaveSuccess'),
    __metadata("design:type", Object)
], SetupPictureAnalysisChannels.prototype, "onSaveSuccess", void 0);
__decorate([
    __webpack_require__.i(__WEBPACK_IMPORTED_MODULE_0__angular_component__["j" /* Output */])("onclickCancel"),
    __metadata("design:type", Object)
], SetupPictureAnalysisChannels.prototype, "onclickCancel", void 0);
SetupPictureAnalysisChannels = __decorate([
    __webpack_require__.i(__WEBPACK_IMPORTED_MODULE_0__angular_component__["k" /* Component */])({
        selector: 'setuppictureanalysischannels',
        template: __webpack_require__(2277),
        host: { '(window:resize)': 'onWindowResize($event)' }
    }),
    __metadata("design:paramtypes", [typeof (_a = typeof __WEBPACK_IMPORTED_MODULE_0__angular_component__["l" /* Router */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_0__angular_component__["l" /* Router */]) === "function" && _a || Object, typeof (_b = typeof __WEBPACK_IMPORTED_MODULE_2__providers_providers_component__["a" /* AuthenticationService */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_2__providers_providers_component__["a" /* AuthenticationService */]) === "function" && _b || Object, typeof (_c = typeof __WEBPACK_IMPORTED_MODULE_3__progress_kendo_angular_dialog__["d" /* DialogService */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_3__progress_kendo_angular_dialog__["d" /* DialogService */]) === "function" && _c || Object, typeof (_d = typeof __WEBPACK_IMPORTED_MODULE_4_ng2_toastr_ng2_toastr__["ToastsManager"] !== "undefined" && __WEBPACK_IMPORTED_MODULE_4_ng2_toastr_ng2_toastr__["ToastsManager"]) === "function" && _d || Object, typeof (_e = typeof __WEBPACK_IMPORTED_MODULE_0__angular_component__["m" /* ViewContainerRef */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_0__angular_component__["m" /* ViewContainerRef */]) === "function" && _e || Object, typeof (_f = typeof __WEBPACK_IMPORTED_MODULE_4_ng2_toastr_ng2_toastr__["ToastOptions"] !== "undefined" && __WEBPACK_IMPORTED_MODULE_4_ng2_toastr_ng2_toastr__["ToastOptions"]) === "function" && _f || Object, typeof (_g = typeof __WEBPACK_IMPORTED_MODULE_2__providers_providers_component__["b" /* ParisDBService */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_2__providers_providers_component__["b" /* ParisDBService */]) === "function" && _g || Object, typeof (_h = typeof __WEBPACK_IMPORTED_MODULE_0__angular_component__["o" /* NgZone */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_0__angular_component__["o" /* NgZone */]) === "function" && _h || Object])
], SetupPictureAnalysisChannels);

var Entity = (function () {
    function Entity() {
        this.assignRemoveEntity = [];
    }
    return Entity;
}());
var _a, _b, _c, _d, _e, _f, _g, _h;


/***/ }),

/***/ 1921:
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "a", function() { return SetupPictureAnalysisLabelCode; });
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_0__angular_component__ = __webpack_require__(49);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_1__common_base_component__ = __webpack_require__(17);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_2__providers_providers_component__ = __webpack_require__(7);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_3__progress_kendo_angular_dialog__ = __webpack_require__(21);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_4_ng2_toastr_ng2_toastr__ = __webpack_require__(11);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_4_ng2_toastr_ng2_toastr___default = __webpack_require__.n(__WEBPACK_IMPORTED_MODULE_4_ng2_toastr_ng2_toastr__);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_5_rxjs_observable_forkJoin__ = __webpack_require__(118);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_5_rxjs_observable_forkJoin___default = __webpack_require__.n(__WEBPACK_IMPORTED_MODULE_5_rxjs_observable_forkJoin__);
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







var SetupPictureAnalysisLabelCode = (function (_super) {
    __extends(SetupPictureAnalysisLabelCode, _super);
    function SetupPictureAnalysisLabelCode(_router, aservice, _message, toastr, vcr, toastrOptions, service, zone) {
        var _this = _super.call(this, _router, aservice, _message, toastr, vcr, toastrOptions, null) || this;
        _this._router = _router;
        _this.aservice = aservice;
        _this._message = _message;
        _this.toastr = toastr;
        _this.vcr = vcr;
        _this.toastrOptions = toastrOptions;
        _this.service = service;
        _this.zone = zone;
        _this.onSaveSuccess = new __WEBPACK_IMPORTED_MODULE_0__angular_component__["h" /* EventEmitter */]();
        _this.onclickCancel = new __WEBPACK_IMPORTED_MODULE_0__angular_component__["h" /* EventEmitter */]();
        _this.controllerName = 'SetupPictureAnalysisSchedule';
        _this.entity = new Entity();
        _this.isLoading = true;
        return _this;
    }
    SetupPictureAnalysisLabelCode.prototype.ngOnInit = function () {
        this.setEntity();
        this.getAssignUnassignRecord();
    };
    SetupPictureAnalysisLabelCode.prototype.setEntity = function () {
        this.entity.rptCode = this.rptCode;
        this.entity.rowNumber = this.rowNumber;
    };
    SetupPictureAnalysisLabelCode.prototype.getAssignUnassignRecord = function () {
        var _this = this;
        this.isLoading = true;
        this.assignedLabelCode = new Array();
        this.unassignedLabelCode = new Array();
        this.initialMappedLabelCode = null;
        __webpack_require__.i(__WEBPACK_IMPORTED_MODULE_5_rxjs_observable_forkJoin__["forkJoin"])([this.service.SearchData({ rptCode: this.rptCode, rowNumber: this.rowNumber, mode: "LabelCode", assignInd: 'U' }, this.controllerName),
            this.service.SearchData({ rptCode: this.rptCode, rowNumber: this.rowNumber, mode: "LabelCode", assignInd: 'A' }, this.controllerName)]).subscribe(function (results) {
            if (results[0].json().message.status) {
                results[0].json().entityList.forEach(function (d) {
                    _this.unassignedLabelCode.push({ itemData: d.labelDescription, itemValue: d.labelCode });
                });
            }
            else
                _this.showMessage(results[0].json().message.lastUserMessage, __WEBPACK_IMPORTED_MODULE_6__common_constants__["a" /* UserMessages */].showMessageTitle, results[0].json().message.userMessages);
            if (results[1].json().message.status) {
                results[1].json().entityList.forEach(function (d) {
                    _this.assignedLabelCode.push({ itemData: d.labelDescription, itemValue: d.labelCode });
                    _this.unassignedLabelCode.push({ itemData: d.labelDescription, itemValue: d.labelCode });
                });
                _this.initialMappedLabelCode = _this.assignedLabelCode.slice();
            }
            else
                _this.showMessage(results[1].json().message.lastUserMessage, __WEBPACK_IMPORTED_MODULE_6__common_constants__["a" /* UserMessages */].showMessageTitle, results[1].json().message.userMessages);
            _this.isLoading = false;
        }, function (errData) { _this.isLoading = false; });
    };
    SetupPictureAnalysisLabelCode.prototype.onClickSave = function () {
        var _this = this;
        this.isLoading = true;
        this.disableSaveButton = true;
        this.entity.assignRemoveEntity = [];
        this.differenceWith(this.initialMappedLabelCode, this.assignedLabelCode, "itemValue").forEach(function (d) { _this.entity.assignRemoveEntity.push({ status: "U", lblCode: d.itemValue }); });
        this.differenceWith(this.assignedLabelCode, this.initialMappedLabelCode, "itemValue").forEach(function (d) { _this.entity.assignRemoveEntity.push({ status: "A", lblCode: d.itemValue }); });
        this.entity.mode = "LabelCode";
        this.service.PostData(this.entity, this.controllerName, "AssignUnassign").subscribe(function (result) {
            _this.disableSaveButton = false;
            _this.message = result.json();
            _this.isLoading = false;
            if (_this.message.status) {
                _this.onSaveSuccess.emit(_this.message);
            }
            else
                _this.showMessage(_this.message.lastUserMessage, __WEBPACK_IMPORTED_MODULE_6__common_constants__["a" /* UserMessages */].showMessageTitle, _this.message.userMessages);
        }, function (errData) {
            _this.disableSaveButton = false;
            _this.isLoading = false;
        });
    };
    SetupPictureAnalysisLabelCode.prototype.closeChild = function () {
        this.onclickCancel.emit();
    };
    return SetupPictureAnalysisLabelCode;
}(__WEBPACK_IMPORTED_MODULE_1__common_base_component__["a" /* BaseComponent */]));
__decorate([
    __webpack_require__.i(__WEBPACK_IMPORTED_MODULE_0__angular_component__["i" /* Input */])('rptCode'),
    __metadata("design:type", Object)
], SetupPictureAnalysisLabelCode.prototype, "rptCode", void 0);
__decorate([
    __webpack_require__.i(__WEBPACK_IMPORTED_MODULE_0__angular_component__["i" /* Input */])('rowNumber'),
    __metadata("design:type", Object)
], SetupPictureAnalysisLabelCode.prototype, "rowNumber", void 0);
__decorate([
    __webpack_require__.i(__WEBPACK_IMPORTED_MODULE_0__angular_component__["j" /* Output */])('onSaveSuccess'),
    __metadata("design:type", Object)
], SetupPictureAnalysisLabelCode.prototype, "onSaveSuccess", void 0);
__decorate([
    __webpack_require__.i(__WEBPACK_IMPORTED_MODULE_0__angular_component__["j" /* Output */])("onclickCancel"),
    __metadata("design:type", Object)
], SetupPictureAnalysisLabelCode.prototype, "onclickCancel", void 0);
SetupPictureAnalysisLabelCode = __decorate([
    __webpack_require__.i(__WEBPACK_IMPORTED_MODULE_0__angular_component__["k" /* Component */])({
        selector: 'setuppictureanalysislabelcode',
        template: __webpack_require__(2279),
        host: { '(window:resize)': 'onWindowResize($event)' }
    }),
    __metadata("design:paramtypes", [typeof (_a = typeof __WEBPACK_IMPORTED_MODULE_0__angular_component__["l" /* Router */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_0__angular_component__["l" /* Router */]) === "function" && _a || Object, typeof (_b = typeof __WEBPACK_IMPORTED_MODULE_2__providers_providers_component__["a" /* AuthenticationService */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_2__providers_providers_component__["a" /* AuthenticationService */]) === "function" && _b || Object, typeof (_c = typeof __WEBPACK_IMPORTED_MODULE_3__progress_kendo_angular_dialog__["d" /* DialogService */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_3__progress_kendo_angular_dialog__["d" /* DialogService */]) === "function" && _c || Object, typeof (_d = typeof __WEBPACK_IMPORTED_MODULE_4_ng2_toastr_ng2_toastr__["ToastsManager"] !== "undefined" && __WEBPACK_IMPORTED_MODULE_4_ng2_toastr_ng2_toastr__["ToastsManager"]) === "function" && _d || Object, typeof (_e = typeof __WEBPACK_IMPORTED_MODULE_0__angular_component__["m" /* ViewContainerRef */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_0__angular_component__["m" /* ViewContainerRef */]) === "function" && _e || Object, typeof (_f = typeof __WEBPACK_IMPORTED_MODULE_4_ng2_toastr_ng2_toastr__["ToastOptions"] !== "undefined" && __WEBPACK_IMPORTED_MODULE_4_ng2_toastr_ng2_toastr__["ToastOptions"]) === "function" && _f || Object, typeof (_g = typeof __WEBPACK_IMPORTED_MODULE_2__providers_providers_component__["b" /* ParisDBService */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_2__providers_providers_component__["b" /* ParisDBService */]) === "function" && _g || Object, typeof (_h = typeof __WEBPACK_IMPORTED_MODULE_0__angular_component__["o" /* NgZone */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_0__angular_component__["o" /* NgZone */]) === "function" && _h || Object])
], SetupPictureAnalysisLabelCode);

var Entity = (function () {
    function Entity() {
        this.assignRemoveEntity = [];
    }
    return Entity;
}());
var _a, _b, _c, _d, _e, _f, _g, _h;


/***/ }),

/***/ 1926:
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "a", function() { return SetupPictureAnalysisScheduleComponent; });
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_0__angular_component__ = __webpack_require__(49);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_1__kendo_component__ = __webpack_require__(66);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_2__common_base_component__ = __webpack_require__(17);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_3__providers_providers_component__ = __webpack_require__(7);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_4__config_global_settings__ = __webpack_require__(25);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_5_ng2_toastr_ng2_toastr__ = __webpack_require__(11);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_5_ng2_toastr_ng2_toastr___default = __webpack_require__.n(__WEBPACK_IMPORTED_MODULE_5_ng2_toastr_ng2_toastr__);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_6__common_constants__ = __webpack_require__(13);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_7__providers_AutocompleteService__ = __webpack_require__(821);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_8_rxjs_observable_forkJoin__ = __webpack_require__(118);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_8_rxjs_observable_forkJoin___default = __webpack_require__.n(__WEBPACK_IMPORTED_MODULE_8_rxjs_observable_forkJoin__);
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









var SetupPictureAnalysisScheduleComponent = (function (_super) {
    __extends(SetupPictureAnalysisScheduleComponent, _super);
    function SetupPictureAnalysisScheduleComponent(_router, aservice, _message, toastr, vcr, toastrOptions, globalSettings, zone, autoservice, service) {
        var _this = _super.call(this, _router, aservice, _message, toastr, vcr, toastrOptions, null) || this;
        _this._router = _router;
        _this.aservice = aservice;
        _this._message = _message;
        _this.toastr = toastr;
        _this.vcr = vcr;
        _this.toastrOptions = toastrOptions;
        _this.globalSettings = globalSettings;
        _this.zone = zone;
        _this.autoservice = autoservice;
        _this.service = service;
        _this.scheduleMode = '';
        _this.dialogMode = '';
        _this.GridModel = [{ field: 'description', title: 'Description', width: 100, filterable: true, template: "pictureAnalysisDesc" }];
        _this.selectedMenuValue = '/participation/setup-picture-analysis';
        _this.isLoading = true;
        _this.entity = new Entity();
        _this.autoDataSource = new AutoDataSource();
        return _this;
    }
    SetupPictureAnalysisScheduleComponent.prototype.ngOnInit = function () {
        this.setWindowAccessId(this.globalSettings);
        this.SetSpliterHeight(window.innerHeight);
        this.windowCurrentHeight = window.innerHeight;
        this.setEntity();
        this.fillAutocomplete();
        this.getGridData({ rptCode: this.entity.rptCode });
    };
    SetupPictureAnalysisScheduleComponent.prototype.ngDoCheck = function () {
        this.config.height = this.setGridViewHeight(50);
    };
    SetupPictureAnalysisScheduleComponent.prototype.setEntity = function () {
        var setUpPictureAnalysisMetaData = localStorage.getItem("setupPictureAnalysis") ? JSON.parse(localStorage.getItem("setupPictureAnalysis")) : null;
        this.scheduleMode = setUpPictureAnalysisMetaData.mode;
        switch (setUpPictureAnalysisMetaData.mode) {
            case 'Schedule 1A':
                this.entity.rptCode = 'S1A';
                this.selectedMenuValue = "/participation/setup-picture-analysis-schedule1A";
                break;
            case 'Schedule 1B':
                this.entity.rptCode = 'S1B';
                this.selectedMenuValue = "/participation/setup-picture-analysis-schedule1B";
                break;
            case 'Schedule 1':
                this.entity.rptCode = 'S1';
                this.selectedMenuValue = "/participation/setup-picture-analysis-schedule1";
                break;
            default:
                this.entity.rptCode = null;
                this.selectedMenuValue = "/participation/setup-picture-analysis";
                break;
        }
    };
    SetupPictureAnalysisScheduleComponent.prototype.fillAutocomplete = function () {
        var _this = this;
        this.isLoading = true;
        __webpack_require__.i(__WEBPACK_IMPORTED_MODULE_8_rxjs_observable_forkJoin__["forkJoin"])([
            this.autoservice.GetListItemData({ ItemData: 5, ItemValue: 'LISTALL' }, __WEBPACK_IMPORTED_MODULE_6__common_constants__["h" /* ApiActionName */].GetRegionList),
            this.autoservice.GetListItemData({ ItemValue: 2 }, __WEBPACK_IMPORTED_MODULE_6__common_constants__["h" /* ApiActionName */].GetMarketGroupList),
            this.service.SearchDataForDetail({ rptCode: this.entity.rptCode, detailMode: "GetTemplateId" }, this.controllerName)
        ]).subscribe(function (results) {
            _this.autoDataSource.regionList = results[0].json();
            _this.autoDataSource.regionList = _this.autoDataSource.regionList.filter(function (item) { return item.itemValue != "WW"; });
            _this.autoDataSource.sourceList = results[1].json();
            _this.isLoading = false;
            if (results[2].json().message.status)
                _this.templateId = results[2].json().entity.terrTemplateId;
            _this.isLoading = false;
        }, function (errData) { _this.isLoading = false; });
    };
    SetupPictureAnalysisScheduleComponent.prototype.postonSelectGridRow = function (e) {
        var _this = this;
        this.isLoading = true;
        __webpack_require__.i(__WEBPACK_IMPORTED_MODULE_8_rxjs_observable_forkJoin__["forkJoin"])([
            this.service.SearchDataForDetail({ rptCode: this.entity.rptCode, rowNumber: this.entity.rowNumber, showIndicator: 'D' }, this.controllerName),
            this.service.SearchDataForDetail({ rptCode: this.entity.rptCode, rowNumber: this.entity.rowNumber, showIndicator: 'T' }, this.controllerName),
            this.service.SearchData({ rptCode: this.entity.rptCode, rowNumber: this.entity.rowNumber, showIndicator: 'M' }, this.controllerName)
        ]).subscribe(function (results) {
            if (results[0].json().message.status) {
                _this.entity.description = results[0].json().entity.description;
                _this.entity.breakoutIndicator = results[0].json().entity.breakoutIndicator;
                _this.entity.indentLevel = results[0].json().entity.indentLevel;
                _this.entity.createdby = results[0].json().entity.createdby;
                _this.entity.createdDate = results[0].json().entity.createdDate;
                _this.entity.revisedBy = results[0].json().entity.revisedBy;
                _this.entity.revisedDate = results[0].json().entity.revisedDate;
            }
            else
                _this.showMessage(results[0].json().message.lastUserMessage, __WEBPACK_IMPORTED_MODULE_6__common_constants__["a" /* UserMessages */].showMessageTitle, results[0].json().message.userMessages);
            if (results[1].json().message.status) {
                _this.entity.regionCode = results[1].json().entity ? results[1].json().entity.regionCode : null;
                _this.entity.regionName = results[1].json().entity ? results[1].json().entity.regionName : null;
            }
            else
                _this.showMessage(results[1].json().message.lastUserMessage, __WEBPACK_IMPORTED_MODULE_6__common_constants__["a" /* UserMessages */].showMessageTitle, results[1].json().message.userMessages);
            if (results[2].json().message.status) {
                _this.entity.selectedSourceCode = [];
                var selectedData = results[2].json().entityList;
                if (selectedData.length > 0) {
                    selectedData.forEach(function (d) {
                        _this.entity.selectedSourceCode.push({ itemData: d.sourceDesc, itemValue: d.sourceCode });
                        _this.entity.sourceCode = _this.entity.sourceCode + d.itemValue + "~";
                    });
                    _this.entity.sourceCode = _this.entity.sourceCode.replace(/~\s*$/, '');
                }
            }
            else
                _this.showMessage(results[2].json().message.lastUserMessage, __WEBPACK_IMPORTED_MODULE_6__common_constants__["a" /* UserMessages */].showMessageTitle, results[2].json().message.userMessages);
            _this.isLoading = false;
        }, function (errData) { _this.isLoading = false; });
    };
    SetupPictureAnalysisScheduleComponent.prototype.postonDoubleClickGridRow = function (e) {
        this.postonSelectGridRow(e);
    };
    SetupPictureAnalysisScheduleComponent.prototype.postInsertUpdateGrid = function () {
        this.getGridData({ rptCode: this.entity.rptCode });
    };
    SetupPictureAnalysisScheduleComponent.prototype.postonDeleteGridRow = function () {
        this.getGridData({ rptCode: this.entity.rptCode });
    };
    SetupPictureAnalysisScheduleComponent.prototype.onRegionTypeChange = function (value) {
        this.entity.regionCode = value ? value : null;
        this.entity.regionName = this.getItemDataFromContainer(this.autoDataSource.regionList, value);
    };
    SetupPictureAnalysisScheduleComponent.prototype.onSourceChange = function (value) {
        this.entity.sourceCode = '';
        for (var _i = 0, value_1 = value; _i < value_1.length; _i++) {
            var sourceCode = value_1[_i];
            this.entity.sourceCode = this.entity.sourceCode + sourceCode.itemValue + "~";
        }
        this.entity.sourceCode = this.entity.sourceCode.replace(/~\s*$/, '');
    };
    SetupPictureAnalysisScheduleComponent.prototype.onClickAdd = function () {
        this.entity = new Entity();
        this.setEntity();
        this.onClickAddRecord();
    };
    SetupPictureAnalysisScheduleComponent.prototype.onClickSave = function () {
        if (this.templateId == undefined || this.templateId == 0) {
            this.showMessage("Corresponding template not found'");
            return;
        }
        this.entity.sourceCode = this.entity.sourceCode ? this.entity.sourceCode : null;
        this.entity.terrTemplateId = this.templateId;
        this.onClickSaveRecord(this.entity);
    };
    SetupPictureAnalysisScheduleComponent.prototype.onClickReturn = function () {
        this.onReturn();
    };
    SetupPictureAnalysisScheduleComponent.prototype.onClickCancel = function () {
        this.close();
        if (this.selectedRow)
            this.onSelectGridRow(this.selectedRow);
    };
    SetupPictureAnalysisScheduleComponent.prototype.closeChild = function () {
        this.close();
        if (this.selectedRow)
            this.onSelectGridRow(this.selectedRow);
    };
    SetupPictureAnalysisScheduleComponent.prototype.onClickButtonAction = function (mode) {
        switch (mode) {
            case "Headings":
                this.globalSettings.currentScreen.routelink = "/participation/setup-picture-analysis-headings";
                this.navigateToParentChildPage(this.globalSettings, this.zone);
                break;
            case "Label Codes":
                if (!this.selectedRow) {
                    this.showMessage('Please select a row');
                    return;
                }
                else
                    this.dialogMode = mode;
                break;
            case "Channels":
                if (!this.selectedRow) {
                    this.showMessage('Please select a row');
                    return;
                }
                else
                    this.dialogMode = mode;
                break;
            case "Preview":
                this.dialogMode = mode;
                break;
            default: break;
        }
    };
    SetupPictureAnalysisScheduleComponent.prototype.onCloseDlg = function () {
        this.dialogMode = "";
    };
    SetupPictureAnalysisScheduleComponent.prototype.onclickSaveSuccess = function (message) {
        if (message.status) {
            this.showToastrMessage(message.lastUserMessage, '', __WEBPACK_IMPORTED_MODULE_6__common_constants__["b" /* ToasterType */].Success);
            this.close();
            this.onCloseDlg();
        }
        else
            this.showMessage(message.lastUserMessage, __WEBPACK_IMPORTED_MODULE_6__common_constants__["a" /* UserMessages */].showMessageTitle, message.userMessages);
    };
    return SetupPictureAnalysisScheduleComponent;
}(__WEBPACK_IMPORTED_MODULE_2__common_base_component__["a" /* BaseComponent */]));
SetupPictureAnalysisScheduleComponent = __decorate([
    __webpack_require__.i(__WEBPACK_IMPORTED_MODULE_0__angular_component__["k" /* Component */])({
        selector: 'setup-pictureanalysis-schedule',
        template: __webpack_require__(2282),
        host: { '(window:resize)': 'onWindowResize($event)' }
    }),
    __metadata("design:paramtypes", [typeof (_a = typeof __WEBPACK_IMPORTED_MODULE_0__angular_component__["l" /* Router */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_0__angular_component__["l" /* Router */]) === "function" && _a || Object, typeof (_b = typeof __WEBPACK_IMPORTED_MODULE_3__providers_providers_component__["a" /* AuthenticationService */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_3__providers_providers_component__["a" /* AuthenticationService */]) === "function" && _b || Object, typeof (_c = typeof __WEBPACK_IMPORTED_MODULE_1__kendo_component__["j" /* DialogService */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_1__kendo_component__["j" /* DialogService */]) === "function" && _c || Object, typeof (_d = typeof __WEBPACK_IMPORTED_MODULE_5_ng2_toastr_ng2_toastr__["ToastsManager"] !== "undefined" && __WEBPACK_IMPORTED_MODULE_5_ng2_toastr_ng2_toastr__["ToastsManager"]) === "function" && _d || Object, typeof (_e = typeof __WEBPACK_IMPORTED_MODULE_0__angular_component__["m" /* ViewContainerRef */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_0__angular_component__["m" /* ViewContainerRef */]) === "function" && _e || Object, typeof (_f = typeof __WEBPACK_IMPORTED_MODULE_5_ng2_toastr_ng2_toastr__["ToastOptions"] !== "undefined" && __WEBPACK_IMPORTED_MODULE_5_ng2_toastr_ng2_toastr__["ToastOptions"]) === "function" && _f || Object, typeof (_g = typeof __WEBPACK_IMPORTED_MODULE_4__config_global_settings__["a" /* GlobalSettings */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_4__config_global_settings__["a" /* GlobalSettings */]) === "function" && _g || Object, typeof (_h = typeof __WEBPACK_IMPORTED_MODULE_0__angular_component__["o" /* NgZone */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_0__angular_component__["o" /* NgZone */]) === "function" && _h || Object, typeof (_j = typeof __WEBPACK_IMPORTED_MODULE_7__providers_AutocompleteService__["a" /* AutocompleteService */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_7__providers_AutocompleteService__["a" /* AutocompleteService */]) === "function" && _j || Object, typeof (_k = typeof __WEBPACK_IMPORTED_MODULE_3__providers_providers_component__["b" /* ParisDBService */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_3__providers_providers_component__["b" /* ParisDBService */]) === "function" && _k || Object])
], SetupPictureAnalysisScheduleComponent);

var Entity = (function () {
    function Entity() {
        this.indentLevel = 1;
        this.selectedSourceCode = [];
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

/***/ 2277:
/***/ (function(module, exports) {

module.exports = "<div class=\"cust-kendo-content view-panel\">\r\n    <div class=\"row\">\r\n        <div class=\"col-xs-6\">\r\n            <h5 class=\"h5\"> <span> {{'UnAssigned Items'}} </span></h5>\r\n        </div>\r\n        <div class=\"col-xs-6\">\r\n            <h5 class=\"h5\"> <span> {{'Assigned Items'}} </span></h5>\r\n        </div>\r\n    </div>\r\n    <duallistview [dataSource]=\"unassignedChannels\" name=\"assignremoveproduct\" [filter]=\"'true'\" [(selectedDataSource)]=\"assignedChannels\"></duallistview>\r\n</div>\r\n<div class=\"cust-kendo-dialog-buttons\">\r\n    <savecancelbuttonpanel [disableSaveButton]=\"false\" (onSaveClick)=\"onClickSave()\" (onCancelClick)=\"closeChild()\"></savecancelbuttonpanel>\r\n</div>\r\n<loader *ngIf=\"isLoading\"></loader>";

/***/ }),

/***/ 2279:
/***/ (function(module, exports) {

module.exports = "<div class=\"cust-kendo-content view-panel\">\r\n    <div class=\"row\">\r\n        <div class=\"col-xs-6\">\r\n            <h5 class=\"h5\"> <span> {{'UnAssigned Items'}} </span></h5>\r\n        </div>\r\n        <div class=\"col-xs-6\">\r\n            <h5 class=\"h5\"> <span> {{'Assigned Items'}} </span></h5>\r\n        </div>\r\n    </div>\r\n    <duallistview [dataSource]=\"unassignedLabelCode\" name=\"assignremoveproduct\" [filter]=\"'true'\" [(selectedDataSource)]=\"assignedLabelCode\"></duallistview>\r\n</div>\r\n<div class=\"cust-kendo-dialog-buttons\">\r\n    <savecancelbuttonpanel [disableSaveButton]=\"false\" (onSaveClick)=\"onClickSave()\" (onCancelClick)=\"closeChild()\"></savecancelbuttonpanel>\r\n</div>\r\n<loader *ngIf=\"isLoading\"></loader>";

/***/ }),

/***/ 2282:
/***/ (function(module, exports) {

module.exports = "<div #naturalSource>\r\n    <setup-pictureanalysis [selectedMenuValue]=\"selectedMenuValue\"></setup-pictureanalysis>\r\n</div>\r\n<div class=\"split-widget\" [style.height.px]=\"splitHeight\">\r\n    <split direction=\"vertical\" [gutterSize]=\"spliterSepratorSize\" (dragEnd)=\"onDrag($event)\">\r\n        <split-area [size]=\"panSize\" #spliAreaHeight>\r\n            <div class=\"kendo-panel kendo-panel-default\">\r\n                <div class=\"kendo-panel-heading\">\r\n                    <b> {{ scheduleMode }} Row Format</b>\r\n                    <buttonpanel [PanelAccess]=\"buttonPanelAccess\" (onClickAdd)=\"onClickAdd()\" (onClickUpdate)=\"onClickUpdateRecord()\" (onClickDelete)=\"onClickDeleteRecord()\"></buttonpanel>\r\n                </div>\r\n                <div class=\"kendo-panel-body\">\r\n                    <section class=\"top-result-ctrl\" #topResultCtrl>\r\n                        <div class=\"inline-control form-group\">\r\n                            <div class=\"inline-group\">\r\n                                <button (click)=\"onClickButtonAction('Headings')\" kendoButton [primary]=\"true\">Headings</button>\r\n                            </div>\r\n                            <div class=\"inline-group\" *ngIf=\"entity.rptCode == 'S1B'\">\r\n                                <button (click)=\"onClickButtonAction('Label Codes')\" [disabled]=\"(GridResult == null || GridResult.length == 0)\" kendoButton [primary]=\"true\">Label Codes</button>\r\n                            </div>\r\n                            <div class=\"inline-group\" *ngIf=\"entity.rptCode == 'S1B'\">\r\n                                <button (click)=\"onClickButtonAction('Channels')\" [disabled]=\"(GridResult == null || GridResult.length == 0)\" kendoButton [primary]=\"true\">Channels</button>\r\n                            </div>\r\n                            <div class=\"inline-group\">\r\n                                <button [disabled]=\"'true'\" (click)=\"onClickButtonAction('Preview')\" kendoButton [primary]=\"true\">Preview</button>\r\n                            </div>\r\n                        </div>\r\n                    </section>\r\n                    <div class=\"clearfix\"></div>\r\n                    <div class=\"row\">\r\n                        <div class=\"col-xs-12\">\r\n                            <gridview *ngIf=\"gridData\" [data]=\"gridData\" [config]=\"config\" [columns]=\"GridModel\" [state]=\"state\" (onSelectrow)=\"onSelectGridRow($event)\" (ondblClickrow)=\"onDoubleClickGridRow($event)\" (resetFilter)=\"resetFilter()\" (dataStateChange)=\"dataStateChange($event)\" [(highlightedRow)]=\"highlightedRows\"></gridview>\r\n                        </div>\r\n                    </div>\r\n                </div>\r\n            </div>\r\n        </split-area>\r\n        <split-area [size]=\"100-panSize\">\r\n            <div class=\"kendo-panel kendo-panel-default\" *ngIf=\"togglePanel.showPanelUpdate || togglePanel.showPanelDetail \">\r\n                <div class=\"kendo-panel-heading\" data-panel=\"data-panel\">\r\n                    <b> {{ scheduleMode }} Detail </b>\r\n                    <span data-tooltip-left=\"Return\" class=\"pull-right p-btn-return \" (click)=\"onClickReturn();\">\r\n                        <i class=\"glyphicon glyphicon-share-alt\"> </i>\r\n                    </span>\r\n                    <span *ngIf=\"togglePanel.showPanelUpdate\" class=\" pull-right mode-label\">\r\n                        <small> Mode : </small>  <span class=\"label label-info\">{{ mode }}</span>\r\n                    </span>\r\n                </div>\r\n                <div class=\"kendo-panel-body view-panel\">\r\n                    <div class=\"fix-panel\" [hidden]=\"togglePanel.showPanelUpdate\">\r\n                        <h5 class=\"h5\"> <span>Row detail </span></h5>\r\n                        <div class=\"row\">\r\n                            <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                                <div class=\"form-group\">\r\n                                    <strong class=\"vp-title\">Description:</strong>\r\n                                    <p class=\"vp-value\">{{entity.description}}</p>\r\n                                </div>\r\n                            </div>\r\n                        </div>\r\n                        <div class=\"row\">\r\n                            <div class=\"col-xs-12\">\r\n                                <div class=\"form-group control-inline-row\">\r\n                                    <label class=\"control radio-inline pad0\">\r\n                                        Indent Level:\r\n                                    </label>\r\n                                    <label class=\"control control-radio radio-inline\">\r\n                                        First\r\n                                        <input type=\"radio\" name=\"indentLevel\" [(ngModel)]=\"entity.indentLevel\" [disabled]=\"true\" [value]=\"1\" />\r\n                                        <div class=\"control-indicator\"></div>\r\n                                    </label>\r\n                                    <label class=\"control control-radio radio-inline\">\r\n                                        Second\r\n                                        <input type=\"radio\" name=\"indentLevel\" [(ngModel)]=\"entity.indentLevel\" [disabled]=\"true\" [value]=\"2\" />\r\n                                        <div class=\"control-indicator\"></div>\r\n                                    </label>\r\n                                    <label class=\"control control-radio radio-inline\">\r\n                                        Third\r\n                                        <input type=\"radio\" name=\"indentLevel\" [(ngModel)]=\"entity.indentLevel\" [disabled]=\"true\" [value]=\"3\" />\r\n                                        <div class=\"control-indicator\"></div>\r\n                                    </label>\r\n                                    <label class=\"control control-radio radio-inline\">\r\n                                        Fourth\r\n                                        <input type=\"radio\" name=\"indentLevel\" [(ngModel)]=\"entity.indentLevel\" [disabled]=\"true\" [value]=\"4\" />\r\n                                        <div class=\"control-indicator\"></div>\r\n                                    </label>\r\n                                </div>\r\n                            </div>\r\n                        </div>\r\n                        <h5 class=\"h5\"> <span>Row detail </span></h5>\r\n                        <div class=\"row\">\r\n                            <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                                <div class=\"form-group\">\r\n                                    <strong class=\"vp-title\">Region :</strong>\r\n                                    <p class=\"vp-value\">{{entity.regionName}}</p>\r\n                                </div>\r\n                            </div>\r\n                            <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                                <label class=\"control control-checkbox\">\r\n                                    Break Down by Country\r\n                                    <input type=\"checkbox\" [checked]=\"entity.breakoutIndicator\" disabled>\r\n                                    <div class=\"control-indicator\"></div>\r\n                                </label>\r\n                            </div>\r\n                        </div>\r\n                        <h5 class=\"h5\"> <span>Sources/Markets </span></h5>\r\n                        <div class=\"row\">\r\n                            <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                                <div class=\"form-group\">\r\n                                    <div class=\"mask-text cust-text-focus\">\r\n                                        <multiselect [(dataSource)]=\"autoDataSource.sourceList\" [(selectedValues)]=\"entity.selectedSourceCode\" [Disabled]=\"'true'\" class=\"cust-widget\"></multiselect>\r\n                                        <label class=\"control-label\">Sources/Markets </label>\r\n                                        <i class=\"bar\"></i>\r\n                                    </div>\r\n                                </div>\r\n                            </div>\r\n                        </div>\r\n\r\n                    </div>\r\n                    <div class=\"ad-ed-panel\" *ngIf=\"togglePanel.showPanelUpdate\">\r\n                        <h5 class=\"h5\"> <span>Row detail </span></h5>\r\n                        <div class=\"row\">\r\n                            <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                                <div class=\"form-group\">\r\n                                    <div class=\"mask-text\">\r\n                                        <input name=\"Description \" type=\"text\" #Description=\"ngModel\" [(ngModel)]=\"entity.description\" inputfocus maxlength=\"40\" required />\r\n                                        <label class=\"control-label\">Description <span class=\"k-required\"> * </span> </label>\r\n                                        <i class=\"bar\"></i>\r\n                                    </div>\r\n                                </div>\r\n                            </div>\r\n                        </div>\r\n                        <div class=\"row\">\r\n                            <div class=\"col-xs-12\">\r\n                                <div class=\"col-xs-12\">\r\n                                    <div class=\"form-group control-inline-row\">\r\n                                        <label class=\"control radio-inline pad0\">\r\n                                            Indent Level:\r\n                                        </label>\r\n                                        <label class=\"control control-radio radio-inline\">\r\n                                            First\r\n                                            <input type=\"radio\" name=\"indentLevel1\" [(ngModel)]=\"entity.indentLevel\" [value]=\"1\">\r\n                                            <div class=\"control-indicator\"></div>\r\n                                        </label>\r\n                                        <label class=\"control control-radio radio-inline\">\r\n                                            Second\r\n                                            <input type=\"radio\" name=\"indentLevel1\" [(ngModel)]=\"entity.indentLevel\" [value]=\"2\">\r\n                                            <div class=\"control-indicator\"></div>\r\n                                        </label>\r\n                                        <label class=\"control control-radio radio-inline\">\r\n                                            Third\r\n                                            <input type=\"radio\" name=\"indentLevel1\" [(ngModel)]=\"entity.indentLevel\" [value]=\"3\">\r\n                                            <div class=\"control-indicator\"></div>\r\n                                        </label>\r\n                                        <label class=\"control control-radio radio-inline\">\r\n                                            Fourth\r\n                                            <input type=\"radio\" name=\"indentLevel1\" [(ngModel)]=\"entity.indentLevel\" [value]=\"4\">\r\n                                            <div class=\"control-indicator\"></div>\r\n                                        </label>\r\n                                    </div>\r\n                                </div>\r\n                            </div>\r\n                        </div>\r\n                        <h5 class=\"h5\"> <span>Row detail </span></h5>\r\n                        <div class=\"row\">\r\n                            <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                                <div class=\"form-group\">\r\n                                    <div class=\"mask-text\">\r\n                                        <autocompletelist [(AutodataSource)]=\"autoDataSource.regionList\" [(selectedValue)]=\"entity.regionName\" (onValueChange)=\"onRegionTypeChange($event)\" [istoggle]=\"'true'\" [AutoReset]=\"'true'\" class=\"cust-widget\"></autocompletelist>\r\n                                        <label class=\"control-label\">Region </label>\r\n                                        <i class=\"bar\"></i>\r\n                                    </div>\r\n                                </div>\r\n                            </div>\r\n                            <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                                <div class=\"form-group\">\r\n                                    <label class=\"control control-checkbox\">\r\n                                        Break Down by Country\r\n                                        <input type=\"checkbox\" name=\"breakoutIndicator\" [checked]=\"entity.breakoutIndicator\" [value]=\"false\" [(ngModel)]=\"entity.breakoutIndicator\" />\r\n                                        <div class=\"control-indicator\"></div>\r\n                                    </label>\r\n                                </div>\r\n                            </div>\r\n                        </div>\r\n                        <h5 class=\"h5\"> <span>Sources/Markets </span></h5>\r\n                        <div class=\"row\">\r\n                            <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                                <div class=\"form-group\">\r\n                                    <div class=\"mask-text cust-text-focus\">\r\n                                        <multiselect [(dataSource)]=\"autoDataSource.sourceList\" (OnValueChange)=\"onSourceChange($event)\" [(selectedValues)]=\"entity.selectedSourceCode\" class=\"cust-widget\"></multiselect>\r\n                                        <label class=\"control-label\">Sources/Markets </label>\r\n                                        <i class=\"bar\"></i>\r\n                                    </div>\r\n                                </div>\r\n                            </div>\r\n                        </div>\r\n                    </div>\r\n                </div>\r\n                <div class=\"kendo-panel-footer\" *ngIf=\"!togglePanel.showPanelUpdate\">\r\n                    <auditdetail [CreatedBy]=\"entity.createdby\" [CreatedOn]=\"entity.createdDate\" [ModifiedBy]=\"entity.revisedBy\" [ModifiedOn]=\"entity.revisedDate\"></auditdetail>\r\n                </div>\r\n                <div class=\"kendo-panel-footer\" *ngIf=\"togglePanel.showPanelUpdate\">\r\n                    <auditdetail *ngIf=\"entity.Flag == ActionFlags.Update;\" [CreatedBy]=\"entity.createdby\" [CreatedOn]=\"entity.createdDate\" [ModifiedBy]=\"entity.revisedBy\" [ModifiedOn]=\"entity.revisedDate\"></auditdetail>\r\n                    <savecancelbuttonpanel [disableSaveButton]=\"!entity.description  || disableSaveButton\" (onSaveClick)=\"onClickSave()\" (onCancelClick)=\"onClickCancel()\"></savecancelbuttonpanel>\r\n                </div>\r\n            </div>\r\n        </split-area>\r\n    </split>\r\n</div>\r\n<kendo-dialog title=\"{{dialogMode}} \" *ngIf=\"dialogMode !=''\" (close)=\"onCloseDlg()\" class=\"cust-kendo-dialog edit-dialog lg-dialog \" [ngDraggable]=\"draggable\" [handle]=\"myHandle\">\r\n    <div class=\"dlg-draggable \" #myHandle>\r\n    </div>\r\n    <setuppictureanalysislabelcode [rptCode]=\"entity.rptCode\" [rowNumber]=\"entity.rowNumber\" *ngIf=\"dialogMode =='Label Codes'\" (onclickCancel)=\"onCloseDlg()\" (onSaveSuccess)=\"onclickSaveSuccess($event)\"></setuppictureanalysislabelcode>\r\n    <setuppictureanalysischannels [rptCode]=\"entity.rptCode\" [rowNumber]=\"entity.rowNumber\" *ngIf=\"dialogMode =='Channels'\" (onclickCancel)=\"onCloseDlg()\" (onSaveSuccess)=\"onclickSaveSuccess($event)\"></setuppictureanalysischannels>\r\n</kendo-dialog>\r\n<loader *ngIf=\"isLoading\"></loader>";

/***/ })

});
//# sourceMappingURL=5-chunk.03ab497146632644d294.js.map