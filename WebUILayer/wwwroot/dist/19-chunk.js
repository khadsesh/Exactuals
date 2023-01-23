webpackJsonp([19],{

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

/***/ 1879:
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "a", function() { return StmtWizardContractStmtComponent; });
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_0__angular_component__ = __webpack_require__(46);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_1__providers_providers_component__ = __webpack_require__(9);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_2__kendo_component__ = __webpack_require__(69);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_3__config_global_settings__ = __webpack_require__(25);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_4_ng2_toastr_ng2_toastr__ = __webpack_require__(12);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_4_ng2_toastr_ng2_toastr___default = __webpack_require__.n(__WEBPACK_IMPORTED_MODULE_4_ng2_toastr_ng2_toastr__);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_5__providers_AutocompleteService__ = __webpack_require__(865);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_6__stmtwizardbase_component__ = __webpack_require__(1756);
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







var StmtWizardContractStmtComponent = (function (_super) {
    __extends(StmtWizardContractStmtComponent, _super);
    function StmtWizardContractStmtComponent(_router, autoService, aservice, _message, toastr, vcr, toastrOptions, globalSettings, service, zone) {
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
        _this.amtFieldsIds = [3];
        _this.GridModel = [{ field: 'stmtNumber', title: 'Statement Number', width: 80, filterable: true, },
            { field: 'sequenceNumber', title: 'Sequence Number', width: 50, filterable: true, alignment: 'text-center' },
            { field: 'action', title: 'Action', width: 50, filterable: true, alignment: 'text-center' },
            { field: 'distfeePct', title: 'Override', width: 80, filterable: true, filter: 'numeric', alignment: 'text-right', format: "#,0.0000;(#,0.0000)" },
            { field: 'hvRoyaltyRentalPct', title: 'HV Rental %', width: 80, filterable: true, format: '{0:n4}', filter: 'numeric', alignment: 'text-right' },
            { field: 'hvRoyaltySellthruPct', title: 'HV SellThru %', width: 80, filterable: true, format: '{0:n4}', filter: 'numeric', alignment: 'text-right' },
            { field: 'prorate', title: 'Pro Rate Exp', width: 80, filterable: true, },
            { field: 'fixedRollingInd', title: 'Fixed or Rolling', width: 80, filterable: true, },
            { field: 'stmtDescription', title: 'Statement Name', width: 100, filterable: true, },
            { field: 'triggerEvent', title: 'Triggering Event', width: 100, filterable: true, },];
        _this.entity = new Entity();
        _this.localVariables = new LocalVariables();
        return _this;
    }
    StmtWizardContractStmtComponent.prototype.ngOnInit = function () {
        this.overrideActualAccessControl(true, false, true);
        this.setWindowAccessId(this.globalSettings);
        this.SetSpliterHeight(window.innerHeight);
        this.getStmtWizardLocalStorage();
        this.setEntity();
        this.getDistributionAction();
        this.getGridData({ wizardId: this.entity.wizardId });
        this.setMultiProgressBar();
    };
    StmtWizardContractStmtComponent.prototype.ngDoCheck = function () {
        this.SetSpliterHeight(window.innerHeight - this.naturalSrce);
        this.windowCurrentHeight = window.innerHeight;
        this.config.height = this.setGridViewHeight(50);
    };
    StmtWizardContractStmtComponent.prototype.getNaturalSourceHeight = function (e) {
        this.naturalSrce = e;
    };
    StmtWizardContractStmtComponent.prototype.setMultiProgressBar = function () {
        if ((this.entity.ctype == __WEBPACK_IMPORTED_MODULE_6__stmtwizardbase_component__["b" /* ContractTypes */].Breakeven || this.entity.ctype == __WEBPACK_IMPORTED_MODULE_6__stmtwizardbase_component__["b" /* ContractTypes */].AGBreakeven) && ((this.entity.breakevenFixedId && !this.entity.breakevenRollingId) || (!this.entity.breakevenFixedId && this.entity.breakevenRollingId)))
            this.listItems = this.getMultiStateProgressBarList("BREAKEVENFixedOrRolling", 5);
        else if ((this.entity.ctype == __WEBPACK_IMPORTED_MODULE_6__stmtwizardbase_component__["b" /* ContractTypes */].Breakeven || this.entity.ctype == __WEBPACK_IMPORTED_MODULE_6__stmtwizardbase_component__["b" /* ContractTypes */].AGBreakeven) && (this.entity.breakevenFixedId && this.entity.breakevenRollingId))
            this.listItems = this.getMultiStateProgressBarList("BREAKEVENFixedAndRolling", 6);
    };
    StmtWizardContractStmtComponent.prototype.getDistributionAction = function () {
        var _this = this;
        this.isLoading = true;
        this.autoService.GetListItemData({ itemData: "DIST_ACTION" }, "GetSystemCodeListCommonCode").subscribe(function (result) {
            _this.distributionActionTypeData = result.json();
        }, function (errData) { _this.isLoading = false; });
        this.isLoading = false;
    };
    StmtWizardContractStmtComponent.prototype.postonSelectGridRow = function (e) {
        this.localVariables.groupBreakevenId = this.entity.groupBreakevenId;
        this.setEntity();
        this.getGridSelectedRecord({ groupBreakevenId: this.entity.groupBreakevenId, contractId: this.entity.contractId });
    };
    StmtWizardContractStmtComponent.prototype.postSelectedRecord = function () {
        this.onDistributionActionChange(this.entity.action);
        if (this.entity.distfeePct && this.localVariables.selectedActionData == ">") {
            var fixedRolling = this.entity.breakTypeCode == "F" ? "Fixed" : "Rolling";
            this.entity.stmtDescription = fixedRolling + " Breakeven with " + this.entity.distfeePct + " % Fees";
            this.entity.nextDescription = this.entity.distfeePct + "%";
        }
        if (this.localVariables.selectedActionData == "=") {
            this.entity.stmtDescription = "Actual Breakeven";
        }
        this.setEntity();
    };
    StmtWizardContractStmtComponent.prototype.onDistributionActionChange = function (value) {
        this.localVariables.selectedActionData = this.getItemData(this.distributionActionTypeData, value, null);
        this.entity.action = value;
    };
    StmtWizardContractStmtComponent.prototype.onClickSave = function () {
        this.entity.groupBreakevenId = this.localVariables.groupBreakevenId;
        this.setEntity();
        if (this.checkFormValid()) {
            this.entity.ctype == __WEBPACK_IMPORTED_MODULE_6__stmtwizardbase_component__["b" /* ContractTypes */].AGBreakeven ? this.entity.grossNetInd = "Y" : this.entity.grossNetInd = "N";
            this.entity.distfeePct = this.entity.distfeePct == "" ? null : this.entity.distfeePct;
            this.entity.hvRoyaltySellthruPct = this.entity.hvRoyaltySellthruPct == "" ? null : this.entity.hvRoyaltySellthruPct;
            this.entity.hvRoyaltyRentalPct = this.entity.hvRoyaltyRentalPct == "" ? null : this.entity.hvRoyaltyRentalPct;
            this.entity.stmtDescription = this.entity.stmtDescription == "" ? null : this.entity.stmtDescription;
            this.onClickSaveRecord(this.entity);
        }
    };
    StmtWizardContractStmtComponent.prototype.postInsertUpdateGrid = function () {
        this.setEntity();
        this.getGridData({ wizardId: this.entity.wizardId });
    };
    StmtWizardContractStmtComponent.prototype.checkFormValid = function () {
        if (this.entity.hVRoyaltyRentalPct && !this.numberRangeValidation(this.entity.hVRoyaltyRentalPct, 0, 100, "Home Video - Rental"))
            return false;
        if (this.entity.hVRoyaltySellthruPct && !this.numberRangeValidation(this.entity.hVRoyaltySellthruPct, 0, 100, "Home Video - Sell Thru"))
            return false;
        if (this.entity.action) {
            if (this.entity.distfeePct && !this.numberRangeValidation(this.entity.distfeePct, 0, 100, "Distribution Percent"))
                return false;
        }
        return true;
    };
    StmtWizardContractStmtComponent.prototype.onClickNext = function () {
        this.onNextClick('/participation/setup-contract-break-part-share', this.globalSettings, this.zone);
    };
    StmtWizardContractStmtComponent.prototype.onClickBack = function () {
        this.onBackClick('/participation/setup-contract-royalty-rate-override', this.globalSettings, this.zone);
    };
    StmtWizardContractStmtComponent.prototype.onClickCancel = function () {
        this.onCancelClick(this.entity.wizardId, this.entity.contractId, this.globalSettings, this.zone);
    };
    StmtWizardContractStmtComponent.prototype.closeChild = function () {
        this.close();
        if (this.selectedRow)
            this.onSelectGridRow(this.selectedRow);
    };
    return StmtWizardContractStmtComponent;
}(__WEBPACK_IMPORTED_MODULE_6__stmtwizardbase_component__["a" /* StatementWizardBase */]));
StmtWizardContractStmtComponent = __decorate([
    __webpack_require__.i(__WEBPACK_IMPORTED_MODULE_0__angular_component__["g" /* Component */])({
        selector: 'stmtwizardcontractstmt',
        template: __webpack_require__(2095),
        host: { '(window:resize)': 'onWindowResize($event)' }
    }),
    __metadata("design:paramtypes", [typeof (_a = typeof __WEBPACK_IMPORTED_MODULE_0__angular_component__["h" /* Router */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_0__angular_component__["h" /* Router */]) === "function" && _a || Object, typeof (_b = typeof __WEBPACK_IMPORTED_MODULE_5__providers_AutocompleteService__["a" /* AutocompleteService */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_5__providers_AutocompleteService__["a" /* AutocompleteService */]) === "function" && _b || Object, typeof (_c = typeof __WEBPACK_IMPORTED_MODULE_1__providers_providers_component__["a" /* AuthenticationService */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_1__providers_providers_component__["a" /* AuthenticationService */]) === "function" && _c || Object, typeof (_d = typeof __WEBPACK_IMPORTED_MODULE_2__kendo_component__["i" /* DialogService */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_2__kendo_component__["i" /* DialogService */]) === "function" && _d || Object, typeof (_e = typeof __WEBPACK_IMPORTED_MODULE_4_ng2_toastr_ng2_toastr__["ToastsManager"] !== "undefined" && __WEBPACK_IMPORTED_MODULE_4_ng2_toastr_ng2_toastr__["ToastsManager"]) === "function" && _e || Object, typeof (_f = typeof __WEBPACK_IMPORTED_MODULE_0__angular_component__["i" /* ViewContainerRef */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_0__angular_component__["i" /* ViewContainerRef */]) === "function" && _f || Object, typeof (_g = typeof __WEBPACK_IMPORTED_MODULE_4_ng2_toastr_ng2_toastr__["ToastOptions"] !== "undefined" && __WEBPACK_IMPORTED_MODULE_4_ng2_toastr_ng2_toastr__["ToastOptions"]) === "function" && _g || Object, typeof (_h = typeof __WEBPACK_IMPORTED_MODULE_3__config_global_settings__["a" /* GlobalSettings */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_3__config_global_settings__["a" /* GlobalSettings */]) === "function" && _h || Object, typeof (_j = typeof __WEBPACK_IMPORTED_MODULE_1__providers_providers_component__["b" /* ParisDBService */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_1__providers_providers_component__["b" /* ParisDBService */]) === "function" && _j || Object, typeof (_k = typeof __WEBPACK_IMPORTED_MODULE_0__angular_component__["o" /* NgZone */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_0__angular_component__["o" /* NgZone */]) === "function" && _k || Object])
], StmtWizardContractStmtComponent);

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

/***/ 1880:
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
Object.defineProperty(__webpack_exports__, "__esModule", { value: true });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "StmtWizardContractStmtModule", function() { return StmtWizardContractStmtModule; });
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_0__angular_component__ = __webpack_require__(46);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_1__common_participationcommon_module__ = __webpack_require__(1755);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_2__kendo_component__ = __webpack_require__(69);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_3__common_pariscommon_Module__ = __webpack_require__(449);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_4__directives_parisdirective_module__ = __webpack_require__(450);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_5__common_loader_module__ = __webpack_require__(274);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_6__stmtwizardcontractstmt_component__ = __webpack_require__(1879);
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};







var StmtWizardContractStmtModule = (function () {
    function StmtWizardContractStmtModule() {
    }
    return StmtWizardContractStmtModule;
}());
StmtWizardContractStmtModule = __decorate([
    __webpack_require__.i(__WEBPACK_IMPORTED_MODULE_0__angular_component__["a" /* NgModule */])({
        declarations: [__WEBPACK_IMPORTED_MODULE_6__stmtwizardcontractstmt_component__["a" /* StmtWizardContractStmtComponent */]],
        imports: [__WEBPACK_IMPORTED_MODULE_0__angular_component__["b" /* FormsModule */], __WEBPACK_IMPORTED_MODULE_0__angular_component__["c" /* CommonModule */], __WEBPACK_IMPORTED_MODULE_0__angular_component__["d" /* AngularSplitModule */],
            __WEBPACK_IMPORTED_MODULE_2__kendo_component__["a" /* InputsModule */], __WEBPACK_IMPORTED_MODULE_2__kendo_component__["b" /* ButtonsModule */], __WEBPACK_IMPORTED_MODULE_2__kendo_component__["d" /* DatePickerModule */], __WEBPACK_IMPORTED_MODULE_2__kendo_component__["c" /* DialogModule */], __WEBPACK_IMPORTED_MODULE_2__kendo_component__["e" /* ExcelModule */], __WEBPACK_IMPORTED_MODULE_2__kendo_component__["f" /* GridModule */], __WEBPACK_IMPORTED_MODULE_2__kendo_component__["g" /* AutoCompleteModule */], __WEBPACK_IMPORTED_MODULE_2__kendo_component__["h" /* PDFExportModule */],
            __WEBPACK_IMPORTED_MODULE_3__common_pariscommon_Module__["a" /* ParisCommonModule */], __WEBPACK_IMPORTED_MODULE_4__directives_parisdirective_module__["a" /* ParisDirectiveModule */], __WEBPACK_IMPORTED_MODULE_5__common_loader_module__["a" /* LoaderModule */], __WEBPACK_IMPORTED_MODULE_1__common_participationcommon_module__["a" /* ParticipationCommonModule */], __WEBPACK_IMPORTED_MODULE_0__angular_component__["f" /* RouterModule */].forChild([{ path: '', component: __WEBPACK_IMPORTED_MODULE_6__stmtwizardcontractstmt_component__["a" /* StmtWizardContractStmtComponent */] }])],
        exports: [__WEBPACK_IMPORTED_MODULE_6__stmtwizardcontractstmt_component__["a" /* StmtWizardContractStmtComponent */]]
    })
], StmtWizardContractStmtModule);



/***/ }),

/***/ 2095:
/***/ (function(module, exports) {

module.exports = "<contract-search [isSearchRequired]=\"'false'\" (getNaturalSourceHeight)=\"getNaturalSourceHeight($event)\"></contract-search>\r\n<div class=\"split-example\" [style.height.px]=\"splitHeight\">\r\n    <split direction=\"vertical\" [gutterSize]=\"spliterSepratorSize\">\r\n        <split-area [size]=\"panSize\" #spliAreaHeight>\r\n            <div class=\"kendo-panel kendo-panel-default\" [class.disable-uppanel]=\"togglePanel.showPanelUpdate\">\r\n                <div class=\"kendo-panel-heading\" data-panel=\"data-panel\">\r\n                    <div class=\"row\">\r\n                        <div class=\"col-xs-4\"><b>Contract Statement List</b></div>\r\n                        <div class=\"col-xs-4\">\r\n                            <multistate-progressbar [listItems]=\"listItems\"> </multistate-progressbar>\r\n                        </div>\r\n                    </div>\r\n                    <buttonpanel (onClickUpdate)=\"onClickUpdateRecord()\" [PanelAccess]=\"buttonPanelAccess\"></buttonpanel>\r\n                </div>\r\n                <div class=\"kendo-panel-body \">\r\n                    <section class=\"top-result-ctrl\" #topResultCtrl>\r\n                        <div class=\"inline-control form-group\">\r\n                            <div class=\"inline-group\"><button (click)=\"onClickCancel()\" kendoButton class=\"k-button\">Cancel</button></div>\r\n                            <div class=\"inline-group\"><button (click)=\"onClickBack()\" kendoButton [primary]=\"true\" class=\"k-button\">Back</button></div>\r\n                            <div class=\"inline-group\"><button (click)=\"onClickNext()\" kendoButton [primary]=\"true\" class=\"k-button\">Next</button></div>\r\n                        </div>\r\n                    </section>\r\n                    <div class=\"clearfix\"></div>\r\n                    <div class=\"row\">\r\n                        <div class=\"col-xs-12\">\r\n                            <gridview [data]=\"gridData\" [excelExportData]=\"GridResult\" [config]=\"config\" [columns]=\"GridModel\" [state]=\"state\" (resetFilter)=\"resetFilter()\" (onSelectrow)=\"onSelectGridRow($event)\" (ondblClickrow)=\"onDoubleClickGridRow($event)\" (dataStateChange)=\"dataStateChange($event)\" [(highlightedRow)]=\"highlightedRows\" [amtFieldsIds]=\"amtFieldsIds\"></gridview>\r\n                        </div>\r\n                    </div>\r\n                </div>\r\n            </div>\r\n        </split-area>\r\n        <split-area [size]=\"100-panSize\">\r\n            <div class=\"kendo-panel  kendo-panel-default\" *ngIf=\"togglePanel.showPanelUpdate || togglePanel.showPanelDetail\">\r\n                <div class=\"kendo-panel-heading\" data-panel=\"data-panel\">\r\n                    <b> Breakeven Statement Term Maintenance </b>\r\n                    <span data-tooltip-left=\"Return\" class=\"pull-right p-btn-return \" (click)=\"onReturn();\">\r\n                        <i class=\"glyphicon glyphicon-share-alt\"> </i>\r\n                    </span>\r\n                    <span *ngIf=\"togglePanel.showPanelUpdate\" class=\" pull-right mode-label\"> <small> Mode : </small>  <span class=\"label label-info\">{{mode}}</span> &nbsp;</span>\r\n                </div>\r\n                <div class=\"kendo-panel-body view-panel\">\r\n                    <div class=\"fix-panel\" [hidden]=\"togglePanel.showPanelUpdate\">\r\n                        <div class=\"row\">\r\n                            <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                                <strong class=\"vp-title\">Distribution Action:</strong>\r\n                                <p class=\"vp-value\">{{localVariables.selectedActionData}}</p>\r\n                            </div>\r\n                            <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                                <strong class=\"vp-title\">Distribution Percent:</strong>\r\n                                <p class=\"vp-value\">{{entity.distfeePct}}</p>\r\n                            </div>\r\n                            <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                                <strong class=\"vp-title\">Home Video - Sell Thru:</strong>\r\n                                <p class=\"vp-value\">{{entity.hvRoyaltySellthruPct}}</p>\r\n                            </div>\r\n                            <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                                <strong class=\"vp-title\">Home Video - Rental:</strong>\r\n                                <p class=\"vp-value\">{{entity.hvRoyaltyRentalPct}}</p>\r\n                            </div>\r\n                        </div>\r\n                        <div class=\"row\">\r\n                            <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                                <strong class=\"vp-title\">Statement Name:</strong>\r\n                                <p class=\"vp-value\">{{entity.stmtDescription}}</p>\r\n                            </div>\r\n                            <div class=\"col-xs-6 col-md-3\">\r\n                                <label class=\"control control-checkbox\">\r\n                                    Pro Rate Expenses\r\n                                    <input type=\"checkbox\" disabled=\"disabled\" name=\"ProRateExpensesIndicator\" [checked]=\"entity.prorate\">\r\n                                    <div class=\"control-indicator\"></div>\r\n                                </label>\r\n                            </div>\r\n                            <div class=\"col-xs-6 form-group\">\r\n                                <label class=\"control control-radio radio-inline\">\r\n                                    Fixed\r\n                                    <input type=\"radio\" disabled=\"disabled\" [(ngModel)]=\"entity.breakTypeCode\" [value]=\"'F'\" name=\"FixedInd\">\r\n                                    <div class=\"control-indicator\"></div>\r\n                                </label>\r\n                                <label class=\"control control-radio radio-inline\">\r\n                                    Rolling\r\n                                    <input type=\"radio\" disabled=\"disabled\" [(ngModel)]=\"entity.breakTypeCode\" [value]=\"'R'\" name=\"RollingInd\">\r\n                                    <div class=\"control-indicator\"></div>\r\n                                </label>\r\n                            </div>\r\n                        </div>\r\n                    </div>\r\n                    <div class=\"ad-ed-panel\" [hidden]=\"!togglePanel.showPanelUpdate\">\r\n                        <form>\r\n                            <div class=\"row\">\r\n                                <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                                    <div class=\"form-group\">\r\n                                        <div class=\"mask-text\">\r\n                                            <autocompletelist [(AutodataSource)]=\"distributionActionTypeData\" (onValueChange)=\"onDistributionActionChange($event)\" [selectedValue]=\"localVariables.selectedActionData\" [istoggle]=\"'true'\" class=\"cust-widget\" [Disabled]=\"!entity.action\"></autocompletelist>\r\n                                            <label class=\"control-label\"> Distribution Action <span *ngIf=\"entity.action\" class=\"k-required\">*</span></label>\r\n                                            <i class=\"bar\"></i>\r\n                                        </div>\r\n                                    </div>\r\n                                </div>\r\n                                <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                                    <div class=\"form-group\">\r\n                                        <div class=\"mask-text cust-widget cust-text-focus\">\r\n                                            <kendo-numerictextbox name=\"DistributionPercent\" [value]=\"entity.distfeePct\" [format]=\"'n4'\" [min]=\"0\" [max]=\"100\" [autoCorrect]=\"true\" [step]=\"0.01\" [(ngModel)]=\"entity.distfeePct\" [disabled]=\"!entity.action\" #Description=\"ngModel\"> </kendo-numerictextbox>\r\n                                            <label class=\"control-label\">Distribution Percent</label>\r\n                                            <i class=\"bar\"></i>\r\n                                        </div>\r\n                                    </div>\r\n                                </div>\r\n                                <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                                    <div class=\"form-group\">\r\n                                        <div class=\"mask-text cust-widget cust-text-focus\">\r\n                                            <kendo-numerictextbox name=\"HomeVideoSellthru\" [value]=\"entity.hvRoyaltySellthruPct\" [format]=\"'n4'\" [min]=\"0\" [max]=\"100\" [autoCorrect]=\"true\" [step]=\"0.01\" [(ngModel)]=\"entity.hvRoyaltySellthruPct\" #Description=\"ngModel\"> </kendo-numerictextbox>\r\n                                            <label class=\"control-label\">Home Video - Sell Thru </label>\r\n                                            <i class=\"bar\"></i>\r\n                                        </div>\r\n                                    </div>\r\n                                </div>\r\n                                <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                                    <div class=\"form-group\">\r\n                                        <div class=\"mask-text cust-widget cust-text-focus\">\r\n                                            <kendo-numerictextbox name=\"HomeVideoRental\" [value]=\"entity.hvRoyaltyRentalPct\" [format]=\"'n4'\" [min]=\"0\" [max]=\"100\" [autoCorrect]=\"true\" [step]=\"0.01\" [(ngModel)]=\"entity.hvRoyaltyRentalPct\" #Description=\"ngModel\"> </kendo-numerictextbox>\r\n                                            <label class=\"control-label\">Home Video - Rental </label>\r\n                                            <i class=\"bar\"></i>\r\n                                        </div>\r\n                                    </div>\r\n                                </div>\r\n                            </div>\r\n                            <div class=\"row\">\r\n                                <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                                    <div class=\"form-group\">\r\n                                        <div class=\"mask-text\">\r\n                                            <input type=\"text\" name=\"statementItemDesc\" inputfocus [(ngModel)]=\"entity.stmtDescription\" readonly />\r\n                                            <label class=\"control-label\">Statement Name</label>\r\n                                            <i class=\"bar\"></i>\r\n                                        </div>\r\n                                    </div>\r\n                                </div>\r\n                                <div class=\"col-xs-6 col-md-3 form-group\">\r\n                                    <label class=\"control control-checkbox\">\r\n                                        Pro Rate Expenses\r\n                                        <input type=\"checkbox\" [disabled]=\"entity.grossNetInd =='disabled'\" name=\"ProRateExpenses\" [checked]=\"entity.prorate\">\r\n                                        <div class=\"control-indicator\"></div>\r\n                                    </label>\r\n                                </div>\r\n                                <div class=\"col-xs-6 form-group\">\r\n                                    <label class=\"control control-radio radio-inline\">\r\n                                        Fixed\r\n                                        <input type=\"radio\" [disabled]=\"entity.disableFixed == 'Y' || !entity.breakTypeCode || !entity.breakEvenNetFixedTemplateId\" [(ngModel)]=\"entity.breakTypeCode\" [value]=\"'F'\" name=\"FixedInd\">\r\n                                        <div class=\"control-indicator\"></div>\r\n                                    </label>\r\n                                    <label class=\"control control-radio radio-inline\">\r\n                                        Rolling\r\n                                        <input type=\"radio\" [disabled]=\"!entity.breakTypeCode || !entity.breakEvenNetRollingTemplateId\" [(ngModel)]=\"entity.breakTypeCode\" [value]=\"'R'\" name=\"RollingInd\">\r\n                                        <div class=\"control-indicator\"></div>\r\n                                    </label>\r\n                                </div>\r\n                            </div>\r\n                        </form>\r\n                    </div>\r\n                </div>\r\n                <div class=\"kendo-panel-footer\" [hidden]=\"!togglePanel.showPanelUpdate\">\r\n                    <savecancelbuttonpanel [disableSaveButton]=\"(entity.action && !localVariables.selectedActionData) || disableSaveButton\" (onSaveClick)=\"onClickSave()\" (onCancelClick)=\"closeChild()\"></savecancelbuttonpanel>\r\n                </div>\r\n            </div>\r\n        </split-area>\r\n    </split>\r\n</div>\r\n<loader *ngIf=\"isLoading\"></loader>";

/***/ })

});
//# sourceMappingURL=19-chunk.js.map