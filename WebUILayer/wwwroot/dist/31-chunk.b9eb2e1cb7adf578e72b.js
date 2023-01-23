webpackJsonp([31],{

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

/***/ 1891:
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "a", function() { return StmtWizardAssignTemplatesComponent; });
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_0__angular_component__ = __webpack_require__(49);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_1__providers_providers_component__ = __webpack_require__(7);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_2__kendo_component__ = __webpack_require__(66);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_3__config_global_settings__ = __webpack_require__(25);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_4_ng2_toastr_ng2_toastr__ = __webpack_require__(11);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_4_ng2_toastr_ng2_toastr___default = __webpack_require__.n(__WEBPACK_IMPORTED_MODULE_4_ng2_toastr_ng2_toastr__);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_5__providers_AutocompleteService__ = __webpack_require__(821);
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







var StmtWizardAssignTemplatesComponent = (function (_super) {
    __extends(StmtWizardAssignTemplatesComponent, _super);
    function StmtWizardAssignTemplatesComponent(_router, autoService, aservice, _message, toastr, vcr, toastrOptions, globalSettings, service, zone) {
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
        _this.wizardOptionsData = [{ itemValue: 'SER', itemData: 'Add a Series' },
            { itemValue: 'OTH', itemData: 'Other' }];
        _this.entity = new Entity();
        _this.localvariables = new LocalVariables();
        _this.isLoading = true;
        return _this;
    }
    StmtWizardAssignTemplatesComponent.prototype.ngOnInit = function () {
        this.overrideActualAccessControl(true, true, true);
        this.setWindowAccessId(this.globalSettings);
        this.getLocalStorage();
    };
    StmtWizardAssignTemplatesComponent.prototype.ngDoCheck = function () {
        this.SetSpliterHeight(window.innerHeight - this.naturalSrce);
        this.windowCurrentHeight = window.innerHeight;
        this.config.height = this.setGridViewHeight(50);
    };
    StmtWizardAssignTemplatesComponent.prototype.getExhibitType = function () {
        var _this = this;
        this.service.GetData({ contractId: this.entity.contractId, cGFlag: 'C' }, "SharedServices", "GetCotractGroupHeader").subscribe(function (result) {
            if (result.json().message.status) {
                _this.entity.wizardType = result.json().entity.exhibitType;
                var localStorageValues = JSON.parse(localStorage.getItem("setupContractStmtWizard"));
                if (!localStorageValues.wizardType)
                    localStorage.setItem("setupContractStmtWizard", JSON.stringify({ "wizardType": _this.entity.wizardType, "contractId": localStorageValues.contractId, "ctype": localStorageValues.Net }));
                _this.postWizardType();
            }
            else {
                _this.showMessage("Contract's exhibit type does not support wizard");
                _this.isLoading = false;
                _this.onClickCancel();
            }
        }, function (errData) { _this.isLoading = false; });
    };
    StmtWizardAssignTemplatesComponent.prototype.postWizardType = function () {
        this.getStmtWizardLocalStorage();
        this.setEntity();
        if (this.entity.wizardType == "TV") {
            this.setContrcatType();
            this.fillTVAutoComplete();
        }
        else {
            this.setLocalStorageAndControls();
            this.fillAutoComplete();
        }
    };
    StmtWizardAssignTemplatesComponent.prototype.getNaturalSourceHeight = function (e) {
        this.naturalSrce = e;
    };
    StmtWizardAssignTemplatesComponent.prototype.setMultiProgressBar = function () {
        if (this.entity.wizardType == "TV") {
            this.listItems = this.getMultiStateProgressBarList("TV", 1);
        }
        else {
            if (this.entity.ctype == __WEBPACK_IMPORTED_MODULE_6__stmtwizardbase_component__["b" /* ContractTypes */].Gross || !this.entity.ctype)
                this.listItems = this.getMultiStateProgressBarList(__WEBPACK_IMPORTED_MODULE_6__stmtwizardbase_component__["b" /* ContractTypes */].Gross, 1);
            else if (this.entity.ctype == __WEBPACK_IMPORTED_MODULE_6__stmtwizardbase_component__["b" /* ContractTypes */].Net)
                this.listItems = this.getMultiStateProgressBarList(__WEBPACK_IMPORTED_MODULE_6__stmtwizardbase_component__["b" /* ContractTypes */].Net, 1);
            else if (this.entity.ctype == __WEBPACK_IMPORTED_MODULE_6__stmtwizardbase_component__["b" /* ContractTypes */].Bonus)
                this.listItems = this.getMultiStateProgressBarList(__WEBPACK_IMPORTED_MODULE_6__stmtwizardbase_component__["b" /* ContractTypes */].Bonus, 1);
            else if ((this.entity.ctype == __WEBPACK_IMPORTED_MODULE_6__stmtwizardbase_component__["b" /* ContractTypes */].Breakeven || this.entity.ctype == __WEBPACK_IMPORTED_MODULE_6__stmtwizardbase_component__["b" /* ContractTypes */].AGBreakeven) && ((this.entity.breakevenFixedId && !this.entity.breakevenRollingId) || (!this.entity.breakevenFixedId && this.entity.breakevenRollingId)))
                this.listItems = this.getMultiStateProgressBarList("BREAKEVENFixedOrRolling", 1);
            else if ((this.entity.ctype == __WEBPACK_IMPORTED_MODULE_6__stmtwizardbase_component__["b" /* ContractTypes */].Breakeven || this.entity.ctype == __WEBPACK_IMPORTED_MODULE_6__stmtwizardbase_component__["b" /* ContractTypes */].AGBreakeven) && (this.entity.breakevenFixedId && this.entity.breakevenRollingId))
                this.listItems = this.getMultiStateProgressBarList("BREAKEVENFixedAndRolling", 1);
        }
    };
    StmtWizardAssignTemplatesComponent.prototype.setLocalStorageAndControls = function () {
        this.dropdownArray = new Array();
        this.localvariables.disableFeeTemplate = false;
        var localStorageValues = JSON.parse(localStorage.getItem("setupContractStmtWizard"));
        if (!this.entity && !this.entity.contractType) {
            this.localvariables.disableFeeTemplate = true;
            this.showMessage("Wizard does not currently support this contract type");
            return;
        }
        else if (this.entity.contractType.toUpperCase().indexOf("GROSS PROCEEDS") >= 0 && this.entity.contractType.toUpperCase().indexOf("NET PROCEEDS") < 0 && this.entity.contractType.toUpperCase().indexOf(__WEBPACK_IMPORTED_MODULE_6__stmtwizardbase_component__["b" /* ContractTypes */].Bonus) < 0 && this.entity.contractType.toUpperCase().indexOf("ACCT") < 0 && this.entity.contractType.toUpperCase().indexOf("BREAK") < 0) {
            if (!localStorageValues.ctype)
                localStorage.setItem("setupContractStmtWizard", JSON.stringify({ "wizardType": localStorageValues.wizardType, "contractId": localStorageValues.contractId, "ctype": __WEBPACK_IMPORTED_MODULE_6__stmtwizardbase_component__["b" /* ContractTypes */].Gross }));
            this.localvariables.disableGrossTemplate = false;
            this.dropdownArray.push("GrossTemplate");
        }
        else if (this.entity.contractType.toUpperCase().indexOf("GROSS PROCEEDS") < 0 && this.entity.contractType.toUpperCase().indexOf("NET PROCEEDS") >= 0 && this.entity.contractType.toUpperCase().indexOf(__WEBPACK_IMPORTED_MODULE_6__stmtwizardbase_component__["b" /* ContractTypes */].Bonus) < 0 && this.entity.contractType.toUpperCase().indexOf("ACCT") < 0 && this.entity.contractType.toUpperCase().indexOf("BREAK") < 0) {
            if (!localStorageValues.ctype)
                localStorage.setItem("setupContractStmtWizard", JSON.stringify({ "wizardType": localStorageValues.wizardType, "contractId": localStorageValues.contractId, "ctype": __WEBPACK_IMPORTED_MODULE_6__stmtwizardbase_component__["b" /* ContractTypes */].Net }));
            this.localvariables.disableNetTemplate = false;
            this.dropdownArray.push("Net");
        }
        else if (this.entity.contractType.toUpperCase().indexOf(__WEBPACK_IMPORTED_MODULE_6__stmtwizardbase_component__["b" /* ContractTypes */].Bonus) >= 0) {
            if (!localStorageValues.ctype)
                localStorage.setItem("setupContractStmtWizard", JSON.stringify({ "wizardType": localStorageValues.wizardType, "contractId": localStorageValues.contractId, "ctype": __WEBPACK_IMPORTED_MODULE_6__stmtwizardbase_component__["b" /* ContractTypes */].Bonus }));
            this.localvariables.disableGrossTemplate = false;
            this.localvariables.disableFeeTemplate = false;
            this.dropdownArray.push("GrossTemplate");
        }
        else if (this.entity.contractType.toUpperCase().indexOf("GROSS PROCEEDS") >= 0 && this.entity.contractType.toUpperCase().indexOf("BREAK") >= 0) {
            if (!localStorageValues.ctype)
                localStorage.setItem("setupContractStmtWizard", JSON.stringify({ "wizardType": localStorageValues.wizardType, "contractId": localStorageValues.contractId, "ctype": __WEBPACK_IMPORTED_MODULE_6__stmtwizardbase_component__["b" /* ContractTypes */].Breakeven }));
            this.localvariables.disableGrossTemplate = false;
            this.localvariables.disableBreakEvenTempGros = false;
            this.localvariables.disableNumberBreak = false;
            this.localvariables.disableRolling = false;
            this.dropdownArray.push("rolling");
            if (this.entity.contractType.toUpperCase().indexOf("ROLLING") > 0) {
                this.localvariables.disableFixed = true;
            }
            else {
                this.localvariables.disableFixed = false;
                this.dropdownArray.push("Fixed");
            }
            this.dropdownArray = this.dropdownArray.concat(["breakEven", "GrossTemplate"]);
        }
        else if (this.entity.contractType.toUpperCase().indexOf("ACCT") >= 0) {
            if (!localStorageValues.ctype)
                localStorage.setItem("setupContractStmtWizard", JSON.stringify({ "wizardType": localStorageValues.wizardType, "contractId": localStorageValues.contractId, "ctype": __WEBPACK_IMPORTED_MODULE_6__stmtwizardbase_component__["b" /* ContractTypes */].AGBreakeven }));
            this.localvariables.disableGrossTemplate = false;
            this.localvariables.disableNumberBreak = false;
            this.dropdownArray.push("rolling");
            if (this.entity.contractType.toUpperCase().indexOf("ROLLING") > 0) {
                this.localvariables.disableFixed = true;
            }
            else {
                this.localvariables.disableFixed = false;
                this.dropdownArray.push("Fixed");
            }
            this.dropdownArray = this.dropdownArray.concat(["GrossTemplate"]);
        }
        else {
            if (!localStorageValues.ctype)
                localStorage.setItem("setupContractStmtWizard", JSON.stringify({ "wizardType": localStorageValues.wizardType, "contractId": localStorageValues.contractId, "ctype": __WEBPACK_IMPORTED_MODULE_6__stmtwizardbase_component__["b" /* ContractTypes */].Other }));
            this.localvariables.disableFeeTemplate = true;
            this.showMessage("Wizard does not currently support this contract type");
        }
    };
    StmtWizardAssignTemplatesComponent.prototype.setContrcatType = function () {
        var localStorageValues = JSON.parse(localStorage.getItem("setupContractStmtWizard"));
        if (!this.entity && !this.entity.contractType) {
            this.localvariables.disableFeeTemplate = true;
            this.showMessage("Wizard does not currently support this contract type");
            return;
        }
        else if (this.entity.contractType.toUpperCase().indexOf("GROSS PROCEEDS") >= 0 && this.entity.contractType.toUpperCase().indexOf("NET PROCEEDS") < 0 && this.entity.contractType.toUpperCase().indexOf(__WEBPACK_IMPORTED_MODULE_6__stmtwizardbase_component__["b" /* ContractTypes */].Bonus) < 0 && this.entity.contractType.toUpperCase().indexOf("ACCT") < 0 && this.entity.contractType.toUpperCase().indexOf("BREAK") < 0) {
            if (!localStorageValues.ctype)
                localStorage.setItem("setupContractStmtWizard", JSON.stringify({ "wizardType": localStorageValues.wizardType, "contractId": localStorageValues.contractId, "ctype": __WEBPACK_IMPORTED_MODULE_6__stmtwizardbase_component__["b" /* ContractTypes */].Gross }));
        }
        else if (this.entity.contractType.toUpperCase().indexOf("GROSS PROCEEDS") < 0 && this.entity.contractType.toUpperCase().indexOf("NET PROCEEDS") >= 0 && this.entity.contractType.toUpperCase().indexOf(__WEBPACK_IMPORTED_MODULE_6__stmtwizardbase_component__["b" /* ContractTypes */].Bonus) < 0 && this.entity.contractType.toUpperCase().indexOf("ACCT") < 0 && this.entity.contractType.toUpperCase().indexOf("BREAK") < 0) {
            if (!localStorageValues.ctype)
                localStorage.setItem("setupContractStmtWizard", JSON.stringify({ "wizardType": localStorageValues.wizardType, "contractId": localStorageValues.contractId, "ctype": __WEBPACK_IMPORTED_MODULE_6__stmtwizardbase_component__["b" /* ContractTypes */].Net }));
        }
        else if (this.entity.contractType.toUpperCase().indexOf(__WEBPACK_IMPORTED_MODULE_6__stmtwizardbase_component__["b" /* ContractTypes */].Bonus) >= 0) {
            if (!localStorageValues.ctype)
                localStorage.setItem("setupContractStmtWizard", JSON.stringify({ "wizardType": localStorageValues.wizardType, "contractId": localStorageValues.contractId, "ctype": __WEBPACK_IMPORTED_MODULE_6__stmtwizardbase_component__["b" /* ContractTypes */].Bonus }));
        }
        else if (this.entity.contractType.toUpperCase().indexOf("GROSS PROCEEDS") >= 0 && this.entity.contractType.toUpperCase().indexOf("BREAK") >= 0) {
            if (!localStorageValues.ctype)
                localStorage.setItem("setupContractStmtWizard", JSON.stringify({ "wizardType": localStorageValues.wizardType, "contractId": localStorageValues.contractId, "ctype": __WEBPACK_IMPORTED_MODULE_6__stmtwizardbase_component__["b" /* ContractTypes */].Breakeven }));
        }
        else if (this.entity.contractType.toUpperCase().indexOf("ACCT") >= 0) {
            if (!localStorageValues.ctype)
                localStorage.setItem("setupContractStmtWizard", JSON.stringify({ "wizardType": localStorageValues.wizardType, "contractId": localStorageValues.contractId, "ctype": __WEBPACK_IMPORTED_MODULE_6__stmtwizardbase_component__["b" /* ContractTypes */].AGBreakeven }));
        }
        else {
            if (!localStorageValues.ctype)
                localStorage.setItem("setupContractStmtWizard", JSON.stringify({ "wizardType": localStorageValues.wizardType, "contractId": localStorageValues.contractId, "ctype": __WEBPACK_IMPORTED_MODULE_6__stmtwizardbase_component__["b" /* ContractTypes */].Other }));
            this.localvariables.disableFeeTemplate = true;
            this.showMessage("Wizard does not currently support this contract type");
        }
    };
    StmtWizardAssignTemplatesComponent.prototype.fillAutoComplete = function () {
        this.getStatementTypeList();
        this.getFeeTemplateTypeList();
    };
    StmtWizardAssignTemplatesComponent.prototype.fillTVAutoComplete = function () {
        this.getTemplateTypeList();
        this.getFeeTemplateTypeList();
    };
    StmtWizardAssignTemplatesComponent.prototype.getPresentationTemplateList = function () {
        var _this = this;
        this.autoService.GetListItemData({ itemValue: this.entity.wizardId }, "GetPresentationTemplateList").subscribe(function (result) {
            _this.presentationTemplateData = result.json().length > 0 ? result.json() : null;
            if (_this.presentationTemplateData && _this.presentationTemplateData[0].itemValue) {
                _this.wizardOptionsData = [{ itemValue: 'SER', itemData: 'Add a Series' },
                    { itemValue: 'SEA', itemData: 'Add a Season' },
                    { itemValue: 'OTH', itemData: 'Other' }];
            }
        }, function (errData) { });
    };
    StmtWizardAssignTemplatesComponent.prototype.getTemplateTypeList = function () {
        var _this = this;
        this.autoService.GetListItemData({ itemValue: this.entity.contractId }, "GetTemplateList").subscribe(function (result) {
            _this.templateData = result.json();
            _this.postSelectedRecord();
        }, function (errData) { });
    };
    StmtWizardAssignTemplatesComponent.prototype.getLocalStorage = function () {
        var selectedContract = JSON.parse(localStorage.getItem('selectedContractGroup'));
        if (selectedContract) {
            this.entity.contractId = this.localvariables.contractId = selectedContract.contractId;
            this.entity.contractType = this.localvariables.contractType = selectedContract.contractType;
            this.entity.numberOfBreak = this.localvariables.numberOfBreak = selectedContract.numberOfBreakevens;
            if (!JSON.parse(localStorage.getItem("setupContractStmtWizard")).contractId)
                localStorage.setItem("setupContractStmtWizard", JSON.stringify({ "contractId": this.entity.contractId }));
            this.getStmtWizardLocalStorage();
            this.setEntity();
            this.getExhibitType();
        }
        else
            this.onClickCancel();
    };
    StmtWizardAssignTemplatesComponent.prototype.getFeeTemplateTypeList = function () {
        var _this = this;
        this.isLoading = true;
        this.autoService.GetListItemData({}, "GetFeeTemplateList").subscribe(function (result) {
            _this.feeTemplateTypeData = result.json();
            if (_this.entity.wizardType == "TV") {
                if (!_this.entity.wizardId)
                    _this.getTVCloneWizardId();
                else {
                    _this.getGridSelectedRecord({ wizardId: _this.entity.wizardId, wizardType: _this.entity.wizardType });
                    _this.getPresentationTemplateList();
                }
            }
            else {
                if (!_this.entity.wizardId)
                    _this.getCloneWizardId();
                else
                    _this.getGridSelectedRecord({ wizardId: _this.entity.wizardId, wizardType: _this.entity.wizardType });
            }
            _this.postSelectedRecord();
        }, function (errData) { });
    };
    StmtWizardAssignTemplatesComponent.prototype.getCloneWizardId = function () {
        var _this = this;
        this.isLoading = true;
        this.service.GetData({ wizardType: this.entity.wizardType, contractId: this.entity.contractId }, this.controllerName, "GetCloneWizardId").subscribe(function (result) {
            _this.message = result.json().message;
            if (_this.message.status && result.json().entity.wizardId) {
                _this.entity.wizardId = result.json().entity.wizardId;
                var localStorageValues = JSON.parse(localStorage.getItem("setupContractStmtWizard"));
                if (!localStorageValues.wizardId)
                    localStorage.setItem("setupContractStmtWizard", JSON.stringify({ "wizardType": localStorageValues.wizardType, "contractId": localStorageValues.contractId, "ctype": localStorageValues.ctype, "wizardId": _this.entity.wizardId }));
                _this.getGridSelectedRecord({ wizardId: _this.entity.wizardId, wizardType: _this.entity.wizardType });
            }
            else {
                _this.setMultiProgressBar();
                _this.entity.wizardId = null;
                _this.entity.feeTemplateId = _this.feeTemplateTypeData ? _this.feeTemplateTypeData.filter(function (d) { return d.sort.toString() == "True"; })[0].itemValue : null;
                _this.localvariables.selectedFeeTemplateTypeData = _this.getItemDataFromContainer(_this.feeTemplateTypeData, _this.entity.feeTemplateId);
                _this.isLoading = false;
            }
        }, function (errData) { _this.isLoading = false; });
    };
    StmtWizardAssignTemplatesComponent.prototype.getTVCloneWizardId = function () {
        var _this = this;
        this.isLoading = true;
        if (!this.localvariables.reloadInd) {
            this.service.GetData({ wizardType: this.entity.wizardType, contractId: this.entity.contractId }, this.controllerName, "GetCloneWizardId").subscribe(function (result) {
                _this.message = result.json().message;
                if (_this.message.status && result.json().entity.wizardId) {
                    _this.entity.wizardId = result.json().entity.wizardId;
                    var localStorageValues = JSON.parse(localStorage.getItem("setupContractStmtWizard"));
                    if (!localStorageValues.wizardId)
                        localStorage.setItem("setupContractStmtWizard", JSON.stringify({ "wizardType": localStorageValues.wizardType, "contractId": localStorageValues.contractId, "ctype": localStorageValues.ctype, "wizardId": _this.entity.wizardId }));
                    _this.getGridSelectedRecord({ wizardId: _this.entity.wizardId, wizardType: _this.entity.wizardType });
                    _this.getPresentationTemplateList();
                }
                else {
                    _this.setMultiProgressBar();
                    _this.entity.wizardId = null;
                    _this.entity.stmtWizardTVAssignTemplatesEntity.stmtDescription = "Presentation";
                    _this.isLoading = false;
                }
            }, function (errData) { _this.isLoading = false; });
        }
        else {
            this.entity.stmtWizardTVAssignTemplatesEntity.stmtDescription = "Presentation";
            this.onWizardOptionsChange(this.entity.stmtWizardTVAssignTemplatesEntity.tvOptionCode);
            this.isLoading = false;
        }
    };
    StmtWizardAssignTemplatesComponent.prototype.getStatementTypeList = function () {
        var _this = this;
        this.dropdownArray.forEach(function (f) {
            switch (f) {
                case "Net":
                    _this.tempStatementTypeList("N", _this.entity.contractType.toUpperCase().trim() == __WEBPACK_IMPORTED_MODULE_6__stmtwizardbase_component__["b" /* ContractTypes */].Bonus ? 1913 : 1609, "").
                        subscribe(function (result) {
                        _this.netTemplateTypeData = result.json();
                    }, function (error) { });
                    break;
                case "GrossTemplate":
                    _this.tempStatementTypeList("G", _this.entity.contractType.toUpperCase().trim() == __WEBPACK_IMPORTED_MODULE_6__stmtwizardbase_component__["b" /* ContractTypes */].Bonus ? 1913 : 1609, "").
                        subscribe(function (result) { _this.grossTemplateTypeData = result.json(); }, function (error) { });
                    break;
                case "Fixed":
                    _this.tempStatementTypeList("N", 1617, "F").
                        subscribe(function (result) { _this.fixedTypeData = result.json(); }, function (error) { });
                    break;
                case "breakEven":
                    _this.tempStatementTypeList("G", 1617, "").
                        subscribe(function (result) { _this.breakEvenTempGrosData = result.json(); }, function (error) { });
                    break;
                case "rolling":
                    _this.tempStatementTypeList("N", 1617, "R").
                        subscribe(function (result) { _this.rollingTypeData = result.json(); }, function (error) { });
                    break;
                default:
                    break;
            }
            _this.postSelectedRecord();
        });
    };
    StmtWizardAssignTemplatesComponent.prototype.tempStatementTypeList = function (flag, statementCategoryCode, fixedRollingIndicator) {
        return this.autoService.GetListItemData({
            contractId: this.entity.contractId,
            flag: flag,
            statementCategoryCode: statementCategoryCode,
            fixedRollingIndicator: fixedRollingIndicator
        }, "GetTempStatementList");
    };
    StmtWizardAssignTemplatesComponent.prototype.postSelectedRecord = function () {
        this.getStmtWizardLocalStorage();
        this.setEntity();
        if (this.entity.wizardType == "TV") {
            if (!this.localvariables.reloadInd) {
                this.localvariables.selectedWizardOption = this.getItemData(this.wizardOptionsData, this.entity.stmtWizardTVAssignTemplatesEntity.tvOptionCode, null);
                this.localvariables.selectedSeasonTemplate = this.getItemData(this.templateData, this.entity.stmtWizardTVAssignTemplatesEntity.tvSeasonTemplateId, null);
                this.localvariables.selectedSummaryTemplate = this.getItemData(this.templateData, this.entity.stmtWizardTVAssignTemplatesEntity.tvSummaryTemplateId, null);
            }
            else {
                this.localvariables.selectedSummaryTemplate = this.localvariables.selectedSeasonTemplate = this.entity.stmtWizardTVAssignTemplatesEntity.numberOfSummaryStmts = this.entity.stmtWizardTVAssignTemplatesEntity.numberOfSeasonStmts = this.entity.stmtWizardTVAssignTemplatesEntity.tvSummaryTemplateId = this.entity.stmtWizardTVAssignTemplatesEntity.tvSeasonTemplateId = null;
            }
            this.localvariables.selectedPresentationTemplate = this.getItemData(this.templateData, this.entity.stmtWizardTVAssignTemplatesEntity.tvSeriesTemplateId, null);
            this.localvariables.selectedFeeTemplateTypeData = this.getItemDataFromContainer(this.feeTemplateTypeData, this.entity.stmtWizardTVAssignTemplatesEntity.feeTemplateId);
        }
        else {
            this.localvariables.selectedFeeTemplateTypeData = this.getItemDataFromContainer(this.feeTemplateTypeData, this.entity.feeTemplateId);
            this.localvariables.selectedNetTemplateTypeData = this.getItemDataFromContainer(this.netTemplateTypeData, this.entity.netTemplateId);
            this.localvariables.selectedBreakEvenTempGrosData = this.getItemDataFromContainer(this.breakEvenTempGrosData, this.entity.breakEvenGrossTemplateId);
            this.localvariables.selectedFixedData = this.getItemDataFromContainer(this.fixedTypeData, this.entity.breakEvenNetFixedTemplateId);
            this.localvariables.selectedRollingData = this.getItemDataFromContainer(this.rollingTypeData, this.entity.breakEvenNetRollingTemplateId);
            this.localvariables.selectedGrossTemplateData = this.getItemDataFromContainer(this.grossTemplateTypeData, this.entity.grossTemplateId);
            this.entity.numberOfBreak = this.localvariables.numberOfBreak;
            var localStorageValues = JSON.parse(localStorage.getItem("setupContractStmtWizard"));
            if (!localStorageValues.breakEvenNetFixedTemplateId || !localStorageValues.breakEvenNetRollingTemplateId)
                localStorage.setItem("setupContractStmtWizard", JSON.stringify({ "wizardType": localStorageValues.wizardType, "contractId": localStorageValues.contractId, "ctype": localStorageValues.ctype, "wizardId": localStorageValues.wizardId, "breakevenFixedId": this.entity.breakEvenNetFixedTemplateId, "breakevenRollingId": this.entity.breakEvenNetRollingTemplateId }));
            this.getStmtWizardLocalStorage();
            this.setEntity();
            this.entity.statementDesc = (this.entity.ctype.toUpperCase().indexOf(__WEBPACK_IMPORTED_MODULE_6__stmtwizardbase_component__["b" /* ContractTypes */].Bonus) >= 0) ? "Bonus Only" : (this.entity.statementDesc ? this.entity.statementDesc : "Summary");
        }
        this.setMultiProgressBar();
    };
    StmtWizardAssignTemplatesComponent.prototype.onNetTemplateChange = function (value) {
        this.entity.netTemplateId = value;
        this.localvariables.selectedNetTemplateTypeData = this.getItemDataFromContainer(this.netTemplateTypeData, value);
    };
    StmtWizardAssignTemplatesComponent.prototype.onGrossTemplateChange = function (value) {
        this.entity.grossTemplateId = value;
        this.localvariables.selectedGrossTemplateData = this.getItemDataFromContainer(this.grossTemplateTypeData, value);
    };
    StmtWizardAssignTemplatesComponent.prototype.onBreakEvenTempGrosChange = function (value) {
        this.entity.breakEvenGrossTemplateId = value;
        this.localvariables.selectedBreakEvenTempGrosData = this.getItemDataFromContainer(this.breakEvenTempGrosData, value);
    };
    StmtWizardAssignTemplatesComponent.prototype.onFixedChange = function (value) {
        this.entity.breakEvenNetFixedTemplateId = value;
        this.localvariables.selectedFixedData = this.getItemDataFromContainer(this.fixedTypeData, value);
    };
    StmtWizardAssignTemplatesComponent.prototype.onRollingChange = function (value) {
        this.entity.breakEvenNetRollingTemplateId = value;
        this.localvariables.selectedRollingData = this.getItemDataFromContainer(this.rollingTypeData, value);
    };
    StmtWizardAssignTemplatesComponent.prototype.onFeeTemplateChange = function (value) {
        this.entity.stmtWizardTVAssignTemplatesEntity.feeTemplateId = this.entity.feeTemplateId = value;
        this.localvariables.selectedFeeTemplateTypeData = this.getItemDataFromContainer(this.feeTemplateTypeData, value);
    };
    StmtWizardAssignTemplatesComponent.prototype.onClickNext = function () {
        var _this = this;
        this.entity.deleteAllIndicator = 0;
        this.entity.Flag = this.ActionFlags.Update;
        if (this.entity.wizardType == "TV") {
            this.entity.stmtWizardTVAssignTemplatesEntity.tvOptionCode = this.localvariables.tvOptionCode;
            if (!this.validateTVForm())
                return false;
            else
                this.onClickSaveRecord(this.entity);
        }
        else {
            this.entity.contractType = this.localvariables.contractType;
            this.getStmtWizardLocalStorage();
            this.setEntity();
            if (this.entity.contractType.toUpperCase().indexOf(__WEBPACK_IMPORTED_MODULE_6__stmtwizardbase_component__["b" /* ContractTypes */].Breakeven) >= 0 || this.entity.contractType.toUpperCase().indexOf(__WEBPACK_IMPORTED_MODULE_6__stmtwizardbase_component__["b" /* ContractTypes */].AGBreakeven) >= 0) {
                if (!this.localvariables.selectedFixedData && !this.localvariables.selectedRollingData) {
                    this.showMessage('Please select at least one among Fixed and Rolling templates').subscribe(function (result) {
                        _this.setFocusAfterValidation("fixed");
                    });
                    return false;
                }
            }
            this.onClickSaveRecord(this.entity);
        }
    };
    StmtWizardAssignTemplatesComponent.prototype.postInsertUpdateGrid = function () {
        this.setEntity();
        this.entity.wizardId = this.message.primaryKey;
        if (this.entity.wizardType == "TV") {
            var localStorageValues = JSON.parse(localStorage.getItem("setupContractStmtWizard"));
            if (!localStorageValues.breakEvenNetFixedTemplateId || !localStorageValues.breakEvenNetRollingTemplateId || !localStorageValues.grossTemplateId || !localStorageValues.netTemplateId)
                localStorage.setItem("setupContractStmtWizard", JSON.stringify({ "wizardType": localStorageValues.wizardType, "contractId": localStorageValues.contractId, "ctype": localStorageValues.ctype, "wizardId": this.entity.wizardId, "breakevenFixedId": this.entity.breakEvenNetFixedTemplateId, "breakevenRollingId": this.entity.breakEvenNetRollingTemplateId, "grossTemplateId": this.entity.grossTemplateId, "netTemplateId": this.entity.netTemplateId }));
            this.onNextClick('/participation/setup-contract-stmt-tv', this.globalSettings, this.zone);
        }
        else {
            var localStorageValues = JSON.parse(localStorage.getItem("setupContractStmtWizard"));
            if (!localStorageValues.breakEvenNetFixedTemplateId || !localStorageValues.breakEvenNetRollingTemplateId || !localStorageValues.grossTemplateId || !localStorageValues.netTemplateId)
                localStorage.setItem("setupContractStmtWizard", JSON.stringify({ "wizardType": localStorageValues.wizardType, "contractId": localStorageValues.contractId, "ctype": localStorageValues.ctype, "wizardId": this.entity.wizardId, "breakevenFixedId": this.entity.breakEvenNetFixedTemplateId, "breakevenRollingId": this.entity.breakEvenNetRollingTemplateId, "grossTemplateId": this.entity.grossTemplateId, "netTemplateId": this.entity.netTemplateId }));
            var ctype = this.entity.ctype;
            if (ctype == __WEBPACK_IMPORTED_MODULE_6__stmtwizardbase_component__["b" /* ContractTypes */].Gross || ctype == __WEBPACK_IMPORTED_MODULE_6__stmtwizardbase_component__["b" /* ContractTypes */].Breakeven || ctype == __WEBPACK_IMPORTED_MODULE_6__stmtwizardbase_component__["b" /* ContractTypes */].AGBreakeven) {
                this.onNextClick('/participation/setup-contract-gross-stmt-terms', this.globalSettings, this.zone);
            }
            else if (ctype == __WEBPACK_IMPORTED_MODULE_6__stmtwizardbase_component__["b" /* ContractTypes */].Net) {
                this.onNextClick('/participation/setup-contract-net-stmt-terms', this.globalSettings, this.zone);
            }
            else if (ctype == __WEBPACK_IMPORTED_MODULE_6__stmtwizardbase_component__["b" /* ContractTypes */].Bonus) {
                this.onNextClick('/participation/setup-contract-bonus-list', this.globalSettings, this.zone);
            }
        }
    };
    StmtWizardAssignTemplatesComponent.prototype.checkFormValid = function () {
        if (this.entity.wizardType && this.entity.wizardType == "TV") {
            if (!this.localvariables.selectedWizardOption || !this.localvariables.selectedPresentationTemplate || !this.entity.stmtWizardTVAssignTemplatesEntity.stmtDescription || !this.entity.stmtWizardTVAssignTemplatesEntity.feeTemplateId)
                return true;
            if (this.entity.stmtWizardTVAssignTemplatesEntity.tvOptionCode != "OTH") {
                if (!this.entity.stmtWizardTVAssignTemplatesEntity.numberOfSeasonStmts || !this.localvariables.selectedSeasonTemplate)
                    return true;
            }
        }
        else {
            if (!localStorage.getItem('selectedContractGroup'))
                return true;
            if ((!this.localvariables.disableGrossTemplate && !this.entity.grossTemplateId)
                || (!this.localvariables.disableNetTemplate && !this.entity.netTemplateId)
                || (!this.localvariables.disableNumberBreak && !this.entity.numberOfBreak)
                || (!this.localvariables.disableBreakEvenTempGros && !this.entity.breakEvenGrossTemplateId)
                || (!this.localvariables.disableFeeTemplate && !this.entity.feeTemplateId)
                || (!this.entity.statementDesc))
                return true;
        }
        return false;
    };
    StmtWizardAssignTemplatesComponent.prototype.onClickCancel = function () {
        localStorage.removeItem("setupContractStmtWizard");
        this.stmtWizardDetails = null;
        this.onBackClick('/participation/setup-contract', this.globalSettings, this.zone);
    };
    StmtWizardAssignTemplatesComponent.prototype.onWizardOptionsChange = function (value) {
        this.localvariables.reloadInd = true;
        this.localvariables.tvOptionCode = value;
        this.entity.stmtWizardTVAssignTemplatesEntity.tvOptionCode = value;
        this.localvariables.selectedWizardOption = this.getItemData(this.wizardOptionsData, value, null);
        if (this.entity.wizardId) {
            this.getGridSelectedRecord({ wizardId: this.entity.wizardId, wizardType: this.entity.wizardType });
            this.getPresentationTemplateList();
        }
        switch (value) {
            case "SER":
                this.localvariables.seasonRequired = true;
                this.localvariables.disableNumberOfSummaryStmts = this.localvariables.disableSummaryTemplate = this.localvariables.disableNumberOfSeasonStmts = this.localvariables.disableSeasonTemplate = false;
                break;
            case "SEA":
                this.localvariables.seasonRequired = true;
                if (this.localvariables.reloadInd) {
                    this.onPresentationTemplateChange(this.presentationTemplateData[0].itemValue);
                    this.entity.stmtWizardTVAssignTemplatesEntity.stmtDescription = this.presentationTemplateData[0].itemData;
                }
                this.localvariables.disableNumberOfSummaryStmts = this.localvariables.disableSummaryTemplate = this.localvariables.disableNumberOfSeasonStmts = this.localvariables.disableSeasonTemplate = false;
                break;
            case "OTH":
                this.localvariables.disableNumberOfSummaryStmts = this.localvariables.disableSummaryTemplate = this.localvariables.disableNumberOfSeasonStmts = this.localvariables.disableSeasonTemplate = true;
                this.localvariables.seasonRequired = false;
                break;
        }
    };
    StmtWizardAssignTemplatesComponent.prototype.onPresentationTemplateChange = function (value) {
        this.localvariables.selectedPresentationTemplate = this.getItemData(this.templateData, value, null);
        this.entity.stmtWizardTVAssignTemplatesEntity.tvSeriesTemplateId = value;
    };
    StmtWizardAssignTemplatesComponent.prototype.onSummaryTemplateChange = function (value) {
        this.localvariables.selectedSummaryTemplate = this.getItemData(this.templateData, value, null);
        this.entity.stmtWizardTVAssignTemplatesEntity.tvSummaryTemplateId = value;
    };
    StmtWizardAssignTemplatesComponent.prototype.onSeasonTemplateChange = function (value) {
        this.localvariables.selectedSeasonTemplate = this.getItemData(this.templateData, value, null);
        this.entity.stmtWizardTVAssignTemplatesEntity.tvSeasonTemplateId = value;
    };
    StmtWizardAssignTemplatesComponent.prototype.validateTVForm = function () {
        var _this = this;
        if (this.entity.stmtWizardTVAssignTemplatesEntity.tvOptionCode != "OTH") {
            if ((this.entity.stmtWizardTVAssignTemplatesEntity.numberOfSummaryStmts && !this.localvariables.selectedSummaryTemplate)) {
                this.showMessage('Either provide values for both Season Summary Number and Template or leave them blank. Cannot select one and leave the other one blank').subscribe(function (result) {
                    _this.setFocusAfterValidation("template");
                });
                return false;
            }
            if ((!this.entity.stmtWizardTVAssignTemplatesEntity.numberOfSummaryStmts && this.localvariables.selectedSummaryTemplate)) {
                this.showMessage('Either provide values for both Season Summary Number and Template or leave them blank. Cannot select one and leave the other one blank').subscribe(function (result) {
                    _this.setFocusAfterValidation("numberOfSummaryStmts");
                });
                return false;
            }
            if (this.entity.stmtWizardTVAssignTemplatesEntity.numberOfSummaryStmts == 0) {
                this.showMessage('Season Summary Number should be more than or equal to 1').subscribe(function (result) {
                    _this.setFocusAfterValidation("numberOfSummaryStmts");
                });
                return false;
            }
            if (this.entity.stmtWizardTVAssignTemplatesEntity.numberOfSeasonStmts == 0) {
                this.showMessage('Season Number should be more than or equal to 1').subscribe(function (result) {
                    _this.setFocusAfterValidation("numberOfSeasonStmts");
                });
                return false;
            }
        }
        return true;
    };
    return StmtWizardAssignTemplatesComponent;
}(__WEBPACK_IMPORTED_MODULE_6__stmtwizardbase_component__["a" /* StatementWizardBase */]));
StmtWizardAssignTemplatesComponent = __decorate([
    __webpack_require__.i(__WEBPACK_IMPORTED_MODULE_0__angular_component__["k" /* Component */])({
        selector: 'stmtwizardassigntemplates',
        template: __webpack_require__(2260),
        host: { '(window:resize)': 'onWindowResize($event)' }
    }),
    __metadata("design:paramtypes", [typeof (_a = typeof __WEBPACK_IMPORTED_MODULE_0__angular_component__["l" /* Router */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_0__angular_component__["l" /* Router */]) === "function" && _a || Object, typeof (_b = typeof __WEBPACK_IMPORTED_MODULE_5__providers_AutocompleteService__["a" /* AutocompleteService */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_5__providers_AutocompleteService__["a" /* AutocompleteService */]) === "function" && _b || Object, typeof (_c = typeof __WEBPACK_IMPORTED_MODULE_1__providers_providers_component__["a" /* AuthenticationService */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_1__providers_providers_component__["a" /* AuthenticationService */]) === "function" && _c || Object, typeof (_d = typeof __WEBPACK_IMPORTED_MODULE_2__kendo_component__["j" /* DialogService */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_2__kendo_component__["j" /* DialogService */]) === "function" && _d || Object, typeof (_e = typeof __WEBPACK_IMPORTED_MODULE_4_ng2_toastr_ng2_toastr__["ToastsManager"] !== "undefined" && __WEBPACK_IMPORTED_MODULE_4_ng2_toastr_ng2_toastr__["ToastsManager"]) === "function" && _e || Object, typeof (_f = typeof __WEBPACK_IMPORTED_MODULE_0__angular_component__["m" /* ViewContainerRef */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_0__angular_component__["m" /* ViewContainerRef */]) === "function" && _f || Object, typeof (_g = typeof __WEBPACK_IMPORTED_MODULE_4_ng2_toastr_ng2_toastr__["ToastOptions"] !== "undefined" && __WEBPACK_IMPORTED_MODULE_4_ng2_toastr_ng2_toastr__["ToastOptions"]) === "function" && _g || Object, typeof (_h = typeof __WEBPACK_IMPORTED_MODULE_3__config_global_settings__["a" /* GlobalSettings */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_3__config_global_settings__["a" /* GlobalSettings */]) === "function" && _h || Object, typeof (_j = typeof __WEBPACK_IMPORTED_MODULE_1__providers_providers_component__["b" /* ParisDBService */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_1__providers_providers_component__["b" /* ParisDBService */]) === "function" && _j || Object, typeof (_k = typeof __WEBPACK_IMPORTED_MODULE_0__angular_component__["o" /* NgZone */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_0__angular_component__["o" /* NgZone */]) === "function" && _k || Object])
], StmtWizardAssignTemplatesComponent);

var StmtWizardTVAssignTemplatesEntity = (function () {
    function StmtWizardTVAssignTemplatesEntity() {
    }
    return StmtWizardTVAssignTemplatesEntity;
}());
var Entity = (function () {
    function Entity() {
        this.stmtWizardTVAssignTemplatesEntity = new StmtWizardTVAssignTemplatesEntity();
    }
    return Entity;
}());
var LocalVariables = (function () {
    function LocalVariables() {
        this.disableGrossTemplate = true;
        this.disableNetTemplate = true;
        this.disableBreakEvenTempGros = true;
        this.disableFixed = true;
        this.disableRolling = true;
        this.disableFeeTemplate = true;
        this.disableNumberBreak = true;
        this.disableNumberOfSummaryStmts = false;
        this.disableSummaryTemplate = false;
        this.disableNumberOfSeasonStmts = false;
        this.disableSeasonTemplate = false;
        this.reloadInd = false;
    }
    return LocalVariables;
}());
var _a, _b, _c, _d, _e, _f, _g, _h, _j, _k;


/***/ }),

/***/ 1892:
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
Object.defineProperty(__webpack_exports__, "__esModule", { value: true });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "StmtWizardAssignTemplatesModule", function() { return StmtWizardAssignTemplatesModule; });
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_0__angular_component__ = __webpack_require__(49);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_1__common_participationcommon_module__ = __webpack_require__(1709);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_2__kendo_component__ = __webpack_require__(66);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_3__common_pariscommon_Module__ = __webpack_require__(422);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_4__directives_parisdirective_module__ = __webpack_require__(423);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_5__common_loader_module__ = __webpack_require__(253);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_6__stmtwizardassigntemplates_component__ = __webpack_require__(1891);
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};







var StmtWizardAssignTemplatesModule = (function () {
    function StmtWizardAssignTemplatesModule() {
    }
    return StmtWizardAssignTemplatesModule;
}());
StmtWizardAssignTemplatesModule = __decorate([
    __webpack_require__.i(__WEBPACK_IMPORTED_MODULE_0__angular_component__["a" /* NgModule */])({
        declarations: [__WEBPACK_IMPORTED_MODULE_6__stmtwizardassigntemplates_component__["a" /* StmtWizardAssignTemplatesComponent */]],
        imports: [__WEBPACK_IMPORTED_MODULE_0__angular_component__["b" /* FormsModule */], __WEBPACK_IMPORTED_MODULE_0__angular_component__["c" /* CommonModule */], __WEBPACK_IMPORTED_MODULE_0__angular_component__["d" /* AngularSplitModule */],
            __WEBPACK_IMPORTED_MODULE_2__kendo_component__["a" /* InputsModule */], __WEBPACK_IMPORTED_MODULE_2__kendo_component__["b" /* ButtonsModule */], __WEBPACK_IMPORTED_MODULE_2__kendo_component__["d" /* DatePickerModule */], __WEBPACK_IMPORTED_MODULE_2__kendo_component__["c" /* DialogModule */], __WEBPACK_IMPORTED_MODULE_2__kendo_component__["e" /* ExcelModule */], __WEBPACK_IMPORTED_MODULE_2__kendo_component__["f" /* GridModule */], __WEBPACK_IMPORTED_MODULE_2__kendo_component__["g" /* AutoCompleteModule */], __WEBPACK_IMPORTED_MODULE_2__kendo_component__["h" /* PDFExportModule */],
            __WEBPACK_IMPORTED_MODULE_3__common_pariscommon_Module__["a" /* ParisCommonModule */], __WEBPACK_IMPORTED_MODULE_4__directives_parisdirective_module__["a" /* ParisDirectiveModule */], __WEBPACK_IMPORTED_MODULE_5__common_loader_module__["a" /* LoaderModule */], __WEBPACK_IMPORTED_MODULE_1__common_participationcommon_module__["a" /* ParticipationCommonModule */], __WEBPACK_IMPORTED_MODULE_0__angular_component__["f" /* RouterModule */].forChild([{ path: '', component: __WEBPACK_IMPORTED_MODULE_6__stmtwizardassigntemplates_component__["a" /* StmtWizardAssignTemplatesComponent */] }])],
        exports: [__WEBPACK_IMPORTED_MODULE_6__stmtwizardassigntemplates_component__["a" /* StmtWizardAssignTemplatesComponent */]]
    })
], StmtWizardAssignTemplatesModule);



/***/ }),

/***/ 2260:
/***/ (function(module, exports) {

module.exports = "<contract-search [isSearchRequired]=\"'false'\" (getNaturalSourceHeight)=\"getNaturalSourceHeight($event)\"></contract-search>\r\n<div class=\"split-example\" [style.height.px]=\"splitHeight\">\r\n    <split direction=\"vertical\" [gutterSize]=\"spliterSepratorSize\">\r\n        <split-area [size]=\"panSize\" #spliAreaHeight>\r\n            <div class=\"kendo-panel kendo-panel-default\" [class.disable-uppanel]=\"togglePanel.showPanelUpdate\">\r\n                <div class=\"kendo-panel-heading\" data-panel=\"data-panel\">\r\n                    <div class=\"row\">\r\n                        <div class=\"col-xs-4\"><b>Assign Templates</b></div>\r\n                        <div class=\"col-xs-4\">\r\n                            <multistate-progressbar [listItems]=\"listItems\"> </multistate-progressbar>\r\n                        </div>\r\n                    </div>\r\n                    <buttonpanel [PanelAccess]=\"buttonPanelAccess\"></buttonpanel>\r\n                </div>\r\n                <div class=\"kendo-panel-body view-panel\" [hidden]=\"!togglePanel.ShowPanelResult\">\r\n                    <div class=\"inline-control form-group\">\r\n                        <div class=\"inline-group\"><button (click)=\"onClickCancel()\" kendoButton class=\"k-button\">Cancel</button></div>\r\n                        <div class=\"inline-group\"><button (click)=\"onClickNext()\" kendoButton [primary]=\"true\" [disabled]=\"checkFormValid()\" class=\"k-button\">Next</button></div>\r\n                    </div>\r\n                    <div *ngIf=\"entity.wizardType != 'TV'\">\r\n                        <h5 class=\"h5\"> <span> Presentation </span></h5>\r\n                        <div class=\"row\">\r\n                            <div class=\"col-xs-6 col-md-3\">\r\n                                <div class=\"form-group\">\r\n                                    <div class=\"mask-text\">\r\n                                        <autocompletelist [(AutodataSource)]=\"grossTemplateTypeData\" (onValueChange)=\"onGrossTemplateChange($event)\" [selectedValue]=\"localvariables.selectedGrossTemplateData\" [istoggle]=\"'true'\" class=\"cust-widget\" [Disabled]=\"localvariables.disableGrossTemplate\"></autocompletelist>\r\n                                        <label class=\"control-label\"> Gross Template <span *ngIf=\"localvariables.disableGrossTemplate==false\" class=\"k-required\">*</span></label>\r\n                                        <i class=\"bar\"></i>\r\n                                    </div>\r\n                                </div>\r\n                            </div>\r\n                            <div class=\"col-xs-6 col-md-3\">\r\n                                <div class=\"form-group\">\r\n                                    <div class=\"mask-text\">\r\n                                        <autocompletelist [(AutodataSource)]=\"netTemplateTypeData\" (onValueChange)=\"onNetTemplateChange($event)\" [selectedValue]=\"localvariables.selectedNetTemplateTypeData\" [istoggle]=\"'true'\" class=\"cust-widget\" [Disabled]=\"localvariables.disableNetTemplate\"></autocompletelist>\r\n                                        <label class=\"control-label\"> Net Template <span *ngIf=\"localvariables.disableNetTemplate==false\" class=\"k-required\">*</span></label>\r\n                                        <i class=\"bar\"></i>\r\n                                    </div>\r\n                                </div>\r\n                            </div>\r\n                            <div class=\"col-xs-6 col-md-3\">\r\n                                <div class=\"form-group\">\r\n                                    <div class=\"mask-text\">\r\n                                        <input type=\"text\" name=\"statementDesc\" inputfocus maxlength=\"40\" [(ngModel)]=\"entity.statementDesc\" required />\r\n                                        <label class=\"control-label\" for=\"statementDesc\"> Statement Name <span class=\"k-required\">*</span></label>\r\n                                        <i class=\"bar\"></i>\r\n                                    </div>\r\n                                </div>\r\n                            </div>\r\n                        </div>\r\n                        <h5 class=\"h5\"> <span> Breakeven </span></h5>\r\n                        <div class=\"row\">\r\n                            <div class=\"col-xs-6 col-md-3\">\r\n                                <div class=\"form-group\">\r\n                                    <div class=\"mask-text cust-widget cust-text-focus\">\r\n                                        <kendo-numerictextbox [value]=\"entity.aboveLineBudgetAmount\" [format]=\"'#'\" [decimals]=\"0\" [disabled]=\"localvariables.disableNumberBreak\" [min]=\"1\" [max]=\"999\" [autoCorrect]=\"true\" [(ngModel)]=\"entity.numberOfBreak\">\r\n                                        </kendo-numerictextbox>\r\n                                        <label class=\"control-label\" for=\"numberOfBreak\"> Number <span *ngIf=\"localvariables.disableNumberBreak==false\" class=\"k-required\">*</span></label>\r\n                                        <i class=\"bar\"></i>\r\n                                    </div>\r\n                                </div>\r\n                            </div>\r\n                            <div class=\"col-xs-6 col-md-3\">\r\n                                <div class=\"form-group\">\r\n                                    <div class=\"mask-text\">\r\n                                        <autocompletelist [(AutodataSource)]=\"breakEvenTempGrosData\" (onValueChange)=\"onBreakEvenTempGrosChange($event)\" [selectedValue]=\"localvariables.selectedBreakEvenTempGrosData\" [istoggle]=\"'true'\" class=\"cust-widget\" [Disabled]=\"localvariables.disableBreakEvenTempGros\"></autocompletelist>\r\n                                        <label class=\"control-label\"> Templates Gross <span *ngIf=\"localvariables.disableBreakEvenTempGros==false\" class=\"k-required\">*</span></label>\r\n                                        <i class=\"bar\"></i>\r\n                                    </div>\r\n                                </div>\r\n                            </div>\r\n                            <div class=\"col-xs-6 col-md-3\">\r\n                                <div class=\"form-group\">\r\n                                    <div class=\"mask-text\">\r\n                                        <autocompletelist name=\"fixed\" [(AutodataSource)]=\"fixedTypeData\" (onValueChange)=\"onFixedChange($event)\" [selectedValue]=\"localvariables.selectedFixedData\" [istoggle]=\"'true'\" class=\"cust-widget\" [Disabled]=\"localvariables.disableFixed\"></autocompletelist>\r\n                                        <label class=\"control-label\"> Fixed </label>\r\n                                        <i class=\"bar\"></i>\r\n                                    </div>\r\n                                </div>\r\n                            </div>\r\n                            <div class=\"col-xs-6 col-md-3\">\r\n                                <div class=\"form-group\">\r\n                                    <div class=\"mask-text\">\r\n                                        <autocompletelist [(AutodataSource)]=\"rollingTypeData\" (onValueChange)=\"onRollingChange($event)\" [selectedValue]=\"localvariables.selectedRollingData\" [istoggle]=\"'true'\" class=\"cust-widget\" [Disabled]=\"localvariables.disableRolling\"></autocompletelist>\r\n                                        <label class=\"control-label\"> Rolling </label>\r\n                                        <i class=\"bar\"></i>\r\n                                    </div>\r\n                                </div>\r\n                            </div>\r\n                        </div>\r\n                        <h5 class=\"h5\"> <span> Fee </span></h5>\r\n                        <div class=\"row\">\r\n                            <div class=\"col-xs-6 col-md-3\">\r\n                                <div class=\"form-group\">\r\n                                    <div class=\"mask-text\">\r\n                                        <autocompletelist [(AutodataSource)]=\"feeTemplateTypeData\" (onValueChange)=\"onFeeTemplateChange($event)\" [selectedValue]=\"localvariables.selectedFeeTemplateTypeData\" [istoggle]=\"'true'\" class=\"cust-widget\" [Disabled]=\"localvariables.disableFeeTemplate\"></autocompletelist>\r\n                                        <label class=\"control-label\"> Fee Template <span *ngIf=\"localvariables.disableFeeTemplate==false\" class=\"k-required\">*</span></label>\r\n                                        <i class=\"bar\"></i>\r\n                                    </div>\r\n                                </div>\r\n                            </div>\r\n                        </div>\r\n                    </div>\r\n\r\n                    <div *ngIf=\"entity.wizardType == 'TV'\">\r\n                        <h5 class=\"h5\"> <span> Wizard </span></h5>\r\n                        <div class=\"row\">\r\n                            <div class=\"col-xs-6 col-md-3\">\r\n                                <div class=\"form-group\">\r\n                                    <div class=\"mask-text\">\r\n                                        <autocompletelist [(AutodataSource)]=\"wizardOptionsData\" (onValueChange)=\"onWizardOptionsChange($event)\" [selectedValue]=\"localvariables.selectedWizardOption\" [istoggle]=\"'true'\" class=\"cust-widget\" required></autocompletelist>\r\n                                        <label class=\"control-label\"> Options <span class=\"k-required\">*</span></label>\r\n                                        <i class=\"bar\"></i>\r\n                                    </div>\r\n                                </div>\r\n                            </div>\r\n                        </div>\r\n                        <h5 class=\"h5\"> <span> Presentation </span></h5>\r\n                        <div class=\"row\">\r\n                            <div class=\"col-xs-6 col-md-3\">\r\n                                <div class=\"form-group\">\r\n                                    <div class=\"mask-text\">\r\n                                        <autocompletelist [(AutodataSource)]=\"templateData\" (onValueChange)=\"onPresentationTemplateChange($event)\" [selectedValue]=\"localvariables.selectedPresentationTemplate\" [istoggle]=\"'true'\" class=\"cust-widget\" required></autocompletelist>\r\n                                        <label class=\"control-label\"> Template <span class=\"k-required\">*</span></label>\r\n                                        <i class=\"bar\"></i>\r\n                                    </div>\r\n                                </div>\r\n                            </div>\r\n                            <div class=\"col-xs-6 col-md-3\">\r\n                                <div class=\"form-group\">\r\n                                    <div class=\"mask-text\">\r\n                                        <input type=\"text\" name=\"StmtDescription\" inputfocus maxlength=\"40\" [(ngModel)]=\"entity.stmtWizardTVAssignTemplatesEntity.stmtDescription\" [disabled]=\"presentationTemplateData\" required />\r\n                                        <label class=\"control-label\" for=\"StmtDescription\"> Statement Name <span class=\"k-required\">*</span></label>\r\n                                        <i class=\"bar\"></i>\r\n                                    </div>\r\n                                </div>\r\n                            </div>\r\n                        </div>\r\n                        <h5 class=\"h5\"> <span> Season Summary </span></h5>\r\n                        <div class=\"row\">\r\n                            <div class=\"col-xs-6 col-md-3\">\r\n                                <div class=\"form-group\">\r\n                                    <div class=\"mask-text cust-widget cust-text-focus\">\r\n                                        <kendo-numerictextbox name=\"numberOfSummaryStmts\" [format]=\"'#'\" [decimals]=\"0\" [value]=\"entity.stmtWizardTVAssignTemplatesEntity.numberOfSummaryStmts\" [min]=\"1\" [max]=\"999\" [autoCorrect]=\"true\" [(ngModel)]=\"entity.stmtWizardTVAssignTemplatesEntity.numberOfSummaryStmts\" [disabled]=\"localvariables.disableNumberOfSummaryStmts\">\r\n                                        </kendo-numerictextbox>\r\n                                        <label class=\"control-label\" for=\"numberOfSummaryStmts\"> Number </label>\r\n                                        <i class=\"bar\"></i>\r\n                                    </div>\r\n                                </div>\r\n                            </div>\r\n                            <div class=\"col-xs-6 col-md-3\">\r\n                                <div class=\"form-group\">\r\n                                    <div class=\"mask-text\">\r\n                                        <autocompletelist name=\"template\" [(AutodataSource)]=\"templateData\" (onValueChange)=\"onSummaryTemplateChange($event)\" [selectedValue]=\"localvariables.selectedSummaryTemplate\" [istoggle]=\"'true'\" class=\"cust-widget\" [Disabled]=\"localvariables.disableSummaryTemplate\"></autocompletelist>\r\n                                        <label class=\"control-label\"> Template </label>\r\n                                        <i class=\"bar\"></i>\r\n                                    </div>\r\n                                </div>\r\n                            </div>\r\n                        </div>\r\n                        <h5 class=\"h5\"> <span> Season </span></h5>\r\n                        <div class=\"row\">\r\n                            <div class=\"col-xs-6 col-md-3\">\r\n                                <div class=\"form-group\">\r\n                                    <div class=\"mask-text cust-widget cust-text-focus\">\r\n                                        <kendo-numerictextbox name=\"numberOfSeasonStmts\" [format]=\"'#'\" [decimals]=\"0\" [value]=\"entity.stmtWizardTVAssignTemplatesEntity.numberOfSeasonStmts\" [min]=\"1\" [max]=\"999\" [autoCorrect]=\"true\" [(ngModel)]=\"entity.stmtWizardTVAssignTemplatesEntity.numberOfSeasonStmts\" [disabled]=\"localvariables.disableNumberOfSeasonStmts\">\r\n                                        </kendo-numerictextbox>\r\n                                        <label class=\"control-label\" for=\"numberOfSeasonStmts\"> Number <span *ngIf=\"!localvariables.disableNumberOfSeasonStmts\" class=\"k-required\">*</span></label>\r\n                                        <i class=\"bar\"></i>\r\n                                    </div>\r\n                                </div>\r\n                            </div>\r\n                            <div class=\"col-xs-6 col-md-3\">\r\n                                <div class=\"form-group\">\r\n                                    <div class=\"mask-text\">\r\n                                        <autocompletelist [(AutodataSource)]=\"templateData\" (onValueChange)=\"onSeasonTemplateChange($event)\" [selectedValue]=\"localvariables.selectedSeasonTemplate\" [istoggle]=\"'true'\" class=\"cust-widget\" [Disabled]=\"localvariables.disableSeasonTemplate\"></autocompletelist>\r\n                                        <label class=\"control-label\"> Template <span class=\"k-required\" *ngIf=\"!localvariables.disableSeasonTemplate\">*</span></label>\r\n                                        <i class=\"bar\"></i>\r\n                                    </div>\r\n                                </div>\r\n                            </div>\r\n                        </div>\r\n                        <h5 class=\"h5\"> <span> Fee </span></h5>\r\n                        <div class=\"row\">\r\n                            <div class=\"col-xs-6 col-md-3\">\r\n                                <div class=\"form-group\">\r\n                                    <div class=\"mask-text\">\r\n                                        <autocompletelist [(AutodataSource)]=\"feeTemplateTypeData\" (onValueChange)=\"onFeeTemplateChange($event)\" [selectedValue]=\"localvariables.selectedFeeTemplateTypeData\" [istoggle]=\"'true'\" class=\"cust-widget\" required></autocompletelist>\r\n                                        <label class=\"control-label\"> Fee Template <span class=\"k-required\">*</span></label>\r\n                                        <i class=\"bar\"></i>\r\n                                    </div>\r\n                                </div>\r\n                            </div>\r\n                        </div>\r\n                    </div>\r\n                </div>\r\n            </div>\r\n        </split-area>\r\n    </split>\r\n</div>\r\n<loader *ngIf=\"isLoading\"></loader>";

/***/ })

});
//# sourceMappingURL=31-chunk.b9eb2e1cb7adf578e72b.js.map