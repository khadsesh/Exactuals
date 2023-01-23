webpackJsonp([43],{

/***/ 2263:
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "a", function() { return ExtractReportResComponent; });
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_0__angular_component__ = __webpack_require__(46);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_1__common_base_component__ = __webpack_require__(17);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_2__providers_providers_component__ = __webpack_require__(9);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_3__config_global_settings__ = __webpack_require__(25);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_4_ng2_toastr_ng2_toastr__ = __webpack_require__(12);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_4_ng2_toastr_ng2_toastr___default = __webpack_require__.n(__WEBPACK_IMPORTED_MODULE_4_ng2_toastr_ng2_toastr__);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_5__kendo_component__ = __webpack_require__(69);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_6__common_constants__ = __webpack_require__(14);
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







var ExtractReportResComponent = (function (_super) {
    __extends(ExtractReportResComponent, _super);
    function ExtractReportResComponent(_router, aservice, _message, toastr, vcr, toastrOptions, globalSettings, service, autoservice, globalProdSearch) {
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
        _this.globalProdSearch = globalProdSearch;
        _this.isLoading = true;
        _this.entity = new Entity();
        _this.globalProdSearch.singleClickRowSelected.subscribe(function (row) {
            _this.tempFlyoffRow = { dataItem: row };
            _this.onclickOk();
        });
        _this.globalProdSearch.doubleClickRowSelected.subscribe(function (row) {
            _this.ondblClickflyoff(row);
        });
        return _this;
    }
    ExtractReportResComponent.prototype.ngOnInit = function () {
        this.setWindowAccessId(this.globalSettings);
        this.windowCurrentHeight = window.innerHeight;
        this.SetSpliterHeight(window.innerHeight);
        this.getReportGroupList();
    };
    ExtractReportResComponent.prototype.ngOnDestroy = function () {
        this.globalProdSearch.singleClickRowSelected.observers = [];
        this.globalProdSearch.doubleClickRowSelected.observers = [];
    };
    ExtractReportResComponent.prototype.getReportGroupList = function () {
        var _this = this;
        this.autoservice.GetListItemData({ itemData: 'MatrixRefresh' }, __WEBPACK_IMPORTED_MODULE_6__common_constants__["h" /* ApiActionName */].GetTVReportGroupList).subscribe(function (results) {
            _this.reportGroupList = results.json();
            _this.isLoading = false;
        }, function (errData) { _this.isLoading = false; });
    };
    ExtractReportResComponent.prototype.onChangeReportGroup = function (value) {
        _a = this.prepareMultiselectValue(value), this.entity.selectedReportGroup = _a[0], this.entity.reportGroup = _a[1];
        var _a;
    };
    ExtractReportResComponent.prototype.onChangePeriodEndDate = function (value) {
        this.entity.periodEndDate = value ? value : null;
        this.entity.periodEndDateFormatted = value ? this.ConvertToStringDateFormatFullLength(this.entity.periodEndDate) : null;
    };
    ExtractReportResComponent.prototype.onClearPeriodEndDate = function () {
        this.entity.periodEndDate = this.entity.periodEndDateFormatted = null;
    };
    ExtractReportResComponent.prototype.openFlyoffSearch = function () {
        this.globalProdSearch.openGlobalProdSearch(true);
        this.tempFlyoffRow = null;
    };
    ExtractReportResComponent.prototype.ondblClickflyoff = function (e) {
        var _this = this;
        this.globalProdSearch.openGlobalProdSearch(false);
        this.entity.seriesTitle = e.dataItem.seriesTitle;
        this.entity.seasonTitle = e.dataItem.seasonTitle;
        this.entity.episodeTitle = e.dataItem.episodeTitle;
        this.entity.productId = e.dataItem.productId;
        this.isLoading = true;
        this.service.SearchDataForDetail({ productId: this.entity.productId, actionType: "ProductType" }, "SetupTalent").subscribe(function (result) {
            if (result.json().message.status) {
                var productTypeEntity = result.json().entity.setupTalentProductTypeEntity;
                localStorage.removeItem("setupTalentPayeeBeneficMetaData");
                localStorage.setItem("selectedProduct", JSON.stringify({
                    "productId": e.dataItem.productId, "productTitle": e.dataItem.productTitle, "mpmNumber": e.dataItem.mpmNumber, "type": e.dataItem.type,
                    "productType": e.dataItem.productType, "seriesTitle": e.dataItem.seriesTitle, "seasonTitle": e.dataItem.seasonTitle,
                    "productSearchType": (productTypeEntity.productType == "SERIES" || productTypeEntity.productType == "SEASON" || productTypeEntity.productType == "EPISODE") ? 1 : 2,
                    "tvIndicator": e.dataItem.tvIndicator, "principalPhotography": e.dataItem.formatedPhotoBeginDate, "madeForDescription": e.dataItem.madeForDescription
                }));
            }
            else
                _this.showMessage(result.json().message.lastUserMessage, __WEBPACK_IMPORTED_MODULE_6__common_constants__["a" /* UserMessages */].showMessageTitle, result.json().message.userMessages);
            _this.isLoading = false;
        }, function (error) { this.isLoading = false; });
        setTimeout(function () { _this.setFocusAfterValidation('product', 'HTML'); });
    };
    ExtractReportResComponent.prototype.onClickflyoff = function (e) {
        this.tempFlyoffRow = e;
    };
    ExtractReportResComponent.prototype.onclickOk = function () {
        if (!this.tempFlyoffRow) {
            this.showMessage(__WEBPACK_IMPORTED_MODULE_6__common_constants__["a" /* UserMessages */].okselectRecord);
            return;
        }
        this.ondblClickflyoff(this.tempFlyoffRow);
    };
    ExtractReportResComponent.prototype.postClearFlyOffSearch = function (source) {
        this.entity.seriesTitle = this.entity.seasonTitle = this.entity.episodeTitle = this.entity.productId = null;
    };
    ExtractReportResComponent.prototype.onClickSubmit = function () {
        var _this = this;
        if (!this.validateDate(this.entity.periodEndDateFormatted)) {
            if (this.entity.periodEndDateFormatted == __WEBPACK_IMPORTED_MODULE_6__common_constants__["i" /* Formats */].DatePlaceHolder)
                this.onChangePeriodEndDate(null);
            else {
                this.showMessage("Invalid Period End Date").subscribe(function (result) {
                    _this.setFocusAfterValidation("periodEndDate");
                });
                return;
            }
        }
        this.entity.Flag = this.ActionFlags.Add;
        this.entity.reportParameter = (this.entity.reportGroup ? this.entity.reportGroup : '') + "|" +
            (this.entity.periodEndDateFormatted ? this.entity.periodEndDateFormatted : '') + "|" + (this.entity.productId ? this.entity.productId : '');
        this.entity.toDate = this.ConvertToStringDateFormatFullLength(new Date());
        this.onClickSaveRecord(this.entity);
    };
    ExtractReportResComponent.prototype.onClickClear = function () {
        this.entity = new Entity();
    };
    ExtractReportResComponent.prototype.postInsertUpdateGrid = function () {
        if (this.message.status) {
            this.showMessage('Your Request has been batched and you will be notified by e-mail when it is completed.');
            this.onClickClear();
        }
    };
    return ExtractReportResComponent;
}(__WEBPACK_IMPORTED_MODULE_1__common_base_component__["a" /* BaseComponent */]));
ExtractReportResComponent = __decorate([
    __webpack_require__.i(__WEBPACK_IMPORTED_MODULE_0__angular_component__["k" /* Component */])({
        selector: 'extract-reportres',
        template: __webpack_require__(2460),
        host: { '(window:resize)': 'onWindowResize($event)' }
    }),
    __metadata("design:paramtypes", [typeof (_a = typeof __WEBPACK_IMPORTED_MODULE_0__angular_component__["l" /* Router */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_0__angular_component__["l" /* Router */]) === "function" && _a || Object, typeof (_b = typeof __WEBPACK_IMPORTED_MODULE_2__providers_providers_component__["a" /* AuthenticationService */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_2__providers_providers_component__["a" /* AuthenticationService */]) === "function" && _b || Object, typeof (_c = typeof __WEBPACK_IMPORTED_MODULE_5__kendo_component__["j" /* DialogService */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_5__kendo_component__["j" /* DialogService */]) === "function" && _c || Object, typeof (_d = typeof __WEBPACK_IMPORTED_MODULE_4_ng2_toastr_ng2_toastr__["ToastsManager"] !== "undefined" && __WEBPACK_IMPORTED_MODULE_4_ng2_toastr_ng2_toastr__["ToastsManager"]) === "function" && _d || Object, typeof (_e = typeof __WEBPACK_IMPORTED_MODULE_0__angular_component__["m" /* ViewContainerRef */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_0__angular_component__["m" /* ViewContainerRef */]) === "function" && _e || Object, typeof (_f = typeof __WEBPACK_IMPORTED_MODULE_4_ng2_toastr_ng2_toastr__["ToastOptions"] !== "undefined" && __WEBPACK_IMPORTED_MODULE_4_ng2_toastr_ng2_toastr__["ToastOptions"]) === "function" && _f || Object, typeof (_g = typeof __WEBPACK_IMPORTED_MODULE_3__config_global_settings__["a" /* GlobalSettings */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_3__config_global_settings__["a" /* GlobalSettings */]) === "function" && _g || Object, typeof (_h = typeof __WEBPACK_IMPORTED_MODULE_2__providers_providers_component__["b" /* ParisDBService */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_2__providers_providers_component__["b" /* ParisDBService */]) === "function" && _h || Object, typeof (_j = typeof __WEBPACK_IMPORTED_MODULE_2__providers_providers_component__["c" /* AutocompleteService */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_2__providers_providers_component__["c" /* AutocompleteService */]) === "function" && _j || Object, typeof (_k = typeof __WEBPACK_IMPORTED_MODULE_2__providers_providers_component__["d" /* GlobalProdSearch */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_2__providers_providers_component__["d" /* GlobalProdSearch */]) === "function" && _k || Object])
], ExtractReportResComponent);

var Entity = (function () {
    function Entity() {
    }
    return Entity;
}());
var _a, _b, _c, _d, _e, _f, _g, _h, _j, _k;


/***/ }),

/***/ 2264:
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "a", function() { return RevenueMatrixResComponent; });
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_0__angular_component__ = __webpack_require__(46);
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};

var RevenueMatrixResComponent = (function () {
    function RevenueMatrixResComponent() {
        this.isLoading = true;
    }
    RevenueMatrixResComponent.prototype.ngOnInit = function () {
    };
    return RevenueMatrixResComponent;
}());
RevenueMatrixResComponent = __decorate([
    __webpack_require__.i(__WEBPACK_IMPORTED_MODULE_0__angular_component__["k" /* Component */])({
        selector: 'revenuematrixres',
        template: __webpack_require__(2461),
    }),
    __metadata("design:paramtypes", [])
], RevenueMatrixResComponent);



/***/ }),

/***/ 2265:
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
Object.defineProperty(__webpack_exports__, "__esModule", { value: true });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "RevenueMatrixResModule", function() { return RevenueMatrixResModule; });
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_0__angular_component__ = __webpack_require__(46);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_1__kendo_component__ = __webpack_require__(69);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_2__common_pariscommon_Module__ = __webpack_require__(449);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_3__common_loader_module__ = __webpack_require__(274);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_4__revenuematrixres_component__ = __webpack_require__(2264);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_5__extractreportres_component__ = __webpack_require__(2263);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_6__flyoffsearch_flyoffsearch_module__ = __webpack_require__(865);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_7__directives_parisdirective_module__ = __webpack_require__(450);
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};








var RevenueMatrixResModule = (function () {
    function RevenueMatrixResModule() {
    }
    return RevenueMatrixResModule;
}());
RevenueMatrixResModule = __decorate([
    __webpack_require__.i(__WEBPACK_IMPORTED_MODULE_0__angular_component__["a" /* NgModule */])({
        declarations: [__WEBPACK_IMPORTED_MODULE_4__revenuematrixres_component__["a" /* RevenueMatrixResComponent */], __WEBPACK_IMPORTED_MODULE_5__extractreportres_component__["a" /* ExtractReportResComponent */]],
        imports: [
            __WEBPACK_IMPORTED_MODULE_0__angular_component__["b" /* FormsModule */], __WEBPACK_IMPORTED_MODULE_0__angular_component__["c" /* CommonModule */], __WEBPACK_IMPORTED_MODULE_0__angular_component__["d" /* AngularSplitModule */], __WEBPACK_IMPORTED_MODULE_0__angular_component__["e" /* AngularDraggableModule */], __WEBPACK_IMPORTED_MODULE_7__directives_parisdirective_module__["a" /* ParisDirectiveModule */],
            __WEBPACK_IMPORTED_MODULE_1__kendo_component__["a" /* InputsModule */], __WEBPACK_IMPORTED_MODULE_1__kendo_component__["b" /* ButtonsModule */], __WEBPACK_IMPORTED_MODULE_1__kendo_component__["d" /* DatePickerModule */], __WEBPACK_IMPORTED_MODULE_1__kendo_component__["c" /* DialogModule */], __WEBPACK_IMPORTED_MODULE_1__kendo_component__["e" /* ExcelModule */], __WEBPACK_IMPORTED_MODULE_1__kendo_component__["f" /* GridModule */], __WEBPACK_IMPORTED_MODULE_1__kendo_component__["g" /* AutoCompleteModule */], __WEBPACK_IMPORTED_MODULE_1__kendo_component__["h" /* PDFExportModule */],
            __WEBPACK_IMPORTED_MODULE_2__common_pariscommon_Module__["a" /* ParisCommonModule */], __WEBPACK_IMPORTED_MODULE_3__common_loader_module__["a" /* LoaderModule */], __WEBPACK_IMPORTED_MODULE_6__flyoffsearch_flyoffsearch_module__["a" /* FlyoffSearchModule */],
            __WEBPACK_IMPORTED_MODULE_0__angular_component__["f" /* RouterModule */].forChild([{ path: '', component: __WEBPACK_IMPORTED_MODULE_4__revenuematrixres_component__["a" /* RevenueMatrixResComponent */] },
                { path: 'extract-report', component: __WEBPACK_IMPORTED_MODULE_5__extractreportres_component__["a" /* ExtractReportResComponent */] }])
        ],
        exports: [__WEBPACK_IMPORTED_MODULE_4__revenuematrixres_component__["a" /* RevenueMatrixResComponent */], __WEBPACK_IMPORTED_MODULE_5__extractreportres_component__["a" /* ExtractReportResComponent */]]
    })
], RevenueMatrixResModule);



/***/ }),

