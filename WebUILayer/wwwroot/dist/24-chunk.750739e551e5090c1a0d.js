webpackJsonp([24],{

/***/ 1710:
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "a", function() { return StatementWizardBase; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "b", function() { return ContractTypes; });
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_0__angular_component__ = __webpack_require__(49);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_1__common_base_component__ = __webpack_require__(17);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_2__providers_providers_component__ = __webpack_require__(7);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_3__kendo_component__ = __webpack_require__(66);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_4_ng2_toastr_ng2_toastr__ = __webpack_require__(11);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_4_ng2_toastr_ng2_toastr___default = __webpack_require__.n(__WEBPACK_IMPORTED_MODULE_4_ng2_toastr_ng2_toastr__);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_5__common_constants__ = __webpack_require__(13);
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
    __metadata("design:paramtypes", [typeof (_a = typeof __WEBPACK_IMPORTED_MODULE_0__angular_component__["l" /* Router */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_0__angular_component__["l" /* Router */]) === "function" && _a || Object, typeof (_b = typeof __WEBPACK_IMPORTED_MODULE_2__providers_providers_component__["a" /* AuthenticationService */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_2__providers_providers_component__["a" /* AuthenticationService */]) === "function" && _b || Object, typeof (_c = typeof __WEBPACK_IMPORTED_MODULE_3__kendo_component__["j" /* DialogService */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_3__kendo_component__["j" /* DialogService */]) === "function" && _c || Object, typeof (_d = typeof __WEBPACK_IMPORTED_MODULE_4_ng2_toastr_ng2_toastr__["ToastsManager"] !== "undefined" && __WEBPACK_IMPORTED_MODULE_4_ng2_toastr_ng2_toastr__["ToastsManager"]) === "function" && _d || Object, typeof (_e = typeof __WEBPACK_IMPORTED_MODULE_0__angular_component__["m" /* ViewContainerRef */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_0__angular_component__["m" /* ViewContainerRef */]) === "function" && _e || Object, typeof (_f = typeof __WEBPACK_IMPORTED_MODULE_4_ng2_toastr_ng2_toastr__["ToastOptions"] !== "undefined" && __WEBPACK_IMPORTED_MODULE_4_ng2_toastr_ng2_toastr__["ToastOptions"]) === "function" && _f || Object, typeof (_g = typeof __WEBPACK_IMPORTED_MODULE_2__providers_providers_component__["b" /* ParisDBService */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_2__providers_providers_component__["b" /* ParisDBService */]) === "function" && _g || Object, typeof (_h = typeof __WEBPACK_IMPORTED_MODULE_0__angular_component__["o" /* NgZone */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_0__angular_component__["o" /* NgZone */]) === "function" && _h || Object])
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

/***/ 1908:
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "a", function() { return StmtWizardRoyaltyRateOverrideComponent; });
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_0__angular_component__ = __webpack_require__(49);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_1__providers_providers_component__ = __webpack_require__(7);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_2__kendo_component__ = __webpack_require__(66);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_3__config_global_settings__ = __webpack_require__(25);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_4_ng2_toastr_ng2_toastr__ = __webpack_require__(11);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_4_ng2_toastr_ng2_toastr___default = __webpack_require__.n(__WEBPACK_IMPORTED_MODULE_4_ng2_toastr_ng2_toastr__);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_5__common_constants__ = __webpack_require__(13);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_6__providers_AutocompleteService__ = __webpack_require__(821);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_7_rxjs_observable_forkJoin__ = __webpack_require__(118);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_7_rxjs_observable_forkJoin___default = __webpack_require__.n(__WEBPACK_IMPORTED_MODULE_7_rxjs_observable_forkJoin__);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_8__stmtwizardbase_component__ = __webpack_require__(1710);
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









var StmtWizardRoyaltyRateOverrideComponent = (function (_super) {
    __extends(StmtWizardRoyaltyRateOverrideComponent, _super);
    function StmtWizardRoyaltyRateOverrideComponent(_router1, autoService, aservice, _message, toastr, vcr, toastrOptions, globalSettings, service, zone) {
        var _this = _super.call(this, _router1, aservice, _message, toastr, vcr, toastrOptions, service, zone) || this;
        _this._router1 = _router1;
        _this.autoService = autoService;
        _this.aservice = aservice;
        _this._message = _message;
        _this.toastr = toastr;
        _this.vcr = vcr;
        _this.toastrOptions = toastrOptions;
        _this.globalSettings = globalSettings;
        _this.service = service;
        _this.zone = zone;
        _this.mySelection = [];
        _this.royaltyRateWizardEntity = new RoyaltyRateWizardEntity();
        _this.GridModel = [{ field: 'itemCode', title: 'Item Code', width: 100, filterable: true },
            { field: 'statementItemDesc', title: 'Item Description', width: 100, filterable: true },
            { field: 'homeVideoCategory', title: 'HV Category', width: 100, filterable: true },
            { field: 'itemCategory', title: 'Item Category', width: 100, filterable: true }];
        _this.entity = new Entity();
        _this.localvariables = new LocalVariables();
        _this.config.selectable.mode = "multiple";
        return _this;
    }
    StmtWizardRoyaltyRateOverrideComponent.prototype.ngOnInit = function () {
        var _this = this;
        this.overrideActualAccessControl(false, false, false);
        this.setWindowAccessId(this.globalSettings);
        this.isLoading = true;
        this.getStmtWizardLocalStorage();
        this.setEntity();
        __webpack_require__.i(__WEBPACK_IMPORTED_MODULE_7_rxjs_observable_forkJoin__["forkJoin"])(this.getFormatTypeList(), this.getCategoryTypeList(), this.getRoyaltyOverride()).subscribe(function (results) {
            _this.fillAutoComplete(results.slice(0, 2));
            _this.processRoyaltyOverrideData(results[2]);
        }, function (error) {
            _this.isLoading = false;
        });
        if (this.entity.wizardType == "TV") {
            this.getTVWizardId();
        }
        else
            this.getGridData({ wizardId: this.entity.wizardId });
        this.setMultiProgressBar();
    };
    StmtWizardRoyaltyRateOverrideComponent.prototype.ngDoCheck = function () {
        this.SetSpliterHeight(window.innerHeight - this.naturalSrce);
        this.windowCurrentHeight = window.innerHeight;
        this.config.height = this.setGridViewHeight(50);
    };
    StmtWizardRoyaltyRateOverrideComponent.prototype.getNaturalSourceHeight = function (e) {
        this.naturalSrce = e;
    };
    StmtWizardRoyaltyRateOverrideComponent.prototype.postWizardTVStmt = function () {
        this.setEntity();
        this.getTemplateStmtId();
        this.getGridData(this.entity);
    };
    StmtWizardRoyaltyRateOverrideComponent.prototype.setMultiProgressBar = function () {
        if (this.entity.wizardType == "TV")
            this.listItems = this.getMultiStateProgressBarList("TV", 4);
        else if (this.entity.ctype == __WEBPACK_IMPORTED_MODULE_8__stmtwizardbase_component__["b" /* ContractTypes */].Gross)
            this.listItems = this.getMultiStateProgressBarList(__WEBPACK_IMPORTED_MODULE_8__stmtwizardbase_component__["b" /* ContractTypes */].Gross, 3);
        else if (this.entity.ctype == __WEBPACK_IMPORTED_MODULE_8__stmtwizardbase_component__["b" /* ContractTypes */].Net)
            this.listItems = this.getMultiStateProgressBarList(__WEBPACK_IMPORTED_MODULE_8__stmtwizardbase_component__["b" /* ContractTypes */].Net, 3);
        else if ((this.entity.ctype == __WEBPACK_IMPORTED_MODULE_8__stmtwizardbase_component__["b" /* ContractTypes */].Breakeven || this.entity.ctype == __WEBPACK_IMPORTED_MODULE_8__stmtwizardbase_component__["b" /* ContractTypes */].AGBreakeven) && ((this.entity.breakevenFixedId && !this.entity.breakevenRollingId) || (!this.entity.breakevenFixedId && this.entity.breakevenRollingId)))
            this.listItems = this.getMultiStateProgressBarList("BREAKEVENFixedOrRolling", 4);
        else if ((this.entity.ctype == __WEBPACK_IMPORTED_MODULE_8__stmtwizardbase_component__["b" /* ContractTypes */].Breakeven || this.entity.ctype == __WEBPACK_IMPORTED_MODULE_8__stmtwizardbase_component__["b" /* ContractTypes */].AGBreakeven) && (this.entity.breakevenFixedId && this.entity.breakevenRollingId))
            this.listItems = this.getMultiStateProgressBarList("BREAKEVENFixedAndRolling", 5);
    };
    StmtWizardRoyaltyRateOverrideComponent.prototype.getTemplateStmtId = function () {
        var _this = this;
        this.service.GetData({ WizardTVStmtId: this.entity.wizardTVStmtId }, this.controllerName, "GetTVRoyaltyOverrideTemplateId").subscribe(function (result) {
            if (result.json().message.status && result.json().entity) {
                _this.setEntity();
                _this.entity.statementId = result.json().entity.templateStmtId;
            }
            else {
                _this.showMessage(result.json().message.lastUserMessage);
            }
        }, function (errData) { _this.isLoading = false; });
    };
    StmtWizardRoyaltyRateOverrideComponent.prototype.getFormatTypeList = function () {
        return this.autoService.GetListItemData({ itemData: "HV_FORMAT", itemValue: 1 }, "GetSystemCodeListCommonCode");
    };
    StmtWizardRoyaltyRateOverrideComponent.prototype.getCategoryTypeList = function () {
        return this.autoService.GetListItemData({ itemData: "HV_CATEGORY" }, "GetSystemCodesList");
    };
    StmtWizardRoyaltyRateOverrideComponent.prototype.processRoyaltyOverrideData = function (result) {
        if (result.json().message.status) {
            this.royaltyRateWizardEntity = result.json().entity;
            if (this.royaltyRateWizardEntity.homeVideoFormatCode)
                this.localvariables.selectedFormat = this.getItemData(this.formatTypeData, this.royaltyRateWizardEntity.homeVideoFormatCode);
            else {
                var data = this.formatTypeData.find(function (d) { return d.itemData.toUpperCase() == "UNIVERSAL OLD"; });
                if (data) {
                    this.royaltyRateWizardEntity.homeVideoFormatCode = parseInt(data[0].itemValue);
                    this.localvariables.selectedFormat = data[0].itemData;
                }
                else {
                    this.royaltyRateWizardEntity.homeVideoFormatCode = this.getFirstItemValueFromContainer(this.formatTypeData);
                    this.localvariables.selectedFormat = this.getFirstItemDataFromContainer(this.formatTypeData);
                }
            }
            if (this.royaltyRateWizardEntity.firstTimeLoad == "Y") {
                _a = [20, 20], this.royaltyRateWizardEntity.sellThru = _a[0], this.royaltyRateWizardEntity.rental = _a[1];
            }
            _b = [this.royaltyRateWizardEntity.sellThru, this.royaltyRateWizardEntity.rental], this.localvariables.initialSellPercent = _b[0], this.localvariables.initialRental = _b[1];
        }
        var _a, _b;
    };
    StmtWizardRoyaltyRateOverrideComponent.prototype.getRoyaltyOverride = function () {
        return this.service.GetData(this.entity, this.controllerName, "GetRoyaltyOverride");
    };
    StmtWizardRoyaltyRateOverrideComponent.prototype.updateRoyaltyOverride = function () {
        var _this = this;
        this.royaltyRateWizardEntity.wizardType = this.entity.wizardType;
        this.royaltyRateWizardEntity.wizardId = this.entity.wizardId;
        this.royaltyRateWizardEntity.wizardTVStmtId = this.entity.wizardTVStmtId;
        this.isLoading = true;
        this.service.PostData(this.royaltyRateWizardEntity, this.controllerName, "UpdateRoyaltyOverride").subscribe(function (result) {
            _this.message = result.json();
            _this.isLoading = false;
            if (_this.message.status) {
                _this.showToastrMessage(_this.message.lastUserMessage, '', __WEBPACK_IMPORTED_MODULE_5__common_constants__["b" /* ToasterType */].Success);
                _this.postUpdateRoyaltyWizard();
            }
            else {
                _this.showMessage(_this.message.lastUserMessage, __WEBPACK_IMPORTED_MODULE_5__common_constants__["a" /* UserMessages */].showMessageTitle);
            }
        }, function (error) { _this.isLoading = false; });
    };
    StmtWizardRoyaltyRateOverrideComponent.prototype.fillAutoComplete = function (results) {
        this.formatTypeData = results[0].json();
        this.categoryTypeData = results[1].json();
    };
    StmtWizardRoyaltyRateOverrideComponent.prototype.onCategoryTypeChange = function (value) {
        this.localvariables.selectedHomeVideoCategoryData = this.getItemData(this.categoryTypeData, value);
        this.entity.homeVideoCategoryCode = value;
    };
    StmtWizardRoyaltyRateOverrideComponent.prototype.onFormatTypeChange = function (value) {
        this.localvariables.selectedFormat = this.getItemData(this.formatTypeData, value);
        this.royaltyRateWizardEntity.homeVideoFormatCode = value;
    };
    StmtWizardRoyaltyRateOverrideComponent.prototype.onMultiselect = function (selectedItems) {
        this.mySelection = selectedItems;
    };
    StmtWizardRoyaltyRateOverrideComponent.prototype.postLoadGridData = function () {
        this.mySelection = [];
        var j = 0;
        for (var i = 1; i <= this.GridResult.length; i++) {
            if (this.GridResult[i - 1].defaultIndicator == true) {
                this.mySelection[j] = this.GridResult[i - 1];
                j++;
            }
        }
    };
    StmtWizardRoyaltyRateOverrideComponent.prototype.postonSelectGridRow = function (e) {
        this.processRowSelection(e);
    };
    StmtWizardRoyaltyRateOverrideComponent.prototype.postonDoubleClickGridRow = function (e) {
        this.processRowSelection(e);
    };
    StmtWizardRoyaltyRateOverrideComponent.prototype.processRowSelection = function (e) {
        this.setEntity();
        this.getGridSelectedRecord({ wizardType: this.entity.wizardType, wizardId: this.entity.wizardId, itemCode: e.dataItem.itemCode, wizardTVStmtId: this.entity.wizardTVStmtId });
    };
    StmtWizardRoyaltyRateOverrideComponent.prototype.postSelectedRecord = function () {
        this.setEntity();
        if (this.entity) {
            this.localvariables.selectedHomeVideoCategoryData = this.getItemData(this.categoryTypeData, this.entity.homeVideoCategoryCode);
        }
    };
    StmtWizardRoyaltyRateOverrideComponent.prototype.onClickSelectContractItem = function () {
        this.isOpenSearch = true;
        this.flyoffType = FlyOffEnum.ContractItemSearch;
        this.glIndicator = 0;
    };
    StmtWizardRoyaltyRateOverrideComponent.prototype.onClickSelectGLItem = function () {
        this.isOpenSearch = true;
        this.flyoffType = FlyOffEnum.GLItemSearch;
        this.glIndicator = 1;
    };
    StmtWizardRoyaltyRateOverrideComponent.prototype.closeSearch = function () {
        this.isOpenSearch = false;
    };
    StmtWizardRoyaltyRateOverrideComponent.prototype.onDblClickGLItemRow = function (e) {
        this.setItemCode(e);
        this.flyoffType == FlyOffEnum.ContractItemSearch ? this.entity.contractItemCode = this.localvariables.selectedGLItemCode : this.entity.glItemCode = this.localvariables.selectedGLItemCode;
        this.closeSearch();
    };
    StmtWizardRoyaltyRateOverrideComponent.prototype.onSelGLItemRow = function (e) {
        this.setItemCode(e);
    };
    StmtWizardRoyaltyRateOverrideComponent.prototype.setItemCode = function (e) {
        this.localvariables.selectedGLItemCode = this.flyoffType == FlyOffEnum.ContractItemSearch ? e.dataItem.statementItemCode : e.dataItem.itemCode;
    };
    StmtWizardRoyaltyRateOverrideComponent.prototype.onClickFlyoffOk = function () {
        if (!this.localvariables.selectedGLItemCode) {
            this.showMessage(__WEBPACK_IMPORTED_MODULE_5__common_constants__["a" /* UserMessages */].okselectRecord);
            return;
        }
        this.flyoffType == FlyOffEnum.ContractItemSearch ? this.entity.contractItemCode = this.localvariables.selectedGLItemCode : this.entity.glItemCode = this.localvariables.selectedGLItemCode;
        this.localvariables.selectedGLItemCode = null;
        this.closeSearch();
    };
    StmtWizardRoyaltyRateOverrideComponent.prototype.onClickAdd = function () {
        this.onClickAddRecord();
    };
    StmtWizardRoyaltyRateOverrideComponent.prototype.postclickAddRecord = function () {
        this.entity.contractItemCode = this.entity.glItemCode = this.localvariables.selectedHomeVideoCategoryData = null;
    };
    StmtWizardRoyaltyRateOverrideComponent.prototype.onClickUpdate = function () {
        if (this.mySelection.length == 0)
            this.showMessage(__WEBPACK_IMPORTED_MODULE_5__common_constants__["a" /* UserMessages */].SelectRowFromGrid, __WEBPACK_IMPORTED_MODULE_5__common_constants__["a" /* UserMessages */].showMessageTitle);
        else if (this.mySelection.length == 1) {
            this.selectedRow = {};
            this.selectedRow.dataItem = this.mySelection[0];
            this.onClickUpdateRecord();
            this.getGridSelectedRecord({ wizardType: this.entity.wizardType, wizardId: this.entity.wizardId, itemCode: this.selectedRow.dataItem.itemCode, wizardTVStmtId: this.entity.wizardTVStmtId });
        }
        else
            this.showMessage("Please select only one record to Edit");
    };
    StmtWizardRoyaltyRateOverrideComponent.prototype.onClickDelete = function () {
        if (this.mySelection.length == 0)
            this.showMessage(__WEBPACK_IMPORTED_MODULE_5__common_constants__["a" /* UserMessages */].SelectRowFromGrid, __WEBPACK_IMPORTED_MODULE_5__common_constants__["a" /* UserMessages */].showMessageTitle);
        else if (this.mySelection.length == 1) {
            this.selectedRow = {};
            this.selectedRow.dataItem = this.mySelection[0];
            this.onClickDeleteRecord();
            this.getGridSelectedRecord({ wizardType: this.entity.wizardType, wizardId: this.entity.wizardId, itemCode: this.selectedRow.dataItem.itemCode, wizardTVStmtId: this.entity.wizardTVStmtId });
        }
        else
            this.showMessage("Please select only one record to Delete");
    };
    StmtWizardRoyaltyRateOverrideComponent.prototype.postonDeleteGridRow = function () {
        this.setEntity();
        this.getGridData(this.entity);
    };
    StmtWizardRoyaltyRateOverrideComponent.prototype.onClickSave = function () {
        if (this.checkValidForm()) {
            this.setEntity();
            this.onClickSaveRecord(this.entity);
        }
    };
    StmtWizardRoyaltyRateOverrideComponent.prototype.postInsertUpdateGrid = function () {
        this.setEntity();
        this.getGridData(this.entity);
    };
    StmtWizardRoyaltyRateOverrideComponent.prototype.onClickBack = function () {
        this.getStmtWizardLocalStorage();
        this.setEntity();
        var localStorageValues = JSON.parse(localStorage.getItem("setupContractStmtWizard"));
        if (this.entity.wizardType == "TV" || this.entity.ctype == __WEBPACK_IMPORTED_MODULE_8__stmtwizardbase_component__["b" /* ContractTypes */].Gross) {
            this.onBackClick('/participation/setup-contract-gross-stmt-terms', this.globalSettings, this.zone);
        }
        else if (this.entity.ctype == __WEBPACK_IMPORTED_MODULE_8__stmtwizardbase_component__["b" /* ContractTypes */].Net) {
            this.onBackClick('/participation/setup-contract-net-stmt-terms', this.globalSettings, this.zone);
        }
        else if (this.entity.ctype == __WEBPACK_IMPORTED_MODULE_8__stmtwizardbase_component__["b" /* ContractTypes */].Breakeven || this.entity.ctype == __WEBPACK_IMPORTED_MODULE_8__stmtwizardbase_component__["b" /* ContractTypes */].AGBreakeven) {
            if (this.entity.breakevenRollingId) {
                localStorage.setItem("setupContractStmtWizard", JSON.stringify({ "contractId": localStorageValues.contractId, "ctype": localStorageValues.ctype, "wizardId": localStorageValues.wizardId, "breakevenFixedId": localStorageValues.breakevenFixedId, "breakevenRollingId": localStorageValues.breakevenRollingId, "grossTemplateId": localStorageValues.grossTemplateId, "netTemplateId": localStorageValues.netTemplateId, "load": "R" }));
                this.onBackClick('/participation/setup-contract-net-stmt-terms/loadR', this.globalSettings, this.zone);
            }
            else {
                localStorage.setItem("setupContractStmtWizard", JSON.stringify({ "contractId": localStorageValues.contractId, "ctype": localStorageValues.ctype, "wizardId": localStorageValues.wizardId, "breakevenFixedId": localStorageValues.breakevenFixedId, "breakevenRollingId": localStorageValues.breakevenRollingId, "grossTemplateId": localStorageValues.grossTemplateId, "netTemplateId": localStorageValues.netTemplateId, "load": "F" }));
                this.onBackClick('/participation/setup-contract-net-stmt-terms/loadF', this.globalSettings, this.zone);
            }
        }
    };
    StmtWizardRoyaltyRateOverrideComponent.prototype.onClickNext = function () {
        var _this = this;
        if (this.royaltyRateWizardEntity.rental && !this.numberRangeValidation(this.royaltyRateWizardEntity.rental, 0, 100, "Home Video - Rental"))
            return false;
        if (this.royaltyRateWizardEntity.sellThru && !this.numberRangeValidation(this.royaltyRateWizardEntity.sellThru, 0, 100, "Home Video - Sell Thru"))
            return false;
        this.setRentalSellChanged();
        if (this.mySelection && this.mySelection.length > 0) {
            this.royaltyRateWizardEntity.itemStr = "";
            this.royaltyRateWizardEntity.homeVideoCategoryStr = "";
            this.mySelection.forEach(function (value, index) {
                var detail = value;
                if (index < _this.mySelection.length - 1) {
                    _this.royaltyRateWizardEntity.itemStr += detail.itemCode + "~";
                    _this.royaltyRateWizardEntity.homeVideoCategoryStr += detail.homeVideoCategoryCode + "~";
                }
                else {
                    _this.royaltyRateWizardEntity.itemStr += detail.itemCode;
                    _this.royaltyRateWizardEntity.homeVideoCategoryStr += detail.homeVideoCategoryCode;
                }
            });
        }
        this.setEntity();
        this.updateRoyaltyOverride();
    };
    StmtWizardRoyaltyRateOverrideComponent.prototype.setRentalSellChanged = function () {
        if (this.royaltyRateWizardEntity.firstTimeLoad == "Y")
            this.royaltyRateWizardEntity.sellPercentChanged = "Y";
        else if (this.localvariables.initialSellPercent != this.royaltyRateWizardEntity.sellThru)
            this.royaltyRateWizardEntity.sellPercentChanged = "Y";
        else
            this.royaltyRateWizardEntity.sellPercentChanged = "N";
        if (this.royaltyRateWizardEntity.firstTimeLoad == "Y")
            this.royaltyRateWizardEntity.rentPercentChanged = "Y";
        else if (this.localvariables.initialRental != this.royaltyRateWizardEntity.rental)
            this.royaltyRateWizardEntity.rentPercentChanged = "Y";
        else
            this.royaltyRateWizardEntity.rentPercentChanged = "N";
    };
    StmtWizardRoyaltyRateOverrideComponent.prototype.postUpdateRoyaltyWizard = function () {
        this.setEntity();
        if (this.entity.wizardType == "TV") {
            this.onNextClick('/participation/setup-contract-break-part-share', this.globalSettings, this.zone);
        }
        if (this.entity.ctype == __WEBPACK_IMPORTED_MODULE_8__stmtwizardbase_component__["b" /* ContractTypes */].Gross || this.entity.ctype == __WEBPACK_IMPORTED_MODULE_8__stmtwizardbase_component__["b" /* ContractTypes */].Net) {
            this.onNextClick('/participation/setup-contract-break-part-share', this.globalSettings, this.zone);
        }
        else if (this.entity.ctype == __WEBPACK_IMPORTED_MODULE_8__stmtwizardbase_component__["b" /* ContractTypes */].Breakeven || this.entity.ctype == __WEBPACK_IMPORTED_MODULE_8__stmtwizardbase_component__["b" /* ContractTypes */].AGBreakeven) {
            this.onNextClick('/participation/setup-contract-breakeven', this.globalSettings, this.zone);
        }
    };
    StmtWizardRoyaltyRateOverrideComponent.prototype.onClickCancel = function () {
        this.onCancelClick(this.entity.wizardId, this.entity.contractId, this.globalSettings, this.zone);
    };
    StmtWizardRoyaltyRateOverrideComponent.prototype.checkValidForm = function () {
        var _this = this;
        if (this.entity.contractItemCode && this.entity.glItemCode) {
            this.showMessage("Cannot select both Contract and G/L Item").subscribe(function (result) {
                _this.setFocusAfterValidation("glItemCode", "HTML");
            });
            return false;
        }
        return true;
    };
    StmtWizardRoyaltyRateOverrideComponent.prototype.postClearFlyOffSearch = function (source) {
        this.localvariables.selectedGLItemCode = null;
        switch (source) {
            case "contractitem":
                this.entity.contractItemCode = null;
                break;
            case "glitem":
                this.entity.glItemCode = null;
                break;
            default: break;
        }
    };
    StmtWizardRoyaltyRateOverrideComponent.prototype.closeChild = function () {
        this.close();
        if (this.selectedRow)
            this.onSelectGridRow(this.selectedRow);
    };
    return StmtWizardRoyaltyRateOverrideComponent;
}(__WEBPACK_IMPORTED_MODULE_8__stmtwizardbase_component__["a" /* StatementWizardBase */]));
StmtWizardRoyaltyRateOverrideComponent = __decorate([
    __webpack_require__.i(__WEBPACK_IMPORTED_MODULE_0__angular_component__["k" /* Component */])({
        selector: 'stmtwizardroyaltyrateoverride',
        template: __webpack_require__(2269),
        host: { '(window:resize)': 'onWindowResize($event)' }
    }),
    __metadata("design:paramtypes", [typeof (_a = typeof __WEBPACK_IMPORTED_MODULE_0__angular_component__["l" /* Router */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_0__angular_component__["l" /* Router */]) === "function" && _a || Object, typeof (_b = typeof __WEBPACK_IMPORTED_MODULE_6__providers_AutocompleteService__["a" /* AutocompleteService */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_6__providers_AutocompleteService__["a" /* AutocompleteService */]) === "function" && _b || Object, typeof (_c = typeof __WEBPACK_IMPORTED_MODULE_1__providers_providers_component__["a" /* AuthenticationService */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_1__providers_providers_component__["a" /* AuthenticationService */]) === "function" && _c || Object, typeof (_d = typeof __WEBPACK_IMPORTED_MODULE_2__kendo_component__["j" /* DialogService */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_2__kendo_component__["j" /* DialogService */]) === "function" && _d || Object, typeof (_e = typeof __WEBPACK_IMPORTED_MODULE_4_ng2_toastr_ng2_toastr__["ToastsManager"] !== "undefined" && __WEBPACK_IMPORTED_MODULE_4_ng2_toastr_ng2_toastr__["ToastsManager"]) === "function" && _e || Object, typeof (_f = typeof __WEBPACK_IMPORTED_MODULE_0__angular_component__["m" /* ViewContainerRef */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_0__angular_component__["m" /* ViewContainerRef */]) === "function" && _f || Object, typeof (_g = typeof __WEBPACK_IMPORTED_MODULE_4_ng2_toastr_ng2_toastr__["ToastOptions"] !== "undefined" && __WEBPACK_IMPORTED_MODULE_4_ng2_toastr_ng2_toastr__["ToastOptions"]) === "function" && _g || Object, typeof (_h = typeof __WEBPACK_IMPORTED_MODULE_3__config_global_settings__["a" /* GlobalSettings */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_3__config_global_settings__["a" /* GlobalSettings */]) === "function" && _h || Object, typeof (_j = typeof __WEBPACK_IMPORTED_MODULE_1__providers_providers_component__["b" /* ParisDBService */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_1__providers_providers_component__["b" /* ParisDBService */]) === "function" && _j || Object, typeof (_k = typeof __WEBPACK_IMPORTED_MODULE_0__angular_component__["o" /* NgZone */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_0__angular_component__["o" /* NgZone */]) === "function" && _k || Object])
], StmtWizardRoyaltyRateOverrideComponent);

var Entity = (function () {
    function Entity() {
        this.royaltyRateWizardEntity = new RoyaltyRateWizardEntity();
    }
    return Entity;
}());
var RoyaltyRateWizardEntity = (function () {
    function RoyaltyRateWizardEntity() {
    }
    return RoyaltyRateWizardEntity;
}());
var LocalVariables = (function () {
    function LocalVariables() {
    }
    return LocalVariables;
}());
var FlyOffEnum;
(function (FlyOffEnum) {
    FlyOffEnum[FlyOffEnum["ContractItemSearch"] = 1] = "ContractItemSearch";
    FlyOffEnum[FlyOffEnum["GLItemSearch"] = 2] = "GLItemSearch";
})(FlyOffEnum || (FlyOffEnum = {}));
var _a, _b, _c, _d, _e, _f, _g, _h, _j, _k;


/***/ }),

/***/ 1909:
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
Object.defineProperty(__webpack_exports__, "__esModule", { value: true });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "StmtWizardRoyaltyRateOverrideModule", function() { return StmtWizardRoyaltyRateOverrideModule; });
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_0__angular_component__ = __webpack_require__(49);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_1__common_participationcommon_module__ = __webpack_require__(1709);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_2__kendo_component__ = __webpack_require__(66);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_3__common_pariscommon_Module__ = __webpack_require__(422);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_4__directives_parisdirective_module__ = __webpack_require__(423);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_5__common_loader_module__ = __webpack_require__(253);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_6__flyoffsearch_flyoffsearch_module__ = __webpack_require__(820);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_7__stmtwizardroyaltyrateoverride_component__ = __webpack_require__(1908);
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};








var StmtWizardRoyaltyRateOverrideModule = (function () {
    function StmtWizardRoyaltyRateOverrideModule() {
    }
    return StmtWizardRoyaltyRateOverrideModule;
}());
StmtWizardRoyaltyRateOverrideModule = __decorate([
    __webpack_require__.i(__WEBPACK_IMPORTED_MODULE_0__angular_component__["a" /* NgModule */])({
        declarations: [__WEBPACK_IMPORTED_MODULE_7__stmtwizardroyaltyrateoverride_component__["a" /* StmtWizardRoyaltyRateOverrideComponent */]],
        imports: [__WEBPACK_IMPORTED_MODULE_0__angular_component__["b" /* FormsModule */], __WEBPACK_IMPORTED_MODULE_0__angular_component__["c" /* CommonModule */], __WEBPACK_IMPORTED_MODULE_0__angular_component__["d" /* AngularSplitModule */], __WEBPACK_IMPORTED_MODULE_0__angular_component__["e" /* AngularDraggableModule */],
            __WEBPACK_IMPORTED_MODULE_2__kendo_component__["a" /* InputsModule */], __WEBPACK_IMPORTED_MODULE_2__kendo_component__["b" /* ButtonsModule */], __WEBPACK_IMPORTED_MODULE_2__kendo_component__["d" /* DatePickerModule */], __WEBPACK_IMPORTED_MODULE_2__kendo_component__["c" /* DialogModule */], __WEBPACK_IMPORTED_MODULE_2__kendo_component__["e" /* ExcelModule */], __WEBPACK_IMPORTED_MODULE_2__kendo_component__["f" /* GridModule */], __WEBPACK_IMPORTED_MODULE_2__kendo_component__["g" /* AutoCompleteModule */], __WEBPACK_IMPORTED_MODULE_2__kendo_component__["h" /* PDFExportModule */],
            __WEBPACK_IMPORTED_MODULE_6__flyoffsearch_flyoffsearch_module__["a" /* FlyoffSearchModule */], __WEBPACK_IMPORTED_MODULE_3__common_pariscommon_Module__["a" /* ParisCommonModule */], __WEBPACK_IMPORTED_MODULE_4__directives_parisdirective_module__["a" /* ParisDirectiveModule */], __WEBPACK_IMPORTED_MODULE_5__common_loader_module__["a" /* LoaderModule */], __WEBPACK_IMPORTED_MODULE_1__common_participationcommon_module__["a" /* ParticipationCommonModule */], __WEBPACK_IMPORTED_MODULE_0__angular_component__["f" /* RouterModule */].forChild([{ path: '', component: __WEBPACK_IMPORTED_MODULE_7__stmtwizardroyaltyrateoverride_component__["a" /* StmtWizardRoyaltyRateOverrideComponent */] }])],
        exports: [__WEBPACK_IMPORTED_MODULE_7__stmtwizardroyaltyrateoverride_component__["a" /* StmtWizardRoyaltyRateOverrideComponent */]]
    })
], StmtWizardRoyaltyRateOverrideModule);



/***/ }),

/***/ 2269:
/***/ (function(module, exports) {

module.exports = "<contract-search [isSearchRequired]=\"'false'\" (getNaturalSourceHeight)=\"getNaturalSourceHeight($event)\"></contract-search>\r\n<div class=\"split-example\" [style.height.px]=\"splitHeight\">\r\n    <split direction=\"vertical\" [gutterSize]=\"spliterSepratorSize\">\r\n        <split-area [size]=\"panSize\" #spliAreaHeight>\r\n            <div class=\"kendo-panel kendo-panel-default\" [class.disable-uppanel]=\"togglePanel.showPanelUpdate\">\r\n                <div class=\"kendo-panel-heading\" data-panel=\"data-panel\">\r\n                    <div class=\"row\">\r\n                        <div class=\"col-xs-4\"><b>Home Video Royalty Overrides</b></div>\r\n                        <div class=\"col-xs-4\">\r\n                            <multistate-progressbar [listItems]=\"listItems\"> </multistate-progressbar>\r\n                        </div>\r\n                    </div>\r\n                    <buttonpanel (onClickAdd)=\"onClickAdd()\" (onClickUpdate)=\"onClickUpdate()\" (onClickDelete)=\"onClickDelete()\" [PanelAccess]=\"buttonPanelAccess\"></buttonpanel>\r\n                </div>\r\n                <div class=\"kendo-panel-body view-panel\">\r\n                    <section class=\"top-result-ctrl\" #topResultCtrl>\r\n                        <div class=\"inline-control form-group\">\r\n                            <div class=\"inline-group\"><button (click)=\"onClickCancel()\" kendoButton class=\"k-button\">Cancel</button></div>\r\n                            <div class=\"inline-group\"><button (click)=\"onClickBack()\" kendoButton [primary]=\"true\" class=\"k-button\">Back</button></div>\r\n                            <div class=\"inline-group\"><button (click)=\"onClickNext()\" [disabled]=\"!localvariables.selectedFormat\" kendoButton [primary]=\"true\" class=\"k-button\">Next</button></div>\r\n                            <div class=\"inline-group vertical-divider\" *ngIf=\"entity.wizardType == 'TV'\">\r\n                                <i class=\"k-icon k-i-more-vertical\"></i>\r\n                                <i class=\"k-icon k-i-more-vertical\"></i>\r\n                            </div>\r\n                            <div class=\"inline-group col-xs-12 col-sm-6 col-md-2 col-lg-3 float-none row\" *ngIf=\"entity.wizardType == 'TV'\">\r\n                                <div class=\"form-group resetMarg\">\r\n                                    <div class=\"mask-text\">\r\n                                        <autocompletelist [(AutodataSource)]=\"obligationTypeData\" (onValueChange)=\"onObligationChange($event)\" [selectedValue]=\"entity.selectedObligation\" [istoggle]=\"'true'\" class=\"cust-widget\" required></autocompletelist>\r\n                                        <label class=\"control-label\"> Obligation <span class=\"k-required\">*</span></label>\r\n                                        <i class=\"bar\"></i>\r\n                                    </div>\r\n                                </div>\r\n                            </div>\r\n                        </div>\r\n                        <h5 class=\"h5\"> <span> Home Video Royalty Overrides </span></h5>\r\n                        <div class=\"row\">\r\n                            <div class=\"col-xs-12 col-sm-4 col-md-2 col-lg-3\">\r\n                                <div class=\"form-group\">\r\n                                    <div class=\"mask-text\">\r\n                                        <autocompletelist [(AutodataSource)]=\"formatTypeData\" (onValueChange)=\"onFormatTypeChange($event)\" [selectedValue]=\"localvariables.selectedFormat\" [istoggle]=\"'true'\" class=\"cust-widget\" required></autocompletelist>\r\n                                        <label class=\"control-label\"> Format <span class=\"k-required\">*</span></label>\r\n                                        <i class=\"bar\"></i>\r\n                                    </div>\r\n                                </div>\r\n                            </div>\r\n                            <div class=\"col-xs-12 col-sm-4 col-md-2 col-lg-3\">\r\n                                <div class=\"form-group\">\r\n                                    <div class=\"mask-text cust-widget cust-text-focus\">\r\n                                        <kendo-numerictextbox name=\"sellThru\" [format]=\"'n4'\" [min]=\"0\" [max]=\"100\" [autoCorrect]=\"true\" [value]=\"royaltyRateWizardEntity.sellThru\" [(ngModel)]=\"royaltyRateWizardEntity.sellThru\" inputfocus>\r\n                                        </kendo-numerictextbox>\r\n                                        <label class=\"control-label\" for=\"statementDesc\"> Sell Thru Percent </label>\r\n                                        <i class=\"bar\"></i>\r\n                                    </div>\r\n                                </div>\r\n                            </div>\r\n                            <div class=\"col-xs-12 col-sm-4 col-md-2 col-lg-3\">\r\n                                <div class=\"form-group\">\r\n                                    <div class=\"mask-text cust-widget cust-text-focus\">\r\n                                        <kendo-numerictextbox name=\"rental\" [format]=\"'n4'\" [min]=\"0\" [max]=\"100\" [autoCorrect]=\"true\" [value]=\"royaltyRateWizardEntity.rental\" [(ngModel)]=\"royaltyRateWizardEntity.rental\" inputfocus>\r\n                                        </kendo-numerictextbox>\r\n                                        <label class=\"control-label\" for=\"rental\"> Rental Percent </label>\r\n                                        <i class=\"bar\"></i>\r\n                                    </div>\r\n                                </div>\r\n                            </div>\r\n                            <div class=\"col-xs-12 col-md-6  col-lg-3\">\r\n                                <div class=\"form-group  control-inline-row\">\r\n                                    <label class=\"control control-radio radio-inline\">\r\n                                        Deduct Reserve\r\n                                        <input type=\"radio\" [(ngModel)]=\"royaltyRateWizardEntity.deductReservesInd\" [value]=\"true\" name=\"deductReservesInd\">\r\n                                        <div class=\"control-indicator\"></div>\r\n                                    </label>\r\n                                    <label class=\"control control-radio radio-inline\">\r\n                                        Do not Deduct Reserve\r\n                                        <input type=\"radio\" [(ngModel)]=\"royaltyRateWizardEntity.deductReservesInd\" [value]=\"false\" name=\"deductReservesInd\">\r\n                                        <div class=\"control-indicator\"></div>\r\n                                    </label>\r\n                                </div>\r\n                            </div>\r\n                        </div>\r\n                        <h5 class=\"h5\"> <span> Select Home Video Royalty Items </span></h5>\r\n                    </section>\r\n                    <div class=\"clearfix\"></div>\r\n                    <div class=\"row\">\r\n                        <div class=\"col-xs-12\">\r\n                            <gridviewcomplex *ngIf=\"gridData\" [data]=\"gridData\" [config]=\"config\" [columns]=\"GridModel\" [state]=\"state\" [selectAll]=\"'true'\" [(mySelection)]=\"mySelection\" (onSelectrow)=\"onSelectGridRow($event)\" (ondblClickrow)=\"onDoubleClickGridRow($event)\" (onMultiSelect)=\"onMultiselect($event)\" (resetFilter)=\"resetFilter()\" (dataStateChange)=\"dataStateChange($event)\"></gridviewcomplex>\r\n                        </div>\r\n                    </div>\r\n                </div>\r\n            </div>\r\n        </split-area>\r\n        <split-area [size]=\"100-panSize\">\r\n            <div class=\"kendo-panel  kendo-panel-default\" *ngIf=\"togglePanel.showPanelUpdate || togglePanel.showPanelDetail\">\r\n                <div class=\"kendo-panel-heading\" data-panel=\"data-panel\">\r\n                    <b> Select Home Video Royalty Items</b>\r\n                    <span data-tooltip-left=\"Return\" class=\"pull-right p-btn-return \" (click)=\"onReturn();\">\r\n                        <i class=\"glyphicon glyphicon-share-alt\"> </i>\r\n                    </span>\r\n                    <span *ngIf=\"togglePanel.showPanelUpdate\" class=\" pull-right mode-label\"> <small> Mode : </small>  <span class=\"label label-info\">{{mode}}</span> &nbsp;</span>\r\n                </div>\r\n                <div class=\"kendo-panel-body\">\r\n                    <div class=\"row\">\r\n                        <div class=\"col-sm-12 view-panel\">\r\n                            <div class=\"fix-panel\" [hidden]=\"togglePanel.showPanelUpdate\">\r\n                                <div class=\"row\">\r\n                                    <div class=\"col-sm-12 view-panel\">\r\n                                        <div class=\"row\">\r\n                                            <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                                                <strong class=\"vp-title\">Statement Item:</strong>\r\n                                                <p class=\"vp-value\">{{entity?.contractItemCode}}</p>\r\n                                            </div>\r\n                                            <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                                                <strong class=\"vp-title\">GL Item:</strong>\r\n                                                <p class=\"vp-value\">{{entity?.glItemCode}}</p>\r\n                                            </div>\r\n                                            <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                                                <strong class=\"vp-title\">Assign To Category:</strong>\r\n                                                <p class=\"vp-value\">{{localvariables?.selectedHomeVideoCategoryData}}</p>\r\n                                            </div>\r\n\r\n                                        </div>\r\n                                    </div>\r\n                                </div>\r\n                            </div>\r\n                            <div class=\"ad-ed-panel\" [hidden]=\"!togglePanel.showPanelUpdate\">\r\n                                <form>\r\n                                    <div class=\"form-group\">\r\n                                        <h5 class=\"h5\"><span>Home Video Item Selection</span></h5>\r\n                                    </div>\r\n                                    <div class=\"row\">\r\n                                        <div class=\"col-xs-12 col-sm-12 col-md-6 or-operator-wrap\">\r\n                                            <div class=\"row\">\r\n                                                <div class=\"col-xs-12 col-sm-6\">\r\n                                                    <div class=\"form-group\">\r\n                                                        <div class=\"mask-text  data-clear-button\">\r\n                                                            <input type=\"text\" name=\"contractItemCode\" inputfocus [(ngModel)]=\"entity.contractItemCode\" readonly />\r\n                                                            <label class=\"control-label\">Statement Item</label>\r\n                                                            <span *ngIf=\"this.entity.Flag == this.ActionFlags.Add\" class=\"k-icon k-clear-value k-i-close\" title=\"clear\" (click)=\"clearFlyOffSearch($event,'contractitem')\"></span>\r\n                                                            <span *ngIf=\"this.entity.Flag == this.ActionFlags.Add\" class=\"cust-side-btn\" (click)=\"onClickSelectContractItem()\" title=\"Flyoff Search\">\r\n                                                                <span class=\"k-icon k-i-find-and-replace\"></span>\r\n                                                            </span>\r\n                                                            <i class=\"bar\"></i>\r\n                                                        </div>\r\n                                                    </div>\r\n                                                    <span class=\"or-operator\">\r\n                                                        <strong> OR </strong>\r\n                                                    </span>\r\n                                                </div>\r\n                                                <div class=\"col-xs-12 col-sm-6\">\r\n                                                    <div class=\"form-group\">\r\n                                                        <div class=\"mask-text data-clear-button\">\r\n                                                            <input type=\"text\" name=\"glItemCode\" inputfocus [(ngModel)]=\"entity.glItemCode\" readonly />\r\n                                                            <label class=\"control-label\">GL Item</label>\r\n                                                            <span *ngIf=\"this.entity.Flag == this.ActionFlags.Add\" class=\"k-icon k-clear-value k-i-close\" title=\"clear\" (click)=\"clearFlyOffSearch($event,'glitem')\"></span>\r\n                                                            <span *ngIf=\"this.entity.Flag == this.ActionFlags.Add\" class=\"cust-side-btn \" (click)=\"onClickSelectGLItem()\" title=\"Flyoff Search\">\r\n                                                                <span class=\"k-icon k-i-find-and-replace\"></span>\r\n                                                            </span>\r\n                                                            <i class=\"bar\"></i>\r\n                                                        </div>\r\n                                                    </div>\r\n                                                </div>\r\n                                            </div>\r\n                                        </div>\r\n                                        <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                                            <div class=\"form-group\">\r\n                                                <div class=\"mask-text\">\r\n                                                    <autocompletelist [(AutodataSource)]=\"categoryTypeData\" (onValueChange)=\"onCategoryTypeChange($event)\" [selectedValue]=\"localvariables.selectedHomeVideoCategoryData\" [istoggle]=\"'true'\" class=\"cust-widget\" required></autocompletelist>\r\n                                                    <label class=\"control-label\"> Assign to Category  <span class=\"k-required\">*</span></label>\r\n                                                    <i class=\"bar\"></i>\r\n                                                </div>\r\n                                            </div>\r\n                                        </div>\r\n                                    </div>\r\n\r\n                                </form>\r\n                            </div>\r\n                        </div>\r\n                    </div>\r\n                </div>\r\n                <div class=\"kendo-panel-footer text-right\" [hidden]=\"!togglePanel.showPanelUpdate\">\r\n                    <savecancelbuttonpanel [disableSaveButton]=\"!entity.homeVideoCategoryCode || (!entity.contractItemCode && !entity.glItemCode) || disableSaveButton\" (onSaveClick)=\"onClickSave()\" (onCancelClick)=\"closeChild()\"></savecancelbuttonpanel>\r\n                </div>\r\n            </div>\r\n        </split-area>\r\n    </split>\r\n</div>\r\n<kendo-dialog title=\"Select Item\" *ngIf=\"isOpenSearch\" (close)=\"closeSearch()\" class=\"cust-kendo-dialog edit-dialog lg-dialog\" [ngDraggable]=\"draggable\" [handle]=\"myHandle\">\r\n    <div class=\"dlg-draggable \" #myHandle>\r\n    </div>\r\n    <glitemcodesearch [GLIndicator]=\"glIndicator\" [statementId]=\"glIndicator==1?null:entity.statementId\" [GLSearchModuleType]=\"glIndicator==1?1:2\" (onselGLItemRow)=\"onSelGLItemRow($event)\" (ondblClickGLItemRow)=\"onDblClickGLItemRow($event)\"></glitemcodesearch>\r\n    <div class=\"cust-kendo-dialog-buttons\">\r\n        <div class=\"text-right\">\r\n            <button class=\"k-button k-primary\" (click)=\"onClickFlyoffOk()\">OK</button>\r\n            <button class=\"k-button\" (click)=\"closeSearch()\">Cancel</button>\r\n        </div>\r\n    </div>\r\n</kendo-dialog>\r\n<loader *ngIf=\"isLoading\"></loader>";

/***/ })

});
//# sourceMappingURL=24-chunk.750739e551e5090c1a0d.js.map