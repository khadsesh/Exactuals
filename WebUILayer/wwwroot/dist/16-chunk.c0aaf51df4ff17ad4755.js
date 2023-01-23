webpackJsonp([16],{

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

/***/ 1899:
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "a", function() { return ContractStatementTVComponent; });
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_0__angular_component__ = __webpack_require__(49);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_1__providers_providers_component__ = __webpack_require__(7);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_2__kendo_component__ = __webpack_require__(66);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_3__config_global_settings__ = __webpack_require__(25);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_4_ng2_toastr_ng2_toastr__ = __webpack_require__(11);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_4_ng2_toastr_ng2_toastr___default = __webpack_require__.n(__WEBPACK_IMPORTED_MODULE_4_ng2_toastr_ng2_toastr__);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_5_rxjs_observable_forkJoin__ = __webpack_require__(118);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_5_rxjs_observable_forkJoin___default = __webpack_require__.n(__WEBPACK_IMPORTED_MODULE_5_rxjs_observable_forkJoin__);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_6__stmtwizardbase_component__ = __webpack_require__(1710);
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







var ContractStatementTVComponent = (function (_super) {
    __extends(ContractStatementTVComponent, _super);
    function ContractStatementTVComponent(_router, autoService, aservice, _message, toastr, vcr, toastrOptions, globalSettings, service, zone) {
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
        _this.isOpenUpdatePercent = false;
        _this.isOpenUpdateInterest = false;
        _this.isOpenAssignProd = false;
        _this.GridModel = [{ field: 'obligationNbr', title: 'Statement Number', width: 100, filterable: true, },
            { field: 'stmtDesc', title: 'Statement Name', width: 100, filterable: true, },
            { field: 'sameAsStmtId', title: 'Same as Stmt', width: 100, filterable: true, },
            { field: 'rollUp', title: 'Rollup to Stmt', width: 100, filterable: true, },
            { field: 'productTitle', title: 'Product', width: 150, filterable: true, },
            { field: 'allocPct', title: 'Pct to Apply', width: 100, filterable: true, format: '{0:n2}', filter: 'numeric' },
            { field: 'stmtPct', title: 'Contract Episodes(Hrs)', width: 100, filterable: true, format: '{0:n2}', filter: 'numeric' },
            { field: 'actualPct', title: 'Actual Episodes(Hrs)', width: 100, filterable: true, format: '{0:n2}', filter: 'numeric' },
            { field: 'likeStmt', title: 'Like Statement ', width: 100, filterable: true, },
            { field: 'feeTemplate', title: 'Fee Template', width: 100, filterable: true, }];
        _this.entity = new Entity();
        _this.autoDataSource = new AutoDataSource();
        _this.localVariables = new LocalVariables();
        return _this;
    }
    ContractStatementTVComponent.prototype.ngOnInit = function () {
        this.overrideActualAccessControl(true, false, true);
        this.setWindowAccessId(this.globalSettings);
        this.SetSpliterHeight(window.innerHeight);
        this.isLoading = true;
        this.getStmtWizardLocalStorage();
        this.fillAutoCompleteAndGrid();
        this.listItems = this.getMultiStateProgressBarList("TV", 2);
    };
    ContractStatementTVComponent.prototype.ngDoCheck = function () {
        this.SetSpliterHeight(window.innerHeight - this.naturalSrce);
        this.windowCurrentHeight = window.innerHeight;
        this.config.height = this.setGridViewHeight(50);
    };
    ContractStatementTVComponent.prototype.getNaturalSourceHeight = function (e) {
        this.naturalSrce = e;
    };
    ContractStatementTVComponent.prototype.setEntity = function () {
        this.entity.contractId = this.stmtWizardDetails.contractId;
        this.entity.wizardId = this.stmtWizardDetails.wizardId;
    };
    ContractStatementTVComponent.prototype.onRollupToTypeDataChange = function (value) {
        this.localVariables.selectedRollupTo = this.getItemData(this.autoDataSource.rollupToTypeData, value, null);
        this.entity.rollUpStmtId = value;
    };
    ContractStatementTVComponent.prototype.onSameTermAsTypeDataChange = function (value) {
        this.localVariables.selectedSameTermAs = this.getItemData(this.autoDataSource.sameTermAsTypeData, value, null);
        this.entity.sameAsStmtId = value;
    };
    ContractStatementTVComponent.prototype.onLikeStatementTypeDataChange = function (value) {
        this.localVariables.selectedLikeStatement = this.getItemData(this.autoDataSource.likeStatementTypeData, value, null);
        this.entity.likeStmtId = value;
    };
    ContractStatementTVComponent.prototype.onStatementTypeDataChange = function (value) {
        this.localVariables.selectedStatementTemplate = this.getItemData(this.autoDataSource.statementTemplateTypeData, value, null);
        this.entity.stmtId = value;
    };
    ContractStatementTVComponent.prototype.onFeeTemplateTypeDataChange = function (value) {
        this.localVariables.selectedFeeTemplate = this.getItemData(this.autoDataSource.feeTemplateTypeData, value, null);
        this.entity.feeTemplateId = value;
    };
    ContractStatementTVComponent.prototype.postSelectedRecord = function () {
        this.localVariables.selectedRollupTo = this.getItemData(this.autoDataSource.rollupToTypeData, this.entity.rollUpStmtId, null);
        this.localVariables.selectedSameTermAs = this.getItemData(this.autoDataSource.sameTermAsTypeData, this.entity.sameAsStmtId, null);
        this.localVariables.selectedLikeStatement = this.getItemData(this.autoDataSource.likeStatementTypeData, this.entity.likeStmtId, null);
        this.localVariables.selectedStatementTemplate = this.getItemData(this.autoDataSource.statementTemplateTypeData, this.entity.stmtId, null);
        this.localVariables.selectedFeeTemplate = this.getItemData(this.autoDataSource.feeTemplateTypeData, this.entity.feeTemplateId, null);
    };
    ContractStatementTVComponent.prototype.postInsertUpdateGrid = function () {
        this.setEntity();
        this.getGridData({ wizardId: this.entity.wizardId });
    };
    ContractStatementTVComponent.prototype.fillAutoCompleteAndGrid = function () {
        var _this = this;
        this.isLoading = true;
        this.setEntity();
        __webpack_require__.i(__WEBPACK_IMPORTED_MODULE_5_rxjs_observable_forkJoin__["forkJoin"])([this.service.SearchData({ wizardId: this.entity.wizardId }, this.controllerName),
            this.autoService.GetListItemData({ itemValue: this.entity.wizardId }, "GetRollupToList"),
            this.autoService.GetListItemData({ itemValue: this.entity.wizardId }, "GetSameTermAsList"),
            this.autoService.GetListItemData({ itemValue: this.entity.contractId }, "GetExistingStmtList"),
            this.autoService.GetListItemData({ itemValue: this.entity.contractId }, "GetTemplateList"),
            this.autoService.GetListItemData({}, "GetFeeTemplateList")
        ]).subscribe(function (results) {
            _this.bindGrid(results[0]);
            _this.autoDataSource.rollupToTypeData = results[1].json();
            _this.autoDataSource.sameTermAsTypeData = results[2].json();
            _this.autoDataSource.likeStatementTypeData = results[3].json();
            _this.autoDataSource.statementTemplateTypeData = results[4].json();
            _this.autoDataSource.feeTemplateTypeData = results[5].json();
            _this.isLoading = false;
        }, function (error) {
            _this.isLoading = false;
        });
    };
    ContractStatementTVComponent.prototype.postonSelectGridRow = function (e) {
        this.getGridSelectedRecord({ wizardTvStmtId: this.entity.wizardTvStmtId });
        this.localVariables.wizardInterestItemId = this.entity.wizardInterestItemId;
        this.localVariables.stmtTypeCode = this.entity.stmtTypeCode;
        this.localVariables.stmtId = this.entity.stmtId;
        this.localVariables.wizardTvStmtId = this.entity.wizardTvStmtId;
        this.localVariables.productId = this.entity.productId;
    };
    ContractStatementTVComponent.prototype.postonDoubleClickGridRow = function (e) {
        this.getGridSelectedRecord({ wizardTvStmtId: this.entity.wizardTvStmtId });
        this.localVariables.wizardTvStmtId = this.entity.wizardTvStmtId;
    };
    ContractStatementTVComponent.prototype.onClickSave = function () {
        this.entity.wizardTvStmtId = this.localVariables.wizardTvStmtId;
        this.onClickSaveRecord(this.entity);
    };
    ContractStatementTVComponent.prototype.onClickBack = function () {
        this.onBackClick('/participation/setup-contract-stmt-wizard', this.globalSettings, this.zone);
    };
    ContractStatementTVComponent.prototype.onClickCancel = function () {
        this.setEntity();
        this.onCancelClick(this.entity.wizardId, this.entity.contractId, this.globalSettings, this.zone);
    };
    ContractStatementTVComponent.prototype.closeChild = function () {
        this.close();
        if (this.selectedRow)
            this.onSelectGridRow(this.selectedRow);
    };
    ContractStatementTVComponent.prototype.onClickUpdPercent = function () {
        if (this.checkSeasonSelection()) {
            if (this.localVariables.productId == 0 || !this.localVariables.productId) {
                this.showMessage('Product not assigned yet. Please select a season which has a product assigned to it.');
                return false;
            }
            this.isOpenUpdatePercent = true;
        }
    };
    ContractStatementTVComponent.prototype.onClickAssignProd = function () {
        if (this.checkSeasonSelection())
            this.isOpenAssignProd = true;
    };
    ContractStatementTVComponent.prototype.checkSeasonSelection = function () {
        if (!this.selectedRow) {
            this.showMessage('Please select a Season');
            return false;
        }
        if (this.localVariables.stmtTypeCode != 'SEASON') {
            this.showMessage('Can assign/update product only to a Season statement. Please select a Season');
            return false;
        }
        return true;
    };
    ContractStatementTVComponent.prototype.onClickUpdInterest = function () {
        if (!this.selectedRow) {
            this.showMessage('Please select a Statement');
            return false;
        }
        if (this.entity.sameAsStmtId != 0 && this.entity.sameAsStmtId) {
            this.showMessage('Cannot update interest when the selected statement is same as another statement');
            return false;
        }
        if (this.localVariables.wizardInterestItemId == 0 || !this.localVariables.wizardInterestItemId) {
            this.showMessage('No interest item defined for this statement. Please select a statement which uses an interest item');
            return false;
        }
        this.isOpenUpdateInterest = true;
    };
    ContractStatementTVComponent.prototype.onClickCancelDialog = function () {
        this.isOpenUpdatePercent = false;
        this.isOpenAssignProd = false;
        this.isOpenUpdateInterest = false;
    };
    ContractStatementTVComponent.prototype.onSaveSuccess = function () {
        this.onClickCancelDialog();
        this.postInsertUpdateGrid();
    };
    ContractStatementTVComponent.prototype.onClickNext = function () {
        this.onNextClick('/participation/setup-contract-gross-stmt-terms', this.globalSettings, this.zone);
    };
    return ContractStatementTVComponent;
}(__WEBPACK_IMPORTED_MODULE_6__stmtwizardbase_component__["a" /* StatementWizardBase */]));
ContractStatementTVComponent = __decorate([
    __webpack_require__.i(__WEBPACK_IMPORTED_MODULE_0__angular_component__["k" /* Component */])({
        selector: 'contractstmttv',
        template: __webpack_require__(2264),
        host: { '(window:resize)': 'onWindowResize($event)' }
    }),
    __metadata("design:paramtypes", [typeof (_a = typeof __WEBPACK_IMPORTED_MODULE_0__angular_component__["l" /* Router */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_0__angular_component__["l" /* Router */]) === "function" && _a || Object, typeof (_b = typeof __WEBPACK_IMPORTED_MODULE_1__providers_providers_component__["c" /* AutocompleteService */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_1__providers_providers_component__["c" /* AutocompleteService */]) === "function" && _b || Object, typeof (_c = typeof __WEBPACK_IMPORTED_MODULE_1__providers_providers_component__["a" /* AuthenticationService */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_1__providers_providers_component__["a" /* AuthenticationService */]) === "function" && _c || Object, typeof (_d = typeof __WEBPACK_IMPORTED_MODULE_2__kendo_component__["j" /* DialogService */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_2__kendo_component__["j" /* DialogService */]) === "function" && _d || Object, typeof (_e = typeof __WEBPACK_IMPORTED_MODULE_4_ng2_toastr_ng2_toastr__["ToastsManager"] !== "undefined" && __WEBPACK_IMPORTED_MODULE_4_ng2_toastr_ng2_toastr__["ToastsManager"]) === "function" && _e || Object, typeof (_f = typeof __WEBPACK_IMPORTED_MODULE_0__angular_component__["m" /* ViewContainerRef */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_0__angular_component__["m" /* ViewContainerRef */]) === "function" && _f || Object, typeof (_g = typeof __WEBPACK_IMPORTED_MODULE_4_ng2_toastr_ng2_toastr__["ToastOptions"] !== "undefined" && __WEBPACK_IMPORTED_MODULE_4_ng2_toastr_ng2_toastr__["ToastOptions"]) === "function" && _g || Object, typeof (_h = typeof __WEBPACK_IMPORTED_MODULE_3__config_global_settings__["a" /* GlobalSettings */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_3__config_global_settings__["a" /* GlobalSettings */]) === "function" && _h || Object, typeof (_j = typeof __WEBPACK_IMPORTED_MODULE_1__providers_providers_component__["b" /* ParisDBService */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_1__providers_providers_component__["b" /* ParisDBService */]) === "function" && _j || Object, typeof (_k = typeof __WEBPACK_IMPORTED_MODULE_0__angular_component__["o" /* NgZone */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_0__angular_component__["o" /* NgZone */]) === "function" && _k || Object])
], ContractStatementTVComponent);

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
var AutoDataSource = (function () {
    function AutoDataSource() {
    }
    return AutoDataSource;
}());
var _a, _b, _c, _d, _e, _f, _g, _h, _j, _k;


/***/ }),

/***/ 1900:
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
Object.defineProperty(__webpack_exports__, "__esModule", { value: true });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "ContractStatementTVModule", function() { return ContractStatementTVModule; });
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_0__angular_component__ = __webpack_require__(49);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_1__common_participationcommon_module__ = __webpack_require__(1709);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_2__kendo_component__ = __webpack_require__(66);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_3__common_pariscommon_Module__ = __webpack_require__(422);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_4__directives_parisdirective_module__ = __webpack_require__(423);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_5__common_loader_module__ = __webpack_require__(253);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_6__flyoffsearch_flyoffsearch_module__ = __webpack_require__(820);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_7__stmtwizardcontractstmttv_component__ = __webpack_require__(1899);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_8__stmtwizardtvupdatepercent_component__ = __webpack_require__(1912);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_9__stmtwizardtvupdateinterest_component__ = __webpack_require__(1911);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_10__stmtwizardtvproductassign_component__ = __webpack_require__(1910);
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};











var ContractStatementTVModule = (function () {
    function ContractStatementTVModule() {
    }
    return ContractStatementTVModule;
}());
ContractStatementTVModule = __decorate([
    __webpack_require__.i(__WEBPACK_IMPORTED_MODULE_0__angular_component__["a" /* NgModule */])({
        declarations: [__WEBPACK_IMPORTED_MODULE_7__stmtwizardcontractstmttv_component__["a" /* ContractStatementTVComponent */], __WEBPACK_IMPORTED_MODULE_8__stmtwizardtvupdatepercent_component__["a" /* StmtwizardtvupdatepercentComponent */], __WEBPACK_IMPORTED_MODULE_9__stmtwizardtvupdateinterest_component__["a" /* StmtWizardTvUpdateInterestComponent */], __WEBPACK_IMPORTED_MODULE_10__stmtwizardtvproductassign_component__["a" /* StmtwizardTVProductAssignComponent */]],
        imports: [__WEBPACK_IMPORTED_MODULE_0__angular_component__["b" /* FormsModule */], __WEBPACK_IMPORTED_MODULE_0__angular_component__["c" /* CommonModule */], __WEBPACK_IMPORTED_MODULE_0__angular_component__["d" /* AngularSplitModule */], __WEBPACK_IMPORTED_MODULE_0__angular_component__["e" /* AngularDraggableModule */],
            __WEBPACK_IMPORTED_MODULE_2__kendo_component__["a" /* InputsModule */], __WEBPACK_IMPORTED_MODULE_2__kendo_component__["b" /* ButtonsModule */], __WEBPACK_IMPORTED_MODULE_2__kendo_component__["d" /* DatePickerModule */], __WEBPACK_IMPORTED_MODULE_2__kendo_component__["c" /* DialogModule */], __WEBPACK_IMPORTED_MODULE_2__kendo_component__["e" /* ExcelModule */], __WEBPACK_IMPORTED_MODULE_2__kendo_component__["f" /* GridModule */], __WEBPACK_IMPORTED_MODULE_2__kendo_component__["g" /* AutoCompleteModule */], __WEBPACK_IMPORTED_MODULE_2__kendo_component__["h" /* PDFExportModule */],
            __WEBPACK_IMPORTED_MODULE_6__flyoffsearch_flyoffsearch_module__["a" /* FlyoffSearchModule */], __WEBPACK_IMPORTED_MODULE_3__common_pariscommon_Module__["a" /* ParisCommonModule */], __WEBPACK_IMPORTED_MODULE_4__directives_parisdirective_module__["a" /* ParisDirectiveModule */], __WEBPACK_IMPORTED_MODULE_5__common_loader_module__["a" /* LoaderModule */], __WEBPACK_IMPORTED_MODULE_1__common_participationcommon_module__["a" /* ParticipationCommonModule */], __WEBPACK_IMPORTED_MODULE_0__angular_component__["f" /* RouterModule */].forChild([{ path: '', component: __WEBPACK_IMPORTED_MODULE_7__stmtwizardcontractstmttv_component__["a" /* ContractStatementTVComponent */] }])],
        exports: [__WEBPACK_IMPORTED_MODULE_7__stmtwizardcontractstmttv_component__["a" /* ContractStatementTVComponent */], __WEBPACK_IMPORTED_MODULE_8__stmtwizardtvupdatepercent_component__["a" /* StmtwizardtvupdatepercentComponent */], __WEBPACK_IMPORTED_MODULE_9__stmtwizardtvupdateinterest_component__["a" /* StmtWizardTvUpdateInterestComponent */], __WEBPACK_IMPORTED_MODULE_10__stmtwizardtvproductassign_component__["a" /* StmtwizardTVProductAssignComponent */]]
    })
], ContractStatementTVModule);



/***/ }),

/***/ 1910:
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "a", function() { return StmtwizardTVProductAssignComponent; });
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_0__angular_component__ = __webpack_require__(49);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_1__providers_providers_component__ = __webpack_require__(7);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_2__progress_kendo_angular_dialog__ = __webpack_require__(21);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_3__config_global_settings__ = __webpack_require__(25);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_4_ng2_toastr_ng2_toastr__ = __webpack_require__(11);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_4_ng2_toastr_ng2_toastr___default = __webpack_require__.n(__WEBPACK_IMPORTED_MODULE_4_ng2_toastr_ng2_toastr__);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_5_rxjs_observable_forkJoin__ = __webpack_require__(118);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_5_rxjs_observable_forkJoin___default = __webpack_require__.n(__WEBPACK_IMPORTED_MODULE_5_rxjs_observable_forkJoin__);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_6__common_constants__ = __webpack_require__(13);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_7__stmtwizardbase_component__ = __webpack_require__(1710);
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








var StmtwizardTVProductAssignComponent = (function (_super) {
    __extends(StmtwizardTVProductAssignComponent, _super);
    function StmtwizardTVProductAssignComponent(_router, autoService, aservice, _message, toastr, vcr, toastrOptions, globalSettings, service, zone) {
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
        _this.onSaveSuccess = new __WEBPACK_IMPORTED_MODULE_0__angular_component__["h" /* EventEmitter */]();
        _this.onclickCancel = new __WEBPACK_IMPORTED_MODULE_0__angular_component__["h" /* EventEmitter */]();
        _this.entity = new Entity();
        _this.controllerName = 'StmtWizardTVProductAssign';
        _this.isLoading = true;
        return _this;
    }
    StmtwizardTVProductAssignComponent.prototype.ngOnInit = function () {
        var _this = this;
        this.getStmtWizardLocalStorage();
        this.setEntity();
        this.autoService.GetListItemData({ ItemValue: this.entity.contractId, ItemData: this.entity.wizardTVStmtId, Sort: 'SEASON-DDLB' }, "GetAssignProductSeasonList").subscribe(function (result) {
            _this.seasonList = result.json();
            _this.isLoading = false;
        }, function (errData) { _this.isLoading = false; });
        this.getAssignUnassignRecord();
    };
    StmtwizardTVProductAssignComponent.prototype.setEntity = function () {
        this.entity.contractId = this.stmtWizardDetails.contractId;
        this.entity.wizardId = this.stmtWizardDetails.wizardId;
        this.entity.wizardTVStmtId = this.wizardTVStmtId;
    };
    StmtwizardTVProductAssignComponent.prototype.getAssignUnassignRecord = function () {
        var _this = this;
        this.isLoading = true;
        __webpack_require__.i(__WEBPACK_IMPORTED_MODULE_5_rxjs_observable_forkJoin__["forkJoin"])([
            this.service.SearchData({ contractId: this.entity.contractId, wizardTVStmtId: this.entity.wizardTVStmtId, seasonProductId: null, indicator: 'ASSIGNED_PRODUCTS' }, this.controllerName),
            this.service.SearchData({ contractId: this.entity.contractId, wizardTVStmtId: this.entity.wizardTVStmtId, seasonProductId: this.entity.seasonProductId, indicator: this.entity.indicator }, this.controllerName)
        ]).subscribe(function (results) {
            _this.bindAssignList(results[0]);
            _this.bindUnassignList(results[1]);
            _this.isLoading = false;
        }, function (errData) { _this.isLoading = false; });
    };
    StmtwizardTVProductAssignComponent.prototype.bindAssignList = function (result) {
        var _this = this;
        if (result.json().message.status) {
            this.mappedProductList = new Array();
            var mappinglst = result.json().entityList;
            mappinglst.forEach(function (d) {
                _this.mappedProductList.push({ itemData: d.productTitle, itemValue: d.productId });
            });
            this.initialMappedProductList = this.mappedProductList.slice();
        }
        else
            this.showMessage(result.json().message.lastUserMessage, __WEBPACK_IMPORTED_MODULE_6__common_constants__["a" /* UserMessages */].showMessageTitle, result.json().message.userMessages);
    };
    StmtwizardTVProductAssignComponent.prototype.bindUnassignList = function (result) {
        var _this = this;
        if (result.json().message.status) {
            this.unMappedProductList = new Array();
            var mappinglst = result.json().entityList;
            mappinglst.forEach(function (d) {
                _this.unMappedProductList.push({ itemData: d.productTitle, itemValue: d.productId });
            });
        }
        else
            this.showMessage(result.json().message.lastUserMessage, __WEBPACK_IMPORTED_MODULE_6__common_constants__["a" /* UserMessages */].showMessageTitle, result.json().message.userMessages);
    };
    StmtwizardTVProductAssignComponent.prototype.onSeasonChange = function (value) {
        if (this.entity.indicator == 'EPISODE') {
            this.entity.seasonProductId = value ? value : null;
            this.entity.selectedSeasonData = value ? this.getItemData(this.seasonList, value, null) : null;
        }
        else {
            this.entity.seasonProductId = null;
            this.entity.selectedSeasonData = null;
        }
        this.getAssignUnassignRecord();
    };
    StmtwizardTVProductAssignComponent.prototype.onRdClickSeries = function () {
        this.entity.indicator = 'SERIES';
        this.onSeasonChange(null);
    };
    StmtwizardTVProductAssignComponent.prototype.onRdClickSeason = function () {
        this.entity.indicator = 'SEASON';
        this.onSeasonChange(null);
    };
    StmtwizardTVProductAssignComponent.prototype.onRdClickEpisode = function () {
        this.entity.indicator = 'EPISODE';
        this.getAssignUnassignRecord();
    };
    StmtwizardTVProductAssignComponent.prototype.onClickSave = function () {
        var _this = this;
        this.isLoading = true;
        this.disableSaveButton = true;
        this.entity.flag = this.ActionFlags.Add;
        var leftItems = this.differenceWith(this.initialMappedProductList, this.mappedProductList, "itemValue");
        var rightItems = this.differenceWith(this.mappedProductList, this.initialMappedProductList, "itemValue");
        this.entity.assignRemoveDetail = [];
        leftItems.forEach(function (d) { _this.entity.assignRemoveDetail.push({ status: "U", productId: d.itemValue }); });
        rightItems.forEach(function (d) { _this.entity.assignRemoveDetail.push({ status: "A", productId: d.itemValue }); });
        this.service.InsertUpdateData(this.entity, this.controllerName).subscribe(function (result) {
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
    StmtwizardTVProductAssignComponent.prototype.closeChild = function () {
        this.onclickCancel.emit();
    };
    return StmtwizardTVProductAssignComponent;
}(__WEBPACK_IMPORTED_MODULE_7__stmtwizardbase_component__["a" /* StatementWizardBase */]));
__decorate([
    __webpack_require__.i(__WEBPACK_IMPORTED_MODULE_0__angular_component__["i" /* Input */])('wizardTVStmtId'),
    __metadata("design:type", Object)
], StmtwizardTVProductAssignComponent.prototype, "wizardTVStmtId", void 0);
__decorate([
    __webpack_require__.i(__WEBPACK_IMPORTED_MODULE_0__angular_component__["j" /* Output */])('onSaveSuccess'),
    __metadata("design:type", Object)
], StmtwizardTVProductAssignComponent.prototype, "onSaveSuccess", void 0);
__decorate([
    __webpack_require__.i(__WEBPACK_IMPORTED_MODULE_0__angular_component__["j" /* Output */])("onclickCancel"),
    __metadata("design:type", Object)
], StmtwizardTVProductAssignComponent.prototype, "onclickCancel", void 0);
StmtwizardTVProductAssignComponent = __decorate([
    __webpack_require__.i(__WEBPACK_IMPORTED_MODULE_0__angular_component__["k" /* Component */])({
        selector: 'stmtwizardtvproductassign',
        template: __webpack_require__(2270),
        host: { '(window:resize)': 'onWindowResize($event)' }
    }),
    __metadata("design:paramtypes", [typeof (_a = typeof __WEBPACK_IMPORTED_MODULE_0__angular_component__["l" /* Router */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_0__angular_component__["l" /* Router */]) === "function" && _a || Object, typeof (_b = typeof __WEBPACK_IMPORTED_MODULE_1__providers_providers_component__["c" /* AutocompleteService */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_1__providers_providers_component__["c" /* AutocompleteService */]) === "function" && _b || Object, typeof (_c = typeof __WEBPACK_IMPORTED_MODULE_1__providers_providers_component__["a" /* AuthenticationService */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_1__providers_providers_component__["a" /* AuthenticationService */]) === "function" && _c || Object, typeof (_d = typeof __WEBPACK_IMPORTED_MODULE_2__progress_kendo_angular_dialog__["d" /* DialogService */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_2__progress_kendo_angular_dialog__["d" /* DialogService */]) === "function" && _d || Object, typeof (_e = typeof __WEBPACK_IMPORTED_MODULE_4_ng2_toastr_ng2_toastr__["ToastsManager"] !== "undefined" && __WEBPACK_IMPORTED_MODULE_4_ng2_toastr_ng2_toastr__["ToastsManager"]) === "function" && _e || Object, typeof (_f = typeof __WEBPACK_IMPORTED_MODULE_0__angular_component__["m" /* ViewContainerRef */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_0__angular_component__["m" /* ViewContainerRef */]) === "function" && _f || Object, typeof (_g = typeof __WEBPACK_IMPORTED_MODULE_4_ng2_toastr_ng2_toastr__["ToastOptions"] !== "undefined" && __WEBPACK_IMPORTED_MODULE_4_ng2_toastr_ng2_toastr__["ToastOptions"]) === "function" && _g || Object, typeof (_h = typeof __WEBPACK_IMPORTED_MODULE_3__config_global_settings__["a" /* GlobalSettings */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_3__config_global_settings__["a" /* GlobalSettings */]) === "function" && _h || Object, typeof (_j = typeof __WEBPACK_IMPORTED_MODULE_1__providers_providers_component__["b" /* ParisDBService */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_1__providers_providers_component__["b" /* ParisDBService */]) === "function" && _j || Object, typeof (_k = typeof __WEBPACK_IMPORTED_MODULE_0__angular_component__["o" /* NgZone */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_0__angular_component__["o" /* NgZone */]) === "function" && _k || Object])
], StmtwizardTVProductAssignComponent);

var Entity = (function () {
    function Entity() {
        this.indicator = 'SERIES';
        this.assignRemoveDetail = [];
    }
    return Entity;
}());
var _a, _b, _c, _d, _e, _f, _g, _h, _j, _k;


/***/ }),

/***/ 1911:
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "a", function() { return StmtWizardTvUpdateInterestComponent; });
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_0__angular_component__ = __webpack_require__(49);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_1__providers_providers_component__ = __webpack_require__(7);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_2__kendo_component__ = __webpack_require__(66);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_3__config_global_settings__ = __webpack_require__(25);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_4_ng2_toastr_ng2_toastr__ = __webpack_require__(11);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_4_ng2_toastr_ng2_toastr___default = __webpack_require__.n(__WEBPACK_IMPORTED_MODULE_4_ng2_toastr_ng2_toastr__);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_5__common_constants__ = __webpack_require__(13);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_6__providers_AutocompleteService__ = __webpack_require__(821);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_7__stmtwizardbase_component__ = __webpack_require__(1710);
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









var StmtWizardTvUpdateInterestComponent = (function (_super) {
    __extends(StmtWizardTvUpdateInterestComponent, _super);
    function StmtWizardTvUpdateInterestComponent(_router, autoService, aservice, _message, toastr, vcr, toastrOptions, globalSettings, service, zone) {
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
        _this.onSaveSuccess = new __WEBPACK_IMPORTED_MODULE_0__angular_component__["h" /* EventEmitter */]();
        _this.onClickCancel = new __WEBPACK_IMPORTED_MODULE_0__angular_component__["h" /* EventEmitter */]();
        _this.entity = new Entity();
        _this.localvariables = new LocalVariables();
        _this.autoDataSource = new AutoDataSource();
        return _this;
    }
    StmtWizardTvUpdateInterestComponent.prototype.ngOnInit = function () {
        this.overrideActualAccessControl(true, false, true);
        this.setWindowAccessId(this.globalSettings);
        this.fillAutoCompleteAndGetDetail();
    };
    StmtWizardTvUpdateInterestComponent.prototype.fillAutoCompleteAndGetDetail = function () {
        var _this = this;
        this.isLoading = true;
        __webpack_require__.i(__WEBPACK_IMPORTED_MODULE_8_rxjs_observable_forkJoin__["forkJoin"])([this.autoService.GetListItemData({ itemData: "INT_RPT_FORMAT", itemValue: 1 }, __WEBPACK_IMPORTED_MODULE_5__common_constants__["h" /* ApiActionName */].GetMarketSystemCodeDescriptionList),
            this.autoService.GetListItemData({ sortOrder: 3 }, "GetInterestRateFreqList"),
            this.autoService.GetListItemData({}, "GetMaxOperatorList"),
            this.service.SearchDataForDetail({ WizardInterestItemId: this.WizardInterestItemId, StmtId: this.StmtId }, "StmtWizardTVUpdateInterest")]).subscribe(function (results) {
            _this.autoDataSource.reportFormatTypeData = results[0].json();
            _this.autoDataSource.indexTypeData = results[1].json();
            _this.autoDataSource.operatorTypeData = results[2].json();
            _this.entity = results[3].json().entity;
            _this.postFillResults();
        }, function (error) {
            _this.isLoading = false;
        });
    };
    StmtWizardTvUpdateInterestComponent.prototype.postFillResults = function () {
        this.isLoading = true;
        this.localvariables.recoupedDate = this.ConvertToDateFormat(this.entity.recoupedDate);
        this.onIndexChange(this.entity.financialIndexCode);
        this.onReportFormatChange(this.entity.reportFormatCode);
        if (this.entity.directCost) {
            if (this.entity.directCost.split("~")[1])
                this.localvariables.applyRedDirectCost = true;
            this.entity.directCost = this.entity.directCost.split("~")[0];
        }
        if (this.entity.directCostAdmFee) {
            if (this.entity.directCostAdmFee.split("~")[1])
                this.localvariables.applyRedDirectCostAdmFee = true;
            this.entity.directCostAdmFee = this.entity.directCostAdmFee.split("~")[0];
        }
        if (this.entity.grossPart) {
            if (this.entity.grossPart.split("~")[1])
                this.localvariables.applyRedGrossPart = true;
            this.entity.grossPart = this.entity.grossPart.split("~")[0];
        }
        if (this.entity.grossPartAdmFee) {
            if (this.entity.grossPartAdmFee.split("~")[1])
                this.localvariables.applyRedGrossPartAdmFee = true;
            this.entity.grossPartAdmFee = this.entity.grossPartAdmFee.split("~")[0];
        }
        if (this.entity.producerShare) {
            if (this.entity.producerShare.split("~")[1])
                this.localvariables.applyRedProducerShare = true;
            this.entity.producerShare = this.entity.producerShare.split("~")[0];
        }
        if (this.entity.producerShareAdj) {
            if (this.entity.producerShareAdj.split("~")[1])
                this.localvariables.applyRedProducerShareAdj = true;
            this.entity.producerShareAdj = this.entity.producerShareAdj.split("~")[0];
        }
        if (this.entity.overBudgetCostNoInt) {
            if (this.entity.overBudgetCostNoInt.split("~")[1])
                this.localvariables.applyRedOverBudgetCostNoInt = true;
            this.entity.overBudgetCostNoInt = this.entity.overBudgetCostNoInt.split("~")[0];
        }
        if (this.entity.directCostAdmRate) {
            if (this.entity.directCostAdmRate.split("~")[1])
                this.localvariables.applyRedDirectCostAdmRate = true;
            this.entity.directCostAdmRate = this.entity.directCostAdmRate.split("~")[0];
        }
        if (this.entity.grossPartAdmRate) {
            if (this.entity.grossPartAdmRate.split("~")[1])
                this.localvariables.applyRedGrossPartAdmRate = true;
            this.entity.grossPartAdmRate = this.entity.grossPartAdmRate.split("~")[0];
        }
        if (this.entity.termDealCosts) {
            if (this.entity.termDealCosts.split("~")[1])
                this.localvariables.applyRedTermDealCosts = true;
            this.entity.termDealCosts = this.entity.termDealCosts.split("~")[0];
        }
        if (this.entity.termDealAdmFee) {
            if (this.entity.termDealAdmFee.split("~")[1])
                this.localvariables.applyRedTermDealAdmFee = true;
            this.entity.termDealAdmFee = this.entity.termDealAdmFee.split("~")[0];
        }
        if (this.entity.termDealAdmRate) {
            if (this.entity.termDealAdmRate.split("~")[1])
                this.localvariables.applyRedTermDealAdmRate = true;
            this.entity.termDealAdmRate = this.entity.termDealAdmRate.split("~")[0];
        }
    };
    StmtWizardTvUpdateInterestComponent.prototype.onIndexChange = function (value) {
        var _this = this;
        this.entity.financialIndexCode = value;
        this.localvariables.selectedIndexData = this.getItemData(this.autoDataSource.indexTypeData, value, null);
        if (this.localvariables.selectedIndexData == "FLAT RATE") {
            this.localvariables.disableFlatRate = false;
            this.localvariables.disableSource = this.localvariables.disableFrequency = true;
            this.entity.indexRateSourceCode = this.entity.indexRateFreqCode = null;
            this.localvariables.selectedSourceData = this.localvariables.selectedFrequencyData = null;
            this.isLoading = false;
        }
        else {
            this.localvariables.disableFlatRate = true;
            this.localvariables.disableSource = this.localvariables.disableFrequency = false;
            this.autoService.GetListItemData({ itemValue: this.entity.financialIndexCode, sortOrder: 1 }, "GetInterestRateFreqList").subscribe(function (result) {
                _this.autoDataSource.frequencyTypeData = result.json();
                _this.onFrequencyChange(_this.autoDataSource.frequencyTypeData[0].itemValue);
            }, function (errData) { _this.isLoading = false; });
        }
    };
    StmtWizardTvUpdateInterestComponent.prototype.onFrequencyChange = function (value) {
        var _this = this;
        this.entity.indexRateFreqCode = value;
        this.localvariables.selectedFrequencyData = this.getItemData(this.autoDataSource.frequencyTypeData, value, null);
        this.autoService.GetListItemData({ itemValue: this.entity.financialIndexCode, itemData: value, sortOrder: 2 }, "GetInterestRateFreqList").subscribe(function (result) {
            _this.autoDataSource.sourceTypeData = result.json();
            _this.onSourceChange(_this.autoDataSource.sourceTypeData[0].itemValue);
            _this.isLoading = false;
        }, function (errData) { _this.isLoading = false; });
    };
    StmtWizardTvUpdateInterestComponent.prototype.onSourceChange = function (value) {
        this.entity.indexRateSourceCode = value;
        this.localvariables.selectedSourceData = this.getItemData(this.autoDataSource.sourceTypeData, value, null);
    };
    StmtWizardTvUpdateInterestComponent.prototype.onReportFormatChange = function (value) {
        this.entity.reportFormatCode = value;
        this.localvariables.selectedReportFormat = this.getItemData(this.autoDataSource.reportFormatTypeData, value, null);
    };
    StmtWizardTvUpdateInterestComponent.prototype.onOperator1Change = function (value) {
        this.entity.marginOperator1 = value;
    };
    StmtWizardTvUpdateInterestComponent.prototype.onOperator2Change = function (value) {
        this.entity.marginOperator2 = value;
    };
    StmtWizardTvUpdateInterestComponent.prototype.onMaxOperator1Change = function (value) {
        this.entity.maxOperator1 = value;
    };
    StmtWizardTvUpdateInterestComponent.prototype.onMaxOperator2Change = function (value) {
        this.entity.maxOperator2 = value;
    };
    StmtWizardTvUpdateInterestComponent.prototype.validateFields = function () {
        var _this = this;
        if (this.entity.flatRate && !this.numberRangeValidation(this.entity.flatRate, 0, 99.9999, "Flat Rate"))
            return false;
        if (!this.entity.marginOperator1 && this.entity.marginRate1) {
            this.showMessage("Margin Operator 1 has to be selected to enter Margin Rate1").subscribe(function (result) {
                _this.setFocusAfterValidation("marginOperator1");
            });
            return false;
        }
        if (this.entity.marginOperator1 && (this.entity.marginRate1 != 0 && !this.entity.marginRate1)) {
            this.showMessage("Margin Rate1 has to be entered if Margin Operator1 is selected").subscribe(function (result) {
                _this.setFocusAfterValidation("marginRate1");
            });
            return false;
        }
        if (!this.entity.marginOperator2 && this.entity.marginRate2) {
            this.showMessage("Margin Operator 2 has to be selected to enter Margin Rate2").subscribe(function (result) {
                _this.setFocusAfterValidation("marginRate2");
            });
            return false;
        }
        if (!this.entity.maxOperator1 && this.entity.maxRate1) {
            this.showMessage("Max Operator 1 has to be selected to enter Max Rate1").subscribe(function (result) {
                _this.setFocusAfterValidation("maxOperator1");
            });
            return false;
        }
        if (this.entity.maxOperator1 && (this.entity.maxRate1 != 0 && !this.entity.maxRate1)) {
            this.showMessage("Max Rate1 has to be entered if Max Operator1 is selected").subscribe(function (result) {
                _this.setFocusAfterValidation("maxRate1");
            });
            return false;
        }
        if (!this.entity.maxOperator2 && this.entity.maxRate2) {
            this.showMessage("Max Operator 2 has to be selected to enter Max Rate2").subscribe(function (result) {
                _this.setFocusAfterValidation("maxOperator2");
            });
            return false;
        }
        if (this.entity.minimumRate && !this.numberRangeValidation(this.entity.minimumRate, 0, 99.9999, "Min Rate"))
            return false;
        if (this.entity.maximumRate && !this.numberRangeValidation(this.entity.maximumRate, 0, 99.9999, "Max Rate"))
            return false;
        if (this.entity.maxRate1 && !this.numberRangeValidation(this.entity.maxRate1, 0, 999.9999, "Max Rate1"))
            return false;
        if (this.entity.maxRate2 && !this.numberRangeValidation(this.entity.maxRate2, 0, 999.9999, "Max Rate2"))
            return false;
        if (this.localvariables.applyRedDirectCost) {
            this.showMessage("Direct Cost Principle Options item is not valid").subscribe(function (result) {
                _this.setFocusAfterValidation("DirectCost", "HTML");
            });
            return false;
        }
        if (this.localvariables.applyRedDirectCostAdmFee) {
            this.showMessage("Direct Cost Administrative Fees item is not valid").subscribe(function (result) {
                _this.setFocusAfterValidation("DirectAdmFee", "HTML");
            });
            return false;
        }
        if (this.localvariables.applyRedDirectCostAdmRate) {
            this.showMessage("Direct Cost Administrative Rates item is not valid").subscribe(function (result) {
                _this.setFocusAfterValidation("DirectAdmRate", "HTML");
            });
            return false;
        }
        if (this.localvariables.applyRedGrossPart) {
            this.showMessage("Gross Participations Principle Options item is not valid").subscribe(function (result) {
                _this.setFocusAfterValidation("GrossPart", "HTML");
            });
            return false;
        }
        if (this.localvariables.applyRedGrossPartAdmFee) {
            this.showMessage("Gross Participations Administrative Fees item is not valid").subscribe(function (result) {
                _this.setFocusAfterValidation("GrossAdmFee", "HTML");
            });
            return false;
        }
        if (this.localvariables.applyRedGrossPartAdmRate) {
            this.showMessage("Gross Participations Administrative Rates item is not valid").subscribe(function (result) {
                _this.setFocusAfterValidation("GrossAdmRate", "HTML");
            });
            return false;
        }
        if (this.localvariables.applyRedTermDealCosts) {
            this.showMessage("Term Deal Costs Principle Options item is not valid").subscribe(function (result) {
                _this.setFocusAfterValidation("TermsPart", "HTML");
            });
            return false;
        }
        if (this.localvariables.applyRedTermDealAdmFee) {
            this.showMessage("Term Deal Costs Administrative Fees item is not valid").subscribe(function (result) {
                _this.setFocusAfterValidation("TermsAdmFee", "HTML");
            });
            return false;
        }
        if (this.localvariables.applyRedTermDealAdmRate) {
            this.showMessage("Term Deal Costs Administrative Rates item is not valid").subscribe(function (result) {
                _this.setFocusAfterValidation("TermsRate", "HTML");
            });
            return false;
        }
        if (this.localvariables.applyRedOverBudgetCostNoInt) {
            this.showMessage("Over Budget item is not valid").subscribe(function (result) {
                _this.setFocusAfterValidation("OverBudget", "HTML");
            });
            return false;
        }
        if (this.localvariables.applyRedProducerShare) {
            this.showMessage("Producer Share item is not valid").subscribe(function (result) {
                _this.setFocusAfterValidation("ProdShr", "HTML");
            });
            return false;
        }
        if (this.localvariables.applyRedProducerShareAdj) {
            this.showMessage("Producer Share Adjustment item is not valid").subscribe(function (result) {
                _this.setFocusAfterValidation("ProdShrAdj", "HTML");
            });
            return false;
        }
        return true;
    };
    StmtWizardTvUpdateInterestComponent.prototype.checkFormValid = function () {
        return ((this.localvariables.selectedIndexData != "FLAT RATE" && !this.localvariables.selectedFrequencyData) || (this.localvariables.selectedIndexData != "FLAT RATE" && !this.localvariables.selectedSourceData) || !this.localvariables.selectedIndexData || !this.localvariables.selectedReportFormat || !this.entity.directCost || !this.entity.directCostAdj || !this.entity.directCostAdmFee ||
            !this.entity.grossPart || !this.entity.grossPartAdmFee || !this.entity.grossPartAdmRate ||
            !this.entity.termDealCosts || !this.entity.termDealAdmFee || !this.entity.termDealAdmRate ||
            !this.entity.overBudgetCostNoInt || !this.entity.producerShare || !this.entity.producerShareAdj);
    };
    StmtWizardTvUpdateInterestComponent.prototype.onClickSave = function () {
        if (this.validateFields())
            this.onSaveUpdateInterest();
        else
            return false;
    };
    StmtWizardTvUpdateInterestComponent.prototype.onSaveUpdateInterest = function () {
        var _this = this;
        this.disableSaveButton = true;
        this.isLoading = true;
        this.entity.Flag = this.ActionFlags.Update;
        this.service.InsertUpdateData(this.entity, "StmtWizardTVUpdateInterest").subscribe(function (result) {
            _this.message = result.json();
            _this.disableSaveButton = false;
            if (_this.message.status) {
                _this.showToastrMessage(_this.message.lastUserMessage, '', __WEBPACK_IMPORTED_MODULE_5__common_constants__["b" /* ToasterType */].Success);
                _this.onSaveSuccess.emit();
            }
            else
                _this.showMessage(_this.message.lastUserMessage, __WEBPACK_IMPORTED_MODULE_5__common_constants__["a" /* UserMessages */].showMessageTitle, _this.message.userMessages);
            _this.isLoading = false;
            _this.setButtonAccessFromActualPageMatrix();
        }, function (error) { this.isLoading = false; this.setButtonAccessFromActualPageMatrix(); });
    };
    StmtWizardTvUpdateInterestComponent.prototype.onClickedCancel = function () {
        this.onClickCancel.emit();
    };
    StmtWizardTvUpdateInterestComponent.prototype.onChangeRecoupDate = function (value) {
        this.localvariables.recoupedDate = value;
        this.entity.recoupedDate = this.ConvertToStringDateFormatFullLength(value);
    };
    return StmtWizardTvUpdateInterestComponent;
}(__WEBPACK_IMPORTED_MODULE_7__stmtwizardbase_component__["a" /* StatementWizardBase */]));
__decorate([
    __webpack_require__.i(__WEBPACK_IMPORTED_MODULE_0__angular_component__["i" /* Input */])('WizardInterestItemId'),
    __metadata("design:type", Object)
], StmtWizardTvUpdateInterestComponent.prototype, "WizardInterestItemId", void 0);
__decorate([
    __webpack_require__.i(__WEBPACK_IMPORTED_MODULE_0__angular_component__["i" /* Input */])('StmtId'),
    __metadata("design:type", Object)
], StmtWizardTvUpdateInterestComponent.prototype, "StmtId", void 0);
__decorate([
    __webpack_require__.i(__WEBPACK_IMPORTED_MODULE_0__angular_component__["j" /* Output */])('onSaveSuccess'),
    __metadata("design:type", Object)
], StmtWizardTvUpdateInterestComponent.prototype, "onSaveSuccess", void 0);
__decorate([
    __webpack_require__.i(__WEBPACK_IMPORTED_MODULE_0__angular_component__["j" /* Output */])('onClickCancel'),
    __metadata("design:type", Object)
], StmtWizardTvUpdateInterestComponent.prototype, "onClickCancel", void 0);
StmtWizardTvUpdateInterestComponent = __decorate([
    __webpack_require__.i(__WEBPACK_IMPORTED_MODULE_0__angular_component__["k" /* Component */])({
        selector: 'stmtwizardtvupdateinterest',
        template: __webpack_require__(2271),
        host: { '(window:resize)': 'onWindowResize($event)' }
    }),
    __metadata("design:paramtypes", [typeof (_a = typeof __WEBPACK_IMPORTED_MODULE_0__angular_component__["l" /* Router */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_0__angular_component__["l" /* Router */]) === "function" && _a || Object, typeof (_b = typeof __WEBPACK_IMPORTED_MODULE_6__providers_AutocompleteService__["a" /* AutocompleteService */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_6__providers_AutocompleteService__["a" /* AutocompleteService */]) === "function" && _b || Object, typeof (_c = typeof __WEBPACK_IMPORTED_MODULE_1__providers_providers_component__["a" /* AuthenticationService */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_1__providers_providers_component__["a" /* AuthenticationService */]) === "function" && _c || Object, typeof (_d = typeof __WEBPACK_IMPORTED_MODULE_2__kendo_component__["j" /* DialogService */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_2__kendo_component__["j" /* DialogService */]) === "function" && _d || Object, typeof (_e = typeof __WEBPACK_IMPORTED_MODULE_4_ng2_toastr_ng2_toastr__["ToastsManager"] !== "undefined" && __WEBPACK_IMPORTED_MODULE_4_ng2_toastr_ng2_toastr__["ToastsManager"]) === "function" && _e || Object, typeof (_f = typeof __WEBPACK_IMPORTED_MODULE_0__angular_component__["m" /* ViewContainerRef */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_0__angular_component__["m" /* ViewContainerRef */]) === "function" && _f || Object, typeof (_g = typeof __WEBPACK_IMPORTED_MODULE_4_ng2_toastr_ng2_toastr__["ToastOptions"] !== "undefined" && __WEBPACK_IMPORTED_MODULE_4_ng2_toastr_ng2_toastr__["ToastOptions"]) === "function" && _g || Object, typeof (_h = typeof __WEBPACK_IMPORTED_MODULE_3__config_global_settings__["a" /* GlobalSettings */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_3__config_global_settings__["a" /* GlobalSettings */]) === "function" && _h || Object, typeof (_j = typeof __WEBPACK_IMPORTED_MODULE_1__providers_providers_component__["b" /* ParisDBService */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_1__providers_providers_component__["b" /* ParisDBService */]) === "function" && _j || Object, typeof (_k = typeof __WEBPACK_IMPORTED_MODULE_0__angular_component__["o" /* NgZone */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_0__angular_component__["o" /* NgZone */]) === "function" && _k || Object])
], StmtWizardTvUpdateInterestComponent);

var Entity = (function () {
    function Entity() {
    }
    return Entity;
}());
var LocalVariables = (function () {
    function LocalVariables() {
        this.applyRedDirectCost = false;
        this.applyRedDirectCostAdmFee = false;
        this.applyRedGrossPart = false;
        this.applyRedGrossPartAdmFee = false;
        this.applyRedProducerShare = false;
        this.applyRedProducerShareAdj = false;
        this.applyRedOverBudgetCostNoInt = false;
        this.applyRedDirectCostAdmRate = false;
        this.applyRedGrossPartAdmRate = false;
        this.applyRedTermDealCosts = false;
        this.applyRedTermDealAdmFee = false;
        this.applyRedTermDealAdmRate = false;
        this.disableFrequency = false;
        this.disableSource = false;
        this.disableFlatRate = false;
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

/***/ 1912:
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "a", function() { return StmtwizardtvupdatepercentComponent; });
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_0__angular_component__ = __webpack_require__(49);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_1__providers_providers_component__ = __webpack_require__(7);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_2__kendo_component__ = __webpack_require__(66);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_3__config_global_settings__ = __webpack_require__(25);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_4_ng2_toastr_ng2_toastr__ = __webpack_require__(11);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_4_ng2_toastr_ng2_toastr___default = __webpack_require__.n(__WEBPACK_IMPORTED_MODULE_4_ng2_toastr_ng2_toastr__);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_5__stmtwizardbase_component__ = __webpack_require__(1710);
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







var StmtwizardtvupdatepercentComponent = (function (_super) {
    __extends(StmtwizardtvupdatepercentComponent, _super);
    function StmtwizardtvupdatepercentComponent(_router, autoService, aservice, _message, toastr, vcr, toastrOptions, globalSettings, service, zone) {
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
        _this.isOpenSearch = false;
        _this.onSaveSuccess = new __WEBPACK_IMPORTED_MODULE_0__angular_component__["h" /* EventEmitter */]();
        _this.onClickCancel = new __WEBPACK_IMPORTED_MODULE_0__angular_component__["h" /* EventEmitter */]();
        _this.entity = new Entity();
        _this.localVariables = new LocalVariables();
        return _this;
    }
    StmtwizardtvupdatepercentComponent.prototype.ngOnInit = function () {
        this.overrideActualAccessControl(true, false, true);
        this.setWindowAccessId(this.globalSettings);
        this.SetSpliterHeight(window.innerHeight);
        this.getGridData({ wizardTvStmtId: this.wizardTvStmtId });
    };
    StmtwizardtvupdatepercentComponent.prototype.getGridData = function (searchContext) {
        var _this = this;
        this.isLoading = true;
        this.gridData = null;
        this.GridResult = null;
        if (this.mode != __WEBPACK_IMPORTED_MODULE_6__common_constants__["a" /* UserMessages */].PageModeEdit)
            this.selectedRow = null;
        this.service.SearchData(searchContext, "StmtWizardTvUpdatePercent").subscribe(function (result) {
            if (result.json().message.status) {
                _this.GridResult = result.json().entityList[0].stmtWizardTVUpdatePercentEntityList;
                if (_this.selectedRow)
                    _this.onSelectGridRow(_this.selectedRow);
                else
                    _this.onReturn();
                _this.disableEditDeletewithNoResult();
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
    StmtwizardtvupdatepercentComponent.prototype.onSelGLItemRow = function (e) {
        this.setItemCode(e);
    };
    StmtwizardtvupdatepercentComponent.prototype.onDblClickGLItemRow = function (e) {
        this.setItemCode(e);
        this.GridResult[this.localVariables.rowIndex].allocPctItemCd = e.dataItem.statementItemCode.trim();
        this.getInputfocusElem();
        this.closeSearch();
    };
    StmtwizardtvupdatepercentComponent.prototype.setItemCode = function (e) {
        this.localVariables.selectedallocPctItemCd = e.dataItem.statementItemCode.trim();
    };
    StmtwizardtvupdatepercentComponent.prototype.closeSearch = function () {
        this.isOpenSearch = false;
    };
    StmtwizardtvupdatepercentComponent.prototype.onClickSelectItem = function (rowIndex, value) {
        this.entity.stmtTemplate = this.GridResult[rowIndex].stmtTemplate;
        this.localVariables.rowIndex = rowIndex;
        this.isOpenSearch = true;
    };
    StmtwizardtvupdatepercentComponent.prototype.onClickFlyoffOk = function () {
        if (!this.localVariables.selectedallocPctItemCd) {
            this.showMessage(__WEBPACK_IMPORTED_MODULE_6__common_constants__["a" /* UserMessages */].okselectRecord);
            return;
        }
        this.GridResult[this.localVariables.rowIndex].allocPctItemCd = this.localVariables.selectedallocPctItemCd;
        this.localVariables.selectedallocPctItemCd = null;
        this.getInputfocusElem();
        this.closeSearch();
    };
    StmtwizardtvupdatepercentComponent.prototype.onClickSave = function () {
        var _this = this;
        this.disableSaveButton = true;
        this.isLoading = true;
        this.entity.StmtWizardTVUpdatePercentEntityList = this.GridResult;
        this.entity.Flag = this.entity.flag = this.ActionFlags.Update;
        this.service.InsertUpdateData(this.entity, "StmtWizardTvUpdatePercent").subscribe(function (result) {
            _this.message = result.json();
            _this.disableSaveButton = false;
            if (_this.message.status) {
                _this.showToastrMessage(_this.message.lastUserMessage, '', __WEBPACK_IMPORTED_MODULE_6__common_constants__["b" /* ToasterType */].Success);
                _this.onSaveSuccess.emit();
            }
            else
                _this.showMessage(_this.message.lastUserMessage, __WEBPACK_IMPORTED_MODULE_6__common_constants__["a" /* UserMessages */].showMessageTitle, _this.message.userMessages);
            _this.isLoading = false;
            _this.setButtonAccessFromActualPageMatrix();
        }, function (error) { this.isLoading = false; this.setButtonAccessFromActualPageMatrix(); });
    };
    StmtwizardtvupdatepercentComponent.prototype.onClickedCancel = function () {
        this.onClickCancel.emit();
    };
    return StmtwizardtvupdatepercentComponent;
}(__WEBPACK_IMPORTED_MODULE_5__stmtwizardbase_component__["a" /* StatementWizardBase */]));
__decorate([
    __webpack_require__.i(__WEBPACK_IMPORTED_MODULE_0__angular_component__["i" /* Input */])('wizardTvStmtId'),
    __metadata("design:type", Object)
], StmtwizardtvupdatepercentComponent.prototype, "wizardTvStmtId", void 0);
__decorate([
    __webpack_require__.i(__WEBPACK_IMPORTED_MODULE_0__angular_component__["j" /* Output */])('onSaveSuccess'),
    __metadata("design:type", Object)
], StmtwizardtvupdatepercentComponent.prototype, "onSaveSuccess", void 0);
__decorate([
    __webpack_require__.i(__WEBPACK_IMPORTED_MODULE_0__angular_component__["j" /* Output */])('onClickCancel'),
    __metadata("design:type", Object)
], StmtwizardtvupdatepercentComponent.prototype, "onClickCancel", void 0);
StmtwizardtvupdatepercentComponent = __decorate([
    __webpack_require__.i(__WEBPACK_IMPORTED_MODULE_0__angular_component__["k" /* Component */])({
        selector: 'stmtwizardtvupdatepercent',
        template: __webpack_require__(2272),
        host: { '(window:resize)': 'onWindowResize($event)' }
    }),
    __metadata("design:paramtypes", [typeof (_a = typeof __WEBPACK_IMPORTED_MODULE_0__angular_component__["l" /* Router */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_0__angular_component__["l" /* Router */]) === "function" && _a || Object, typeof (_b = typeof __WEBPACK_IMPORTED_MODULE_1__providers_providers_component__["c" /* AutocompleteService */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_1__providers_providers_component__["c" /* AutocompleteService */]) === "function" && _b || Object, typeof (_c = typeof __WEBPACK_IMPORTED_MODULE_1__providers_providers_component__["a" /* AuthenticationService */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_1__providers_providers_component__["a" /* AuthenticationService */]) === "function" && _c || Object, typeof (_d = typeof __WEBPACK_IMPORTED_MODULE_2__kendo_component__["j" /* DialogService */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_2__kendo_component__["j" /* DialogService */]) === "function" && _d || Object, typeof (_e = typeof __WEBPACK_IMPORTED_MODULE_4_ng2_toastr_ng2_toastr__["ToastsManager"] !== "undefined" && __WEBPACK_IMPORTED_MODULE_4_ng2_toastr_ng2_toastr__["ToastsManager"]) === "function" && _e || Object, typeof (_f = typeof __WEBPACK_IMPORTED_MODULE_0__angular_component__["m" /* ViewContainerRef */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_0__angular_component__["m" /* ViewContainerRef */]) === "function" && _f || Object, typeof (_g = typeof __WEBPACK_IMPORTED_MODULE_4_ng2_toastr_ng2_toastr__["ToastOptions"] !== "undefined" && __WEBPACK_IMPORTED_MODULE_4_ng2_toastr_ng2_toastr__["ToastOptions"]) === "function" && _g || Object, typeof (_h = typeof __WEBPACK_IMPORTED_MODULE_3__config_global_settings__["a" /* GlobalSettings */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_3__config_global_settings__["a" /* GlobalSettings */]) === "function" && _h || Object, typeof (_j = typeof __WEBPACK_IMPORTED_MODULE_1__providers_providers_component__["b" /* ParisDBService */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_1__providers_providers_component__["b" /* ParisDBService */]) === "function" && _j || Object, typeof (_k = typeof __WEBPACK_IMPORTED_MODULE_0__angular_component__["o" /* NgZone */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_0__angular_component__["o" /* NgZone */]) === "function" && _k || Object])
], StmtwizardtvupdatepercentComponent);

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

/***/ 2264:
/***/ (function(module, exports) {

module.exports = "<contract-search [isSearchRequired]=\"'false'\" (getNaturalSourceHeight)=\"getNaturalSourceHeight($event)\"></contract-search>\r\n<div class=\"split-widget\" [style.height.px]=\"splitHeight\">\r\n    <split direction=\"vertical\" [gutterSize]=\"spliterSepratorSize\">\r\n        <split-area [size]=\"panSize\" #spliAreaHeight>\r\n            <div class=\"kendo-panel kendo-panel-default\" [class.disable-uppanel]=\"togglePanel.showPanelUpdate\">\r\n                <div class=\"kendo-panel-heading\" data-panel=\"data-panel\">\r\n                    <div class=\"row\">\r\n                        <div class=\"col-xs-4\"><b>Contract Statement List</b></div>\r\n                        <div class=\"col-xs-4\">\r\n                            <multistate-progressbar [listItems]=\"listItems\"> </multistate-progressbar>\r\n                        </div>\r\n                    </div>\r\n                    <buttonpanel (onClickAdd)=\"onClickAdd()\" (onClickUpdate)=\"onClickUpdateRecord()\" (onClickDelete)=\"onClickDeleteRecord()\" [PanelAccess]=\"buttonPanelAccess\"></buttonpanel>\r\n                </div>\r\n                <div class=\"kendo-panel-body \">\r\n                    <section class=\"top-result-ctrl\" #topResultCtrl>\r\n                        <div class=\"inline-control form-group\">\r\n                            <div class=\"inline-group\"><button (click)=\"onClickCancel()\" kendoButton class=\"k-button\">Cancel</button></div>\r\n                            <div class=\"inline-group\"><button (click)=\"onClickBack()\" kendoButton [primary]=\"true\" class=\"k-button\">Back </button></div>\r\n                            <div class=\"inline-group\"><button (click)=\"onClickNext()\" kendoButton [primary]=\"true\" class=\"k-button\">Next</button></div>\r\n                            <div class=\"inline-group vertical-divider\">\r\n                                <i class=\"k-icon k-i-more-vertical\"></i>\r\n                                <i class=\"k-icon k-i-more-vertical\"></i>\r\n                            </div>\r\n                            <div class=\"inline-group\"><button (click)=\"onClickAssignProd()\" kendoButton [primary]=\"true\" class=\"k-button\">Assign Product </button></div>\r\n                            <div class=\"inline-group\"><button (click)=\"onClickUpdPercent()\" kendoButton [primary]=\"true\" class=\"k-button\">Update % to Apply </button></div>\r\n                            <div class=\"inline-group\"><button (click)=\"onClickUpdInterest()\" kendoButton [primary]=\"true\" class=\"k-button\">Update Interest </button></div>\r\n                        </div>\r\n                    </section>\r\n                    <div class=\"clearfix\"></div>\r\n                    <div class=\"row\">\r\n                        <div class=\"col-xs-12\">\r\n                            <gridview [data]=\"gridData\" [excelExportData]=\"GridResult\" [config]=\"config\" [columns]=\"GridModel\" [state]=\"state\" (resetFilter)=\"resetFilter()\" (onSelectrow)=\"onSelectGridRow($event)\" (ondblClickrow)=\"onDoubleClickGridRow($event)\" (dataStateChange)=\"dataStateChange($event)\" [(highlightedRow)]=\"highlightedRows\"></gridview>\r\n                        </div>\r\n                    </div>\r\n                </div>\r\n            </div>\r\n        </split-area>\r\n        <split-area [size]=\"100-panSize\">\r\n            <div class=\"kendo-panel  kendo-panel-default\" *ngIf=\"togglePanel.showPanelUpdate || togglePanel.showPanelDetail\">\r\n                <div class=\"kendo-panel-heading\" data-panel=\"data-panel\">\r\n                    <b> Statement Maintenance </b>\r\n                    <span data-tooltip-left=\"Return\" class=\"pull-right p-btn-return \" (click)=\"onReturn();\">\r\n                        <i class=\"glyphicon glyphicon-share-alt\"> </i>\r\n                    </span>\r\n                    <span *ngIf=\"togglePanel.showPanelUpdate\" class=\" pull-right mode-label\"> <small> Mode : </small>  <span class=\"label label-info\">{{mode}}</span> &nbsp;</span>\r\n                </div>\r\n                <div class=\"kendo-panel-body view-panel\">\r\n                    <div class=\"fix-panel\" [hidden]=\"togglePanel.showPanelUpdate\">\r\n                        <div class=\"row\">\r\n                            <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                                <strong class=\"vp-title\">Statement Name :</strong>\r\n                                <p class=\"vp-value\">{{entity.stmtDesc}}</p>\r\n                            </div>\r\n                            <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                                <strong class=\"vp-title\">Rollup to : </strong>\r\n                                <p class=\"vp-value\">{{localVariables.selectedRollupTo}}</p>\r\n                            </div>\r\n                            <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                                <strong class=\"vp-title\">Same Term as :  </strong>\r\n                                <p class=\"vp-value\">{{localVariables.selectedSameTermAs}}</p>\r\n                            </div>\r\n                            <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                                <strong class=\"vp-title\">Like Statement :</strong>\r\n                                <p class=\"vp-value\">{{localVariables.selectedLikeStatement}}</p>\r\n                            </div>\r\n                        </div>\r\n                        <div class=\"row\">\r\n                            <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                                <strong class=\"vp-title\">Statement Template : </strong>\r\n                                <p class=\"vp-value\">{{localVariables.selectedStatementTemplate}}</p>\r\n                            </div>\r\n                            <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                                <strong class=\"vp-title\">Fee Template : </strong>\r\n                                <p class=\"vp-value\">{{localVariables.selectedFeeTemplate}}</p>\r\n                            </div>\r\n                        </div>\r\n                    </div>\r\n                    <div class=\"ad-ed-panel\" *ngIf=\"togglePanel.showPanelUpdate\">\r\n                        <form>\r\n                            <div class=\"row\">\r\n                                <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                                    <div class=\"form-group\">\r\n                                        <div class=\"mask-text\">\r\n                                            <input name=\"Description\" type=\"text\" #Description=\"ngModel\" [(ngModel)]=\"entity.stmtDesc\" required inputfocus maxlength=\"40\" />\r\n                                            <label class=\"control-label\" for=\"Description\"> Statement Name <span class=\"k-required\">*</span></label>\r\n                                            <i class=\"bar\"></i>\r\n                                        </div>\r\n                                    </div>\r\n                                </div>\r\n                                <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                                    <div class=\"form-group\">\r\n                                        <div class=\"mask-text\">\r\n                                            <autocompletelist [(AutodataSource)]=\"autoDataSource.rollupToTypeData\" (onValueChange)=\"onRollupToTypeDataChange($event)\" [(selectedValue)]=\"localVariables.selectedRollupTo\" [istoggle]=\"'true'\" class=\"cust-widget\"></autocompletelist>\r\n                                            <label class=\"control-label\"> Rollup to </label>\r\n                                            <i class=\"bar\"></i>\r\n                                        </div>\r\n                                    </div>\r\n                                </div>\r\n                                <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                                    <div class=\"form-group\">\r\n                                        <div class=\"mask-text\">\r\n                                            <autocompletelist [(AutodataSource)]=\"autoDataSource.sameTermAsTypeData\" (onValueChange)=\"onSameTermAsTypeDataChange($event)\" [(selectedValue)]=\"localVariables.selectedSameTermAs\" [istoggle]=\"'true'\" class=\"cust-widget\"></autocompletelist>\r\n                                            <label class=\"control-label\"> Same Term as </label>\r\n                                            <i class=\"bar\"></i>\r\n                                        </div>\r\n                                    </div>\r\n                                </div>\r\n                                <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                                    <div class=\"form-group\">\r\n                                        <div class=\"mask-text\">\r\n                                            <autocompletelist [(AutodataSource)]=\"autoDataSource.likeStatementTypeData\" (onValueChange)=\"onLikeStatementTypeDataChange($event)\" [(selectedValue)]=\"localVariables.selectedLikeStatement\" [istoggle]=\"'true'\" class=\"cust-widget\"></autocompletelist>\r\n                                            <label class=\"control-label\">  Like Statement </label>\r\n                                            <i class=\"bar\"></i>\r\n                                        </div>\r\n                                    </div>\r\n                                </div>\r\n                            </div>\r\n                            <div class=\"row\">\r\n                                <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                                    <div class=\"form-group\">\r\n                                        <div class=\"mask-text\">\r\n                                            <autocompletelist [(AutodataSource)]=\"autoDataSource.statementTemplateTypeData\" (onValueChange)=\"onStatementTypeDataChange($event)\" [(selectedValue)]=\"localVariables.selectedStatementTemplate\" [istoggle]=\"'true'\" class=\"cust-widget\" required></autocompletelist>\r\n                                            <label class=\"control-label\">  Statement Template <span class=\"k-required\">*</span></label>\r\n                                            <i class=\"bar\"></i>\r\n                                        </div>\r\n                                    </div>\r\n                                </div>\r\n                                <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                                    <div class=\"form-group\">\r\n                                        <div class=\"mask-text\">\r\n                                            <autocompletelist [(AutodataSource)]=\"autoDataSource.feeTemplateTypeData\" (onValueChange)=\"onFeeTemplateTypeDataChange($event)\" [(selectedValue)]=\"localVariables.selectedFeeTemplate\" [istoggle]=\"'true'\" class=\"cust-widget\" required></autocompletelist>\r\n                                            <label class=\"control-label\">  Fee Template <span class=\"k-required\">*</span></label>\r\n                                            <i class=\"bar\"></i>\r\n                                        </div>\r\n                                    </div>\r\n                                </div>\r\n                            </div>\r\n                        </form>\r\n                    </div>\r\n                </div>\r\n                <div class=\"kendo-panel-footer\" *ngIf=\"togglePanel.showPanelUpdate\">\r\n                    <savecancelbuttonpanel [disableSaveButton]=\" (!entity.stmtDesc)|| (!localVariables.selectedStatementTemplate) ||(!localVariables.selectedFeeTemplate)\" (onSaveClick)=\"onClickSave()\" (onCancelClick)=\"closeChild()\" class=\"text-right\"></savecancelbuttonpanel>\r\n                </div>\r\n            </div>\r\n        </split-area>\r\n    </split>\r\n</div>\r\n<loader *ngIf=\"isLoading\"></loader>\r\n\r\n<kendo-dialog title=\"Select Item\" *ngIf=\"isOpenUpdatePercent || isOpenUpdateInterest || isOpenAssignProd\" (close)=\"onClickCancelDialog()\" class=\"cust-kendo-dialog edit-dialog lg-dialog\" [ngDraggable]=\"draggable\" [handle]=\"myHandle\">\r\n    <div class=\"dlg-draggable \" #myHandle>\r\n    </div>\r\n    <stmtwizardtvupdatepercent *ngIf=\"isOpenUpdatePercent\" [wizardTvStmtId]=\"localVariables.wizardTvStmtId\" (onSaveSuccess)=\"onSaveSuccess()\" (onClickCancel)=\"onClickCancelDialog()\"></stmtwizardtvupdatepercent>\r\n    <stmtwizardtvupdateinterest *ngIf=\"isOpenUpdateInterest\" [WizardInterestItemId]=\"localVariables.wizardInterestItemId\" [StmtId]=\"localVariables.stmtId\" (onSaveSuccess)=\"onSaveSuccess()\" (onClickCancel)=\"onClickCancelDialog()\"></stmtwizardtvupdateinterest>\r\n    <stmtwizardtvproductassign *ngIf=\"isOpenAssignProd\" [wizardTVStmtId]=\"localVariables.wizardTvStmtId\" (onSaveSuccess)=\"onSaveSuccess()\" (onclickCancel)=\"onClickCancelDialog()\"></stmtwizardtvproductassign>\r\n</kendo-dialog>\r\n";

/***/ }),

/***/ 2270:
/***/ (function(module, exports) {

module.exports = "<div class=\"cust-kendo-content view-panel\">\r\n    <h5 class=\"h5\"> <span> Product Level Selection </span></h5>\r\n    <div class=\"row\">\r\n        <div class=\"col-xs-12 col-sm-4\">\r\n            <div class=\"form-group\">\r\n                <label class=\"control control-radio\">\r\n                    Display Titles at Series/Product Level\r\n                    <input type=\"radio\" name=\"levelIndicator\" [(ngModel)]=\"entity.indicator\" [value]=\"'SERIES'\" (click)=\"onRdClickSeries()\" />\r\n                    <div class=\"control-indicator\"></div>\r\n                </label>\r\n            </div>\r\n        </div>\r\n        <div class=\"col-xs-12 col-sm-4\">\r\n            <div class=\"form-group\">\r\n                <label class=\"control control-radio\">\r\n                    Season Level\r\n                    <input type=\"radio\" name=\"levelIndicator\" [(ngModel)]=\"entity.indicator\" [value]=\"'SEASON'\" (click)=\"onRdClickSeason()\" />\r\n                    <div class=\"control-indicator\"></div>\r\n                </label>\r\n            </div>\r\n        </div>\r\n        <div class=\"col-xs-12 col-sm-4\">\r\n            <div class=\"form-group\">\r\n                <label class=\"control control-radio\">\r\n                    Episode Level\r\n                    <input type=\"radio\" name=\"levelIndicator\" [(ngModel)]=\"entity.indicator\" [value]=\"'EPISODE'\" (click)=\"onRdClickEpisode()\" />\r\n                    <div class=\"control-indicator\"></div>\r\n                </label>\r\n            </div>\r\n        </div>\r\n    </div>\r\n    <div class=\"row\">\r\n        <div class=\"col-xs-12 col-sm-6\">\r\n            <div class=\"form-group\">\r\n                <div class=\"mask-text\">\r\n                    <autocompletelist [(AutodataSource)]=\"seasonList\" (onValueChange)=\"onSeasonChange($event)\" [(selectedValue)]=\"entity.selectedSeasonData\" [istoggle]=\"'true'\" class=\"cust-widget\" [AutoReset]=\"'true'\"></autocompletelist>\r\n                    <label class=\"control-label\">For Season </label>\r\n                    <i class=\"bar\"></i>\r\n                </div>\r\n            </div>\r\n        </div>\r\n    </div>\r\n    <div class=\"row\">\r\n        <div class=\"col-xs-6 view-panel\">\r\n            <h5 class=\"h5\"> <span> {{'UnAssigned Items'}} </span></h5>\r\n        </div>\r\n        <div class=\"col-xs-6 view-panel\">\r\n            <h5 class=\"h5\"> <span> {{'Assigned Items'}} </span></h5>\r\n        </div>\r\n    </div>\r\n    <duallistview [dataSource]=\"unMappedProductList\" name=\"assignremoveproduct\" [filter]=\"'true'\" [(selectedDataSource)]=\"mappedProductList\"></duallistview>\r\n</div>\r\n<div class=\"kendo-panel-footer\">\r\n    <savecancelbuttonpanel [disableSaveButton]=\"!entity.indicator || disableSaveButton\" (onSaveClick)=\"onClickSave()\" (onCancelClick)=\"closeChild()\"></savecancelbuttonpanel>\r\n</div>\r\n<loader *ngIf=\"isLoading\"></loader>";

/***/ }),

/***/ 2271:
/***/ (function(module, exports) {

module.exports = "<div class=\"cust-kendo-content minHeight view-panel\">\r\n    <section class=\"top-result-ctrl\" #topResultCtrl> </section>\r\n    <h5 class=\"h5\"> <span> Item Options </span></h5>\r\n    <div class=\"row\">\r\n        <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n            <div class=\"form-group\">\r\n                <label class=\"control pad0\">\r\n                    Exclude from Calculate:\r\n                </label>\r\n                <label class=\"control control-checkbox checkbox-inline\">\r\n                    Yes\r\n                    <input type=\"checkbox\" name=\"ExcludeFromCalc\" [checked]=\"entity.excludeInd\" [(ngModel)]=\"entity.excludeInd\">\r\n                    <div class=\"control-indicator\"></div>\r\n                </label>\r\n            </div>\r\n        </div>\r\n\r\n        <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n            <div class=\"form-group\">\r\n                <label class=\"control pad0\">\r\n                    Revert To Template:\r\n                </label>\r\n                <label class=\"control control-checkbox checkbox-inline\">\r\n                    Yes\r\n                    <input type=\"checkbox\" name=\"RevertToTemplate \" [checked]=\"entity.revertToTemplate\" [(ngModel)]=\"entity.revertToTemplate\">\r\n                    <div class=\"control-indicator\"></div>\r\n                </label>\r\n            </div>\r\n        </div>\r\n    </div>\r\n    <h5 class=\"h5\"> <span> Select Interest Calculation </span></h5>\r\n    <div class=\"row\">\r\n        <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n            <div class=\"form-group control-inline-row\">\r\n                <label class=\"control radio-inline pad0\">\r\n                    Formula:\r\n                </label>\r\n                <label class=\"control control-radio radio-inline\">\r\n                    Mid\r\n                    <input type=\"radio\" name=\"MidEnd\" (click)=\"onRdMidClick()\" [value]=\"1\" [(ngModel)]=\"entity.interestFormulaMidInd\" />\r\n                    <div class=\"control-indicator\"></div>\r\n                </label>\r\n                <label class=\"control control-radio radio-inline\">\r\n                    End\r\n                    <input type=\"radio\" name=\"MidEnd\" (click)=\"onRdEndClick()\" [value]=\"0\" [(ngModel)]=\"entity.interestFormulaMidInd\" />\r\n                    <div class=\"control-indicator\"></div>\r\n                </label>\r\n            </div>\r\n        </div>\r\n        <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n            <div class=\"form-group control-inline-row\">\r\n                <label class=\"control radio-inline pad0\">\r\n                    Days:\r\n                </label>\r\n                <label class=\"control control-radio radio-inline\">\r\n                    360\r\n                    <input type=\"radio\" name=\"DaysInd\" (click)=\"onRdMidClick()\" [value]=\"1\" [(ngModel)]=\"entity.daysInYearInd\" />\r\n                    <div class=\"control-indicator\"></div>\r\n                </label>\r\n                <label class=\"control control-radio radio-inline\">\r\n                    365\r\n                    <input type=\"radio\" name=\"DaysInd\" (click)=\"onRdEndClick()\" [value]=\"0\" [(ngModel)]=\"entity.daysInYearInd\" />\r\n                    <div class=\"control-indicator\"></div>\r\n                </label>\r\n            </div>\r\n        </div>\r\n    </div>\r\n    <h5 class=\"h5\"> <span> Identify Report Parameters</span></h5>\r\n    <div class=\"row\">\r\n        <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n            <div class=\"form-group\">\r\n                <div class=\"mask-text\">\r\n                    <autocompletelist [(AutodataSource)]=\"autoDataSource.reportFormatTypeData\" (onValueChange)=\"onReportFormatChange($event)\" [selectedValue]=\"localvariables.selectedReportFormat\" [istoggle]=\"'true'\" class=\"cust-widget\" required></autocompletelist>\r\n                    <label class=\"control-label\"> Report Format <span class=\"k-required\">*</span></label>\r\n                    <i class=\"bar\"></i>\r\n                </div>\r\n            </div>\r\n        </div>\r\n    </div>\r\n    <h5 class=\"h5\"> <span> Select Index </span></h5>\r\n    <div class=\"row\">\r\n        <div class=\"col-xs-12 col-sm-3 col-md-3\">\r\n            <div class=\"form-group\">\r\n                <div class=\"mask-text\">\r\n                    <autocompletelist [(AutodataSource)]=\"autoDataSource.indexTypeData\" (onValueChange)=\"onIndexChange($event)\" [selectedValue]=\"localvariables.selectedIndexData\" [istoggle]=\"'true'\" class=\"cust-widget\" required></autocompletelist>\r\n                    <label class=\"control-label\"> Index <span class=\"k-required\">*</span></label>\r\n                    <i class=\"bar\"></i>\r\n                </div>\r\n            </div>\r\n        </div>\r\n        <div class=\"col-xs-12 col-sm-3 col-md-3\">\r\n            <div class=\"form-group\">\r\n                <div class=\"mask-text\">\r\n                    <autocompletelist [(AutodataSource)]=\"autoDataSource.frequencyTypeData\" (onValueChange)=\"onFrequencyChange($event)\" [Disabled]=\"localvariables.disableFrequency\" [selectedValue]=\"localvariables.selectedFrequencyData\" [istoggle]=\"'true'\" class=\"cust-widget\"></autocompletelist>\r\n                    <label class=\"control-label\"> Frequency <span class=\"k-required\" *ngIf=\"localvariables.selectedIndexData != 'FLAT RATE'\">*</span></label>\r\n                    <i class=\"bar\"></i>\r\n                </div>\r\n            </div>\r\n        </div>\r\n        <div class=\"col-xs-12 col-sm-3 col-md-3\">\r\n            <div class=\"form-group\">\r\n                <div class=\"mask-text\">\r\n                    <autocompletelist [(AutodataSource)]=\"autoDataSource.sourceTypeData\" (onValueChange)=\"onSourceChange($event)\" [Disabled]=\"localvariables.disableSource\" [selectedValue]=\"localvariables.selectedSourceData\" [istoggle]=\"'true'\" class=\"cust-widget\"></autocompletelist>\r\n                    <label class=\"control-label\"> Source <span class=\"k-required\" *ngIf=\"localvariables.selectedIndexData != 'FLAT RATE'\">*</span></label>\r\n                    <i class=\"bar\"></i>\r\n                </div>\r\n            </div>\r\n        </div>\r\n        <div class=\"col-xs-12 col-sm-3 col-md-3\">\r\n            <div class=\"form-group\">\r\n                <div class=\"mask-text cust-widget cust-text-focus\">\r\n                    <kendo-numerictextbox name=\"FlatRate\" [format]=\"'n4'\" [min]=\"0\" [max]=\"99.9999\" [autoCorrect]=\"true\" [value]=\"entity.flatRate\" [(ngModel)]=\"entity.flatRate\" inputfocus [disabled]=\"localvariables.disableFlatRate\">\r\n                    </kendo-numerictextbox>\r\n                    <label class=\"control-label\" for=\"FlatRate\"> Flat Rate </label>\r\n                    <i class=\"bar\"></i>\r\n                </div>\r\n            </div>\r\n        </div>\r\n    </div>\r\n    <h5 class=\"h5\"> <span> Margin / Variable Maximum Rate </span></h5>\r\n    <div class=\"row\">\r\n        <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n            <div class=\"row\">\r\n                <div class=\"col-xs-6\">\r\n                    <div class=\"form-group\">\r\n                        <div class=\"mask-text\">\r\n                            <autocompletelist name=\"marginOperator1\" [(AutodataSource)]=\"autoDataSource.operatorTypeData\" (onValueChange)=\"onOperator1Change($event)\" [selectedValue]=\"entity.marginOperator1\" [istoggle]=\"'true'\" class=\"cust-widget\"></autocompletelist>\r\n                            <label class=\"control-label\"> Operator1 </label>\r\n                            <i class=\"bar\"></i>\r\n                        </div>\r\n                    </div>\r\n                </div>\r\n                <div class=\"col-xs-6\">\r\n                    <div class=\"form-group\">\r\n                        <div class=\"mask-text cust-widget cust-text-focus\">\r\n                            <kendo-numerictextbox name=\"marginRate1\" [format]=\"'n4'\" [value]=\"entity.marginRate1\" [autoCorrect]=\"false\" [(ngModel)]=\"entity.marginRate1\" inputfocus>\r\n                            </kendo-numerictextbox>\r\n                            <label class=\"control-label\" for=\"Rate1\">  Rate1 </label>\r\n                            <i class=\"bar\"></i>\r\n                        </div>\r\n                    </div>\r\n                </div>\r\n            </div>\r\n        </div>\r\n        <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n            <div class=\"row\">\r\n                <div class=\"col-xs-6\">\r\n                    <div class=\"form-group\">\r\n                        <div class=\"mask-text\">\r\n                            <autocompletelist [(AutodataSource)]=\"autoDataSource.operatorTypeData\" (onValueChange)=\"onOperator2Change($event)\" [selectedValue]=\"entity.marginOperator2\" [istoggle]=\"'true'\" class=\"cust-widget\"></autocompletelist>\r\n                            <label class=\"control-label\"> Operator2 </label>\r\n                            <i class=\"bar\"></i>\r\n                        </div>\r\n                    </div>\r\n                </div>\r\n                <div class=\"col-xs-6\">\r\n                    <div class=\"form-group\">\r\n                        <div class=\"mask-text cust-widget cust-text-focus\">\r\n                            <kendo-numerictextbox name=\"marginRate2\" [format]=\"'n4'\" [value]=\"entity.marginRate2\" [autoCorrect]=\"false\" [(ngModel)]=\"entity.marginRate2\" inputfocus>\r\n                            </kendo-numerictextbox>\r\n                            <label class=\"control-label\" for=\"Rate2\">  Rate2 </label>\r\n                            <i class=\"bar\"></i>\r\n                        </div>\r\n                    </div>\r\n                </div>\r\n            </div>\r\n        </div>\r\n        <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n            <div class=\"row\">\r\n                <div class=\"col-xs-6\">\r\n                    <div class=\"form-group\">\r\n                        <div class=\"mask-text cust-widget cust-text-focus\">\r\n                            <kendo-numerictextbox name=\"MinRate\" [format]=\"'n4'\" [min]=\"0\" [max]=\"99.9999\" [value]=\"entity.minimumRate\" [autoCorrect]=\"false\" [(ngModel)]=\"entity.minimumRate\" inputfocus>\r\n                            </kendo-numerictextbox>\r\n                            <label class=\"control-label\" for=\"Rate2\">  MinRate </label>\r\n                            <i class=\"bar\"></i>\r\n                        </div>\r\n                    </div>\r\n                </div>\r\n                <div class=\"col-xs-6\">\r\n                    <div class=\"form-group\">\r\n                        <div class=\"mask-text cust-widget cust-text-focus\">\r\n                            <kendo-numerictextbox name=\"MaxRate\" [format]=\"'n4'\" [min]=\"0\" [max]=\"99.9999\" [value]=\"entity.maximumRate\" [autoCorrect]=\"false\" [(ngModel)]=\"entity.maximumRate\" inputfocus>\r\n                            </kendo-numerictextbox>\r\n                            <label class=\"control-label\" for=\"Rate2\">  MaxRate </label>\r\n                            <i class=\"bar\"></i>\r\n                        </div>\r\n                    </div>\r\n                </div>\r\n            </div>\r\n        </div>\r\n        <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n            <div class=\"row\">\r\n                <div class=\"col-xs-6\">\r\n                    <div class=\"form-group\">\r\n                        <div class=\"mask-text\">\r\n                            <autocompletelist name=\"maxOperator1\" [(AutodataSource)]=\"autoDataSource.operatorTypeData\" (onValueChange)=\"onMaxOperator1Change($event)\" [selectedValue]=\"entity.maxOperator1\" [istoggle]=\"'true'\" class=\"cust-widget\"></autocompletelist>\r\n                            <label class=\"control-label\"> Max Operator1 </label>\r\n                            <i class=\"bar\"></i>\r\n                        </div>\r\n                    </div>\r\n                </div>\r\n                <div class=\"col-xs-6\">\r\n                    <div class=\"form-group\">\r\n                        <div class=\"mask-text cust-widget cust-text-focus\">\r\n                            <kendo-numerictextbox name=\"maxRate1\" [format]=\"'n4'\" [min]=\"0\" [max]=\"99.9999\" [value]=\"entity.maxRate1\" [autoCorrect]=\"false\" [(ngModel)]=\"entity.maxRate1\" inputfocus>\r\n                            </kendo-numerictextbox>\r\n                            <label class=\"control-label\" for=\"maxRate1\">  Max Rate1 </label>\r\n                            <i class=\"bar\"></i>\r\n                        </div>\r\n                    </div>\r\n                </div>\r\n            </div>\r\n        </div>\r\n    </div>\r\n    <div class=\"row\">\r\n        <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n            <div class=\"row\">\r\n                <div class=\"col-xs-6\">\r\n                    <div class=\"form-group\">\r\n                        <div class=\"mask-text\">\r\n                            <autocompletelist name=\"maxOperator2\" [(AutodataSource)]=\"autoDataSource.operatorTypeData\" (onValueChange)=\"onMaxOperator2Change($event)\" [selectedValue]=\"entity.maxOperator2\" [istoggle]=\"'true'\" class=\"cust-widget\"></autocompletelist>\r\n                            <label class=\"control-label\"> Max Operator2 </label>\r\n                            <i class=\"bar\"></i>\r\n                        </div>\r\n                    </div>\r\n                </div>\r\n                <div class=\"col-xs-6\">\r\n                    <div class=\"form-group\">\r\n                        <div class=\"mask-text cust-widget cust-text-focus\">\r\n                            <kendo-numerictextbox name=\"MaxRate2\" [format]=\"'n4'\" [min]=\"0\" [max]=\"99.9999\" [value]=\"entity.maxRate2\" [autoCorrect]=\"false\" [(ngModel)]=\"entity.maxRate2\" inputfocus>\r\n                            </kendo-numerictextbox>\r\n                            <label class=\"control-label\" for=\"Rate2\"> Max Rate2 </label>\r\n                            <i class=\"bar\"></i>\r\n                        </div>\r\n                    </div>\r\n                </div>\r\n            </div>\r\n        </div>\r\n    </div>\r\n    <h5 class=\"h5\"> <span>Interest Terms </span></h5>\r\n    <div class=\"row\">\r\n        <div class=\"visible-lg-inline visible-md-inline\">\r\n            <div class=\"col-md-3 col-md-offset-3\">\r\n                <div class=\"iip-wrapper\">\r\n                    <span data-tooltip-top=\"Incl. in Principal\">\r\n                        <i class=\"k-icon k-i-information text-info\"> </i>\r\n                    </span>\r\n                </div>\r\n            </div>\r\n            <div class=\"col-md-3\">\r\n                <div class=\"iip-wrapper\">\r\n                    <span data-tooltip-top=\"Incl. in Principal\">\r\n                        <i class=\"k-icon k-i-information text-info\"> </i>\r\n                    </span>\r\n                </div>\r\n            </div>\r\n        </div>\r\n    </div>\r\n    <div class=\"row\">\r\n        <div class=\"col-xs-12 col-md-3\">\r\n            <div class=\"form-group\">\r\n                <label class=\"control\"> Direct Cost:</label>\r\n            </div>\r\n        </div>\r\n        <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n            <div class=\"form-group\">\r\n                <div class=\"ck-ctrl pull-left\">\r\n                    <label class=\"control control-checkbox\">\r\n                        <input type=\"checkbox\" name=\"DirectCost1\" [checked]=\"entity.includeDirectCostInd\" [(ngModel)]=\"entity.includeDirectCostInd\">\r\n                        <div class=\"control-indicator\"></div>\r\n                    </label>\r\n                </div>\r\n                <div class=\"main-ctrl\">\r\n                    <div class=\"mask-text \">\r\n                        <input type=\"text\" name=\"DirectCost\" [(ngModel)]=\"entity.directCost\" class=\"input-text\" inputfocus readonly />\r\n                        <label class=\"control-label\"> Direct Cost</label>\r\n                        <i class=\"bar\"></i>\r\n                    </div>\r\n                </div>\r\n            </div>\r\n        </div>\r\n        <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n            <div class=\"form-group\">\r\n                <div class=\"ck-ctrl pull-left\">\r\n                    <label class=\"control control-checkbox\">\r\n                        <input type=\"checkbox\" name=\"DirectCost2\" [checked]=\"entity.includeDirectCostFeeInd\" [(ngModel)]=\"entity.includeDirectCostFeeInd\">\r\n                        <div class=\"control-indicator\"></div>\r\n                    </label>\r\n                </div>\r\n                <div class=\"main-ctrl\">\r\n                    <div class=\"mask-text \">\r\n                        <input type=\"text\" name=\"DirectAdmFee\" [(ngModel)]=\"entity.directCostAdmFee\" class=\"input-text\" inputfocus readonly />\r\n                        <label class=\"control-label\"> Direct Administrative Fee</label>\r\n                        <i class=\"bar\"></i>\r\n                    </div>\r\n                </div>\r\n            </div>\r\n        </div>\r\n        <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n            <div class=\"form-group\">\r\n                <div class=\"mask-text \">\r\n                    <input type=\"text\" name=\"DirectAdmRate\" [(ngModel)]=\"entity.directCostAdmRate\" class=\"input-text\" inputfocus readonly />\r\n                    <label class=\"control-label\"> Direct Administrative Rates</label>\r\n                    <i class=\"bar\"></i>\r\n                </div>\r\n            </div>\r\n        </div>\r\n    </div>\r\n    <div class=\"row\">\r\n        <div class=\"col-xs-12 col-md-3\">\r\n            <div class=\"form-group\">\r\n                <label class=\"control\">\r\n                    1st Run License:\r\n                </label>\r\n            </div>\r\n        </div>\r\n        <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n            <div class=\"form-group\">\r\n                <div class=\"ck-ctrl pull-left\">\r\n                    <label class=\"control control-checkbox\">\r\n                        <input type=\"checkbox\" name=\"GrossCost\" [checked]=\"entity.includeGrossPartInd\" [(ngModel)]=\"entity.includeGrossPartInd\">\r\n                        <div class=\"control-indicator\"></div>\r\n                    </label>\r\n                </div>\r\n                <div class=\"main-ctrl\">\r\n                    <div class=\"mask-text \">\r\n                        <input type=\"text\" name=\"GrossPart\" [(ngModel)]=\"entity.grossPart\" class=\"input-text\" inputfocus readonly />\r\n                        <label class=\"control-label\"> Gross Cost</label>\r\n                        <i class=\"bar\"></i>\r\n                    </div>\r\n                </div>\r\n            </div>\r\n        </div>\r\n        <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n            <div class=\"form-group\">\r\n                <div class=\"ck-ctrl pull-left\">\r\n                    <label class=\"control control-checkbox\">\r\n                        <input type=\"checkbox\" name=\"GrossFee\" [checked]=\"entity.includeGrossPartFeeInd\" [(ngModel)]=\"entity.includeGrossPartFeeInd\">\r\n                        <div class=\"control-indicator\"></div>\r\n                    </label>\r\n                </div>\r\n                <div class=\"main-ctrl\">\r\n                    <div class=\"mask-text \">\r\n                        <input type=\"text\" name=\"GrossAdmFee\" [(ngModel)]=\"entity.grossPartAdmFee\" class=\"input-text\" inputfocus readonly />\r\n                        <label class=\"control-label\"> Gross Administrative Fee</label>\r\n                        <i class=\"bar\"></i>\r\n                    </div>\r\n                </div>\r\n            </div>\r\n        </div>\r\n        <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n            <div class=\"form-group\">\r\n                <div class=\"mask-text \">\r\n                    <input type=\"text\" name=\"GrossAdmRate\" [(ngModel)]=\"entity.grossPartAdmRate\" class=\"input-text\" inputfocus readonly />\r\n                    <label class=\"control-label\"> Gross Administrative Rates</label>\r\n                    <i class=\"bar\"></i>\r\n                </div>\r\n            </div>\r\n        </div>\r\n    </div>\r\n    <div class=\"row\">\r\n        <div class=\"col-xs-12 col-md-3\">\r\n            <div class=\"form-group\">\r\n                <label class=\"control\">\r\n                    Other:\r\n                </label>\r\n            </div>\r\n        </div>\r\n        <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n            <div class=\"form-group\">\r\n                <div class=\"ck-ctrl pull-left\">\r\n                    <label class=\"control control-checkbox\">\r\n                        <input type=\"checkbox\" name=\"TermsCost\" [checked]=\"entity.includeTermDealInd\" [(ngModel)]=\"entity.includeTermDealInd\" />\r\n                        <div class=\"control-indicator\"></div>\r\n                    </label>\r\n                </div>\r\n                <div class=\"main-ctrl\">\r\n                    <div class=\"mask-text \">\r\n                        <input type=\"text\" name=\"TermsPart\" [(ngModel)]=\"entity.termDealCosts\" class=\"input-text\" inputfocus readonly />\r\n                        <label class=\"control-label\"> Terms Cost</label>\r\n                        <i class=\"bar\"></i>\r\n                    </div>\r\n                </div>\r\n            </div>\r\n        </div>\r\n        <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n            <div class=\"form-group\">\r\n                <div class=\"ck-ctrl pull-left\">\r\n                    <label class=\"control control-checkbox\">\r\n                        <input type=\"checkbox\" name=\"TermsFee\" [checked]=\"entity.includeTermDealFeeInd\" [(ngModel)]=\"entity.includeTermDealFeeInd\">\r\n                        <div class=\"control-indicator\"></div>\r\n                    </label>\r\n                </div>\r\n                <div class=\"main-ctrl\">\r\n                    <div class=\"mask-text \">\r\n                        <input type=\"text\" name=\"TermsAdmFee\" [(ngModel)]=\"entity.termDealAdmFee\" class=\"input-text\" inputfocus readonly />\r\n                        <label class=\"control-label\"> Terms Administrative Fee</label>\r\n                        <i class=\"bar\"></i>\r\n                    </div>\r\n                </div>\r\n            </div>\r\n        </div>\r\n        <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n            <div class=\"form-group\">\r\n                <div class=\"mask-text \">\r\n                    <input type=\"text\" name=\"TermsRate\" [(ngModel)]=\"entity.termDealAdmRate\" class=\"input-text\" inputfocus readonly />\r\n                    <label class=\"control-label\"> Terms Administrative Rates</label>\r\n                    <i class=\"bar\"></i>\r\n                </div>\r\n            </div>\r\n        </div>\r\n    </div>\r\n    <div class=\"row\">\r\n        <div class=\"col-xs-12 col-md-3\">\r\n            <div class=\"form-group\">\r\n                <label class=\"control\"> Over Budget:</label>\r\n            </div>\r\n        </div>\r\n        <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n            <div class=\"form-group\">\r\n                <div class=\"main-ctrl\">\r\n                    <div class=\"mask-text \">\r\n                        <input type=\"text\" name=\"OverBudget\" [(ngModel)]=\"entity.overBudgetCostNoInt\" class=\"input-text\" inputfocus readonly />\r\n                        <label class=\"control-label\"> Over Budget </label>\r\n                        <i class=\"bar\"></i>\r\n                    </div>\r\n                </div>\r\n            </div>\r\n        </div>\r\n        <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n            <div class=\"form-group\">\r\n                <label class=\"control control-checkbox\">\r\n                    <b>Recoup Interest </b>\r\n                    <input type=\"checkbox\" name=\"RecoupInterest\" [checked]=\"entity.recoupInd\" [(ngModel)]=\"entity.recoupInd\">\r\n                    <div class=\"control-indicator\"></div>\r\n                </label>\r\n            </div>\r\n        </div>\r\n        <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n            <div class=\"form-group\">\r\n                <div class=\"mask-text cust-text-focus\">\r\n                    <datepicker id=\"checkDate\" [(datepickerValue)]=\"localvariables.recoupedDate\" (onChange)=\"onChangeRecoupDate($event)\" (onClear)=\"onCheckDateClear($event)\" [(ngModel)]=\"entity.checkDate\" ngDefaultControl name=\"checkDate\" class=\" cust-widget\"></datepicker>\r\n                    <label class=\"control-label\"> Recouped Date </label>\r\n                    <i class=\"bar\"></i>\r\n                </div>\r\n            </div>\r\n        </div>\r\n    </div>\r\n    <div class=\"short-divider row\">\r\n        <hr />\r\n    </div>\r\n    <h5 class=\"h5\"> <span>Net Distribution</span></h5>\r\n    <div class=\"row\">\r\n        <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n            <div class=\"form-group\">\r\n                <div class=\"mask-text \">\r\n                    <input type=\"text\" name=\"ProdShr\" [(ngModel)]=\"entity.producerShare\" class=\"input-text\" inputfocus readonly />\r\n                    <label class=\"control-label\"> Producer Share</label>\r\n                    <i class=\"bar\"></i>\r\n                </div>\r\n            </div>\r\n        </div>\r\n        <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n            <div class=\"form-group\">\r\n                <div class=\"mask-text \">\r\n                    <input type=\"text\" name=\"ProdShrAdj\" [(ngModel)]=\"entity.producerShareAdj\" class=\"input-text\" inputfocus readonly />\r\n                    <label class=\"control-label\">  Producer Share Adjustments</label>\r\n                    <i class=\"bar\"></i>\r\n                </div>\r\n            </div>\r\n        </div>\r\n    </div>\r\n</div>\r\n<div class=\"cust-kendo-dialog-buttons text-right\">\r\n    <savecancelbuttonpanel [disableSaveButton]=\"!checkFormValid()\" (onSaveClick)=\"onClickSave()\" (onCancelClick)=\"onClickedCancel()\"></savecancelbuttonpanel>\r\n</div>\r\n<loader *ngIf=\"isLoading\"></loader>\r\n";

/***/ }),

/***/ 2272:
/***/ (function(module, exports) {

module.exports = "<div class=\"cust-kendo-content view-panel\">\r\n    <div *ngFor=\" let item of GridResult; let rowIndex = index\">\r\n        <div class=\"row\">\r\n            <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                <strong class=\"vp-title\">Product :</strong>\r\n                {{item.productTitle}}\r\n            </div>\r\n            <div class=\"col-xs-12 col-sm-6 col-md-3 col-lg-3\">\r\n                <div class=\"form-group\">\r\n                    <div class=\"mask-text focused cust-widget\">\r\n                        <kendo-numerictextbox name=\"percentToApply\" [value]=\"item.allocPct\" [format]=\"'n2'\" [min]=\"0\" [max]=\"100\" [autoCorrect]=\"true\" [(ngModel)]=\"item.allocPct\">\r\n                        </kendo-numerictextbox>\r\n                        <label class=\"control-label\">Percent to Apply :</label>\r\n                        <i class=\"bar\"></i>\r\n                    </div>\r\n                </div>\r\n            </div>\r\n        </div>\r\n        <h5 class=\"h5\"> <span> Calculate Percent </span></h5>\r\n        <div class=\"row\">\r\n\r\n            <div class=\"col-xs-12 or-operator-wrap\">\r\n                <div class=\"row\">\r\n                    <div class=\"col-xs-12 col-sm-3 col-md-3\">\r\n                        <div class=\"form-group\">\r\n                            <div class=\"mask-text focused cust-widget\">\r\n                                <kendo-numerictextbox name=\"percentToApply\" [value]=\"item.stmtPct\" [format]=\"'n2'\" [min]=\"0\" [max]=\"999.99\" [autoCorrect]=\"true\" [(ngModel)]=\"item.stmtPct\">\r\n                                </kendo-numerictextbox>\r\n                                <label class=\"control-label\"> Statement Episodes</label>\r\n                                <i class=\"bar\"></i>\r\n                            </div>\r\n                        </div>\r\n                        <span class=\"or-operator\">\r\n                            <strong> / </strong>\r\n                        </span>\r\n                    </div>\r\n                    <div class=\"col-xs-12 col-sm-9\">\r\n                        <div class=\"row\">\r\n                            <div class=\"col-xs-12 col-sm-4\">\r\n                                <div class=\"form-group\">\r\n                                    <div class=\"mask-text focused cust-widget\">\r\n                                        <kendo-numerictextbox name=\"percentToApply\" [value]=\"item.actualPct\" [format]=\"'n2'\" [min]=\"0\" [max]=\"999.99\" [autoCorrect]=\"true\" [(ngModel)]=\"item.actualPct\">\r\n                                        </kendo-numerictextbox>\r\n                                        <label class=\"control-label\">Number of Actual Episodes :</label>\r\n                                        <i class=\"bar\"></i>\r\n                                    </div>\r\n                                </div>\r\n                            </div>\r\n                            <div class=\"col-xs-12 col-sm-4\">\r\n                                <div class=\"form-group\">\r\n                                    <div class=\"mask-text data-clear-button\">\r\n                                        <input type=\"text\" name=\"GLItemCode\" [(ngModel)]=\"item.allocPctItemCd\" inputfocus readonly />\r\n                                        <label class=\"control-label\" for=\"Supervisor\"> Item :</label>\r\n                                        <span class=\"cust-side-btn\" (click)=\"onClickSelectItem(rowIndex,0)\" title=\"Flyoff Search\">\r\n                                            <span class=\"k-icon k-i-find-and-replace\"></span>\r\n                                        </span>\r\n                                        <i class=\"bar\"></i>\r\n                                    </div>\r\n                                </div>\r\n                            </div>\r\n                        </div>\r\n                    </div>\r\n                </div>\r\n            </div>\r\n        </div>\r\n    </div>\r\n</div>\r\n<div class=\"cust-kendo-dialog-buttons\">\r\n    <savecancelbuttonpanel [disableSaveButton]=\"false\" (onSaveClick)=\"onClickSave()\" (onCancelClick)=\"onClickedCancel()\"></savecancelbuttonpanel>\r\n</div>\r\n<kendo-dialog title=\"Select Item\" *ngIf=\"isOpenSearch\" (close)=\"closeSearch()\" class=\"cust-kendo-dialog edit-dialog lg-dialog\" [ngDraggable]=\"draggable\" [handle]=\"myHandle\">\r\n    <div class=\"dlg-draggable \" #myHandle>\r\n    </div>\r\n    <glitemcodesearch [GLIndicator]=\"'0'\" [statementId]=\"entity.stmtTemplate\" [GLSearchModuleType]=\"'2'\" (onselGLItemRow)=\"onSelGLItemRow($event)\" (ondblClickGLItemRow)=\"onDblClickGLItemRow($event)\"></glitemcodesearch>\r\n    <div class=\"cust-kendo-dialog-buttons\">\r\n        <div class=\"text-right\">\r\n            <button class=\"k-button k-primary\" (click)=\"onClickFlyoffOk()\">OK</button>\r\n            <button class=\"k-button\" (click)=\"closeSearch()\">Cancel</button>\r\n        </div>\r\n    </div>\r\n</kendo-dialog>\r\n<loader *ngIf=\"isLoading\"></loader>\r\n";

/***/ })

});
//# sourceMappingURL=16-chunk.c0aaf51df4ff17ad4755.js.map