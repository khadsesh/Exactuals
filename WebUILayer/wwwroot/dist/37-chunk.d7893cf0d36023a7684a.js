webpackJsonp([37],{

/***/ 1934:
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "a", function() { return SetupStmtSchdAHierarchyColumnOrderComponent; });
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







var SetupStmtSchdAHierarchyColumnOrderComponent = (function (_super) {
    __extends(SetupStmtSchdAHierarchyColumnOrderComponent, _super);
    function SetupStmtSchdAHierarchyColumnOrderComponent(_router, aservice, _message, toastr, vcr, toastrOptions, globalSettings, service, zone) {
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
        _this.disableResequence = false;
        _this.resequenceList = new Array();
        _this.GridModel = [{ field: 'columnCode', title: 'Schedule A Column', width: 100, filterable: true }];
        _this.entity = new Entity();
        _this.selectedMenuValue = '/participation/setup-stmt-schdahierarchy';
        _this.statementSetupMenuData.splice(6, 1);
        return _this;
    }
    SetupStmtSchdAHierarchyColumnOrderComponent.prototype.ngOnInit = function () {
        this.setWindowAccessId(this.globalSettings);
        this.SetSpliterHeight(window.innerHeight);
        this.getStatementId();
        this.gridSearch();
    };
    SetupStmtSchdAHierarchyColumnOrderComponent.prototype.ngDoCheck = function () {
        this.SetSpliterHeight(window.innerHeight - this.naturalSrce);
        this.windowCurrentHeight = window.innerHeight;
        this.config.height = this.setGridViewHeight(50);
    };
    SetupStmtSchdAHierarchyColumnOrderComponent.prototype.getNaturalSourceHeight = function (e) {
        this.naturalSrce = e;
    };
    SetupStmtSchdAHierarchyColumnOrderComponent.prototype.getStatementId = function () {
        if (this.statementId) {
            this.entity.statementId = this.statementId;
        }
        else if (localStorage.getItem("selectedSetupStmtNode")) {
            this.entity.statementId = this.statementId = JSON.parse(localStorage.getItem("selectedSetupStmtNode")).rootId;
        }
        else {
            this.showMessage("Please select a Statement");
            this.globalSettings.currentScreen.routelink = "/participation/setup-stmt";
            this.navigateToParentChildPage(this.globalSettings, this.zone);
        }
    };
    SetupStmtSchdAHierarchyColumnOrderComponent.prototype.onClickResequence = function () {
        this.resequenceList = [];
        for (var i = 1; i <= this.gridData.data.length; i++) {
            this.resequenceList.push({ "key": this.gridData.data[i - 1].columnSeqNumber, "value": i });
        }
        if (this.gridData.total > 1) {
            this.disableResequence = true;
            this.getStatementId();
            this.entity.resequenceEntity.stringSequence = "";
            for (var i = 1; i <= this.gridData.data.length; i++) {
                if (i == this.gridData.data.length)
                    this.entity.resequenceEntity.stringSequence = this.entity.resequenceEntity.stringSequence + i + '=' + this.resequenceList.find(function (d) { return d.key == i; }).value;
                else
                    this.entity.resequenceEntity.stringSequence = this.entity.resequenceEntity.stringSequence + i + '=' + this.resequenceList.find(function (d) { return d.key == i; }).value + '|';
            }
            this.resequence();
        }
    };
    SetupStmtSchdAHierarchyColumnOrderComponent.prototype.resequence = function () {
        var _this = this;
        this.isLoading = true;
        this.entity.flag = this.ActionFlags.Add;
        this.service.PostData(this.entity, "SetupStmtSchdAHierarchyColumnOrder", "InsertUpdateDetails").subscribe(function (result) {
            _this.disableResequence = true;
            _this.message = result.json();
            if (_this.message.status) {
                _this.showToastrMessage('Resequencing Successful', '', __WEBPACK_IMPORTED_MODULE_6__common_constants__["b" /* ToasterType */].Success);
                _this.gridSearch();
            }
            else
                _this.showMessage(_this.message.lastUserMessage, __WEBPACK_IMPORTED_MODULE_6__common_constants__["a" /* UserMessages */].showMessageTitle, _this.message.userMessages);
            _this.isLoading = false;
        }, function (errData) { _this.disableResequence = true; _this.isLoading = false; });
    };
    SetupStmtSchdAHierarchyColumnOrderComponent.prototype.gridSearch = function () {
        var _this = this;
        this.isLoading = true;
        this.gridData = null;
        this.GridResult = null;
        if (this.mode != __WEBPACK_IMPORTED_MODULE_6__common_constants__["a" /* UserMessages */].PageModeEdit)
            this.selectedRow = null;
        this.service.SearchData({ statementId: this.entity.statementId }, "SetupStmtSchdAHierarchyColumnOrder").subscribe(function (result) {
            if (result.json().message.status) {
                _this.GridResult = result.json().entityList;
                if (_this.selectedRow)
                    _this.onSelectGridRow(_this.selectedRow);
                else
                    _this.onReturn();
                _this.loadData();
                _this.postLoadGridData();
            }
            else {
                _this.showMessage(result.json().message.lastUserMessage, __WEBPACK_IMPORTED_MODULE_6__common_constants__["a" /* UserMessages */].showMessageTitle, result.json().message.userMessages);
                _this.loadData();
            }
            _this.isLoading = false;
        }, function (errData) { _this.isLoading = false; });
    };
    SetupStmtSchdAHierarchyColumnOrderComponent.prototype.postLoadGridData = function () {
        this.GridResult.length ? this.disableResequence = false : this.disableResequence = true;
        this.setButtonPanelAccess(true, true, true);
    };
    SetupStmtSchdAHierarchyColumnOrderComponent.prototype.onClickBack = function () {
        this.globalSettings.currentScreen.routelink = "/participation/setup-stmt-schdahierarchy";
        this.navigateToParentChildPage(this.globalSettings, this.zone);
    };
    return SetupStmtSchdAHierarchyColumnOrderComponent;
}(__WEBPACK_IMPORTED_MODULE_1__common_base_component__["a" /* BaseComponent */]));
SetupStmtSchdAHierarchyColumnOrderComponent = __decorate([
    __webpack_require__.i(__WEBPACK_IMPORTED_MODULE_0__angular_component__["k" /* Component */])({
        selector: 'schdahierarchycolumnorder',
        template: __webpack_require__(2289),
        host: { '(window:resize)': 'onWindowResize($event)' }
    }),
    __metadata("design:paramtypes", [typeof (_a = typeof __WEBPACK_IMPORTED_MODULE_0__angular_component__["l" /* Router */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_0__angular_component__["l" /* Router */]) === "function" && _a || Object, typeof (_b = typeof __WEBPACK_IMPORTED_MODULE_2__providers_providers_component__["a" /* AuthenticationService */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_2__providers_providers_component__["a" /* AuthenticationService */]) === "function" && _b || Object, typeof (_c = typeof __WEBPACK_IMPORTED_MODULE_3__kendo_component__["j" /* DialogService */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_3__kendo_component__["j" /* DialogService */]) === "function" && _c || Object, typeof (_d = typeof __WEBPACK_IMPORTED_MODULE_5_ng2_toastr_ng2_toastr__["ToastsManager"] !== "undefined" && __WEBPACK_IMPORTED_MODULE_5_ng2_toastr_ng2_toastr__["ToastsManager"]) === "function" && _d || Object, typeof (_e = typeof __WEBPACK_IMPORTED_MODULE_0__angular_component__["m" /* ViewContainerRef */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_0__angular_component__["m" /* ViewContainerRef */]) === "function" && _e || Object, typeof (_f = typeof __WEBPACK_IMPORTED_MODULE_5_ng2_toastr_ng2_toastr__["ToastOptions"] !== "undefined" && __WEBPACK_IMPORTED_MODULE_5_ng2_toastr_ng2_toastr__["ToastOptions"]) === "function" && _f || Object, typeof (_g = typeof __WEBPACK_IMPORTED_MODULE_4__config_global_settings__["a" /* GlobalSettings */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_4__config_global_settings__["a" /* GlobalSettings */]) === "function" && _g || Object, typeof (_h = typeof __WEBPACK_IMPORTED_MODULE_2__providers_providers_component__["b" /* ParisDBService */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_2__providers_providers_component__["b" /* ParisDBService */]) === "function" && _h || Object, typeof (_j = typeof __WEBPACK_IMPORTED_MODULE_0__angular_component__["o" /* NgZone */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_0__angular_component__["o" /* NgZone */]) === "function" && _j || Object])
], SetupStmtSchdAHierarchyColumnOrderComponent);

var Entity = (function () {
    function Entity() {
        this.resequenceEntity = new ResequenceEntity();
    }
    return Entity;
}());
var ResequenceEntity = (function () {
    function ResequenceEntity() {
        this.indicator = "C";
    }
    return ResequenceEntity;
}());
var _a, _b, _c, _d, _e, _f, _g, _h, _j;


/***/ }),

/***/ 1935:
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
Object.defineProperty(__webpack_exports__, "__esModule", { value: true });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "SetupStmtSchdAHierarchyColumnOrderModule", function() { return SetupStmtSchdAHierarchyColumnOrderModule; });
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_0__angular_component__ = __webpack_require__(49);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_1__common_participationcommon_module__ = __webpack_require__(1709);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_2__kendo_component__ = __webpack_require__(66);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_3__common_pariscommon_Module__ = __webpack_require__(422);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_4__directives_parisdirective_module__ = __webpack_require__(423);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_5__common_loader_module__ = __webpack_require__(253);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_6__schdahierarchycolumnorder_component__ = __webpack_require__(1934);
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};







var SetupStmtSchdAHierarchyColumnOrderModule = (function () {
    function SetupStmtSchdAHierarchyColumnOrderModule() {
    }
    return SetupStmtSchdAHierarchyColumnOrderModule;
}());
SetupStmtSchdAHierarchyColumnOrderModule = __decorate([
    __webpack_require__.i(__WEBPACK_IMPORTED_MODULE_0__angular_component__["a" /* NgModule */])({
        declarations: [__WEBPACK_IMPORTED_MODULE_6__schdahierarchycolumnorder_component__["a" /* SetupStmtSchdAHierarchyColumnOrderComponent */]],
        imports: [__WEBPACK_IMPORTED_MODULE_0__angular_component__["b" /* FormsModule */], __WEBPACK_IMPORTED_MODULE_0__angular_component__["c" /* CommonModule */], __WEBPACK_IMPORTED_MODULE_0__angular_component__["d" /* AngularSplitModule */],
            __WEBPACK_IMPORTED_MODULE_2__kendo_component__["a" /* InputsModule */], __WEBPACK_IMPORTED_MODULE_2__kendo_component__["b" /* ButtonsModule */], __WEBPACK_IMPORTED_MODULE_2__kendo_component__["d" /* DatePickerModule */], __WEBPACK_IMPORTED_MODULE_2__kendo_component__["c" /* DialogModule */], __WEBPACK_IMPORTED_MODULE_2__kendo_component__["e" /* ExcelModule */], __WEBPACK_IMPORTED_MODULE_2__kendo_component__["f" /* GridModule */], __WEBPACK_IMPORTED_MODULE_2__kendo_component__["g" /* AutoCompleteModule */], __WEBPACK_IMPORTED_MODULE_2__kendo_component__["h" /* PDFExportModule */],
            __WEBPACK_IMPORTED_MODULE_3__common_pariscommon_Module__["a" /* ParisCommonModule */], __WEBPACK_IMPORTED_MODULE_4__directives_parisdirective_module__["a" /* ParisDirectiveModule */], __WEBPACK_IMPORTED_MODULE_5__common_loader_module__["a" /* LoaderModule */], __WEBPACK_IMPORTED_MODULE_1__common_participationcommon_module__["a" /* ParticipationCommonModule */], __WEBPACK_IMPORTED_MODULE_0__angular_component__["f" /* RouterModule */].forChild([{ path: '', component: __WEBPACK_IMPORTED_MODULE_6__schdahierarchycolumnorder_component__["a" /* SetupStmtSchdAHierarchyColumnOrderComponent */] }])],
        exports: [__WEBPACK_IMPORTED_MODULE_6__schdahierarchycolumnorder_component__["a" /* SetupStmtSchdAHierarchyColumnOrderComponent */]]
    })
], SetupStmtSchdAHierarchyColumnOrderModule);



/***/ }),

/***/ 2289:
/***/ (function(module, exports) {

module.exports = "<stmt-search [menuData]=\"statementSetupMenuData\" [selectedMenuValue]=\"selectedMenuValue\" [isOpenedSearch]=\"false\" (getNaturalSourceHeight)=\"getNaturalSourceHeight($event)\" [(selectedContractGroup)]=selectedContractGroup></stmt-search>\r\n<div class=\"split-widget\" [style.height.px]=\"splitHeight\">\r\n    <split direction=\"vertical\" [gutterSize]=\"spliterSepratorSize\" [disabled]=\"true\" (dragEnd)=\"onDrag($event)\">\r\n        <split-area [size]=\"panSize\" #spliAreaHeight>\r\n            <div class=\"kendo-panel kendo-panel-default\" [class.disable-uppanel]=\"togglePanel.showPanelUpdate\">\r\n                <div class=\"kendo-panel-heading\">\r\n                    <b> Schedule A Column Order </b>\r\n                    <buttonpanel [PanelAccess]=\"buttonPanelAccess\"></buttonpanel>\r\n                </div>\r\n                <div class=\"kendo-panel-body\">\r\n                    <section class=\"top-result-ctrl\" #topResultCtrl>\r\n                        <div class=\"inline-control form-group\">\r\n                            <div class=\"inline-group\"><button (click)=\"onClickBack()\" kendoButton class=\"k-button\">Back </button></div>\r\n                            <div class=\"inline-group\"><button (click)=\"onClickResequence()\" [disabled]=\"disableResequence || !actualButtonPanelMatrix?.AllowAdd\" kendoButton [primary]=\"true\" class=\"k-button\">Resequence</button></div>\r\n                        </div>\r\n                    </section>\r\n                    <div class=\"clearfix\"> </div>\r\n                    <div class=\"row\">\r\n                        <div class=\"col-xs-12\">\r\n                            <gridviewdraggable *ngIf=\"gridData\" [data]=\"gridData\" [config]=\"config\" [columns]=\"GridModel\" [state]=\"state\" (resetFilter)=\"resetFilter()\" [IsDraggable]=\"'true'\" (dataStateChange)=\"dataStateChange($event)\" [(highlightedRow)]=\"highlightedRows\"></gridviewdraggable>\r\n                        </div>\r\n                    </div>\r\n                </div>\r\n            </div>\r\n        </split-area>\r\n    </split>\r\n</div>\r\n\r\n<loader *ngIf=\"isLoading\"></loader>";

/***/ })

});
//# sourceMappingURL=37-chunk.d7893cf0d36023a7684a.js.map