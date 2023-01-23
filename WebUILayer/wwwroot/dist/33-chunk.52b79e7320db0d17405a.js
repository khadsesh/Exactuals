webpackJsonp([33],{

/***/ 1945:
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "a", function() { return SetupStmtThirdPartyParticipationsComponent; });
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_0__angular_component__ = __webpack_require__(49);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_1__common_base_component__ = __webpack_require__(17);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_2__providers_providers_component__ = __webpack_require__(7);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_3__kendo_component__ = __webpack_require__(66);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_4_ng2_toastr_ng2_toastr__ = __webpack_require__(11);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_4_ng2_toastr_ng2_toastr___default = __webpack_require__.n(__WEBPACK_IMPORTED_MODULE_4_ng2_toastr_ng2_toastr__);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_5__config_global_settings__ = __webpack_require__(25);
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








var SetupStmtThirdPartyParticipationsComponent = (function (_super) {
    __extends(SetupStmtThirdPartyParticipationsComponent, _super);
    function SetupStmtThirdPartyParticipationsComponent(router, aservice, _message, toastr, globalSettings, vcr, toastrOptions, service, autoservice) {
        var _this = _super.call(this, router, aservice, _message, toastr, vcr, toastrOptions, service) || this;
        _this.router = router;
        _this.aservice = aservice;
        _this._message = _message;
        _this.toastr = toastr;
        _this.globalSettings = globalSettings;
        _this.vcr = vcr;
        _this.toastrOptions = toastrOptions;
        _this.service = service;
        _this.autoservice = autoservice;
        _this.flyOffMode = '';
        _this.GridModel = [{ field: 'excludeIndicator', title: 'Exclude', width: 50, filterable: true, template: '<input type="checkbox"[checked] = "dataItem.excludeIndicator" disabled />' },
            { field: 'partName', title: 'Participant', width: 150, filterable: true, },
            { field: 'obligationNumber', title: 'Statement', width: 150, filterable: true, },
            { field: 'deemedIndicator', title: 'Deemed', width: 50, filterable: true, template: '<input type= "checkbox" [checked]= "dataItem.deemedIndicator" disabled />' },
            { field: 'deemedParticipantName', title: 'Deemed Statement', width: 50, filterable: true, },
            { field: 'deemedItemCode', title: 'Deemed Based Item', width: 50, filterable: true, },
            { field: 'deemedPreBreakPct', title: 'Pre Break Deemed %', width: 50, filterable: true, },
            { field: 'deemedPostBreakPct', title: 'Post Break Deemed %', width: 50, filterable: true, },
            { field: 'deemedInitialComp', title: 'Initial Compensation', width: 50, filterable: true, },
            { field: 'partShareParticipantName', title: 'Participation Share Statement', width: 100, filterable: true, },
            { field: 'partShareItemCode', title: 'Part Share Item', width: 100, filterable: true, },
            { field: 'partSharePct', title: '% Applied', width: 50, filterable: true, },
            { field: 'stmtEpisodesCount', title: 'Stmt Episode Cnt', width: 50, filterable: true, },
            { field: 'thirdPartyEpisodesCount', title: '3rd Party Episode Cnt', width: 50, filterable: true, },
            { field: 'stmtEpisodesItemCode', title: 'Stmt Episode Item', width: 50, filterable: true, },
            { field: 'thirdPartyEpisodesItemCode', title: '3rd Party Episode Item', width: 50, filterable: true, }];
        _this.isLoading = true;
        _this.entity = new Entity();
        _this.autoDataSource = new AutoDataSource();
        _this.selectedMenuValue = '/participation/setup-stmt-3rdParty';
        return _this;
    }
    SetupStmtThirdPartyParticipationsComponent.prototype.ngOnInit = function () {
        this.overrideActualAccessControl(true, false, true);
        this.setWindowAccessId(this.globalSettings);
        this.SetSpliterHeight(window.innerHeight);
        this.setEntity();
        this.fillAutoCompleteAndGrid();
    };
    SetupStmtThirdPartyParticipationsComponent.prototype.ngDoCheck = function () {
        this.SetSpliterHeight(window.innerHeight - this.naturalSrce);
        this.windowCurrentHeight = window.innerHeight;
        this.config.height = this.setGridViewHeight(50);
    };
    SetupStmtThirdPartyParticipationsComponent.prototype.getNaturalSourceHeight = function (e) {
        this.naturalSrce = e;
    };
    SetupStmtThirdPartyParticipationsComponent.prototype.fillAutoCompleteAndGrid = function () {
        var _this = this;
        __webpack_require__.i(__WEBPACK_IMPORTED_MODULE_7_rxjs_observable_forkJoin__["forkJoin"])([this.autoservice.GetListItemData({ itemData: this.entity.statementId, itemValue: this.entity.groupId }, __WEBPACK_IMPORTED_MODULE_6__common_constants__["h" /* ApiActionName */].GetStmtThirdPartDetail),
            this.service.SearchData({ groupId: this.entity.groupId, StatementId: this.entity.statementId }, this.controllerName)]).subscribe(function (results) {
            _this.autoDataSource.StatementData = results[0].json();
            var tempParticipantStatementData = [];
            results[0].json().forEach(function (d) {
                if (d.sortOrder != "D")
                    tempParticipantStatementData.push(d);
            });
            _this.autoDataSource.ParticipantStatementData = tempParticipantStatementData;
            _this.bindGrid(results[1].json());
            _this.isLoading = false;
        }, function (errData) { _this.isLoading = false; });
    };
    SetupStmtThirdPartyParticipationsComponent.prototype.setEntity = function () {
        var selectedNode = localStorage.getItem("selectedSetupStmtItemHierarchy") ? JSON.parse(localStorage.getItem("selectedSetupStmtItemHierarchy")) : null;
        var selectedSetupStmtNode = localStorage.getItem("selectedSetupStmtNode") ? JSON.parse(localStorage.getItem("selectedSetupStmtNode")) : null;
        var selectedContractGroup = localStorage.getItem("selectedContractGroup") ? JSON.parse(localStorage.getItem("selectedContractGroup")) : null;
        this.entity.statementId = selectedSetupStmtNode.rootId;
        this.entity.groupId = selectedContractGroup.groupId;
        this.entity.flag = this.mode == "Add" ? this.ActionFlags.Add : this.ActionFlags.Update;
    };
    SetupStmtThirdPartyParticipationsComponent.prototype.onBasedForDeemedAmountChange = function (value) {
        this.entity.deemedStmtId = value;
        this.entity.selectedBasedForDeemedAmount = this.getItemData(this.autoDataSource.StatementData, value, null);
    };
    SetupStmtThirdPartyParticipationsComponent.prototype.onStatementChange = function (value) {
        this.entity.partShareStmtId = value;
        this.entity.selectedStatement = this.getItemData(this.autoDataSource.ParticipantStatementData, value, null);
    };
    SetupStmtThirdPartyParticipationsComponent.prototype.postonSelectGridRow = function (e) {
        this.setEntity();
        this.getGridSelectedRecord({ statementId: this.entity.statementId, contractId: this.entity.contractId, ProcessStmtId: this.entity.processStmtId });
        this.participantName = this.entity.partName;
        this.obligationNumber = this.entity.obligationNumber;
    };
    SetupStmtThirdPartyParticipationsComponent.prototype.postSelectedRecord = function () {
        this.entity.selectedBasedForDeemedAmount = this.getItemData(this.autoDataSource.StatementData, this.entity.deemedStmtId, null);
        this.entity.selectedStatement = this.getItemData(this.autoDataSource.StatementData, this.entity.partShareStmtId, null);
        this.entity.partName = this.participantName;
        this.entity.obligationNumber = this.obligationNumber;
    };
    SetupStmtThirdPartyParticipationsComponent.prototype.postInsertUpdateGrid = function () {
        this.setEntity();
        this.getGridData(this.entity);
    };
    SetupStmtThirdPartyParticipationsComponent.prototype.validateFields = function () {
        var _this = this;
        if (this.entity.excludeIndicator == true || this.entity.bonusOnlyIndicator == true) {
            this.entity.deemedIndicator = false;
            this.entity.deemedPreBreakPct = null;
            this.entity.deemedPostBreakPct = null;
            this.onBasedForDeemedAmountChange(null);
            this.entity.deemedItemCode = null;
            this.entity.deemedInitialComp = null;
            this.onStatementChange(null);
            this.entity.partShareItemCode = null;
            this.entity.partSharePct = null;
        }
        if (this.entity.deemedIndicator && !this.entity.deemedPostBreakPct) {
            this.showMessage("Please Enter Post Break Percent").subscribe(function (result) {
                _this.setFocusAfterValidation("deemedPostBreakPct");
            });
            return false;
        }
        if (this.entity.deemedIndicator && !this.entity.deemedPreBreakPct) {
            this.showMessage("Please Enter Pre Break Percent").subscribe(function (result) {
                _this.setFocusAfterValidation("deemedPreBreakPct");
            });
            return false;
        }
        if (this.entity.deemedIndicator && !this.entity.selectedBasedForDeemedAmount) {
            this.showMessage("Please Select any Deemed Statement").subscribe(function (result) {
                _this.setFocusAfterValidation("basedForDeemedAmount");
            });
            return false;
        }
        if (this.entity.deemedIndicator && !this.entity.deemedItemCode) {
            this.showMessage("Please Select an Item Code").subscribe(function (result) {
                _this.setFocusAfterValidation("deemedAmountFlyoff", "HTML");
            });
            return false;
        }
        if (this.entity.deemedInitialComp && !this.numberRangeValidation(this.entity.deemedInitialComp, 0.01, 999999999999.99, "Deemed Initial Compensation"))
            return false;
        if (!this.entity.selectedStatement && this.entity.partShareItemCode) {
            this.showMessage("Please select a Part share Statement").subscribe(function (result) {
                _this.setFocusAfterValidation("statement");
            });
            return false;
        }
        if (this.entity.selectedStatement && !this.entity.partShareItemCode) {
            this.showMessage("Please select a Part share Item code").subscribe(function (result) {
                _this.setFocusAfterValidation("PartShareItemflyoff", "HTML");
            });
            return false;
        }
        return true;
    };
    SetupStmtThirdPartyParticipationsComponent.prototype.onClickSave = function () {
        if (this.validateFields())
            this.onSaveUpdatethirdparty();
        else
            return false;
    };
    SetupStmtThirdPartyParticipationsComponent.prototype.onSaveUpdatethirdparty = function () {
        var _this = this;
        this.isLoading = true;
        this.service.InsertUpdateData(this.entity, this.controllerName).subscribe(function (result) {
            _this.message = result.json();
            if (_this.message.status) {
                _this.close();
                _this.postInsertUpdateGrid();
                _this.showToastrMessage(_this.message.lastUserMessage, '', __WEBPACK_IMPORTED_MODULE_6__common_constants__["b" /* ToasterType */].Success);
            }
            else {
                _this.showMessage(_this.message.lastUserMessage, __WEBPACK_IMPORTED_MODULE_6__common_constants__["a" /* UserMessages */].showMessageTitle, _this.message.userMessages);
                _this.isLoading = false;
                _this.setButtonAccessFromActualPageMatrix();
            }
            _this.isLoading = false;
        }, function (error) { this.isLoading = false; this.setButtonAccessFromActualPageMatrix(); });
    };
    SetupStmtThirdPartyParticipationsComponent.prototype.openFlyoffSearch = function (mode) {
        this.flyOffMode = mode;
    };
    SetupStmtThirdPartyParticipationsComponent.prototype.closeSearch = function () {
        this.flyOffMode = "";
        this.tempFlyoffRow = null;
    };
    SetupStmtThirdPartyParticipationsComponent.prototype.onClickFlyoff = function (e) {
        this.tempFlyoffRow = e;
    };
    SetupStmtThirdPartyParticipationsComponent.prototype.ondblClickflyoff = function (e) {
        switch (this.flyOffMode) {
            case "deemedAmountFlyoff":
                this.entity.deemedStmtId = e.dataItem.statementItemCode;
                break;
            case "PartShareItem":
                this.entity.partShareStmtId = e.dataItem.statementItemCode;
                break;
            case "StmtEpisodeItem":
                this.entity.stmtEpisodesItemCode = e.dataItem.statementItemCode;
                break;
            case "3rdPartyEpisodeItem":
                this.entity.thirdPartyEpisodesItemCode = e.dataItem.statementItemCode;
                break;
            default: break;
        }
        this.getInputfocusElem();
        this.closeSearch();
    };
    SetupStmtThirdPartyParticipationsComponent.prototype.postClearFlyOffSearch = function (source) {
        switch (source) {
            case "deemedAmountFlyoff":
                this.entity.deemedStmtId = null;
                break;
            case "PartShareItem":
                this.entity.partShareStmtId = null;
                break;
            case "StmtEpisodeItem":
                this.entity.stmtEpisodesItemCode = null;
                break;
            case "3rdPartyEpisodeItem":
                this.entity.thirdPartyEpisodesItemCode = null;
                break;
            default: break;
        }
    };
    SetupStmtThirdPartyParticipationsComponent.prototype.onFlyOffOk = function () {
        if (!this.tempFlyoffRow) {
            this.showMessage(__WEBPACK_IMPORTED_MODULE_6__common_constants__["a" /* UserMessages */].okselectRecord);
            return;
        }
        this.ondblClickflyoff(this.tempFlyoffRow);
    };
    SetupStmtThirdPartyParticipationsComponent.prototype.closeChild = function () {
        this.close();
        if (this.selectedRow)
            this.onSelectGridRow(this.selectedRow);
    };
    return SetupStmtThirdPartyParticipationsComponent;
}(__WEBPACK_IMPORTED_MODULE_1__common_base_component__["a" /* BaseComponent */]));
SetupStmtThirdPartyParticipationsComponent = __decorate([
    __webpack_require__.i(__WEBPACK_IMPORTED_MODULE_0__angular_component__["k" /* Component */])({
        selector: 'setupstmtthirdpartyparticipation',
        template: __webpack_require__(2295),
        host: { '(window:resize)': 'onWindowResize($event)' }
    }),
    __metadata("design:paramtypes", [typeof (_a = typeof __WEBPACK_IMPORTED_MODULE_0__angular_component__["l" /* Router */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_0__angular_component__["l" /* Router */]) === "function" && _a || Object, typeof (_b = typeof __WEBPACK_IMPORTED_MODULE_2__providers_providers_component__["a" /* AuthenticationService */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_2__providers_providers_component__["a" /* AuthenticationService */]) === "function" && _b || Object, typeof (_c = typeof __WEBPACK_IMPORTED_MODULE_3__kendo_component__["j" /* DialogService */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_3__kendo_component__["j" /* DialogService */]) === "function" && _c || Object, typeof (_d = typeof __WEBPACK_IMPORTED_MODULE_4_ng2_toastr_ng2_toastr__["ToastsManager"] !== "undefined" && __WEBPACK_IMPORTED_MODULE_4_ng2_toastr_ng2_toastr__["ToastsManager"]) === "function" && _d || Object, typeof (_e = typeof __WEBPACK_IMPORTED_MODULE_5__config_global_settings__["a" /* GlobalSettings */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_5__config_global_settings__["a" /* GlobalSettings */]) === "function" && _e || Object, typeof (_f = typeof __WEBPACK_IMPORTED_MODULE_0__angular_component__["m" /* ViewContainerRef */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_0__angular_component__["m" /* ViewContainerRef */]) === "function" && _f || Object, typeof (_g = typeof __WEBPACK_IMPORTED_MODULE_4_ng2_toastr_ng2_toastr__["ToastOptions"] !== "undefined" && __WEBPACK_IMPORTED_MODULE_4_ng2_toastr_ng2_toastr__["ToastOptions"]) === "function" && _g || Object, typeof (_h = typeof __WEBPACK_IMPORTED_MODULE_2__providers_providers_component__["b" /* ParisDBService */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_2__providers_providers_component__["b" /* ParisDBService */]) === "function" && _h || Object, typeof (_j = typeof __WEBPACK_IMPORTED_MODULE_2__providers_providers_component__["c" /* AutocompleteService */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_2__providers_providers_component__["c" /* AutocompleteService */]) === "function" && _j || Object])
], SetupStmtThirdPartyParticipationsComponent);

var Entity = (function () {
    function Entity() {
    }
    return Entity;
}());
var AutoDataSource = (function () {
    function AutoDataSource() {
        this.ParticipantStatementData = [];
    }
    return AutoDataSource;
}());
var _a, _b, _c, _d, _e, _f, _g, _h, _j;


/***/ }),

/***/ 1946:
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
Object.defineProperty(__webpack_exports__, "__esModule", { value: true });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "SetupStmtThirdPartyParticipationsModule", function() { return SetupStmtThirdPartyParticipationsModule; });
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_0__angular_component__ = __webpack_require__(49);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_1__common_participationcommon_module__ = __webpack_require__(1709);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_2__kendo_component__ = __webpack_require__(66);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_3__common_pariscommon_Module__ = __webpack_require__(422);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_4__directives_parisdirective_module__ = __webpack_require__(423);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_5__common_loader_module__ = __webpack_require__(253);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_6__flyoffsearch_flyoffsearch_module__ = __webpack_require__(820);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_7__setupstmtthirdpartyparticipations_component__ = __webpack_require__(1945);
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};








var SetupStmtThirdPartyParticipationsModule = (function () {
    function SetupStmtThirdPartyParticipationsModule() {
    }
    return SetupStmtThirdPartyParticipationsModule;
}());
SetupStmtThirdPartyParticipationsModule = __decorate([
    __webpack_require__.i(__WEBPACK_IMPORTED_MODULE_0__angular_component__["a" /* NgModule */])({
        declarations: [__WEBPACK_IMPORTED_MODULE_7__setupstmtthirdpartyparticipations_component__["a" /* SetupStmtThirdPartyParticipationsComponent */]],
        imports: [__WEBPACK_IMPORTED_MODULE_0__angular_component__["b" /* FormsModule */], __WEBPACK_IMPORTED_MODULE_0__angular_component__["c" /* CommonModule */], __WEBPACK_IMPORTED_MODULE_0__angular_component__["d" /* AngularSplitModule */], __WEBPACK_IMPORTED_MODULE_0__angular_component__["e" /* AngularDraggableModule */],
            __WEBPACK_IMPORTED_MODULE_2__kendo_component__["a" /* InputsModule */], __WEBPACK_IMPORTED_MODULE_2__kendo_component__["b" /* ButtonsModule */], __WEBPACK_IMPORTED_MODULE_2__kendo_component__["d" /* DatePickerModule */], __WEBPACK_IMPORTED_MODULE_2__kendo_component__["c" /* DialogModule */], __WEBPACK_IMPORTED_MODULE_2__kendo_component__["e" /* ExcelModule */], __WEBPACK_IMPORTED_MODULE_2__kendo_component__["f" /* GridModule */], __WEBPACK_IMPORTED_MODULE_2__kendo_component__["g" /* AutoCompleteModule */], __WEBPACK_IMPORTED_MODULE_2__kendo_component__["h" /* PDFExportModule */],
            __WEBPACK_IMPORTED_MODULE_6__flyoffsearch_flyoffsearch_module__["a" /* FlyoffSearchModule */], __WEBPACK_IMPORTED_MODULE_3__common_pariscommon_Module__["a" /* ParisCommonModule */], __WEBPACK_IMPORTED_MODULE_4__directives_parisdirective_module__["a" /* ParisDirectiveModule */], __WEBPACK_IMPORTED_MODULE_5__common_loader_module__["a" /* LoaderModule */], __WEBPACK_IMPORTED_MODULE_1__common_participationcommon_module__["a" /* ParticipationCommonModule */], __WEBPACK_IMPORTED_MODULE_0__angular_component__["f" /* RouterModule */].forChild([{ path: '', component: __WEBPACK_IMPORTED_MODULE_7__setupstmtthirdpartyparticipations_component__["a" /* SetupStmtThirdPartyParticipationsComponent */] }])],
        exports: [__WEBPACK_IMPORTED_MODULE_7__setupstmtthirdpartyparticipations_component__["a" /* SetupStmtThirdPartyParticipationsComponent */]]
    })
], SetupStmtThirdPartyParticipationsModule);



/***/ }),

/***/ 2295:
/***/ (function(module, exports) {

module.exports = "<stmt-search [menuData]=\"statementSetupMenuData\" (ondblClick)=\"onContractGroupSelect($event)\" [selectedMenuValue]=\"selectedMenuValue\" (getNaturalSourceHeight)=\"getNaturalSourceHeight($event)\" [(selectedContractGroup)]=selectedContractGroup [isSearchRequired]=\"'false'\"></stmt-search>\r\n<div class=\"split-widget\" [style.height.px]=\"splitHeight\">\r\n    <split direction=\"vertical\" [gutterSize]=\"spliterSepratorSize\" (dragEnd)=\"onDrag($event)\">\r\n        <split-area [size]=\"panSize\" #spliAreaHeight>\r\n            <div class=\"kendo-panel kendo-panel-default\" [class.disable-uppanel]=\"togglePanel.showPanelUpdate\">\r\n                <div class=\"kendo-panel-heading\">\r\n                    <b> 3rd Party Participants List </b>\r\n                    <buttonpanel (onClickAdd)=\"onClickAdd()\" (onClickUpdate)=\"onClickUpdateRecord()\" (onClickDelete)=\"onClickDeleteRecord()\" [PanelAccess]=\"buttonPanelAccess\"></buttonpanel>\r\n                </div>\r\n                <div class=\"kendo-panel-body \">\r\n                    <div class=\"row\">\r\n                        <div class=\"col-xs-12\">\r\n                            <gridview [data]=\"gridData\" [config]=\"config\" [columns]=\"GridModel\" [state]=\"state\" (resetFilter)=\"resetFilter()\" (onSelectrow)=\"onSelectGridRow($event)\" (ondblClickrow)=\"onDoubleClickGridRow($event)\" (dataStateChange)=\"dataStateChange($event)\" [(highlightedRow)]=\"highlightedRows\"></gridview>\r\n                        </div>\r\n                    </div>\r\n                </div>\r\n            </div>\r\n        </split-area>\r\n        <split-area [size]=\"100-panSize\">\r\n            <div class=\"kendo-panel  kendo-panel-default\" *ngIf=\"togglePanel.showPanelUpdate || togglePanel.showPanelDetail\">\r\n                <div class=\"kendo-panel-heading\" data-panel=\"data-panel\">\r\n                    <b> 3rd Party Participation Details </b>\r\n                    <span data-tooltip-left=\"Return\" class=\"pull-right p-btn-return \" (click)=\"onReturn();\">\r\n                        <i class=\"glyphicon glyphicon-share-alt\"> </i>\r\n                    </span>\r\n                    <span *ngIf=\"togglePanel.showPanelUpdate\" class=\" pull-right mode-label\"> <small> Mode : </small>  <span class=\"label label-info\">{{mode}}</span> &nbsp;</span>\r\n                </div>\r\n                <div class=\"kendo-panel-body view-panel\">\r\n                    <div class=\"fix-panel\" [hidden]=\"togglePanel.showPanelUpdate\">\r\n                        <h5 class=\"h5\"> <span>Gross Participation Overrides</span></h5>\r\n                        <div class=\"row\">\r\n                            <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                                <strong class=\"vp-title\">Participant : </strong>\r\n                                <p class=\"vp-value\">{{entity.partName}}</p>\r\n                            </div>\r\n                            <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                                <strong class=\"vp-title\">Statement :  </strong>\r\n                                <p class=\"vp-value\">{{entity.obligationNumber}}</p>\r\n                            </div>\r\n                            <div class=\"col-xs-6 col-md-3\">\r\n                                <div class=\"form-group\">\r\n                                    <label class=\"control control-checkbox\">\r\n                                        Exclude\r\n                                        <input type=\"checkbox\" name=\"exclude\" [checked]=\"entity.excludeIndicator\" [disabled]=\"true\">\r\n                                        <div class=\"control-indicator\"></div>\r\n                                    </label>\r\n                                </div>\r\n                            </div>\r\n                            <div class=\"col-xs-6 col-md-3\">\r\n                                <div class=\"form-group\">\r\n                                    <label class=\"control control-checkbox\">\r\n                                        Bonus Only\r\n                                        <input type=\"checkbox\" name=\"bonusonly\" [checked]=\"entity.bonusOnlyIndicator\" [disabled]=\"true\">\r\n                                        <div class=\"control-indicator\"></div>\r\n                                    </label>\r\n                                </div>\r\n                            </div>\r\n                        </div>\r\n                        <h5 class=\"h5\"> <span>Deemed Calculation Override</span></h5>\r\n                        <div class=\"row\">\r\n                            <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                                <label class=\"control control-checkbox\">\r\n                                    Deemed\r\n                                    <input type=\"checkbox\" name=\"bonusonly\" [checked]=\"entity.deemedIndicator\" [disabled]=\"true\">\r\n                                    <div class=\"control-indicator\"></div>\r\n                                </label>\r\n                            </div>\r\n                            <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                                <strong class=\"vp-title\">PreBreak Deemed % : </strong>\r\n                                <p class=\"vp-value\">{{entity.deemedPreBreakPct}}</p>\r\n                            </div>\r\n                            <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                                <strong class=\"vp-title\">PostBreak Deemed % : </strong>\r\n                                <p class=\"vp-value\">{{entity.deemedPostBreakPct}}</p>\r\n                            </div>\r\n                            <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                                <strong class=\"vp-title\"> Based for Deemed Amount : </strong>\r\n                                <p class=\"vp-value\">{{entity.selectedBasedForDeemedAmount}}</p>\r\n                            </div>\r\n                        </div>\r\n                        <div class=\"row\">\r\n                            <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                                <strong class=\"vp-title\"> Deemed Amount Flyoff: </strong>\r\n                                <p class=\"vp-value\">{{entity.deemedItemCode}}</p>\r\n                            </div>\r\n                            <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                                <strong class=\"vp-title\">Initial Compensation :</strong>\r\n                                <p class=\"vp-value\">{{entity.deemedInitialComp}}</p>\r\n                            </div>\r\n                        </div>\r\n                        <h5 class=\"h5\"> <span>Participant Share Override</span></h5>\r\n                        <div class=\"row\">\r\n                            <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                                <strong class=\"vp-title\">Statement:</strong>\r\n                                <p class=\"vp-value\">{{entity.selectedStatement}}</p>\r\n                            </div>\r\n                            <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                                <strong class=\"vp-title\">Part Share Item: </strong>\r\n                                <p class=\"vp-value\">{{entity.partShareItemCode}}</p>\r\n                            </div>\r\n                            <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                                <strong class=\"vp-title\">Percent of Share/Bonus:</strong>\r\n                                <p class=\"vp-value\">{{entity.partSharePct}}</p>\r\n                            </div>\r\n                        </div>\r\n                        <div class=\"row\">\r\n                            <div class=\"col-xs-12 col-md-3 form-group\">\r\n                                <strong class=\"only-or-operator visible-md-block visible-lg-block center-block\"> OR </strong>\r\n                                <div class=\"divider  visible-xs-block visible-sm-block\">\r\n                                    <hr />\r\n                                    <span><strong>OR</strong></span>\r\n                                </div>\r\n                            </div>\r\n                            <div class=\"col-xs-6 col-md-3\">\r\n                                <strong class=\"vp-title\"> Stmt Episodes :</strong>\r\n                                <p class=\"vp-value\">{{entity.stmtEpisodesCount}}</p>\r\n                            </div>\r\n                            <div class=\"col-xs-6 col-md-3\">\r\n                                <strong class=\"vp-title\">3rd Party Episodes :</strong>\r\n                                <p class=\"vp-value\">{{entity.thirdPartyEpisodesCount}}</p>\r\n                            </div>\r\n                        </div>\r\n                        <div class=\"row\">\r\n                            <div class=\"col-xs-12 col-md-3 form-group\">\r\n                                <strong class=\"only-or-operator visible-md-block visible-lg-block center-block\"> OR </strong>\r\n                                <div class=\"divider  visible-xs-block visible-sm-block\">\r\n                                    <hr />\r\n                                    <span><strong>OR</strong></span>\r\n                                </div>\r\n                            </div>\r\n                            <div class=\"col-xs-6 col-md-3\">\r\n                                <strong class=\"vp-title\"> Stmt Episode Item :</strong>\r\n                                <p class=\"vp-value\">{{entity.stmtEpisodesItemCode}}</p>\r\n                            </div>\r\n                            <div class=\"col-xs-6 col-md-3\">\r\n                                <strong class=\"vp-title\">3rd Party Episode Item :</strong>\r\n                                <p class=\"vp-value\">{{entity.thirdPartyEpisodesItemCode}}</p>\r\n                            </div>\r\n                        </div>\r\n                    </div>\r\n                    <div class=\"ad-ed-panel\" *ngIf=\"togglePanel.showPanelUpdate\">\r\n                        <form>\r\n                            <h5 class=\"h5\"> <span>Gross Participation Overrides</span></h5>\r\n                            <div class=\"row\">\r\n                                <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                                    <div class=\"form-group\">\r\n                                        <div class=\"mask-text\">\r\n                                            <input name=\"ParticipantLabel\" type=\"text\" #Description=\"ngModel\" [(ngModel)]=\"entity.partName\" inputfocus readonly />\r\n                                            <label class=\"control-label\" for=\"ParticipantLabel\">Participant </label>\r\n                                            <i class=\"bar\"></i>\r\n                                        </div>\r\n                                    </div>\r\n                                </div>\r\n                                <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                                    <div class=\"form-group\">\r\n                                        <div class=\"mask-text\">\r\n                                            <input name=\"StatementLabel\" type=\"text\" #Description=\"ngModel\" [(ngModel)]=\"entity.obligationNumber\" inputfocus readonly />\r\n                                            <label class=\"control-label\" for=\"StatementLabel\">Statement </label>\r\n                                            <i class=\"bar\"></i>\r\n                                        </div>\r\n                                    </div>\r\n                                </div>\r\n                                <div class=\"col-xs-6 col-md-3\">\r\n                                    <div class=\"form-group\">\r\n                                        <label class=\"control control-checkbox\">\r\n                                            Exclude\r\n                                            <input type=\"checkbox\" name=\"ExcludeCheckbox\" [checked]=\"entity.excludeIndicator\" [(ngModel)]=\"entity.excludeIndicator\">\r\n                                            <div class=\"control-indicator\"></div>\r\n                                        </label>\r\n                                    </div>\r\n                                </div>\r\n                                <div class=\"col-xs-6 col-md-3 \">\r\n                                    <div class=\"form-group\">\r\n                                        <label class=\"control control-checkbox\">\r\n                                            Bonus Only\r\n                                            <input type=\"checkbox\" name=\"BonusOnlyCheckbox\" [checked]=\"entity.bonusOnlyIndicator\" [(ngModel)]=\"entity.bonusOnlyIndicator\">\r\n                                            <div class=\"control-indicator\"></div>\r\n                                        </label>\r\n                                    </div>\r\n                                </div>\r\n                            </div>\r\n                            <h5 class=\"h5\"> <span>Deemed Calculation Override</span></h5>\r\n                            <div class=\"row\">\r\n                                <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                                    <div class=\"form-group\">\r\n                                        <label class=\"control control-checkbox\">\r\n                                            Deemed\r\n                                            <input type=\"checkbox\" name=\"DeemedCheckbox\" [checked]=\"entity.deemedIndicator\" [(ngModel)]=\"entity.deemedIndicator\">\r\n                                            <div class=\"control-indicator\"></div>\r\n                                        </label>\r\n                                    </div>\r\n                                </div>\r\n                            </div>\r\n                            <div class=\"row\">\r\n                                <div class=\"col-xs-12 col-sm-6\">\r\n                                    <div class=\"row\">\r\n                                        <div class=\"col-xs-12 col-sm-6\">\r\n                                            <div class=\"form-group\">\r\n                                                <span class=\"k-icon k-i-percent icon-placeholder\">\r\n                                                </span>\r\n                                                <div class=\"mask-text cust-widget cust-text-focus\">\r\n                                                    <kendo-numerictextbox name=\"deemedPreBreakPct\" [value]=\"entity.deemedPreBreakPct\" [format]=\"'n6'\" [autoCorrect]=\"true\" [min]=\"0.01\" [max]=\"999999999999.99\" [step]=\"0.01\" [(ngModel)]=\"entity.deemedPreBreakPct\" #Description=\"ngModel\"> </kendo-numerictextbox>\r\n                                                    <label class=\"control-label\" for=\"Description\">PreBreak Deemed <span class=\"k-required\" *ngIf=\"entity.deemedIndicator\"> * </span></label>\r\n                                                    <i class=\"bar\"></i>\r\n                                                </div>\r\n                                            </div>\r\n                                        </div>\r\n                                        <div class=\"col-xs-12 col-sm-6\">\r\n                                            <div class=\"form-group\">\r\n                                                <span class=\"k-icon k-i-percent icon-placeholder\">\r\n                                                </span>\r\n                                                <div class=\"mask-text cust-widget cust-text-focus\">\r\n                                                    <kendo-numerictextbox name=\"deemedPostBreakPct\" [value]=\"entity.deemedPostBreakPct\" [format]=\"'n6'\" [autoCorrect]=\"true\" [min]=\"0.01\" [max]=\"999999999999.99\" [step]=\"0.01\" [(ngModel)]=\"entity.deemedPostBreakPct\" #Description=\"ngModel\"> </kendo-numerictextbox>\r\n                                                    <label class=\"control-label\" for=\"Description\">PostBreak Deemed <span class=\"k-required\" *ngIf=\"entity.deemedIndicator\"> * </span></label>\r\n                                                    <i class=\"bar\"></i>\r\n                                                </div>\r\n                                            </div>\r\n                                        </div>\r\n                                    </div>\r\n                                </div>\r\n                                <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                                    <div class=\"form-group\">\r\n                                        <div class=\"mask-text\">\r\n                                            <autocompletelist name=\"basedForDeemedAmount\" [(AutodataSource)]=\"autoDataSource.StatementData\" [istoggle]=\"'true'\" class=\"cust-widget\" [(selectedValue)]=\"entity.selectedBasedForDeemedAmount\" (onValueChange)=\"onBasedForDeemedAmountChange($event)\"></autocompletelist>\r\n                                            <label class=\"control-label\"> Based for Deemed Amount <span class=\"k-required\" *ngIf=\"this.entity.deemedIndicator\"> * </span></label>\r\n                                            <i class=\"bar\"></i>\r\n                                        </div>\r\n                                    </div>\r\n                                </div>\r\n                                <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                                    <div class=\"form-group\">\r\n                                        <div class=\"mask-text data-clear-button\">\r\n                                            <input type=\"text\" name=\"deemedAmountFlyoff\" [(ngModel)]=\"entity.deemedItemCode\" inputfocus readonly />\r\n                                            <label class=\"control-label\" for=\"contractgroup\"><span class=\"k-required\" *ngIf=\"entity.deemedIndicator\"> * </span></label>\r\n                                            <span class=\"k-icon k-clear-value k-i-close\" title=\"clear\" (click)=\"clearFlyOffSearch($event,'deemedAmountFlyoff')\">\r\n                                            </span>\r\n                                            <span class=\"cust-side-btn\" (click)=\"openFlyoffSearch('deemedAmountFlyoff')\" title=\"Flyoff Search\">\r\n                                                <span class=\"k-icon k-i-find-and-replace\"></span>\r\n                                            </span>\r\n                                            <i class=\"bar\"></i>\r\n                                        </div>\r\n                                    </div>\r\n                                </div>\r\n                            </div>\r\n                            <div class=\"row\">\r\n                                <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                                    <div class=\"form-group\">\r\n                                        <div class=\"mask-text\">\r\n                                            <input name=\"InitialCompensationLabel\" type=\"text\" #Description=\"ngModel\" [(ngModel)]=\"entity.deemedInitialComp\" inputfocus />\r\n                                            <label class=\"control-label\" for=\"BonusLabel2\">Initial Compensation </label>\r\n                                            <i class=\"bar\"></i>\r\n                                        </div>\r\n                                    </div>\r\n                                </div>\r\n                            </div>\r\n                            <h5 class=\"h5\"> <span>Gross Participation Overrides</span></h5>\r\n                            <div class=\"row\">\r\n                                <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                                    <div class=\"form-group\">\r\n                                        <div class=\"mask-text\">\r\n                                            <autocompletelist name=\"statement\" [(AutodataSource)]=\"autoDataSource.ParticipantStatementData\" [istoggle]=\"'true'\" class=\"cust-widget\" [(selectedValue)]=\"entity.selectedStatement\" (onValueChange)=\"onStatementChange($event)\"></autocompletelist>\r\n                                            <label class=\"control-label\"> Statement </label>\r\n                                            <i class=\"bar\"></i>\r\n                                        </div>\r\n                                    </div>\r\n                                </div>\r\n                                <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                                    <div class=\"form-group\">\r\n                                        <div class=\"mask-text data-clear-button\">\r\n                                            <input type=\"text\" name=\"PartShareItemflyoff\" [(ngModel)]=\"entity.partShareItemCode\" inputfocus readonly />\r\n                                            <label class=\"control-label\" for=\"contractgroup\">Part Share Item </label>\r\n                                            <span class=\"k-icon k-clear-value k-i-close\" title=\"clear\" (click)=\"clearFlyOffSearch($event,'PartShareItem')\">\r\n                                            </span>\r\n                                            <span class=\"cust-side-btn\" (click)=\"openFlyoffSearch('PartShareItem')\" title=\"Flyoff Search\">\r\n                                                <span class=\"k-icon k-i-find-and-replace\"></span>\r\n                                            </span>\r\n                                            <i class=\"bar\"></i>\r\n                                        </div>\r\n                                    </div>\r\n                                </div>\r\n                                <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                                    <div class=\"form-group\">\r\n                                        <span class=\"k-icon k-i-percent icon-placeholder\">\r\n                                        </span>\r\n                                        <div class=\"mask-text cust-widget cust-text-focus\">\r\n                                            <kendo-numerictextbox name=\"partSharePct\" [value]=\"entity.partSharePct\" [autoCorrect]=\"true\" [min]=\"0.00\" [max]=\"999999999999.99\" [format]=\"'n6'\" [(ngModel)]=\"entity.partSharePct\"> </kendo-numerictextbox>\r\n                                            <label class=\"control-label\" for=\"partSharePct\">Percent of Share/Bonus </label>\r\n                                            <i class=\"bar\"></i>\r\n                                        </div>\r\n                                    </div>\r\n                                </div>\r\n                            </div>\r\n                            <div class=\"row\">\r\n                                <div class=\"col-xs-12 col-md-3 form-group\">\r\n                                    <strong class=\"only-or-operator visible-md-block visible-lg-block center-block\"> OR </strong>\r\n                                    <div class=\"divider  visible-xs-block visible-sm-block\">\r\n                                        <hr />\r\n                                        <span><strong>OR</strong></span>\r\n                                    </div>\r\n                                </div>\r\n                                <div class=\"col-xs-12 col-md-6 or-operator-wrap\">\r\n                                    <div class=\"row\">\r\n                                        <div class=\"col-xs-12 col-sm-6 \">\r\n                                            <div class=\"form-group\">\r\n                                                <div class=\"mask-text cust-widget cust-text-focus\">\r\n                                                    <kendo-numerictextbox name=\"stmtEpisodesCount\" [value]=\"entity.stmtEpisodesCount\" [autoCorrect]=\"false\" [step]=\"0.01\" [(ngModel)]=\"entity.stmtEpisodesCount\" #Description=\"ngModel\"> </kendo-numerictextbox>\r\n                                                    <label class=\"control-label\" for=\"stmtEpisodesCount\"> Stmt Episodes </label>\r\n                                                    <i class=\"bar\"></i>\r\n                                                </div>\r\n                                            </div>\r\n                                            <span class=\"or-operator\">\r\n                                                <strong>/</strong>\r\n                                            </span>\r\n                                        </div>\r\n                                        <div class=\"col-xs-12 col-sm-6 \">\r\n                                            <div class=\"form-group\">\r\n                                                <div class=\"mask-text cust-widget cust-text-focus\">\r\n                                                    <kendo-numerictextbox name=\"thirdPartyEpisodesCount\" [value]=\"entity.thirdPartyEpisodesCount\" [autoCorrect]=\"false\" [step]=\"0.01\" [(ngModel)]=\"entity.thirdPartyEpisodesCount\" #Description=\"ngModel\"> </kendo-numerictextbox>\r\n                                                    <label class=\"control-label\" for=\"thirdPartyEpisodesCount\">3rd Party Episodes </label>\r\n                                                    <i class=\"bar\"></i>\r\n                                                </div>\r\n                                            </div>\r\n                                        </div>\r\n                                    </div>\r\n                                </div>\r\n                            </div>\r\n                            <div class=\"row\">\r\n                                <div class=\"col-xs-12 col-md-3 form-group\">\r\n                                    <strong class=\"only-or-operator visible-md-block visible-lg-block center-block\"> OR </strong>\r\n                                    <div class=\"divider  visible-xs-block visible-sm-block\">\r\n                                        <hr />\r\n                                        <span><strong>OR</strong></span>\r\n                                    </div>\r\n                                </div>\r\n                                <div class=\"col-xs-12 col-md-6 or-operator-wrap\">\r\n                                    <div class=\"row\">\r\n                                        <div class=\"col-xs-12 col-sm-6 \">\r\n                                            <div class=\"form-group\">\r\n                                                <div class=\"mask-text data-clear-button\">\r\n                                                    <input type=\"text\" name=\"StmtEpisodeItemflyoff\" [(ngModel)]=\"entity.stmtEpisodesItemCode\" inputfocus readonly />\r\n                                                    <label class=\"control-label\" for=\"contractgroup\">Stmt Episode Item </label>\r\n                                                    <span class=\"k-icon k-clear-value k-i-close\" title=\"clear\" (click)=\"clearFlyOffSearch($event,'StmtEpisodeItem')\">\r\n                                                    </span>\r\n                                                    <span class=\"cust-side-btn\" (click)=\"openFlyoffSearch('StmtEpisodeItem')\" title=\"Flyoff Search\">\r\n                                                        <span class=\"k-icon k-i-find-and-replace\"></span>\r\n                                                    </span>\r\n                                                    <i class=\"bar\"></i>\r\n                                                </div>\r\n                                            </div>\r\n                                            <span class=\"or-operator\">\r\n                                                <strong>/</strong>\r\n                                            </span>\r\n                                        </div>\r\n                                        <div class=\"col-xs-12 col-sm-6 \">\r\n                                            <div class=\"form-group\">\r\n                                                <div class=\"mask-text data-clear-button\">\r\n                                                    <input type=\"text\" name=\"3rdPartyEpisodeItem\" [(ngModel)]=\"entity.thirdPartyEpisodesItemCode\" inputfocus readonly />\r\n                                                    <label class=\"control-label\" for=\"contractgroup\">3rd Party Episode Item </label>\r\n                                                    <span class=\"k-icon k-clear-value k-i-close\" title=\"clear\" (click)=\"clearFlyOffSearch($event,'3rdPartyEpisodeItem')\">\r\n                                                    </span>\r\n                                                    <span class=\"cust-side-btn\" (click)=\"openFlyoffSearch('3rdPartyEpisodeItem')\" title=\"Flyoff Search\">\r\n                                                        <span class=\"k-icon k-i-find-and-replace\"></span>\r\n                                                    </span>\r\n                                                    <i class=\"bar\"></i>\r\n                                                </div>\r\n                                            </div>\r\n                                        </div>\r\n                                    </div>\r\n                                </div>\r\n                            </div>\r\n                        </form>\r\n                    </div>\r\n                </div>\r\n                <div class=\"kendo-panel-footer text-right\" *ngIf=\"togglePanel.showPanelUpdate\">\r\n                    <savecancelbuttonpanel [disableSaveButton]=\"false\" (onSaveClick)=\"onClickSave()\" (onCancelClick)=\"closeChild()\"></savecancelbuttonpanel>\r\n                </div>\r\n            </div>\r\n        </split-area>\r\n    </split>\r\n</div>\r\n<kendo-dialog title=\"Select Item\" *ngIf=\"flyOffMode =='deemedAmountFlyoff' || flyOffMode =='PartShareItem'|| flyOffMode =='StmtEpisodeItem'|| flyOffMode =='3rdPartyEpisodeItem'\" (close)=\"closeSearch()\" class=\"cust-kendo-dialog edit-dialog lg-dialog\" [ngDraggable]=\"draggable\" [handle]=\"myHandle\">\r\n    <div class=\"dlg-draggable \" #myHandle>\r\n    </div>\r\n    <glitemcodesearch [GLIndicator]=\"'0'\" [statementId]=\"entity.statementId\" [GLSearchModuleType]=\"'2'\" (onselGLItemRow)=\"onClickFlyoff($event)\" (ondblClickGLItemRow)=\"ondblClickflyoff($event)\"></glitemcodesearch>\r\n    <div class=\"cust-kendo-dialog-buttons\">\r\n        <div class=\"text-right\">\r\n            <button class=\"k-button k-primary\" (click)=\"onClickFlyoffOk()\">OK</button>\r\n            <button class=\"k-button\" (click)=\"closeSearch()\">Cancel</button>\r\n        </div>\r\n    </div>\r\n</kendo-dialog>\r\n<loader *ngIf=\"isLoading\"></loader>";

/***/ })

});
//# sourceMappingURL=33-chunk.52b79e7320db0d17405a.js.map