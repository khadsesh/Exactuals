webpackJsonp([19],{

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

/***/ 1924:
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "a", function() { return SetupPictureAnalysisProfAnalysisComponent; });
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_0__angular_component__ = __webpack_require__(49);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_1__common_base_component__ = __webpack_require__(17);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_2__config_global_settings__ = __webpack_require__(25);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_3_ng2_toastr_ng2_toastr__ = __webpack_require__(11);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_3_ng2_toastr_ng2_toastr___default = __webpack_require__.n(__WEBPACK_IMPORTED_MODULE_3_ng2_toastr_ng2_toastr__);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_4__providers_providers_component__ = __webpack_require__(7);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_5__kendo_component__ = __webpack_require__(66);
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







var SetupPictureAnalysisProfAnalysisComponent = (function (_super) {
    __extends(SetupPictureAnalysisProfAnalysisComponent, _super);
    function SetupPictureAnalysisProfAnalysisComponent(_router, aservice, _message, toastr, vcr, toastrOptions, globalSettings, zone, service, renderer) {
        var _this = _super.call(this, _router, aservice, _message, toastr, vcr, toastrOptions, service) || this;
        _this._router = _router;
        _this.aservice = aservice;
        _this._message = _message;
        _this.toastr = toastr;
        _this.vcr = vcr;
        _this.toastrOptions = toastrOptions;
        _this.globalSettings = globalSettings;
        _this.zone = zone;
        _this.service = service;
        _this.renderer = renderer;
        _this.isOpenAssignRemove = false;
        _this.gridAssignState = { skip: _this.state.skip, take: _this.state.take };
        _this.gridUnAssignState = { skip: _this.state.skip, take: _this.state.take };
        _this.gridUnAssignConfig = _this.cloneGridConfig();
        _this.gridAssignConfig = _this.cloneGridConfig();
        _this.AssignUnAssignColumns = [{ field: 'itemCode', title: 'Item Code', width: 140, filterable: true },
            { field: 'itemDesc', title: 'Description', width: 180, filterable: true }];
        _this.GridModel = [{ field: 'rowDescription', title: "Row Description", width: 100, filterable: true },
            { field: 'expId', title: 'expId', width: 100, filterable: true, hidden: true },
            { field: 'sequenceNumber', title: 'sequenceNumber', width: 100, filterable: true, hidden: true }];
        _this.selectedMenuValue = '/participation/setup-picture-analysis-prof-analysis';
        _this.entity = new Entity();
        _this.gridUnAssignConfig.selectable.mode = 'multiple';
        _this.gridUnAssignConfig.selectable.checkboxOnly = true;
        _this.gridAssignConfig.selectable.mode = 'multiple';
        _this.gridAssignConfig.selectable.checkboxOnly = true;
        _this.gridAssignData = new Array();
        _this.gridUnAssignData = new Array();
        _this.gridAssignArray = new Array();
        _this.gridUnAssignArray = new Array();
        _this.gridSearch();
        return _this;
    }
    SetupPictureAnalysisProfAnalysisComponent.prototype.ngOnInit = function () {
        this.SetSpliterHeight(window.innerHeight);
        this.windowCurrentHeight = window.innerHeight;
        this.setWindowAccessId(this.globalSettings);
    };
    SetupPictureAnalysisProfAnalysisComponent.prototype.ngDoCheck = function () {
        this.config.height = this.setGridViewHeight(50);
    };
    SetupPictureAnalysisProfAnalysisComponent.prototype.onWindowResize = function (event) {
        this.resizeFlyOffSearch(60, this.renderer);
    };
    SetupPictureAnalysisProfAnalysisComponent.prototype.resizeFlyOffSearch = function (extraPadd, render) {
        var _this = this;
        setTimeout(function () {
            if (_this.topResultCtrlDlgElem != undefined) {
                var prntH = render.parentNode(_this.topResultCtrlDlgElem.nativeElement);
                _this.gridUnAssignConfig.height = prntH.offsetHeight - (_this.topResultCtrlDlgElem.nativeElement.offsetHeight + extraPadd);
                _this.gridAssignConfig.height = prntH.offsetHeight - (_this.topResultCtrlDlgElem.nativeElement.offsetHeight + extraPadd);
            }
        }, 100);
    };
    SetupPictureAnalysisProfAnalysisComponent.prototype.gridSearch = function () {
        this.getGridData({});
    };
    SetupPictureAnalysisProfAnalysisComponent.prototype.onClickAdd = function () {
        this.entity = new Entity();
        this.onClickAddRecord();
    };
    SetupPictureAnalysisProfAnalysisComponent.prototype.postonSelectGridRow = function (e) {
        this.postSelectGridRow(e);
    };
    SetupPictureAnalysisProfAnalysisComponent.prototype.postonDoubleClickGridRow = function (e) {
        this.postSelectGridRow(e);
    };
    SetupPictureAnalysisProfAnalysisComponent.prototype.postSelectGridRow = function (e) {
        var _this = this;
        this.isLoading = true;
        this.service.SearchDataForDetail({ expId: this.entity.expId }, this.controllerName).subscribe(function (result) {
            if (result.json().message.status) {
                _this.entity.rowDescription = result.json().entity.rowDescription;
                _this.entity.createdby = result.json().entity.createdby;
                _this.entity.createdDate = result.json().entity.createdDate;
                _this.entity.revisedBy = result.json().entity.revisedBy;
                _this.entity.revisedDate = result.json().entity.revisedDate;
            }
            else
                _this.showMessage(result.json().message.lastUserMessage, __WEBPACK_IMPORTED_MODULE_6__common_constants__["a" /* UserMessages */].showMessageTitle, result.json().message.userMessages);
            _this.isLoading = false;
        }, function (error) { this.isLoading = false; });
    };
    SetupPictureAnalysisProfAnalysisComponent.prototype.onClickSave = function () {
        this.onClickSaveRecord(this.entity);
    };
    SetupPictureAnalysisProfAnalysisComponent.prototype.postInsertUpdateGrid = function () {
        this.gridSearch();
    };
    SetupPictureAnalysisProfAnalysisComponent.prototype.postonDeleteGridRow = function () {
        this.gridSearch();
    };
    SetupPictureAnalysisProfAnalysisComponent.prototype.closeChild = function () {
        this.close();
        if (this.selectedRow)
            this.onSelectGridRow(this.selectedRow);
    };
    SetupPictureAnalysisProfAnalysisComponent.prototype.onClickResequence = function () {
        var _this = this;
        if (this.gridData.total > 1) {
            this.isLoading = true;
            this.entity.stringSequence = "";
            var datasourcedata = this.gridData.data;
            var RowNumber = 0;
            for (var i = 0; i < this.gridData.data.length; i++) {
                var sequenceNumber = datasourcedata.findIndex(function (d) { return d.sequenceNumber == i + 1; });
                if (i == datasourcedata.length - 1)
                    this.entity.stringSequence = this.entity.stringSequence + (i + 1) + '=' + (sequenceNumber + 1);
                else
                    this.entity.stringSequence = this.entity.stringSequence + (i + 1) + '=' + (sequenceNumber + 1) + '|';
            }
            this.service.PostData(this.entity, this.controllerName, "Resequence").subscribe(function (result) {
                _this.message = result.json();
                if (_this.message.status)
                    _this.gridSearch();
                else
                    _this.showMessage(_this.message.lastUserMessage, __WEBPACK_IMPORTED_MODULE_6__common_constants__["a" /* UserMessages */].showMessageTitle, _this.message.userMessages);
                _this.isLoading = false;
            }, function (errData) { _this.isLoading = false; });
        }
    };
    SetupPictureAnalysisProfAnalysisComponent.prototype.onClickAssignItem = function () {
        if (!this.selectedRow) {
            this.showMessage("Please select a row");
            return false;
        }
        else {
            this.onClickReset();
            this.gridAssignData = new Array();
            this.gridUnAssignData = new Array();
            this.gridAssignDataResult = this.loadDataCustom(this.gridAssignData);
            this.gridUnAssignDataResult = this.loadDataCustom(this.gridUnAssignData);
            this.entity.assignRemoveEntity = [];
            this.isOpenAssignRemove = true;
            this.GetAssignData();
            //setTimeout(() => {
            this.resizeFlyOffSearch(60, this.renderer);
            //}, 100);
        }
    };
    SetupPictureAnalysisProfAnalysisComponent.prototype.GetAssignData = function () {
        var _this = this;
        this.isLoading = true;
        this.entity.assignUnassignInd = "Assign";
        this.service.SearchData(this.entity, this.controllerName).subscribe(function (result) {
            if (result.json().message.status)
                _this.gridAssignData = result.json().entityList;
            else
                _this.showMessage(result.json().message.lastUserMessage);
            _this.gridAssignDataResult = _this.loadDataCustom(_this.gridAssignData);
            _this.isLoading = false;
            _this.entity.assignUnassignInd = null;
        }, function (errData) { _this.isLoading = false; });
    };
    SetupPictureAnalysisProfAnalysisComponent.prototype.GetUnAssignData = function () {
        var _this = this;
        this.isLoading = true;
        this.entity.assignUnassignInd = "Unassign";
        this.service.SearchData(this.entity, this.controllerName).subscribe(function (result) {
            if (result.json().message.status) {
                _this.gridUnAssignData = result.json().entityList;
                _this.entity.assignRemoveEntity = new Array();
            }
            else
                _this.showMessage(result.json().message.lastUserMessage);
            _this.gridUnAssignDataResult = _this.loadDataCustom(_this.gridUnAssignData);
            _this.isLoading = false;
            _this.entity.assignUnassignInd = null;
        }, function (errData) { _this.isLoading = false; });
    };
    SetupPictureAnalysisProfAnalysisComponent.prototype.onClickSearch = function () {
        var _this = this;
        if (!this.entity.itemCodeLike && !this.entity.itemDescLike)
            this.showMessage("Please enter at least one value").subscribe(function (result) {
                _this.setFocusAfterValidation("ItemCode", "HTML");
            });
        else
            this.GetUnAssignData();
    };
    SetupPictureAnalysisProfAnalysisComponent.prototype.onClickReset = function () {
        this.entity.itemCodeLike = this.entity.itemDescLike = null;
    };
    SetupPictureAnalysisProfAnalysisComponent.prototype.onMultiselectAssign = function (itemCollectionAssign) {
        this.gridUnAssignArray = itemCollectionAssign;
    };
    SetupPictureAnalysisProfAnalysisComponent.prototype.onMultiselectUnAssign = function (itemCollectionUnAssign) {
        this.gridAssignArray = itemCollectionUnAssign;
    };
    SetupPictureAnalysisProfAnalysisComponent.prototype.onClickAssign = function () {
        var _this = this;
        if (this.gridAssignArray.length > 0) {
            var assignRemove;
            var index;
            for (var i = 0; i < this.gridAssignArray.length; i++) {
                index = this.entity.assignRemoveEntity.findIndex(function (ind) { return (ind.AssignItemCode == _this.gridAssignArray[i].itemCode); });
                if (index > -1)
                    this.entity.assignRemoveEntity.splice(index, 1);
                else {
                    assignRemove = new AssignRemove();
                    assignRemove.AssignItemCode = this.gridAssignArray[i].itemCode;
                    assignRemove.Mode = true;
                    this.entity.assignRemoveEntity.push(assignRemove);
                }
                this.gridAssignData.push(this.gridAssignArray[i]);
                var indexOfItem = this.gridUnAssignData.findIndex(function (item) { return item.itemCode == _this.gridAssignArray[i].itemCode; });
                this.gridUnAssignData.splice(indexOfItem, 1);
            }
            this.gridUnAssignDataResult = this.loadDataCustom(this.gridUnAssignData);
            this.gridAssignDataResult = this.loadDataCustom(this.gridAssignData);
            this.gridAssignArray = new Array();
        }
    };
    SetupPictureAnalysisProfAnalysisComponent.prototype.onClickRemove = function () {
        var _this = this;
        if (this.entity.assignRemoveEntity == null)
            this.entity.assignRemoveEntity = new Array();
        if (this.gridUnAssignArray.length > 0) {
            var assignRemove;
            var index;
            for (var i = 0; i < this.gridUnAssignArray.length; i++) {
                index = this.entity.assignRemoveEntity.findIndex(function (ind) { return (ind.AssignItemCode == _this.gridUnAssignArray[i].itemCode); });
                if (index > -1)
                    this.entity.assignRemoveEntity.splice(index, 1);
                else {
                    assignRemove = new AssignRemove();
                    assignRemove.UnassignItemCode = this.gridUnAssignArray[i].itemCode;
                    assignRemove.Mode = false;
                    this.entity.assignRemoveEntity.push(assignRemove);
                }
                this.gridUnAssignData.push(this.gridUnAssignArray[i]);
                var indexOfItem = this.gridAssignData.findIndex(function (item) { return item.itemCode == _this.gridUnAssignArray[i].itemCode; });
                this.gridAssignData.splice(indexOfItem, 1);
            }
            this.gridUnAssignDataResult = this.loadDataCustom(this.gridUnAssignData);
            this.gridAssignDataResult = this.loadDataCustom(this.gridAssignData);
            this.gridUnAssignArray = new Array();
        }
    };
    SetupPictureAnalysisProfAnalysisComponent.prototype.onOKAssignUnassign = function () {
        var _this = this;
        this.isLoading = true;
        this.service.PostData(this.entity, this.controllerName, __WEBPACK_IMPORTED_MODULE_6__common_constants__["h" /* ApiActionName */].UpdateAssignUnassignList).subscribe(function (result) {
            _this.message = result.json();
            if (_this.message.status) {
                _this.showToastrMessage(_this.message.lastUserMessage, '', __WEBPACK_IMPORTED_MODULE_6__common_constants__["b" /* ToasterType */].Success);
                _this.gridAssignData = new Array();
                _this.gridUnAssignData = new Array();
            }
            else
                _this.showMessage(_this.message.lastUserMessage, __WEBPACK_IMPORTED_MODULE_6__common_constants__["a" /* UserMessages */].showMessageTitle, _this.message.userMessages);
            _this.closeDlg();
            _this.isLoading = false;
        }, function (errData) { _this.isLoading = false; });
    };
    SetupPictureAnalysisProfAnalysisComponent.prototype.dataStateChangeAssign = function (state) {
        this.gridAssignState = state;
        this.gridAssignDataResult = __webpack_require__.i(__WEBPACK_IMPORTED_MODULE_5__kendo_component__["k" /* process */])(this.gridAssignData, this.gridAssignState);
    };
    SetupPictureAnalysisProfAnalysisComponent.prototype.resetFilterAssign = function () {
        this.gridAssignState.filter = undefined;
        this.gridAssignDataResult = { data: this.gridAssignData, total: this.gridAssignData.length };
    };
    SetupPictureAnalysisProfAnalysisComponent.prototype.dataStateChangeUnAssign = function (state) {
        this.gridUnAssignState = state;
        this.gridUnAssignDataResult = __webpack_require__.i(__WEBPACK_IMPORTED_MODULE_5__kendo_component__["k" /* process */])(this.gridUnAssignData, this.gridUnAssignState);
    };
    SetupPictureAnalysisProfAnalysisComponent.prototype.resetFilterUnAssign = function () {
        this.gridUnAssignState.filter = undefined;
        this.gridUnAssignDataResult = { data: this.gridUnAssignData, total: this.gridUnAssignData.length };
    };
    SetupPictureAnalysisProfAnalysisComponent.prototype.onSelectAllUnassign = function (selectAllState) { };
    SetupPictureAnalysisProfAnalysisComponent.prototype.onSelectAllAssign = function (selectAllState) { };
    SetupPictureAnalysisProfAnalysisComponent.prototype.closeDlg = function () {
        this.isOpenAssignRemove = false;
    };
    return SetupPictureAnalysisProfAnalysisComponent;
}(__WEBPACK_IMPORTED_MODULE_1__common_base_component__["a" /* BaseComponent */]));
__decorate([
    __webpack_require__.i(__WEBPACK_IMPORTED_MODULE_0__angular_component__["q" /* ViewChild */])("topResultCtrlDlg"),
    __metadata("design:type", Object)
], SetupPictureAnalysisProfAnalysisComponent.prototype, "topResultCtrlDlgElem", void 0);
SetupPictureAnalysisProfAnalysisComponent = __decorate([
    __webpack_require__.i(__WEBPACK_IMPORTED_MODULE_0__angular_component__["k" /* Component */])({
        selector: 'setup-pictureanalysis-prof-analysis',
        template: __webpack_require__(2281),
        host: { '(window:resize)': 'onWindowResize($event)' }
    }),
    __metadata("design:paramtypes", [typeof (_a = typeof __WEBPACK_IMPORTED_MODULE_0__angular_component__["l" /* Router */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_0__angular_component__["l" /* Router */]) === "function" && _a || Object, typeof (_b = typeof __WEBPACK_IMPORTED_MODULE_4__providers_providers_component__["a" /* AuthenticationService */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_4__providers_providers_component__["a" /* AuthenticationService */]) === "function" && _b || Object, typeof (_c = typeof __WEBPACK_IMPORTED_MODULE_5__kendo_component__["j" /* DialogService */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_5__kendo_component__["j" /* DialogService */]) === "function" && _c || Object, typeof (_d = typeof __WEBPACK_IMPORTED_MODULE_3_ng2_toastr_ng2_toastr__["ToastsManager"] !== "undefined" && __WEBPACK_IMPORTED_MODULE_3_ng2_toastr_ng2_toastr__["ToastsManager"]) === "function" && _d || Object, typeof (_e = typeof __WEBPACK_IMPORTED_MODULE_0__angular_component__["m" /* ViewContainerRef */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_0__angular_component__["m" /* ViewContainerRef */]) === "function" && _e || Object, typeof (_f = typeof __WEBPACK_IMPORTED_MODULE_3_ng2_toastr_ng2_toastr__["ToastOptions"] !== "undefined" && __WEBPACK_IMPORTED_MODULE_3_ng2_toastr_ng2_toastr__["ToastOptions"]) === "function" && _f || Object, typeof (_g = typeof __WEBPACK_IMPORTED_MODULE_2__config_global_settings__["a" /* GlobalSettings */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_2__config_global_settings__["a" /* GlobalSettings */]) === "function" && _g || Object, typeof (_h = typeof __WEBPACK_IMPORTED_MODULE_0__angular_component__["o" /* NgZone */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_0__angular_component__["o" /* NgZone */]) === "function" && _h || Object, typeof (_j = typeof __WEBPACK_IMPORTED_MODULE_4__providers_providers_component__["b" /* ParisDBService */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_4__providers_providers_component__["b" /* ParisDBService */]) === "function" && _j || Object, typeof (_k = typeof __WEBPACK_IMPORTED_MODULE_0__angular_component__["s" /* Renderer2 */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_0__angular_component__["s" /* Renderer2 */]) === "function" && _k || Object])
], SetupPictureAnalysisProfAnalysisComponent);

var Entity = (function () {
    function Entity() {
        this.assignRemoveEntity = new Array();
    }
    return Entity;
}());
var AssignRemove = (function () {
    function AssignRemove() {
    }
    return AssignRemove;
}());
var _a, _b, _c, _d, _e, _f, _g, _h, _j, _k;


/***/ }),

/***/ 1925:
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
Object.defineProperty(__webpack_exports__, "__esModule", { value: true });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "SetupPictureAnalysisProfAnalysisModule", function() { return SetupPictureAnalysisProfAnalysisModule; });
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_0__angular_component__ = __webpack_require__(49);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_1__kendo_component__ = __webpack_require__(66);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_2__common_pariscommon_Module__ = __webpack_require__(422);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_3__directives_parisdirective_module__ = __webpack_require__(423);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_4__common_loader_module__ = __webpack_require__(253);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_5__common_participationcommon_module__ = __webpack_require__(1709);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_6__setuppictureanalysisprofanalysis_component__ = __webpack_require__(1924);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_7__setuppictureanalysis_module__ = __webpack_require__(1728);
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};








var SetupPictureAnalysisProfAnalysisModule = (function () {
    function SetupPictureAnalysisProfAnalysisModule() {
    }
    return SetupPictureAnalysisProfAnalysisModule;
}());
SetupPictureAnalysisProfAnalysisModule = __decorate([
    __webpack_require__.i(__WEBPACK_IMPORTED_MODULE_0__angular_component__["a" /* NgModule */])({
        declarations: [__WEBPACK_IMPORTED_MODULE_6__setuppictureanalysisprofanalysis_component__["a" /* SetupPictureAnalysisProfAnalysisComponent */]],
        imports: [
            __WEBPACK_IMPORTED_MODULE_0__angular_component__["b" /* FormsModule */], __WEBPACK_IMPORTED_MODULE_0__angular_component__["c" /* CommonModule */], __WEBPACK_IMPORTED_MODULE_0__angular_component__["d" /* AngularSplitModule */], __WEBPACK_IMPORTED_MODULE_0__angular_component__["e" /* AngularDraggableModule */],
            __WEBPACK_IMPORTED_MODULE_1__kendo_component__["a" /* InputsModule */], __WEBPACK_IMPORTED_MODULE_1__kendo_component__["b" /* ButtonsModule */], __WEBPACK_IMPORTED_MODULE_1__kendo_component__["d" /* DatePickerModule */], __WEBPACK_IMPORTED_MODULE_1__kendo_component__["c" /* DialogModule */], __WEBPACK_IMPORTED_MODULE_1__kendo_component__["e" /* ExcelModule */], __WEBPACK_IMPORTED_MODULE_1__kendo_component__["f" /* GridModule */], __WEBPACK_IMPORTED_MODULE_1__kendo_component__["g" /* AutoCompleteModule */], __WEBPACK_IMPORTED_MODULE_1__kendo_component__["h" /* PDFExportModule */],
            __WEBPACK_IMPORTED_MODULE_2__common_pariscommon_Module__["a" /* ParisCommonModule */], __WEBPACK_IMPORTED_MODULE_3__directives_parisdirective_module__["a" /* ParisDirectiveModule */], __WEBPACK_IMPORTED_MODULE_4__common_loader_module__["a" /* LoaderModule */], __WEBPACK_IMPORTED_MODULE_5__common_participationcommon_module__["a" /* ParticipationCommonModule */], __WEBPACK_IMPORTED_MODULE_7__setuppictureanalysis_module__["a" /* SetupPictureAnalysisModule */],
            __WEBPACK_IMPORTED_MODULE_0__angular_component__["f" /* RouterModule */].forChild([{ path: '', component: __WEBPACK_IMPORTED_MODULE_6__setuppictureanalysisprofanalysis_component__["a" /* SetupPictureAnalysisProfAnalysisComponent */] }])
        ],
        exports: [__WEBPACK_IMPORTED_MODULE_6__setuppictureanalysisprofanalysis_component__["a" /* SetupPictureAnalysisProfAnalysisComponent */]]
    })
], SetupPictureAnalysisProfAnalysisModule);



/***/ }),

/***/ 2281:
/***/ (function(module, exports) {

module.exports = "<div #naturalSource>\r\n    <setup-pictureanalysis [selectedMenuValue]=\"selectedMenuValue\"></setup-pictureanalysis>\r\n</div>\r\n<div class=\"split-widget\" [style.height.px]=\"splitHeight\">\r\n    <split direction=\"vertical\" [gutterSize]=\"spliterSepratorSize\" (dragEnd)=\"onDrag($event)\">\r\n        <split-area [size]=\"panSize\" #spliAreaHeight>\r\n            <div class=\"kendo-panel kendo-panel-default\" [class.disable-uppanel]=\"togglePanel.showPanelUpdate\">\r\n                <div class=\"kendo-panel-heading\">\r\n                    <b> Profitability Analysis Setup </b>\r\n                    <buttonpanel (onClickAdd)=\"onClickAdd()\" (onClickUpdate)=\"onClickUpdateRecord()\" (onClickDelete)=\"onClickDeleteRecord()\" [PanelAccess]=\"buttonPanelAccess\"></buttonpanel>\r\n                </div>\r\n                <div class=\"kendo-panel-body\">\r\n                    <section class=\"top-result-ctrl\" #topResultCtrl>\r\n                        <div class=\"inline-control form-group\">\r\n                            <div class=\"inline-group\"><button (click)=\"onClickResequence()\" kendoButton [primary]=\"true\" [disabled]=\"((!gridData?.total>0) || disableButtonAction)\">Resequence</button></div>\r\n                            <div class=\"inline-group\"><button (click)=\"onClickAssignItem()\" kendoButton [primary]=\"true\" [disabled]=\"((!gridData?.total>0) || disableButtonAction)\">Assign Item</button></div>\r\n                            <div class=\"inline-group\"><button (click)=\"onClickPreview()\" kendoButton [primary]=\"true\" [disabled]=\"'true'\">Preview</button></div>\r\n                        </div>\r\n                    </section>\r\n                    <div class=\"clearfix\"> </div>\r\n                    <div class=\"row\">\r\n                        <div class=\"col-xs-12\">\r\n                            <gridviewdraggable *ngIf=\"gridData\" [data]=\"gridData\" [config]=\"config\" [columns]=\"GridModel\" [state]=\"state\" (onSelectrow)=\"onSelectGridRow($event)\" (ondblClickrow)=\"onDoubleClickGridRow($event)\" (resetFilter)=\"resetFilter()\" (dataStateChange)=\"dataStateChange($event)\" [(highlightedRow)]=\"highlightedRows\" [IsDraggable]=\"'true'\"></gridviewdraggable>\r\n                        </div>\r\n                    </div>\r\n                </div>\r\n            </div>\r\n        </split-area>\r\n        <split-area [size]=\"100-panSize\">\r\n            <div class=\"kendo-panel  kendo-panel-default\" *ngIf=\"togglePanel.showPanelUpdate || togglePanel.showPanelDetail\">\r\n                <div class=\"kendo-panel-heading\" data-panel=\"data-panel\">\r\n                    <b> Profitability Analysis Add Row</b>\r\n                    <span data-tooltip-left=\"Return\" class=\"pull-right p-btn-return \" (click)=\"onReturn();\">\r\n                        <i class=\"glyphicon glyphicon-share-alt\"> </i>\r\n                    </span>\r\n                    <span *ngIf=\"togglePanel.showPanelUpdate\" class=\" pull-right mode-label\"> <small> Mode : </small>  <span class=\"label label-info\">{{mode}}</span> &nbsp;</span>\r\n                </div>\r\n                <div class=\"kendo-panel-body view-panel ctrl-align-nrml\">\r\n                    <div class=\"fix-panel\" [hidden]=\"togglePanel.showPanelUpdate\">\r\n                        <h5 class=\"h5\"> <span> Row detail</span></h5>\r\n                        <div class=\"row\">\r\n                            <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                                <div class=\"form-group\">\r\n                                    <strong class=\"vp-title\">Description  :   </strong>\r\n                                    <p class=\"vp-value\">{{entity.rowDescription}}</p>\r\n                                </div>\r\n                            </div>\r\n                        </div>\r\n                    </div>\r\n                    <div class=\"ad-ed-panel\" *ngIf=\"togglePanel.showPanelUpdate\">\r\n                        <div class=\"row\">\r\n                            <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                                <div class=\"form-group\">\r\n                                    <div class=\"mask-text\">\r\n                                        <input name=\"Description\" type=\"text\" #Description=\"ngModel\" [(ngModel)]=\"entity.rowDescription\" inputfocus maxlength=\"40\" required />\r\n                                        <label class=\"control-label\" for=\"Description\"> Description  <span class=\"k-required\">*</span></label>\r\n                                        <i class=\"bar\"></i>\r\n                                    </div>\r\n                                </div>\r\n                            </div>\r\n                        </div>\r\n                    </div>\r\n                </div>\r\n                <div class=\"kendo-panel-footer\" [hidden]=\"togglePanel.showPanelUpdate\">\r\n                    <auditdetail [CreatedBy]=\"entity.createdby\" [CreatedOn]=\"entity.createdDate | date\" [ModifiedBy]=\"entity.revisedBy\" [ModifiedOn]=\"entity.revisedDate | date\"></auditdetail>\r\n                </div>\r\n                <div class=\"kendo-panel-footer\" *ngIf=\"togglePanel.showPanelUpdate\">\r\n                    <auditdetail *ngIf=\"mode!='Add'\" [CreatedBy]=\"entity.createdby\" [CreatedOn]=\"entity.createdDate | date\" [ModifiedBy]=\"entity.revisedBy\" [ModifiedOn]=\"entity.revisedDate | date\"></auditdetail>\r\n                    <savecancelbuttonpanel (onSaveClick)=\"onClickSave()\" (onCancelClick)=\"close()\" [disableSaveButton]=\"!entity.rowDescription || disableSaveButton\"></savecancelbuttonpanel>\r\n                </div>\r\n            </div>\r\n        </split-area>\r\n    </split>\r\n</div>\r\n\r\n<kendo-dialog title=\"Profitability Analysis Assign Items\" *ngIf=\"isOpenAssignRemove\" (close)=\"closeDlg()\" class=\"cust-kendo-dialog edit-dialog lg-dialog \" [ngDraggable]=\"draggable\" [handle]=\"myHandle\">\r\n    <div class=\"dlg-draggable \" #myHandle>\r\n    </div>\r\n    <div class=\"cust-kendo-content minHeight\">\r\n        <section class=\"top-result-ctrl\" #topResultCtrlDlg>\r\n            <div class=\"row\">\r\n                <div class=\"natural-source\">\r\n                    <div class=\"text-center center-block ns-all-controls\">\r\n                        <div class=\"row\">\r\n                            <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                                <div class=\"form-group\">\r\n                                    <div class=\"mask-text\">\r\n                                        <input type=\"text\" name=\"ItemCode\" [(ngModel)]=\"entity.itemCodeLike\" inputfocus />\r\n                                        <label class=\"control-label\">Item Code Contains</label>\r\n                                        <i class=\"bar\"></i>\r\n                                    </div>\r\n                                </div>\r\n                            </div>\r\n                            <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                                <div class=\"form-group\">\r\n                                    <div class=\"mask-text\">\r\n                                        <input type=\"text\" name=\"ItemDescription\" [(ngModel)]=\"entity.itemDescLike\" inputfocus />\r\n                                        <label class=\"control-label\">Description contains</label>\r\n                                        <i class=\"bar\"></i>\r\n                                    </div>\r\n                                </div>\r\n                            </div>\r\n                            <div class=\"col-xs-12 col-sm-6 col-lg-3\">\r\n                                <div class=\"form-group\">\r\n                                    <searchresetbuttonpanel (onSearchClick)=\"onClickSearch()\" (onResetClick)=\"onClickReset()\"></searchresetbuttonpanel>\r\n                                </div>\r\n                            </div>\r\n                        </div>\r\n                    </div>\r\n                </div>\r\n            </div>\r\n        </section>\r\n        <div class=\"row\">\r\n            <div class=\"col-xs-6 view-panel\">\r\n                <h5 class=\"h5\"> <span> UnAssigned Items </span></h5>\r\n                <gridviewcomplexdraggable [name]=\"'Unassigned'\" [data]=\"gridUnAssignDataResult\" [excelExportData]=\"gridUnAssignData\" [selectAll]=\"'true'\" [(mySelection)]=\"gridAssignArray\" [config]=\"gridUnAssignConfig\" [columns]=\"AssignUnAssignColumns\" [state]=\"gridUnAssignState\" (onMultiSelect)=\"onMultiselectUnAssign($event)\" (onselectAllChange)=\"onSelectAllUnassign($event)\" (dataStateChange)=\"dataStateChangeUnAssign($event)\" (resetFilter)=\"resetFilterUnAssign()\"></gridviewcomplexdraggable>\r\n            </div>\r\n            <div class=\"col-xs-6 view-panel\">\r\n                <h5 class=\"h5\"> <span> Assigned Items</span> </h5>\r\n                <gridviewcomplexdraggable [name]=\"'Assigned'\" [data]=\"gridAssignDataResult\" [excelExportData]=\"gridAssignData\" [selectAll]=\"'true'\" [(mySelection)]=\"gridUnAssignArray\" [config]=\"gridAssignConfig\" [columns]=\"AssignUnAssignColumns\" [state]=\"gridAssignState\" (onMultiSelect)=\"onMultiselectAssign($event)\" (onselectAllChange)=\"onSelectAllAssign($event)\" (dataStateChange)=\"dataStateChangeAssign($event)\" (resetFilter)=\"resetFilterAssign()\"></gridviewcomplexdraggable>\r\n            </div>\r\n        </div>\r\n    </div>\r\n    <div class=\"cust-kendo-dialog-buttons \">\r\n        <div class=\"row\">\r\n            <div class=\"col-sm-6\">\r\n                <div class=\"text-left\">\r\n                    <button class=\"k-button  k-primary\" (click)=\"onClickAssign()\" [disabled]=\"!gridAssignArray.length\">Assign</button>\r\n                    <button class=\"k-button\" (click)=\"onClickRemove()\" [disabled]=\"!gridUnAssignArray.length\">Remove</button>\r\n                </div>\r\n            </div>\r\n            <div class=\"col-sm-6\">\r\n                <div class=\"text-right\">\r\n                    <button class=\"k-button k-primary\" (click)=\"onOKAssignUnassign()\">OK</button>\r\n                    <button class=\"k-button\" (click)=\"closeDlg()\">Cancel</button>\r\n                </div>\r\n            </div>\r\n        </div>\r\n    </div>\r\n</kendo-dialog>\r\n<loader *ngIf=\"isLoading\"></loader>";

/***/ })

});
//# sourceMappingURL=19-chunk.1cdf2d6462d4cb000da2.js.map