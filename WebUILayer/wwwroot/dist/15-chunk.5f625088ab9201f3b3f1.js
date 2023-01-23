webpackJsonp([15],{

/***/ 1947:
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "a", function() { return StmtConversionComponent; });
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
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_9__angular_core__ = __webpack_require__(0);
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










var StmtConversionComponent = (function (_super) {
    __extends(StmtConversionComponent, _super);
    function StmtConversionComponent(_router, aservice, _message, toastr, vcr, toastrOptions, globalSettings, service, zone, autoservice) {
        var _this = _super.call(this, _router, aservice, _message, toastr, vcr, toastrOptions, service) || this;
        _this._router = _router;
        _this.aservice = aservice;
        _this._message = _message;
        _this.toastr = toastr;
        _this.vcr = vcr;
        _this.toastrOptions = toastrOptions;
        _this.globalSettings = globalSettings;
        _this.service = service;
        _this.zone = zone;
        _this.autoservice = autoservice;
        _this.isOpenedReportDlg = false;
        _this.isOpenInterestDlg = false;
        _this.isOpenConvDateDlg = false;
        _this.isOpenNPBEDlg = false;
        _this.itdCtrlAmtDisabled = false;
        _this.GridModel = [{ field: 'rowLabel', title: 'Description', width: 150, filterable: true, template: "rowLabel" },
            { field: 'sourceCode', title: 'Source Description', width: 150, filterable: true },
            { field: 'sourceAmount', title: 'Source Amount', width: 150, filterable: true, format: "{0:n2}", filter: 'numeric' },
            { field: 'itdAmount', title: 'Itd Amount', width: 150, filterable: true, format: "{0:n2}", filter: 'numeric' },
            { field: 'controlAmount', title: 'Control Amount', width: 150, filterable: true, format: "{0:n2}", filter: 'numeric' },
            { field: 'difference', title: 'Difference', width: 150, filterable: true, format: "{0:n2}", filter: 'numeric' },
        ];
        _this.isLoading = true;
        _this.entity = new Entity();
        _this.selectedMenuValue = '/participation/setup-stmt-conversion';
        _this.statementSetupMenuData.splice(6, 1);
        _this.config.rowCallback = _this.changeGridRowColor;
        _this.config.screenName = "Statement Conversion";
        _this.menuItems = [{ displayName: 'Back', index: 1, isEnable: true, shortCutKey: 'Alt + B' },
            { displayName: 'Source Update', index: 2, isEnable: true },
            { displayName: 'Report', index: 3, isEnable: true, shortCutKey: 'Alt + R' },
            { displayName: 'Conversion Dates', index: 4, isEnable: true, shortCutKey: 'Alt + D' },
            { displayName: 'Interest', index: 5, isEnable: true, shortCutKey: 'Alt + T' },
            { displayName: 'N / P Breakeven', index: 6, isEnable: true }];
        _this.searchModel = [];
        return _this;
    }
    StmtConversionComponent.prototype.ngOnInit = function () {
        this.setWindowAccessId(this.globalSettings);
        this.SetSpliterHeight(window.innerHeight);
        this.windowCurrentHeight = window.innerHeight;
        this.getData();
    };
    StmtConversionComponent.prototype.ngDoCheck = function () {
        this.SetSpliterHeight(window.innerHeight - this.naturalSrce);
        this.windowCurrentHeight = window.innerHeight;
        this.config.height = this.setGridViewHeight(50);
    };
    StmtConversionComponent.prototype.ngOnDestroy = function () {
        this.selectedMenuItem.menuItem.displayName = "";
    };
    StmtConversionComponent.prototype.getNaturalSourceHeight = function (e) {
        this.naturalSrce = e;
    };
    StmtConversionComponent.prototype.getData = function () {
        var _this = this;
        this.selectedMenuItem.menuItem.displayName = "";
        this.isLoading = true;
        if (localStorage.getItem("selectedSetupStmtNode")) {
            this.entity.stmtId = JSON.parse(localStorage.getItem("selectedSetupStmtNode")).rootId;
            __webpack_require__.i(__WEBPACK_IMPORTED_MODULE_8_rxjs_observable_forkJoin__["forkJoin"])([this.autoservice.GetListItemData({ itemValue: this.entity.stmtId }, "GetStmtConversionProductList"),
                this.service.GetData({ "contractId": this.entity.stmtId, "cGFlag": 'S' }, "SharedServices", "GetCotractGroupHeader")
            ]).subscribe(function (results) {
                _this.bindProductData(results[0]);
                _this.entity.conversionPeriodEnding = results[1].json().entity.conversionPeriodEnding;
                _this.conversionPeriodEnding = _this.entity.conversionPeriodEnding;
                _this.parisConversionDate = _this.entity.parisConversionDate = results[1].json().entity.parisConversionDate;
                if (_this.entity.conversionPeriodEnding || _this.entity.parisConversionDate)
                    _this.converted = true;
                else
                    _this.converted = false;
                _this.isLoading = false;
            }, function (errData) { _this.isLoading = false; });
        }
        else {
            this.showMessage('Please select a Contract Group');
            this.isLoading = false;
        }
    };
    StmtConversionComponent.prototype.postLoadGridData = function () {
        this.setButtonPanelAccess(true, true, true);
    };
    StmtConversionComponent.prototype.bindProductData = function (result) {
        this.productTypeData = result.json();
        if (localStorage.getItem("setupStmtConversionProductMetaData")) {
            this.entity.productId = JSON.parse(localStorage.getItem("setupStmtConversionProductMetaData")).productId;
            this.entity.selectedProductData = this.getItemData(this.productTypeData, this.entity.productId, null);
            localStorage.removeItem("setupStmtConversionProductMetaData");
        }
        else {
            this.entity.productId = this.getFirstItemValueFromContainer(this.productTypeData);
            this.entity.selectedProductData = this.getFirstItemDataFromContainer(this.productTypeData);
        }
        this.searchModel.productId = this.entity.productId;
        this.searchModel.selectedProductData = this.entity.selectedProductData;
        this.getGridData({ "StmtId": this.entity.stmtId, productId: this.entity.productId });
    };
    StmtConversionComponent.prototype.onProductChange = function (value) {
        this.entity.productId = value ? value : null;
        this.entity.selectedProductData = this.getItemData(this.productTypeData, value, null);
        this.searchModel.productId = this.entity.productId;
        this.searchModel.selectedProductData = this.entity.selectedProductData;
        this.setTogglePanel(true, false, false);
        this.ChangePanSizeToMax();
        this.mode = null;
        this.getGridData({ "StmtId": this.entity.stmtId, productId: this.entity.productId });
    };
    StmtConversionComponent.prototype.changeGridRowColor = function (context) {
        return { red: context.dataItem.stmtItemCode == null };
    };
    StmtConversionComponent.prototype.closeDlg = function () {
        this.selectedMenuItem.menuItem.displayName = "";
        this.isOpenedReportDlg = false;
        this.isOpenInterestDlg = false;
        this.isOpenConvDateDlg = false;
        this.isOpenNPBEDlg = false;
    };
    StmtConversionComponent.prototype.checkFormValid = function () {
        return true;
    };
    StmtConversionComponent.prototype.onMenuItemClicked = function (e) {
        var _this = this;
        if (!this.selectedRow && e.menuItem.displayName != "Back") {
            this.selectedMenuItem.menuItem.displayName = "";
            this.showMessage("Please select a cell to perform an action");
            return;
        }
        this.selectedMenuItem.menuItem.displayName = e.menuItem.displayName;
        this.selectedMenuItem.menuItem.isEnable = this.menuItems.length > 0 ? this.menuItems.find(function (i) { return i.displayName == _this.selectedMenuItem.menuItem.displayName; }) ? this.menuItems.find(function (i) { return i.displayName == _this.selectedMenuItem.menuItem.displayName; }).isEnable : false : false;
        if (this.selectedMenuItem.menuItem.isEnable)
            switch (e.menuItem.displayName) {
                case "Back":
                    {
                        this.zone.run(function () {
                            return _this._router.navigate(['/participation/setup-stmt']);
                        });
                        break;
                    }
                case "Source Update":
                    {
                        if (this.converted)
                            if (this.selectedRow) {
                                if (this.selectedRow.dataItem.stmtItemCode) {
                                    this.globalSettings.currentScreen.routelink = "/participation/setup-stmt-conversion-source-update";
                                    this.navigateToParentChildPage(this.globalSettings, this.zone);
                                }
                                else {
                                    this.selectedMenuItem.menuItem.displayName = "";
                                    this.showMessage('Please select a row which has an item associated with it');
                                }
                            }
                            else {
                                this.selectedMenuItem.menuItem.displayName = "";
                                this.showMessage('Please select a row');
                            }
                        else {
                            this.selectedMenuItem.menuItem.displayName = "";
                            this.showMessage("Please enter Conversion dates");
                        }
                        break;
                    }
                case "Report":
                    {
                        this.isOpenedReportDlg = true;
                        break;
                    }
                case "Conversion Dates":
                    {
                        this.isOpenConvDateDlg = true;
                        break;
                    }
                case "Interest":
                    {
                        if (this.converted)
                            this.isOpenInterestDlg = true;
                        else {
                            this.selectedMenuItem.menuItem.displayName = "";
                            this.showMessage("Please enter Conversion dates");
                        }
                        break;
                    }
                case "N / P Breakeven":
                    {
                        if (this.converted)
                            this.isOpenNPBEDlg = true;
                        else {
                            this.selectedMenuItem.menuItem.displayName = "";
                            this.showMessage("Please enter Conversion dates");
                        }
                        break;
                    }
                default:
            }
        else
            this.selectedMenuItem.menuItem.displayName = "";
    };
    StmtConversionComponent.prototype.onClickBack = function () {
        var _this = this;
        this.zone.run(function () {
            return _this._router.navigate(['/participation/setup-stmt']);
        });
    };
    StmtConversionComponent.prototype.onClickSourceUpdate = function () {
        if (this.converted)
            if (this.selectedRow) {
                if (this.selectedRow.dataItem.stmtItemCode) {
                    this.globalSettings.currentScreen.routelink = "/participation/setup-stmt-conversion-source-update";
                    this.navigateToParentChildPage(this.globalSettings, this.zone);
                }
                else {
                    this.showMessage('Please select a row which has an item associated with it');
                }
            }
            else {
                this.showMessage('Please select a row');
            }
        else {
            this.showMessage("Please enter Conversion dates");
        }
    };
    StmtConversionComponent.prototype.onClickReport = function () {
        this.isOpenedReportDlg = true;
    };
    StmtConversionComponent.prototype.onClickConversionDates = function () {
        this.isOpenConvDateDlg = true;
    };
    StmtConversionComponent.prototype.onClickInterest = function () {
        if (this.converted)
            this.isOpenInterestDlg = true;
        else {
            this.showMessage("Please enter Conversion dates");
        }
    };
    StmtConversionComponent.prototype.onClickNPBreakeven = function () {
        if (this.converted)
            this.isOpenNPBEDlg = true;
        else {
            this.showMessage("Please enter Conversion dates");
        }
    };
    StmtConversionComponent.prototype.postonSelectGridRow = function (e) {
        this.postGridRowClick(e);
    };
    StmtConversionComponent.prototype.postonDoubleClickGridRow = function (e) {
        this.postGridRowClick(e);
    };
    StmtConversionComponent.prototype.postGridRowClick = function (e) {
        this.searchModel.sourceCode = e.dataItem.sourceCode;
        this.entity.productId = this.searchModel.productId;
        this.entity.selectedProductData = this.searchModel.selectedProductData;
        if (this.converted && e.dataItem.stmtItemCode)
            this.buttonPanelAccess.AllowEdit = true;
        if (e.dataItem.sourceCode)
            this.itdCtrlAmtDisabled = true;
        else
            this.itdCtrlAmtDisabled = false;
        this.getGridSelectedRecord(this.entity);
        this.rowNbr = e.dataItem.rowNumber ? e.dataItem.rowNumber : this.selectedRow.rowIndex + 1;
        localStorage.setItem("setupStmtConversionMetaData", JSON.stringify({ "rowNumber": this.rowNbr, "itemCode": e.dataItem.stmtItemCode, "productId": this.searchModel.productId }));
    };
    StmtConversionComponent.prototype.postSelectedRecord = function () {
        this.entity.productId = this.searchModel.productId;
        this.entity.selectedProductData = this.searchModel.selectedProductData;
        this.entity.conversionPeriodEnding = this.convertDateToYYYYMMDDFormat(new Date(this.conversionPeriodEnding));
        if (!this.entity.rowNumber)
            this.entity.rowNumber = this.rowNbr;
    };
    StmtConversionComponent.prototype.onclickSaveSuccess = function (message) {
        if (message.status) {
            this.showToastrMessage(message.lastUserMessage, '', __WEBPACK_IMPORTED_MODULE_6__common_constants__["b" /* ToasterType */].Success);
            this.getData();
            this.closeDlg();
        }
        else
            this.showMessage(message.lastUserMessage, __WEBPACK_IMPORTED_MODULE_6__common_constants__["a" /* UserMessages */].showMessageTitle, message.userMessages);
    };
    StmtConversionComponent.prototype.onClickSave = function () {
        this.entity.sourceCode = this.searchModel.sourceCode;
        this.onClickSaveRecord(this.entity);
    };
    StmtConversionComponent.prototype.postInsertUpdateGrid = function () {
        this.getGridData({ "StmtId": this.entity.stmtId, productId: this.entity.productId });
    };
    StmtConversionComponent.prototype.onContractGroupSelect = function () {
        this.globalSettings.currentScreen.routelink = "/participation/setup-stmt-conversion";
        this.navigateToParentChildPage(this.globalSettings, this.zone);
    };
    StmtConversionComponent.prototype.closeChild = function () {
        this.selectedMenuItem.menuItem.displayName = "";
        this.close();
        if (this.selectedRow)
            this.onSelectGridRow(this.selectedRow);
    };
    StmtConversionComponent.prototype.handleShortcutKey = function (evt) {
        var _this = this;
        if (evt.altKey) {
            if (!evt)
                evt = event;
            evt.preventDefault();
            if (this.selectedMenuItem.menuItem.displayName == "") {
                switch (evt.keyCode) {
                    case __WEBPACK_IMPORTED_MODULE_6__common_constants__["v" /* KeyCodes */].B:
                        this.selectedMenuItem.menuItem.displayName = "Back";
                        this.selectedMenuItem.menuItem.isEnable = this.menuItems.length > 0 ? this.menuItems.find(function (i) { return i.displayName == _this.selectedMenuItem.menuItem.displayName; }) ? this.menuItems.find(function (i) { return i.displayName == _this.selectedMenuItem.menuItem.displayName; }).isEnable : false : false;
                        this.onMenuItemClicked(this.selectedMenuItem);
                        break;
                    case __WEBPACK_IMPORTED_MODULE_6__common_constants__["v" /* KeyCodes */].R:
                        this.selectedMenuItem.menuItem.displayName = "Report";
                        this.selectedMenuItem.menuItem.isEnable = this.menuItems.length > 0 ? this.menuItems.find(function (i) { return i.displayName == _this.selectedMenuItem.menuItem.displayName; }) ? this.menuItems.find(function (i) { return i.displayName == _this.selectedMenuItem.menuItem.displayName; }).isEnable : false : false;
                        this.selectedMenuItem.dataItem = this.selectedRow ? this.selectedRow.dataItem : "";
                        this.onMenuItemClicked(this.selectedMenuItem);
                        break;
                    case __WEBPACK_IMPORTED_MODULE_6__common_constants__["v" /* KeyCodes */].D:
                        this.selectedMenuItem.menuItem.displayName = "Conversion Dates";
                        this.selectedMenuItem.menuItem.isEnable = this.menuItems.length > 0 ? this.menuItems.find(function (i) { return i.displayName == _this.selectedMenuItem.menuItem.displayName; }) ? this.menuItems.find(function (i) { return i.displayName == _this.selectedMenuItem.menuItem.displayName; }).isEnable : false : false;
                        this.onMenuItemClicked(this.selectedMenuItem);
                        break;
                    case __WEBPACK_IMPORTED_MODULE_6__common_constants__["v" /* KeyCodes */].T:
                        this.selectedMenuItem.menuItem.displayName = "Interest";
                        this.selectedMenuItem.menuItem.isEnable = this.menuItems.length > 0 ? this.menuItems.find(function (i) { return i.displayName == _this.selectedMenuItem.menuItem.displayName; }) ? this.menuItems.find(function (i) { return i.displayName == _this.selectedMenuItem.menuItem.displayName; }).isEnable : false : false;
                        this.onMenuItemClicked(this.selectedMenuItem);
                        break;
                    default:
                }
            }
        }
    };
    return StmtConversionComponent;
}(__WEBPACK_IMPORTED_MODULE_2__common_base_component__["a" /* BaseComponent */]));
__decorate([
    __webpack_require__.i(__WEBPACK_IMPORTED_MODULE_9__angular_core__["HostListener"])('window:keydown', ['$event']),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], StmtConversionComponent.prototype, "handleShortcutKey", null);
StmtConversionComponent = __decorate([
    __webpack_require__.i(__WEBPACK_IMPORTED_MODULE_0__angular_component__["k" /* Component */])({
        selector: 'stmtconversion',
        template: __webpack_require__(2296),
        host: { '(window:resize)': 'onWindowResize($event)' }
    }),
    __metadata("design:paramtypes", [typeof (_a = typeof __WEBPACK_IMPORTED_MODULE_0__angular_component__["l" /* Router */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_0__angular_component__["l" /* Router */]) === "function" && _a || Object, typeof (_b = typeof __WEBPACK_IMPORTED_MODULE_3__providers_providers_component__["a" /* AuthenticationService */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_3__providers_providers_component__["a" /* AuthenticationService */]) === "function" && _b || Object, typeof (_c = typeof __WEBPACK_IMPORTED_MODULE_1__kendo_component__["j" /* DialogService */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_1__kendo_component__["j" /* DialogService */]) === "function" && _c || Object, typeof (_d = typeof __WEBPACK_IMPORTED_MODULE_5_ng2_toastr_ng2_toastr__["ToastsManager"] !== "undefined" && __WEBPACK_IMPORTED_MODULE_5_ng2_toastr_ng2_toastr__["ToastsManager"]) === "function" && _d || Object, typeof (_e = typeof __WEBPACK_IMPORTED_MODULE_0__angular_component__["m" /* ViewContainerRef */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_0__angular_component__["m" /* ViewContainerRef */]) === "function" && _e || Object, typeof (_f = typeof __WEBPACK_IMPORTED_MODULE_5_ng2_toastr_ng2_toastr__["ToastOptions"] !== "undefined" && __WEBPACK_IMPORTED_MODULE_5_ng2_toastr_ng2_toastr__["ToastOptions"]) === "function" && _f || Object, typeof (_g = typeof __WEBPACK_IMPORTED_MODULE_4__config_global_settings__["a" /* GlobalSettings */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_4__config_global_settings__["a" /* GlobalSettings */]) === "function" && _g || Object, typeof (_h = typeof __WEBPACK_IMPORTED_MODULE_3__providers_providers_component__["b" /* ParisDBService */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_3__providers_providers_component__["b" /* ParisDBService */]) === "function" && _h || Object, typeof (_j = typeof __WEBPACK_IMPORTED_MODULE_0__angular_component__["o" /* NgZone */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_0__angular_component__["o" /* NgZone */]) === "function" && _j || Object, typeof (_k = typeof __WEBPACK_IMPORTED_MODULE_7__providers_AutocompleteService__["a" /* AutocompleteService */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_7__providers_AutocompleteService__["a" /* AutocompleteService */]) === "function" && _k || Object])
], StmtConversionComponent);

var Entity = (function () {
    function Entity() {
        this.productId = null;
        this.selectedProductData = 'ALL';
        this.sourceAmount = null;
        this.itdAmount = null;
        this.controlAmount = null;
    }
    return Entity;
}());
var _a, _b, _c, _d, _e, _f, _g, _h, _j, _k;


/***/ }),

/***/ 1948:
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
Object.defineProperty(__webpack_exports__, "__esModule", { value: true });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "StmtConversionModule", function() { return StmtConversionModule; });
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_0__angular_component__ = __webpack_require__(49);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_1__common_participationcommon_module__ = __webpack_require__(1709);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_2__kendo_component__ = __webpack_require__(66);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_3__common_pariscommon_Module__ = __webpack_require__(422);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_4__directives_parisdirective_module__ = __webpack_require__(423);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_5__common_loader_module__ = __webpack_require__(253);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_6__stmtconversion_component__ = __webpack_require__(1947);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_7__stmtconversionreport_component__ = __webpack_require__(1952);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_8__stmtconversioninterest_component__ = __webpack_require__(1950);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_9__stmtconversionnpbe_component__ = __webpack_require__(1951);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_10__stmtconversiondates_component__ = __webpack_require__(1949);
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};











var StmtConversionModule = (function () {
    function StmtConversionModule() {
    }
    return StmtConversionModule;
}());
StmtConversionModule = __decorate([
    __webpack_require__.i(__WEBPACK_IMPORTED_MODULE_0__angular_component__["a" /* NgModule */])({
        declarations: [__WEBPACK_IMPORTED_MODULE_6__stmtconversion_component__["a" /* StmtConversionComponent */], __WEBPACK_IMPORTED_MODULE_7__stmtconversionreport_component__["a" /* StmtConversionReportComponent */], __WEBPACK_IMPORTED_MODULE_8__stmtconversioninterest_component__["a" /* SetupStmtConversionInterestComponent */], __WEBPACK_IMPORTED_MODULE_10__stmtconversiondates_component__["a" /* StmtConversionDateComponent */], __WEBPACK_IMPORTED_MODULE_9__stmtconversionnpbe_component__["a" /* StmtConversionNPBEComponent */]],
        imports: [__WEBPACK_IMPORTED_MODULE_0__angular_component__["b" /* FormsModule */], __WEBPACK_IMPORTED_MODULE_0__angular_component__["c" /* CommonModule */], __WEBPACK_IMPORTED_MODULE_0__angular_component__["d" /* AngularSplitModule */], __WEBPACK_IMPORTED_MODULE_0__angular_component__["e" /* AngularDraggableModule */],
            __WEBPACK_IMPORTED_MODULE_2__kendo_component__["a" /* InputsModule */], __WEBPACK_IMPORTED_MODULE_2__kendo_component__["b" /* ButtonsModule */], __WEBPACK_IMPORTED_MODULE_2__kendo_component__["d" /* DatePickerModule */], __WEBPACK_IMPORTED_MODULE_2__kendo_component__["c" /* DialogModule */], __WEBPACK_IMPORTED_MODULE_2__kendo_component__["e" /* ExcelModule */], __WEBPACK_IMPORTED_MODULE_2__kendo_component__["f" /* GridModule */], __WEBPACK_IMPORTED_MODULE_2__kendo_component__["g" /* AutoCompleteModule */], __WEBPACK_IMPORTED_MODULE_2__kendo_component__["h" /* PDFExportModule */],
            __WEBPACK_IMPORTED_MODULE_3__common_pariscommon_Module__["a" /* ParisCommonModule */], __WEBPACK_IMPORTED_MODULE_4__directives_parisdirective_module__["a" /* ParisDirectiveModule */], __WEBPACK_IMPORTED_MODULE_5__common_loader_module__["a" /* LoaderModule */], __WEBPACK_IMPORTED_MODULE_1__common_participationcommon_module__["a" /* ParticipationCommonModule */], __WEBPACK_IMPORTED_MODULE_0__angular_component__["f" /* RouterModule */].forChild([{ path: '', component: __WEBPACK_IMPORTED_MODULE_6__stmtconversion_component__["a" /* StmtConversionComponent */] }])],
        exports: [__WEBPACK_IMPORTED_MODULE_6__stmtconversion_component__["a" /* StmtConversionComponent */], __WEBPACK_IMPORTED_MODULE_7__stmtconversionreport_component__["a" /* StmtConversionReportComponent */], __WEBPACK_IMPORTED_MODULE_8__stmtconversioninterest_component__["a" /* SetupStmtConversionInterestComponent */], __WEBPACK_IMPORTED_MODULE_10__stmtconversiondates_component__["a" /* StmtConversionDateComponent */], __WEBPACK_IMPORTED_MODULE_9__stmtconversionnpbe_component__["a" /* StmtConversionNPBEComponent */]]
    })
], StmtConversionModule);



/***/ }),

/***/ 1949:
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "a", function() { return StmtConversionDateComponent; });
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_0__angular_component__ = __webpack_require__(49);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_1__kendo_component__ = __webpack_require__(66);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_2__common_base_component__ = __webpack_require__(17);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_3__providers_providers_component__ = __webpack_require__(7);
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








var StmtConversionDateComponent = (function (_super) {
    __extends(StmtConversionDateComponent, _super);
    function StmtConversionDateComponent(_router, aservice, _message, toastr, vcr, toastrOptions, globalSettings, service, zone, autoservice) {
        var _this = _super.call(this, _router, aservice, _message, toastr, vcr, toastrOptions, service) || this;
        _this._router = _router;
        _this.aservice = aservice;
        _this._message = _message;
        _this.toastr = toastr;
        _this.vcr = vcr;
        _this.toastrOptions = toastrOptions;
        _this.globalSettings = globalSettings;
        _this.service = service;
        _this.zone = zone;
        _this.autoservice = autoservice;
        _this.onSaveSuccess = new __WEBPACK_IMPORTED_MODULE_0__angular_component__["h" /* EventEmitter */]();
        _this.onclickCancel = new __WEBPACK_IMPORTED_MODULE_0__angular_component__["h" /* EventEmitter */]();
        _this.entity = new Entity();
        _this.controllerName = "StmtConversion";
        return _this;
    }
    StmtConversionDateComponent.prototype.ngOnInit = function () {
        this.setEntity();
        this.getSelectedRecord();
    };
    StmtConversionDateComponent.prototype.setEntity = function () {
        if (localStorage.getItem("selectedSetupStmtNode"))
            this.entity.stmtId = JSON.parse(localStorage.getItem("selectedSetupStmtNode")).nodeId1;
        this.entity.actionType = "ConvDate";
    };
    StmtConversionDateComponent.prototype.getSelectedRecord = function () {
        var _this = this;
        this.isLoading = true;
        __webpack_require__.i(__WEBPACK_IMPORTED_MODULE_7_rxjs_observable_forkJoin__["forkJoin"])([this.service.SearchDataForDetail({ StmtId: this.entity.stmtId, ActionType: this.entity.actionType, CallInd: "2" }, this.controllerName),
            this.service.SearchDataForDetail({ StmtId: this.entity.stmtId, ActionType: this.entity.actionType, CallInd: "1" }, "StmtConversion")]).subscribe(function (results) {
            if (results[0].json().message.status)
                _this.bindRecord(results[0].json().entity);
            if (results[1].json().message.status)
                _this.entity.stmtConversionDateEntity.processInd = results[1].json().entity.stmtConversionDateEntity.processInd;
            _this.isLoading = false;
        }, function (error) { this.isLoading = false; });
    };
    StmtConversionDateComponent.prototype.bindRecord = function (entity) {
        this.entity.stmtConversionDateEntity = entity.stmtConversionDateEntity;
        this.entity.stmtConversionDateEntity.selectedPeriodEndDate = this.ConvertToDateFormat(this.entity.stmtConversionDateEntity.periodEndDate);
        this.entity.stmtConversionDateEntity.selectedconversionDate = this.ConvertToDateFormat(this.entity.stmtConversionDateEntity.conversionDate);
        this.entity.stmtConversionDateEntity.selectedbreakevenDate = this.ConvertToDateFormat(this.entity.stmtConversionDateEntity.breakevenDate);
    };
    StmtConversionDateComponent.prototype.onClickSave = function () {
        var _this = this;
        this.isLoading = true;
        __webpack_require__.i(__WEBPACK_IMPORTED_MODULE_7_rxjs_observable_forkJoin__["forkJoin"])([this.service.GetData({ IsValidDate: (this.entity.stmtConversionDateEntity.selectedPeriodEndDate) ? this.convertDateToYYYYMMDDFormat(this.entity.stmtConversionDateEntity.selectedPeriodEndDate) : null }, "SharedServices", "GetDateValidationResult"),
            this.service.GetData({ IsValidDate: (this.entity.stmtConversionDateEntity.selectedconversionDate) ? this.convertDateToYYYYMMDDFormat(this.entity.stmtConversionDateEntity.selectedconversionDate) : null }, "SharedServices", "GetDateValidationResult"),
            this.service.GetData({ IsValidDate: (this.entity.stmtConversionDateEntity.selectedbreakevenDate) ? this.convertDateToYYYYMMDDFormat(this.entity.stmtConversionDateEntity.selectedbreakevenDate) : null }, "SharedServices", "GetDateValidationResult")
        ]).subscribe(function (results) {
            if (!results[0].json().entity) {
                _this.isLoading = false;
                _this.showMessage('Please enter a valid Statement Period ending Date').subscribe(function (result) {
                    _this.setFocusAfterValidation("periodEndDate");
                });
            }
            else if (!results[1].json().entity) {
                _this.isLoading = false;
                _this.showMessage("Please enter a valid Converted to PARIS date").subscribe(function (result) {
                    _this.setFocusAfterValidation("conversionDate");
                });
            }
            else if (!results[2].json().entity) {
                _this.isLoading = false;
                _this.showMessage("Please enter a valid Breakeven Date").subscribe(function (result) {
                    _this.setFocusAfterValidation("breakevenDate");
                });
            }
            else
                _this.saveRecord();
        }, function (error) { this.isLoading = false; });
    };
    StmtConversionDateComponent.prototype.saveRecord = function () {
        var _this = this;
        this.entity.flag = __WEBPACK_IMPORTED_MODULE_6__common_constants__["c" /* ActionFlags */].Update;
        this.service.InsertUpdateData(this.entity, this.controllerName).subscribe(function (result) {
            _this.message = result.json();
            if (_this.message.status) {
                _this.onSaveSuccess.emit(_this.message);
                _this.entity.stmtConversionDateEntity = null;
            }
            else {
                _this.showMessage(_this.message.lastUserMessage, __WEBPACK_IMPORTED_MODULE_6__common_constants__["a" /* UserMessages */].showMessageTitle, _this.message.userMessages);
                _this.disableSaveButton = false;
            }
            _this.isLoading = false;
        }, function (error) { this.isLoading = false; });
    };
    StmtConversionDateComponent.prototype.onperiodEndDateChange = function (value) {
        value = this.setLastDayOfMonth(value);
        this.entity.stmtConversionDateEntity.selectedPeriodEndDate = value;
        this.entity.stmtConversionDateEntity.periodEndDate = value ? this.ConvertToStringDateFormatFullLength(value) : null;
    };
    StmtConversionDateComponent.prototype.onconversionDateChange = function (value) {
        this.entity.stmtConversionDateEntity.selectedconversionDate = value;
        this.entity.stmtConversionDateEntity.conversionDate = value ? this.ConvertToStringDateFormatFullLength(value) : null;
    };
    StmtConversionDateComponent.prototype.onbreakevenDateChange = function (value) {
        this.entity.stmtConversionDateEntity.selectedbreakevenDate = value;
        this.entity.stmtConversionDateEntity.breakevenDate = value ? this.ConvertToStringDateFormatFullLength(value) : null;
    };
    StmtConversionDateComponent.prototype.onperiodEndDateClear = function (value) {
        this.entity.stmtConversionDateEntity.periodEndDate = this.entity.stmtConversionDateEntity.selectedPeriodEndDate = null;
    };
    StmtConversionDateComponent.prototype.onconversionDateClear = function (value) {
        this.entity.stmtConversionDateEntity.conversionDate = this.entity.stmtConversionDateEntity.selectedconversionDate = null;
    };
    StmtConversionDateComponent.prototype.onbreakevenDateClear = function (value) {
        this.entity.stmtConversionDateEntity.breakevenDate = this.entity.stmtConversionDateEntity.selectedbreakevenDate = null;
    };
    StmtConversionDateComponent.prototype.closeChild = function () {
        this.onclickCancel.emit();
    };
    return StmtConversionDateComponent;
}(__WEBPACK_IMPORTED_MODULE_2__common_base_component__["a" /* BaseComponent */]));
__decorate([
    __webpack_require__.i(__WEBPACK_IMPORTED_MODULE_0__angular_component__["j" /* Output */])('onSaveSuccess'),
    __metadata("design:type", Object)
], StmtConversionDateComponent.prototype, "onSaveSuccess", void 0);
__decorate([
    __webpack_require__.i(__WEBPACK_IMPORTED_MODULE_0__angular_component__["j" /* Output */])("onclickCancel"),
    __metadata("design:type", Object)
], StmtConversionDateComponent.prototype, "onclickCancel", void 0);
__decorate([
    __webpack_require__.i(__WEBPACK_IMPORTED_MODULE_0__angular_component__["i" /* Input */])("actionType"),
    __metadata("design:type", Object)
], StmtConversionDateComponent.prototype, "actionType", void 0);
__decorate([
    __webpack_require__.i(__WEBPACK_IMPORTED_MODULE_0__angular_component__["i" /* Input */])("disableFields"),
    __metadata("design:type", Object)
], StmtConversionDateComponent.prototype, "disableFields", void 0);
StmtConversionDateComponent = __decorate([
    __webpack_require__.i(__WEBPACK_IMPORTED_MODULE_0__angular_component__["k" /* Component */])({
        selector: 'stmtconversiondate',
        template: __webpack_require__(2297),
        host: { '(window:resize)': 'onWindowResize($event)' }
    }),
    __metadata("design:paramtypes", [typeof (_a = typeof __WEBPACK_IMPORTED_MODULE_0__angular_component__["l" /* Router */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_0__angular_component__["l" /* Router */]) === "function" && _a || Object, typeof (_b = typeof __WEBPACK_IMPORTED_MODULE_3__providers_providers_component__["a" /* AuthenticationService */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_3__providers_providers_component__["a" /* AuthenticationService */]) === "function" && _b || Object, typeof (_c = typeof __WEBPACK_IMPORTED_MODULE_1__kendo_component__["j" /* DialogService */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_1__kendo_component__["j" /* DialogService */]) === "function" && _c || Object, typeof (_d = typeof __WEBPACK_IMPORTED_MODULE_5_ng2_toastr_ng2_toastr__["ToastsManager"] !== "undefined" && __WEBPACK_IMPORTED_MODULE_5_ng2_toastr_ng2_toastr__["ToastsManager"]) === "function" && _d || Object, typeof (_e = typeof __WEBPACK_IMPORTED_MODULE_0__angular_component__["m" /* ViewContainerRef */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_0__angular_component__["m" /* ViewContainerRef */]) === "function" && _e || Object, typeof (_f = typeof __WEBPACK_IMPORTED_MODULE_5_ng2_toastr_ng2_toastr__["ToastOptions"] !== "undefined" && __WEBPACK_IMPORTED_MODULE_5_ng2_toastr_ng2_toastr__["ToastOptions"]) === "function" && _f || Object, typeof (_g = typeof __WEBPACK_IMPORTED_MODULE_4__config_global_settings__["a" /* GlobalSettings */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_4__config_global_settings__["a" /* GlobalSettings */]) === "function" && _g || Object, typeof (_h = typeof __WEBPACK_IMPORTED_MODULE_3__providers_providers_component__["b" /* ParisDBService */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_3__providers_providers_component__["b" /* ParisDBService */]) === "function" && _h || Object, typeof (_j = typeof __WEBPACK_IMPORTED_MODULE_0__angular_component__["o" /* NgZone */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_0__angular_component__["o" /* NgZone */]) === "function" && _j || Object, typeof (_k = typeof __WEBPACK_IMPORTED_MODULE_3__providers_providers_component__["c" /* AutocompleteService */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_3__providers_providers_component__["c" /* AutocompleteService */]) === "function" && _k || Object])
], StmtConversionDateComponent);

var Entity = (function () {
    function Entity() {
        this.stmtId = null;
        this.stmtConversionDateEntity = new StmtConversionDateEntity();
    }
    return Entity;
}());
var StmtConversionDateEntity = (function () {
    function StmtConversionDateEntity() {
    }
    return StmtConversionDateEntity;
}());
var _a, _b, _c, _d, _e, _f, _g, _h, _j, _k;


/***/ }),

/***/ 1950:
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "a", function() { return SetupStmtConversionInterestComponent; });
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_0__angular_component__ = __webpack_require__(49);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_1__common_base_component__ = __webpack_require__(17);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_2__providers_providers_component__ = __webpack_require__(7);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_3__kendo_component__ = __webpack_require__(66);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_4_ng2_toastr_ng2_toastr__ = __webpack_require__(11);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_4_ng2_toastr_ng2_toastr___default = __webpack_require__.n(__WEBPACK_IMPORTED_MODULE_4_ng2_toastr_ng2_toastr__);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_5__common_constants__ = __webpack_require__(13);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_6_rxjs_observable_forkJoin__ = __webpack_require__(118);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_6_rxjs_observable_forkJoin___default = __webpack_require__.n(__WEBPACK_IMPORTED_MODULE_6_rxjs_observable_forkJoin__);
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







var SetupStmtConversionInterestComponent = (function (_super) {
    __extends(SetupStmtConversionInterestComponent, _super);
    function SetupStmtConversionInterestComponent(router, aservice, _message, toastr, vcr, toastrOptions, service, autoservice) {
        var _this = _super.call(this, router, aservice, _message, toastr, vcr, toastrOptions, service) || this;
        _this.router = router;
        _this.aservice = aservice;
        _this._message = _message;
        _this.toastr = toastr;
        _this.vcr = vcr;
        _this.toastrOptions = toastrOptions;
        _this.service = service;
        _this.autoservice = autoservice;
        _this.onSaveSuccess = new __WEBPACK_IMPORTED_MODULE_0__angular_component__["h" /* EventEmitter */]();
        _this.onclickCancel = new __WEBPACK_IMPORTED_MODULE_0__angular_component__["h" /* EventEmitter */]();
        _this.entity = new Entity();
        return _this;
    }
    SetupStmtConversionInterestComponent.prototype.ngOnInit = function () {
        this.setEntity();
        this.getSelectedRecord();
    };
    SetupStmtConversionInterestComponent.prototype.setEntity = function () {
        if (localStorage.getItem("selectedSetupStmtNode"))
            this.entity.stmtId = JSON.parse(localStorage.getItem("selectedSetupStmtNode")).rootId;
        this.entity.actionType = "Interest";
    };
    SetupStmtConversionInterestComponent.prototype.getSelectedRecord = function () {
        var _this = this;
        this.isLoading = true;
        __webpack_require__.i(__WEBPACK_IMPORTED_MODULE_6_rxjs_observable_forkJoin__["forkJoin"])([this.service.SearchDataForDetail({ StmtId: this.entity.stmtId, actionType: "Interest" }, "StmtConversion"),
            this.service.GetData({ "contractId": this.entity.stmtId, "cGFlag": 'S' }, "SharedServices", "GetCotractGroupHeader")]).subscribe(function (results) {
            _this.bindHeaderRecord(results[1]);
            if (results[0].json().message.status)
                _this.setLocalvariables(results[0].json().entity);
            else {
                _this.showMessage(results[0].json().message.lastUserMessage, __WEBPACK_IMPORTED_MODULE_5__common_constants__["a" /* UserMessages */].showMessageTitle, results[0].json().message.userMessages);
                _this.onClickedCancel();
            }
            _this.isLoading = false;
        }, function (error) { this.isLoading = false; });
    };
    ;
    SetupStmtConversionInterestComponent.prototype.bindHeaderRecord = function (result) {
        if (result.json().message.status) {
            this.convertedDate = result.json().entity.conversionPeriodEnding;
        }
        else
            this.showMessage(result.json().message.lastUserMessage, __WEBPACK_IMPORTED_MODULE_5__common_constants__["a" /* UserMessages */].showMessageTitle, result.json().message.userMessages);
    };
    SetupStmtConversionInterestComponent.prototype.setLocalvariables = function (resultEntity) {
        this.entity.stmtConversionInterestEntity = resultEntity.stmtConversionInterestEntity;
        if (this.entity.stmtConversionInterestEntity.interestAsOfDateFormatted == null)
            this.entity.stmtConversionInterestEntity.interestAsOfDateFormatted = this.convertedDate;
        this.entity.stmtConversionInterestEntity.selectedInterestDate = this.ConvertToDateFormat(resultEntity.stmtConversionInterestEntity.interestAsOfDateFormatted);
        this.onConversionAmountChange();
        this.onAdministrativeFeeChange();
        this.onPrincipalChange();
        this.onInterestChange();
    };
    SetupStmtConversionInterestComponent.prototype.onInterestDateChange = function (value) {
        this.entity.stmtConversionInterestEntity.selectedInterestDate = value;
        this.entity.stmtConversionInterestEntity.interestAsOfDateFormatted = value ? this.ConvertToStringDateFormatFullLength(value) : null;
    };
    SetupStmtConversionInterestComponent.prototype.onInterestDateClear = function () {
        this.entity.stmtConversionInterestEntity.selectedInterestDate = this.entity.stmtConversionInterestEntity.interestAsOfDateFormatted = undefined;
    };
    SetupStmtConversionInterestComponent.prototype.onClickSave = function () {
        var _this = this;
        if (this.entity.stmtConversionInterestEntity.interestAsOfDateFormatted && !this.isValidDateRange("Interest As/Of Date", this.entity.stmtConversionInterestEntity.selectedInterestDate))
            return false;
        this.isLoading = true;
        this.service.GetData({ IsValidDate: this.convertDateToYYYYMMDDFormat(this.entity.stmtConversionInterestEntity.selectedInterestDate) }, "SharedServices", "GetDateValidationResult").subscribe(function (result) {
            if (!result.json().entity) {
                _this.isLoading = false;
                _this.showMessage('Please enter a valid Interest As/Of Date').subscribe(function (result) {
                    _this.setFocusAfterValidation("interestDate");
                    return;
                });
            }
            else {
                _this.isLoading = false;
                if (_this.entity.stmtConversionInterestEntity.applyRedPrincipalAndInterestSum) {
                    _this.showConfirmation('Prodcuers share doesnot tally with total. Do you want to save?').subscribe(function (result) {
                        _this.confirmResult = result;
                        if (_this.confirmResult.value) {
                            _this.saveData();
                        }
                    });
                }
                else
                    _this.saveData();
            }
        }, function (error) { this.isLoading = false; });
    };
    SetupStmtConversionInterestComponent.prototype.saveData = function () {
        var _this = this;
        this.isLoading = true;
        this.service.InsertUpdateData(this.entity, "StmtConversion").subscribe(function (result) {
            _this.message = result.json();
            if (_this.message.status)
                _this.onSaveSuccess.emit(_this.message);
            else {
                _this.showMessage(_this.message.lastUserMessage, __WEBPACK_IMPORTED_MODULE_5__common_constants__["a" /* UserMessages */].showMessageTitle, _this.message.userMessages);
                _this.disableSaveButton = false;
            }
            _this.isLoading = false;
        }, function (error) { this.isLoading = false; });
    };
    SetupStmtConversionInterestComponent.prototype.onConversionAmountChange = function () {
        if (this.entity.stmtConversionInterestEntity.participationsAmount == null)
            this.entity.stmtConversionInterestEntity.participationsAmount = 0;
        if (this.entity.stmtConversionInterestEntity.directCostAmount == null)
            this.entity.stmtConversionInterestEntity.directCostAmount = 0;
        if (this.entity.stmtConversionInterestEntity.intrestBfTermDealAmount == null)
            this.entity.stmtConversionInterestEntity.intrestBfTermDealAmount = 0;
        this.entity.stmtConversionInterestEntity.conversionAmountSum = 0;
        if (this.entity.stmtConversionInterestEntity.includeGrossPartIndicator)
            this.entity.stmtConversionInterestEntity.conversionAmountSum += this.entity.stmtConversionInterestEntity.participationsAmount;
        if (this.entity.stmtConversionInterestEntity.includeDircostIndicator)
            this.entity.stmtConversionInterestEntity.conversionAmountSum += this.entity.stmtConversionInterestEntity.directCostAmount;
        if (this.entity.stmtConversionInterestEntity.includeTermDealIndicator)
            this.entity.stmtConversionInterestEntity.conversionAmountSum += this.entity.stmtConversionInterestEntity.intrestBfTermDealAmount;
        this.CalculateTotalCostOfProductionSum();
    };
    SetupStmtConversionInterestComponent.prototype.onAdministrativeFeeChange = function () {
        if (this.entity.stmtConversionInterestEntity.interestbfPartAdmFee == null)
            this.entity.stmtConversionInterestEntity.interestbfPartAdmFee = 0;
        if (this.entity.stmtConversionInterestEntity.interestBfDirectCostFeeAmount == null)
            this.entity.stmtConversionInterestEntity.interestBfDirectCostFeeAmount = 0;
        if (this.entity.stmtConversionInterestEntity.interestBfTermDealFeeAmount == null)
            this.entity.stmtConversionInterestEntity.interestBfTermDealFeeAmount = 0;
        this.entity.stmtConversionInterestEntity.administrativeFeeSum = 0;
        if (this.entity.stmtConversionInterestEntity.includeGrossPartFeeIndicator)
            this.entity.stmtConversionInterestEntity.administrativeFeeSum += this.entity.stmtConversionInterestEntity.interestbfPartAdmFee;
        if (this.entity.stmtConversionInterestEntity.includeDirectCostFeeIndicator)
            this.entity.stmtConversionInterestEntity.administrativeFeeSum += this.entity.stmtConversionInterestEntity.interestBfDirectCostFeeAmount;
        if (this.entity.stmtConversionInterestEntity.includeTermDealFeeIndicator)
            this.entity.stmtConversionInterestEntity.administrativeFeeSum += this.entity.stmtConversionInterestEntity.interestBfTermDealFeeAmount;
        this.CalculateTotalCostOfProductionSum();
    };
    SetupStmtConversionInterestComponent.prototype.CalculateTotalCostOfProductionSum = function () {
        if (this.entity.stmtConversionInterestEntity.conversionAmountSum == null)
            this.entity.stmtConversionInterestEntity.conversionAmountSum = 0;
        if (this.entity.stmtConversionInterestEntity.administrativeFeeSum == null)
            this.entity.stmtConversionInterestEntity.administrativeFeeSum = 0;
        this.entity.stmtConversionInterestEntity.totalCostOfProductionSum = this.entity.stmtConversionInterestEntity.conversionAmountSum + this.entity.stmtConversionInterestEntity.administrativeFeeSum;
    };
    SetupStmtConversionInterestComponent.prototype.onPrincipalAndInterestChange = function () {
        if (this.entity.stmtConversionInterestEntity.interestBfRecoupedPrincipal == null)
            this.entity.stmtConversionInterestEntity.interestBfRecoupedPrincipal = 0;
        if (this.entity.stmtConversionInterestEntity.interestBfRecoupedInterest == null)
            this.entity.stmtConversionInterestEntity.interestBfRecoupedInterest = 0;
        if (this.entity.stmtConversionInterestEntity.producerShareAmount == null)
            this.entity.stmtConversionInterestEntity.producerShareAmount = 0;
        this.entity.stmtConversionInterestEntity.recoupedPrincipalAndInterestSum = this.entity.stmtConversionInterestEntity.interestBfRecoupedPrincipal + this.entity.stmtConversionInterestEntity.interestBfRecoupedInterest;
        if (((this.entity.stmtConversionInterestEntity.interestBfRecoupedPrincipal) + (this.entity.stmtConversionInterestEntity.interestBfRecoupedInterest)) != (this.entity.stmtConversionInterestEntity.producerShareAmount))
            this.entity.stmtConversionInterestEntity.applyRedPrincipalAndInterestSum = true;
        else
            this.entity.stmtConversionInterestEntity.applyRedPrincipalAndInterestSum = false;
    };
    SetupStmtConversionInterestComponent.prototype.onPrincipalChange = function () {
        if (this.entity.stmtConversionInterestEntity.interestBfRecoupedPrincipal == null)
            this.entity.stmtConversionInterestEntity.interestBfRecoupedPrincipal = 0;
        if (this.entity.stmtConversionInterestEntity.interestBfUnrecoupedPrincipal == null)
            this.entity.stmtConversionInterestEntity.interestBfUnrecoupedPrincipal = 0;
        this.entity.stmtConversionInterestEntity.principalSum = this.entity.stmtConversionInterestEntity.interestBfRecoupedPrincipal + this.entity.stmtConversionInterestEntity.interestBfUnrecoupedPrincipal;
        this.onPrincipalAndInterestChange();
    };
    SetupStmtConversionInterestComponent.prototype.onInterestChange = function () {
        if (this.entity.stmtConversionInterestEntity.interestBfRecoupedInterest == null)
            this.entity.stmtConversionInterestEntity.interestBfRecoupedInterest = 0;
        if (this.entity.stmtConversionInterestEntity.interestBfUnrecoupedInterest == null)
            this.entity.stmtConversionInterestEntity.interestBfUnrecoupedInterest = 0;
        this.entity.stmtConversionInterestEntity.interestSum = this.entity.stmtConversionInterestEntity.interestBfRecoupedInterest + this.entity.stmtConversionInterestEntity.interestBfUnrecoupedInterest;
        this.onPrincipalAndInterestChange();
    };
    SetupStmtConversionInterestComponent.prototype.onClickedCancel = function () {
        this.onclickCancel.emit();
    };
    return SetupStmtConversionInterestComponent;
}(__WEBPACK_IMPORTED_MODULE_1__common_base_component__["a" /* BaseComponent */]));
__decorate([
    __webpack_require__.i(__WEBPACK_IMPORTED_MODULE_0__angular_component__["i" /* Input */])("disableFields"),
    __metadata("design:type", Object)
], SetupStmtConversionInterestComponent.prototype, "disableFields", void 0);
__decorate([
    __webpack_require__.i(__WEBPACK_IMPORTED_MODULE_0__angular_component__["j" /* Output */])('onSaveSuccess'),
    __metadata("design:type", Object)
], SetupStmtConversionInterestComponent.prototype, "onSaveSuccess", void 0);
__decorate([
    __webpack_require__.i(__WEBPACK_IMPORTED_MODULE_0__angular_component__["j" /* Output */])('onclickCancel'),
    __metadata("design:type", Object)
], SetupStmtConversionInterestComponent.prototype, "onclickCancel", void 0);
SetupStmtConversionInterestComponent = __decorate([
    __webpack_require__.i(__WEBPACK_IMPORTED_MODULE_0__angular_component__["k" /* Component */])({
        selector: 'setupstmtconversioninterest',
        template: __webpack_require__(2298),
        host: { '(window:resize)': 'onWindowResize($event)' }
    }),
    __metadata("design:paramtypes", [typeof (_a = typeof __WEBPACK_IMPORTED_MODULE_0__angular_component__["l" /* Router */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_0__angular_component__["l" /* Router */]) === "function" && _a || Object, typeof (_b = typeof __WEBPACK_IMPORTED_MODULE_2__providers_providers_component__["a" /* AuthenticationService */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_2__providers_providers_component__["a" /* AuthenticationService */]) === "function" && _b || Object, typeof (_c = typeof __WEBPACK_IMPORTED_MODULE_3__kendo_component__["j" /* DialogService */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_3__kendo_component__["j" /* DialogService */]) === "function" && _c || Object, typeof (_d = typeof __WEBPACK_IMPORTED_MODULE_4_ng2_toastr_ng2_toastr__["ToastsManager"] !== "undefined" && __WEBPACK_IMPORTED_MODULE_4_ng2_toastr_ng2_toastr__["ToastsManager"]) === "function" && _d || Object, typeof (_e = typeof __WEBPACK_IMPORTED_MODULE_0__angular_component__["m" /* ViewContainerRef */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_0__angular_component__["m" /* ViewContainerRef */]) === "function" && _e || Object, typeof (_f = typeof __WEBPACK_IMPORTED_MODULE_4_ng2_toastr_ng2_toastr__["ToastOptions"] !== "undefined" && __WEBPACK_IMPORTED_MODULE_4_ng2_toastr_ng2_toastr__["ToastOptions"]) === "function" && _f || Object, typeof (_g = typeof __WEBPACK_IMPORTED_MODULE_2__providers_providers_component__["b" /* ParisDBService */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_2__providers_providers_component__["b" /* ParisDBService */]) === "function" && _g || Object, typeof (_h = typeof __WEBPACK_IMPORTED_MODULE_2__providers_providers_component__["c" /* AutocompleteService */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_2__providers_providers_component__["c" /* AutocompleteService */]) === "function" && _h || Object])
], SetupStmtConversionInterestComponent);

var Entity = (function () {
    function Entity() {
        this.stmtConversionInterestEntity = new StmtConversionInterestEntity();
    }
    return Entity;
}());
var StmtConversionInterestEntity = (function () {
    function StmtConversionInterestEntity() {
    }
    return StmtConversionInterestEntity;
}());
var _a, _b, _c, _d, _e, _f, _g, _h;


/***/ }),

/***/ 1951:
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "a", function() { return StmtConversionNPBEComponent; });
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_0__angular_component__ = __webpack_require__(49);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_1__kendo_component__ = __webpack_require__(66);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_2__common_base_component__ = __webpack_require__(17);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_3__providers_providers_component__ = __webpack_require__(7);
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








var StmtConversionNPBEComponent = (function (_super) {
    __extends(StmtConversionNPBEComponent, _super);
    function StmtConversionNPBEComponent(_router, aservice, _message, toastr, vcr, toastrOptions, globalSettings, service, zone, autoservice) {
        var _this = _super.call(this, _router, aservice, _message, toastr, vcr, toastrOptions, service) || this;
        _this._router = _router;
        _this.aservice = aservice;
        _this._message = _message;
        _this.toastr = toastr;
        _this.vcr = vcr;
        _this.toastrOptions = toastrOptions;
        _this.globalSettings = globalSettings;
        _this.service = service;
        _this.zone = zone;
        _this.autoservice = autoservice;
        _this.onSaveSuccess = new __WEBPACK_IMPORTED_MODULE_0__angular_component__["h" /* EventEmitter */]();
        _this.onclickCancel = new __WEBPACK_IMPORTED_MODULE_0__angular_component__["h" /* EventEmitter */]();
        _this.entity = new Entity();
        _this.controllerName = "StmtConversion";
        return _this;
    }
    StmtConversionNPBEComponent.prototype.ngOnInit = function () {
        this.setEntity();
        this.getSelectedRecord();
    };
    StmtConversionNPBEComponent.prototype.setEntity = function () {
        if (localStorage.getItem("selectedSetupStmtNode"))
            this.entity.stmtId = JSON.parse(localStorage.getItem("selectedSetupStmtNode")).nodeId1;
        this.entity.actionType = "Breakeven";
    };
    StmtConversionNPBEComponent.prototype.getSelectedRecord = function () {
        var _this = this;
        this.isLoading = true;
        __webpack_require__.i(__WEBPACK_IMPORTED_MODULE_7_rxjs_observable_forkJoin__["forkJoin"])([this.service.SearchDataForDetail({ StmtId: this.entity.stmtId, ActionType: this.entity.actionType }, this.controllerName)]).subscribe(function (results) {
            if (results[0].json().message.status) {
                _this.entity.stmtConversionNPBEEntity = results[0].json().entity.stmtConversionNPBEEntity;
                _this.entity.stmtConversionNPBEEntity.selectedbreakevenDate = _this.ConvertToDateFormat(_this.entity.stmtConversionNPBEEntity.breakevenDate);
            }
            else
                _this.showMessage(results[0].json().message.lastUserMessage, __WEBPACK_IMPORTED_MODULE_6__common_constants__["a" /* UserMessages */].showMessageTitle, results[0].json().message.userMessages);
            _this.isLoading = false;
        }, function (error) { this.isLoading = false; });
    };
    ;
    StmtConversionNPBEComponent.prototype.onClickSave = function () {
        var _this = this;
        this.isLoading = true;
        this.service.GetData({ IsValidDate: this.entity.stmtConversionNPBEEntity.selectedbreakevenDate ? this.convertDateToYYYYMMDDFormat(this.entity.stmtConversionNPBEEntity.selectedbreakevenDate) : null }, "SharedServices", "GetDateValidationResult").subscribe(function (result) {
            if (result.json().entity)
                _this.saveRecord();
            else {
                _this.showMessage("Please enter a valid Breakeven Date").subscribe(function (result) {
                    _this.setFocusAfterValidation("breakevenDate");
                });
                _this.isLoading = false;
            }
        }, function (errData) { _this.isLoading = false; });
    };
    StmtConversionNPBEComponent.prototype.saveRecord = function () {
        var _this = this;
        this.service.InsertUpdateData(this.entity, this.controllerName).subscribe(function (result) {
            _this.message = result.json();
            if (_this.message.status) {
                _this.onSaveSuccess.emit(_this.message);
                _this.entity.stmtConversionNPBEEntity = null;
            }
            else {
                _this.showMessage(_this.message.lastUserMessage, __WEBPACK_IMPORTED_MODULE_6__common_constants__["a" /* UserMessages */].showMessageTitle, _this.message.userMessages);
                _this.disableSaveButton = false;
            }
            _this.isLoading = false;
        }, function (error) { this.isLoading = false; });
    };
    StmtConversionNPBEComponent.prototype.onbreakevenDateChange = function (value) {
        this.entity.stmtConversionNPBEEntity.selectedbreakevenDate = value;
        this.entity.stmtConversionNPBEEntity.breakevenDate = value ? this.ConvertToStringDateFormatFullLength(value) : null;
    };
    StmtConversionNPBEComponent.prototype.onbreakevenDateClear = function (value) {
        this.entity.stmtConversionNPBEEntity.breakevenDate = this.entity.stmtConversionNPBEEntity.selectedbreakevenDate = null;
    };
    StmtConversionNPBEComponent.prototype.closeChild = function () {
        this.onclickCancel.emit();
    };
    return StmtConversionNPBEComponent;
}(__WEBPACK_IMPORTED_MODULE_2__common_base_component__["a" /* BaseComponent */]));
__decorate([
    __webpack_require__.i(__WEBPACK_IMPORTED_MODULE_0__angular_component__["i" /* Input */])("disableFields"),
    __metadata("design:type", Object)
], StmtConversionNPBEComponent.prototype, "disableFields", void 0);
__decorate([
    __webpack_require__.i(__WEBPACK_IMPORTED_MODULE_0__angular_component__["j" /* Output */])('onSaveSuccess'),
    __metadata("design:type", Object)
], StmtConversionNPBEComponent.prototype, "onSaveSuccess", void 0);
__decorate([
    __webpack_require__.i(__WEBPACK_IMPORTED_MODULE_0__angular_component__["j" /* Output */])("onclickCancel"),
    __metadata("design:type", Object)
], StmtConversionNPBEComponent.prototype, "onclickCancel", void 0);
StmtConversionNPBEComponent = __decorate([
    __webpack_require__.i(__WEBPACK_IMPORTED_MODULE_0__angular_component__["k" /* Component */])({
        selector: 'stmtconversionnpbe',
        template: __webpack_require__(2299),
        host: { '(window:resize)': 'onWindowResize($event)' }
    }),
    __metadata("design:paramtypes", [typeof (_a = typeof __WEBPACK_IMPORTED_MODULE_0__angular_component__["l" /* Router */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_0__angular_component__["l" /* Router */]) === "function" && _a || Object, typeof (_b = typeof __WEBPACK_IMPORTED_MODULE_3__providers_providers_component__["a" /* AuthenticationService */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_3__providers_providers_component__["a" /* AuthenticationService */]) === "function" && _b || Object, typeof (_c = typeof __WEBPACK_IMPORTED_MODULE_1__kendo_component__["j" /* DialogService */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_1__kendo_component__["j" /* DialogService */]) === "function" && _c || Object, typeof (_d = typeof __WEBPACK_IMPORTED_MODULE_5_ng2_toastr_ng2_toastr__["ToastsManager"] !== "undefined" && __WEBPACK_IMPORTED_MODULE_5_ng2_toastr_ng2_toastr__["ToastsManager"]) === "function" && _d || Object, typeof (_e = typeof __WEBPACK_IMPORTED_MODULE_0__angular_component__["m" /* ViewContainerRef */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_0__angular_component__["m" /* ViewContainerRef */]) === "function" && _e || Object, typeof (_f = typeof __WEBPACK_IMPORTED_MODULE_5_ng2_toastr_ng2_toastr__["ToastOptions"] !== "undefined" && __WEBPACK_IMPORTED_MODULE_5_ng2_toastr_ng2_toastr__["ToastOptions"]) === "function" && _f || Object, typeof (_g = typeof __WEBPACK_IMPORTED_MODULE_4__config_global_settings__["a" /* GlobalSettings */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_4__config_global_settings__["a" /* GlobalSettings */]) === "function" && _g || Object, typeof (_h = typeof __WEBPACK_IMPORTED_MODULE_3__providers_providers_component__["b" /* ParisDBService */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_3__providers_providers_component__["b" /* ParisDBService */]) === "function" && _h || Object, typeof (_j = typeof __WEBPACK_IMPORTED_MODULE_0__angular_component__["o" /* NgZone */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_0__angular_component__["o" /* NgZone */]) === "function" && _j || Object, typeof (_k = typeof __WEBPACK_IMPORTED_MODULE_3__providers_providers_component__["c" /* AutocompleteService */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_3__providers_providers_component__["c" /* AutocompleteService */]) === "function" && _k || Object])
], StmtConversionNPBEComponent);

var Entity = (function () {
    function Entity() {
        this.stmtId = null;
        this.stmtConversionNPBEEntity = new StmtConversionNPBEEntity();
    }
    return Entity;
}());
var StmtConversionNPBEEntity = (function () {
    function StmtConversionNPBEEntity() {
        this.breakevenGrspartAmt = null;
        this.brkAcctGrossAmt = null;
        this.breakevenDate = null;
    }
    return StmtConversionNPBEEntity;
}());
var _a, _b, _c, _d, _e, _f, _g, _h, _j, _k;


/***/ }),

/***/ 1952:
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "a", function() { return StmtConversionReportComponent; });
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_0__angular_component__ = __webpack_require__(49);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_1__kendo_component__ = __webpack_require__(66);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_2__common_base_component__ = __webpack_require__(17);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_3__providers_providers_component__ = __webpack_require__(7);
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








var StmtConversionReportComponent = (function (_super) {
    __extends(StmtConversionReportComponent, _super);
    function StmtConversionReportComponent(_router, aservice, _message, toastr, vcr, toastrOptions, globalSettings, service) {
        var _this = _super.call(this, _router, aservice, _message, toastr, vcr, toastrOptions, service) || this;
        _this._router = _router;
        _this.aservice = aservice;
        _this._message = _message;
        _this.toastr = toastr;
        _this.vcr = vcr;
        _this.toastrOptions = toastrOptions;
        _this.globalSettings = globalSettings;
        _this.service = service;
        _this.onclickCancel = new __WEBPACK_IMPORTED_MODULE_0__angular_component__["h" /* EventEmitter */]();
        _this.isLoading = true;
        _this.entity = new Entity();
        _this.controllerName = 'StmtConversion';
        return _this;
    }
    StmtConversionReportComponent.prototype.ngOnInit = function () {
        var _this = this;
        this.SetSpliterHeight(window.innerHeight);
        this.gridData = null;
        this.GridResult = null;
        var selectedSetupStmtNode = localStorage.getItem("selectedSetupStmtNode") ? JSON.parse(localStorage.getItem("selectedSetupStmtNode")) : null;
        __webpack_require__.i(__WEBPACK_IMPORTED_MODULE_7_rxjs_observable_forkJoin__["forkJoin"])([
            this.service.GetData({ "contractId": selectedSetupStmtNode.nodeId1, "cGFlag": 'S' }, "SharedServices", "GetCotractGroupHeader"),
            this.service.SearchData({ "stmtId": selectedSetupStmtNode.nodeId1, "conversionPeriodEnding": this.entity.dayId, "productId": this.entity.productId }, this.controllerName)
        ]).subscribe(function (results) {
            _this.bindHeaderRecord(results[0]);
            _this.bindGridRecord(results[1]);
            _this.isLoading = false;
        }, function (errData) { _this.isLoading = false; });
    };
    StmtConversionReportComponent.prototype.bindHeaderRecord = function (result) {
        if (result.json().message.status) {
            this.entity.headerData = result.json().entity;
        }
        else
            this.showMessage(result.json().message.lastUserMessage, __WEBPACK_IMPORTED_MODULE_6__common_constants__["a" /* UserMessages */].showMessageTitle, result.json().message.userMessages);
    };
    StmtConversionReportComponent.prototype.bindGridRecord = function (result) {
        if (result.json().message.status) {
            this.GridResult = result.json().entityList;
            this.GridResult.forEach(function (d) {
                d.sourceAmount = d.sourceAmount == null ? d.sourceAmount : Math.round(d.sourceAmount);
                d.itdAmount = d.itdAmount == null ? d.itdAmount : Math.round(d.itdAmount);
                d.controlAmount = d.controlAmount == null ? d.controlAmount : Math.round(d.controlAmount);
                d.difference = d.difference == null ? d.difference : Math.round(d.difference);
            });
        }
        else {
            this.showMessage(result.json().message.lastUserMessage, __WEBPACK_IMPORTED_MODULE_6__common_constants__["a" /* UserMessages */].showMessageTitle, result.json().message.userMessages);
        }
    };
    StmtConversionReportComponent.prototype.onClickClose = function () {
        this.onclickCancel.emit();
    };
    StmtConversionReportComponent.prototype.onClickSave = function () {
        if (this.GridResult) {
            this.pdf.saveAs('Conversion Report.pdf');
        }
    };
    return StmtConversionReportComponent;
}(__WEBPACK_IMPORTED_MODULE_2__common_base_component__["a" /* BaseComponent */]));
__decorate([
    __webpack_require__.i(__WEBPACK_IMPORTED_MODULE_0__angular_component__["q" /* ViewChild */])('pdf'),
    __metadata("design:type", Object)
], StmtConversionReportComponent.prototype, "pdf", void 0);
__decorate([
    __webpack_require__.i(__WEBPACK_IMPORTED_MODULE_0__angular_component__["j" /* Output */])('onclickCancel'),
    __metadata("design:type", Object)
], StmtConversionReportComponent.prototype, "onclickCancel", void 0);
StmtConversionReportComponent = __decorate([
    __webpack_require__.i(__WEBPACK_IMPORTED_MODULE_0__angular_component__["k" /* Component */])({
        selector: 'stmtconversionreport',
        template: __webpack_require__(2300),
        host: { '(window:resize)': 'onWindowResize($event)' },
        styles: ["\n        table.table > tbody > tr > td\n        {\n            white-space:pre;\n        }\n    "]
    }),
    __metadata("design:paramtypes", [typeof (_a = typeof __WEBPACK_IMPORTED_MODULE_0__angular_component__["l" /* Router */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_0__angular_component__["l" /* Router */]) === "function" && _a || Object, typeof (_b = typeof __WEBPACK_IMPORTED_MODULE_3__providers_providers_component__["a" /* AuthenticationService */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_3__providers_providers_component__["a" /* AuthenticationService */]) === "function" && _b || Object, typeof (_c = typeof __WEBPACK_IMPORTED_MODULE_1__kendo_component__["j" /* DialogService */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_1__kendo_component__["j" /* DialogService */]) === "function" && _c || Object, typeof (_d = typeof __WEBPACK_IMPORTED_MODULE_5_ng2_toastr_ng2_toastr__["ToastsManager"] !== "undefined" && __WEBPACK_IMPORTED_MODULE_5_ng2_toastr_ng2_toastr__["ToastsManager"]) === "function" && _d || Object, typeof (_e = typeof __WEBPACK_IMPORTED_MODULE_0__angular_component__["m" /* ViewContainerRef */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_0__angular_component__["m" /* ViewContainerRef */]) === "function" && _e || Object, typeof (_f = typeof __WEBPACK_IMPORTED_MODULE_5_ng2_toastr_ng2_toastr__["ToastOptions"] !== "undefined" && __WEBPACK_IMPORTED_MODULE_5_ng2_toastr_ng2_toastr__["ToastOptions"]) === "function" && _f || Object, typeof (_g = typeof __WEBPACK_IMPORTED_MODULE_4__config_global_settings__["a" /* GlobalSettings */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_4__config_global_settings__["a" /* GlobalSettings */]) === "function" && _g || Object, typeof (_h = typeof __WEBPACK_IMPORTED_MODULE_3__providers_providers_component__["b" /* ParisDBService */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_3__providers_providers_component__["b" /* ParisDBService */]) === "function" && _h || Object])
], StmtConversionReportComponent);

var Entity = (function () {
    function Entity() {
    }
    return Entity;
}());
var _a, _b, _c, _d, _e, _f, _g, _h;


/***/ }),

/***/ 2296:
/***/ (function(module, exports) {

module.exports = "<contract-search [menuData]=\"statementSetupMenuData\" (ondblClick)=\"ondContractGroupSelect($event)\" [selectedMenuValue]=\"selectedMenuValue\" (getNaturalSourceHeight)=\"getNaturalSourceHeight($event)\" [isSearchRequired]=\"'false'\">\r\n    <ng-container cp-extra-control>\r\n        <div class=\"row\">\r\n            <div class=\"col-xs-6 col-md-3\">\r\n                <strong class=\"vp-title\">Period Ending: </strong>\r\n                <p class=\"vp-value\">{{conversionPeriodEnding}}</p>\r\n            </div>\r\n            <div class=\"col-xs-6 col-md-3\">\r\n                <strong class=\"vp-title\">Converted to Paris: </strong>\r\n                <p class=\"vp-value\">{{parisConversionDate}}</p>\r\n            </div>\r\n        </div>\r\n    </ng-container>\r\n</contract-search>\r\n<div class=\"split-widget\" [style.height.px]=\"splitHeight\">\r\n    <split direction=\"vertical\" [gutterSize]=\"spliterSepratorSize\" (dragEnd)=\"onDrag($event)\">\r\n        <split-area [size]=\"panSize\" #spliAreaHeight>\r\n            <div class=\"kendo-panel kendo-panel-default\">\r\n                <div class=\"kendo-panel-heading\">\r\n                    <b>Statement Conversion</b>\r\n                    <buttonpanel [PanelAccess]=\"buttonPanelAccess\" (onClickAdd)=\"onClickAdd()\" (onClickUpdate)=\"onClickUpdateRecord()\"></buttonpanel>\r\n                </div>\r\n                <div class=\"kendo-panel-body\">\r\n                    <section class=\"top-result-ctrl\" #topResultCtrl>\r\n                        <div class=\"row view-panel\">\r\n                            <div class=\"col-xs-12 col-sm-6 col-md-2\">\r\n                                <div class=\"form-group\">\r\n                                    <div class=\"mask-text\">\r\n                                        <autocompletelist [(AutodataSource)]=\"productTypeData\" (onValueChange)=\"onProductChange($event)\" [(selectedValue)]=\"searchModel.selectedProductData\" [istoggle]=\"'true'\" class=\"cust-widget\"></autocompletelist>\r\n                                        <label class=\"control-label\"> Product</label>\r\n                                        <i class=\"bar\"></i>\r\n                                    </div>\r\n                                </div>\r\n                            </div>\r\n                            <div class=\"col-xs-12 col-sm-6 col-md-10\">\r\n                                <div class=\"form-group\">\r\n                                    <div class=\"inline-control\">\r\n                                        <div class=\"inline-group\">\r\n                                            <button (click)=\"onClickBack()\" kendoButton>Back</button>\r\n                                        </div>\r\n                                        <div class=\"inline-group\">\r\n                                            <button (click)=\"onClickSourceUpdate()\" kendoButton [primary]=\"true\">Source Update </button>\r\n                                        </div>\r\n                                        <div class=\"inline-group\">\r\n                                            <button (click)=\"onClickReport()\" kendoButton [primary]=\"true\" [disabled]=\"(GridResult == null) || (GridResult.length == 0)\">Report</button>\r\n                                        </div>\r\n                                        <div class=\"inline-group\">\r\n                                            <button (click)=\"onClickConversionDates()\" kendoButton [primary]=\"true\" [disabled]=\"(GridResult == null) || (GridResult.length == 0)\">Conversion Dates</button>\r\n                                        </div>\r\n                                        <div class=\"inline-group\">\r\n                                            <button (click)=\"onClickInterest()\" kendoButton [primary]=\"true\">Interest </button>\r\n                                        </div>\r\n                                        <div class=\"inline-group\">\r\n                                            <button (click)=\"onClickNPBreakeven()\" kendoButton [primary]=\"true\" [disabled]=\"(GridResult == null) || (GridResult.length == 0)\">N / P Breakeven</button>\r\n                                        </div>\r\n                                    </div>\r\n                                </div>\r\n                            </div>\r\n                        </div>\r\n                    </section>\r\n                    <div class=\"clearfix\"> </div>\r\n                    <div class=\"row\">\r\n                        <div class=\"col-xs-12\">\r\n                            <div class=\"fix-panel\">\r\n                                <gridview *ngIf=\"gridData\" [data]=\"gridData\" [config]=\"config\" [columns]=\"GridModel\" [state]=\"state\" (onSelectrow)=\"onSelectGridRow($event)\" (ondblClickrow)=\"onDoubleClickGridRow($event)\" (resetFilter)=\"resetFilter()\" (dataStateChange)=\"dataStateChange($event)\" preserveWHiteSpace=\"true\"></gridview>\r\n                            </div>\r\n                        </div>\r\n                    </div>\r\n                </div>\r\n            </div>\r\n        </split-area>\r\n        <split-area [size]=\"100-panSize\" *ngIf=\"togglePanel.showPanelUpdate || togglePanel.showPanelDetail\">\r\n            <div class=\"kendo-panel kendo-panel-default\" *ngIf=\"togglePanel.showPanelUpdate || togglePanel.showPanelDetail\">\r\n                <div class=\"kendo-panel-heading\" data-panel=\"data-panel\">\r\n                    <b>Conversion Detail</b>\r\n                    <span data-tooltip-left=\"Return\" class=\"pull-right p-btn-return \" (click)=\"onReturn();\">\r\n                        <i class=\"glyphicon glyphicon-share-alt\"> </i>\r\n                    </span>\r\n                    <span *ngIf=\"togglePanel.showPanelUpdate\" class=\" pull-right mode-label\">\r\n                        <small> Mode : </small>  <span class=\"label label-info\">{{mode}}</span>\r\n                    </span>\r\n                </div>\r\n                <div class=\"kendo-panel-body view-panel\">\r\n                    <div class=\"fix-panel\" [hidden]=\"togglePanel.showPanelUpdate\">\r\n                        <div class=\"row\">\r\n                            <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                                <strong class=\"vp-title\">Item ITD Amount:</strong>\r\n                                <p class=\"vp-value\">{{entity?.itdAmount}}</p>\r\n                            </div>\r\n                            <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                                <strong class=\"vp-title\">Conversion Source ITD Amount:</strong>\r\n                                <p class=\"vp-value\">{{entity?.sourceAmount}}</p>\r\n                            </div>\r\n                            <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                                <strong class=\"vp-title\">Control Amount:</strong>\r\n                                <p class=\"vp-value\">{{entity?.controlAmount}}</p>\r\n                            </div>\r\n                        </div>\r\n                    </div>\r\n                    <div class=\"ad-ed-panel\" [hidden]=\"!togglePanel.showPanelUpdate\">\r\n                        <div class=\"row\">\r\n                            <div class=\"col-xs-12 col-md-6 or-operator-wrap\">\r\n                                <div class=\"row\">\r\n                                    <div class=\"col-xs-12 col-sm-6\">\r\n                                        <div class=\"form-group\">\r\n                                            <div class=\"mask-text\">\r\n                                                <input name=\"itdAmount\" type=\"number\" #itdAmount=\"ngModel\" [(ngModel)]=\"entity.itdAmount\" maxlength=\"20\" inputfocus [disabled]=\"itdCtrlAmtDisabled\" />\r\n                                                <label class=\"control-label\" for=\"itdAmount\"> Item ITD Amount <i class=\"max-length-controller text-info\"></i></label>\r\n                                                <i class=\"bar\"></i>\r\n                                            </div>\r\n                                        </div>\r\n                                        <span class=\"or-operator\">\r\n                                            <strong> OR</strong>\r\n                                        </span>\r\n                                    </div>\r\n                                    <div class=\"col-xs-12 col-sm-6\">\r\n                                        <div class=\"form-group\">\r\n                                            <div class=\"mask-text\">\r\n                                                <input name=\"sourceAmount\" type=\"number\" #sourceAmount=\"ngModel\" [(ngModel)]=\"entity.sourceAmount\" maxlength=\"20\" inputfocus [disabled]=\"!itdCtrlAmtDisabled\" />\r\n                                                <label class=\"control-label\" for=\"sourceAmount\"> Conversion Source ITD Amount <i class=\"max-length-controller text-info\"></i></label>\r\n                                                <i class=\"bar\"></i>\r\n                                            </div>\r\n                                        </div>\r\n                                    </div>\r\n                                </div>\r\n                            </div>\r\n                            <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                                <div class=\"form-group\">\r\n                                    <div class=\"mask-text\">\r\n                                        <input name=\"controlAmount\" type=\"number\" #controlAmount=\"ngModel\" [(ngModel)]=\"entity.controlAmount\" maxlength=\"20\" inputfocus [disabled]=\"itdCtrlAmtDisabled\" />\r\n                                        <label class=\"control-label\" for=\"controlAmount\"> Control Amount <i class=\"max-length-controller text-info\"></i></label>\r\n                                        <i class=\"bar\"></i>\r\n                                    </div>\r\n                                </div>\r\n                            </div>\r\n                        </div>\r\n                    </div>\r\n                </div>\r\n                <div class=\"kendo-panel-footer\" *ngIf=\"togglePanel.showPanelUpdate\">\r\n                    <auditdetail *ngIf=\"entity.Flag==ActionFlags.Update\" [CreatedBy]=\"entity.createdby\" [CreatedOn]=\"entity.createdDate | date\" [ModifiedBy]=\"entity.revisedBy\" [ModifiedOn]=\"entity.revisedDate | date\"></auditdetail>\r\n                    <savecancelbuttonpanel [disableSaveButton]=\"!(entity.itdAmount || entity.controlAmount || entity.sourceAmount)  || disableSaveButton\" (onSaveClick)=\"onClickSave()\" (onCancelClick)=\"closeChild()\"></savecancelbuttonpanel>\r\n                </div>\r\n            </div>\r\n        </split-area>\r\n    </split>\r\n</div>\r\n\r\n<kendo-dialog title=\"Statement Conversion Report\" *ngIf=\"isOpenedReportDlg\" (close)=\"closeDlg()\" class=\"cust-kendo-dialog edit-dialog lg-dialog\" [ngDraggable]=\"draggable\" [handle]=\"myHandle\">\r\n    <div class=\"dlg-draggable \" #myHandle>\r\n    </div>\r\n    <stmtconversionreport (onclickCancel)=\"closeDlg()\"></stmtconversionreport>\r\n</kendo-dialog>\r\n\r\n<kendo-dialog title=\"Interest Conversion Detail\" *ngIf=\"isOpenInterestDlg\" (close)=\"closeDlg()\" class=\"cust-kendo-dialog edit-dialog lg-dialog\" [ngDraggable]=\"draggable\" [handle]=\"myHandle\">\r\n    <div class=\"dlg-draggable \" #myHandle>\r\n    </div>\r\n    <setupstmtconversioninterest *ngIf=\"isOpenInterestDlg\" [disableFields]=\"!actualButtonPanelMatrix?.AllowAdd\" (onSaveSuccess)=\"onclickSaveSuccess($event)\" (onclickCancel)=\"closeDlg()\"></setupstmtconversioninterest>\r\n</kendo-dialog>\r\n\r\n<kendo-dialog title=\"Conversion Dates Update\" *ngIf=\"isOpenConvDateDlg\" (close)=\"closeDlg()\" class=\"cust-kendo-dialog edit-dialog\" [ngDraggable]=\"draggable\" [handle]=\"myHandle\">\r\n    <div class=\"dlg-draggable \" #myHandle>\r\n    </div>\r\n    <stmtconversiondate *ngIf=\"isOpenConvDateDlg\" [disableFields]=\"!actualButtonPanelMatrix?.AllowAdd\" (onSaveSuccess)=\"onclickSaveSuccess($event)\" (onclickCancel)=\"closeDlg()\"></stmtconversiondate>\r\n</kendo-dialog>\r\n\r\n<kendo-dialog title=\"Breakeven Conversion Detail\" *ngIf=\"isOpenNPBEDlg\" (close)=\"closeDlg()\" class=\"cust-kendo-dialog edit-dialog lg-dialog\" [ngDraggable]=\"draggable\" [handle]=\"myHandle\">\r\n    <div class=\"dlg-draggable \" #myHandle>\r\n    </div>\r\n    <stmtconversionnpbe *ngIf=\"isOpenNPBEDlg\" [disableFields]=\"!actualButtonPanelMatrix?.AllowAdd\" (onSaveSuccess)=\"onclickSaveSuccess($event)\" (onclickCancel)=\"closeDlg()\"></stmtconversionnpbe>\r\n</kendo-dialog>\r\n\r\n<loader *ngIf=\"isLoading\"></loader>\r\n";

/***/ }),

/***/ 2297:
/***/ (function(module, exports) {

module.exports = "<div class=\"cust-kendo-content view-panel\">\r\n    <h5 class=\"h5\"><span>Statement Conversion Dates Detail</span></h5>\r\n    <div class=\"row\">\r\n        <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n            <div class=\"form-group\">\r\n                <div class=\"mask-text\">\r\n                    <datepicker id=\"periodEndDate\" name=\"periodEndDate\" [(datepickerValue)]=\"entity.stmtConversionDateEntity.selectedPeriodEndDate\" (onChange)=\"onperiodEndDateChange($event)\" (onClear)=\"onperiodEndDateClear($event)\" [(ngModel)]=\"entity.stmtConversionDateEntity.periodEndDate\" [isDisabled]=\"disableFields\" ngDefaultControl class=\"cust-datepicker cust-widget\"></datepicker>\r\n                    <label class=\"control-label\">Statement Period Ending</label>\r\n                    <i class=\"bar\"></i>\r\n                </div>\r\n            </div>\r\n        </div>\r\n        <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n            <div class=\"form-group\">\r\n                <div class=\"mask-text focused cust-widget\">\r\n                    <kendo-numerictextbox name=\"convStmtNbr\" [value]=\"entity.stmtConversionDateEntity.convStmtNbr\" [format]=\"'#'\" [min]=\"-999\" [max]=\"9999\" [step]=\"1\" [autoCorrect]=\"true\" [(ngModel)]=\"entity.stmtConversionDateEntity.convStmtNbr\" [disabled]=\"disableFields\">\r\n                    </kendo-numerictextbox>\r\n                    <label class=\"control-label\">Statement Number </label>\r\n                    <i class=\"bar\"></i>\r\n                </div>\r\n            </div>\r\n        </div>\r\n        <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n            <div class=\"form-group\">\r\n                <div class=\"mask-text\">\r\n                    <datepicker id=\"conversionDate\" name=\"conversionDate\" [(datepickerValue)]=\"entity.stmtConversionDateEntity.selectedconversionDate\" (onChange)=\"onconversionDateChange($event)\" (onClear)=\"onconversionDateClear($event)\" [(ngModel)]=\"entity.stmtConversionDateEntity.conversionDate\"  [isDisabled]=\"disableFields\" ngDefaultControl class=\"cust-datepicker cust-widget\"></datepicker>\r\n                    <label class=\"control-label\">Converted to Paris on </label>\r\n                    <i class=\"bar\"></i>\r\n                </div>\r\n            </div>\r\n        </div>\r\n        <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n            <div class=\"form-group\">\r\n                <div class=\"mask-text\">\r\n                    <datepicker id=\"breakevenDate\" name=\"breakevenDate\" [(datepickerValue)]=\"entity.stmtConversionDateEntity.selectedbreakevenDate\" (onChange)=\"onbreakevenDateChange($event)\" (onClear)=\"onbreakevenDateClear($event)\" [(ngModel)]=\"entity.stmtConversionDateEntity.breakevenDate\"  [isDisabled]=\"disableFields\" ngDefaultControl class=\"cust-datepicker cust-widget\"></datepicker>\r\n                    <label class=\"control-label\">Breakeven Date</label>\r\n                    <i class=\"bar\"></i>\r\n                </div>\r\n            </div>\r\n        </div>\r\n    </div>\r\n</div>\r\n<div class=\"cust-kendo-dialog-buttons\">\r\n    <savecancelbuttonpanel [disableSaveButton]=\"entity.stmtConversionDateEntity.processInd == 'YES' || disableFields\" (onSaveClick)=\"onClickSave()\" (onCancelClick)=\"closeChild()\"></savecancelbuttonpanel>\r\n</div>\r\n<loader *ngIf=\"isLoading\"></loader>\r\n\r\n";

/***/ }),

/***/ 2298:
/***/ (function(module, exports) {

module.exports = "<div class=\"cust-kendo-content minHeight view-panel\">\r\n    <section class=\"top-result-ctrl\" #topResultCtrl> </section>\r\n    <h5 class=\"h5\"> <span> Interest As/Of Date </span></h5>\r\n    <div class=\"row\">\r\n        <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n            <div class=\"form-group\">\r\n                <div class=\"mask-text cust-text-focus\">\r\n                    <datepicker id=\"interestDate\" [(datepickerValue)]=\"entity.stmtConversionInterestEntity.selectedInterestDate\" (onChange)=\"onInterestDateChange($event)\" (onClear)=\"onInterestDateClear($event)\" [(ngModel)]=\"entity.stmtConversionInterestEntity.interestAsOfDateFormatted\" [isDisabled]=\"disableFields\" ngDefaultControl name=\"interestDate\" class=\" cust-widget\" required></datepicker>\r\n                    <label class=\"control-label\"> Interest As/Of Date<span class=\"k-required\"> * </span> </label>\r\n                    <i class=\"bar\"></i>\r\n                </div>\r\n            </div>\r\n        </div>\r\n    </div>\r\n    <h5 class=\"h5\"> <span>Total Cost Of Production</span></h5>\r\n    <div class=\"visible-md-inline visible-lg-inline\">\r\n        <div class=\"row\">\r\n            <div class=\"col-xs-12 col-md-2\">\r\n            </div>\r\n            <div class=\"col-xs-12 col-md-3\">\r\n                <div class=\"row\">\r\n                    <div class=\"col-xs-12 col-md-10\">\r\n                        <div class=\"row\">\r\n                            <div class=\"col-xs-4\">\r\n                            </div>\r\n                            <div class=\"col-xs-8 col-md-12\">\r\n                            </div>\r\n                        </div>\r\n                    </div>\r\n                    <div class=\"col-xs-12 col-md-2\">\r\n                        <div class=\"row\">\r\n                            <div class=\"col-xs-4\">\r\n                            </div>\r\n                            <div class=\"col-xs-8 col-md-12\">\r\n                                <div class=\"form-group text-center\">\r\n                                    <span data-tooltip-top=\"Subject to Interest\">\r\n                                        <i class=\"k-icon k-i-information text-info\"> </i>\r\n                                    </span>\r\n                                </div>\r\n                            </div>\r\n                        </div>\r\n                    </div>\r\n                </div>\r\n            </div>\r\n            <div class=\"col-xs-12 col-md-3\">\r\n                <div class=\"row\">\r\n                    <div class=\"col-xs-12 col-md-10\">\r\n                        <div class=\"row\">\r\n                            <div class=\"col-xs-4\">\r\n                            </div>\r\n                            <div class=\"col-xs-8 col-md-12\">\r\n                            </div>\r\n                        </div>\r\n                    </div>\r\n                    <div class=\"col-xs-12 col-md-2\">\r\n                        <div class=\"row\">\r\n                            <div class=\"col-xs-4\">\r\n                            </div>\r\n                            <div class=\"col-xs-8 col-md-12\">\r\n                                <div class=\"form-group\">\r\n                                    <span data-tooltip-top=\"Subject to Interest\">\r\n                                        <i class=\"k-icon k-i-information text-info\"> </i>\r\n                                    </span>\r\n                                </div>\r\n                            </div>\r\n                        </div>\r\n                    </div>\r\n                </div>\r\n            </div>\r\n        </div>\r\n    </div>\r\n    <div class=\"row\">\r\n        <div class=\"col-xs-12 col-md-2\">\r\n            <div class=\"form-group\">\r\n                <label class=\"control pad0\">Participations:</label>\r\n            </div>\r\n        </div>\r\n        <div class=\"col-xs-12 col-md-3\">\r\n            <div class=\"row\">\r\n                <div class=\"col-xs-12 col-md-10\">\r\n                    <div class=\"row\">\r\n                        <div class=\"col-xs-12\">\r\n                            <div class=\"form-group\">\r\n                                <div class=\"mask-text cust-text-focus cust-widget\">\r\n                                    <kendo-numerictextbox [format]=\"'#'\" [value]=\"entity.stmtConversionInterestEntity.participationsAmount\" [min]=\"-999999999999\" [max]=\"999999999999\" [autoCorrect]=\"true\" [(ngModel)]=\"entity.stmtConversionInterestEntity.participationsAmount\" (valueChange)=\"onConversionAmountChange($event)\" [disabled]=\"disableFields\">\r\n                                    </kendo-numerictextbox>\r\n                                    <label class=\"control-label\"> Conversion Amount </label>\r\n                                    <i class=\"bar\"></i>\r\n                                </div>\r\n                            </div>\r\n                        </div>\r\n                    </div>\r\n                </div>\r\n                <div class=\"col-xs-12 col-md-2\">\r\n                    <div class=\"row\">\r\n                        <div class=\"col-xs-4 visible-xs-inline visible-sm-inline\">\r\n                            <div class=\"form-group\">\r\n                                <label class=\"control pad0\">\r\n                                    Subject to Interest\r\n                                </label>\r\n                            </div>\r\n                        </div>\r\n                        <div class=\"col-xs-8 col-md-12\">\r\n                            <div class=\"form-group\">\r\n                                <label class=\"control control-checkbox\">\r\n                                    <input type=\"checkbox\" name=\"participationAmount\" [checked]=\"entity.stmtConversionInterestEntity.includeGrossPartIndicator\" [(ngModel)]=\"entity.stmtConversionInterestEntity.includeGrossPartIndicator\" [disabled]=\"true\">\r\n                                    <div class=\"control-indicator\"></div>\r\n                                </label>\r\n                            </div>\r\n                        </div>\r\n                    </div>\r\n                </div>\r\n            </div>\r\n        </div>\r\n        <div class=\"col-xs-12 col-md-3\">\r\n            <div class=\"row\">\r\n                <div class=\"col-xs-12 col-md-10\">\r\n                    <div class=\"row\">\r\n                        <div class=\"col-xs-12\">\r\n                            <div class=\"form-group\">\r\n                                <div class=\"mask-text cust-text-focus cust-widget\">\r\n                                    <kendo-numerictextbox [format]=\"'#'\" [value]=\"entity.stmtConversionInterestEntity.interestbfPartAdmFee\" [min]=\"-999999999999\" [max]=\"999999999999\" [autoCorrect]=\"true\" [(ngModel)]=\"entity.stmtConversionInterestEntity.interestbfPartAdmFee\" (valueChange)=\"onAdministrativeFeeChange($event)\" [disabled]=\"disableFields\">\r\n                                    </kendo-numerictextbox>\r\n                                    <label class=\"control-label\"> Administrative Fee </label>\r\n                                    <i class=\"bar\"></i>\r\n                                </div>\r\n                            </div>\r\n                        </div>\r\n                    </div>\r\n                </div>\r\n                <div class=\"col-xs-12 col-md-2\">\r\n                    <div class=\"row\">\r\n                        <div class=\"col-xs-4 visible-xs-inline visible-sm-inline\">\r\n                            <div class=\"form-group\">\r\n                                <label class=\"control pad0\">\r\n                                    Subject to Interest\r\n                                </label>\r\n                            </div>\r\n                        </div>\r\n                        <div class=\"col-xs-8 col-md-10\">\r\n                            <div class=\"form-group\">\r\n                                <label class=\"control control-checkbox\">\r\n                                    <input type=\"checkbox\" name=\"participationFee\" [checked]=\"entity.stmtConversionInterestEntity.includeGrossPartFeeIndicator\" [(ngModel)]=\"entity.stmtConversionInterestEntity.includeGrossPartFeeIndicator\" [disabled]=\"true\">\r\n                                    <div class=\"control-indicator\"></div>\r\n                                </label>\r\n                            </div>\r\n                        </div>\r\n                    </div>\r\n                </div>\r\n            </div>\r\n        </div>\r\n    </div>\r\n    <div class=\"row short-divider  visible-xs-inline visible-sm-inline\">\r\n        <hr />\r\n    </div>\r\n    <div class=\"row\">\r\n        <div class=\"col-xs-12 col-md-2\">\r\n            <div class=\"form-group\">\r\n                <label class=\"control pad0\"> Direct Cost :</label>\r\n            </div>\r\n        </div>\r\n        <div class=\"col-xs-12 col-md-3\">\r\n            <div class=\"row\">\r\n                <div class=\"col-xs-12 col-md-10\">\r\n                    <div class=\"row\">\r\n                        <div class=\"col-xs-12\">\r\n                            <div class=\"form-group\">\r\n                                <div class=\"mask-text cust-text-focus cust-widget\">\r\n                                    <kendo-numerictextbox [format]=\"'#'\" [value]=\"entity.stmtConversionInterestEntity.directCostAmount\" [min]=\"-999999999999\" [max]=\"999999999999\" [autoCorrect]=\"true\" [(ngModel)]=\"entity.stmtConversionInterestEntity.directCostAmount\" (valueChange)=\"onConversionAmountChange($event)\" [disabled]=\"disableFields\">\r\n                                    </kendo-numerictextbox>\r\n                                    <label class=\"control-label\"> Conversion Amount </label>\r\n                                    <i class=\"bar\"></i>\r\n                                </div>\r\n                            </div>\r\n                        </div>\r\n                    </div>\r\n                </div>\r\n                <div class=\"col-xs-12 col-md-2\">\r\n                    <div class=\"row\">\r\n                        <div class=\"col-xs-4 visible-xs-inline visible-sm-inline\">\r\n                            <div class=\"form-group\">\r\n                                <label class=\"control pad0\">\r\n                                    Subject to Interest\r\n                                </label>\r\n                            </div>\r\n                        </div>\r\n                        <div class=\"col-xs-8 col-md-12\">\r\n                            <div class=\"form-group\">\r\n                                <label class=\"control control-checkbox\">\r\n                                    <input type=\"checkbox\" name=\"dircostAmount\" [checked]=\"entity.stmtConversionInterestEntity.includeDircostIndicator\" [(ngModel)]=\"entity.stmtConversionInterestEntity.includeDircostIndicator\" [disabled]=\"true\" />\r\n                                    <div class=\"control-indicator\"></div>\r\n                                </label>\r\n                            </div>\r\n                        </div>\r\n                    </div>\r\n                </div>\r\n            </div>\r\n        </div>\r\n        <div class=\"col-xs-12 col-md-3\">\r\n            <div class=\"row\">\r\n                <div class=\"col-xs-12 col-md-10\">\r\n                    <div class=\"row\">\r\n                        <div class=\"col-xs-12\">\r\n                            <div class=\"form-group\">\r\n                                <div class=\"mask-text cust-text-focus cust-widget\">\r\n                                    <kendo-numerictextbox [format]=\"'#'\" [value]=\"entity.stmtConversionInterestEntity.interestBfDirectCostFeeAmount\" [min]=\"-999999999999\" [max]=\"999999999999\" [autoCorrect]=\"true\" [(ngModel)]=\"entity.stmtConversionInterestEntity.interestBfDirectCostFeeAmount\" (valueChange)=\"onAdministrativeFeeChange($event)\" [disabled]=\"disableFields\">\r\n                                    </kendo-numerictextbox>\r\n                                    <label class=\"control-label\"> Administrative Fee </label>\r\n                                    <i class=\"bar\"></i>\r\n                                </div>\r\n                            </div>\r\n                        </div>\r\n                    </div>\r\n                </div>\r\n                <div class=\"col-xs-12 col-md-2\">\r\n                    <div class=\"row\">\r\n                        <div class=\"col-xs-4 visible-xs-inline visible-sm-inline\">\r\n                            <div class=\"form-group\">\r\n                                <label class=\"control pad0\">\r\n                                    Subject to Interest\r\n                                </label>\r\n                            </div>\r\n                        </div>\r\n                        <div class=\"col-xs-8 col-md-12\">\r\n                            <div class=\"form-group\">\r\n                                <label class=\"control control-checkbox\">\r\n                                    <input type=\"checkbox\" name=\"dircostFee\" [checked]=\"entity.stmtConversionInterestEntity.includeDirectCostFeeIndicator\" [(ngModel)]=\"entity.stmtConversionInterestEntity.includeDirectCostFeeIndicator\" [disabled]=\"true\" />\r\n                                    <div class=\"control-indicator\"></div>\r\n                                </label>\r\n                            </div>\r\n                        </div>\r\n                    </div>\r\n                </div>\r\n            </div>\r\n        </div>\r\n    </div>\r\n\r\n    <div class=\"row short-divider  visible-xs-inline visible-sm-inline\">\r\n        <hr />\r\n    </div>\r\n    <div class=\"row\">\r\n        <div class=\"col-xs-12 col-md-2\">\r\n            <div class=\"form-group\">\r\n                <label class=\"control pad0\"> Term Deal Cost :</label>\r\n            </div>\r\n        </div>\r\n        <div class=\"col-xs-12 col-md-3\">\r\n            <div class=\"row\">\r\n                <div class=\"col-xs-12 col-md-10\">\r\n                    <div class=\"row\">\r\n                        <div class=\"col-xs-12\">\r\n                            <div class=\"form-group\">\r\n                                <div class=\"mask-text cust-text-focus cust-widget\">\r\n                                    <kendo-numerictextbox [format]=\"'#'\" [value]=\"entity.stmtConversionInterestEntity.intrestBfTermDealAmount\" [min]=\"-999999999999\" [max]=\"999999999999\" [autoCorrect]=\"true\" [(ngModel)]=\"entity.stmtConversionInterestEntity.intrestBfTermDealAmount\" (valueChange)=\"onConversionAmountChange($event)\" [disabled]=\"disableFields\">\r\n                                    </kendo-numerictextbox>\r\n                                    <label class=\"control-label\"> Conversion Amount </label>\r\n                                    <i class=\"bar\"></i>\r\n                                </div>\r\n                            </div>\r\n                        </div>\r\n                    </div>\r\n                </div>\r\n                <div class=\"col-xs-12 col-md-2\">\r\n                    <div class=\"row\">\r\n                        <div class=\"col-xs-4 visible-xs-inline visible-sm-inline\">\r\n                            <div class=\"form-group\">\r\n                                <label class=\"control pad0\">\r\n                                    Subject to Interest\r\n                                </label>\r\n                            </div>\r\n                        </div>\r\n                        <div class=\"col-xs-8 col-md-12\">\r\n                            <div class=\"form-group\">\r\n                                <label class=\"control control-checkbox\">\r\n                                    <input type=\"checkbox\" name=\"termdealAmount\" [checked]=\"entity.stmtConversionInterestEntity.includeTermDealIndicator\" [(ngModel)]=\"entity.stmtConversionInterestEntity.includeTermDealIndicator\" [disabled]=\"true\" />\r\n                                    <div class=\"control-indicator\"></div>\r\n                                </label>\r\n                            </div>\r\n                        </div>\r\n                    </div>\r\n                </div>\r\n            </div>\r\n        </div>\r\n\r\n        <div class=\"col-xs-12 col-md-3\">\r\n            <div class=\"row\">\r\n                <div class=\"col-xs-12 col-md-10\">\r\n                    <div class=\"row\">\r\n                        <div class=\"col-xs-12\">\r\n                            <div class=\"form-group\">\r\n                                <div class=\"mask-text cust-text-focus cust-widget\">\r\n                                    <kendo-numerictextbox [format]=\"'#'\" [value]=\"entity.stmtConversionInterestEntity.interestBfTermDealFeeAmount\" [min]=\"-999999999999\" [max]=\"999999999999\" [autoCorrect]=\"true\" [(ngModel)]=\"entity.stmtConversionInterestEntity.interestBfTermDealFeeAmount\" (valueChange)=\"onAdministrativeFeeChange($event)\" [disabled]=\"disableFields\">\r\n                                    </kendo-numerictextbox>\r\n                                    <label class=\"control-label\">   Administrative Fee </label>\r\n                                    <i class=\"bar\"></i>\r\n                                </div>\r\n                            </div>\r\n                        </div>\r\n                    </div>\r\n                </div>\r\n                <div class=\"col-xs-12 col-md-2\">\r\n                    <div class=\"row\">\r\n                        <div class=\"col-xs-4 visible-xs-inline visible-sm-inline\">\r\n                            <div class=\"form-group\">\r\n                                <label class=\"control pad0\">\r\n                                    Subject to Interest\r\n                                </label>\r\n                            </div>\r\n                        </div>\r\n                        <div class=\"col-xs-8 col-md-12\">\r\n                            <div class=\"form-group\">\r\n                                <label class=\"control control-checkbox\">\r\n                                    <input type=\"checkbox\" name=\"termdealFee\" [checked]=\"entity.stmtConversionInterestEntity.includeTermDealFeeIndicator\" [(ngModel)]=\"entity.stmtConversionInterestEntity.includeTermDealFeeIndicator\" [disabled]=\"true\" />\r\n                                    <div class=\"control-indicator\"></div>\r\n                                </label>\r\n                            </div>\r\n                        </div>\r\n                    </div>\r\n                </div>\r\n            </div>\r\n        </div>\r\n    </div>\r\n\r\n    <div class=\"row short-divider  visible-xs-inline visible-sm-inline\">\r\n        <hr />\r\n    </div>\r\n\r\n    <div class=\"row\">\r\n        <div class=\"col-xs-12 col-md-2\">\r\n            <div class=\"form-group\">\r\n                <label class=\"control pad0\"> Total :</label>\r\n            </div>\r\n        </div>\r\n        <div class=\"col-xs-12 col-md-3\">\r\n            <div class=\"row\">\r\n                <div class=\"col-xs-12 col-md-10\">\r\n                    <div class=\"row\">\r\n                        <div class=\"col-xs-12\">\r\n                            <div class=\"form-group\">\r\n                                <div class=\"mask-text cust-text-focus cust-widget\">\r\n                                    <kendo-numerictextbox [format]=\"'#'\" [value]=\"entity.stmtConversionInterestEntity.conversionAmountSum\" [autoCorrect]=\"true\" [(ngModel)]=\"entity.stmtConversionInterestEntity.conversionAmountSum\" [disabled]=\"true\">\r\n                                    </kendo-numerictextbox>\r\n                                    <label class=\"control-label\"> Conversion Amount </label>\r\n                                    <i class=\"bar\"></i>\r\n                                </div>\r\n                            </div>\r\n                        </div>\r\n                    </div>\r\n                </div>\r\n                <div class=\"col-xs-12 col-md-2\">\r\n                    <div class=\"row\">\r\n                        <div class=\"col-xs-4\">\r\n                        </div>\r\n                        <div class=\"col-xs-8 col-md-12\">\r\n                        </div>\r\n                    </div>\r\n                </div>\r\n            </div>\r\n        </div>\r\n\r\n        <div class=\"col-xs-12 col-md-3\">\r\n            <div class=\"row\">\r\n                <div class=\"col-xs-12 col-md-10\">\r\n                    <div class=\"row\">\r\n                        <div class=\"col-xs-12\">\r\n                            <div class=\"form-group\">\r\n                                <div class=\"mask-text cust-text-focus cust-widget\">\r\n                                    <kendo-numerictextbox [format]=\"'#'\" [value]=\"entity.stmtConversionInterestEntity.administrativeFeeSum\" [autoCorrect]=\"true\" [(ngModel)]=\"entity.stmtConversionInterestEntity.administrativeFeeSum\" [disabled]=\"true\">\r\n                                    </kendo-numerictextbox>\r\n                                    <label class=\"control-label\">   Administrative Fee </label>\r\n                                    <i class=\"bar\"></i>\r\n                                </div>\r\n                            </div>\r\n                        </div>\r\n                    </div>\r\n                </div>\r\n                <div class=\"col-xs-12 col-md-2\">\r\n                    <div class=\"row\">\r\n                        <div class=\"col-xs-4\">\r\n                        </div>\r\n                        <div class=\"col-xs-8 col-md-12\">\r\n                        </div>\r\n                    </div>\r\n                </div>\r\n            </div>\r\n        </div>\r\n    </div>\r\n    <div>\r\n    </div>\r\n\r\n    <h5 class=\"h5\"> <span>Principal and Interest</span></h5>\r\n    <div class=\"row\">\r\n        <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n            <div class=\"form-group\">\r\n                <div class=\"mask-text cust-widget cust-text-focus\">\r\n                    <kendo-numerictextbox name=\"prodShare\" [format]=\"'#'\" [value]=\"entity.stmtConversionInterestEntity.producerShareAmount\" [autoCorrect]=\"true\" [min]=\"-999999999999\" [max]=\"999999999999\" [(ngModel)]=\"entity.stmtConversionInterestEntity.producerShareAmount\" #Description=\"ngModel\" (valueChange)=\"onPrincipalAndInterestChange($event)\" [disabled]=\"disableFields\"> </kendo-numerictextbox>\r\n                    <label class=\"control-label\" for=\"Description\">Producer's Share </label>\r\n                    <i class=\"bar\"></i>\r\n                </div>\r\n            </div>\r\n        </div>\r\n    </div>\r\n\r\n    <div class=\"row short-divider  visible-xs-inline visible-sm-inline\">\r\n        <hr />\r\n    </div>\r\n\r\n    <div class=\"row\">\r\n        <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n            <div class=\"form-group\">\r\n                <div class=\"mask-text cust-widget cust-text-focus\">\r\n                    <kendo-numerictextbox name=\"principalRecouped\" [format]=\"'#'\" [value]=\"entity.stmtConversionInterestEntity.interestBfRecoupedPrincipal\" [autoCorrect]=\"true\" [min]=\"-999999999999\" [max]=\"999999999999\" [(ngModel)]=\"entity.stmtConversionInterestEntity.interestBfRecoupedPrincipal\" #Description=\"ngModel\" (valueChange)=\"onPrincipalChange($event)\" [disabled]=\"disableFields\"> </kendo-numerictextbox>\r\n                    <label class=\"control-label\" for=\"principalRecouped\">Principal Recouped </label>\r\n                    <i class=\"bar\"></i>\r\n                </div>\r\n            </div>\r\n        </div>\r\n        <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n            <div class=\"form-group\">\r\n                <div class=\"mask-text cust-widget cust-text-focus\">\r\n                    <kendo-numerictextbox name=\"principalUnrecouped\" [format]=\"'#'\" [value]=\"entity.stmtConversionInterestEntity.interestBfUnrecoupedPrincipal\" [autoCorrect]=\"true\" [min]=\"-999999999999\" [max]=\"999999999999\" [(ngModel)]=\"entity.stmtConversionInterestEntity.interestBfUnrecoupedPrincipal\" #Description=\"ngModel\" (valueChange)=\"onPrincipalChange($event)\" [disabled]=\"disableFields\"> </kendo-numerictextbox>\r\n                    <label class=\"control-label\" for=\"Description\">Unrecouped </label>\r\n                    <i class=\"bar\"></i>\r\n                </div>\r\n            </div>\r\n        </div>\r\n        <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n            <div class=\"form-group\">\r\n                <div class=\"mask-text cust-widget cust-text-focus\">\r\n                    <kendo-numerictextbox name=\"principalTotal\" [format]=\"'#'\"  [value]=\"entity.stmtConversionInterestEntity.principalSum\" [autoCorrect]=\"true\" [(ngModel)]=\"entity.stmtConversionInterestEntity.principalSum\" #Description=\"ngModel\" [disabled]=\"true\"> </kendo-numerictextbox>\r\n                    <label class=\"control-label\" for=\"Description\">Total </label>\r\n                    <i class=\"bar\"></i>\r\n                </div>\r\n            </div>\r\n        </div>\r\n    </div>\r\n\r\n    <div class=\"row short-divider  visible-xs-inline visible-sm-inline\">\r\n        <hr />\r\n    </div>\r\n\r\n    <div class=\"row\">\r\n        <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n            <div class=\"form-group\">\r\n                <div class=\"mask-text cust-widget cust-text-focus\">\r\n                    <kendo-numerictextbox name=\"interestRecouped\" [format]=\"'#'\" [value]=\"entity.stmtConversionInterestEntity.interestBfRecoupedInterest\" [autoCorrect]=\"true\" [min]=\"-999999999999\" [max]=\"999999999999\" [(ngModel)]=\"entity.stmtConversionInterestEntity.interestBfRecoupedInterest\" #Description=\"ngModel\" (valueChange)=\"onInterestChange($event)\" [disabled]=\"disableFields\"> </kendo-numerictextbox>\r\n                    <label class=\"control-label\" for=\"interestRecouped\">Interest Recouped </label>\r\n                    <i class=\"bar\"></i>\r\n                </div>\r\n            </div>\r\n        </div>\r\n        <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n            <div class=\"form-group\">\r\n                <div class=\"mask-text cust-widget cust-text-focus\">\r\n                    <kendo-numerictextbox name=\"interestUnRecouped\" [format]=\"'#'\" [value]=\"entity.stmtConversionInterestEntity.interestBfUnrecoupedInterest\" [autoCorrect]=\"true\" [min]=\"-999999999999\" [max]=\"999999999999\" [(ngModel)]=\"entity.stmtConversionInterestEntity.interestBfUnrecoupedInterest\" #Description=\"ngModel\" (valueChange)=\"onInterestChange($event)\" [disabled]=\"disableFields\"> </kendo-numerictextbox>\r\n                    <label class=\"control-label\" for=\"Description\">Unrecouped </label>\r\n                    <i class=\"bar\"></i>\r\n                </div>\r\n            </div>\r\n        </div>\r\n        <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n            <div class=\"form-group\">\r\n                <div class=\"mask-text cust-widget cust-text-focus\">\r\n                    <kendo-numerictextbox name=\"interestSum\" [format]=\"'#'\" [value]=\"entity.stmtConversionInterestEntity.interestSum\" [autoCorrect]=\"false\" [(ngModel)]=\"entity.stmtConversionInterestEntity.interestSum\" #Description=\"ngModel\" [disabled]=\"true\"> </kendo-numerictextbox>\r\n                    <label class=\"control-label\" for=\"interestSum\">Total</label>\r\n                    <i class=\"bar\"></i>\r\n                </div>\r\n            </div>\r\n        </div>\r\n    </div>\r\n\r\n    <div class=\"row short-divider  visible-xs-inline visible-sm-inline\">\r\n        <hr />\r\n    </div>\r\n\r\n    <div class=\"row\">\r\n        <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n            <div class=\"form-group\">\r\n                <div class=\"mask-text cust-widget cust-text-focus\">\r\n                    <kendo-numerictextbox name=\"recoupedPrincipalAndInterestSum\" [format]=\"'#'\" [class.text-danger]=\"entity.stmtConversionInterestEntity.applyRedPrincipalAndInterestSum\" [value]=\"entity.stmtConversionInterestEntity.recoupedPrincipalAndInterestSum\" [autoCorrect]=\"false\" [min]=\"-999999999999\" [max]=\"999999999999\" [(ngModel)]=\"entity.stmtConversionInterestEntity.recoupedPrincipalAndInterestSum\" #Description=\"ngModel\" [disabled]=\"true\"> </kendo-numerictextbox>\r\n                    <label class=\"control-label\" for=\"recoupedPrincipalAndInterestSum\">Total </label>\r\n                    <i class=\"bar\"></i>\r\n                </div>\r\n            </div>\r\n        </div>\r\n    </div>\r\n</div>\r\n<div class=\"cust-kendo-dialog-buttons text-right\">\r\n    <savecancelbuttonpanel [disableSaveButton]=\"disableFields || !entity.stmtConversionInterestEntity.selectedInterestDate\" (onSaveClick)=\"onClickSave()\" (onCancelClick)=\"onClickedCancel()\"></savecancelbuttonpanel>\r\n</div>\r\n<loader *ngIf=\"isLoading\"></loader>\r\n";

/***/ }),

/***/ 2299:
/***/ (function(module, exports) {

module.exports = "<div class=\"cust-kendo-content view-panel\">\r\n    <h5 class=\"h5\"><span>Statement Conversion Breakeven Detail</span></h5>\r\n    <div class=\"row\">\r\n        <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n            <div class=\"form-group\">\r\n                <div class=\"mask-text focused cust-widget\">\r\n                    <kendo-numerictextbox name=\"breakevenGrspartAmt\" [format]=\"'#'\" [value]=\"entity?.stmtConversionNPBEEntity.breakevenGrspartAmt\" [min]=\"-999999999999\" [max]=\"999999999999\" [step]=\"1\" [autoCorrect]=\"true\" [(ngModel)]=\"entity?.stmtConversionNPBEEntity.breakevenGrspartAmt\" [disabled]=\"disableFields\">\r\n                    </kendo-numerictextbox>\r\n                    <label class=\"control-label\"> Gross Participation</label>\r\n                    <i class=\"bar\"></i>\r\n                </div>\r\n            </div>\r\n        </div>\r\n        <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n            <div class=\"form-group\">\r\n                <div class=\"mask-text focused cust-widget\">\r\n                    <kendo-numerictextbox name=\"brkAcctGrossAmt\" [format]=\"'#'\" [value]=\"entity?.stmtConversionNPBEEntity.brkAcctGrossAmt\" [min]=\"-999999999999\" [max]=\"999999999999\" [step]=\"1\" [autoCorrect]=\"true\" [(ngModel)]=\"entity?.stmtConversionNPBEEntity.brkAcctGrossAmt\" [disabled]=\"disableFields\">\r\n                    </kendo-numerictextbox>\r\n                    <label class=\"control-label\"> Accountable Gross (For Deemed) </label>\r\n                    <i class=\"bar\"></i>\r\n                </div>\r\n            </div>\r\n        </div>\r\n        <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n            <div class=\"form-group\">\r\n                <div class=\"mask-text\">\r\n                    <datepicker id=\"breakevenDate\" name=\"breakevenDate\" [(datepickerValue)]=\"entity.stmtConversionNPBEEntity.selectedbreakevenDate\" (onChange)=\"onbreakevenDateChange($event)\" (onClear)=\"onbreakevenDateClear($event)\" [(ngModel)]=\"entity.stmtConversionNPBEEntity.breakevenDate\" [isDisabled]=\"disableFields\" ngDefaultControl class=\"cust-datepicker cust-widget\" required></datepicker>\r\n                    <label class=\"control-label\">Breakeven Date </label>\r\n                    <i class=\"bar\"></i>\r\n                </div>\r\n            </div>\r\n        </div>\r\n    </div>\r\n</div>\r\n<div class=\"cust-kendo-dialog-buttons\">\r\n    <savecancelbuttonpanel [disableSaveButton]=\"disableSaveButton || disableFields\" (onSaveClick)=\"onClickSave()\" (onCancelClick)=\"closeChild()\"></savecancelbuttonpanel>\r\n</div>\r\n<loader *ngIf=\"isLoading\"></loader>\r\n\r\n";

/***/ }),

/***/ 2300:
/***/ (function(module, exports) {

module.exports = "<div class=\"cust-kendo-content view-panel\">\r\n    <kendo-pdf-export #pdf paperSize=\"legal\" landscape=\"true\" [scale]=\"0.8\" [margin]=\"{ top: '0.1cm', left: '0.1cm', right: '0.1cm', bottom: '0.5cm' }\" [repeatHeaders]=\"true\">\r\n        <div class=\"text-center pdf-heading\">\r\n            <p> <strong>P.A.R.I.S </strong></p>\r\n            <p> <strong>Participations</strong></p>\r\n            <p> <strong>Statement Conversion Report</strong></p>\r\n        </div>\r\n        <div class=\"row\">\r\n            <div class=\"col-xs-12\">\r\n                <div class=\"pull-left\">\r\n                    <table class=\"table table-condensed pp-left-content\">\r\n                        <tr>\r\n                            <td style=\"padding:0px; border:none;font-size:9px\"> <strong> Photoplay : </strong></td>\r\n                            <td style=\"padding:0px; border:none;font-size:9px\"> {{ entity.headerData?.contractGroupDescription}} </td>\r\n                        </tr>\r\n                        <tr>\r\n                            <td style=\"padding:0px; border:none;font-size:9px\"> <strong> Period Ending : </strong></td>\r\n                            <td style=\"padding:0px; border:none;font-size:9px\"> {{ entity.headerData?.conversionPeriodEnding}} </td>\r\n                        </tr>\r\n                        <tr>\r\n                            <td style=\"padding:0px; border:none;font-size:9px\"> <strong> Contract : </strong></td>\r\n                            <td style=\"padding:0px; border:none;font-size:9px\"> {{ entity.headerData?.contractNumber + ' ' + entity.headerData?.contractGroupDescription}} </td>\r\n                        </tr>\r\n                        <tr>\r\n                            <td style=\"padding:0px; border:none;font-size:9px\"> <strong> Statement : </strong></td>\r\n                            <td style=\"padding:0px; border:none;font-size:9px\"> {{ entity.headerData?.obligationNumber + ' ' + entity.headerData?.stmtDescription}} </td>\r\n                        </tr>\r\n                    </table>\r\n                </div>\r\n            </div>\r\n        </div>\r\n        <table class=\"table table-condensed table-no-border\">\r\n            <thead>\r\n                <tr>\r\n                    <th style=\"font-size: 9px; color: black; border-bottom: black 1px solid; font-family: Arial; text-align: center;\" valign=bottom> Description</th>\r\n                    <th style=\"font-size: 9px; color: black; border-bottom: black 1px solid; font-family: Arial; text-align: center;\" valign=bottom>Source Description</th>\r\n                    <th style=\"font-size: 9px; color: black; border-bottom: black 1px solid; font-family: Arial; text-align: center;\" valign=bottom>Source Amount</th>\r\n                    <th style=\"font-size: 9px; color: black; border-bottom: black 1px solid; font-family: Arial; text-align: center;\" valign=bottom>ITD Amount</th>\r\n                    <th style=\"font-size: 9px; color: black; border-bottom: black 1px solid; font-family: Arial; text-align: center;\" valign=bottom>Control Amount</th>\r\n                    <th style=\"font-size: 9px; color: black; border-bottom: black 1px solid; font-family: Arial; text-align: center;\" valign=bottom>Difference</th>\r\n                </tr>\r\n            </thead>\r\n            <tbody *ngIf=\"GridResult\">\r\n                <tr *ngFor=\"let record of GridResult\">\r\n                    <td style=\"font-size: 9px; color: black; font-family: Arial; text-align:left;\">{{record[\"rowLabel\"]}}</td>\r\n                    <td style=\"font-size: 9px; color: black; font-family: Arial; text-align:left;\">{{record[\"sourceCode\"]}}</td>\r\n                    <td style=\"font-size: 9px; color: black; font-family: Arial; text-align:right;\">{{record[\"sourceAmount\"] | number}}</td>\r\n                    <td style=\"font-size: 9px; color: black; font-family: Arial; text-align:right;\">{{record[\"itdAmount\"] | number}}</td>\r\n                    <td style=\"font-size: 9px; color: black; font-family: Arial; text-align:right;\">{{record[\"controlAmount\"] | number}}</td>\r\n                    <td style=\"font-size: 9px; color: black; font-family: Arial; text-align:right;\">{{record[\"difference\"] | number}}</td>\r\n                </tr>\r\n            </tbody>\r\n        </table>\r\n    </kendo-pdf-export>\r\n</div>\r\n<div class=\"cust-kendo-dialog-buttons text-right\">\r\n    <div class=\"inline-control\">\r\n        <div class=\"inline-group\">\r\n            <button (click)=\"onClickSave()\" kendoButton [primary]=\"true\" [disabled]=\"false\">Save as PDF</button>\r\n        </div>\r\n        <div class=\"inline-group\">\r\n            <button (click)=\"onClickClose()\" kendoButton [disabled]=\"false\">Cancel</button>\r\n        </div>\r\n    </div>\r\n</div>\r\n<loader *ngIf=\"isLoading\"></loader>";

/***/ })

});
//# sourceMappingURL=15-chunk.5f625088ab9201f3b3f1.js.map