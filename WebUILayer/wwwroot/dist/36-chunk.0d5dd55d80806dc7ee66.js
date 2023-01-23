webpackJsonp([36],{

/***/ 1936:
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "a", function() { return SetupStmtSchdAHierarchyRowOrderComponent; });
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_0__angular_core__ = __webpack_require__(0);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_1__angular_router__ = __webpack_require__(14);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_2__common_base_component__ = __webpack_require__(17);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_3__providers_providers_component__ = __webpack_require__(7);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_4__progress_kendo_angular_dialog__ = __webpack_require__(21);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_5_ng2_toastr_ng2_toastr__ = __webpack_require__(11);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_5_ng2_toastr_ng2_toastr___default = __webpack_require__.n(__WEBPACK_IMPORTED_MODULE_5_ng2_toastr_ng2_toastr__);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_6__config_global_settings__ = __webpack_require__(25);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_7__common_constants__ = __webpack_require__(13);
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








var SetupStmtSchdAHierarchyRowOrderComponent = (function (_super) {
    __extends(SetupStmtSchdAHierarchyRowOrderComponent, _super);
    function SetupStmtSchdAHierarchyRowOrderComponent(_router, aservice, _message, toastr, vcr, toastrOptions, globalSettings, service, autoservice, zone) {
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
        _this.zone = zone;
        _this.disableResequence = false;
        _this.resequenceList = new Array();
        _this.GridModel = [{ field: 'level1R2MGroupDesc', title: 'Market Group', width: 120, filterable: true, },
            { field: 'level2TerrName', title: 'Level2 Region', width: 120, filterable: true },
            { field: 'level2R2MGroupDesc', title: 'Level2 Market', width: 120, filterable: true },
            { field: 'level3TerrName', title: 'Level3 Region', width: 120, filterable: true, },
            { field: 'level3R2MGroupDesc', title: 'Level3 Market', width: 120, filterable: true },
            { field: 'defaultLevel', title: 'Detail Level', width: 120, filterable: true }];
        _this.isLoading = true;
        _this.entity = new Entity();
        _this.autoDataSource = new AutoDataSource();
        _this.selectedMenuValue = '/participation/setup-stmt-schdahierarchy';
        _this.statementSetupMenuData.splice(6, 1);
        return _this;
    }
    SetupStmtSchdAHierarchyRowOrderComponent.prototype.ngOnInit = function () {
        this.setWindowAccessId(this.globalSettings);
        this.SetSpliterHeight(window.innerHeight);
        this.getStatementId();
        this.fillAutoCompletes();
        this.getGridData({ statementId: this.entity.statementId });
    };
    SetupStmtSchdAHierarchyRowOrderComponent.prototype.ngDoCheck = function () {
        this.SetSpliterHeight(window.innerHeight - this.naturalSrce);
        this.windowCurrentHeight = window.innerHeight;
        this.config.height = this.setGridViewHeight(50);
    };
    SetupStmtSchdAHierarchyRowOrderComponent.prototype.getNaturalSourceHeight = function (e) {
        this.naturalSrce = e;
    };
    SetupStmtSchdAHierarchyRowOrderComponent.prototype.getStatementId = function () {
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
    SetupStmtSchdAHierarchyRowOrderComponent.prototype.postLoadGridData = function () {
        this.GridResult.length ? this.disableResequence = false : this.disableResequence = true;
    };
    SetupStmtSchdAHierarchyRowOrderComponent.prototype.fillAutoCompletes = function () {
        this.getMarketGroupList();
        this.getTerrRegionList();
    };
    SetupStmtSchdAHierarchyRowOrderComponent.prototype.getMarketGroupList = function () {
        var _this = this;
        this.isLoading = true;
        this.autoservice.GetListItemData({ ItemValue: 2 }, __WEBPACK_IMPORTED_MODULE_7__common_constants__["h" /* ApiActionName */].GetMarketGroupList).subscribe(function (result) {
            _this.autoDataSource.marketgroupTypeData = result.json();
        }, function (errData) { _this.isLoading = false; });
        this.isLoading = false;
    };
    SetupStmtSchdAHierarchyRowOrderComponent.prototype.getTerrRegionList = function () {
        var _this = this;
        this.isLoading = true;
        this.autoservice.GetListItemData({ ItemValue: this.entity.statementId, ItemData: 'LISTALL' }, "GetTerrRegionList").subscribe(function (result) {
            _this.autoDataSource.regionTypeData = result.json();
        }, function (errData) { _this.isLoading = false; });
        this.isLoading = false;
    };
    SetupStmtSchdAHierarchyRowOrderComponent.prototype.postonSelectGridRow = function (e) {
        this.handleGridRowSelect(e);
    };
    SetupStmtSchdAHierarchyRowOrderComponent.prototype.postonDoubleClickGridRow = function (e) {
        this.handleGridRowSelect(e);
    };
    SetupStmtSchdAHierarchyRowOrderComponent.prototype.handleGridRowSelect = function (e) {
        this.getGridSelectedRecord({ rowId: e.dataItem.rowId });
    };
    SetupStmtSchdAHierarchyRowOrderComponent.prototype.postSelectedRecord = function () {
        this.onMarketGroupChange(this.entity.level1R2MGroupCode);
        this.onLevel2MarketChange(this.entity.level2R2MGroupCode);
        this.onLevel3MarketChange(this.entity.level3R2MGroupCode);
        this.onLevel2RegionChange(this.entity.level1TerrCode);
        this.onLevel3RegionChange(this.entity.level2TerrCode);
        this.getStatementId();
    };
    SetupStmtSchdAHierarchyRowOrderComponent.prototype.onClickAdd = function () {
        this.entity = new Entity();
        this.onClickAddRecord();
    };
    SetupStmtSchdAHierarchyRowOrderComponent.prototype.onClickSave = function () {
        if (this.validateFields()) {
            this.getStatementId();
            this.onClickSaveRecord(this.entity);
        }
    };
    SetupStmtSchdAHierarchyRowOrderComponent.prototype.postInsertUpdateGrid = function () {
        this.getStatementId();
        this.getGridData({ statementId: this.entity.statementId });
    };
    SetupStmtSchdAHierarchyRowOrderComponent.prototype.onClickResequence = function () {
        this.resequenceList = [];
        for (var i = 1; i <= this.gridData.data.length; i++) {
            this.resequenceList.push({ "key": this.gridData.data[i - 1].rowSeqNumber, "value": i });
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
    SetupStmtSchdAHierarchyRowOrderComponent.prototype.resequence = function () {
        var _this = this;
        this.isLoading = true;
        this.entity.flag = this.ActionFlags.Add;
        this.service.PostData(this.entity, "SetupStmtSchdAHierarchyColumnOrder", "InsertUpdateDetails").subscribe(function (result) {
            _this.disableResequence = true;
            _this.message = result.json();
            if (_this.message.status) {
                _this.showToastrMessage('Resequencing Successful', '', __WEBPACK_IMPORTED_MODULE_7__common_constants__["b" /* ToasterType */].Success);
                _this.getGridData({ statementId: _this.entity.statementId });
            }
            else
                _this.showMessage(_this.message.lastUserMessage, __WEBPACK_IMPORTED_MODULE_7__common_constants__["a" /* UserMessages */].showMessageTitle, _this.message.userMessages);
            _this.isLoading = false;
        }, function (errData) { _this.disableResequence = true; _this.isLoading = false; });
    };
    SetupStmtSchdAHierarchyRowOrderComponent.prototype.onMarketGroupChange = function (value) {
        this.entity.level1R2MGroupCode = value ? value : null;
        this.entity.selectedMarketGroup = this.getItemData(this.autoDataSource.marketgroupTypeData, value, null);
    };
    SetupStmtSchdAHierarchyRowOrderComponent.prototype.onLevel2MarketChange = function (value) {
        this.entity.level2R2MGroupCode = value ? value : null;
        this.entity.selectedLevel2Market = this.getItemData(this.autoDataSource.marketgroupTypeData, value, null);
    };
    SetupStmtSchdAHierarchyRowOrderComponent.prototype.onLevel3MarketChange = function (value) {
        this.entity.level3R2MGroupCode = value ? value : null;
        this.entity.selectedLevel3Market = this.getItemData(this.autoDataSource.marketgroupTypeData, value, null);
    };
    SetupStmtSchdAHierarchyRowOrderComponent.prototype.onLevel2RegionChange = function (value) {
        this.entity.level1TerrCode = value ? value : null;
        this.entity.selectedLevel2Region = this.getItemData(this.autoDataSource.regionTypeData, value, null);
    };
    SetupStmtSchdAHierarchyRowOrderComponent.prototype.onLevel3RegionChange = function (value) {
        this.entity.level2TerrCode = value ? value : null;
        this.entity.selectedLevel3Region = this.getItemData(this.autoDataSource.regionTypeData, value, null);
    };
    SetupStmtSchdAHierarchyRowOrderComponent.prototype.validateFields = function () {
        var _this = this;
        if (this.entity.selectedLevel2Market && this.entity.selectedLevel2Region) {
            this.showMessage('Can select either Level2 Region or Level2 Market').subscribe(function (result) {
                _this.setFocusAfterValidation("level2Region");
            });
            return false;
        }
        if (this.entity.selectedLevel3Market && this.entity.selectedLevel3Region) {
            this.showMessage('Can select either Level3 Region or Level3 Market').subscribe(function (result) {
                _this.setFocusAfterValidation("level3Region");
            });
            return false;
        }
        if ((this.entity.selectedLevel3Market || this.entity.selectedLevel3Region) && (!this.entity.selectedLevel2Market && !this.entity.selectedLevel2Region)) {
            this.showMessage('Please select Level2 Region/Market').subscribe(function (result) {
                _this.setFocusAfterValidation("level2Region");
            });
            return false;
        }
        return true;
    };
    SetupStmtSchdAHierarchyRowOrderComponent.prototype.closeChild = function () {
        this.close();
        if (this.selectedRow)
            this.onSelectGridRow(this.selectedRow);
    };
    SetupStmtSchdAHierarchyRowOrderComponent.prototype.onClickBack = function () {
        this.globalSettings.currentScreen.routelink = "/participation/setup-stmt-schdahierarchy";
        this.navigateToParentChildPage(this.globalSettings, this.zone);
    };
    SetupStmtSchdAHierarchyRowOrderComponent.prototype.postonDeleteGridRow = function () {
        this.getGridData({ statementId: this.entity.statementId });
    };
    return SetupStmtSchdAHierarchyRowOrderComponent;
}(__WEBPACK_IMPORTED_MODULE_2__common_base_component__["a" /* BaseComponent */]));
SetupStmtSchdAHierarchyRowOrderComponent = __decorate([
    __webpack_require__.i(__WEBPACK_IMPORTED_MODULE_0__angular_core__["Component"])({
        selector: 'schdahierarchyroworder',
        template: __webpack_require__(2290),
        host: { '(window:resize)': 'onWindowResize($event)' }
    }),
    __metadata("design:paramtypes", [typeof (_a = typeof __WEBPACK_IMPORTED_MODULE_1__angular_router__["Router"] !== "undefined" && __WEBPACK_IMPORTED_MODULE_1__angular_router__["Router"]) === "function" && _a || Object, typeof (_b = typeof __WEBPACK_IMPORTED_MODULE_3__providers_providers_component__["a" /* AuthenticationService */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_3__providers_providers_component__["a" /* AuthenticationService */]) === "function" && _b || Object, typeof (_c = typeof __WEBPACK_IMPORTED_MODULE_4__progress_kendo_angular_dialog__["d" /* DialogService */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_4__progress_kendo_angular_dialog__["d" /* DialogService */]) === "function" && _c || Object, typeof (_d = typeof __WEBPACK_IMPORTED_MODULE_5_ng2_toastr_ng2_toastr__["ToastsManager"] !== "undefined" && __WEBPACK_IMPORTED_MODULE_5_ng2_toastr_ng2_toastr__["ToastsManager"]) === "function" && _d || Object, typeof (_e = typeof __WEBPACK_IMPORTED_MODULE_0__angular_core__["ViewContainerRef"] !== "undefined" && __WEBPACK_IMPORTED_MODULE_0__angular_core__["ViewContainerRef"]) === "function" && _e || Object, typeof (_f = typeof __WEBPACK_IMPORTED_MODULE_5_ng2_toastr_ng2_toastr__["ToastOptions"] !== "undefined" && __WEBPACK_IMPORTED_MODULE_5_ng2_toastr_ng2_toastr__["ToastOptions"]) === "function" && _f || Object, typeof (_g = typeof __WEBPACK_IMPORTED_MODULE_6__config_global_settings__["a" /* GlobalSettings */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_6__config_global_settings__["a" /* GlobalSettings */]) === "function" && _g || Object, typeof (_h = typeof __WEBPACK_IMPORTED_MODULE_3__providers_providers_component__["b" /* ParisDBService */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_3__providers_providers_component__["b" /* ParisDBService */]) === "function" && _h || Object, typeof (_j = typeof __WEBPACK_IMPORTED_MODULE_3__providers_providers_component__["c" /* AutocompleteService */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_3__providers_providers_component__["c" /* AutocompleteService */]) === "function" && _j || Object, typeof (_k = typeof __WEBPACK_IMPORTED_MODULE_0__angular_core__["NgZone"] !== "undefined" && __WEBPACK_IMPORTED_MODULE_0__angular_core__["NgZone"]) === "function" && _k || Object])
], SetupStmtSchdAHierarchyRowOrderComponent);

var Entity = (function () {
    function Entity() {
        this.resequenceEntity = new ResequenceEntity();
    }
    return Entity;
}());
var AutoDataSource = (function () {
    function AutoDataSource() {
    }
    return AutoDataSource;
}());
var ResequenceEntity = (function () {
    function ResequenceEntity() {
        this.indicator = "R";
    }
    return ResequenceEntity;
}());
var _a, _b, _c, _d, _e, _f, _g, _h, _j, _k;


/***/ }),

/***/ 1937:
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
Object.defineProperty(__webpack_exports__, "__esModule", { value: true });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "SetupStmtSchdAHierarchyRowOrderModule", function() { return SetupStmtSchdAHierarchyRowOrderModule; });
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_0__angular_component__ = __webpack_require__(49);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_1__common_participationcommon_module__ = __webpack_require__(1709);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_2__kendo_component__ = __webpack_require__(66);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_3__common_pariscommon_Module__ = __webpack_require__(422);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_4__directives_parisdirective_module__ = __webpack_require__(423);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_5__common_loader_module__ = __webpack_require__(253);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_6__schdahierarchyroworder_component__ = __webpack_require__(1936);
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};







var SetupStmtSchdAHierarchyRowOrderModule = (function () {
    function SetupStmtSchdAHierarchyRowOrderModule() {
    }
    return SetupStmtSchdAHierarchyRowOrderModule;
}());
SetupStmtSchdAHierarchyRowOrderModule = __decorate([
    __webpack_require__.i(__WEBPACK_IMPORTED_MODULE_0__angular_component__["a" /* NgModule */])({
        declarations: [__WEBPACK_IMPORTED_MODULE_6__schdahierarchyroworder_component__["a" /* SetupStmtSchdAHierarchyRowOrderComponent */]],
        imports: [__WEBPACK_IMPORTED_MODULE_0__angular_component__["b" /* FormsModule */], __WEBPACK_IMPORTED_MODULE_0__angular_component__["c" /* CommonModule */], __WEBPACK_IMPORTED_MODULE_0__angular_component__["d" /* AngularSplitModule */],
            __WEBPACK_IMPORTED_MODULE_2__kendo_component__["a" /* InputsModule */], __WEBPACK_IMPORTED_MODULE_2__kendo_component__["b" /* ButtonsModule */], __WEBPACK_IMPORTED_MODULE_2__kendo_component__["d" /* DatePickerModule */], __WEBPACK_IMPORTED_MODULE_2__kendo_component__["c" /* DialogModule */], __WEBPACK_IMPORTED_MODULE_2__kendo_component__["e" /* ExcelModule */], __WEBPACK_IMPORTED_MODULE_2__kendo_component__["f" /* GridModule */], __WEBPACK_IMPORTED_MODULE_2__kendo_component__["g" /* AutoCompleteModule */], __WEBPACK_IMPORTED_MODULE_2__kendo_component__["h" /* PDFExportModule */],
            __WEBPACK_IMPORTED_MODULE_3__common_pariscommon_Module__["a" /* ParisCommonModule */], __WEBPACK_IMPORTED_MODULE_4__directives_parisdirective_module__["a" /* ParisDirectiveModule */], __WEBPACK_IMPORTED_MODULE_5__common_loader_module__["a" /* LoaderModule */], __WEBPACK_IMPORTED_MODULE_1__common_participationcommon_module__["a" /* ParticipationCommonModule */], __WEBPACK_IMPORTED_MODULE_0__angular_component__["f" /* RouterModule */].forChild([{ path: '', component: __WEBPACK_IMPORTED_MODULE_6__schdahierarchyroworder_component__["a" /* SetupStmtSchdAHierarchyRowOrderComponent */] }])],
        exports: [__WEBPACK_IMPORTED_MODULE_6__schdahierarchyroworder_component__["a" /* SetupStmtSchdAHierarchyRowOrderComponent */]]
    })
], SetupStmtSchdAHierarchyRowOrderModule);



/***/ }),

/***/ 2290:
/***/ (function(module, exports) {

module.exports = "<stmt-search [menuData]=\"statementSetupMenuData\" [selectedMenuValue]=\"selectedMenuValue\" [isOpenedSearch]=\"false\" (getNaturalSourceHeight)=\"getNaturalSourceHeight($event)\" [(selectedContractGroup)]=selectedContractGroup></stmt-search>\r\n<div class=\"split-widget\" [style.height.px]=\"splitHeight\">\r\n    <split direction=\"vertical\" [gutterSize]=\"spliterSepratorSize\" [disabled]=\"false\" (dragEnd)=\"onDrag($event)\">\r\n        <split-area [size]=\"panSize\" #spliAreaHeight>\r\n            <div class=\"kendo-panel kendo-panel-default\" [class.disable-uppanel]=\"togglePanel.showPanelUpdate\">\r\n                <div class=\"kendo-panel-heading\">\r\n                    <b>Schedule A Row Order</b>\r\n                    <buttonpanel (onClickAdd)=\"onClickAdd()\" (onClickUpdate)=\"onClickUpdateRecord()\" (onClickDelete)=\"onClickDeleteRecord()\" [PanelAccess]=\"buttonPanelAccess\"></buttonpanel>\r\n                </div>\r\n                <div class=\"kendo-panel-body\" [hidden]=\"!togglePanel.ShowPanelResult\">\r\n                    <section class=\"top-result-ctrl\" #topResultCtrl>\r\n                        <div class=\"inline-control form-group\">\r\n                            <div class=\"inline-group\"><button (click)=\"onClickBack()\" kendoButton class=\"k-button\">Back </button></div>\r\n                            <div class=\"inline-group\"><button (click)=\"onClickResequence()\" kendoButton [primary]=\"true\" class=\"k-button\" [disabled]=\"disableResequence || !actualButtonPanelMatrix?.AllowAdd\">Resequence</button></div>\r\n                        </div>\r\n                    </section>\r\n                    <div class=\"clearfix\"> </div>\r\n                    <div class=\"row\">\r\n                        <div class=\"col-xs-12\">\r\n                            <gridviewdraggable *ngIf=\"gridData\" [data]=\"gridData\" [config]=\"config\" [columns]=\"GridModel\" [state]=\"state\" [IsDraggable]=\"'true'\" (onSelectrow)=\"onSelectGridRow($event)\" (ondblClickrow)=\"onDoubleClickGridRow($event)\" (resetFilter)=\"resetFilter()\" (dataStateChange)=\"dataStateChange($event)\" [(highlightedRow)]=\"highlightedRows\"></gridviewdraggable>\r\n                        </div>\r\n                    </div>\r\n                </div>\r\n            </div>\r\n        </split-area>\r\n        <split-area [size]=\"100-panSize\">\r\n            <div class=\"kendo-panel kendo-panel-default\" *ngIf=\"togglePanel.showPanelUpdate || togglePanel.showPanelDetail\">\r\n                <div class=\"kendo-panel-heading\" data-panel=\"data-panel\">\r\n                    <b>Schedule A Report Levels</b>\r\n                    <span data-tooltip-left=\"Return\" class=\"pull-right p-btn-return \" (click)=\"onReturn();\">\r\n                        <i class=\"glyphicon glyphicon-share-alt\"> </i>\r\n                    </span>\r\n                    <span *ngIf=\"togglePanel.showPanelUpdate\" class=\" pull-right mode-label\">\r\n                        <small> Mode : </small>  <span class=\"label label-info\">{{mode}}</span>\r\n                    </span>\r\n                </div>\r\n                <div class=\"kendo-panel-body view-panel\">\r\n                    <div class=\"fix-panel\" [hidden]=\"togglePanel.showPanelUpdate\">\r\n                        <div class=\"row\">\r\n                            <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                                <strong class=\"vp-title\">Market Group :</strong>\r\n                                <p class=\"vp-value\">{{entity.selectedMarketGroup}}</p>\r\n                            </div>\r\n                        </div>\r\n                        <div class=\"row\">\r\n                            <div class=\"col-xs-12 col-md-1\">\r\n                                <div class=\"form-group\">\r\n                                    <label class=\"\">Level 2:</label>\r\n                                </div>\r\n                            </div>\r\n                            <div class=\"col-xs-6 col-md-3\">\r\n                                <strong class=\"vp-title\">Market:</strong>\r\n                                <p class=\"vp-value\">{{entity.selectedLevel2Market}}</p>\r\n                            </div>\r\n                            <div class=\"col-xs-6 col-md-3\">\r\n                                <strong class=\"vp-title\">Region:</strong>\r\n                                <p class=\"vp-value\">{{entity.selectedLevel2Region}}</p>\r\n                            </div>\r\n                        </div>\r\n                        <div class=\"row\">\r\n                            <div class=\"col-xs-12 col-md-1\">\r\n                                <div class=\"form-group\">\r\n                                    <label class=\"\">Level 3:</label>\r\n                                </div>\r\n                            </div>\r\n                            <div class=\"col-xs-6 col-md-3\">\r\n                                <strong class=\"vp-title\">Market:</strong>\r\n                                <p class=\"vp-value\">{{entity.selectedLevel3Market}}</p>\r\n                            </div>\r\n                            <div class=\"col-xs-6 col-md-3\">\r\n                                <strong class=\"vp-title\">Region:</strong>\r\n                                <p class=\"vp-value\">{{entity.selectedLevel3Region}}</p>\r\n                            </div>\r\n                        </div>\r\n                        <div class=\"row\">\r\n                            <div class=\"col-xs-12 col-sm-6 col-md-3 form-group\">\r\n                                <label class=\"control pad0\">\r\n                                    Default Level\r\n                                    &nbsp;\r\n                                </label>\r\n                                <label class=\"control control-checkbox\">\r\n                                    By Territory\r\n                                    <input type=\"checkbox\" name=\"DefaultLevel\" [disabled]=\"true\" [checked]=\"entity.terrDetailIndicator\" [(ngModel)]=\"entity.terrDetailIndicator\">\r\n                                    <div class=\"control-indicator\"></div>\r\n                                </label>\r\n                            </div>\r\n                        </div>\r\n                    </div>\r\n                    <div class=\"ad-ed-panel\" *ngIf=\"togglePanel.showPanelUpdate\">\r\n                        <div class=\"row\">\r\n                            <div class=\"col-xs-12 xol-sm-6 col-md-3\">\r\n                                <div class=\"form-group\">\r\n                                    <div class=\"mask-text\">\r\n                                        <autocompletelist [(AutodataSource)]=\"autoDataSource.marketgroupTypeData\" (onValueChange)=\"onMarketGroupChange($event)\" [(selectedValue)]=\"entity.selectedMarketGroup\" [istoggle]=\"'true'\" class=\"cust-widget\" required></autocompletelist>\r\n                                        <label class=\"control-label\"> Market Group <span class=\"k-required\">*</span></label>\r\n                                        <i class=\"bar\"></i>\r\n                                    </div>\r\n                                </div>\r\n                            </div>\r\n                        </div>\r\n                        <div class=\"row\">\r\n                            <div class=\"col-xs-12 col-md-1\">\r\n                                <div class=\"form-group\">\r\n                                    <label class=\"\">Level 2:</label>\r\n                                </div>\r\n                            </div>\r\n                            <div class=\"col-xs-12 col-md-6 or-operator-wrap\">\r\n                                <div class=\"row\">\r\n                                    <div class=\"col-xs-12 col-md-6\">\r\n                                        <div class=\"form-group\">\r\n                                            <div class=\"mask-text\">\r\n                                                <autocompletelist [(AutodataSource)]=\"autoDataSource.marketgroupTypeData\" (onValueChange)=\"onLevel2MarketChange($event)\" [(selectedValue)]=\"entity.selectedLevel2Market\" [istoggle]=\"'true'\" class=\"cust-widget\"></autocompletelist>\r\n                                                <label class=\"control-label\">Market </label>\r\n                                                <i class=\"bar\"></i>\r\n                                            </div>\r\n                                        </div>\r\n                                        <span class=\"or-operator\">\r\n                                            <strong> OR </strong>\r\n                                        </span>\r\n                                    </div>\r\n                                    <div class=\"col-xs-12 col-md-6\">\r\n                                        <div class=\"form-group\">\r\n                                            <div class=\"mask-text\">\r\n                                                <autocompletelist name=\"level2Region\" [(AutodataSource)]=\"autoDataSource.regionTypeData\" (onValueChange)=\"onLevel2RegionChange($event)\" [(selectedValue)]=\"entity.selectedLevel2Region\" [istoggle]=\"'true'\" class=\"cust-widget\"></autocompletelist>\r\n                                                <label class=\"control-label\"> Region </label>\r\n                                                <i class=\"bar\"></i>\r\n                                            </div>\r\n                                        </div>\r\n                                    </div>\r\n                                </div>\r\n                            </div>\r\n                        </div>\r\n                        <div class=\"row\">\r\n                            <div class=\"col-xs-12 col-md-1\">\r\n                                <div class=\"form-group\">\r\n                                    <label class=\"\">Level 3 :</label>\r\n                                </div>\r\n                            </div>\r\n                            <div class=\"col-xs-12 col-md-6 or-operator-wrap\">\r\n                                <div class=\"row\">\r\n                                    <div class=\"col-xs-12 col-md-6\">\r\n                                        <div class=\"form-group\">\r\n                                            <div class=\"mask-text\">\r\n                                                <autocompletelist [(AutodataSource)]=\"autoDataSource.marketgroupTypeData\" (onValueChange)=\"onLevel3MarketChange($event)\" [(selectedValue)]=\"entity.selectedLevel3Market\" [istoggle]=\"'true'\" class=\"cust-widget\"></autocompletelist>\r\n                                                <label class=\"control-label\"> Market </label>\r\n                                                <i class=\"bar\"></i>\r\n                                            </div>\r\n                                        </div>\r\n                                        <span class=\"or-operator\">\r\n                                            <strong> OR </strong>\r\n                                        </span>\r\n                                    </div>\r\n                                    <div class=\"col-xs-12 col-md-6\">\r\n                                        <div class=\"form-group\">\r\n                                            <div class=\"mask-text\">\r\n                                                <autocompletelist name=\"level3Region\" [(AutodataSource)]=\"autoDataSource.regionTypeData\" (onValueChange)=\"onLevel3RegionChange($event)\" [(selectedValue)]=\"entity.selectedLevel3Region\" [istoggle]=\"'true'\" class=\"cust-widget\"></autocompletelist>\r\n                                                <label class=\"control-label\"> Region </label>\r\n                                                <i class=\"bar\"></i>\r\n                                            </div>\r\n                                        </div>\r\n                                    </div>\r\n                                </div>\r\n                            </div>\r\n                        </div>\r\n                        <div class=\"row\">\r\n                            <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                                <label class=\"control pad0\">\r\n                                    Default Level\r\n                                    &nbsp;\r\n                                </label>\r\n                                <label class=\"control control-checkbox\">\r\n                                    By Territory\r\n                                    <input type=\"checkbox\" name=\"DefaultLevel\" [checked]=\"entity.terrDetailIndicator\" [(ngModel)]=\"entity.terrDetailIndicator\">\r\n                                    <div class=\"control-indicator\"></div>\r\n                                </label>\r\n                            </div>\r\n                        </div>\r\n                    </div>\r\n                </div>\r\n                <div class=\"kendo-panel-footer\" [hidden]=\"togglePanel.showPanelUpdate\">\r\n                    <auditdetail [CreatedBy]=\"entity.createdby\" [CreatedOn]=\"entity.createdDate\" [ModifiedBy]=\"entity.revisedBy\" [ModifiedOn]=\"entity.revisedDate \"></auditdetail>\r\n                </div>\r\n                <div class=\"kendo-panel-footer\" *ngIf=\"togglePanel.showPanelUpdate\">\r\n                    <auditdetail *ngIf=\"mode==='Edit'\" [CreatedBy]=\"entity.createdby\" [CreatedOn]=\"entity.createdDate\" [ModifiedBy]=\"entity.revisedBy\" [ModifiedOn]=\"entity.revisedDate\"></auditdetail>\r\n                    <savecancelbuttonpanel [disableSaveButton]=\"!entity.selectedMarketGroup || disableSaveButton\" (onSaveClick)=\"onClickSave()\" (onCancelClick)=\"closeChild()\"></savecancelbuttonpanel>\r\n                </div>\r\n            </div>\r\n        </split-area>\r\n    </split>\r\n</div>\r\n<loader *ngIf=\"isLoading\"></loader>";

/***/ })

});
//# sourceMappingURL=36-chunk.0d5dd55d80806dc7ee66.js.map