/***/ 2460:
/***/ (function(module, exports) {

module.exports = "<div class=\"split-widget\" [style.height.px]=\"splitHeight\">\r\n    <split direction=\"vertical\" [gutterSize]=\"spliterSepratorSize\" (dragEnd)=\"onDrag($event)\">\r\n        <split-area [size]=\"panSize\" #spliAreaHeight>\r\n            <div class=\"kendo-panel kendo-panel-default\">\r\n                <div class=\"kendo-panel-heading\">\r\n                    <b>Extract Revenue Matrix Report</b>\r\n                    <buttonpanel [PanelAccess]=\"buttonPanelAccess\"></buttonpanel>\r\n                </div>\r\n                <div class=\"kendo-panel-body view-panel\">\r\n                    <div class=\"inline-control min-width all-top\">\r\n                        <div class=\"inline-group\">\r\n                            <div class=\"form-group\">\r\n                                <div class=\"mask-text cust-text-focus\">\r\n                                    <multiselect [(dataSource)]=\"reportGroupList\" [(selectedValues)]=\"entity.selectedReportGroup\" class=\"cust-widget\" (OnValueChange)=\"onChangeReportGroup($event)\"></multiselect>\r\n                                    <label class=\"control-label\">Reporting Group</label>\r\n                                    <i class=\"bar\"></i>\r\n                                </div>\r\n                            </div>\r\n                        </div>\r\n                        <div class=\"inline-group\">\r\n                            <div class=\"form-group\">\r\n                                <div class=\"form-group\">\r\n                                    <div class=\"mask-text cust-text-focus\">\r\n                                        <datepicker name=\"periodEndDate\" id=\"periodEnd\" [(datepickerValue)]=\"entity.periodEndDate\" (onChange)=\"onChangePeriodEndDate($event)\" (onClear)=\"onClearPeriodEndDate($event)\" [(ngModel)]=\"entity.periodEndDateFormatted\" ngDefaultControl name=\"periodEndDate\" class=\"cust-widget\"></datepicker>\r\n                                        <label class=\"control-label\"> Period End</label>\r\n                                        <i class=\"bar\"></i>\r\n                                    </div>\r\n                                </div>\r\n                            </div>\r\n                        </div>\r\n                    </div>\r\n                    <div class=\"row\">\r\n                        <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                            <div class=\"form-group\">\r\n                                <div class=\"mask-text data-clear-button\">\r\n                                    <input type=\"text\" name=\"product\" inputfocus [(ngModel)]=\"entity.seriesTitle\" readonly />\r\n                                    <label class=\"control-label\" for=\"product\"> Family </label>\r\n                                    <span class=\"k-icon k-clear-value k-i-close\" title=\"clear\" (click)=\"clearFlyOffSearch($event,'product')\">\r\n                                    </span>\r\n                                    <span class=\"cust-side-btn\" (click)=\"openFlyoffSearch()\" title=\"Flyoff Search\">\r\n                                        <span class=\"k-icon k-i-find-and-replace\"></span>\r\n                                    </span>\r\n                                    <i class=\"bar\"></i>\r\n                                </div>\r\n                            </div>\r\n                        </div>\r\n                        <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                            <div class=\"form-group\">\r\n                                <div class=\"mask-text\">\r\n                                    <input type=\"text\" name=\"familyProduct\" inputfocus [(ngModel)]=\"entity.seasonTitle\" readonly />\r\n                                    <label class=\"control-label\">Product</label>\r\n                                    <i class=\"bar\"></i>\r\n                                </div>\r\n                            </div>\r\n                        </div>\r\n                        <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                            <div class=\"form-group\">\r\n                                <div class=\"mask-text\">\r\n                                    <input type=\"text\" name=\"issue\" inputfocus [(ngModel)]=\"entity.episodeTitle\" readonly />\r\n                                    <label class=\"control-label\">Issue</label>\r\n                                    <i class=\"bar\"></i>\r\n                                </div>\r\n                            </div>\r\n                        </div>\r\n                    </div>\r\n                </div>\r\n                <div class=\"kendo-panel-footer\">\r\n                    <div class=\"inline-control text-right\">\r\n                        <div class=\"inline-group\"><button (click)=\"onClickSubmit()\" [primary]=\"true\" kendoButton [disabled]=\"false\">Submit</button></div>\r\n                        <div class=\"inline-group\"><button (click)=\"onClickClear()\" kendoButton [disabled]=\"false\">Clear</button></div>\r\n                    </div>\r\n                </div>\r\n            </div>\r\n        </split-area>\r\n    </split>\r\n</div>\r\n<loader *ngIf=\"isLoading\"></loader>";

/***/ }),

/***/ 2461:
/***/ (function(module, exports) {

module.exports = "\r\nRevenueMatrix";

/***/ })

});
//# sourceMappingURL=43-chunk.js.map