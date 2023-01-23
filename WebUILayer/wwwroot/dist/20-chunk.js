webpackJsonp([20],{

/***/ 1756:
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "a", function() { return StatementWizardBase; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "b", function() { return ContractTypes; });
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_0__angular_component__ = __webpack_require__(46);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_1__common_base_component__ = __webpack_require__(17);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_2__providers_providers_component__ = __webpack_require__(9);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_3__kendo_component__ = __webpack_require__(69);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_4_ng2_toastr_ng2_toastr__ = __webpack_require__(12);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_4_ng2_toastr_ng2_toastr___default = __webpack_require__.n(__WEBPACK_IMPORTED_MODULE_4_ng2_toastr_ng2_toastr__);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_5__common_constants__ = __webpack_require__(14);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_6__angular_core__ = __webpack_require__(0);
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







var StatementWizardBase = (function (_super) {
    __extends(StatementWizardBase, _super);
    function StatementWizardBase(_router, aservice, _message, toastr, vcr, toastrOptions, service, zone) {
        var _this = _super.call(this, _router, aservice, _message, toastr, vcr, toastrOptions, service) || this;
        _this._router = _router;
        _this.aservice = aservice;
        _this._message = _message;
        _this.toastr = toastr;
        _this.vcr = vcr;
        _this.toastrOptions = toastrOptions;
        _this.service = service;
        _this.zone = zone;
        _this.stmtWizardDetails = new StmtWizardDetails();
        _this.wizardTVStmts = null;
        _this.obligationTypeData = new Array();
        return _this;
    }
    StatementWizardBase.prototype.getStmtWizardLocalStorage = function () {
        this.stmtWizardDetails = JSON.parse(localStorage.getItem("setupContractStmtWizard"));
    };
    StatementWizardBase.prototype.onCancelClick = function (wizardId, contractId, globalSettings, zone) {
        var _this = this;
        this.isLoading = true;
        this.service.PostData({ wizardType: this.stmtWizardDetails.wizardType, deleteAllIndicator: 1, wizardId: wizardId, contractId: contractId }, "StmtWizardAssignTemplates", "UpdateStmtWizard").subscribe(function (result) {
            _this.isLoading = false;
            _this.message = result.json().message;
            if (_this.message.status) {
                globalSettings.currentScreen.routelink = "/participation/setup-contract";
                _this.navigateToParentChildPage(globalSettings, zone);
                localStorage.removeItem("setupContractStmtWizard");
                _this.stmtWizardDetails = null;
            }
            else {
                _this.showMessage(_this.message.lastUserMessage, __WEBPACK_IMPORTED_MODULE_5__common_constants__["a" /* UserMessages */].showMessageTitle, _this.message.userMessages);
            }
        }, function (error) {
            _this.isLoading = false;
        });
        this.isLoading = false;
    };
    StatementWizardBase.prototype.onBackClick = function (url, globalSettings, zone) {
        globalSettings.currentScreen.routelink = url;
        this.navigateToParentChildPage(globalSettings, zone);
    };
    StatementWizardBase.prototype.onNextClick = function (url, globalSettings, zone) {
        globalSettings.currentScreen.routelink = url;
        this.navigateToParentChildPage(globalSettings, zone);
    };
    StatementWizardBase.prototype.getTVWizardId = function () {
        var _this = this;
        this.isLoading = true;
        this.service.GetData({ wizardId: this.stmtWizardDetails.wizardId }, "StmtWizardGrossStmtTerms", "GetStmtWizardTVStmts").subscribe(function (result) {
            if (result.json().message.status) {
                _this.wizardTVStmts = result.json().entityList;
                var localStorageValues = JSON.parse(localStorage.getItem("setupContractStmtWizard"));
                if (!localStorageValues.wizardTVStmtId) {
                    _this.stmtWizardDetails.wizardTVStmtId = result.json().entityList[0].wizardTVStmtId;
                    localStorage.setItem("setupContractStmtWizard", JSON.stringify({ "wizardTVStmtId": _this.stmtWizardDetails.wizardTVStmtId, "wizardType": localStorageValues.wizardType, "contractId": localStorageValues.contractId, "ctype": localStorageValues.ctype, "wizardId": localStorageValues.wizardId, "breakevenFixedId": localStorage.breakEvenNetFixedTemplateId, "breakevenRollingId": localStorage.breakEvenNetRollingTemplateId, "grossTemplateId": localStorage.grossTemplateId, "netTemplateId": localStorage.netTemplateId }));
                    _this.getStmtWizardLocalStorage();
                }
                _this.setObligationTypeData();
                _this.postWizardTVStmt();
            }
            else {
                _this.showMessage(result.json().message.lastUserMessage);
            }
            _this.isLoading = false;
        }, function (errData) { _this.isLoading = false; });
    };
    StatementWizardBase.prototype.postWizardTVStmt = function () { };
    StatementWizardBase.prototype.setObligationTypeData = function () {
        var _this = this;
        this.wizardTVStmts.forEach(function (d) {
            if (d.sameAsStmtId == null) {
                if (d.wizardTVStmtId == _this.stmtWizardDetails.wizardTVStmtId) {
                    _this.stmtWizardDetails.selectedObligation = d.stmtDescription;
                    _this.entity.wizardTVStmtId = d.wizardTVStmtId;
                }
                _this.obligationTypeData.push({ itemData: d.stmtDescription, itemValue: d.wizardTVStmtId });
            }
        });
    };
    StatementWizardBase.prototype.onObligationChange = function (value) {
        this.entity.selectedObligation = this.getItemData(this.obligationTypeData, value, null);
        this.entity.wizardTVStmtId = this.stmtWizardDetails.wizardTVStmtId = value;
        this.getGridData(this.entity);
    };
    StatementWizardBase.prototype.setEntity = function () {
        if (this.stmtWizardDetails) {
            this.entity.ctype = this.stmtWizardDetails.ctype;
            this.entity.contractId = this.stmtWizardDetails.contractId;
            this.entity.wizardId = this.stmtWizardDetails.wizardId;
            this.entity.load = this.stmtWizardDetails.load;
            this.entity.breakevenFixedId = this.stmtWizardDetails.breakevenFixedId;
            this.entity.breakevenRollingId = this.stmtWizardDetails.breakevenRollingId;
            this.entity.statementId = this.stmtWizardDetails.grossTemplateId ? this.stmtWizardDetails.grossTemplateId : this.stmtWizardDetails.netTemplateId;
            if (this.entity.ctype == ContractTypes.Breakeven || this.entity.ctype == ContractTypes.AGBreakeven)
                this.entity.breakevenContractIndicator = "Y";
            else
                this.entity.breakevenContractIndicator = "N";
            this.entity.wizardType = this.stmtWizardDetails.wizardType;
            if (this.entity.wizardType == "TV") {
                this.entity.wizardTVStmtId = this.stmtWizardDetails.wizardTVStmtId;
                this.entity.selectedObligation = this.stmtWizardDetails.selectedObligation;
            }
        }
    };
    StatementWizardBase.prototype.getMultiStateProgressBarList = function (type, activeIndex) {
        switch (type) {
            case "GROSS":
                {
                    var oldArray = [{ "tooltipName": "Assign Templates", "isActive": false, "index": 1 },
                        { "tooltipName": "Gross Statement Terms", "isActive": false, "index": 2 },
                        { "tooltipName": "Home Video Royalty Overrides", "isActive": false, "index": 3 },
                        { "tooltipName": "Participant Share List", "isActive": false, "index": 4 },
                        { "tooltipName": "Advance / Bonus List", "isActive": false, "index": 5 },
                        { "tooltipName": "Generate Statements", "isActive": false, "index": 6 }
                    ];
                    var newArray = oldArray.filter(function (entry) {
                        return activeIndex >= entry.index;
                    }).map(function (entry) {
                        return entry.isActive = true;
                    });
                    return oldArray;
                }
            case "NET":
                {
                    var oldArray = [{ "tooltipName": "Assign Templates", "isActive": false, "index": 1 },
                        { "tooltipName": "Net Statement Terms", "isActive": false, "index": 2 },
                        { "tooltipName": "Home Video Royalty Overrides", "isActive": false, "index": 3 },
                        { "tooltipName": "Participant Share List", "isActive": false, "index": 4 },
                        { "tooltipName": "Advance / Bonus List", "isActive": false, "index": 5 },
                        { "tooltipName": "Generate Statements", "isActive": false, "index": 6 }
                    ];
                    var newArray = oldArray.filter(function (entry) {
                        return activeIndex >= entry.index;
                    }).map(function (entry) {
                        return entry.isActive = true;
                    });
                    return oldArray;
                }
            case "BONUS":
                {
                    var oldArray = [{ "tooltipName": "Assign Templates", "isActive": false, "index": 1 },
                        { "tooltipName": "Advance / Bonus List", "isActive": false, "index": 2 },
                        { "tooltipName": "Generate Statements", "isActive": false, "index": 3 }
                    ];
                    var newArray = oldArray.filter(function (entry) {
                        return activeIndex >= entry.index;
                    }).map(function (entry) {
                        return entry.isActive = true;
                    });
                    return oldArray;
                }
            case "BREAKEVENFixedOrRolling":
                {
                    var oldArray = [{ "tooltipName": "Assign Templates", "isActive": false, "index": 1 },
                        { "tooltipName": "Gross Statement Terms", "isActive": false, "index": 2 },
                        { "tooltipName": "Net Statement Terms", "isActive": false, "index": 3 },
                        { "tooltipName": "Home Video Royalty Overrides", "isActive": false, "index": 4 },
                        { "tooltipName": "Contract Statement List", "isActive": false, "index": 5 },
                        { "tooltipName": "Participant Share List", "isActive": false, "index": 6 },
                        { "tooltipName": "Advance / Bonus List", "isActive": false, "index": 7 },
                        { "tooltipName": "Generate Statements", "isActive": false, "index": 8 }
                    ];
                    var newArray = oldArray.filter(function (entry) {
                        return activeIndex >= entry.index;
                    }).map(function (entry) {
                        return entry.isActive = true;
                    });
                    return oldArray;
                }
            case "BREAKEVENFixedAndRolling":
                {
                    var oldArray = [{ "tooltipName": "Assign Templates", "isActive": false, "index": 1 },
                        { "tooltipName": "Gross Statement Terms", "isActive": false, "index": 2 },
                        { "tooltipName": "Net Statement Terms", "isActive": false, "index": 3 },
                        { "tooltipName": "Net Statement Terms", "isActive": false, "index": 4 },
                        { "tooltipName": "Home Video Royalty Overrides", "isActive": false, "index": 5 },
                        { "tooltipName": "Contract Statement List", "isActive": false, "index": 6 },
                        { "tooltipName": "Participant Share List", "isActive": false, "index": 7 },
                        { "tooltipName": "Advance / Bonus List", "isActive": false, "index": 8 },
                        { "tooltipName": "Generate Statements", "isActive": false, "index": 9 }
                    ];
                    var newArray = oldArray.filter(function (entry) {
                        return activeIndex >= entry.index;
                    }).map(function (entry) {
                        return entry.isActive = true;
                    });
                    return oldArray;
                }
            case "TV":
                {
                    var oldArray = [{ "tooltipName": "Assign Templates", "isActive": false, "index": 1 },
                        { "tooltipName": "Contract Statement List", "isActive": false, "index": 2 },
                        { "tooltipName": "Define Statement Terms", "isActive": false, "index": 3 },
                        { "tooltipName": "Home Video Royalty Overrides", "isActive": false, "index": 4 },
                        { "tooltipName": "Participant Share List", "isActive": false, "index": 5 },
                        { "tooltipName": "Bonus List", "isActive": false, "index": 6 },
                        { "tooltipName": "Generate Statements", "isActive": false, "index": 7 }
                    ];
                    var newArray = oldArray.filter(function (entry) {
                        return activeIndex >= entry.index;
                    }).map(function (entry) {
                        return entry.isActive = true;
                    });
                    return oldArray;
                }
        }
    };
    return StatementWizardBase;
}(__WEBPACK_IMPORTED_MODULE_1__common_base_component__["a" /* BaseComponent */]));
StatementWizardBase = __decorate([
    __webpack_require__.i(__WEBPACK_IMPORTED_MODULE_6__angular_core__["Injectable"])(),
    __metadata("design:paramtypes", [typeof (_a = typeof __WEBPACK_IMPORTED_MODULE_0__angular_component__["h" /* Router */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_0__angular_component__["h" /* Router */]) === "function" && _a || Object, typeof (_b = typeof __WEBPACK_IMPORTED_MODULE_2__providers_providers_component__["a" /* AuthenticationService */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_2__providers_providers_component__["a" /* AuthenticationService */]) === "function" && _b || Object, typeof (_c = typeof __WEBPACK_IMPORTED_MODULE_3__kendo_component__["i" /* DialogService */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_3__kendo_component__["i" /* DialogService */]) === "function" && _c || Object, typeof (_d = typeof __WEBPACK_IMPORTED_MODULE_4_ng2_toastr_ng2_toastr__["ToastsManager"] !== "undefined" && __WEBPACK_IMPORTED_MODULE_4_ng2_toastr_ng2_toastr__["ToastsManager"]) === "function" && _d || Object, typeof (_e = typeof __WEBPACK_IMPORTED_MODULE_0__angular_component__["i" /* ViewContainerRef */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_0__angular_component__["i" /* ViewContainerRef */]) === "function" && _e || Object, typeof (_f = typeof __WEBPACK_IMPORTED_MODULE_4_ng2_toastr_ng2_toastr__["ToastOptions"] !== "undefined" && __WEBPACK_IMPORTED_MODULE_4_ng2_toastr_ng2_toastr__["ToastOptions"]) === "function" && _f || Object, typeof (_g = typeof __WEBPACK_IMPORTED_MODULE_2__providers_providers_component__["b" /* ParisDBService */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_2__providers_providers_component__["b" /* ParisDBService */]) === "function" && _g || Object, typeof (_h = typeof __WEBPACK_IMPORTED_MODULE_0__angular_component__["o" /* NgZone */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_0__angular_component__["o" /* NgZone */]) === "function" && _h || Object])
], StatementWizardBase);

var StmtWizardDetails = (function () {
    function StmtWizardDetails() {
    }
    return StmtWizardDetails;
}());
var WizardTvStmts = (function () {
    function WizardTvStmts() {
    }
    return WizardTvStmts;
}());
var ContractTypes = {
    Gross: "GROSS",
    Net: "NET",
    Bonus: "BONUS",
    Breakeven: "BREAKEVEN",
    AGBreakeven: "A.G.BREAKEVEN",
    Other: "OTH"
};
var _a, _b, _c, _d, _e, _f, _g, _h;


/***/ }),

/***/ 1877:
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "a", function() { return StmtWizardBreakBonusComponent; });
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_0__angular_component__ = __webpack_require__(46);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_1__providers_providers_component__ = __webpack_require__(9);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_2__kendo_component__ = __webpack_require__(69);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_3__config_global_settings__ = __webpack_require__(25);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_4_ng2_toastr_ng2_toastr__ = __webpack_require__(12);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_4_ng2_toastr_ng2_toastr___default = __webpack_require__.n(__WEBPACK_IMPORTED_MODULE_4_ng2_toastr_ng2_toastr__);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_5_rxjs_observable_forkJoin__ = __webpack_require__(97);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_5_rxjs_observable_forkJoin___default = __webpack_require__.n(__WEBPACK_IMPORTED_MODULE_5_rxjs_observable_forkJoin__);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_6__stmtwizardbase_component__ = __webpack_require__(1756);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_7__common_constants__ = __webpack_require__(14);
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








var StmtWizardBreakBonusComponent = (function (_super) {
    __extends(StmtWizardBreakBonusComponent, _super);
    function StmtWizardBreakBonusComponent(_router, autoService, aservice, _message, toastr, vcr, toastrOptions, globalSettings, service, zone) {
        var _this = _super.call(this, _router, aservice, _message, toastr, vcr, toastrOptions, service, zone) || this;
        _this._router = _router;
        _this.autoService = autoService;
        _this.aservice = aservice;
        _this._message = _message;
        _this.toastr = toastr;
        _this.vcr = vcr;
        _this.toastrOptions = toastrOptions;
        _this.globalSettings = globalSettings;
        _this.service = service;
        _this.zone = zone;
        _this.amtFieldsIds = [0, 6];
        _this.GridModel = [{ field: 'bonusAmount', title: 'Payment Amount', width: 100, filterable: true, alignment: 'text-right', format: "#,0.00;(#,0.00)", filter: 'numeric' },
            { field: 'paymentType', title: 'Advance Bonus', width: 100, filterable: true, },
            { field: 'commonCode', title: 'Payment Type', width: 100, filterable: true, },
            { field: 'previouslyPaid', title: 'Previously Paid', width: 100, filterable: true, },
            { field: 'checkDate', title: 'Check Date', width: 80, filterable: true, },
            { field: 'commonCode1', title: 'Payment Based on Item', width: 150, filterable: true, },
            { field: 'grossProceedsAmount', title: 'Item Amount', width: 100, filterable: true, alignment: 'text-right', format: "#,0.00;(#,0.00)", filter: 'numeric' },
            { field: 'eventCode', title: 'Payment Based on Event', width: 100, filterable: true, },
            { field: 'statementDescription', title: 'Payment Based on Breakeven', width: 100, filterable: true, },
            { field: 'chargeNetParticipants', title: 'Charge Net', width: 100, filterable: true, },
            { field: 'numberOfMailDays', title: 'Days to Mail ', width: 100, filterable: true, format: '{0:d}', filter: 'numeric' },
            { field: 'lineNumber', title: 'Label Line', width: 80, filterable: true, format: '{0:d}', filter: 'numeric' },
            { field: 'bonusLabel1', title: 'Bonus / Advance Description', width: 300, filterable: true, }];
        _this.entity = new Entity();
        _this.localVariables = new LocalVariables();
        _this.autoDataSource = new AutoDataSource();
        return _this;
    }
    StmtWizardBreakBonusComponent.prototype.ngOnInit = function () {
        this.setWindowAccessId(this.globalSettings);
        this.SetSpliterHeight(window.innerHeight);
        this.isLoading = true;
        this.getStmtWizardLocalStorage();
        this.setEntity();
        if (this.entity.wizardType == "TV") {
            this.getTVWizardId();
        }
        else
            this.fillAutoCompleteAndGrid();
        this.setMultiProgressBar();
    };
    StmtWizardBreakBonusComponent.prototype.ngDoCheck = function () {
        this.SetSpliterHeight(window.innerHeight - this.naturalSrce);
        this.windowCurrentHeight = window.innerHeight;
        this.config.height = this.setGridViewHeight(50);
    };
    StmtWizardBreakBonusComponent.prototype.getNaturalSourceHeight = function (e) {
        this.naturalSrce = e;
    };
    StmtWizardBreakBonusComponent.prototype.setMultiProgressBar = function () {
        if (this.entity.wizardType == "TV")
            this.listItems = this.getMultiStateProgressBarList("TV", 6);
        else if ((this.entity.ctype == __WEBPACK_IMPORTED_MODULE_6__stmtwizardbase_component__["b" /* ContractTypes */].Breakeven || this.entity.ctype == __WEBPACK_IMPORTED_MODULE_6__stmtwizardbase_component__["b" /* ContractTypes */].AGBreakeven) && ((this.entity.breakevenFixedId && !this.entity.breakevenRollingId) || (!this.entity.breakevenFixedId && this.entity.breakevenRollingId)))
            this.listItems = this.getMultiStateProgressBarList("BREAKEVENFixedOrRolling", 7);
        else if ((this.entity.ctype == __WEBPACK_IMPORTED_MODULE_6__stmtwizardbase_component__["b" /* ContractTypes */].Breakeven || this.entity.ctype == __WEBPACK_IMPORTED_MODULE_6__stmtwizardbase_component__["b" /* ContractTypes */].AGBreakeven) && (this.entity.breakevenFixedId && this.entity.breakevenRollingId))
            this.listItems = this.getMultiStateProgressBarList("BREAKEVENFixedAndRolling", 8);
    };
    StmtWizardBreakBonusComponent.prototype.fillAutoCompleteAndGrid = function () {
        var _this = this;
        this.isLoading = true;
        __webpack_require__.i(__WEBPACK_IMPORTED_MODULE_5_rxjs_observable_forkJoin__["forkJoin"])([this.autoService.GetListItemData({ itemData: "BONUS_TYPE", itemValue: 1 }, __WEBPACK_IMPORTED_MODULE_7__common_constants__["h" /* ApiActionName */].GetMarketSystemCodeDescriptionList),
            this.autoService.GetListItemData({ itemData: "ADVANCE_TYPE", itemValue: 1 }, __WEBPACK_IMPORTED_MODULE_7__common_constants__["h" /* ApiActionName */].GetMarketSystemCodeDescriptionList),
            this.autoService.GetListItemData({ itemData: "BONUS_ITEMS", itemValue: 1 }, __WEBPACK_IMPORTED_MODULE_7__common_constants__["h" /* ApiActionName */].GetMarketSystemCodeDescriptionList),
            this.autoService.GetListItemData({}, "GetEventList"),
            this.service.GetData({ contractId: this.entity.contractId, cGFlag: 'C' }, "SharedServices", "GetCotractGroupHeader"),
            this.autoService.GetListItemData({ itemValue: this.entity.wizardId, itemData: this.entity.ctype == __WEBPACK_IMPORTED_MODULE_6__stmtwizardbase_component__["b" /* ContractTypes */].AGBreakeven ? "A" : "G" }, "GetBreakStmtList"),
            this.service.SearchData(this.entity, this.controllerName)]).subscribe(function (results) {
            _this.autoDataSource.bonusTypeData = results[0].json();
            _this.autoDataSource.advanceTypeData = results[1].json();
            _this.autoDataSource.paidWhenTypeData = results[2].json();
            _this.autoDataSource.eventTypeData = results[3].json();
            _this.autoDataSource.participantTypeData = [{ itemValue: results[4].json().entity.parStakeRoleId, itemData: results[4].json().entity.participantName }];
            _this.autoDataSource.breakevenEventTypeData = results[5].json();
            _this.bindGrid(results[6]);
            _this.isLoading = false;
        }, function (error) {
            _this.isLoading = false;
        });
    };
    StmtWizardBreakBonusComponent.prototype.checkFormValid = function () {
        var _this = this;
        if (this.entity.paymentTypeInd)
            this.localVariables.selectedAdvanceType = null;
        if (!this.entity.paymentTypeInd)
            this.localVariables.selectedBonusType = null;
        if (this.entity.bonusAmount > 0) {
            if (!this.numberRangeValidation(this.entity.bonusAmount, 0, 999999999999.99, "Amount"))
                return false;
        }
        if (this.entity.wizardType == "TV") {
            if (this.entity.maxBonusAmt > 0) {
                if (!this.numberRangeValidation(this.entity.maxBonusAmt, 0, 999999999999.99, "Maximum Amount"))
                    return false;
            }
            if (this.entity.maxBonusAmt < this.entity.bonusAmount) {
                this.showMessage("Maximum amount has to be greater than Bonus amount").subscribe(function (result) {
                    _this.setFocusAfterValidation("maxAmount");
                });
                return false;
            }
        }
        if (this.localVariables.selectedAdvanceType == "CONTRACTUAL" || this.localVariables.selectedBonusType == "CONTRACTUAL") {
            if (!this.entity.grossProceedsAmount && !this.localVariables.selectedPaidWhen && !this.entity.eventCode && !this.localVariables.selectedBreakEven) {
                this.showMessage('Please select Item/event/Breakeven').subscribe(function (result) {
                    _this.setFocusAfterValidation("paidWhen");
                });
                return false;
            }
        }
        if (((this.entity.grossProceedsAmount > 0 || this.localVariables.selectedPaidWhen) && (this.entity.eventCode > 0 || this.localVariables.selectedBreakEven) && (this.entity.eventCode > 0 || this.localVariables.selectedBreakEven))) {
            this.showMessage('Can select only one of Item/event/Breakeven').subscribe(function (result) {
                _this.setFocusAfterValidation("paidWhen");
            });
            return false;
        }
        if ((!this.entity.grossProceedsAmount && this.localVariables.selectedPaidWhen)) {
            this.showMessage('Please select an Item and enter an Amount').subscribe(function (result) {
                _this.setFocusAfterValidation("grossProceedsAmount");
            });
            return false;
        }
        if ((this.entity.grossProceedsAmount > 0 && !this.localVariables.selectedPaidWhen)) {
            this.showMessage('Please select an Item and enter an Amount').subscribe(function (result) {
                _this.setFocusAfterValidation("paidWhen");
            });
            return false;
        }
        if (this.entity.grossProceedsAmount > 0) {
            if (!this.numberRangeValidation(this.entity.grossProceedsAmount, 0, 999999999999.99, "Amount"))
                return false;
        }
        if (this.entity.wizardType == "TV") {
            if (this.entity.dateIndicator != null) {
                var cursel;
                if (this.entity.dateIndicator == false)
                    cursel = "Current Period";
                else
                    cursel = "Today";
                if ((!this.localVariables.bonusDateConstant) && (!this.localVariables.selectedDateItem)) {
                    this.showMessage("A date has to be entered or selected from the dropdown for " + cursel).subscribe(function (result) {
                        _this.setFocusAfterValidation("BonusDate");
                    });
                    return false;
                }
                if ((this.localVariables.bonusDateConstant) && (this.localVariables.selectedDateItem)) {
                    this.showMessage("Please enter only one date for " + cursel).subscribe(function (result) {
                        _this.setFocusAfterValidation("BonusDate");
                    });
                    return false;
                }
                if (((this.entity.plusNbrOfYears) && (this.entity.plusNbrOfMonths) && (this.entity.plusNbrOfDays)) ||
                    ((this.entity.plusNbrOfYears) && (this.entity.plusNbrOfMonths)) || ((this.entity.plusNbrOfYears) && (this.entity.plusNbrOfDays)) ||
                    ((this.entity.plusNbrOfMonths) && (this.entity.plusNbrOfDays))) {
                    this.showMessage("Plus Years, Months and Days cannot be entered at the same time").subscribe(function (result) {
                        _this.setFocusAfterValidation("plusYears");
                    });
                    return false;
                }
                if (((this.entity.everyNbrOfYears) && (this.entity.everyNbrOfMonths) && (this.entity.everyNbrOfDays)) ||
                    ((this.entity.everyNbrOfYears) && (this.entity.everyNbrOfMonths)) || ((this.entity.everyNbrOfYears) && (this.entity.everyNbrOfDays)) ||
                    ((this.entity.everyNbrOfMonths) && (this.entity.everyNbrOfDays))) {
                    this.showMessage("Every Years, Months and Days cannot be entered at the same time").subscribe(function (result) {
                        _this.setFocusAfterValidation("everyYears");
                    });
                    return false;
                }
            }
        }
        if (this.localVariables.selectedAdvanceType == "NON-CONTRACTUAL") {
            if (!this.entity.paidInd) {
                this.showMessage('Previously paid has to be checked for Non Contractual Advance');
                return false;
            }
        }
        if (this.entity.paidInd && (!this.entity.checkDate)) {
            this.showMessage('Please enter check date when Previously paid').subscribe(function (result) {
                _this.setFocusAfterValidation("checkDate");
            });
            return false;
        }
        if ((!this.entity.paidInd) && (this.entity.checkDate)) {
            this.showMessage('Please check Previously paid when check date is entered');
            return false;
        }
        if (!this.entity.paidInd) {
            if (!this.entity.numberOfMailDays) {
                this.showMessage("Please enter Mail within ... days").subscribe(function (result) {
                    _this.setFocusAfterValidation("numberOfMailDays");
                });
                return false;
            }
        }
        return true;
    };
    StmtWizardBreakBonusComponent.prototype.setLabels = function () {
        if (!this.checkFormValid())
            return false;
        var desc_str;
        if (!this.entity.bonusLabel1 || this.entity.bonusLabel1 == "") {
            var advance_bonus_caption = '';
            if (this.entity.paymentTypeInd)
                advance_bonus_caption = " Bonus";
            else {
                if (this.localVariables.selectedAdvanceType == "CONTRACTUAL")
                    advance_bonus_caption = " Advance";
                else if (this.localVariables.selectedAdvanceType == "NON-CONTRACTUAL")
                    advance_bonus_caption = " Advance";
                else
                    advance_bonus_caption = "Fixed Compensation Advance";
            }
            this.entity.bonusLabel1 = "$" + this.shimZeros(this.entity.bonusAmount) + advance_bonus_caption;
            if (this.localVariables.selectedPaidWhen != null) {
                this.entity.bonusLabel2 = "when " + this.localVariables.selectedPaidWhen;
                this.entity.bonusLabel3 = "equals $" + this.shimZeros(this.entity.grossProceedsAmount);
            }
            else if (this.localVariables.selectedEvent != null)
                this.entity.bonusLabel2 = "at " + this.localVariables.selectedEvent;
            else if (this.localVariables.selectedBreakEven != null)
                this.entity.bonusLabel2 = "at " + this.localVariables.selectedBreakEven;
            else if (this.entity.wizardType == "TV" && this.entity.dateIndicator != null) {
                var seltype, seldt;
                if (this.entity.dateIndicator == false) {
                    seltype = "Current Period";
                }
                else {
                    seltype = "Today";
                }
                if (this.localVariables.selectedDateItem) {
                    seldt = this.localVariables.selectedDateItem;
                }
                else {
                    seldt = this.entity.bonusDateConstant;
                }
                this.entity.bonusLabel1 = this.entity.bonusLabel1 + " Paid";
                this.entity.bonusLabel2 = "when " + seltype + " " + this.localVariables.selectedDateOperator + " " + seldt;
                this.entity.bonusLabel3 = "";
                if (this.entity.plusNbrOfYears)
                    this.entity.bonusLabel2 = this.entity.bonusLabel2 + " + " + this.entity.plusNbrOfYears + " Years";
                else if (this.entity.plusNbrOfMonths)
                    this.entity.bonusLabel2 = this.entity.bonusLabel2 + " + " + this.entity.plusNbrOfMonths + " Months";
                else if (this.entity.everyNbrOfDays)
                    this.entity.bonusLabel2 = this.entity.bonusLabel2 + " + " + this.entity.everyNbrOfDays + " Days";
                if ((this.entity.everyNbrOfYears) || (this.entity.everyNbrOfMonths) || (this.entity.everyNbrOfDays)) {
                    if (this.entity.everyNbrOfYears)
                        this.entity.bonusLabel3 = "and every " + this.entity.everyNbrOfYears + " years thereafter";
                    else if (this.entity.everyNbrOfMonths)
                        this.entity.bonusLabel3 = "and every " + this.entity.everyNbrOfMonths + " months thereafter";
                    else if (this.entity.everyNbrOfDays)
                        this.entity.bonusLabel3 = "and every " + this.entity.everyNbrOfDays + " days thereafter";
                }
                if (this.entity.maxBonusAmt)
                    this.entity.bonusLabel3 = this.entity.bonusLabel3 + " for a max of $" + this.entity.maxBonusAmt;
            }
            var allInOne = 0;
            if (this.entity.bonusLabel1)
                allInOne = parseFloat(this.entity.bonusLabel1.length);
            if (this.entity.bonusLabel2)
                allInOne += parseFloat(this.entity.bonusLabel2.length);
            if (this.entity.bonusLabel3)
                allInOne += parseFloat(this.entity.bonusLabel3.length);
            var line1len = 0;
            if (this.entity.bonusLabel1)
                line1len = parseFloat(this.entity.bonusLabel1.length);
            if (this.entity.bonusLabel2)
                line1len += parseFloat(this.entity.bonusLabel2.length);
            var line2len = 0;
            if (this.entity.bonusLabel2)
                line2len = parseFloat(this.entity.bonusLabel2.length);
            if (this.entity.bonusLabel3)
                line2len += parseFloat(this.entity.bonusLabel3.length);
            if (this.localVariables.selectedAdvanceType == "FIXED-COMPENSATION") {
                desc_str = advance_bonus_caption;
                this.entity.bonusLabel1 = desc_str;
                this.entity.bonusLabel2 = "";
                this.entity.bonusLabel3 = "";
            }
            else if (this.localVariables.selectedAdvanceType == "NON-CONTRACTUAL") {
                desc_str = this.entity.bonusLabel1;
                if (this.entity.checkDate != null)
                    desc_str = desc_str + " (" + this.entity.checkDate + ")";
                this.entity.bonusLabel1 = desc_str;
                this.entity.bonusLabel2 = "";
                this.entity.bonusLabel3 = "";
            }
            if (allInOne <= 58) {
                this.entity.bonusLabel1 = this.entity.bonusLabel1 + " " + this.entity.bonusLabel2 + " " + this.entity.bonusLabel3;
                this.entity.bonusLabel2 = "";
                this.entity.bonusLabel3 = "";
            }
            else if (line1len <= 59) {
                this.entity.bonusLabel1 = this.entity.bonusLabel1 + " " + this.entity.bonusLabel2;
                this.entity.bonusLabel2 = "   " + this.entity.bonusLabel3;
                this.entity.bonusLabel3 = "";
            }
            else if (line2len <= 56) {
                this.entity.bonusLabel1 = this.entity.bonusLabel1;
                this.entity.bonusLabel2 = "   " + this.entity.bonusLabel2 + " " + this.entity.bonusLabel3;
                this.entity.bonusLabel3 = "";
            }
            else {
                this.entity.bonusLabel1 = this.entity.bonusLabel1;
                this.entity.bonusLabel2 = "   " + this.entity.bonusLabel2;
                this.entity.bonusLabel3 = "   " + this.entity.bonusLabel3;
            }
        }
    };
    StmtWizardBreakBonusComponent.prototype.postonSelectGridRow = function (e) {
        this.setEntity();
        this.getGridSelectedRecord({ wizardType: this.entity.wizardType, bonusId: this.entity.bonusId });
        this.localVariables.bonusId = this.entity.bonusId;
    };
    StmtWizardBreakBonusComponent.prototype.postSelectedRecord = function () {
        this.localVariables.selectedAdvanceType = this.getItemData(this.autoDataSource.advanceTypeData, this.entity.advanceTypeCode, null);
        this.localVariables.selectedBonusType = this.getItemData(this.autoDataSource.bonusTypeData, this.entity.advanceTypeCode, null);
        this.localVariables.selectedPaidWhen = this.getItemData(this.autoDataSource.paidWhenTypeData, this.entity.bonusItemCode, null);
        this.localVariables.selectedParticipantType = JSON.parse(localStorage.getItem("selectedContractGroup")).stakeHolderName;
        this.localVariables.selectedBreakEven = this.getItemData(this.autoDataSource.breakevenEventTypeData, this.entity.breakevenStatementId, null);
        this.setEntity();
        if (this.entity.checkDate) {
            this.entity.checkDate = this.ConvertToDateFormat(this.entity.checkDate);
            this.entity.checkDate = this.ConvertToStringDateFormatFullLength(this.entity.checkDate);
            this.localVariables.checkDate = this.ConvertToDateFormat(this.entity.checkDate);
        }
        this.entity.bonusId = this.localVariables.bonusId;
        this.localVariables.selectedDateOperator = this.getItemData(this.autoDataSource.dateOperatorTypeData, this.entity.bonusDateOprerator, null);
        this.localVariables.selectedDateItem = this.getItemData(this.autoDataSource.bonusDateItemTypeData, this.entity.bonusDateItemCode, null);
    };
    StmtWizardBreakBonusComponent.prototype.onBonusTypeDataChange = function (value) {
        this.localVariables.selectedBonusType = this.getItemData(this.autoDataSource.bonusTypeData, value, null);
        this.entity.advanceTypeCode = value;
        this.onParticipantTypeDataChange(null);
        this.entity.grossProceedsAmount = null;
        this.onEventTypeDataChange(null);
        this.onBreakevenTypeDataChange(null);
        this.localVariables.disableEvent = this.localVariables.disableEquals = this.localVariables.disablePaidWhen = this.localVariables.disableBreakevenEvent = false;
    };
    StmtWizardBreakBonusComponent.prototype.onAdvanceTypeDataChange = function (value) {
        this.localVariables.selectedAdvanceType = this.getItemData(this.autoDataSource.advanceTypeData, value, null);
        this.entity.advanceTypeCode = value;
        if (this.localVariables.selectedAdvanceType) {
            switch (this.localVariables.selectedAdvanceType.toUpperCase()) {
                case "CONTRACTUAL":
                    this.entity.chargeNetPartInd = this.localVariables.disableCharge = true;
                    this.onParticipantTypeDataChange(null);
                    this.entity.grossProceedsAmount = null;
                    this.onEventTypeDataChange(null);
                    this.onEventTypeDataChange(null);
                    this.onBreakevenTypeDataChange(null);
                    this.localVariables.disablePreviouslyPaid = this.localVariables.disableEvent = this.localVariables.disableEquals = this.localVariables.disablePaidWhen = this.localVariables.disableBreakevenEvent = false;
                    break;
                case "NON-CONTRACTUAL":
                    this.localVariables.disableCharge = this.entity.chargeNetPartInd = false;
                    this.onParticipantTypeDataChange(null);
                    this.entity.grossProceedsAmount = null;
                    this.onEventTypeDataChange(null);
                    this.onBreakevenTypeDataChange(null);
                    this.entity.paidInd = this.localVariables.disableEvent = this.localVariables.disableEquals = this.localVariables.disablePaidWhen = this.localVariables.disableBreakevenEvent = true;
                    if (this.entity.checkDate == null) {
                        this.entity.checkDate = JSON.parse(localStorage.getItem("selectedContractGroup")).effectiveDate;
                        this.localVariables.checkDate = this.ConvertToDateFormat(this.entity.checkDate);
                    }
                    break;
                case "FIXED-COMPENSATION":
                    this.entity.chargeNetPartInd = false;
                    this.localVariables.disableCharge = true;
                    this.onParticipantTypeDataChange(null);
                    this.entity.grossProceedsAmount = null;
                    this.onEventTypeDataChange(null);
                    this.onBreakevenTypeDataChange(null);
                    this.entity.paidInd = this.localVariables.disableEvent = this.localVariables.disableEquals = this.localVariables.disablePaidWhen = this.localVariables.disableBreakevenEvent = true;
                    if (this.entity.checkDate == null) {
                        this.entity.checkDate = JSON.parse(localStorage.getItem("selectedContractGroup")).effectiveDate;
                        this.localVariables.checkDate = this.ConvertToDateFormat(this.entity.checkDate);
                    }
                    break;
                default: break;
            }
        }
    };
    StmtWizardBreakBonusComponent.prototype.onPaidWhenDataChange = function (value) {
        this.localVariables.selectedPaidWhen = this.getItemData(this.autoDataSource.paidWhenTypeData, value, null);
        this.entity.bonusItemCode = value;
    };
    StmtWizardBreakBonusComponent.prototype.onParticipantTypeDataChange = function (value) {
        this.localVariables.selectedParticipantType = this.getItemData(this.autoDataSource.participantTypeData, value, null);
        this.entity.participantStkRoleId = value;
    };
    StmtWizardBreakBonusComponent.prototype.onEventTypeDataChange = function (value) {
        this.localVariables.selectedEvent = this.getItemData(this.autoDataSource.eventTypeData, value, null);
        this.entity.eventCode = value;
    };
    StmtWizardBreakBonusComponent.prototype.onBreakevenTypeDataChange = function (value) {
        this.localVariables.selectedBreakEven = this.getItemData(this.autoDataSource.breakevenEventTypeData, value, null);
        this.entity.BreakevenStatementId = value;
    };
    StmtWizardBreakBonusComponent.prototype.onChangeCheckDate = function (value) {
        this.localVariables.checkDate = value;
        this.entity.checkDate = this.ConvertToStringDateFormatFullLength(value);
    };
    StmtWizardBreakBonusComponent.prototype.onCheckDateClear = function () {
        this.entity.checkDate = this.localVariables.checkDate = null;
    };
    StmtWizardBreakBonusComponent.prototype.onClickAdd = function () {
        this.entity = new Entity();
        this.localVariables.selectedAdvanceType = this.localVariables.selectedBonusType = this.localVariables.selectedPaidWhen = this.localVariables.checkDate = this.localVariables.selectedParticipantType = this.localVariables.selectedEvent = null;
        this.localVariables.selectedDateOperator = this.localVariables.bonusDateConstant = this.localVariables.selectedDateItem = null;
        this.localVariables.selectedParticipantType = this.getFirstItemDataFromContainer(this.autoDataSource.participantTypeData);
        this.entity.participantStkRoleId = this.getFirstItemValueFromContainer(this.autoDataSource.participantTypeData);
        this.setEntity();
        this.onBonusClick();
        this.onClickAddRecord();
    };
    StmtWizardBreakBonusComponent.prototype.onClickSave = function () {
        var _this = this;
        if (!this.checkFormValid())
            return;
        this.setLabels();
        this.entity.bonusLabel1 = this.entity.bonusLabel1 == "" ? null : this.entity.bonusLabel1;
        this.entity.bonusLabel2 = this.entity.bonusLabel2 == "" ? null : this.entity.bonusLabel2;
        this.entity.bonusLabel3 = this.entity.bonusLabel3 == "" ? null : this.entity.bonusLabel3;
        if (!this.validateDate(this.entity.checkDate)) {
            if (this.entity.checkDate == __WEBPACK_IMPORTED_MODULE_7__common_constants__["i" /* Formats */].DatePlaceHolder)
                this.entity.checkDate = null;
            else {
                this.showMessage("Invalid Check Date ").subscribe(function (result) {
                    _this.setFocusAfterValidation("checkDate");
                });
                return;
            }
        }
        if (this.entity.wizardType == "TV" && !this.validateDate(this.entity.bonusDateConstant)) {
            if (this.entity.bonusDateConstant == __WEBPACK_IMPORTED_MODULE_7__common_constants__["i" /* Formats */].DatePlaceHolder)
                this.entity.bonusDateConstant = null;
            else {
                this.showMessage("Invalid Bonus Date ").subscribe(function (result) {
                    _this.setFocusAfterValidation("BonusDate");
                });
                return;
            }
        }
        this.onClickSaveRecord(this.entity);
    };
    StmtWizardBreakBonusComponent.prototype.postInsertUpdateGrid = function () {
        this.getGridData(this.entity);
    };
    StmtWizardBreakBonusComponent.prototype.postonDeleteGridRow = function () {
        this.getGridData(this.entity);
    };
    StmtWizardBreakBonusComponent.prototype.onBonusClick = function () {
        this.entity.chargeNetPartInd = this.localVariables.disableAdvance = this.entity.paymentTypeInd = true;
        this.localVariables.disableCharge = this.localVariables.disableBonus = false;
        this.onAdvanceTypeDataChange(null);
    };
    StmtWizardBreakBonusComponent.prototype.onAdvanceClick = function () {
        this.entity.chargeNetPartInd = this.localVariables.disableCharge = this.localVariables.disableAdvance = this.entity.paymentTypeInd = false;
        this.onBonusTypeDataChange(null);
        this.localVariables.disableBonus = true;
    };
    StmtWizardBreakBonusComponent.prototype.onClickBack = function () {
        this.onBackClick('/participation/setup-contract-break-part-share', this.globalSettings, this.zone);
    };
    StmtWizardBreakBonusComponent.prototype.onClickNext = function () {
        this.onNextClick('/participation/setup-contract-finalize', this.globalSettings, this.zone);
    };
    StmtWizardBreakBonusComponent.prototype.onClickCancel = function () {
        this.setEntity();
        this.onCancelClick(this.entity.wizardId, this.entity.contractId, this.globalSettings, this.zone);
    };
    StmtWizardBreakBonusComponent.prototype.closeChild = function () {
        this.close();
        if (this.selectedRow)
            this.onSelectGridRow(this.selectedRow);
    };
    StmtWizardBreakBonusComponent.prototype.postWizardTVStmt = function () {
        this.isLoading = true;
        this.setEntity();
        this.getDateOperatorList();
        this.getBonusDateItemList();
        this.fillAutoCompleteAndGrid();
        this.isLoading = false;
    };
    StmtWizardBreakBonusComponent.prototype.getDateOperatorList = function () {
        var _this = this;
        this.autoService.GetListItemData({}, __WEBPACK_IMPORTED_MODULE_7__common_constants__["h" /* ApiActionName */].GetDateOperatorList).subscribe(function (result) {
            _this.autoDataSource.dateOperatorTypeData = result.json();
        }, function (errData) { _this.isLoading = false; });
    };
    StmtWizardBreakBonusComponent.prototype.getBonusDateItemList = function () {
        var _this = this;
        this.autoService.GetListItemData({ itemData: "BONUS_DATE_ITEMS", itemValue: 1 }, __WEBPACK_IMPORTED_MODULE_7__common_constants__["h" /* ApiActionName */].GetMarketSystemCodeDescriptionList).subscribe(function (result) {
            _this.autoDataSource.bonusDateItemTypeData = result.json();
        }, function (errData) { _this.isLoading = false; });
    };
    StmtWizardBreakBonusComponent.prototype.onDateOperatorDataChange = function (value) {
        this.entity.bonusDateOprerator = value;
        this.localVariables.selectedDateOperator = this.getItemData(this.autoDataSource.dateOperatorTypeData, value, null);
    };
    StmtWizardBreakBonusComponent.prototype.onChangeBonusDate = function (value) {
        this.localVariables.bonusDateConstant = value;
        this.entity.bonusDateConstant = this.ConvertToStringDateFormatFullLength(value);
    };
    StmtWizardBreakBonusComponent.prototype.onBonusDateClear = function () {
        this.entity.bonusDateConstant = this.localVariables.bonusDateConstant = null;
    };
    StmtWizardBreakBonusComponent.prototype.onDateItemsDataChange = function (value) {
        this.entity.bonusDateItemCode = value;
        this.localVariables.selectedDateItem = this.getItemData(this.autoDataSource.bonusDateItemTypeData, value, null);
    };
    return StmtWizardBreakBonusComponent;
}(__WEBPACK_IMPORTED_MODULE_6__stmtwizardbase_component__["a" /* StatementWizardBase */]));
StmtWizardBreakBonusComponent = __decorate([
    __webpack_require__.i(__WEBPACK_IMPORTED_MODULE_0__angular_component__["g" /* Component */])({
        selector: 'setupcontractbreakbonus',
        template: __webpack_require__(2094),
        host: { '(window:resize)': 'onWindowResize($event)' }
    }),
    __metadata("design:paramtypes", [typeof (_a = typeof __WEBPACK_IMPORTED_MODULE_0__angular_component__["h" /* Router */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_0__angular_component__["h" /* Router */]) === "function" && _a || Object, typeof (_b = typeof __WEBPACK_IMPORTED_MODULE_1__providers_providers_component__["c" /* AutocompleteService */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_1__providers_providers_component__["c" /* AutocompleteService */]) === "function" && _b || Object, typeof (_c = typeof __WEBPACK_IMPORTED_MODULE_1__providers_providers_component__["a" /* AuthenticationService */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_1__providers_providers_component__["a" /* AuthenticationService */]) === "function" && _c || Object, typeof (_d = typeof __WEBPACK_IMPORTED_MODULE_2__kendo_component__["i" /* DialogService */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_2__kendo_component__["i" /* DialogService */]) === "function" && _d || Object, typeof (_e = typeof __WEBPACK_IMPORTED_MODULE_4_ng2_toastr_ng2_toastr__["ToastsManager"] !== "undefined" && __WEBPACK_IMPORTED_MODULE_4_ng2_toastr_ng2_toastr__["ToastsManager"]) === "function" && _e || Object, typeof (_f = typeof __WEBPACK_IMPORTED_MODULE_0__angular_component__["i" /* ViewContainerRef */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_0__angular_component__["i" /* ViewContainerRef */]) === "function" && _f || Object, typeof (_g = typeof __WEBPACK_IMPORTED_MODULE_4_ng2_toastr_ng2_toastr__["ToastOptions"] !== "undefined" && __WEBPACK_IMPORTED_MODULE_4_ng2_toastr_ng2_toastr__["ToastOptions"]) === "function" && _g || Object, typeof (_h = typeof __WEBPACK_IMPORTED_MODULE_3__config_global_settings__["a" /* GlobalSettings */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_3__config_global_settings__["a" /* GlobalSettings */]) === "function" && _h || Object, typeof (_j = typeof __WEBPACK_IMPORTED_MODULE_1__providers_providers_component__["b" /* ParisDBService */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_1__providers_providers_component__["b" /* ParisDBService */]) === "function" && _j || Object, typeof (_k = typeof __WEBPACK_IMPORTED_MODULE_0__angular_component__["o" /* NgZone */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_0__angular_component__["o" /* NgZone */]) === "function" && _k || Object])
], StmtWizardBreakBonusComponent);

var Entity = (function () {
    function Entity() {
        this.bonusLabel1 = "";
        this.bonusLabel2 = "";
        this.bonusLabel3 = "";
    }
    return Entity;
}());
var LocalVariables = (function () {
    function LocalVariables() {
    }
    return LocalVariables;
}());
var AutoDataSource = (function () {
    function AutoDataSource() {
    }
    return AutoDataSource;
}());
var _a, _b, _c, _d, _e, _f, _g, _h, _j, _k;


/***/ }),

/***/ 1878:
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
Object.defineProperty(__webpack_exports__, "__esModule", { value: true });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "StmtWizardBreakBonusModule", function() { return StmtWizardBreakBonusModule; });
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_0__angular_component__ = __webpack_require__(46);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_1__common_participationcommon_module__ = __webpack_require__(1755);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_2__kendo_component__ = __webpack_require__(69);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_3__common_pariscommon_Module__ = __webpack_require__(449);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_4__directives_parisdirective_module__ = __webpack_require__(450);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_5__common_loader_module__ = __webpack_require__(274);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_6__stmtwizardbreakbonus_component__ = __webpack_require__(1877);
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};







var StmtWizardBreakBonusModule = (function () {
    function StmtWizardBreakBonusModule() {
    }
    return StmtWizardBreakBonusModule;
}());
StmtWizardBreakBonusModule = __decorate([
    __webpack_require__.i(__WEBPACK_IMPORTED_MODULE_0__angular_component__["a" /* NgModule */])({
        declarations: [__WEBPACK_IMPORTED_MODULE_6__stmtwizardbreakbonus_component__["a" /* StmtWizardBreakBonusComponent */]],
        imports: [__WEBPACK_IMPORTED_MODULE_0__angular_component__["b" /* FormsModule */], __WEBPACK_IMPORTED_MODULE_0__angular_component__["c" /* CommonModule */], __WEBPACK_IMPORTED_MODULE_0__angular_component__["d" /* AngularSplitModule */],
            __WEBPACK_IMPORTED_MODULE_2__kendo_component__["a" /* InputsModule */], __WEBPACK_IMPORTED_MODULE_2__kendo_component__["b" /* ButtonsModule */], __WEBPACK_IMPORTED_MODULE_2__kendo_component__["d" /* DatePickerModule */], __WEBPACK_IMPORTED_MODULE_2__kendo_component__["c" /* DialogModule */], __WEBPACK_IMPORTED_MODULE_2__kendo_component__["e" /* ExcelModule */], __WEBPACK_IMPORTED_MODULE_2__kendo_component__["f" /* GridModule */], __WEBPACK_IMPORTED_MODULE_2__kendo_component__["g" /* AutoCompleteModule */], __WEBPACK_IMPORTED_MODULE_2__kendo_component__["h" /* PDFExportModule */],
            __WEBPACK_IMPORTED_MODULE_3__common_pariscommon_Module__["a" /* ParisCommonModule */], __WEBPACK_IMPORTED_MODULE_4__directives_parisdirective_module__["a" /* ParisDirectiveModule */], __WEBPACK_IMPORTED_MODULE_5__common_loader_module__["a" /* LoaderModule */], __WEBPACK_IMPORTED_MODULE_1__common_participationcommon_module__["a" /* ParticipationCommonModule */], __WEBPACK_IMPORTED_MODULE_0__angular_component__["f" /* RouterModule */].forChild([{ path: '', component: __WEBPACK_IMPORTED_MODULE_6__stmtwizardbreakbonus_component__["a" /* StmtWizardBreakBonusComponent */] }])],
        exports: [__WEBPACK_IMPORTED_MODULE_6__stmtwizardbreakbonus_component__["a" /* StmtWizardBreakBonusComponent */]]
    })
], StmtWizardBreakBonusModule);



/***/ }),

/***/ 2094:
/***/ (function(module, exports) {

module.exports = "<contract-search [isSearchRequired]=\"'false'\" (getNaturalSourceHeight)=\"getNaturalSourceHeight($event)\"></contract-search>\r\n<div class=\"split-widget\" [style.height.px]=\"splitHeight\">\r\n    <split direction=\"vertical\" [gutterSize]=\"spliterSepratorSize\">\r\n        <split-area [size]=\"panSize\" #spliAreaHeight>\r\n            <div class=\"kendo-panel kendo-panel-default\" [class.disable-uppanel]=\"togglePanel.showPanelUpdate\">\r\n                <div class=\"kendo-panel-heading\" data-panel=\"data-panel\">\r\n                    <div class=\"row\">\r\n                        <div class=\"col-xs-4\"><b>Bonus List</b></div>\r\n                        <div class=\"col-xs-4\">\r\n                            <multistate-progressbar [listItems]=\"listItems\"> </multistate-progressbar>\r\n                        </div>\r\n                    </div>\r\n                    <buttonpanel (onClickAdd)=\"onClickAdd()\" (onClickUpdate)=\"onClickUpdateRecord()\" (onClickDelete)=\"onClickDeleteRecord()\" [PanelAccess]=\"buttonPanelAccess\"></buttonpanel>\r\n                </div>\r\n                <div class=\"kendo-panel-body\">\r\n                    <section class=\"top-result-ctrl\" #topResultCtrl>\r\n                        <div class=\"inline-control form-group\">\r\n                            <div class=\"inline-group\"><button (click)=\"onClickCancel()\" kendoButton class=\"k-button\">Cancel</button></div>\r\n                            <div class=\"inline-group\"><button (click)=\"onClickBack()\" kendoButton [primary]=\"true\" class=\"k-button\">Back </button></div>\r\n                            <div class=\"inline-group\"><button (click)=\"onClickNext()\" kendoButton [primary]=\"true\" class=\"k-button\">Next</button></div>\r\n                            <div class=\"inline-group vertical-divider\" *ngIf=\"this.entity.wizardType == 'TV'\">\r\n                                <i class=\"k-icon k-i-more-vertical\"></i>\r\n                                <i class=\"k-icon k-i-more-vertical\"></i>\r\n                            </div>\r\n                            <div class=\"inline-group col-xs-12 col-sm-6 col-md-2 col-lg-3 float-none row\" *ngIf=\"this.entity.wizardType == 'TV'\">\r\n                                <div class=\"form-group resetMarg\">\r\n                                    <div class=\"mask-text\">\r\n                                        <autocompletelist [(AutodataSource)]=\"obligationTypeData\" (onValueChange)=\"onObligationChange($event)\" [selectedValue]=\"entity.selectedObligation\" [istoggle]=\"'true'\" class=\"cust-widget\" required></autocompletelist>\r\n                                        <label class=\"control-label\"> Obligation <span class=\"k-required\">*</span></label>\r\n                                        <i class=\"bar\"></i>\r\n                                    </div>\r\n                                </div>\r\n                            </div>\r\n                        </div>\r\n                    </section>\r\n                    <div class=\"clearfix\"></div>\r\n                    <div class=\"row\">\r\n                        <div class=\"col-xs-12\">\r\n                            <gridview [data]=\"gridData\" [excelExportData]=\"GridResult\" [config]=\"config\" [columns]=\"GridModel\" [state]=\"state\" (resetFilter)=\"resetFilter()\" (onSelectrow)=\"onSelectGridRow($event)\" (ondblClickrow)=\"onDoubleClickGridRow($event)\" (dataStateChange)=\"dataStateChange($event)\" [(highlightedRow)]=\"highlightedRows\" [amtFieldsIds]=\"amtFieldsIds\"></gridview>\r\n                        </div>\r\n                    </div>\r\n                </div>\r\n            </div>\r\n        </split-area>\r\n        <split-area [size]=\"100-panSize\">\r\n            <div class=\"kendo-panel  kendo-panel-default\" *ngIf=\"togglePanel.showPanelUpdate || togglePanel.showPanelDetail\">\r\n                <div class=\"kendo-panel-heading\" data-panel=\"data-panel\">\r\n                    <b> Setup Contract BreakBonus List Detail </b>\r\n                    <span data-tooltip-left=\"Return\" class=\"pull-right p-btn-return \" (click)=\"onReturn();\">\r\n                        <i class=\"glyphicon glyphicon-share-alt\"> </i>\r\n                    </span>\r\n                    <span *ngIf=\"togglePanel.showPanelUpdate\" class=\" pull-right mode-label\"> <small> Mode : </small>  <span class=\"label label-info\">{{mode}}</span> &nbsp;</span>\r\n                </div>\r\n                <div class=\"kendo-panel-body view-panel\">\r\n                    <div class=\"fix-panel\" [hidden]=\"togglePanel.showPanelUpdate\">\r\n                        <div class=\"row\">\r\n                            <div class=\"col-xs-12\">\r\n                                <h5 class=\"h5\"> <span>Bonus/Advance Amount</span></h5>\r\n                            </div>\r\n                            <div class=\"col-xs-12 col-md-6\">\r\n                                <div class=\"form-group\">\r\n                                    <label class=\"control control-radio radio-inline pull-left\">\r\n                                        Bonus\r\n                                        <input type=\"radio\" name=\"Bonus\" [(ngModel)]=\"entity.paymentTypeInd\" [disabled]=\"true\" [value]=\"true\" />\r\n                                        <div class=\"control-indicator\"></div>\r\n                                    </label>\r\n                                    <label class=\"control control-radio radio-inline pull-left\">\r\n                                        Advance\r\n                                        <input type=\"radio\" name=\"Bonus\" [(ngModel)]=\"entity.paymentTypeInd\" [disabled]=\"true\" [value]=\"false\" />\r\n                                        <div class=\"control-indicator\"></div>\r\n                                    </label>\r\n                                    <div class=\"col-xs-2\">\r\n                                        <span class=\"vp-value form-group\"><strong class=\"vp-title float-none\">&nbsp; Of </strong> {{entity.bonusAmount}}</span>\r\n                                    </div>\r\n                                    <div class=\"col-xs-4\" *ngIf=\"entity.wizardType == 'TV'\">\r\n                                        <strong class=\"vp-title\">Maximum Amount:</strong>\r\n                                        <p class=\"vp-value\">{{entity.maxBonusAmt}}</p>\r\n                                    </div>\r\n                                </div>\r\n                            </div>\r\n                        </div>\r\n\r\n                        <div class=\"row\">\r\n                            <div class=\"col-xs-12\">\r\n                                <h5 class=\"h5\"> <span>Bonus/Advance Detail</span></h5>\r\n                            </div>\r\n                            <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                                <div class=\"form-group\">\r\n                                    <strong class=\"vp-title\">Bonus Type :</strong>\r\n                                    <p class=\"vp-value\">{{localVariables.selectedBonusType}}</p>\r\n                                </div>\r\n                            </div>\r\n                            <div class=\"col-xs-12 col-sm-6 col-md-2\">\r\n                                <label class=\"control control-checkbox\">\r\n                                    Previously Paid\r\n                                    <input type=\"checkbox\" name=\"PaidInd\" [(ngModel)]=\"entity.paidInd\" [checked]=\"entity.paidInd\" [disabled]=\"true\">\r\n                                    <div class=\"control-indicator\"></div>\r\n                                </label>\r\n                            </div>\r\n                        </div>\r\n                        <div class=\"row\">\r\n                            <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                                <div class=\"form-group\">\r\n                                    <strong class=\"vp-title\">Advance Type :</strong>\r\n                                    <p class=\"vp-value\">{{localVariables.selectedAdvanceType}}</p>\r\n                                </div>\r\n                            </div>\r\n                        </div>\r\n                        <div class=\"row\">\r\n                            <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                                <div class=\"form-group\">\r\n                                    <strong class=\"vp-title\">Paid When :  </strong>\r\n                                    <p class=\"vp-value\">{{localVariables.selectedPaidWhen}}</p>\r\n                                </div>\r\n                            </div>\r\n                            <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                                <strong class=\"vp-title\">Equals :</strong>\r\n                                <p class=\"vp-value\">{{entity.grossProceedsAmount}}</p>\r\n                            </div>\r\n                        </div>\r\n                        <div class=\"row\">\r\n                            <div class=\"col-xs-1 col-sm-1 col-md-1\">\r\n                                <div class=\"form-group\">\r\n                                    <div class=\"divider hHeight\">\r\n                                        <span><strong>OR</strong></span>\r\n                                    </div>\r\n                                </div>\r\n                            </div>\r\n                            <div class=\"col-xs-6 col-sm-6 col-md-2\">\r\n                                <strong class=\"vp-title\">Event : </strong>\r\n                                <p class=\"vp-value\">{{entity.eventCode}}</p>\r\n                            </div>\r\n                            <div class=\"col-xs-1 col-sm-1 col-md-1\">\r\n                                <strong class=\"vp-title\">Occurs  </strong>\r\n                            </div>\r\n                        </div>\r\n                        <div class=\"row\">\r\n                            <div class=\"col-xs-1 col-sm-1 col-md-1\">\r\n                                <div class=\"form-group\">\r\n                                    <div class=\"divider hHeight\">\r\n                                        <span><strong>OR</strong></span>\r\n                                    </div>\r\n                                </div>\r\n                            </div>\r\n                            <div class=\"col-xs-6 col-sm-6 col-md-2\">\r\n                                <div class=\"form-group\">\r\n                                    <strong class=\"vp-title\">Breakeven Event: </strong>\r\n                                    <p class=\"vp-value\">{{localVariables.selectedBreakEven}}</p>\r\n                                </div>\r\n                            </div>\r\n                            <div class=\"col-xs-1 col-sm-1 col-md-1\">\r\n                                <strong class=\"vp-title\"> Occurs  </strong>\r\n                            </div>\r\n                        </div>\r\n                        <div class=\"row\">\r\n                            <div class=\"col-xs-1 col-sm-1 col-md-1\">\r\n                                <div class=\"form-group\">\r\n                                    <div class=\"divider hHeight\">\r\n                                        <span><strong>OR</strong></span>\r\n                                    </div>\r\n                                </div>\r\n                            </div>\r\n                            <div class=\"col-xs-11\">\r\n                                <div class=\"row\">\r\n                                    <div class=\"col-xs-12\">\r\n                                        <div class=\"form-group\">\r\n                                            <label class=\"control control-radio radio-inline pull-left\">\r\n                                                Current Period\r\n                                                <input type=\"radio\" name=\"currentPeriod\" [(ngModel)]=\"entity.dateIndicator\" [disabled]=\"true\" [value]=\"false\" />\r\n                                                <div class=\"control-indicator\"></div>\r\n                                            </label>\r\n                                            <label class=\"control control-radio radio-inline pull-left\">\r\n                                                Today\r\n                                                <input type=\"radio\" name=\"Today\" [(ngModel)]=\"entity.dateIndicator\" [disabled]=\"true\" [value]=\"true\" />\r\n                                                <div class=\"control-indicator\"></div>\r\n                                            </label>\r\n\r\n                                            <div class=\"col-xs-3\">\r\n                                                <div class=\"form-group\">\r\n\r\n                                                    <strong class=\"vp-title\">Date Operator  :</strong>\r\n                                                    <p class=\"vp-value\">{{entity.bonusDateOprerator}}</p>\r\n\r\n                                                </div>\r\n                                            </div>\r\n\r\n                                            <div class=\"col-xs-12 col-lg-6 or-operator-wrap\">\r\n                                                <div class=\"row\">\r\n                                                    <div class=\"col-xs-12 col-sm-6\">\r\n                                                        <div class=\"form-group\">\r\n                                                            <strong class=\"vp-title\"> Check Date: </strong>\r\n                                                            <p class=\"vp-value\">{{entity.bonusDateConstant}}</p>\r\n                                                        </div>\r\n                                                        <span class=\"or-operator\">\r\n                                                            <strong>OR</strong>\r\n                                                        </span>\r\n                                                    </div>\r\n                                                    <div class=\"col-xs-12 col-sm-6\">\r\n                                                        <div class=\"form-group\">\r\n                                                            <strong class=\"vp-title\"> Date Items: </strong>\r\n                                                            <p class=\"vp-value\">{{entity.selectedBonusDateItemCode}}</p>\r\n                                                        </div>\r\n                                                    </div>\r\n                                                </div>\r\n                                            </div>\r\n                                        </div>\r\n                                    </div>\r\n                                </div>\r\n\r\n                                <div class=\"row\">\r\n                                    <div class=\"col-xs-12\">\r\n                                        <h5 class=\"h5\"> <span>Plus</span>  </h5>\r\n                                    </div>\r\n                                    <div class=\"col-xs-12 col-sm-6 col-md-4 col-lg-3\">\r\n                                        <div class=\"form-group\">\r\n                                            <strong class=\"vp-title\">Years: </strong>\r\n                                            <p class=\"vp-value\">{{entity.plusNbrOfYears}}</p>\r\n                                        </div>\r\n                                    </div>\r\n                                    <div class=\"col-xs-12 col-sm-6 col-md-4 col-lg-3\">\r\n                                        <div class=\"form-group\">\r\n                                            <strong class=\"vp-title\">Months: </strong>\r\n                                            <p class=\"vp-value\">{{entity.plusNbrOfMonths}}</p>\r\n                                        </div>\r\n                                    </div>\r\n                                    <div class=\"col-xs-12 col-sm-6 col-md-4 col-lg-3\">\r\n                                        <div class=\"form-group\">\r\n                                            <strong class=\"vp-title\">Days: </strong>\r\n                                            <p class=\"vp-value\">{{entity.plusNbrOfDays}}</p>\r\n                                        </div>\r\n                                    </div>\r\n                                </div>\r\n                                <div class=\"row\">\r\n                                    <div class=\"col-xs-12\">\r\n                                        <h5 class=\"h5\"> <span>Every</span>  </h5>\r\n                                    </div>\r\n                                    <div class=\"col-xs-12 col-sm-6 col-md-4 col-lg-3\">\r\n                                        <div class=\"form-group\">\r\n                                            <strong class=\"vp-title\">Years: </strong>\r\n                                            <p class=\"vp-value\">{{entity.everyNbrOfYears}}</p>\r\n\r\n                                        </div>\r\n                                    </div>\r\n                                    <div class=\"col-xs-12 col-sm-6 col-md-4 col-lg-3\">\r\n                                        <div class=\"form-group\">\r\n\r\n                                            <strong class=\"vp-title\">Months: </strong>\r\n                                            <p class=\"vp-value\">{{entity.everyNbrOfMonths}}</p>\r\n\r\n\r\n                                        </div>\r\n                                    </div>\r\n                                    <div class=\"col-xs-12 col-sm-6 col-md-4 col-lg-3\">\r\n                                        <div class=\"form-group\">\r\n\r\n                                            <strong class=\"vp-title\">Days Thereafter: </strong>\r\n                                            <p class=\"vp-value\">{{entity.everyNbrOfDays}}</p>\r\n                                        </div>\r\n                                    </div>\r\n                                </div>\r\n\r\n                            </div>\r\n\r\n                        </div>\r\n                        <div class=\"row\">\r\n                            <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                                <div class=\"form-group\">\r\n                                    <strong class=\"vp-title\">Check Date : </strong>\r\n                                    <p class=\"vp-value\">{{entity.checkDate}}\r\n                                </div>\r\n                            </div>\r\n                            <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                                <div class=\"form-group\">\r\n                                    <strong class=\"vp-title\">Mail Within Days :</strong>\r\n                                    <p class=\"vp-value\">{{entity.numberOfMailDays}}</p>\r\n                                </div>\r\n                            </div>\r\n                            <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                                <label class=\"control control-checkbox\">\r\n                                    Charge Net Participants\r\n                                    <input type=\"checkbox\" name=\"chargeNetPart\" [checked]=\"entity.chargeNetPartInd\" [disabled]=\"true\">\r\n                                    <div class=\"control-indicator\"></div>\r\n                                </label>\r\n                            </div>\r\n                        </div>\r\n                        <div class=\"row\">\r\n                            <div class=\"col-xs-12\">\r\n                                <div class=\"form-group\">\r\n                                    <strong class=\"vp-title\">Label :</strong>\r\n                                    <p class=\"vp-value\">\r\n                                        {{entity.bonusLabel1}}\r\n                                        {{entity.bonusLabel2}}\r\n                                        {{entity.bonusLabel3}}\r\n                                    </p>\r\n                                </div>\r\n                            </div>\r\n                        </div>\r\n                        <div class=\"row\">\r\n                            <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                                <div class=\"form-group\">\r\n                                    <strong class=\"vp-title\">Participant :</strong>\r\n                                    <p class=\"vp-value\">{{localVariables.selectedParticipantType}}</p>\r\n                                </div>\r\n                            </div>\r\n                        </div>\r\n                    </div>\r\n                    <div class=\"ad-ed-panel\" [hidden]=\"!togglePanel.showPanelUpdate\">\r\n                        <form>\r\n                            <div class=\"row\">\r\n                                <div class=\"col-xs-12\">\r\n                                    <h5 class=\"h5\"> <span>Bonus/Advance Amount</span></h5>\r\n                                </div>\r\n                            </div>\r\n                            <div class=\"row\">\r\n                                <div class=\"col-xs-12 col-sm-6 col-md-4\">\r\n                                    <table class=\"table table-zero-style\">\r\n                                        <tr>\r\n                                            <td>\r\n                                                <div class=\"form-group\">\r\n                                                    <div class=\"mask-text \">\r\n                                                        <label class=\"control control-radio\">\r\n                                                            Bonus\r\n                                                            <input type=\"radio\" name=\"amountType\" [(ngModel)]=\"entity.paymentTypeInd\" [value]=\"true\" (click)=\"onBonusClick()\" />\r\n                                                            <div class=\"control-indicator\"></div>\r\n                                                        </label>\r\n                                                    </div>\r\n                                                </div>\r\n                                            </td>\r\n                                            <td>\r\n                                                <div class=\"form-group\">\r\n                                                    <div class=\"mask-text \">\r\n                                                        <label class=\"control control-radio\">\r\n                                                            Advance\r\n                                                            <input type=\"radio\" name=\"amountType\" [(ngModel)]=\"entity.paymentTypeInd\" [value]=\"false\" (click)=\"onAdvanceClick()\" />\r\n                                                            <div class=\"control-indicator\"></div>\r\n                                                        </label>\r\n                                                    </div>\r\n                                                </div>\r\n                                            </td>\r\n                                            <td>\r\n                                                <div class=\"row\">\r\n                                                    <div class=\"col-xs-12 col-sm-6\">\r\n                                                        <div class=\"form-group\">\r\n                                                            <div class=\"mask-text cust-widget cust-text-focus\">\r\n                                                                <kendo-numerictextbox name=\"bonusAmountTxt\" [value]=\"entity.bonusAmount\" [format]=\"'n2'\" [autoCorrect]=\"true\" [min]=\"0.00\" [max]=\"999999999999.99\" [step]=\"0.01\" [(ngModel)]=\"entity.bonusAmount\" #Description=\"ngModel\"> </kendo-numerictextbox>\r\n                                                                <label class=\"control-label\" for=\"Description\"> Of <span class=\"k-required\">*</span> </label>\r\n                                                                <i class=\"bar\"></i>\r\n                                                            </div>\r\n                                                        </div>\r\n                                                    </div>\r\n                                                    <div class=\"col-xs-12 col-sm-6\">\r\n                                                        <div class=\"form-group\" *ngIf=\"entity.wizardType == 'TV'\">\r\n                                                            <div class=\"mask-text cust-widget cust-text-focus\">\r\n                                                                <kendo-numerictextbox name=\"maxAmount\" [value]=\"entity.maxBonusAmt\" [format]=\"'n2'\" [autoCorrect]=\"true\" [min]=\"0.00\" [max]=\"999999999999.99\" [step]=\"0.01\" [(ngModel)]=\"entity.maxBonusAmt\" #Description=\"ngModel\"> </kendo-numerictextbox>\r\n                                                                <label class=\"control-label\" for=\"Description\"> Maximum Amount <span class=\"k-required\">*</span> </label>\r\n                                                                <i class=\"bar\"></i>\r\n                                                            </div>\r\n                                                        </div>\r\n                                                    </div>\r\n                                                </div>\r\n                                            </td>\r\n                                        </tr>\r\n                                    </table>\r\n                                </div>\r\n\r\n                            </div>\r\n\r\n                            <div class=\"row\">\r\n                                <div class=\"col-xs-12\">\r\n                                    <h5 class=\"h5\"> <span>Bonus/Advance Detail</span></h5>\r\n                                </div>\r\n                                <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                                    <div class=\"form-group\">\r\n                                        <div class=\"mask-text\">\r\n                                            <autocompletelist [(AutodataSource)]=\"autoDataSource.bonusTypeData\" [Disabled]=\"localVariables.disableBonus\" (onValueChange)=\"onBonusTypeDataChange($event)\" [(selectedValue)]=\"localVariables.selectedBonusType\" [istoggle]=\"'true'\" class=\"cust-widget\"></autocompletelist>\r\n                                            <label class=\"control-label\"> Bonus Type <span class=\"k-required\" *ngIf=\"entity.paymentTypeInd\">*</span></label>\r\n                                            <i class=\"bar\"></i>\r\n                                        </div>\r\n                                    </div>\r\n                                </div>\r\n                                <div class=\"col-xs-12 col-sm-6 col-md-2\">\r\n                                    <label class=\"control control-checkbox\">\r\n                                        Previously Paid\r\n                                        <input type=\"checkbox\" name=\"previouslyPaidCheckbox\" [disabled]=\"localVariables.disablePreviouslyPaid\" [checked]=\"entity.paidInd\" [(ngModel)]=\"entity.paidInd\">\r\n                                        <div class=\"control-indicator\"></div>\r\n                                    </label>\r\n                                </div>\r\n                            </div>\r\n                            <div class=\"row\">\r\n                                <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                                    <div class=\"form-group\">\r\n                                        <div class=\"mask-text\">\r\n                                            <autocompletelist [(AutodataSource)]=\"autoDataSource.advanceTypeData\" [Disabled]=\"localVariables.disableAdvance\" (onValueChange)=\"onAdvanceTypeDataChange($event)\" [(selectedValue)]=\"localVariables.selectedAdvanceType\" [istoggle]=\"'true'\" class=\"cust-widget\"></autocompletelist>\r\n                                            <label class=\"control-label\"> Advance Type <span class=\"k-required\" *ngIf=\"!entity.paymentTypeInd\">*</span></label>\r\n                                            <i class=\"bar\"></i>\r\n                                        </div>\r\n                                    </div>\r\n                                </div>\r\n                            </div>\r\n                            <div class=\"row\">\r\n                                <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                                    <div class=\"form-group\">\r\n                                        <div class=\"mask-text\">\r\n                                            <autocompletelist name=\"paidWhen\" [(AutodataSource)]=\"autoDataSource.paidWhenTypeData\" (onValueChange)=\"onPaidWhenDataChange($event)\" [(selectedValue)]=\"localVariables.selectedPaidWhen\" [istoggle]=\"'true'\" class=\"cust-widget\" [Disabled]=\"localVariables.disablePaidWhen\"></autocompletelist>\r\n                                            <label class=\"control-label\"> Paid When </label>\r\n                                            <i class=\"bar\"></i>\r\n                                        </div>\r\n                                    </div>\r\n                                </div>\r\n                                <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                                    <div class=\"form-group\">\r\n                                        <div class=\"mask-text cust-widget cust-text-focus\">\r\n                                            <kendo-numerictextbox name=\"grossProceedsAmount\" [disabled]=\"localVariables.disableEquals\" [value]=\"entity.grossProceedsAmount\" [format]=\"'n2'\" [autoCorrect]=\"true\" [min]=\"0.00\" [max]=\"999999999999.99\" [step]=\"0.01\" [(ngModel)]=\"entity.grossProceedsAmount\" #Description=\"ngModel\"> </kendo-numerictextbox>\r\n                                            <label class=\"control-label\" for=\"Description\"> Equals </label>\r\n                                            <i class=\"bar\"></i>\r\n                                        </div>\r\n                                    </div>\r\n                                </div>\r\n                            </div>\r\n                            <div class=\"row\">\r\n                                <div class=\"col-xs-1 col-sm-1 col-md-1\">\r\n                                    <div class=\"form-group\">\r\n                                        <div class=\"divider hHeight\">\r\n                                            <span><strong>OR</strong></span>\r\n                                        </div>\r\n                                    </div>\r\n                                </div>\r\n                                <div class=\"col-xs-6 col-sm-6 col-md-3\">\r\n                                    <div class=\"form-group\">\r\n                                        <div class=\"mask-text\">\r\n                                            <autocompletelist [(AutodataSource)]=\"autoDataSource.eventTypeData\" [istoggle]=\"'true'\" class=\"cust-widget\" [(selectedValue)]=\"localVariables.selectedEvent\" (onValueChange)=\"onEventTypeDataChange($event)\" [Disabled]=\"localVariables.disableEvent\"></autocompletelist>\r\n                                            <label class=\"control-label\"> Event </label>\r\n                                            <i class=\"bar\"></i>\r\n                                        </div>\r\n                                    </div>\r\n                                </div>\r\n                                <div class=\"col-xs-1 col-sm-1 col-md-1\">\r\n                                    <strong class=\"vp-title\">Occurs  </strong>\r\n                                </div>\r\n                            </div>\r\n                            <div class=\"row\">\r\n                                <div class=\"col-xs-1 col-sm-1 col-md-1\">\r\n                                    <div class=\"form-group\">\r\n                                        <div class=\"divider hHeight\">\r\n                                            <span><strong>OR</strong></span>\r\n                                        </div>\r\n                                    </div>\r\n                                </div>\r\n                                <div class=\"col-xs-6 col-sm-6 col-md-3\">\r\n                                    <div class=\"form-group\">\r\n                                        <div class=\"mask-text\">\r\n                                            <autocompletelist [(AutodataSource)]=\"autoDataSource.breakevenEventTypeData\" [istoggle]=\"'true'\" class=\"cust-widget\" [(selectedValue)]=\"localVariables.selectedBreakEven\" (onValueChange)=\"onBreakevenTypeDataChange($event)\" [Disabled]=\"localVariables.disableBreakevenEvent\"></autocompletelist>\r\n                                            <label class=\"control-label\">Breakeven Event </label>\r\n                                            <i class=\"bar\"></i>\r\n                                        </div>\r\n                                    </div>\r\n                                </div>\r\n                                <div class=\"col-xs-1 col-sm-1 col-md-1\">\r\n                                    <strong class=\"vp-title\">Occurs  </strong>\r\n                                </div>\r\n                            </div>\r\n                            <div class=\"row\" *ngIf=\"entity.wizardType == 'TV'\">\r\n                                <div class=\"row\">\r\n                                    <div class=\"col-xs-1 col-sm-1 col-md-1\">\r\n                                        <div class=\"form-group\">\r\n                                            <div class=\"divider hHeight\">\r\n                                                <span><strong>OR</strong></span>\r\n                                            </div>\r\n                                        </div>\r\n                                    </div>\r\n                                    <div class=\"col-xs-11\">\r\n                                        <div class=\"row\">\r\n                                            <div class=\"col-xs-12\">\r\n                                                <div class=\"form-group\">\r\n                                                    <label class=\"control control-radio radio-inline pull-left\">\r\n                                                        Current Period\r\n                                                        <input type=\"radio\" name=\"CurrentPeriod \" [(ngModel)]=\"entity.dateIndicator\" [value]=\"false\" />\r\n                                                        <div class=\"control-indicator\"></div>\r\n                                                    </label>\r\n                                                    <label class=\"control control-radio radio-inline pull-left\">\r\n                                                        Today\r\n                                                        <input type=\"radio\" name=\"Today\" [(ngModel)]=\"entity.dateIndicator\" [value]=\"true\" />\r\n                                                        <div class=\"control-indicator\"></div>\r\n                                                    </label>\r\n                                                    <div class=\"col-xs-3\">\r\n                                                        <div class=\"form-group\">\r\n                                                            <div class=\"mask-text\">\r\n                                                                <autocompletelist [(AutodataSource)]=\"autoDataSource.dateOperatorTypeData\" (onValueChange)=\"onDateOperatorDataChange($event)\" [(selectedValue)]=\"localVariables.selectedDateOperator\" [istoggle]=\"'true'\" class=\"cust-widget\"></autocompletelist>\r\n                                                                <label class=\"control-label\"> Date Operator </label>\r\n                                                                <i class=\"bar\"></i>\r\n                                                            </div>\r\n                                                        </div>\r\n                                                    </div>\r\n\r\n                                                    <div class=\"col-xs-12 col-lg-6 or-operator-wrap\">\r\n                                                        <div class=\"row\">\r\n                                                            <div class=\"col-xs-12 col-sm-6\">\r\n                                                                <div class=\"form-group\">\r\n                                                                    <div class=\"mask-text cust-text-focus\">\r\n                                                                        <datepicker id=\"BonusDate\" [(datepickerValue)]=\"localVariables.bonusDateConstant\" (onChange)=\"onChangeBonusDate($event)\" (onClear)=\"onBonusDateClear($event)\" [(ngModel)]=\"entity.bonusDateConstant\" ngDefaultControl name=\"BonusDate\" class=\" cust-widget\"></datepicker>\r\n                                                                        <label class=\"control-label\"> Bonus Date </label>\r\n                                                                        <i class=\"bar\"></i>\r\n                                                                    </div>\r\n                                                                </div>\r\n                                                                <span class=\"or-operator\">\r\n                                                                    <strong>OR</strong>\r\n                                                                </span>\r\n                                                            </div>\r\n                                                            <div class=\"col-xs-12 col-sm-6\">\r\n                                                                <div class=\"form-group\">\r\n                                                                    <div class=\"mask-text\">\r\n                                                                        <autocompletelist [(AutodataSource)]=\"autoDataSource.bonusDateItemTypeData\" (onValueChange)=\"onDateItemsDataChange($event)\" [(selectedValue)]=\"localVariables.selectedDateItem\" [istoggle]=\"'true'\" class=\"cust-widget\"></autocompletelist>\r\n                                                                        <label class=\"control-label\"> Date Items </label>\r\n                                                                        <i class=\"bar\"></i>\r\n                                                                    </div>\r\n                                                                </div>\r\n                                                            </div>\r\n                                                        </div>\r\n                                                    </div>\r\n                                                </div>\r\n                                            </div>\r\n                                        </div>\r\n\r\n                                        <div class=\"row\">\r\n                                            <div class=\"col-xs-12\">\r\n                                                <h5 class=\"h5\"> <span>Plus</span>  </h5>\r\n                                            </div>\r\n                                            <div class=\"col-xs-12 col-sm-6 col-md-4 col-lg-3\">\r\n                                                <div class=\"form-group\">\r\n                                                    <div class=\"mask-text cust-widget cust-text-focus\">\r\n                                                        <kendo-numerictextbox name=\"plusYears\" [value]=\"entity.plusNbrOfYears\" [format]=\"'#'\" [decimals]=\"0\" [autoCorrect]=\"true\" [min]=\"0\" [max]=\"999\" [step]=\"1\" maxlength=\"3\" [(ngModel)]=\"entity.plusNbrOfYears\" #Description=\"ngModel\"> </kendo-numerictextbox>\r\n                                                        <label class=\"control-label\" for=\"Description\"> Years</label>\r\n                                                        <i class=\"bar\"></i>\r\n                                                    </div>\r\n                                                </div>\r\n                                            </div>\r\n                                            <div class=\"col-xs-12 col-sm-6 col-md-4 col-lg-3\">\r\n                                                <div class=\"form-group\">\r\n                                                    <div class=\"mask-text cust-widget cust-text-focus\">\r\n                                                        <kendo-numerictextbox name=\"plusMonths\" [value]=\"entity.plusNbrOfMonths\" [format]=\"'#'\" [decimals]=\"0\" [autoCorrect]=\"true\" [min]=\"0\" [max]=\"999\" [step]=\"1\" maxlength=\"3\" [(ngModel)]=\"entity.plusNbrOfMonths\" #Description=\"ngModel\"> </kendo-numerictextbox>\r\n                                                        <label class=\"control-label\" for=\"Description\"> Months</label>\r\n                                                        <i class=\"bar\"></i>\r\n                                                    </div>\r\n                                                </div>\r\n                                            </div>\r\n                                            <div class=\"col-xs-12 col-sm-6 col-md-4 col-lg-3\">\r\n                                                <div class=\"form-group\">\r\n                                                    <div class=\"mask-text cust-widget cust-text-focus\">\r\n                                                        <kendo-numerictextbox name=\"plusDays\" [value]=\"entity.plusNbrOfDays\" [format]=\"'#'\" [decimals]=\"0\" [autoCorrect]=\"true\" [min]=\"0\" [max]=\"999\" [step]=\"1\" maxlength=\"3\" [(ngModel)]=\"entity.plusNbrOfDays\" #Description=\"ngModel\"> </kendo-numerictextbox>\r\n                                                        <label class=\"control-label\" for=\"Description\"> Days</label>\r\n                                                        <i class=\"bar\"></i>\r\n                                                    </div>\r\n                                                </div>\r\n                                            </div>\r\n                                        </div>\r\n                                        <div class=\"row\">\r\n                                            <div class=\"col-xs-12\">\r\n                                                <h5 class=\"h5\"> <span>Every</span>  </h5>\r\n                                            </div>\r\n                                            <div class=\"col-xs-12 col-sm-6 col-md-4 col-lg-3\">\r\n                                                <div class=\"form-group\">\r\n                                                    <div class=\"mask-text cust-widget cust-text-focus\">\r\n                                                        <kendo-numerictextbox name=\"everyYears\" [value]=\"entity.everyNbrOfYears\" [format]=\"'#'\" [decimals]=\"0\" [autoCorrect]=\"true\" [min]=\"0\" [max]=\"999\" [step]=\"1\" maxlength=\"3\" [(ngModel)]=\"entity.everyNbrOfYears\" #Description=\"ngModel\"> </kendo-numerictextbox>\r\n                                                        <label class=\"control-label\" for=\"Description\"> Years</label>\r\n                                                        <i class=\"bar\"></i>\r\n                                                    </div>\r\n                                                </div>\r\n                                            </div>\r\n                                            <div class=\"col-xs-12 col-sm-6 col-md-4 col-lg-3\">\r\n                                                <div class=\"form-group\">\r\n                                                    <div class=\"mask-text cust-widget cust-text-focus\">\r\n                                                        <kendo-numerictextbox name=\"everyMonths\" [value]=\"entity.everyNbrOfMonths\" [format]=\"'#'\" [decimals]=\"0\" [autoCorrect]=\"true\" [min]=\"0\" [max]=\"999\" [step]=\"1\" maxlength=\"3\" [(ngModel)]=\"entity.everyNbrOfMonths\" #Description=\"ngModel\"> </kendo-numerictextbox>\r\n                                                        <label class=\"control-label\" for=\"Description\"> Months</label>\r\n                                                        <i class=\"bar\"></i>\r\n                                                    </div>\r\n                                                </div>\r\n                                            </div>\r\n                                            <div class=\"col-xs-12 col-sm-6 col-md-4 col-lg-3\">\r\n                                                <div class=\"form-group\">\r\n                                                    <div class=\"mask-text cust-widget cust-text-focus\">\r\n                                                        <kendo-numerictextbox name=\"everyDays\" [value]=\"entity.everyNbrOfDays\" [format]=\"'#'\" [decimals]=\"0\" [autoCorrect]=\"true\" [min]=\"0\" [max]=\"999\" [step]=\"1\" maxlength=\"3\" [(ngModel)]=\"entity.everyNbrOfDays\" #Description=\"ngModel\"> </kendo-numerictextbox>\r\n                                                        <label class=\"control-label\" for=\"Description\"> Days Thereafter</label>\r\n                                                        <i class=\"bar\"></i>\r\n                                                    </div>\r\n                                                </div>\r\n                                            </div>\r\n                                        </div>\r\n\r\n                                    </div>\r\n                                </div>\r\n\r\n                            </div>\r\n\r\n                            <div class=\"row\">\r\n                                <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                                    <div class=\"form-group\">\r\n                                        <div class=\"mask-text cust-text-focus\">\r\n                                            <datepicker id=\"checkDate\" [(datepickerValue)]=\"localVariables.checkDate\" (onChange)=\"onChangeCheckDate($event)\" (onClear)=\"onCheckDateClear($event)\" [(ngModel)]=\"entity.checkDate\" ngDefaultControl name=\"checkDate\" class=\" cust-widget\"></datepicker>\r\n                                            <label class=\"control-label\"> Check Date </label>\r\n                                            <i class=\"bar\"></i>\r\n                                        </div>\r\n                                    </div>\r\n                                </div>\r\n                                <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                                    <div class=\"form-group\">\r\n                                        <div class=\"mask-text cust-widget cust-text-focus\">\r\n                                            <kendo-numerictextbox name=\"numberOfMailDays\" [value]=\"entity.numberOfMailDays\" [format]=\"'#'\" [decimals]=\"0\" [autoCorrect]=\"true\" [min]=\"0\" [max]=\"999\" [step]=\"1\" maxlength=\"3\" [(ngModel)]=\"entity.numberOfMailDays\" #Description=\"ngModel\"> </kendo-numerictextbox>\r\n                                            <label class=\"control-label\" for=\"Description\"> Mail Within Days</label>\r\n                                            <i class=\"bar\"></i>\r\n                                        </div>\r\n                                    </div>\r\n                                </div>\r\n                                <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                                    <label class=\"control control-checkbox\">\r\n                                        Charge Net Participants\r\n                                        <input type=\"checkbox\" name=\"marketDefault\" [disabled]=\"localVariables.disableCharge\" [checked]=\"entity.chargeNetPartInd\" [(ngModel)]=\"entity.chargeNetPartInd\">\r\n                                        <div class=\"control-indicator\"></div>\r\n                                    </label>\r\n                                </div>\r\n                            </div>\r\n                            <div class=\"row\">\r\n                                <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                                    <div class=\"form-group\">\r\n                                        <div class=\"mask-text\">\r\n                                            <input name=\"BonusLabel1\" type=\"text\" #Description=\"ngModel\" [(ngModel)]=\"entity.bonusLabel1\" inputfocus maxlength=\"20\" readonly />\r\n                                            <label class=\"control-label\" for=\"BonusLabel1\"> Label 1  </label>\r\n                                            <i class=\"bar\"></i>\r\n                                        </div>\r\n                                    </div>\r\n                                </div>\r\n\r\n                                <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                                    <div class=\"form-group\">\r\n                                        <div class=\"mask-text\">\r\n                                            <input name=\"BonusLabel2\" type=\"text\" #Description=\"ngModel\" [(ngModel)]=\"entity.bonusLabel2\" inputfocus maxlength=\"20\" readonly />\r\n                                            <label class=\"control-label\" for=\"BonusLabel2\"> Label 2  </label>\r\n                                            <i class=\"bar\"></i>\r\n                                        </div>\r\n                                    </div>\r\n                                </div>\r\n\r\n                                <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                                    <div class=\"form-group\">\r\n                                        <div class=\"mask-text\">\r\n                                            <input name=\"BonusLabel3\" type=\"text\" #Description=\"ngModel\" [(ngModel)]=\"entity.bonusLabel3\" inputfocus maxlength=\"20\" readonly />\r\n                                            <label class=\"control-label\" for=\"BonusLabel3\"> Label 3  </label>\r\n                                            <i class=\"bar\"></i>\r\n                                        </div>\r\n                                    </div>\r\n                                </div>\r\n                            </div>\r\n                            <div class=\"row\">\r\n                                <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                                    <div class=\"form-group\">\r\n                                        <div class=\"mask-text\">\r\n                                            <autocompletelist [(AutodataSource)]=\"autoDataSource.participantTypeData\" (onValueChange)=\"onParticipantTypeDataChange($event)\" [(selectedValue)]=\"localVariables.selectedParticipantType\" [istoggle]=\"'true'\" class=\"cust-widget\" required></autocompletelist>\r\n                                            <label class=\"control-label\"> Participant <span class=\"k-required\">*</span></label>\r\n                                            <i class=\"bar\"></i>\r\n                                        </div>\r\n                                    </div>\r\n                                </div>\r\n                            </div>\r\n\r\n                        </form>\r\n                    </div>\r\n                </div>\r\n                <div class=\"kendo-panel-footer\" [hidden]=\"!togglePanel.showPanelUpdate\">\r\n                    <savecancelbuttonpanel [disableSaveButton]=\"(entity.paymentTypeInd && !localVariables.selectedBonusType) || (!entity.paymentTypeInd && !localVariables.selectedAdvanceType) || !entity.bonusAmount || !localVariables.selectedParticipantType ||(entity.wizardType == 'TV' && !entity.maxBonusAmt) ||disableSaveButton\" (onSaveClick)=\"onClickSave()\" (onCancelClick)=\"closeChild()\"></savecancelbuttonpanel>\r\n                </div>\r\n            </div>\r\n        </split-area>\r\n    </split>\r\n</div>\r\n<loader *ngIf=\"isLoading\"></loader>";

/***/ })

});
//# sourceMappingURL=20-chunk.js.map