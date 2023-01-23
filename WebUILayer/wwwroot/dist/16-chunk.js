webpackJsonp([16],{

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

/***/ 1888:
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "a", function() { return StmtWizardPartShareComponent; });
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_0__angular_component__ = __webpack_require__(46);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_1__providers_providers_component__ = __webpack_require__(9);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_2__kendo_component__ = __webpack_require__(69);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_3__config_global_settings__ = __webpack_require__(25);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_4_ng2_toastr_ng2_toastr__ = __webpack_require__(12);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_4_ng2_toastr_ng2_toastr___default = __webpack_require__.n(__WEBPACK_IMPORTED_MODULE_4_ng2_toastr_ng2_toastr__);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_5__common_constants__ = __webpack_require__(14);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_6_rxjs_observable_forkJoin__ = __webpack_require__(97);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_6_rxjs_observable_forkJoin___default = __webpack_require__.n(__WEBPACK_IMPORTED_MODULE_6_rxjs_observable_forkJoin__);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_7__stmtwizardbase_component__ = __webpack_require__(1756);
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








var StmtWizardPartShareComponent = (function (_super) {
    __extends(StmtWizardPartShareComponent, _super);
    function StmtWizardPartShareComponent(_router, aservice, _message, vcr, globalSettings, service, autoservice, zone, toastr, toastrOptions) {
        var _this = _super.call(this, _router, aservice, _message, toastr, vcr, toastrOptions, service, zone) || this;
        _this._router = _router;
        _this.aservice = aservice;
        _this._message = _message;
        _this.vcr = vcr;
        _this.globalSettings = globalSettings;
        _this.service = service;
        _this.autoservice = autoservice;
        _this.zone = zone;
        _this.toastr = toastr;
        _this.toastrOptions = toastrOptions;
        _this.customGridState = { skip: _this.state.skip, take: _this.state.take };
        _this.highlightedRowsCustom = [];
        _this.isOpenSearch = false;
        _this.amtFieldsIds = [0, 3];
        _this.customAmtFieldsIds = [1, 4, 5, 8];
        _this.GridModel = [{ field: 'participantAmount', title: 'Participant Amount', width: 150, filterable: true, alignment: 'text-right', format: "#,0.00;(#,0.00)", filter: 'numeric' },
            { field: 'paidEveryAmount', title: 'Paid Every', width: 150, filterable: true, alignment: 'text-right', format: '{0:n2}', filter: 'numeric' },
            { field: 'item', title: 'Item', width: 100, filterable: true, },
            { field: 'overAmount', title: 'Over Amount', width: 150, filterable: true, alignment: 'text-right', format: "#,0.00;(#,0.00)", filter: 'numeric' },
            { field: 'breakevenStmtId', title: 'Breakeven Event', width: 150, filterable: true, }];
        _this.CustomGridModel = [{ field: 'participantSharePercent', title: 'Part Share Pct', width: 150, filterable: true, alignment: 'text-right', format: '{0:n5}', filter: 'numeric' },
            { field: 'fromGrossProceedsAmount', title: 'From Gross Proceeds Amount', width: 150, filterable: true, alignment: 'text-right', format: "#,0.00;(#,0.00)", filter: 'numeric' },
            { field: 'statementDesc', title: 'From Gross Proceeds at Breakeven', width: 150, filterable: true, },
            { field: 'fromActionCode', title: '+ or *', width: 50, filterable: true, },
            { field: 'fromPlusAmout', title: 'Amount', width: 50, filterable: true, alignment: 'text-right', format: "#,0.00;(#,0.00)", filter: 'numeric' },
            { field: 'toGrossProceedsAmount', title: 'To Gross Proceeds Amount', width: 100, filterable: true, alignment: 'text-right', format: "#,0.00;(#,0.00)", filter: 'numeric' },
            { field: 'statementDesc1', title: 'To Gross Proceeds at Breakeven', width: 100, filterable: true, },
            { field: 'toActionCode', title: '+ or *', width: 80, filterable: true, },
            { field: 'toPlusAmount', title: 'Amount', width: 80, filterable: true, alignment: 'text-right', format: "#,0.00;(#,0.00)", filter: 'numeric' },
            { field: 'lineNumber', title: 'Line Number', width: 100, filterable: true, },
            { field: 'labelLine1', title: 'Participant share Label', width: 150, filterable: true, }];
        _this.entity = new Entity();
        _this.localVariables = new LocalVariables();
        _this.customGridConfig = _this.cloneGridConfig();
        return _this;
    }
    StmtWizardPartShareComponent.prototype.ngOnInit = function () {
        this.setWindowAccessId(this.globalSettings);
        this.SetSpliterHeight(window.innerHeight);
        this.getStmtWizardLocalStorage();
        this.setEntity();
        if (this.entity.wizardType == "TV") {
            this.getTVWizardId();
        }
        else
            this.getGridData(null);
        this.fillAutocomplete();
        this.getCaption();
        this.setMultiProgressBar();
    };
    StmtWizardPartShareComponent.prototype.ngDoCheck = function () {
        this.SetSpliterHeight(window.innerHeight - this.naturalSrce);
        this.windowCurrentHeight = window.innerHeight;
        this.config.height = this.setGridViewHeight(135) / 2;
        this.customGridConfig.height = this.setGridViewHeight(135) / 2;
    };
    StmtWizardPartShareComponent.prototype.ngOnDestroy = function () {
        this.globalSettings.isSearchReset = false;
    };
    StmtWizardPartShareComponent.prototype.getNaturalSourceHeight = function (e) {
        this.naturalSrce = e;
    };
    StmtWizardPartShareComponent.prototype.postWizardTVStmt = function () {
        this.setEntity();
        this.getGridData(null);
    };
    StmtWizardPartShareComponent.prototype.setMultiProgressBar = function () {
        if (this.entity.wizardType == "TV")
            this.listItems = this.getMultiStateProgressBarList("TV", 5);
        else if (this.entity.ctype == __WEBPACK_IMPORTED_MODULE_7__stmtwizardbase_component__["b" /* ContractTypes */].Gross)
            this.listItems = this.getMultiStateProgressBarList(__WEBPACK_IMPORTED_MODULE_7__stmtwizardbase_component__["b" /* ContractTypes */].Gross, 4);
        else if (this.entity.ctype == __WEBPACK_IMPORTED_MODULE_7__stmtwizardbase_component__["b" /* ContractTypes */].Net)
            this.listItems = this.getMultiStateProgressBarList(__WEBPACK_IMPORTED_MODULE_7__stmtwizardbase_component__["b" /* ContractTypes */].Net, 4);
        else if ((this.entity.ctype == __WEBPACK_IMPORTED_MODULE_7__stmtwizardbase_component__["b" /* ContractTypes */].Breakeven || this.entity.ctype == __WEBPACK_IMPORTED_MODULE_7__stmtwizardbase_component__["b" /* ContractTypes */].AGBreakeven) && ((this.entity.breakevenFixedId && !this.entity.breakevenRollingId) || (!this.entity.breakevenFixedId && this.entity.breakevenRollingId)))
            this.listItems = this.getMultiStateProgressBarList("BREAKEVENFixedOrRolling", 6);
        else if ((this.entity.ctype == __WEBPACK_IMPORTED_MODULE_7__stmtwizardbase_component__["b" /* ContractTypes */].Breakeven || this.entity.ctype == __WEBPACK_IMPORTED_MODULE_7__stmtwizardbase_component__["b" /* ContractTypes */].AGBreakeven) && (this.entity.breakevenFixedId && this.entity.breakevenRollingId))
            this.listItems = this.getMultiStateProgressBarList("BREAKEVENFixedAndRolling", 7);
    };
    StmtWizardPartShareComponent.prototype.getCaption = function () {
        if (this.entity.wizardType == "TV") {
            if (this.entity.ctype == __WEBPACK_IMPORTED_MODULE_7__stmtwizardbase_component__["b" /* ContractTypes */].AGBreakeven)
                this.localVariables.caption = "Accountable Gross";
            else
                this.localVariables.caption = "Gross Proceeds";
        }
        else {
            switch (this.entity.ctype) {
                case __WEBPACK_IMPORTED_MODULE_7__stmtwizardbase_component__["b" /* ContractTypes */].Net:
                    this.localVariables.caption = "Net Proceeds";
                    break;
                case __WEBPACK_IMPORTED_MODULE_7__stmtwizardbase_component__["b" /* ContractTypes */].Gross:
                    this.localVariables.caption = "Gross Proceeds";
                    break;
                case __WEBPACK_IMPORTED_MODULE_7__stmtwizardbase_component__["b" /* ContractTypes */].AGBreakeven:
                    this.localVariables.caption = "Accountable Gross";
                    break;
                default:
                    this.localVariables.caption = "Gross Proceeds";
            }
        }
    };
    StmtWizardPartShareComponent.prototype.getGridData = function (entity) {
        var _this = this;
        this.isLoading = true;
        __webpack_require__.i(__WEBPACK_IMPORTED_MODULE_6_rxjs_observable_forkJoin__["forkJoin"])([this.service.SearchData({ wizardType: this.entity.wizardType, wizardId: this.entity.wizardId, wizardTVStmtId: this.entity.wizardTVStmtId, Indicator: 2 }, this.controllerName), this.service.SearchData({ wizardType: this.entity.wizardType, wizardId: this.entity.wizardId, wizardTVStmtId: this.entity.wizardTVStmtId, Indicator: 1 }, this.controllerName)]).subscribe(function (results) {
            _this.bindGrid(results[0]);
            _this.bindGridCustom(results[1]);
            if ((results[0].json().entityList.length > 0 || results[1].json().entityList.length > 0)) {
                _this.buttonPanelAccess.DisableEdit = false;
                _this.buttonPanelAccess.DisableDelete = false;
                _this.GetWindowAccessForUserRole();
            }
            else {
                _this.buttonPanelAccess.DisableEdit = true;
                _this.buttonPanelAccess.DisableDelete = true;
                _this.GetWindowAccessForUserRole();
            }
            _this.isLoading = false;
        }, function (errData) { _this.isLoading = false; });
    };
    StmtWizardPartShareComponent.prototype.bindGridCustom = function (result) {
        this.customGridData = null;
        this.customGridResult = null;
        if (this.mode != __WEBPACK_IMPORTED_MODULE_5__common_constants__["a" /* UserMessages */].PageModeEdit)
            this.selectedRow = null;
        if (result.json().message.status) {
            this.customGridResult = result.json().entityList;
            if (this.selectedRow)
                this.onSelectGridRow(this.selectedRow);
            else
                this.onReturn();
            this.disableEditDeletewithNoResult();
            this.postLoadGridData();
        }
        else {
            this.showMessage(result.json().message.lastUserMessage, __WEBPACK_IMPORTED_MODULE_5__common_constants__["a" /* UserMessages */].showMessageTitle, result.json().message.userMessages);
        }
        if (this.customGridResult)
            this.customGridData = { data: this.customGridResult, total: this.customGridResult.length };
        else
            this.customGridData = { data: this.entity, total: 0 };
        this.isLoading = false;
    };
    StmtWizardPartShareComponent.prototype.fillAutocomplete = function () {
        this.getPlusTimesData();
        this.getBreakevenEventData();
        this.getNetStmtListData();
    };
    StmtWizardPartShareComponent.prototype.getPlusTimesData = function () {
        var _this = this;
        this.autoservice.GetListItemData({}, __WEBPACK_IMPORTED_MODULE_5__common_constants__["h" /* ApiActionName */].GetPlusTimesList).subscribe(function (result) {
            _this.plusTimesTypeData = result.json();
        }, function (errData) { _this.isLoading = false; });
    };
    StmtWizardPartShareComponent.prototype.getBreakevenEventData = function () {
        var _this = this;
        this.autoservice.GetListItemData({ ItemValue: this.entity.wizardId, ItemData: this.entity.ctype == __WEBPACK_IMPORTED_MODULE_7__stmtwizardbase_component__["b" /* ContractTypes */].AGBreakeven ? "A" : "G" }, __WEBPACK_IMPORTED_MODULE_5__common_constants__["h" /* ApiActionName */].GetBreakStmtList).subscribe(function (result) {
            _this.breakevenEventTypeData = result.json();
        }, function (errData) { _this.isLoading = false; });
    };
    StmtWizardPartShareComponent.prototype.getNetStmtListData = function () {
        var _this = this;
        this.autoservice.GetListItemData({ ItemValue: this.entity.wizardId, ItemData: "A" }, __WEBPACK_IMPORTED_MODULE_5__common_constants__["h" /* ApiActionName */].GetBreakStmtList).subscribe(function (result) {
            _this.netStmtTypeData = result.json();
        }, function (errData) { _this.isLoading = false; });
    };
    StmtWizardPartShareComponent.prototype.getPresentationTemp = function () {
        var _this = this;
        this.isLoading = true;
        var indicator;
        if (this.entity.wizardType == "TV") {
            indicator = 1;
        }
        else {
            indicator = this.entity.ctype == __WEBPACK_IMPORTED_MODULE_7__stmtwizardbase_component__["b" /* ContractTypes */].Gross || this.entity.ctype == __WEBPACK_IMPORTED_MODULE_7__stmtwizardbase_component__["b" /* ContractTypes */].Net ? 1 : 0;
        }
        this.service.GetData({ wizardType: this.entity.wizardType, wizardId: this.entity.wizardId, wizardTVStmtId: this.entity.wizardTVStmtId, Indicator: indicator }, this.controllerName, "GetPresentationTemplate").subscribe(function (result) {
            if (result.json().message.status && result.json().entity) {
                _this.localVariables.stmtId = result.json().entity.statementId;
            }
            else {
                _this.localVariables.stmtId = null;
            }
            _this.isLoading = false;
        }, function (errData) { _this.isLoading = false; });
    };
    StmtWizardPartShareComponent.prototype.postonSelectGridRow = function (e) {
        this.postGridRowClick(e);
    };
    StmtWizardPartShareComponent.prototype.postonDoubleClickGridRow = function (e) {
        this.postGridRowClick(e);
    };
    StmtWizardPartShareComponent.prototype.postonDeleteGridRow = function () {
        this.getGridData(null);
    };
    StmtWizardPartShareComponent.prototype.postGridRowClick = function (e) {
        this.setEntity();
        this.localVariables.participantShareId = this.entity.participantShareId;
        this.getGridSelectedRecord({ WizardType: this.entity.wizardType, ParticipantShareId: this.entity.participantShareId });
    };
    StmtWizardPartShareComponent.prototype.postOnReturn = function () {
        this.highlightedRowsCustom = [];
    };
    StmtWizardPartShareComponent.prototype.postSelectedRecord = function () {
        this.entity.participantShareId = this.localVariables.participantShareId;
        this.onBreakevenEventChange(this.entity.breakevenStatementId);
        this.onGrossProceedsFromChange(this.entity.fromBreakevenStatementId);
        this.onPlusTimesFromChange(this.entity.fromActionCode);
        this.onGrossProceedsToChange(this.entity.toBreakevenStatementId);
        this.onPlusTimesToChange(this.entity.toActionCode);
        this.setGridScrollPosition();
        this.setEntity();
    };
    StmtWizardPartShareComponent.prototype.onClickAdd = function () {
        this.entity = new Entity();
        this.setEntity();
        this.getPresentationTemp();
        this.onClickAddRecord();
    };
    StmtWizardPartShareComponent.prototype.onClickUpdate = function () {
        this.getPresentationTemp();
        this.onClickUpdateRecord();
    };
    StmtWizardPartShareComponent.prototype.onClickSave = function () {
        this.entity.participantShareId = this.localVariables.participantShareId;
        this.setEntity();
        if (this.checkFormValid()) {
            this.setLabels();
            this.entity.labelLine1 = this.entity.labelLine1 == "" ? null : this.entity.labelLine1;
            this.entity.labelLine2 = this.entity.labelLine2 == "" ? null : this.entity.labelLine2;
            this.entity.labelLine3 = this.entity.labelLine3 == "" ? null : this.entity.labelLine3;
            this.onClickSaveRecord(this.entity);
        }
    };
    StmtWizardPartShareComponent.prototype.checkFormValid = function () {
        var _this = this;
        if (this.entity.participantShareAmount != null && this.entity.participantShareAmount >= 0) {
            if (this.entity.participantShareAmount && !this.numberRangeValidation(this.entity.participantShareAmount, 0, 999999999999.99, "Participant Amount"))
                return false;
            if (this.entity.paidEveryAmount == undefined || this.entity.paidEveryAmount == null) {
                this.showMessage('Please enter Paid Every Amount').subscribe(function (result) {
                    _this.setFocusAfterValidation("PaidEveryAmount");
                });
                return false;
            }
            if (this.entity.paidEveryAmount && !this.numberRangeValidation(this.entity.paidEveryAmount, 0, 999999999999.99, "Paid Every Amount"))
                return false;
            if (this.entity.itemCode == undefined || this.entity.itemCode == null) {
                this.showMessage('Please select a item code').subscribe(function (result) {
                    _this.setFocusAfterValidation("glItemCode", "HTML");
                });
                return false;
            }
            if (this.entity.overAmount == undefined || this.entity.overAmount == null) {
                this.showMessage('Please enter Over Amount').subscribe(function (result) {
                    _this.setFocusAfterValidation("OverAmount");
                });
                return false;
            }
            if (this.entity.overAmount && !this.numberRangeValidation(this.entity.overAmount, 0, 999999999999.99, "Paid Over Amount"))
                return false;
            if ((this.entity.overAmount != null && this.entity.overAmount >= 0) && this.localVariables.selectedBreakevenEvent) {
                this.showMessage('Please select either a breakeven event or Paid over amount').subscribe(function (result) {
                    _this.setFocusAfterValidation("breakevenEvent");
                });
                return false;
            }
            if ((this.entity.participantSharePercent != null && this.entity.participantSharePercent >= 0) || (this.entity.fromGrossProceedsAmount != null && this.entity.fromGrossProceedsAmount >= 0) || this.entity.fromBreakevenStatementId || this.entity.fromActionCode || (this.entity.fromPlusAmount != null && this.entity.fromPlusAmount >= 0) || (this.entity.toGrossProceedsAmount != null && this.entity.toGrossProceedsAmount >= 0) || this.entity.toBreakevenStatementId || this.entity.toActionCode || (this.entity.toPlusAmount != null && this.entity.toPlusAmount >= 0)) {
                this.showMessage('Only one of the participant share type is allowed').subscribe(function (result) {
                    _this.setFocusAfterValidation("ParticipantShare");
                });
                return false;
            }
        }
        else {
            if (this.entity.participantSharePercent == undefined || this.entity.participantSharePercent == null) {
                this.showMessage('Please enter Participant Share').subscribe(function (result) {
                    _this.setFocusAfterValidation("ParticipantShare");
                });
                return false;
            }
            if (this.entity.participantSharePercent && !this.numberRangeValidation(this.entity.participantSharePercent, 0, 100, "Participant Share"))
                return false;
            if ((this.entity.fromGrossProceedsAmount == undefined || this.entity.fromGrossProceedsAmount == null) && !this.localVariables.selectedGrossProceedsFrom) {
                this.showMessage('Please enter either From ' + this.localVariables.caption + ' Amount or select ' + this.localVariables.caption + ' at Breakeven').subscribe(function (result) {
                    _this.setFocusAfterValidation("fromGrossProceedsAmount");
                });
                return false;
            }
            if ((this.entity.fromGrossProceedsAmount != null && this.entity.fromGrossProceedsAmount >= 0) && (this.entity.fromBreakevenStatementId || this.entity.fromActionCode || (this.entity.fromPlusAmount != null && this.entity.fromPlusAmount >= 0))) {
                this.showMessage('Cannot select both From ' + this.localVariables.caption + ' Amount and From ' + this.localVariables.caption + ' At').subscribe(function (result) {
                    _this.setFocusAfterValidation("fromGrossProceedsAmount");
                });
                return false;
            }
            if (this.entity.fromGrossProceedsAmount && !this.numberRangeValidation(this.entity.fromGrossProceedsAmount, 0, 999999999999.99, 'From ' + this.localVariables.caption + ' Amount'))
                return false;
            if (this.localVariables.selectedGrossProceedsFrom) {
                if ((!this.entity.fromActionCode && (this.entity.fromPlusAmount != null && this.entity.fromPlusAmount >= 0))) {
                    this.showMessage('Please select/deselect both From Plus/Times and Amount').subscribe(function (result) {
                        _this.setFocusAfterValidation("fromActionCode");
                    });
                    return false;
                }
                if ((this.entity.fromActionCode && (this.entity.fromPlusAmount == undefined || this.entity.fromPlusAmount == null))) {
                    this.showMessage('Please select/deselect both From Plus/Times and Amount').subscribe(function (result) {
                        _this.setFocusAfterValidation("fromPlusAmount");
                    });
                    return false;
                }
                if (this.entity.fromPlusAmount && !this.numberRangeValidation(this.entity.fromPlusAmount, 0, 999999999999.99, 'From ' + this.localVariables.caption + ' At Amount'))
                    return false;
            }
            if ((this.entity.toGrossProceedsAmount != null && this.entity.toGrossProceedsAmount >= 0) && (this.entity.toBreakevenStatementId || this.entity.toActionCode || this.entity.toPlusAmount)) {
                this.showMessage('Cannot select both To ' + this.localVariables.caption + ' Amount and To ' + this.localVariables.caption + ' At').subscribe(function (result) {
                    _this.setFocusAfterValidation("toGrossProceedsAmount");
                });
                return false;
            }
            if (this.entity.toGrossProceedsAmount && !this.numberRangeValidation(this.entity.toGrossProceedsAmount, 0, 999999999999.99, 'To ' + this.localVariables.caption + ' Amount'))
                return false;
            if (this.localVariables.selectedGrossProceedsTo) {
                if ((!this.entity.toActionCode && (this.entity.toPlusAmount != null && this.entity.toPlusAmount >= 0))) {
                    this.showMessage('Please select/deselect both From Plus/Times and Amount').subscribe(function (result) {
                        _this.setFocusAfterValidation("toActionCode");
                    });
                    return false;
                }
                if ((this.entity.toActionCode && (this.entity.toPlusAmount == undefined || this.entity.toPlusAmount == null))) {
                    this.showMessage('Please select/deselect both From Plus/Times and Amount').subscribe(function (result) {
                        _this.setFocusAfterValidation("toPlusAmount");
                    });
                    return false;
                }
                if (this.entity.toPlusAmount && !this.numberRangeValidation(this.entity.toPlusAmount, 0, 999999999999.99, 'To ' + this.localVariables.caption + ' At Amount'))
                    return false;
            }
        }
        return true;
    };
    StmtWizardPartShareComponent.prototype.setLabels = function () {
        if (!this.entity.lineLabel1 || this.entity.lineLabel1 == "") {
            if (!this.checkFormValid())
                return false;
            if (this.entity.participantShareAmount != null && this.entity.participantShareAmount >= 0) {
                this.entity.labelLine1 = "$" + this.shimZeros(this.entity.participantShareAmount);
                if ((this.entity.breakevenStatementId) && (this.entity.itemCode == undefined || this.entity.itemCode == null)) {
                    this.entity.labelLine1 = this.entity.labelLine1 + " On " + this.localVariables.selectedNetStmt + " $F";
                }
                else {
                    this.entity.labelLine1 = this.entity.labelLine1 + " Paid Every $" + this.shimZeros(this.entity.paidEveryAmount) + " of";
                    if (this.entity.overAmount == undefined || this.entity.overAmount == null) {
                        this.entity.labelLine2 = this.localVariables.statementItemDesc + " Over ";
                        this.entity.labelLine3 = this.localVariables.selectedNetStmt + " $F";
                    }
                    else {
                        this.entity.labelLine2 = this.localVariables.statementItemDesc + " Over $" + this.shimZeros(this.entity.overAmount);
                    }
                }
                this.entity.labelLine1 = this.entity.labelLine1;
                this.entity.labelLine2 = "   " + this.entity.labelLine2;
                if (this.entity.labelLine3 && this.entity.labelLine3.length > 0)
                    this.entity.labelLine3 = "   " + this.entity.labelLine3;
                return true;
            }
            if (this.entity.participantSharePercent != null && this.entity.participantSharePercent >= 0)
                this.entity.labelLine1 = this.shimZeros(this.entity.participantSharePercent) + "% of " + this.localVariables.caption;
            if (this.entity.fromGrossProceedsAmount == 1.00 || this.entity.fromGrossProceedsAmount == 1)
                this.entity.labelLine2 = "from First Dollar";
            else if (this.entity.fromGrossProceedsAmount != null && this.entity.fromGrossProceedsAmount >= 0) {
                if ((this.entity.toGrossProceedsAmount == undefined || this.entity.toGrossProceedsAmount == null) && !this.localVariables.selectedGrossProceedsTo) {
                    this.entity.labelLine2 = "in excess of $" + this.shimZeros(this.entity.fromGrossProceedsAmount);
                }
                else
                    this.entity.labelLine2 = "from $" + this.shimZeros(this.entity.fromGrossProceedsAmount);
            }
            else if (this.localVariables.selectedGrossProceedsFrom) {
                if ((this.entity.toGrossProceedsAmount == undefined || this.entity.toGrossProceedsAmount == null) && !this.localVariables.selectedGrossProceedsTo) {
                    this.entity.labelLine2 = "in excess of " + this.localVariables.selectedGrossProceedsFrom;
                    if (!this.entity.fromActionCode)
                        this.entity.labelLine2 = this.entity.labelLine2 + " $F";
                }
                else {
                    this.entity.labelLine2 = "from " + this.localVariables.selectedGrossProceedsFrom;
                    if (!this.entity.fromActionCode)
                        this.entity.labelLine2 = this.entity.labelLine2 + " $F";
                }
                if (this.entity.fromActionCode) {
                    this.entity.labelLine2 = this.entity.labelLine2 + " " + this.entity.fromActionCode + " $" + this.shimZeros(this.entity.fromPlusAmount);
                    this.entity.labelLine2 = this.entity.labelLine2 + " $F";
                }
            }
            if (this.entity.toGrossProceedsAmount != null && this.entity.toGrossProceedsAmount >= 0) {
                this.entity.labelLine3 = "to $" + this.shimZeros(this.entity.toGrossProceedsAmount);
            }
            if (this.localVariables.selectedGrossProceedsTo) {
                this.entity.labelLine3 = "to " + this.localVariables.selectedGrossProceedsTo;
                if (!this.entity.toActionCode)
                    this.entity.labelLine3 = this.entity.labelLine3 + " $T";
            }
            if (this.entity.toActionCode) {
                this.entity.labelLine3 = this.entity.labelLine3 + " " + this.entity.toActionCode + " $" + this.shimZeros(this.entity.toPlusAmount);
                this.entity.labelLine3 = this.entity.labelLine3 + " $T";
            }
            var allInOne = 0;
            if (this.entity.labelLine1)
                allInOne = parseFloat(this.entity.labelLine1.length);
            if (this.entity.labelLine2)
                allInOne += parseFloat(this.entity.labelLine2.length);
            if (this.entity.labelLine3)
                allInOne += parseFloat(this.entity.labelLine3.length);
            var line1len = 0;
            if (this.entity.labelLine1)
                line1len = parseFloat(this.entity.labelLine1.length);
            if (this.entity.labelLine2)
                line1len += parseFloat(this.entity.labelLine2.length);
            var line2len = 0;
            if (this.entity.labelLine2)
                line2len = parseFloat(this.entity.labelLine2.length);
            if (this.entity.labelLine3)
                line2len += parseFloat(this.entity.labelLine3.length);
            if (allInOne <= 58) {
                this.entity.labelLine1 = this.entity.labelLine1 + " " + this.entity.labelLine2 + " " + this.entity.labelLine3;
                this.entity.labelLine2 = "";
                this.entity.labelLine3 = "";
            }
            else if (line1len <= 59) {
                this.entity.labelLine1 = this.entity.labelLine1 + " " + this.entity.labelLine2;
                this.entity.labelLine2 = "   " + this.entity.labelLine3;
                this.entity.labelLine3 = "";
            }
            else if (line2len <= 56) {
                this.entity.labelLine1 = this.entity.labelLine1;
                this.entity.labelLine2 = "   " + this.entity.labelLine2 + " " + this.entity.labelLine3;
                this.entity.labelLine3 = "";
            }
            else {
                this.entity.labelLine1 = this.entity.labelLine1;
                this.entity.labelLine2 = "   " + this.entity.labelLine2;
                this.entity.labelLine3 = "   " + this.entity.labelLine3;
            }
            var descr2_len = 0;
            if (this.entity.labelLine2)
                descr2_len = this.entity.labelLine2.length;
            if (descr2_len > 0) {
                if (this.entity.labelLine2.substr(descr2_len - 2, descr2_len - 1) == '$F') {
                    this.entity.labelLine1 = this.entity.labelLine1;
                    this.entity.labelLine2 = "   " + this.entity.labelLine2;
                    if (this.entity.labelLine3 && this.entity.labelLine3.length > 0)
                        this.entity.labelLine3 = "   " + this.entity.labelLine3;
                }
            }
        }
    };
    StmtWizardPartShareComponent.prototype.postInsertUpdateGrid = function () {
        this.gridData = this.customGridData;
        this.getGridData(null);
    };
    StmtWizardPartShareComponent.prototype.dataStateChangeCustom = function (state) {
        this.customGridState = state;
        this.customGridData = __webpack_require__.i(__WEBPACK_IMPORTED_MODULE_2__kendo_component__["j" /* process */])(this.customGridResult, this.customGridState);
    };
    StmtWizardPartShareComponent.prototype.resetFilterCustom = function () {
        this.customGridState.filter = undefined;
        this.customGridData = { data: this.customGridResult, total: this.customGridResult.length };
    };
    StmtWizardPartShareComponent.prototype.onClickSelectGLItem = function () {
        this.isOpenSearch = true;
    };
    StmtWizardPartShareComponent.prototype.onClickFlyoffOk = function () {
        if (!this.localVariables.selectedItemCode) {
            this.showMessage(__WEBPACK_IMPORTED_MODULE_5__common_constants__["a" /* UserMessages */].okselectRecord);
            return;
        }
        this.entity.itemCode = this.localVariables.selectedItemCode;
        this.localVariables.selectedItemCode = null;
        this.getInputfocusElem();
        this.closeSearch();
    };
    StmtWizardPartShareComponent.prototype.onSelGLItemRow = function (e) {
        this.setItemCode(e);
    };
    StmtWizardPartShareComponent.prototype.onDblClickGLItemRow = function (e) {
        this.setItemCode(e);
        this.entity.itemCode = this.localVariables.selectedItemCode;
        this.localVariables.selectedItemCode = null;
        this.getInputfocusElem();
        this.closeSearch();
    };
    StmtWizardPartShareComponent.prototype.setItemCode = function (e) {
        this.localVariables.selectedItemCode = e.dataItem.statementItemCode.trim();
        this.localVariables.statementItemDesc = e.dataItem.statementItemDesc.trim();
    };
    StmtWizardPartShareComponent.prototype.closeSearch = function () {
        this.isOpenSearch = false;
    };
    StmtWizardPartShareComponent.prototype.onBreakevenEventChange = function (value) {
        this.entity.breakevenStatementId = value ? value : null;
        this.localVariables.selectedBreakevenEvent = this.getItemData(this.breakevenEventTypeData, value, null);
        this.localVariables.selectedNetStmt = this.getItemData(this.netStmtTypeData, this.entity.breakevenStatementId, null);
    };
    StmtWizardPartShareComponent.prototype.onGrossProceedsFromChange = function (value) {
        this.entity.fromBreakevenStatementId = value ? value : null;
        this.localVariables.selectedGrossProceedsFrom = this.getItemData(this.breakevenEventTypeData, value, null);
    };
    StmtWizardPartShareComponent.prototype.onPlusTimesFromChange = function (value) {
        this.entity.fromActionCode = value;
    };
    StmtWizardPartShareComponent.prototype.onGrossProceedsToChange = function (value) {
        this.entity.toBreakevenStatementId = value ? value : null;
        this.localVariables.selectedGrossProceedsTo = this.getItemData(this.breakevenEventTypeData, value, null);
    };
    StmtWizardPartShareComponent.prototype.onPlusTimesToChange = function (value) {
        this.entity.toActionCode = value ? value : null;
    };
    StmtWizardPartShareComponent.prototype.onSelectRowCustom = function (e) {
        this.highlightedRows = [];
        this.onSelectGridRow(e);
    };
    StmtWizardPartShareComponent.prototype.onDoubleClickRowCustom = function (e) {
        this.highlightedRows = [];
        this.onDoubleClickGridRow(e);
    };
    StmtWizardPartShareComponent.prototype.onSelectRow = function (e) {
        this.highlightedRowsCustom = [];
        this.onSelectGridRow(e);
    };
    StmtWizardPartShareComponent.prototype.onDoubleClickRow = function (e) {
        this.highlightedRowsCustom = [];
        this.onDoubleClickGridRow(e);
    };
    StmtWizardPartShareComponent.prototype.postClearFlyOffSearch = function (source) {
        this.localVariables.selectedItemCode = this.entity.itemCode = null;
    };
    StmtWizardPartShareComponent.prototype.onClickBack = function () {
        if (this.entity.wizardType == "TV" || this.entity.ctype == __WEBPACK_IMPORTED_MODULE_7__stmtwizardbase_component__["b" /* ContractTypes */].Gross || this.entity.ctype == __WEBPACK_IMPORTED_MODULE_7__stmtwizardbase_component__["b" /* ContractTypes */].Net) {
            this.onBackClick('/participation/setup-contract-royalty-rate-override', this.globalSettings, this.zone);
        }
        else if (this.entity.ctype == __WEBPACK_IMPORTED_MODULE_7__stmtwizardbase_component__["b" /* ContractTypes */].AGBreakeven || this.entity.ctype == __WEBPACK_IMPORTED_MODULE_7__stmtwizardbase_component__["b" /* ContractTypes */].Breakeven) {
            this.onBackClick('/participation/setup-contract-breakeven', this.globalSettings, this.zone);
        }
    };
    StmtWizardPartShareComponent.prototype.onClickNext = function () {
        if (this.entity.wizardType == "TV") {
            this.onNextClick('/participation/setup-contract-breakbonus', this.globalSettings, this.zone);
        }
        else if (this.entity.ctype == __WEBPACK_IMPORTED_MODULE_7__stmtwizardbase_component__["b" /* ContractTypes */].Gross || this.entity.ctype == __WEBPACK_IMPORTED_MODULE_7__stmtwizardbase_component__["b" /* ContractTypes */].Net) {
            this.onNextClick('/participation/setup-contract-bonus-list', this.globalSettings, this.zone);
        }
        else if (this.entity.ctype == __WEBPACK_IMPORTED_MODULE_7__stmtwizardbase_component__["b" /* ContractTypes */].Breakeven || this.entity.ctype == __WEBPACK_IMPORTED_MODULE_7__stmtwizardbase_component__["b" /* ContractTypes */].AGBreakeven) {
            this.onNextClick('/participation/setup-contract-breakbonus', this.globalSettings, this.zone);
        }
    };
    StmtWizardPartShareComponent.prototype.onClickCancel = function () {
        this.onCancelClick(this.entity.wizardId, this.entity.contractId, this.globalSettings, this.zone);
    };
    StmtWizardPartShareComponent.prototype.closeChild = function () {
        this.close();
        if (this.selectedRow)
            this.onSelectGridRow(this.selectedRow);
    };
    return StmtWizardPartShareComponent;
}(__WEBPACK_IMPORTED_MODULE_7__stmtwizardbase_component__["a" /* StatementWizardBase */]));
StmtWizardPartShareComponent = __decorate([
    __webpack_require__.i(__WEBPACK_IMPORTED_MODULE_0__angular_component__["g" /* Component */])({
        selector: 'stmtwizardpartshare',
        template: __webpack_require__(2100),
        host: { '(window:resize)': 'onWindowResize($event)' },
    }),
    __metadata("design:paramtypes", [typeof (_a = typeof __WEBPACK_IMPORTED_MODULE_0__angular_component__["h" /* Router */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_0__angular_component__["h" /* Router */]) === "function" && _a || Object, typeof (_b = typeof __WEBPACK_IMPORTED_MODULE_1__providers_providers_component__["a" /* AuthenticationService */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_1__providers_providers_component__["a" /* AuthenticationService */]) === "function" && _b || Object, typeof (_c = typeof __WEBPACK_IMPORTED_MODULE_2__kendo_component__["i" /* DialogService */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_2__kendo_component__["i" /* DialogService */]) === "function" && _c || Object, typeof (_d = typeof __WEBPACK_IMPORTED_MODULE_0__angular_component__["i" /* ViewContainerRef */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_0__angular_component__["i" /* ViewContainerRef */]) === "function" && _d || Object, typeof (_e = typeof __WEBPACK_IMPORTED_MODULE_3__config_global_settings__["a" /* GlobalSettings */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_3__config_global_settings__["a" /* GlobalSettings */]) === "function" && _e || Object, typeof (_f = typeof __WEBPACK_IMPORTED_MODULE_1__providers_providers_component__["b" /* ParisDBService */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_1__providers_providers_component__["b" /* ParisDBService */]) === "function" && _f || Object, typeof (_g = typeof __WEBPACK_IMPORTED_MODULE_1__providers_providers_component__["c" /* AutocompleteService */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_1__providers_providers_component__["c" /* AutocompleteService */]) === "function" && _g || Object, typeof (_h = typeof __WEBPACK_IMPORTED_MODULE_0__angular_component__["o" /* NgZone */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_0__angular_component__["o" /* NgZone */]) === "function" && _h || Object, typeof (_j = typeof __WEBPACK_IMPORTED_MODULE_4_ng2_toastr_ng2_toastr__["ToastsManager"] !== "undefined" && __WEBPACK_IMPORTED_MODULE_4_ng2_toastr_ng2_toastr__["ToastsManager"]) === "function" && _j || Object, typeof (_k = typeof __WEBPACK_IMPORTED_MODULE_4_ng2_toastr_ng2_toastr__["ToastOptions"] !== "undefined" && __WEBPACK_IMPORTED_MODULE_4_ng2_toastr_ng2_toastr__["ToastOptions"]) === "function" && _k || Object])
], StmtWizardPartShareComponent);

var Entity = (function () {
    function Entity() {
    }
    return Entity;
}());
var LocalVariables = (function () {
    function LocalVariables() {
    }
    return LocalVariables;
}());
var _a, _b, _c, _d, _e, _f, _g, _h, _j, _k;


/***/ }),

/***/ 1889:
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
Object.defineProperty(__webpack_exports__, "__esModule", { value: true });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "StmtWizardPartShareModule", function() { return StmtWizardPartShareModule; });
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_0__angular_component__ = __webpack_require__(46);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_1__common_participationcommon_module__ = __webpack_require__(1755);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_2__kendo_component__ = __webpack_require__(69);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_3__common_pariscommon_Module__ = __webpack_require__(449);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_4__directives_parisdirective_module__ = __webpack_require__(450);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_5__common_loader_module__ = __webpack_require__(274);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_6__flyoffsearch_flyoffsearch_module__ = __webpack_require__(864);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_7__stmtwizardpartshare_component__ = __webpack_require__(1888);
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};








var StmtWizardPartShareModule = (function () {
    function StmtWizardPartShareModule() {
    }
    return StmtWizardPartShareModule;
}());
StmtWizardPartShareModule = __decorate([
    __webpack_require__.i(__WEBPACK_IMPORTED_MODULE_0__angular_component__["a" /* NgModule */])({
        declarations: [__WEBPACK_IMPORTED_MODULE_7__stmtwizardpartshare_component__["a" /* StmtWizardPartShareComponent */]],
        imports: [__WEBPACK_IMPORTED_MODULE_0__angular_component__["b" /* FormsModule */], __WEBPACK_IMPORTED_MODULE_0__angular_component__["c" /* CommonModule */], __WEBPACK_IMPORTED_MODULE_0__angular_component__["d" /* AngularSplitModule */], __WEBPACK_IMPORTED_MODULE_0__angular_component__["e" /* AngularDraggableModule */],
            __WEBPACK_IMPORTED_MODULE_2__kendo_component__["a" /* InputsModule */], __WEBPACK_IMPORTED_MODULE_2__kendo_component__["b" /* ButtonsModule */], __WEBPACK_IMPORTED_MODULE_2__kendo_component__["d" /* DatePickerModule */], __WEBPACK_IMPORTED_MODULE_2__kendo_component__["c" /* DialogModule */], __WEBPACK_IMPORTED_MODULE_2__kendo_component__["e" /* ExcelModule */], __WEBPACK_IMPORTED_MODULE_2__kendo_component__["f" /* GridModule */], __WEBPACK_IMPORTED_MODULE_2__kendo_component__["g" /* AutoCompleteModule */], __WEBPACK_IMPORTED_MODULE_2__kendo_component__["h" /* PDFExportModule */],
            __WEBPACK_IMPORTED_MODULE_6__flyoffsearch_flyoffsearch_module__["a" /* FlyoffSearchModule */], __WEBPACK_IMPORTED_MODULE_3__common_pariscommon_Module__["a" /* ParisCommonModule */], __WEBPACK_IMPORTED_MODULE_4__directives_parisdirective_module__["a" /* ParisDirectiveModule */], __WEBPACK_IMPORTED_MODULE_5__common_loader_module__["a" /* LoaderModule */], __WEBPACK_IMPORTED_MODULE_1__common_participationcommon_module__["a" /* ParticipationCommonModule */], __WEBPACK_IMPORTED_MODULE_0__angular_component__["f" /* RouterModule */].forChild([{ path: '', component: __WEBPACK_IMPORTED_MODULE_7__stmtwizardpartshare_component__["a" /* StmtWizardPartShareComponent */] }])],
        exports: [__WEBPACK_IMPORTED_MODULE_7__stmtwizardpartshare_component__["a" /* StmtWizardPartShareComponent */]]
    })
], StmtWizardPartShareModule);



/***/ }),

/***/ 2100:
/***/ (function(module, exports) {

module.exports = "<contract-search [isSearchRequired]=\"'false'\" (getNaturalSourceHeight)=\"getNaturalSourceHeight($event)\"></contract-search>\r\n<div class=\"split-widget\" [style.height.px]=\"splitHeight\">\r\n    <split direction=\"vertical\" [gutterSize]=\"spliterSepratorSize\">\r\n        <split-area [size]=\"panSize\" #spliAreaHeight>\r\n            <div class=\"kendo-panel kendo-panel-default\" [class.disable-uppanel]=\"togglePanel.showPanelUpdate\">\r\n                <div class=\"kendo-panel-heading\" data-panel=\"data-panel\">\r\n                    <div class=\"row\">\r\n                        <div class=\"col-xs-4\"><b>Participant Share List</b></div>\r\n                        <div class=\"col-xs-4\">\r\n                            <multistate-progressbar [listItems]=\"listItems\"> </multistate-progressbar>\r\n                        </div>\r\n                    </div>\r\n                    <buttonpanel (onClickAdd)=\"onClickAdd()\" (onClickUpdate)=\"onClickUpdate()\" (onClickDelete)=\"onClickDeleteRecord()\" [PanelAccess]=\"buttonPanelAccess\"></buttonpanel>\r\n                </div>\r\n                <div class=\"kendo-panel-body view-panel\">\r\n                    <section class=\"top-result-ctrl\" #topResultCtrl>\r\n                        <div class=\"inline-control form-group\">\r\n                            <div class=\"inline-group\"><button (click)=\"onClickCancel()\" kendoButton class=\"k-button\">Cancel</button></div>\r\n                            <div class=\"inline-group\"><button (click)=\"onClickBack()\" kendoButton [primary]=\"true\" class=\"k-button\">Back </button></div>\r\n                            <div class=\"inline-group\"><button (click)=\"onClickNext()\" kendoButton [primary]=\"true\" class=\"k-button\">Next</button></div>\r\n                            <div class=\"inline-group vertical-divider\" *ngIf=\"this.entity.wizardType == 'TV'\">\r\n                                <i class=\"k-icon k-i-more-vertical\"></i>\r\n                                <i class=\"k-icon k-i-more-vertical\"></i>\r\n                            </div>\r\n                            <div class=\"inline-group col-xs-12 col-sm-6 col-md-2 col-lg-3 float-none row\" *ngIf=\"this.entity.wizardType == 'TV'\">\r\n                                <div class=\"form-group resetMarg\">\r\n                                    <div class=\"mask-text\">\r\n                                        <autocompletelist [(AutodataSource)]=\"obligationTypeData\" (onValueChange)=\"onObligationChange($event)\" [selectedValue]=\"entity.selectedObligation\" [istoggle]=\"'true'\" class=\"cust-widget\" required></autocompletelist>\r\n                                        <label class=\"control-label\"> Obligation <span class=\"k-required\">*</span></label>\r\n                                        <i class=\"bar\"></i>\r\n                                    </div>\r\n                                </div>\r\n                            </div>\r\n                        </div>\r\n                    </section>\r\n                    <div class=\"clearfix\"></div>\r\n                    <div class=\"row\">\r\n                        <div class=\"col-xs-12\">\r\n                            <h5 class=\"h5\"> <span> Flat Amount List</span></h5>\r\n                            <div class=\"form-group\">\r\n                                <gridview [data]=\"gridData\" [config]=\"config\" [columns]=\"GridModel\" [state]=\"state\" (resetFilter)=\"resetFilter()\" (onSelectrow)=\"onSelectRow($event)\" (ondblClickrow)=\"onDoubleClickRow($event)\" (dataStateChange)=\"dataStateChange($event)\" [(highlightedRow)]=\"highlightedRows\" [amtFieldsIds]=\"amtFieldsIds\"></gridview>\r\n                            </div>\r\n                        </div>\r\n                    </div>\r\n                    <div class=\"row\">\r\n                        <div class=\"col-xs-12\">\r\n                            <h5 class=\"h5\"> <span> Percentage List </span></h5>\r\n                            <gridview [data]=\"customGridData\" [config]=\"customGridConfig\" [columns]=\"CustomGridModel\" [state]=\"customGridState\" (resetFilter)=\"resetFilterCustom()\" (onSelectrow)=\"onSelectRowCustom($event)\" (ondblClickrow)=\"onDoubleClickRowCustom($event)\" (dataStateChange)=\"dataStateChangeCustom($event)\" [(highlightedRow)]=\"highlightedRowsCustom\" [amtFieldsIds]=\"customAmtFieldsIds\"></gridview>\r\n                        </div>\r\n                    </div>\r\n                </div>\r\n            </div>\r\n        </split-area>\r\n        <split-area [size]=\"100-panSize\">\r\n            <div class=\"kendo-panel  kendo-panel-default\" *ngIf=\"togglePanel.showPanelUpdate || togglePanel.showPanelDetail\">\r\n                <div class=\"kendo-panel-heading\" data-panel=\"data-panel\">\r\n                    <b> Participant Share Maintenance </b>\r\n                    <span data-tooltip-left=\"Return\" class=\"pull-right p-btn-return \" (click)=\"onReturn();\">\r\n                        <i class=\"glyphicon glyphicon-share-alt\"> </i>\r\n                    </span>\r\n                    <span *ngIf=\"togglePanel.showPanelUpdate\" class=\" pull-right mode-label\"> <small> Mode : </small>  <span class=\"label label-info\">{{mode}}</span> &nbsp;</span>\r\n                </div>\r\n                <div class=\"kendo-panel-body view-panel\">\r\n                    <div class=\"fix-panel\" [hidden]=\"togglePanel.showPanelUpdate\">\r\n                        <div class=\"row\">\r\n                            <div class=\"col-xs-12 col-md-6\">\r\n                                <div class=\"row\">\r\n                                    <div class=\"col-xs-12 col-md-6\">\r\n                                        <div class=\"form-group\">\r\n                                            <strong class=\"vp-title\">Participant Amount of $:</strong>\r\n                                            <p class=\"vp-value\">{{entity.participantShareAmount}}</p>\r\n                                        </div>\r\n                                    </div>\r\n                                </div>\r\n                                <div class=\"row\">\r\n                                    <div class=\"col-xs-12 col-md-6\">\r\n                                        <div class=\"form-group\">\r\n                                            <strong class=\"vp-title\">Paid Every $:</strong>\r\n                                            <p class=\"vp-value\">{{entity.paidEveryAmount}} <strong class=\"vp-title float-none\"> Of </strong> {{entity.itemCode}}  </p>\r\n                                        </div>\r\n                                    </div>\r\n                                </div>\r\n                                <div class=\"row\">\r\n                                    <div class=\"col-xs-12 col-sm-12 or-operator-wrap\">\r\n                                        <div class=\"row\">\r\n                                            <div class=\"col-xs-12 col-sm-4\">\r\n                                                <div class=\"form-group resetMarg\">\r\n                                                    <strong class=\"vp-title\">Over $:</strong>\r\n                                                    <p class=\"vp-value resetMarg\">\r\n                                                        {{entity.overAmount}}\r\n                                                    </p>\r\n                                                </div>\r\n                                                <span class=\"or-operator\">\r\n                                                    <strong>OR</strong>\r\n                                                </span>\r\n                                            </div>\r\n                                            <div class=\"col-xs-12 col-sm-8\">\r\n                                                <div class=\"form-group resetMarg\">\r\n                                                    <strong class=\"vp-title\">Breakeven Event:</strong>\r\n                                                    <p class=\"vp-value resetMarg\">{{localVariables.selectedBreakevenEvent}} <strong class=\"vp-title float-none\">Occurs</strong></p>\r\n                                                </div>\r\n                                            </div>\r\n                                        </div>\r\n                                    </div>\r\n                                </div>\r\n                            </div>\r\n                        </div>\r\n                        <div class=\"divider row\">\r\n                            <hr />\r\n                            <span><strong>OR</strong></span>\r\n                        </div>\r\n                        <div class=\"row\">\r\n                            <div class=\"col-xs-12 col-sm-2\">\r\n                                <table class=\"full-width table-zero-style\">\r\n                                    <tr>\r\n                                        <td>\r\n                                            <div class=\"form-group\">\r\n                                                <strong class=\"vp-title\">Participant Share:</strong>\r\n                                                <p class=\"vp-value\">{{entity.participantSharePercent}}</p>\r\n                                            </div>\r\n                                        </td>\r\n                                        <td class=\"cell-vertical-align text-center\"> <strong>Of</strong> </td>\r\n                                    </tr>\r\n                                </table>\r\n                            </div>\r\n                            <div class=\"col-xs-12 col-md-8\">\r\n                                <div class=\"row\">\r\n                                    <div class=\"col-xs-12 form-group\">\r\n                                        <strong class=\"vp-value badge badge-highlight\">{{localVariables.caption}}</strong>\r\n                                    </div>\r\n                                    <div class=\"col-xs-12\">\r\n                                        <h5 class=\"h5\"> <span>From </span>  </h5>\r\n                                    </div>\r\n                                    <div class=\"col-xs-12 col-sm-12 or-operator-wrap\">\r\n                                        <div class=\"row\">\r\n                                            <div class=\"col-xs-12 col-sm-4\">\r\n                                                <div class=\"form-group\">\r\n                                                    <strong class=\"vp-title\">{{localVariables.caption}} of:</strong>\r\n                                                    <p class=\"vp-value\">{{entity.fromGrossProceedsAmount}}</p>\r\n                                                </div>\r\n                                                <span class=\"or-operator\">\r\n                                                    <strong>OR</strong>\r\n                                                </span>\r\n                                            </div>\r\n                                            <div class=\"col-xs-12 col-sm-8\">\r\n                                                <div class=\"row\">\r\n                                                    <div class=\"col-xs-6\">\r\n                                                        <div class=\"form-group\">\r\n                                                            <strong class=\"vp-title\">{{localVariables.caption}} at:</strong>\r\n                                                            <p class=\"vp-value\"></p>\r\n                                                        </div>\r\n                                                    </div>\r\n                                                    <div class=\"col-xs-6\">\r\n                                                        <div class=\"row\">\r\n                                                            <div class=\"col-xs-6\">\r\n                                                                <div class=\"form-group\">\r\n                                                                    <strong class=\"vp-title\">Plus/Times:</strong>\r\n                                                                    <p class=\"vp-value\"> {{entity.fromActionCode}}</p>\r\n                                                                </div>\r\n                                                            </div>\r\n                                                            <div class=\"col-xs-6\">\r\n                                                                <div class=\"form-group\">\r\n                                                                    <p class=\"vp-value\">\r\n                                                                        {{entity.fromPlusAmount}}\r\n                                                                    </p>\r\n                                                                </div>\r\n                                                            </div>\r\n                                                        </div>\r\n                                                    </div>\r\n                                                </div>\r\n                                            </div>\r\n                                        </div>\r\n                                    </div>\r\n                                </div>\r\n                                <div class=\"row\">\r\n                                    <div class=\"col-xs-12\">\r\n                                        <h5 class=\"h5\"> <span>To  </span>  </h5>\r\n                                    </div>\r\n                                    <div class=\"col-xs-12 col-sm-12 or-operator-wrap\">\r\n                                        <div class=\"row\">\r\n                                            <div class=\"col-xs-12 col-sm-4\">\r\n                                                <div class=\"form-group\">\r\n                                                    <strong class=\"vp-title\">{{localVariables.caption}} of:</strong>\r\n                                                    <p class=\"vp-value\">{{entity.toGrossProceedsAmount}}</p>\r\n                                                </div>\r\n                                                <span class=\"or-operator\">\r\n                                                    <strong>OR</strong>\r\n                                                </span>\r\n                                            </div>\r\n                                            <div class=\"col-xs-12 col-sm-8\">\r\n                                                <div class=\"row\">\r\n                                                    <div class=\"col-xs-6\">\r\n                                                        <div class=\"form-group\">\r\n                                                            <strong class=\"vp-title\">{{localVariables.caption}} at:</strong>\r\n                                                            <p class=\"vp-value\"></p>\r\n                                                        </div>\r\n                                                    </div>\r\n                                                    <div class=\"col-xs-6\">\r\n                                                        <div class=\"row\">\r\n                                                            <div class=\"col-xs-6\">\r\n                                                                <div class=\"form-group\">\r\n                                                                    <strong class=\"vp-title\">Plus/Times:</strong>\r\n                                                                    <p class=\"vp-value\"> {{entity.toActionCode}} </p>\r\n                                                                </div>\r\n                                                            </div>\r\n                                                            <div class=\"col-xs-6\">\r\n                                                                <div class=\"form-group\">\r\n                                                                    <p class=\"vp-value\"> {{entity.toPlusAmount}}</p>\r\n                                                                </div>\r\n                                                            </div>\r\n                                                        </div>\r\n                                                    </div>\r\n                                                </div>\r\n                                            </div>\r\n                                        </div>\r\n                                    </div>\r\n                                </div>\r\n                            </div>\r\n                            <div class=\"row\">\r\n                                <div class=\"col-xs-12\">\r\n                                    <h5 class=\"h5\"><span> Participant Share Label  </span></h5>\r\n                                </div>\r\n                                <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                                    <div class=\"form-group\">\r\n                                        <p class=\"vp-value\">{{entity.labelLine1}}</p>\r\n                                    </div>\r\n                                </div>\r\n                                <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                                    <div class=\"form-group\">\r\n                                        <p class=\"vp-value\">{{entity.labelLine2}}</p>\r\n                                    </div>\r\n                                </div>\r\n                                <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                                    <div class=\"form-group\">\r\n                                        <p class=\"vp-value\">{{entity.labelLine3}}</p>\r\n                                    </div>\r\n                                </div>\r\n                            </div>\r\n                        </div>\r\n                    </div>\r\n                    <div class=\"ad-ed-panel\" [hidden]=\"!togglePanel.showPanelUpdate\">\r\n                        <form>\r\n                            <div class=\"row\">\r\n                                <div class=\"col-xs-12 col-md-6\">\r\n                                    <table class=\"full-width table-zero-style\">\r\n                                        <tr>\r\n                                            <td>\r\n                                                <div class=\"form-group\">\r\n                                                    <div class=\"mask-text cust-widget cust-text-focus\">\r\n                                                        <kendo-numerictextbox name=\"ParticipantAmount\" [value]=\"entity.participantShareAmount\" [format]=\"'n2'\" [min]=\"0.00\" [max]=\"999999999999.99\" [autoCorrect]=\"true\" [step]=\"0.01\" [(ngModel)]=\"entity.participantShareAmount\">\r\n                                                        </kendo-numerictextbox>\r\n                                                        <label class=\"control-label\">Participant Amount of $ <span class=\"k-required\"> * </span> </label>\r\n                                                        <i class=\"bar\"></i>\r\n                                                    </div>\r\n                                                </div>\r\n                                            </td>\r\n                                        </tr>\r\n                                        <tr>\r\n                                            <td>\r\n                                                <div class=\"form-group\">\r\n                                                    <div class=\"mask-text cust-widget cust-text-focus\">\r\n                                                        <kendo-numerictextbox name=\"PaidEveryAmount\" [value]=\"entity.paidEveryAmount\" [format]=\"'n2'\" [min]=\"0.00\" [max]=\"999999999999.99\" [autoCorrect]=\"true\" [step]=\"0.01\" [(ngModel)]=\"entity.paidEveryAmount\">\r\n                                                        </kendo-numerictextbox>\r\n                                                        <label class=\"control-label\"> Paid Every $ </label>\r\n                                                        <i class=\"bar\"></i>\r\n                                                    </div>\r\n                                                </div>\r\n                                            </td>\r\n                                            <td class=\"text-center cell-vertical-align\"> <strong>Of</strong></td>\r\n                                            <td>\r\n                                                <div class=\"form-group\">\r\n                                                    <div class=\"mask-text data-clear-button\">\r\n                                                        <input type=\"text\" name=\"glItemCode\" inputfocus [(ngModel)]=\"entity.itemCode\" readonly />\r\n                                                        <span class=\"k-icon k-clear-value k-i-close\" title=\"clear\" (click)=\"clearFlyOffSearch($event,'glitem')\"></span>\r\n                                                        <span class=\"cust-side-btn \" (click)=\"onClickSelectGLItem()\" title=\"Flyoff Search\">\r\n                                                            <span class=\"k-icon k-i-find-and-replace\"></span>\r\n                                                        </span>\r\n                                                        <label class=\"control-label\">Item Code</label>\r\n                                                        <i class=\"bar\"></i>\r\n                                                    </div>\r\n                                                </div>\r\n                                            </td>\r\n                                        </tr>\r\n                                        <tr>\r\n                                            <td>\r\n                                                <div class=\"form-group\">\r\n                                                    <div class=\"mask-text cust-widget cust-text-focus\">\r\n                                                        <kendo-numerictextbox name=\"OverAmount\" [value]=\"entity.overAmount\" [format]=\"'n2'\" [min]=\"0.00\" [max]=\"999999999999.99\" [autoCorrect]=\"true\" [step]=\"0.01\" [(ngModel)]=\"entity.overAmount\">\r\n                                                        </kendo-numerictextbox>\r\n                                                        <label class=\"control-label\">Over $</label>\r\n                                                        <i class=\"bar\"></i>\r\n                                                    </div>\r\n                                                </div>\r\n                                            </td>\r\n                                            <td class=\"text-center cell-vertical-align\"> <strong>Or</strong> </td>\r\n                                            <td>\r\n                                                <div class=\"form-group\">\r\n                                                    <div class=\"mask-text\">\r\n                                                        <autocompletelist name=\"breakevenEvent\" [(AutodataSource)]=\"breakevenEventTypeData\" (onValueChange)=\"onBreakevenEventChange($event)\" [selectedValue]=\"localVariables.selectedBreakevenEvent\" [istoggle]=\"'true'\" class=\"cust-widget\" [Disabled]=\"entity.ctype =='NET' || entity.ctype =='GROSS'\"></autocompletelist>\r\n                                                        <label class=\"control-label\"> Breakeven Event </label>\r\n                                                        <i class=\"bar\"></i>\r\n                                                    </div>\r\n                                                </div>\r\n                                            </td>\r\n                                            <td class=\"cell-vertical-align text-center\">\r\n                                                <strong>Occurs</strong>\r\n                                            </td>\r\n                                        </tr>\r\n                                    </table>\r\n                                </div>\r\n                            </div>\r\n                            <div class=\"divider row\">\r\n                                <hr />\r\n                                <span><strong>OR</strong></span>\r\n                            </div>\r\n                            <div class=\"row\">\r\n                                <div class=\"col-xs-12 col-sm-3\">\r\n                                    <table class=\"full-width table-zero-style\">\r\n                                        <tr>\r\n                                            <td>\r\n                                                <div class=\"form-group\">\r\n                                                    <div class=\"mask-text cust-widget cust-text-focus\">\r\n                                                        <kendo-numerictextbox name=\"ParticipantShare\" [value]=\"entity.participantSharePercent\" [format]=\"'n6'\" [min]=\"0\" [max]=\"100\" [autoCorrect]=\"true\" [step]=\"0.01\" [(ngModel)]=\"entity.participantSharePercent\">\r\n                                                        </kendo-numerictextbox>\r\n                                                        <label class=\"control-label\">Participant Share</label>\r\n                                                        <i class=\"bar\"></i>\r\n                                                    </div>\r\n                                                </div>\r\n                                            </td>\r\n                                            <td class=\"cell-vertical-align text-center\"> <strong>Of</strong> </td>\r\n                                        </tr>\r\n                                    </table>\r\n                                </div>\r\n                                <div class=\"col-xs-12 col-md-8\">\r\n                                    <div class=\"row\">\r\n                                        <div class=\"col-xs-12 form-group\">\r\n                                            <strong class=\"vp-value badge badge-highlight\">{{localVariables.caption}}</strong>\r\n                                        </div>\r\n                                        <div class=\"col-xs-12\">\r\n                                            <h5 class=\"h5\"> <span>From </span>  </h5>\r\n                                        </div>\r\n                                        <div class=\"col-xs-12 col-sm-12 or-operator-wrap\">\r\n                                            <div class=\"row\">\r\n                                                <div class=\"col-xs-12 col-sm-4\">\r\n                                                    <div class=\"form-group\">\r\n                                                        <div class=\"mask-text cust-widget cust-text-focus\">\r\n                                                            <kendo-numerictextbox name=\"fromGrossProceedsAmount\" [value]=\"entity.fromGrossProceedsAmount\" [format]=\"'n2'\" [min]=\"0.00\" [max]=\"999999999999.99\" [autoCorrect]=\"true\" [step]=\"0.01\" [(ngModel)]=\"entity.fromGrossProceedsAmount\">\r\n                                                            </kendo-numerictextbox>\r\n                                                            <label class=\"control-label\">{{localVariables.caption}} of  </label>\r\n                                                            <i class=\"bar\"></i>\r\n                                                        </div>\r\n                                                    </div>\r\n                                                    <span class=\"or-operator\">\r\n                                                        <strong>OR</strong>\r\n                                                    </span>\r\n                                                </div>\r\n                                                <div class=\"col-xs-12 col-sm-8\">\r\n                                                    <div class=\"row\">\r\n                                                        <div class=\"col-xs-6\">\r\n                                                            <div class=\"form-group\">\r\n                                                                <div class=\"mask-text\">\r\n                                                                    <autocompletelist [(AutodataSource)]=\"breakevenEventTypeData\" (onValueChange)=\"onGrossProceedsFromChange($event)\" [istoggle]=\"'true'\" class=\"cust-widget\" [Disabled]=\"entity.ctype =='NET' || entity.ctype =='GROSS'\" [selectedValue]=\"localVariables.selectedGrossProceedsFrom\"></autocompletelist>\r\n                                                                    <label class=\"control-label\">{{localVariables.caption}} at </label>\r\n                                                                    <i class=\"bar\"></i>\r\n                                                                </div>\r\n                                                            </div>\r\n                                                        </div>\r\n                                                        <div class=\"col-xs-6\">\r\n                                                            <div class=\"row\">\r\n                                                                <div class=\"col-xs-6\">\r\n                                                                    <div class=\"form-group\">\r\n                                                                        <div class=\"mask-text\">\r\n                                                                            <autocompletelist name=\"fromActionCode\" [(AutodataSource)]=\"plusTimesTypeData\" (onValueChange)=\"onPlusTimesFromChange($event)\" [istoggle]=\"'true'\" class=\"cust-widget\" [Disabled]=\"entity.ctype =='NET' || entity.ctype =='GROSS'\" [selectedValue]=\"entity.fromActionCode\"></autocompletelist>\r\n                                                                            <label class=\"control-label\"> Plus / Times </label>\r\n                                                                            <i class=\"bar\"></i>\r\n                                                                        </div>\r\n                                                                    </div>\r\n                                                                </div>\r\n                                                                <div class=\"col-xs-6\">\r\n                                                                    <div class=\"form-group\">\r\n                                                                        <div class=\"mask-text cust-widget cust-text-focus\">\r\n                                                                            <kendo-numerictextbox name=\"fromPlusAmount\" [value]=\"entity.fromPlusAmount\" [format]=\"'n2'\" [min]=\"0.00\" [max]=\"999999999999.99\" [autoCorrect]=\"true\" [step]=\"0.01\" [(ngModel)]=\"entity.fromPlusAmount\">\r\n                                                                            </kendo-numerictextbox>\r\n                                                                            <i class=\"bar\"></i>\r\n                                                                        </div>\r\n                                                                    </div>\r\n                                                                </div>\r\n                                                            </div>\r\n                                                        </div>\r\n                                                    </div>\r\n                                                </div>\r\n                                            </div>\r\n                                        </div>\r\n                                    </div>\r\n                                    <div class=\"row\">\r\n                                        <div class=\"col-xs-12\">\r\n                                            <h5 class=\"h5\"> <span>To  </span>  </h5>\r\n                                        </div>\r\n                                        <div class=\"col-xs-12 col-sm-12 or-operator-wrap\">\r\n                                            <div class=\"row\">\r\n                                                <div class=\"col-xs-12 col-sm-4\">\r\n                                                    <div class=\"form-group\">\r\n                                                        <div class=\"mask-text cust-widget cust-text-focus\">\r\n                                                            <kendo-numerictextbox name=\"toGrossProceedsAmount\" [value]=\"entity.toGrossProceedsAmount\" [format]=\"'n2'\" [min]=\"0.00\" [max]=\"999999999999.99\" [autoCorrect]=\"true\" [step]=\"0.01\" [(ngModel)]=\"entity.toGrossProceedsAmount\">\r\n                                                            </kendo-numerictextbox>\r\n                                                            <label class=\"control-label\">{{localVariables.caption}}of  </label>\r\n                                                            <i class=\"bar\"></i>\r\n                                                        </div>\r\n                                                    </div>\r\n                                                    <span class=\"or-operator\">\r\n                                                        <strong>OR</strong>\r\n                                                    </span>\r\n                                                </div>\r\n                                                <div class=\"col-xs-12 col-sm-8\">\r\n                                                    <div class=\"row\">\r\n                                                        <div class=\"col-xs-6\">\r\n                                                            <div class=\"form-group\">\r\n                                                                <div class=\"mask-text\">\r\n                                                                    <autocompletelist [(AutodataSource)]=\"breakevenEventTypeData\" (onValueChange)=\"onGrossProceedsToChange($event)\" [istoggle]=\"'true'\" class=\"cust-widget\" [Disabled]=\"entity.ctype =='NET' || entity.ctype =='GROSS'\" [selectedValue]=\"localVariables.selectedGrossProceedsTo\"></autocompletelist>\r\n                                                                    <label class=\"control-label\">{{localVariables.caption}} at </label>\r\n                                                                    <i class=\"bar\"></i>\r\n                                                                </div>\r\n                                                            </div>\r\n                                                        </div>\r\n                                                        <div class=\"col-xs-6\">\r\n                                                            <div class=\"row\">\r\n                                                                <div class=\"col-xs-6\">\r\n                                                                    <div class=\"form-group\">\r\n                                                                        <div class=\"mask-text\">\r\n                                                                            <autocompletelist name=\"toActionCode\" [(AutodataSource)]=\"plusTimesTypeData\" (onValueChange)=\"onPlusTimesToChange($event)\" [istoggle]=\"'true'\" class=\"cust-widget\" [Disabled]=\"entity.ctype =='NET' || entity.ctype =='GROSS'\" [selectedValue]=\"entity.toActionCode\"></autocompletelist>\r\n                                                                            <label class=\"control-label\"> Plus / Times </label>\r\n                                                                            <i class=\"bar\"></i>\r\n                                                                        </div>\r\n                                                                    </div>\r\n                                                                </div>\r\n                                                                <div class=\"col-xs-6\">\r\n                                                                    <div class=\"form-group\">\r\n                                                                        <div class=\"mask-text cust-widget cust-text-focus\">\r\n                                                                            <kendo-numerictextbox name=\"toPlusAmount\" [value]=\"entity.toPlusAmount\" [format]=\"'n2'\" [min]=\"0.00\" [max]=\"999999999999.99\" [autoCorrect]=\"true\" [step]=\"0.01\" [(ngModel)]=\"entity.toPlusAmount\">\r\n                                                                            </kendo-numerictextbox>\r\n                                                                            <i class=\"bar\"></i>\r\n                                                                        </div>\r\n                                                                    </div>\r\n                                                                </div>\r\n                                                            </div>\r\n                                                        </div>\r\n                                                    </div>\r\n                                                </div>\r\n                                            </div>\r\n                                        </div>\r\n                                    </div>\r\n                                </div>\r\n                                <div class=\"row\">\r\n                                    <div class=\"col-xs-12\">\r\n                                        <h5 class=\"h5\"><span> Participant Share Label  </span></h5>\r\n                                    </div>\r\n                                    <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                                        <div class=\"form-group\">\r\n                                            <div class=\"mask-text\">\r\n                                                <input type=\"text\" name=\"Label1\" inputfocus [(ngModel)]=\"entity.labelLine1\" readonly />\r\n                                                <label class=\"control-label\">Label Line 1</label>\r\n                                                <i class=\"bar\"></i>\r\n                                            </div>\r\n                                        </div>\r\n                                    </div>\r\n                                    <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                                        <div class=\"form-group\">\r\n                                            <div class=\"mask-text\">\r\n                                                <input type=\"text\" name=\"Label2\" inputfocus [(ngModel)]=\"entity.labelLine2\" readonly />\r\n                                                <label class=\"control-label\">Label Line 2</label>\r\n                                                <i class=\"bar\"></i>\r\n                                            </div>\r\n                                        </div>\r\n                                    </div>\r\n                                    <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                                        <div class=\"form-group\">\r\n                                            <div class=\"mask-text\">\r\n                                                <input type=\"text\" name=\"Label3\" inputfocus [(ngModel)]=\"entity.labelLine3\" readonly />\r\n                                                <label class=\"control-label\">Label Line 3</label>\r\n                                                <i class=\"bar\"></i>\r\n                                            </div>\r\n                                        </div>\r\n                                    </div>\r\n                                </div>\r\n                            </div>\r\n                        </form>\r\n                    </div>\r\n                </div>\r\n                <div class=\"kendo-panel-footer text-right\" [hidden]=\"!togglePanel.showPanelUpdate\">\r\n                    <savecancelbuttonpanel [disableSaveButton]=\"disableSaveButton\" (onSaveClick)=\"onClickSave()\" (onCancelClick)=\"closeChild()\"></savecancelbuttonpanel>\r\n                </div>\r\n            </div>\r\n        </split-area>\r\n    </split>\r\n</div>\r\n<kendo-dialog title=\"Select Item\" *ngIf=\"isOpenSearch\" (close)=\"closeSearch()\" class=\"cust-kendo-dialog edit-dialog lg-dialog\" [ngDraggable]=\"draggable\" [handle]=\"myHandle\">\r\n    <div class=\"dlg-draggable \" #myHandle>\r\n    </div>\r\n    <glitemcodesearch [GLIndicator]=\"0\" [statementId]=\"localVariables.stmtId\" [GLSearchModuleType]=\"2\" (onselGLItemRow)=\"onSelGLItemRow($event)\" (ondblClickGLItemRow)=\"onDblClickGLItemRow($event)\"></glitemcodesearch>\r\n    <div class=\"cust-kendo-dialog-buttons\">\r\n        <div class=\"text-right\">\r\n            <button class=\"k-button k-primary\" (click)=\"onClickFlyoffOk()\">OK</button>\r\n            <button class=\"k-button\" (click)=\"closeSearch()\">Cancel</button>\r\n        </div>\r\n    </div>\r\n</kendo-dialog>\r\n<loader *ngIf=\"isLoading\"></loader>";

/***/ })

});
//# sourceMappingURL=16-chunk.js.map