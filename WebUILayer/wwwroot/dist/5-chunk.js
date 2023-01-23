webpackJsonp([5],{

/***/ 1942:
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "a", function() { return ItmHieBonusComponent; });
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_0__angular_component__ = __webpack_require__(46);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_1__kendo_component__ = __webpack_require__(69);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_2__common_base_component__ = __webpack_require__(17);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_3__providers_providers_component__ = __webpack_require__(9);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_4_ng2_toastr_ng2_toastr__ = __webpack_require__(12);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_4_ng2_toastr_ng2_toastr___default = __webpack_require__.n(__WEBPACK_IMPORTED_MODULE_4_ng2_toastr_ng2_toastr__);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_5__common_constants__ = __webpack_require__(14);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_6_rxjs_observable_forkJoin__ = __webpack_require__(97);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_6_rxjs_observable_forkJoin___default = __webpack_require__.n(__WEBPACK_IMPORTED_MODULE_6_rxjs_observable_forkJoin__);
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







var ItmHieBonusComponent = (function (_super) {
    __extends(ItmHieBonusComponent, _super);
    function ItmHieBonusComponent(_router, aservice, _message, toastr, vcr, toastrOptions, service, zone, autoservice) {
        var _this = _super.call(this, _router, aservice, _message, toastr, vcr, toastrOptions, service) || this;
        _this._router = _router;
        _this.aservice = aservice;
        _this._message = _message;
        _this.toastr = toastr;
        _this.vcr = vcr;
        _this.toastrOptions = toastrOptions;
        _this.service = service;
        _this.zone = zone;
        _this.autoservice = autoservice;
        _this.onSaveSuccess = new __WEBPACK_IMPORTED_MODULE_0__angular_component__["j" /* EventEmitter */]();
        _this.onDeleteSuccess = new __WEBPACK_IMPORTED_MODULE_0__angular_component__["j" /* EventEmitter */]();
        _this.onclickCancel = new __WEBPACK_IMPORTED_MODULE_0__angular_component__["j" /* EventEmitter */]();
        _this.entity = new Entity();
        _this.autoDataSource = new AutoDataSource();
        _this.controllerName = "SetupStmtItemHierarchy";
        return _this;
    }
    ItmHieBonusComponent.prototype.ngOnInit = function () {
        this.setEntity();
        this.fillAutocomplete();
    };
    ItmHieBonusComponent.prototype.setEntity = function () {
        var selectedItemHierNode = localStorage.getItem("selectedSetupStmtItemHierarchy") ? JSON.parse(localStorage.getItem("selectedSetupStmtItemHierarchy")) : null;
        var selectedStmtNode = localStorage.getItem("selectedSetupStmtNode") ? JSON.parse(localStorage.getItem("selectedSetupStmtNode")) : null;
        var searchModelContract = JSON.parse(localStorage.getItem("selectedContractGroup"));
        this.entity.nodeType = selectedItemHierNode.nodeType;
        this.entity.nodeId = selectedItemHierNode.nodeId;
        this.entity.nodeId1 = selectedItemHierNode.nodeId1;
        this.entity.nodeParentId1 = selectedItemHierNode.nodeParentId1;
        this.entity.statementId = selectedStmtNode.rootId;
        this.entity.contractId = searchModelContract.contractId;
        this.entity.versionId = this.versionId;
        this.entity.flag = this.entity.Flag = this.mode == "Add" ? this.ActionFlags.Add : this.ActionFlags.Update;
        this.entity.itemHierarchyBonusEntity.itemCode = this.itemCode;
        this.entity.itemHierarchyBonusEntity.effectiveDateFormatted = searchModelContract.effectiveDate;
        this.entity.itemHierarchyBonusEntity.effectiveDate = this.ConvertToDateFormat(this.entity.itemHierarchyBonusEntity.effectiveDateFormatted);
    };
    ItmHieBonusComponent.prototype.fillAutocomplete = function () {
        var _this = this;
        this.isLoading = true;
        __webpack_require__.i(__WEBPACK_IMPORTED_MODULE_6_rxjs_observable_forkJoin__["forkJoin"])([
            this.autoservice.GetListItemData({ ItemData: 'BONUS_TYPE', ItemValue: 1 }, __WEBPACK_IMPORTED_MODULE_5__common_constants__["h" /* ApiActionName */].GetMarketSystemCodeDescriptionList),
            this.autoservice.GetListItemData({ ItemData: 'PAYMENT_ACTION', ItemValue: 1 }, __WEBPACK_IMPORTED_MODULE_5__common_constants__["h" /* ApiActionName */].GetMarketSystemCodeDescriptionList),
            this.service.GetData({ contractId: this.entity.statementId, cGFlag: 'S' }, "SharedServices", "GetCotractGroupHeader"),
        ]).subscribe(function (results) {
            _this.autoDataSource.bonusTypeList = results[0].json();
            _this.autoDataSource.paymentTypeList = results[1].json();
            _this.autoDataSource.participantTypeData = [{ itemValue: results[2].json().entity.parStakeRoleId, itemData: results[2].json().entity.participantName }];
            _this.entity.itemHierarchyBonusEntity.sName = _this.getFirstItemDataFromContainer(_this.autoDataSource.participantTypeData);
            _this.entity.itemHierarchyBonusEntity.participantStkRoleId = _this.getFirstItemValueFromContainer(_this.autoDataSource.participantTypeData);
            ;
            if (_this.mode != "Add") {
                _this.service.SearchDataForDetail(_this.entity, _this.controllerName).subscribe(function (result) {
                    if (result.json().message.status) {
                        _this.setLocalvariables(result.json().entity);
                    }
                });
            }
            else
                _this.isLoading = false;
        }, function (errData) { _this.isLoading = false; });
    };
    ItmHieBonusComponent.prototype.setLocalvariables = function (resultEntity) {
        this.entity.itemHierarchyBonusEntity = resultEntity.itemHierarchyBonusEntity;
        this.entity.versionId = this.versionId;
        this.entity.itemCode = this.itemCode;
        this.entity.itemHierarchyBonusEntity.effectiveDate = this.ConvertToDateFormat(resultEntity.itemHierarchyBonusEntity.effectiveDateFormatted);
        this.entity.itemHierarchyBonusEntity.expirationDate = this.ConvertToDateFormat(resultEntity.itemHierarchyBonusEntity.expirationDateFormatted);
        this.entity.itemHierarchyBonusEntity.checkDate = this.ConvertToDateFormat(resultEntity.itemHierarchyBonusEntity.checkDateFormatted);
        this.entity.itemHierarchyBonusEntity.bonusDesc = this.getItemDataFromContainer(this.autoDataSource.bonusTypeList, resultEntity.itemHierarchyBonusEntity.advanceTypeCode);
        this.entity.itemHierarchyBonusEntity.paymentDesc = this.getItemDataFromContainer(this.autoDataSource.paymentTypeList, resultEntity.itemHierarchyBonusEntity.paymentActionCode);
        this.getInputfocusElem();
        this.isLoading = false;
    };
    ItmHieBonusComponent.prototype.onbonusTypeChange = function (value) {
        this.entity.itemHierarchyBonusEntity.advanceTypeCode = value ? value : null;
        this.entity.itemHierarchyBonusEntity.bonusDesc = this.getItemDataFromContainer(this.autoDataSource.bonusTypeList, value);
        if (this.entity.itemHierarchyBonusEntity.bonusDesc) {
            switch (this.entity.itemHierarchyBonusEntity.bonusDesc.toUpperCase()) {
                case "CONTRACTUAL":
                    this.onpaymentChange(null);
                    break;
                case "NON-CONTRACTUAL":
                    this.onpaymentChange(this.autoDataSource.paymentTypeList[0].itemValue);
                    if (!this.entity.itemHierarchyBonusEntity.checkDateFormatted) {
                        this.entity.itemHierarchyBonusEntity.checkDateFormatted = JSON.parse(localStorage.getItem("selectedContractGroup")).effectiveDate;
                    }
                    this.entity.itemHierarchyBonusEntity.checkDate = this.ConvertToDateFormat(this.entity.itemHierarchyBonusEntity.checkDateFormatted);
                    break;
                default: break;
            }
        }
    };
    ItmHieBonusComponent.prototype.onpaymentChange = function (value) {
        this.entity.itemHierarchyBonusEntity.paymentActionCode = value ? value : null;
        this.entity.itemHierarchyBonusEntity.paymentDesc = this.getItemDataFromContainer(this.autoDataSource.paymentTypeList, value);
    };
    ItmHieBonusComponent.prototype.onParticipantTypeDataChange = function (value) {
        this.entity.itemHierarchyBonusEntity.sName = this.getItemData(this.autoDataSource.participantTypeData, value, null);
        this.entity.itemHierarchyBonusEntity.participantStkRoleId = value;
    };
    ItmHieBonusComponent.prototype.onChangeEffectiveDate = function (value) {
        this.entity.itemHierarchyBonusEntity.effectiveDate = value;
        this.entity.itemHierarchyBonusEntity.effectiveDateFormatted = value ? this.ConvertToStringDateFormatFullLength(value) : null;
    };
    ItmHieBonusComponent.prototype.onClearEffectiveDate = function () {
        this.entity.itemHierarchyBonusEntity.effectiveDate = this.entity.itemHierarchyBonusEntity.effectiveDateFormatted = undefined;
    };
    ItmHieBonusComponent.prototype.onChangeExpirationDate = function (value) {
        this.entity.itemHierarchyBonusEntity.expirationDate = value;
        this.entity.itemHierarchyBonusEntity.expirationDateFormatted = value ? this.ConvertToStringDateFormatFullLength(value) : null;
    };
    ItmHieBonusComponent.prototype.onClearExpirationDate = function () {
        this.entity.itemHierarchyBonusEntity.expirationDate = this.entity.itemHierarchyBonusEntity.expirationDateFormatted = undefined;
    };
    ItmHieBonusComponent.prototype.onChangeCheckDate = function (value) {
        this.entity.itemHierarchyBonusEntity.checkDate = value;
        this.entity.itemHierarchyBonusEntity.checkDateFormatted = value ? this.ConvertToStringDateFormatFullLength(value) : null;
    };
    ItmHieBonusComponent.prototype.onClearCheckDate = function () {
        this.entity.itemHierarchyBonusEntity.checkDate = this.entity.itemHierarchyBonusEntity.checkDateFormatted = undefined;
    };
    ItmHieBonusComponent.prototype.onClickSave = function () {
        var _this = this;
        if (!this.IsAlphaNumeric(this.entity.itemHierarchyBonusEntity.statementItemCode)) {
            this.showMessage('ItemCode accepts only Alpha Numeric').subscribe(function (result) {
                _this.setFocusAfterValidation("bonusItemCode", "HTML");
            });
            return;
        }
        if (this.entity.itemHierarchyBonusEntity.effectiveDate && !this.isValidDateRange("Effective Date", this.entity.itemHierarchyBonusEntity.effectiveDate))
            return;
        if (this.entity.itemHierarchyBonusEntity.expirationDate && !this.isValidDateRange("Expiration Date", this.entity.itemHierarchyBonusEntity.expirationDate))
            return;
        if (!this.validateDate(this.entity.itemHierarchyBonusEntity.expirationDateFormatted)) {
            if (this.entity.itemHierarchyBonusEntity.expirationDateFormatted == __WEBPACK_IMPORTED_MODULE_5__common_constants__["i" /* Formats */].DatePlaceHolder)
                this.entity.itemHierarchyBonusEntity.expirationDateFormatted = null;
            else {
                this.showMessage("Invalid Expiration Date ").subscribe(function (result) {
                    _this.setFocusAfterValidation("expirationDate");
                });
                return;
            }
        }
        if (this.entity.itemHierarchyBonusEntity.effectiveDate && this.entity.itemHierarchyBonusEntity.expirationDate && this.entity.itemHierarchyBonusEntity.expirationDate < this.entity.itemHierarchyBonusEntity.effectiveDate) {
            this.showMessage(__WEBPACK_IMPORTED_MODULE_5__common_constants__["a" /* UserMessages */].ExpirationDateError).subscribe(function (result) {
                _this.setFocusAfterValidation("expirationDate");
            });
            return;
        }
        if (!this.checkFormValid())
            return;
        this.isLoading = true;
        this.service.InsertUpdateData(this.entity, this.controllerName).subscribe(function (result) {
            _this.message = result.json();
            if (_this.message.status) {
                _this.message.itemCode = _this.entity.itemHierarchyBonusEntity.statementItemCode;
                _this.onSaveSuccess.emit(_this.message);
            }
            else {
                _this.showMessage(_this.message.lastUserMessage, __WEBPACK_IMPORTED_MODULE_5__common_constants__["a" /* UserMessages */].showMessageTitle, _this.message.userMessages);
                _this.disableSaveButton = false;
            }
            _this.isLoading = false;
        }, function (error) { this.isLoading = false; });
    };
    ItmHieBonusComponent.prototype.onClickDelete = function () {
        var _this = this;
        if (this.mode == "Delete") {
            this.showConfirmation('Do you want to delete the selected Bonus?').subscribe(function (result) {
                _this.confirmResult = result;
                if (_this.confirmResult.value) {
                    _this.isLoading = true;
                    _this.service.SearchDataForDetail({ statementId: _this.entity.statementId, nodeType: "ItemDeletion", itemCode: _this.itemCode, Indicator: 1 }, _this.controllerName).subscribe(function (result) {
                        if (!result.json().message.status) {
                            _this.showDependency = true;
                            _this.isLoading = false;
                        }
                        else
                            _this.service.DeleteByEntity(_this.entity, _this.controllerName).subscribe(function (result) {
                                _this.onDeleteSuccess.emit(result.json());
                                _this.isLoading = false;
                            }, function (error) { this.isLoading = false; });
                    }, function (error) { this.isLoading = false; });
                }
            });
        }
        else
            this.closeChild();
    };
    ItmHieBonusComponent.prototype.onClickClose = function () {
        this.showDependency = false;
    };
    ItmHieBonusComponent.prototype.closeChild = function () {
        this.onclickCancel.emit();
    };
    ItmHieBonusComponent.prototype.checkFormValid = function () {
        var _this = this;
        if (this.entity.itemHierarchyBonusEntity.advanceAmount > 0) {
            if (!this.numberRangeValidation(this.entity.itemHierarchyBonusEntity.advanceAmount, 0.01, 999999999999.99, "Amount"))
                return false;
        }
        if (this.entity.itemHierarchyBonusEntity.paymentDesc == "PAID" && (!this.entity.itemHierarchyBonusEntity.checkDateFormatted)) {
            this.showMessage("Please enter check date when Payment is paid").subscribe(function (result) {
                _this.setFocusAfterValidation("checkDate");
            });
            return false;
        }
        if ((!this.entity.itemHierarchyBonusEntity.paymentDesc) && (this.entity.itemHierarchyBonusEntity.checkDateFormatted)) {
            this.showMessage("Please select Payment Type when check date is entered").subscribe(function (result) {
                _this.setFocusAfterValidation("paymentType");
            });
            return false;
        }
        return true;
    };
    return ItmHieBonusComponent;
}(__WEBPACK_IMPORTED_MODULE_2__common_base_component__["a" /* BaseComponent */]));
__decorate([
    __webpack_require__.i(__WEBPACK_IMPORTED_MODULE_0__angular_component__["n" /* Input */])('mode'),
    __metadata("design:type", Object)
], ItmHieBonusComponent.prototype, "mode", void 0);
__decorate([
    __webpack_require__.i(__WEBPACK_IMPORTED_MODULE_0__angular_component__["n" /* Input */])('itemCode'),
    __metadata("design:type", Object)
], ItmHieBonusComponent.prototype, "itemCode", void 0);
__decorate([
    __webpack_require__.i(__WEBPACK_IMPORTED_MODULE_0__angular_component__["n" /* Input */])('versionId'),
    __metadata("design:type", Object)
], ItmHieBonusComponent.prototype, "versionId", void 0);
__decorate([
    __webpack_require__.i(__WEBPACK_IMPORTED_MODULE_0__angular_component__["n" /* Input */])('kpScrollHeight'),
    __metadata("design:type", Object)
], ItmHieBonusComponent.prototype, "kpScrollHeight", void 0);
__decorate([
    __webpack_require__.i(__WEBPACK_IMPORTED_MODULE_0__angular_component__["n" /* Input */])('header'),
    __metadata("design:type", Object)
], ItmHieBonusComponent.prototype, "header", void 0);
__decorate([
    __webpack_require__.i(__WEBPACK_IMPORTED_MODULE_0__angular_component__["k" /* Output */])('onSaveSuccess'),
    __metadata("design:type", Object)
], ItmHieBonusComponent.prototype, "onSaveSuccess", void 0);
__decorate([
    __webpack_require__.i(__WEBPACK_IMPORTED_MODULE_0__angular_component__["k" /* Output */])('onDeleteSuccess'),
    __metadata("design:type", Object)
], ItmHieBonusComponent.prototype, "onDeleteSuccess", void 0);
__decorate([
    __webpack_require__.i(__WEBPACK_IMPORTED_MODULE_0__angular_component__["k" /* Output */])('onclickCancel'),
    __metadata("design:type", Object)
], ItmHieBonusComponent.prototype, "onclickCancel", void 0);
ItmHieBonusComponent = __decorate([
    __webpack_require__.i(__WEBPACK_IMPORTED_MODULE_0__angular_component__["g" /* Component */])({
        selector: 'setupstmtItemHier-bonus',
        template: __webpack_require__(2138),
        host: { '(window:resize)': 'onWindowResize($event)' }
    }),
    __metadata("design:paramtypes", [typeof (_a = typeof __WEBPACK_IMPORTED_MODULE_0__angular_component__["h" /* Router */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_0__angular_component__["h" /* Router */]) === "function" && _a || Object, typeof (_b = typeof __WEBPACK_IMPORTED_MODULE_3__providers_providers_component__["a" /* AuthenticationService */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_3__providers_providers_component__["a" /* AuthenticationService */]) === "function" && _b || Object, typeof (_c = typeof __WEBPACK_IMPORTED_MODULE_1__kendo_component__["i" /* DialogService */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_1__kendo_component__["i" /* DialogService */]) === "function" && _c || Object, typeof (_d = typeof __WEBPACK_IMPORTED_MODULE_4_ng2_toastr_ng2_toastr__["ToastsManager"] !== "undefined" && __WEBPACK_IMPORTED_MODULE_4_ng2_toastr_ng2_toastr__["ToastsManager"]) === "function" && _d || Object, typeof (_e = typeof __WEBPACK_IMPORTED_MODULE_0__angular_component__["i" /* ViewContainerRef */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_0__angular_component__["i" /* ViewContainerRef */]) === "function" && _e || Object, typeof (_f = typeof __WEBPACK_IMPORTED_MODULE_4_ng2_toastr_ng2_toastr__["ToastOptions"] !== "undefined" && __WEBPACK_IMPORTED_MODULE_4_ng2_toastr_ng2_toastr__["ToastOptions"]) === "function" && _f || Object, typeof (_g = typeof __WEBPACK_IMPORTED_MODULE_3__providers_providers_component__["b" /* ParisDBService */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_3__providers_providers_component__["b" /* ParisDBService */]) === "function" && _g || Object, typeof (_h = typeof __WEBPACK_IMPORTED_MODULE_0__angular_component__["o" /* NgZone */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_0__angular_component__["o" /* NgZone */]) === "function" && _h || Object, typeof (_j = typeof __WEBPACK_IMPORTED_MODULE_3__providers_providers_component__["c" /* AutocompleteService */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_3__providers_providers_component__["c" /* AutocompleteService */]) === "function" && _j || Object])
], ItmHieBonusComponent);

var Entity = (function () {
    function Entity() {
        this.itemHierarchyBonusEntity = new ItemHierarchyBonusEntity();
    }
    return Entity;
}());
var ItemHierarchyBonusEntity = (function () {
    function ItemHierarchyBonusEntity() {
        this.adminFeeIndicator = true;
    }
    return ItemHierarchyBonusEntity;
}());
var AutoDataSource = (function () {
    function AutoDataSource() {
    }
    return AutoDataSource;
}());
var _a, _b, _c, _d, _e, _f, _g, _h, _j;


/***/ }),

/***/ 1943:
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "a", function() { return SetupStmtItemHierCalcGrossParticipationComponent; });
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_0__angular_component__ = __webpack_require__(46);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_1__common_base_component__ = __webpack_require__(17);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_2__providers_providers_component__ = __webpack_require__(9);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_3__kendo_component__ = __webpack_require__(69);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_4_ng2_toastr_ng2_toastr__ = __webpack_require__(12);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_4_ng2_toastr_ng2_toastr___default = __webpack_require__.n(__WEBPACK_IMPORTED_MODULE_4_ng2_toastr_ng2_toastr__);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_5__common_constants__ = __webpack_require__(14);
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






var SetupStmtItemHierCalcGrossParticipationComponent = (function (_super) {
    __extends(SetupStmtItemHierCalcGrossParticipationComponent, _super);
    function SetupStmtItemHierCalcGrossParticipationComponent(router, aservice, _message, toastr, vcr, toastrOptions, service, autoservice) {
        var _this = _super.call(this, router, aservice, _message, toastr, vcr, toastrOptions, service) || this;
        _this.router = router;
        _this.aservice = aservice;
        _this._message = _message;
        _this.toastr = toastr;
        _this.vcr = vcr;
        _this.toastrOptions = toastrOptions;
        _this.service = service;
        _this.autoservice = autoservice;
        _this.flyOffMode = '';
        _this.onSaveSuccess = new __WEBPACK_IMPORTED_MODULE_0__angular_component__["j" /* EventEmitter */]();
        _this.onDeleteSuccess = new __WEBPACK_IMPORTED_MODULE_0__angular_component__["j" /* EventEmitter */]();
        _this.onclickCancel = new __WEBPACK_IMPORTED_MODULE_0__angular_component__["j" /* EventEmitter */]();
        _this.entity = new Entity();
        _this.autoDataSource = new AutoDataSource();
        _this.controllerName = 'SetupStmtItemHierarchy';
        return _this;
    }
    SetupStmtItemHierCalcGrossParticipationComponent.prototype.ngOnInit = function () {
        this.setEntity();
        this.fillAutocomplete();
    };
    SetupStmtItemHierCalcGrossParticipationComponent.prototype.fillAutocomplete = function () {
        var _this = this;
        this.autoDataSource = new AutoDataSource();
        this.isLoading = true;
        this.autoservice.GetListItemData({ ItemValue: this.entity.statementId }, "GetScheduleAList").subscribe(function (result) {
            _this.isLoading = false;
            _this.autoDataSource.SchedATypeData = result.json();
            if (_this.mode != "Add") {
                _this.getSelectedRecord();
            }
        }, function (errData) { _this.isLoading = false; });
    };
    SetupStmtItemHierCalcGrossParticipationComponent.prototype.setEntity = function () {
        var selectedNode = localStorage.getItem("selectedSetupStmtItemHierarchy") ? JSON.parse(localStorage.getItem("selectedSetupStmtItemHierarchy")) : null;
        var selectedSetupStmtNode = localStorage.getItem("selectedSetupStmtNode") ? JSON.parse(localStorage.getItem("selectedSetupStmtNode")) : null;
        var selectedContractGroup = localStorage.getItem("selectedContractGroup") ? JSON.parse(localStorage.getItem("selectedContractGroup")) : null;
        this.entity.contractId = selectedContractGroup.contractId;
        this.entity.statementId = selectedSetupStmtNode.rootId;
        this.entity.nodeType = selectedNode.nodeType;
        this.entity.nodeId = selectedNode.nodeId;
        this.entity.nodeId1 = selectedNode.nodeId1;
        this.entity.nodeParentId1 = selectedNode.nodeParentId1;
        this.entity.versionId = this.versionId;
        this.entity.flag = this.mode == "Add" ? this.ActionFlags.Add : this.ActionFlags.Update;
        this.entity.calcGrossParticipationEntity.effectiveDateFormatted = selectedContractGroup.effectiveDate;
        this.entity.calcGrossParticipationEntity.effectiveDate = this.ConvertToDateFormat(this.entity.calcGrossParticipationEntity.effectiveDateFormatted);
    };
    SetupStmtItemHierCalcGrossParticipationComponent.prototype.getSelectedRecord = function () {
        var _this = this;
        this.isLoading = true;
        this.service.SearchDataForDetail({ versionId: this.versionId, nodeType: this.entity.nodeType }, this.controllerName).subscribe(function (result) {
            if (result.json().message.status)
                _this.setLocalvariables(result.json().entity);
            else
                _this.showMessage(result.json().message.lastUserMessage, __WEBPACK_IMPORTED_MODULE_5__common_constants__["a" /* UserMessages */].showMessageTitle, result.json().message.userMessages);
            _this.isLoading = false;
        }, function (error) { this.isLoading = false; });
    };
    SetupStmtItemHierCalcGrossParticipationComponent.prototype.setLocalvariables = function (resultEntity) {
        this.entity.calcGrossParticipationEntity = resultEntity.calcGrossParticipationEntity;
        this.entity.calcGrossParticipationEntity.effectiveDate = this.ConvertToDateFormat(resultEntity.calcGrossParticipationEntity.effectiveDateFormatted);
        this.entity.calcGrossParticipationEntity.expirationDate = this.ConvertToDateFormat(resultEntity.calcGrossParticipationEntity.expirationDateFormatted);
        this.entity.calcGrossParticipationEntity.selectedSchedA = this.getItemData(this.autoDataSource.SchedATypeData, this.entity.calcGrossParticipationEntity.reportAsSchdAColumn, null);
        this.getInputfocusElem();
    };
    SetupStmtItemHierCalcGrossParticipationComponent.prototype.onEffectiveDateClear = function () {
        this.entity.calcGrossParticipationEntity.effectiveDateFormatted = this.entity.calcGrossParticipationEntity.effectiveDate = null;
    };
    SetupStmtItemHierCalcGrossParticipationComponent.prototype.onEffectiveDateChange = function (value) {
        this.entity.calcGrossParticipationEntity.effectiveDate = value;
        this.entity.calcGrossParticipationEntity.effectiveDateFormatted = value ? this.ConvertToStringDateFormatFullLength(value) : null;
    };
    SetupStmtItemHierCalcGrossParticipationComponent.prototype.onExpirationDateClear = function () {
        this.entity.calcGrossParticipationEntity.expirationDate = this.entity.calcGrossParticipationEntity.expirationDateFormatted = null;
    };
    SetupStmtItemHierCalcGrossParticipationComponent.prototype.onExpirationDateChange = function (value) {
        this.entity.calcGrossParticipationEntity.expirationDate = value;
        this.entity.calcGrossParticipationEntity.expirationDateFormatted = value ? this.ConvertToStringDateFormatFullLength(value) : null;
    };
    SetupStmtItemHierCalcGrossParticipationComponent.prototype.onSchedAtypeDataChange = function (value) {
        this.entity.calcGrossParticipationEntity.selectedSchedA = this.getItemData(this.autoDataSource.SchedATypeData, value, null);
        this.entity.calcGrossParticipationEntity.reportAsSchdAColumn = value;
    };
    SetupStmtItemHierCalcGrossParticipationComponent.prototype.onClickClear = function () {
        this.entity.calcGrossParticipationEntity.stmtItemDescription = null;
        this.entity.calcGrossParticipationEntity.expirationDate = this.entity.calcGrossParticipationEntity.expirationDateFormatted = null;
        this.entity.calcGrossParticipationEntity.preBreakItemDescription = this.entity.calcGrossParticipationEntity.deemedBaseItemDescription = null;
        this.entity.calcGrossParticipationEntity.deemedPartBaseAmount = this.entity.calcGrossParticipationEntity.grsPartPre = null;
        this.entity.calcGrossParticipationEntity.thirdPartyIndicator = false;
    };
    SetupStmtItemHierCalcGrossParticipationComponent.prototype.onClickSave = function () {
        var _this = this;
        if (!this.IsAlphaNumeric(this.entity.calcGrossParticipationEntity.stmtItemCode)) {
            this.showMessage('ItemCode accepts only Alpha Numeric').subscribe(function (result) {
                _this.setFocusAfterValidation("itemCode", "HTML");
            });
            return;
        }
        if (this.entity.calcGrossParticipationEntity.effectiveDateFormatted && !this.isValidDateRange("Effective Date", this.entity.calcGrossParticipationEntity.effectiveDate))
            return;
        if (this.entity.calcGrossParticipationEntity.expirationDateFormatted && !this.isValidDateRange("Expiration Date", this.entity.calcGrossParticipationEntity.expirationDate))
            return;
        if (!this.validateDate(this.entity.calcGrossParticipationEntity.expirationDateFormatted)) {
            if (this.entity.calcGrossParticipationEntity.expirationDateFormatted == __WEBPACK_IMPORTED_MODULE_5__common_constants__["i" /* Formats */].DatePlaceHolder)
                this.entity.calcGrossParticipationEntity.expirationDateFormatted = null;
            else {
                this.showMessage("Invalid Expiration Date ").subscribe(function (result) {
                    _this.setFocusAfterValidation("expirationDate");
                });
                return;
            }
        }
        if (this.entity.calcGrossParticipationEntity.effectiveDate != null && this.entity.calcGrossParticipationEntity.expirationDate != null && this.entity.calcGrossParticipationEntity.expirationDate < this.entity.calcGrossParticipationEntity.effectiveDate) {
            this.showMessage("Expiration Date should be greater than or equal to Effective Date").subscribe(function (result) {
                _this.setFocusAfterValidation("expirationDate");
            });
            return;
        }
        this.isLoading = true;
        this.service.InsertUpdateData(this.entity, this.controllerName).subscribe(function (result) {
            _this.message = result.json();
            if (_this.message.status) {
                _this.message.itemCode = _this.entity.calcGrossParticipationEntity.stmtItemCode;
                _this.onSaveSuccess.emit(_this.message);
            }
            else {
                _this.showMessage(_this.message.lastUserMessage, __WEBPACK_IMPORTED_MODULE_5__common_constants__["a" /* UserMessages */].showMessageTitle, _this.message.userMessages);
                _this.disableSaveButton = false;
            }
            _this.isLoading = false;
        }, function (error) { this.isLoading = false; });
    };
    SetupStmtItemHierCalcGrossParticipationComponent.prototype.openFlyoffSearch = function (mode) {
        this.flyOffMode = mode;
    };
    SetupStmtItemHierCalcGrossParticipationComponent.prototype.closeSearch = function () {
        this.flyOffMode = "";
        this.tempFlyoffRow = null;
    };
    SetupStmtItemHierCalcGrossParticipationComponent.prototype.onClickFlyoff = function (e) {
        this.tempFlyoffRow = e;
    };
    SetupStmtItemHierCalcGrossParticipationComponent.prototype.ondblClickflyoff = function (e) {
        switch (this.flyOffMode) {
            case "preBreakItem":
                this.entity.calcGrossParticipationEntity.preBreakItemDescription = e.dataItem.statementItemDesc;
                this.entity.calcGrossParticipationEntity.grsPartPre = e.dataItem.statementItemCode;
                break;
            case "deemedBaseItem":
                this.entity.calcGrossParticipationEntity.deemedBaseItemDescription = e.dataItem.statementItemDesc;
                this.entity.calcGrossParticipationEntity.deemedPartBaseAmount = e.dataItem.statementItemCode;
                break;
            default: break;
        }
        this.getInputfocusElem();
        this.closeSearch();
    };
    SetupStmtItemHierCalcGrossParticipationComponent.prototype.postClearFlyOffSearch = function (source) {
        switch (source) {
            case "preBreakItem":
                this.entity.calcGrossParticipationEntity.preBreakItemDescription = this.entity.calcGrossParticipationEntity.grsPartPre = null;
                break;
            case "deemedBaseItem":
                this.entity.calcGrossParticipationEntity.deemedBaseItemDescription = this.entity.calcGrossParticipationEntity.deemedPartBaseAmount = null;
                break;
            default: break;
        }
    };
    SetupStmtItemHierCalcGrossParticipationComponent.prototype.onFlyOffOk = function () {
        if (!this.tempFlyoffRow) {
            this.showMessage(__WEBPACK_IMPORTED_MODULE_5__common_constants__["a" /* UserMessages */].okselectRecord);
            return;
        }
        this.ondblClickflyoff(this.tempFlyoffRow);
    };
    SetupStmtItemHierCalcGrossParticipationComponent.prototype.closeChild = function () {
        this.onclickCancel.emit();
    };
    SetupStmtItemHierCalcGrossParticipationComponent.prototype.onClickDelete = function () {
        var _this = this;
        if (this.mode == "Delete") {
            this.showConfirmation('Do you want to delete the selected Calc Gross Participant?').subscribe(function (result) {
                _this.confirmResult = result;
                if (_this.confirmResult.value) {
                    _this.isLoading = true;
                    _this.service.SearchDataForDetail({ statementId: _this.entity.statementId, nodeType: "ItemDeletion", itemCode: _this.itemCode, Indicator: 1 }, _this.controllerName).subscribe(function (result) {
                        if (!result.json().message.status) {
                            _this.showDependency = true;
                            _this.isLoading = false;
                        }
                        else
                            _this.service.DeleteByEntity(_this.entity, _this.controllerName).subscribe(function (result) {
                                _this.onDeleteSuccess.emit(result.json());
                                _this.isLoading = false;
                            }, function (error) { this.isLoading = false; });
                    }, function (error) { this.isLoading = false; });
                }
            });
        }
        else
            this.closeChild();
    };
    SetupStmtItemHierCalcGrossParticipationComponent.prototype.onClickClose = function () {
        this.showDependency = false;
    };
    return SetupStmtItemHierCalcGrossParticipationComponent;
}(__WEBPACK_IMPORTED_MODULE_1__common_base_component__["a" /* BaseComponent */]));
__decorate([
    __webpack_require__.i(__WEBPACK_IMPORTED_MODULE_0__angular_component__["n" /* Input */])('header'),
    __metadata("design:type", Object)
], SetupStmtItemHierCalcGrossParticipationComponent.prototype, "header", void 0);
__decorate([
    __webpack_require__.i(__WEBPACK_IMPORTED_MODULE_0__angular_component__["n" /* Input */])('mode'),
    __metadata("design:type", Object)
], SetupStmtItemHierCalcGrossParticipationComponent.prototype, "mode", void 0);
__decorate([
    __webpack_require__.i(__WEBPACK_IMPORTED_MODULE_0__angular_component__["n" /* Input */])('versionId'),
    __metadata("design:type", Object)
], SetupStmtItemHierCalcGrossParticipationComponent.prototype, "versionId", void 0);
__decorate([
    __webpack_require__.i(__WEBPACK_IMPORTED_MODULE_0__angular_component__["n" /* Input */])('itemCode'),
    __metadata("design:type", Object)
], SetupStmtItemHierCalcGrossParticipationComponent.prototype, "itemCode", void 0);
__decorate([
    __webpack_require__.i(__WEBPACK_IMPORTED_MODULE_0__angular_component__["n" /* Input */])('kpScrollHeight'),
    __metadata("design:type", Object)
], SetupStmtItemHierCalcGrossParticipationComponent.prototype, "kpScrollHeight", void 0);
__decorate([
    __webpack_require__.i(__WEBPACK_IMPORTED_MODULE_0__angular_component__["k" /* Output */])('onSaveSuccess'),
    __metadata("design:type", Object)
], SetupStmtItemHierCalcGrossParticipationComponent.prototype, "onSaveSuccess", void 0);
__decorate([
    __webpack_require__.i(__WEBPACK_IMPORTED_MODULE_0__angular_component__["k" /* Output */])('onDeleteSuccess'),
    __metadata("design:type", Object)
], SetupStmtItemHierCalcGrossParticipationComponent.prototype, "onDeleteSuccess", void 0);
__decorate([
    __webpack_require__.i(__WEBPACK_IMPORTED_MODULE_0__angular_component__["k" /* Output */])('onclickCancel'),
    __metadata("design:type", Object)
], SetupStmtItemHierCalcGrossParticipationComponent.prototype, "onclickCancel", void 0);
SetupStmtItemHierCalcGrossParticipationComponent = __decorate([
    __webpack_require__.i(__WEBPACK_IMPORTED_MODULE_0__angular_component__["g" /* Component */])({
        selector: 'setupstmtItemHier-calcgrossparticipation',
        template: __webpack_require__(2139),
        host: { '(window:resize)': 'onWindowResize($event)' }
    }),
    __metadata("design:paramtypes", [typeof (_a = typeof __WEBPACK_IMPORTED_MODULE_0__angular_component__["h" /* Router */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_0__angular_component__["h" /* Router */]) === "function" && _a || Object, typeof (_b = typeof __WEBPACK_IMPORTED_MODULE_2__providers_providers_component__["a" /* AuthenticationService */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_2__providers_providers_component__["a" /* AuthenticationService */]) === "function" && _b || Object, typeof (_c = typeof __WEBPACK_IMPORTED_MODULE_3__kendo_component__["i" /* DialogService */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_3__kendo_component__["i" /* DialogService */]) === "function" && _c || Object, typeof (_d = typeof __WEBPACK_IMPORTED_MODULE_4_ng2_toastr_ng2_toastr__["ToastsManager"] !== "undefined" && __WEBPACK_IMPORTED_MODULE_4_ng2_toastr_ng2_toastr__["ToastsManager"]) === "function" && _d || Object, typeof (_e = typeof __WEBPACK_IMPORTED_MODULE_0__angular_component__["i" /* ViewContainerRef */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_0__angular_component__["i" /* ViewContainerRef */]) === "function" && _e || Object, typeof (_f = typeof __WEBPACK_IMPORTED_MODULE_4_ng2_toastr_ng2_toastr__["ToastOptions"] !== "undefined" && __WEBPACK_IMPORTED_MODULE_4_ng2_toastr_ng2_toastr__["ToastOptions"]) === "function" && _f || Object, typeof (_g = typeof __WEBPACK_IMPORTED_MODULE_2__providers_providers_component__["b" /* ParisDBService */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_2__providers_providers_component__["b" /* ParisDBService */]) === "function" && _g || Object, typeof (_h = typeof __WEBPACK_IMPORTED_MODULE_2__providers_providers_component__["c" /* AutocompleteService */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_2__providers_providers_component__["c" /* AutocompleteService */]) === "function" && _h || Object])
], SetupStmtItemHierCalcGrossParticipationComponent);

var Entity = (function () {
    function Entity() {
        this.calcGrossParticipationEntity = new CalcGrossParticipationEntity();
    }
    return Entity;
}());
var CalcGrossParticipationEntity = (function () {
    function CalcGrossParticipationEntity() {
        this.totalOnlyIndicator = true;
    }
    return CalcGrossParticipationEntity;
}());
var AutoDataSource = (function () {
    function AutoDataSource() {
    }
    return AutoDataSource;
}());
var _a, _b, _c, _d, _e, _f, _g, _h;


/***/ }),

/***/ 1946:
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "a", function() { return SetupStmtItemHierAdvanceComponent; });
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_0__angular_component__ = __webpack_require__(46);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_1__common_base_component__ = __webpack_require__(17);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_2__providers_providers_component__ = __webpack_require__(9);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_3__kendo_component__ = __webpack_require__(69);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_4_ng2_toastr_ng2_toastr__ = __webpack_require__(12);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_4_ng2_toastr_ng2_toastr___default = __webpack_require__.n(__WEBPACK_IMPORTED_MODULE_4_ng2_toastr_ng2_toastr__);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_5__common_constants__ = __webpack_require__(14);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_6_rxjs_observable_forkJoin__ = __webpack_require__(97);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_6_rxjs_observable_forkJoin___default = __webpack_require__.n(__WEBPACK_IMPORTED_MODULE_6_rxjs_observable_forkJoin__);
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







var SetupStmtItemHierAdvanceComponent = (function (_super) {
    __extends(SetupStmtItemHierAdvanceComponent, _super);
    function SetupStmtItemHierAdvanceComponent(router, aservice, _message, toastr, vcr, toastrOptions, service, autoservice) {
        var _this = _super.call(this, router, aservice, _message, toastr, vcr, toastrOptions, service) || this;
        _this.router = router;
        _this.aservice = aservice;
        _this._message = _message;
        _this.toastr = toastr;
        _this.vcr = vcr;
        _this.toastrOptions = toastrOptions;
        _this.service = service;
        _this.autoservice = autoservice;
        _this.flyOffMode = '';
        _this.onSaveSuccess = new __WEBPACK_IMPORTED_MODULE_0__angular_component__["j" /* EventEmitter */]();
        _this.onDeleteSuccess = new __WEBPACK_IMPORTED_MODULE_0__angular_component__["j" /* EventEmitter */]();
        _this.onclickCancel = new __WEBPACK_IMPORTED_MODULE_0__angular_component__["j" /* EventEmitter */]();
        _this.isLoading = true;
        _this.entity = new Entity();
        _this.autoDataSource = new AutoDataSource();
        _this.controllerName = 'SetupStmtItemHierarchy';
        return _this;
    }
    SetupStmtItemHierAdvanceComponent.prototype.ngOnInit = function () {
        this.setEntity();
        this.fillAutocomplete();
    };
    SetupStmtItemHierAdvanceComponent.prototype.setEntity = function () {
        var selectedNode = localStorage.getItem("selectedSetupStmtItemHierarchy") ? JSON.parse(localStorage.getItem("selectedSetupStmtItemHierarchy")) : null;
        var selectedSetupStmtNode = localStorage.getItem("selectedSetupStmtNode") ? JSON.parse(localStorage.getItem("selectedSetupStmtNode")) : null;
        var selectedContractGroup = localStorage.getItem("selectedContractGroup") ? JSON.parse(localStorage.getItem("selectedContractGroup")) : null;
        this.entity.contractId = selectedContractGroup.contractId;
        this.entity.statementId = selectedSetupStmtNode.rootId;
        this.entity.nodeType = selectedNode.nodeType;
        this.entity.nodeId = selectedNode.nodeId;
        this.entity.nodeId1 = selectedNode.nodeId1;
        this.entity.nodeParentId1 = selectedNode.nodeParentId1;
        this.entity.versionId = this.versionId;
        this.entity.flag = this.mode == "Add" ? this.ActionFlags.Add : this.ActionFlags.Update;
        this.entity.itemHierAdvanceEntity.effectiveDateFormatted = localStorage.getItem("selectedContractGroup") ? JSON.parse(localStorage.getItem("selectedContractGroup")).effectiveDate : null;
        this.entity.itemHierAdvanceEntity.effectiveDate = this.ConvertToDateFormat(this.entity.itemHierAdvanceEntity.effectiveDateFormatted);
    };
    SetupStmtItemHierAdvanceComponent.prototype.fillAutocomplete = function () {
        var _this = this;
        this.isLoading = true;
        __webpack_require__.i(__WEBPACK_IMPORTED_MODULE_6_rxjs_observable_forkJoin__["forkJoin"])([this.autoservice.GetListItemData({ ItemData: 'ADVANCE_TYPE', itemValue: '1' }, __WEBPACK_IMPORTED_MODULE_5__common_constants__["h" /* ApiActionName */].GetSystemCodeListCommonCode),
            this.autoservice.GetListItemData({ ItemData: 'PAYMENT_ACTION', itemValue: '1' }, __WEBPACK_IMPORTED_MODULE_5__common_constants__["h" /* ApiActionName */].GetSystemCodeListCommonCode),
            this.autoservice.GetListItemData({ ItemData: 'FINANCIAL_INDEX', itemValue: '1' }, __WEBPACK_IMPORTED_MODULE_5__common_constants__["h" /* ApiActionName */].GetSystemCodeListCommonCode),
            this.autoservice.GetListItemData({ ItemData: 'INDEX_RATE_SOURCE', itemValue: '1' }, __WEBPACK_IMPORTED_MODULE_5__common_constants__["h" /* ApiActionName */].GetSystemCodeListCommonCode),
            this.service.GetData({ contractId: this.entity.contractId, cGFlag: 'C' }, "SharedServices", "GetCotractGroupHeader"),
            this.autoservice.GetListItemData({}, __WEBPACK_IMPORTED_MODULE_5__common_constants__["h" /* ApiActionName */].GetMaxOperatorList)
        ]).subscribe(function (results) {
            _this.autoDataSource.advanceTypeList = results[0].json();
            _this.autoDataSource.paymentList = results[1].json();
            _this.autoDataSource.indexList = results[2].json();
            _this.autoDataSource.indexRateSourceList = results[3].json();
            _this.autoDataSource.participantList = [{ itemValue: results[4].json().entity.parStakeRoleId, itemData: results[4].json().entity.participantName }];
            _this.effectiveDateFromHeader = results[4].json().entity.effectiveDate;
            _this.entity.itemHierAdvanceEntity.selectedParticipantType = _this.getFirstItemDataFromContainer(_this.autoDataSource.participantList);
            _this.entity.itemHierAdvanceEntity.participantStkRoleId = _this.getFirstItemValueFromContainer(_this.autoDataSource.participantList);
            var tempOperatorData = [];
            results[5].json().forEach(function (d) {
                if (d.itemData == "+" || d.itemData == "*") {
                    tempOperatorData.push(d);
                }
            });
            _this.autoDataSource.operatorList = tempOperatorData;
            if (_this.mode != "Add") {
                _this.getSelectedRecord();
            }
            else
                _this.isLoading = false;
        }, function (errData) { _this.isLoading = false; });
    };
    SetupStmtItemHierAdvanceComponent.prototype.getSelectedRecord = function () {
        var _this = this;
        this.isLoading = true;
        this.service.SearchDataForDetail({ versionId: this.versionId, nodeType: this.entity.nodeType }, this.controllerName).subscribe(function (result) {
            if (result.json().message.status)
                _this.setLocalvariables(result.json().entity);
            else
                _this.showMessage(result.json().message.lastUserMessage, __WEBPACK_IMPORTED_MODULE_5__common_constants__["a" /* UserMessages */].showMessageTitle, result.json().message.userMessages);
            _this.isLoading = false;
        }, function (error) { this.isLoading = false; });
    };
    SetupStmtItemHierAdvanceComponent.prototype.setLocalvariables = function (resultEntity) {
        this.entity.itemHierAdvanceEntity = resultEntity.itemHierAdvanceEntity;
        if (this.entity.itemHierAdvanceEntity.staticRate == null)
            this.entity.itemHierAdvanceEntity.indexStaticIndicator = true;
        else
            this.entity.itemHierAdvanceEntity.indexStaticIndicator = false;
        if (this.entity.itemHierAdvanceEntity.daysInYearNumber == 360)
            this.entity.itemHierAdvanceEntity.daysInYearIndicator = true;
        else if (this.entity.itemHierAdvanceEntity.daysInYearNumber == 365)
            this.entity.itemHierAdvanceEntity.daysInYearIndicator = false;
        else
            this.entity.itemHierAdvanceEntity.daysInYearIndicator = null;
        if (this.entity.itemHierAdvanceEntity.checkDateFormatted != null || this.entity.itemHierAdvanceEntity.eventCode == "FORGIVEADVINT") {
            this.entity.itemHierAdvanceEntity.disableControls = true;
            this.entity.itemHierAdvanceEntity.disableCharge = true;
            this.entity.itemHierAdvanceEntity.hideButton = "y";
        }
        else {
            this.entity.itemHierAdvanceEntity.disableControls = false;
            this.entity.itemHierAdvanceEntity.disableCharge = false;
        }
        this.entity.itemHierAdvanceEntity.effectiveDate = this.ConvertToDateFormat(resultEntity.itemHierAdvanceEntity.effectiveDateFormatted);
        this.entity.itemHierAdvanceEntity.expirationDate = this.ConvertToDateFormat(resultEntity.itemHierAdvanceEntity.expirationDateFormatted);
        this.entity.itemHierAdvanceEntity.checkDate = this.ConvertToDateFormat(resultEntity.itemHierAdvanceEntity.checkDateFormatted);
        this.entity.itemHierAdvanceEntity.selectedAdvanceType = this.getItemData(this.autoDataSource.advanceTypeList, this.entity.itemHierAdvanceEntity.advanceTypeCode, null);
        this.entity.itemHierAdvanceEntity.selectedParticipantType = this.getItemData(this.autoDataSource.participantList, this.entity.itemHierAdvanceEntity.participantStkRoleId, null);
        this.entity.itemHierAdvanceEntity.selectedIndex = this.getItemData(this.autoDataSource.indexList, this.entity.itemHierAdvanceEntity.financialIndexCode, null);
        this.entity.itemHierAdvanceEntity.selectedIndexRateSource = this.getItemData(this.autoDataSource.indexRateSourceList, this.entity.itemHierAdvanceEntity.indexRateSourceCode, null);
        this.entity.itemHierAdvanceEntity.selectedPayment = this.getItemData(this.autoDataSource.paymentList, this.entity.itemHierAdvanceEntity.paymentActionCode, null);
        this.getInputfocusElem();
    };
    SetupStmtItemHierAdvanceComponent.prototype.onEffectiveDateClear = function () {
        this.entity.itemHierAdvanceEntity.effectiveDateFormatted = this.entity.itemHierAdvanceEntity.effectiveDate = null;
    };
    SetupStmtItemHierAdvanceComponent.prototype.onEffectiveDateChange = function (value) {
        this.entity.itemHierAdvanceEntity.effectiveDate = value;
        this.entity.itemHierAdvanceEntity.effectiveDateFormatted = value ? this.ConvertToStringDateFormatFullLength(value) : null;
    };
    SetupStmtItemHierAdvanceComponent.prototype.onExpirationDateClear = function () {
        this.entity.itemHierAdvanceEntity.expirationDateFormatted = this.entity.itemHierAdvanceEntity.expirationDate = null;
    };
    SetupStmtItemHierAdvanceComponent.prototype.onExpirationDateChange = function (value) {
        this.entity.itemHierAdvanceEntity.effectiveDate = value;
        this.entity.itemHierAdvanceEntity.effectiveDateFormatted = value ? this.ConvertToStringDateFormatFullLength(value) : null;
    };
    SetupStmtItemHierAdvanceComponent.prototype.onCheckDateClear = function () {
        this.entity.itemHierAdvanceEntity.checkDateFormatted = this.entity.itemHierAdvanceEntity.checkDate = null;
    };
    SetupStmtItemHierAdvanceComponent.prototype.onCheckDateChange = function (value) {
        this.entity.itemHierAdvanceEntity.checkDate = value;
        this.entity.itemHierAdvanceEntity.checkDateFormatted = value ? this.ConvertToStringDateFormatFullLength(value) : null;
    };
    SetupStmtItemHierAdvanceComponent.prototype.onAdvanceTypeChange = function (value) {
        this.entity.itemHierAdvanceEntity.advanceTypeCode = value;
        this.entity.itemHierAdvanceEntity.selectedAdvanceType = this.getItemData(this.autoDataSource.advanceTypeList, value, null);
        if (this.entity.itemHierAdvanceEntity.selectedAdvanceType == "CONTRACTUAL") {
            this.entity.itemHierAdvanceEntity.disableCharge = true;
            this.entity.itemHierAdvanceEntity.adminFeeIndicator = true;
            this.onPaymentTypeChange(null);
        }
        if (this.entity.itemHierAdvanceEntity.selectedAdvanceType == "NON-CONTRACTUAL") {
            this.entity.itemHierAdvanceEntity.disableCharge = false;
            this.entity.itemHierAdvanceEntity.adminFeeIndicator = false;
            if (this.entity.itemHierAdvanceEntity.checkDateFormatted == null) {
                this.entity.itemHierAdvanceEntity.checkDateFormatted = this.effectiveDateFromHeader;
                this.entity.itemHierAdvanceEntity.checkDate = this.ConvertToDateFormat(this.effectiveDateFromHeader);
            }
            this.onPaymentTypeChange(__WEBPACK_IMPORTED_MODULE_5__common_constants__["l" /* PaymentType */].Paid);
        }
        if (this.entity.itemHierAdvanceEntity.selectedAdvanceType == "FIXED-COMPENSATION") {
            this.entity.itemHierAdvanceEntity.adminFeeIndicator = false;
            this.entity.itemHierAdvanceEntity.disableCharge = true;
            if (this.entity.itemHierAdvanceEntity.checkDateFormatted == null) {
                this.entity.itemHierAdvanceEntity.checkDateFormatted = this.effectiveDateFromHeader;
                this.entity.itemHierAdvanceEntity.checkDate = this.ConvertToDateFormat(this.effectiveDateFromHeader);
            }
            this.onPaymentTypeChange(__WEBPACK_IMPORTED_MODULE_5__common_constants__["l" /* PaymentType */].Paid);
        }
    };
    SetupStmtItemHierAdvanceComponent.prototype.onParticipantTypeChange = function (value) {
        this.entity.itemHierAdvanceEntity.participantStkRoleId = value;
        this.entity.itemHierAdvanceEntity.selectedParticipantType = this.getItemData(this.autoDataSource.participantList, value, null);
    };
    SetupStmtItemHierAdvanceComponent.prototype.onPaymentTypeChange = function (value) {
        this.entity.itemHierAdvanceEntity.paymentActionCode = value;
        this.entity.itemHierAdvanceEntity.selectedPayment = this.getItemData(this.autoDataSource.paymentList, value, null);
    };
    SetupStmtItemHierAdvanceComponent.prototype.onIndexMarginClick = function () {
        this.entity.itemHierAdvanceEntity.staticRate = null;
    };
    SetupStmtItemHierAdvanceComponent.prototype.onStaticRateClick = function () {
        this.onIndexTypeChange(null);
        this.onIndexRateSourceTypeChange(null);
        this.onOperator1Change(null);
        this.onOperator2Change(null);
        this.entity.itemHierAdvanceEntity.marginRate1 = null;
        this.entity.itemHierAdvanceEntity.marginRate2 = null;
    };
    SetupStmtItemHierAdvanceComponent.prototype.onRecoupInterestChange = function () {
        if (this.entity.itemHierAdvanceEntity.recoupInterestIndicator == false) {
            this.entity.itemHierAdvanceEntity.indexStaticIndicator = null;
            this.entity.itemHierAdvanceEntity.reportText = null;
            this.entity.itemHierAdvanceEntity.daysInYearIndicator = null;
            this.entity.itemHierAdvanceEntity.contactName = null;
            this.entity.itemHierAdvanceEntity.stmtItemDescription2 = null;
        }
        else {
            this.entity.itemHierAdvanceEntity.indexStaticIndicator = null;
            this.entity.itemHierAdvanceEntity.reportText = "Interest";
            this.entity.itemHierAdvanceEntity.daysInYearIndicator = null;
            this.entity.itemHierAdvanceEntity.contactName = null;
            this.entity.itemHierAdvanceEntity.stmtItemDescription2 = null;
        }
    };
    SetupStmtItemHierAdvanceComponent.prototype.onOperator1Change = function (value) {
        this.entity.itemHierAdvanceEntity.marginOperator1 = value;
    };
    SetupStmtItemHierAdvanceComponent.prototype.onOperator2Change = function (value) {
        this.entity.itemHierAdvanceEntity.marginOperator2 = value;
    };
    SetupStmtItemHierAdvanceComponent.prototype.onIndexTypeChange = function (value) {
        this.entity.itemHierAdvanceEntity.financialIndexCode = value;
        this.entity.itemHierAdvanceEntity.selectedIndex = this.getItemData(this.autoDataSource.indexList, value, null);
    };
    SetupStmtItemHierAdvanceComponent.prototype.onIndexRateSourceTypeChange = function (value) {
        this.entity.itemHierAdvanceEntity.indexRateSourceCode = value;
        this.entity.itemHierAdvanceEntity.selectedIndexRateSource = this.getItemData(this.autoDataSource.indexRateSourceList, value, null);
    };
    SetupStmtItemHierAdvanceComponent.prototype.checkFormValid = function () {
        if (!this.entity.itemHierAdvanceEntity.recoupInterestIndicator)
            return (!this.entity.itemHierAdvanceEntity.stmtItemCode || !this.entity.itemHierAdvanceEntity.stmtItemDescription1 || !this.entity.itemHierAdvanceEntity.effectiveDateFormatted || !this.entity.itemHierAdvanceEntity.selectedAdvanceType || !this.entity.itemHierAdvanceEntity.selectedParticipantType
                || !this.entity.itemHierAdvanceEntity.advanceAmount || !this.entity.itemHierAdvanceEntity.daysToPayNumber);
        else if (this.entity.itemHierAdvanceEntity.recoupInterestIndicator && this.entity.itemHierAdvanceEntity.indexStaticIndicator == null)
            return (!this.entity.itemHierAdvanceEntity.stmtItemCode || !this.entity.itemHierAdvanceEntity.stmtItemDescription1 || !this.entity.itemHierAdvanceEntity.effectiveDateFormatted || !this.entity.itemHierAdvanceEntity.selectedAdvanceType || !this.entity.itemHierAdvanceEntity.selectedParticipantType
                || !this.entity.itemHierAdvanceEntity.advanceAmount || !this.entity.itemHierAdvanceEntity.daysToPayNumber
                || this.entity.itemHierAdvanceEntity.daysInYearIndicator == null || this.entity.itemHierAdvanceEntity.indexStaticIndicator == null
                || !this.entity.itemHierAdvanceEntity.contactName || !this.entity.itemHierAdvanceEntity.reportText || !this.entity.itemHierAdvanceEntity.stmtItemDescription2);
        else if (this.entity.itemHierAdvanceEntity.recoupInterestIndicator && this.entity.itemHierAdvanceEntity.indexStaticIndicator == true)
            return (!this.entity.itemHierAdvanceEntity.stmtItemCode || !this.entity.itemHierAdvanceEntity.stmtItemDescription1 || !this.entity.itemHierAdvanceEntity.effectiveDateFormatted || !this.entity.itemHierAdvanceEntity.selectedAdvanceType || !this.entity.itemHierAdvanceEntity.selectedParticipantType
                || !this.entity.itemHierAdvanceEntity.advanceAmount || !this.entity.itemHierAdvanceEntity.daysToPayNumber
                || this.entity.itemHierAdvanceEntity.daysInYearIndicator == null || !this.entity.itemHierAdvanceEntity.contactName || !this.entity.itemHierAdvanceEntity.reportText || !this.entity.itemHierAdvanceEntity.stmtItemDescription2
                || !this.entity.itemHierAdvanceEntity.selectedIndex || !this.entity.itemHierAdvanceEntity.selectedIndexRateSource || !this.entity.itemHierAdvanceEntity.marginOperator1
                || !this.entity.itemHierAdvanceEntity.marginRate1);
        else if (this.entity.itemHierAdvanceEntity.recoupInterestIndicator && this.entity.itemHierAdvanceEntity.indexStaticIndicator == false)
            return (!this.entity.itemHierAdvanceEntity.stmtItemCode || !this.entity.itemHierAdvanceEntity.stmtItemDescription1 || !this.entity.itemHierAdvanceEntity.effectiveDateFormatted || !this.entity.itemHierAdvanceEntity.selectedAdvanceType || !this.entity.itemHierAdvanceEntity.selectedParticipantType
                || !this.entity.itemHierAdvanceEntity.advanceAmount || !this.entity.itemHierAdvanceEntity.daysToPayNumber
                || this.entity.itemHierAdvanceEntity.daysInYearIndicator == null || !this.entity.itemHierAdvanceEntity.contactName || !this.entity.itemHierAdvanceEntity.reportText || !this.entity.itemHierAdvanceEntity.stmtItemDescription2
                || !this.entity.itemHierAdvanceEntity.staticRate);
    };
    SetupStmtItemHierAdvanceComponent.prototype.onClickSave = function () {
        this.saveData(false);
    };
    SetupStmtItemHierAdvanceComponent.prototype.onClickForgiveInterest = function () {
        this.saveData(true);
    };
    SetupStmtItemHierAdvanceComponent.prototype.saveData = function (forgiveInterestIndicator) {
        var _this = this;
        if (this.validateFields()) {
            this.isLoading = true;
            this.entity.itemHierAdvanceEntity.forgiveInterestIndicator = forgiveInterestIndicator;
            this.service.InsertUpdateData(this.entity, this.controllerName).subscribe(function (result) {
                _this.message = result.json();
                if (_this.message.status) {
                    _this.message.itemCode = _this.entity.itemHierAdvanceEntity.stmtItemCode;
                    _this.onSaveSuccess.emit(_this.message);
                }
                else {
                    _this.showMessage(_this.message.lastUserMessage, __WEBPACK_IMPORTED_MODULE_5__common_constants__["a" /* UserMessages */].showMessageTitle, _this.message.userMessages);
                    _this.disableSaveButton = false;
                }
                _this.isLoading = false;
            }, function (error) { this.isLoading = false; });
        }
        else
            return false;
    };
    SetupStmtItemHierAdvanceComponent.prototype.validateFields = function () {
        var _this = this;
        if (!this.IsAlphaNumeric(this.entity.itemHierAdvanceEntity.stmtItemCode)) {
            this.showMessage('Item Code accepts only Alpha Numeric').subscribe(function (result) {
                _this.setFocusAfterValidation("itemCode", "HTML");
            });
            return;
        }
        if (this.entity.itemHierAdvanceEntity.effectiveDate && !this.isValidDateRange("Effective Date", this.entity.itemHierAdvanceEntity.effectiveDate))
            return;
        if (this.entity.itemHierAdvanceEntity.expirationDate && !this.isValidDateRange("Expiration Date", this.entity.itemHierAdvanceEntity.expirationDate))
            return;
        if (this.entity.itemHierAdvanceEntity.checkDate && !this.isValidDateRange("Check Date", this.entity.itemHierAdvanceEntity.checkDate))
            return;
        if (this.entity.itemHierAdvanceEntity.effectiveDate != null && this.entity.itemHierAdvanceEntity.expirationDate != null && this.entity.itemHierAdvanceEntity.expirationDate < this.entity.itemHierAdvanceEntity.effectiveDate) {
            this.showMessage("Expiration Date should be greater than or equal to Effective Date").subscribe(function (result) {
                _this.setFocusAfterValidation("expirationDate");
            });
            return;
        }
        if (!this.validateDate(this.entity.itemHierAdvanceEntity.expirationDateFormatted)) {
            if (this.entity.itemHierAdvanceEntity.expirationDateFormatted == __WEBPACK_IMPORTED_MODULE_5__common_constants__["i" /* Formats */].DatePlaceHolder)
                this.entity.itemHierAdvanceEntity.expirationDateFormatted = null;
            else {
                this.showMessage("Invalid Expiration Date ").subscribe(function (result) {
                    _this.setFocusAfterValidation("expirationDate");
                });
                return;
            }
        }
        if (!this.validateDate(this.entity.itemHierAdvanceEntity.checkDateFormatted)) {
            if (this.entity.itemHierAdvanceEntity.checkDateFormatted == __WEBPACK_IMPORTED_MODULE_5__common_constants__["i" /* Formats */].DatePlaceHolder)
                this.entity.itemHierAdvanceEntity.checkDateFormatted = null;
            else {
                this.showMessage("Invalid Check Date ").subscribe(function (result) {
                    _this.setFocusAfterValidation("checkDate");
                });
                return;
            }
        }
        if (this.entity.itemHierAdvanceEntity.effectiveDate && this.entity.itemHierAdvanceEntity.expirationDate && this.entity.itemHierAdvanceEntity.expirationDate < this.entity.itemHierAdvanceEntity.effectiveDate) {
            this.showMessage(__WEBPACK_IMPORTED_MODULE_5__common_constants__["a" /* UserMessages */].ExpirationDateError).subscribe(function (result) {
                _this.setFocusAfterValidation("expirationDate");
            });
            return;
        }
        if (this.entity.itemHierAdvanceEntity.selectedPayment == "PAID" && this.entity.itemHierAdvanceEntity.checkDateFormatted == null) {
            this.showMessage("Please enter check date when Payment is paid").subscribe(function (result) {
                _this.setFocusAfterValidation("checkDate");
            });
            return;
        }
        if (this.entity.itemHierAdvanceEntity.selectedPayment == null && this.entity.itemHierAdvanceEntity.checkDateFormatted != null) {
            this.showMessage("Please select Payment Type when check date is entered").subscribe(function (result) {
                _this.setFocusAfterValidation("paymentType");
            });
            return;
        }
        if (this.entity.itemHierAdvanceEntity.daysToPayNumber == null && this.entity.itemHierAdvanceEntity.selectedPayment != "PAID") {
            this.showMessage("Please enter Mail within ... days").subscribe(function (result) {
                _this.setFocusAfterValidation("mailDays");
            });
            return;
        }
        if (this.entity.itemHierAdvanceEntity.recoupInterestIndicator == true && this.entity.itemHierAdvanceEntity.indexStaticIndicator == true && this.entity.itemHierAdvanceEntity.marginOperator1 == null && this.entity.itemHierAdvanceEntity.marginOperator2 == null) {
            this.showMessage("Please select at least one Margin operator").subscribe(function (result) {
                _this.setFocusAfterValidation("marginOperator1");
            });
            return;
        }
        if (this.entity.itemHierAdvanceEntity.recoupInterestIndicator == true && this.entity.itemHierAdvanceEntity.indexStaticIndicator == true && this.entity.itemHierAdvanceEntity.marginOperator1 != null && this.entity.itemHierAdvanceEntity.marginRate1 == null) {
            this.showMessage("Please enter Margin Rate").subscribe(function (result) {
                _this.setFocusAfterValidation("marginRate1");
            });
            return;
        }
        if (this.entity.itemHierAdvanceEntity.recoupInterestIndicator == true && this.entity.itemHierAdvanceEntity.indexStaticIndicator == true && this.entity.itemHierAdvanceEntity.marginOperator2 != null && this.entity.itemHierAdvanceEntity.marginRate2 == null) {
            this.showMessage("Please enter Margin Rate").subscribe(function (result) {
                _this.setFocusAfterValidation("marginRate2");
            });
            return;
        }
        if (this.entity.itemHierAdvanceEntity.recoupInterestIndicator == true && this.entity.itemHierAdvanceEntity.indexStaticIndicator == true && this.entity.itemHierAdvanceEntity.marginOperator1 == null && this.entity.itemHierAdvanceEntity.marginRate1 != null) {
            this.showMessage("Please select an operator before entering the amount").subscribe(function (result) {
                _this.setFocusAfterValidation("marginOperator1");
            });
            return;
        }
        if (this.entity.itemHierAdvanceEntity.recoupInterestIndicator == true && this.entity.itemHierAdvanceEntity.indexStaticIndicator == true && this.entity.itemHierAdvanceEntity.marginOperator2 == null && this.entity.itemHierAdvanceEntity.marginRate2 != null) {
            this.showMessage("Please select an operator before entering the amount").subscribe(function (result) {
                _this.setFocusAfterValidation("marginOperator2");
            });
            return;
        }
        if (this.entity.itemHierAdvanceEntity.daysInYearIndicator == true)
            this.entity.itemHierAdvanceEntity.daysInYearNumber = 360;
        else if (this.entity.itemHierAdvanceEntity.daysInYearIndicator == false)
            this.entity.itemHierAdvanceEntity.daysInYearNumber = 360;
        else if (this.entity.itemHierAdvanceEntity.daysInYearIndicator == null)
            this.entity.itemHierAdvanceEntity.daysInYearNumber = null;
        return true;
    };
    SetupStmtItemHierAdvanceComponent.prototype.openFlyoffSearch = function (mode) {
        this.flyOffMode = mode;
    };
    SetupStmtItemHierAdvanceComponent.prototype.closeSearch = function () {
        this.flyOffMode = "";
        this.tempFlyoffRow = null;
    };
    SetupStmtItemHierAdvanceComponent.prototype.onClickFlyoff = function (e) {
        this.tempFlyoffRow = e;
    };
    SetupStmtItemHierAdvanceComponent.prototype.ondblClickflyoff = function (e) {
        switch (this.flyOffMode) {
            case "company":
                this.entity.itemHierAdvanceEntity.contactName = e.dataItem.name;
                this.entity.itemHierAdvanceEntity.contactStkRoleId = e.dataItem.stakeHolderRoleId;
                break;
            case "stmtItem":
                this.entity.itemHierAdvanceEntity.stmtItemDescription2 = e.dataItem.statementItemCode;
                break;
            default: break;
        }
        this.getInputfocusElem();
        this.closeSearch();
    };
    SetupStmtItemHierAdvanceComponent.prototype.postClearFlyOffSearch = function (source) {
        switch (source) {
            case "company":
                this.entity.itemHierAdvanceEntity.contactName = null;
                break;
            case "stmtItem":
                this.entity.itemHierAdvanceEntity.stmtItemDescription2 = null;
                break;
            default: break;
        }
    };
    SetupStmtItemHierAdvanceComponent.prototype.onClickFlyoffOk = function () {
        if (!this.tempFlyoffRow) {
            this.showMessage(__WEBPACK_IMPORTED_MODULE_5__common_constants__["a" /* UserMessages */].okselectRecord);
            return;
        }
        this.ondblClickflyoff(this.tempFlyoffRow);
    };
    SetupStmtItemHierAdvanceComponent.prototype.closeChild = function () {
        this.onclickCancel.emit();
    };
    SetupStmtItemHierAdvanceComponent.prototype.closeReport = function () {
        this.showReport = false;
    };
    SetupStmtItemHierAdvanceComponent.prototype.onClickDelete = function () {
        var _this = this;
        if (this.mode == "Delete") {
            this.showConfirmation('Do you want to delete the selected Advance?').subscribe(function (result) {
                _this.confirmResult = result;
                if (_this.confirmResult.value) {
                    _this.isLoading = true;
                    _this.service.SearchDataForDetail({ statementId: _this.entity.statementId, nodeType: "ItemDeletion", itemCode: _this.itemCode, Indicator: 1 }, _this.controllerName).subscribe(function (result) {
                        if (!result.json().message.status) {
                            _this.showDependency = true;
                            _this.isLoading = false;
                        }
                        else
                            _this.service.DeleteByEntity(_this.entity, _this.controllerName).subscribe(function (result) {
                                _this.onDeleteSuccess.emit(result.json());
                                _this.isLoading = false;
                            }, function (error) { this.isLoading = false; });
                    }, function (error) { this.isLoading = false; });
                }
            });
        }
        else
            this.closeChild();
    };
    SetupStmtItemHierAdvanceComponent.prototype.onClickClose = function () {
        this.showDependency = false;
    };
    return SetupStmtItemHierAdvanceComponent;
}(__WEBPACK_IMPORTED_MODULE_1__common_base_component__["a" /* BaseComponent */]));
__decorate([
    __webpack_require__.i(__WEBPACK_IMPORTED_MODULE_0__angular_component__["n" /* Input */])('mode'),
    __metadata("design:type", Object)
], SetupStmtItemHierAdvanceComponent.prototype, "mode", void 0);
__decorate([
    __webpack_require__.i(__WEBPACK_IMPORTED_MODULE_0__angular_component__["n" /* Input */])('versionId'),
    __metadata("design:type", Object)
], SetupStmtItemHierAdvanceComponent.prototype, "versionId", void 0);
__decorate([
    __webpack_require__.i(__WEBPACK_IMPORTED_MODULE_0__angular_component__["n" /* Input */])('itemCode'),
    __metadata("design:type", Object)
], SetupStmtItemHierAdvanceComponent.prototype, "itemCode", void 0);
__decorate([
    __webpack_require__.i(__WEBPACK_IMPORTED_MODULE_0__angular_component__["n" /* Input */])('kpScrollHeight'),
    __metadata("design:type", Object)
], SetupStmtItemHierAdvanceComponent.prototype, "kpScrollHeight", void 0);
__decorate([
    __webpack_require__.i(__WEBPACK_IMPORTED_MODULE_0__angular_component__["n" /* Input */])('header'),
    __metadata("design:type", Object)
], SetupStmtItemHierAdvanceComponent.prototype, "header", void 0);
__decorate([
    __webpack_require__.i(__WEBPACK_IMPORTED_MODULE_0__angular_component__["k" /* Output */])('onSaveSuccess'),
    __metadata("design:type", Object)
], SetupStmtItemHierAdvanceComponent.prototype, "onSaveSuccess", void 0);
__decorate([
    __webpack_require__.i(__WEBPACK_IMPORTED_MODULE_0__angular_component__["k" /* Output */])('onDeleteSuccess'),
    __metadata("design:type", Object)
], SetupStmtItemHierAdvanceComponent.prototype, "onDeleteSuccess", void 0);
__decorate([
    __webpack_require__.i(__WEBPACK_IMPORTED_MODULE_0__angular_component__["k" /* Output */])('onclickCancel'),
    __metadata("design:type", Object)
], SetupStmtItemHierAdvanceComponent.prototype, "onclickCancel", void 0);
__decorate([
    __webpack_require__.i(__WEBPACK_IMPORTED_MODULE_0__angular_component__["p" /* ViewChild */])('pdf'),
    __metadata("design:type", Object)
], SetupStmtItemHierAdvanceComponent.prototype, "pdf", void 0);
SetupStmtItemHierAdvanceComponent = __decorate([
    __webpack_require__.i(__WEBPACK_IMPORTED_MODULE_0__angular_component__["g" /* Component */])({
        selector: 'setupstmtItemHier-advance',
        template: __webpack_require__(2142),
        host: { '(window:resize)': 'onWindowResize($event)' }
    }),
    __metadata("design:paramtypes", [typeof (_a = typeof __WEBPACK_IMPORTED_MODULE_0__angular_component__["h" /* Router */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_0__angular_component__["h" /* Router */]) === "function" && _a || Object, typeof (_b = typeof __WEBPACK_IMPORTED_MODULE_2__providers_providers_component__["a" /* AuthenticationService */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_2__providers_providers_component__["a" /* AuthenticationService */]) === "function" && _b || Object, typeof (_c = typeof __WEBPACK_IMPORTED_MODULE_3__kendo_component__["i" /* DialogService */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_3__kendo_component__["i" /* DialogService */]) === "function" && _c || Object, typeof (_d = typeof __WEBPACK_IMPORTED_MODULE_4_ng2_toastr_ng2_toastr__["ToastsManager"] !== "undefined" && __WEBPACK_IMPORTED_MODULE_4_ng2_toastr_ng2_toastr__["ToastsManager"]) === "function" && _d || Object, typeof (_e = typeof __WEBPACK_IMPORTED_MODULE_0__angular_component__["i" /* ViewContainerRef */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_0__angular_component__["i" /* ViewContainerRef */]) === "function" && _e || Object, typeof (_f = typeof __WEBPACK_IMPORTED_MODULE_4_ng2_toastr_ng2_toastr__["ToastOptions"] !== "undefined" && __WEBPACK_IMPORTED_MODULE_4_ng2_toastr_ng2_toastr__["ToastOptions"]) === "function" && _f || Object, typeof (_g = typeof __WEBPACK_IMPORTED_MODULE_2__providers_providers_component__["b" /* ParisDBService */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_2__providers_providers_component__["b" /* ParisDBService */]) === "function" && _g || Object, typeof (_h = typeof __WEBPACK_IMPORTED_MODULE_2__providers_providers_component__["c" /* AutocompleteService */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_2__providers_providers_component__["c" /* AutocompleteService */]) === "function" && _h || Object])
], SetupStmtItemHierAdvanceComponent);

var Entity = (function () {
    function Entity() {
        this.itemHierAdvanceEntity = new ItemHierAdvanceEntity();
    }
    return Entity;
}());
var ItemHierAdvanceEntity = (function () {
    function ItemHierAdvanceEntity() {
    }
    return ItemHierAdvanceEntity;
}());
var AutoDataSource = (function () {
    function AutoDataSource() {
    }
    return AutoDataSource;
}());
var _a, _b, _c, _d, _e, _f, _g, _h;


/***/ }),

/***/ 1947:
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "a", function() { return SetupStmtItemHierAssignItemComponent; });
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_0__angular_component__ = __webpack_require__(46);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_1__common_base_component__ = __webpack_require__(17);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_2__providers_providers_component__ = __webpack_require__(9);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_3__kendo_component__ = __webpack_require__(69);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_4_ng2_toastr_ng2_toastr__ = __webpack_require__(12);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_4_ng2_toastr_ng2_toastr___default = __webpack_require__.n(__WEBPACK_IMPORTED_MODULE_4_ng2_toastr_ng2_toastr__);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_5__common_constants__ = __webpack_require__(14);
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






var SetupStmtItemHierAssignItemComponent = (function (_super) {
    __extends(SetupStmtItemHierAssignItemComponent, _super);
    function SetupStmtItemHierAssignItemComponent(fservice, router, aservice, _message, toastr, vcr, toastrOptions, service) {
        var _this = _super.call(this, router, aservice, _message, toastr, vcr, toastrOptions, service) || this;
        _this.fservice = fservice;
        _this.router = router;
        _this.aservice = aservice;
        _this._message = _message;
        _this.toastr = toastr;
        _this.vcr = vcr;
        _this.toastrOptions = toastrOptions;
        _this.service = service;
        _this.okButtonModeSave = false;
        _this.customGridState = { skip: _this.state.skip, take: _this.state.take };
        _this.highlightedRowsCustom = [];
        _this.moduleType = 3;
        _this.onSaveSuccess = new __WEBPACK_IMPORTED_MODULE_0__angular_component__["j" /* EventEmitter */]();
        _this.onDeleteSuccess = new __WEBPACK_IMPORTED_MODULE_0__angular_component__["j" /* EventEmitter */]();
        _this.onclickCancel = new __WEBPACK_IMPORTED_MODULE_0__angular_component__["j" /* EventEmitter */]();
        _this.gridModel = [{ field: 'itemCode', title: 'Item Code', width: 100, filterable: true },
            { field: 'itemDescription', title: 'Description', width: 80, filterable: true }
        ];
        _this.customGridModel = [{ field: 'itemCode', title: 'Item Code', width: 100, filterable: true },
            { field: 'itemDescription', title: 'Description', width: 80, filterable: true },
            { field: 'commonCode', title: 'Item Type', width: 80, filterable: true }
        ];
        _this.entity = new Entity();
        _this.controllerName = 'SetupStmtItemHierarchy';
        _this.customGridConfig = _this.cloneGridConfig();
        return _this;
    }
    SetupStmtItemHierAssignItemComponent.prototype.ngOnInit = function () {
        this.entity.statementId = this.stmtId;
    };
    SetupStmtItemHierAssignItemComponent.prototype.onClickSearch = function () {
        var _this = this;
        this.isLoading = true;
        this.gridData = null;
        this.GridResult = null;
        this.fservice.SearchGLItem({ itemCode: this.entity.itemCode, itemDescription: this.entity.itemDescription, ModuleType: 3, statementId: this.stmtId, GLIND: 5 }).subscribe(function (result) {
            if (result.json().message.status) {
                _this.GridResult = result.json().entityList;
                _this.loadData();
                _this.postLoadGridData();
            }
            else {
                _this.showMessage(result.json().message.lastUserMessage, __WEBPACK_IMPORTED_MODULE_5__common_constants__["a" /* UserMessages */].showMessageTitle, result.json().message.userMessages);
                _this.loadData();
            }
            _this.isLoading = false;
        }, function (errData) { _this.isLoading = false; });
    };
    SetupStmtItemHierAssignItemComponent.prototype.onClickReset = function () {
        this.entity.itemCode = this.entity.itemDescription = this.entity.selectedItemCode = null;
        this.gridData = null;
        this.GridResult = null;
        this.customGridData = null;
        this.customGridResult = null;
    };
    SetupStmtItemHierAssignItemComponent.prototype.onBackClicked = function () {
        this.customGridData = null;
        this.customGridResult = null;
        this.okButtonModeSave = false;
    };
    SetupStmtItemHierAssignItemComponent.prototype.onSelectGridRow = function (e) {
        this.entity.selectedItemCode = e.dataItem.itemCode;
    };
    SetupStmtItemHierAssignItemComponent.prototype.onDoubleClickGridRow = function (e) {
        this.onSelectGridRow(e);
        this.onClickSave();
    };
    SetupStmtItemHierAssignItemComponent.prototype.closeChild = function () {
        this.onclickCancel.emit();
    };
    SetupStmtItemHierAssignItemComponent.prototype.dataStateChangeCustom = function (state) {
        this.customGridState = state;
        this.customGridData = __webpack_require__.i(__WEBPACK_IMPORTED_MODULE_3__kendo_component__["j" /* process */])(this.customGridResult, this.customGridState);
    };
    SetupStmtItemHierAssignItemComponent.prototype.resetFilterCustom = function () {
        this.customGridState.filter = undefined;
        this.customGridData = { data: this.customGridResult, total: this.customGridResult.length };
    };
    SetupStmtItemHierAssignItemComponent.prototype.onClickSave = function () {
        var _this = this;
        if (this.okButtonModeSave) {
            if (this.customGridResult) {
                this.isLoading = true;
                var itemCodeStr_1 = "";
                this.customGridResult.forEach(function (d) { itemCodeStr_1 = (itemCodeStr_1 != "" ? itemCodeStr_1 + "|" : "") + d.itemCode; });
                this.entity.itemHierAssignItemEntity.push({ itemDescription: itemCodeStr_1, parentLevelNumber: 2 });
                this.service.InsertUpdateData(this.entity, this.controllerName).subscribe(function (result) {
                    _this.message = result.json();
                    if (_this.message.status) {
                        _this.onSaveSuccess.emit(_this.message);
                        _this.isLoading = false;
                    }
                    else {
                        _this.showMessage(_this.message.lastUserMessage, __WEBPACK_IMPORTED_MODULE_5__common_constants__["a" /* UserMessages */].showMessageTitle, _this.message.userMessages);
                        _this.disableSaveButton = false;
                    }
                    _this.isLoading = false;
                }, function (error) { this.isLoading = false; });
            }
            else
                this.showMessage("No Item Code to save");
        }
        else
            this.getGridDataCustom();
    };
    SetupStmtItemHierAssignItemComponent.prototype.getGridDataCustom = function () {
        var _this = this;
        this.isLoading = true;
        this.customGridData = null;
        this.customGridResult = null;
        this.okButtonModeSave = true;
        if (this.mode != __WEBPACK_IMPORTED_MODULE_5__common_constants__["a" /* UserMessages */].PageModeEdit)
            this.selectedRow = null;
        this.service.SearchDataForDetail({ nodeType: "AssignItem", statementId: this.stmtId, nodeId1: 1, nodeId: this.entity.selectedItemCode }, this.controllerName).subscribe(function (result) {
            if (result.json().message.status) {
                _this.customGridResult = result.json().entity.itemHierAssignItemEntity;
            }
            else {
                _this.showMessage(result.json().message.lastUserMessage, __WEBPACK_IMPORTED_MODULE_5__common_constants__["a" /* UserMessages */].showMessageTitle, result.json().message.userMessages);
            }
            if (_this.customGridResult)
                _this.customGridData = { data: _this.customGridResult, total: _this.customGridResult.length };
            else
                _this.customGridData = { data: _this.entity, total: 0 };
            _this.isLoading = false;
        }, function (errData) { _this.isLoading = false; });
    };
    return SetupStmtItemHierAssignItemComponent;
}(__WEBPACK_IMPORTED_MODULE_1__common_base_component__["a" /* BaseComponent */]));
__decorate([
    __webpack_require__.i(__WEBPACK_IMPORTED_MODULE_0__angular_component__["n" /* Input */])('stmtId'),
    __metadata("design:type", Object)
], SetupStmtItemHierAssignItemComponent.prototype, "stmtId", void 0);
__decorate([
    __webpack_require__.i(__WEBPACK_IMPORTED_MODULE_0__angular_component__["n" /* Input */])('moduleType'),
    __metadata("design:type", Object)
], SetupStmtItemHierAssignItemComponent.prototype, "moduleType", void 0);
__decorate([
    __webpack_require__.i(__WEBPACK_IMPORTED_MODULE_0__angular_component__["k" /* Output */])('onSaveSuccess'),
    __metadata("design:type", Object)
], SetupStmtItemHierAssignItemComponent.prototype, "onSaveSuccess", void 0);
__decorate([
    __webpack_require__.i(__WEBPACK_IMPORTED_MODULE_0__angular_component__["k" /* Output */])('onDeleteSuccess'),
    __metadata("design:type", Object)
], SetupStmtItemHierAssignItemComponent.prototype, "onDeleteSuccess", void 0);
__decorate([
    __webpack_require__.i(__WEBPACK_IMPORTED_MODULE_0__angular_component__["k" /* Output */])('onclickCancel'),
    __metadata("design:type", Object)
], SetupStmtItemHierAssignItemComponent.prototype, "onclickCancel", void 0);
SetupStmtItemHierAssignItemComponent = __decorate([
    __webpack_require__.i(__WEBPACK_IMPORTED_MODULE_0__angular_component__["g" /* Component */])({
        selector: 'setupstmtItemHier-assignitem',
        template: __webpack_require__(2143),
        host: { '(window:resize)': 'onWindowResize($event)' }
    }),
    __metadata("design:paramtypes", [typeof (_a = typeof __WEBPACK_IMPORTED_MODULE_2__providers_providers_component__["e" /* FlyOffSearchService */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_2__providers_providers_component__["e" /* FlyOffSearchService */]) === "function" && _a || Object, typeof (_b = typeof __WEBPACK_IMPORTED_MODULE_0__angular_component__["h" /* Router */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_0__angular_component__["h" /* Router */]) === "function" && _b || Object, typeof (_c = typeof __WEBPACK_IMPORTED_MODULE_2__providers_providers_component__["a" /* AuthenticationService */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_2__providers_providers_component__["a" /* AuthenticationService */]) === "function" && _c || Object, typeof (_d = typeof __WEBPACK_IMPORTED_MODULE_3__kendo_component__["i" /* DialogService */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_3__kendo_component__["i" /* DialogService */]) === "function" && _d || Object, typeof (_e = typeof __WEBPACK_IMPORTED_MODULE_4_ng2_toastr_ng2_toastr__["ToastsManager"] !== "undefined" && __WEBPACK_IMPORTED_MODULE_4_ng2_toastr_ng2_toastr__["ToastsManager"]) === "function" && _e || Object, typeof (_f = typeof __WEBPACK_IMPORTED_MODULE_0__angular_component__["i" /* ViewContainerRef */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_0__angular_component__["i" /* ViewContainerRef */]) === "function" && _f || Object, typeof (_g = typeof __WEBPACK_IMPORTED_MODULE_4_ng2_toastr_ng2_toastr__["ToastOptions"] !== "undefined" && __WEBPACK_IMPORTED_MODULE_4_ng2_toastr_ng2_toastr__["ToastOptions"]) === "function" && _g || Object, typeof (_h = typeof __WEBPACK_IMPORTED_MODULE_2__providers_providers_component__["b" /* ParisDBService */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_2__providers_providers_component__["b" /* ParisDBService */]) === "function" && _h || Object])
], SetupStmtItemHierAssignItemComponent);

var Entity = (function () {
    function Entity() {
        this.nodeType = "AssignItem";
        this.itemHierAssignItemEntity = [];
    }
    return Entity;
}());
var _a, _b, _c, _d, _e, _f, _g, _h;


/***/ }),

/***/ 1948:
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "a", function() { return SetupStmtItemHierCalcFeeComponent; });
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_0__angular_component__ = __webpack_require__(46);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_1__kendo_component__ = __webpack_require__(69);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_2__common_base_component__ = __webpack_require__(17);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_3__providers_providers_component__ = __webpack_require__(9);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_4_ng2_toastr_ng2_toastr__ = __webpack_require__(12);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_4_ng2_toastr_ng2_toastr___default = __webpack_require__.n(__WEBPACK_IMPORTED_MODULE_4_ng2_toastr_ng2_toastr__);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_5__common_constants__ = __webpack_require__(14);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_6_rxjs_observable_forkJoin__ = __webpack_require__(97);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_6_rxjs_observable_forkJoin___default = __webpack_require__.n(__WEBPACK_IMPORTED_MODULE_6_rxjs_observable_forkJoin__);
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







var SetupStmtItemHierCalcFeeComponent = (function (_super) {
    __extends(SetupStmtItemHierCalcFeeComponent, _super);
    function SetupStmtItemHierCalcFeeComponent(_router, aservice, _message, toastr, vcr, toastrOptions, service, zone, autoservice) {
        var _this = _super.call(this, _router, aservice, _message, toastr, vcr, toastrOptions, service) || this;
        _this._router = _router;
        _this.aservice = aservice;
        _this._message = _message;
        _this.toastr = toastr;
        _this.vcr = vcr;
        _this.toastrOptions = toastrOptions;
        _this.service = service;
        _this.zone = zone;
        _this.autoservice = autoservice;
        _this.onSaveSuccess = new __WEBPACK_IMPORTED_MODULE_0__angular_component__["j" /* EventEmitter */]();
        _this.onDeleteSuccess = new __WEBPACK_IMPORTED_MODULE_0__angular_component__["j" /* EventEmitter */]();
        _this.onclickCancel = new __WEBPACK_IMPORTED_MODULE_0__angular_component__["j" /* EventEmitter */]();
        _this.entity = new Entity();
        _this.autoDataSource = new AutoDataSource();
        _this.controllerName = "SetupStmtItemHierarchy";
        return _this;
    }
    SetupStmtItemHierCalcFeeComponent.prototype.ngOnInit = function () {
        this.setEntity();
        this.fillAutocomplete();
    };
    SetupStmtItemHierCalcFeeComponent.prototype.setEntity = function () {
        var selectedItemHierNode = localStorage.getItem("selectedSetupStmtItemHierarchy") ? JSON.parse(localStorage.getItem("selectedSetupStmtItemHierarchy")) : null;
        var selectedStmtNode = localStorage.getItem("selectedSetupStmtNode") ? JSON.parse(localStorage.getItem("selectedSetupStmtNode")) : null;
        var searchModelContract = JSON.parse(localStorage.getItem("selectedContractGroup"));
        this.entity.nodeType = selectedItemHierNode.nodeType;
        this.entity.nodeId = selectedItemHierNode.nodeId;
        this.entity.nodeId1 = selectedItemHierNode.nodeId1;
        this.entity.nodeParentId1 = selectedItemHierNode.nodeParentId1;
        this.entity.statementId = selectedStmtNode.rootId;
        this.entity.contractId = searchModelContract.contractId;
        this.entity.versionId = this.versionId;
        this.entity.flag = this.entity.Flag = this.mode == "Add" ? this.ActionFlags.Add : this.ActionFlags.Update;
        this.entity.itemHierarchyCalcFeeEntity.effectiveDateFormatted = searchModelContract.effectiveDate;
        this.entity.itemHierarchyCalcFeeEntity.effectiveDate = this.ConvertToDateFormat(this.entity.itemHierarchyCalcFeeEntity.effectiveDateFormatted);
    };
    SetupStmtItemHierCalcFeeComponent.prototype.fillAutocomplete = function () {
        var _this = this;
        this.isLoading = true;
        __webpack_require__.i(__WEBPACK_IMPORTED_MODULE_6_rxjs_observable_forkJoin__["forkJoin"])([this.autoservice.GetListItemData({ ItemData: null, ItemValue: null }, __WEBPACK_IMPORTED_MODULE_5__common_constants__["h" /* ApiActionName */].GetGLLocationList),
            this.autoservice.GetListItemData({ ItemData: null, ItemValue: this.entity.statementId }, __WEBPACK_IMPORTED_MODULE_5__common_constants__["h" /* ApiActionName */].GetScheduleAList)]).subscribe(function (results) {
            _this.autoDataSource.unitofMeasurementList = results[0].json();
            _this.autoDataSource.scheduleAList = results[1].json();
            if (_this.mode != "Add") {
                _this.service.SearchDataForDetail({ versionId: _this.entity.versionId, nodeType: _this.entity.nodeType }, _this.controllerName).subscribe(function (result) {
                    if (result.json().message.status) {
                        _this.setLocalvariables(result.json().entity);
                    }
                });
            }
            else
                _this.isLoading = false;
        }, function (errData) { _this.isLoading = false; });
    };
    SetupStmtItemHierCalcFeeComponent.prototype.setLocalvariables = function (resultEntity) {
        this.entity.itemHierarchyCalcFeeEntity = resultEntity.itemHierarchyCalcFeeEntity;
        this.entity.versionId = this.versionId;
        this.entity.itemHierarchyCalcFeeEntity.effectiveDate = this.ConvertToDateFormat(resultEntity.itemHierarchyCalcFeeEntity.effectiveDateFormatted);
        this.entity.itemHierarchyCalcFeeEntity.expirationDate = this.ConvertToDateFormat(resultEntity.itemHierarchyCalcFeeEntity.expirationDateFormatted);
        this.entity.itemHierarchyCalcFeeEntity.dbLocationDesc = this.getItemDataFromContainer(this.autoDataSource.unitofMeasurementList, resultEntity.itemHierarchyCalcFeeEntity.dblocationCode);
        this.entity.itemHierarchyCalcFeeEntity.scheduleDesc = this.getItemDataFromContainer(this.autoDataSource.scheduleAList, resultEntity.itemHierarchyCalcFeeEntity.rptasschacolumn);
        this.getInputfocusElem();
        this.isLoading = false;
    };
    SetupStmtItemHierCalcFeeComponent.prototype.onUnitofMeasurementChange = function (value) {
        this.entity.itemHierarchyCalcFeeEntity.dbLocationCode = value ? value : null;
        this.entity.itemHierarchyCalcFeeEntity.dbLocationDesc = this.getItemDataFromContainer(this.autoDataSource.unitofMeasurementList, value);
    };
    SetupStmtItemHierCalcFeeComponent.prototype.onScheduleAChange = function (value) {
        this.entity.itemHierarchyCalcFeeEntity.rptasschacolumn = value ? value : null;
        this.entity.itemHierarchyCalcFeeEntity.scheduleDesc = this.getItemDataFromContainer(this.autoDataSource.scheduleAList, value);
    };
    SetupStmtItemHierCalcFeeComponent.prototype.onChangeEffectiveDate = function (value) {
        this.entity.itemHierarchyCalcFeeEntity.effectiveDate = value;
        this.entity.itemHierarchyCalcFeeEntity.effectiveDateFormatted = value ? this.ConvertToStringDateFormatFullLength(value) : null;
    };
    SetupStmtItemHierCalcFeeComponent.prototype.onClearEffectiveDate = function () {
        this.entity.itemHierarchyCalcFeeEntity.effectiveDate = this.entity.itemHierarchyCalcFeeEntity.effectiveDateFormatted = undefined;
    };
    SetupStmtItemHierCalcFeeComponent.prototype.onChangeExpirationDate = function (value) {
        this.entity.itemHierarchyCalcFeeEntity.expirationDate = value;
        this.entity.itemHierarchyCalcFeeEntity.expirationDateFormatted = value ? this.ConvertToStringDateFormatFullLength(value) : null;
    };
    SetupStmtItemHierCalcFeeComponent.prototype.onClearExpirationDate = function () {
        this.entity.itemHierarchyCalcFeeEntity.expirationDate = this.entity.itemHierarchyCalcFeeEntity.expirationDateFormatted = undefined;
    };
    SetupStmtItemHierCalcFeeComponent.prototype.onClickSave = function () {
        var _this = this;
        if (!this.IsAlphaNumeric(this.entity.itemHierarchyCalcFeeEntity.statementItemCode)) {
            this.showMessage('Item Code accepts only Alpha Numeric').subscribe(function (result) {
                _this.setFocusAfterValidation("itemCode", "HTML");
            });
            return;
        }
        if (this.entity.itemHierarchyCalcFeeEntity.effectiveDate && !this.isValidDateRange("Effective Date", this.entity.itemHierarchyCalcFeeEntity.effectiveDate))
            return;
        if (this.entity.itemHierarchyCalcFeeEntity.expirationDate && !this.isValidDateRange("Expiration Date", this.entity.itemHierarchyCalcFeeEntity.expirationDate))
            return;
        if (!this.validateDate(this.entity.itemHierarchyCalcFeeEntity.expirationDateFormatted)) {
            if (this.entity.itemHierarchyCalcFeeEntity.expirationDateFormatted == __WEBPACK_IMPORTED_MODULE_5__common_constants__["i" /* Formats */].DatePlaceHolder)
                this.entity.itemHierarchyCalcFeeEntity.expirationDateFormatted = null;
            else {
                this.showMessage("Invalid Expiration Date ").subscribe(function (result) {
                    _this.setFocusAfterValidation("ExpirationDate");
                });
                return;
            }
        }
        if (this.entity.itemHierarchyCalcFeeEntity.effectiveDate && this.entity.itemHierarchyCalcFeeEntity.expirationDate && this.entity.itemHierarchyCalcFeeEntity.expirationDate < this.entity.itemHierarchyCalcFeeEntity.effectiveDate) {
            this.showMessage(__WEBPACK_IMPORTED_MODULE_5__common_constants__["a" /* UserMessages */].ExpirationDateError).subscribe(function (result) {
                _this.setFocusAfterValidation("ExpirationDate");
            });
            return;
        }
        this.isLoading = true;
        this.disableSaveButton = true;
        this.service.InsertUpdateData(this.entity, this.controllerName).subscribe(function (result) {
            _this.message = result.json();
            if (_this.message.status) {
                _this.message.itemCode = _this.entity.itemHierarchyCalcFeeEntity.statementItemCode;
                _this.onSaveSuccess.emit(_this.message);
            }
            else {
                _this.showMessage(_this.message.lastUserMessage, __WEBPACK_IMPORTED_MODULE_5__common_constants__["a" /* UserMessages */].showMessageTitle, _this.message.userMessages);
                _this.disableSaveButton = false;
            }
            _this.isLoading = false;
        }, function (error) { this.isLoading = false; this.disableSaveButton = false; });
    };
    SetupStmtItemHierCalcFeeComponent.prototype.onClickDelete = function () {
        var _this = this;
        if (this.mode == "Delete") {
            this.showConfirmation('Do you want to delete the selected Calc Fee?').subscribe(function (result) {
                _this.confirmResult = result;
                if (_this.confirmResult.value) {
                    _this.isLoading = true;
                    _this.service.SearchDataForDetail({ statementId: _this.entity.statementId, nodeType: "ItemDeletion", itemCode: _this.itemCode, Indicator: 1 }, _this.controllerName).subscribe(function (result) {
                        if (!result.json().message.status) {
                            _this.showDependency = true;
                            _this.isLoading = false;
                        }
                        else
                            _this.service.DeleteByEntity(_this.entity, _this.controllerName).subscribe(function (result) {
                                _this.onDeleteSuccess.emit(result.json());
                                _this.isLoading = false;
                            }, function (error) { this.isLoading = false; });
                    }, function (error) { this.isLoading = false; });
                }
            });
        }
        else
            this.closeChild();
    };
    SetupStmtItemHierCalcFeeComponent.prototype.onClickClose = function () {
        this.showDependency = false;
    };
    SetupStmtItemHierCalcFeeComponent.prototype.closeChild = function () {
        this.onclickCancel.emit();
    };
    return SetupStmtItemHierCalcFeeComponent;
}(__WEBPACK_IMPORTED_MODULE_2__common_base_component__["a" /* BaseComponent */]));
__decorate([
    __webpack_require__.i(__WEBPACK_IMPORTED_MODULE_0__angular_component__["n" /* Input */])('mode'),
    __metadata("design:type", Object)
], SetupStmtItemHierCalcFeeComponent.prototype, "mode", void 0);
__decorate([
    __webpack_require__.i(__WEBPACK_IMPORTED_MODULE_0__angular_component__["n" /* Input */])('versionId'),
    __metadata("design:type", Object)
], SetupStmtItemHierCalcFeeComponent.prototype, "versionId", void 0);
__decorate([
    __webpack_require__.i(__WEBPACK_IMPORTED_MODULE_0__angular_component__["n" /* Input */])('kpScrollHeight'),
    __metadata("design:type", Object)
], SetupStmtItemHierCalcFeeComponent.prototype, "kpScrollHeight", void 0);
__decorate([
    __webpack_require__.i(__WEBPACK_IMPORTED_MODULE_0__angular_component__["n" /* Input */])('header'),
    __metadata("design:type", Object)
], SetupStmtItemHierCalcFeeComponent.prototype, "header", void 0);
__decorate([
    __webpack_require__.i(__WEBPACK_IMPORTED_MODULE_0__angular_component__["n" /* Input */])('itemCode'),
    __metadata("design:type", Object)
], SetupStmtItemHierCalcFeeComponent.prototype, "itemCode", void 0);
__decorate([
    __webpack_require__.i(__WEBPACK_IMPORTED_MODULE_0__angular_component__["k" /* Output */])('onSaveSuccess'),
    __metadata("design:type", Object)
], SetupStmtItemHierCalcFeeComponent.prototype, "onSaveSuccess", void 0);
__decorate([
    __webpack_require__.i(__WEBPACK_IMPORTED_MODULE_0__angular_component__["k" /* Output */])('onDeleteSuccess'),
    __metadata("design:type", Object)
], SetupStmtItemHierCalcFeeComponent.prototype, "onDeleteSuccess", void 0);
__decorate([
    __webpack_require__.i(__WEBPACK_IMPORTED_MODULE_0__angular_component__["k" /* Output */])('onclickCancel'),
    __metadata("design:type", Object)
], SetupStmtItemHierCalcFeeComponent.prototype, "onclickCancel", void 0);
SetupStmtItemHierCalcFeeComponent = __decorate([
    __webpack_require__.i(__WEBPACK_IMPORTED_MODULE_0__angular_component__["g" /* Component */])({
        selector: 'setupstmtItemHier-calcfee',
        template: __webpack_require__(2144),
        host: { '(window:resize)': 'onWindowResize($event)' }
    }),
    __metadata("design:paramtypes", [typeof (_a = typeof __WEBPACK_IMPORTED_MODULE_0__angular_component__["h" /* Router */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_0__angular_component__["h" /* Router */]) === "function" && _a || Object, typeof (_b = typeof __WEBPACK_IMPORTED_MODULE_3__providers_providers_component__["a" /* AuthenticationService */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_3__providers_providers_component__["a" /* AuthenticationService */]) === "function" && _b || Object, typeof (_c = typeof __WEBPACK_IMPORTED_MODULE_1__kendo_component__["i" /* DialogService */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_1__kendo_component__["i" /* DialogService */]) === "function" && _c || Object, typeof (_d = typeof __WEBPACK_IMPORTED_MODULE_4_ng2_toastr_ng2_toastr__["ToastsManager"] !== "undefined" && __WEBPACK_IMPORTED_MODULE_4_ng2_toastr_ng2_toastr__["ToastsManager"]) === "function" && _d || Object, typeof (_e = typeof __WEBPACK_IMPORTED_MODULE_0__angular_component__["i" /* ViewContainerRef */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_0__angular_component__["i" /* ViewContainerRef */]) === "function" && _e || Object, typeof (_f = typeof __WEBPACK_IMPORTED_MODULE_4_ng2_toastr_ng2_toastr__["ToastOptions"] !== "undefined" && __WEBPACK_IMPORTED_MODULE_4_ng2_toastr_ng2_toastr__["ToastOptions"]) === "function" && _f || Object, typeof (_g = typeof __WEBPACK_IMPORTED_MODULE_3__providers_providers_component__["b" /* ParisDBService */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_3__providers_providers_component__["b" /* ParisDBService */]) === "function" && _g || Object, typeof (_h = typeof __WEBPACK_IMPORTED_MODULE_0__angular_component__["o" /* NgZone */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_0__angular_component__["o" /* NgZone */]) === "function" && _h || Object, typeof (_j = typeof __WEBPACK_IMPORTED_MODULE_3__providers_providers_component__["c" /* AutocompleteService */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_3__providers_providers_component__["c" /* AutocompleteService */]) === "function" && _j || Object])
], SetupStmtItemHierCalcFeeComponent);

var Entity = (function () {
    function Entity() {
        this.itemHierarchyCalcFeeEntity = new ItemHierarchyCalcFeeEntity();
    }
    return Entity;
}());
var ItemHierarchyCalcFeeEntity = (function () {
    function ItemHierarchyCalcFeeEntity() {
        this.totalonlyIndicator = false;
    }
    return ItemHierarchyCalcFeeEntity;
}());
var AutoDataSource = (function () {
    function AutoDataSource() {
    }
    return AutoDataSource;
}());
var _a, _b, _c, _d, _e, _f, _g, _h, _j;


/***/ }),

/***/ 1949:
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "a", function() { return SetupStmtItemHierCalcProductionCostInterestComponent; });
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_0__angular_component__ = __webpack_require__(46);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_1__common_base_component__ = __webpack_require__(17);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_2__providers_providers_component__ = __webpack_require__(9);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_3__kendo_component__ = __webpack_require__(69);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_4_ng2_toastr_ng2_toastr__ = __webpack_require__(12);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_4_ng2_toastr_ng2_toastr___default = __webpack_require__.n(__WEBPACK_IMPORTED_MODULE_4_ng2_toastr_ng2_toastr__);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_5__common_constants__ = __webpack_require__(14);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_6_rxjs_observable_forkJoin__ = __webpack_require__(97);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_6_rxjs_observable_forkJoin___default = __webpack_require__.n(__WEBPACK_IMPORTED_MODULE_6_rxjs_observable_forkJoin__);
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







var SetupStmtItemHierCalcProductionCostInterestComponent = (function (_super) {
    __extends(SetupStmtItemHierCalcProductionCostInterestComponent, _super);
    function SetupStmtItemHierCalcProductionCostInterestComponent(router, aservice, _message, toastr, vcr, toastrOptions, service, autoservice) {
        var _this = _super.call(this, router, aservice, _message, toastr, vcr, toastrOptions, service) || this;
        _this.router = router;
        _this.aservice = aservice;
        _this._message = _message;
        _this.toastr = toastr;
        _this.vcr = vcr;
        _this.toastrOptions = toastrOptions;
        _this.service = service;
        _this.autoservice = autoservice;
        _this.flyOffMode = '';
        _this.onSaveSuccess = new __WEBPACK_IMPORTED_MODULE_0__angular_component__["j" /* EventEmitter */]();
        _this.onDeleteSuccess = new __WEBPACK_IMPORTED_MODULE_0__angular_component__["j" /* EventEmitter */]();
        _this.onclickCancel = new __WEBPACK_IMPORTED_MODULE_0__angular_component__["j" /* EventEmitter */]();
        _this.isLoading = true;
        _this.entity = new Entity();
        _this.autoDataSource = new AutoDataSource();
        _this.controllerName = 'SetupStmtItemHierarchy';
        return _this;
    }
    SetupStmtItemHierCalcProductionCostInterestComponent.prototype.ngOnInit = function () {
        this.setEntity();
        this.fillAutocomplete();
    };
    SetupStmtItemHierCalcProductionCostInterestComponent.prototype.fillAutocomplete = function () {
        var _this = this;
        __webpack_require__.i(__WEBPACK_IMPORTED_MODULE_6_rxjs_observable_forkJoin__["forkJoin"])([this.autoservice.GetListItemData({ ItemData: 'ITEM_CATEGORY' }, __WEBPACK_IMPORTED_MODULE_5__common_constants__["h" /* ApiActionName */].GetSystemCodeListCommonCode),
            this.autoservice.GetListItemData({ itemData: "INT_RPT_FORMAT", itemValue: 1 }, __WEBPACK_IMPORTED_MODULE_5__common_constants__["h" /* ApiActionName */].GetMarketSystemCodeDescriptionList),
            this.autoservice.GetListItemData({ sortOrder: 3 }, __WEBPACK_IMPORTED_MODULE_5__common_constants__["h" /* ApiActionName */].GetInterestRateFreqList),
            this.autoservice.GetListItemData({}, __WEBPACK_IMPORTED_MODULE_5__common_constants__["h" /* ApiActionName */].GetMaxOperatorList)]).subscribe(function (results) {
            _this.autoDataSource.CategoryData = results[0].json();
            _this.autoDataSource.ReportFormatData = results[1].json();
            _this.autoDataSource.IndexData = results[2].json();
            _this.autoDataSource.OperatorData = results[3].json();
            _this.getSelectedRecord();
            _this.isLoading = false;
        }, function (errData) { _this.isLoading = false; });
    };
    SetupStmtItemHierCalcProductionCostInterestComponent.prototype.setEntity = function () {
        var selectedNode = localStorage.getItem("selectedSetupStmtItemHierarchy") ? JSON.parse(localStorage.getItem("selectedSetupStmtItemHierarchy")) : null;
        var selectedSetupStmtNode = localStorage.getItem("selectedSetupStmtNode") ? JSON.parse(localStorage.getItem("selectedSetupStmtNode")) : null;
        var selectedContractGroup = localStorage.getItem("selectedContractGroup") ? JSON.parse(localStorage.getItem("selectedContractGroup")) : null;
        this.entity.contractId = selectedContractGroup.contractId;
        this.entity.statementId = selectedSetupStmtNode.rootId;
        this.entity.nodeType = selectedNode.nodeType;
        this.entity.nodeId = selectedNode.nodeId;
        this.entity.nodeId1 = selectedNode.nodeId1;
        this.entity.nodeParentId1 = selectedNode.nodeParentId1;
        this.entity.versionId = this.versionId;
        this.entity.flag = this.mode == "Add" ? this.ActionFlags.Add : this.ActionFlags.Update;
    };
    SetupStmtItemHierCalcProductionCostInterestComponent.prototype.getSelectedRecord = function () {
        var _this = this;
        this.isLoading = true;
        this.service.SearchDataForDetail({ versionId: this.mode == "Add" ? null : this.versionId, statementId: this.entity.statementId, nodeType: this.entity.nodeType }, this.controllerName).subscribe(function (result) {
            if (result.json().message.status)
                _this.setLocalvariables(result.json().entity);
            else
                _this.showMessage(result.json().message.lastUserMessage, __WEBPACK_IMPORTED_MODULE_5__common_constants__["a" /* UserMessages */].showMessageTitle, result.json().message.userMessages);
            _this.isLoading = false;
        }, function (error) { this.isLoading = false; });
    };
    SetupStmtItemHierCalcProductionCostInterestComponent.prototype.postFillResults = function () {
        this.isLoading = true;
        if (this.mode != "Add")
            this.onIndexChange(this.entity.itemHierCalculateProductCostInterestEntity.financialIndexCode);
        if (this.entity.itemHierCalculateProductCostInterestEntity.directCost) {
            if (this.entity.itemHierCalculateProductCostInterestEntity.directCost.split("~")[1])
                this.entity.itemHierCalculateProductCostInterestEntity.applyRedDirectCost = true;
            this.entity.itemHierCalculateProductCostInterestEntity.directCost = this.entity.itemHierCalculateProductCostInterestEntity.directCost.split("~")[0];
        }
        if (this.entity.itemHierCalculateProductCostInterestEntity.directCostAdministrativeFee) {
            if (this.entity.itemHierCalculateProductCostInterestEntity.directCostAdministrativeFee.split("~")[1])
                this.entity.itemHierCalculateProductCostInterestEntity.applyRedDirectCostAdmFee = true;
            this.entity.itemHierCalculateProductCostInterestEntity.directCostAdministrativeFee = this.entity.itemHierCalculateProductCostInterestEntity.directCostAdministrativeFee.split("~")[0];
        }
        if (this.entity.itemHierCalculateProductCostInterestEntity.grossPart) {
            if (this.entity.itemHierCalculateProductCostInterestEntity.grossPart.split("~")[1])
                this.entity.itemHierCalculateProductCostInterestEntity.applyRedGrossPart = true;
            this.entity.itemHierCalculateProductCostInterestEntity.grossPart = this.entity.itemHierCalculateProductCostInterestEntity.grossPart.split("~")[0];
        }
        if (this.entity.itemHierCalculateProductCostInterestEntity.grossPartAdministrativeFee) {
            if (this.entity.itemHierCalculateProductCostInterestEntity.grossPartAdministrativeFee.split("~")[1])
                this.entity.itemHierCalculateProductCostInterestEntity.applyRedGrossPartAdmFee = true;
            this.entity.itemHierCalculateProductCostInterestEntity.grossPartAdministrativeFee = this.entity.itemHierCalculateProductCostInterestEntity.grossPartAdministrativeFee.split("~")[0];
        }
        if (this.entity.itemHierCalculateProductCostInterestEntity.producerShare) {
            if (this.entity.itemHierCalculateProductCostInterestEntity.producerShare.split("~")[1])
                this.entity.itemHierCalculateProductCostInterestEntity.applyRedProducerShare = true;
            this.entity.itemHierCalculateProductCostInterestEntity.producerShare = this.entity.itemHierCalculateProductCostInterestEntity.producerShare.split("~")[0];
        }
        if (this.entity.itemHierCalculateProductCostInterestEntity.producerShareAdj) {
            if (this.entity.itemHierCalculateProductCostInterestEntity.producerShareAdj.split("~")[1])
                this.entity.itemHierCalculateProductCostInterestEntity.applyRedProducerShareAdj = true;
            this.entity.itemHierCalculateProductCostInterestEntity.producerShareAdj = this.entity.itemHierCalculateProductCostInterestEntity.producerShareAdj.split("~")[0];
        }
        if (this.entity.itemHierCalculateProductCostInterestEntity.overBudgetCostNoInt) {
            if (this.entity.itemHierCalculateProductCostInterestEntity.overBudgetCostNoInt.split("~")[1])
                this.entity.itemHierCalculateProductCostInterestEntity.applyRedOverBudgetCostNoInt = true;
            this.entity.itemHierCalculateProductCostInterestEntity.overBudgetCostNoInt = this.entity.itemHierCalculateProductCostInterestEntity.overBudgetCostNoInt.split("~")[0];
        }
        if (this.entity.itemHierCalculateProductCostInterestEntity.directCostAdministrativeRate) {
            if (this.entity.itemHierCalculateProductCostInterestEntity.directCostAdministrativeRate.split("~")[1])
                this.entity.itemHierCalculateProductCostInterestEntity.applyRedDirectCostAdmRate = true;
            this.entity.itemHierCalculateProductCostInterestEntity.directCostAdministrativeRate = this.entity.itemHierCalculateProductCostInterestEntity.directCostAdministrativeRate.split("~")[0];
        }
        if (this.entity.itemHierCalculateProductCostInterestEntity.grossPartAdministrativeRate) {
            if (this.entity.itemHierCalculateProductCostInterestEntity.grossPartAdministrativeRate.split("~")[1])
                this.entity.itemHierCalculateProductCostInterestEntity.applyRedGrossPartAdmRate = true;
            this.entity.itemHierCalculateProductCostInterestEntity.grossPartAdministrativeRate = this.entity.itemHierCalculateProductCostInterestEntity.grossPartAdministrativeRate.split("~")[0];
        }
        if (this.entity.itemHierCalculateProductCostInterestEntity.termDealCosts) {
            if (this.entity.itemHierCalculateProductCostInterestEntity.termDealCosts.split("~")[1])
                this.entity.itemHierCalculateProductCostInterestEntity.applyRedTermDealCosts = true;
            this.entity.itemHierCalculateProductCostInterestEntity.termDealCosts = this.entity.itemHierCalculateProductCostInterestEntity.termDealCosts.split("~")[0];
        }
        if (this.entity.itemHierCalculateProductCostInterestEntity.termDealAdministrativeFee) {
            if (this.entity.itemHierCalculateProductCostInterestEntity.termDealAdministrativeFee.split("~")[1])
                this.entity.itemHierCalculateProductCostInterestEntity.applyRedTermDealAdmFee = true;
            this.entity.itemHierCalculateProductCostInterestEntity.termDealAdministrativeFee = this.entity.itemHierCalculateProductCostInterestEntity.termDealAdministrativeFee.split("~")[0];
        }
        if (this.entity.itemHierCalculateProductCostInterestEntity.termDealAdministrativeRate) {
            if (this.entity.itemHierCalculateProductCostInterestEntity.termDealAdministrativeRate.split("~")[1])
                this.entity.itemHierCalculateProductCostInterestEntity.applyRedTermDealAdmRate = true;
            this.entity.itemHierCalculateProductCostInterestEntity.termDealAdministrativeRate = this.entity.itemHierCalculateProductCostInterestEntity.termDealAdministrativeRate.split("~")[0];
        }
        this.getInputfocusElem();
        this.isLoading = false;
    };
    SetupStmtItemHierCalcProductionCostInterestComponent.prototype.onIndexChange = function (value) {
        var _this = this;
        this.entity.itemHierCalculateProductCostInterestEntity.financialIndexCode = value;
        this.entity.itemHierCalculateProductCostInterestEntity.selectedIndexData = this.getItemData(this.autoDataSource.IndexData, value, null);
        if (this.entity.itemHierCalculateProductCostInterestEntity.selectedIndexData == "FLAT RATE") {
            this.entity.itemHierCalculateProductCostInterestEntity.disableSource = this.entity.itemHierCalculateProductCostInterestEntity.disableFrequency = true;
            this.entity.itemHierCalculateProductCostInterestEntity.indexRateSourceCode = this.entity.itemHierCalculateProductCostInterestEntity.indexRateFreqCode = null;
            this.entity.itemHierCalculateProductCostInterestEntity.selectedSourceData = this.entity.itemHierCalculateProductCostInterestEntity.selectedFrequencyData = null;
        }
        else {
            this.entity.itemHierCalculateProductCostInterestEntity.disableSource = this.entity.itemHierCalculateProductCostInterestEntity.disableFrequency = false;
            this.autoservice.GetListItemData({ itemValue: this.entity.itemHierCalculateProductCostInterestEntity.financialIndexCode, sortOrder: 1 }, __WEBPACK_IMPORTED_MODULE_5__common_constants__["h" /* ApiActionName */].GetInterestRateFreqList).subscribe(function (result) {
                _this.autoDataSource.frequencyData = result.json();
                _this.onFrequencyDataChange(_this.autoDataSource.frequencyData[0].itemValue);
                _this.isLoading = false;
            }, function (errData) { _this.isLoading = false; });
        }
    };
    SetupStmtItemHierCalcProductionCostInterestComponent.prototype.onFrequencyDataChange = function (value) {
        var _this = this;
        this.entity.itemHierCalculateProductCostInterestEntity.indexRateFreqCode = value;
        this.entity.itemHierCalculateProductCostInterestEntity.selectedFrequencyData = this.getItemData(this.autoDataSource.frequencyData, value, null);
        this.autoservice.GetListItemData({ itemValue: this.entity.itemHierCalculateProductCostInterestEntity.financialIndexCode, itemData: value, sortOrder: 2 }, __WEBPACK_IMPORTED_MODULE_5__common_constants__["h" /* ApiActionName */].GetInterestRateFreqList).subscribe(function (result) {
            _this.autoDataSource.SourceData = result.json();
            _this.onSourceChange(_this.autoDataSource.SourceData[0].itemValue);
            _this.isLoading = false;
        }, function (errData) { _this.isLoading = false; });
    };
    SetupStmtItemHierCalcProductionCostInterestComponent.prototype.setLocalvariables = function (resultEntity) {
        this.entity.itemHierCalculateProductCostInterestEntity = resultEntity.itemHierCalculateProductCostInterestEntity;
        this.entity.itemHierCalculateProductCostInterestEntity.effectiveDate = this.ConvertToDateFormat(resultEntity.itemHierCalculateProductCostInterestEntity.effectiveDateFormatted);
        this.entity.itemHierCalculateProductCostInterestEntity.expirationDate = this.ConvertToDateFormat(resultEntity.itemHierCalculateProductCostInterestEntity.expirationDateFormatted);
        this.entity.itemHierCalculateProductCostInterestEntity.recoupedDate = this.ConvertToDateFormat(resultEntity.itemHierCalculateProductCostInterestEntity.recoupedDateFormatted);
        this.entity.itemHierCalculateProductCostInterestEntity.intStartDate = this.ConvertToDateFormat(resultEntity.itemHierCalculateProductCostInterestEntity.intStartDateFormatted);
        this.entity.itemHierCalculateProductCostInterestEntity.selectedCategoryData = this.getItemData(this.autoDataSource.CategoryData, this.entity.itemHierCalculateProductCostInterestEntity.itemCategoryCode, null);
        this.entity.itemHierCalculateProductCostInterestEntity.selectedReportFormat = this.getItemData(this.autoDataSource.ReportFormatData, this.entity.itemHierCalculateProductCostInterestEntity.reportFormatCode, null);
        this.entity.itemHierCalculateProductCostInterestEntity.selectedFrequencyData = this.getItemData(this.autoDataSource.frequencyData, this.entity.itemHierCalculateProductCostInterestEntity.indexRateFreqCode, null);
        this.entity.itemHierCalculateProductCostInterestEntity.selectedIndexData = this.getItemData(this.autoDataSource.IndexData, this.entity.itemHierCalculateProductCostInterestEntity.financialIndexCode, null);
        this.entity.itemHierCalculateProductCostInterestEntity.recoupedInd == '0' ? this.entity.itemHierCalculateProductCostInterestEntity.recoupedIndOfBoolType = false : this.entity.itemHierCalculateProductCostInterestEntity.recoupedIndOfBoolType = true;
        this.entity.itemHierCalculateProductCostInterestEntity.tvInd == '0' ? this.entity.itemHierCalculateProductCostInterestEntity.tvIndOfBoolType = false : this.entity.itemHierCalculateProductCostInterestEntity.tvIndOfBoolType = true;
        if (this.mode == "Add") {
            this.entity.itemHierCalculateProductCostInterestEntity.totalOnlyIndicator = true;
            this.entity.itemHierCalculateProductCostInterestEntity.interestFormulaMidIndicator = true;
            this.entity.itemHierCalculateProductCostInterestEntity.daysInYear360Indicator = true;
            this.entity.itemHierCalculateProductCostInterestEntity.effectiveDateFormatted = JSON.parse(localStorage.getItem("selectedContractGroup")).effectiveDate;
            this.entity.itemHierCalculateProductCostInterestEntity.effectiveDate = this.ConvertToDateFormat(this.entity.itemHierCalculateProductCostInterestEntity.effectiveDateFormatted);
            if (!this.entity.itemHierCalculateProductCostInterestEntity.tvIndOfBoolType) {
                this.entity.itemHierCalculateProductCostInterestEntity.includeTermDealIndicator = true;
                this.entity.itemHierCalculateProductCostInterestEntity.includeDirectCostFeeIndicator = true;
                this.entity.itemHierCalculateProductCostInterestEntity.includeGrossPartFeeIndicator = true;
                this.entity.itemHierCalculateProductCostInterestEntity.includeTermDealFeeIndicator = true;
            }
        }
        this.postFillResults();
        this.getInputfocusElem();
    };
    SetupStmtItemHierCalcProductionCostInterestComponent.prototype.onEffectiveDateClear = function () {
        this.entity.itemHierCalculateProductCostInterestEntity.effectiveDateFormatted = this.entity.itemHierCalculateProductCostInterestEntity.effectiveDate = null;
    };
    SetupStmtItemHierCalcProductionCostInterestComponent.prototype.onEffectiveDateChange = function (value) {
        this.entity.itemHierCalculateProductCostInterestEntity.effectiveDate = value;
        this.entity.itemHierCalculateProductCostInterestEntity.effectiveDateFormatted = value ? this.ConvertToStringDateFormatFullLength(value) : null;
    };
    SetupStmtItemHierCalcProductionCostInterestComponent.prototype.onExpirationDateClear = function () {
        this.entity.itemHierCalculateProductCostInterestEntity.expirationDate = this.entity.itemHierCalculateProductCostInterestEntity.expirationDateFormatted = null;
    };
    SetupStmtItemHierCalcProductionCostInterestComponent.prototype.onExpirationDateChange = function (value) {
        this.entity.itemHierCalculateProductCostInterestEntity.expirationDate = value;
        this.entity.itemHierCalculateProductCostInterestEntity.expirationDateFormatted = value ? this.ConvertToStringDateFormatFullLength(value) : null;
    };
    SetupStmtItemHierCalcProductionCostInterestComponent.prototype.onIntStartDateClear = function () {
        this.entity.itemHierCalculateProductCostInterestEntity.intStartDate = this.entity.itemHierCalculateProductCostInterestEntity.intStartDateFormatted = null;
    };
    SetupStmtItemHierCalcProductionCostInterestComponent.prototype.onIntStartDateChange = function (value) {
        this.entity.itemHierCalculateProductCostInterestEntity.intStartDate = value;
        this.entity.itemHierCalculateProductCostInterestEntity.intStartDateFormatted = value ? this.ConvertToStringDateFormatFullLength(value) : null;
    };
    SetupStmtItemHierCalcProductionCostInterestComponent.prototype.onRecoupedDateClear = function () {
        this.entity.itemHierCalculateProductCostInterestEntity.recoupedDate = this.entity.itemHierCalculateProductCostInterestEntity.recoupedDateFormatted = null;
    };
    SetupStmtItemHierCalcProductionCostInterestComponent.prototype.onRecoupedDateChange = function (value) {
        this.entity.itemHierCalculateProductCostInterestEntity.recoupedDate = value;
        this.entity.itemHierCalculateProductCostInterestEntity.recoupedDateFormatted = value ? this.ConvertToStringDateFormatFullLength(value) : null;
    };
    SetupStmtItemHierCalcProductionCostInterestComponent.prototype.onReportFormatDataChange = function (value) {
        this.entity.itemHierCalculateProductCostInterestEntity.reportFormatCode = value;
        this.entity.itemHierCalculateProductCostInterestEntity.selectedReportFormat = this.getItemData(this.autoDataSource.ReportFormatData, value, null);
        if (this.entity.itemHierCalculateProductCostInterestEntity.selectedReportFormat == "Television - Direct Cost") {
            this.entity.itemHierCalculateProductCostInterestEntity.includeDirectCostIndicator = true;
            this.entity.itemHierCalculateProductCostInterestEntity.includeGrossPartIndicator = false;
            this.entity.itemHierCalculateProductCostInterestEntity.tvIndOfBoolType = true;
        }
        else if (this.entity.itemHierCalculateProductCostInterestEntity.selectedReportFormat == "Television - Cost Deficit") {
            this.entity.itemHierCalculateProductCostInterestEntity.includeDirectCostIndicator = true;
            this.entity.itemHierCalculateProductCostInterestEntity.includeGrossPartIndicator = true;
            this.entity.itemHierCalculateProductCostInterestEntity.tvIndOfBoolType = true;
        }
        else {
            this.entity.itemHierCalculateProductCostInterestEntity.includeDirectCostIndicator = false;
            this.entity.itemHierCalculateProductCostInterestEntity.includeGrossPartIndicator = false;
            this.entity.itemHierCalculateProductCostInterestEntity.tvIndOfBoolType = false;
        }
    };
    SetupStmtItemHierCalcProductionCostInterestComponent.prototype.onSourceChange = function (value) {
        this.entity.itemHierCalculateProductCostInterestEntity.indexRateSourceCode = value;
        this.entity.itemHierCalculateProductCostInterestEntity.selectedSourceData = this.getItemData(this.autoDataSource.SourceData, value, null);
    };
    SetupStmtItemHierCalcProductionCostInterestComponent.prototype.onOperator1Change = function (value) {
        this.entity.itemHierCalculateProductCostInterestEntity.marginOperator1 = value;
    };
    SetupStmtItemHierCalcProductionCostInterestComponent.prototype.onOperator2Change = function (value) {
        this.entity.itemHierCalculateProductCostInterestEntity.marginOperator2 = value;
    };
    SetupStmtItemHierCalcProductionCostInterestComponent.prototype.onMaxOperator1Change = function (value) {
        this.entity.itemHierCalculateProductCostInterestEntity.maxoperator1 = value;
    };
    SetupStmtItemHierCalcProductionCostInterestComponent.prototype.onMaxOperator2Change = function (value) {
        this.entity.itemHierCalculateProductCostInterestEntity.maxoperator2 = value;
    };
    SetupStmtItemHierCalcProductionCostInterestComponent.prototype.checkFormValid = function () {
        return ((this.entity.itemHierCalculateProductCostInterestEntity.selectedIndexData != "FLAT RATE" && !this.entity.itemHierCalculateProductCostInterestEntity.selectedFrequencyData) ||
            (this.entity.itemHierCalculateProductCostInterestEntity.selectedIndexData != "FLAT RATE" && !this.entity.itemHierCalculateProductCostInterestEntity.selectedSourceData) ||
            !this.entity.itemHierCalculateProductCostInterestEntity.selectedIndexData || !this.entity.itemHierCalculateProductCostInterestEntity.selectedReportFormat ||
            !this.entity.itemHierCalculateProductCostInterestEntity.itemCode || !this.entity.itemHierCalculateProductCostInterestEntity.stmtItemDescription || !this.entity.itemHierCalculateProductCostInterestEntity.effectiveDateFormatted
            || !this.entity.itemHierCalculateProductCostInterestEntity.directCost || !this.entity.itemHierCalculateProductCostInterestEntity.directCostAdministrativeFee || !this.entity.itemHierCalculateProductCostInterestEntity.directCostAdministrativeRate ||
            !this.entity.itemHierCalculateProductCostInterestEntity.grossPart || !this.entity.itemHierCalculateProductCostInterestEntity.grossPartAdministrativeFee || !this.entity.itemHierCalculateProductCostInterestEntity.grossPartAdministrativeRate ||
            !this.entity.itemHierCalculateProductCostInterestEntity.termDealCosts || !this.entity.itemHierCalculateProductCostInterestEntity.termDealAdministrativeFee || !this.entity.itemHierCalculateProductCostInterestEntity.termDealAdministrativeRate ||
            !this.entity.itemHierCalculateProductCostInterestEntity.overBudgetCostNoInt || !this.entity.itemHierCalculateProductCostInterestEntity.producerShare || !this.entity.itemHierCalculateProductCostInterestEntity.producerShareAdj);
    };
    SetupStmtItemHierCalcProductionCostInterestComponent.prototype.validateFields = function () {
        var _this = this;
        if (!this.IsAlphaNumeric(this.entity.itemHierCalculateProductCostInterestEntity.itemCode)) {
            this.showMessage('ItemCode accepts only Alpha Numeric').subscribe(function (result) {
                _this.setFocusAfterValidation("itemtxt", "HTML");
            });
            return false;
        }
        if (this.entity.itemHierCalculateProductCostInterestEntity.flatRate && !this.numberRangeValidation(this.entity.itemHierCalculateProductCostInterestEntity.flatRate, 0, 99.9999, "Flat Rate"))
            return false;
        if (!this.entity.itemHierCalculateProductCostInterestEntity.marginOperator1 && this.entity.itemHierCalculateProductCostInterestEntity.marginRate1) {
            this.showMessage("Margin Operator 1 has to be selected to enter Margin Rate1").subscribe(function (result) {
                _this.setFocusAfterValidation("marginOperator1");
            });
            return false;
        }
        if (this.entity.itemHierCalculateProductCostInterestEntity.marginOperator1 && (this.entity.itemHierCalculateProductCostInterestEntity.marginRate1 != 0 && !this.entity.itemHierCalculateProductCostInterestEntity.marginRate1)) {
            this.showMessage("Margin Rate1 has to be entered if Margin Operator1 is selected").subscribe(function (result) {
                _this.setFocusAfterValidation("marginRate1");
            });
            return false;
        }
        if (!this.entity.itemHierCalculateProductCostInterestEntity.marginOperator2 && this.entity.itemHierCalculateProductCostInterestEntity.marginRate2) {
            this.showMessage("Margin Operator 2 has to be selected to enter Margin Rate2").subscribe(function (result) {
                _this.setFocusAfterValidation("marginOperator2");
            });
            return false;
        }
        if (!this.entity.itemHierCalculateProductCostInterestEntity.maxoperator1 && this.entity.itemHierCalculateProductCostInterestEntity.maxRate1) {
            this.showMessage("Max Operator 1 has to be selected to enter Max Rate1").subscribe(function (result) {
                _this.setFocusAfterValidation("maxoperator1");
            });
            return false;
        }
        if (this.entity.itemHierCalculateProductCostInterestEntity.maxoperator1 && (this.entity.itemHierCalculateProductCostInterestEntity.maxRate1 != 0 && !this.entity.itemHierCalculateProductCostInterestEntity.maxRate1)) {
            this.showMessage("Max Rate1 has to be entered if Max Operator1 is selected").subscribe(function (result) {
                _this.setFocusAfterValidation("maxRate1");
            });
            return false;
        }
        if (!this.entity.itemHierCalculateProductCostInterestEntity.maxoperator2 && this.entity.itemHierCalculateProductCostInterestEntity.maxRate2) {
            this.showMessage("Max Operator 2 has to be selected to enter Max Rate2").subscribe(function (result) {
                _this.setFocusAfterValidation("maxoperator2");
            });
            return false;
        }
        if (this.entity.itemHierCalculateProductCostInterestEntity.minimumRate && !this.numberRangeValidation(this.entity.itemHierCalculateProductCostInterestEntity.minimumRate, 0, 99.9999, "Min Rate"))
            return false;
        if (this.entity.itemHierCalculateProductCostInterestEntity.maximumRate && !this.numberRangeValidation(this.entity.itemHierCalculateProductCostInterestEntity.maximumRate, 0, 99.9999, "Max Rate"))
            return false;
        if (this.entity.itemHierCalculateProductCostInterestEntity.maxRate1 && !this.numberRangeValidation(this.entity.itemHierCalculateProductCostInterestEntity.maxRate1, 0, 999.9999, "Max Rate1"))
            return false;
        if (this.entity.itemHierCalculateProductCostInterestEntity.maxRate2 && !this.numberRangeValidation(this.entity.itemHierCalculateProductCostInterestEntity.maxRate2, 0, 999.9999, "Max Rate2"))
            return false;
        if (this.entity.itemHierCalculateProductCostInterestEntity.applyRedDirectCost) {
            this.showMessage("Direct Cost Principle Options item is not valid").subscribe(function (result) {
                _this.setFocusAfterValidation("directCost", "HTML");
            });
            return false;
        }
        if (this.entity.itemHierCalculateProductCostInterestEntity.applyRedDirectCostAdmFee) {
            this.showMessage("Direct Cost Administrative Fees item is not valid").subscribe(function (result) {
                _this.setFocusAfterValidation("directCostAdministrativeFee", "HTML");
            });
            return false;
        }
        if (this.entity.itemHierCalculateProductCostInterestEntity.applyRedDirectCostAdmRate) {
            this.showMessage("Direct Cost Administrative Rates item is not valid").subscribe(function (result) {
                _this.setFocusAfterValidation("directCostAdministrativeRate", "HTML");
            });
            return false;
        }
        if (this.entity.itemHierCalculateProductCostInterestEntity.applyRedGrossPart) {
            this.showMessage("Gross Participations Principle Options item is not valid").subscribe(function (result) {
                _this.setFocusAfterValidation("grossPart", "HTML");
            });
            return false;
        }
        if (this.entity.itemHierCalculateProductCostInterestEntity.applyRedGrossPartAdmFee) {
            this.showMessage("Gross Participations Administrative Fees item is not valid").subscribe(function (result) {
                _this.setFocusAfterValidation("grossPartAdministrativeFee", "HTML");
            });
            return false;
        }
        if (this.entity.itemHierCalculateProductCostInterestEntity.applyRedGrossPartAdmRate) {
            this.showMessage("Gross Participations Administrative Rates item is not valid").subscribe(function (result) {
                _this.setFocusAfterValidation("grossPartAdministrativeRate", "HTML");
            });
            return false;
        }
        if (this.entity.itemHierCalculateProductCostInterestEntity.applyRedTermDealCosts) {
            this.showMessage("Term Deal Costs Principle Options item is not valid").subscribe(function (result) {
                _this.setFocusAfterValidation("termDealCosts", "HTML");
            });
            return false;
        }
        if (this.entity.itemHierCalculateProductCostInterestEntity.applyRedTermDealAdmFee) {
            this.showMessage("Term Deal Costs Administrative Fees item is not valid").subscribe(function (result) {
                _this.setFocusAfterValidation("termDealAdministrativeFee", "HTML");
            });
            return false;
        }
        if (this.entity.itemHierCalculateProductCostInterestEntity.applyRedTermDealAdmRate) {
            this.showMessage("Term Deal Costs Administrative Rates item is not valid").subscribe(function (result) {
                _this.setFocusAfterValidation("termDealAdministrativeRate", "HTML");
            });
            return false;
        }
        if (this.entity.itemHierCalculateProductCostInterestEntity.applyRedOverBudgetCostNoInt) {
            this.showMessage("Over Budget item is not valid").subscribe(function (result) {
                _this.setFocusAfterValidation("overBudget", "HTML");
            });
            return false;
        }
        if (this.entity.itemHierCalculateProductCostInterestEntity.applyRedProducerShare) {
            this.showMessage("Producer Share item is not valid").subscribe(function (result) {
                _this.setFocusAfterValidation("producerShare", "HTML");
            });
            return false;
        }
        if (this.entity.itemHierCalculateProductCostInterestEntity.applyRedProducerShareAdj) {
            this.showMessage("Producer Share Adjustment item is not valid").subscribe(function (result) {
                _this.setFocusAfterValidation("producerShareAdj", "HTML");
            });
            return false;
        }
        if (this.entity.itemHierCalculateProductCostInterestEntity.effectiveDateFormatted && !this.isValidDateRange("Effective Date", this.entity.itemHierCalculateProductCostInterestEntity.effectiveDate))
            return false;
        if (this.entity.itemHierCalculateProductCostInterestEntity.expirationDateFormatted && !this.isValidDateRange("Expiration Date", this.entity.itemHierCalculateProductCostInterestEntity.expirationDate))
            return false;
        if (this.entity.itemHierCalculateProductCostInterestEntity.recoupedDateFormatted && !this.isValidDateRange("Recouped Date", this.entity.itemHierCalculateProductCostInterestEntity.recoupedDate))
            return false;
        if (this.entity.itemHierCalculateProductCostInterestEntity.intStartDateFormatted && !this.isValidDateRange("Int Start Date", this.entity.itemHierCalculateProductCostInterestEntity.intStartDate))
            return false;
        if (!this.validateDate(this.entity.itemHierCalculateProductCostInterestEntity.expirationDateFormatted)) {
            if (this.entity.itemHierCalculateProductCostInterestEntity.expirationDateFormatted == __WEBPACK_IMPORTED_MODULE_5__common_constants__["i" /* Formats */].DatePlaceHolder)
                this.entity.itemHierCalculateProductCostInterestEntity.expirationDateFormatted = null;
            else {
                this.showMessage("Invalid Expiration Date ").subscribe(function (result) {
                    _this.setFocusAfterValidation("expirationDate");
                });
                return false;
            }
        }
        if (!this.validateDate(this.entity.itemHierCalculateProductCostInterestEntity.intStartDateFormatted)) {
            if (this.entity.itemHierCalculateProductCostInterestEntity.intStartDateFormatted == __WEBPACK_IMPORTED_MODULE_5__common_constants__["i" /* Formats */].DatePlaceHolder)
                this.entity.itemHierCalculateProductCostInterestEntity.intStartDateFormatted = null;
            else {
                this.showMessage("Invalid Int. Start Date ").subscribe(function (result) {
                    _this.setFocusAfterValidation("intStartDate");
                });
                return false;
            }
        }
        if (!this.validateDate(this.entity.itemHierCalculateProductCostInterestEntity.recoupedDateFormatted)) {
            if (this.entity.itemHierCalculateProductCostInterestEntity.recoupedDateFormatted == __WEBPACK_IMPORTED_MODULE_5__common_constants__["i" /* Formats */].DatePlaceHolder)
                this.entity.itemHierCalculateProductCostInterestEntity.recoupedDateFormatted = null;
            else {
                this.showMessage("Invalid Recouped Date ").subscribe(function (result) {
                    _this.setFocusAfterValidation("recoupedDate");
                });
                return false;
            }
        }
        if (this.entity.itemHierCalculateProductCostInterestEntity.effectiveDate != null && this.entity.itemHierCalculateProductCostInterestEntity.expirationDate != null && this.entity.itemHierCalculateProductCostInterestEntity.expirationDate < this.entity.itemHierCalculateProductCostInterestEntity.effectiveDate) {
            this.showMessage("Expiration Date should be greater than or equal to Effective Date").subscribe(function (result) {
                _this.setFocusAfterValidation("expirationDate");
            });
            return false;
        }
        return true;
    };
    SetupStmtItemHierCalcProductionCostInterestComponent.prototype.onClickSave = function () {
        if (this.validateFields())
            this.onSaveUpdateInterest();
        else
            return false;
    };
    SetupStmtItemHierCalcProductionCostInterestComponent.prototype.onSaveUpdateInterest = function () {
        var _this = this;
        this.isLoading = true;
        this.service.InsertUpdateData(this.entity, this.controllerName).subscribe(function (result) {
            _this.message = result.json();
            if (_this.message.status) {
                _this.message.itemCode = _this.entity.itemHierCalculateProductCostInterestEntity.itemCode;
                _this.onSaveSuccess.emit(_this.message);
            }
            else {
                _this.showMessage(_this.message.lastUserMessage, __WEBPACK_IMPORTED_MODULE_5__common_constants__["a" /* UserMessages */].showMessageTitle, _this.message.userMessages);
                _this.disableSaveButton = false;
            }
            _this.isLoading = false;
        }, function (error) { this.isLoading = false; });
    };
    SetupStmtItemHierCalcProductionCostInterestComponent.prototype.openFlyoffSearch = function (mode) {
        this.flyOffMode = mode;
    };
    SetupStmtItemHierCalcProductionCostInterestComponent.prototype.closeSearch = function () {
        this.flyOffMode = "";
        this.tempFlyoffRow = null;
    };
    SetupStmtItemHierCalcProductionCostInterestComponent.prototype.onClickFlyoff = function (e) {
        this.tempFlyoffRow = e;
    };
    SetupStmtItemHierCalcProductionCostInterestComponent.prototype.ondblClickflyoff = function (e) {
        switch (this.flyOffMode) {
            case "directCost":
                this.entity.itemHierCalculateProductCostInterestEntity.directCost = e.dataItem.statementItemCode;
                this.entity.itemHierCalculateProductCostInterestEntity.applyRedDirectCost = false;
                break;
            case "directCostAdministrativeFee":
                this.entity.itemHierCalculateProductCostInterestEntity.directCostAdministrativeFee = e.dataItem.statementItemCode;
                this.entity.itemHierCalculateProductCostInterestEntity.applyRedDirectCostAdmFee = false;
                break;
            case "directCostAdministrativeRate":
                this.entity.itemHierCalculateProductCostInterestEntity.directCostAdministrativeRate = e.dataItem.statementItemCode;
                this.entity.itemHierCalculateProductCostInterestEntity.applyRedDirectCostAdmRate = false;
                break;
            case "grossPart":
                this.entity.itemHierCalculateProductCostInterestEntity.grossPart = e.dataItem.statementItemCode;
                this.entity.itemHierCalculateProductCostInterestEntity.applyRedGrossPart = false;
                break;
            case "grossPartAdministrativeFee":
                this.entity.itemHierCalculateProductCostInterestEntity.grossPartAdministrativeFee = e.dataItem.statementItemCode;
                this.entity.itemHierCalculateProductCostInterestEntity.applyRedGrossPartAdmFee = false;
                break;
            case "grossPartAdministrativeRate":
                this.entity.itemHierCalculateProductCostInterestEntity.grossPartAdministrativeRate = e.dataItem.statementItemCode;
                this.entity.itemHierCalculateProductCostInterestEntity.applyRedGrossPartAdmRate = false;
                break;
            case "termDealCosts":
                this.entity.itemHierCalculateProductCostInterestEntity.termDealCosts = e.dataItem.statementItemCode;
                this.entity.itemHierCalculateProductCostInterestEntity.applyRedTermDealCosts = false;
                break;
            case "termDealAdministrativeFee":
                this.entity.itemHierCalculateProductCostInterestEntity.termDealAdministrativeFee = e.dataItem.statementItemCode;
                this.entity.itemHierCalculateProductCostInterestEntity.applyRedTermDealAdmFee = false;
                break;
            case "termDealAdministrativeRate":
                this.entity.itemHierCalculateProductCostInterestEntity.termDealAdministrativeRate = e.dataItem.statementItemCode;
                this.entity.itemHierCalculateProductCostInterestEntity.applyRedTermDealAdmRate = false;
                break;
            case "overBudgetCostNoInt":
                this.entity.itemHierCalculateProductCostInterestEntity.overBudgetCostNoInt = e.dataItem.statementItemCode;
                this.entity.itemHierCalculateProductCostInterestEntity.applyRedOverBudgetCostNoInt = false;
                break;
            case "producerShare":
                this.entity.itemHierCalculateProductCostInterestEntity.producerShare = e.dataItem.statementItemCode;
                this.entity.itemHierCalculateProductCostInterestEntity.applyRedProducerShare = false;
                break;
            case "producerShareAdj":
                this.entity.itemHierCalculateProductCostInterestEntity.producerShareAdj = e.dataItem.statementItemCode;
                this.entity.itemHierCalculateProductCostInterestEntity.applyRedProducerShareAdj = false;
                break;
            default: break;
        }
        this.getInputfocusElem();
        this.closeSearch();
    };
    SetupStmtItemHierCalcProductionCostInterestComponent.prototype.postClearFlyOffSearch = function (source) {
        switch (source) {
            case "directCost":
                this.entity.itemHierCalculateProductCostInterestEntity.directCost = null;
                this.entity.itemHierCalculateProductCostInterestEntity.applyRedDirectCost = false;
                break;
            case "directCostAdministrativeFee":
                this.entity.itemHierCalculateProductCostInterestEntity.directCostAdministrativeFee = null;
                this.entity.itemHierCalculateProductCostInterestEntity.applyRedDirectCostAdmFee = false;
                break;
            case "directCostAdministrativeRate":
                this.entity.itemHierCalculateProductCostInterestEntity.directCostAdministrativeRate = null;
                this.entity.itemHierCalculateProductCostInterestEntity.applyRedDirectCostAdmRate = false;
                break;
            case "grossPart":
                this.entity.itemHierCalculateProductCostInterestEntity.grossPart = null;
                this.entity.itemHierCalculateProductCostInterestEntity.applyRedGrossPart = false;
                break;
            case "grossPartAdministrativeFee":
                this.entity.itemHierCalculateProductCostInterestEntity.grossPartAdministrativeFee = null;
                this.entity.itemHierCalculateProductCostInterestEntity.applyRedGrossPartAdmFee = false;
                break;
            case "grossPartAdministrativeRate":
                this.entity.itemHierCalculateProductCostInterestEntity.grossPartAdministrativeRate = null;
                this.entity.itemHierCalculateProductCostInterestEntity.applyRedGrossPartAdmRate = false;
                break;
            case "termDealCosts":
                this.entity.itemHierCalculateProductCostInterestEntity.termDealCosts = null;
                this.entity.itemHierCalculateProductCostInterestEntity.applyRedTermDealCosts = false;
                break;
            case "termDealAdministrativeFee":
                this.entity.itemHierCalculateProductCostInterestEntity.termDealAdministrativeFee = null;
                this.entity.itemHierCalculateProductCostInterestEntity.applyRedTermDealAdmFee = false;
                break;
            case "termDealAdministrativeRate":
                this.entity.itemHierCalculateProductCostInterestEntity.termDealAdministrativeRate = null;
                this.entity.itemHierCalculateProductCostInterestEntity.applyRedTermDealAdmRate = false;
                break;
            case "overBudgetCostNoInt":
                this.entity.itemHierCalculateProductCostInterestEntity.overBudgetCostNoInt = null;
                this.entity.itemHierCalculateProductCostInterestEntity.applyRedOverBudgetCostNoInt = false;
                break;
            case "producerShare":
                this.entity.itemHierCalculateProductCostInterestEntity.producerShare = null;
                this.entity.itemHierCalculateProductCostInterestEntity.applyRedProducerShare = false;
                break;
            case "producerShareAdj":
                this.entity.itemHierCalculateProductCostInterestEntity.producerShareAdj = null;
                this.entity.itemHierCalculateProductCostInterestEntity.applyRedProducerShareAdj = false;
                break;
            default: break;
        }
    };
    SetupStmtItemHierCalcProductionCostInterestComponent.prototype.onClickFlyoffOk = function () {
        if (!this.tempFlyoffRow) {
            this.showMessage(__WEBPACK_IMPORTED_MODULE_5__common_constants__["a" /* UserMessages */].okselectRecord);
            return;
        }
        this.ondblClickflyoff(this.tempFlyoffRow);
    };
    SetupStmtItemHierCalcProductionCostInterestComponent.prototype.closeChild = function () {
        this.onclickCancel.emit();
    };
    SetupStmtItemHierCalcProductionCostInterestComponent.prototype.onClickDelete = function () {
        var _this = this;
        if (this.mode == "Delete") {
            this.showConfirmation('Do you want to delete the selected Calculate Production Cost Interest?').subscribe(function (result) {
                _this.confirmResult = result;
                if (_this.confirmResult.value) {
                    _this.isLoading = true;
                    _this.service.SearchDataForDetail({ statementId: _this.entity.statementId, nodeType: "ItemDeletion", itemCode: _this.itemCode, Indicator: 1 }, _this.controllerName).subscribe(function (result) {
                        if (!result.json().message.status) {
                            _this.showDependency = true;
                            _this.isLoading = false;
                        }
                        else
                            _this.service.DeleteByEntity(_this.entity, _this.controllerName).subscribe(function (result) {
                                _this.onDeleteSuccess.emit(result.json());
                                _this.isLoading = false;
                            }, function (error) { this.isLoading = false; });
                    }, function (error) { this.isLoading = false; });
                }
            });
        }
        else
            this.closeChild();
    };
    SetupStmtItemHierCalcProductionCostInterestComponent.prototype.onClickClose = function () {
        this.showDependency = false;
    };
    return SetupStmtItemHierCalcProductionCostInterestComponent;
}(__WEBPACK_IMPORTED_MODULE_1__common_base_component__["a" /* BaseComponent */]));
__decorate([
    __webpack_require__.i(__WEBPACK_IMPORTED_MODULE_0__angular_component__["n" /* Input */])('mode'),
    __metadata("design:type", Object)
], SetupStmtItemHierCalcProductionCostInterestComponent.prototype, "mode", void 0);
__decorate([
    __webpack_require__.i(__WEBPACK_IMPORTED_MODULE_0__angular_component__["n" /* Input */])('versionId'),
    __metadata("design:type", Object)
], SetupStmtItemHierCalcProductionCostInterestComponent.prototype, "versionId", void 0);
__decorate([
    __webpack_require__.i(__WEBPACK_IMPORTED_MODULE_0__angular_component__["n" /* Input */])('header'),
    __metadata("design:type", Object)
], SetupStmtItemHierCalcProductionCostInterestComponent.prototype, "header", void 0);
__decorate([
    __webpack_require__.i(__WEBPACK_IMPORTED_MODULE_0__angular_component__["n" /* Input */])('itemCode'),
    __metadata("design:type", Object)
], SetupStmtItemHierCalcProductionCostInterestComponent.prototype, "itemCode", void 0);
__decorate([
    __webpack_require__.i(__WEBPACK_IMPORTED_MODULE_0__angular_component__["n" /* Input */])('kpScrollHeight'),
    __metadata("design:type", Object)
], SetupStmtItemHierCalcProductionCostInterestComponent.prototype, "kpScrollHeight", void 0);
__decorate([
    __webpack_require__.i(__WEBPACK_IMPORTED_MODULE_0__angular_component__["k" /* Output */])('onSaveSuccess'),
    __metadata("design:type", Object)
], SetupStmtItemHierCalcProductionCostInterestComponent.prototype, "onSaveSuccess", void 0);
__decorate([
    __webpack_require__.i(__WEBPACK_IMPORTED_MODULE_0__angular_component__["k" /* Output */])('onDeleteSuccess'),
    __metadata("design:type", Object)
], SetupStmtItemHierCalcProductionCostInterestComponent.prototype, "onDeleteSuccess", void 0);
__decorate([
    __webpack_require__.i(__WEBPACK_IMPORTED_MODULE_0__angular_component__["k" /* Output */])('onclickCancel'),
    __metadata("design:type", Object)
], SetupStmtItemHierCalcProductionCostInterestComponent.prototype, "onclickCancel", void 0);
SetupStmtItemHierCalcProductionCostInterestComponent = __decorate([
    __webpack_require__.i(__WEBPACK_IMPORTED_MODULE_0__angular_component__["g" /* Component */])({
        selector: 'setupstmtItemHier-calcproductioncostinterest',
        template: __webpack_require__(2145),
        host: { '(window:resize)': 'onWindowResize($event)' }
    }),
    __metadata("design:paramtypes", [typeof (_a = typeof __WEBPACK_IMPORTED_MODULE_0__angular_component__["h" /* Router */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_0__angular_component__["h" /* Router */]) === "function" && _a || Object, typeof (_b = typeof __WEBPACK_IMPORTED_MODULE_2__providers_providers_component__["a" /* AuthenticationService */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_2__providers_providers_component__["a" /* AuthenticationService */]) === "function" && _b || Object, typeof (_c = typeof __WEBPACK_IMPORTED_MODULE_3__kendo_component__["i" /* DialogService */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_3__kendo_component__["i" /* DialogService */]) === "function" && _c || Object, typeof (_d = typeof __WEBPACK_IMPORTED_MODULE_4_ng2_toastr_ng2_toastr__["ToastsManager"] !== "undefined" && __WEBPACK_IMPORTED_MODULE_4_ng2_toastr_ng2_toastr__["ToastsManager"]) === "function" && _d || Object, typeof (_e = typeof __WEBPACK_IMPORTED_MODULE_0__angular_component__["i" /* ViewContainerRef */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_0__angular_component__["i" /* ViewContainerRef */]) === "function" && _e || Object, typeof (_f = typeof __WEBPACK_IMPORTED_MODULE_4_ng2_toastr_ng2_toastr__["ToastOptions"] !== "undefined" && __WEBPACK_IMPORTED_MODULE_4_ng2_toastr_ng2_toastr__["ToastOptions"]) === "function" && _f || Object, typeof (_g = typeof __WEBPACK_IMPORTED_MODULE_2__providers_providers_component__["b" /* ParisDBService */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_2__providers_providers_component__["b" /* ParisDBService */]) === "function" && _g || Object, typeof (_h = typeof __WEBPACK_IMPORTED_MODULE_2__providers_providers_component__["c" /* AutocompleteService */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_2__providers_providers_component__["c" /* AutocompleteService */]) === "function" && _h || Object])
], SetupStmtItemHierCalcProductionCostInterestComponent);

var Entity = (function () {
    function Entity() {
        this.itemHierCalculateProductCostInterestEntity = new ItemHierCalculateProductCostInterestEntity();
    }
    return Entity;
}());
var ItemHierCalculateProductCostInterestEntity = (function () {
    function ItemHierCalculateProductCostInterestEntity() {
        this.totalOnlyIndicator = true;
    }
    return ItemHierCalculateProductCostInterestEntity;
}());
var AutoDataSource = (function () {
    function AutoDataSource() {
    }
    return AutoDataSource;
}());
var _a, _b, _c, _d, _e, _f, _g, _h;


/***/ }),

/***/ 1950:
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "a", function() { return SetupStmtItemHierCalculateResidualsComponent; });
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_0__angular_component__ = __webpack_require__(46);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_1__common_base_component__ = __webpack_require__(17);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_2__providers_providers_component__ = __webpack_require__(9);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_3__kendo_component__ = __webpack_require__(69);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_4_ng2_toastr_ng2_toastr__ = __webpack_require__(12);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_4_ng2_toastr_ng2_toastr___default = __webpack_require__.n(__WEBPACK_IMPORTED_MODULE_4_ng2_toastr_ng2_toastr__);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_5__common_constants__ = __webpack_require__(14);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_6_rxjs_observable_forkJoin__ = __webpack_require__(97);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_6_rxjs_observable_forkJoin___default = __webpack_require__.n(__WEBPACK_IMPORTED_MODULE_6_rxjs_observable_forkJoin__);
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







var SetupStmtItemHierCalculateResidualsComponent = (function (_super) {
    __extends(SetupStmtItemHierCalculateResidualsComponent, _super);
    function SetupStmtItemHierCalculateResidualsComponent(router, aservice, _message, toastr, vcr, toastrOptions, service, autoservice) {
        var _this = _super.call(this, router, aservice, _message, toastr, vcr, toastrOptions, service) || this;
        _this.router = router;
        _this.aservice = aservice;
        _this._message = _message;
        _this.toastr = toastr;
        _this.vcr = vcr;
        _this.toastrOptions = toastrOptions;
        _this.service = service;
        _this.autoservice = autoservice;
        _this.onSaveSuccess = new __WEBPACK_IMPORTED_MODULE_0__angular_component__["j" /* EventEmitter */]();
        _this.onDeleteSuccess = new __WEBPACK_IMPORTED_MODULE_0__angular_component__["j" /* EventEmitter */]();
        _this.onclickCancel = new __WEBPACK_IMPORTED_MODULE_0__angular_component__["j" /* EventEmitter */]();
        _this.entity = new Entity();
        _this.autoDataSource = new AutoDataSource();
        _this.controllerName = 'SetupStmtItemHierarchy';
        return _this;
    }
    SetupStmtItemHierCalculateResidualsComponent.prototype.ngOnInit = function () {
        this.setEntity();
        this.fillAutocomplete();
    };
    SetupStmtItemHierCalculateResidualsComponent.prototype.fillAutocomplete = function () {
        var _this = this;
        this.autoDataSource = new AutoDataSource();
        this.isLoading = true;
        __webpack_require__.i(__WEBPACK_IMPORTED_MODULE_6_rxjs_observable_forkJoin__["forkJoin"])([this.autoservice.GetListItemData({ ItemData: 'RES_TYPE', itemValue: '1' }, __WEBPACK_IMPORTED_MODULE_5__common_constants__["h" /* ApiActionName */].GetSystemCodeListCommonCode),
            this.autoservice.GetListItemData({}, __WEBPACK_IMPORTED_MODULE_5__common_constants__["h" /* ApiActionName */].GetGLLocationList),
            this.autoservice.GetListItemData({ ItemValue: this.entity.statementId }, __WEBPACK_IMPORTED_MODULE_5__common_constants__["h" /* ApiActionName */].GetScheduleAList),
            this.autoservice.GetListItemData({}, __WEBPACK_IMPORTED_MODULE_5__common_constants__["h" /* ApiActionName */].GetGuildList)
        ]).subscribe(function (results) {
            _this.autoDataSource.SystemCodeData = results[0].json();
            _this.autoDataSource.DbLocData = results[1].json();
            _this.autoDataSource.SchedATypeData = results[2].json();
            _this.autoDataSource.GuildData = results[3].json();
            if (_this.mode != "Add") {
                _this.getSelectedRecord();
            }
            _this.isLoading = false;
        }, function (errData) { _this.isLoading = false; });
    };
    SetupStmtItemHierCalculateResidualsComponent.prototype.setEntity = function () {
        var selectedNode = localStorage.getItem("selectedSetupStmtItemHierarchy") ? JSON.parse(localStorage.getItem("selectedSetupStmtItemHierarchy")) : null;
        var selectedSetupStmtNode = localStorage.getItem("selectedSetupStmtNode") ? JSON.parse(localStorage.getItem("selectedSetupStmtNode")) : null;
        var selectedContractGroup = localStorage.getItem("selectedContractGroup") ? JSON.parse(localStorage.getItem("selectedContractGroup")) : null;
        this.entity.contractId = selectedContractGroup.contractId;
        this.entity.statementId = selectedSetupStmtNode.rootId;
        this.entity.nodeType = selectedNode.nodeType;
        this.entity.nodeId = selectedNode.nodeId;
        this.entity.nodeId1 = selectedNode.nodeId1;
        this.entity.nodeParentId1 = selectedNode.nodeParentId1;
        this.entity.versionId = this.versionId;
        this.entity.flag = this.mode == "Add" ? this.ActionFlags.Add : this.ActionFlags.Update;
        this.entity.itemHierCalculateResidualsEntity.effectiveDateFormatted = selectedContractGroup.effectiveDate;
        this.entity.itemHierCalculateResidualsEntity.effectiveDate = this.ConvertToDateFormat(this.entity.itemHierCalculateResidualsEntity.effectiveDateFormatted);
    };
    SetupStmtItemHierCalculateResidualsComponent.prototype.getSelectedRecord = function () {
        var _this = this;
        this.isLoading = true;
        this.service.SearchDataForDetail({ versionId: this.versionId, nodeType: this.entity.nodeType }, this.controllerName).subscribe(function (result) {
            if (result.json().message.status)
                _this.setLocalvariables(result.json().entity);
            else
                _this.showMessage(result.json().message.lastUserMessage, __WEBPACK_IMPORTED_MODULE_5__common_constants__["a" /* UserMessages */].showMessageTitle, result.json().message.userMessages);
            _this.isLoading = false;
        }, function (error) { this.isLoading = false; });
    };
    SetupStmtItemHierCalculateResidualsComponent.prototype.setLocalvariables = function (resultEntity) {
        this.entity.itemHierCalculateResidualsEntity = resultEntity.itemHierCalculateResidualsEntity;
        this.entity.itemHierCalculateResidualsEntity.effectiveDate = this.ConvertToDateFormat(resultEntity.itemHierCalculateResidualsEntity.effectiveDateFormatted);
        this.entity.itemHierCalculateResidualsEntity.expirationDate = this.ConvertToDateFormat(resultEntity.itemHierCalculateResidualsEntity.expirationDateFormatted);
        this.entity.itemHierCalculateResidualsEntity.selectedSchedA = this.getItemData(this.autoDataSource.SchedATypeData, this.entity.itemHierCalculateResidualsEntity.reportAsSchAColumn, null);
        this.entity.itemHierCalculateResidualsEntity.selectedDbLoc = this.getItemData(this.autoDataSource.DbLocData, this.entity.itemHierCalculateResidualsEntity.dbLocationCode, null);
        this.entity.itemHierCalculateResidualsEntity.selectedSystemCode = this.getItemData(this.autoDataSource.SystemCodeData, this.entity.itemHierCalculateResidualsEntity.residualsAmountTypeCode, null);
        this.entity.itemHierCalculateResidualsEntity.selectedGuild = this.getItemData(this.autoDataSource.GuildData, this.entity.itemHierCalculateResidualsEntity.residualsGuildStkRoleId, null);
        this.getInputfocusElem();
    };
    SetupStmtItemHierCalculateResidualsComponent.prototype.onEffectiveDateClear = function () {
        this.entity.itemHierCalculateResidualsEntity.effectiveDateFormatted = this.entity.itemHierCalculateResidualsEntity.effectiveDate = null;
    };
    SetupStmtItemHierCalculateResidualsComponent.prototype.onEffectiveDateChange = function (value) {
        this.entity.itemHierCalculateResidualsEntity.effectiveDate = value;
        this.entity.itemHierCalculateResidualsEntity.effectiveDateFormatted = value ? this.ConvertToStringDateFormatFullLength(value) : null;
    };
    SetupStmtItemHierCalculateResidualsComponent.prototype.onExpirationDateClear = function () {
        this.entity.itemHierCalculateResidualsEntity.expirationDate = this.entity.itemHierCalculateResidualsEntity.expirationDateFormatted = null;
    };
    SetupStmtItemHierCalculateResidualsComponent.prototype.onExpirationDateChange = function (value) {
        this.entity.itemHierCalculateResidualsEntity.expirationDate = value;
        this.entity.itemHierCalculateResidualsEntity.expirationDateFormatted = value ? this.ConvertToStringDateFormatFullLength(value) : null;
    };
    SetupStmtItemHierCalculateResidualsComponent.prototype.onSchedAtypeDataChange = function (value) {
        this.entity.itemHierCalculateResidualsEntity.reportAsSchAColumn = value;
        this.entity.itemHierCalculateResidualsEntity.selectedSchedA = this.getItemData(this.autoDataSource.SchedATypeData, value, null);
    };
    SetupStmtItemHierCalculateResidualsComponent.prototype.onDbLocDataChange = function (value) {
        this.entity.itemHierCalculateResidualsEntity.dbLocationCode = value;
        this.entity.itemHierCalculateResidualsEntity.selectedDbLoc = this.getItemData(this.autoDataSource.DbLocData, value, null);
    };
    SetupStmtItemHierCalculateResidualsComponent.prototype.onSystemCodeDataChange = function (value) {
        this.entity.itemHierCalculateResidualsEntity.residualsAmountTypeCode = value;
        this.entity.itemHierCalculateResidualsEntity.selectedSystemCode = this.getItemData(this.autoDataSource.SystemCodeData, value, null);
    };
    SetupStmtItemHierCalculateResidualsComponent.prototype.onGuildDataChange = function (value) {
        this.entity.itemHierCalculateResidualsEntity.residualsGuildStkRoleId = value;
        this.entity.itemHierCalculateResidualsEntity.selectedGuild = this.getItemData(this.autoDataSource.GuildData, value, null);
    };
    SetupStmtItemHierCalculateResidualsComponent.prototype.onClickClear = function () {
        this.entity.itemHierCalculateResidualsEntity.stmtItemCode = null;
        this.entity.itemHierCalculateResidualsEntity.effectiveDateFormatted = this.entity.itemHierCalculateResidualsEntity.effectiveDateFormatted = null;
        this.onGuildDataChange(null);
        this.onSystemCodeDataChange(null);
        this.entity.itemHierCalculateResidualsEntity.residualsPaidIndicator = false;
    };
    SetupStmtItemHierCalculateResidualsComponent.prototype.onClickSave = function () {
        var _this = this;
        if (!this.IsAlphaNumeric(this.entity.itemHierCalculateResidualsEntity.stmtItemCode)) {
            this.showMessage('ItemCode accepts only Alpha Numeric').subscribe(function (result) {
                _this.setFocusAfterValidation("itemCode", "HTML");
            });
            return;
        }
        if (this.entity.itemHierCalculateResidualsEntity.effectiveDateFormatted && !this.isValidDateRange("Effective Date", this.entity.itemHierCalculateResidualsEntity.effectiveDate))
            return;
        if (this.entity.itemHierCalculateResidualsEntity.expirationDateFormatted && !this.isValidDateRange("Expiration Date", this.entity.itemHierCalculateResidualsEntity.expirationDate))
            return;
        if (!this.validateDate(this.entity.itemHierCalculateResidualsEntity.expirationDateFormatted)) {
            if (this.entity.itemHierCalculateResidualsEntity.expirationDateFormatted == __WEBPACK_IMPORTED_MODULE_5__common_constants__["i" /* Formats */].DatePlaceHolder)
                this.entity.itemHierCalculateResidualsEntity.expirationDateFormatted = null;
            else {
                this.showMessage("Invalid Expiration Date ").subscribe(function (result) {
                    _this.setFocusAfterValidation("expirationDate");
                });
                return;
            }
        }
        if (this.entity.itemHierCalculateResidualsEntity.effectiveDate != null && this.entity.itemHierCalculateResidualsEntity.expirationDate != null && this.entity.itemHierCalculateResidualsEntity.expirationDate < this.entity.itemHierCalculateResidualsEntity.effectiveDate) {
            this.showMessage("Expiration Date should be greater than or equal to Effective Date").subscribe(function (result) {
                _this.setFocusAfterValidation("expirationDate");
            });
            return;
        }
        this.isLoading = true;
        this.service.InsertUpdateData(this.entity, this.controllerName).subscribe(function (result) {
            _this.message = result.json();
            if (_this.message.status) {
                _this.message.itemCode = _this.entity.itemHierCalculateResidualsEntity.stmtItemCode;
                _this.onSaveSuccess.emit(_this.message);
            }
            else {
                _this.showMessage(_this.message.lastUserMessage, __WEBPACK_IMPORTED_MODULE_5__common_constants__["a" /* UserMessages */].showMessageTitle, _this.message.userMessages);
                _this.disableSaveButton = false;
            }
            _this.isLoading = false;
        }, function (error) { this.isLoading = false; });
    };
    SetupStmtItemHierCalculateResidualsComponent.prototype.closeChild = function () {
        this.onclickCancel.emit();
    };
    SetupStmtItemHierCalculateResidualsComponent.prototype.onClickDelete = function () {
        var _this = this;
        if (this.mode == "Delete") {
            this.showConfirmation('Do you want to delete the selected Calculate Residual?').subscribe(function (result) {
                _this.confirmResult = result;
                if (_this.confirmResult.value) {
                    _this.isLoading = true;
                    _this.service.SearchDataForDetail({ statementId: _this.entity.statementId, nodeType: "ItemDeletion", itemCode: _this.itemCode, Indicator: 1 }, _this.controllerName).subscribe(function (result) {
                        if (!result.json().message.status) {
                            _this.showDependency = true;
                            _this.isLoading = false;
                        }
                        else
                            _this.service.DeleteByEntity(_this.entity, _this.controllerName).subscribe(function (result) {
                                _this.onDeleteSuccess.emit(result.json());
                                _this.isLoading = false;
                            }, function (error) { this.isLoading = false; });
                    }, function (error) { this.isLoading = false; });
                }
            });
        }
        else
            this.closeChild();
    };
    SetupStmtItemHierCalculateResidualsComponent.prototype.onClickClose = function () {
        this.showDependency = false;
    };
    return SetupStmtItemHierCalculateResidualsComponent;
}(__WEBPACK_IMPORTED_MODULE_1__common_base_component__["a" /* BaseComponent */]));
__decorate([
    __webpack_require__.i(__WEBPACK_IMPORTED_MODULE_0__angular_component__["n" /* Input */])('mode'),
    __metadata("design:type", Object)
], SetupStmtItemHierCalculateResidualsComponent.prototype, "mode", void 0);
__decorate([
    __webpack_require__.i(__WEBPACK_IMPORTED_MODULE_0__angular_component__["n" /* Input */])('versionId'),
    __metadata("design:type", Object)
], SetupStmtItemHierCalculateResidualsComponent.prototype, "versionId", void 0);
__decorate([
    __webpack_require__.i(__WEBPACK_IMPORTED_MODULE_0__angular_component__["n" /* Input */])('kpScrollHeight'),
    __metadata("design:type", Object)
], SetupStmtItemHierCalculateResidualsComponent.prototype, "kpScrollHeight", void 0);
__decorate([
    __webpack_require__.i(__WEBPACK_IMPORTED_MODULE_0__angular_component__["n" /* Input */])('header'),
    __metadata("design:type", Object)
], SetupStmtItemHierCalculateResidualsComponent.prototype, "header", void 0);
__decorate([
    __webpack_require__.i(__WEBPACK_IMPORTED_MODULE_0__angular_component__["n" /* Input */])('itemCode'),
    __metadata("design:type", Object)
], SetupStmtItemHierCalculateResidualsComponent.prototype, "itemCode", void 0);
__decorate([
    __webpack_require__.i(__WEBPACK_IMPORTED_MODULE_0__angular_component__["k" /* Output */])('onSaveSuccess'),
    __metadata("design:type", Object)
], SetupStmtItemHierCalculateResidualsComponent.prototype, "onSaveSuccess", void 0);
__decorate([
    __webpack_require__.i(__WEBPACK_IMPORTED_MODULE_0__angular_component__["k" /* Output */])('onDeleteSuccess'),
    __metadata("design:type", Object)
], SetupStmtItemHierCalculateResidualsComponent.prototype, "onDeleteSuccess", void 0);
__decorate([
    __webpack_require__.i(__WEBPACK_IMPORTED_MODULE_0__angular_component__["k" /* Output */])('onclickCancel'),
    __metadata("design:type", Object)
], SetupStmtItemHierCalculateResidualsComponent.prototype, "onclickCancel", void 0);
SetupStmtItemHierCalculateResidualsComponent = __decorate([
    __webpack_require__.i(__WEBPACK_IMPORTED_MODULE_0__angular_component__["g" /* Component */])({
        selector: 'setupstmtItemHier-calculateresiduals',
        template: __webpack_require__(2146),
        host: { '(window:resize)': 'onWindowResize($event)' }
    }),
    __metadata("design:paramtypes", [typeof (_a = typeof __WEBPACK_IMPORTED_MODULE_0__angular_component__["h" /* Router */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_0__angular_component__["h" /* Router */]) === "function" && _a || Object, typeof (_b = typeof __WEBPACK_IMPORTED_MODULE_2__providers_providers_component__["a" /* AuthenticationService */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_2__providers_providers_component__["a" /* AuthenticationService */]) === "function" && _b || Object, typeof (_c = typeof __WEBPACK_IMPORTED_MODULE_3__kendo_component__["i" /* DialogService */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_3__kendo_component__["i" /* DialogService */]) === "function" && _c || Object, typeof (_d = typeof __WEBPACK_IMPORTED_MODULE_4_ng2_toastr_ng2_toastr__["ToastsManager"] !== "undefined" && __WEBPACK_IMPORTED_MODULE_4_ng2_toastr_ng2_toastr__["ToastsManager"]) === "function" && _d || Object, typeof (_e = typeof __WEBPACK_IMPORTED_MODULE_0__angular_component__["i" /* ViewContainerRef */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_0__angular_component__["i" /* ViewContainerRef */]) === "function" && _e || Object, typeof (_f = typeof __WEBPACK_IMPORTED_MODULE_4_ng2_toastr_ng2_toastr__["ToastOptions"] !== "undefined" && __WEBPACK_IMPORTED_MODULE_4_ng2_toastr_ng2_toastr__["ToastOptions"]) === "function" && _f || Object, typeof (_g = typeof __WEBPACK_IMPORTED_MODULE_2__providers_providers_component__["b" /* ParisDBService */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_2__providers_providers_component__["b" /* ParisDBService */]) === "function" && _g || Object, typeof (_h = typeof __WEBPACK_IMPORTED_MODULE_2__providers_providers_component__["c" /* AutocompleteService */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_2__providers_providers_component__["c" /* AutocompleteService */]) === "function" && _h || Object])
], SetupStmtItemHierCalculateResidualsComponent);

var Entity = (function () {
    function Entity() {
        this.itemHierCalculateResidualsEntity = new ItemHierCalculateResidualsEntity();
    }
    return Entity;
}());
var ItemHierCalculateResidualsEntity = (function () {
    function ItemHierCalculateResidualsEntity() {
        this.residualsPaidIndicator = false;
        this.totalOnlyIndicator = false;
    }
    return ItemHierCalculateResidualsEntity;
}());
var AutoDataSource = (function () {
    function AutoDataSource() {
    }
    return AutoDataSource;
}());
var _a, _b, _c, _d, _e, _f, _g, _h;


/***/ }),

/***/ 1951:
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "a", function() { return SetupStmtItemHierCalculateTermsDealShareComponent; });
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_0__angular_component__ = __webpack_require__(46);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_1__common_base_component__ = __webpack_require__(17);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_2__providers_providers_component__ = __webpack_require__(9);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_3__kendo_component__ = __webpack_require__(69);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_4_ng2_toastr_ng2_toastr__ = __webpack_require__(12);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_4_ng2_toastr_ng2_toastr___default = __webpack_require__.n(__WEBPACK_IMPORTED_MODULE_4_ng2_toastr_ng2_toastr__);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_5__common_constants__ = __webpack_require__(14);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_6_rxjs_observable_forkJoin__ = __webpack_require__(97);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_6_rxjs_observable_forkJoin___default = __webpack_require__.n(__WEBPACK_IMPORTED_MODULE_6_rxjs_observable_forkJoin__);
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







var SetupStmtItemHierCalculateTermsDealShareComponent = (function (_super) {
    __extends(SetupStmtItemHierCalculateTermsDealShareComponent, _super);
    function SetupStmtItemHierCalculateTermsDealShareComponent(router, aservice, _message, toastr, vcr, toastrOptions, service, autoservice) {
        var _this = _super.call(this, router, aservice, _message, toastr, vcr, toastrOptions, service) || this;
        _this.router = router;
        _this.aservice = aservice;
        _this._message = _message;
        _this.toastr = toastr;
        _this.vcr = vcr;
        _this.toastrOptions = toastrOptions;
        _this.service = service;
        _this.autoservice = autoservice;
        _this.onSaveSuccess = new __WEBPACK_IMPORTED_MODULE_0__angular_component__["j" /* EventEmitter */]();
        _this.onDeleteSuccess = new __WEBPACK_IMPORTED_MODULE_0__angular_component__["j" /* EventEmitter */]();
        _this.onclickCancel = new __WEBPACK_IMPORTED_MODULE_0__angular_component__["j" /* EventEmitter */]();
        _this.GridModel = [{ title: 'Select', width: 100, filterable: true, },
            { title: 'Term Deal', width: 100, filterable: true, }];
        _this.entity = new Entity();
        _this.autoDataSource = new AutoDataSource();
        _this.controllerName = 'SetupStmtItemHierarchy';
        return _this;
    }
    SetupStmtItemHierCalculateTermsDealShareComponent.prototype.ngOnInit = function () {
        this.setEntity();
        this.fillAutocomplete();
    };
    SetupStmtItemHierCalculateTermsDealShareComponent.prototype.fillAutocomplete = function () {
        var _this = this;
        this.autoDataSource = new AutoDataSource();
        this.isLoading = true;
        __webpack_require__.i(__WEBPACK_IMPORTED_MODULE_6_rxjs_observable_forkJoin__["forkJoin"])([this.autoservice.GetListItemData({}, __WEBPACK_IMPORTED_MODULE_5__common_constants__["h" /* ApiActionName */].GetGLLocationList),
            this.autoservice.GetListItemData({ ItemValue: this.entity.statementId }, __WEBPACK_IMPORTED_MODULE_5__common_constants__["h" /* ApiActionName */].GetScheduleAList)]).subscribe(function (results) {
            _this.autoDataSource.DbLocData = results[0].json();
            _this.autoDataSource.SchedATypeData = results[1].json();
            if (_this.mode != "Add") {
                _this.getSelectedRecord();
            }
            _this.isLoading = false;
        }, function (errData) { _this.isLoading = false; });
    };
    SetupStmtItemHierCalculateTermsDealShareComponent.prototype.setEntity = function () {
        var selectedNode = localStorage.getItem("selectedSetupStmtItemHierarchy") ? JSON.parse(localStorage.getItem("selectedSetupStmtItemHierarchy")) : null;
        var selectedSetupStmtNode = localStorage.getItem("selectedSetupStmtNode") ? JSON.parse(localStorage.getItem("selectedSetupStmtNode")) : null;
        var selectedContractGroup = localStorage.getItem("selectedContractGroup") ? JSON.parse(localStorage.getItem("selectedContractGroup")) : null;
        this.entity.contractId = selectedContractGroup.contractId;
        this.entity.statementId = selectedSetupStmtNode.rootId;
        this.entity.nodeType = selectedNode.nodeType;
        this.entity.nodeId = selectedNode.nodeId;
        this.entity.nodeId1 = selectedNode.nodeId1;
        this.entity.nodeParentId1 = selectedNode.nodeParentId1;
        this.entity.versionId = this.versionId;
        this.entity.flag = this.mode == "Add" ? this.ActionFlags.Add : this.ActionFlags.Update;
        this.entity.itemHierCalculateTermDealShareEntity.effectiveDateFormatted = selectedContractGroup.effectiveDate;
        this.entity.itemHierCalculateTermDealShareEntity.effectiveDate = this.ConvertToDateFormat(this.entity.itemHierCalculateTermDealShareEntity.effectiveDateFormatted);
    };
    SetupStmtItemHierCalculateTermsDealShareComponent.prototype.getSelectedRecord = function () {
        var _this = this;
        this.isLoading = true;
        this.service.SearchDataForDetail({ versionId: this.versionId, statementId: this.entity.statementId, nodeType: this.entity.nodeType }, this.controllerName).subscribe(function (result) {
            if (result.json().message.status)
                _this.setLocalvariables(result.json().entity);
            else
                _this.showMessage(result.json().message.lastUserMessage, __WEBPACK_IMPORTED_MODULE_5__common_constants__["a" /* UserMessages */].showMessageTitle, result.json().message.userMessages);
            _this.isLoading = false;
        }, function (error) { this.isLoading = false; });
    };
    SetupStmtItemHierCalculateTermsDealShareComponent.prototype.setLocalvariables = function (resultEntity) {
        this.entity.itemHierCalculateTermDealShareEntity = resultEntity.itemHierCalculateTermDealShareEntity;
        this.entity.itemHierCalculateTermDealShareEntity.effectiveDate = this.ConvertToDateFormat(resultEntity.itemHierCalculateTermDealShareEntity.effectiveDateFormatted);
        this.entity.itemHierCalculateTermDealShareEntity.expirationDate = this.ConvertToDateFormat(resultEntity.itemHierCalculateTermDealShareEntity.expirationDateFormatted);
        this.entity.itemHierCalculateTermDealShareEntity.selectedSchedA = this.getItemData(this.autoDataSource.SchedATypeData, this.entity.itemHierCalculateTermDealShareEntity.reportAsSchAColumn, null);
        this.entity.itemHierCalculateTermDealShareEntity.selectedDbLoc = this.getItemData(this.autoDataSource.DbLocData, this.entity.itemHierCalculateTermDealShareEntity.dbLocationCode, null);
        this.getInputfocusElem();
    };
    SetupStmtItemHierCalculateTermsDealShareComponent.prototype.onEffectiveDateClear = function () {
        this.entity.itemHierCalculateTermDealShareEntity.effectiveDateFormatted = this.entity.itemHierCalculateTermDealShareEntity.effectiveDate = null;
    };
    SetupStmtItemHierCalculateTermsDealShareComponent.prototype.onEffectiveDateChange = function (value) {
        this.entity.itemHierCalculateTermDealShareEntity.effectiveDate = value;
        this.entity.itemHierCalculateTermDealShareEntity.effectiveDateFormatted = value ? this.ConvertToStringDateFormatFullLength(value) : null;
    };
    SetupStmtItemHierCalculateTermsDealShareComponent.prototype.onExpirationDateClear = function () {
        this.entity.itemHierCalculateTermDealShareEntity.expirationDate = this.entity.itemHierCalculateTermDealShareEntity.expirationDateFormatted = null;
    };
    SetupStmtItemHierCalculateTermsDealShareComponent.prototype.onExpirationDateChange = function (value) {
        this.entity.itemHierCalculateTermDealShareEntity.expirationDate = value;
        this.entity.itemHierCalculateTermDealShareEntity.expirationDateFormatted = value ? this.ConvertToStringDateFormatFullLength(value) : null;
    };
    SetupStmtItemHierCalculateTermsDealShareComponent.prototype.onSchedAtypeDataChange = function (value) {
        this.entity.itemHierCalculateTermDealShareEntity.reportAsSchAColumn = value;
        this.entity.itemHierCalculateTermDealShareEntity.selectedSchedA = this.getItemData(this.autoDataSource.SchedATypeData, value, null);
    };
    SetupStmtItemHierCalculateTermsDealShareComponent.prototype.DbLocDataDataChange = function (value) {
        this.entity.itemHierCalculateTermDealShareEntity.dbLocationCode = value;
        this.entity.itemHierCalculateTermDealShareEntity.selectedDbLoc = this.getItemData(this.autoDataSource.DbLocData, value, null);
    };
    SetupStmtItemHierCalculateTermsDealShareComponent.prototype.onClickSave = function () {
        var _this = this;
        if (!this.IsAlphaNumeric(this.entity.itemHierCalculateTermDealShareEntity.stmtItemCode)) {
            this.showMessage('Item Code accepts only Alpha Numeric').subscribe(function (result) {
                _this.setFocusAfterValidation("itemCode", "HTML");
            });
            return;
        }
        if (this.entity.itemHierCalculateTermDealShareEntity.effectiveDateFormatted && !this.isValidDateRange("Effective Date", this.entity.itemHierCalculateTermDealShareEntity.effectiveDate))
            return;
        if (this.entity.itemHierCalculateTermDealShareEntity.expirationDateFormatted && !this.isValidDateRange("Expiration Date", this.entity.itemHierCalculateTermDealShareEntity.expirationDate))
            return;
        if (!this.validateDate(this.entity.itemHierCalculateTermDealShareEntity.expirationDateFormatted)) {
            if (this.entity.itemHierCalculateTermDealShareEntity.expirationDateFormatted == __WEBPACK_IMPORTED_MODULE_5__common_constants__["i" /* Formats */].DatePlaceHolder)
                this.entity.itemHierCalculateTermDealShareEntity.expirationDateFormatted = null;
            else {
                this.showMessage("Invalid Expiration Date ").subscribe(function (result) {
                    _this.setFocusAfterValidation("expirationDate");
                });
                return;
            }
        }
        if (this.entity.itemHierCalculateTermDealShareEntity.effectiveDate != null && this.entity.itemHierCalculateTermDealShareEntity.expirationDate != null && this.entity.itemHierCalculateTermDealShareEntity.expirationDate < this.entity.itemHierCalculateTermDealShareEntity.effectiveDate) {
            this.showMessage("Expiration Date should be greater than or equal to Effective Date").subscribe(function (result) {
                _this.setFocusAfterValidation("expirationDate");
            });
            return;
        }
        this.isLoading = true;
        this.service.InsertUpdateData(this.entity, this.controllerName).subscribe(function (result) {
            _this.message = result.json();
            if (_this.message.status) {
                _this.message.itemCode = _this.entity.itemHierCalculateTermDealShareEntity.stmtItemCode;
                _this.onSaveSuccess.emit(_this.message);
            }
            else {
                _this.showMessage(_this.message.lastUserMessage, __WEBPACK_IMPORTED_MODULE_5__common_constants__["a" /* UserMessages */].showMessageTitle, _this.message.userMessages);
                _this.disableSaveButton = false;
            }
            _this.isLoading = false;
        }, function (error) { this.isLoading = false; });
    };
    SetupStmtItemHierCalculateTermsDealShareComponent.prototype.closeChild = function () {
        this.onclickCancel.emit();
    };
    SetupStmtItemHierCalculateTermsDealShareComponent.prototype.onClickDelete = function () {
        var _this = this;
        if (this.mode == "Delete") {
            this.showConfirmation('Do you want to delete the selected Calculate Terms Deal Share?').subscribe(function (result) {
                _this.confirmResult = result;
                if (_this.confirmResult.value) {
                    _this.isLoading = true;
                    _this.service.SearchDataForDetail({ statementId: _this.entity.statementId, nodeType: "ItemDeletion", itemCode: _this.itemCode, Indicator: 1 }, _this.controllerName).subscribe(function (result) {
                        if (!result.json().message.status) {
                            _this.showDependency = true;
                            _this.isLoading = false;
                        }
                        else
                            _this.service.DeleteByEntity(_this.entity, _this.controllerName).subscribe(function (result) {
                                _this.onDeleteSuccess.emit(result.json());
                                _this.isLoading = false;
                            }, function (error) { this.isLoading = false; });
                    }, function (error) { this.isLoading = false; });
                }
            });
        }
        else
            this.closeChild();
    };
    SetupStmtItemHierCalculateTermsDealShareComponent.prototype.onClickClose = function () {
        this.showDependency = false;
    };
    return SetupStmtItemHierCalculateTermsDealShareComponent;
}(__WEBPACK_IMPORTED_MODULE_1__common_base_component__["a" /* BaseComponent */]));
__decorate([
    __webpack_require__.i(__WEBPACK_IMPORTED_MODULE_0__angular_component__["n" /* Input */])('mode'),
    __metadata("design:type", Object)
], SetupStmtItemHierCalculateTermsDealShareComponent.prototype, "mode", void 0);
__decorate([
    __webpack_require__.i(__WEBPACK_IMPORTED_MODULE_0__angular_component__["n" /* Input */])('versionId'),
    __metadata("design:type", Object)
], SetupStmtItemHierCalculateTermsDealShareComponent.prototype, "versionId", void 0);
__decorate([
    __webpack_require__.i(__WEBPACK_IMPORTED_MODULE_0__angular_component__["n" /* Input */])('kpScrollHeight'),
    __metadata("design:type", Object)
], SetupStmtItemHierCalculateTermsDealShareComponent.prototype, "kpScrollHeight", void 0);
__decorate([
    __webpack_require__.i(__WEBPACK_IMPORTED_MODULE_0__angular_component__["n" /* Input */])('header'),
    __metadata("design:type", Object)
], SetupStmtItemHierCalculateTermsDealShareComponent.prototype, "header", void 0);
__decorate([
    __webpack_require__.i(__WEBPACK_IMPORTED_MODULE_0__angular_component__["n" /* Input */])('itemCode'),
    __metadata("design:type", Object)
], SetupStmtItemHierCalculateTermsDealShareComponent.prototype, "itemCode", void 0);
__decorate([
    __webpack_require__.i(__WEBPACK_IMPORTED_MODULE_0__angular_component__["k" /* Output */])('onSaveSuccess'),
    __metadata("design:type", Object)
], SetupStmtItemHierCalculateTermsDealShareComponent.prototype, "onSaveSuccess", void 0);
__decorate([
    __webpack_require__.i(__WEBPACK_IMPORTED_MODULE_0__angular_component__["k" /* Output */])('onDeleteSuccess'),
    __metadata("design:type", Object)
], SetupStmtItemHierCalculateTermsDealShareComponent.prototype, "onDeleteSuccess", void 0);
__decorate([
    __webpack_require__.i(__WEBPACK_IMPORTED_MODULE_0__angular_component__["k" /* Output */])('onclickCancel'),
    __metadata("design:type", Object)
], SetupStmtItemHierCalculateTermsDealShareComponent.prototype, "onclickCancel", void 0);
SetupStmtItemHierCalculateTermsDealShareComponent = __decorate([
    __webpack_require__.i(__WEBPACK_IMPORTED_MODULE_0__angular_component__["g" /* Component */])({
        selector: 'setupstmtItemHier-calculatetermsdealshare',
        template: __webpack_require__(2147),
        host: { '(window:resize)': 'onWindowResize($event)' }
    }),
    __metadata("design:paramtypes", [typeof (_a = typeof __WEBPACK_IMPORTED_MODULE_0__angular_component__["h" /* Router */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_0__angular_component__["h" /* Router */]) === "function" && _a || Object, typeof (_b = typeof __WEBPACK_IMPORTED_MODULE_2__providers_providers_component__["a" /* AuthenticationService */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_2__providers_providers_component__["a" /* AuthenticationService */]) === "function" && _b || Object, typeof (_c = typeof __WEBPACK_IMPORTED_MODULE_3__kendo_component__["i" /* DialogService */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_3__kendo_component__["i" /* DialogService */]) === "function" && _c || Object, typeof (_d = typeof __WEBPACK_IMPORTED_MODULE_4_ng2_toastr_ng2_toastr__["ToastsManager"] !== "undefined" && __WEBPACK_IMPORTED_MODULE_4_ng2_toastr_ng2_toastr__["ToastsManager"]) === "function" && _d || Object, typeof (_e = typeof __WEBPACK_IMPORTED_MODULE_0__angular_component__["i" /* ViewContainerRef */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_0__angular_component__["i" /* ViewContainerRef */]) === "function" && _e || Object, typeof (_f = typeof __WEBPACK_IMPORTED_MODULE_4_ng2_toastr_ng2_toastr__["ToastOptions"] !== "undefined" && __WEBPACK_IMPORTED_MODULE_4_ng2_toastr_ng2_toastr__["ToastOptions"]) === "function" && _f || Object, typeof (_g = typeof __WEBPACK_IMPORTED_MODULE_2__providers_providers_component__["b" /* ParisDBService */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_2__providers_providers_component__["b" /* ParisDBService */]) === "function" && _g || Object, typeof (_h = typeof __WEBPACK_IMPORTED_MODULE_2__providers_providers_component__["c" /* AutocompleteService */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_2__providers_providers_component__["c" /* AutocompleteService */]) === "function" && _h || Object])
], SetupStmtItemHierCalculateTermsDealShareComponent);

var Entity = (function () {
    function Entity() {
        this.itemHierCalculateTermDealShareEntity = new ItemHierCalculateTermDealShareEntity();
    }
    return Entity;
}());
var ItemHierCalculateTermDealShareEntity = (function () {
    function ItemHierCalculateTermDealShareEntity() {
        this.totalOnlyIndicator = false;
    }
    return ItemHierCalculateTermDealShareEntity;
}());
var AutoDataSource = (function () {
    function AutoDataSource() {
    }
    return AutoDataSource;
}());
var _a, _b, _c, _d, _e, _f, _g, _h;


/***/ }),

/***/ 1954:
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "a", function() { return SetupStmtItemHierDueComponent; });
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_0__angular_component__ = __webpack_require__(46);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_1__kendo_component__ = __webpack_require__(69);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_2__common_base_component__ = __webpack_require__(17);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_3__providers_providers_component__ = __webpack_require__(9);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_4_ng2_toastr_ng2_toastr__ = __webpack_require__(12);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_4_ng2_toastr_ng2_toastr___default = __webpack_require__.n(__WEBPACK_IMPORTED_MODULE_4_ng2_toastr_ng2_toastr__);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_5__common_constants__ = __webpack_require__(14);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_6_rxjs_observable_forkJoin__ = __webpack_require__(97);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_6_rxjs_observable_forkJoin___default = __webpack_require__.n(__WEBPACK_IMPORTED_MODULE_6_rxjs_observable_forkJoin__);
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







var SetupStmtItemHierDueComponent = (function (_super) {
    __extends(SetupStmtItemHierDueComponent, _super);
    function SetupStmtItemHierDueComponent(_router, aservice, _message, toastr, vcr, toastrOptions, service, zone, autoservice) {
        var _this = _super.call(this, _router, aservice, _message, toastr, vcr, toastrOptions, service) || this;
        _this._router = _router;
        _this.aservice = aservice;
        _this._message = _message;
        _this.toastr = toastr;
        _this.vcr = vcr;
        _this.toastrOptions = toastrOptions;
        _this.service = service;
        _this.zone = zone;
        _this.autoservice = autoservice;
        _this.onSaveSuccess = new __WEBPACK_IMPORTED_MODULE_0__angular_component__["j" /* EventEmitter */]();
        _this.onDeleteSuccess = new __WEBPACK_IMPORTED_MODULE_0__angular_component__["j" /* EventEmitter */]();
        _this.onclickCancel = new __WEBPACK_IMPORTED_MODULE_0__angular_component__["j" /* EventEmitter */]();
        _this.entity = new Entity();
        _this.autoDataSource = new AutoDataSource();
        _this.controllerName = "SetupStmtItemHierarchy";
        return _this;
    }
    SetupStmtItemHierDueComponent.prototype.ngOnInit = function () {
        this.setEntity();
        this.fillAutocomplete();
    };
    SetupStmtItemHierDueComponent.prototype.setEntity = function () {
        var selectedItemHierNode = localStorage.getItem("selectedSetupStmtItemHierarchy") ? JSON.parse(localStorage.getItem("selectedSetupStmtItemHierarchy")) : null;
        var selectedStmtNode = localStorage.getItem("selectedSetupStmtNode") ? JSON.parse(localStorage.getItem("selectedSetupStmtNode")) : null;
        var searchModelContract = JSON.parse(localStorage.getItem("selectedContractGroup"));
        this.entity.nodeType = selectedItemHierNode.nodeType;
        this.entity.nodeId = selectedItemHierNode.nodeId;
        this.entity.nodeId1 = selectedItemHierNode.nodeId1;
        this.entity.nodeParentId1 = selectedItemHierNode.nodeParentId1;
        this.entity.statementId = selectedStmtNode.rootId;
        this.entity.contractId = searchModelContract.contractId;
        this.entity.versionId = this.versionId;
        this.entity.flag = this.entity.Flag = this.mode == "Add" ? this.ActionFlags.Add : this.ActionFlags.Update;
        this.entity.itemHierarchyDueEntity.effectiveDateFormatted = searchModelContract.effectiveDate;
        this.entity.itemHierarchyDueEntity.effectiveDate = this.ConvertToDateFormat(this.entity.itemHierarchyDueEntity.effectiveDateFormatted);
    };
    SetupStmtItemHierDueComponent.prototype.fillAutocomplete = function () {
        var _this = this;
        this.isLoading = true;
        __webpack_require__.i(__WEBPACK_IMPORTED_MODULE_6_rxjs_observable_forkJoin__["forkJoin"])([
            this.autoservice.GetListItemData({ ItemData: 'ITEM_CATEGORY', ItemValue: 1 }, __WEBPACK_IMPORTED_MODULE_5__common_constants__["h" /* ApiActionName */].GetMarketSystemCodeDescriptionList),
            this.autoservice.GetListItemData({ ItemData: null, ItemValue: null }, __WEBPACK_IMPORTED_MODULE_5__common_constants__["h" /* ApiActionName */].GetGLLocationList),
            this.autoservice.GetListItemData({ ItemData: 'ADVANCE_TYPE', ItemValue: 1 }, __WEBPACK_IMPORTED_MODULE_5__common_constants__["h" /* ApiActionName */].GetMarketSystemCodeDescriptionList),
            this.autoservice.GetListItemData({ ItemData: null, ItemValue: this.entity.statementId }, __WEBPACK_IMPORTED_MODULE_5__common_constants__["h" /* ApiActionName */].GetScheduleAList),
        ]).subscribe(function (results) {
            var tempItemCatData = [];
            results[0].json().forEach(function (d) {
                if (d.itemData.toUpperCase() == "GET DUE")
                    tempItemCatData.push(d);
            });
            _this.autoDataSource.itemcategoryList = tempItemCatData;
            _this.autoDataSource.unitofMeasurementList = results[1].json();
            _this.autoDataSource.advancetypeList = results[2].json();
            _this.autoDataSource.scheduleAList = results[3].json();
            _this.entity.itemHierarchyDueEntity.itemCategoryCode = _this.getFirstItemValueFromContainer(_this.autoDataSource.itemcategoryList);
            _this.entity.itemHierarchyDueEntity.itemCategoryDesc = _this.getFirstItemDataFromContainer(_this.autoDataSource.itemcategoryList);
            if (_this.mode != "Add") {
                _this.service.SearchDataForDetail({ versionId: _this.entity.versionId, nodeType: _this.entity.nodeType }, _this.controllerName).subscribe(function (result) {
                    if (result.json().message.status) {
                        _this.setLocalvariables(result.json().entity);
                    }
                });
            }
            else
                _this.isLoading = false;
        }, function (errData) { _this.isLoading = false; });
    };
    SetupStmtItemHierDueComponent.prototype.setLocalvariables = function (resultEntity) {
        this.entity.itemHierarchyDueEntity = resultEntity.itemHierarchyDueEntity;
        this.entity.versionId = this.versionId;
        this.entity.itemHierarchyDueEntity.effectiveDate = this.ConvertToDateFormat(resultEntity.itemHierarchyDueEntity.effectiveDateFormatted);
        this.entity.itemHierarchyDueEntity.expirationDate = this.ConvertToDateFormat(resultEntity.itemHierarchyDueEntity.expirationDateFormatted);
        this.entity.itemHierarchyDueEntity.itemCategoryDesc = this.getItemDataFromContainer(this.autoDataSource.itemcategoryList, resultEntity.itemHierarchyDueEntity.itemCategoryCode);
        this.entity.itemHierarchyDueEntity.dbLocationDesc = this.getItemDataFromContainer(this.autoDataSource.unitofMeasurementList, resultEntity.itemHierarchyDueEntity.dblocationCode);
        this.entity.itemHierarchyDueEntity.advancetypeDesc = this.getItemDataFromContainer(this.autoDataSource.advancetypeList, resultEntity.itemHierarchyDueEntity.advancetypeCode);
        this.entity.itemHierarchyDueEntity.scheduleDesc = this.getItemDataFromContainer(this.autoDataSource.scheduleAList, resultEntity.itemHierarchyDueEntity.rptasschacolumn);
        this.getInputfocusElem();
        this.isLoading = false;
    };
    SetupStmtItemHierDueComponent.prototype.onItemcategoryChange = function (value) {
        this.entity.itemHierarchyDueEntity.itemCategoryCode = value ? value : null;
        this.entity.itemHierarchyDueEntity.itemCategoryDesc = this.getItemDataFromContainer(this.autoDataSource.itemcategoryList, value);
    };
    SetupStmtItemHierDueComponent.prototype.onUnitofMeasurementChange = function (value) {
        this.entity.itemHierarchyDueEntity.dblocationCode = value ? value : null;
        this.entity.itemHierarchyDueEntity.dbLocationDesc = this.getItemDataFromContainer(this.autoDataSource.unitofMeasurementList, value);
    };
    SetupStmtItemHierDueComponent.prototype.onAdvancetypeChange = function (value) {
        this.entity.itemHierarchyDueEntity.advancetypeCode = value ? value : null;
        this.entity.itemHierarchyDueEntity.advancetypeDesc = this.getItemDataFromContainer(this.autoDataSource.advancetypeList, value);
    };
    SetupStmtItemHierDueComponent.prototype.onScheduleAChange = function (value) {
        this.entity.itemHierarchyDueEntity.rptasschacolumn = value ? value : null;
        this.entity.itemHierarchyDueEntity.scheduleDesc = this.getItemDataFromContainer(this.autoDataSource.scheduleAList, value);
    };
    SetupStmtItemHierDueComponent.prototype.onBonusClick = function () {
        this.onAdvancetypeChange(null);
    };
    SetupStmtItemHierDueComponent.prototype.onChangeEffectiveDate = function (value) {
        this.entity.itemHierarchyDueEntity.effectiveDate = value;
        this.entity.itemHierarchyDueEntity.effectiveDateFormatted = value ? this.ConvertToStringDateFormatFullLength(value) : null;
    };
    SetupStmtItemHierDueComponent.prototype.onClearEffectiveDate = function () {
        this.entity.itemHierarchyDueEntity.effectiveDate = this.entity.itemHierarchyDueEntity.effectiveDateFormatted = undefined;
    };
    SetupStmtItemHierDueComponent.prototype.onChangeExpirationDate = function (value) {
        this.entity.itemHierarchyDueEntity.expirationDate = value;
        this.entity.itemHierarchyDueEntity.expirationDateFormatted = value ? this.ConvertToStringDateFormatFullLength(value) : null;
    };
    SetupStmtItemHierDueComponent.prototype.onClearExpirationDate = function () {
        this.entity.itemHierarchyDueEntity.expirationDate = this.entity.itemHierarchyDueEntity.expirationDateFormatted = undefined;
    };
    SetupStmtItemHierDueComponent.prototype.onClickSave = function () {
        var _this = this;
        if (!this.IsAlphaNumeric(this.entity.itemHierarchyDueEntity.statementItemCode)) {
            this.showMessage('ItemCode accepts only Alpha Numeric').subscribe(function (result) {
                _this.setFocusAfterValidation("dueitemCode", "HTML");
            });
            return;
        }
        if (this.entity.itemHierarchyDueEntity.advbonusIndicator && (!this.entity.itemHierarchyDueEntity.advancetypeDesc)) {
            this.showMessage("Please select an Item from Advance Type ").subscribe(function (result) {
                _this.setFocusAfterValidation("advanceType");
            });
            return;
        }
        if (this.entity.itemHierarchyDueEntity.effectiveDate && !this.isValidDateRange("Effective Date", this.entity.itemHierarchyDueEntity.effectiveDate))
            return;
        if (this.entity.itemHierarchyDueEntity.expirationDate && !this.isValidDateRange("Expiration Date", this.entity.itemHierarchyDueEntity.expirationDate))
            return;
        if (!this.validateDate(this.entity.itemHierarchyDueEntity.expirationDateFormatted)) {
            if (this.entity.itemHierarchyDueEntity.expirationDateFormatted == __WEBPACK_IMPORTED_MODULE_5__common_constants__["i" /* Formats */].DatePlaceHolder)
                this.entity.itemHierarchyDueEntity.expirationDateFormatted = null;
            else {
                this.showMessage("Invalid Expiration Date ").subscribe(function (result) {
                    _this.setFocusAfterValidation("ExpirationDate");
                });
                return;
            }
        }
        if (this.entity.itemHierarchyDueEntity.effectiveDate && this.entity.itemHierarchyDueEntity.expirationDate && this.entity.itemHierarchyDueEntity.expirationDate < this.entity.itemHierarchyDueEntity.effectiveDate) {
            this.showMessage(__WEBPACK_IMPORTED_MODULE_5__common_constants__["a" /* UserMessages */].ExpirationDateError).subscribe(function (result) {
                _this.setFocusAfterValidation("ExpirationDate");
            });
            return;
        }
        this.isLoading = true;
        this.disableSaveButton = true;
        this.service.InsertUpdateData(this.entity, this.controllerName).subscribe(function (result) {
            _this.message = result.json();
            if (_this.message.status) {
                _this.message.itemCode = _this.entity.itemHierarchyDueEntity.statementItemCode;
                _this.onSaveSuccess.emit(_this.message);
            }
            else {
                _this.showMessage(_this.message.lastUserMessage, __WEBPACK_IMPORTED_MODULE_5__common_constants__["a" /* UserMessages */].showMessageTitle, _this.message.userMessages);
                _this.disableSaveButton = false;
            }
            _this.isLoading = false;
        }, function (error) { this.isLoading = false; this.disableSaveButton = false; });
    };
    SetupStmtItemHierDueComponent.prototype.onClickDelete = function () {
        var _this = this;
        if (this.mode == "Delete") {
            this.showConfirmation('Do you want to delete the selected Due?').subscribe(function (result) {
                _this.confirmResult = result;
                if (_this.confirmResult.value) {
                    _this.isLoading = true;
                    _this.service.SearchDataForDetail({ statementId: _this.entity.statementId, nodeType: "ItemDeletion", itemCode: _this.itemCode, Indicator: 1 }, _this.controllerName).subscribe(function (result) {
                        if (!result.json().message.status) {
                            _this.showDependency = true;
                            _this.isLoading = false;
                        }
                        else
                            _this.service.DeleteByEntity(_this.entity, _this.controllerName).subscribe(function (result) {
                                _this.onDeleteSuccess.emit(result.json());
                                _this.isLoading = false;
                            }, function (error) { this.isLoading = false; });
                    }, function (error) { this.isLoading = false; });
                }
            });
        }
        else
            this.closeChild();
    };
    SetupStmtItemHierDueComponent.prototype.onClickClose = function () {
        this.showDependency = false;
    };
    SetupStmtItemHierDueComponent.prototype.closeChild = function () {
        this.onclickCancel.emit();
    };
    return SetupStmtItemHierDueComponent;
}(__WEBPACK_IMPORTED_MODULE_2__common_base_component__["a" /* BaseComponent */]));
__decorate([
    __webpack_require__.i(__WEBPACK_IMPORTED_MODULE_0__angular_component__["n" /* Input */])('mode'),
    __metadata("design:type", Object)
], SetupStmtItemHierDueComponent.prototype, "mode", void 0);
__decorate([
    __webpack_require__.i(__WEBPACK_IMPORTED_MODULE_0__angular_component__["n" /* Input */])('versionId'),
    __metadata("design:type", Object)
], SetupStmtItemHierDueComponent.prototype, "versionId", void 0);
__decorate([
    __webpack_require__.i(__WEBPACK_IMPORTED_MODULE_0__angular_component__["n" /* Input */])('kpScrollHeight'),
    __metadata("design:type", Object)
], SetupStmtItemHierDueComponent.prototype, "kpScrollHeight", void 0);
__decorate([
    __webpack_require__.i(__WEBPACK_IMPORTED_MODULE_0__angular_component__["n" /* Input */])('header'),
    __metadata("design:type", Object)
], SetupStmtItemHierDueComponent.prototype, "header", void 0);
__decorate([
    __webpack_require__.i(__WEBPACK_IMPORTED_MODULE_0__angular_component__["n" /* Input */])('itemCode'),
    __metadata("design:type", Object)
], SetupStmtItemHierDueComponent.prototype, "itemCode", void 0);
__decorate([
    __webpack_require__.i(__WEBPACK_IMPORTED_MODULE_0__angular_component__["k" /* Output */])('onSaveSuccess'),
    __metadata("design:type", Object)
], SetupStmtItemHierDueComponent.prototype, "onSaveSuccess", void 0);
__decorate([
    __webpack_require__.i(__WEBPACK_IMPORTED_MODULE_0__angular_component__["k" /* Output */])('onDeleteSuccess'),
    __metadata("design:type", Object)
], SetupStmtItemHierDueComponent.prototype, "onDeleteSuccess", void 0);
__decorate([
    __webpack_require__.i(__WEBPACK_IMPORTED_MODULE_0__angular_component__["k" /* Output */])('onclickCancel'),
    __metadata("design:type", Object)
], SetupStmtItemHierDueComponent.prototype, "onclickCancel", void 0);
SetupStmtItemHierDueComponent = __decorate([
    __webpack_require__.i(__WEBPACK_IMPORTED_MODULE_0__angular_component__["g" /* Component */])({
        selector: 'setupstmtItemHier-due',
        template: __webpack_require__(2150),
        host: { '(window:resize)': 'onWindowResize($event)' }
    }),
    __metadata("design:paramtypes", [typeof (_a = typeof __WEBPACK_IMPORTED_MODULE_0__angular_component__["h" /* Router */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_0__angular_component__["h" /* Router */]) === "function" && _a || Object, typeof (_b = typeof __WEBPACK_IMPORTED_MODULE_3__providers_providers_component__["a" /* AuthenticationService */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_3__providers_providers_component__["a" /* AuthenticationService */]) === "function" && _b || Object, typeof (_c = typeof __WEBPACK_IMPORTED_MODULE_1__kendo_component__["i" /* DialogService */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_1__kendo_component__["i" /* DialogService */]) === "function" && _c || Object, typeof (_d = typeof __WEBPACK_IMPORTED_MODULE_4_ng2_toastr_ng2_toastr__["ToastsManager"] !== "undefined" && __WEBPACK_IMPORTED_MODULE_4_ng2_toastr_ng2_toastr__["ToastsManager"]) === "function" && _d || Object, typeof (_e = typeof __WEBPACK_IMPORTED_MODULE_0__angular_component__["i" /* ViewContainerRef */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_0__angular_component__["i" /* ViewContainerRef */]) === "function" && _e || Object, typeof (_f = typeof __WEBPACK_IMPORTED_MODULE_4_ng2_toastr_ng2_toastr__["ToastOptions"] !== "undefined" && __WEBPACK_IMPORTED_MODULE_4_ng2_toastr_ng2_toastr__["ToastOptions"]) === "function" && _f || Object, typeof (_g = typeof __WEBPACK_IMPORTED_MODULE_3__providers_providers_component__["b" /* ParisDBService */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_3__providers_providers_component__["b" /* ParisDBService */]) === "function" && _g || Object, typeof (_h = typeof __WEBPACK_IMPORTED_MODULE_0__angular_component__["o" /* NgZone */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_0__angular_component__["o" /* NgZone */]) === "function" && _h || Object, typeof (_j = typeof __WEBPACK_IMPORTED_MODULE_3__providers_providers_component__["c" /* AutocompleteService */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_3__providers_providers_component__["c" /* AutocompleteService */]) === "function" && _j || Object])
], SetupStmtItemHierDueComponent);

var Entity = (function () {
    function Entity() {
        this.itemHierarchyDueEntity = new ItemHierarchyDueEntity();
    }
    return Entity;
}());
var ItemHierarchyDueEntity = (function () {
    function ItemHierarchyDueEntity() {
        this.totalonlyIndicator = true;
        this.advbonusIndicator = true;
    }
    return ItemHierarchyDueEntity;
}());
var AutoDataSource = (function () {
    function AutoDataSource() {
    }
    return AutoDataSource;
}());
var _a, _b, _c, _d, _e, _f, _g, _h, _j;


/***/ }),

/***/ 1955:
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "a", function() { return SetupStmtItemHierEventComponent; });
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_0__angular_component__ = __webpack_require__(46);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_1__kendo_component__ = __webpack_require__(69);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_2__common_base_component__ = __webpack_require__(17);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_3__providers_providers_component__ = __webpack_require__(9);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_4__config_global_settings__ = __webpack_require__(25);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_5_ng2_toastr_ng2_toastr__ = __webpack_require__(12);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_5_ng2_toastr_ng2_toastr___default = __webpack_require__.n(__WEBPACK_IMPORTED_MODULE_5_ng2_toastr_ng2_toastr__);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_6__common_constants__ = __webpack_require__(14);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_7_rxjs_observable_forkJoin__ = __webpack_require__(97);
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








var SetupStmtItemHierEventComponent = (function (_super) {
    __extends(SetupStmtItemHierEventComponent, _super);
    function SetupStmtItemHierEventComponent(_router, aservice, _message, toastr, vcr, toastrOptions, globalSettings, service, autoservice) {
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
        _this.onSaveSuccess = new __WEBPACK_IMPORTED_MODULE_0__angular_component__["j" /* EventEmitter */]();
        _this.onDeleteSuccess = new __WEBPACK_IMPORTED_MODULE_0__angular_component__["j" /* EventEmitter */]();
        _this.onclickCancel = new __WEBPACK_IMPORTED_MODULE_0__angular_component__["j" /* EventEmitter */]();
        _this.ondblClickEventCodeRow = new __WEBPACK_IMPORTED_MODULE_0__angular_component__["j" /* EventEmitter */]();
        _this.onselEventCodeRow = new __WEBPACK_IMPORTED_MODULE_0__angular_component__["j" /* EventEmitter */]();
        _this.isEventOpenSearch = false;
        _this.isLoading = true;
        _this.entity = new Entity();
        _this.autoDataSource = new AutoDataSource();
        _this.controllerName = "SetupStmtItemHierarchy";
        return _this;
    }
    SetupStmtItemHierEventComponent.prototype.ngOnInit = function () {
        this.setEntity();
        this.fillAutocomplete();
    };
    SetupStmtItemHierEventComponent.prototype.setEntity = function () {
        var selectedItemHierNode = localStorage.getItem("selectedSetupStmtItemHierarchy") ? JSON.parse(localStorage.getItem("selectedSetupStmtItemHierarchy")) : null;
        var selectedStmtNode = localStorage.getItem("selectedSetupStmtNode") ? JSON.parse(localStorage.getItem("selectedSetupStmtNode")) : null;
        var searchModelContract = JSON.parse(localStorage.getItem("selectedContractGroup"));
        this.entity.nodeType = selectedItemHierNode.nodeType;
        this.entity.nodeId = selectedItemHierNode.nodeId;
        this.entity.nodeId1 = selectedItemHierNode.nodeId1;
        this.entity.nodeParentId1 = selectedItemHierNode.nodeParentId1;
        this.entity.nodeParentId1 = this.versionId;
        this.entity.versionId = this.versionId;
        this.entity.eventId = this.eventId;
        this.entity.flag = this.entity.Flag = this.mode == "Add" ? this.ActionFlags.Add : this.ActionFlags.Update;
    };
    SetupStmtItemHierEventComponent.prototype.fillAutocomplete = function () {
        var _this = this;
        this.isLoading = true;
        __webpack_require__.i(__WEBPACK_IMPORTED_MODULE_7_rxjs_observable_forkJoin__["forkJoin"])([this.autoservice.GetListItemData({ ItemData: 'EVENT_TYPE', ItemValue: 1 }, __WEBPACK_IMPORTED_MODULE_6__common_constants__["h" /* ApiActionName */].GetSystemCodeListCommonCode),
            this.autoservice.GetListItemData({ ItemData: 'EVENT_FREQ', ItemValue: 1 }, __WEBPACK_IMPORTED_MODULE_6__common_constants__["h" /* ApiActionName */].GetSystemCodeListCommonCode)]).subscribe(function (results) {
            _this.autoDataSource.eventtypeList = results[0].json();
            _this.autoDataSource.eventtypeList.shift();
            _this.autoDataSource.eventfrequencyList = results[1].json();
            if (_this.mode != "Add") {
                _this.service.SearchDataForDetail(_this.entity, _this.controllerName).subscribe(function (result) {
                    if (result.json().message.status) {
                        _this.setLocalvariables(result.json().entity);
                    }
                });
            }
            else
                _this.isLoading = false;
        }, function (errData) { _this.isLoading = false; });
    };
    SetupStmtItemHierEventComponent.prototype.setLocalvariables = function (resultEntity) {
        this.entity.itemHierEventEntity = resultEntity.itemHierEventEntity;
        this.entity.versionId = this.versionId;
        this.entity.eventId = this.eventId;
        this.entity.itemHierEventEntity.eventTypeDescription = this.getItemDataFromContainer(this.autoDataSource.eventtypeList, resultEntity.itemHierEventEntity.eventTypeCode);
        this.entity.itemHierEventEntity.eventFrequencyDescription = this.getItemDataFromContainer(this.autoDataSource.eventfrequencyList, resultEntity.itemHierEventEntity.eventFrequencyCode);
        this.entity.itemHierEventEntity.selectionIndicator = 'NEW';
        this.getInputfocusElem();
        this.isLoading = false;
    };
    SetupStmtItemHierEventComponent.prototype.onEventTypeChange = function (value) {
        this.entity.itemHierEventEntity.eventTypeCode = value ? value : null;
        this.entity.itemHierEventEntity.eventTypeDescription = this.getItemDataFromContainer(this.autoDataSource.eventtypeList, value);
    };
    SetupStmtItemHierEventComponent.prototype.onEventFrequencyChange = function (value) {
        this.entity.itemHierEventEntity.eventFrequencyCode = value ? value : null;
        this.entity.itemHierEventEntity.eventFrequencyDescription = this.getItemDataFromContainer(this.autoDataSource.eventfrequencyList, value);
    };
    SetupStmtItemHierEventComponent.prototype.onEventRadioChange = function () {
        this.entity.itemHierEventEntity.eventCode = null;
        this.entity.itemHierEventEntity.eventDescription = null;
        this.entity.itemHierEventEntity.eventTypeDescription = null;
        this.entity.itemHierEventEntity.eventFrequencyDescription = null;
        this.entity.itemHierEventEntity.everyNumber = null;
    };
    SetupStmtItemHierEventComponent.prototype.openFlyoffSearch = function () {
        this.isEventOpenSearch = true;
    };
    SetupStmtItemHierEventComponent.prototype.closeSearch = function () {
        this.isEventOpenSearch = false;
        this.selectedEvent = null;
    };
    SetupStmtItemHierEventComponent.prototype.onFlyOffOk = function () {
        if (!this.selectedEvent) {
            this.showMessage(__WEBPACK_IMPORTED_MODULE_6__common_constants__["a" /* UserMessages */].okselectRecord);
            return;
        }
        this.ondblClickflyoff(this.selectedEvent);
        this.isEventOpenSearch = false;
    };
    SetupStmtItemHierEventComponent.prototype.onClickflyoff = function (e) {
        this.selectedEvent = e;
    };
    SetupStmtItemHierEventComponent.prototype.ondblClickflyoff = function (e) {
        this.entity.itemHierEventEntity.eventCode = e.dataItem.eventCode;
        this.entity.itemHierEventEntity.eventDescription = e.dataItem.eventDescription;
        this.entity.itemHierEventEntity.eventTypeDescription = e.dataItem.typeDescription;
        this.entity.itemHierEventEntity.eventTypeCode = e.dataItem.typeCode;
        this.entity.itemHierEventEntity.eventFrequencyDescription = e.dataItem.freqDescription;
        this.entity.itemHierEventEntity.eventFrequencyCode = e.dataItem.freqCode;
        this.getInputfocusElem();
        this.closeSearch();
    };
    SetupStmtItemHierEventComponent.prototype.postClearFlyOffSearch = function () {
        this.entity.itemHierEventEntity.eventCode = null;
        this.entity.itemHierEventEntity.eventDescription = null;
        this.entity.itemHierEventEntity.eventTypeDescription = null;
        this.entity.itemHierEventEntity.eventFrequencyDescription = null;
    };
    SetupStmtItemHierEventComponent.prototype.onClickSave = function () {
        var _this = this;
        if (!this.IsAlphaNumeric(this.entity.itemHierEventEntity.eventCode)) {
            this.showMessage('EventCode accepts only Alpha Numeric').subscribe(function (result) {
                (_this.entity.itemHierEventEntity.selectionIndicator == 'NEW' || _this.mode == 'Edit') ? _this.setFocusAfterValidation("eventCode1", "HTML") : _this.setFocusAfterValidation("eventCode2", "HTML");
            });
            return false;
        }
        if ((this.entity.itemHierEventEntity.everyNumber != null) && (this.entity.itemHierEventEntity.eventTypeDescription.toUpperCase() != "RECURRING")) {
            this.showMessage("Event type has to be 'RECURRING' to enter a value in 'Every'").subscribe(function (result) {
                (_this.entity.itemHierEventEntity.selectionIndicator == 'NEW' || _this.mode == 'Edit') ? _this.setFocusAfterValidation("eventType1", "HTML") : _this.setFocusAfterValidation("eventType2", "HTML");
            });
            return;
        }
        this.isLoading = true;
        this.disableSaveButton = true;
        this.entity.nodeId1 = this.mode == "Add" ? null : this.entity.nodeId1;
        this.service.InsertUpdateData(this.entity, this.controllerName).subscribe(function (result) {
            _this.message = result.json();
            if (_this.message.status) {
                _this.onSaveSuccess.emit(_this.message);
            }
            else {
                _this.showMessage(_this.message.lastUserMessage, __WEBPACK_IMPORTED_MODULE_6__common_constants__["a" /* UserMessages */].showMessageTitle, _this.message.userMessages);
            }
            _this.disableSaveButton = false;
            _this.isLoading = false;
        }, function (error) { this.isLoading = false; this.disableSaveButton = false; });
    };
    SetupStmtItemHierEventComponent.prototype.onClickDelete = function () {
        var _this = this;
        if (this.mode == "Delete")
            this.showConfirmation('Do you Want to delete the selected Event?').subscribe(function (result) {
                _this.confirmResult = result;
                if (_this.confirmResult.value) {
                    _this.isLoading = true;
                    _this.service.DeleteByEntity(_this.entity, _this.controllerName).subscribe(function (result) {
                        _this.message = result.json();
                        _this.onDeleteSuccess.emit(_this.message);
                        _this.isLoading = false;
                    }, function (error) { this.isLoading = false; });
                }
            });
        else
            this.closeChild();
        this.isLoading = false;
    };
    SetupStmtItemHierEventComponent.prototype.closeChild = function () {
        this.onclickCancel.emit();
    };
    SetupStmtItemHierEventComponent.prototype.checkFormValid = function () {
        return (!this.entity.itemHierEventEntity.eventCode || !this.entity.itemHierEventEntity.eventDescription || !this.entity.itemHierEventEntity.eventTypeDescription || !this.entity.itemHierEventEntity.eventFrequencyDescription || this.disableSaveButton);
    };
    return SetupStmtItemHierEventComponent;
}(__WEBPACK_IMPORTED_MODULE_2__common_base_component__["a" /* BaseComponent */]));
__decorate([
    __webpack_require__.i(__WEBPACK_IMPORTED_MODULE_0__angular_component__["n" /* Input */])('mode'),
    __metadata("design:type", Object)
], SetupStmtItemHierEventComponent.prototype, "mode", void 0);
__decorate([
    __webpack_require__.i(__WEBPACK_IMPORTED_MODULE_0__angular_component__["n" /* Input */])('versionId'),
    __metadata("design:type", Object)
], SetupStmtItemHierEventComponent.prototype, "versionId", void 0);
__decorate([
    __webpack_require__.i(__WEBPACK_IMPORTED_MODULE_0__angular_component__["n" /* Input */])('eventId'),
    __metadata("design:type", Object)
], SetupStmtItemHierEventComponent.prototype, "eventId", void 0);
__decorate([
    __webpack_require__.i(__WEBPACK_IMPORTED_MODULE_0__angular_component__["n" /* Input */])('stmtId'),
    __metadata("design:type", Object)
], SetupStmtItemHierEventComponent.prototype, "stmtId", void 0);
__decorate([
    __webpack_require__.i(__WEBPACK_IMPORTED_MODULE_0__angular_component__["n" /* Input */])('kpScrollHeight'),
    __metadata("design:type", Object)
], SetupStmtItemHierEventComponent.prototype, "kpScrollHeight", void 0);
__decorate([
    __webpack_require__.i(__WEBPACK_IMPORTED_MODULE_0__angular_component__["k" /* Output */])('onSaveSuccess'),
    __metadata("design:type", Object)
], SetupStmtItemHierEventComponent.prototype, "onSaveSuccess", void 0);
__decorate([
    __webpack_require__.i(__WEBPACK_IMPORTED_MODULE_0__angular_component__["k" /* Output */])('onDeleteSuccess'),
    __metadata("design:type", Object)
], SetupStmtItemHierEventComponent.prototype, "onDeleteSuccess", void 0);
__decorate([
    __webpack_require__.i(__WEBPACK_IMPORTED_MODULE_0__angular_component__["k" /* Output */])("onclickCancel"),
    __metadata("design:type", Object)
], SetupStmtItemHierEventComponent.prototype, "onclickCancel", void 0);
__decorate([
    __webpack_require__.i(__WEBPACK_IMPORTED_MODULE_0__angular_component__["k" /* Output */])('ondblClickEventCodeRow'),
    __metadata("design:type", Object)
], SetupStmtItemHierEventComponent.prototype, "ondblClickEventCodeRow", void 0);
__decorate([
    __webpack_require__.i(__WEBPACK_IMPORTED_MODULE_0__angular_component__["k" /* Output */])('onselEventCodeRow'),
    __metadata("design:type", Object)
], SetupStmtItemHierEventComponent.prototype, "onselEventCodeRow", void 0);
SetupStmtItemHierEventComponent = __decorate([
    __webpack_require__.i(__WEBPACK_IMPORTED_MODULE_0__angular_component__["g" /* Component */])({
        selector: 'setupstmtItemHier-event',
        template: __webpack_require__(2151),
        host: { '(window:resize)': 'onWindowResize($event)' }
    }),
    __metadata("design:paramtypes", [typeof (_a = typeof __WEBPACK_IMPORTED_MODULE_0__angular_component__["h" /* Router */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_0__angular_component__["h" /* Router */]) === "function" && _a || Object, typeof (_b = typeof __WEBPACK_IMPORTED_MODULE_3__providers_providers_component__["a" /* AuthenticationService */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_3__providers_providers_component__["a" /* AuthenticationService */]) === "function" && _b || Object, typeof (_c = typeof __WEBPACK_IMPORTED_MODULE_1__kendo_component__["i" /* DialogService */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_1__kendo_component__["i" /* DialogService */]) === "function" && _c || Object, typeof (_d = typeof __WEBPACK_IMPORTED_MODULE_5_ng2_toastr_ng2_toastr__["ToastsManager"] !== "undefined" && __WEBPACK_IMPORTED_MODULE_5_ng2_toastr_ng2_toastr__["ToastsManager"]) === "function" && _d || Object, typeof (_e = typeof __WEBPACK_IMPORTED_MODULE_0__angular_component__["i" /* ViewContainerRef */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_0__angular_component__["i" /* ViewContainerRef */]) === "function" && _e || Object, typeof (_f = typeof __WEBPACK_IMPORTED_MODULE_5_ng2_toastr_ng2_toastr__["ToastOptions"] !== "undefined" && __WEBPACK_IMPORTED_MODULE_5_ng2_toastr_ng2_toastr__["ToastOptions"]) === "function" && _f || Object, typeof (_g = typeof __WEBPACK_IMPORTED_MODULE_4__config_global_settings__["a" /* GlobalSettings */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_4__config_global_settings__["a" /* GlobalSettings */]) === "function" && _g || Object, typeof (_h = typeof __WEBPACK_IMPORTED_MODULE_3__providers_providers_component__["b" /* ParisDBService */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_3__providers_providers_component__["b" /* ParisDBService */]) === "function" && _h || Object, typeof (_j = typeof __WEBPACK_IMPORTED_MODULE_3__providers_providers_component__["c" /* AutocompleteService */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_3__providers_providers_component__["c" /* AutocompleteService */]) === "function" && _j || Object])
], SetupStmtItemHierEventComponent);

var Entity = (function () {
    function Entity() {
        this.itemHierEventEntity = new ItemHierEventEntity();
    }
    return Entity;
}());
var ItemHierEventEntity = (function () {
    function ItemHierEventEntity() {
        this.inputReqIndicator = true;
        this.selectionIndicator = 'NEW';
    }
    return ItemHierEventEntity;
}());
var AutoDataSource = (function () {
    function AutoDataSource() {
    }
    return AutoDataSource;
}());
var _a, _b, _c, _d, _e, _f, _g, _h, _j;


/***/ }),

/***/ 1956:
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "a", function() { return SetupStmtItemHierExpressionComponent; });
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_0__angular_component__ = __webpack_require__(46);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_1__common_base_component__ = __webpack_require__(17);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_2__providers_providers_component__ = __webpack_require__(9);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_3__kendo_component__ = __webpack_require__(69);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_4_ng2_toastr_ng2_toastr__ = __webpack_require__(12);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_4_ng2_toastr_ng2_toastr___default = __webpack_require__.n(__WEBPACK_IMPORTED_MODULE_4_ng2_toastr_ng2_toastr__);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_5__common_constants__ = __webpack_require__(14);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_6_rxjs_observable_forkJoin__ = __webpack_require__(97);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_6_rxjs_observable_forkJoin___default = __webpack_require__.n(__WEBPACK_IMPORTED_MODULE_6_rxjs_observable_forkJoin__);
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







var SetupStmtItemHierExpressionComponent = (function (_super) {
    __extends(SetupStmtItemHierExpressionComponent, _super);
    function SetupStmtItemHierExpressionComponent(router, aservice, _message, toastr, vcr, toastrOptions, service, autoservice) {
        var _this = _super.call(this, router, aservice, _message, toastr, vcr, toastrOptions, service) || this;
        _this.router = router;
        _this.aservice = aservice;
        _this._message = _message;
        _this.toastr = toastr;
        _this.vcr = vcr;
        _this.toastrOptions = toastrOptions;
        _this.service = service;
        _this.autoservice = autoservice;
        _this.flyOffMode = '';
        _this.caretPosition = 0;
        _this.onSaveSuccess = new __WEBPACK_IMPORTED_MODULE_0__angular_component__["j" /* EventEmitter */]();
        _this.onDeleteSuccess = new __WEBPACK_IMPORTED_MODULE_0__angular_component__["j" /* EventEmitter */]();
        _this.onclickCancel = new __WEBPACK_IMPORTED_MODULE_0__angular_component__["j" /* EventEmitter */]();
        _this.entity = new Entity();
        _this.autoDataSource = new AutoDataSource();
        _this.controllerName = 'SetupStmtItemHierarchy';
        return _this;
    }
    SetupStmtItemHierExpressionComponent.prototype.ngOnInit = function () {
        this.entity.statementId = this.stmtId;
        this.fillAutocomplete();
    };
    SetupStmtItemHierExpressionComponent.prototype.fillAutocomplete = function () {
        var _this = this;
        this.autoDataSource = new AutoDataSource();
        this.isLoading = true;
        var selectedContractGroup = localStorage.getItem("selectedContractGroup") ? JSON.parse(localStorage.getItem("selectedContractGroup")) : null;
        __webpack_require__.i(__WEBPACK_IMPORTED_MODULE_6_rxjs_observable_forkJoin__["forkJoin"])([this.autoservice.GetListItemData(null, __WEBPACK_IMPORTED_MODULE_5__common_constants__["h" /* ApiActionName */].GetExpressionOperatorList),
            this.service.SearchData({ ContractGroupId: selectedContractGroup.groupId, ContractId: selectedContractGroup.contractId }, "SetupContractStmtProcOrder")]).subscribe(function (results) {
            _this.autoDataSource.expressionOperatorTypeData = results[0].json();
            _this.entity.expressionOperatorId = _this.getFirstItemValueFromContainer(_this.autoDataSource.expressionOperatorTypeData);
            _this.entity.expressionOperatorData = _this.getFirstItemDataFromContainer(_this.autoDataSource.expressionOperatorTypeData);
            _this.entity.expressionFunctionId = _this.getFirstItemValueFromContainer(_this.autoDataSource.expressionFunctionTypeData);
            _this.entity.expressionFunctionData = _this.getFirstItemDataFromContainer(_this.autoDataSource.expressionFunctionTypeData);
            _this.message = results[1].json().message;
            if (_this.message.status) {
                var obligationData_1 = [];
                results[1].json().entityList.forEach(function (d) { obligationData_1.push({ itemData: d.obligationNumber, itemValue: d.statementId }); });
                _this.autoDataSource.ObligationData = obligationData_1;
                var firstItemIndex = _this.autoDataSource.ObligationData.findIndex(function (d) { return d.itemValue == _this.stmtId; });
                if (firstItemIndex > 0)
                    _this.autoDataSource.ObligationData.unshift(_this.autoDataSource.ObligationData.splice(firstItemIndex, 1)[0]);
                _this.entity.statementIdData = _this.getItemDataFromContainer(_this.autoDataSource.ObligationData, _this.entity.statementId);
            }
            else {
                _this.isLoading = false;
                _this.showMessage(_this.message.lastUserMessage, __WEBPACK_IMPORTED_MODULE_5__common_constants__["a" /* UserMessages */].showMessageTitle, _this.message.userMessages);
                return;
            }
            if (_this.versionId) {
                _this.entity.versionId = _this.versionId;
                if (_this.level == 'E')
                    _this.entity.displayExpression = 10;
                else {
                    if (_this.level == 'M')
                        _this.entity.displayExpression = 11;
                    else
                        _this.entity.displayExpression = 1;
                }
                _this.service.SearchDataForDetail({ nodeType: _this.entity.nodeType, versionId: _this.versionId, displayExpression: _this.entity.displayExpression, minMaxId: _this.minMaxId }, _this.controllerName).subscribe(function (result) {
                    if (result.json().message.status) {
                        _this.setLocalvariables(result.json().entity);
                    }
                });
            }
            else {
                _this.getInputfocusElem();
            }
        }, function (errData) { _this.isLoading = false; });
    };
    SetupStmtItemHierExpressionComponent.prototype.setLocalvariables = function (resultEntity) {
        this.entity.itemHierExpressionEntity = resultEntity.itemHierExpressionEntity;
        this.getInputfocusElem();
        if (this.entity.itemHierExpressionEntity && this.entity.itemHierExpressionEntity.expressionId && this.entity.itemHierExpressionEntity.expressionId > 0)
            this.entity.flag = this.entity.Flag = this.ActionFlags.Update;
        else {
            this.entity.flag = this.entity.Flag = this.ActionFlags.Add;
            this.entity.itemHierExpressionEntity.expressionId = null;
        }
        this.isLoading = false;
    };
    SetupStmtItemHierExpressionComponent.prototype.onExpressionFunctionChange = function (value) {
        this.entity.expressionFunctionId = value ? value : null;
        this.entity.expressionFunctionData = this.getItemDataFromContainer(this.autoDataSource.expressionFunctionTypeData, value);
    };
    SetupStmtItemHierExpressionComponent.prototype.onExpressionOperatorChange = function (value) {
        this.entity.expressionOperatorId = value ? value : null;
        this.entity.expressionOperatorData = this.getItemDataFromContainer(this.autoDataSource.expressionOperatorTypeData, value);
    };
    SetupStmtItemHierExpressionComponent.prototype.onObligationChange = function (value) {
        this.entity.statementId = value ? value : null;
        this.entity.statementIdData = this.getItemDataFromContainer(this.autoDataSource.ObligationData, value);
    };
    SetupStmtItemHierExpressionComponent.prototype.onClickClear = function () {
        this.entity.itemHierExpressionEntity.expression = "";
        this.entity.extraStmtIds = this.entity.extraObligations = "";
    };
    SetupStmtItemHierExpressionComponent.prototype.closeChild = function () {
        this.onclickCancel.emit();
    };
    SetupStmtItemHierExpressionComponent.prototype.onClickSave = function () {
        var _this = this;
        if (this.verifyExp()) {
            this.isLoading = true;
            this.disableSaveButton = true;
            this.entity.itemHierExpressionEntity.type = this.level;
            this.service.SearchDataForDetail({ nodeType: this.entity.nodeType, statementId: this.stmtId, expression: this.entity.itemHierExpressionEntity.itemStr.replace(/\+/gi, '%252b') }, this.controllerName).subscribe(function (result) {
                if (result.json().message.status && result.json().entity.itemHierExpressionEntity) {
                    _this.showMessage("The following items are not valid. " + "</br>" + result.json().entity.itemHierExpressionEntity.failedItemCode, __WEBPACK_IMPORTED_MODULE_5__common_constants__["a" /* UserMessages */].showMessageTitle, null);
                    _this.isLoading = false;
                }
                else {
                    if (_this.entity.itemHierExpressionEntity.expression && _this.entity.itemHierExpressionEntity.expression.trim()) {
                        if (_this.entity.itemHierExpressionEntity.itemStr) {
                            _this.entity.itemHierExpressionEntity.expressionItem = _this.entity.itemHierExpressionEntity.itemStr.split(_this.entity.statementId.toString() + '.').join('');
                            _this.entity.itemHierExpressionEntity.expressionItem = _this.entity.itemHierExpressionEntity.expressionItem.slice(0, _this.entity.itemHierExpressionEntity.expressionItem.lastIndexOf('|'));
                        }
                        _this.service.InsertUpdateData(_this.entity, _this.controllerName).subscribe(function (result) {
                            _this.message = result.json();
                            if (_this.message.status) {
                                _this.onSaveSuccess.emit(_this.message);
                            }
                            else {
                                _this.showMessage(_this.message.lastUserMessage, __WEBPACK_IMPORTED_MODULE_5__common_constants__["a" /* UserMessages */].showMessageTitle, _this.message.userMessages);
                                _this.disableSaveButton = false;
                            }
                            _this.disableSaveButton = false;
                            _this.isLoading = false;
                        }, function (error) { this.isLoading = false; });
                    }
                    else {
                        _this.entity.itemHierExpressionEntity.expression = null;
                        _this.service.DeleteByEntity(_this.entity, _this.controllerName).subscribe(function (result) {
                            _this.message = result.json();
                            if (_this.message.status) {
                                _this.onSaveSuccess.emit(_this.message);
                            }
                            else {
                                _this.showMessage(_this.message.lastUserMessage, __WEBPACK_IMPORTED_MODULE_5__common_constants__["a" /* UserMessages */].showMessageTitle, _this.message.userMessages);
                                _this.disableSaveButton = false;
                            }
                            _this.disableSaveButton = false;
                            _this.isLoading = false;
                        }, function (error) { this.isLoading = false; });
                    }
                }
            });
        }
    };
    SetupStmtItemHierExpressionComponent.prototype.insertAtCaret = function (oField, text) {
        if (oField.value !== '' && oField.value !== null && oField.value !== undefined && oField.selectionStart && this.caretPosition > 0) {
            oField.value = oField.value.substring(0, this.caretPosition) + ' ' + text + (oField.value.substring(oField.selectionEnd, oField.value.length).length !== 0 ? (' ' + oField.value.substring(oField.selectionEnd, oField.value.length) + ' ') : '');
            oField.selectionStart = oField.selectionEnd = oField.value.length;
        }
        else {
            oField.value = text + ' ';
        }
        this.entity.itemHierExpressionEntity.expression = oField.value;
        this.getInputfocusElem();
    };
    SetupStmtItemHierExpressionComponent.prototype.onApplyClick = function (type, oField) {
        var text = '';
        var fieldValue = oField.value;
        if (type === "I")
            text = 'GL.' + (this.entity.expItemCode ? this.entity.expItemCode : ' ');
        else {
            text = this.entity.statementId != this.stmtId ? (this.entity.statementIdData + '.' + (this.entity.expStatementItemCode ? this.entity.expStatementItemCode : ' ')) : (this.entity.expStatementItemCode ? this.entity.expStatementItemCode : ' ');
            if (this.entity.statementId != this.stmtId) {
                this.entity.extraStmtIds = this.entity.extStmtId + this.entity.statementId + '|';
                this.entity.extraObligations = this.entity.extObligation + this.entity.statementIdData + '|';
            }
        }
        if (fieldValue.search(/SUM/i) != -1 || fieldValue.search(/MIN/i) != -1 || fieldValue.search(/MAX/i) != -1 || fieldValue.search(/INTEGER/i) != -1)
            text = text + ",";
        this.insertAtCaret(oField, text);
        this.storeCaret(oField);
    };
    SetupStmtItemHierExpressionComponent.prototype.storeCaret = function (oField) {
        if (oField.selectionStart || oField.selectionStart == '0') {
            this.caretPosition = oField.selectionStart;
        }
    };
    SetupStmtItemHierExpressionComponent.prototype.openFlyoffSearch = function (mode) {
        this.flyOffMode = mode;
    };
    SetupStmtItemHierExpressionComponent.prototype.postClearFlyOffSearch = function (source) {
        switch (source) {
            case "S":
                this.entity.expStatementItemCode = null;
                break;
            case "I":
                this.entity.expItemCode = null;
                break;
            default: break;
        }
    };
    SetupStmtItemHierExpressionComponent.prototype.onClickflyoff = function (e) {
        this.tempFlyoffRow = e;
    };
    SetupStmtItemHierExpressionComponent.prototype.ondblClickflyoff = function (e) {
        switch (this.flyOffMode) {
            case "S":
                this.entity.expStatementItemCode = e.dataItem.statementItemCode.trim();
                break;
            case "I":
                this.entity.expItemCode = e.dataItem.itemCode.trim();
                break;
            default: break;
        }
        this.getInputfocusElem();
        this.closeSearch();
    };
    SetupStmtItemHierExpressionComponent.prototype.closeSearch = function () {
        this.flyOffMode = "";
        this.tempFlyoffRow = null;
    };
    SetupStmtItemHierExpressionComponent.prototype.onFlyOffOk = function () {
        if (!this.tempFlyoffRow) {
            this.showMessage(__WEBPACK_IMPORTED_MODULE_5__common_constants__["a" /* UserMessages */].okselectRecord);
            return;
        }
        this.ondblClickflyoff(this.tempFlyoffRow);
    };
    SetupStmtItemHierExpressionComponent.prototype.onVerifyClick = function () {
        var _this = this;
        if (this.verifyExp()) {
            if (this.entity.itemHierExpressionEntity.itemStr) {
                this.disableSaveButton = true;
                this.isLoading = true;
                this.service.SearchDataForDetail({ nodeType: this.entity.nodeType, statementId: this.stmtId, expression: this.entity.itemHierExpressionEntity.itemStr.replace(/\+/gi, '%252b') }, this.controllerName).subscribe(function (result) {
                    if (result.json().message.status && result.json().entity.itemHierExpressionEntity)
                        _this.showMessage("The following items are not valid. " + "</br>" + result.json().entity.itemHierExpressionEntity.failedItemCode, __WEBPACK_IMPORTED_MODULE_5__common_constants__["a" /* UserMessages */].showMessageTitle, null);
                    else
                        _this.showMessage("No Errors found in the expression");
                    _this.disableSaveButton = false;
                    _this.isLoading = false;
                }, function (errData) { _this.isLoading = false; _this.disableSaveButton = false; });
            }
            else
                this.showMessage("No Errors found in the expression");
        }
    };
    SetupStmtItemHierExpressionComponent.prototype.trimbracespaces = function (strExpr) {
        var intI = 0;
        while (intI < strExpr.length) {
            var ch = strExpr.substr(intI, 1);
            switch (ch) {
                case "(":
                case ")":
                    for (var intBraceCtr = intI + 1; intBraceCtr < strExpr.length; intBraceCtr++) {
                        if (strExpr.substr(intBraceCtr - 1, 1).trim() != "") {
                            if (strExpr.substr(intBraceCtr - 1, 1).trim() == ch) {
                                var strTmp1 = strExpr.substr(0, intI + 1);
                                var strTmp2 = strExpr.substr(intBraceCtr, strExpr.length);
                                strExpr = strTmp1 + strTmp2 + " ";
                                var intTmpCnt = (intBraceCtr - intI) - 1;
                                if (intTmpCnt > 0)
                                    intI = intI + intTmpCnt;
                                break;
                            }
                            else
                                break;
                        }
                    }
            }
            intI = intI + 1;
        }
        return strExpr;
    };
    SetupStmtItemHierExpressionComponent.prototype.verifyExp = function () {
        //if (!this.entity.itemHierExpressionEntity.expression || (this.entity.itemHierExpressionEntity.expression && this.entity.itemHierExpressionEntity.expression.trim() == ""))
        //    return false;
        var functionArr = [];
        var VariableArr = [];
        var OperatorArr = [];
        var LPerenArr = [];
        var RPerenArr = [];
        var ConjunctionArr = [];
        var OperandArr = [];
        functionArr[0] = "notused";
        VariableArr[0] = "notused";
        OperatorArr[0] = "notused";
        LPerenArr[0] = "notused";
        RPerenArr[0] = "notused";
        ConjunctionArr[0] = "notused";
        OperandArr[0] = "notused";
        this.entity.itemHierExpressionEntity.expression = this.trimbracespaces(this.entity.itemHierExpressionEntity.expression);
        this.entity.itemHierExpressionEntity.expression = this.entity.itemHierExpressionEntity.expression.replace("  ", " ").replace("  ", " ");
        this.entity.itemHierExpressionEntity.expression = this.entity.itemHierExpressionEntity.expression.trim();
        this.entity.itemHierExpressionEntity.expression = this.entity.itemHierExpressionEntity.expression + " ";
        if (this.entity.itemHierExpressionEntity.expression.indexOf(",") > -1) {
            var tmpexprarray = this.entity.itemHierExpressionEntity.expression.trimRight().split(",");
            this.entity.itemHierExpressionEntity.expression = "";
            for (var intI = 0; intI < tmpexprarray.length; intI++) {
                if (intI != tmpexprarray.length - 1)
                    this.entity.itemHierExpressionEntity.expression = this.entity.itemHierExpressionEntity.expression + tmpexprarray[intI].trim() + " , ";
                else
                    this.entity.itemHierExpressionEntity.expression = this.entity.itemHierExpressionEntity.expression + tmpexprarray[intI].trim() + " ";
            }
        }
        if (this.entity.itemHierExpressionEntity.expression.indexOf("(") > -1) {
            var tmpexprarray = this.entity.itemHierExpressionEntity.expression.trimRight().split("(");
            this.entity.itemHierExpressionEntity.expression = "";
            for (var intI = 0; intI < tmpexprarray.length; intI++) {
                if (intI != tmpexprarray.length - 1) {
                    if (this.entity.itemHierExpressionEntity.expression == "")
                        this.entity.itemHierExpressionEntity.expression = this.entity.itemHierExpressionEntity.expression.trimRight() + tmpexprarray[intI].trim() + " ( ";
                    else
                        this.entity.itemHierExpressionEntity.expression = this.entity.itemHierExpressionEntity.expression + tmpexprarray[intI].trim() + " ( ";
                }
                else
                    this.entity.itemHierExpressionEntity.expression = this.entity.itemHierExpressionEntity.expression + tmpexprarray[intI].trim() + " ";
            }
        }
        if (this.entity.itemHierExpressionEntity.expression.indexOf(")") > -1) {
            var tmpexprarray = this.entity.itemHierExpressionEntity.expression.trimRight().split(")");
            this.entity.itemHierExpressionEntity.expression = "";
            for (var intI = 0; intI < tmpexprarray.length; intI++) {
                if (intI != tmpexprarray.length - 1) {
                    if (this.entity.itemHierExpressionEntity.expression == "")
                        this.entity.itemHierExpressionEntity.expression = this.entity.itemHierExpressionEntity.expression.trimRight() + tmpexprarray[intI].trim() + " ) ";
                    else
                        this.entity.itemHierExpressionEntity.expression = this.entity.itemHierExpressionEntity.expression + tmpexprarray[intI].trim() + " ) ";
                }
                else
                    this.entity.itemHierExpressionEntity.expression = this.entity.itemHierExpressionEntity.expression + tmpexprarray[intI].trim() + " ";
            }
        }
        this.entity.itemHierExpressionEntity.expression = this.entity.itemHierExpressionEntity.expression.replace("  ", " ").replace("  ", " ");
        if (this.entity.itemHierExpressionEntity.expression.split('(').length != this.entity.itemHierExpressionEntity.expression.split(')').length) {
            this.showMessage("Opening braces and Closing braces do not match");
            return false;
        }
        var exprarray = this.entity.itemHierExpressionEntity.expression.trimRight().split(" ");
        var blnOpenPeren = false;
        var blnLperenExists = false;
        var breakFor = false;
        for (var intI = 0; intI < exprarray.length && !breakFor; intI++) {
            switch (exprarray[intI].trim().toUpperCase()) {
                case "IF":
                case "THEN":
                case "ELSE":
                case "TODAY":
                case "CURRENT_PERIOD":
                case "CURRENT_MONTH":
                case "MONTH":
                case "DAY":
                case "YEAR":
                    if (functionArr.join(",").indexOf(exprarray[intI].trim().toUpperCase()) > -1) {
                        this.showMessage(exprarray[intI].trim().toUpperCase() + " should be only once in the expression");
                        return false;
                    }
                    functionArr[functionArr.length] = exprarray[intI].trim().toUpperCase();
                    var blnPrev = "FUNC";
                    break;
                case "+":
                case "-":
                case "*":
                case "/":
                case "=":
                case ">":
                case "<":
                case ">=":
                case "<=":
                case "!=":
                    OperatorArr[OperatorArr.length] = exprarray[intI];
                    if (blnPrev == "FUNC" && functionArr[functionArr.length - 1] != "TODAY" && functionArr[functionArr.length - 1] != "CURRENT_PERIOD" && functionArr[functionArr.length - 1] != "CURRENT_MONTH") {
                        this.showMessage(functionArr[functionArr.length - 1] + " has to be followed by a variable");
                        return false;
                    }
                    blnPrev = "OPR";
                    break;
                case "AND":
                case "OR":
                    ConjunctionArr[ConjunctionArr.length] = exprarray[intI];
                    blnPrev = "CONJ";
                    OperatorArr[OperatorArr.length] = "blank";
                    functionArr[functionArr.length] = "blank";
                    break;
                default:
                    if (exprarray[intI].substr(0, 1) == "(") {
                        LPerenArr[LPerenArr.length] = exprarray[intI];
                        RPerenArr[RPerenArr.length] = "blank";
                        functionArr[functionArr.length] = "blank";
                        ConjunctionArr[ConjunctionArr.length] = "blank";
                        blnPrev = "lperen";
                        blnOpenPeren = true;
                        blnLperenExists = true;
                    }
                    else if (exprarray[intI].substr(0, 1) == ")") {
                        RPerenArr[RPerenArr.length] = exprarray[intI];
                        blnOpenPeren = false;
                        if (functionArr.join(",").indexOf("IF") > -1) {
                            if (intI + 1 <= exprarray.length) {
                                if (exprarray[intI + 1] == "+" || exprarray[intI + 1] == "-" || exprarray[intI + 1] == "*" || exprarray[intI + 1] == "/" || exprarray[intI + 1] == "=" || exprarray[intI + 1] == ">" || exprarray[intI + 1] == "<" || exprarray[intI + 1] == ">=" || exprarray[intI + 1] == "<=" || exprarray[intI + 1] == "!=") {
                                    functionArr[functionArr.length] = "blank";
                                    LPerenArr[LPerenArr.length] = "blank";
                                    RPerenArr[RPerenArr.length] = "blank";
                                }
                            }
                        }
                        blnPrev = "rperen";
                    }
                    else if (exprarray[intI].trim().toUpperCase() == "SUM" || exprarray[intI].trim().toUpperCase() == "MIN" || exprarray[intI].trim().toUpperCase() == "MAX" || exprarray[intI].trim().toUpperCase() == "TODAY") {
                        functionArr[0] = "notused";
                        functionArr[1] = exprarray[intI].trim().toUpperCase();
                        var stractualexpr = exprarray.join(" ");
                        var intStartPerenPos = 0;
                        var intEndPerenPos = 0;
                        for (var intpostion = 0; intpostion < stractualexpr.trim().length; intpostion++) {
                            if (stractualexpr.substr(intpostion, 1) == "(") {
                                LPerenArr[LPerenArr.length] = "(";
                                intStartPerenPos = intpostion + 1;
                            }
                            else if (stractualexpr.substr(intpostion, 1) == ")")
                                intEndPerenPos = intpostion;
                        }
                        var strSumvars = stractualexpr.substr(intStartPerenPos, Math.abs(intEndPerenPos - intStartPerenPos));
                        strSumvars = strSumvars.trim().split(",");
                        VariableArr[0] = "notused";
                        for (var intCtr = 0; intCtr < strSumvars.length; intCtr++) {
                            if (strSumvars[intCtr]) {
                                VariableArr[intCtr + 1] = strSumvars[intCtr].trim();
                                RPerenArr[RPerenArr.length] = "blank";
                                ConjunctionArr[ConjunctionArr.length] = ",";
                                RPerenArr[RPerenArr.length] = ")";
                            }
                        }
                        breakFor = true;
                    }
                    else {
                        if (exprarray[intI].trim().toUpperCase() != "INTEGER") {
                            VariableArr[VariableArr.length] = exprarray[intI];
                            blnPrev = "VAR";
                            if (blnOpenPeren) {
                                if (exprarray[intI + 1].substr(0, 1) != ")")
                                    RPerenArr[RPerenArr.length] = "blank";
                                if (exprarray[intI + 1].substr(0, 1) != "(")
                                    RPerenArr[RPerenArr.length] = "blank";
                            }
                        }
                    }
                    break;
            }
        }
        var itemStr = "";
        var curobnbr = "";
        for (var intI = 1; intI < VariableArr.length; intI++) {
            if ((isNaN(VariableArr[intI])) && (!this.validateDate(VariableArr[intI])) && (VariableArr[intI] != "blank")) {
                if (VariableArr[intI].indexOf(".") < 0)
                    VariableArr[intI] = this.stmtId + "." + VariableArr[intI];
                else {
                    curobnbr = VariableArr[intI].substr(0, VariableArr[intI].indexOf("."));
                    if (curobnbr != "GL") {
                        var extobnbr = this.entity.extraObligations.split("|");
                        var extstmtid = this.entity.extraStmtIds.split("|");
                        for (var intJ = 0; intJ < extobnbr.length; intJ++) {
                            if (curobnbr.trim() == extobnbr[intJ].trim()) {
                                var curstmtid = extstmtid[intJ];
                                VariableArr[intI] = curstmtid + "." + VariableArr[intI].substr(VariableArr[intI].indexOf("."), VariableArr[intI].length);
                                break;
                            }
                        }
                    }
                }
                if (itemStr.toUpperCase().indexOf(VariableArr[intI].toUpperCase() + "|") < 0)
                    itemStr = itemStr + VariableArr[intI] + "|";
            }
        }
        this.entity.itemHierExpressionEntity.itemStr = itemStr;
        var itmstrtmp = itemStr.split("|");
        for (var intitmtmp = 0; intitmtmp < itmstrtmp.length; intitmtmp++) {
            var actitm = itmstrtmp[intitmtmp].split(".");
            if (actitm.length >= 1) {
                if (actitm[1] && actitm[1].trim().toUpperCase() == this.itemCode.trim().toUpperCase()) {
                    this.showMessage("An item cannot refer to itself in the expression");
                    return false;
                }
            }
        }
        var maxVal = functionArr.length - 1;
        var tmpVal = VariableArr.length - 1;
        if (maxVal < tmpVal)
            maxVal = tmpVal;
        tmpVal = OperatorArr.length - 1;
        if (maxVal < tmpVal)
            maxVal = tmpVal;
        tmpVal = ConjunctionArr.length - 1;
        if (maxVal < tmpVal)
            maxVal = tmpVal;
        var strFunc = "";
        var strVar = "";
        var strOpr = "";
        var strOprnd = "";
        var strConjunc = "";
        var strline = "";
        var strLPeren = "";
        var nextfuncval = "";
        var nextrperenval = "";
        var strRPeren = "";
        var strPeren = "";
        var exprlineinfo = new Array(maxVal + 1);
        for (var i = 0; i < maxVal + 1; i++)
            exprlineinfo[i] = new Array(7);
        var intoprctr = 1;
        for (var intI = 1; intI < maxVal + 1; intI++) {
            if (intI < functionArr.length)
                strFunc = functionArr[intI];
            else
                strFunc = "blank";
            if (intI < LPerenArr.length)
                strLPeren = LPerenArr[intI];
            else
                strLPeren = "blank";
            if (intI < VariableArr.length) {
                strVar = VariableArr[intI];
                if (!isNaN(VariableArr[intI]) || this.validateDate(VariableArr[intI])) {
                    OperandArr[intI] = strVar;
                    strVar = "blank";
                }
                else {
                    if (intoprctr < OperatorArr.length) {
                        if (intI + 1 < functionArr.length)
                            nextfuncval = functionArr[intI + 1].trim().toUpperCase();
                        else
                            nextfuncval = "BLANK";
                        if (intI < functionArr.length) {
                            if (intI < RPerenArr.length)
                                nextrperenval = RPerenArr[intI].trim().toUpperCase();
                            else
                                nextrperenval = "BLANK";
                        }
                        if ((nextfuncval == "BLANK") && (nextrperenval == "BLANK")) {
                            strOpr = OperatorArr[intoprctr];
                            intoprctr = intoprctr + 1;
                        }
                        else if ((nextrperenval != "BLANK") && (nextfuncval == "BLANK")) {
                            strOpr = OperatorArr[intoprctr];
                            intoprctr = intoprctr + 1;
                        }
                    }
                    else
                        strOpr = "blank";
                }
            }
            else
                strVar = "blank";
            if (intI < OperandArr.length) {
                strOprnd = OperandArr[intI] ? OperandArr[intI] : "blank";
                if (strOpr == "") {
                    if (intoprctr < OperatorArr.length) {
                        if (intI + 1 < functionArr.length) {
                            nextfuncval = functionArr[intI + 1].trim().toUpperCase();
                        }
                        if (intI < functionArr.length) {
                            if (intI < RPerenArr.length)
                                nextrperenval = RPerenArr[intI].trim().toUpperCase();
                            else
                                nextrperenval = "blank";
                        }
                        if ((nextfuncval == "BLANK") && (nextrperenval == "BLANK")) {
                            strOpr = OperatorArr[intoprctr];
                            intoprctr = intoprctr + 1;
                        }
                        else if ((nextrperenval != "BLANK") && (nextfuncval == "BLANK")) {
                            strOpr = OperatorArr[intoprctr];
                            intoprctr = intoprctr + 1;
                        }
                        else if (strVar == "blank" && strline == "") {
                            strOpr = OperatorArr[intoprctr];
                            intoprctr = intoprctr + 1;
                        }
                        else
                            strOpr = "blank";
                    }
                }
                else
                    strOprnd = "blank";
            }
            if (intI < RPerenArr.length)
                strRPeren = RPerenArr[intI];
            else
                strRPeren = "blank";
            if (intI < ConjunctionArr.length)
                strConjunc = ConjunctionArr[intI];
            else
                strConjunc = "blank";
            strline = strline + strFunc.toUpperCase() + "|" + strLPeren + "|" + strVar + "|" + strOpr + "|" + strOprnd.toUpperCase() + "|" + strRPeren + "|" + strConjunc.toUpperCase() + "|~";
            exprlineinfo[intI][0] = strFunc;
            exprlineinfo[intI][1] = strPeren;
            exprlineinfo[intI][2] = strVar;
            exprlineinfo[intI][3] = strOpr;
            exprlineinfo[intI][4] = strOprnd;
            exprlineinfo[intI][5] = strRPeren;
            exprlineinfo[intI][6] = strConjunc;
            strFunc = "";
            strVar = "";
            strOpr = "";
            strOprnd = "";
            strConjunc = "";
        }
        var variablecount = 0;
        var operatorcount = 0;
        for (var intI = 1; intI < exprlineinfo.length; intI++) {
            if (exprlineinfo[intI][2] != "blank")
                variablecount = variablecount + 1;
            if (exprlineinfo[intI][3] != "blank")
                operatorcount = operatorcount + 1;
        }
        if (exprlineinfo[1][0].trim().toUpperCase() != "SUM" && exprlineinfo[1][0].trim().toUpperCase() != "MIN" && exprlineinfo[1][0].trim().toUpperCase() != "MAX" && exprlineinfo[1][0].trim().toUpperCase() != "TODAY" && exprlineinfo[1][0].trim().toUpperCase() != "INTEGER") {
            if (variablecount != 0 && operatorcount == 0) {
                this.showMessage("Operators missing in the expression");
                return false;
            }
        }
        var blnThenFound = false;
        var blnifExists = false;
        if (functionArr.length > 0) {
            if (functionArr[1] && functionArr[1].toUpperCase() == "IF") {
                blnifExists = true;
                for (var intI = 1; intI < functionArr.length; intI++) {
                    if (functionArr[intI].trim().toUpperCase() == "THEN")
                        blnThenFound = true;
                    if (!blnThenFound && functionArr[intI].toUpperCase() == "ELSE") {
                        this.showMessage("ELSE has to come after THEN");
                        return false;
                    }
                }
                if (OperatorArr.length == 1) {
                    this.showMessage("Operators are missing in the expression");
                    return false;
                }
            }
        }
        if (blnifExists && !blnThenFound) {
            this.showMessage("IF has to be accompanied by a THEN");
            return false;
        }
        var tmpexprstr = this.entity.itemHierExpressionEntity.expression;
        if (VariableArr.length == 1 && tmpexprstr.indexOf("TODAY") < 0 && tmpexprstr.indexOf("CURRENT_PERIOD") < 0 && tmpexprstr.indexOf("CURRENT_MONTH") < 0) {
            this.showMessage("An Expression has to have atleast one item");
            return false;
        }
        if (tmpexprstr.indexOf("CURRENT_MONTH") < 0 && tmpexprstr.indexOf("MONTH") > -1) {
            if (!this.validate_date("MONTH", tmpexprstr))
                return false;
        }
        if (tmpexprstr.indexOf("TODAY") < 0) {
            if (!this.validate_date("DAY", tmpexprstr))
                return false;
        }
        if (!this.validate_date("YEAR", tmpexprstr))
            return false;
        return true;
    };
    SetupStmtItemHierExpressionComponent.prototype.validate_date = function (date_type, tmpexprstr) {
        var search_len;
        search_len = date_type.length;
        var start_pos = tmpexprstr.trim().indexOf(date_type);
        if (start_pos > -1) {
            if (start_pos == 0) {
                this.showMessage(date_type + " () cannot be used in the start of the expression");
                return false;
            }
            if (tmpexprstr.substr(start_pos - 2, 1) != "+" && tmpexprstr.substr(start_pos - 2, 1) != "-") {
                this.showMessage("Operator(+,-) missing between item and " + date_type + " ()");
                return false;
            }
            var tmpstr = tmpexprstr.substr(start_pos + search_len + 3, 7);
            var end_pos = tmpstr.indexOf(")");
            if (end_pos > -1) {
                if (tmpexprstr.substr(start_pos + search_len + 3, end_pos - 1).trim().length > 3 || tmpexprstr.substr(start_pos + search_len + 3, end_pos - 1).trim().length == 0) {
                    this.showMessage("Date increment should range between 1 to 999");
                    return false;
                }
            }
            if (tmpexprstr.substr(start_pos + search_len, 1) != " ") {
                this.showMessage("There has to be a space between " + date_type + " and open bracket");
                return false;
            }
            if (tmpexprstr.substr(start_pos + search_len, 2) != " (") {
                this.showMessage(date_type + " has to be entered as " + date_type + " ( # )");
                return false;
            }
            if (tmpstr.indexOf(")") < 0) {
                this.showMessage(date_type + " has to be entered as " + date_type + " ( # ). \')\' missing");
                return false;
            }
        }
        return true;
    };
    return SetupStmtItemHierExpressionComponent;
}(__WEBPACK_IMPORTED_MODULE_1__common_base_component__["a" /* BaseComponent */]));
__decorate([
    __webpack_require__.i(__WEBPACK_IMPORTED_MODULE_0__angular_component__["n" /* Input */])('stmtId'),
    __metadata("design:type", Object)
], SetupStmtItemHierExpressionComponent.prototype, "stmtId", void 0);
__decorate([
    __webpack_require__.i(__WEBPACK_IMPORTED_MODULE_0__angular_component__["n" /* Input */])('versionId'),
    __metadata("design:type", Object)
], SetupStmtItemHierExpressionComponent.prototype, "versionId", void 0);
__decorate([
    __webpack_require__.i(__WEBPACK_IMPORTED_MODULE_0__angular_component__["n" /* Input */])('level'),
    __metadata("design:type", Object)
], SetupStmtItemHierExpressionComponent.prototype, "level", void 0);
__decorate([
    __webpack_require__.i(__WEBPACK_IMPORTED_MODULE_0__angular_component__["n" /* Input */])('accessControl'),
    __metadata("design:type", Boolean)
], SetupStmtItemHierExpressionComponent.prototype, "accessControl", void 0);
__decorate([
    __webpack_require__.i(__WEBPACK_IMPORTED_MODULE_0__angular_component__["n" /* Input */])('minMaxId'),
    __metadata("design:type", Object)
], SetupStmtItemHierExpressionComponent.prototype, "minMaxId", void 0);
__decorate([
    __webpack_require__.i(__WEBPACK_IMPORTED_MODULE_0__angular_component__["n" /* Input */])('itemCode'),
    __metadata("design:type", Object)
], SetupStmtItemHierExpressionComponent.prototype, "itemCode", void 0);
__decorate([
    __webpack_require__.i(__WEBPACK_IMPORTED_MODULE_0__angular_component__["k" /* Output */])('onSaveSuccess'),
    __metadata("design:type", Object)
], SetupStmtItemHierExpressionComponent.prototype, "onSaveSuccess", void 0);
__decorate([
    __webpack_require__.i(__WEBPACK_IMPORTED_MODULE_0__angular_component__["k" /* Output */])('onDeleteSuccess'),
    __metadata("design:type", Object)
], SetupStmtItemHierExpressionComponent.prototype, "onDeleteSuccess", void 0);
__decorate([
    __webpack_require__.i(__WEBPACK_IMPORTED_MODULE_0__angular_component__["k" /* Output */])('onclickCancel'),
    __metadata("design:type", Object)
], SetupStmtItemHierExpressionComponent.prototype, "onclickCancel", void 0);
SetupStmtItemHierExpressionComponent = __decorate([
    __webpack_require__.i(__WEBPACK_IMPORTED_MODULE_0__angular_component__["g" /* Component */])({
        selector: 'setupstmtItemHier-expression',
        template: __webpack_require__(2152),
        host: { '(window:resize)': 'onWindowResize($event)' }
    }),
    __metadata("design:paramtypes", [typeof (_a = typeof __WEBPACK_IMPORTED_MODULE_0__angular_component__["h" /* Router */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_0__angular_component__["h" /* Router */]) === "function" && _a || Object, typeof (_b = typeof __WEBPACK_IMPORTED_MODULE_2__providers_providers_component__["a" /* AuthenticationService */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_2__providers_providers_component__["a" /* AuthenticationService */]) === "function" && _b || Object, typeof (_c = typeof __WEBPACK_IMPORTED_MODULE_3__kendo_component__["i" /* DialogService */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_3__kendo_component__["i" /* DialogService */]) === "function" && _c || Object, typeof (_d = typeof __WEBPACK_IMPORTED_MODULE_4_ng2_toastr_ng2_toastr__["ToastsManager"] !== "undefined" && __WEBPACK_IMPORTED_MODULE_4_ng2_toastr_ng2_toastr__["ToastsManager"]) === "function" && _d || Object, typeof (_e = typeof __WEBPACK_IMPORTED_MODULE_0__angular_component__["i" /* ViewContainerRef */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_0__angular_component__["i" /* ViewContainerRef */]) === "function" && _e || Object, typeof (_f = typeof __WEBPACK_IMPORTED_MODULE_4_ng2_toastr_ng2_toastr__["ToastOptions"] !== "undefined" && __WEBPACK_IMPORTED_MODULE_4_ng2_toastr_ng2_toastr__["ToastOptions"]) === "function" && _f || Object, typeof (_g = typeof __WEBPACK_IMPORTED_MODULE_2__providers_providers_component__["b" /* ParisDBService */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_2__providers_providers_component__["b" /* ParisDBService */]) === "function" && _g || Object, typeof (_h = typeof __WEBPACK_IMPORTED_MODULE_2__providers_providers_component__["c" /* AutocompleteService */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_2__providers_providers_component__["c" /* AutocompleteService */]) === "function" && _h || Object])
], SetupStmtItemHierExpressionComponent);

var Entity = (function () {
    function Entity() {
        this.nodeType = "Expression";
        this.itemHierExpressionEntity = new ItemHierExpressionEntity();
    }
    return Entity;
}());
var ItemHierExpressionEntity = (function () {
    function ItemHierExpressionEntity() {
    }
    return ItemHierExpressionEntity;
}());
var AutoDataSource = (function () {
    function AutoDataSource() {
        this.expressionOperatorTypeData = [];
        this.ObligationData = [];
        this.expressionFunctionTypeData = [
            { itemValue: "IF", itemData: "IF" },
            { itemValue: "THEN", itemData: "THEN" },
            { itemValue: "ELSE", itemData: "ELSE" },
            { itemValue: "SUM ( ) ", itemData: "SUM" },
            { itemValue: "MIN ( ) ", itemData: "MIN" },
            { itemValue: "MAX ( ) ", itemData: "MAX" },
            { itemValue: "INTEGER ( ) ", itemData: "INTEGER" },
            { itemValue: "TODAY", itemData: "TODAY" },
            { itemValue: "CURRENT_PERIOD", itemData: "CURRENT PERIOD" },
            { itemValue: "CURRENT_MONTH", itemData: "CURRENT MONTH" },
            { itemValue: "DAY ( ) ", itemData: "DAY" },
            { itemValue: "MONTH ( ) ", itemData: "MONTH" },
            { itemValue: "YEAR ( ) ", itemData: "YEAR" }
        ];
    }
    return AutoDataSource;
}());
var _a, _b, _c, _d, _e, _f, _g, _h;


/***/ }),

/***/ 1958:
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "a", function() { return ItmHieGetCellComponent; });
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_0__angular_component__ = __webpack_require__(46);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_1__kendo_component__ = __webpack_require__(69);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_2__common_base_component__ = __webpack_require__(17);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_3__providers_providers_component__ = __webpack_require__(9);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_4_ng2_toastr_ng2_toastr__ = __webpack_require__(12);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_4_ng2_toastr_ng2_toastr___default = __webpack_require__.n(__WEBPACK_IMPORTED_MODULE_4_ng2_toastr_ng2_toastr__);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_5__common_constants__ = __webpack_require__(14);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_6_rxjs_observable_forkJoin__ = __webpack_require__(97);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_6_rxjs_observable_forkJoin___default = __webpack_require__.n(__WEBPACK_IMPORTED_MODULE_6_rxjs_observable_forkJoin__);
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







var ItmHieGetCellComponent = (function (_super) {
    __extends(ItmHieGetCellComponent, _super);
    function ItmHieGetCellComponent(_router, aservice, _message, toastr, vcr, toastrOptions, service, zone, autoservice) {
        var _this = _super.call(this, _router, aservice, _message, toastr, vcr, toastrOptions, service) || this;
        _this._router = _router;
        _this.aservice = aservice;
        _this._message = _message;
        _this.toastr = toastr;
        _this.vcr = vcr;
        _this.toastrOptions = toastrOptions;
        _this.service = service;
        _this.zone = zone;
        _this.autoservice = autoservice;
        _this.onSaveSuccess = new __WEBPACK_IMPORTED_MODULE_0__angular_component__["j" /* EventEmitter */]();
        _this.onDeleteSuccess = new __WEBPACK_IMPORTED_MODULE_0__angular_component__["j" /* EventEmitter */]();
        _this.onclickCancel = new __WEBPACK_IMPORTED_MODULE_0__angular_component__["j" /* EventEmitter */]();
        _this.isOpenedSearch = false;
        _this.flyOffMode = '';
        _this.entity = new Entity();
        _this.autoDataSource = new AutoDataSource();
        _this.controllerName = "SetupStmtItemHierarchy";
        return _this;
    }
    ItmHieGetCellComponent.prototype.ngOnInit = function () {
        this.setEntity();
        this.fillAutocomplete();
    };
    ItmHieGetCellComponent.prototype.setEntity = function () {
        var selectedItemHierNode = localStorage.getItem("selectedSetupStmtItemHierarchy") ? JSON.parse(localStorage.getItem("selectedSetupStmtItemHierarchy")) : null;
        var selectedStmtNode = localStorage.getItem("selectedSetupStmtNode") ? JSON.parse(localStorage.getItem("selectedSetupStmtNode")) : null;
        var searchModelContract = JSON.parse(localStorage.getItem("selectedContractGroup"));
        this.entity.nodeType = selectedItemHierNode.nodeType;
        this.entity.nodeId = selectedItemHierNode.nodeId;
        this.entity.nodeId1 = selectedItemHierNode.nodeId1;
        this.entity.nodeParentId1 = selectedItemHierNode.nodeParentId1;
        this.entity.statementId = selectedStmtNode.rootId;
        this.entity.contractId = searchModelContract.contractId;
        this.entity.versionId = this.versionId;
        this.entity.groupId = searchModelContract.groupId;
        this.entity.groupName = searchModelContract.contractGroupName;
        this.entity.flag = this.entity.Flag = this.mode == "Add" ? this.ActionFlags.Add : this.ActionFlags.Update;
        this.entity.itemHierarchyGetCellEntity.effectiveDateFormatted = searchModelContract.effectiveDate;
        this.entity.itemHierarchyGetCellEntity.effectiveDate = this.ConvertToDateFormat(this.entity.itemHierarchyGetCellEntity.effectiveDateFormatted);
    };
    ItmHieGetCellComponent.prototype.fillAutocomplete = function () {
        var _this = this;
        this.isLoading = true;
        __webpack_require__.i(__WEBPACK_IMPORTED_MODULE_6_rxjs_observable_forkJoin__["forkJoin"])([
            this.autoservice.GetListItemData({ ItemData: this.entity.statementId, ItemValue: this.entity.groupId }, __WEBPACK_IMPORTED_MODULE_5__common_constants__["h" /* ApiActionName */].GetObligationIdList),
            this.autoservice.GetListItemData({ ItemData: null, ItemValue: this.entity.statementId }, __WEBPACK_IMPORTED_MODULE_5__common_constants__["h" /* ApiActionName */].GetStmtColumnList),
            this.autoservice.GetListItemData({ ItemData: null, ItemValue: this.entity.statementId }, __WEBPACK_IMPORTED_MODULE_5__common_constants__["h" /* ApiActionName */].GetScheduleAList),
            this.autoservice.GetListItemData({ ItemData: null, ItemValue: null }, __WEBPACK_IMPORTED_MODULE_5__common_constants__["h" /* ApiActionName */].GetEndingAsOfList),
        ]).subscribe(function (results) {
            _this.autoDataSource.obligationIdList = results[0].json();
            _this.autoDataSource.columnList = results[1].json();
            _this.autoDataSource.scheduleAList = results[2].json();
            _this.autoDataSource.endingasofList = results[3].json();
            if (_this.mode != "Add") {
                _this.service.SearchDataForDetail({ versionId: _this.entity.versionId, nodeType: _this.entity.nodeType }, _this.controllerName).subscribe(function (result) {
                    if (result.json().message.status) {
                        _this.setLocalvariables(result.json().entity);
                    }
                });
            }
            else
                _this.isLoading = false;
        }, function (errData) { _this.isLoading = false; });
    };
    ItmHieGetCellComponent.prototype.setLocalvariables = function (resultEntity) {
        this.entity.itemHierarchyGetCellEntity = resultEntity.itemHierarchyGetCellEntity;
        this.entity.versionId = this.versionId;
        this.entity.itemHierarchyGetCellEntity.effectiveDate = this.ConvertToDateFormat(resultEntity.itemHierarchyGetCellEntity.effectiveDateFormatted);
        this.entity.itemHierarchyGetCellEntity.expirationDate = this.ConvertToDateFormat(resultEntity.itemHierarchyGetCellEntity.expirationDateFormatted);
        this.entity.itemHierarchyGetCellEntity.cellStatementId = resultEntity.itemHierarchyGetCellEntity.cellStatementId;
        this.entity.itemHierarchyGetCellEntity.cellColumnContentCode = resultEntity.itemHierarchyGetCellEntity.cellColumnContentCode;
        this.entity.itemHierarchyGetCellEntity.scheduleDesc = this.getItemDataFromContainer(this.autoDataSource.scheduleAList, resultEntity.itemHierarchyGetCellEntity.reportAsSchdAColumn);
        this.entity.itemHierarchyGetCellEntity.monthDesc = this.getItemDataFromContainer(this.autoDataSource.endingasofList, resultEntity.itemHierarchyGetCellEntity.asofMonth);
        this.getObligationList(this.entity.itemHierarchyGetCellEntity.cellStatementId);
        this.getColumnList(this.entity.itemHierarchyGetCellEntity.cellStatementId);
        this.getInputfocusElem();
        this.isLoading = false;
    };
    ItmHieGetCellComponent.prototype.onContractGroupChange = function (value) {
        this.entity.groupName = value === '' ? null : value;
    };
    ItmHieGetCellComponent.prototype.openFlyoffSearch = function (mode) {
        this.flyOffMode = mode;
    };
    ItmHieGetCellComponent.prototype.closeSearch = function () {
        this.flyOffMode = "";
        this.tempFlyoffRow = null;
    };
    ItmHieGetCellComponent.prototype.onClickFlyoff = function (e) {
        this.tempFlyoffRow = e;
    };
    ItmHieGetCellComponent.prototype.getObligationList = function (cellStatementId) {
        var _this = this;
        this.autoservice.GetListItemData({ ItemData: cellStatementId ? cellStatementId : this.entity.statementId, ItemValue: this.entity.groupId }, "GetObligationIdList").subscribe(function (result) {
            _this.isLoading = false;
            _this.autoDataSource.obligationIdList = result.json();
            _this.entity.itemHierarchyGetCellEntity.obligationDesc = _this.getItemDataFromContainer(_this.autoDataSource.obligationIdList, _this.entity.itemHierarchyGetCellEntity.cellStatementId);
        }, function (errData) { _this.isLoading = false; });
    };
    ItmHieGetCellComponent.prototype.getColumnList = function (cellStatementId) {
        var _this = this;
        this.autoservice.GetListItemData({ ItemData: null, ItemValue: cellStatementId ? cellStatementId : this.entity.statementId }, __WEBPACK_IMPORTED_MODULE_5__common_constants__["h" /* ApiActionName */].GetStmtColumnList).subscribe(function (result) {
            _this.isLoading = false;
            _this.autoDataSource.columnList = result.json();
            _this.entity.itemHierarchyGetCellEntity.columnDesc = _this.getItemDataFromContainer(_this.autoDataSource.columnList, _this.entity.itemHierarchyGetCellEntity.cellColumnContentCode);
        }, function (errData) { _this.isLoading = false; });
    };
    ItmHieGetCellComponent.prototype.ondblClickflyoff = function (e) {
        switch (this.flyOffMode) {
            case "contractgroup":
                this.entity.groupId = e.dataItem.contractGroupId;
                this.entity.itemHierarchyGetCellEntity.cellStatementGroupDescription = e.dataItem.contractGroupName;
                this.getObligationList(this.entity.itemHierarchyGetCellEntity.cellStatementId);
                this.getColumnList(this.entity.itemHierarchyGetCellEntity.cellStatementId);
                break;
            case "item":
                this.entity.itemHierarchyGetCellEntity.cellItemCode = e.dataItem.statementItemCode;
                break;
            default: break;
        }
        this.getInputfocusElem();
        this.closeSearch();
    };
    ItmHieGetCellComponent.prototype.postClearFlyOffSearch = function (source) {
        switch (source) {
            case "contractgroup":
                this.entity.groupId = null;
                this.entity.itemHierarchyGetCellEntity.cellStatementGroupDescription = null;
                break;
            case "item":
                this.entity.itemHierarchyGetCellEntity.cellItemCode = null;
                break;
            default: break;
        }
    };
    ItmHieGetCellComponent.prototype.onFlyOffOk = function () {
        if (!this.tempFlyoffRow) {
            this.showMessage(__WEBPACK_IMPORTED_MODULE_5__common_constants__["a" /* UserMessages */].okselectRecord);
            return;
        }
        this.ondblClickflyoff(this.tempFlyoffRow);
    };
    ItmHieGetCellComponent.prototype.onChangeEffectiveDate = function (value) {
        this.entity.itemHierarchyGetCellEntity.effectiveDate = value;
        this.entity.itemHierarchyGetCellEntity.effectiveDateFormatted = value ? this.ConvertToStringDateFormatFullLength(value) : null;
    };
    ItmHieGetCellComponent.prototype.onClearEffectiveDate = function () {
        this.entity.itemHierarchyGetCellEntity.effectiveDate = this.entity.itemHierarchyGetCellEntity.effectiveDateFormatted = undefined;
    };
    ItmHieGetCellComponent.prototype.onChangeExpirationDate = function (value) {
        this.entity.itemHierarchyGetCellEntity.expirationDate = value;
        this.entity.itemHierarchyGetCellEntity.expirationDateFormatted = value ? this.ConvertToStringDateFormatFullLength(value) : null;
    };
    ItmHieGetCellComponent.prototype.onClearExpirationDate = function () {
        this.entity.itemHierarchyGetCellEntity.expirationDate = this.entity.itemHierarchyGetCellEntity.expirationDateFormatted = undefined;
    };
    ItmHieGetCellComponent.prototype.onobligationIdChange = function (value) {
        this.entity.itemHierarchyGetCellEntity.cellStatementId = value ? value : null;
        this.entity.itemHierarchyGetCellEntity.obligationDesc = this.getItemDataFromContainer(this.autoDataSource.obligationIdList, value);
    };
    ItmHieGetCellComponent.prototype.oncolumnChange = function (value) {
        this.entity.itemHierarchyGetCellEntity.cellColumnContentCode = value ? value : null;
        this.entity.itemHierarchyGetCellEntity.columnDesc = this.getItemDataFromContainer(this.autoDataSource.columnList, value);
    };
    ItmHieGetCellComponent.prototype.onscheduleAChange = function (value) {
        this.entity.itemHierarchyGetCellEntity.reportAsSchdAColumn = value ? value : null;
        this.entity.itemHierarchyGetCellEntity.scheduleDesc = this.getItemDataFromContainer(this.autoDataSource.scheduleAList, value);
    };
    ItmHieGetCellComponent.prototype.asofMonthChange = function (value) {
        this.entity.itemHierarchyGetCellEntity.asofMonth = value ? value : null;
        this.entity.itemHierarchyGetCellEntity.monthDesc = this.getItemDataFromContainer(this.autoDataSource.endingasofList, value);
    };
    ItmHieGetCellComponent.prototype.onClickSave = function () {
        var _this = this;
        if (!this.IsAlphaNumeric(this.entity.itemHierarchyGetCellEntity.statementItemCode)) {
            this.showMessage('Item Code accepts only Alpha Numeric').subscribe(function (result) {
                _this.setFocusAfterValidation("getCellItemCode", "HTML");
            });
            return;
        }
        if (this.entity.itemHierarchyGetCellEntity.effectiveDate && !this.isValidDateRange("Effective Date", this.entity.itemHierarchyGetCellEntity.effectiveDate))
            return;
        if (this.entity.itemHierarchyGetCellEntity.expirationDate && !this.isValidDateRange("Expiration Date", this.entity.itemHierarchyGetCellEntity.expirationDate))
            return;
        if (!this.validateDate(this.entity.itemHierarchyGetCellEntity.expirationDateFormatted)) {
            if (this.entity.itemHierarchyGetCellEntity.expirationDateFormatted == __WEBPACK_IMPORTED_MODULE_5__common_constants__["i" /* Formats */].DatePlaceHolder)
                this.entity.itemHierarchyGetCellEntity.expirationDateFormatted = null;
            else {
                this.showMessage("Invalid Expiration Date ").subscribe(function (result) {
                    _this.setFocusAfterValidation("ExpirationDate");
                });
                return;
            }
        }
        if (this.entity.itemHierarchyGetCellEntity.effectiveDate && this.entity.itemHierarchyGetCellEntity.expirationDate && this.entity.itemHierarchyGetCellEntity.expirationDate < this.entity.itemHierarchyGetCellEntity.effectiveDate) {
            this.showMessage(__WEBPACK_IMPORTED_MODULE_5__common_constants__["a" /* UserMessages */].ExpirationDateError).subscribe(function (result) {
                _this.setFocusAfterValidation("ExpirationDate");
            });
            return;
        }
        this.isLoading = true;
        this.disableSaveButton = true;
        this.service.InsertUpdateData(this.entity, this.controllerName).subscribe(function (result) {
            _this.message = result.json();
            if (_this.message.status) {
                _this.message.itemCode = _this.entity.itemHierarchyGetCellEntity.statementItemCode;
                _this.onSaveSuccess.emit(_this.message);
            }
            else {
                _this.showMessage(_this.message.lastUserMessage, __WEBPACK_IMPORTED_MODULE_5__common_constants__["a" /* UserMessages */].showMessageTitle, _this.message.userMessages);
                _this.disableSaveButton = false;
            }
            _this.isLoading = false;
        }, function (error) { this.isLoading = false; this.disableSaveButton = false; });
    };
    ItmHieGetCellComponent.prototype.onClickDelete = function () {
        var _this = this;
        if (this.mode == "Delete") {
            this.showConfirmation('Do you want to delete the selected Cell?').subscribe(function (result) {
                _this.confirmResult = result;
                if (_this.confirmResult.value) {
                    _this.isLoading = true;
                    _this.service.SearchDataForDetail({ statementId: _this.entity.statementId, nodeType: "ItemDeletion", itemCode: _this.itemCode, Indicator: 1 }, _this.controllerName).subscribe(function (result) {
                        if (!result.json().message.status) {
                            _this.showDependency = true;
                            _this.isLoading = false;
                        }
                        else
                            _this.service.DeleteByEntity(_this.entity, _this.controllerName).subscribe(function (result) {
                                _this.onDeleteSuccess.emit(result.json());
                                _this.isLoading = false;
                            }, function (error) { this.isLoading = false; });
                    }, function (error) { this.isLoading = false; });
                }
            });
        }
        else
            this.closeChild();
    };
    ItmHieGetCellComponent.prototype.onClickClose = function () {
        this.showDependency = false;
    };
    ItmHieGetCellComponent.prototype.closeChild = function () {
        this.onclickCancel.emit();
    };
    return ItmHieGetCellComponent;
}(__WEBPACK_IMPORTED_MODULE_2__common_base_component__["a" /* BaseComponent */]));
__decorate([
    __webpack_require__.i(__WEBPACK_IMPORTED_MODULE_0__angular_component__["n" /* Input */])('mode'),
    __metadata("design:type", Object)
], ItmHieGetCellComponent.prototype, "mode", void 0);
__decorate([
    __webpack_require__.i(__WEBPACK_IMPORTED_MODULE_0__angular_component__["n" /* Input */])('versionId'),
    __metadata("design:type", Object)
], ItmHieGetCellComponent.prototype, "versionId", void 0);
__decorate([
    __webpack_require__.i(__WEBPACK_IMPORTED_MODULE_0__angular_component__["n" /* Input */])('kpScrollHeight'),
    __metadata("design:type", Object)
], ItmHieGetCellComponent.prototype, "kpScrollHeight", void 0);
__decorate([
    __webpack_require__.i(__WEBPACK_IMPORTED_MODULE_0__angular_component__["n" /* Input */])('header'),
    __metadata("design:type", Object)
], ItmHieGetCellComponent.prototype, "header", void 0);
__decorate([
    __webpack_require__.i(__WEBPACK_IMPORTED_MODULE_0__angular_component__["n" /* Input */])('itemCode'),
    __metadata("design:type", Object)
], ItmHieGetCellComponent.prototype, "itemCode", void 0);
__decorate([
    __webpack_require__.i(__WEBPACK_IMPORTED_MODULE_0__angular_component__["k" /* Output */])('onSaveSuccess'),
    __metadata("design:type", Object)
], ItmHieGetCellComponent.prototype, "onSaveSuccess", void 0);
__decorate([
    __webpack_require__.i(__WEBPACK_IMPORTED_MODULE_0__angular_component__["k" /* Output */])('onDeleteSuccess'),
    __metadata("design:type", Object)
], ItmHieGetCellComponent.prototype, "onDeleteSuccess", void 0);
__decorate([
    __webpack_require__.i(__WEBPACK_IMPORTED_MODULE_0__angular_component__["k" /* Output */])('onclickCancel'),
    __metadata("design:type", Object)
], ItmHieGetCellComponent.prototype, "onclickCancel", void 0);
ItmHieGetCellComponent = __decorate([
    __webpack_require__.i(__WEBPACK_IMPORTED_MODULE_0__angular_component__["g" /* Component */])({
        selector: 'setupstmtItemHier-getcell',
        template: __webpack_require__(2154),
        host: { '(window:resize)': 'onWindowResize($event)' }
    }),
    __metadata("design:paramtypes", [typeof (_a = typeof __WEBPACK_IMPORTED_MODULE_0__angular_component__["h" /* Router */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_0__angular_component__["h" /* Router */]) === "function" && _a || Object, typeof (_b = typeof __WEBPACK_IMPORTED_MODULE_3__providers_providers_component__["a" /* AuthenticationService */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_3__providers_providers_component__["a" /* AuthenticationService */]) === "function" && _b || Object, typeof (_c = typeof __WEBPACK_IMPORTED_MODULE_1__kendo_component__["i" /* DialogService */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_1__kendo_component__["i" /* DialogService */]) === "function" && _c || Object, typeof (_d = typeof __WEBPACK_IMPORTED_MODULE_4_ng2_toastr_ng2_toastr__["ToastsManager"] !== "undefined" && __WEBPACK_IMPORTED_MODULE_4_ng2_toastr_ng2_toastr__["ToastsManager"]) === "function" && _d || Object, typeof (_e = typeof __WEBPACK_IMPORTED_MODULE_0__angular_component__["i" /* ViewContainerRef */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_0__angular_component__["i" /* ViewContainerRef */]) === "function" && _e || Object, typeof (_f = typeof __WEBPACK_IMPORTED_MODULE_4_ng2_toastr_ng2_toastr__["ToastOptions"] !== "undefined" && __WEBPACK_IMPORTED_MODULE_4_ng2_toastr_ng2_toastr__["ToastOptions"]) === "function" && _f || Object, typeof (_g = typeof __WEBPACK_IMPORTED_MODULE_3__providers_providers_component__["b" /* ParisDBService */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_3__providers_providers_component__["b" /* ParisDBService */]) === "function" && _g || Object, typeof (_h = typeof __WEBPACK_IMPORTED_MODULE_0__angular_component__["o" /* NgZone */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_0__angular_component__["o" /* NgZone */]) === "function" && _h || Object, typeof (_j = typeof __WEBPACK_IMPORTED_MODULE_3__providers_providers_component__["c" /* AutocompleteService */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_3__providers_providers_component__["c" /* AutocompleteService */]) === "function" && _j || Object])
], ItmHieGetCellComponent);

var Entity = (function () {
    function Entity() {
        this.itemHierarchyGetCellEntity = new ItemHierarchyGetCellEntity();
    }
    return Entity;
}());
var ItemHierarchyGetCellEntity = (function () {
    function ItemHierarchyGetCellEntity() {
        this.totalOnlyIndicator = true;
    }
    return ItemHierarchyGetCellEntity;
}());
var AutoDataSource = (function () {
    function AutoDataSource() {
    }
    return AutoDataSource;
}());
var _a, _b, _c, _d, _e, _f, _g, _h, _j;


/***/ }),

/***/ 1959:
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "a", function() { return SetupStmtItemHierHomeVideoRoyaltyComponent; });
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_0__angular_component__ = __webpack_require__(46);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_1__common_base_component__ = __webpack_require__(17);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_2__providers_providers_component__ = __webpack_require__(9);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_3__kendo_component__ = __webpack_require__(69);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_4_ng2_toastr_ng2_toastr__ = __webpack_require__(12);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_4_ng2_toastr_ng2_toastr___default = __webpack_require__.n(__WEBPACK_IMPORTED_MODULE_4_ng2_toastr_ng2_toastr__);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_5__common_constants__ = __webpack_require__(14);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_6_rxjs_observable_forkJoin__ = __webpack_require__(97);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_6_rxjs_observable_forkJoin___default = __webpack_require__.n(__WEBPACK_IMPORTED_MODULE_6_rxjs_observable_forkJoin__);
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







var SetupStmtItemHierHomeVideoRoyaltyComponent = (function (_super) {
    __extends(SetupStmtItemHierHomeVideoRoyaltyComponent, _super);
    function SetupStmtItemHierHomeVideoRoyaltyComponent(router, aservice, _message, toastr, vcr, toastrOptions, service, autoservice) {
        var _this = _super.call(this, router, aservice, _message, toastr, vcr, toastrOptions, service) || this;
        _this.router = router;
        _this.aservice = aservice;
        _this._message = _message;
        _this.toastr = toastr;
        _this.vcr = vcr;
        _this.toastrOptions = toastrOptions;
        _this.service = service;
        _this.autoservice = autoservice;
        _this.mySelection = [];
        _this.resultCtrlHeightGet = new __WEBPACK_IMPORTED_MODULE_0__angular_component__["j" /* EventEmitter */]();
        _this.onSaveSuccess = new __WEBPACK_IMPORTED_MODULE_0__angular_component__["j" /* EventEmitter */]();
        _this.onDeleteSuccess = new __WEBPACK_IMPORTED_MODULE_0__angular_component__["j" /* EventEmitter */]();
        _this.onclickCancel = new __WEBPACK_IMPORTED_MODULE_0__angular_component__["j" /* EventEmitter */]();
        _this.GridModel = [{ field: 'defIndicator', title: 'Select', width: 20, filterable: true, template: '<input type="checkbox"[checked] = "dataItem.defIndicator"/>' },
            { field: 'itemCode', title: 'Item Code', width: 80, filterable: true, },
            { field: 'stmtItemDescGrid', title: 'Item Description', width: 100, filterable: true, },
            { field: 'hvCategory', title: 'HV Category', width: 80, filterable: true, },
            { field: 'itemCategory', title: 'Item Category', width: 80, filterable: true, }];
        _this.GridModelComplex = [{ field: 'itemCode', title: 'Item Code', width: 80, filterable: true, },
            { field: 'stmtItemDescGrid', title: 'Item Description', width: 100, filterable: true, },
            { field: 'hvCategory', title: 'HV Category', width: 80, filterable: true, },
            { field: 'itemCategory', title: 'Item Category', width: 100, filterable: true, }];
        _this.isLoading = true;
        _this.entity = new Entity();
        _this.autoDataSource = new AutoDataSource();
        _this.controllerName = 'SetupStmtItemHierarchy';
        _this.config.selectable.mode = "multiple";
        return _this;
    }
    SetupStmtItemHierHomeVideoRoyaltyComponent.prototype.ngOnInit = function () {
        this.setEntity();
        this.fillAutocomplete();
    };
    SetupStmtItemHierHomeVideoRoyaltyComponent.prototype.ngDoCheck = function () {
        this.config.height = this.kpScrollHeight - this.calDynamicHeight();
    };
    SetupStmtItemHierHomeVideoRoyaltyComponent.prototype.calDynamicHeight = function () {
        if (this.topResultCtrlElementView != undefined)
            return this.topResultCtrlElementView.nativeElement.offsetHeight + 25;
    };
    SetupStmtItemHierHomeVideoRoyaltyComponent.prototype.fillAutocomplete = function () {
        var _this = this;
        this.autoDataSource = new AutoDataSource();
        this.isLoading = true;
        this.autoservice.GetListItemData({ itemData: "HV_FORMAT" }, "GetSystemCodeListCommonCode").subscribe(function (result) {
            _this.autoDataSource.MarketTypeData = result.json();
            if (_this.mode != "Add")
                _this.getSelectedRecordAndGrid();
            else
                _this.gridSearch();
        }, function (errData) { _this.isLoading = false; });
    };
    SetupStmtItemHierHomeVideoRoyaltyComponent.prototype.setEntity = function () {
        var selectedNode = localStorage.getItem("selectedSetupStmtItemHierarchy") ? JSON.parse(localStorage.getItem("selectedSetupStmtItemHierarchy")) : null;
        var selectedSetupStmtNode = localStorage.getItem("selectedSetupStmtNode") ? JSON.parse(localStorage.getItem("selectedSetupStmtNode")) : null;
        var selectedContractGroup = localStorage.getItem("selectedContractGroup") ? JSON.parse(localStorage.getItem("selectedContractGroup")) : null;
        this.entity.statementId = selectedSetupStmtNode.rootId;
        this.entity.nodeType = selectedNode.nodeType;
        this.entity.nodeId = selectedNode.nodeId;
        this.entity.nodeId1 = selectedNode.nodeId1;
        this.entity.nodeParentId1 = selectedNode.nodeParentId1;
        this.entity.versionId = this.versionId;
        this.entity.flag = this.mode == "Add" ? this.ActionFlags.Add : this.ActionFlags.Update;
        this.entity.itemHierarchyHomeVideoRoyaltyEntity.effectiveDateFormatted = selectedContractGroup.effectiveDate;
        this.entity.itemHierarchyHomeVideoRoyaltyEntity.effectiveDate = this.ConvertToDateFormat(this.entity.itemHierarchyHomeVideoRoyaltyEntity.effectiveDateFormatted);
    };
    SetupStmtItemHierHomeVideoRoyaltyComponent.prototype.gridSearch = function () {
        var _this = this;
        this.isLoading = true;
        this.gridData = null;
        this.GridResult = null;
        this.service.SearchDataForDetail({ versionId: this.versionId, nodeType: "HV_GridResult" }, this.controllerName).subscribe(function (result) {
            if (result.json().message.status) {
                _this.GridResult = result.json().entity.itemHierarchyHomeVideoRoyaltyEntity.itemHierHomeVideoGridEntityList;
                _this.loadData();
                _this.postLoadGridData();
            }
            else {
                _this.showMessage(result.json().message.lastUserMessage, __WEBPACK_IMPORTED_MODULE_5__common_constants__["a" /* UserMessages */].showMessageTitle, result.json().message.userMessages);
                _this.loadData();
            }
            _this.isLoading = false;
        }, function (errData) { _this.isLoading = false; });
    };
    SetupStmtItemHierHomeVideoRoyaltyComponent.prototype.getSelectedRecordAndGrid = function () {
        var _this = this;
        this.isLoading = true;
        __webpack_require__.i(__WEBPACK_IMPORTED_MODULE_6_rxjs_observable_forkJoin__["forkJoin"])([this.service.SearchDataForDetail({ versionId: this.versionId, nodeType: this.entity.nodeType }, this.controllerName),
            this.service.SearchDataForDetail({ versionId: this.versionId, nodeType: "HV_GridResult" }, this.controllerName)]).subscribe(function (results) {
            if (results[0].json().message.status)
                _this.setLocalvariables(results[0].json().entity);
            else
                _this.showMessage(results[0].json().message.lastUserMessage, __WEBPACK_IMPORTED_MODULE_5__common_constants__["a" /* UserMessages */].showMessageTitle, results[0].json().message.userMessages);
            _this.bindGrid(results[1]);
            _this.isLoading = false;
        }, function (error) { _this.isLoading = false; });
    };
    SetupStmtItemHierHomeVideoRoyaltyComponent.prototype.bindGrid = function (result) {
        this.isLoading = true;
        this.gridData = null;
        this.GridResult = null;
        if (result.json().message.status) {
            this.GridResult = result.json().entity.itemHierarchyHomeVideoRoyaltyEntity.itemHierHomeVideoGridEntityList;
            this.loadData();
            this.postLoadGridData();
        }
        else {
            this.showMessage(result.json().message.lastUserMessage, __WEBPACK_IMPORTED_MODULE_5__common_constants__["a" /* UserMessages */].showMessageTitle, result.json().message.userMessages);
            this.loadData();
        }
        this.isLoading = false;
    };
    SetupStmtItemHierHomeVideoRoyaltyComponent.prototype.setLocalvariables = function (resultEntity) {
        this.entity.itemHierarchyHomeVideoRoyaltyEntity = resultEntity.itemHierarchyHomeVideoRoyaltyEntity;
        this.entity.itemHierarchyHomeVideoRoyaltyEntity.effectiveDate = this.ConvertToDateFormat(this.entity.itemHierarchyHomeVideoRoyaltyEntity.effectiveDateFormatted);
        this.entity.itemHierarchyHomeVideoRoyaltyEntity.effectiveDateFormatted = this.ConvertToStringDateFormatFullLength(this.entity.itemHierarchyHomeVideoRoyaltyEntity.effectiveDate);
        this.entity.itemHierarchyHomeVideoRoyaltyEntity.expirationDate = this.ConvertToDateFormat(this.entity.itemHierarchyHomeVideoRoyaltyEntity.expirationDateFormatted);
        this.entity.itemHierarchyHomeVideoRoyaltyEntity.expirationDateFormatted = this.ConvertToStringDateFormatFullLength(this.entity.itemHierarchyHomeVideoRoyaltyEntity.expirationDate);
        this.entity.itemHierarchyHomeVideoRoyaltyEntity.selectedMarketType = this.getItemData(this.autoDataSource.MarketTypeData, this.entity.itemHierarchyHomeVideoRoyaltyEntity.hvFormatCode, null);
        this.getInputfocusElem();
    };
    SetupStmtItemHierHomeVideoRoyaltyComponent.prototype.onEffectiveDateClear = function () {
        this.entity.itemHierarchyHomeVideoRoyaltyEntity.effectiveDateFormatted = this.entity.itemHierarchyHomeVideoRoyaltyEntity.effectiveDate = null;
    };
    SetupStmtItemHierHomeVideoRoyaltyComponent.prototype.onExpirationDateClear = function () {
        this.entity.itemHierarchyHomeVideoRoyaltyEntity.expirationDate = this.entity.itemHierarchyHomeVideoRoyaltyEntity.expirationDateFormatted = null;
    };
    SetupStmtItemHierHomeVideoRoyaltyComponent.prototype.onEffectiveDateChange = function (value) {
        this.entity.itemHierarchyHomeVideoRoyaltyEntity.effectiveDate = value;
        this.entity.itemHierarchyHomeVideoRoyaltyEntity.effectiveDateFormatted = value ? this.ConvertToStringDateFormatFullLength(value) : null;
    };
    SetupStmtItemHierHomeVideoRoyaltyComponent.prototype.onExpirationDateChange = function (value) {
        this.entity.itemHierarchyHomeVideoRoyaltyEntity.expirationDate = value;
        this.entity.itemHierarchyHomeVideoRoyaltyEntity.expirationDateFormatted = value ? this.ConvertToStringDateFormatFullLength(value) : null;
    };
    SetupStmtItemHierHomeVideoRoyaltyComponent.prototype.onMarketTypeDataChange = function (value) {
        this.entity.itemHierarchyHomeVideoRoyaltyEntity.selectedMarketType = this.getItemData(this.autoDataSource.MarketTypeData, value, null);
        this.entity.itemHierarchyHomeVideoRoyaltyEntity.hvFormatCode = value;
    };
    SetupStmtItemHierHomeVideoRoyaltyComponent.prototype.closeChild = function () {
        this.onclickCancel.emit();
    };
    SetupStmtItemHierHomeVideoRoyaltyComponent.prototype.onClickSave = function () {
        var _this = this;
        if (!this.IsAlphaNumeric(this.entity.itemHierarchyHomeVideoRoyaltyEntity.stmtItemCode)) {
            this.showMessage('Item Code accepts only Alpha Numeric').subscribe(function (result) {
                _this.setFocusAfterValidation("itemCode", "HTML");
            });
            return;
        }
        if (this.entity.itemHierarchyHomeVideoRoyaltyEntity.effectiveDateFormatted && !this.isValidDateRange("Effective Date", this.entity.itemHierarchyHomeVideoRoyaltyEntity.effectiveDate))
            return;
        if (this.entity.itemHierarchyHomeVideoRoyaltyEntity.expirationDateFormatted && !this.isValidDateRange("Expiration Date", this.entity.itemHierarchyHomeVideoRoyaltyEntity.expirationDate))
            return;
        if (!this.validateDate(this.entity.itemHierarchyHomeVideoRoyaltyEntity.expirationDateFormatted)) {
            if (this.entity.itemHierarchyHomeVideoRoyaltyEntity.expirationDateFormatted == __WEBPACK_IMPORTED_MODULE_5__common_constants__["i" /* Formats */].DatePlaceHolder)
                this.entity.itemHierarchyHomeVideoRoyaltyEntity.expirationDateFormatted = null;
            else {
                this.showMessage("Invalid Expiration Date ").subscribe(function (result) {
                    _this.setFocusAfterValidation("expirationDate");
                });
                return;
            }
        }
        if (this.entity.itemHierarchyHomeVideoRoyaltyEntity.effectiveDate != null && this.entity.itemHierarchyHomeVideoRoyaltyEntity.expirationDate != null && this.entity.itemHierarchyHomeVideoRoyaltyEntity.expirationDate < this.entity.itemHierarchyHomeVideoRoyaltyEntity.effectiveDate) {
            this.showMessage("Expiration Date should be greater than or equal to Effective Date").subscribe(function (result) {
                _this.setFocusAfterValidation("expirationDate");
            });
            return;
        }
        this.isLoading = true;
        if (this.mySelection && this.mySelection.length > 0) {
            this.entity.itemHierarchyHomeVideoRoyaltyEntity.itemStr = this.entity.itemHierarchyHomeVideoRoyaltyEntity.homeVideoCategoryStr = "";
            this.mySelection.forEach(function (value, index) {
                var detail = value;
                if (index < _this.mySelection.length - 1) {
                    _this.entity.itemHierarchyHomeVideoRoyaltyEntity.itemStr += detail.itemCode + "~";
                    _this.entity.itemHierarchyHomeVideoRoyaltyEntity.homeVideoCategoryStr += detail.hvCategoryCode + "~";
                }
                else {
                    _this.entity.itemHierarchyHomeVideoRoyaltyEntity.itemStr += detail.itemCode;
                    _this.entity.itemHierarchyHomeVideoRoyaltyEntity.homeVideoCategoryStr += detail.hvCategoryCode;
                }
            });
        }
        this.entity.itemHierarchyHomeVideoRoyaltyEntity.itemStr = this.entity.itemHierarchyHomeVideoRoyaltyEntity.itemStr == "" ? null : this.entity.itemHierarchyHomeVideoRoyaltyEntity.itemStr;
        this.entity.itemHierarchyHomeVideoRoyaltyEntity.homeVideoCategoryStr = this.entity.itemHierarchyHomeVideoRoyaltyEntity.homeVideoCategoryStr == "" ? null : this.entity.itemHierarchyHomeVideoRoyaltyEntity.homeVideoCategoryStr;
        this.service.InsertUpdateData(this.entity, this.controllerName).subscribe(function (result) {
            _this.message = result.json();
            if (_this.message.status) {
                _this.message.itemCode = _this.entity.itemHierarchyHomeVideoRoyaltyEntity.stmtItemCode;
                _this.onSaveSuccess.emit(_this.message);
            }
            else {
                _this.showMessage(_this.message.lastUserMessage, __WEBPACK_IMPORTED_MODULE_5__common_constants__["a" /* UserMessages */].showMessageTitle, _this.message.userMessages);
                _this.disableSaveButton = false;
            }
            _this.isLoading = false;
        }, function (error) { this.isLoading = false; });
    };
    SetupStmtItemHierHomeVideoRoyaltyComponent.prototype.onClickDelete = function () {
        var _this = this;
        if (this.mode == "Delete") {
            this.showConfirmation('Do you want to delete the selected Home Videos Royalty Item?').subscribe(function (result) {
                _this.confirmResult = result;
                if (_this.confirmResult.value) {
                    _this.isLoading = true;
                    _this.service.SearchDataForDetail({ statementId: _this.entity.statementId, nodeType: "ItemDeletion", itemCode: _this.itemCode, Indicator: 1 }, _this.controllerName).subscribe(function (result) {
                        if (!result.json().message.status) {
                            _this.showDependency = true;
                            _this.isLoading = false;
                        }
                        else
                            _this.service.DeleteByEntity(_this.entity, _this.controllerName).subscribe(function (result) {
                                _this.onDeleteSuccess.emit(result.json());
                                _this.isLoading = false;
                            }, function (error) { this.isLoading = false; });
                    }, function (error) { this.isLoading = false; });
                }
            });
        }
        else
            this.closeChild();
    };
    SetupStmtItemHierHomeVideoRoyaltyComponent.prototype.onClickClose = function () {
        this.showDependency = false;
    };
    SetupStmtItemHierHomeVideoRoyaltyComponent.prototype.postLoadGridData = function () {
        this.mySelection = [];
        var j = 0;
        for (var i = 1; i <= this.GridResult.length; i++) {
            if (this.GridResult[i - 1].defIndicator == true) {
                j++;
                this.mySelection[j] = this.GridResult[i - 1];
            }
        }
    };
    SetupStmtItemHierHomeVideoRoyaltyComponent.prototype.onMultiselect = function (selectedItems) {
        this.mySelection = selectedItems;
    };
    return SetupStmtItemHierHomeVideoRoyaltyComponent;
}(__WEBPACK_IMPORTED_MODULE_1__common_base_component__["a" /* BaseComponent */]));
__decorate([
    __webpack_require__.i(__WEBPACK_IMPORTED_MODULE_0__angular_component__["n" /* Input */])('mode'),
    __metadata("design:type", Object)
], SetupStmtItemHierHomeVideoRoyaltyComponent.prototype, "mode", void 0);
__decorate([
    __webpack_require__.i(__WEBPACK_IMPORTED_MODULE_0__angular_component__["n" /* Input */])('versionId'),
    __metadata("design:type", Object)
], SetupStmtItemHierHomeVideoRoyaltyComponent.prototype, "versionId", void 0);
__decorate([
    __webpack_require__.i(__WEBPACK_IMPORTED_MODULE_0__angular_component__["n" /* Input */])('itemCode'),
    __metadata("design:type", Object)
], SetupStmtItemHierHomeVideoRoyaltyComponent.prototype, "itemCode", void 0);
__decorate([
    __webpack_require__.i(__WEBPACK_IMPORTED_MODULE_0__angular_component__["n" /* Input */])('header'),
    __metadata("design:type", Object)
], SetupStmtItemHierHomeVideoRoyaltyComponent.prototype, "header", void 0);
__decorate([
    __webpack_require__.i(__WEBPACK_IMPORTED_MODULE_0__angular_component__["n" /* Input */])('kpScrollHeight'),
    __metadata("design:type", Object)
], SetupStmtItemHierHomeVideoRoyaltyComponent.prototype, "kpScrollHeight", void 0);
__decorate([
    __webpack_require__.i(__WEBPACK_IMPORTED_MODULE_0__angular_component__["k" /* Output */])('resultCtrlHeightGet'),
    __metadata("design:type", Object)
], SetupStmtItemHierHomeVideoRoyaltyComponent.prototype, "resultCtrlHeightGet", void 0);
__decorate([
    __webpack_require__.i(__WEBPACK_IMPORTED_MODULE_0__angular_component__["k" /* Output */])('onSaveSuccess'),
    __metadata("design:type", Object)
], SetupStmtItemHierHomeVideoRoyaltyComponent.prototype, "onSaveSuccess", void 0);
__decorate([
    __webpack_require__.i(__WEBPACK_IMPORTED_MODULE_0__angular_component__["k" /* Output */])('onDeleteSuccess'),
    __metadata("design:type", Object)
], SetupStmtItemHierHomeVideoRoyaltyComponent.prototype, "onDeleteSuccess", void 0);
__decorate([
    __webpack_require__.i(__WEBPACK_IMPORTED_MODULE_0__angular_component__["k" /* Output */])('onclickCancel'),
    __metadata("design:type", Object)
], SetupStmtItemHierHomeVideoRoyaltyComponent.prototype, "onclickCancel", void 0);
SetupStmtItemHierHomeVideoRoyaltyComponent = __decorate([
    __webpack_require__.i(__WEBPACK_IMPORTED_MODULE_0__angular_component__["g" /* Component */])({
        selector: 'setupstmtItemHier-homevideoroyalty',
        template: __webpack_require__(2155),
        host: { '(window:resize)': 'onWindowResize($event)' }
    }),
    __metadata("design:paramtypes", [typeof (_a = typeof __WEBPACK_IMPORTED_MODULE_0__angular_component__["h" /* Router */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_0__angular_component__["h" /* Router */]) === "function" && _a || Object, typeof (_b = typeof __WEBPACK_IMPORTED_MODULE_2__providers_providers_component__["a" /* AuthenticationService */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_2__providers_providers_component__["a" /* AuthenticationService */]) === "function" && _b || Object, typeof (_c = typeof __WEBPACK_IMPORTED_MODULE_3__kendo_component__["i" /* DialogService */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_3__kendo_component__["i" /* DialogService */]) === "function" && _c || Object, typeof (_d = typeof __WEBPACK_IMPORTED_MODULE_4_ng2_toastr_ng2_toastr__["ToastsManager"] !== "undefined" && __WEBPACK_IMPORTED_MODULE_4_ng2_toastr_ng2_toastr__["ToastsManager"]) === "function" && _d || Object, typeof (_e = typeof __WEBPACK_IMPORTED_MODULE_0__angular_component__["i" /* ViewContainerRef */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_0__angular_component__["i" /* ViewContainerRef */]) === "function" && _e || Object, typeof (_f = typeof __WEBPACK_IMPORTED_MODULE_4_ng2_toastr_ng2_toastr__["ToastOptions"] !== "undefined" && __WEBPACK_IMPORTED_MODULE_4_ng2_toastr_ng2_toastr__["ToastOptions"]) === "function" && _f || Object, typeof (_g = typeof __WEBPACK_IMPORTED_MODULE_2__providers_providers_component__["b" /* ParisDBService */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_2__providers_providers_component__["b" /* ParisDBService */]) === "function" && _g || Object, typeof (_h = typeof __WEBPACK_IMPORTED_MODULE_2__providers_providers_component__["c" /* AutocompleteService */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_2__providers_providers_component__["c" /* AutocompleteService */]) === "function" && _h || Object])
], SetupStmtItemHierHomeVideoRoyaltyComponent);

var Entity = (function () {
    function Entity() {
        this.itemHierarchyHomeVideoRoyaltyEntity = new ItemHierarchyHomeVideoRoyaltyEntity();
    }
    return Entity;
}());
var ItemHierarchyHomeVideoRoyaltyEntity = (function () {
    function ItemHierarchyHomeVideoRoyaltyEntity() {
        this.deductReservesIndicator = true;
        this.itemHierHomeVideoGridEntity = new ItemHierHomeVideoGridEntity();
    }
    return ItemHierarchyHomeVideoRoyaltyEntity;
}());
var ItemHierHomeVideoGridEntity = (function () {
    function ItemHierHomeVideoGridEntity() {
    }
    return ItemHierHomeVideoGridEntity;
}());
var AutoDataSource = (function () {
    function AutoDataSource() {
    }
    return AutoDataSource;
}());
var _a, _b, _c, _d, _e, _f, _g, _h;


/***/ }),

/***/ 1960:
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "a", function() { return ItemDeletionDependencyListComponent; });
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_0__angular_component__ = __webpack_require__(46);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_1__common_base_component__ = __webpack_require__(17);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_2__providers_providers_component__ = __webpack_require__(9);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_3__kendo_component__ = __webpack_require__(69);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_4_ng2_toastr_ng2_toastr__ = __webpack_require__(12);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_4_ng2_toastr_ng2_toastr___default = __webpack_require__.n(__WEBPACK_IMPORTED_MODULE_4_ng2_toastr_ng2_toastr__);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_5__common_constants__ = __webpack_require__(14);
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






var ItemDeletionDependencyListComponent = (function (_super) {
    __extends(ItemDeletionDependencyListComponent, _super);
    function ItemDeletionDependencyListComponent(router, aservice, _message, toastr, vcr, toastrOptions, service, autoservice, render) {
        var _this = _super.call(this, router, aservice, _message, toastr, vcr, toastrOptions, service) || this;
        _this.router = router;
        _this.aservice = aservice;
        _this._message = _message;
        _this.toastr = toastr;
        _this.vcr = vcr;
        _this.toastrOptions = toastrOptions;
        _this.service = service;
        _this.autoservice = autoservice;
        _this.render = render;
        _this.onclickClose = new __WEBPACK_IMPORTED_MODULE_0__angular_component__["j" /* EventEmitter */]();
        _this.GridModel = [{ field: 'fullStmtNumber', title: 'Obligation Number', width: 150, filterable: true },
            { field: 'stmtDescription', title: 'Statement Description', width: 200, filterable: true },
            { field: 'itemCode', title: 'Item Code', width: 100, filterable: true },
            { field: 'itemDescription', title: 'Item Description', width: 150, filterable: true },
            { field: 'destination', title: 'Format / Expression', width: 70, filterable: true }];
        _this.controllerName = 'SetupStmtItemHierarchy';
        _this.isLoading = true;
        return _this;
    }
    ItemDeletionDependencyListComponent.prototype.ngOnInit = function () {
        var _this = this;
        this.gridData = null;
        this.GridResult = null;
        this.service.SearchDataForDetail({ statementId: this.statementId, nodeType: 'ItemDeletion', itemCode: this.itemCode, Indicator: 2 }, this.controllerName).subscribe(function (result) {
            if (result.json().message.status) {
                _this.GridResult = result.json().entity.itemHierDeletionDependencyEntity;
                _this.loadData();
            }
            else {
                _this.loadData();
                _this.showMessage(result.json().message.lastUserMessage, __WEBPACK_IMPORTED_MODULE_5__common_constants__["a" /* UserMessages */].showMessageTitle, result.json().message.userMessages);
            }
            _this.isLoading = false;
        }, function (error) { this.isLoading = false; });
    };
    ItemDeletionDependencyListComponent.prototype.onWindowResize = function (event) {
        this.resizeFlyOffSearch(20, this.render);
    };
    ItemDeletionDependencyListComponent.prototype.ngAfterViewInit = function () {
        this.resizeFlyOffSearch(20, this.render);
    };
    ItemDeletionDependencyListComponent.prototype.onClickReport = function () {
        if (this.GridResult)
            this.pdf.saveAs(this.stmtItemCode + ' - ' + this.header + '.pdf');
    };
    ItemDeletionDependencyListComponent.prototype.closeDependency = function () {
        this.onclickClose.emit();
    };
    return ItemDeletionDependencyListComponent;
}(__WEBPACK_IMPORTED_MODULE_1__common_base_component__["a" /* BaseComponent */]));
__decorate([
    __webpack_require__.i(__WEBPACK_IMPORTED_MODULE_0__angular_component__["n" /* Input */])('itemCode'),
    __metadata("design:type", Object)
], ItemDeletionDependencyListComponent.prototype, "itemCode", void 0);
__decorate([
    __webpack_require__.i(__WEBPACK_IMPORTED_MODULE_0__angular_component__["n" /* Input */])('stmtItemCode'),
    __metadata("design:type", Object)
], ItemDeletionDependencyListComponent.prototype, "stmtItemCode", void 0);
__decorate([
    __webpack_require__.i(__WEBPACK_IMPORTED_MODULE_0__angular_component__["n" /* Input */])('header'),
    __metadata("design:type", Object)
], ItemDeletionDependencyListComponent.prototype, "header", void 0);
__decorate([
    __webpack_require__.i(__WEBPACK_IMPORTED_MODULE_0__angular_component__["n" /* Input */])('statementId'),
    __metadata("design:type", Object)
], ItemDeletionDependencyListComponent.prototype, "statementId", void 0);
__decorate([
    __webpack_require__.i(__WEBPACK_IMPORTED_MODULE_0__angular_component__["k" /* Output */])('onclickClose'),
    __metadata("design:type", Object)
], ItemDeletionDependencyListComponent.prototype, "onclickClose", void 0);
__decorate([
    __webpack_require__.i(__WEBPACK_IMPORTED_MODULE_0__angular_component__["p" /* ViewChild */])('pdf'),
    __metadata("design:type", Object)
], ItemDeletionDependencyListComponent.prototype, "pdf", void 0);
ItemDeletionDependencyListComponent = __decorate([
    __webpack_require__.i(__WEBPACK_IMPORTED_MODULE_0__angular_component__["g" /* Component */])({
        selector: 'setupstmtItemHier-deletiondependency',
        template: __webpack_require__(2156),
        host: { '(window:resize)': 'onWindowResize($event)' }
    }),
    __metadata("design:paramtypes", [typeof (_a = typeof __WEBPACK_IMPORTED_MODULE_0__angular_component__["h" /* Router */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_0__angular_component__["h" /* Router */]) === "function" && _a || Object, typeof (_b = typeof __WEBPACK_IMPORTED_MODULE_2__providers_providers_component__["a" /* AuthenticationService */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_2__providers_providers_component__["a" /* AuthenticationService */]) === "function" && _b || Object, typeof (_c = typeof __WEBPACK_IMPORTED_MODULE_3__kendo_component__["i" /* DialogService */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_3__kendo_component__["i" /* DialogService */]) === "function" && _c || Object, typeof (_d = typeof __WEBPACK_IMPORTED_MODULE_4_ng2_toastr_ng2_toastr__["ToastsManager"] !== "undefined" && __WEBPACK_IMPORTED_MODULE_4_ng2_toastr_ng2_toastr__["ToastsManager"]) === "function" && _d || Object, typeof (_e = typeof __WEBPACK_IMPORTED_MODULE_0__angular_component__["i" /* ViewContainerRef */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_0__angular_component__["i" /* ViewContainerRef */]) === "function" && _e || Object, typeof (_f = typeof __WEBPACK_IMPORTED_MODULE_4_ng2_toastr_ng2_toastr__["ToastOptions"] !== "undefined" && __WEBPACK_IMPORTED_MODULE_4_ng2_toastr_ng2_toastr__["ToastOptions"]) === "function" && _f || Object, typeof (_g = typeof __WEBPACK_IMPORTED_MODULE_2__providers_providers_component__["b" /* ParisDBService */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_2__providers_providers_component__["b" /* ParisDBService */]) === "function" && _g || Object, typeof (_h = typeof __WEBPACK_IMPORTED_MODULE_2__providers_providers_component__["c" /* AutocompleteService */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_2__providers_providers_component__["c" /* AutocompleteService */]) === "function" && _h || Object, typeof (_j = typeof __WEBPACK_IMPORTED_MODULE_0__angular_component__["r" /* Renderer2 */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_0__angular_component__["r" /* Renderer2 */]) === "function" && _j || Object])
], ItemDeletionDependencyListComponent);

var _a, _b, _c, _d, _e, _f, _g, _h, _j;


/***/ }),

/***/ 1961:
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "a", function() { return SetupStmtItemHierMinMaxComponent; });
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_0__angular_component__ = __webpack_require__(46);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_1__kendo_component__ = __webpack_require__(69);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_2__common_base_component__ = __webpack_require__(17);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_3__providers_providers_component__ = __webpack_require__(9);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_4__config_global_settings__ = __webpack_require__(25);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_5_ng2_toastr_ng2_toastr__ = __webpack_require__(12);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_5_ng2_toastr_ng2_toastr___default = __webpack_require__.n(__WEBPACK_IMPORTED_MODULE_5_ng2_toastr_ng2_toastr__);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_6__common_constants__ = __webpack_require__(14);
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







var SetupStmtItemHierMinMaxComponent = (function (_super) {
    __extends(SetupStmtItemHierMinMaxComponent, _super);
    function SetupStmtItemHierMinMaxComponent(_router, aservice, _message, toastr, vcr, toastrOptions, globalSettings, service, autoservice) {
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
        _this.onSaveSuccess = new __WEBPACK_IMPORTED_MODULE_0__angular_component__["j" /* EventEmitter */]();
        _this.onDeleteSuccess = new __WEBPACK_IMPORTED_MODULE_0__angular_component__["j" /* EventEmitter */]();
        _this.onclickCancel = new __WEBPACK_IMPORTED_MODULE_0__angular_component__["j" /* EventEmitter */]();
        _this.isLoading = true;
        _this.entity = new Entity();
        _this.autoDataSource = new AutoDataSource();
        _this.controllerName = "SetupStmtItemHierarchy";
        return _this;
    }
    SetupStmtItemHierMinMaxComponent.prototype.ngOnInit = function () {
        this.setEntity();
        this.fillAutocomplete();
    };
    SetupStmtItemHierMinMaxComponent.prototype.setEntity = function () {
        var selectedItemHierNode = localStorage.getItem("selectedSetupStmtItemHierarchy") ? JSON.parse(localStorage.getItem("selectedSetupStmtItemHierarchy")) : null;
        var selectedStmtNode = localStorage.getItem("selectedSetupStmtNode") ? JSON.parse(localStorage.getItem("selectedSetupStmtNode")) : null;
        var searchModelContract = JSON.parse(localStorage.getItem("selectedContractGroup"));
        this.entity.nodeType = selectedItemHierNode.nodeType;
        this.entity.nodeId = selectedItemHierNode.nodeId;
        this.entity.nodeId1 = selectedItemHierNode.nodeId1;
        this.entity.nodeParentId1 = selectedItemHierNode.nodeParentId1;
        this.entity.statementId = selectedStmtNode.rootId;
        this.entity.versionId = this.parentVersionId;
        this.entity.itemHierarchyMinMaxEntity.itemCode = this.itemCode;
        this.entity.flag = this.entity.Flag = this.mode == "Add" ? this.ActionFlags.Add : this.ActionFlags.Update;
    };
    SetupStmtItemHierMinMaxComponent.prototype.fillAutocomplete = function () {
        var _this = this;
        this.isLoading = true;
        this.autoservice.GetListItemData({ ItemData: 'ITEM_ALLOC', ItemValue: 1 }, __WEBPACK_IMPORTED_MODULE_6__common_constants__["h" /* ApiActionName */].GetMarketSystemCodeDescriptionList).subscribe(function (result) {
            _this.autoDataSource.allocationtypeList = result.json();
            if (_this.mode != "Add") {
                _this.service.SearchDataForDetail(_this.entity, _this.controllerName).subscribe(function (result) {
                    if (result.json().message.status) {
                        _this.setLocalvariables(result.json().entity);
                    }
                });
            }
            else
                _this.isLoading = false;
        }, function (errData) { _this.isLoading = false; });
    };
    SetupStmtItemHierMinMaxComponent.prototype.setLocalvariables = function (resultEntity) {
        this.entity.itemHierarchyMinMaxEntity = resultEntity.itemHierarchyMinMaxEntity;
        this.entity.itemHierarchyMinMaxEntity.allocationDescription = this.getItemDataFromContainer(this.autoDataSource.allocationtypeList, resultEntity.itemHierarchyMinMaxEntity.allocationTypeCode);
        this.getInputfocusElem();
        this.isLoading = false;
    };
    SetupStmtItemHierMinMaxComponent.prototype.onAllocationTypeChange = function (value) {
        this.entity.itemHierarchyMinMaxEntity.allocationTypeCode = value ? value : null;
        this.entity.itemHierarchyMinMaxEntity.allocationDescription = this.getItemDataFromContainer(this.autoDataSource.allocationtypeList, value);
        this.entity.itemHierarchyMinMaxEntity.allocationDescription.toUpperCase() == "COUNTRY NEGATIVE AMOUNT" ? this.entity.itemHierarchyMinMaxEntity.minMaxFlatAmount = 0 : this.entity.itemHierarchyMinMaxEntity.minMaxFlatAmount = null;
    };
    SetupStmtItemHierMinMaxComponent.prototype.onClickSave = function () {
        var _this = this;
        this.isLoading = true;
        this.disableSaveButton = true;
        this.entity.nodeId1 = this.mode == "Add" ? null : this.entity.nodeId1;
        this.service.InsertUpdateData(this.entity, this.controllerName).subscribe(function (result) {
            _this.message = result.json();
            if (_this.message.status) {
                _this.onSaveSuccess.emit(_this.message);
            }
            else {
                _this.showMessage(_this.message.lastUserMessage, __WEBPACK_IMPORTED_MODULE_6__common_constants__["a" /* UserMessages */].showMessageTitle, _this.message.userMessages);
            }
            _this.disableSaveButton = false;
            _this.isLoading = false;
        }, function (error) { this.isLoading = false; this.disableSaveButton = false; });
    };
    SetupStmtItemHierMinMaxComponent.prototype.onClickDelete = function () {
        var _this = this;
        if (this.mode == "Delete")
            this.showConfirmation('Do you Want to delete the selected Min Max?').subscribe(function (result) {
                _this.confirmResult = result;
                if (_this.confirmResult.value) {
                    _this.isLoading = true;
                    _this.service.DeleteByEntity(_this.entity, _this.controllerName).subscribe(function (result) {
                        _this.message = result.json();
                        _this.onDeleteSuccess.emit(_this.message);
                        _this.isLoading = false;
                    }, function (error) { this.isLoading = false; });
                }
            });
        else
            this.closeChild();
        this.isLoading = false;
    };
    SetupStmtItemHierMinMaxComponent.prototype.closeChild = function () {
        this.onclickCancel.emit();
    };
    return SetupStmtItemHierMinMaxComponent;
}(__WEBPACK_IMPORTED_MODULE_2__common_base_component__["a" /* BaseComponent */]));
__decorate([
    __webpack_require__.i(__WEBPACK_IMPORTED_MODULE_0__angular_component__["n" /* Input */])('mode'),
    __metadata("design:type", Object)
], SetupStmtItemHierMinMaxComponent.prototype, "mode", void 0);
__decorate([
    __webpack_require__.i(__WEBPACK_IMPORTED_MODULE_0__angular_component__["n" /* Input */])('parentVersionId'),
    __metadata("design:type", Object)
], SetupStmtItemHierMinMaxComponent.prototype, "parentVersionId", void 0);
__decorate([
    __webpack_require__.i(__WEBPACK_IMPORTED_MODULE_0__angular_component__["n" /* Input */])('itemCode'),
    __metadata("design:type", Object)
], SetupStmtItemHierMinMaxComponent.prototype, "itemCode", void 0);
__decorate([
    __webpack_require__.i(__WEBPACK_IMPORTED_MODULE_0__angular_component__["n" /* Input */])('kpScrollHeight'),
    __metadata("design:type", Object)
], SetupStmtItemHierMinMaxComponent.prototype, "kpScrollHeight", void 0);
__decorate([
    __webpack_require__.i(__WEBPACK_IMPORTED_MODULE_0__angular_component__["k" /* Output */])('onSaveSuccess'),
    __metadata("design:type", Object)
], SetupStmtItemHierMinMaxComponent.prototype, "onSaveSuccess", void 0);
__decorate([
    __webpack_require__.i(__WEBPACK_IMPORTED_MODULE_0__angular_component__["k" /* Output */])('onDeleteSuccess'),
    __metadata("design:type", Object)
], SetupStmtItemHierMinMaxComponent.prototype, "onDeleteSuccess", void 0);
__decorate([
    __webpack_require__.i(__WEBPACK_IMPORTED_MODULE_0__angular_component__["k" /* Output */])("onclickCancel"),
    __metadata("design:type", Object)
], SetupStmtItemHierMinMaxComponent.prototype, "onclickCancel", void 0);
SetupStmtItemHierMinMaxComponent = __decorate([
    __webpack_require__.i(__WEBPACK_IMPORTED_MODULE_0__angular_component__["g" /* Component */])({
        selector: 'setupstmtItemHier-minmax',
        template: __webpack_require__(2157),
        host: { '(window:resize)': 'onWindowResize($event)' }
    }),
    __metadata("design:paramtypes", [typeof (_a = typeof __WEBPACK_IMPORTED_MODULE_0__angular_component__["h" /* Router */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_0__angular_component__["h" /* Router */]) === "function" && _a || Object, typeof (_b = typeof __WEBPACK_IMPORTED_MODULE_3__providers_providers_component__["a" /* AuthenticationService */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_3__providers_providers_component__["a" /* AuthenticationService */]) === "function" && _b || Object, typeof (_c = typeof __WEBPACK_IMPORTED_MODULE_1__kendo_component__["i" /* DialogService */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_1__kendo_component__["i" /* DialogService */]) === "function" && _c || Object, typeof (_d = typeof __WEBPACK_IMPORTED_MODULE_5_ng2_toastr_ng2_toastr__["ToastsManager"] !== "undefined" && __WEBPACK_IMPORTED_MODULE_5_ng2_toastr_ng2_toastr__["ToastsManager"]) === "function" && _d || Object, typeof (_e = typeof __WEBPACK_IMPORTED_MODULE_0__angular_component__["i" /* ViewContainerRef */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_0__angular_component__["i" /* ViewContainerRef */]) === "function" && _e || Object, typeof (_f = typeof __WEBPACK_IMPORTED_MODULE_5_ng2_toastr_ng2_toastr__["ToastOptions"] !== "undefined" && __WEBPACK_IMPORTED_MODULE_5_ng2_toastr_ng2_toastr__["ToastOptions"]) === "function" && _f || Object, typeof (_g = typeof __WEBPACK_IMPORTED_MODULE_4__config_global_settings__["a" /* GlobalSettings */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_4__config_global_settings__["a" /* GlobalSettings */]) === "function" && _g || Object, typeof (_h = typeof __WEBPACK_IMPORTED_MODULE_3__providers_providers_component__["b" /* ParisDBService */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_3__providers_providers_component__["b" /* ParisDBService */]) === "function" && _h || Object, typeof (_j = typeof __WEBPACK_IMPORTED_MODULE_3__providers_providers_component__["c" /* AutocompleteService */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_3__providers_providers_component__["c" /* AutocompleteService */]) === "function" && _j || Object])
], SetupStmtItemHierMinMaxComponent);

var Entity = (function () {
    function Entity() {
        this.itemHierarchyMinMaxEntity = new ItemHierarchyMinMaxEntity();
    }
    return Entity;
}());
var ItemHierarchyMinMaxEntity = (function () {
    function ItemHierarchyMinMaxEntity() {
        this.minIndicator = 0;
    }
    return ItemHierarchyMinMaxEntity;
}());
var AutoDataSource = (function () {
    function AutoDataSource() {
    }
    return AutoDataSource;
}());
var _a, _b, _c, _d, _e, _f, _g, _h, _j;


/***/ }),

/***/ 1962:
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "a", function() { return SetupStmtItemHierMinMaxAllocationsComponent; });
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_0__angular_component__ = __webpack_require__(46);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_1__kendo_component__ = __webpack_require__(69);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_2__common_base_component__ = __webpack_require__(17);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_3__providers_providers_component__ = __webpack_require__(9);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_4_ng2_toastr_ng2_toastr__ = __webpack_require__(12);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_4_ng2_toastr_ng2_toastr___default = __webpack_require__.n(__WEBPACK_IMPORTED_MODULE_4_ng2_toastr_ng2_toastr__);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_5__common_constants__ = __webpack_require__(14);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_6_rxjs_observable_forkJoin__ = __webpack_require__(97);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_6_rxjs_observable_forkJoin___default = __webpack_require__.n(__WEBPACK_IMPORTED_MODULE_6_rxjs_observable_forkJoin__);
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







var SetupStmtItemHierMinMaxAllocationsComponent = (function (_super) {
    __extends(SetupStmtItemHierMinMaxAllocationsComponent, _super);
    function SetupStmtItemHierMinMaxAllocationsComponent(_router, aservice, _message, toastr, vcr, toastrOptions, service, autoservice) {
        var _this = _super.call(this, _router, aservice, _message, toastr, vcr, toastrOptions, service) || this;
        _this._router = _router;
        _this.aservice = aservice;
        _this._message = _message;
        _this.toastr = toastr;
        _this.vcr = vcr;
        _this.toastrOptions = toastrOptions;
        _this.service = service;
        _this.autoservice = autoservice;
        _this.onSaveSuccess = new __WEBPACK_IMPORTED_MODULE_0__angular_component__["j" /* EventEmitter */]();
        _this.onDeleteSuccess = new __WEBPACK_IMPORTED_MODULE_0__angular_component__["j" /* EventEmitter */]();
        _this.onclickCancel = new __WEBPACK_IMPORTED_MODULE_0__angular_component__["j" /* EventEmitter */]();
        _this.isTerritoryOpenSearch = false;
        _this.isLoading = true;
        _this.entity = new Entity();
        _this.autoDataSource = new AutoDataSource();
        _this.controllerName = "SetupStmtItemHierarchy";
        return _this;
    }
    SetupStmtItemHierMinMaxAllocationsComponent.prototype.ngOnInit = function () {
        this.setEntity();
        this.fillAutocomplete();
    };
    SetupStmtItemHierMinMaxAllocationsComponent.prototype.setEntity = function () {
        var selectedItemHierNode = localStorage.getItem("selectedSetupStmtItemHierarchy") ? JSON.parse(localStorage.getItem("selectedSetupStmtItemHierarchy")) : null;
        var selectedStmtNode = localStorage.getItem("selectedSetupStmtNode") ? JSON.parse(localStorage.getItem("selectedSetupStmtNode")) : null;
        var searchModelContract = JSON.parse(localStorage.getItem("selectedContractGroup"));
        this.entity.nodeType = selectedItemHierNode.nodeType;
        this.entity.nodeId = selectedItemHierNode.nodeId;
        this.entity.nodeId1 = selectedItemHierNode.nodeId1;
        this.entity.nodeParentId1 = selectedItemHierNode.nodeParentId1;
        this.entity.statementId = selectedStmtNode.rootId;
        this.entity.versionId = this.parentVersionId;
        this.entity.allocationId = selectedItemHierNode.nodeId1;
        this.entity.minMaxId = this.minMaxId;
        this.entity.flag = this.entity.Flag = this.mode == "Add" ? this.ActionFlags.Add : this.ActionFlags.Update;
    };
    SetupStmtItemHierMinMaxAllocationsComponent.prototype.fillAutocomplete = function () {
        var _this = this;
        this.isLoading = true;
        __webpack_require__.i(__WEBPACK_IMPORTED_MODULE_6_rxjs_observable_forkJoin__["forkJoin"])([
            this.autoservice.GetListItemData({ ItemData: this.entity.statementId, ItemValue: this.entity.indicator }, __WEBPACK_IMPORTED_MODULE_5__common_constants__["h" /* ApiActionName */].GetProductGroupList),
            this.autoservice.GetListItemData({ ItemValue: 2 }, __WEBPACK_IMPORTED_MODULE_5__common_constants__["h" /* ApiActionName */].GetMarketGroupList),
        ]).subscribe(function (results) {
            _this.autoDataSource.titleList = results[0].json();
            _this.autoDataSource.releaseGroupList = results[1].json();
            if (_this.mode != "Add") {
                _this.service.SearchDataForDetail(_this.entity, _this.controllerName).subscribe(function (result) {
                    if (result.json().message.status) {
                        _this.setLocalvariables(result.json().entity);
                    }
                });
            }
            else
                _this.isLoading = false;
        }, function (errData) { _this.isLoading = false; });
    };
    SetupStmtItemHierMinMaxAllocationsComponent.prototype.setLocalvariables = function (resultEntity) {
        this.entity.itemHierMinMaxAllocationsEntity = resultEntity.itemHierMinMaxAllocationsEntity;
        this.entity.itemHierMinMaxAllocationsEntity.titleDescription = this.getItemDataFromContainer(this.autoDataSource.titleList, resultEntity.itemHierMinMaxAllocationsEntity.titleId);
        this.entity.itemHierMinMaxAllocationsEntity.releaseGroupDescription = this.getItemDataFromContainer(this.autoDataSource.releaseGroupList, resultEntity.itemHierMinMaxAllocationsEntity.releaseCode);
        this.entity.itemHierMinMaxAllocationsEntity.effectiveDate = this.ConvertToDateFormat(resultEntity.itemHierMinMaxAllocationsEntity.effectiveDateFormatted);
        this.entity.itemHierMinMaxAllocationsEntity.expirationDate = this.ConvertToDateFormat(resultEntity.itemHierMinMaxAllocationsEntity.expirationDateFormatted);
        this.isLoading = false;
    };
    SetupStmtItemHierMinMaxAllocationsComponent.prototype.onTitleChange = function (value) {
        this.entity.itemHierMinMaxAllocationsEntity.titleId = value ? value : null;
        this.entity.itemHierMinMaxAllocationsEntity.titleDescription = this.getItemDataFromContainer(this.autoDataSource.titleList, value);
    };
    SetupStmtItemHierMinMaxAllocationsComponent.prototype.onReleaseGroupChange = function (value) {
        this.entity.itemHierMinMaxAllocationsEntity.releaseCode = value ? value : null;
        this.entity.itemHierMinMaxAllocationsEntity.releaseGroupDescription = this.getItemDataFromContainer(this.autoDataSource.releaseGroupList, value);
    };
    SetupStmtItemHierMinMaxAllocationsComponent.prototype.onChangeEffectiveDate = function (value) {
        this.entity.itemHierMinMaxAllocationsEntity.effectiveDate = value;
        this.entity.itemHierMinMaxAllocationsEntity.effectiveDateFormatted = value ? this.ConvertToStringDateFormatFullLength(value) : null;
    };
    SetupStmtItemHierMinMaxAllocationsComponent.prototype.onClearEffectiveDate = function () {
        this.entity.itemHierMinMaxAllocationsEntity.effectiveDate = this.entity.itemHierMinMaxAllocationsEntity.effectiveDateFormatted = undefined;
    };
    SetupStmtItemHierMinMaxAllocationsComponent.prototype.onChangeExpirationDate = function (value) {
        this.entity.itemHierMinMaxAllocationsEntity.expirationDate = value;
        this.entity.itemHierMinMaxAllocationsEntity.expirationDateFormatted = value ? this.ConvertToStringDateFormatFullLength(value) : null;
    };
    SetupStmtItemHierMinMaxAllocationsComponent.prototype.onClearExpirationDate = function () {
        this.entity.itemHierMinMaxAllocationsEntity.expirationDate = this.entity.itemHierMinMaxAllocationsEntity.expirationDateFormatted = undefined;
    };
    SetupStmtItemHierMinMaxAllocationsComponent.prototype.openFlyoffSearch = function () {
        this.isTerritoryOpenSearch = true;
    };
    SetupStmtItemHierMinMaxAllocationsComponent.prototype.closeSearch = function () {
        this.isTerritoryOpenSearch = null;
    };
    SetupStmtItemHierMinMaxAllocationsComponent.prototype.onClickflyoff = function (e) {
        this.selectedTerritory = e;
    };
    SetupStmtItemHierMinMaxAllocationsComponent.prototype.ondblClickflyoff = function (e) {
        this.entity.itemHierMinMaxAllocationsEntity.territoryCode = e.dataItem.nodeId;
        this.entity.itemHierMinMaxAllocationsEntity.territoryName = e.dataItem.nodeDescription;
        this.getInputfocusElem();
        this.closeSearch();
    };
    SetupStmtItemHierMinMaxAllocationsComponent.prototype.onFlyOffOk = function () {
        if (!this.selectedTerritory) {
            this.showMessage(__WEBPACK_IMPORTED_MODULE_5__common_constants__["a" /* UserMessages */].okselectRecord);
            return;
        }
        this.ondblClickflyoff(this.selectedTerritory);
    };
    SetupStmtItemHierMinMaxAllocationsComponent.prototype.postClearFlyOffSearch = function (source) {
        this.entity.setupStmtIncludeExcludeEntity.territoryCode = this.entity.setupStmtIncludeExcludeEntity.selectedTerritoryName = null;
    };
    SetupStmtItemHierMinMaxAllocationsComponent.prototype.onClickSave = function () {
        var _this = this;
        if ((this.entity.itemHierMinMaxAllocationsEntity.allocationPercentage) && (this.entity.itemHierMinMaxAllocationsEntity.allocationAmount)) {
            this.showMessage("Either Alloction Percentage or Amount should be specified, not both").subscribe(function (result) {
                _this.setFocusAfterValidation("allocationAmount");
            });
            return;
        }
        if (this.entity.itemHierMinMaxAllocationsEntity.effectiveDate && !this.isValidDateRange("Effective Date", this.entity.itemHierMinMaxAllocationsEntity.effectiveDate))
            return;
        if (this.entity.itemHierMinMaxAllocationsEntity.expirationDate && !this.isValidDateRange("Expiration Date", this.entity.itemHierMinMaxAllocationsEntity.expirationDate))
            return;
        if (!this.validateDate(this.entity.itemHierMinMaxAllocationsEntity.expirationDateFormatted)) {
            if (this.entity.itemHierMinMaxAllocationsEntity.expirationDateFormatted == __WEBPACK_IMPORTED_MODULE_5__common_constants__["i" /* Formats */].DatePlaceHolder)
                this.entity.itemHierMinMaxAllocationsEntity.expirationDateFormatted = null;
            else {
                this.showMessage("Invalid Expiration Date ").subscribe(function (result) {
                    _this.setFocusAfterValidation("ExpirationDate");
                });
                return;
            }
        }
        if (this.entity.itemHierMinMaxAllocationsEntity.effectiveDate && this.entity.itemHierMinMaxAllocationsEntity.expirationDate && this.entity.itemHierMinMaxAllocationsEntity.expirationDate < this.entity.itemHierMinMaxAllocationsEntity.effectiveDate) {
            this.showMessage(__WEBPACK_IMPORTED_MODULE_5__common_constants__["a" /* UserMessages */].ExpirationDateError).subscribe(function (result) {
                _this.setFocusAfterValidation("ExpirationDate");
            });
            return;
        }
        this.isLoading = true;
        this.disableSaveButton = true;
        this.entity.nodeId1 = this.mode == "Add" ? null : this.entity.nodeId1;
        this.service.InsertUpdateData(this.entity, this.controllerName).subscribe(function (result) {
            _this.message = result.json();
            if (_this.message.status) {
                _this.onSaveSuccess.emit(_this.message);
            }
            else {
                _this.showMessage(_this.message.lastUserMessage, __WEBPACK_IMPORTED_MODULE_5__common_constants__["a" /* UserMessages */].showMessageTitle, _this.message.userMessages);
            }
            _this.disableSaveButton = false;
            _this.isLoading = false;
        }, function (error) { this.isLoading = false; this.disableSaveButton = false; });
    };
    SetupStmtItemHierMinMaxAllocationsComponent.prototype.onClickDelete = function () {
        var _this = this;
        if (this.mode == "Delete")
            this.showConfirmation('Do you Want to delete the selected Allocations?').subscribe(function (result) {
                _this.confirmResult = result;
                if (_this.confirmResult.value) {
                    _this.isLoading = true;
                    _this.service.DeleteByEntity(_this.entity, _this.controllerName).subscribe(function (result) {
                        _this.message = result.json();
                        _this.onDeleteSuccess.emit(_this.message);
                        _this.isLoading = false;
                    }, function (error) { this.isLoading = false; });
                }
            });
        else
            this.closeChild();
        this.isLoading = false;
    };
    SetupStmtItemHierMinMaxAllocationsComponent.prototype.closeChild = function () {
        this.onclickCancel.emit();
    };
    return SetupStmtItemHierMinMaxAllocationsComponent;
}(__WEBPACK_IMPORTED_MODULE_2__common_base_component__["a" /* BaseComponent */]));
__decorate([
    __webpack_require__.i(__WEBPACK_IMPORTED_MODULE_0__angular_component__["n" /* Input */])('mode'),
    __metadata("design:type", Object)
], SetupStmtItemHierMinMaxAllocationsComponent.prototype, "mode", void 0);
__decorate([
    __webpack_require__.i(__WEBPACK_IMPORTED_MODULE_0__angular_component__["n" /* Input */])('minMaxId'),
    __metadata("design:type", Object)
], SetupStmtItemHierMinMaxAllocationsComponent.prototype, "minMaxId", void 0);
__decorate([
    __webpack_require__.i(__WEBPACK_IMPORTED_MODULE_0__angular_component__["n" /* Input */])('parentVersionId'),
    __metadata("design:type", Object)
], SetupStmtItemHierMinMaxAllocationsComponent.prototype, "parentVersionId", void 0);
__decorate([
    __webpack_require__.i(__WEBPACK_IMPORTED_MODULE_0__angular_component__["n" /* Input */])('kpScrollHeight'),
    __metadata("design:type", Object)
], SetupStmtItemHierMinMaxAllocationsComponent.prototype, "kpScrollHeight", void 0);
__decorate([
    __webpack_require__.i(__WEBPACK_IMPORTED_MODULE_0__angular_component__["k" /* Output */])('onSaveSuccess'),
    __metadata("design:type", Object)
], SetupStmtItemHierMinMaxAllocationsComponent.prototype, "onSaveSuccess", void 0);
__decorate([
    __webpack_require__.i(__WEBPACK_IMPORTED_MODULE_0__angular_component__["k" /* Output */])('onDeleteSuccess'),
    __metadata("design:type", Object)
], SetupStmtItemHierMinMaxAllocationsComponent.prototype, "onDeleteSuccess", void 0);
__decorate([
    __webpack_require__.i(__WEBPACK_IMPORTED_MODULE_0__angular_component__["k" /* Output */])("onclickCancel"),
    __metadata("design:type", Object)
], SetupStmtItemHierMinMaxAllocationsComponent.prototype, "onclickCancel", void 0);
SetupStmtItemHierMinMaxAllocationsComponent = __decorate([
    __webpack_require__.i(__WEBPACK_IMPORTED_MODULE_0__angular_component__["g" /* Component */])({
        selector: 'setupstmtItemHier-minmaxallocations',
        template: __webpack_require__(2158),
        host: { '(window:resize)': 'onWindowResize($event)' }
    }),
    __metadata("design:paramtypes", [typeof (_a = typeof __WEBPACK_IMPORTED_MODULE_0__angular_component__["h" /* Router */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_0__angular_component__["h" /* Router */]) === "function" && _a || Object, typeof (_b = typeof __WEBPACK_IMPORTED_MODULE_3__providers_providers_component__["a" /* AuthenticationService */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_3__providers_providers_component__["a" /* AuthenticationService */]) === "function" && _b || Object, typeof (_c = typeof __WEBPACK_IMPORTED_MODULE_1__kendo_component__["i" /* DialogService */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_1__kendo_component__["i" /* DialogService */]) === "function" && _c || Object, typeof (_d = typeof __WEBPACK_IMPORTED_MODULE_4_ng2_toastr_ng2_toastr__["ToastsManager"] !== "undefined" && __WEBPACK_IMPORTED_MODULE_4_ng2_toastr_ng2_toastr__["ToastsManager"]) === "function" && _d || Object, typeof (_e = typeof __WEBPACK_IMPORTED_MODULE_0__angular_component__["i" /* ViewContainerRef */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_0__angular_component__["i" /* ViewContainerRef */]) === "function" && _e || Object, typeof (_f = typeof __WEBPACK_IMPORTED_MODULE_4_ng2_toastr_ng2_toastr__["ToastOptions"] !== "undefined" && __WEBPACK_IMPORTED_MODULE_4_ng2_toastr_ng2_toastr__["ToastOptions"]) === "function" && _f || Object, typeof (_g = typeof __WEBPACK_IMPORTED_MODULE_3__providers_providers_component__["b" /* ParisDBService */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_3__providers_providers_component__["b" /* ParisDBService */]) === "function" && _g || Object, typeof (_h = typeof __WEBPACK_IMPORTED_MODULE_3__providers_providers_component__["c" /* AutocompleteService */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_3__providers_providers_component__["c" /* AutocompleteService */]) === "function" && _h || Object])
], SetupStmtItemHierMinMaxAllocationsComponent);

var Entity = (function () {
    function Entity() {
        this.indicator = "1";
        this.itemHierMinMaxAllocationsEntity = new ItemHierMinMaxAllocationsEntity();
    }
    return Entity;
}());
var ItemHierMinMaxAllocationsEntity = (function () {
    function ItemHierMinMaxAllocationsEntity() {
    }
    return ItemHierMinMaxAllocationsEntity;
}());
var AutoDataSource = (function () {
    function AutoDataSource() {
    }
    return AutoDataSource;
}());
var _a, _b, _c, _d, _e, _f, _g, _h;


/***/ }),

/***/ 1963:
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "a", function() { return SetupStmtItemHierNewVersionComponent; });
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_0__angular_component__ = __webpack_require__(46);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_1__common_base_component__ = __webpack_require__(17);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_2__providers_providers_component__ = __webpack_require__(9);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_3__kendo_component__ = __webpack_require__(69);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_4_ng2_toastr_ng2_toastr__ = __webpack_require__(12);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_4_ng2_toastr_ng2_toastr___default = __webpack_require__.n(__WEBPACK_IMPORTED_MODULE_4_ng2_toastr_ng2_toastr__);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_5__common_constants__ = __webpack_require__(14);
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






var SetupStmtItemHierNewVersionComponent = (function (_super) {
    __extends(SetupStmtItemHierNewVersionComponent, _super);
    function SetupStmtItemHierNewVersionComponent(router, aservice, _message, toastr, vcr, toastrOptions, service) {
        var _this = _super.call(this, router, aservice, _message, toastr, vcr, toastrOptions, service) || this;
        _this.router = router;
        _this.aservice = aservice;
        _this._message = _message;
        _this.toastr = toastr;
        _this.vcr = vcr;
        _this.toastrOptions = toastrOptions;
        _this.service = service;
        _this.onSaveSuccess = new __WEBPACK_IMPORTED_MODULE_0__angular_component__["j" /* EventEmitter */]();
        _this.onDeleteSuccess = new __WEBPACK_IMPORTED_MODULE_0__angular_component__["j" /* EventEmitter */]();
        _this.onclickCancel = new __WEBPACK_IMPORTED_MODULE_0__angular_component__["j" /* EventEmitter */]();
        _this.entity = new Entity();
        _this.controllerName = 'SetupStmtItemHierarchy';
        return _this;
    }
    SetupStmtItemHierNewVersionComponent.prototype.ngOnInit = function () {
        this.entity.statementId = this.stmtId;
    };
    SetupStmtItemHierNewVersionComponent.prototype.onClickReset = function () {
        this.entity.itemHierNewVersionEntity.itemDescription = this.entity.itemHierNewVersionEntity.effectiveDate = this.entity.itemHierNewVersionEntity.effectiveDateFormatted = null;
    };
    SetupStmtItemHierNewVersionComponent.prototype.closeChild = function () {
        this.onclickCancel.emit();
    };
    SetupStmtItemHierNewVersionComponent.prototype.onClickSave = function () {
        var _this = this;
        if (this.entity.itemHierNewVersionEntity.effectiveDate && !this.isValidDateRange("Effective Date", this.entity.itemHierNewVersionEntity.effectiveDate))
            return;
        this.isLoading = true;
        this.disableSaveButton = true;
        this.service.InsertUpdateData(this.entity, this.controllerName).subscribe(function (result) {
            _this.message = result.json();
            if (_this.message.status) {
                _this.onSaveSuccess.emit(_this.message);
                _this.isLoading = false;
            }
            else {
                _this.showMessage(_this.message.lastUserMessage, __WEBPACK_IMPORTED_MODULE_5__common_constants__["a" /* UserMessages */].showMessageTitle, _this.message.userMessages);
                _this.disableSaveButton = false;
            }
            _this.disableSaveButton = false;
            _this.isLoading = false;
        }, function (error) { this.isLoading = false; });
    };
    SetupStmtItemHierNewVersionComponent.prototype.onEffectiveDateChange = function (value) {
        this.entity.itemHierNewVersionEntity.effectiveDate = value;
        this.entity.itemHierNewVersionEntity.effectiveDateFormatted = value ? this.ConvertToStringDateFormatFullLength(value) : null;
    };
    SetupStmtItemHierNewVersionComponent.prototype.onEffectiveDateClear = function () {
        this.entity.itemHierNewVersionEntity.effectiveDate = this.entity.itemHierNewVersionEntity.effectiveDateFormatted = undefined;
    };
    return SetupStmtItemHierNewVersionComponent;
}(__WEBPACK_IMPORTED_MODULE_1__common_base_component__["a" /* BaseComponent */]));
__decorate([
    __webpack_require__.i(__WEBPACK_IMPORTED_MODULE_0__angular_component__["n" /* Input */])('stmtId'),
    __metadata("design:type", Object)
], SetupStmtItemHierNewVersionComponent.prototype, "stmtId", void 0);
__decorate([
    __webpack_require__.i(__WEBPACK_IMPORTED_MODULE_0__angular_component__["k" /* Output */])('onSaveSuccess'),
    __metadata("design:type", Object)
], SetupStmtItemHierNewVersionComponent.prototype, "onSaveSuccess", void 0);
__decorate([
    __webpack_require__.i(__WEBPACK_IMPORTED_MODULE_0__angular_component__["k" /* Output */])('onDeleteSuccess'),
    __metadata("design:type", Object)
], SetupStmtItemHierNewVersionComponent.prototype, "onDeleteSuccess", void 0);
__decorate([
    __webpack_require__.i(__WEBPACK_IMPORTED_MODULE_0__angular_component__["k" /* Output */])('onclickCancel'),
    __metadata("design:type", Object)
], SetupStmtItemHierNewVersionComponent.prototype, "onclickCancel", void 0);
SetupStmtItemHierNewVersionComponent = __decorate([
    __webpack_require__.i(__WEBPACK_IMPORTED_MODULE_0__angular_component__["g" /* Component */])({
        selector: 'setupstmtItemHier-newversion',
        template: __webpack_require__(2159),
        host: { '(window:resize)': 'onWindowResize($event)' }
    }),
    __metadata("design:paramtypes", [typeof (_a = typeof __WEBPACK_IMPORTED_MODULE_0__angular_component__["h" /* Router */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_0__angular_component__["h" /* Router */]) === "function" && _a || Object, typeof (_b = typeof __WEBPACK_IMPORTED_MODULE_2__providers_providers_component__["a" /* AuthenticationService */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_2__providers_providers_component__["a" /* AuthenticationService */]) === "function" && _b || Object, typeof (_c = typeof __WEBPACK_IMPORTED_MODULE_3__kendo_component__["i" /* DialogService */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_3__kendo_component__["i" /* DialogService */]) === "function" && _c || Object, typeof (_d = typeof __WEBPACK_IMPORTED_MODULE_4_ng2_toastr_ng2_toastr__["ToastsManager"] !== "undefined" && __WEBPACK_IMPORTED_MODULE_4_ng2_toastr_ng2_toastr__["ToastsManager"]) === "function" && _d || Object, typeof (_e = typeof __WEBPACK_IMPORTED_MODULE_0__angular_component__["i" /* ViewContainerRef */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_0__angular_component__["i" /* ViewContainerRef */]) === "function" && _e || Object, typeof (_f = typeof __WEBPACK_IMPORTED_MODULE_4_ng2_toastr_ng2_toastr__["ToastOptions"] !== "undefined" && __WEBPACK_IMPORTED_MODULE_4_ng2_toastr_ng2_toastr__["ToastOptions"]) === "function" && _f || Object, typeof (_g = typeof __WEBPACK_IMPORTED_MODULE_2__providers_providers_component__["b" /* ParisDBService */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_2__providers_providers_component__["b" /* ParisDBService */]) === "function" && _g || Object])
], SetupStmtItemHierNewVersionComponent);

var Entity = (function () {
    function Entity() {
        this.nodeType = "NewVersion";
        this.itemHierNewVersionEntity = new ItemHierNewVersionEntity();
    }
    return Entity;
}());
var ItemHierNewVersionEntity = (function () {
    function ItemHierNewVersionEntity() {
        this.effectiveDateFormatted = '01/01/1971';
    }
    return ItemHierNewVersionEntity;
}());
var _a, _b, _c, _d, _e, _f, _g;


/***/ }),

/***/ 1964:
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "a", function() { return SetupStmtItemHierRecoupableStatementComponent; });
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_0__angular_component__ = __webpack_require__(46);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_1__common_base_component__ = __webpack_require__(17);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_2__providers_providers_component__ = __webpack_require__(9);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_3__kendo_component__ = __webpack_require__(69);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_4_ng2_toastr_ng2_toastr__ = __webpack_require__(12);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_4_ng2_toastr_ng2_toastr___default = __webpack_require__.n(__WEBPACK_IMPORTED_MODULE_4_ng2_toastr_ng2_toastr__);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_5__common_constants__ = __webpack_require__(14);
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






var SetupStmtItemHierRecoupableStatementComponent = (function (_super) {
    __extends(SetupStmtItemHierRecoupableStatementComponent, _super);
    function SetupStmtItemHierRecoupableStatementComponent(router, aservice, _message, toastr, vcr, toastrOptions, service) {
        var _this = _super.call(this, router, aservice, _message, toastr, vcr, toastrOptions, service) || this;
        _this.router = router;
        _this.aservice = aservice;
        _this._message = _message;
        _this.toastr = toastr;
        _this.vcr = vcr;
        _this.toastrOptions = toastrOptions;
        _this.service = service;
        _this.flyOffMode = '';
        _this.onSaveSuccess = new __WEBPACK_IMPORTED_MODULE_0__angular_component__["j" /* EventEmitter */]();
        _this.onDeleteSuccess = new __WEBPACK_IMPORTED_MODULE_0__angular_component__["j" /* EventEmitter */]();
        _this.onclickCancel = new __WEBPACK_IMPORTED_MODULE_0__angular_component__["j" /* EventEmitter */]();
        _this.GridModel = [];
        _this.isLoading = true;
        _this.entity = new Entity();
        _this.controllerName = 'SetupStmtItemHierarchy';
        return _this;
    }
    SetupStmtItemHierRecoupableStatementComponent.prototype.ngOnInit = function () {
        this.setEntity();
    };
    SetupStmtItemHierRecoupableStatementComponent.prototype.setEntity = function () {
        var selectedNode = localStorage.getItem("selectedSetupStmtItemHierarchy") ? JSON.parse(localStorage.getItem("selectedSetupStmtItemHierarchy")) : null;
        var selectedSetupStmtNode = localStorage.getItem("selectedSetupStmtNode") ? JSON.parse(localStorage.getItem("selectedSetupStmtNode")) : null;
        var selectedContractGroup = localStorage.getItem("selectedContractGroup") ? JSON.parse(localStorage.getItem("selectedContractGroup")) : null;
        this.entity.contractId = selectedContractGroup.contractId;
        this.entity.statementId = selectedSetupStmtNode.rootId;
        this.entity.nodeType = selectedNode.nodeType;
        this.entity.nodeId = selectedNode.nodeId;
        this.entity.nodeId1 = selectedNode.nodeId1;
        this.entity.nodeParentId1 = selectedNode.nodeParentId1;
        this.entity.itemCode = this.itemCode;
        this.entity.flag = this.mode == "Add" ? this.ActionFlags.Add : this.ActionFlags.Update;
        this.entity.recoupStmtId = this.recoupStatementId;
        this.entity.recoupItemCode = this.recoupItemCode;
        this.entity.itemHierRecoupableStmtEntity.recoupSequenceNumber = this.recoupSequenceNumber;
        if (this.mode != "Add")
            this.getDetail();
        this.isLoading = false;
    };
    SetupStmtItemHierRecoupableStatementComponent.prototype.getDetail = function () {
        var _this = this;
        this.isLoading = true;
        this.service.SearchDataForDetail({ statementId: this.entity.statementId, itemCode: this.entity.itemCode, nodeType: "RCP", recoupStmtId: this.entity.recoupStmtId, recoupItemCode: this.entity.recoupItemCode }, this.controllerName).subscribe(function (result) {
            if (result.json().message.status) {
                _this.entity.itemHierRecoupableStmtEntity = result.json().entity.itemHierRecoupableStmtEntity;
                _this.entity.itemHierRecoupableStmtEntity.recoupSequenceNumber = _this.recoupSequenceNumber;
            }
            else
                _this.showMessage(result.json().message.lastUserMessage, __WEBPACK_IMPORTED_MODULE_5__common_constants__["a" /* UserMessages */].showMessageTitle, result.json().message.userMessages);
            _this.isLoading = false;
        }, function (error) { this.isLoading = false; });
    };
    SetupStmtItemHierRecoupableStatementComponent.prototype.onClickSearch = function () {
        var _this = this;
        this.isLoading = true;
        this.service.SearchDataForDetail({ refStmtId: this.entity.refStmtId, statementId: this.entity.statementId, nodeType: "RCP_GridResult" }, this.controllerName).subscribe(function (result) {
            if (result.json().message.status) {
                _this.GridResult = result.json().entity.itemHierRecoupableStmtEntityList[0].formatDynamicData;
                _this.preLoadGridData();
            }
            else
                _this.showMessage(result.json().message.lastUserMessage, __WEBPACK_IMPORTED_MODULE_5__common_constants__["a" /* UserMessages */].showMessageTitle, result.json().message.userMessages);
            _this.loadData();
            _this.isLoading = false;
        }, function (error) { this.isLoading = false; });
    };
    SetupStmtItemHierRecoupableStatementComponent.prototype.onClickSave = function () {
        var _this = this;
        if (this.mode == "Add") {
            if (!(this.entity.itemHierRecoupableStmtEntity.rowIndex >= 0 && this.entity.itemHierRecoupableStmtEntity.columnNumber >= 1 && (this.entity.itemHierRecoupableStmtEntity.recoupItemCode && this.entity.itemHierRecoupableStmtEntity.recoupItemCode.length > 0))) {
                this.showMessage('Please select a cell which has an item associated with it');
                return false;
            }
        }
        this.isLoading = true;
        this.service.InsertUpdateData(this.entity, this.controllerName).subscribe(function (result) {
            _this.message = result.json();
            if (_this.message.status)
                _this.onSaveSuccess.emit(_this.message);
            else {
                _this.showMessage(_this.message.lastUserMessage, __WEBPACK_IMPORTED_MODULE_5__common_constants__["a" /* UserMessages */].showMessageTitle, _this.message.userMessages);
                _this.disableSaveButton = false;
            }
            _this.isLoading = false;
        }, function (error) { this.isLoading = false; });
    };
    SetupStmtItemHierRecoupableStatementComponent.prototype.openFlyoffSearch = function () {
        this.flyOffMode = "Stmt";
        this.tempFlyoffRow = null;
    };
    SetupStmtItemHierRecoupableStatementComponent.prototype.onClickFlyoff = function (e) {
        this.tempFlyoffRow = e;
    };
    SetupStmtItemHierRecoupableStatementComponent.prototype.postClearFlyOffSearch = function () {
        this.entity.itemHierRecoupableStmtEntity.obligationNumber = this.entity.refStmtId = null;
    };
    SetupStmtItemHierRecoupableStatementComponent.prototype.closeSearch = function () {
        this.flyOffMode = "";
        this.tempFlyoffRow = null;
    };
    SetupStmtItemHierRecoupableStatementComponent.prototype.ondblClickflyoff = function (e) {
        this.entity.itemHierRecoupableStmtEntity.obligationNumber = e.dataItem.obligationNumber;
        this.entity.refStmtId = e.dataItem.statementId;
        this.flyOffMode = "";
    };
    SetupStmtItemHierRecoupableStatementComponent.prototype.onFlyOffOk = function () {
        if (!this.tempFlyoffRow) {
            this.showMessage(__WEBPACK_IMPORTED_MODULE_5__common_constants__["a" /* UserMessages */].okselectRecord);
            return;
        }
        this.ondblClickflyoff(this.tempFlyoffRow);
    };
    SetupStmtItemHierRecoupableStatementComponent.prototype.closeChild = function () {
        this.onclickCancel.emit();
    };
    SetupStmtItemHierRecoupableStatementComponent.prototype.preLoadGridData = function () {
        this.GridModel = [];
        this.GridModel.push({ field: "description", title: "Description", width: 70, filterable: true, alignment: 'text-left' });
        for (var _i = 0, _a = Object.keys(this.GridResult[this.GridResult.length - 1]); _i < _a.length; _i++) {
            var colName = _a[_i];
            if (colName != "description")
                this.GridModel.push({ field: colName, title: this.GridResult[this.GridResult.length - 1][colName], width: 30, filterable: true, hidden: (colName.indexOf("column") >= 0 || (colName == "rowNbr")) ? true : false, alignment: 'text-left' });
            this.GridResult = this.GridResult.map(function (i, index) {
                i.myIndex = index + 1;
                return i;
            });
        }
        this.GridResult.splice(this.GridResult.length - 1);
    };
    SetupStmtItemHierRecoupableStatementComponent.prototype.postLoadGridData = function () {
        var _this = this;
        setTimeout(function () {
            var table = document.querySelectorAll('.k-grid-content table')[1];
            _this.GridResult.forEach(function (d) {
                if (d.column3.length > 1) {
                    for (var i = 0; i < d.column3.length; i++) {
                        if (d.column3.charAt(i) == "1")
                            table.rows[d.myIndex - 1].cells[i + 1].classList.add('cellColorRed');
                    }
                }
            });
        });
    };
    SetupStmtItemHierRecoupableStatementComponent.prototype.onSelectGridRow = function (e) {
        this.entity.itemHierRecoupableStmtEntity.rowNumber = e.dataItem.rowNbr;
        this.entity.itemHierRecoupableStmtEntity.columnNumber = e.columnIndex;
        this.entity.itemHierRecoupableStmtEntity.rowIndex = e.rowIndex;
        this.entity.itemHierRecoupableStmtEntity.recoupItemCode = e.dataItem[e.column.field];
    };
    SetupStmtItemHierRecoupableStatementComponent.prototype.onClickDelete = function () {
        var _this = this;
        if (this.mode == "Delete") {
            this.showConfirmation('Do you Want to delete the selected Recoupable Statement?').subscribe(function (result) {
                _this.confirmResult = result;
                if (_this.confirmResult.value) {
                    _this.isLoading = true;
                    _this.service.DeleteByEntity(_this.entity, _this.controllerName).subscribe(function (result) {
                        _this.message = result.json();
                        _this.onDeleteSuccess.emit(_this.message);
                    }, function (error) { this.isLoading = false; });
                }
            });
        }
        else
            this.closeChild();
        this.isLoading = false;
    };
    return SetupStmtItemHierRecoupableStatementComponent;
}(__WEBPACK_IMPORTED_MODULE_1__common_base_component__["a" /* BaseComponent */]));
__decorate([
    __webpack_require__.i(__WEBPACK_IMPORTED_MODULE_0__angular_component__["n" /* Input */])('itemCode'),
    __metadata("design:type", Object)
], SetupStmtItemHierRecoupableStatementComponent.prototype, "itemCode", void 0);
__decorate([
    __webpack_require__.i(__WEBPACK_IMPORTED_MODULE_0__angular_component__["n" /* Input */])('recoupStatementId'),
    __metadata("design:type", Object)
], SetupStmtItemHierRecoupableStatementComponent.prototype, "recoupStatementId", void 0);
__decorate([
    __webpack_require__.i(__WEBPACK_IMPORTED_MODULE_0__angular_component__["n" /* Input */])('recoupItemCode'),
    __metadata("design:type", Object)
], SetupStmtItemHierRecoupableStatementComponent.prototype, "recoupItemCode", void 0);
__decorate([
    __webpack_require__.i(__WEBPACK_IMPORTED_MODULE_0__angular_component__["n" /* Input */])('mode'),
    __metadata("design:type", Object)
], SetupStmtItemHierRecoupableStatementComponent.prototype, "mode", void 0);
__decorate([
    __webpack_require__.i(__WEBPACK_IMPORTED_MODULE_0__angular_component__["n" /* Input */])('recoupSequenceNumber'),
    __metadata("design:type", Object)
], SetupStmtItemHierRecoupableStatementComponent.prototype, "recoupSequenceNumber", void 0);
__decorate([
    __webpack_require__.i(__WEBPACK_IMPORTED_MODULE_0__angular_component__["n" /* Input */])('kpScrollHeight'),
    __metadata("design:type", Object)
], SetupStmtItemHierRecoupableStatementComponent.prototype, "kpScrollHeight", void 0);
__decorate([
    __webpack_require__.i(__WEBPACK_IMPORTED_MODULE_0__angular_component__["k" /* Output */])('onSaveSuccess'),
    __metadata("design:type", Object)
], SetupStmtItemHierRecoupableStatementComponent.prototype, "onSaveSuccess", void 0);
__decorate([
    __webpack_require__.i(__WEBPACK_IMPORTED_MODULE_0__angular_component__["k" /* Output */])('onDeleteSuccess'),
    __metadata("design:type", Object)
], SetupStmtItemHierRecoupableStatementComponent.prototype, "onDeleteSuccess", void 0);
__decorate([
    __webpack_require__.i(__WEBPACK_IMPORTED_MODULE_0__angular_component__["k" /* Output */])('onclickCancel'),
    __metadata("design:type", Object)
], SetupStmtItemHierRecoupableStatementComponent.prototype, "onclickCancel", void 0);
SetupStmtItemHierRecoupableStatementComponent = __decorate([
    __webpack_require__.i(__WEBPACK_IMPORTED_MODULE_0__angular_component__["g" /* Component */])({
        selector: 'setupstmtItemHier-recoupablestmt',
        template: __webpack_require__(2160),
        host: { '(window:resize)': 'onWindowResize($event)' }
    }),
    __metadata("design:paramtypes", [typeof (_a = typeof __WEBPACK_IMPORTED_MODULE_0__angular_component__["h" /* Router */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_0__angular_component__["h" /* Router */]) === "function" && _a || Object, typeof (_b = typeof __WEBPACK_IMPORTED_MODULE_2__providers_providers_component__["a" /* AuthenticationService */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_2__providers_providers_component__["a" /* AuthenticationService */]) === "function" && _b || Object, typeof (_c = typeof __WEBPACK_IMPORTED_MODULE_3__kendo_component__["i" /* DialogService */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_3__kendo_component__["i" /* DialogService */]) === "function" && _c || Object, typeof (_d = typeof __WEBPACK_IMPORTED_MODULE_4_ng2_toastr_ng2_toastr__["ToastsManager"] !== "undefined" && __WEBPACK_IMPORTED_MODULE_4_ng2_toastr_ng2_toastr__["ToastsManager"]) === "function" && _d || Object, typeof (_e = typeof __WEBPACK_IMPORTED_MODULE_0__angular_component__["i" /* ViewContainerRef */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_0__angular_component__["i" /* ViewContainerRef */]) === "function" && _e || Object, typeof (_f = typeof __WEBPACK_IMPORTED_MODULE_4_ng2_toastr_ng2_toastr__["ToastOptions"] !== "undefined" && __WEBPACK_IMPORTED_MODULE_4_ng2_toastr_ng2_toastr__["ToastOptions"]) === "function" && _f || Object, typeof (_g = typeof __WEBPACK_IMPORTED_MODULE_2__providers_providers_component__["b" /* ParisDBService */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_2__providers_providers_component__["b" /* ParisDBService */]) === "function" && _g || Object])
], SetupStmtItemHierRecoupableStatementComponent);

var Entity = (function () {
    function Entity() {
        this.itemHierRecoupableStmtEntity = new ItemHierRecoupableStmtEntity();
    }
    return Entity;
}());
var ItemHierRecoupableStmtEntity = (function () {
    function ItemHierRecoupableStmtEntity() {
        this.recoupItemCode = null;
    }
    return ItemHierRecoupableStmtEntity;
}());
var _a, _b, _c, _d, _e, _f, _g;


/***/ }),

/***/ 1966:
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "a", function() { return ItmHieTotalComponent; });
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_0__angular_component__ = __webpack_require__(46);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_1__kendo_component__ = __webpack_require__(69);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_2__common_base_component__ = __webpack_require__(17);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_3__providers_providers_component__ = __webpack_require__(9);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_4_ng2_toastr_ng2_toastr__ = __webpack_require__(12);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_4_ng2_toastr_ng2_toastr___default = __webpack_require__.n(__WEBPACK_IMPORTED_MODULE_4_ng2_toastr_ng2_toastr__);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_5__common_constants__ = __webpack_require__(14);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_6_rxjs_observable_forkJoin__ = __webpack_require__(97);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_6_rxjs_observable_forkJoin___default = __webpack_require__.n(__WEBPACK_IMPORTED_MODULE_6_rxjs_observable_forkJoin__);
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







var ItmHieTotalComponent = (function (_super) {
    __extends(ItmHieTotalComponent, _super);
    function ItmHieTotalComponent(_router, aservice, _message, toastr, vcr, toastrOptions, service, zone, autoservice) {
        var _this = _super.call(this, _router, aservice, _message, toastr, vcr, toastrOptions, service) || this;
        _this._router = _router;
        _this.aservice = aservice;
        _this._message = _message;
        _this.toastr = toastr;
        _this.vcr = vcr;
        _this.toastrOptions = toastrOptions;
        _this.service = service;
        _this.zone = zone;
        _this.autoservice = autoservice;
        _this.resultCtrlHeightGet = new __WEBPACK_IMPORTED_MODULE_0__angular_component__["j" /* EventEmitter */]();
        _this.onSaveSuccess = new __WEBPACK_IMPORTED_MODULE_0__angular_component__["j" /* EventEmitter */]();
        _this.onDeleteSuccess = new __WEBPACK_IMPORTED_MODULE_0__angular_component__["j" /* EventEmitter */]();
        _this.onclickCancel = new __WEBPACK_IMPORTED_MODULE_0__angular_component__["j" /* EventEmitter */]();
        _this.gridAssignState = { skip: _this.state.skip, take: _this.state.take };
        _this.gridUnAssignState = { skip: _this.state.skip, take: _this.state.take };
        _this.gridConfigUnAssign = _this.cloneGridConfig();
        _this.gridConfigAssign = _this.cloneGridConfig();
        _this.GridModelUnAssigned = [{ field: 'statementSection', title: 'Section', width: 250, filterable: true, },
            { field: 'rowLabel', title: 'Row', width: 250, filterable: true, }];
        _this.GridModelAssigned = [{ field: 'rowOperationCode', title: 'Operation', width: 110, filterable: true, },
            { field: 'fromRowLabel', title: 'Row From', width: 110, filterable: true, },
            { field: 'toRowLabel', title: 'Row To', width: 110, filterable: true, }];
        _this.entity = new Entity();
        _this.autoDataSource = new AutoDataSource();
        _this.controllerName = "SetupStmtItemHierarchy";
        _this.gridConfigUnAssign.selectable.mode = 'multiple';
        _this.gridConfigUnAssign.selectable.checkboxOnly = false;
        _this.gridConfigAssign.selectable.mode = 'multiple';
        _this.gridConfigAssign.selectable.checkboxOnly = false;
        return _this;
    }
    ItmHieTotalComponent.prototype.ngOnInit = function () {
        this.setEntity();
        this.fillAutocomplete();
    };
    ItmHieTotalComponent.prototype.ngDoCheck = function () {
        this.gridConfigUnAssign.height = this.kpScrollHeight - this.calDynamicHeight();
        this.gridConfigAssign.height = this.kpScrollHeight - this.calDynamicHeight();
    };
    ItmHieTotalComponent.prototype.calDynamicHeight = function () {
        var tempVar;
        if (this.mode == 'Add' || this.mode == 'Edit') {
            if (this.topResultCtrlElementView != undefined && this.btmResultCtrlElementView != undefined)
                tempVar = this.topResultCtrlElementView.nativeElement.offsetHeight + this.btmResultCtrlElementView.nativeElement.offsetHeight + 60;
        }
        else {
            if (this.topResultCtrlElementView != undefined)
                tempVar = this.topResultCtrlElementView.nativeElement.offsetHeight + 55;
        }
        return tempVar;
    };
    ItmHieTotalComponent.prototype.setEntity = function () {
        var selectedItemHierNode = localStorage.getItem("selectedSetupStmtItemHierarchy") ? JSON.parse(localStorage.getItem("selectedSetupStmtItemHierarchy")) : null;
        var selectedStmtNode = localStorage.getItem("selectedSetupStmtNode") ? JSON.parse(localStorage.getItem("selectedSetupStmtNode")) : null;
        var searchModelContract = JSON.parse(localStorage.getItem("selectedContractGroup"));
        this.entity.nodeType = selectedItemHierNode.nodeType;
        this.entity.nodeId = selectedItemHierNode.nodeId;
        this.entity.nodeId1 = selectedItemHierNode.nodeId1;
        this.entity.nodeParentId1 = selectedItemHierNode.nodeParentId1;
        this.entity.statementId = selectedStmtNode.rootId;
        this.entity.contractId = searchModelContract.contractId;
        this.entity.versionId = this.versionId;
        this.entity.flag = this.entity.Flag = this.mode == "Add" ? this.ActionFlags.Add : this.ActionFlags.Update;
        this.entity.itemHierTotalEntity.effectiveDateFormatted = searchModelContract.effectiveDate;
        this.entity.itemHierTotalEntity.effectiveDate = this.ConvertToDateFormat(this.entity.itemHierTotalEntity.effectiveDateFormatted);
    };
    ItmHieTotalComponent.prototype.updateEntity = function (resultEntity) {
        this.entity.itemHierTotalEntity = resultEntity.itemHierTotalEntity;
        this.entity.versionId = this.versionId;
        this.entity.itemHierTotalEntity.effectiveDate = this.ConvertToDateFormat(resultEntity.itemHierTotalEntity.effectiveDateFormatted);
        this.entity.itemHierTotalEntity.expirationDate = this.ConvertToDateFormat(resultEntity.itemHierTotalEntity.expirationDateFormatted);
        this.entity.itemHierTotalEntity.columnDesc = this.getItemDataFromContainer(this.autoDataSource.itemCategoryList, resultEntity.itemHierTotalEntity.itemCategoryCode);
        this.entity.itemHierTotalEntity.scheduleDesc = this.getItemDataFromContainer(this.autoDataSource.scheduleAList, resultEntity.itemHierTotalEntity.rptAsSchaColumn);
        this.getInputfocusElem();
        this.isLoading = false;
    };
    ItmHieTotalComponent.prototype.fillAutocomplete = function () {
        var _this = this;
        this.isLoading = true;
        __webpack_require__.i(__WEBPACK_IMPORTED_MODULE_6_rxjs_observable_forkJoin__["forkJoin"])([this.autoservice.GetListItemData({ ItemData: 'ITEM_CATEGORY', ItemValue: 1 }, __WEBPACK_IMPORTED_MODULE_5__common_constants__["h" /* ApiActionName */].GetMarketSystemCodeDescriptionList),
            this.autoservice.GetListItemData({ ItemData: null, ItemValue: this.entity.statementId }, __WEBPACK_IMPORTED_MODULE_5__common_constants__["h" /* ApiActionName */].GetScheduleAList),
            this.service.SearchDataForDetail({ statementId: this.entity.statementId, versionId: this.entity.versionId, nodeType: "TOT_Available" }, this.controllerName)
        ]).subscribe(function (results) {
            var tempItemCatData = [];
            results[0].json().forEach(function (d) {
                if (_this.entity.nodeType == "TOT" && (d.itemData.toUpperCase() == "TOTAL"))
                    tempItemCatData.push(d);
            });
            _this.autoDataSource.itemCategoryList = tempItemCatData;
            _this.autoDataSource.scheduleAList = results[1].json();
            if (results[2].json().message.status) {
                _this.gridResultUnAssign = results[2].json().entity.itemHierTotalEntityList;
                _this.gridDataUnAssign = _this.loadDataCustom(_this.gridResultUnAssign);
            }
            else {
                _this.showMessage(results[2].json().message.lastUserMessage, __WEBPACK_IMPORTED_MODULE_5__common_constants__["a" /* UserMessages */].showMessageTitle, results[2].json().message.userMessages);
                _this.isLoading = false;
                return;
            }
            if (_this.mode != "Add") {
                __webpack_require__.i(__WEBPACK_IMPORTED_MODULE_6_rxjs_observable_forkJoin__["forkJoin"])([
                    _this.service.SearchDataForDetail({ versionId: _this.entity.versionId, nodeType: _this.entity.nodeType, indicator: '0' }, _this.controllerName),
                    _this.service.SearchDataForDetail({ versionId: _this.entity.versionId, nodeType: "TOT_Assigned", indicator: '1' }, _this.controllerName)
                ]).subscribe(function (results) {
                    if (results[0].json().message.status) {
                        _this.updateEntity(results[0].json().entity);
                    }
                    else
                        _this.showMessage(results[0].json().message.lastUserMessage, __WEBPACK_IMPORTED_MODULE_5__common_constants__["a" /* UserMessages */].showMessageTitle, results[0].json().message.userMessages);
                    _this.bindGrid(results[1]);
                });
            }
            else
                _this.isLoading = false;
        }, function (errData) { _this.isLoading = false; });
    };
    ItmHieTotalComponent.prototype.bindGrid = function (result) {
        this.isLoading = true;
        if (result.json().message.status) {
            this.gridResultAssign = result.json().entity.itemHierTotalEntityList;
        }
        else {
            this.showMessage(result.json().message.lastUserMessage, __WEBPACK_IMPORTED_MODULE_5__common_constants__["a" /* UserMessages */].showMessageTitle, result.json().message.userMessages);
        }
        this.gridDataAssign = this.loadDataCustom(this.gridResultAssign);
        this.isLoading = false;
    };
    ItmHieTotalComponent.prototype.onChangeEffectiveDate = function (value) {
        this.entity.itemHierTotalEntity.effectiveDate = value;
        this.entity.itemHierTotalEntity.effectiveDateFormatted = value ? this.ConvertToStringDateFormatFullLength(value) : null;
    };
    ItmHieTotalComponent.prototype.onClearEffectiveDate = function () {
        this.entity.itemHierTotalEntity.effectiveDate = this.entity.itemHierTotalEntity.effectiveDateFormatted = undefined;
    };
    ItmHieTotalComponent.prototype.onChangeExpirationDate = function (value) {
        this.entity.itemHierTotalEntity.expirationDate = value;
        this.entity.itemHierTotalEntity.expirationDateFormatted = value ? this.ConvertToStringDateFormatFullLength(value) : null;
    };
    ItmHieTotalComponent.prototype.onClearExpirationDate = function () {
        this.entity.itemHierTotalEntity.expirationDate = this.entity.itemHierTotalEntity.expirationDateFormatted = undefined;
    };
    ItmHieTotalComponent.prototype.onItemCategoryChange = function (value) {
        this.entity.itemHierTotalEntity.itemCategoryCode = value ? value : null;
        this.entity.itemHierTotalEntity.columnDesc = this.getItemDataFromContainer(this.autoDataSource.itemCategoryList, value);
    };
    ItmHieTotalComponent.prototype.onScheduleAChange = function (value) {
        this.entity.itemHierTotalEntity.rptAsSchaColumn = value ? value : null;
        this.entity.itemHierTotalEntity.scheduleDesc = this.getItemDataFromContainer(this.autoDataSource.scheduleAList, value);
    };
    ItmHieTotalComponent.prototype.onMultiselectUnAssign = function (rows) {
        this.entity.itemHierTotalEntity.mySelectionsUnassigned = rows;
    };
    ItmHieTotalComponent.prototype.onMultiselectAssign = function (rows) {
        this.entity.itemHierTotalEntity.mySelectionsAssigned = rows;
    };
    ItmHieTotalComponent.prototype.dataStateChangeUnAssign = function (state) {
        this.gridUnAssignState = state;
        this.gridDataUnAssign = __webpack_require__.i(__WEBPACK_IMPORTED_MODULE_1__kendo_component__["j" /* process */])(this.gridResultUnAssign, this.gridUnAssignState);
    };
    ItmHieTotalComponent.prototype.dataStateChangeAssign = function (state) {
        this.gridAssignState = state;
        this.gridDataAssign = __webpack_require__.i(__WEBPACK_IMPORTED_MODULE_1__kendo_component__["j" /* process */])(this.gridResultAssign, this.gridAssignState);
    };
    ItmHieTotalComponent.prototype.resetFilterUnAssign = function () {
        this.gridUnAssignState.filter = undefined;
        this.gridDataUnAssign = { data: this.gridResultUnAssign, total: this.gridResultUnAssign.length };
    };
    ItmHieTotalComponent.prototype.resetFilterAssign = function () {
        this.gridAssignState.filter = undefined;
        this.gridDataAssign = { data: this.gridResultAssign, total: this.gridResultAssign.length };
    };
    ItmHieTotalComponent.prototype.onClickAdd = function () {
        this.pushData("+");
    };
    ItmHieTotalComponent.prototype.onClickSubstract = function () {
        this.pushData("-");
    };
    ItmHieTotalComponent.prototype.pushData = function (mode) {
        var _this = this;
        var fromLabel = "";
        var fromSequenceNumber = 0;
        var toRowLabel = "";
        var toSequenceNumber = 0;
        for (var i = 0; i < this.entity.itemHierTotalEntity.mySelectionsUnassigned.length; i++) {
            if (this.gridResultAssign && this.gridResultAssign.filter(function (d) {
                return _this.entity.itemHierTotalEntity.mySelectionsUnassigned[i].rowSequenceNumber >= d.fromSequenceNumber
                    && _this.entity.itemHierTotalEntity.mySelectionsUnassigned[i].rowSequenceNumber <= d.toSequenceNumber;
            }).length > 0) {
                this.showMessage("Cannot add/subtract duplicate rows");
                return;
            }
            if (i == 0) {
                fromLabel = this.entity.itemHierTotalEntity.mySelectionsUnassigned[i].rowLabel;
                fromSequenceNumber = this.entity.itemHierTotalEntity.mySelectionsUnassigned[i].rowSequenceNumber;
            }
            if (i == this.entity.itemHierTotalEntity.mySelectionsUnassigned.length - 1) {
                toRowLabel = this.entity.itemHierTotalEntity.mySelectionsUnassigned[i].rowLabel;
                toSequenceNumber = this.entity.itemHierTotalEntity.mySelectionsUnassigned[i].rowSequenceNumber;
            }
            if (i != 0 && this.entity.itemHierTotalEntity.mySelectionsUnassigned[i].rowSequenceNumber != fromSequenceNumber + i) {
                this.showMessage("Can only have continues selection");
                return;
            }
        }
        if (!this.gridResultAssign) {
            this.gridResultAssign = [];
        }
        this.gridResultAssign.push({
            rowOperationCode: mode, fromRowLabel: fromLabel, toRowLabel: toRowLabel, fromSequenceNumber: fromSequenceNumber, toSequenceNumber: toSequenceNumber
        });
        this.gridDataAssign = this.loadDataCustom(this.gridResultAssign);
    };
    ItmHieTotalComponent.prototype.onClickRemove = function () {
        var _this = this;
        var index;
        for (var i = 0; i < this.entity.itemHierTotalEntity.mySelectionsAssigned.length; i++) {
            index = this.gridResultAssign.findIndex(function (ind) { return (ind.fromSequenceNumber == _this.entity.itemHierTotalEntity.mySelectionsAssigned[i].fromSequenceNumber && ind.toSequenceNumber == _this.entity.itemHierTotalEntity.mySelectionsAssigned[i].toSequenceNumber); });
            if (index > -1) {
                this.gridResultAssign.splice(index, 1);
            }
        }
        this.gridDataAssign = this.loadDataCustom(this.gridResultAssign);
    };
    ItmHieTotalComponent.prototype.checkFormValid = function () {
        return (!this.entity.itemHierTotalEntity.statementItemCode || !this.entity.itemHierTotalEntity.statementItemDescription || !this.entity.itemHierTotalEntity.effectiveDate || !this.entity.itemHierTotalEntity.columnDesc || this.disableSaveButton);
    };
    ItmHieTotalComponent.prototype.onClickSave = function () {
        var _this = this;
        if (!this.IsAlphaNumeric(this.entity.itemHierTotalEntity.statementItemCode)) {
            this.showMessage('ItemCode accepts only Alpha Numeric').subscribe(function (result) {
                _this.setFocusAfterValidation("totalitemCode", "HTML");
            });
            return;
        }
        if (this.entity.itemHierTotalEntity.effectiveDate && !this.isValidDateRange("Effective Date", this.entity.itemHierTotalEntity.effectiveDate))
            return;
        if (this.entity.itemHierTotalEntity.expirationDate && !this.isValidDateRange("Expiration Date", this.entity.itemHierTotalEntity.expirationDate))
            return;
        if (!this.validateDate(this.entity.itemHierTotalEntity.expirationDateFormatted)) {
            if (this.entity.itemHierTotalEntity.expirationDateFormatted == __WEBPACK_IMPORTED_MODULE_5__common_constants__["i" /* Formats */].DatePlaceHolder)
                this.entity.itemHierTotalEntity.expirationDateFormatted = null;
            else {
                this.showMessage("Invalid Expiration Date ").subscribe(function (result) {
                    _this.setFocusAfterValidation("ExpirationDate");
                });
                return;
            }
        }
        if (this.entity.itemHierTotalEntity.effectiveDate && this.entity.itemHierTotalEntity.expirationDate && this.entity.itemHierTotalEntity.expirationDate < this.entity.itemHierTotalEntity.effectiveDate) {
            this.showMessage(__WEBPACK_IMPORTED_MODULE_5__common_constants__["a" /* UserMessages */].ExpirationDateError).subscribe(function (result) {
                _this.setFocusAfterValidation("ExpirationDate");
            });
            return;
        }
        this.isLoading = true;
        this.disableSaveButton = true;
        var strListData;
        if (this.gridResultAssign)
            this.gridResultAssign.forEach(function (d) { strListData = (strListData ? strListData + "~" : "") + d.rowOperationCode + "|" + d.fromSequenceNumber + "|" + d.toSequenceNumber; });
        this.entity.itemHierTotalEntity.stringList = strListData;
        this.service.InsertUpdateData(this.entity, this.controllerName).subscribe(function (result) {
            _this.message = result.json();
            if (_this.message.status) {
                _this.message.itemCode = _this.entity.itemHierTotalEntity.statementItemCode;
                _this.onSaveSuccess.emit(_this.message);
            }
            else {
                _this.showMessage(_this.message.lastUserMessage, __WEBPACK_IMPORTED_MODULE_5__common_constants__["a" /* UserMessages */].showMessageTitle, _this.message.userMessages);
                _this.disableSaveButton = false;
            }
            _this.isLoading = false;
        }, function (error) { this.isLoading = false; this.disableSaveButton = false; });
    };
    ItmHieTotalComponent.prototype.onClickDelete = function () {
        var _this = this;
        if (this.mode == "Delete") {
            this.showConfirmation('Do you want to delete the selected Total?').subscribe(function (result) {
                _this.confirmResult = result;
                if (_this.confirmResult.value) {
                    _this.isLoading = true;
                    _this.service.SearchDataForDetail({ statementId: _this.entity.statementId, nodeType: "ItemDeletion", itemCode: _this.itemCode, Indicator: 1 }, _this.controllerName).subscribe(function (result) {
                        if (!result.json().message.status) {
                            _this.showDependency = true;
                            _this.isLoading = false;
                        }
                        else
                            _this.service.DeleteByEntity(_this.entity, _this.controllerName).subscribe(function (result) {
                                _this.onDeleteSuccess.emit(result.json());
                                _this.isLoading = false;
                            }, function (error) { this.isLoading = false; });
                    }, function (error) { this.isLoading = false; });
                }
            });
        }
        else
            this.closeChild();
    };
    ItmHieTotalComponent.prototype.onClickClose = function () {
        this.showDependency = false;
    };
    ItmHieTotalComponent.prototype.closeChild = function () {
        this.onclickCancel.emit();
    };
    return ItmHieTotalComponent;
}(__WEBPACK_IMPORTED_MODULE_2__common_base_component__["a" /* BaseComponent */]));
__decorate([
    __webpack_require__.i(__WEBPACK_IMPORTED_MODULE_0__angular_component__["n" /* Input */])('mode'),
    __metadata("design:type", Object)
], ItmHieTotalComponent.prototype, "mode", void 0);
__decorate([
    __webpack_require__.i(__WEBPACK_IMPORTED_MODULE_0__angular_component__["n" /* Input */])('versionId'),
    __metadata("design:type", Object)
], ItmHieTotalComponent.prototype, "versionId", void 0);
__decorate([
    __webpack_require__.i(__WEBPACK_IMPORTED_MODULE_0__angular_component__["n" /* Input */])('kpScrollHeight'),
    __metadata("design:type", Object)
], ItmHieTotalComponent.prototype, "kpScrollHeight", void 0);
__decorate([
    __webpack_require__.i(__WEBPACK_IMPORTED_MODULE_0__angular_component__["n" /* Input */])('header'),
    __metadata("design:type", Object)
], ItmHieTotalComponent.prototype, "header", void 0);
__decorate([
    __webpack_require__.i(__WEBPACK_IMPORTED_MODULE_0__angular_component__["n" /* Input */])('itemCode'),
    __metadata("design:type", Object)
], ItmHieTotalComponent.prototype, "itemCode", void 0);
__decorate([
    __webpack_require__.i(__WEBPACK_IMPORTED_MODULE_0__angular_component__["k" /* Output */])('resultCtrlHeightGet'),
    __metadata("design:type", Object)
], ItmHieTotalComponent.prototype, "resultCtrlHeightGet", void 0);
__decorate([
    __webpack_require__.i(__WEBPACK_IMPORTED_MODULE_0__angular_component__["k" /* Output */])('onSaveSuccess'),
    __metadata("design:type", Object)
], ItmHieTotalComponent.prototype, "onSaveSuccess", void 0);
__decorate([
    __webpack_require__.i(__WEBPACK_IMPORTED_MODULE_0__angular_component__["k" /* Output */])('onDeleteSuccess'),
    __metadata("design:type", Object)
], ItmHieTotalComponent.prototype, "onDeleteSuccess", void 0);
__decorate([
    __webpack_require__.i(__WEBPACK_IMPORTED_MODULE_0__angular_component__["k" /* Output */])('onclickCancel'),
    __metadata("design:type", Object)
], ItmHieTotalComponent.prototype, "onclickCancel", void 0);
__decorate([
    __webpack_require__.i(__WEBPACK_IMPORTED_MODULE_0__angular_component__["p" /* ViewChild */])('btmResultCtrl'),
    __metadata("design:type", typeof (_a = typeof __WEBPACK_IMPORTED_MODULE_0__angular_component__["q" /* ElementRef */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_0__angular_component__["q" /* ElementRef */]) === "function" && _a || Object)
], ItmHieTotalComponent.prototype, "btmResultCtrlElementView", void 0);
ItmHieTotalComponent = __decorate([
    __webpack_require__.i(__WEBPACK_IMPORTED_MODULE_0__angular_component__["g" /* Component */])({
        selector: 'setupstmtItemHier-total',
        template: __webpack_require__(2162),
        host: { '(window:resize)': 'onWindowResize($event)' }
    }),
    __metadata("design:paramtypes", [typeof (_b = typeof __WEBPACK_IMPORTED_MODULE_0__angular_component__["h" /* Router */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_0__angular_component__["h" /* Router */]) === "function" && _b || Object, typeof (_c = typeof __WEBPACK_IMPORTED_MODULE_3__providers_providers_component__["a" /* AuthenticationService */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_3__providers_providers_component__["a" /* AuthenticationService */]) === "function" && _c || Object, typeof (_d = typeof __WEBPACK_IMPORTED_MODULE_1__kendo_component__["i" /* DialogService */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_1__kendo_component__["i" /* DialogService */]) === "function" && _d || Object, typeof (_e = typeof __WEBPACK_IMPORTED_MODULE_4_ng2_toastr_ng2_toastr__["ToastsManager"] !== "undefined" && __WEBPACK_IMPORTED_MODULE_4_ng2_toastr_ng2_toastr__["ToastsManager"]) === "function" && _e || Object, typeof (_f = typeof __WEBPACK_IMPORTED_MODULE_0__angular_component__["i" /* ViewContainerRef */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_0__angular_component__["i" /* ViewContainerRef */]) === "function" && _f || Object, typeof (_g = typeof __WEBPACK_IMPORTED_MODULE_4_ng2_toastr_ng2_toastr__["ToastOptions"] !== "undefined" && __WEBPACK_IMPORTED_MODULE_4_ng2_toastr_ng2_toastr__["ToastOptions"]) === "function" && _g || Object, typeof (_h = typeof __WEBPACK_IMPORTED_MODULE_3__providers_providers_component__["b" /* ParisDBService */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_3__providers_providers_component__["b" /* ParisDBService */]) === "function" && _h || Object, typeof (_j = typeof __WEBPACK_IMPORTED_MODULE_0__angular_component__["o" /* NgZone */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_0__angular_component__["o" /* NgZone */]) === "function" && _j || Object, typeof (_k = typeof __WEBPACK_IMPORTED_MODULE_3__providers_providers_component__["c" /* AutocompleteService */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_3__providers_providers_component__["c" /* AutocompleteService */]) === "function" && _k || Object])
], ItmHieTotalComponent);

var Entity = (function () {
    function Entity() {
        this.itemHierTotalEntity = new ItemHierTotalEntity();
    }
    return Entity;
}());
var ItemHierTotalEntity = (function () {
    function ItemHierTotalEntity() {
        this.excludefromCalcIndicator = false;
        this.totalOnlyIndicator = 1;
        this.wizardIndicator = false;
        this.mySelectionsUnassigned = [];
        this.mySelectionsAssigned = [];
    }
    return ItemHierTotalEntity;
}());
var AutoDataSource = (function () {
    function AutoDataSource() {
    }
    return AutoDataSource;
}());
var _a, _b, _c, _d, _e, _f, _g, _h, _j, _k;


/***/ }),

/***/ 1967:
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "a", function() { return ItmHieContractConstantComponent; });
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_0__angular_component__ = __webpack_require__(46);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_1__kendo_component__ = __webpack_require__(69);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_2__common_base_component__ = __webpack_require__(17);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_3__providers_providers_component__ = __webpack_require__(9);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_4_ng2_toastr_ng2_toastr__ = __webpack_require__(12);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_4_ng2_toastr_ng2_toastr___default = __webpack_require__.n(__WEBPACK_IMPORTED_MODULE_4_ng2_toastr_ng2_toastr__);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_5__common_constants__ = __webpack_require__(14);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_6_rxjs_observable_forkJoin__ = __webpack_require__(97);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_6_rxjs_observable_forkJoin___default = __webpack_require__.n(__WEBPACK_IMPORTED_MODULE_6_rxjs_observable_forkJoin__);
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







var ItmHieContractConstantComponent = (function (_super) {
    __extends(ItmHieContractConstantComponent, _super);
    function ItmHieContractConstantComponent(_router, aservice, _message, toastr, vcr, toastrOptions, service, zone, autoservice) {
        var _this = _super.call(this, _router, aservice, _message, toastr, vcr, toastrOptions, service) || this;
        _this._router = _router;
        _this.aservice = aservice;
        _this._message = _message;
        _this.toastr = toastr;
        _this.vcr = vcr;
        _this.toastrOptions = toastrOptions;
        _this.service = service;
        _this.zone = zone;
        _this.autoservice = autoservice;
        _this.onSaveSuccess = new __WEBPACK_IMPORTED_MODULE_0__angular_component__["j" /* EventEmitter */]();
        _this.onDeleteSuccess = new __WEBPACK_IMPORTED_MODULE_0__angular_component__["j" /* EventEmitter */]();
        _this.onclickCancel = new __WEBPACK_IMPORTED_MODULE_0__angular_component__["j" /* EventEmitter */]();
        _this.entity = new Entity();
        _this.autoDataSource = new AutoDataSource();
        _this.controllerName = "SetupStmtItemHierarchy";
        return _this;
    }
    ItmHieContractConstantComponent.prototype.ngOnInit = function () {
        this.setEntity();
        this.fillAutocomplete();
    };
    ItmHieContractConstantComponent.prototype.setEntity = function () {
        var selectedItemHierNode = localStorage.getItem("selectedSetupStmtItemHierarchy") ? JSON.parse(localStorage.getItem("selectedSetupStmtItemHierarchy")) : null;
        var selectedStmtNode = localStorage.getItem("selectedSetupStmtNode") ? JSON.parse(localStorage.getItem("selectedSetupStmtNode")) : null;
        var searchModelContract = JSON.parse(localStorage.getItem("selectedContractGroup"));
        this.entity.nodeType = selectedItemHierNode.nodeType;
        this.entity.nodeId = selectedItemHierNode.nodeId;
        this.entity.nodeId1 = selectedItemHierNode.nodeId1;
        this.entity.nodeParentId1 = selectedItemHierNode.nodeParentId1;
        this.entity.statementId = selectedStmtNode.rootId;
        this.entity.contractId = searchModelContract.contractId;
        this.entity.versionId = this.versionId;
        this.entity.flag = this.entity.Flag = this.mode == "Add" ? this.ActionFlags.Add : this.ActionFlags.Update;
        this.entity.itemHierarchyContractEntity.calledFrom = this.calledFrom;
        this.entity.itemHierarchyContractEntity.itemCode = this.itemCode;
        this.entity.itemHierarchyContractEntity.effectiveDateFormatted = searchModelContract.effectiveDate;
        this.entity.itemHierarchyContractEntity.effectiveDate = this.ConvertToDateFormat(this.entity.itemHierarchyContractEntity.effectiveDateFormatted);
    };
    ItmHieContractConstantComponent.prototype.fillAutocomplete = function () {
        var _this = this;
        this.isLoading = true;
        __webpack_require__.i(__WEBPACK_IMPORTED_MODULE_6_rxjs_observable_forkJoin__["forkJoin"])([
            this.autoservice.GetListItemData({ ItemData: 'ITEM_CATEGORY', ItemValue: 1 }, __WEBPACK_IMPORTED_MODULE_5__common_constants__["h" /* ApiActionName */].GetMarketSystemCodeDescriptionList),
            this.autoservice.GetListItemData({ ItemData: null, ItemValue: null }, __WEBPACK_IMPORTED_MODULE_5__common_constants__["h" /* ApiActionName */].GetGLLocationList),
            this.autoservice.GetListItemData({ ItemData: null, ItemValue: this.entity.statementId }, "GetScheduleAList"),
        ]).subscribe(function (results) {
            var tempItemCatData = [];
            results[0].json().forEach(function (d) {
                if (_this.calledFrom == "CONT" && (d.itemData.toUpperCase() == "CONTRACT"))
                    tempItemCatData.push(d);
                else if (_this.calledFrom == "CONS" && (d.itemData.toUpperCase() == "CONSTANT" || d.itemData.toUpperCase() == "NCONSTANT" || d.itemData.toUpperCase() == "DCONSTANT" || d.itemData.toUpperCase() == "SCONSTANT"))
                    tempItemCatData.push(d);
                else if ((_this.calledFrom != "CONT" && _this.calledFrom != "CONS") && d.itemData.toUpperCase() != "ADVANCE" && d.itemData.toUpperCase() != "BONUS" && d.itemData.toUpperCase() != "DEFERMENT" && d.itemData.toUpperCase() != "GLMAPPING")
                    tempItemCatData.push(d);
            });
            _this.autoDataSource.itemCategoryList = tempItemCatData;
            _this.autoDataSource.unitofMeasurementList = results[1].json();
            _this.autoDataSource.scheduleAList = results[2].json();
            _this.entity.itemHierarchyContractEntity.itemCategoryCode = _this.getFirstItemValueFromContainer(_this.autoDataSource.itemCategoryList);
            _this.entity.itemHierarchyContractEntity.itemCategoryDesc = _this.getFirstItemDataFromContainer(_this.autoDataSource.itemCategoryList);
            if (_this.mode != "Add") {
                _this.service.SearchDataForDetail({ versionId: _this.versionId, nodeType: _this.entity.nodeType }, _this.controllerName).subscribe(function (result) {
                    if (result.json().message.status) {
                        _this.setLocalvariables(result.json().entity);
                    }
                });
            }
            else
                _this.isLoading = false;
        }, function (errData) { _this.isLoading = false; });
    };
    ItmHieContractConstantComponent.prototype.setLocalvariables = function (resultEntity) {
        this.entity.itemHierarchyContractEntity = resultEntity.itemHierarchyContractEntity;
        this.entity.versionId = this.versionId;
        this.entity.itemCode = this.itemCode;
        this.entity.calledFrom = this.calledFrom;
        this.entity.itemHierarchyContractEntity.statementItemCode = resultEntity.itemHierarchyContractEntity.statementItemCode;
        this.entity.itemHierarchyContractEntity.statementItemDesc = resultEntity.itemHierarchyContractEntity.statementItemDesc;
        this.entity.itemHierarchyContractEntity.effectiveDate = this.ConvertToDateFormat(resultEntity.itemHierarchyContractEntity.effectiveDateFormatted);
        this.entity.itemHierarchyContractEntity.expirationDate = this.ConvertToDateFormat(resultEntity.itemHierarchyContractEntity.expirationDateFormatted);
        this.entity.itemHierarchyContractEntity.constantDateFormatted = this.ConvertToStringDateFormatFullLength(this.ConvertToDateFormat(resultEntity.itemHierarchyContractEntity.constantDate));
        this.entity.itemHierarchyContractEntity.itemCategoryDesc = this.getItemDataFromContainer(this.autoDataSource.itemCategoryList, resultEntity.itemHierarchyContractEntity.itemCategoryCode);
        this.entity.itemHierarchyContractEntity.dbLocationDesc = this.getItemDataFromContainer(this.autoDataSource.unitofMeasurementList, resultEntity.itemHierarchyContractEntity.dbLocationCode);
        this.entity.itemHierarchyContractEntity.scheduleDesc = this.getItemDataFromContainer(this.autoDataSource.scheduleAList, resultEntity.itemHierarchyContractEntity.reportAsSchAColumn);
        if (this.entity.itemHierarchyContractEntity.itemCategoryDesc == "DCONSTANT") {
            this.entity.itemHierarchyContractEntity.constantDate = this.ConvertToDateFormat(resultEntity.itemHierarchyContractEntity.constantDate);
        }
        this.getInputfocusElem();
        this.isLoading = false;
    };
    ItmHieContractConstantComponent.prototype.onitemCategoryTypeChange = function (value) {
        this.entity.itemHierarchyContractEntity.itemCategoryCode = value ? value : null;
        this.entity.itemHierarchyContractEntity.itemCategoryDesc = this.getItemDataFromContainer(this.autoDataSource.itemCategoryList, value);
    };
    ItmHieContractConstantComponent.prototype.onunitofMeasurementChange = function (value) {
        this.entity.itemHierarchyContractEntity.dbLocationCode = value ? value : null;
        this.entity.itemHierarchyContractEntity.dbLocationDesc = this.getItemDataFromContainer(this.autoDataSource.unitofMeasurementList, value);
    };
    ItmHieContractConstantComponent.prototype.onscheduleAChange = function (value) {
        this.entity.itemHierarchyContractEntity.reportAsSchAColumn = value ? value : null;
        this.entity.itemHierarchyContractEntity.scheduleDesc = this.getItemDataFromContainer(this.autoDataSource.scheduleAList, value);
    };
    ItmHieContractConstantComponent.prototype.onChangeEffectiveDate = function (value) {
        this.entity.itemHierarchyContractEntity.effectiveDate = value;
        this.entity.itemHierarchyContractEntity.effectiveDateFormatted = value ? this.ConvertToStringDateFormatFullLength(value) : null;
    };
    ItmHieContractConstantComponent.prototype.onClearEffectiveDate = function () {
        this.entity.itemHierarchyContractEntity.effectiveDate = this.entity.itemHierarchyContractEntity.effectiveDateFormatted = undefined;
    };
    ItmHieContractConstantComponent.prototype.onChangeExpirationDate = function (value) {
        this.entity.itemHierarchyContractEntity.expirationDate = value;
        this.entity.itemHierarchyContractEntity.expirationDateFormatted = value ? this.ConvertToStringDateFormatFullLength(value) : null;
    };
    ItmHieContractConstantComponent.prototype.onClearExpirationDate = function () {
        this.entity.itemHierarchyContractEntity.expirationDate = this.entity.itemHierarchyContractEntity.expirationDateFormatted = undefined;
    };
    ItmHieContractConstantComponent.prototype.onDateChange = function (value) {
        this.entity.itemHierarchyContractEntity.constantDate = value ? value : null;
        this.entity.itemHierarchyContractEntity.constantDateFormatted = value ? this.ConvertToStringDateFormatFullLength(value) : null;
    };
    ItmHieContractConstantComponent.prototype.onDateClear = function () {
        this.entity.itemHierarchyContractEntity.constantDate = this.entity.itemHierarchyContractEntity.constantDateFormatted = null;
    };
    ItmHieContractConstantComponent.prototype.onClickSave = function () {
        var _this = this;
        if (!this.IsAlphaNumeric(this.entity.itemHierarchyContractEntity.statementItemCode)) {
            this.showMessage('Item Code accepts only Alpha Numeric').subscribe(function (result) {
                _this.setFocusAfterValidation("itemCode", "HTML");
            });
            return;
        }
        if (this.entity.itemHierarchyContractEntity.effectiveDate && !this.isValidDateRange("Effective Date", this.entity.itemHierarchyContractEntity.effectiveDate))
            return;
        if (this.entity.itemHierarchyContractEntity.expirationDate && !this.isValidDateRange("Expiration Date", this.entity.itemHierarchyContractEntity.expirationDate))
            return;
        if (!this.validateDate(this.entity.itemHierarchyContractEntity.expirationDateFormatted)) {
            if (this.entity.itemHierarchyContractEntity.expirationDateFormatted == __WEBPACK_IMPORTED_MODULE_5__common_constants__["i" /* Formats */].DatePlaceHolder)
                this.entity.itemHierarchyContractEntity.expirationDateFormatted = null;
            else {
                this.showMessage("Invalid Expiration Date ").subscribe(function (result) {
                    _this.setFocusAfterValidation("ExpirationDate");
                });
                return;
            }
        }
        if (this.entity.itemHierarchyContractEntity.effectiveDate && this.entity.itemHierarchyContractEntity.expirationDate && this.entity.itemHierarchyContractEntity.expirationDate < this.entity.itemHierarchyContractEntity.effectiveDate) {
            this.showMessage(__WEBPACK_IMPORTED_MODULE_5__common_constants__["a" /* UserMessages */].ExpirationDateError).subscribe(function (result) {
                _this.setFocusAfterValidation("ExpirationDate");
            });
            return;
        }
        this.isLoading = true;
        this.service.InsertUpdateData(this.entity, this.controllerName).subscribe(function (result) {
            _this.message = result.json();
            if (_this.message.status) {
                _this.message.itemCode = _this.entity.itemHierarchyContractEntity.statementItemCode;
                _this.onSaveSuccess.emit(_this.message);
            }
            else {
                _this.showMessage(_this.message.lastUserMessage, __WEBPACK_IMPORTED_MODULE_5__common_constants__["a" /* UserMessages */].showMessageTitle, _this.message.userMessages);
                _this.disableSaveButton = false;
            }
            _this.isLoading = false;
        }, function (error) { this.isLoading = false; });
    };
    ItmHieContractConstantComponent.prototype.onClickDelete = function () {
        var _this = this;
        if (this.mode == "Delete") {
            this.showConfirmation(this.calledFrom == "CONT" ? 'Do you want to delete the selected Contract?' : 'Do you want to delete the selected Constant?').subscribe(function (result) {
                _this.confirmResult = result;
                if (_this.confirmResult.value) {
                    _this.isLoading = true;
                    _this.service.SearchDataForDetail({ statementId: _this.entity.statementId, nodeType: "ItemDeletion", itemCode: _this.itemCode, Indicator: 1 }, _this.controllerName).subscribe(function (result) {
                        if (!result.json().message.status) {
                            _this.showDependency = true;
                            _this.isLoading = false;
                        }
                        else
                            _this.service.DeleteByEntity(_this.entity, _this.controllerName).subscribe(function (result) {
                                _this.onDeleteSuccess.emit(result.json());
                                _this.isLoading = false;
                            }, function (error) { this.isLoading = false; });
                    }, function (error) { this.isLoading = false; });
                }
            });
        }
        else
            this.closeChild();
    };
    ItmHieContractConstantComponent.prototype.onClickClose = function () {
        this.showDependency = false;
    };
    ItmHieContractConstantComponent.prototype.closeChild = function () {
        this.onclickCancel.emit();
    };
    ItmHieContractConstantComponent.prototype.checkFormValid = function () {
        return (!this.entity.itemHierarchyContractEntity.statementItemCode || !this.entity.itemHierarchyContractEntity.itemCategoryDesc || !this.entity.itemHierarchyContractEntity.statementItemDesc || !this.entity.itemHierarchyContractEntity.effectiveDate || this.disableSaveButton);
    };
    return ItmHieContractConstantComponent;
}(__WEBPACK_IMPORTED_MODULE_2__common_base_component__["a" /* BaseComponent */]));
__decorate([
    __webpack_require__.i(__WEBPACK_IMPORTED_MODULE_0__angular_component__["n" /* Input */])('calledFrom'),
    __metadata("design:type", Object)
], ItmHieContractConstantComponent.prototype, "calledFrom", void 0);
__decorate([
    __webpack_require__.i(__WEBPACK_IMPORTED_MODULE_0__angular_component__["n" /* Input */])('mode'),
    __metadata("design:type", Object)
], ItmHieContractConstantComponent.prototype, "mode", void 0);
__decorate([
    __webpack_require__.i(__WEBPACK_IMPORTED_MODULE_0__angular_component__["n" /* Input */])('itemCode'),
    __metadata("design:type", Object)
], ItmHieContractConstantComponent.prototype, "itemCode", void 0);
__decorate([
    __webpack_require__.i(__WEBPACK_IMPORTED_MODULE_0__angular_component__["n" /* Input */])('versionId'),
    __metadata("design:type", Object)
], ItmHieContractConstantComponent.prototype, "versionId", void 0);
__decorate([
    __webpack_require__.i(__WEBPACK_IMPORTED_MODULE_0__angular_component__["n" /* Input */])('header'),
    __metadata("design:type", Object)
], ItmHieContractConstantComponent.prototype, "header", void 0);
__decorate([
    __webpack_require__.i(__WEBPACK_IMPORTED_MODULE_0__angular_component__["n" /* Input */])('kpScrollHeight'),
    __metadata("design:type", Object)
], ItmHieContractConstantComponent.prototype, "kpScrollHeight", void 0);
__decorate([
    __webpack_require__.i(__WEBPACK_IMPORTED_MODULE_0__angular_component__["k" /* Output */])('onSaveSuccess'),
    __metadata("design:type", Object)
], ItmHieContractConstantComponent.prototype, "onSaveSuccess", void 0);
__decorate([
    __webpack_require__.i(__WEBPACK_IMPORTED_MODULE_0__angular_component__["k" /* Output */])('onDeleteSuccess'),
    __metadata("design:type", Object)
], ItmHieContractConstantComponent.prototype, "onDeleteSuccess", void 0);
__decorate([
    __webpack_require__.i(__WEBPACK_IMPORTED_MODULE_0__angular_component__["k" /* Output */])('onclickCancel'),
    __metadata("design:type", Object)
], ItmHieContractConstantComponent.prototype, "onclickCancel", void 0);
ItmHieContractConstantComponent = __decorate([
    __webpack_require__.i(__WEBPACK_IMPORTED_MODULE_0__angular_component__["g" /* Component */])({
        selector: 'setupstmtItemHier-contractconstant',
        template: __webpack_require__(2163),
        host: { '(window:resize)': 'onWindowResize($event)' }
    }),
    __metadata("design:paramtypes", [typeof (_a = typeof __WEBPACK_IMPORTED_MODULE_0__angular_component__["h" /* Router */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_0__angular_component__["h" /* Router */]) === "function" && _a || Object, typeof (_b = typeof __WEBPACK_IMPORTED_MODULE_3__providers_providers_component__["a" /* AuthenticationService */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_3__providers_providers_component__["a" /* AuthenticationService */]) === "function" && _b || Object, typeof (_c = typeof __WEBPACK_IMPORTED_MODULE_1__kendo_component__["i" /* DialogService */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_1__kendo_component__["i" /* DialogService */]) === "function" && _c || Object, typeof (_d = typeof __WEBPACK_IMPORTED_MODULE_4_ng2_toastr_ng2_toastr__["ToastsManager"] !== "undefined" && __WEBPACK_IMPORTED_MODULE_4_ng2_toastr_ng2_toastr__["ToastsManager"]) === "function" && _d || Object, typeof (_e = typeof __WEBPACK_IMPORTED_MODULE_0__angular_component__["i" /* ViewContainerRef */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_0__angular_component__["i" /* ViewContainerRef */]) === "function" && _e || Object, typeof (_f = typeof __WEBPACK_IMPORTED_MODULE_4_ng2_toastr_ng2_toastr__["ToastOptions"] !== "undefined" && __WEBPACK_IMPORTED_MODULE_4_ng2_toastr_ng2_toastr__["ToastOptions"]) === "function" && _f || Object, typeof (_g = typeof __WEBPACK_IMPORTED_MODULE_3__providers_providers_component__["b" /* ParisDBService */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_3__providers_providers_component__["b" /* ParisDBService */]) === "function" && _g || Object, typeof (_h = typeof __WEBPACK_IMPORTED_MODULE_0__angular_component__["o" /* NgZone */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_0__angular_component__["o" /* NgZone */]) === "function" && _h || Object, typeof (_j = typeof __WEBPACK_IMPORTED_MODULE_3__providers_providers_component__["c" /* AutocompleteService */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_3__providers_providers_component__["c" /* AutocompleteService */]) === "function" && _j || Object])
], ItmHieContractConstantComponent);

var Entity = (function () {
    function Entity() {
        this.itemHierarchyContractEntity = new ItemHierarchyContractEntity();
    }
    return Entity;
}());
var ItemHierarchyContractEntity = (function () {
    function ItemHierarchyContractEntity() {
        this.totalOnlyInd = 0;
    }
    return ItemHierarchyContractEntity;
}());
var AutoDataSource = (function () {
    function AutoDataSource() {
    }
    return AutoDataSource;
}());
var _a, _b, _c, _d, _e, _f, _g, _h, _j;


/***/ }),

/***/ 1968:
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "a", function() { return SetupStmtItemHierarchy; });
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_0__angular_component__ = __webpack_require__(46);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_1__kendo_component__ = __webpack_require__(69);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_2__providers_providers_component__ = __webpack_require__(9);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_3__config_global_settings__ = __webpack_require__(25);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_4_ng2_toastr_ng2_toastr__ = __webpack_require__(12);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_4_ng2_toastr_ng2_toastr___default = __webpack_require__.n(__WEBPACK_IMPORTED_MODULE_4_ng2_toastr_ng2_toastr__);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_5__common_constants__ = __webpack_require__(14);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_6__common_basetree_component__ = __webpack_require__(866);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_7__angular_core__ = __webpack_require__(0);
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








var SetupStmtItemHierarchy = (function (_super) {
    __extends(SetupStmtItemHierarchy, _super);
    function SetupStmtItemHierarchy(_router, aservice, _message, toastr, vcr, toastrOptions, globalSettings, service, zone, autoservice) {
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
        _this.autoservice = autoservice;
        _this.isOpenedSearch = false;
        _this.dialogTitle = '';
        _this.expressionDialogTitle = '';
        _this.headerSetupContract = '';
        _this.pageSource = '';
        _this.isSearchRequired = true;
        _this.preserveMyIndex = false;
        _this.rowHeading = '';
        _this.columnHeading = '';
        _this.searchNewNode = false;
        _this.checkableSetting = {
            checkChildren: false,
            enabled: false,
            checkParents: false
        };
        _this.isLoading = true;
        _this.treeEntity = new TreeEntity();
        _this.localStorageSelectedNodeName = "selectedSetupStmtItemHierarchy";
        _this.selectedNode = new __WEBPACK_IMPORTED_MODULE_6__common_basetree_component__["b" /* SelectedNode */]();
        _this.selectedMenuValue = '/participation/setup-stmt-itemhierarchy';
        _this.controllerName = "SetupStmtItemHierarchy";
        _this.treeconfig.screenName = "Item Hierarchy";
        _this.menuItems = [{ displayName: 'Assign Item', index: 1, isEnable: false, shortCutKey: 'Alt + G' },
            { displayName: 'New Version', index: 2, isEnable: false },
            { displayName: 'Expression', index: 3, isEnable: true },
            { displayName: 'Royalty Rates', index: 4, isEnable: true },
            { displayName: 'Fees', index: 5, isEnable: true, shortCutKey: 'Alt + L' },
            { displayName: 'Drill Down', index: 6, isEnable: true, shortCutKey: 'Alt +O' },
            { displayName: 'View', index: 7, isEnable: true, shortCutKey: 'Alt + V' },
            { displayName: 'Copy Attributes', index: 8, isEnable: true },
            { displayName: 'Copy Item', index: 9, isEnable: true }];
        return _this;
    }
    SetupStmtItemHierarchy.prototype.ngOnInit = function () {
        var _this = this;
        this.setWindowAccessId(this.globalSettings);
        var nodeData = JSON.parse(localStorage.getItem(this.localStorageSelectedNodeName));
        if (nodeData && nodeData.rootId != "StmtFormat")
            localStorage.removeItem(this.localStorageSelectedNodeName);
        else if (nodeData && nodeData.rootId == "StmtFormat") {
            this.pageSource = "StmtFormat";
            this.itemCode = nodeData.nodeParentId;
            this.rowHeading = nodeData.rowHeading;
            this.columnHeading = nodeData.columnHeading;
        }
        localStorage.removeItem("selectedSetupStmtItemHierRoyaltyRate");
        var searchStmtModel = JSON.parse(localStorage.getItem("selectedSetupStmtNode"));
        this.isLoading = true;
        this.service.GetData({ "contractId": searchStmtModel ? searchStmtModel.rootId : null, "cGFlag": 'S' }, "SharedServices", "GetCotractGroupHeader").subscribe(function (result) {
            if (result.json().message.status)
                _this.headerData = result.json().entity;
            _this.isLoading = false;
        }, function (errData) { _this.isLoading = false; });
        var searchModelContract = JSON.parse(localStorage.getItem("selectedContractGroup"));
        if (searchModelContract && searchModelContract.groupId == 0) {
            this.isSearchRequired = false;
            var menuData_1 = [];
            this.statementSetupMenuData.forEach(function (d) { if (d.itemData == "Statement Hierarchy" || d.itemData == "Statement Format" || d.itemData == "Item Hierarchy" || d.itemData == "Schedule A Hierarchy")
                menuData_1.push(d); });
            this.statementSetupMenuData = menuData_1;
        }
    };
    SetupStmtItemHierarchy.prototype.postGetWindowAccessForUserRoleSuccess = function () {
        this.getItemHierarcyNodeData(null, this.itemCode);
        this.setButtonPanelAccess(true, true, true);
    };
    SetupStmtItemHierarchy.prototype.postSetButtonPanelAccess = function () {
        if (this.actualButtonPanelMatrix.AllowAdd)
            this.menuItems.forEach(function (d) { if (d.displayName == "Assign Item" || d.displayName == "New Version")
                d.isEnable = true; });
    };
    SetupStmtItemHierarchy.prototype.ngDoCheck = function () {
        this.SetSpliterHeight(window.innerHeight - this.naturalSrce);
        this.windowCurrentHeight = window.innerHeight;
        this.treeViewHeight = this.setTreeViewHeight(50 + this.topResultCtrlElementView.nativeElement.offsetHeight);
        this.adjstVAEPanelHeighIntHorzMode(window.innerHeight - (this.naturalSrce + 40));
        this.kpScrollHeightSet = this.kpScrollHeight;
    };
    SetupStmtItemHierarchy.prototype.ngOnDestroy = function () {
        this.selectedMenuItem.menuItem.displayName = "";
    };
    SetupStmtItemHierarchy.prototype.getNaturalSourceHeight = function (e) {
        this.naturalSrce = e;
    };
    SetupStmtItemHierarchy.prototype.onTreeNodeSelect = function (e) {
        localStorage.setItem(this.localStorageSelectedNodeName, JSON.stringify({
            "nodeId": e.dataItem.nodeId,
            "nodeId1": e.dataItem.nodeId1,
            "nodeParentId": e.dataItem.nodeParentId, "nodeParentId1": e.dataItem.nodeParentId1,
            "nodeType": e.dataItem.nodeType, "nodeDescription": e.dataItem.nodeDescription, "contractNumber": e.dataItem.nodeId,
            "rootId": e.dataItem.nodeParentId1, "myIndex": e.dataItem.myIndex
        }));
        this.selectedNode = JSON.parse(localStorage.getItem(this.localStorageSelectedNodeName));
        if (e.dataItem.nodeLevelNumber == 15 && this.itemCode != e.dataItem.nodeId1) {
            this.itemCode = e.dataItem.nodeId1;
            this.getItemHierarcyNodeData(null, e.dataItem.nodeId1);
        }
        this.handelButtonAccess();
        this.versionId = e.dataItem.versionId;
        if ((this.selectedNode.nodeType == "CONT" && this.selectedNode.nodeParentId != "CONTITM") ||
            (this.selectedNode.nodeType == "CONS" && this.selectedNode.nodeParentId != "CONSITM") ||
            (this.selectedNode.nodeType == "GL" && this.selectedNode.nodeParentId != "GLITM") ||
            (this.selectedNode.nodeType == "ADV" && this.selectedNode.nodeParentId != "ADVITM") ||
            (this.selectedNode.nodeType == "BON" && this.selectedNode.nodeParentId != "BONITM") ||
            (this.selectedNode.nodeType == "CELL" && this.selectedNode.nodeParentId != "GCELL") ||
            (this.selectedNode.nodeType == "DUE" && this.selectedNode.nodeParentId != "DUE") ||
            (this.selectedNode.nodeType == "FEE" && this.selectedNode.nodeParentId != "CALFEE") ||
            (this.selectedNode.nodeType == "GRS" && this.selectedNode.nodeParentId != "CALGRS") ||
            (this.selectedNode.nodeType == "HV" && this.selectedNode.nodeParentId != "HVR") ||
            (this.selectedNode.nodeType == "INT" && this.selectedNode.nodeParentId != "INTITM") ||
            (this.selectedNode.nodeType == "RES" && this.selectedNode.nodeParentId != "CALRES") ||
            (this.selectedNode.nodeType == "TDS" && this.selectedNode.nodeParentId != "CALTDS") ||
            (this.selectedNode.nodeType == "TOT" && this.selectedNode.nodeParentId != "TOTA"))
            this.parentVersionId = this.selectedNode.nodeId1;
        this.minMaxId = (e.dataItem.nodeType == "ALL" && e.dataItem.minMaxId) ? e.dataItem.minMaxId : null;
        if (this.selectedNode.nodeType == "RCP") {
            this.recoupStatementId = e.dataItem.recoupStatementId;
            this.recoupItemCode = e.dataItem.recoupItemCd;
            this.recoupSequenceNumber = e.dataItem.recoupSequemceNumber;
        }
    };
    SetupStmtItemHierarchy.prototype.ondblClickTreeNode = function (e) {
        if (e.dataItem.nodeType == "ADJ" && e.dataItem.nodeId1 && !isNaN(e.dataItem.nodeId1)) {
            localStorage.setItem("setupStmtAdjustmentHistoryMetaData", JSON.stringify({
                "calledFrom": "StmtItemHierarchy", "itemCode": this.itemCode
            }));
            this.globalSettings.currentScreen.routelink = "/participation/setup-stmt-itemhierarchy-adjustment-history";
            this.navigateToParentChildPage(this.globalSettings, this.zone);
        }
        else
            this.onTreeNodeSelect(e);
    };
    SetupStmtItemHierarchy.prototype.handelButtonAccess = function () {
        (this.selectedNode && this.selectedNode.nodeType != "GL") ? ((this.selectedNode.nodeId1 && !isNaN(this.selectedNode.nodeId1) && this.selectedNode.nodeType != "ADJ") ? this.setButtonPanelAccess(false, false, false) : this.setButtonPanelAccess(false, true, true)) : this.setButtonPanelAccess(true, true, true);
    };
    SetupStmtItemHierarchy.prototype.postBindTree = function () {
        if (this.selectedNode && this.treeEntity) {
            this.treeEntity.selectedKeys = [];
            var newKey = this.treeEntity.expandedKeys[this.treeEntity.expandedKeys.indexOf(this.selectedNode.myIndex) + 1];
            newKey = (newKey && !this.preserveMyIndex) ? newKey : this.selectedNode.myIndex;
            this.treeEntity.selectedKeys.push(newKey);
            this.preserveMyIndex = false;
            this.onTreeNodeSelect({ dataItem: this.getNodesBySearchCriteria({ childNodes: this.treeEntity.treeNodes }, newKey) });
        }
        else
            this.handelButtonAccess();
    };
    SetupStmtItemHierarchy.prototype.onMenuItemClicked = function (e) {
        var _this = this;
        this.selectedMenuItem.menuItem.displayName = e.menuItem.displayName;
        this.selectedMenuItem.menuItem.isEnable = this.menuItems.length > 0 ? this.menuItems.find(function (i) { return i.displayName == _this.selectedMenuItem.menuItem.displayName; }) ? this.menuItems.find(function (i) { return i.displayName == _this.selectedMenuItem.menuItem.displayName; }).isEnable : false : false;
        switch (e.menuItem.displayName) {
            case "Assign Item":
                this.dialogTitle = "Assign Item";
                break;
            case "New Version":
                this.dialogTitle = "New Version";
                break;
            case "Expression":
                if ((this.selectedNode.nodeId1 && !isNaN(this.selectedNode.nodeId1))
                    && !(this.selectedNode.nodeType == "ADJ" || this.selectedNode.nodeType == "EXC" || this.selectedNode.nodeType == "ADV" || this.selectedNode.nodeType == "BON" || this.selectedNode.nodeType == "RES"
                        || this.selectedNode.nodeType == "FEE" || this.selectedNode.nodeType == "TDS" || this.selectedNode.nodeType == "CELL" || this.selectedNode.nodeType == "INT" || this.selectedNode.nodeType == "GRS" || this.selectedNode.nodeType == "GL"
                        || this.selectedNode.nodeType == "CONS" || this.selectedNode.nodeType == "ROY")) {
                    this.dialogTitle = "Expression";
                    this.expressionDialogTitle = "Statement Expression Builder For : " + this.itemCode + ' - ' + this.selectedNode.nodeDescription;
                }
                else {
                    this.selectedMenuItem.menuItem.displayName = "";
                    this.showMessage("An expression cannot be assigned at this level");
                    return false;
                }
                break;
            case "Royalty Rates":
                if (this.selectedNode.nodeType == "HV" && this.versionId) {
                    localStorage.setItem("selectedSetupStmtItemHierRoyaltyRate", JSON.stringify({
                        "versionId": this.versionId, "stmtId": this.stmtId, contractId: null
                    }));
                    this.globalSettings.currentScreen.routelink = "/participation/setup-stmt-itemhierarchy-royaltyrate";
                    this.navigateToParentChildPage(this.globalSettings, this.zone);
                }
                else {
                    this.selectedMenuItem.menuItem.displayName = "";
                    this.showMessage("Please Select a Homevideo Royalty Item Version");
                }
                break;
            case "Fees":
                var backUrl = "/participation/setup-stmt-itemhierarchy";
                localStorage.setItem("setupStmtFeeMetaData", JSON.stringify({
                    "rowIndex": null, "columnIndex": null, "backUrl": backUrl, "calledFrom": "StmtItemHierarchy"
                }));
                if (this.selectedNode && this.selectedNode.nodeType == "FEE" && this.versionId) {
                    this.globalSettings.currentScreen.routelink = "/participation/setup-stmt-itemhierarchy-fees";
                    this.navigateToParentChildPage(this.globalSettings, this.zone);
                }
                else {
                    this.selectedMenuItem.menuItem.displayName = "";
                    this.showMessage("Please Select a Fee Item Version");
                }
                break;
            case "Drill Down":
                if ((this.selectedNode.nodeType == "CONT" || this.selectedNode.nodeType == "CONS") && this.selectedNode.nodeId1 != null) {
                    this.globalSettings.currentScreen.routelink = "/participation/setup-stmt-itemhierarchy-drilldown";
                    this.navigateToParentChildPage(this.globalSettings, this.zone);
                }
                else {
                    this.selectedMenuItem.menuItem.displayName = "";
                    this.showMessage("Please select either Contract or Constant item");
                }
                break;
            case "Copy Attributes":
                if ((this.selectedNode.nodeId1 && !this.selectedNode.rootId && !isNaN(this.selectedNode.nodeId1)) &&
                    !(this.selectedNode.nodeType == "ADJ" || this.selectedNode.nodeType == "EXC" || this.selectedNode.nodeType == "ADV" || this.selectedNode.nodeType == "BON"
                        || this.selectedNode.nodeType == "RES" || this.selectedNode.nodeType == "FEE" || this.selectedNode.nodeType == "TDS" || this.selectedNode.nodeType == "CELL"
                        || this.selectedNode.nodeType == "INT" || this.selectedNode.nodeType == "GRS" || this.selectedNode.nodeType == "GL" || this.selectedNode.nodeType == "CONS"
                        || this.selectedNode.nodeType == "ROY" || this.selectedNode.nodeType == "EXC" || this.selectedNode.nodeType == "EVT" || this.selectedNode.nodeType == "MMX" || this.selectedNode.nodeType == "ADJ"))
                    this.dialogTitle = "Copy Attributes";
                else {
                    this.selectedMenuItem.menuItem.displayName = "";
                    this.showMessage("Please select an Item Version");
                }
                break;
            case "Copy Item":
                if (this.selectedNode.nodeId1 && !this.selectedNode.rootId && !isNaN(this.selectedNode.nodeId1))
                    this.dialogTitle = "Copy Item";
                else {
                    this.selectedMenuItem.menuItem.displayName = "";
                    this.showMessage("Please select an Item Version");
                }
                break;
            case "View":
                if (this.selectedNode.nodeId1 > 0) {
                    this.mode = __WEBPACK_IMPORTED_MODULE_5__common_constants__["a" /* UserMessages */].PageModeView;
                    this.setTogglePanel(true, true, true);
                    this.ChangePanSizeToMin();
                    this.setHeaderSetupContract();
                }
                else {
                    this.showMessage("Cannot view at this level");
                    this.selectedMenuItem.menuItem.displayName = "";
                }
                break;
            default: break;
        }
    };
    SetupStmtItemHierarchy.prototype.getItemHierarcyNodeData = function (versionId, itemCode) {
        var _this = this;
        if (versionId === void 0) { versionId = null; }
        if (itemCode === void 0) { itemCode = null; }
        if (localStorage.getItem("selectedSetupStmtNode") || localStorage.getItem(this.localStorageSelectedNodeName)) {
            var searchStmtModel_1 = JSON.parse(localStorage.getItem("selectedSetupStmtNode"));
            this.searchModel = JSON.parse(localStorage.getItem(this.localStorageSelectedNodeName));
            if (this.mode == "Add" && (this.selectedNode.nodeType == 'CONT' || this.selectedNode.nodeType == 'CONS') && versionId)
                this.searchModel.contractNumber = itemCode;
            this.isLoading = true;
            this.service.SearchTreeData({ "statementId": searchStmtModel_1 ? searchStmtModel_1.rootId : null, VersionId: versionId, itemCode: itemCode }, "SetupStmtItemHierarchyTree").subscribe(function (results) {
                if (!_this.searchModel)
                    _this.searchModel = { contractNumber: '', myIndex: -1 };
                else if (_this.pageSource == "StmtFormat" || _this.searchNewNode == true) {
                    var node = _this.getNodesBySearchCriteria({ childNodes: results.json().entityList }, itemCode, "nodeId");
                    if (node)
                        _this.searchModel = { contractNumber: itemCode, myIndex: _this.searchNewNode == true ? node.childNodes[0].myIndex : node.myIndex };
                    _this.searchNewNode = false;
                }
                _this.bindTree(results);
                _this.stmtId = searchStmtModel_1.rootId;
                _this.isLoading = false;
            }, function (errData) { _this.isLoading = false; });
        }
        else {
            this.isOpenedSearch = true;
            this.isLoading = false;
        }
    };
    SetupStmtItemHierarchy.prototype.onClickAdd = function () {
        this.mode = __WEBPACK_IMPORTED_MODULE_5__common_constants__["a" /* UserMessages */].PageModeAdd;
        this.onClickAddNode();
        this.setHeaderSetupContract();
    };
    SetupStmtItemHierarchy.prototype.onClickUpdate = function () {
        this.mode = __WEBPACK_IMPORTED_MODULE_5__common_constants__["a" /* UserMessages */].PageModeEdit;
        this.onClickUpdateNode();
        this.setHeaderSetupContract();
    };
    SetupStmtItemHierarchy.prototype.onClickDelete = function () {
        this.mode = __WEBPACK_IMPORTED_MODULE_5__common_constants__["a" /* UserMessages */].PageModeDelete;
        this.onClickDeleteNode();
        this.setHeaderSetupContract();
    };
    SetupStmtItemHierarchy.prototype.onclickSaveSuccess = function (message) {
        if (message.status) {
            this.showToastrMessage(message.lastUserMessage, '', __WEBPACK_IMPORTED_MODULE_5__common_constants__["g" /* ToasterType */].Success);
            if (message.primaryKey != "SuccessCopyIncExcl") {
                this.preserveMyIndex = true;
                if (this.mode == "Add" && message && message.primaryKey) {
                    this.versionId = message.primaryKey;
                    this.searchNewNode = true;
                    this.itemCode = message.itemCode ? message.itemCode : this.itemCode;
                }
                if (this.itemCode) {
                    this.getItemHierarcyNodeData(this.versionId, this.itemCode);
                }
                else
                    this.getItemHierarcyNodeData();
            }
            this.close();
            this.closeDlg();
        }
        else
            this.showMessage(message.lastUserMessage, __WEBPACK_IMPORTED_MODULE_5__common_constants__["a" /* UserMessages */].showMessageTitle, message.userMessages);
    };
    SetupStmtItemHierarchy.prototype.postInsertUpdateNode = function () {
        this.getItemHierarcyNodeData();
    };
    SetupStmtItemHierarchy.prototype.closeDlg = function () {
        this.dialogTitle = '';
        this.selectedMenuItem.menuItem.displayName = "";
    };
    SetupStmtItemHierarchy.prototype.postClickAddNode = function () {
    };
    SetupStmtItemHierarchy.prototype.setHeaderSetupContract = function () {
        switch (this.selectedNode.nodeType) {
            case "ADV":
                this.headerSetupContract = "Advance";
                break;
            case "BON":
                this.headerSetupContract = "Bonus Detail";
                break;
            case "CONT":
                this.headerSetupContract = "Item Detail";
                break;
            case "CONS":
                this.headerSetupContract = "Item Detail";
                break;
            case "INT":
                this.headerSetupContract = "Calc Production Cost Interest";
                break;
            case "ALL":
                this.headerSetupContract = "Allocation";
                break;
            case "RCP":
                this.headerSetupContract = "Statement Item Recoupment Detail";
                break;
            case "MMX":
                this.headerSetupContract = "Min Max";
                break;
            case "EXC":
                this.headerSetupContract = "Include-Exclude";
                break;
            case "EXC-HV":
                this.headerSetupContract = "Include-Exclude";
                break;
            case "EVT":
                this.headerSetupContract = "Event";
                break;
            case "CELL":
                this.headerSetupContract = "Get Cell";
                break;
            case "TDS":
                this.headerSetupContract = "Setup Term Deals Share";
                break;
            case "RES":
                this.headerSetupContract = "Calculate Residuals";
                break;
            case "GRS":
                this.headerSetupContract = "Setup Gross Participation";
                break;
            case "HV":
                this.headerSetupContract = "Home Video Royalties Item Detail";
                break;
            case "FEE":
                this.headerSetupContract = "Calculate Fees Function";
                break;
            case "DUE":
                this.headerSetupContract = "Get Due";
                break;
            case "TOT":
                this.headerSetupContract = "Total";
                break;
            case "ADJ":
                this.headerSetupContract = "Adjustments";
                break;
            case "ROY":
                this.headerSetupContract = "Home Video Royalties Item Detail";
                break;
            default:
                this.headerSetupContract = this.selectedNode.nodeType;
                break;
        }
    };
    SetupStmtItemHierarchy.prototype.onContractGroupSelect = function () {
        this.globalSettings.currentScreen.routelink = "/participation/setup-stmt";
        this.navigateToParentChildPage(this.globalSettings, this.zone);
    };
    SetupStmtItemHierarchy.prototype.onClickReset = function () {
        this.itemDescription = null;
        this.searchItemContext = null;
    };
    SetupStmtItemHierarchy.prototype.onClickSearch = function () {
        var _this = this;
        if (!this.itemDescription) {
            this.showMessage("Please Enter Criteria").subscribe(function (result) {
                _this.setFocusAfterValidation("itemDescription", "HTML");
            });
            return;
        }
        if (this.searchItemContext && this.searchItemContext.itemDesc == this.itemDescription) {
            this.searchItemContext.node = null;
            this.searchItemContext.currentIndex = 0;
        }
        else
            this.searchItemContext = new SearchItemContext();
        this.treeEntity.treeNodes.forEach(function (d) { if (!_this.searchItemContext.node)
            _this.searchTree(d); });
        if (this.searchItemContext.node)
            this.onTreeNodeSelect(this.searchItemContext.node);
        else
            this.showMessage(this.searchItemContext.itemDesc ? "No More Occurrences" : " No Occurrences");
    };
    SetupStmtItemHierarchy.prototype.searchTree = function (item) {
        if (item.nodeDescription.toUpperCase().search(this.itemDescription.toUpperCase()) > -1) {
            this.searchItemContext.currentIndex++;
            if (this.searchItemContext.currentIndex > this.searchItemContext.lastIndex) {
                this.searchItemContext.node = { dataItem: item, index: null };
                this.searchItemContext.itemDesc = this.itemDescription;
                this.searchItemContext.lastIndex = this.searchItemContext.lastIndex + 1;
                return;
            }
        }
        if (item.childNodes && item.childNodes.length > 0) {
            for (var i = 0; i < item.childNodes.length; i++) {
                if (this.searchItemContext.node)
                    return;
                this.searchTree(item.childNodes[i]);
            }
        }
    };
    SetupStmtItemHierarchy.prototype.postonClose = function () {
        this.selectedMenuItem.menuItem.displayName = "";
    };
    SetupStmtItemHierarchy.prototype.closeDialog = function (mode) {
        if (mode == "Refresh")
            this.itemCode ? this.getItemHierarcyNodeData(this.versionId, this.itemCode) : this.getItemHierarcyNodeData();
        this.closeDlg();
        this.close();
    };
    SetupStmtItemHierarchy.prototype.handleShortcutKey = function (evt) {
        var _this = this;
        if (evt.altKey) {
            if (!evt)
                evt = event;
            evt.preventDefault();
            if (this.selectedMenuItem.menuItem.displayName == "") {
                switch (evt.keyCode) {
                    case __WEBPACK_IMPORTED_MODULE_5__common_constants__["m" /* KeyCodes */].G:
                        this.selectedMenuItem.menuItem.displayName = "Assign Item";
                        this.selectedMenuItem.menuItem.isEnable = this.menuItems.length > 0 ? this.menuItems.find(function (i) { return i.displayName == _this.selectedMenuItem.menuItem.displayName; }) ? this.menuItems.find(function (i) { return i.displayName == _this.selectedMenuItem.menuItem.displayName; }).isEnable : false : false;
                        this.onMenuItemClicked(this.selectedMenuItem);
                        break;
                    case __WEBPACK_IMPORTED_MODULE_5__common_constants__["m" /* KeyCodes */].L:
                        this.selectedMenuItem.menuItem.displayName = "Fees";
                        this.selectedMenuItem.menuItem.isEnable = this.menuItems.length > 0 ? this.menuItems.find(function (i) { return i.displayName == _this.selectedMenuItem.menuItem.displayName; }) ? this.menuItems.find(function (i) { return i.displayName == _this.selectedMenuItem.menuItem.displayName; }).isEnable : false : false;
                        this.onMenuItemClicked(this.selectedMenuItem);
                        break;
                    case __WEBPACK_IMPORTED_MODULE_5__common_constants__["m" /* KeyCodes */].O:
                        this.selectedMenuItem.menuItem.displayName = "Drill Down";
                        this.selectedMenuItem.menuItem.isEnable = this.menuItems.length > 0 ? this.menuItems.find(function (i) { return i.displayName == _this.selectedMenuItem.menuItem.displayName; }) ? this.menuItems.find(function (i) { return i.displayName == _this.selectedMenuItem.menuItem.displayName; }).isEnable : false : false;
                        this.onMenuItemClicked(this.selectedMenuItem);
                        break;
                    case __WEBPACK_IMPORTED_MODULE_5__common_constants__["m" /* KeyCodes */].V:
                        this.selectedMenuItem.menuItem.displayName = "View";
                        this.selectedMenuItem.menuItem.isEnable = this.menuItems.length > 0 ? this.menuItems.find(function (i) { return i.displayName == _this.selectedMenuItem.menuItem.displayName; }) ? this.menuItems.find(function (i) { return i.displayName == _this.selectedMenuItem.menuItem.displayName; }).isEnable : false : false;
                        this.onMenuItemClicked(this.selectedMenuItem);
                        break;
                    default:
                }
            }
        }
    };
    return SetupStmtItemHierarchy;
}(__WEBPACK_IMPORTED_MODULE_6__common_basetree_component__["a" /* BaseTreeComponent */]));
__decorate([
    __webpack_require__.i(__WEBPACK_IMPORTED_MODULE_7__angular_core__["HostListener"])('window:keydown', ['$event']),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], SetupStmtItemHierarchy.prototype, "handleShortcutKey", null);
SetupStmtItemHierarchy = __decorate([
    __webpack_require__.i(__WEBPACK_IMPORTED_MODULE_0__angular_component__["g" /* Component */])({
        selector: 'setup-stmt-itemhierarchy',
        template: __webpack_require__(2164),
        host: { '(window:resize)': 'onWindowResize($event)' }
    }),
    __metadata("design:paramtypes", [typeof (_a = typeof __WEBPACK_IMPORTED_MODULE_0__angular_component__["h" /* Router */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_0__angular_component__["h" /* Router */]) === "function" && _a || Object, typeof (_b = typeof __WEBPACK_IMPORTED_MODULE_2__providers_providers_component__["a" /* AuthenticationService */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_2__providers_providers_component__["a" /* AuthenticationService */]) === "function" && _b || Object, typeof (_c = typeof __WEBPACK_IMPORTED_MODULE_1__kendo_component__["i" /* DialogService */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_1__kendo_component__["i" /* DialogService */]) === "function" && _c || Object, typeof (_d = typeof __WEBPACK_IMPORTED_MODULE_4_ng2_toastr_ng2_toastr__["ToastsManager"] !== "undefined" && __WEBPACK_IMPORTED_MODULE_4_ng2_toastr_ng2_toastr__["ToastsManager"]) === "function" && _d || Object, typeof (_e = typeof __WEBPACK_IMPORTED_MODULE_0__angular_component__["i" /* ViewContainerRef */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_0__angular_component__["i" /* ViewContainerRef */]) === "function" && _e || Object, typeof (_f = typeof __WEBPACK_IMPORTED_MODULE_4_ng2_toastr_ng2_toastr__["ToastOptions"] !== "undefined" && __WEBPACK_IMPORTED_MODULE_4_ng2_toastr_ng2_toastr__["ToastOptions"]) === "function" && _f || Object, typeof (_g = typeof __WEBPACK_IMPORTED_MODULE_3__config_global_settings__["a" /* GlobalSettings */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_3__config_global_settings__["a" /* GlobalSettings */]) === "function" && _g || Object, typeof (_h = typeof __WEBPACK_IMPORTED_MODULE_2__providers_providers_component__["b" /* ParisDBService */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_2__providers_providers_component__["b" /* ParisDBService */]) === "function" && _h || Object, typeof (_j = typeof __WEBPACK_IMPORTED_MODULE_0__angular_component__["o" /* NgZone */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_0__angular_component__["o" /* NgZone */]) === "function" && _j || Object, typeof (_k = typeof __WEBPACK_IMPORTED_MODULE_2__providers_providers_component__["c" /* AutocompleteService */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_2__providers_providers_component__["c" /* AutocompleteService */]) === "function" && _k || Object])
], SetupStmtItemHierarchy);

var TreeEntity = (function () {
    function TreeEntity() {
        this.expandAllNodes = false;
        this.expandedKeys = [];
        this.selectedKeys = [];
        this.selection = { mode: 'multiple' };
    }
    return TreeEntity;
}());
var SearchItemContext = (function () {
    function SearchItemContext() {
        this.lastIndex = 0;
        this.currentIndex = 0;
    }
    return SearchItemContext;
}());
var _a, _b, _c, _d, _e, _f, _g, _h, _j, _k;


/***/ }),

/***/ 1969:
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
Object.defineProperty(__webpack_exports__, "__esModule", { value: true });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "StmtItemHierarchyModule", function() { return StmtItemHierarchyModule; });
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_0__angular_component__ = __webpack_require__(46);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_1__kendo_component__ = __webpack_require__(69);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_2__common_pariscommon_Module__ = __webpack_require__(449);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_3__directives_parisdirective_module__ = __webpack_require__(450);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_4__flyoffsearch_flyoffsearch_module__ = __webpack_require__(864);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_5__common_loader_module__ = __webpack_require__(274);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_6__common_participationcommon_module__ = __webpack_require__(1755);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_7__setupstmtitemhierarchy_component__ = __webpack_require__(1968);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_8__itmhiecontractconstant_component__ = __webpack_require__(1967);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_9__calcgrossparticipation_component__ = __webpack_require__(1943);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_10__bonus_component__ = __webpack_require__(1942);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_11__itemhierhomevideoroyalty_component__ = __webpack_require__(1959);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_12__itemhierassignitem_component__ = __webpack_require__(1947);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_13__itemhiernewversion_component__ = __webpack_require__(1963);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_14__itemhiercalculateresiduals_component__ = __webpack_require__(1950);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_15__itemhiergetcell_component__ = __webpack_require__(1958);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_16__itemhierexpression_component__ = __webpack_require__(1956);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_17__itemhiercalculatetermsdealshare_component__ = __webpack_require__(1951);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_18__itemhiercalculatefee_component__ = __webpack_require__(1948);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_19__itemhierdue_component__ = __webpack_require__(1954);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_20__itemhiercalculateproductioncostinterest_component__ = __webpack_require__(1949);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_21__itemhierminmax_component__ = __webpack_require__(1961);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_22__itemhierevent_component__ = __webpack_require__(1955);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_23__itemhierminmaxallocations_component__ = __webpack_require__(1962);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_24__itemhieradvance_component__ = __webpack_require__(1946);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_25__itemhiertotal_component__ = __webpack_require__(1966);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_26__itemhierrecoupablestmt_component__ = __webpack_require__(1964);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_27__itemhieritemdeletiondependency_component__ = __webpack_require__(1960);
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};




























var StmtItemHierarchyModule = (function () {
    function StmtItemHierarchyModule() {
    }
    return StmtItemHierarchyModule;
}());
StmtItemHierarchyModule = __decorate([
    __webpack_require__.i(__WEBPACK_IMPORTED_MODULE_0__angular_component__["a" /* NgModule */])({
        declarations: [
            __WEBPACK_IMPORTED_MODULE_7__setupstmtitemhierarchy_component__["a" /* SetupStmtItemHierarchy */], __WEBPACK_IMPORTED_MODULE_8__itmhiecontractconstant_component__["a" /* ItmHieContractConstantComponent */], __WEBPACK_IMPORTED_MODULE_9__calcgrossparticipation_component__["a" /* SetupStmtItemHierCalcGrossParticipationComponent */],
            __WEBPACK_IMPORTED_MODULE_10__bonus_component__["a" /* ItmHieBonusComponent */], __WEBPACK_IMPORTED_MODULE_11__itemhierhomevideoroyalty_component__["a" /* SetupStmtItemHierHomeVideoRoyaltyComponent */], __WEBPACK_IMPORTED_MODULE_12__itemhierassignitem_component__["a" /* SetupStmtItemHierAssignItemComponent */],
            __WEBPACK_IMPORTED_MODULE_13__itemhiernewversion_component__["a" /* SetupStmtItemHierNewVersionComponent */], __WEBPACK_IMPORTED_MODULE_14__itemhiercalculateresiduals_component__["a" /* SetupStmtItemHierCalculateResidualsComponent */], __WEBPACK_IMPORTED_MODULE_15__itemhiergetcell_component__["a" /* ItmHieGetCellComponent */], __WEBPACK_IMPORTED_MODULE_16__itemhierexpression_component__["a" /* SetupStmtItemHierExpressionComponent */],
            __WEBPACK_IMPORTED_MODULE_17__itemhiercalculatetermsdealshare_component__["a" /* SetupStmtItemHierCalculateTermsDealShareComponent */], __WEBPACK_IMPORTED_MODULE_18__itemhiercalculatefee_component__["a" /* SetupStmtItemHierCalcFeeComponent */], __WEBPACK_IMPORTED_MODULE_19__itemhierdue_component__["a" /* SetupStmtItemHierDueComponent */],
            __WEBPACK_IMPORTED_MODULE_20__itemhiercalculateproductioncostinterest_component__["a" /* SetupStmtItemHierCalcProductionCostInterestComponent */],
            __WEBPACK_IMPORTED_MODULE_21__itemhierminmax_component__["a" /* SetupStmtItemHierMinMaxComponent */], __WEBPACK_IMPORTED_MODULE_22__itemhierevent_component__["a" /* SetupStmtItemHierEventComponent */],
            __WEBPACK_IMPORTED_MODULE_23__itemhierminmaxallocations_component__["a" /* SetupStmtItemHierMinMaxAllocationsComponent */], __WEBPACK_IMPORTED_MODULE_24__itemhieradvance_component__["a" /* SetupStmtItemHierAdvanceComponent */], __WEBPACK_IMPORTED_MODULE_25__itemhiertotal_component__["a" /* ItmHieTotalComponent */],
            __WEBPACK_IMPORTED_MODULE_27__itemhieritemdeletiondependency_component__["a" /* ItemDeletionDependencyListComponent */], __WEBPACK_IMPORTED_MODULE_26__itemhierrecoupablestmt_component__["a" /* SetupStmtItemHierRecoupableStatementComponent */]
        ],
        imports: [
            __WEBPACK_IMPORTED_MODULE_0__angular_component__["b" /* FormsModule */], __WEBPACK_IMPORTED_MODULE_0__angular_component__["c" /* CommonModule */], __WEBPACK_IMPORTED_MODULE_0__angular_component__["d" /* AngularSplitModule */], __WEBPACK_IMPORTED_MODULE_0__angular_component__["e" /* AngularDraggableModule */],
            __WEBPACK_IMPORTED_MODULE_1__kendo_component__["a" /* InputsModule */], __WEBPACK_IMPORTED_MODULE_1__kendo_component__["b" /* ButtonsModule */], __WEBPACK_IMPORTED_MODULE_1__kendo_component__["d" /* DatePickerModule */], __WEBPACK_IMPORTED_MODULE_1__kendo_component__["c" /* DialogModule */], __WEBPACK_IMPORTED_MODULE_1__kendo_component__["e" /* ExcelModule */], __WEBPACK_IMPORTED_MODULE_1__kendo_component__["f" /* GridModule */], __WEBPACK_IMPORTED_MODULE_1__kendo_component__["g" /* AutoCompleteModule */], __WEBPACK_IMPORTED_MODULE_1__kendo_component__["h" /* PDFExportModule */],
            __WEBPACK_IMPORTED_MODULE_2__common_pariscommon_Module__["a" /* ParisCommonModule */], __WEBPACK_IMPORTED_MODULE_3__directives_parisdirective_module__["a" /* ParisDirectiveModule */], __WEBPACK_IMPORTED_MODULE_4__flyoffsearch_flyoffsearch_module__["a" /* FlyoffSearchModule */], __WEBPACK_IMPORTED_MODULE_5__common_loader_module__["a" /* LoaderModule */], __WEBPACK_IMPORTED_MODULE_6__common_participationcommon_module__["a" /* ParticipationCommonModule */],
            __WEBPACK_IMPORTED_MODULE_0__angular_component__["f" /* RouterModule */].forChild([{ path: '', component: __WEBPACK_IMPORTED_MODULE_7__setupstmtitemhierarchy_component__["a" /* SetupStmtItemHierarchy */] }])
        ],
        exports: [
            __WEBPACK_IMPORTED_MODULE_7__setupstmtitemhierarchy_component__["a" /* SetupStmtItemHierarchy */], __WEBPACK_IMPORTED_MODULE_8__itmhiecontractconstant_component__["a" /* ItmHieContractConstantComponent */], __WEBPACK_IMPORTED_MODULE_9__calcgrossparticipation_component__["a" /* SetupStmtItemHierCalcGrossParticipationComponent */],
            __WEBPACK_IMPORTED_MODULE_10__bonus_component__["a" /* ItmHieBonusComponent */], __WEBPACK_IMPORTED_MODULE_11__itemhierhomevideoroyalty_component__["a" /* SetupStmtItemHierHomeVideoRoyaltyComponent */], __WEBPACK_IMPORTED_MODULE_12__itemhierassignitem_component__["a" /* SetupStmtItemHierAssignItemComponent */],
            __WEBPACK_IMPORTED_MODULE_13__itemhiernewversion_component__["a" /* SetupStmtItemHierNewVersionComponent */], __WEBPACK_IMPORTED_MODULE_14__itemhiercalculateresiduals_component__["a" /* SetupStmtItemHierCalculateResidualsComponent */], __WEBPACK_IMPORTED_MODULE_15__itemhiergetcell_component__["a" /* ItmHieGetCellComponent */], __WEBPACK_IMPORTED_MODULE_16__itemhierexpression_component__["a" /* SetupStmtItemHierExpressionComponent */],
            __WEBPACK_IMPORTED_MODULE_17__itemhiercalculatetermsdealshare_component__["a" /* SetupStmtItemHierCalculateTermsDealShareComponent */], __WEBPACK_IMPORTED_MODULE_18__itemhiercalculatefee_component__["a" /* SetupStmtItemHierCalcFeeComponent */], __WEBPACK_IMPORTED_MODULE_19__itemhierdue_component__["a" /* SetupStmtItemHierDueComponent */],
            __WEBPACK_IMPORTED_MODULE_20__itemhiercalculateproductioncostinterest_component__["a" /* SetupStmtItemHierCalcProductionCostInterestComponent */], __WEBPACK_IMPORTED_MODULE_21__itemhierminmax_component__["a" /* SetupStmtItemHierMinMaxComponent */], __WEBPACK_IMPORTED_MODULE_22__itemhierevent_component__["a" /* SetupStmtItemHierEventComponent */],
            __WEBPACK_IMPORTED_MODULE_23__itemhierminmaxallocations_component__["a" /* SetupStmtItemHierMinMaxAllocationsComponent */], __WEBPACK_IMPORTED_MODULE_24__itemhieradvance_component__["a" /* SetupStmtItemHierAdvanceComponent */], __WEBPACK_IMPORTED_MODULE_25__itemhiertotal_component__["a" /* ItmHieTotalComponent */], __WEBPACK_IMPORTED_MODULE_27__itemhieritemdeletiondependency_component__["a" /* ItemDeletionDependencyListComponent */], __WEBPACK_IMPORTED_MODULE_26__itemhierrecoupablestmt_component__["a" /* SetupStmtItemHierRecoupableStatementComponent */]
        ]
    })
], StmtItemHierarchyModule);



/***/ }),

/***/ 2138:
/***/ (function(module, exports) {

module.exports = "<div class=\"kendo-panel-body view-panel\" [style.height.px]=\"kpScrollHeight\">\r\n    <div class=\"fix-panel\" *ngIf=\"mode== 'View'  || mode== 'Delete'\">\r\n        <h5 class=\"h5\"> <span> Items Info </span></h5>\r\n        <div class=\"row\">\r\n            <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                <div class=\"form-group\">\r\n                    <strong class=\"vp-title\"> Item Code:</strong>\r\n                    <p class=\"vp-value\">{{entity.itemHierarchyBonusEntity.statementItemCode}}</p>\r\n                </div>\r\n            </div>\r\n            <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                <div class=\"form-group\">\r\n                    <strong class=\"vp-title\">Description:</strong>\r\n                    <p class=\"vp-value\">{{entity.itemHierarchyBonusEntity.statementItemDescription1}}</p>\r\n                </div>\r\n            </div>\r\n            <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                <div class=\"form-group\">\r\n                    <strong class=\"vp-title\">Effective Date:</strong>\r\n                    <p class=\"vp-value\">{{entity.itemHierarchyBonusEntity.effectiveDateFormatted}}</p>\r\n                </div>\r\n            </div>\r\n            <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                <div class=\"form-group\">\r\n                    <strong class=\"vp-title\">Expiration Date:</strong>\r\n                    <p class=\"vp-value\">{{entity.itemHierarchyBonusEntity.expirationDateFormatted}}</p>\r\n                </div>\r\n            </div>\r\n        </div>\r\n        <h5 class=\"h5\"> <span> Bonus Detail </span></h5>\r\n        <div class=\"row\">\r\n            <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                <div class=\"form-group\">\r\n                    <strong class=\"vp-title\">Bonus Type:</strong>\r\n                    <p class=\"vp-value\">{{entity.itemHierarchyBonusEntity.bonusDesc}}</p>\r\n                </div>\r\n            </div>\r\n            <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                <div class=\"form-group\">\r\n                    <strong class=\"vp-title\">Participant:</strong>\r\n                    <p class=\"vp-value\">{{entity.itemHierarchyBonusEntity.sName}}</p>\r\n                </div>\r\n            </div>\r\n            <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                <div class=\"form-group\">\r\n                    <strong class=\"vp-title\">Days before due:</strong>\r\n                    <p class=\"vp-value\">{{entity.itemHierarchyBonusEntity.daystoPayNumber}}</p>\r\n                </div>\r\n            </div>\r\n            <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                <div class=\"form-group\">\r\n                    <strong class=\"vp-title\"> Payment:</strong>\r\n                    <p class=\"vp-value\">{{entity.itemHierarchyBonusEntity.paymentDesc}}</p>\r\n                </div>\r\n            </div>\r\n        </div>\r\n        <div class=\"row\">\r\n            <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                <div class=\"form-group\">\r\n                    <strong class=\"vp-title\"> Amount:</strong>\r\n                    <p class=\"vp-value\">{{entity.itemHierarchyBonusEntity.advanceAmount}}</p>\r\n                </div>\r\n            </div>\r\n            <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                <div class=\"form-group\">\r\n                    <strong class=\"vp-title\">Check Date:</strong>\r\n                    <p class=\"vp-value\">{{entity.itemHierarchyBonusEntity.checkDateFormatted}}</p>\r\n                </div>\r\n            </div>\r\n            <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                <div class=\"form-group\">\r\n                    <label class=\"control control-checkbox\">\r\n                        Charge Net Participants\r\n                        <input type=\"checkbox\" disabled name=\"adminFeeIndicator\" [checked]=\"entity.itemHierarchyBonusEntity.adminFeeIndicator\" [(ngModel)]=\"entity.itemHierarchyBonusEntity.adminFeeIndicator\">\r\n                        <div class=\"control-indicator\"></div>\r\n                    </label>\r\n                </div>\r\n            </div>\r\n        </div>\r\n        <h5 class=\"h5\"> <span> Expression </span></h5>\r\n        <div class=\"row\">\r\n            <div class=\"col-xs-12 col-sm-6 col-md-9\">\r\n                <div class=\"form-group\">\r\n                    <strong class=\"vp-title\"> Expression:</strong>\r\n                    <p class=\"vp-value\">{{entity.itemHierarchyBonusEntity.expression}}</p>\r\n                </div>\r\n            </div>\r\n        </div>\r\n    </div>\r\n    <div class=\"ad-ed-panel\" *ngIf=\"mode== 'Add' || mode== 'Edit'\">\r\n        <h5 class=\"h5\"> <span> Items Info </span></h5>\r\n        <div class=\"row\">\r\n            <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                <div class=\"form-group\">\r\n                    <div class=\"mask-text\">\r\n                        <input name=\"bonusItemCode\" type=\"text\" #itemCode=\"ngModel\" [(ngModel)]=\"entity.itemHierarchyBonusEntity.statementItemCode\" class=\"cust-widget\" [disabled]=\"mode=='Edit'\" inputfocus required />\r\n                        <label class=\"control-label\">Item Code <span class=\"k-required\">*</span></label>\r\n                        <i class=\"bar\"></i>\r\n                    </div>\r\n                </div>\r\n            </div>\r\n            <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                <div class=\"form-group\">\r\n                    <div class=\"mask-text\">\r\n                        <input name=\"itemCode\" type=\"text\" #itemCode=\"ngModel\" [(ngModel)]=\"entity.itemHierarchyBonusEntity.statementItemDescription1\" class=\"cust-widget\" [disabled]=\"mode=='Edit'\" inputfocus required />\r\n                        <label class=\"control-label\">Description <span class=\"k-required\">*</span></label>\r\n                        <i class=\"bar\"></i>\r\n                    </div>\r\n                </div>\r\n            </div>\r\n            <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                <div class=\"form-group\">\r\n                    <div class=\"mask-text cust-text-focus\">\r\n                        <datepicker id=\"EffectiveDate\" [(datepickerValue)]=\"entity.itemHierarchyBonusEntity.effectiveDate\" (onChange)=\"onChangeEffectiveDate($event)\" (onClear)=\"onClearEffectiveDate($event)\" [(ngModel)]=\"entity.itemHierarchyBonusEntity.effectiveDateFormatted\" ngDefaultControl name=\"EffectiveDate\" class=\"cust-widget\" [isDisabled]=\"mode=='Edit'\" required></datepicker>\r\n                        <label class=\"control-label\">Effective Date <span class=\"k-required\">*</span></label>\r\n                        <i class=\"bar\"></i>\r\n                    </div>\r\n                </div>\r\n            </div>\r\n            <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                <div class=\"form-group\">\r\n                    <div class=\"mask-text cust-text-focus\">\r\n                        <datepicker name=\"expirationDate\" id=\"ExpirationDate\" [(datepickerValue)]=\"entity.itemHierarchyBonusEntity.expirationDate\" (onChange)=\"onChangeExpirationDate($event)\" (onClear)=\"onClearExpirationDate($event)\" [(ngModel)]=\"entity.itemHierarchyBonusEntity.expirationDateFormatted\" ngDefaultControl name=\"ExpirationDate\" class=\"cust-widget\"></datepicker>\r\n                        <label class=\"control-label\">Expiration Date </label>\r\n                        <i class=\"bar\"></i>\r\n                    </div>\r\n                </div>\r\n            </div>\r\n        </div>\r\n        <h5 class=\"h5\"> <span> Bonus Detail </span></h5>\r\n        <div class=\"row\">\r\n            <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                <div class=\"form-group\">\r\n                    <div class=\"mask-text\">\r\n                        <autocompletelist [(AutodataSource)]=\"autoDataSource.bonusTypeList\" [(selectedValue)]=\"entity.itemHierarchyBonusEntity.bonusDesc\" (onValueChange)=\"onbonusTypeChange($event)\" [istoggle]=\"'true'\" [AutoReset]=\"'true'\" class=\"cust-widget\" [Disabled]=\"mode=='Edit'\" required></autocompletelist>\r\n                        <label class=\"control-label\">Bonus Type <span class=\"k-required\">*</span> </label>\r\n                        <i class=\"bar\"></i>\r\n                    </div>\r\n                </div>\r\n            </div>\r\n            <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                <div class=\"form-group\">\r\n                    <div class=\"mask-text\">\r\n                        <autocompletelist [(AutodataSource)]=\"autoDataSource.participantTypeData\" (onValueChange)=\"onParticipantTypeDataChange($event)\" [(selectedValue)]=\"entity.itemHierarchyBonusEntity.sName\" [istoggle]=\"'true'\" class=\"cust-widget\" [Disabled]=\"mode=='Edit'\" required></autocompletelist>\r\n                        <label class=\"control-label\"> Participant <span class=\"k-required\">*</span></label>\r\n                        <i class=\"bar\"></i>\r\n                    </div>\r\n                </div>\r\n            </div>\r\n            <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                <div class=\"form-group\">\r\n                    <div class=\"mask-text cust-widget cust-text-focus\">\r\n                        <kendo-numerictextbox [value]=\"entity.itemHierarchyBonusEntity.daystoPayNumber\"  [format]=\"'#'\" [autoCorrect]=\"true\" [(ngModel)]=\"entity.itemHierarchyBonusEntity.daystoPayNumber\" class=\"cust-widget\" [disabled]=\"mode=='Edit'\"></kendo-numerictextbox>\r\n                        <label class=\"control-label\"> Days before Due </label>\r\n                        <i class=\"bar\"></i>\r\n                    </div>\r\n                </div>\r\n            </div>\r\n            <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                <div class=\"form-group\">\r\n                    <div class=\"mask-text\">\r\n                        <autocompletelist name=\"paymentType\" [(AutodataSource)]=\"autoDataSource.paymentTypeList\" [(selectedValue)]=\"entity.itemHierarchyBonusEntity.paymentDesc\" (onValueChange)=\"onpaymentChange($event)\" [istoggle]=\"'true'\" [AutoReset]=\"'true'\" class=\"cust-widget\" [Disabled]=\"mode=='Edit'\" required></autocompletelist>\r\n                        <label class=\"control-label\">Payment Type <span class=\"k-required\">*</span> </label>\r\n                        <i class=\"bar\"></i>\r\n                    </div>\r\n                </div>\r\n            </div>\r\n        </div>\r\n        <div class=\"row\">\r\n            <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                <div class=\"form-group\">\r\n                    <div class=\"mask-text cust-widget cust-text-focus\">\r\n                        <kendo-numerictextbox [value]=\"entity.itemHierarchyBonusEntity.advanceAmount\" [min]=\"0.01\" [max]=\"999999999999.99\" [format]=\"'n2'\" [autoCorrect]=\"true\" [(ngModel)]=\"entity.itemHierarchyBonusEntity.advanceAmount\" class=\"cust-widget\" [disabled]=\"mode=='Edit'\"></kendo-numerictextbox>\r\n                        <label class=\"control-label\"> Amount<span class=\"k-required\">*</span> </label>\r\n                        <i class=\"bar\"></i>\r\n                    </div>\r\n                </div>\r\n            </div>\r\n            <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                <div class=\"form-group\">\r\n                    <div class=\"mask-text cust-text-focus\">\r\n                        <datepicker name=\"checkDate\" id=\"CheckDate\" [(datepickerValue)]=\"entity.itemHierarchyBonusEntity.checkDate\" (onChange)=\"onChangeCheckDate($event)\" (onClear)=\"onClearCheckDate($event)\" [(ngModel)]=\"entity.itemHierarchyBonusEntity.checkDateFormatted\" ngDefaultControl class=\"cust-widget\" [isDisabled]=\"mode=='Edit'\" required></datepicker>\r\n                        <label class=\"control-label\">Check Date <span class=\"k-required\">*</span></label>\r\n                        <i class=\"bar\"></i>\r\n                    </div>\r\n                </div>\r\n            </div>\r\n            <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                <div class=\"form-group\">\r\n                    <label class=\"control control-checkbox\">\r\n                        Charge Net Participant\r\n                        <input type=\"checkbox\" name=\"adminFeeIndicator\" [checked]=\"entity.itemHierarchyBonusEntity.adminFeeIndicator\" [(ngModel)]=\"entity.itemHierarchyBonusEntity.adminFeeIndicator\">\r\n                        <div class=\"control-indicator\"></div>\r\n                    </label>\r\n                </div>\r\n            </div>\r\n        </div>\r\n        <h5 class=\"h5\"> <span> Expression </span></h5>\r\n        <div class=\"row\">\r\n            <div class=\"col-xs-12 col-sm-6 col-md-9\">\r\n                <div class=\"form-group\">\r\n                    <div class=\"mask-text\">\r\n                        <textarea class=\"textlable1\" #expression=\"ngModel\" readonly id=\"textarea1\" [(ngModel)]=\"entity.itemHierarchyBonusEntity.expression\" name=\"expression\"></textarea>\r\n                        <label class=\"control-label\"> Expression <span class=\"k-required\">*</span></label>\r\n                        <i class=\"bar\"></i>\r\n                    </div>\r\n                </div>\r\n            </div>\r\n        </div>\r\n    </div>\r\n</div>\r\n<div class=\"kendo-panel-footer\" *ngIf=\"mode== 'View'  || mode== 'Delete'\">\r\n    <div class=\"text-right\" *ngIf=\"mode == 'Delete'\">\r\n        <deletecancelbuttonpanel (onOkClick)=\"onClickDelete()\" (onCancelClick)=\"closeChild()\"></deletecancelbuttonpanel>\r\n    </div>\r\n</div>\r\n<div class=\"kendo-panel-footer\" *ngIf=\"mode== 'Add' || mode== 'Edit'\">\r\n    <savecancelbuttonpanel [disableSaveButton]=\"!entity.itemHierarchyBonusEntity.statementItemCode ||  !entity.itemHierarchyBonusEntity.statementItemDescription1  ||!entity.itemHierarchyBonusEntity.effectiveDate  ||!entity.itemHierarchyBonusEntity.advanceAmount ||!entity.itemHierarchyBonusEntity.sName ||!entity.itemHierarchyBonusEntity.bonusDesc ||!entity.itemHierarchyBonusEntity.paymentDesc ||disableSaveButton \" (onSaveClick)=\"onClickSave()\" (onCancelClick)=\"closeChild()\"></savecancelbuttonpanel>\r\n</div>\r\n<kendo-dialog title=\"Item Deletion - Dependency List\" *ngIf=\"showDependency\" (close)=\"onClickClose()\" class=\"cust-kendo-dialog edit-dialog lg-dialog\" [ngDraggable]=\"draggable\" [handle]=\"myHandle\">\r\n    <div class=\"dlg-draggable \" #myHandle>\r\n    </div>\r\n    <setupstmtItemHier-deletiondependency [itemCode]=\"itemCode\" [stmtItemCode]=\"entity.itemHierarchyBonusEntity.statementItemCode\" [header]=\"header\" [statementId]=\"entity.statementId\" (onclickClose)=\"onClickClose($event)\"></setupstmtItemHier-deletiondependency>\r\n</kendo-dialog>\r\n<loader *ngIf=\"isLoading\"></loader>\r\n";

/***/ }),

/***/ 2139:
/***/ (function(module, exports) {

module.exports = "<div class=\"kendo-panel-body view-panel\" [style.height.px]=\"kpScrollHeight\">\r\n    <div class=\"fix-panel\" *ngIf=\"mode== 'View'  || mode== 'Delete'\">\r\n        <h5 class=\"h5\"> <span>Item Detail</span></h5>\r\n        <div class=\"row\">\r\n            <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                <div class=\"form-group\">\r\n                    <strong class=\"vp-title\">Item:</strong>\r\n                    <p class=\"vp-value\">{{entity.calcGrossParticipationEntity.stmtItemCode}}</p>\r\n                </div>\r\n            </div>\r\n            <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                <div class=\"form-group\">\r\n                    <strong class=\"vp-title\">Description:</strong>\r\n                    <p class=\"vp-value\">{{entity.calcGrossParticipationEntity.stmtItemDescription}}</p>\r\n                </div>\r\n            </div>\r\n            <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                <div class=\"form-group\">\r\n                    <strong class=\"vp-title\">Effective Date:</strong>\r\n                    <p class=\"vp-value\">{{entity.calcGrossParticipationEntity.effectiveDateFormatted}}</p>\r\n                </div>\r\n            </div>\r\n            <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                <div class=\"form-group\">\r\n                    <strong class=\"vp-title\">Expiration Date:</strong>\r\n                    <p class=\"vp-value\">{{entity.calcGrossParticipationEntity.expirationDateFormatted}}</p>\r\n                </div>\r\n            </div>\r\n        </div>\r\n        <h5 class=\"h5\"> <span>Gross Participations Parameters</span></h5>\r\n        <div class=\"row\">\r\n            <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                <div class=\"form-group\">\r\n                    <strong class=\"vp-title\">Pre Break Item: </strong>\r\n                    <p class=\"vp-value\">{{entity.calcGrossParticipationEntity.preBreakItemDescription}}</p>\r\n                </div>\r\n            </div>\r\n            <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                <div class=\"form-group\">\r\n                    <strong class=\"vp-title\">Deemed Base Item:</strong>\r\n                    <p class=\"vp-value\">{{entity.calcGrossParticipationEntity.deemedBaseItemDescription}}</p>\r\n                </div>\r\n            </div>\r\n            <div class=\"col-xs-12 col-sm-4 col-md-3\">\r\n                <div class=\"form-group\">\r\n                    <label class=\"control control-checkbox\">\r\n                        3rd Party Only\r\n                        <input type=\"checkbox\" name=\"thirdpartycheckbox\" [checked]=\"entity.calcGrossParticipationEntity.thirdPartyIndicator\" [(ngModel)]=\"entity.calcGrossParticipationEntity.thirdPartyIndicator\" [disabled]=\"true\">\r\n                        <div class=\"control-indicator\"></div>\r\n                    </label>\r\n                </div>\r\n            </div>\r\n        </div>\r\n        <h5 class=\"h5\"> <span>Item Options</span></h5>\r\n        <div class=\"row\">\r\n            <div class=\"col-xs-12 col-md-3\">\r\n                <strong class=\"vp-title\">Report in Schedule A column :</strong>\r\n                <p class=\"vp-value\">{{entity.calcGrossParticipationEntity.selectedSchedA}}</p>\r\n            </div>\r\n            <div class=\"col-xs-6 col-md-3\">\r\n                <div class=\"form-group\">\r\n                    <label class=\"control pad0\"> Exclude from Calculate :</label>\r\n                    <label class=\"control control-checkbox checkbox-inline\">\r\n                        Yes\r\n                        <input type=\"checkbox\" name=\"excludefromcalculatecheckbox\" [checked]=\"entity.calcGrossParticipationEntity.excludeFromCalcIndicator\" [(ngModel)]=\"entity.calcGrossParticipationEntity.excludeFromCalcIndicator\" [disabled]=\"true\">\r\n                        <div class=\"control-indicator\"></div>\r\n                    </label>\r\n                </div>\r\n            </div>\r\n            <div class=\"col-xs-6 col-md-3\">\r\n                <div class=\"form-group control-inline-row\">\r\n                    <label class=\"control radio-inline pad0\"> Results:</label>\r\n                    <label class=\"control control-radio radio-inline\">\r\n                        Totals\r\n                        <input type=\"radio\" name=\"resultsradio\" [(ngModel)]=\"entity.calcGrossParticipationEntity.totalOnlyIndicator\" [value]=\"true\" [disabled]=\"true\" />\r\n                        <div class=\"control-indicator\"></div>\r\n                    </label>\r\n                    <label class=\"control control-radio radio-inline\">\r\n                        Detail\r\n                        <input type=\"radio\" name=\"resultsradio\" [(ngModel)]=\"entity.calcGrossParticipationEntity.totalOnlyIndicator\" [value]=\"false\" [disabled]=\"true\" />\r\n                        <div class=\"control-indicator\"></div>\r\n                    </label>\r\n                </div>\r\n            </div>\r\n            <div class=\"col-xs-6 col-md-3\">\r\n                <div class=\"form-group\">\r\n                    <label class=\"control control-inline-row pad0\"> Wizard Item:</label>\r\n                    <label class=\"control control-checkbox checkbox-inline\">\r\n                        Yes:\r\n                        <input type=\"checkbox\" name=\"wizarditemcheckbox\" [checked]=\"entity.calcGrossParticipationEntity.wizardIndicator\" [(ngModel)]=\"entity.calcGrossParticipationEntity.wizardIndicator\" [disabled]=\"true\">\r\n                        <div class=\"control-indicator\"></div>\r\n                    </label>\r\n                </div>\r\n            </div>\r\n        </div>\r\n    </div>\r\n    <div class=\"ad-ed-panel\" *ngIf=\"mode== 'Add' || mode== 'Edit'\">\r\n        <h5 class=\"h5\"> <span>Item Detail</span></h5>\r\n        <div class=\"row\">\r\n            <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                <div class=\"form-group\">\r\n                    <div class=\"mask-text\">\r\n                        <input type=\"text\" name=\"itemCode\" [(ngModel)]=\"entity.calcGrossParticipationEntity.stmtItemCode\" maxlength=\"20\" [disabled]=\"mode=='Edit'\" class=\"input-text\" inputfocus required />\r\n                        <label class=\"control-label\" for=\"itemtxt\">Item <span class=\"k-required\"> * </span></label>\r\n                        <i class=\"bar\"></i>\r\n                    </div>\r\n                </div>\r\n            </div>\r\n            <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                <div class=\"form-group\">\r\n                    <div class=\"mask-text\">\r\n                        <input type=\"text\" name=\"descriptiontxt\" [(ngModel)]=\"entity.calcGrossParticipationEntity.stmtItemDescription\" maxlength=\"40\" class=\"input-text\" inputfocus required />\r\n                        <label class=\"control-label\" for=\"descriptiontxt\">Description <span class=\"k-required\"> * </span></label>\r\n                        <i class=\"bar\"></i>\r\n                    </div>\r\n                </div>\r\n            </div>\r\n            <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                <div class=\"form-group\">\r\n                    <div class=\"mask-text cust-text-focus\">\r\n                        <datepicker id=\"effDatePicker\" [(datepickerValue)]=\"entity.calcGrossParticipationEntity.effectiveDate\" (onClear)=\"onEffectiveDateClear()\" (onChange)=\"onEffectiveDateChange($event)\" [(ngModel)]=\"entity.calcGrossParticipationEntity.effectiveDateFormatted\" ngDefaultControl class=\" cust-widget\" [isDisabled]=\"mode=='Edit'\" required></datepicker>\r\n                        <label class=\"control-label\"> Effective Date <span class=\"k-required\"> * </span> </label>\r\n                        <i class=\"bar\"></i>\r\n                    </div>\r\n                </div>\r\n            </div>\r\n            <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                <div class=\"form-group\">\r\n                    <div class=\"mask-text cust-text-focus\">\r\n                        <datepicker name=\"expirationDate\" id=\"expDatePicker\" [(datepickerValue)]=\"entity.calcGrossParticipationEntity.expirationDate\" (onClear)=\"onExpirationDateClear()\" (onChange)=\"onExpirationDateChange($event)\" [(ngModel)]=\"entity.calcGrossParticipationEntity.expirationDateFormatted\" ngDefaultControl class=\" cust-widget\"></datepicker>\r\n                        <label class=\"control-label\"> Expiration Date </label>\r\n                        <i class=\"bar\"></i>\r\n                    </div>\r\n                </div>\r\n            </div>\r\n        </div>\r\n        <div class=\"row\">\r\n            <h5 class=\"h5\"> <span>Gross Participations Parameters</span></h5>\r\n            <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                <div class=\"form-group\">\r\n                    <div class=\"mask-text data-clear-button\">\r\n                        <input type=\"text\" name=\"preBreakItemtxt\" [(ngModel)]=\"entity.calcGrossParticipationEntity.preBreakItemDescription\" inputfocus readonly />\r\n                        <label class=\"control-label\" for=\"contractgroup\"> Pre Break Item </label>\r\n                        <span class=\"k-icon k-clear-value k-i-close\" title=\"clear\" (click)=\"clearFlyOffSearch($event,'preBreakItem')\">\r\n                        </span>\r\n                        <span class=\"cust-side-btn\" (click)=\"openFlyoffSearch('preBreakItem')\" title=\"Flyoff Search\">\r\n                            <span class=\"k-icon k-i-find-and-replace\"></span>\r\n                        </span>\r\n                        <i class=\"bar\"></i>\r\n                    </div>\r\n                </div>\r\n            </div>\r\n            <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                <div class=\"form-group\">\r\n                    <div class=\"mask-text data-clear-button\">\r\n                        <input type=\"text\" name=\"deemedBaseItemtxt\" [(ngModel)]=\"entity.calcGrossParticipationEntity.deemedBaseItemDescription\" inputfocus readonly />\r\n                        <label class=\"control-label\" for=\"deemedBaseItemtxt\"> Deemed Base Item </label>\r\n                        <span class=\"k-icon k-clear-value k-i-close\" title=\"clear\" (click)=\"clearFlyOffSearch($event,'deemedBaseItem')\">\r\n                        </span>\r\n                        <span class=\"cust-side-btn\" (click)=\"openFlyoffSearch('deemedBaseItem')\" title=\"Flyoff Search\">\r\n                            <span class=\"k-icon k-i-find-and-replace\"></span>\r\n                        </span>\r\n                        <i class=\"bar\"></i>\r\n                    </div>\r\n                </div>\r\n            </div>\r\n\r\n            <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                <div class=\"form-group\">\r\n                    <label class=\"control control-checkbox\">\r\n                        3rd Party Only\r\n                        <input type=\"checkbox\" name=\"thirdPartyCheckbox\" [checked]=\"entity.calcGrossParticipationEntity.thirdPartyIndicator\" [(ngModel)]=\"entity.calcGrossParticipationEntity.thirdPartyIndicator\">\r\n                        <div class=\"control-indicator\"></div>\r\n                    </label>\r\n                </div>\r\n            </div>\r\n        </div>\r\n        <h5 class=\"h5\"> <span>Item Options</span></h5>\r\n        <div class=\"row\">\r\n            <div class=\"col-xs-12 col-md-3\">\r\n                <div class=\"form-group\">\r\n                    <div class=\"mask-text\">\r\n                        <autocompletelist [(AutodataSource)]=\"autoDataSource.SchedATypeData\" [(selectedValue)]=\"entity.calcGrossParticipationEntity.selectedSchedA\" (onValueChange)=\"onSchedAtypeDataChange($event)\" [istoggle]=\"'true'\" [AutoReset]=\"'true'\" class=\"cust-widget\"></autocompletelist>\r\n                        <label class=\"control-label\">Report in Schedule A column  </label>\r\n                        <i class=\"bar\"></i>\r\n                    </div>\r\n                </div>\r\n            </div>\r\n            <div class=\"col-xs-6 col-md-3\">\r\n                <div class=\"form-group\">\r\n                    <label class=\"control pad0\">\r\n                        Exclude from Calculate:\r\n                    </label>\r\n                    <label class=\"control control-checkbox checkbox-inline\">\r\n                        Yes\r\n                        <input type=\"checkbox\" name=\"excludeFromCalculateCheckbox\" [checked]=\"entity.calcGrossParticipationEntity.excludeFromCalcIndicator\" [(ngModel)]=\"entity.calcGrossParticipationEntity.excludeFromCalcIndicator\">\r\n                        <div class=\"control-indicator\"></div>\r\n                    </label>\r\n                </div>\r\n            </div>\r\n            <div class=\"col-xs-6 col-md-3\">\r\n                <div class=\"form-group control-inline-row\">\r\n                    <label class=\"control radio-inline pad0\">\r\n                        Results:\r\n                    </label>\r\n                    <label class=\"control control-radio radio-inline\">\r\n                        Totals\r\n                        <input type=\"radio\" name=\"resultsupdradio\" [(ngModel)]=\"entity.calcGrossParticipationEntity.totalOnlyIndicator\" [value]=\"true\" [disabled]=\"true\" />\r\n                        <div class=\"control-indicator\"></div>\r\n                    </label>\r\n                    <label class=\"control control-radio radio-inline\">\r\n                        Detail\r\n                        <input type=\"radio\" name=\"resultsupdradio\" [(ngModel)]=\"entity.calcGrossParticipationEntity.totalOnlyIndicator\" [value]=\"false\" [disabled]=\"true\" />\r\n                        <div class=\"control-indicator\"></div>\r\n                    </label>\r\n                </div>\r\n            </div>\r\n            <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                <div class=\"form-group\">\r\n                    <label class=\"control pad0\">\r\n                        Wizard Item:\r\n                    </label>\r\n                    <label class=\"control control-checkbox checkbox-inline\">\r\n                        Yes\r\n                        <input type=\"checkbox\" name=\"wizardItemCheckbox\" [checked]=\"entity.calcGrossParticipationEntity.wizardIndicator\" [(ngModel)]=\"entity.calcGrossParticipationEntity.wizardIndicator\" [disabled]=\"entity.contractId>10\">\r\n                        <div class=\"control-indicator\"></div>\r\n                    </label>\r\n                </div>\r\n            </div>\r\n        </div>\r\n    </div>\r\n</div>\r\n<div class=\"kendo-panel-footer text-right\" *ngIf=\"mode== 'View'  || mode== 'Delete'\">\r\n    <deletecancelbuttonpanel *ngIf=\"mode== 'Delete'\" (onOkClick)=\"onClickDelete()\" (onCancelClick)=\"closeChild()\"></deletecancelbuttonpanel>\r\n</div>\r\n<div class=\"kendo-panel-footer\" *ngIf=\"mode== 'Add' || mode== 'Edit'\">\r\n    <div class=\"inline-control text-right\">\r\n        <div class=\"inline-group\">\r\n            <button (click)=\"onClickClear()\" kendoButton [primary]=\"true\" class=\"k-button\">Clear</button>\r\n        </div>\r\n        <div class=\"inline-group\">\r\n            <savecancelbuttonpanel [disableSaveButton]=\"(!entity.calcGrossParticipationEntity.stmtItemCode || !entity.calcGrossParticipationEntity.stmtItemDescription|| !entity.calcGrossParticipationEntity.effectiveDate)\" (onSaveClick)=\"onClickSave()\" (onCancelClick)=\"closeChild()\"></savecancelbuttonpanel>\r\n        </div>\r\n    </div>\r\n</div>\r\n<kendo-dialog title=\"Select Item\" *ngIf=\"flyOffMode =='preBreakItem' || flyOffMode =='deemedBaseItem'\" (close)=\"closeSearch()\" class=\"cust-kendo-dialog edit-dialog lg-dialog\" [ngDraggable]=\"draggable\" [handle]=\"myHandle\">\r\n    <div class=\"dlg-draggable \" #myHandle>\r\n    </div>\r\n    <glitemcodesearch [GLIndicator]=\"'0'\" [statementId]=\"entity.statementId\" [GLSearchModuleType]=\"'2'\" (onselGLItemRow)=\"onClickFlyoff($event)\" (ondblClickGLItemRow)=\"ondblClickflyoff($event)\"></glitemcodesearch>\r\n    <div class=\"cust-kendo-dialog-buttons\">\r\n        <div class=\"text-right\">\r\n            <button class=\"k-button k-primary\" (click)=\"onFlyOffOk()\">OK</button>\r\n            <button class=\"k-button\" (click)=\"closeSearch()\">Cancel</button>\r\n        </div>\r\n    </div>\r\n</kendo-dialog>\r\n<kendo-dialog title=\"Item Deletion - Dependency List\" *ngIf=\"showDependency\" (close)=\"onClickClose()\" class=\"cust-kendo-dialog edit-dialog lg-dialog\" [ngDraggable]=\"draggable\" [handle]=\"myHandle\">\r\n    <div class=\"dlg-draggable \" #myHandle>\r\n    </div>\r\n    <setupstmtItemHier-deletiondependency [itemCode]=\"itemCode\" [stmtItemCode]=\"entity.calcGrossParticipationEntity.stmtItemCode\" [header]=\"header\" [statementId]=\"entity.statementId\" (onclickClose)=\"onClickClose($event)\"></setupstmtItemHier-deletiondependency>\r\n</kendo-dialog>\r\n<loader *ngIf=\"isLoading\"></loader>\r\n";

/***/ }),

/***/ 2142:
/***/ (function(module, exports) {

module.exports = "<div class=\"kendo-panel-body view-panel\" [style.height.px]=\"kpScrollHeight\">\r\n    <div class=\"fix-panel\" *ngIf=\"mode== 'View'  || mode== 'Delete'\">\r\n        <h5 class=\"h5\"> <span>Item Info</span></h5>\r\n        <div class=\"row\">\r\n            <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                <div class=\"form-group\">\r\n                    <strong class=\"vp-title\">Item Code : </strong>\r\n                    <p class=\"vp-value\">{{entity.itemHierAdvanceEntity.stmtItemCode}}</p>\r\n                </div>\r\n            </div>\r\n            <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                <div class=\"form-group\">\r\n                    <strong class=\"vp-title\">Description : </strong>\r\n                    <p class=\"vp-value\">{{entity.itemHierAdvanceEntity.stmtItemDescription1}}</p>\r\n                </div>\r\n            </div>\r\n            <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                <div class=\"form-group\">\r\n                    <strong class=\"vp-title\">Effective Date:</strong>\r\n                    <p class=\"vp-value\">{{entity.itemHierAdvanceEntity.effectiveDateFormatted}}</p>\r\n                </div>\r\n            </div>\r\n            <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                <div class=\"form-group\">\r\n                    <strong class=\"vp-title\">Expiration Date:</strong>\r\n                    <p class=\"vp-value\">{{entity.itemHierAdvanceEntity.expirationDateFormatted}}</p>\r\n                </div>\r\n            </div>\r\n        </div>\r\n        <h5 class=\"h5\"> <span>Advance</span></h5>\r\n        <div class=\"row\">\r\n            <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                <div class=\"form-group\">\r\n                    <strong class=\"vp-title\">Advance Type:</strong>\r\n                    <p class=\"vp-value\">{{entity.itemHierAdvanceEntity.selectedAdvanceType}}</p>\r\n                </div>\r\n            </div>\r\n            <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                <div class=\"form-group\">\r\n                    <strong class=\"vp-title\"> Amount:</strong>\r\n                    <p class=\"vp-value\">{{entity.itemHierAdvanceEntity.advanceAmount}}</p>\r\n                </div>\r\n            </div>\r\n            <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                <div class=\"form-group\">\r\n                    <strong class=\"vp-title\">Participant:</strong>\r\n                    <p class=\"vp-value\">{{entity.itemHierAdvanceEntity.selectedParticipantType}}</p>\r\n                </div>\r\n            </div>\r\n            <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                <div class=\"form-group\">\r\n                    <strong class=\"vp-title\">Check Date : </strong>\r\n                    <p class=\"vp-value\">{{entity.itemHierAdvanceEntity.checkDateFormatted}}</p>\r\n                </div>\r\n            </div>\r\n        </div>\r\n        <div class=\"row\">\r\n            <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                <div class=\"form-group\">\r\n                    <strong class=\"vp-title\">Payment : </strong>\r\n                    <p class=\"vp-value\">{{entity.itemHierAdvanceEntity.selectedPayment}}</p>\r\n                </div>\r\n            </div>\r\n            <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                <div class=\"form-group\">\r\n                    <strong class=\"vp-title\">Mail within(Days): </strong>\r\n                    <p class=\"vp-value\">{{entity.itemHierAdvanceEntity.daysToPayNumber}}</p>\r\n                </div>\r\n            </div>\r\n            <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                <div class=\"form-group\">\r\n                    <label class=\"control control-checkbox\">\r\n                        Charge Net Participants\r\n                        <input type=\"checkbox\" name=\"chargenetcheckbox\" [checked]=\"entity.itemHierAdvanceEntity.adminFeeIndicator\" [(ngModel)]=\"entity.itemHierAdvanceEntity.adminFeeIndicator\" [disabled]=\"true\">\r\n                        <div class=\"control-indicator\"></div>\r\n                    </label>\r\n                </div>\r\n            </div>\r\n            <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                <div class=\"form-group\">\r\n                    <label class=\"control control-checkbox\">\r\n                        Recoup Interest\r\n                        <input type=\"checkbox\" name=\"recoupcheckbox\" [checked]=\"entity.itemHierAdvanceEntity.recoupInterestIndicator\" [(ngModel)]=\"entity.itemHierAdvanceEntity.recoupInterestIndicator\" [disabled]=\"true\">\r\n                        <div class=\"control-indicator\"></div>\r\n                    </label>\r\n                </div>\r\n            </div>\r\n        </div>\r\n        <ng-container *ngIf=\"entity.itemHierAdvanceEntity.recoupInterestIndicator == true\">\r\n            <h5 class=\"h5\"> <span>Monthly Interest</span></h5>\r\n            <div class=\"row\">\r\n                <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                    <div class=\"form-group\">\r\n                        <label class=\"control control-radio\">\r\n                            Use Index/Margin\r\n                            <input type=\"radio\" name=\"indexradio\" [(ngModel)]=\"entity.itemHierAdvanceEntity.indexStaticIndicator\" [value]=\"true\" [disabled]=\"true\" />\r\n                            <div class=\"control-indicator\"></div>\r\n                        </label>\r\n                    </div>\r\n                </div>\r\n                <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                    <div class=\"form-group\">\r\n                        <label class=\"control control-radio\">\r\n                            Use Static Rate\r\n                            <input type=\"radio\" name=\"indexradio\" [(ngModel)]=\"entity.itemHierAdvanceEntity.indexStaticIndicator\" [value]=\"false\" [disabled]=\"true\" />\r\n                            <div class=\"control-indicator\"></div>\r\n                        </label>\r\n                    </div>\r\n                </div>\r\n                <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                    <div class=\"form-group\">\r\n                        <label class=\"control control-radio\">\r\n                            360 days In a year\r\n                            <input type=\"radio\" name=\"daysradio\" [(ngModel)]=\"entity.itemHierAdvanceEntity.daysInYearIndicator\" [value]=\"true\" [disabled]=\"true\" />\r\n                            <div class=\"control-indicator\"></div>\r\n                        </label>\r\n                    </div>\r\n                </div>\r\n                <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                    <div class=\"form-group\">\r\n                        <label class=\"control control-radio\">\r\n                            365 days In a year\r\n                            <input type=\"radio\" name=\"daysradio\" [(ngModel)]=\"entity.itemHierAdvanceEntity.daysInYearIndicator\" [value]=\"false\" [disabled]=\"true\" />\r\n                            <div class=\"control-indicator\"></div>\r\n                        </label>\r\n                    </div>\r\n                </div>\r\n            </div>\r\n            <div class=\"row\">\r\n                <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                    <div class=\"form-group\">\r\n                        <strong class=\"vp-title\">Company : </strong>\r\n                        <p class=\"vp-value\">{{entity.itemHierAdvanceEntity.contactName}}</p>\r\n                    </div>\r\n                </div>\r\n                <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                    <div class=\"form-group\">\r\n                        <strong class=\"vp-title\">Report Text : </strong>\r\n                        <p class=\"vp-value\">{{entity.itemHierAdvanceEntity.reportText}}</p>\r\n                    </div>\r\n                </div>\r\n                <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                    <div class=\"form-group\">\r\n                        <strong class=\"vp-title\">Stmt Item ($) :</strong>\r\n                        <p class=\"vp-value\">{{entity.itemHierAdvanceEntity.partShareItemCode}}</p>\r\n                    </div>\r\n                </div>\r\n            </div>\r\n            <div class=\"row\" *ngIf=\"entity.itemHierAdvanceEntity.indexStaticIndicator == true\">\r\n                <h5 class=\"h5\"> <span>Interest Calculation</span></h5>\r\n                <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                    <div class=\"form-group\">\r\n                        <strong class=\"vp-title\">Index : </strong>\r\n                        <p class=\"vp-value\">{{entity.itemHierAdvanceEntity.selectedIndex}}</p>\r\n                    </div>\r\n                </div>\r\n                <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                    <div class=\"form-group\">\r\n                        <strong class=\"vp-title\">Margin Operator 1: </strong>\r\n                        <p class=\"vp-value\">{{entity.itemHierAdvanceEntity.marginOperator1}}</p>\r\n                    </div>\r\n                </div>\r\n                <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                    <div class=\"form-group\">\r\n                        <strong class=\"vp-title\">Margin Rate 1: </strong>\r\n                        <p class=\"vp-value\">{{entity.itemHierAdvanceEntity.marginRate1}}</p>\r\n                    </div>\r\n                </div>\r\n            </div>\r\n            <div class=\"row\" *ngIf=\"entity.itemHierAdvanceEntity.indexStaticIndicator == true\">\r\n                <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                    <div class=\"form-group\">\r\n                        <strong class=\"vp-title\">Index Rate Source : </strong>\r\n                        <p class=\"vp-value\">{{entity.itemHierAdvanceEntity.selectedIndexRate}}</p>\r\n                    </div>\r\n                </div>\r\n                <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                    <div class=\"form-group\">\r\n                        <strong class=\"vp-title\">Margin Operator 2: </strong>\r\n                        <p class=\"vp-value\">{{entity.itemHierAdvanceEntity.marginOperator2}}</p>\r\n                    </div>\r\n                </div>\r\n                <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                    <div class=\"form-group\">\r\n                        <strong class=\"vp-title\">Margin Rate 2: </strong>\r\n                        <p class=\"vp-value\">{{entity.itemHierAdvanceEntity.marginRate2}}</p>\r\n                    </div>\r\n                </div>\r\n            </div>\r\n            <ng-container *ngIf=\"entity.itemHierAdvanceEntity.indexStaticIndicator == false\">\r\n                <h5 class=\"h5\"> <span>Interest Calculation</span></h5>\r\n                <div class=\"row\">\r\n                    <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                        <div class=\"form-group\">\r\n                            <strong class=\"vp-title\">Static :</strong>\r\n                            <p class=\"vp-value\">{{entity.itemHierAdvanceEntity.staticRate}}</p>\r\n                        </div>\r\n                    </div>\r\n                </div>\r\n            </ng-container>\r\n        </ng-container>\r\n    </div>\r\n    <div class=\"ad-ed-panel\" *ngIf=\"mode== 'Add' || mode== 'Edit'\">\r\n        <div class=\"row\" *ngIf=\"mode== 'Edit'\">\r\n            <div class=\"col-xs-12\">\r\n                <div class=\"alert alert-info allow-wrap\">\r\n                    <div class=\"row\">\r\n                        <div class=\"col-xs-12 col-sm-6 col-md-3 form-group-reverse\" *ngIf=\"entity.itemHierAdvanceEntity.daysBeforePenalty != null\">\r\n                            <p class=\"vp-value\">Statement Due <strong class=\"vp-title float-none\">{{entity.itemHierAdvanceEntity.daysBeforePenalty}}</strong>Days After Period End</p>\r\n                        </div>\r\n                        <div class=\"col-xs-12 col-sm-6 col-md-3 form-group-reverse\" *ngIf=\"entity.itemHierAdvanceEntity.createdby != null && entity.itemHierAdvanceEntity.createdDate != null\">\r\n                            <div class=\"form-group\">\r\n                                <p class=\"vp-value\">\r\n                                    Interest Forgiven By <strong class=\"vp-title float-none\"> {{entity.itemHierAdvanceEntity.createdby}}</strong>\r\n                                    on<strong class=\"vp-title float-none\"> {{entity.itemHierAdvanceEntity.createdDate}} </strong>\r\n                                </p>\r\n                            </div>\r\n                        </div>\r\n                    </div>\r\n                </div>\r\n            </div>\r\n        </div>\r\n        <h5 class=\"h5\"> <span>Item Info</span></h5>\r\n        <div class=\"row\">\r\n            <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                <div class=\"form-group\">\r\n                    <div class=\"mask-text\">\r\n                        <input type=\"text\" name=\"itemCode\" [(ngModel)]=\"entity.itemHierAdvanceEntity.stmtItemCode\" maxlength=\"20\" [disabled]=\"mode=='Edit'\" class=\"input-text\" inputfocus required />\r\n                        <label class=\"control-label\" for=\"itemtxt\">Item Code <span class=\"k-required\"> * </span></label>\r\n                        <i class=\"bar\"></i>\r\n                    </div>\r\n                </div>\r\n            </div>\r\n            <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                <div class=\"form-group\">\r\n                    <div class=\"mask-text\">\r\n                        <input type=\"text\" name=\"itemtxt\" [(ngModel)]=\"entity.itemHierAdvanceEntity.stmtItemDescription1\" maxlength=\"40\" [disabled]=\"entity.itemHierAdvanceEntity.disableControls\" class=\"input-text\" inputfocus required />\r\n                        <label class=\"control-label\" for=\"itemtxt\">Description <span class=\"k-required\"> * </span></label>\r\n                        <i class=\"bar\"></i>\r\n                    </div>\r\n                </div>\r\n            </div>\r\n            <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                <div class=\"form-group\">\r\n                    <div class=\"mask-text cust-text-focus\">\r\n                        <datepicker id=\"effDatePicker\" [(datepickerValue)]=\"entity.itemHierAdvanceEntity.effectiveDate\" (onClear)=\"onEffectiveDateClear()\" (onChange)=\"onEffectiveDateChange($event)\" [(ngModel)]=\"entity.itemHierAdvanceEntity.effectiveDateFormatted\" ngDefaultControl class=\" cust-widget\" [isDisabled]=\"mode=='Edit'\" required></datepicker>\r\n                        <label class=\"control-label\"> Effective Date <span class=\"k-required\"> * </span> </label>\r\n                        <i class=\"bar\"></i>\r\n                    </div>\r\n                </div>\r\n            </div>\r\n            <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                <div class=\"form-group\">\r\n                    <div class=\"mask-text cust-text-focus\">\r\n                        <datepicker name=\"expirationDate\" id=\"expDatePicker\" [(datepickerValue)]=\"entity.itemHierAdvanceEntity.expirationDate\" (onClear)=\"onExpirationDateClear()\" (onChange)=\"onExpirationDateChange($event)\" [(ngModel)]=\"entity.itemHierAdvanceEntity.expirationDateFormatted\" ngDefaultControl class=\" cust-widget\"></datepicker>\r\n                        <label class=\"control-label\"> Expiration Date </label>\r\n                        <i class=\"bar\"></i>\r\n                    </div>\r\n                </div>\r\n            </div>\r\n        </div>\r\n        <h5 class=\"h5\"> <span>Advance</span></h5>\r\n        <div class=\"row\">\r\n            <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                <div class=\"form-group\">\r\n                    <div class=\"mask-text\">\r\n                        <autocompletelist [(AutodataSource)]=\"autoDataSource.advanceTypeList\" (onValueChange)=\"onAdvanceTypeChange($event)\" [(selectedValue)]=\"entity.itemHierAdvanceEntity.selectedAdvanceType\" [istoggle]=\"'true'\" class=\"cust-widget\" [Disabled]=\"entity.itemHierAdvanceEntity.disableControls\" required></autocompletelist>\r\n                        <label class=\"control-label\" for=\"SourceCode\">Advance Type <span class=\"k-required\">*</span></label>\r\n                        <i class=\"bar\"></i>\r\n                    </div>\r\n                </div>\r\n            </div>\r\n            <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                <div class=\"form-group\">\r\n                    <div class=\"mask-text cust-widget cust-text-focus\">\r\n                        <kendo-numerictextbox [value]=\"entity.itemHierAdvanceEntity.advanceAmount\" [format]=\"'n2'\" [min]=\"0.01\" [max]=\"999999999999.99\" [autoCorrect]=\"true\" required [(ngModel)]=\"entity.itemHierAdvanceEntity.advanceAmount\" [disabled]=\"entity.itemHierAdvanceEntity.disableControls\">\r\n                        </kendo-numerictextbox>\r\n                        <label class=\"control-label\" for=\"SourceCode\">Amount <span class=\"k-required\">*</span></label>\r\n                        <i class=\"bar\"></i>\r\n                    </div>\r\n                </div>\r\n            </div>\r\n            <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                <div class=\"form-group\">\r\n                    <div class=\"mask-text\">\r\n                        <autocompletelist [(AutodataSource)]=\"autoDataSource.participantList\" (onValueChange)=\"onParticipantTypeChange($event)\" [(selectedValue)]=\"entity.itemHierAdvanceEntity.selectedParticipantType\" [istoggle]=\"'true'\" class=\"cust-widget\" [Disabled]=\"entity.itemHierAdvanceEntity.disableControls\" required></autocompletelist>\r\n                        <label class=\"control-label\" for=\"SourceCode\">Participant <span class=\"k-required\">*</span></label>\r\n                        <i class=\"bar\"></i>\r\n                    </div>\r\n                </div>\r\n            </div>\r\n            <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                <div class=\"form-group\">\r\n                    <div class=\"mask-text cust-text-focus\">\r\n                        <datepicker name=\"checkDate\" id=\"checkDatePicker\" [(datepickerValue)]=\"entity.itemHierAdvanceEntity.checkDate\" (onClear)=\"onCheckDateClear()\" (onChange)=\"onCheckDateChange($event)\" [(ngModel)]=\"entity.itemHierAdvanceEntity.checkDateFormatted\" ngDefaultControl class=\" cust-widget\" [isDisabled]=\"entity.itemHierAdvanceEntity.disableControls\"></datepicker>\r\n                        <label class=\"control-label\"> Check Date </label>\r\n                        <i class=\"bar\"></i>\r\n                    </div>\r\n                </div>\r\n            </div>\r\n        </div>\r\n        <div class=\"row\">\r\n            <div class=\"col-xs-12 col-sm-6 col-md-3 \">\r\n                <div class=\"form-group\">\r\n                    <div class=\"mask-text\">\r\n                        <autocompletelist name=\"paymentType\" [(AutodataSource)]=\"autoDataSource.paymentList\" (onValueChange)=\"onPaymentTypeChange($event)\" [(selectedValue)]=\"entity.itemHierAdvanceEntity.selectedPayment\" [istoggle]=\"'true'\" class=\"cust-widget\" [Disabled]=\"entity.itemHierAdvanceEntity.disableControls\"></autocompletelist>\r\n                        <label class=\"control-label\" for=\"SourceCode\">Payment </label>\r\n                        <i class=\"bar\"></i>\r\n                    </div>\r\n                </div>\r\n            </div>\r\n            <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                <div class=\"form-group\">\r\n                    <div class=\"mask-text cust-widget cust-text-focus\">\r\n                        <kendo-numerictextbox name=\"mailDays\" [value]=\"entity.itemHierAdvanceEntity.daysToPayNumber\" [autoCorrect]=\"true\" [min]=\"0\" [max]=\"999\" [step]=\"1\" [format]=\"'#'\" [(ngModel)]=\"entity.itemHierAdvanceEntity.daysToPayNumber\" #Description=\"ngModel\" [disabled]=\"entity.itemHierAdvanceEntity.disableControls\"> </kendo-numerictextbox>\r\n                        <label class=\"control-label\" for=\"Description\"> Mail Within(Days) <span class=\"k-required\">*</span></label>\r\n                        <i class=\"bar\"></i>\r\n                    </div>\r\n                </div>\r\n            </div>\r\n            <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                <div class=\"form-group\">\r\n                    <label class=\"control control-checkbox\">\r\n                        Charge Net Participants\r\n                        <input type=\"checkbox\" name=\"chargebox\" [checked]=\"entity.itemHierAdvanceEntity.adminFeeIndicator\" [(ngModel)]=\"entity.itemHierAdvanceEntity.adminFeeIndicator\" [disabled]=\"entity.itemHierAdvanceEntity.disableCharge\">\r\n                        <div class=\"control-indicator\"></div>\r\n                    </label>\r\n                </div>\r\n            </div>\r\n            <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                <div class=\"form-group\">\r\n                    <label class=\"control control-checkbox\">\r\n                        Recoup Interest\r\n                        <input type=\"checkbox\" name=\"recoup\" [checked]=\"entity.itemHierAdvanceEntity.recoupInterestIndicator\" [(ngModel)]=\"entity.itemHierAdvanceEntity.recoupInterestIndicator\" (change)=\"onRecoupInterestChange()\" [disabled]=\"entity.itemHierAdvanceEntity.disableControls\">\r\n                        <div class=\"control-indicator\"></div>\r\n                    </label>\r\n                </div>\r\n            </div>\r\n        </div>\r\n        <ng-container *ngIf=\"entity.itemHierAdvanceEntity.recoupInterestIndicator == true\">\r\n            <h5 class=\"h5\"> <span>Monthly Interest</span></h5>\r\n            <div class=\"row\">\r\n                <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                    <div class=\"form-group control-inline-row\">\r\n                        <label class=\"control control-radio radio-inline pad0\">\r\n                            Use  <span class=\"k-required\"> * </span>\r\n                        </label>\r\n                        <label class=\"control control-radio radio-inline\">\r\n                            Index/Margin\r\n                            <input type=\"radio\" name=\"indexradio\" [(ngModel)]=\"entity.itemHierAdvanceEntity.indexStaticIndicator\" [value]=\"true\" [disabled]=\"entity.itemHierAdvanceEntity.disableControls\" (click)=\"onIndexMarginClick()\" />\r\n                            <div class=\"control-indicator\"></div>\r\n                        </label>\r\n                        <label class=\"control control-radio radio-inline\">\r\n                            Static Rate\r\n                            <input type=\"radio\" name=\"indexradio\" [(ngModel)]=\"entity.itemHierAdvanceEntity.indexStaticIndicator\" [value]=\"false\" [disabled]=\"entity.itemHierAdvanceEntity.disableControls\" (click)=\"onStaticRateClick()\" />\r\n                            <div class=\"control-indicator\"></div>\r\n                        </label>\r\n                    </div>\r\n                </div>\r\n                <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                    <div class=\"form-group control-inline-row\">\r\n                        <label class=\"control control-radio radio-inline pad0\">\r\n                            Days In A Year  <span class=\"k-required\"> * </span>\r\n                        </label>\r\n                        <label class=\"control control-radio radio-inline\">\r\n                            360\r\n                            <input type=\"radio\" name=\"daysradio\" [(ngModel)]=\"entity.itemHierAdvanceEntity.daysInYearIndicator\" [value]=\"true\" [disabled]=\"entity.itemHierAdvanceEntity.disableControls\" />\r\n                            <div class=\"control-indicator\"></div>\r\n                        </label>\r\n                        <label class=\"control control-radio radio-inline\">\r\n                            365\r\n                            <input type=\"radio\" name=\"daysradio\" [(ngModel)]=\"entity.itemHierAdvanceEntity.daysInYearIndicator\" [value]=\"false\" [disabled]=\"entity.itemHierAdvanceEntity.disableControls\" />\r\n                            <div class=\"control-indicator\"></div>\r\n                        </label>\r\n                    </div>\r\n                </div>\r\n            </div>\r\n            <div class=\"row\">\r\n                <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                    <div class=\"form-group\">\r\n                        <div class=\"mask-text data-clear-button\">\r\n                            <input type=\"text\" name=\"companytxt\" [(ngModel)]=\"entity.itemHierAdvanceEntity.contactName\" inputfocus readonly />\r\n                            <label class=\"control-label\" for=\"companytxt\"> Company <span class=\"k-required\"> * </span></label>\r\n                            <span class=\"k-icon k-clear-value k-i-close\" title=\"clear\" (click)=\"clearFlyOffSearch($event,'company')\">\r\n                            </span>\r\n                            <span class=\"cust-side-btn\" (click)=\"openFlyoffSearch('company')\" title=\"Flyoff Search\" [class.disable-flyoff]=\"entity.itemHierAdvanceEntity.disableControls\">\r\n                                <span class=\"k-icon k-i-find-and-replace\"></span>\r\n                            </span>\r\n                            <i class=\"bar\"></i>\r\n                        </div>\r\n                    </div>\r\n                </div>\r\n                <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                    <div class=\"form-group\">\r\n                        <div class=\"mask-text\">\r\n                            <input type=\"text\" name=\"itemtxt\" [(ngModel)]=\"entity.itemHierAdvanceEntity.reportText\" class=\"input-text\" inputfocus required />\r\n                            <label class=\"control-label\" for=\"itemtxt\">Report Text <span class=\"k-required\"> * </span></label>\r\n                            <i class=\"bar\"></i>\r\n                        </div>\r\n                    </div>\r\n                </div>\r\n                <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                    <div class=\"form-group\">\r\n                        <span class=\"k-icon k-i-dollar icon-placeholder \">\r\n                        </span>\r\n                        <div class=\"mask-text focused cust-widget  data-clear-button\">\r\n                            <input type=\"text\" name=\"stmtItemtxt\" [(ngModel)]=\"entity.itemHierAdvanceEntity.stmtItemDescription2\" inputfocus readonly />\r\n                            <label class=\"control-label\" for=\"stmtItemtxt\"> Stmt Item <span class=\"k-required\"> * </span></label>\r\n                            <span class=\"k-icon k-clear-value k-i-close\" title=\"clear\" (click)=\"clearFlyOffSearch($event,'stmtItem')\">\r\n                            </span>\r\n                            <span class=\"cust-side-btn\" (click)=\"openFlyoffSearch('stmtItem')\" title=\"Flyoff Search\" [class.disable-flyoff]=\"entity.itemHierAdvanceEntity.disableControls\">\r\n                                <span class=\"k-icon k-i-find-and-replace\"></span>\r\n                            </span>\r\n                            <i class=\"bar\"></i>\r\n                        </div>\r\n                    </div>\r\n                </div>\r\n            </div>\r\n            <ng-container *ngIf=\"entity.itemHierAdvanceEntity.indexStaticIndicator == false\">\r\n                <h5 class=\"h5\"> <span>Interest Calculation</span></h5>\r\n                <div class=\"row\">\r\n                    <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                        <div class=\"form-group\">\r\n                            <div class=\"mask-text cust-widget cust-text-focus\">\r\n                                <kendo-numerictextbox [value]=\"entity.itemHierAdvanceEntity.staticRate\" [min]=\"0.0001\" [max]=\"999.9999\" [format]=\"'n2'\" [autoCorrect]=\"true\" required [(ngModel)]=\"entity.itemHierAdvanceEntity.staticRate\" [disabled]=\"entity.itemHierAdvanceEntity.disableControls\">\r\n                                </kendo-numerictextbox>\r\n                                <label class=\"control-label\" for=\"SourceCode\">Static <span class=\"k-required\">*</span></label>\r\n                                <i class=\"bar\"></i>\r\n                            </div>\r\n                        </div>\r\n                    </div>\r\n                </div>\r\n            </ng-container>\r\n            <ng-container *ngIf=\"entity.itemHierAdvanceEntity.indexStaticIndicator == true\">\r\n                <h5 class=\"h5\"> <span>Interest Calculation</span></h5>\r\n                <div class=\"row\">\r\n                    <div class=\"col-xs-12 col-sm-6 col-md-3 \">\r\n                        <div class=\"form-group\">\r\n                            <div class=\"mask-text\">\r\n                                <autocompletelist [(AutodataSource)]=\"autoDataSource.indexList\" (onValueChange)=\"onIndexTypeChange($event)\" [(selectedValue)]=\"entity.itemHierAdvanceEntity.selectedIndex\" [istoggle]=\"'true'\" class=\"cust-widget\" [Disabled]=\"entity.itemHierAdvanceEntity.disableControls\" required></autocompletelist>\r\n                                <label class=\"control-label\" for=\"SourceCode\">Index <span class=\"k-required\">*</span></label>\r\n                                <i class=\"bar\"></i>\r\n                            </div>\r\n                        </div>\r\n                    </div>\r\n                    <div class=\"col-xs-12 col-sm-6 col-md-3 \">\r\n                        <div class=\"form-group\">\r\n                            <div class=\"mask-text\">\r\n                                <autocompletelist [(AutodataSource)]=\"autoDataSource.indexRateSourceList\" (onValueChange)=\"onIndexRateSourceTypeChange($event)\" [(selectedValue)]=\"entity.itemHierAdvanceEntity.selectedIndexRateSource\" [istoggle]=\"'true'\" class=\"cust-widget\" [Disabled]=\"entity.itemHierAdvanceEntity.disableControls\" required></autocompletelist>\r\n                                <label class=\"control-label\" for=\"SourceCode\">Index Rate Source <span class=\"k-required\">*</span></label>\r\n                                <i class=\"bar\"></i>\r\n                            </div>\r\n                        </div>\r\n                    </div>\r\n                    <div class=\"col-xs-12 col-sm-6 col-md-3 \">\r\n                        <div class=\"row coupling\">\r\n                            <div class=\"col-xs-6\">\r\n                                <div class=\"form-group\">\r\n                                    <div class=\"mask-text\">\r\n                                        <autocompletelist name=\"marginOperator1\" [(AutodataSource)]=\"autoDataSource.operatorList\" (onValueChange)=\"onOperator1Change($event)\" [(selectedValue)]=\"entity.itemHierAdvanceEntity.marginOperator1\" [istoggle]=\"'true'\" class=\"cust-widget\" [Disabled]=\"entity.itemHierAdvanceEntity.disableControls\" required></autocompletelist>\r\n                                        <label class=\"control-label\" for=\"SourceCode\">Margin  <span class=\"k-required\">*</span></label>\r\n                                        <i class=\"bar\"></i>\r\n                                    </div>\r\n                                </div>\r\n                            </div>\r\n                            <div class=\"col-xs-6\">\r\n                                <div class=\"form-group\">\r\n                                    <div class=\"mask-text cust-widget cust-text-focus\">\r\n                                        <kendo-numerictextbox name=\"marginRate1\" [value]=\"entity.itemHierAdvanceEntity.marginRate1\" [min]=\"0.0001\" [max]=\"999.9999\" [format]=\"'n2'\" [autoCorrect]=\"true\" required [(ngModel)]=\"entity.itemHierAdvanceEntity.marginRate1\" [disabled]=\"entity.itemHierAdvanceEntity.disableControls\">\r\n                                        </kendo-numerictextbox>\r\n                                        <i class=\"bar\"></i>\r\n                                    </div>\r\n                                </div>\r\n                            </div>\r\n                        </div>\r\n                    </div>\r\n                    <div class=\"col-xs-12 col-sm-6 col-md-3 \">\r\n                        <div class=\"row coupling\">\r\n                            <div class=\"col-xs-6\">\r\n                                <div class=\"form-group\">\r\n                                    <div class=\"mask-text\">\r\n                                        <autocompletelist [(AutodataSource)]=\"autoDataSource.operatorList\" (onValueChange)=\"onOperator2Change($event)\" [(selectedValue)]=\"entity.itemHierAdvanceEntity.marginOperator2\" [istoggle]=\"'true'\" class=\"cust-widget\" [Disabled]=\"entity.itemHierAdvanceEntity.disableControls\"></autocompletelist>\r\n                                        <label class=\"control-label\" for=\"SourceCode\">Margin </label>\r\n                                        <i class=\"bar\"></i>\r\n                                    </div>\r\n                                </div>\r\n                            </div>\r\n                            <div class=\"col-xs-6\">\r\n                                <div class=\"form-group\">\r\n                                    <div class=\"mask-text cust-widget cust-text-focus\">\r\n                                        <kendo-numerictextbox name=\"marginRate2\" [value]=\"entity.itemHierAdvanceEntity.marginRate2\" [min]=\"0.0001\" [max]=\"999.9999\" [format]=\"'n2'\" [autoCorrect]=\"true\" required [(ngModel)]=\"entity.itemHierAdvanceEntity.marginRate2\" [disabled]=\"entity.itemHierAdvanceEntity.disableControls\">\r\n                                        </kendo-numerictextbox>\r\n                                        <i class=\"bar\"></i>\r\n                                    </div>\r\n                                </div>\r\n                            </div>\r\n                        </div>\r\n                    </div>\r\n                </div>\r\n            </ng-container>\r\n        </ng-container>\r\n    </div>\r\n</div>\r\n<div class=\"kendo-panel-footer text-right\" *ngIf=\"mode== 'Delete'\">\r\n    <deletecancelbuttonpanel (onOkClick)=\"onClickDelete()\" (onCancelClick)=\"closeChild()\"></deletecancelbuttonpanel>\r\n</div>\r\n<div class=\"kendo-panel-footer\" *ngIf=\"mode== 'Add' || mode== 'Edit'\">\r\n    <div class=\"inline-control text-right\">\r\n        <div class=\"inline-group\">\r\n            <button (click)=\"onClickForgiveInterest()\" kendoButton [primary]=\"true\" class=\"k-button\" [disabled]=\"!(entity.itemHierAdvanceEntity.eventCode != 'FORGIVEADVINT' && entity.itemHierAdvanceEntity.hideButton != 'y' && mode=='Edit')\">Forgive Interest</button>\r\n        </div>\r\n        <div class=\"inline-group\">\r\n            <savecancelbuttonpanel [disableSaveButton]=\"checkFormValid()\" (onSaveClick)=\"onClickSave()\" (onCancelClick)=\"closeChild()\"></savecancelbuttonpanel>\r\n        </div>\r\n    </div>\r\n</div>\r\n<kendo-dialog title=\"Select Item\" *ngIf=\"flyOffMode =='company' || flyOffMode =='stmtItem'\" (close)=\"closeSearch()\" class=\"cust-kendo-dialog edit-dialog lg-dialog\" [ngDraggable]=\"draggable\" [handle]=\"myHandle\">\r\n    <div class=\"dlg-draggable \" #myHandle>\r\n    </div>\r\n    <glitemcodesearch [GLIndicator]=\"'0'\" *ngIf=\"flyOffMode =='stmtItem'\" [statementId]=\"entity.statementId\" [GLSearchModuleType]=\"'2'\" (onselGLItemRow)=\"onClickFlyoff($event)\" (ondblClickGLItemRow)=\"ondblClickflyoff($event)\"></glitemcodesearch>\r\n    <stakeholdersearch *ngIf=\"flyOffMode =='company'\" (ondblClickStakeholderRow)=\"ondblClickflyoff($event)\" (onselStakeholderRow)=\"onClickFlyoff($event)\" [ScreenId]=\"'2'\" [RoleCode]=\"'COMPANY'\" [Caller]=\"'A'\"></stakeholdersearch>\r\n    <div class=\"cust-kendo-dialog-buttons\">\r\n        <div class=\"text-right\">\r\n            <button class=\"k-button k-primary\" (click)=\"onClickFlyoffOk()\">OK</button>\r\n            <button class=\"k-button\" (click)=\"closeSearch()\">Cancel</button>\r\n        </div>\r\n    </div>\r\n</kendo-dialog>\r\n<kendo-dialog title=\"Item Deletion - Dependency List\" *ngIf=\"showDependency\" (close)=\"onClickClose()\" class=\"cust-kendo-dialog edit-dialog lg-dialog\" [ngDraggable]=\"draggable\" [handle]=\"myHandle\">\r\n    <div class=\"dlg-draggable \" #myHandle>\r\n    </div>\r\n    <setupstmtItemHier-deletiondependency [itemCode]=\"itemCode\" [stmtItemCode]=\"entity.itemHierAdvanceEntity.stmtItemCode\" [header]=\"header\" [statementId]=\"entity.statementId\" (onclickClose)=\"onClickClose($event)\"></setupstmtItemHier-deletiondependency>\r\n</kendo-dialog>\r\n<loader *ngIf=\"isLoading\"></loader>\r\n";

/***/ }),

/***/ 2143:
/***/ (function(module, exports) {

module.exports = "<div class=\"cust-kendo-content\" *ngIf=\"!customGridData\">\r\n    <div class=\"row\">\r\n        <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n            <div class=\"form-group\">\r\n                <div class=\"mask-text\">\r\n                    <input type=\"text\" name=\"itemtxt\" [(ngModel)]=\"entity.itemCode\" class=\"input-text\" inputfocus required/>\r\n                    <label class=\"control-label\" for=\"itemtxt\">Item Code Contains <span class=\"k-required\"> * </span></label>\r\n                    <i class=\"bar\"></i>\r\n                </div>\r\n            </div>\r\n        </div>\r\n        <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n            <div class=\"form-group\">\r\n                <div class=\"mask-text\">\r\n                    <input type=\"text\" name=\"descriptiontxt\" [(ngModel)]=\"entity.itemDescription\" class=\"input-text\" inputfocus required />\r\n                    <label class=\"control-label\" for=\"descriptiontxt\">Item Description Contains <span class=\"k-required\"> * </span></label>\r\n                    <i class=\"bar\"></i>\r\n                </div>\r\n            </div>\r\n        </div>\r\n        <div class=\"col-xs-12 col-sm-6 col-md-6\">\r\n            <div class=\"text-right sr-notfor-ns\">\r\n                <searchresetbuttonpanel [AllowSearch]=\"!entity.itemDescription && !entity.itemCode\" (onSearchClick)=\"onClickSearch()\" (onResetClick)=\"onClickReset()\"></searchresetbuttonpanel>\r\n            </div>\r\n        </div>\r\n    </div>\r\n    <div class=\"row\">\r\n        <div class=\"col-xs-12\">\r\n            <gridview *ngIf=\"gridData\" [data]=\"gridData\" [config]=\"config\" [columns]=\"gridModel\" [state]=\"state\" (onSelectrow)=\"onSelectGridRow($event)\" (ondblClickrow)=\"onDoubleClickGridRow($event)\" (resetFilter)=\"resetFilter()\" (dataStateChange)=\"dataStateChange($event)\" [(highlightedRow)]=\"highlightedRows\"></gridview>\r\n        </div>\r\n    </div>\r\n</div>\r\n<div class=\"cust-kendo-content\" *ngIf=\"customGridData\">\r\n    <div class=\"row\">\r\n        <div class=\"col-xs-12 col-sm-12 col-md-12\">\r\n            <strong class=\"vp-title\">In copying items selected, the following must also be copied::</strong>\r\n        </div>\r\n    </div>\r\n    <div class=\"row\">\r\n        <div class=\"col-xs-12\">\r\n            <gridview *ngIf=\"customGridData\" [data]=\"customGridData\" [config]=\"customGridConfig\" [columns]=\"customGridModel\" [state]=\"customGridState\" (resetFilter)=\"resetFilterCustom()\" (ondblClickrow)=\"onClickSave()\" (dataStateChange)=\"dataStateChangeCustom($event)\" [(highlightedRow)]=\"highlightedRowsCustom\"></gridview>\r\n        </div>\r\n    </div>\r\n</div>\r\n<div class=\"cust-kendo-dialog-buttons\" *ngIf=\"gridData\">\r\n    <div class=\"inline-control text-right\">\r\n        <div class=\"inline-group\" *ngIf=\"customGridData\">\r\n            <button class=\"k-button k-primary p-cancel\" type=\"button\" (click)=\"onBackClicked()\">Back</button>\r\n        </div>\r\n        <div class=\"inline-group\">\r\n            <savecancelbuttonpanel [disableSaveButton]=\"!entity.selectedItemCode\" (onSaveClick)=\"onClickSave()\" (onCancelClick)=\"closeChild()\"></savecancelbuttonpanel>\r\n        </div>\r\n    </div>\r\n</div>\r\n<loader *ngIf=\"isLoading\"></loader>\r\n";

/***/ }),

/***/ 2144:
/***/ (function(module, exports) {

module.exports = "<div class=\"kendo-panel-body view-panel\" [style.height.px]=\"kpScrollHeight\">\r\n    <div class=\"fix-panel\" *ngIf=\"mode== 'View'  || mode== 'Delete'\">\r\n        <div class=\"Payee Detail\">\r\n            <h5 class=\"h5\"> <span> Items Detail </span></h5>\r\n            <div class=\"row\">\r\n                <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                    <div class=\"form-group\">\r\n                        <strong class=\"vp-title\"> Item Code:</strong>\r\n                        <p class=\"vp-value\">{{entity.itemHierarchyCalcFeeEntity.statementItemCode}}</p>\r\n                    </div>\r\n                </div>\r\n                <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                    <div class=\"form-group\">\r\n                        <strong class=\"vp-title\">Description:</strong>\r\n                        <p class=\"vp-value\">{{entity.itemHierarchyCalcFeeEntity.statementItemDescription}}</p>\r\n                    </div>\r\n                </div>\r\n                <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                    <div class=\"form-group\">\r\n                        <strong class=\"vp-title\">Effective Date:</strong>\r\n                        <p class=\"vp-value\">{{entity.itemHierarchyCalcFeeEntity.effectiveDateFormatted}}</p>\r\n                    </div>\r\n                </div>\r\n                <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                    <div class=\"form-group\">\r\n                        <strong class=\"vp-title\">Expiration Date:</strong>\r\n                        <p class=\"vp-value\">{{entity.itemHierarchyCalcFeeEntity.expirationDateFormatted}}</p>\r\n                    </div>\r\n                </div>\r\n            </div>\r\n            <div class=\"row\">\r\n                <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                    <div class=\"form-group\">\r\n                        <strong class=\"vp-title\">Unit of Measurement:</strong>\r\n                        <p class=\"vp-value\">{{entity.itemHierarchyCalcFeeEntity.dbLocationDesc}}</p>\r\n                    </div>\r\n                </div>\r\n            </div>\r\n            <h5 class=\"h5\"> <span> Items Options </span></h5>\r\n            <div class=\"row\">\r\n                <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                    <div class=\"form-group\">\r\n                        <label class=\"control control-checkbox\">\r\n                            Exclude from Calculate\r\n                            <input type=\"checkbox\" disabled name=\"excludefromcalcIndicator\" [checked]=\"entity.itemHierarchyCalcFeeEntity.excludefromcalcIndicator\" [(ngModel)]=\"entity.itemHierarchyCalcFeeEntity.excludefromcalcIndicator\">\r\n                            <div class=\"control-indicator\"></div>\r\n                        </label>\r\n                    </div>\r\n                </div>\r\n                <div class=\"col-xs-6 col-sm-3\">\r\n                    <div class=\"form-group control-inline-row\">\r\n                        <label class=\"control control-radio\">\r\n                            Totals\r\n                            <input type=\"radio\" name=\"totalonlyIndicator\" [(ngModel)]=\"entity.itemHierarchyCalcFeeEntity.totalonlyIndicator\" [disabled]=\"true\" [value]=\"true\" />\r\n                            <div class=\"control-indicator\"></div>\r\n                        </label>\r\n                        <label class=\"control control-radio\">\r\n                            Detail\r\n                            <input type=\"radio\" name=\"totalonlyIndicator\" [(ngModel)]=\"entity.itemHierarchyCalcFeeEntity.totalonlyIndicator\" [disabled]=\"true\" [value]=\"false\" />\r\n                            <div class=\"control-indicator\"></div>\r\n                        </label>\r\n                    </div>\r\n                </div>\r\n                <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                    <div class=\"form-group\">\r\n                        <label class=\"control control-checkbox\">\r\n                            Wizard Item\r\n                            <input type=\"checkbox\" disabled name=\"wizardIndicator\" [checked]=\"entity.itemHierarchyCalcFeeEntity.wizardIndicator\" [(ngModel)]=\"entity.itemHierarchyCalcFeeEntity.wizardIndicator\">\r\n                            <div class=\"control-indicator\"></div>\r\n                        </label>\r\n                    </div>\r\n                </div>\r\n                <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                    <div class=\"form-group\">\r\n                        <strong class=\"vp-title\">Report in Schedule A column :</strong>\r\n                        <p class=\"vp-value\">{{entity.itemHierarchyCalcFeeEntity.scheduleDesc}}</p>\r\n                    </div>\r\n                </div>\r\n            </div>\r\n        </div>\r\n    </div>\r\n    <div class=\"ad-ed-panel\" *ngIf=\"mode== 'Add' || mode== 'Edit'\">\r\n        <h5 class=\"h5\"> <span> Items Detail </span></h5>\r\n        <div class=\"row\">\r\n            <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                <div class=\"form-group\">\r\n                    <div class=\"mask-text\">\r\n                        <input name=\"itemCode\" type=\"text\" #itemCode=\"ngModel\" [(ngModel)]=\"entity.itemHierarchyCalcFeeEntity.statementItemCode\" maxlength=\"20\" [disabled]=\"mode=='Edit'\" inputfocus required />\r\n                        <label class=\"control-label\">Item Code <span class=\"k-required\">*</span></label>\r\n                        <i class=\"bar\"></i>\r\n                    </div>\r\n                </div>\r\n            </div>\r\n            <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                <div class=\"form-group\">\r\n                    <div class=\"mask-text\">\r\n                        <input name=\"itemCode\" type=\"text\" #itemCode=\"ngModel\" [(ngModel)]=\"entity.itemHierarchyCalcFeeEntity.statementItemDescription\" maxlength=\"40\" inputfocus required />\r\n                        <label class=\"control-label\">Description <span class=\"k-required\">*</span></label>\r\n                        <i class=\"bar\"></i>\r\n                    </div>\r\n                </div>\r\n            </div>\r\n            <div class=\"col-xs-12 col-md-3\">\r\n                <div class=\"form-group\">\r\n                    <div class=\"mask-text cust-text-focus\">\r\n                        <datepicker id=\"EffectiveDate\" [(datepickerValue)]=\"entity.itemHierarchyCalcFeeEntity.effectiveDate\" (onChange)=\"onChangeEffectiveDate($event)\" (onClear)=\"onClearEffectiveDate($event)\" [(ngModel)]=\"entity.itemHierarchyCalcFeeEntity.effectiveDateFormatted\" ngDefaultControl name=\"EffectiveDate\" class=\"cust-widget\" [isDisabled]=\"mode=='Edit'\" required></datepicker>\r\n                        <label class=\"control-label\">Effective Date <span class=\"k-required\">*</span></label>\r\n                        <i class=\"bar\"></i>\r\n                    </div>\r\n                </div>\r\n            </div>\r\n            <div class=\"col-xs-12 col-md-3\">\r\n                <div class=\"form-group\">\r\n                    <div class=\"mask-text cust-text-focus\">\r\n                        <datepicker id=\"ExpirationDate\" [(datepickerValue)]=\"entity.itemHierarchyCalcFeeEntity.expirationDate\" (onChange)=\"onChangeExpirationDate($event)\" (onClear)=\"onClearExpirationDate($event)\" [(ngModel)]=\"entity.itemHierarchyCalcFeeEntity.expirationDateFormatted\" ngDefaultControl name=\"ExpirationDate\" class=\"cust-widget\"></datepicker>\r\n                        <label class=\"control-label\">Expiration Date  </label>\r\n                        <i class=\"bar\"></i>\r\n                    </div>\r\n                </div>\r\n            </div>\r\n        </div>\r\n        <div class=\"row\">\r\n            <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                <div class=\"form-group\">\r\n                    <div class=\"mask-text\">\r\n                        <autocompletelist [(AutodataSource)]=\"autoDataSource.unitofMeasurementList\" [(selectedValue)]=\"entity.itemHierarchyCalcFeeEntity.dbLocationDesc\" (onValueChange)=\"onUnitofMeasurementChange($event)\" [istoggle]=\"'true'\" [AutoReset]=\"'true'\" class=\"cust-widget\"></autocompletelist>\r\n                        <label class=\"control-label\">Unit Of Measurement </label>\r\n                        <i class=\"bar\"></i>\r\n                    </div>\r\n                </div>\r\n            </div>\r\n        </div>\r\n        <h5 class=\"h5\"> <span> Items Options </span></h5>\r\n        <div class=\"row\">\r\n            <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                <div class=\"form-group\">\r\n                    <label class=\"control pad0\">\r\n                        Exclude from Calculate :\r\n                    </label>\r\n                    <label class=\"control control-checkbox\">\r\n                        Yes\r\n                        <input type=\"checkbox\" name=\"excludefromcalcIndicator\" [checked]=\"entity.itemHierarchyCalcFeeEntity.excludefromcalcIndicator\" [(ngModel)]=\"entity.itemHierarchyCalcFeeEntity.excludefromcalcIndicator\">\r\n                        <div class=\"control-indicator\"></div>\r\n                    </label>\r\n                </div>\r\n            </div>\r\n            <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                <div class=\"form-group control-inline-row\">\r\n                    <label class=\"control control-radio radio-inline\">\r\n                        Total\r\n                        <input type=\"radio\" name=\"totalonlyIndicator\" [(ngModel)]=\"entity.itemHierarchyCalcFeeEntity.totalonlyIndicator\" [disabled]=\"true\" [value]=\"true\">\r\n                        <div class=\"control-indicator\"></div>\r\n                    </label>\r\n                    <label class=\"control control-radio radio-inline\">\r\n                        Details\r\n                        <input type=\"radio\" name=\"totalonlyIndicator\" [(ngModel)]=\"entity.itemHierarchyCalcFeeEntity.totalonlyIndicator\" [disabled]=\"true\" [value]=\"false\">\r\n                        <div class=\"control-indicator\"></div>\r\n                    </label>\r\n                </div>\r\n            </div>\r\n            <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                <div class=\"form-group\">\r\n                    <label class=\"control control-checkbox\">\r\n                        Wizard Item\r\n                        <input type=\"checkbox\" name=\"wizardIndicator\" [checked]=\"entity.itemHierarchyCalcFeeEntity.wizardIndicator\" [(ngModel)]=\"entity.itemHierarchyCalcFeeEntity.wizardIndicator\">\r\n                        <div class=\"control-indicator\"></div>\r\n                    </label>\r\n                </div>\r\n            </div>\r\n            <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                <div class=\"form-group\">\r\n                    <div class=\"mask-text\">\r\n                        <autocompletelist [(AutodataSource)]=\"autoDataSource.scheduleAList\" [(selectedValue)]=\"entity.itemHierarchyCalcFeeEntity.scheduleDesc\" (onValueChange)=\"onScheduleAChange($event)\" [istoggle]=\"'true'\" [AutoReset]=\"'true'\" class=\"cust-widget\"></autocompletelist>\r\n                        <label class=\"control-label\">Report in Schedule A column </label>\r\n                        <i class=\"bar\"></i>\r\n                    </div>\r\n                </div>\r\n            </div>\r\n        </div>\r\n    </div>\r\n</div>\r\n<div class=\"kendo-panel-footer\" *ngIf=\"mode == 'Delete'\">\r\n    <div class=\"text-right\">\r\n        <deletecancelbuttonpanel (onOkClick)=\"onClickDelete()\" (onCancelClick)=\"closeChild()\"></deletecancelbuttonpanel>\r\n    </div>\r\n</div>\r\n<div class=\"kendo-panel-footer\" *ngIf=\"mode== 'Add' || mode== 'Edit'\">\r\n    <savecancelbuttonpanel [disableSaveButton]=\"!entity.itemHierarchyCalcFeeEntity.statementItemCode ||  !entity.itemHierarchyCalcFeeEntity.statementItemDescription || !entity.itemHierarchyCalcFeeEntity.effectiveDateFormatted || !entity.itemHierarchyCalcFeeEntity.dbLocationDesc||disableSaveButton \" (onSaveClick)=\"onClickSave()\" (onCancelClick)=\"closeChild()\"></savecancelbuttonpanel>\r\n</div>\r\n<kendo-dialog title=\"Item Deletion - Dependency List\" *ngIf=\"showDependency\" (close)=\"onClickClose()\" class=\"cust-kendo-dialog edit-dialog lg-dialog\" [ngDraggable]=\"draggable\" [handle]=\"myHandle\">\r\n    <div class=\"dlg-draggable \" #myHandle>\r\n    </div>\r\n    <setupstmtItemHier-deletiondependency [itemCode]=\"itemCode\" [stmtItemCode]=\"entity.itemHierarchyCalcFeeEntity.statementItemCode\" [header]=\"header\" [statementId]=\"entity.statementId\" (onclickClose)=\"onClickClose($event)\"></setupstmtItemHier-deletiondependency>\r\n</kendo-dialog>\r\n<loader *ngIf=\"isLoading\"></loader>\r\n";

/***/ }),

/***/ 2145:
/***/ (function(module, exports) {

module.exports = "<div class=\"kendo-panel-body view-panel\" [style.height.px]=\"kpScrollHeight\">\r\n    <div class=\"fix-panel\" *ngIf=\"mode== 'View'  || mode== 'Delete'\">\r\n        <h5 class=\"h5\"> <span>Item Detail</span></h5>\r\n        <div class=\"row\">\r\n            <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                <div class=\"form-group\">\r\n                    <strong class=\"vp-title\">Item Code:</strong>\r\n                    <p class=\"vp-value\">{{entity.itemHierCalculateProductCostInterestEntity.itemCode}}</p>\r\n                </div>\r\n            </div>\r\n            <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                <div class=\"form-group\">\r\n                    <strong class=\"vp-title\">Category:</strong>\r\n                    <p class=\"vp-value\">{{entity.itemHierCalculateProductCostInterestEntity.selectedCategoryData}}</p>\r\n                </div>\r\n            </div>\r\n            <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                <div class=\"form-group\">\r\n                    <strong class=\"vp-title\">Description:</strong>\r\n                    <p class=\"vp-value\">{{entity.itemHierCalculateProductCostInterestEntity.stmtItemDescription}}</p>\r\n                </div>\r\n            </div>\r\n            <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                <div class=\"form-group\">\r\n                    <strong class=\"vp-title\">Int. Start Date:</strong>\r\n                    <p class=\"vp-value\">{{entity.itemHierCalculateProductCostInterestEntity.intStartDateFormatted}}</p>\r\n                </div>\r\n            </div>\r\n        </div>\r\n        <div class=\"row\">\r\n            <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                <div class=\"form-group\">\r\n                    <strong class=\"vp-title\">Effective From: </strong>\r\n                    <p class=\"vp-value\">{{entity.itemHierCalculateProductCostInterestEntity.effectiveDateFormatted}}</p>\r\n                </div>\r\n            </div>\r\n            <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                <div class=\"form-group\">\r\n                    <strong class=\"vp-title\">Effective To :</strong>\r\n                    <p class=\"vp-value\">{{entity.itemHierCalculateProductCostInterestEntity.expirationDateFormatted}}</p>\r\n                </div>\r\n            </div>\r\n        </div>\r\n        <h5 class=\"h5\"> <span>Item Options</span></h5>\r\n        <div class=\"row\">\r\n            <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                <div class=\"form-group\">\r\n                    <label class=\"control pad0\">\r\n                        Exclude from Calculate :\r\n                    </label>\r\n                    <label class=\"control control-checkbox checkbox-inline\">\r\n                        Yes\r\n                        <input type=\"checkbox\" name=\"excludefromcalculatecheckbox\" [checked]=\"entity.itemHierCalculateProductCostInterestEntity.excludeFromCalcIndicator\" [(ngModel)]=\"entity.itemHierCalculateProductCostInterestEntity.excludeFromCalcIndicator\" [disabled]=\"true\">\r\n                        <div class=\"control-indicator\"></div>\r\n                    </label>\r\n                </div>\r\n            </div>\r\n            <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                <div class=\"form-group control-inline-row\">\r\n                    <label class=\"control radio-inline pad0\"> Results: </label>\r\n                    <label class=\"control control-radio radio-inline\">\r\n                        Totals\r\n                        <input type=\"radio\" name=\"resultsradio\" [(ngModel)]=\"entity.itemHierCalculateProductCostInterestEntity.totalOnlyIndicator\" [value]=\"true\" [disabled]=\"true\" />\r\n                        <div class=\"control-indicator\"></div>\r\n                    </label>\r\n                    <label class=\"control control-radio radio-inline\">\r\n                        Detail\r\n                        <input type=\"radio\" name=\"resultsradio\" [(ngModel)]=\"entity.itemHierCalculateProductCostInterestEntity.totalOnlyIndicator\" [value]=\"false\" [disabled]=\"true\" />\r\n                        <div class=\"control-indicator\"></div>\r\n                    </label>\r\n                </div>\r\n            </div>\r\n            <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                <div class=\"form-group\">\r\n                    <label class=\"control pad0\"> Wizard Item: </label>\r\n                    <label class=\"control control-checkbox checkbox-inline\">\r\n                        Yes\r\n                        <input type=\"checkbox\" name=\"wizarditemcheckbox\" [checked]=\"false\" [disabled]=\"true\">\r\n                        <div class=\"control-indicator\"></div>\r\n                    </label>\r\n                </div>\r\n            </div>\r\n        </div>\r\n        <h5 class=\"h5\"> <span> Select Interest Calculation </span></h5>\r\n        <div class=\"row\">\r\n            <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                <div class=\"form-group control-inline-row\">\r\n                    <label class=\"control radio-inline pad0\"> Formula: </label>\r\n                    <label class=\"control control-radio radio-inline\">\r\n                        Mid\r\n                        <input type=\"radio\" name=\"MidEnd\" [value]=\"true\" [(ngModel)]=\"entity.itemHierCalculateProductCostInterestEntity.interestFormulaMidIndicator\" [disabled]=\"true\" />\r\n                        <div class=\"control-indicator\"></div>\r\n                    </label>\r\n                    <label class=\"control control-radio radio-inline\">\r\n                        End\r\n                        <input type=\"radio\" name=\"MidEnd\" [value]=\"false\" [(ngModel)]=\"entity.itemHierCalculateProductCostInterestEntity.interestFormulaMidIndicator\" [disabled]=\"true\" />\r\n                        <div class=\"control-indicator\"></div>\r\n                    </label>\r\n                </div>\r\n            </div>\r\n            <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                <div class=\"form-group control-inline-row\">\r\n                    <label class=\"control radio-inline pad0\">\r\n                        Days:\r\n                    </label>\r\n                    <label class=\"control control-radio radio-inline\">\r\n                        360\r\n                        <input type=\"radio\" name=\"DaysInd\" [value]=\"true\" [(ngModel)]=\"entity.itemHierCalculateProductCostInterestEntity.daysInYear360Indicator\" [disabled]=\"true\" />\r\n                        <div class=\"control-indicator\"></div>\r\n                    </label>\r\n                    <label class=\"control control-radio radio-inline \">\r\n                        365\r\n                        <input type=\"radio\" name=\"DaysInd\" [value]=\"false\" [(ngModel)]=\"entity.itemHierCalculateProductCostInterestEntity.daysInYear360Indicator\" [disabled]=\"true\" />\r\n                        <div class=\"control-indicator\"></div>\r\n                    </label>\r\n                </div>\r\n            </div>\r\n        </div>\r\n        <h5 class=\"h5\"> <span> Identify Report Parameters</span></h5>\r\n        <div class=\"row\">\r\n            <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                <div class=\"form-group\">\r\n                    <strong class=\"vp-title\">Report Format:</strong>\r\n                    <p class=\"vp-value\">{{entity.itemHierCalculateProductCostInterestEntity.selectedReportFormat}}</p>\r\n                </div>\r\n            </div>\r\n        </div>\r\n        <h5 class=\"h5\"> <span> Select Index </span></h5>\r\n        <div class=\"row\">\r\n            <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                <div class=\"form-group\">\r\n                    <strong class=\"vp-title\">Index: </strong>\r\n                    <p class=\"vp-value\">{{entity.itemHierCalculateProductCostInterestEntity.selectedIndexData}}</p>\r\n                </div>\r\n            </div>\r\n            <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                <div class=\"form-group\">\r\n                    <strong class=\"vp-title\">Frequency:</strong>\r\n                    <p class=\"vp-value\">{{entity.itemHierCalculateProductCostInterestEntity.selectedFrequencyData}}</p>\r\n                </div>\r\n            </div>\r\n            <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                <div class=\"form-group\">\r\n                    <strong class=\"vp-title\">Source:</strong>\r\n                    <p class=\"vp-value\">{{entity.itemHierCalculateProductCostInterestEntity.selectedSourceData}}</p>\r\n                </div>\r\n            </div>\r\n            <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                <div class=\"form-group\">\r\n                    <strong class=\"vp-title\">Flat Rate:</strong>\r\n                    <p class=\"vp-value\">{{entity.itemHierCalculateProductCostInterestEntity.flatRate}}</p>\r\n                </div>\r\n            </div>\r\n        </div>\r\n        <h5 class=\"h5\"> <span> Margin / Variable Maximum Rate </span></h5>\r\n        <div class=\"row\">\r\n            <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                <div class=\"form-group\">\r\n                    <strong class=\"vp-title\">Operator 1: </strong>\r\n                    <p class=\"vp-value\">{{entity.itemHierCalculateProductCostInterestEntity.marginOperator1}}</p>\r\n                </div>\r\n            </div>\r\n            <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                <div class=\"form-group\">\r\n                    <strong class=\"vp-title\">Rate 1:</strong>\r\n                    <p class=\"vp-value\">{{entity.itemHierCalculateProductCostInterestEntity.marginRate1}}</p>\r\n                </div>\r\n            </div>\r\n            <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                <div class=\"form-group\">\r\n                    <strong class=\"vp-title\">Operator 2:</strong>\r\n                    <p class=\"vp-value\">{{entity.itemHierCalculateProductCostInterestEntity.marginOperator2}}</p>\r\n                </div>\r\n            </div>\r\n            <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                <div class=\"form-group\">\r\n                    <strong class=\"vp-title\">Rate 2:</strong>\r\n                    <p class=\"vp-value\">{{entity.itemHierCalculateProductCostInterestEntity.marginRate2}}</p>\r\n                </div>\r\n            </div>\r\n        </div>\r\n        <div class=\"row\">\r\n            <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                <div class=\"form-group\">\r\n                    <strong class=\"vp-title\">Min Rate:</strong>\r\n                    <p class=\"vp-value\">{{entity.itemHierCalculateProductCostInterestEntity.minimumRate}}</p>\r\n                </div>\r\n            </div>\r\n            <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                <div class=\"form-group\">\r\n                    <strong class=\"vp-title\">Max Rate: </strong>\r\n                    <p class=\"vp-value\">{{entity.itemHierCalculateProductCostInterestEntity.maximumRate}}</p>\r\n                </div>\r\n            </div>\r\n            <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                <div class=\"form-group\">\r\n                    <strong class=\"vp-title\">Max Operator 1: </strong>\r\n                    <p class=\"vp-value\">{{entity.itemHierCalculateProductCostInterestEntity.maxoperator1}}</p>\r\n                </div>\r\n            </div>\r\n            <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                <div class=\"form-group\">\r\n                    <strong class=\"vp-title\">Max Rate 1: </strong>\r\n                    <p class=\"vp-value\">{{entity.itemHierCalculateProductCostInterestEntity.maxRate1}}</p>\r\n                </div>\r\n            </div>\r\n        </div>\r\n        <div class=\"row\">\r\n            <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                <div class=\"form-group\">\r\n                    <strong class=\"vp-title\">Max Operator 2: </strong>\r\n                    <p class=\"vp-value\">{{entity.itemHierCalculateProductCostInterestEntity.maxoperator2}}</p>\r\n                </div>\r\n            </div>\r\n            <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                <div class=\"form-group\">\r\n                    <strong class=\"vp-title\">Max Rate 2: </strong>\r\n                    <p class=\"vp-value\">{{entity.itemHierCalculateProductCostInterestEntity.maxRate2}}</p>\r\n                </div>\r\n            </div>\r\n        </div>\r\n        <h5 class=\"h5\"> <span>Identify Interest Variables</span></h5>\r\n        <div class=\"row cameo-tbl-header\">\r\n            <div class=\"visible-lg-inline visible-md-inline\">\r\n                <div class=\"col-md-3 col-md-offset-3\">\r\n                    <div class=\"iip-wrapper\" [style.text-align]=\"'left'\">\r\n                        <span data-tooltip-top=\"Incl. in Principal\">\r\n                            <i class=\"k-icon k-i-information text-info\"> </i>\r\n                        </span>\r\n                    </div>\r\n                    <strong class=\"vp-title float-none\">Principal Options </strong>\r\n                </div>\r\n                <div class=\"col-md-3\">\r\n                    <div class=\"iip-wrapper\" [style.text-align]=\"'left'\">\r\n                        <span data-tooltip-top=\"Incl. in Principal\">\r\n                            <i class=\"k-icon k-i-information text-info\"> </i>\r\n                        </span>\r\n                    </div>\r\n                    <strong class=\"vp-title float-none\">Administrative Fees  </strong>\r\n                </div>\r\n                <div class=\"col-md-3\">\r\n                    <div class=\"row\">\r\n                        <div class=\"col-xs-10\">\r\n                            <strong class=\"vp-title\">Administrative Rates </strong>\r\n                        </div>\r\n                    </div>\r\n                </div>\r\n            </div>\r\n        </div>\r\n        <div class=\"row\">\r\n            <div class=\"col-xs-12 col-md-3\">\r\n                <div class=\"form-group\">\r\n                    <label class=\"control pad0\">Direct Cost:</label>\r\n                </div>\r\n            </div>\r\n            <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                <div class=\"form-group\">\r\n                    <div class=\"ck-ctrl pull-left\">\r\n                        <label class=\"control control-checkbox\">\r\n                            <input type=\"checkbox\" name=\"DirectCost1\" [checked]=\"entity.itemHierCalculateProductCostInterestEntity.includeDirectCostIndicator\" [(ngModel)]=\"entity.itemHierCalculateProductCostInterestEntity.includeDirectCostIndicator\" [disabled]=\"true\">\r\n                            <div class=\"control-indicator\"></div>\r\n                        </label>\r\n                    </div>\r\n                    <div class=\"main-ctrl\">\r\n                        <div class=\"form-group\">\r\n                            <p class=\"vp-value\">{{entity.itemHierCalculateProductCostInterestEntity.directCost}}</p>\r\n                        </div>\r\n                    </div>\r\n                </div>\r\n            </div>\r\n            <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                <div class=\"form-group\">\r\n                    <div class=\"ck-ctrl pull-left\">\r\n                        <label class=\"control control-checkbox\">\r\n                            <input type=\"checkbox\" name=\"DirectCost2\" [checked]=\"entity.itemHierCalculateProductCostInterestEntity.includeDirectCostFeeIndicator\" [(ngModel)]=\"entity.itemHierCalculateProductCostInterestEntity.includeDirectCostFeeIndicator\" [disabled]=\"true\">\r\n                            <div class=\"control-indicator\"></div>\r\n                        </label>\r\n                    </div>\r\n                    <div class=\"main-ctrl\">\r\n                        <div class=\"form-group\">\r\n                            <p class=\"vp-value\">{{entity.itemHierCalculateProductCostInterestEntity.directCostAdministrativeFee}}</p>\r\n                        </div>\r\n                    </div>\r\n                </div>\r\n            </div>\r\n            <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                <div class=\"form-group\">\r\n                    <p class=\"vp-value\">{{entity.itemHierCalculateProductCostInterestEntity.directCostAdministrativeRate}}</p>\r\n                </div>\r\n            </div>\r\n        </div>\r\n        <div class=\"row\">\r\n            <div class=\"col-xs-12 col-md-3\">\r\n                <div class=\"form-group\">\r\n                    <label class=\"control\" *ngIf=\"entity.itemHierCalculateProductCostInterestEntity.tvIndOfBoolType== true\">1st Run License:</label>\r\n                    <label class=\"control\" *ngIf=\"entity.itemHierCalculateProductCostInterestEntity.tvIndOfBoolType== false\">Gross Participations:</label>\r\n                </div>\r\n            </div>\r\n            <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                <div class=\"form-group\">\r\n                    <div class=\"ck-ctrl pull-left\">\r\n                        <label class=\"control control-checkbox\">\r\n                            <input type=\"checkbox\" name=\"GrossCost1\" [checked]=\"entity.itemHierCalculateProductCostInterestEntity.includeGrossPartIndicator\" [(ngModel)]=\"entity.itemHierCalculateProductCostInterestEntity.includeGrossPartIndicator\" [disabled]=\"true\">\r\n                            <div class=\"control-indicator\"></div>\r\n                        </label>\r\n                    </div>\r\n                    <div class=\"main-ctrl\">\r\n                        <div class=\"form-group\">\r\n                            <p class=\"vp-value\">{{entity.itemHierCalculateProductCostInterestEntity.directCost}}</p>\r\n                        </div>\r\n                    </div>\r\n                </div>\r\n            </div>\r\n            <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                <div class=\"form-group\">\r\n                    <div class=\"ck-ctrl pull-left\">\r\n                        <label class=\"control control-checkbox\">\r\n                            <input type=\"checkbox\" name=\"GrossCost2\" [checked]=\"entity.itemHierCalculateProductCostInterestEntity.includeGrossPartFeeIndicator\" [(ngModel)]=\"entity.itemHierCalculateProductCostInterestEntity.includeGrossPartFeeIndicator\" [disabled]=\"true\">\r\n                            <div class=\"control-indicator\"></div>\r\n                        </label>\r\n                    </div>\r\n                    <div class=\"main-ctrl\">\r\n                        <div class=\"form-group\">\r\n                            <p class=\"vp-value\">{{entity.itemHierCalculateProductCostInterestEntity.grossPartAdministrativeFee}}</p>\r\n                        </div>\r\n                    </div>\r\n                </div>\r\n            </div>\r\n            <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                <div class=\"form-group\">\r\n                    <p class=\"vp-value\">{{entity.itemHierCalculateProductCostInterestEntity.grossPartAdministrativeRate}}</p>\r\n                </div>\r\n            </div>\r\n        </div>\r\n        <div class=\"row\">\r\n            <div class=\"col-xs-12 col-md-3\">\r\n                <div class=\"form-group\">\r\n                    <label class=\"control\" *ngIf=\"entity.itemHierCalculateProductCostInterestEntity.tvIndOfBoolType== true\">Other:</label>\r\n                    <label class=\"control\" *ngIf=\"entity.itemHierCalculateProductCostInterestEntity.tvIndOfBoolType== false\">Term Deal Costs:</label>\r\n                </div>\r\n            </div>\r\n            <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                <div class=\"form-group\">\r\n                    <div class=\"ck-ctrl pull-left\">\r\n                        <label class=\"control control-checkbox\">\r\n                            <input type=\"checkbox\" name=\"TermDeal1\" [checked]=\"entity.itemHierCalculateProductCostInterestEntity.includeTermDealIndicator\" [(ngModel)]=\"entity.itemHierCalculateProductCostInterestEntity.includeTermDealIndicator\" [disabled]=\"true\">\r\n                            <div class=\"control-indicator\"></div>\r\n                        </label>\r\n                    </div>\r\n                    <div class=\"main-ctrl\">\r\n                        <div class=\"form-group\">\r\n                            <p class=\"vp-value\">{{entity.itemHierCalculateProductCostInterestEntity.termDealCosts}}</p>\r\n                        </div>\r\n                    </div>\r\n                </div>\r\n            </div>\r\n            <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                <div class=\"form-group\">\r\n                    <div class=\"ck-ctrl pull-left\">\r\n                        <label class=\"control control-checkbox\">\r\n                            <input type=\"checkbox\" name=\"TermDeal2\" [checked]=\"entity.itemHierCalculateProductCostInterestEntity.includeTermDealFeeIndicator\" [(ngModel)]=\"entity.itemHierCalculateProductCostInterestEntity.includeTermDealFeeIndicator\" [disabled]=\"true\">\r\n                            <div class=\"control-indicator\"></div>\r\n                        </label>\r\n                    </div>\r\n                    <div class=\"main-ctrl\">\r\n                        <div class=\"form-group\">\r\n                            <p class=\"vp-value\">{{entity.itemHierCalculateProductCostInterestEntity.termDealAdministrativeFee}}</p>\r\n                        </div>\r\n                    </div>\r\n                </div>\r\n            </div>\r\n            <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                <div class=\"form-group\">\r\n                    <p class=\"vp-value\">{{entity.itemHierCalculateProductCostInterestEntity.termDealAdministrativeRate}}</p>\r\n                </div>\r\n            </div>\r\n        </div>\r\n        <div class=\"row\">\r\n            <div class=\"col-xs-12 col-md-3\">\r\n                <div class=\"form-group\">\r\n                    <label class=\"control\">Over Budget:</label>\r\n                </div>\r\n            </div>\r\n            <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                <div class=\"form-group\">\r\n                    <p class=\"vp-value\">{{entity.itemHierCalculateProductCostInterestEntity.overBudgetCostNoInt}}</p>\r\n                </div>\r\n            </div>\r\n            <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                <div class=\"form-group\">\r\n                    <label class=\"control control-checkbox\">\r\n                        Recoup Interest\r\n                        <input type=\"checkbox\" name=\"recoupedIndicator\" [checked]=\"entity.itemHierCalculateProductCostInterestEntity.recoupedIndOfBoolType\" [(ngModel)]=\"entity.itemHierCalculateProductCostInterestEntity.recoupedIndOfBoolType\" [disabled]=\"true\">\r\n                        <div class=\"control-indicator\"></div>\r\n                    </label>\r\n                </div>\r\n            </div>\r\n            <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                <div class=\"form-group\">\r\n                    <strong class=\"vp-title\"> Recouped Date:</strong>\r\n                    <p class=\"vp-value\">{{entity.itemHierCalculateProductCostInterestEntity.recoupedDateFormatted}}</p>\r\n                </div>\r\n            </div>\r\n        </div>\r\n        <div class=\"short-divider\">\r\n            <hr />\r\n        </div>\r\n        <h5 class=\"prs-prim-text\" *ngIf=\"entity.itemHierCalculateProductCostInterestEntity.tvIndOfBoolType== true\"> <strong>Net Distribution: </strong></h5>\r\n        <h5 class=\"prs-prim-text\" *ngIf=\"entity.itemHierCalculateProductCostInterestEntity.tvIndOfBoolType== false\"> <strong>Producer Share: </strong></h5>\r\n        <div class=\"row\">\r\n            <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                <div class=\"form-group\">\r\n                    <p class=\"vp-value\">{{entity.itemHierCalculateProductCostInterestEntity.producerShare}}</p>\r\n                </div>\r\n            </div>\r\n            <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                <div class=\"form-group\">\r\n                    <p class=\"vp-value\">{{entity.itemHierCalculateProductCostInterestEntity.producerShareAdj}}</p>\r\n                </div>\r\n            </div>\r\n        </div>\r\n\r\n    </div>\r\n    <div class=\"ad-ed-panel\" *ngIf=\"mode== 'Add' || mode== 'Edit'\">\r\n        <div class=\"row\">\r\n            <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                <div class=\"form-group\">\r\n                    <div class=\"mask-text\">\r\n                        <input type=\"text\" name=\"itemtxt\" [(ngModel)]=\"entity.itemHierCalculateProductCostInterestEntity.itemCode\" maxlength=\"20\" [disabled]=\"mode=='Edit'\" class=\"input-text\" inputfocus required />\r\n                        <label class=\"control-label\" for=\"itemtxt\">Item Code <span class=\"k-required\"> * </span> </label>\r\n                        <i class=\"bar\"></i>\r\n                    </div>\r\n                </div>\r\n            </div>\r\n            <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                <div class=\"form-group\">\r\n                    <div class=\"mask-text\">\r\n                        <input type=\"text\" name=\"Categorytxt\" [(ngModel)]=\"entity.itemHierCalculateProductCostInterestEntity.selectedCategoryData\" class=\"input-text\" inputfocus readonly />\r\n                        <label class=\"control-label\">Category</label>\r\n                        <i class=\"bar\"></i>\r\n                    </div>\r\n                </div>\r\n            </div>\r\n            <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                <div class=\"form-group\">\r\n                    <div class=\"mask-text\">\r\n                        <input type=\"text\" name=\"descriptiontxt\" [(ngModel)]=\"entity.itemHierCalculateProductCostInterestEntity.stmtItemDescription\" maxlength=\"40\" class=\"input-text\" inputfocus required />\r\n                        <label class=\"control-label\" for=\"descriptiontxt\">Description <span class=\"k-required\"> * </span></label>\r\n                        <i class=\"bar\"></i>\r\n                    </div>\r\n                </div>\r\n            </div>\r\n            <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                <div class=\"form-group\">\r\n                    <div class=\"mask-text cust-text-focus\">\r\n                        <datepicker name=\"intStartDate\" id=\"intDatePicker\" [(datepickerValue)]=\"entity.itemHierCalculateProductCostInterestEntity.intStartDate\" (onClear)=\"onIntStartDateClear()\" (onChange)=\"onIntStartDateChange($event)\" [(ngModel)]=\"entity.itemHierCalculateProductCostInterestEntity.intStartDateFormatted\" ngDefaultControl class=\" cust-widget\"></datepicker>\r\n                        <label class=\"control-label\">Int. Start Date </label>\r\n                        <i class=\"bar\"></i>\r\n                    </div>\r\n                </div>\r\n            </div>\r\n        </div>\r\n        <div class=\"row\">\r\n            <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                <div class=\"form-group\">\r\n                    <div class=\"mask-text cust-text-focus\">\r\n                        <datepicker id=\"effDatePicker\" [(datepickerValue)]=\"entity.itemHierCalculateProductCostInterestEntity.effectiveDate\" (onClear)=\"onEffectiveDateClear()\" (onChange)=\"onEffectiveDateChange($event)\" [(ngModel)]=\"entity.itemHierCalculateProductCostInterestEntity.effectiveDateFormatted\" ngDefaultControl class=\" cust-widget\" [isDisabled]=\"mode=='Edit'\" required></datepicker>\r\n                        <label class=\"control-label\">Effective From <span class=\"k-required\"> * </span> </label>\r\n                        <i class=\"bar\"></i>\r\n                    </div>\r\n                </div>\r\n            </div>\r\n            <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                <div class=\"form-group\">\r\n                    <div class=\"mask-text cust-text-focus\">\r\n                        <datepicker name=\"expirationDate\" id=\"expDatePicker\" [(datepickerValue)]=\"entity.itemHierCalculateProductCostInterestEntity.expirationDate\" (onClear)=\"onExpirationDateClear()\" (onChange)=\"onExpirationDateChange($event)\" [(ngModel)]=\"entity.itemHierCalculateProductCostInterestEntity.expirationDateFormatted\" ngDefaultControl class=\" cust-widget\"></datepicker>\r\n                        <label class=\"control-label\"> Effective To </label>\r\n                        <i class=\"bar\"></i>\r\n                    </div>\r\n                </div>\r\n            </div>\r\n        </div>\r\n        <h5 class=\"h5\"> <span> Item Options </span></h5>\r\n        <div class=\"row\">\r\n            <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                <div class=\"form-group\">\r\n                    <label class=\"control pad0\">\r\n                        Exclude from Calculate:\r\n                    </label>\r\n                    <label class=\"control control-checkbox checkbox-inline\">\r\n                        Yes\r\n                        <input type=\"checkbox\" name=\"ExcludeFromCalc\" [checked]=\"entity.itemHierCalculateProductCostInterestEntity.excludeFromCalcIndicator\" [(ngModel)]=\"entity.itemHierCalculateProductCostInterestEntity.excludeFromCalcIndicator\">\r\n                        <div class=\"control-indicator\"></div>\r\n                    </label>\r\n                </div>\r\n            </div>\r\n            <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                <div class=\"form-group control-inline-row\">\r\n                    <label class=\"control radio-inline pad0\">\r\n                        Results:\r\n                    </label>\r\n                    <label class=\"control control-radio radio-inline\">\r\n                        Totals\r\n                        <input type=\"radio\" name=\"resultsradio\" [(ngModel)]=\"entity.itemHierCalculateProductCostInterestEntity.totalOnlyIndicator\" [value]=\"true\" [disabled]=\"true\" />\r\n                        <div class=\"control-indicator\"></div>\r\n                    </label>\r\n                    <label class=\"control control-radio radio-inline\">\r\n                        Detail\r\n                        <input type=\"radio\" name=\"resultsradio\" [(ngModel)]=\"entity.itemHierCalculateProductCostInterestEntity.totalOnlyIndicator\" [value]=\"false\" [disabled]=\"true\" />\r\n                        <div class=\"control-indicator\"></div>\r\n                    </label>\r\n                </div>\r\n            </div>\r\n            <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                <div class=\"form-group\">\r\n                    <label class=\"control pad0\">\r\n                        Wizard Item:\r\n                    </label>\r\n                    <label class=\"control control-checkbox checkbox-inline\">\r\n                        Yes\r\n                        <input type=\"checkbox\" name=\"wizardItem \" [checked]=\"false\" [disabled]=\"true\">\r\n                        <div class=\"control-indicator\"></div>\r\n                    </label>\r\n                </div>\r\n            </div>\r\n        </div>\r\n        <h5 class=\"h5\"> <span> Select Interest Calculation </span></h5>\r\n        <div class=\"row\">\r\n            <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                <div class=\"form-group control-inline-row\">\r\n                    <label class=\"control radio-inline pad0\">\r\n                        Formula:\r\n                    </label>\r\n                    <label class=\"control control-radio radio-inline\">\r\n                        Mid\r\n                        <input type=\"radio\" name=\"MidEnd\" [value]=\"true\" [(ngModel)]=\"entity.itemHierCalculateProductCostInterestEntity.interestFormulaMidIndicator\" />\r\n                        <div class=\"control-indicator\"></div>\r\n                    </label>\r\n                    <label class=\"control control-radio radio-inline\">\r\n                        End\r\n                        <input type=\"radio\" name=\"MidEnd\" [value]=\"false\" [(ngModel)]=\"entity.itemHierCalculateProductCostInterestEntity.interestFormulaMidIndicator\" />\r\n                        <div class=\"control-indicator\"></div>\r\n                    </label>\r\n                </div>\r\n            </div>\r\n            <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                <div class=\"form-group control-inline-row\">\r\n                    <label class=\"control radio-inline pad0\">\r\n                        Days:\r\n                    </label>\r\n                    <label class=\"control control-radio radio-inline\">\r\n                        360\r\n                        <input type=\"radio\" name=\"DaysInd\" [value]=\"true\" [(ngModel)]=\"entity.itemHierCalculateProductCostInterestEntity.daysInYear360Indicator\" />\r\n                        <div class=\"control-indicator\"></div>\r\n                    </label>\r\n                    <label class=\"control control-radio radio-inline\">\r\n                        365\r\n                        <input type=\"radio\" name=\"DaysInd\" [value]=\"false\" [(ngModel)]=\"entity.itemHierCalculateProductCostInterestEntity.daysInYear360Indicator\" />\r\n                        <div class=\"control-indicator\"></div>\r\n                    </label>\r\n                </div>\r\n            </div>\r\n        </div>\r\n        <h5 class=\"h5\"> <span> Identify Report Parameters</span></h5>\r\n        <div class=\"row\">\r\n            <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                <div class=\"form-group\">\r\n                    <div class=\"mask-text\">\r\n                        <autocompletelist [(AutodataSource)]=\"autoDataSource.ReportFormatData\" (onValueChange)=\"onReportFormatDataChange($event)\" [selectedValue]=\"entity.itemHierCalculateProductCostInterestEntity.selectedReportFormat\" [istoggle]=\"'true'\" class=\"cust-widget\" required></autocompletelist>\r\n                        <label class=\"control-label\"> Report Format <span class=\"k-required\">*</span></label>\r\n                        <i class=\"bar\"></i>\r\n                    </div>\r\n                </div>\r\n            </div>\r\n        </div>\r\n        <h5 class=\"h5\"> <span> Select Index </span></h5>\r\n        <div class=\"row\">\r\n            <div class=\"col-xs-12 col-sm-3 col-md-3\">\r\n                <div class=\"form-group\">\r\n                    <div class=\"mask-text\">\r\n                        <autocompletelist [(AutodataSource)]=\"autoDataSource.IndexData\" (onValueChange)=\"onIndexChange($event)\" [selectedValue]=\"entity.itemHierCalculateProductCostInterestEntity.selectedIndexData\" [istoggle]=\"'true'\" class=\"cust-widget\" required></autocompletelist>\r\n                        <label class=\"control-label\"> Index <span class=\"k-required\">*</span></label>\r\n                        <i class=\"bar\"></i>\r\n                    </div>\r\n                </div>\r\n            </div>\r\n            <div class=\"col-xs-12 col-sm-3 col-md-3\">\r\n                <div class=\"form-group\">\r\n                    <div class=\"mask-text\">\r\n                        <autocompletelist [(AutodataSource)]=\"autoDataSource.frequencyData\" (onValueChange)=\"onFrequencyChange($event)\" [Disabled]=\"entity.itemHierCalculateProductCostInterestEntity.disableFrequency\" [selectedValue]=\"entity.itemHierCalculateProductCostInterestEntity.selectedFrequencyData\" [istoggle]=\"'true'\" class=\"cust-widget\"></autocompletelist>\r\n                        <label class=\"control-label\"> Frequency <span class=\"k-required\" *ngIf=\"entity.itemHierCalculateProductCostInterestEntity.selectedIndexData != 'FLAT RATE'\">*</span></label>\r\n                        <i class=\"bar\"></i>\r\n                    </div>\r\n                </div>\r\n            </div>\r\n            <div class=\"col-xs-12 col-sm-3 col-md-3\">\r\n                <div class=\"form-group\">\r\n                    <div class=\"mask-text\">\r\n                        <autocompletelist [(AutodataSource)]=\"autoDataSource.SourceData\" (onValueChange)=\"onSourceChange($event)\" [Disabled]=\"entity.itemHierCalculateProductCostInterestEntity.disableSource\" [selectedValue]=\"entity.itemHierCalculateProductCostInterestEntity.selectedSourceData\" [istoggle]=\"'true'\" class=\"cust-widget\"></autocompletelist>\r\n                        <label class=\"control-label\"> Source <span class=\"k-required\" *ngIf=\"entity.itemHierCalculateProductCostInterestEntity.selectedIndexData != 'FLAT RATE'\">*</span></label>\r\n                        <i class=\"bar\"></i>\r\n                    </div>\r\n                </div>\r\n            </div>\r\n            <div class=\"col-xs-12 col-sm-3 col-md-3\">\r\n                <div class=\"form-group\">\r\n                    <div class=\"mask-text cust-widget cust-text-focus\">\r\n                        <kendo-numerictextbox name=\"FlatRate\" [format]=\"'n6'\" [value]=\"entity.itemHierCalculateProductCostInterestEntity.flatRate\" [autoCorrect]=\"true\" [(ngModel)]=\"entity.itemHierCalculateProductCostInterestEntity.flatRate\" [disabled]=\"entity.itemHierCalculateProductCostInterestEntity.selectedIndexData != 'FLAT RATE'\" [min]=\"0\" [max]=\"99999999\" inputfocus>\r\n                        </kendo-numerictextbox>\r\n                        <label class=\"control-label\" for=\"FlatRate\"> Flat Rate </label>\r\n                        <i class=\"bar\"></i>\r\n                    </div>\r\n                </div>\r\n            </div>\r\n        </div>\r\n        <h5 class=\"h5\"> <span> Margin / Variable Maximum Rate </span></h5>\r\n        <div class=\"row\">\r\n            <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                <div class=\"row\">\r\n                    <div class=\"col-xs-6\">\r\n                        <div class=\"form-group\">\r\n                            <div class=\"mask-text\">\r\n                                <autocompletelist name=\"marginOperator1\" [(AutodataSource)]=\"autoDataSource.OperatorData\" (onValueChange)=\"onOperator1Change($event)\" [selectedValue]=\"entity.itemHierCalculateProductCostInterestEntity.marginOperator1\" [istoggle]=\"'true'\" class=\"cust-widget\"></autocompletelist>\r\n                                <label class=\"control-label\"> Operator1 </label>\r\n                                <i class=\"bar\"></i>\r\n                            </div>\r\n                        </div>\r\n                    </div>\r\n                    <div class=\"col-xs-6\">\r\n                        <div class=\"form-group\">\r\n                            <div class=\"mask-text cust-widget cust-text-focus\">\r\n                                <kendo-numerictextbox name=\"marginRate1\" [format]=\"'n4'\" [value]=\"entity.itemHierCalculateProductCostInterestEntity.marginRate1\" [autoCorrect]=\"true\" [(ngModel)]=\"entity.itemHierCalculateProductCostInterestEntity.marginRate1\" [min]=\"0\" [max]=\"99999999\" inputfocus>\r\n                                </kendo-numerictextbox>\r\n                                <label class=\"control-label\" for=\"Rate1\">  Rate1 </label>\r\n                                <i class=\"bar\"></i>\r\n                            </div>\r\n                        </div>\r\n                    </div>\r\n                </div>\r\n            </div>\r\n            <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                <div class=\"row\">\r\n                    <div class=\"col-xs-6\">\r\n                        <div class=\"form-group\">\r\n                            <div class=\"mask-text\">\r\n                                <autocompletelist name=\"marginOperator2\" [(AutodataSource)]=\"autoDataSource.OperatorData\" (onValueChange)=\"onOperator2Change($event)\" [selectedValue]=\"entity.itemHierCalculateProductCostInterestEntity.marginOperator2\" [istoggle]=\"'true'\" class=\"cust-widget\"></autocompletelist>\r\n                                <label class=\"control-label\"> Operator2 </label>\r\n                                <i class=\"bar\"></i>\r\n                            </div>\r\n                        </div>\r\n                    </div>\r\n                    <div class=\"col-xs-6\">\r\n                        <div class=\"form-group\">\r\n                            <div class=\"mask-text cust-widget cust-text-focus\">\r\n                                <kendo-numerictextbox name=\"Rate2\" [format]=\"'n4'\" [value]=\"entity.itemHierCalculateProductCostInterestEntity.marginRate2\" [autoCorrect]=\"true\" [(ngModel)]=\"entity.itemHierCalculateProductCostInterestEntity.marginRate2\" [min]=\"0\" [max]=\"99999999\" inputfocus>\r\n                                </kendo-numerictextbox>\r\n                                <label class=\"control-label\" for=\"Rate2\">  Rate2 </label>\r\n                                <i class=\"bar\"></i>\r\n                            </div>\r\n                        </div>\r\n                    </div>\r\n                </div>\r\n            </div>\r\n            <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                <div class=\"row\">\r\n                    <div class=\"col-xs-6\">\r\n                        <div class=\"form-group\">\r\n                            <div class=\"mask-text cust-widget cust-text-focus\">\r\n                                <kendo-numerictextbox name=\"MinRate\" [format]=\"'n6'\" [value]=\"entity.itemHierCalculateProductCostInterestEntity.minimumRate\" [autoCorrect]=\"false\" [(ngModel)]=\"entity.itemHierCalculateProductCostInterestEntity.minimumRate\" [min]=\"0\" [max]=\"999999\" inputfocus>\r\n                                </kendo-numerictextbox>\r\n                                <label class=\"control-label\" for=\"MinRate\">  MinRate </label>\r\n                                <i class=\"bar\"></i>\r\n                            </div>\r\n                        </div>\r\n                    </div>\r\n                    <div class=\"col-xs-6\">\r\n                        <div class=\"form-group\">\r\n                            <div class=\"mask-text cust-widget cust-text-focus\">\r\n                                <kendo-numerictextbox name=\"MaxRate\" [format]=\"'n6'\" [value]=\"entity.itemHierCalculateProductCostInterestEntity.maximumRate\" [autoCorrect]=\"false\" [(ngModel)]=\"entity.itemHierCalculateProductCostInterestEntity.maximumRate\" [min]=\"0\" [max]=\"999999\" inputfocus>\r\n                                </kendo-numerictextbox>\r\n                                <label class=\"control-label\" for=\"MaxRate\">  MaxRate </label>\r\n                                <i class=\"bar\"></i>\r\n                            </div>\r\n                        </div>\r\n                    </div>\r\n                </div>\r\n            </div>\r\n            <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                <div class=\"row\">\r\n                    <div class=\"col-xs-6\">\r\n                        <div class=\"form-group\">\r\n                            <div class=\"mask-text\">\r\n                                <autocompletelist name=\"maxoperator1\" [(AutodataSource)]=\"autoDataSource.OperatorData\" (onValueChange)=\"onMaxOperator1Change($event)\" [selectedValue]=\"entity.itemHierCalculateProductCostInterestEntity.maxoperator1\" [istoggle]=\"'true'\" class=\"cust-widget\"></autocompletelist>\r\n                                <label class=\"control-label\"> Max Operator1 </label>\r\n                                <i class=\"bar\"></i>\r\n                            </div>\r\n                        </div>\r\n                    </div>\r\n                    <div class=\"col-xs-6\">\r\n                        <div class=\"form-group\">\r\n                            <div class=\"mask-text cust-widget cust-text-focus\">\r\n                                <kendo-numerictextbox name=\"maxRate1\" [format]=\"'n4'\" [value]=\"entity.itemHierCalculateProductCostInterestEntity.maxRate1\" [autoCorrect]=\"true\" [(ngModel)]=\"entity.itemHierCalculateProductCostInterestEntity.maxRate1\" [min]=\"0\" [max]=\"99999999\" inputfocus>\r\n                                </kendo-numerictextbox>\r\n                                <label class=\"control-label\" for=\"maxRate1\">  Max Rate1 </label>\r\n                                <i class=\"bar\"></i>\r\n                            </div>\r\n                        </div>\r\n                    </div>\r\n                </div>\r\n            </div>\r\n        </div>\r\n        <div class=\"row\">\r\n            <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                <div class=\"row\">\r\n                    <div class=\"col-xs-6\">\r\n                        <div class=\"form-group\">\r\n                            <div class=\"mask-text\">\r\n                                <autocompletelist name=\"maxoperator2\" [(AutodataSource)]=\"autoDataSource.OperatorData\" (onValueChange)=\"onMaxOperator2Change($event)\" [selectedValue]=\"entity.itemHierCalculateProductCostInterestEntity.maxoperator2\" [istoggle]=\"'true'\" class=\"cust-widget\"></autocompletelist>\r\n                                <label class=\"control-label\"> Max Operator2 </label>\r\n                                <i class=\"bar\"></i>\r\n                            </div>\r\n                        </div>\r\n                    </div>\r\n                    <div class=\"col-xs-6\">\r\n                        <div class=\"form-group\">\r\n                            <div class=\"mask-text cust-widget cust-text-focus\">\r\n                                <kendo-numerictextbox name=\"MaxRate2\" [format]=\"'n4'\" [value]=\"entity.itemHierCalculateProductCostInterestEntity.maxRate2\" [autoCorrect]=\"true\" [(ngModel)]=\"entity.itemHierCalculateProductCostInterestEntity.maxRate2\" [min]=\"0\" [max]=\"99999999\" inputfocus>\r\n                                </kendo-numerictextbox>\r\n                                <label class=\"control-label\" for=\"MaxRate2\"> Max Rate2 </label>\r\n                                <i class=\"bar\"></i>\r\n                            </div>\r\n                        </div>\r\n                    </div>\r\n                </div>\r\n            </div>\r\n        </div>\r\n        <h5 class=\"h5\"> <span>Identify Interest Variables </span></h5>\r\n        <div class=\"row cameo-tbl-header\">\r\n            <div class=\"visible-lg-inline visible-md-inline\">\r\n                <div class=\"col-md-3 col-md-offset-3\">\r\n                    <div class=\"iip-wrapper\" [style.text-align]=\"'left'\">\r\n                        <span data-tooltip-top=\"Incl. in Principal\">\r\n                            <i class=\"k-icon k-i-information text-info\"> </i>\r\n                        </span>\r\n                    </div>\r\n                    <strong class=\"vp-title float-none\">Principal Options </strong>\r\n                </div>\r\n                <div class=\"col-md-3\">\r\n                    <div class=\"iip-wrapper\" [style.text-align]=\"'left'\">\r\n                        <span data-tooltip-top=\"Incl. in Principal\">\r\n                            <i class=\"k-icon k-i-information text-info\"> </i>\r\n                        </span>\r\n                    </div>\r\n                    <strong class=\"vp-title float-none\">Administrative Fees  </strong>\r\n                </div>\r\n                <div class=\"col-md-3\">\r\n                    <div class=\"row\">\r\n                        <div class=\"col-xs-10\">\r\n                            <strong class=\"vp-title\">Administrative Rates </strong>\r\n                        </div>\r\n                    </div>\r\n                </div>\r\n            </div>\r\n        </div>\r\n        <div class=\"row\">\r\n            <div class=\"col-xs-12 col-md-3\">\r\n                <div class=\"form-group\">\r\n                    <label class=\"control\">Direct Cost:</label>\r\n                </div>\r\n            </div>\r\n            <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                <div class=\"form-group\">\r\n                    <div class=\"ck-ctrl pull-left\">\r\n                        <label class=\"control control-checkbox\">\r\n                            <input type=\"checkbox\" name=\"DirectCostInd1\" [checked]=\"entity.itemHierCalculateProductCostInterestEntity.includeDirectCostIndicator\" [(ngModel)]=\"entity.itemHierCalculateProductCostInterestEntity.includeDirectCostIndicator\">\r\n                            <div class=\"control-indicator\"></div>\r\n                        </label>\r\n                    </div>\r\n                    <div class=\"main-ctrl\">\r\n                        <div class=\"mask-text data-clear-button\">\r\n                            <input type=\"text\" name=\"directCost\" [class.text-danger]=\"entity.itemHierCalculateProductCostInterestEntity.applyRedDirectCost\" [(ngModel)]=\"entity.itemHierCalculateProductCostInterestEntity.directCost\" inputfocus readonly />\r\n                            <label class=\"control-label\" for=\"directCost\"> Direct Cost</label>\r\n                            <span class=\"k-icon k-clear-value k-i-close\" title=\"clear\" (click)=\"clearFlyOffSearch($event,'directCost')\">\r\n                            </span>\r\n                            <span class=\"cust-side-btn\" (click)=\"openFlyoffSearch('directCost')\" title=\"Flyoff Search\">\r\n                                <span class=\"k-icon k-i-find-and-replace\"></span>\r\n                            </span>\r\n                            <i class=\"bar\"></i>\r\n                        </div>\r\n                    </div>\r\n                </div>\r\n            </div>\r\n            <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                <div class=\"form-group\">\r\n                    <div class=\"ck-ctrl pull-left\">\r\n                        <label class=\"control control-checkbox\">\r\n                            <input type=\"checkbox\" name=\"DirectCostInd2\" [checked]=\"entity.itemHierCalculateProductCostInterestEntity.includeDirectCostFeeIndicator\" [(ngModel)]=\"entity.itemHierCalculateProductCostInterestEntity.includeDirectCostFeeIndicator\">\r\n                            <div class=\"control-indicator\"></div>\r\n                        </label>\r\n                    </div>\r\n                    <div class=\"main-ctrl\">\r\n                        <div class=\"mask-text data-clear-button\">\r\n                            <input type=\"text\" name=\"directCostAdministrativeFee\" [class.text-danger]=\"entity.itemHierCalculateProductCostInterestEntity.applyRedDirectCostAdmFee == true\" [(ngModel)]=\"entity.itemHierCalculateProductCostInterestEntity.directCostAdministrativeFee\" inputfocus readonly />\r\n                            <label class=\"control-label\" for=\"directCostAdministrativeFee\"> Direct Cost Administrative Fee</label>\r\n                            <span class=\"k-icon k-clear-value k-i-close\" title=\"clear\" (click)=\"clearFlyOffSearch($event,'directCostAdministrativeFee')\">\r\n                            </span>\r\n                            <span class=\"cust-side-btn\" (click)=\"openFlyoffSearch('directCostAdministrativeFee')\" title=\"Flyoff Search\">\r\n                                <span class=\"k-icon k-i-find-and-replace\"></span>\r\n                            </span>\r\n                            <i class=\"bar\"></i>\r\n                        </div>\r\n                    </div>\r\n                </div>\r\n            </div>\r\n            <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                <div class=\"form-group\">\r\n                    <div class=\"mask-text data-clear-button\">\r\n                        <input type=\"text\" name=\"directCostAdministrativeRate\" [class.text-danger]=\"entity.itemHierCalculateProductCostInterestEntity.applyRedDirectCostAdmRate ==true\" [(ngModel)]=\"entity.itemHierCalculateProductCostInterestEntity.directCostAdministrativeRate\" inputfocus readonly />\r\n                        <label class=\"control-label\" for=\"directCostAdministrativeRate\"> Direct Cost Administrative Rate</label>\r\n                        <span class=\"k-icon k-clear-value k-i-close\" title=\"clear\" (click)=\"clearFlyOffSearch($event,'directCostAdministrativeRate')\">\r\n                        </span>\r\n                        <span class=\"cust-side-btn\" (click)=\"openFlyoffSearch('directCostAdministrativeRate')\" title=\"Flyoff Search\">\r\n                            <span class=\"k-icon k-i-find-and-replace\"></span>\r\n                        </span>\r\n                        <i class=\"bar\"></i>\r\n                    </div>\r\n                </div>\r\n            </div>\r\n        </div>\r\n        <div class=\"row\">\r\n            <div class=\"col-xs-12 col-md-3\">\r\n                <div class=\"form-group\">\r\n                    <label class=\"control\" *ngIf=\"entity.itemHierCalculateProductCostInterestEntity.tvIndOfBoolType == true\">1st Run License:</label>\r\n                    <label class=\"control\" *ngIf=\"entity.itemHierCalculateProductCostInterestEntity.tvIndOfBoolType == false\">Gross Participations:</label>\r\n                </div>\r\n            </div>\r\n            <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                <div class=\"form-group\">\r\n                    <div class=\"ck-ctrl pull-left\">\r\n                        <label class=\"control control-checkbox\">\r\n                            <input type=\"checkbox\" name=\"GrossCost\" [checked]=\"entity.itemHierCalculateProductCostInterestEntity.includeGrossPartIndicator\" [(ngModel)]=\"entity.itemHierCalculateProductCostInterestEntity.includeGrossPartIndicator\">\r\n                            <div class=\"control-indicator\"></div>\r\n                        </label>\r\n                    </div>\r\n                    <div class=\"main-ctrl\">\r\n                        <div class=\"mask-text data-clear-button\">\r\n                            <input type=\"text\" name=\"grossPart\" [class.text-danger]=\"entity.itemHierCalculateProductCostInterestEntity.applyRedGrossPart\" [(ngModel)]=\"entity.itemHierCalculateProductCostInterestEntity.grossPart\" inputfocus readonly />\r\n                            <label class=\"control-label\" for=\"grossPart\"> Gross Part</label>\r\n                            <span class=\"k-icon k-clear-value k-i-close\" title=\"clear\" (click)=\"clearFlyOffSearch($event,'grossPart')\">\r\n                            </span>\r\n                            <span class=\"cust-side-btn\" (click)=\"openFlyoffSearch('grossPart')\" title=\"Flyoff Search\">\r\n                                <span class=\"k-icon k-i-find-and-replace\"></span>\r\n                            </span>\r\n                            <i class=\"bar\"></i>\r\n                        </div>\r\n                    </div>\r\n                </div>\r\n            </div>\r\n            <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                <div class=\"form-group\">\r\n                    <div class=\"ck-ctrl pull-left\">\r\n                        <label class=\"control control-checkbox\">\r\n                            <input type=\"checkbox\" name=\"GrossFee\" [checked]=\"entity.itemHierCalculateProductCostInterestEntity.includeGrossPartFeeIndicator\" [(ngModel)]=\"entity.itemHierCalculateProductCostInterestEntity.includeGrossPartFeeIndicator\">\r\n                            <div class=\"control-indicator\"></div>\r\n                        </label>\r\n                    </div>\r\n                    <div class=\"main-ctrl\">\r\n                        <div class=\"mask-text data-clear-button\">\r\n                            <input type=\"text\" name=\"grossPartAdministrativeFee\" [class.text-danger]=\"entity.itemHierCalculateProductCostInterestEntity.applyRedGrossPartAdmFee == true\" [(ngModel)]=\"entity.itemHierCalculateProductCostInterestEntity.grossPartAdministrativeFee\" inputfocus readonly />\r\n                            <label class=\"control-label\" for=\"grossPartAdministrativeFee\"> Gross Part Administrative Fee</label>\r\n                            <span class=\"k-icon k-clear-value k-i-close\" title=\"clear\" (click)=\"clearFlyOffSearch($event,'grossPartAdministrativeFee')\">\r\n                            </span>\r\n                            <span class=\"cust-side-btn\" (click)=\"openFlyoffSearch('grossPartAdministrativeFee')\" title=\"Flyoff Search\">\r\n                                <span class=\"k-icon k-i-find-and-replace\"></span>\r\n                            </span>\r\n                            <i class=\"bar\"></i>\r\n                        </div>\r\n                    </div>\r\n                </div>\r\n            </div>\r\n            <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                <div class=\"form-group\">\r\n                    <div class=\"mask-text data-clear-button\">\r\n                        <input type=\"text\" name=\"grossPartAdministrativeRate\" [class.text-danger]=\"entity.itemHierCalculateProductCostInterestEntity.applyRedGrossPartAdmRate\" [(ngModel)]=\"entity.itemHierCalculateProductCostInterestEntity.grossPartAdministrativeRate\" inputfocus readonly />\r\n                        <label class=\"control-label\" for=\"grossPartAdministrativeRate\"> Gross Part Administrative Rate</label>\r\n                        <span class=\"k-icon k-clear-value k-i-close\" title=\"clear\" (click)=\"clearFlyOffSearch($event,'grossPartAdministrativeRate')\">\r\n                        </span>\r\n                        <span class=\"cust-side-btn\" (click)=\"openFlyoffSearch('grossPartAdministrativeRate')\" title=\"Flyoff Search\">\r\n                            <span class=\"k-icon k-i-find-and-replace\"></span>\r\n                        </span>\r\n                        <i class=\"bar\"></i>\r\n                    </div>\r\n                </div>\r\n            </div>\r\n        </div>\r\n        <div class=\"row\">\r\n            <div class=\"col-xs-12 col-md-3\">\r\n                <div class=\"form-group\">\r\n                    <label class=\"control\" *ngIf=\"entity.itemHierCalculateProductCostInterestEntity.tvIndOfBoolType == true\">Other:</label>\r\n                    <label class=\"control\" *ngIf=\"entity.itemHierCalculateProductCostInterestEntity.tvIndOfBoolType == false\">Term Deal Costs:</label>\r\n                </div>\r\n            </div>\r\n            <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                <div class=\"form-group\">\r\n                    <div class=\"ck-ctrl pull-left\">\r\n                        <label class=\"control control-checkbox\">\r\n                            <input type=\"checkbox\" name=\"TermsCost\" [checked]=\"entity.itemHierCalculateProductCostInterestEntity.includeTermDealIndicator\" [(ngModel)]=\"entity.itemHierCalculateProductCostInterestEntity.includeTermDealIndicator\">\r\n                            <div class=\"control-indicator\"></div>\r\n                        </label>\r\n                    </div>\r\n                    <div class=\"main-ctrl\">\r\n                        <div class=\"mask-text data-clear-button\">\r\n                            <input type=\"text\" name=\"termDealCosts\" [class.text-danger]=\"entity.itemHierCalculateProductCostInterestEntity.applyRedTermDealCosts\" [(ngModel)]=\"entity.itemHierCalculateProductCostInterestEntity.termDealCosts\" inputfocus readonly />\r\n                            <label class=\"control-label\" for=\"termDealCosts\"> Term Deal Costs</label>\r\n                            <span class=\"k-icon k-clear-value k-i-close\" title=\"clear\" (click)=\"clearFlyOffSearch($event,'termDealCosts')\">\r\n                            </span>\r\n                            <span class=\"cust-side-btn\" (click)=\"openFlyoffSearch('termDealCosts')\" title=\"Flyoff Search\">\r\n                                <span class=\"k-icon k-i-find-and-replace\"></span>\r\n                            </span>\r\n                            <i class=\"bar\"></i>\r\n                        </div>\r\n                    </div>\r\n                </div>\r\n            </div>\r\n            <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                <div class=\"form-group\">\r\n                    <div class=\"ck-ctrl pull-left\">\r\n                        <label class=\"control control-checkbox\">\r\n                            <input type=\"checkbox\" name=\"TermsFee\" [checked]=\"entity.itemHierCalculateProductCostInterestEntity.includeTermDealFeeIndicator\" [(ngModel)]=\"entity.itemHierCalculateProductCostInterestEntity.includeTermDealFeeIndicator\">\r\n                            <div class=\"control-indicator\"></div>\r\n                        </label>\r\n                    </div>\r\n                    <div class=\"main-ctrl\">\r\n                        <div class=\"mask-text data-clear-button\">\r\n                            <input type=\"text\" name=\"termDealAdministrativeFee\" [class.text-danger]=\"entity.itemHierCalculateProductCostInterestEntity.applyRedTermDealAdmFee\" [(ngModel)]=\"entity.itemHierCalculateProductCostInterestEntity.termDealAdministrativeFee\" inputfocus readonly />\r\n                            <label class=\"control-label\" for=\"termDealAdministrativeFee\"> Term Deal Administrative Fee</label>\r\n                            <span class=\"k-icon k-clear-value k-i-close\" title=\"clear\" (click)=\"clearFlyOffSearch($event,'termDealAdministrativeFee')\">\r\n                            </span>\r\n                            <span class=\"cust-side-btn\" (click)=\"openFlyoffSearch('termDealAdministrativeFee')\" title=\"Flyoff Search\">\r\n                                <span class=\"k-icon k-i-find-and-replace\"></span>\r\n                            </span>\r\n                            <i class=\"bar\"></i>\r\n                        </div>\r\n                    </div>\r\n                </div>\r\n            </div>\r\n            <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                <div class=\"form-group\">\r\n                    <div class=\"mask-text data-clear-button\">\r\n                        <input type=\"text\" name=\"termDealAdministrativeRate\" [class.text-danger]=\"entity.itemHierCalculateProductCostInterestEntity.applyRedTermDealAdmRate\" [(ngModel)]=\"entity.itemHierCalculateProductCostInterestEntity.termDealAdministrativeRate\" inputfocus readonly />\r\n                        <label class=\"control-label\" for=\"termDealAdministrativeRate\"> Term Deal Administrative Rate </label>\r\n                        <span class=\"k-icon k-clear-value k-i-close\" title=\"clear\" (click)=\"clearFlyOffSearch($event,'termDealAdministrativeRate')\">\r\n                        </span>\r\n                        <span class=\"cust-side-btn\" (click)=\"openFlyoffSearch('termDealAdministrativeRate')\" title=\"Flyoff Search\">\r\n                            <span class=\"k-icon k-i-find-and-replace\"></span>\r\n                        </span>\r\n                        <i class=\"bar\"></i>\r\n                    </div>\r\n                </div>\r\n            </div>\r\n        </div>\r\n        <div class=\"row\">\r\n            <div class=\"col-xs-12 col-md-3\">\r\n                <div class=\"form-group\">\r\n                    <label class=\"control\"> Over Budget:</label>\r\n                </div>\r\n            </div>\r\n            <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                <div class=\"form-group\">\r\n                    <div class=\"main-ctrl\">\r\n                        <div class=\"mask-text data-clear-button\">\r\n                            <input type=\"text\" name=\"overBudget\" [class.text-danger]=\"entity.itemHierCalculateProductCostInterestEntity.applyRedOverBudgetCostNoInt\" [(ngModel)]=\"entity.itemHierCalculateProductCostInterestEntity.overBudgetCostNoInt\" inputfocus readonly />\r\n                            <label class=\"control-label\" for=\"overBudget\"> Over Budget</label>\r\n                            <span class=\"k-icon k-clear-value k-i-close\" title=\"clear\" (click)=\"clearFlyOffSearch($event,'overBudgetCostNoInt')\">\r\n                            </span>\r\n                            <span class=\"cust-side-btn\" (click)=\"openFlyoffSearch('overBudgetCostNoInt')\" title=\"Flyoff Search\">\r\n                                <span class=\"k-icon k-i-find-and-replace\"></span>\r\n                            </span>\r\n                            <i class=\"bar\"></i>\r\n                        </div>\r\n                    </div>\r\n                </div>\r\n            </div>\r\n            <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                <div class=\"form-group\">\r\n                    <label class=\"control control-checkbox\">\r\n                        Recoup Interest\r\n                        <input type=\"checkbox\" name=\"recoupedInd\" [checked]=\"entity.itemHierCalculateProductCostInterestEntity.recoupedIndOfBoolType\" [(ngModel)]=\"entity.itemHierCalculateProductCostInterestEntity.recoupedIndOfBoolType\">\r\n                        <div class=\"control-indicator\"></div>\r\n                    </label>\r\n                </div>\r\n            </div>\r\n            <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                <div class=\"form-group\">\r\n                    <div class=\"mask-text cust-text-focus\">\r\n                        <datepicker name=\"recoupedDate\" id=\"recoupedDate\" [(datepickerValue)]=\"entity.itemHierCalculateProductCostInterestEntity.recoupedDate\" (onChange)=\"onRecoupedDateChange($event)\" (onClear)=\"onRecoupedDateClear($event)\" [(ngModel)]=\"entity.itemHierCalculateProductCostInterestEntity.recoupedDateFormatted\" ngDefaultControl class=\" cust-widget\"></datepicker>\r\n                        <label class=\"control-label\"> Recouped Date </label>\r\n                        <i class=\"bar\"></i>\r\n                    </div>\r\n                </div>\r\n            </div>\r\n        </div>\r\n        <div class=\"short-divider row\">\r\n            <hr />\r\n        </div>\r\n        <h5 class=\"prs-prim-text\" *ngIf=\"entity.itemHierCalculateProductCostInterestEntity.tvIndOfBoolType == true\"> <strong> Net Distribution: </strong></h5>\r\n        <h5 class=\"prs-prim-text\" *ngIf=\"entity.itemHierCalculateProductCostInterestEntity.tvIndOfBoolType == false\"> <strong> Producer Share: </strong></h5>\r\n        <div class=\"row\">\r\n            <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                <div class=\"form-group\">\r\n                    <div class=\"mask-text data-clear-button\">\r\n                        <input type=\"text\" name=\"producerShare\" [class.text-danger]=\"entity.itemHierCalculateProductCostInterestEntity.applyRedProducerShare\" [(ngModel)]=\"entity.itemHierCalculateProductCostInterestEntity.producerShare\" inputfocus readonly />\r\n                        <label *ngIf=\"entity.itemHierCalculateProductCostInterestEntity.tvIndOfBoolType == false\" class=\"control-label\" for=\"producerShare\">Producer Share</label>\r\n                        <label *ngIf=\"entity.itemHierCalculateProductCostInterestEntity.tvIndOfBoolType == true\" class=\"control-label\" for=\"producerShare\">Net Distribution Share</label>\r\n                        <span class=\"k-icon k-clear-value k-i-close\" title=\"clear\" (click)=\"clearFlyOffSearch($event,'producerShare')\">\r\n                        </span>\r\n                        <span class=\"cust-side-btn\" (click)=\"openFlyoffSearch('producerShare')\" title=\"Flyoff Search\">\r\n                            <span class=\"k-icon k-i-find-and-replace\"></span>\r\n                        </span>\r\n                        <i class=\"bar\"></i>\r\n                    </div>\r\n                </div>\r\n            </div>\r\n            <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                <div class=\"form-group\">\r\n                    <div class=\"mask-text data-clear-button\">\r\n                        <input type=\"text\" name=\"producerShareAdj\" [class.text-danger]=\"entity.itemHierCalculateProductCostInterestEntity.applyRedProducerShareAdj\" [(ngModel)]=\"entity.itemHierCalculateProductCostInterestEntity.producerShareAdj\" inputfocus readonly />\r\n                        <label *ngIf=\"entity.itemHierCalculateProductCostInterestEntity.tvIndOfBoolType == false\" class=\"control-label\" for=\"producerShareAdj\">Producer Share Adj</label>\r\n                        <label *ngIf=\"entity.itemHierCalculateProductCostInterestEntity.tvIndOfBoolType == true\" class=\"control-label\" for=\"producerShareAdj\">Net Distribution Share Adj</label>\r\n                        <span class=\"k-icon k-clear-value k-i-close\" title=\"clear\" (click)=\"clearFlyOffSearch($event,'producerShareAdj')\">\r\n                        </span>\r\n                        <span class=\"cust-side-btn\" (click)=\"openFlyoffSearch('producerShareAdj')\" title=\"Flyoff Search\">\r\n                            <span class=\"k-icon k-i-find-and-replace\"></span>\r\n                        </span>\r\n                        <i class=\"bar\"></i>\r\n                    </div>\r\n                </div>\r\n            </div>\r\n\r\n        </div>\r\n    </div>\r\n</div>\r\n<div class=\"kendo-panel-footer text-right\" *ngIf=\"mode== 'Delete'\">\r\n    <deletecancelbuttonpanel (onOkClick)=\"onClickDelete()\" (onCancelClick)=\"closeChild()\"></deletecancelbuttonpanel>\r\n</div>\r\n<div class=\"kendo-panel-footer\" *ngIf=\"mode== 'Add' || mode== 'Edit'\">\r\n    <auditdetail *ngIf=\"mode== 'Edit'\" [CreatedBy]=\"entity.itemHierCalculateProductCostInterestEntity.createdby\" [CreatedOn]=\"entity.itemHierCalculateProductCostInterestEntity.createdDate\"></auditdetail>\r\n    <savecancelbuttonpanel [disableSaveButton]=\"checkFormValid()\" (onSaveClick)=\"onClickSave()\" (onCancelClick)=\"closeChild()\" class=\"text-right\"></savecancelbuttonpanel>\r\n</div>\r\n<kendo-dialog title=\"Select Item\" *ngIf=\"flyOffMode =='directCost' || flyOffMode =='directCostAdministrativeFee'|| flyOffMode =='directCostAdministrativeRate'|| flyOffMode =='grossPart'|| flyOffMode =='grossPartAdministrativeFee'|| flyOffMode =='grossPartAdministrativeRate'|| flyOffMode =='termDealCosts'|| flyOffMode =='termDealAdministrativeFee'|| flyOffMode =='termDealAdministrativeRate'|| flyOffMode =='overBudgetCostNoInt'|| flyOffMode =='producerShare'|| flyOffMode =='producerShareAdj'\" (close)=\"closeSearch()\" class=\"cust-kendo-dialog edit-dialog lg-dialog\" [ngDraggable]=\"draggable\" [handle]=\"myHandle\">\r\n    <div class=\"dlg-draggable \" #myHandle>\r\n    </div>\r\n    <glitemcodesearch [GLIndicator]=\"'0'\" [statementId]=\"entity.statementId\" [GLSearchModuleType]=\"'2'\" (onselGLItemRow)=\"onClickFlyoff($event)\" (ondblClickGLItemRow)=\"ondblClickflyoff($event)\"></glitemcodesearch>\r\n    <div class=\"cust-kendo-dialog-buttons\">\r\n        <div class=\"text-right\">\r\n            <button class=\"k-button k-primary\" (click)=\"onClickFlyoffOk()\">OK</button>\r\n            <button class=\"k-button\" (click)=\"closeSearch()\">Cancel</button>\r\n        </div>\r\n    </div>\r\n</kendo-dialog>\r\n<kendo-dialog title=\"Item Deletion - Dependency List\" *ngIf=\"showDependency\" (close)=\"onClickClose()\" class=\"cust-kendo-dialog edit-dialog lg-dialog\" [ngDraggable]=\"draggable\" [handle]=\"myHandle\">\r\n    <div class=\"dlg-draggable \" #myHandle>\r\n    </div>\r\n    <setupstmtItemHier-deletiondependency [itemCode]=\"itemCode\" [stmtItemCode]=\"entity.itemHierCalculateProductCostInterestEntity.itemCode\" [header]=\"header\" [statementId]=\"entity.statementId\" (onclickClose)=\"onClickClose($event)\"></setupstmtItemHier-deletiondependency>\r\n</kendo-dialog>\r\n<loader *ngIf=\"isLoading\"></loader>\r\n";

/***/ }),

/***/ 2146:
/***/ (function(module, exports) {

module.exports = "<div class=\"kendo-panel-body view-panel\" [style.height.px]=\"kpScrollHeight\">\r\n    <div class=\"fix-panel\" *ngIf=\"mode== 'View'  || mode== 'Delete'\">\r\n        <h5 class=\"h5\"> <span>Item Detail</span></h5>\r\n        <div class=\"row\">\r\n            <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                <div class=\"form-group\">\r\n                    <strong class=\"vp-title\">Item:</strong>\r\n                    <p class=\"vp-value\">{{entity.itemHierCalculateResidualsEntity.stmtItemCode}}</p>\r\n                </div>\r\n            </div>\r\n            <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                <div class=\"form-group\">\r\n                    <strong class=\"vp-title\">Description:</strong>\r\n                    <p class=\"vp-value\">{{entity.itemHierCalculateResidualsEntity.stmtItemDescription}}</p>\r\n                </div>\r\n            </div>\r\n            <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                <div class=\"form-group\">\r\n                    <strong class=\"vp-title\">Effective Date:</strong>\r\n                    <p class=\"vp-value\">{{entity.itemHierCalculateResidualsEntity.effectiveDateFormatted}}</p>\r\n                </div>\r\n            </div>\r\n            <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                <div class=\"form-group\">\r\n                    <strong class=\"vp-title\">Expiration Date:</strong>\r\n                    <p class=\"vp-value\">{{entity.itemHierCalculateResidualsEntity.expirationDateFormatted}}</p>\r\n                </div>\r\n            </div>\r\n        </div>\r\n        <div class=\"row\">\r\n            <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                <div class=\"form-group\">\r\n                    <strong class=\"vp-title\">Unit Of Measurement:</strong>\r\n                    <p class=\"vp-value\">{{entity.itemHierCalculateResidualsEntity.selectedDbLoc}}</p>\r\n                </div>\r\n            </div>\r\n        </div>\r\n        <h5 class=\"h5\"> <span>Residuals Detail</span></h5>\r\n        <div class=\"row\">\r\n            <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                <div class=\"form-group\">\r\n                    <strong class=\"vp-title\">Residuals Amount :</strong>\r\n                    <p class=\"vp-value\">{{entity.itemHierCalculateResidualsEntity.selectedSystemCode}}</p>\r\n                </div>\r\n            </div>\r\n            <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                <div class=\"form-group\">\r\n                    <strong class=\"vp-title\">Guild : </strong>\r\n                    <p class=\"vp-value\">{{entity.itemHierCalculateResidualsEntity.selectedGuild}}</p>\r\n                </div>\r\n            </div>\r\n            <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                <div class=\"form-group control-inline-row\">\r\n                    <label class=\"control control-radio radio-inline\">\r\n                        Paid\r\n                        <input type=\"radio\" name=\"paymentradio\" [(ngModel)]=\"entity.itemHierCalculateResidualsEntity.residualsPaidIndicator\" [value]=\"true\" [disabled]=\"true\" />\r\n                        <div class=\"control-indicator\"></div>\r\n                    </label>\r\n                    <label class=\"control control-radio radio-inline\">\r\n                        Accrued\r\n                        <input type=\"radio\" name=\"paymentradio\" [(ngModel)]=\"entity.itemHierCalculateResidualsEntity.residualsPaidIndicator\" [value]=\"false\" [disabled]=\"true\" />\r\n                        <div class=\"control-indicator\"></div>\r\n                    </label>\r\n                </div>\r\n            </div>\r\n            <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                <label class=\"control control-checkbox\">\r\n                    Contract Participants Only\r\n                    <input type=\"checkbox\" name=\"contractparticipantcheckbox\" [checked]=\"entity.itemHierCalculateResidualsEntity.participantIndicator\" [(ngModel)]=\"entity.itemHierCalculateResidualsEntity.participantIndicator\" [disabled]=\"true\">\r\n                    <div class=\"control-indicator\"></div>\r\n                </label>\r\n            </div>\r\n        </div>\r\n        <h5 class=\"h5\"> <span>Item Options</span></h5>\r\n        <div class=\"row\">\r\n            <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                <div class=\"form-group\">\r\n                    <label class=\"control pad0\">\r\n                        Exclude from Calculate:\r\n                    </label>\r\n                    <label class=\"control control-checkbox\">\r\n                        Yes\r\n                        <input type=\"checkbox\" name=\"excludefromcalculatecheckbox\" [checked]=\"entity.itemHierCalculateResidualsEntity.excludeFromCalcIndicator\" [(ngModel)]=\"entity.itemHierCalculateResidualsEntity.excludeFromCalcIndicator\" [disabled]=\"true\">\r\n                        <div class=\"control-indicator\"></div>\r\n                    </label>\r\n                </div>\r\n            </div>\r\n            <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                <div class=\"form-group control-inline-row\">\r\n                    <label class=\"control radio-inline pad0\">\r\n                        Results:\r\n                    </label>\r\n                    <label class=\"control control-radio radio-inline\">\r\n                        Totals\r\n                        <input type=\"radio\" name=\"resultsradio\" [(ngModel)]=\"entity.itemHierCalculateResidualsEntity.totalOnlyIndicator\" [value]=\"true\" [disabled]=\"true\" />\r\n                        <div class=\"control-indicator\"></div>\r\n                    </label>\r\n                    <label class=\"control control-radio radio-inline\">\r\n                        Detail\r\n                        <input type=\"radio\" name=\"resultsradio\" [(ngModel)]=\"entity.itemHierCalculateResidualsEntity.totalOnlyIndicator\" [value]=\"false\" [disabled]=\"true\" />\r\n                        <div class=\"control-indicator\"></div>\r\n                    </label>\r\n                </div>\r\n            </div>\r\n            <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                <div class=\"form-group\">\r\n                    <label class=\"control pad0\">\r\n                        Wizard Item:\r\n                    </label>\r\n                    <label class=\"control control-checkbox\">\r\n                        Yes\r\n                        <input type=\"checkbox\" name=\"wizarditemcheckbox\" [checked]=\"entity.itemHierCalculateResidualsEntity.wizardIndicator\" [(ngModel)]=\"entity.itemHierCalculateResidualsEntity.wizardIndicator\" [disabled]=\"true\">\r\n                        <div class=\"control-indicator\"></div>\r\n                    </label>\r\n                </div>\r\n            </div>\r\n            <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                <div class=\"form-group\">\r\n                    <strong class=\"vp-title\">Report in Schedule A column :</strong>\r\n                    <p class=\"vp-value\">{{entity.itemHierCalculateResidualsEntity.selectedSchedA}}</p>\r\n                </div>\r\n            </div>\r\n        </div>\r\n    </div>\r\n    <div class=\"ad-ed-panel\" *ngIf=\"mode== 'Add' || mode== 'Edit'\">\r\n        <h5 class=\"h5\"> <span>Item Detail</span></h5>\r\n        <div class=\"row\">\r\n            <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                <div class=\"form-group\">\r\n                    <div class=\"mask-text\">\r\n                        <input type=\"text\" name=\"itemCode\" [(ngModel)]=\"entity.itemHierCalculateResidualsEntity.stmtItemCode\" [disabled]=\"mode=='Edit'\" class=\"input-text\" maxlength=\"20\" inputfocus required />\r\n                        <label class=\"control-label\" for=\"itemtxt\">Item <span class=\"k-required\"> * </span></label>\r\n                        <i class=\"bar\"></i>\r\n                    </div>\r\n                </div>\r\n            </div>\r\n            <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                <div class=\"form-group\">\r\n                    <div class=\"mask-text\">\r\n                        <input type=\"text\" name=\"descriptiontxt\" [(ngModel)]=\"entity.itemHierCalculateResidualsEntity.stmtItemDescription\" class=\"input-text\" maxlength=\"40\" inputfocus required />\r\n                        <label class=\"control-label\" for=\"descriptiontxt\">Description <span class=\"k-required\"> * </span></label>\r\n                        <i class=\"bar\"></i>\r\n                    </div>\r\n                </div>\r\n            </div>\r\n            <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                <div class=\"form-group\">\r\n                    <div class=\"mask-text cust-text-focus\">\r\n                        <datepicker id=\"effDatePicker\" [(datepickerValue)]=\"entity.itemHierCalculateResidualsEntity.effectiveDate\" (onClear)=\"onEffectiveDateClear()\" (onChange)=\"onEffectiveDateChange($event)\" [(ngModel)]=\"entity.itemHierCalculateResidualsEntity.effectiveDateFormatted\" ngDefaultControl class=\" cust-widget\" [isDisabled]=\"mode=='Edit'\" required></datepicker>\r\n                        <label class=\"control-label\"> Effective Date <span class=\"k-required\"> * </span> </label>\r\n                        <i class=\"bar\"></i>\r\n                    </div>\r\n                </div>\r\n            </div>\r\n            <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                <div class=\"form-group\">\r\n                    <div class=\"mask-text cust-text-focus\">\r\n                        <datepicker name=\"expirationDate\" id=\"expDatePicker\" [(datepickerValue)]=\"entity.itemHierCalculateResidualsEntity.expirationDate\" (onClear)=\"onExpirationDateClear()\" (onChange)=\"onExpirationDateChange($event)\" [(ngModel)]=\"entity.itemHierCalculateResidualsEntity.expirationDateFormatted\" ngDefaultControl class=\" cust-widget\"></datepicker>\r\n                        <label class=\"control-label\"> Expiration Date </label>\r\n                        <i class=\"bar\"></i>\r\n                    </div>\r\n                </div>\r\n            </div>\r\n        </div>\r\n        <div class=\"row\">\r\n            <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                <div class=\"form-group\">\r\n                    <div class=\"mask-text\">\r\n                        <autocompletelist [(AutodataSource)]=\"autoDataSource.DbLocData\" [(selectedValue)]=\"entity.itemHierCalculateResidualsEntity.selectedDbLoc\" (onValueChange)=\"onDbLocDataChange($event)\" [istoggle]=\"'true'\" [AutoReset]=\"'true'\" class=\"cust-widget\" required></autocompletelist>\r\n                        <label class=\"control-label\">Unit Of Measurement <span class=\"k-required\"> * </span></label>\r\n                        <i class=\"bar\"></i>\r\n                    </div>\r\n                </div>\r\n            </div>\r\n        </div>\r\n        <h5 class=\"h5\"> <span>Residuals Detail</span></h5>\r\n        <div class=\"row\">\r\n            <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                <div class=\"form-group\">\r\n                    <div class=\"mask-text\">\r\n                        <autocompletelist [(AutodataSource)]=\"autoDataSource.SystemCodeData\" [(selectedValue)]=\"entity.itemHierCalculateResidualsEntity.selectedSystemCode\" (onValueChange)=\"onSystemCodeDataChange($event)\" [istoggle]=\"'true'\" [AutoReset]=\"'true'\" class=\"cust-widget\" required></autocompletelist>\r\n                        <label class=\"control-label\">Residuals Amount <span class=\"k-required\"> * </span></label>\r\n                        <i class=\"bar\"></i>\r\n                    </div>\r\n                </div>\r\n            </div>\r\n            <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                <div class=\"form-group\">\r\n                    <div class=\"mask-text\">\r\n                        <autocompletelist [(AutodataSource)]=\"autoDataSource.GuildData\" [(selectedValue)]=\"entity.itemHierCalculateResidualsEntity.selectedGuild\" (onValueChange)=\"onGuildDataChange($event)\" [istoggle]=\"'true'\" [AutoReset]=\"'true'\" class=\"cust-widget\"></autocompletelist>\r\n                        <label class=\"control-label\">Guild </label>\r\n                        <i class=\"bar\"></i>\r\n                    </div>\r\n                </div>\r\n            </div>\r\n            <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                <div class=\"form-group control-inline-row\">\r\n                    <label class=\"control control-radio radio-inline\">\r\n                        Paid\r\n                        <input type=\"radio\" name=\"paymentupdradio\" [(ngModel)]=\"entity.itemHierCalculateResidualsEntity.residualsPaidIndicator\" [value]=\"true\" />\r\n                        <div class=\"control-indicator\"></div>\r\n                    </label>\r\n                    <label class=\"control control-radio radio-inline\">\r\n                        Accrued\r\n                        <input type=\"radio\" name=\"paymentupdradio\" [(ngModel)]=\"entity.itemHierCalculateResidualsEntity.residualsPaidIndicator\" [value]=\"false\" />\r\n                        <div class=\"control-indicator\"></div>\r\n                    </label>\r\n                </div>\r\n            </div>\r\n            <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                <div class=\"form-group\">\r\n                    <label class=\"control control-checkbox\">\r\n                        Contract Participants Only\r\n                        <input type=\"checkbox\" name=\"contpartCheckbox\" [checked]=\"entity.itemHierCalculateResidualsEntity.participantIndicator\" [(ngModel)]=\"entity.itemHierCalculateResidualsEntity.participantIndicator\">\r\n                        <div class=\"control-indicator\"></div>\r\n                    </label>\r\n                </div>\r\n            </div>\r\n        </div>\r\n        <h5 class=\"h5\"> <span>Item Options</span></h5>\r\n        <div class=\"row\">\r\n            <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                <div class=\"form-group\">\r\n                    <label class=\"control pad0\">\r\n                        Exclude from Calculate :\r\n                    </label>\r\n                    <label class=\"control control-checkbox\">\r\n                        Yes\r\n                        <input type=\"checkbox\" name=\"excludeFromCalculateCheckbox\" [checked]=\"entity.itemHierCalculateResidualsEntity.excludeFromCalcIndicator\" [(ngModel)]=\"entity.itemHierCalculateResidualsEntity.excludeFromCalcIndicator\">\r\n                        <div class=\"control-indicator\"></div>\r\n                    </label>\r\n                </div>\r\n            </div>\r\n            <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                <div class=\"form-group control-inline-row\">\r\n                    <label class=\"control radio-inline pad0\">\r\n                        Results:\r\n                    </label>\r\n                    <label class=\"control control-radio radio-inline\">\r\n                        Totals\r\n                        <input type=\"radio\" name=\"resultsupdradio\" [(ngModel)]=\"entity.itemHierCalculateResidualsEntity.totalOnlyIndicator\" [value]=\"true\" />\r\n                        <div class=\"control-indicator\"></div>\r\n                    </label>\r\n                    <label class=\"control control-radio radio-inline\">\r\n                        Detail\r\n                        <input type=\"radio\" name=\"resultsupdradio\" [(ngModel)]=\"entity.itemHierCalculateResidualsEntity.totalOnlyIndicator\" [value]=\"false\" />\r\n                        <div class=\"control-indicator\"></div>\r\n                    </label>\r\n                </div>\r\n            </div>\r\n            <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                <div class=\"form-group\">\r\n                    <label class=\"control pad0\">\r\n                        Wizard Item :\r\n                    </label>\r\n                    <label class=\"control control-checkbox\">\r\n                        Yes\r\n                        <input type=\"checkbox\" name=\"wizardItemCheckbox\" [checked]=\"entity.itemHierCalculateResidualsEntity.wizardIndicator\" [(ngModel)]=\"entity.itemHierCalculateResidualsEntity.wizardIndicator\" [disabled]=\"entity.contractId>10\">\r\n                        <div class=\"control-indicator\"></div>\r\n                    </label>\r\n                </div>\r\n            </div>\r\n            <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                <div class=\"form-group\">\r\n                    <div class=\"mask-text\">\r\n                        <autocompletelist [(AutodataSource)]=\"autoDataSource.SchedATypeData\" [(selectedValue)]=\"entity.itemHierCalculateResidualsEntity.selectedSchedA\" (onValueChange)=\"onSchedAtypeDataChange($event)\" [istoggle]=\"'true'\" [AutoReset]=\"'true'\" class=\"cust-widget\" [Disabled]=\"true\" ></autocompletelist>\r\n                        <label class=\"control-label\">Report in Schedule A column </label>\r\n                        <i class=\"bar\"></i>\r\n                    </div>\r\n                </div>\r\n            </div>\r\n        </div>\r\n    </div>\r\n</div>\r\n<div class=\"kendo-panel-footer text-right\" *ngIf=\"mode== 'View'  || mode== 'Delete'\">\r\n    <deletecancelbuttonpanel *ngIf=\"mode== 'Delete'\" (onOkClick)=\"onClickDelete()\" (onCancelClick)=\"closeChild()\"></deletecancelbuttonpanel>\r\n</div>\r\n<div class=\"kendo-panel-footer\" *ngIf=\"mode== 'Add' || mode== 'Edit'\">\r\n    <div class=\"inline-control text-right\">\r\n        <div class=\"inline-group\">\r\n            <button (click)=\"onClickClear()\" kendoButton [primary]=\"true\" class=\"k-button\">Clear</button>\r\n        </div>\r\n        <div class=\"inline-group\">\r\n            <savecancelbuttonpanel [disableSaveButton]=\"(!entity.itemHierCalculateResidualsEntity.stmtItemCode || !entity.itemHierCalculateResidualsEntity.stmtItemDescription|| !entity.itemHierCalculateResidualsEntity.effectiveDateFormatted|| !entity.itemHierCalculateResidualsEntity.selectedDbLoc|| !entity.itemHierCalculateResidualsEntity.selectedSystemCode )\" (onSaveClick)=\"onClickSave()\" (onCancelClick)=\"closeChild()\"></savecancelbuttonpanel>\r\n        </div>\r\n    </div>\r\n</div>\r\n<kendo-dialog title=\"Item Deletion - Dependency List\" *ngIf=\"showDependency\" (close)=\"onClickClose()\" class=\"cust-kendo-dialog edit-dialog lg-dialog\" [ngDraggable]=\"draggable\" [handle]=\"myHandle\">\r\n    <div class=\"dlg-draggable \" #myHandle>\r\n    </div>\r\n    <setupstmtItemHier-deletiondependency [itemCode]=\"itemCode\" [stmtItemCode]=\"entity.itemHierCalculateResidualsEntity.stmtItemCode\" [header]=\"header\" [statementId]=\"entity.statementId\" (onclickClose)=\"onClickClose($event)\"></setupstmtItemHier-deletiondependency>\r\n</kendo-dialog>\r\n<loader *ngIf=\"isLoading\"></loader>";

/***/ }),

/***/ 2147:
/***/ (function(module, exports) {

module.exports = "<div class=\"kendo-panel-body view-panel\" [style.height.px]=\"kpScrollHeight\">\r\n    <div class=\"fix-panel\" *ngIf=\"mode== 'View'  || mode== 'Delete'\">\r\n        <div class=\"Payee Detail\">\r\n            <h5 class=\"h5\"> <span>Item Detail</span></h5>\r\n            <div class=\"row\">\r\n                <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                    <div class=\"form-group\">\r\n                        <strong class=\"vp-title\">Item:</strong>\r\n                        <p class=\"vp-value\">{{entity.itemHierCalculateTermDealShareEntity.stmtItemCode}}</p>\r\n                    </div>\r\n                </div>\r\n                <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                    <div class=\"form-group\">\r\n                        <strong class=\"vp-title\">Description:</strong>\r\n                        <p class=\"vp-value\">{{entity.itemHierCalculateTermDealShareEntity.stmtItemDescription}}</p>\r\n                    </div>\r\n                </div>\r\n                <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                    <div class=\"form-group\">\r\n                        <strong class=\"vp-title\">Effective Date:</strong>\r\n                        <p class=\"vp-value\">{{entity.itemHierCalculateTermDealShareEntity.effectiveDateFormatted}}</p>\r\n                    </div>\r\n                </div>\r\n                <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                    <div class=\"form-group\">\r\n                        <strong class=\"vp-title\">Expiration Date:</strong>\r\n                        <p class=\"vp-value\">{{entity.itemHierCalculateTermDealShareEntity.expirationDateFormatted}}</p>\r\n                    </div>\r\n                </div>\r\n            </div>\r\n            <div class=\"row\">\r\n                <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                    <div class=\"form-group\">\r\n                        <strong class=\"vp-title\">Unit Of Measurement:</strong>\r\n                        <p class=\"vp-value\">{{entity.itemHierCalculateTermDealShareEntity.selectedDbLoc}}</p>\r\n                    </div>\r\n                </div>\r\n            </div>\r\n            <h5 class=\"h5\"> <span>Item Options</span></h5>\r\n            <div class=\"row\">\r\n                <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                    <div class=\"form-group\">\r\n                        <label class=\"control pad0\">\r\n                            Exclude from Calculate:\r\n                        </label>\r\n                        <label class=\"control control-checkbox\">\r\n                            Yes\r\n                            <input type=\"checkbox\" name=\"excludefromcalculatecheckbox\" [checked]=\"entity.itemHierCalculateTermDealShareEntity.excludeFromCalcIndicator\" [(ngModel)]=\"entity.itemHierCalculateTermDealShareEntity.excludeFromCalcIndicator\" [disabled]=\"true\">\r\n                            <div class=\"control-indicator\"></div>\r\n                        </label>\r\n                    </div>\r\n                </div>\r\n                <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                    <div class=\"form-group control-inline-row\">\r\n                        <label class=\"control radio-inline pad0\">\r\n                            Results:\r\n                        </label>\r\n                        <label class=\"control control-radio radio-inline\">\r\n                            Totals\r\n                            <input type=\"radio\" name=\"resultsradio\" [(ngModel)]=\"entity.itemHierCalculateTermDealShareEntity.totalOnlyIndicator\" [value]=\"true\" [disabled]=\"true\" />\r\n                            <div class=\"control-indicator\"></div>\r\n                        </label>\r\n                        <label class=\"control control-radio radio-inline\">\r\n                            Detail\r\n                            <input type=\"radio\" name=\"resultsradio\" [(ngModel)]=\"entity.itemHierCalculateTermDealShareEntity.totalOnlyIndicator\" [value]=\"false\" [disabled]=\"true\" />\r\n                            <div class=\"control-indicator\"></div>\r\n                        </label>\r\n                    </div>\r\n                </div>\r\n                <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                    <div class=\"form-group\">\r\n                        <label class=\"control pad0\">\r\n                            Wizard Item:\r\n                        </label>\r\n                        <label class=\"control control-checkbox\">\r\n                            Yes\r\n                            <input type=\"checkbox\" name=\"wizarditemcheckbox\" [checked]=\"entity.itemHierCalculateTermDealShareEntity.wizardIndicator\" [(ngModel)]=\"entity.itemHierCalculateTermDealShareEntity.wizardIndicator\" [disabled]=\"true\">\r\n                            <div class=\"control-indicator\"></div>\r\n                        </label>\r\n                    </div>\r\n                </div>\r\n                <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                    <strong class=\"vp-title\">Report in Schedule A column :</strong>\r\n                    <p class=\"vp-value\">{{entity.itemHierCalculateTermDealShareEntity.selectedSchedA}}</p>\r\n                </div>\r\n            </div>\r\n            <div class=\"row\">\r\n                <div class=\"col-xs-12\">\r\n                    <gridview *ngIf=\"gridData\" [config]=\"config\" [columns]=\"GridModel\" [state]=\"state\" (resetFilter)=\"resetFilter()\" (dataStateChange)=\"dataStateChange($event)\"></gridview>\r\n                </div>\r\n            </div>\r\n        </div>\r\n    </div>\r\n    <div class=\"ad-ed-panel\" *ngIf=\"mode== 'Add' || mode== 'Edit'\">\r\n        <h5 class=\"h5\"> <span>Item Detail</span></h5>\r\n        <div class=\"row\">\r\n            <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                <div class=\"form-group\">\r\n                    <div class=\"mask-text\">\r\n                        <input type=\"text\" name=\"itemCode\" [(ngModel)]=\"entity.itemHierCalculateTermDealShareEntity.stmtItemCode\" [disabled]=\"mode=='Edit'\" class=\"input-text\" maxlength=\"20\" inputfocus required />\r\n                        <label class=\"control-label\" for=\"itemtxt\">Item <span class=\"k-required\"> * </span></label>\r\n                        <i class=\"bar\"></i>\r\n                    </div>\r\n                </div>\r\n            </div>\r\n            <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                <div class=\"form-group\">\r\n                    <div class=\"mask-text\">\r\n                        <input type=\"text\" name=\"descriptiontxt\" [(ngModel)]=\"entity.itemHierCalculateTermDealShareEntity.stmtItemDescription\" class=\"input-text\" maxlength=\"40\" inputfocus required />\r\n                        <label class=\"control-label\" for=\"descriptiontxt\"> Description <span class=\"k-required\"> * </span></label>\r\n                        <i class=\"bar\"></i>\r\n                    </div>\r\n                </div>\r\n            </div>\r\n            <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                <div class=\"form-group\">\r\n                    <div class=\"mask-text cust-text-focus\">\r\n                        <datepicker id=\"effDatePicker\" [(datepickerValue)]=\"entity.itemHierCalculateTermDealShareEntity.effectiveDate\" (onClear)=\"onEffectiveDateClear()\" (onChange)=\"onEffectiveDateChange($event)\" [(ngModel)]=\"entity.itemHierCalculateTermDealShareEntity.effectiveDateFormatted\" ngDefaultControl class=\" cust-widget\" [isDisabled]=\"mode=='Edit'\" required></datepicker>\r\n                        <label class=\"control-label\"> Effective Date <span class=\"k-required\"> * </span> </label>\r\n                        <i class=\"bar\"></i>\r\n                    </div>\r\n                </div>\r\n            </div>\r\n            <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                <div class=\"form-group\">\r\n                    <div class=\"mask-text cust-text-focus\">\r\n                        <datepicker name=\"expirationDate\" id=\"expDatePicker\" [(datepickerValue)]=\"entity.itemHierCalculateTermDealShareEntity.expirationDate\" (onClear)=\"onExpirationDateClear()\" (onChange)=\"onExpirationDateChange($event)\" [(ngModel)]=\"entity.itemHierCalculateTermDealShareEntity.expirationDateFormatted\" ngDefaultControl class=\" cust-widget\"></datepicker>\r\n                        <label class=\"control-label\"> Expiration Date </label>\r\n                        <i class=\"bar\"></i>\r\n                    </div>\r\n                </div>\r\n            </div>\r\n        </div>\r\n        <div class=\"row\">\r\n            <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                <div class=\"form-group\">\r\n                    <div class=\"mask-text\">\r\n                        <autocompletelist [(AutodataSource)]=\"autoDataSource.DbLocData\" [(selectedValue)]=\"entity.itemHierCalculateTermDealShareEntity.selectedDbLoc\" (onValueChange)=\"DbLocDataDataChange($event)\" [istoggle]=\"'true'\" [AutoReset]=\"'true'\" class=\"cust-widget\" required></autocompletelist>\r\n                        <label class=\"control-label\">Unit Of Measurement <span class=\"k-required\"> * </span></label>\r\n                        <i class=\"bar\"></i>\r\n                    </div>\r\n                </div>\r\n            </div>\r\n        </div>\r\n        <div class=\"row\">\r\n            <h5 class=\"h5\"> <span>Item Options</span></h5>\r\n            <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                <div class=\"form-group\">\r\n                    <label class=\"control pad0\">\r\n                        Exclude from Calculate:\r\n                    </label>\r\n                    <label class=\"control control-checkbox\">\r\n                        Yes\r\n                        <input type=\"checkbox\" name=\"excludeFromCalculateCheckbox\" [checked]=\"entity.itemHierCalculateTermDealShareEntity.excludeFromCalcIndicator\" [(ngModel)]=\"entity.itemHierCalculateTermDealShareEntity.excludeFromCalcIndicator\">\r\n                        <div class=\"control-indicator\"></div>\r\n                    </label>\r\n                </div>\r\n            </div>\r\n            <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                <div class=\"form-group control-inline-row\">\r\n                    <label class=\"control radio-inline pad0\">\r\n                        Results:\r\n                    </label>\r\n                    <label class=\"control control-radio radio-inline\">\r\n                        Totals\r\n                        <input type=\"radio\" name=\"resultsupdradio\" [(ngModel)]=\"entity.itemHierCalculateTermDealShareEntity.totalOnlyIndicator\" [value]=\"true\" />\r\n                        <div class=\"control-indicator\"></div>\r\n                    </label>\r\n                    <label class=\"control control-radio radio-inline\">\r\n                        Detail\r\n                        <input type=\"radio\" name=\"resultsradio\" [(ngModel)]=\"entity.itemHierCalculateTermDealShareEntity.totalOnlyIndicator\" [value]=\"false\" />\r\n                        <div class=\"control-indicator\"></div>\r\n                    </label>\r\n                </div>\r\n            </div>\r\n            <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                <div class=\"form-group\">\r\n                    <label class=\"control pad0\">\r\n                        Wizard Item :\r\n                    </label>\r\n                    <label class=\"control control-checkbox\">\r\n                        Yes\r\n                        <input type=\"checkbox\" name=\"wizardItemCheckbox\" [checked]=\"entity.itemHierCalculateTermDealShareEntity.wizardIndicator\" [(ngModel)]=\"entity.itemHierCalculateTermDealShareEntity.wizardIndicator\" [disabled]=\"entity.contractId>10\">\r\n                        <div class=\"control-indicator\"></div>\r\n                    </label>\r\n                </div>\r\n            </div>\r\n            <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                <div class=\"form-group\">\r\n                    <div class=\"mask-text\">\r\n                        <autocompletelist [(AutodataSource)]=\"autoDataSource.SchedATypeData\" [(selectedValue)]=\"entity.itemHierCalculateTermDealShareEntity.selectedSchedA\" (onValueChange)=\"onSchedAtypeDataChange($event)\" [istoggle]=\"'true'\" [AutoReset]=\"'true'\" class=\"cust-widget\" [Disabled]=\"true\"></autocompletelist>\r\n                        <label class=\"control-label\">Report in Schedule A column </label>\r\n                        <i class=\"bar\"></i>\r\n                    </div>\r\n                </div>\r\n            </div>\r\n        </div>\r\n        <div class=\"row\">\r\n            <div class=\"col-xs-12\">\r\n                <gridviewcomplex *ngIf=\"gridData\" [config]=\"config\" [columns]=\"GridModel\" [state]=\"state\" [selectAll]=\"'true'\" [(mySelection)]=\"mySelection\" (onMultiSelect)=\"onMultiselect($event)\" (resetFilter)=\"resetFilter()\" (dataStateChange)=\"dataStateChange($event)\"></gridviewcomplex>\r\n            </div>\r\n        </div>\r\n    </div>\r\n</div>\r\n<div class=\"kendo-panel-footer text-right\" *ngIf=\"mode== 'View'  || mode== 'Delete'\">\r\n    <deletecancelbuttonpanel *ngIf=\"mode== 'Delete'\" (onOkClick)=\"onClickDelete()\" (onCancelClick)=\"closeChild()\"></deletecancelbuttonpanel>\r\n</div>\r\n<div class=\"kendo-panel-footer text-right\" *ngIf=\"mode== 'Add' || mode== 'Edit'\">\r\n    <savecancelbuttonpanel [disableSaveButton]=\"(!entity.itemHierCalculateTermDealShareEntity.stmtItemCode || !entity.itemHierCalculateTermDealShareEntity.stmtItemDescription|| !entity.itemHierCalculateTermDealShareEntity.effectiveDateFormatted|| !entity.itemHierCalculateTermDealShareEntity.selectedDbLoc)\" (onSaveClick)=\"onClickSave()\" (onCancelClick)=\"closeChild()\"></savecancelbuttonpanel>\r\n</div>\r\n<kendo-dialog title=\"Item Deletion - Dependency List\" *ngIf=\"showDependency\" (close)=\"onClickClose()\" class=\"cust-kendo-dialog edit-dialog lg-dialog\" [ngDraggable]=\"draggable\" [handle]=\"myHandle\">\r\n    <div class=\"dlg-draggable \" #myHandle>\r\n    </div>\r\n    <setupstmtItemHier-deletiondependency [itemCode]=\"itemCode\" [stmtItemCode]=\"entity.itemHierCalculateTermDealShareEntity.stmtItemCode\" [header]=\"header\" [statementId]=\"entity.statementId\" (onclickClose)=\"onClickClose($event)\"></setupstmtItemHier-deletiondependency>\r\n</kendo-dialog>\r\n<loader *ngIf=\"isLoading\"></loader>";

/***/ }),

/***/ 2150:
/***/ (function(module, exports) {

module.exports = "<div class=\"kendo-panel-body view-panel\" [style.height.px]=\"kpScrollHeight\">\r\n    <div class=\"fix-panel\" *ngIf=\"mode== 'View'  || mode== 'Delete'\">\r\n        <h5 class=\"h5\"> <span> Items Detail </span></h5>\r\n        <div class=\"row\">\r\n            <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                <div class=\"form-group\">\r\n                    <strong class=\"vp-title\"> Item Code:</strong>\r\n                    <p class=\"vp-value\">{{entity.itemHierarchyDueEntity.statementItemCode}}</p>\r\n                </div>\r\n            </div>\r\n            <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                <div class=\"form-group\">\r\n                    <strong class=\"vp-title\">Description:</strong>\r\n                    <p class=\"vp-value\">{{entity.itemHierarchyDueEntity.statementItemDescription}}</p>\r\n                </div>\r\n            </div>\r\n            <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                <div class=\"form-group\">\r\n                    <strong class=\"vp-title\">Effective Date:</strong>\r\n                    <p class=\"vp-value\">{{entity.itemHierarchyDueEntity.effectiveDateFormatted}}</p>\r\n                </div>\r\n            </div>\r\n            <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                <div class=\"form-group\">\r\n                    <strong class=\"vp-title\">Expiration Date:</strong>\r\n                    <p class=\"vp-value\">{{entity.itemHierarchyDueEntity.expirationDateFormatted}}</p>\r\n                </div>\r\n            </div>\r\n        </div>\r\n        <div class=\"row\">\r\n            <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                <div class=\"form-group\">\r\n                    <strong class=\"vp-title\">Item Category:</strong>\r\n                    <p class=\"vp-value\">{{entity.itemHierarchyDueEntity.itemCategoryDesc}}</p>\r\n                </div>\r\n            </div>\r\n            <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                <div class=\"form-group\">\r\n                    <strong class=\"vp-title\">Unit of Measurement:</strong>\r\n                    <p class=\"vp-value\">{{entity.itemHierarchyDueEntity.dbLocationDesc}}</p>\r\n                </div>\r\n            </div>\r\n        </div>\r\n        <h5 class=\"h5\"> <span> Get Due Detail </span></h5>\r\n        <div class=\" row\">\r\n            <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                <div class=\"form-group control-inline-row\">\r\n                    <label class=\"control control-radio radio-inline\">\r\n                        Advance\r\n                        <input type=\"radio\" name=\"advbonusIndicator\" [(ngModel)]=\"entity.itemHierarchyDueEntity.advbonusIndicator\" [disabled]=\"true\" [value]=\"true\" />\r\n                        <div class=\"control-indicator\"></div>\r\n                    </label>\r\n                    <label class=\"control control-radio radio-inline\">\r\n                        Bonus\r\n                        <input type=\"radio\" name=\"advbonusIndicator\" [(ngModel)]=\"entity.itemHierarchyDueEntity.advbonusIndicator\" [disabled]=\"true\" [value]=\"false\" />\r\n                        <div class=\"control-indicator\"></div>\r\n                    </label>\r\n                </div>\r\n            </div>\r\n            <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                <div class=\"form-group\">\r\n                    <strong class=\"vp-title\">Advance Type:</strong>\r\n                    <p class=\"vp-value\">{{entity.itemHierarchyDueEntity.advancetypeDesc}}</p>\r\n                </div>\r\n            </div>\r\n        </div>\r\n        <h5 class=\"h5\"> <span> Items Options </span></h5>\r\n        <div class=\"row\">\r\n            <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                <strong class=\"vp-title\">Report in Schedule A column :</strong>\r\n                <p class=\"vp-value\">{{entity.itemHierarchyDueEntity.scheduleDesc}}</p>\r\n            </div>\r\n            <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                <div class=\"form-group\">\r\n                    <label class=\"control control-checkbox\">\r\n                        Exclude from Calculate\r\n                        <input type=\"checkbox\" disabled name=\"excludefromcalcIndicator\" [checked]=\"entity.itemHierarchyDueEntity.excludefromcalcIndicator\" [(ngModel)]=\"entity.itemHierarchyDueEntity.excludefromcalcIndicator\">\r\n                        <div class=\"control-indicator\"></div>\r\n                    </label>\r\n                </div>\r\n            </div>\r\n            <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                <div class=\"form-group control-inline-row\">\r\n                    <label class=\"control control-radio radio-inline\">\r\n                        Totals\r\n                        <input type=\"radio\" name=\"totalonlyIndicator\" [(ngModel)]=\"entity.itemHierarchyDueEntity.totalonlyIndicator\" [disabled]=\"true\" [value]=\"true\" />\r\n                        <div class=\"control-indicator\"></div>\r\n                    </label>\r\n                    <label class=\"control control-radio radio-inline\">\r\n                        Detail\r\n                        <input type=\"radio\" name=\"totalonlyIndicator\" [(ngModel)]=\"entity.itemHierarchyDueEntity.totalonlyIndicator\" [disabled]=\"true\" [value]=\"false\" />\r\n                        <div class=\"control-indicator\"></div>\r\n                    </label>\r\n                </div>\r\n            </div>\r\n            <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                <div class=\"form-group\">\r\n                    <label class=\"control control-checkbox\">\r\n                        Wizard Item\r\n                        <input type=\"checkbox\" disabled name=\"wizardIndicator\" [checked]=\"entity.itemHierarchyDueEntity.wizardIndicator\" [(ngModel)]=\"entity.itemHierarchyDueEntity.wizardIndicator\">\r\n                        <div class=\"control-indicator\"></div>\r\n                    </label>\r\n                </div>\r\n            </div>\r\n\r\n        </div>\r\n    </div>\r\n    <div class=\"ad-ed-panel\" *ngIf=\"mode== 'Add' || mode== 'Edit'\">\r\n        <h5 class=\"h5\"> <span> Items Detail </span></h5>\r\n        <div class=\"row\">\r\n            <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                <div class=\"form-group\">\r\n                    <div class=\"mask-text\">\r\n                        <input name=\"dueitemCode\" type=\"text\" #dueitemCode=\"ngModel\" [(ngModel)]=\"entity.itemHierarchyDueEntity.statementItemCode\" maxlength=\"20\" [disabled]=\"mode=='Edit'\" inputfocus required />\r\n                        <label class=\"control-label\">Item Code <span class=\"k-required\">*</span></label>\r\n                        <i class=\"bar\"></i>\r\n                    </div>\r\n                </div>\r\n            </div>\r\n            <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                <div class=\"form-group\">\r\n                    <div class=\"mask-text\">\r\n                        <input name=\"itemCode\" type=\"text\" #itemCode=\"ngModel\" [(ngModel)]=\"entity.itemHierarchyDueEntity.statementItemDescription\" maxlength=\"40\" inputfocus required />\r\n                        <label class=\"control-label\">Description <span class=\"k-required\">*</span></label>\r\n                        <i class=\"bar\"></i>\r\n                    </div>\r\n                </div>\r\n            </div>\r\n            <div class=\"col-xs-12 col-md-3\">\r\n                <div class=\"form-group\">\r\n                    <div class=\"mask-text cust-text-focus\">\r\n                        <datepicker id=\"EffectiveDate\" [(datepickerValue)]=\"entity.itemHierarchyDueEntity.effectiveDate\" (onChange)=\"onChangeEffectiveDate($event)\" (onClear)=\"onClearEffectiveDate($event)\" [(ngModel)]=\"entity.itemHierarchyDueEntity.effectiveDateFormatted\" ngDefaultControl name=\"EffectiveDate\" class=\"cust-widget\" [isDisabled]=\"mode=='Edit'\" required></datepicker>\r\n                        <label class=\"control-label\">Effective Date <span class=\"k-required\">*</span></label>\r\n                        <i class=\"bar\"></i>\r\n                    </div>\r\n                </div>\r\n            </div>\r\n            <div class=\"col-xs-12 col-md-3\">\r\n                <div class=\"form-group\">\r\n                    <div class=\"mask-text cust-text-focus\">\r\n                        <datepicker id=\"ExpirationDate\" [(datepickerValue)]=\"entity.itemHierarchyDueEntity.expirationDate\" (onChange)=\"onChangeExpirationDate($event)\" (onClear)=\"onClearExpirationDate($event)\" [(ngModel)]=\"entity.itemHierarchyDueEntity.expirationDateFormatted\" ngDefaultControl name=\"ExpirationDate\" class=\"cust-widget\"></datepicker>\r\n                        <label class=\"control-label\">Expiration Date </label>\r\n                        <i class=\"bar\"></i>\r\n                    </div>\r\n                </div>\r\n            </div>\r\n        </div>\r\n        <div class=\" row\">\r\n            <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                <div class=\"form-group\">\r\n                    <div class=\"mask-text\">\r\n                        <autocompletelist [(AutodataSource)]=\"autoDataSource.itemcategoryList\" [(selectedValue)]=\"entity.itemHierarchyDueEntity.itemCategoryDesc\" (onValueChange)=\"onItemcategoryChange($event)\" [istoggle]=\"'true'\" [AutoReset]=\"'true'\" class=\"cust-widget\"></autocompletelist>\r\n                        <label class=\"control-label\">Item Category <span class=\"k-required\">*</span> </label>\r\n                        <i class=\"bar\"></i>\r\n                    </div>\r\n                </div>\r\n            </div>\r\n            <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                <div class=\"form-group\">\r\n                    <div class=\"mask-text\">\r\n                        <autocompletelist [(AutodataSource)]=\"autoDataSource.unitofMeasurementList\" [(selectedValue)]=\"entity.itemHierarchyDueEntity.dbLocationDesc\" (onValueChange)=\"onUnitofMeasurementChange($event)\" [istoggle]=\"'true'\" [AutoReset]=\"'true'\" class=\"cust-widget\"></autocompletelist>\r\n                        <label class=\"control-label\">Unit Of Measurement <span class=\"k-required\">*</span></label>\r\n                        <i class=\"bar\"></i>\r\n                    </div>\r\n                </div>\r\n            </div>\r\n        </div>\r\n        <h5 class=\"h5\"> <span> Get Due Detail </span></h5>\r\n        <div class=\"row\">\r\n            <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                <div class=\"form-group control-inline-row\">\r\n                    <label class=\"control control-radio radio-inline\">\r\n                        Advance\r\n                        <input type=\"radio\" name=\"advbonusIndicator\" [(ngModel)]=\"entity.itemHierarchyDueEntity.advbonusIndicator\" [value]=\"true\">\r\n                        <div class=\"control-indicator\"></div>\r\n                    </label>\r\n                    <label class=\"control control-radio radio-inline\">\r\n                        Bonus\r\n                        <input type=\"radio\" name=\"advbonusIndicator\" [(ngModel)]=\"entity.itemHierarchyDueEntity.advbonusIndicator\" [value]=\"false\" (click)=\"onBonusClick()\">\r\n                        <div class=\"control-indicator\"></div>\r\n                    </label>\r\n                </div>\r\n            </div>\r\n            <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                <div class=\"form-group\">\r\n                    <div class=\"mask-text\">\r\n                        <autocompletelist name=\"advanceType\" [(AutodataSource)]=\"autoDataSource.advancetypeList\" [(selectedValue)]=\"entity.itemHierarchyDueEntity.advancetypeDesc\" (onValueChange)=\"onAdvancetypeChange($event)\" [istoggle]=\"'true'\" [AutoReset]=\"'true'\" class=\"cust-widget\" [Disabled]=\"!entity.itemHierarchyDueEntity.advbonusIndicator\"></autocompletelist>\r\n                        <label class=\"control-label\">Advance Type </label>\r\n                        <i class=\"bar\"></i>\r\n                    </div>\r\n                </div>\r\n            </div>\r\n        </div>\r\n        <h5 class=\"h5\"> <span> Items Options </span></h5>\r\n        <div class=\"row\">\r\n            <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                <div class=\"form-group\">\r\n                    <div class=\"mask-text\">\r\n                        <autocompletelist [(AutodataSource)]=\"autoDataSource.scheduleAList\" [(selectedValue)]=\"entity.itemHierarchyDueEntity.scheduleDesc\" (onValueChange)=\"onScheduleAChange($event)\" [istoggle]=\"'true'\" [AutoReset]=\"'true'\" class=\"cust-widget\" [Disabled]=\"true\"></autocompletelist>\r\n                        <label class=\"control-label\">Report in Schedule A column </label>\r\n                        <i class=\"bar\"></i>\r\n                    </div>\r\n                </div>\r\n            </div>\r\n            <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                <div class=\"form-group\">\r\n                    <label class=\"control pad0\">\r\n                        Exclude from Calculate:\r\n                    </label>\r\n                    <label class=\"control control-checkbox checkbox-inline\">\r\n                        Yes\r\n                        <input type=\"checkbox\" name=\"excludefromcalcIndicator\" [checked]=\"entity.itemHierarchyDueEntity.excludefromcalcIndicator\" [(ngModel)]=\"entity.itemHierarchyDueEntity.excludefromcalcIndicator\">\r\n                        <div class=\"control-indicator\"></div>\r\n                    </label>\r\n                </div>\r\n            </div>\r\n            <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                <div class=\"form-group control-inline-row\">\r\n                    <label class=\"control control-radio radio-inline\">\r\n                        Total\r\n                        <input type=\"radio\" name=\"totalonlyIndicator\" [(ngModel)]=\"entity.itemHierarchyDueEntity.totalonlyIndicator\" [disabled]=\"true\" [value]=\"true\">\r\n                        <div class=\"control-indicator\"></div>\r\n                    </label>\r\n                    <label class=\"control control-radio radio-inline\">\r\n                        Details\r\n                        <input type=\"radio\" name=\"totalonlyIndicator\" [(ngModel)]=\"entity.itemHierarchyDueEntity.totalonlyIndicator\" [disabled]=\"true\" [value]=\"false\">\r\n                        <div class=\"control-indicator\"></div>\r\n                    </label>\r\n                </div>\r\n            </div>\r\n            <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                <div class=\"form-group\">\r\n                    <label class=\"control control-checkbox\">\r\n                        Wizard Item\r\n                        <input type=\"checkbox\" name=\"wizardIndicator\" [checked]=\"entity.itemHierarchyDueEntity.wizardIndicator\" [(ngModel)]=\"entity.itemHierarchyDueEntity.wizardIndicator\" [disabled]=\"entity.contractId>10\">\r\n                        <div class=\"control-indicator\"></div>\r\n                    </label>\r\n                </div>\r\n            </div>\r\n        </div>\r\n    </div>\r\n</div>\r\n<div class=\"kendo-panel-footer\" *ngIf=\"mode== 'View'  || mode== 'Delete'\">\r\n    <div class=\"text-right\" *ngIf=\"mode == 'Delete'\">\r\n        <deletecancelbuttonpanel (onOkClick)=\"onClickDelete()\" (onCancelClick)=\"closeChild()\"></deletecancelbuttonpanel>\r\n    </div>\r\n</div>\r\n<div class=\"kendo-panel-footer\" *ngIf=\"mode== 'Add' || mode== 'Edit'\">\r\n    <savecancelbuttonpanel [disableSaveButton]=\"!entity.itemHierarchyDueEntity.statementItemCode ||  !entity.itemHierarchyDueEntity.statementItemDescription || !entity.itemHierarchyDueEntity.effectiveDateFormatted || !entity.itemHierarchyDueEntity.dbLocationDesc|| !entity.itemHierarchyDueEntity.itemCategoryDesc||disableSaveButton \" (onSaveClick)=\"onClickSave()\" (onCancelClick)=\"closeChild()\"></savecancelbuttonpanel>\r\n</div>\r\n<kendo-dialog title=\"Item Deletion - Dependency List\" *ngIf=\"showDependency\" (close)=\"onClickClose()\" class=\"cust-kendo-dialog edit-dialog lg-dialog\" [ngDraggable]=\"draggable\" [handle]=\"myHandle\">\r\n    <div class=\"dlg-draggable \" #myHandle>\r\n    </div>\r\n    <setupstmtItemHier-deletiondependency [itemCode]=\"itemCode\" [stmtItemCode]=\"entity.itemHierarchyDueEntity.statementItemCode\" [header]=\"header\" [statementId]=\"entity.statementId\" (onclickClose)=\"onClickClose($event)\"></setupstmtItemHier-deletiondependency>\r\n</kendo-dialog>\r\n<loader *ngIf=\"isLoading\"></loader>\r\n\r\n";

/***/ }),

/***/ 2151:
/***/ (function(module, exports) {

module.exports = "<div class=\"kendo-panel-body view-panel\" [style.height.px]=\"kpScrollHeight\">\r\n    <div class=\"fix-panel\" *ngIf=\"mode== 'View'  || mode== 'Delete'\">\r\n        <h5 class=\"h5\"> <span>Select Existing Event or New ?</span></h5>\r\n        <div class=\" row\">\r\n            <div class=\"col-xs-6 col-sm-3\">\r\n                <label class=\"control control-radio\">\r\n                    Search thru only events for this Statement\r\n                    <input type=\"radio\" name=\"selectionIndicator\" [(ngModel)]=\"entity.itemHierEventEntity.selectionIndicator\" [disabled]=\"true\" [value]=\"'STMT'\" />\r\n                    <div class=\"control-indicator\"></div>\r\n                </label>\r\n            </div>\r\n            <div class=\"col-xs-6 col-sm-3 \">\r\n                <label class=\"control control-radio\">\r\n                    New event for this Statement\r\n                    <input type=\"radio\" name=\"selectionIndicator\" [(ngModel)]=\"entity.itemHierEventEntity.selectionIndicator\" [disabled]=\"true\" [value]=\"'NEW'\" />\r\n                    <div class=\"control-indicator\"></div>\r\n                </label>\r\n            </div>\r\n        </div>\r\n        <h5 class=\"h5\"> <span> Event Detail</span></h5>\r\n        <div class=\" row\">\r\n            <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                <strong class=\"vp-title\">Event Code :</strong>\r\n                <p class=\"vp-value\">{{entity.itemHierEventEntity.eventCode}}</p>\r\n            </div>\r\n            <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                <strong class=\"vp-title\">Event Description:</strong>\r\n                <p class=\"vp-value\">{{entity.itemHierEventEntity.eventDescription}}</p>\r\n            </div>\r\n            <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                <strong class=\"vp-title\">Event Type:</strong>\r\n                <p class=\"vp-value\">{{entity.itemHierEventEntity.eventTypeDescription}}</p>\r\n            </div>\r\n            <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                <strong class=\"vp-title\">Event Frequency :</strong>\r\n                <p class=\"vp-value\">{{entity.itemHierEventEntity.eventFrequencyDescription}}</p>\r\n            </div>\r\n        </div>\r\n        <div class=\" row\">\r\n            <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                <strong class=\"vp-title\">Every:</strong>\r\n                <p class=\"vp-value\">{{entity.itemHierEventEntity.everyNumber}}</p>\r\n            </div>\r\n        </div>\r\n        <h5 class=\"h5\"> <span> Event Expression</span></h5>\r\n        <div class=\" row\">\r\n            <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                <strong class=\"vp-title\">Event Expression :</strong>\r\n                <p class=\"vp-value\">{{entity.itemHierEventEntity.expressionDescription}}</p>\r\n            </div>\r\n        </div>\r\n    </div>\r\n    <div class=\"ad-ed-panel\" *ngIf=\"mode== 'Add' || mode== 'Edit'\">\r\n        <h5 class=\"h5\"> <span> Select Existing Event or New ? </span></h5>\r\n        <div class=\"row\">\r\n            <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                <div class=\"form-group\">\r\n                    <label class=\"control control-radio radio-inline\">\r\n                        Search thru only events for this Statement\r\n                        <input type=\"radio\" name=\"selectionIndicator\" [(ngModel)]=\"entity.itemHierEventEntity.selectionIndicator\" [disabled]=\"mode=='Edit'\" [value]=\"'STMT'\" (click)=\"onEventRadioChange($event)\">\r\n                        <div class=\"control-indicator\"></div>\r\n                    </label>\r\n                </div>\r\n            </div>\r\n            <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                <div class=\"form-group\">\r\n                    <label class=\"control control-radio radio-inline\">\r\n                        New event for this Statement\r\n                        <input type=\"radio\" name=\"selectionIndicator\" [(ngModel)]=\"entity.itemHierEventEntity.selectionIndicator\" [disabled]=\"mode=='Edit'\" [value]=\"'NEW'\" (click)=\"onEventRadioChange($event)\">\r\n                        <div class=\"control-indicator\"></div>\r\n                    </label>\r\n                </div>\r\n            </div>\r\n        </div>\r\n        <h5 class=\"h5\"> <span> Event Detail</span></h5>\r\n        <div class=\" row\">\r\n            <div class=\"col-xs-12 col-sm-6 col-md-3\" *ngIf=\"entity.itemHierEventEntity.selectionIndicator=='NEW' || mode=='Edit'\">\r\n                <div class=\"form-group\">\r\n                    <div class=\"mask-text\">\r\n                        <input name=\"eventCode1\" type=\"text\" #itemCode=\"ngModel\" [(ngModel)]=\"entity.itemHierEventEntity.eventCode\" [disabled]=\"mode=='Edit'\" maxlength=\"40\" inputfocus required />\r\n                        <label class=\"control-label\">Event Code <span class=\"k-required\">*</span></label>\r\n                        <i class=\"bar\"></i>\r\n                    </div>\r\n                </div>\r\n            </div>\r\n            <div class=\"col-xs-12 col-sm-6 col-md-3\" *ngIf=\"entity.itemHierEventEntity.selectionIndicator=='STMT'\">\r\n                <div class=\"form-group\">\r\n                    <div class=\"mask-text data-clear-button\">\r\n                        <input type=\"text\" name=\"eventCode2\" inputfocus [(ngModel)]=\"entity.itemHierEventEntity.eventCode\" readonly required />\r\n                        <label class=\"control-label\" for=\"eventCode2\">Event Code <span class=\"k-required\"> * </span></label>\r\n                        <span class=\"cust-side-btn\" (click)=\"openFlyoffSearch()\" title=\"Flyoff Search\">\r\n                            <span class=\"k-icon k-i-find-and-replace\"></span>\r\n                        </span>\r\n                        <span class=\"k-icon k-clear-value k-i-close\" title=\"clear\" (click)=\"postClearFlyOffSearch($event)\">\r\n                        </span>\r\n                        <i class=\"bar\"></i>\r\n                    </div>\r\n                </div>\r\n            </div>\r\n            <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                <div class=\"form-group\">\r\n                    <div class=\"mask-text\">\r\n                         <input name=\"itemCode\" type=\"text\" #itemCode=\"ngModel\" [(ngModel)]=\"entity.itemHierEventEntity.eventDescription\" maxlength=\"40\" inputfocus [attr.readonly]=\"entity.itemHierEventEntity.selectionIndicator=='STMT'?'':null\" required />\r\n                        <label class=\"control-label\">Event Description <span class=\"k-required\">*</span></label>\r\n                        <i class=\"bar\"></i>\r\n                    </div>\r\n                </div>\r\n            </div>\r\n            <div class=\"col-xs-12 col-sm-6 col-md-3\" *ngIf=\"entity.itemHierEventEntity.selectionIndicator=='NEW'|| mode=='Edit'\">\r\n                <div class=\"form-group\">\r\n                    <div class=\"mask-text\">\r\n                        <autocompletelist name=\"eventType1\" [(AutodataSource)]=\"autoDataSource.eventtypeList\" [(selectedValue)]=\"entity.itemHierEventEntity.eventTypeDescription\" (onValueChange)=\"onEventTypeChange($event)\" [istoggle]=\"'true'\" [AutoReset]=\"'true'\" class=\"cust-widget\" required></autocompletelist>\r\n                        <label class=\"control-label\">Event Type <span class=\"k-required\">*</span> </label>\r\n                        <i class=\"bar\"></i>\r\n                    </div>\r\n                </div>\r\n            </div>\r\n            <div class=\"col-xs-12 col-sm-6 col-md-3\" *ngIf=\"entity.itemHierEventEntity.selectionIndicator=='STMT'\">\r\n                <div class=\"form-group\">\r\n                    <div class=\"mask-text\">\r\n                        <input name=\"eventType2\" type=\"text\" #itemCode=\"ngModel\" [(ngModel)]=\"entity.itemHierEventEntity.eventTypeDescription\" inputfocus readonly required />\r\n                        <label class=\"control-label\">Event Type <span class=\"k-required\">*</span></label>\r\n                        <i class=\"bar\"></i>\r\n                    </div>\r\n                </div>\r\n            </div>\r\n            <div class=\"col-xs-12 col-sm-6 col-md-3\" *ngIf=\"entity.itemHierEventEntity.selectionIndicator=='NEW' || mode=='Edit'\">\r\n                <div class=\"form-group\">\r\n                    <div class=\"mask-text\">\r\n                        <autocompletelist name=\"eventFrequency1\"  [(AutodataSource)]=\"autoDataSource.eventfrequencyList\" [(selectedValue)]=\"entity.itemHierEventEntity.eventFrequencyDescription\" (onValueChange)=\"onEventFrequencyChange($event)\" [istoggle]=\"'true'\" [AutoReset]=\"'true'\" class=\"cust-widget\" required></autocompletelist>\r\n                        <label class=\"control-label\">Event Frequency <span class=\"k-required\">*</span> </label>\r\n                        <i class=\"bar\"></i>\r\n                    </div>\r\n                </div>\r\n            </div>\r\n            <div class=\"col-xs-12 col-sm-6 col-md-3\" *ngIf=\"entity.itemHierEventEntity.selectionIndicator=='STMT'\">\r\n                <div class=\"form-group\">\r\n                    <div class=\"mask-text\">\r\n                        <input name=\"eventFrequency2\" type=\"text\" #itemCode=\"ngModel\" [(ngModel)]=\"entity.itemHierEventEntity.eventFrequencyDescription\" inputfocus readonly required />\r\n                        <label class=\"control-label\">Event Frequency <span class=\"k-required\">*</span></label>\r\n                        <i class=\"bar\"></i>\r\n                    </div>\r\n                </div>\r\n            </div>\r\n        </div>\r\n        <div class=\" row\">\r\n            <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                <div class=\"form-group\">\r\n                    <div class=\"mask-text cust-widget cust-text-focus\">\r\n                        <kendo-numerictextbox [value]=\"entity.itemHierEventEntity.everyNumber\" [format]=\"'#'\" [autoCorrect]=\"true\" [min]=\"0\" [max]=\"999\" [step]=\"1\" [(ngModel)]=\"entity.itemHierEventEntity.everyNumber\"></kendo-numerictextbox>\r\n                        <label class=\"control-label\">Every </label>\r\n                        <i class=\"bar\"></i>\r\n                    </div>\r\n                </div>\r\n            </div>\r\n        </div>\r\n        <h5 class=\"h5\"> <span> Event Expression</span></h5>\r\n        <div class=\" row\">\r\n            <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                <div class=\"form-group\">\r\n                    <div class=\"mask-text\">\r\n                        <input name=\"itemCode\" type=\"text\" #itemCode=\"ngModel\" [(ngModel)]=\"entity.itemHierEventEntity.expressionDescription\" [disabled]=\"true\" maxlength=\"40\" inputfocus />\r\n                        <label class=\"control-label\">Event Expression </label>\r\n                        <i class=\"bar\"></i>\r\n                    </div>\r\n                </div>\r\n            </div>\r\n        </div>\r\n    </div>\r\n</div>\r\n<div class=\"kendo-panel-footer\" *ngIf=\"mode== 'View'  || mode== 'Delete'\">\r\n    <div class=\"text-right\" *ngIf=\"mode == 'Delete'\">\r\n        <deletecancelbuttonpanel (onOkClick)=\"onClickDelete()\" (onCancelClick)=\"closeChild()\"></deletecancelbuttonpanel>\r\n    </div>\r\n</div>\r\n<div class=\"kendo-panel-footer\" *ngIf=\"mode== 'Add' || mode== 'Edit'\">\r\n    <savecancelbuttonpanel [disableSaveButton]=\"checkFormValid()\" (onSaveClick)=\"onClickSave()\" (onCancelClick)=\"closeChild()\"></savecancelbuttonpanel>\r\n</div>\r\n<kendo-dialog title=\"Search Detail\" *ngIf=\"isEventOpenSearch\" (close)=\"closeSearch()\" class=\"cust-kendo-dialog edit-dialog lg-dialog\" [ngDraggable]=\"draggable\" [handle]=\"myHandle\">\r\n    <div class=\"dlg-draggable \" #myHandle>\r\n    </div>\r\n    <eventcodesearch [StmtId]=\"stmtId\" [Indicator]=\"1\" (ondblClickEventCodeRow)=\"ondblClickflyoff($event)\" (onselEventCodeRow)=\"onClickflyoff($event)\"></eventcodesearch>\r\n    <div class=\"cust-kendo-dialog-buttons text-right\">\r\n        <button class=\"k-button k-primary\" (click)=\"onFlyOffOk()\">OK</button>\r\n        <button class=\"k-button\" (click)=\"closeSearch()\">Cancel</button>\r\n    </div>\r\n</kendo-dialog>\r\n<loader *ngIf=\"isLoading\"></loader>\r\n\r\n";

/***/ }),

/***/ 2152:
/***/ (function(module, exports) {

module.exports = "<div class=\"cust-kendo-content view-panel\">\r\n    <h5 class=\"h5\"><span>Search Criteria</span></h5>\r\n    <div class=\"row\">\r\n        <div class=\"col-xs-12 col-xs-6 col-md-3\">\r\n            <div class=\"btn-txt-grp cover-width form-group \">\r\n                <div class=\"lt-control\">\r\n                    <div class=\"mask-text \">\r\n                        <autocompletelist [(AutodataSource)]=\"autoDataSource.expressionFunctionTypeData \" (onValueChange)=\"onExpressionFunctionChange($event)\" [(selectedValue)]=\"entity.expressionFunctionData\" [istoggle]=\"'true'\" class=\"cust-widget\" [Disabled]=\"!accessControl\"></autocompletelist>\r\n                        <label class=\"control-label\" for=\"Function\">Function</label>\r\n                        <i class=\"bar\"></i>\r\n                    </div>\r\n                </div>\r\n                <div class=\"rt-control\">\r\n                    <button (click)=\"insertAtCaret(Expression,entity.expressionFunctionId);storeCaret(Expression)\" kendoButton [primary]=\"true\" class=\"k-button\" [disabled]=\"!entity.expressionFunctionId\">Apply</button>\r\n                </div>\r\n            </div>\r\n        </div>\r\n        <div class=\"col-xs-12 col-xs-6 col-md-3\">\r\n            <div class=\"btn-txt-grp cover-width form-group\">\r\n                <div class=\"lt-control\">\r\n                    <div class=\"mask-text \">\r\n                        <autocompletelist [(AutodataSource)]=\"autoDataSource.expressionOperatorTypeData\" (onValueChange)=\"onExpressionOperatorChange($event)\" [(selectedValue)]=\"entity.expressionOperatorData\" [istoggle]=\"'true'\" class=\"cust-widget\" [Disabled]=\"!accessControl\"></autocompletelist>\r\n                        <label class=\"control-label\" for=\"Function\">Operator</label>\r\n                        <i class=\"bar\"></i>\r\n                    </div>\r\n                </div>\r\n                <div class=\"rt-control\">\r\n                    <button (click)=\"insertAtCaret(Expression,entity.expressionOperatorData);storeCaret(Expression)\" kendoButton [primary]=\"true\" class=\"k-button\" [disabled]=\"!entity.expressionOperatorId\">Apply</button>\r\n                </div>\r\n            </div>\r\n        </div>\r\n        <div class=\"col-xs-12 col-xs-6 col-md-3\">\r\n            <div class=\"btn-txt-grp cover-width form-group\">\r\n                <div class=\"lt-control\">\r\n                    <div class=\"mask-text data-clear-button\">\r\n                        <input type=\"text\" name=\"statementItemCode\" [ngModel]=\"entity.expStatementItemCode\" inputfocus readonly />\r\n                        <label class=\"control-label\" for=\"statementItemCode\"> Statement Item</label>\r\n                        <span class=\"k-icon k-clear-value k-i-close\" title=\"clear\" (click)=\"clearFlyOffSearch($event,'S')\">\r\n                        </span>\r\n                        <span class=\"cust-side-btn\" (click)=\"openFlyoffSearch('S')\" title=\"Flyoff Search\" [class.disable-flyoff]=\"!accessControl\">\r\n                            <span class=\"k-icon k-i-find-and-replace\"></span>\r\n                        </span>\r\n                        <i class=\"bar\"></i>\r\n                    </div>\r\n                </div>\r\n                <div class=\"rt-control\">\r\n                    <button (click)=\"onApplyClick('S',Expression)\" kendoButton [primary]=\"true\" class=\"k-button\">Apply</button>\r\n                </div>\r\n            </div>\r\n        </div>\r\n        <div class=\"col-xs-12 col-xs-6 col-md-3\">\r\n            <div class=\"btn-txt-grp cover-width form-group\">\r\n                <div class=\"lt-control\">\r\n                    <div class=\"mask-text data-clear-button\">\r\n                        <input type=\"text\" name=\"ItemCode\" [ngModel]=\"entity.expItemCode\" inputfocus readonly />\r\n                        <label class=\"control-label\" for=\"ItemCode\">GL Item </label>\r\n                        <span class=\"k-icon k-clear-value k-i-close\" title=\"clear\" (click)=\"clearFlyOffSearch($event,'I')\">\r\n                        </span>\r\n                        <span class=\"cust-side-btn\" (click)=\"openFlyoffSearch('I')\" title=\"Flyoff Search\" [class.disable-flyoff]=\"!accessControl\">\r\n                            <span class=\"k-icon k-i-find-and-replace\"></span>\r\n                        </span>\r\n                        <i class=\"bar\"></i>\r\n                    </div>\r\n                </div>\r\n                <div class=\"rt-control\">\r\n                    <button (click)=\"onApplyClick('I',Expression)\" kendoButton [primary]=\"true\" class=\"k-button\">Apply</button>\r\n                </div>\r\n            </div>\r\n        </div>\r\n    </div>\r\n    <div class=\"row\">\r\n        <div class=\"col-xs-12 col-xs-6 col-md-3\">\r\n            <div class=\"form-group\">\r\n                <div class=\"mask-text\">\r\n                    <autocompletelist [(AutodataSource)]=\"autoDataSource.ObligationData\" [(selectedValue)]=\"entity.statementIdData\" (onValueChange)=\"onObligationChange($event)\" [istoggle]=\"'true'\" [AutoReset]=\"'true'\" class=\"cust-widget\" [Disabled]=\"!accessControl\"></autocompletelist>\r\n                    <label class=\"control-label\">Obligation Id</label>\r\n                    <i class=\"bar\"></i>\r\n                </div>\r\n            </div>\r\n        </div>\r\n    </div>\r\n    <h5 class=\"h5\"><span>Expression</span></h5>\r\n    <div class=\"row\">\r\n        <div class=\"col-xs-12\">\r\n            <div class=\"form-group\">\r\n                <div class=\"mask-text\">\r\n                    <textarea name=\"Expression\" #Expression [(ngModel)]=\"entity.itemHierExpressionEntity.expression\" rows=\"5\" cols=\"70\" inputfocus (select)=\"storeCaret(Expression)\" (click)=\"storeCaret(Expression)\" (keyup)=\"storeCaret(Expression)\" [disabled]=\"!accessControl\"></textarea>\r\n                    <label class=\"control-label\"> Expression</label>\r\n                    <i class=\"bar\"></i>\r\n                </div>\r\n            </div>\r\n        </div>\r\n    </div>\r\n</div>\r\n<div class=\"cust-kendo-dialog-buttons\">\r\n    <div class=\"inline-control text-right\">\r\n        <div class=\"inline-group\">\r\n            <button *ngIf=\"accessControl\" (click)=\"onClickClear()\" kendoButton [primary]=\"true\" class=\"k-button\">Clear</button>\r\n        </div>\r\n        <div class=\"inline-group\">\r\n            <button *ngIf=\"accessControl\" (click)=\"onVerifyClick()\" [disabled]=\"!entity.statementId || disableSaveButton\" kendoButton [primary]=\"true\" class=\"k-button\">Verify</button>\r\n        </div>\r\n        <div class=\"inline-group\">\r\n            <button *ngIf=\"accessControl\" (click)=\"onClickSave()\" [disabled]=\"!entity.statementId || disableSaveButton\" kendoButton [primary]=\"true\" class=\"k-button\">OK</button>\r\n        </div>\r\n        <div class=\"inline-group\">\r\n            <button (click)=\"closeChild()\" kendoButton class=\"k-button\">Cancel</button>\r\n        </div>\r\n    </div>\r\n</div>\r\n\r\n<kendo-dialog title=\"Search Detail\" *ngIf=\"flyOffMode\" (close)=\"closeSearch()\" class=\"cust-kendo-dialog edit-dialog lg-dialog\" [ngDraggable]=\"draggable\" [handle]=\"myHandle\">\r\n    <div class=\"dlg-draggable \" #myHandle>\r\n    </div>\r\n    <div class=\"row\">\r\n        <glitemcodesearch (ondblClickGLItemRow)=\"ondblClickflyoff($event)\" (onselGLItemRow)=\"onClickflyoff($event)\" [GLIndicator]=\"flyOffMode == 'S' ? '0' : '1'\" [statementId]=\"flyOffMode == 'S' ? entity.statementId:null\" [GLSearchModuleType]=\"flyOffMode == 'S' ? '2': '1'\"></glitemcodesearch>\r\n        <div class=\"cust-kendo-dialog-buttons text-right\">\r\n            <button class=\"k-button k-primary\" (click)=\"onFlyOffOk()\">OK</button>\r\n            <button class=\"k-button\" (click)=\"closeSearch()\">Cancel</button>\r\n        </div>\r\n    </div>\r\n</kendo-dialog>\r\n\r\n<loader *ngIf=\"isLoading\"></loader>";

/***/ }),

/***/ 2154:
/***/ (function(module, exports) {

module.exports = "<div class=\"kendo-panel-body view-panel\" [style.height.px]=\"kpScrollHeight\">\r\n    <div class=\"fix-panel\" *ngIf=\"mode== 'View'  || mode== 'Delete'\">\r\n        <div class=\"Payee Detail\">\r\n            <h5 class=\"h5\"> <span> Items Detail </span></h5>\r\n            <div class=\"row\">\r\n                <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                    <div class=\"form-group\">\r\n                        <strong class=\"vp-title\"> Item Code:</strong>\r\n                        <p class=\"vp-value\">{{entity.itemHierarchyGetCellEntity.statementItemCode}}</p>\r\n                    </div>\r\n                </div>\r\n                <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                    <div class=\"form-group\">\r\n                        <strong class=\"vp-title\"> Item Description:</strong>\r\n                        <p class=\"vp-value\">{{entity.itemHierarchyGetCellEntity.statementItemDescription}}</p>\r\n                    </div>\r\n                </div>\r\n                <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                    <div class=\"form-group\">\r\n                        <strong class=\"vp-title\">Effective Date:</strong>\r\n                        <p class=\"vp-value\">{{entity.itemHierarchyGetCellEntity.effectiveDateFormatted}}</p>\r\n                    </div>\r\n                </div>\r\n                <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                    <div class=\"form-group\">\r\n                        <strong class=\"vp-title\">Expiration Date:</strong>\r\n                        <p class=\"vp-value\">{{entity.itemHierarchyGetCellEntity.expirationDateFormatted}}</p>\r\n                    </div>\r\n                </div>\r\n            </div>\r\n            <h5 class=\"h5\"> <span> Get Cell Detail </span></h5>\r\n            <div class=\"row\">\r\n                <div class=\"col-xs-12 col-sm-6 col-md-3 \">\r\n                    <div class=\"form-group\">\r\n                        <strong class=\"vp-title\">Contract Group:  </strong>\r\n                        <p class=\"vp-value\">{{entity.itemHierarchyGetCellEntity.cellStatementGroupDescription}}</p>\r\n                    </div>\r\n                </div>\r\n                <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                    <div class=\"form-group\">\r\n                        <strong class=\"vp-title\">Obligation Id:</strong>\r\n                        <p class=\"vp-value\">{{entity.itemHierarchyGetCellEntity.obligationDesc}}</p>\r\n                    </div>\r\n                </div>\r\n                <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                    <div class=\"form-group\">\r\n                        <strong class=\"vp-title\">Item:</strong>\r\n                        <p class=\"vp-value\">{{entity.itemHierarchyGetCellEntity.cellItemCode}}</p>\r\n                    </div>\r\n                </div>\r\n                <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                    <div class=\"form-group\">\r\n                        <strong class=\"vp-title\">Column:</strong>\r\n                        <p class=\"vp-value\">{{entity.itemHierarchyGetCellEntity.columnDesc}}</p>\r\n                    </div>\r\n                </div>\r\n            </div>\r\n            <div class=\"row\">\r\n                <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                    <div class=\"form-group\">\r\n                        <strong class=\"vp-title\">Ending As Of:</strong>\r\n                        <p class=\"vp-value\">{{entity.itemHierarchyGetCellEntity.monthDesc}}</p>\r\n                    </div>\r\n                </div>\r\n            </div>\r\n            <h5 class=\"h5\"> <span> Item Options </span></h5>\r\n            <div class=\"row\">\r\n                <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                    <div class=\"form-group\">\r\n                        <strong class=\"vp-title\">Report in Schedule A column :</strong>\r\n                        <p class=\"vp-value\">{{entity.itemHierarchyGetCellEntity.scheduleDesc}}</p>\r\n                    </div>\r\n                </div>\r\n                <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                    <div class=\"form-group\">\r\n                        <label class=\"control control-checkbox\">\r\n                            Exclude from Calculate\r\n                            <input type=\"checkbox\" disabled name=\"excludeFromCalcIndicator\" [checked]=\"entity.itemHierarchyGetCellEntity.excludeFromCalcIndicator\" [(ngModel)]=\"entity.itemHierarchyGetCellEntity.excludeFromCalcIndicator\">\r\n                            <div class=\"control-indicator\"></div>\r\n                        </label>\r\n                    </div>\r\n                </div>\r\n                <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                    <div class=\"form-group control-inline-row\">\r\n                        <label class=\"control control-radio radio-inline\">\r\n                            Totals\r\n                            <input type=\"radio\" name=\"totalOnlyIndicator\" [(ngModel)]=\"entity.itemHierarchyGetCellEntity.totalOnlyIndicator\" [disabled]=\"true\" [value]=\"true\" />\r\n                            <div class=\"control-indicator\"></div>\r\n                        </label>\r\n                        <label class=\"control control-radio radio-inline\">\r\n                            Detail\r\n                            <input type=\"radio\" name=\"totalOnlyIndicator\" [(ngModel)]=\"entity.itemHierarchyGetCellEntity.totalOnlyIndicator\" [disabled]=\"true\" [value]=\"false\" />\r\n                            <div class=\"control-indicator\"></div>\r\n                        </label>\r\n                    </div>\r\n                </div>\r\n                <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                    <div class=\"form-group\">\r\n                        <label class=\"control control-checkbox\">\r\n                            Wizard Item\r\n                            <input type=\"checkbox\" disabled name=\"wizardIndicator\" [checked]=\"entity.itemHierarchyGetCellEntity.wizardIndicator\" [(ngModel)]=\"entity.itemHierarchyGetCellEntity.wizardIndicator\">\r\n                            <div class=\"control-indicator\"></div>\r\n                        </label>\r\n                    </div>\r\n                </div>\r\n            </div>\r\n        </div>\r\n    </div>\r\n    <div class=\"ad-ed-panel\" *ngIf=\"mode== 'Add' || mode== 'Edit'\">\r\n        <h5 class=\"h5\"> <span> Items Detail </span></h5>\r\n        <div class=\"row\">\r\n            <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                <div class=\"form-group\">\r\n                    <div class=\"mask-text\">\r\n                        <input name=\"getCellItemCode\" type=\"text\" #itemCode=\"ngModel\" [(ngModel)]=\"entity.itemHierarchyGetCellEntity.statementItemCode\" [disabled]=\"mode=='Edit'\" inputfocus required />\r\n                        <label class=\"control-label\">Item Code <span class=\"k-required\">*</span></label>\r\n                        <i class=\"bar\"></i>\r\n                    </div>\r\n                </div>\r\n            </div>\r\n            <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                <div class=\"form-group\">\r\n                    <div class=\"mask-text\">\r\n                        <input name=\"itemCode\" type=\"text\" #itemCode=\"ngModel\" [(ngModel)]=\"entity.itemHierarchyGetCellEntity.statementItemDescription\" inputfocus required />\r\n                        <label class=\"control-label\">Item Description <span class=\"k-required\">*</span></label>\r\n                        <i class=\"bar\"></i>\r\n                    </div>\r\n                </div>\r\n            </div>\r\n            <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                <div class=\"form-group\">\r\n                    <div class=\"mask-text cust-text-focus\">\r\n                        <datepicker id=\"EffectiveDate\" [(datepickerValue)]=\"entity.itemHierarchyGetCellEntity.effectiveDate\" (onChange)=\"onChangeEffectiveDate($event)\" (onClear)=\"onClearEffectiveDate($event)\" [(ngModel)]=\"entity.itemHierarchyGetCellEntity.effectiveDateFormatted\" ngDefaultControl name=\"EffectiveDate\" class=\"cust-widget\" [isDisabled]=\"mode=='Edit'\" required></datepicker>\r\n                        <label class=\"control-label\">Effective Date  <span class=\"k-required\">*</span></label>\r\n                        <i class=\"bar\"></i>\r\n                    </div>\r\n                </div>\r\n            </div>\r\n            <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                <div class=\"form-group\">\r\n                    <div class=\"mask-text cust-text-focus\">\r\n                        <datepicker id=\"ExpirationDate\" [(datepickerValue)]=\"entity.itemHierarchyGetCellEntity.expirationDate\" (onChange)=\"onChangeExpirationDate($event)\" (onClear)=\"onClearExpirationDate($event)\" [(ngModel)]=\"entity.itemHierarchyGetCellEntity.expirationDateFormatted\" ngDefaultControl name=\"ExpirationDate\" class=\"cust-widget\"></datepicker>\r\n                        <label class=\"control-label\">Expiration Date </label>\r\n                        <i class=\"bar\"></i>\r\n                    </div>\r\n                </div>\r\n            </div>\r\n        </div>\r\n        <h5 class=\"h5\"> <span> Get Cell Detail </span></h5>\r\n        <div class=\"row\">\r\n            <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                <div class=\"form-group\">\r\n                    <div class=\"mask-text data-clear-button\">\r\n                        <input type=\"text\" name=\"contractgroup\" [ngModel]=\"entity.itemHierarchyGetCellEntity.cellStatementGroupDescription\" (ngModelChange)=\"onContractGroupChange($event)\" inputfocus required />\r\n                        <label class=\"control-label\" for=\"contractgroup\"> Contract Group </label>\r\n                        <span class=\"k-icon k-clear-value k-i-close\" title=\"clear\" (click)=\"postClearFlyOffSearch('contractgroup')\">\r\n                        </span>\r\n                        <span class=\"cust-side-btn\" (click)=\"openFlyoffSearch('contractgroup')\" title=\"Flyoff Search\">\r\n                            <span class=\"k-icon k-i-find-and-replace\"></span>\r\n                        </span>\r\n                        <i class=\"bar\"></i>\r\n                    </div>\r\n                </div>\r\n            </div>\r\n            <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                <div class=\"form-group\">\r\n                    <div class=\"mask-text\">\r\n                        <autocompletelist [(AutodataSource)]=\"autoDataSource.obligationIdList\" [(selectedValue)]=\"entity.itemHierarchyGetCellEntity.obligationDesc\" (onValueChange)=\"onobligationIdChange($event)\" [istoggle]=\"'true'\" [AutoReset]=\"'true'\" class=\"cust-widget\"></autocompletelist>\r\n                        <label class=\"control-label\">Obligation Id  <span class=\"k-required\">*</span> </label>\r\n                        <i class=\"bar\"></i>\r\n                    </div>\r\n                </div>\r\n            </div>\r\n            <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                <div class=\"form-group\">\r\n                    <div class=\"mask-text data-clear-button\">\r\n                        <input type=\"text\" name=\"cellitemcodetxt\" [(ngModel)]=\"entity.itemHierarchyGetCellEntity.cellItemCode\" inputfocus readonly />\r\n                        <label class=\"control-label\" for=\"contractgroup\"> Item  <span class=\"k-required\">*</span> </label>\r\n                        <span class=\"k-icon k-clear-value k-i-close\" title=\"clear\" (click)=\"postClearFlyOffSearch('item')\">\r\n                        </span>\r\n                        <span class=\"cust-side-btn\" (click)=\"openFlyoffSearch('item')\" title=\"Flyoff Search\">\r\n                            <span class=\"k-icon k-i-find-and-replace\"></span>\r\n                        </span>\r\n                        <i class=\"bar\"></i>\r\n                    </div>\r\n                </div>\r\n            </div>\r\n            <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                <div class=\"form-group\">\r\n                    <div class=\"mask-text\">\r\n                        <autocompletelist [(AutodataSource)]=\"autoDataSource.columnList\" [(selectedValue)]=\"entity.itemHierarchyGetCellEntity.columnDesc\" (onValueChange)=\"oncolumnChange($event)\" [istoggle]=\"'true'\" [AutoReset]=\"'true'\" class=\"cust-widget\"></autocompletelist>\r\n                        <label class=\"control-label\">Column  <span class=\"k-required\">*</span></label>\r\n                        <i class=\"bar\"></i>\r\n                    </div>\r\n                </div>\r\n            </div>\r\n        </div>\r\n        <div class=\"row\">\r\n            <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                <div class=\"form-group\">\r\n                    <div class=\"mask-text\">\r\n                        <autocompletelist [(AutodataSource)]=\"autoDataSource.endingasofList\" [(selectedValue)]=\"entity.itemHierarchyGetCellEntity.monthDesc\" (onValueChange)=\"asofMonthChange($event)\" [istoggle]=\"'true'\" [AutoReset]=\"'true'\" class=\"cust-widget\" [Disabled]=\"mode=='Add'\"></autocompletelist>\r\n                        <label class=\"control-label\">Ending As Of </label>\r\n                        <i class=\"bar\"></i>\r\n                    </div>\r\n                </div>\r\n            </div>\r\n        </div>\r\n        <h5 class=\"h5\"> <span> Item Options </span></h5>\r\n        <div class=\"row\">\r\n            <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                <div class=\"form-group\">\r\n                    <div class=\"mask-text\">\r\n                        <autocompletelist [(AutodataSource)]=\"autoDataSource.scheduleAList\" [(selectedValue)]=\"entity.itemHierarchyGetCellEntity.scheduleDesc\" (onValueChange)=\"onscheduleAChange($event)\" [istoggle]=\"'true'\" [AutoReset]=\"'true'\" class=\"cust-widget\" [Disabled]=\"true\"></autocompletelist>\r\n                        <label class=\"control-label\">Report in Schedule A column </label>\r\n                        <i class=\"bar\"></i>\r\n                    </div>\r\n                </div>\r\n            </div>\r\n            <div class=\"col-xs-6 col-md-3\">\r\n                <div class=\"form-group\">\r\n                    <label class=\"control pad0\"> Exclude from Calculate :</label>\r\n                    <label class=\"control control-checkbox checkbox-inline\">\r\n                        Yes\r\n                        <input type=\"checkbox\" name=\"excludeFromCalcIndicator\" [checked]=\"entity.itemHierarchyGetCellEntity.excludeFromCalcIndicator\" [(ngModel)]=\"entity.itemHierarchyGetCellEntity.excludeFromCalcIndicator\">\r\n                        <div class=\"control-indicator\"></div>\r\n                    </label>\r\n                </div>\r\n            </div>\r\n            <div class=\"col-xs-6 col-md-3\">\r\n                <div class=\"form-group control-inline-row\">\r\n                    <label class=\"control control-radio radio-inline\">\r\n                        Total\r\n                        <input type=\"radio\" name=\"totalOnlyIndicator\" [(ngModel)]=\"entity.itemHierarchyGetCellEntity.totalOnlyIndicator\" [disabled]=\"true\" [value]=\"true\">\r\n                        <div class=\"control-indicator\"></div>\r\n                    </label>\r\n                    <label class=\"control control-radio radio-inline\">\r\n                        Details\r\n                        <input type=\"radio\" name=\"totalOnlyIndicator\" [(ngModel)]=\"entity.itemHierarchyGetCellEntity.totalOnlyIndicator\" [disabled]=\"true\" [value]=\"false\">\r\n                        <div class=\"control-indicator\"></div>\r\n                    </label>\r\n                </div>\r\n            </div>\r\n            <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                <div class=\"form-group\">\r\n                    <label class=\"control control-checkbox\">\r\n                        Wizard Item\r\n                        <input type=\"checkbox\" name=\"wizardIndicator\" [checked]=\"entity.itemHierarchyGetCellEntity.wizardIndicator\" [(ngModel)]=\"entity.itemHierarchyGetCellEntity.wizardIndicator\" [disabled]=\"entity.contractId>10\">\r\n                        <div class=\"control-indicator\"></div>\r\n                    </label>\r\n                </div>\r\n            </div>\r\n        </div>\r\n    </div>\r\n</div>\r\n\r\n<div class=\"kendo-panel-footer\" *ngIf=\"mode== 'View'  || mode== 'Delete'\">\r\n    <div class=\"text-right\" *ngIf=\"mode == 'Delete'\">\r\n        <deletecancelbuttonpanel (onOkClick)=\"onClickDelete()\" (onCancelClick)=\"closeChild()\"></deletecancelbuttonpanel>\r\n    </div>\r\n</div>\r\n\r\n<div class=\"kendo-panel-footer text-right\" *ngIf=\"mode== 'Add' || mode== 'Edit'\">\r\n    <savecancelbuttonpanel [disableSaveButton]=\"!entity.itemHierarchyGetCellEntity.statementItemCode ||  !entity.itemHierarchyGetCellEntity.statementItemDescription || !entity.itemHierarchyGetCellEntity.effectiveDateFormatted ||!entity.itemHierarchyGetCellEntity.obligationDesc  ||!entity.itemHierarchyGetCellEntity.cellItemCode||!entity.itemHierarchyGetCellEntity.columnDesc||disableSaveButton \" (onSaveClick)=\"onClickSave()\" (onCancelClick)=\"closeChild()\"></savecancelbuttonpanel>\r\n</div>\r\n\r\n<kendo-dialog title=\"Select Item\" *ngIf=\"flyOffMode =='contractgroup' || flyOffMode =='item'\" (close)=\"closeSearch()\" class=\"cust-kendo-dialog edit-dialog lg-dialog\" [ngDraggable]=\"draggable\" [handle]=\"myHandle\">\r\n    <div class=\"dlg-draggable \" #myHandle>\r\n    </div>\r\n    <contractgroupsearch *ngIf=\"flyOffMode =='contractgroup'\" (ondblClickContractGroupRow)=\"ondblClickflyoff($event)\" [ContractGroup]=\"entity.groupName\" (onselContractGroupRow)=\"onClickFlyoff($event)\"></contractgroupsearch>\r\n    <glitemcodesearch *ngIf=\"flyOffMode =='item'\" [GLIndicator]=\"'0'\" [statementId]=\"entity.itemHierarchyGetCellEntity.cellStatementId\" [GLSearchModuleType]=\"'2'\" (onselGLItemRow)=\"onClickFlyoff($event)\" (ondblClickGLItemRow)=\"ondblClickflyoff($event)\"></glitemcodesearch>\r\n    <div class=\"cust-kendo-dialog-buttons\">\r\n        <div class=\"text-right\">\r\n            <button class=\"k-button k-primary\" (click)=\"onFlyOffOk()\">OK</button>\r\n            <button class=\"k-button\" (click)=\"closeSearch()\">Cancel</button>\r\n        </div>\r\n    </div>\r\n</kendo-dialog>\r\n<kendo-dialog title=\"Item Deletion - Dependency List\" *ngIf=\"showDependency\" (close)=\"onClickClose()\" class=\"cust-kendo-dialog edit-dialog lg-dialog\" [ngDraggable]=\"draggable\" [handle]=\"myHandle\">\r\n    <div class=\"dlg-draggable \" #myHandle>\r\n    </div>\r\n    <setupstmtItemHier-deletiondependency [itemCode]=\"itemCode\" [stmtItemCode]=\"entity.itemHierarchyGetCellEntity.statementItemCode\" [header]=\"header\" [statementId]=\"entity.statementId\" (onclickClose)=\"onClickClose($event)\"></setupstmtItemHier-deletiondependency>\r\n</kendo-dialog>\r\n<loader *ngIf=\"isLoading\"></loader>\r\n";

/***/ }),

/***/ 2155:
/***/ (function(module, exports) {

module.exports = "<div class=\"kendo-panel-body view-panel\" [style.height.px]=\"kpScrollHeight\">\r\n    <div class=\"fix-panel\" *ngIf=\"mode== 'View'  || mode== 'Delete'\">\r\n        <section class=\"top-result-ctrl\" #topResultCtrl>\r\n            <h5 class=\"h5\"> <span>Item Detail</span></h5>\r\n            <div class=\"row\">\r\n                <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                    <div class=\"form-group\">\r\n                        <strong class=\"vp-title\">Item : </strong>\r\n                        <p class=\"vp-value\">{{entity.itemHierarchyHomeVideoRoyaltyEntity.stmtItemCode}}</p>\r\n                    </div>\r\n                </div>\r\n                <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                    <div class=\"form-group\">\r\n                        <strong class=\"vp-title\">Description: </strong>\r\n                        <p class=\"vp-value\">{{entity.itemHierarchyHomeVideoRoyaltyEntity.stmtItemDescription}}</p>\r\n                    </div>\r\n                </div>\r\n                <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                    <div class=\"form-group\">\r\n                        <strong class=\"vp-title\">Effective Date:  </strong>\r\n                        <p class=\"vp-value\">{{entity.itemHierarchyHomeVideoRoyaltyEntity.effectiveDateFormatted}}</p>\r\n                    </div>\r\n                </div>\r\n                <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                    <div class=\"form-group\">\r\n                        <strong class=\"vp-title\">Expiration Date: </strong>\r\n                        <p class=\"vp-value\">{{entity.itemHierarchyHomeVideoRoyaltyEntity.expirationDateFormatted}}</p>\r\n                    </div>\r\n                </div>\r\n            </div>\r\n            <div class=\"row\">\r\n                <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                    <div class=\"form-group\">\r\n                        <strong class=\"vp-title\">Format: </strong>\r\n                        <p class=\"vp-value\">{{entity.itemHierarchyHomeVideoRoyaltyEntity.selectedMarketType}}</p>\r\n                    </div>\r\n                </div>\r\n                <div class=\"col-xs-12 col-sm-6 col-md-3 \">\r\n                    <div class=\"form-group control-inline-row\">\r\n                        <label class=\"control control-radio radio-inline\">\r\n                            Deduct Reserve\r\n                            <input type=\"radio\" name=\"reserveradio\" [(ngModel)]=\"entity.itemHierarchyHomeVideoRoyaltyEntity.deductReservesIndicator\" [value]=\"true\" [disabled]=\"true\" />\r\n                            <div class=\"control-indicator\"></div>\r\n                        </label>\r\n                        <label class=\"control control-radio radio-inline\">\r\n                            Do Not Deduct Reserve\r\n                            <input type=\"radio\" name=\"reserveradio\" [(ngModel)]=\"entity.itemHierarchyHomeVideoRoyaltyEntity.deductReservesIndicator\" [value]=\"false\" [disabled]=\"true\" />\r\n                            <div class=\"control-indicator\"></div>\r\n                        </label>\r\n                    </div>\r\n                </div>\r\n            </div>\r\n        </section>\r\n        <div class=\"clearfix\"></div>\r\n        <div class=\"row\">\r\n            <div class=\"col-xs-12\">\r\n                <gridview *ngIf=\"gridData\" [data]=\"gridData\" [config]=\"config\" [columns]=\"GridModel\" [state]=\"state\" (resetFilter)=\"resetFilter()\" (dataStateChange)=\"dataStateChange($event)\"></gridview>\r\n            </div>\r\n        </div>\r\n    </div>\r\n    <div class=\"ad-ed-panel\" *ngIf=\"mode== 'Add' || mode== 'Edit'\">\r\n        <section class=\"top-result-ctrl\" #topResultCtrl>\r\n            <div class=\"row\">\r\n                <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                    <div class=\"form-group\">\r\n                        <div class=\"mask-text\">\r\n                            <input type=\"text\" name=\"itemCode\" [(ngModel)]=\"entity.itemHierarchyHomeVideoRoyaltyEntity.stmtItemCode\" [disabled]=\"mode=='Edit'\" class=\"input-text\" maxlength=\"20\" inputfocus required />\r\n                            <label class=\"control-label\" for=\"itemtxt\">Item <span class=\"k-required\"> * </span></label>\r\n                            <i class=\"bar\"></i>\r\n                        </div>\r\n                    </div>\r\n                </div>\r\n                <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                    <div class=\"form-group\">\r\n                        <div class=\"mask-text\">\r\n                            <input type=\"text\" name=\"descriptiontxt\" [(ngModel)]=\"entity.itemHierarchyHomeVideoRoyaltyEntity.stmtItemDescription\" class=\"input-text\" maxlength=\"40\" inputfocus required />\r\n                            <label class=\"control-label\" for=\"descriptiontxt\">Description <span class=\"k-required\"> * </span></label>\r\n                            <i class=\"bar\"></i>\r\n                        </div>\r\n                    </div>\r\n                </div>\r\n                <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                    <div class=\"form-group\">\r\n                        <div class=\"mask-text cust-text-focus\">\r\n                            <datepicker id=\"effDatePicker\" [(datepickerValue)]=\"entity.itemHierarchyHomeVideoRoyaltyEntity.effectiveDate\" (onClear)=\"onEffectiveDateClear()\" (onChange)=\"onEffectiveDateChange($event)\" [(ngModel)]=\"entity.itemHierarchyHomeVideoRoyaltyEntity.effectiveDateFormatted\" ngDefaultControl class=\" cust-widget\" [isDisabled]=\"mode=='Edit'\" required></datepicker>\r\n                            <label class=\"control-label\"> Effective Date <span class=\"k-required\"> * </span> </label>\r\n                            <i class=\"bar\"></i>\r\n                        </div>\r\n                    </div>\r\n                </div>\r\n                <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                    <div class=\"form-group\">\r\n                        <div class=\"mask-text cust-text-focus\">\r\n                            <datepicker name=\"expirationDate\" id=\"expDatePicker\" [(datepickerValue)]=\"entity.itemHierarchyHomeVideoRoyaltyEntity.expirationDate\" (onClear)=\"onExpirationDateClear()\" (onChange)=\"onExpirationDateChange($event)\" [(ngModel)]=\"entity.itemHierarchyHomeVideoRoyaltyEntity.expirationDateFormatted\" ngDefaultControl class=\" cust-widget\"></datepicker>\r\n                            <label class=\"control-label\"> Expiration Date </label>\r\n                            <i class=\"bar\"></i>\r\n                        </div>\r\n                    </div>\r\n                </div>\r\n            </div>\r\n            <div class=\"row\">\r\n                <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                    <div class=\"form-group\">\r\n                        <div class=\"mask-text\">\r\n                            <autocompletelist [(AutodataSource)]=\"autoDataSource.MarketTypeData\" [(selectedValue)]=\"entity.itemHierarchyHomeVideoRoyaltyEntity.selectedMarketType\" (onValueChange)=\"onMarketTypeDataChange($event)\" [istoggle]=\"'true'\" [AutoReset]=\"'true'\" class=\"cust-widget\" required></autocompletelist>\r\n                            <label class=\"control-label\">Format <span class=\"k-required\"> * </span></label>\r\n                            <i class=\"bar\"></i>\r\n                        </div>\r\n                    </div>\r\n                </div>\r\n                <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                    <div class=\"form-group control-inline-row\">\r\n                        <label class=\"control control-radio radio-inline\">\r\n                            Deduct Reserve\r\n                            <input type=\"radio\" name=\"resultsupdradio\" [(ngModel)]=\"entity.itemHierarchyHomeVideoRoyaltyEntity.deductReservesIndicator\" [value]=\"true\" />\r\n                            <div class=\"control-indicator\"></div>\r\n                        </label>\r\n                        <label class=\"control control-radio radio-inline\">\r\n                            Do Not Deduct Reserve\r\n                            <input type=\"radio\" name=\"resultsupdradio\" [(ngModel)]=\"entity.itemHierarchyHomeVideoRoyaltyEntity.deductReservesIndicator\" [value]=\"false\" />\r\n                            <div class=\"control-indicator\"></div>\r\n                        </label>\r\n                    </div>\r\n                </div>\r\n            </div>\r\n        </section>\r\n        <div class=\"clearfix\"></div>\r\n        <div class=\"row\">\r\n            <div class=\"col-xs-12\">\r\n                <gridviewcomplex *ngIf=\"gridData\" [data]=\"gridData\" [config]=\"config\" [columns]=\"GridModelComplex\" [state]=\"state\" [selectAll]=\"'true'\" [(mySelection)]=\"mySelection\" (onMultiSelect)=\"onMultiselect($event)\" (resetFilter)=\"resetFilter()\" (dataStateChange)=\"dataStateChange($event)\"></gridviewcomplex>\r\n            </div>\r\n        </div>\r\n    </div>\r\n</div>\r\n<div class=\"kendo-panel-footer text-right\" *ngIf=\"mode== 'Delete'\">\r\n    <deletecancelbuttonpanel (onOkClick)=\"onClickDelete()\" (onCancelClick)=\"closeChild()\"></deletecancelbuttonpanel>\r\n</div>\r\n<div class=\"kendo-panel-footer text-right\" *ngIf=\"mode== 'Add' || mode== 'Edit'\">\r\n    <savecancelbuttonpanel [disableSaveButton]=\"(!entity.itemHierarchyHomeVideoRoyaltyEntity.stmtItemCode || !entity.itemHierarchyHomeVideoRoyaltyEntity.stmtItemDescription|| !entity.itemHierarchyHomeVideoRoyaltyEntity.effectiveDate || !entity.itemHierarchyHomeVideoRoyaltyEntity.selectedMarketType)\" (onSaveClick)=\"onClickSave()\" (onCancelClick)=\"closeChild()\"></savecancelbuttonpanel>\r\n</div>\r\n<kendo-dialog title=\"Item Deletion - Dependency List\" *ngIf=\"showDependency\" (close)=\"onClickClose()\" class=\"cust-kendo-dialog edit-dialog lg-dialog\" [ngDraggable]=\"draggable\" [handle]=\"myHandle\">\r\n    <div class=\"dlg-draggable \" #myHandle>\r\n    </div>\r\n    <setupstmtItemHier-deletiondependency [itemCode]=\"itemCode\" [stmtItemCode]=\"entity.itemHierarchyHomeVideoRoyaltyEntity.stmtItemCode\" [header]=\"header\" [statementId]=\"entity.statementId\" (onclickClose)=\"onClickClose($event)\"></setupstmtItemHier-deletiondependency>\r\n</kendo-dialog>\r\n<loader *ngIf=\"isLoading\"></loader>\r\n";

/***/ }),

/***/ 2156:
/***/ (function(module, exports) {

module.exports = "<div class=\"cust-kendo-content minHeight\">\r\n    <section class=\"top-result-ctrl\" #topResultCtrl>\r\n        <div class=\"alert alert-info allow-wrap\">\r\n            <strong>Note!</strong> &nbsp; &nbsp; Item <b>\"{{this.stmtItemCode}}\"</b> cannot be deleted due to these related records\r\n        </div>\r\n    </section>\r\n    <div class=\"row\">\r\n        <div class=\"col-xs-12\">\r\n            <gridview *ngIf=\"gridData\" [data]=\"gridData\" [config]=\"config\" [columns]=\"GridModel\" [state]=\"state\" (resetFilter)=\"resetFilter()\" (dataStateChange)=\"dataStateChange($event)\" [(highlightedRow)]=\"highlightedRows\"></gridview>\r\n        </div>\r\n        <kendo-pdf-export #pdf paperSize=\"legal\" landscape=\"true\" [scale]=\"0.8\"\r\n                          [margin]=\"{ top: '1cm', left: '0.1cm', right: '0.1cm', bottom: '0.5cm' }\" [repeatHeaders]=\"false\">\r\n            <div class=\"export-pdf-wrapper\">\r\n                <ng-template kendoPDFTemplate>\r\n                    <div class=\"text-center pdf-heading\">\r\n                        <p style=\"font-size: 12px; font-family: Arial; text-align: center;\"> <strong> Item \"{{this.stmtItemCode}}\" cannot be deleted due to these related records </strong></p>\r\n                    </div>\r\n                    <div class=\"row\">\r\n                        <div class=\"col-xs-12\">\r\n                            <div class=\"fix-panel\">\r\n                                <reporttemplate *ngIf=\"gridData\" [columns]=\"GridModel\" [data]=\"gridData.data\"></reporttemplate>\r\n                            </div>\r\n                        </div>\r\n                    </div>\r\n                </ng-template>\r\n            </div>\r\n        </kendo-pdf-export>\r\n    </div>\r\n</div>\r\n<div class=\"cust-kendo-dialog-buttons text-right\">\r\n    <button class=\"k-button k-primary\" (click)=\"onClickReport()\">Report</button>\r\n    <button class=\"k-button\" (click)=\"closeDependency()\">Close</button>\r\n</div>\r\n<loader *ngIf=\"isLoading\"></loader>";

/***/ }),

/***/ 2157:
/***/ (function(module, exports) {

module.exports = "<div class=\"kendo-panel-body view-panel\" [style.height.px]=\"kpScrollHeight\">\r\n    <div class=\"fix-panel\" *ngIf=\"mode== 'View'  || mode== 'Delete'\">\r\n        <div class=\"Payee Detail\">\r\n            <h5 class=\"h5\"> <span> General </span></h5>\r\n            <div class=\" row\">\r\n                <div class=\"col-xs-6 col-md-3\">\r\n                    <label class=\"control control-radio\">\r\n                        Minimum\r\n                        <input type=\"radio\" name=\"minIndicator\" [(ngModel)]=\"entity.itemHierarchyMinMaxEntity.minIndicator\" [disabled]=\"true\" [value]=\"0\" />\r\n                        <div class=\"control-indicator\"></div>\r\n                    </label>\r\n                </div>\r\n                <div class=\"col-xs-6 col-md-3\">\r\n                    <label class=\"control control-radio\">\r\n                        Maximum\r\n                        <input type=\"radio\" name=\"minIndicator\" [(ngModel)]=\"entity.itemHierarchyMinMaxEntity.minIndicator\" [disabled]=\"true\" [value]=\"1\" />\r\n                        <div class=\"control-indicator\"></div>\r\n                    </label>\r\n                </div>\r\n                <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                    <strong class=\"vp-title\">Description:</strong>\r\n                    <p class=\"vp-value\">{{entity.itemHierarchyMinMaxEntity.minMaxDescription}}</p>\r\n                </div>\r\n            </div>\r\n            <h5 class=\"h5\"> <span> Allocation </span></h5>\r\n            <div class=\" row\">\r\n                <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                    <strong class=\"vp-title\">Allocation Type:</strong>\r\n                    <p class=\"vp-value\">{{entity.itemHierarchyMinMaxEntity.allocationDescription}}</p>\r\n                </div>\r\n                <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                    <strong class=\"vp-title\">Flat Amount:</strong>\r\n                    <p class=\"vp-value\">{{entity.itemHierarchyMinMaxEntity.minMaxFlatAmount}}</p>\r\n                </div>\r\n            </div>\r\n            <h5 class=\"h5\"> <span> Expression </span></h5>\r\n            <div class=\" row\">\r\n                <div class=\"col-xs-12 col-md-9\">\r\n                    <strong class=\"vp-title\">Expression:</strong>\r\n                    <p class=\"vp-value\">{{entity.itemHierarchyMinMaxEntity.expression}}</p>\r\n                </div>\r\n            </div>\r\n        </div>\r\n    </div>\r\n    <div class=\"ad-ed-panel\" *ngIf=\"mode== 'Add' || mode== 'Edit'\">\r\n        <h5 class=\"h5\"> <span> General </span></h5>\r\n        <div class=\"row\">\r\n            <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                <div class=\"form-group\">\r\n                    <label class=\"control control-radio radio-inline\">\r\n                        Minimum\r\n                        <input type=\"radio\" name=\"minIndicator\" [(ngModel)]=\"entity.itemHierarchyMinMaxEntity.minIndicator\" [value]=\"0\">\r\n                        <div class=\"control-indicator\"></div>\r\n                    </label>\r\n                </div>\r\n            </div>\r\n            <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                <div class=\"form-group\">\r\n                    <label class=\"control control-radio radio-inline\">\r\n                        Maximum\r\n                        <input type=\"radio\" name=\"minIndicator\" [(ngModel)]=\"entity.itemHierarchyMinMaxEntity.minIndicator\" [value]=\"1\">\r\n                        <div class=\"control-indicator\"></div>\r\n                    </label>\r\n                </div>\r\n            </div>\r\n            <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                <div class=\"form-group\">\r\n                    <div class=\"mask-text\">\r\n                        <input name=\"itemCode\" type=\"text\" #itemCode=\"ngModel\" [(ngModel)]=\"entity.itemHierarchyMinMaxEntity.minMaxDescription\" maxlength=\"40\" inputfocus required />\r\n                        <label class=\"control-label\">Description <span class=\"k-required\">*</span></label>\r\n                        <i class=\"bar\"></i>\r\n                    </div>\r\n                </div>\r\n            </div>\r\n        </div>\r\n        <h5 class=\"h5\"> <span> Allocation </span></h5>\r\n        <div class=\"row\">\r\n            <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                <div class=\"form-group\">\r\n                    <div class=\"mask-text\">\r\n                        <autocompletelist [(AutodataSource)]=\"autoDataSource.allocationtypeList\" [(selectedValue)]=\"entity.itemHierarchyMinMaxEntity.allocationDescription\" (onValueChange)=\"onAllocationTypeChange($event)\" [istoggle]=\"'true'\" [AutoReset]=\"'true'\" class=\"cust-widget\" required></autocompletelist>\r\n                        <label class=\"control-label\">Allocation Type <span class=\"k-required\">*</span> </label>\r\n                        <i class=\"bar\"></i>\r\n                    </div>\r\n                </div>\r\n            </div>\r\n            <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                <div class=\"form-group\">\r\n                    <div class=\"mask-text cust-widget cust-text-focus\">\r\n                        <kendo-numerictextbox [value]=\"entity.itemHierarchyMinMaxEntity.minMaxFlatAmount\" [autoCorrect]=\"false\" [(ngModel)]=\"entity.itemHierarchyMinMaxEntity.minmaxFlatAmount\"></kendo-numerictextbox>\r\n                        <label class=\"control-label\">Flat Amount</label>\r\n                        <i class=\"bar\"></i>\r\n                    </div>\r\n                </div>\r\n            </div>\r\n        </div>\r\n        <h5 class=\"h5\"> <span> Expression </span></h5>\r\n        <div class=\"row\">\r\n            <div class=\"col-xs-12 col-md-9\">\r\n                <div class=\"form-group\">\r\n                    <div class=\"mask-text\">\r\n                        <input name=\"expr\" type=\"text\" #expr=\"ngModel\" [disabled]=\"!entity.itemHierarchyMinMaxEntity.itemCategoryDesc !='SCONSTANT'\" [(ngModel)]=\"entity.itemHierarchyMinMaxEntity.expression\" inputfocus />\r\n                        <label class=\"control-label\">Expression</label>\r\n                        <i class=\"bar\"></i>\r\n                    </div>\r\n                </div>\r\n            </div>\r\n        </div>\r\n    </div>\r\n</div>\r\n<div class=\"kendo-panel-footer\" *ngIf=\"mode== 'View'  || mode== 'Delete'\">\r\n    <div class=\"text-right\" *ngIf=\"mode == 'Delete'\">\r\n        <deletecancelbuttonpanel (onOkClick)=\"onClickDelete()\" (onCancelClick)=\"closeChild()\"></deletecancelbuttonpanel>\r\n    </div>\r\n</div>\r\n<div class=\"kendo-panel-footer\" *ngIf=\"mode== 'Add' || mode== 'Edit'\">\r\n    <savecancelbuttonpanel [disableSaveButton]=\" !entity.itemHierarchyMinMaxEntity.minMaxDescription || !entity.itemHierarchyMinMaxEntity.allocationDescription ||disableSaveButton \" (onSaveClick)=\"onClickSave()\" (onCancelClick)=\"closeChild()\"></savecancelbuttonpanel>\r\n</div>\r\n<loader *ngIf=\"isLoading\"></loader>\r\n";

/***/ }),

/***/ 2158:
/***/ (function(module, exports) {

module.exports = "<div class=\"kendo-panel-body view-panel\" [style.height.px]=\"kpScrollHeight\">\r\n    <div class=\"fix-panel\" *ngIf=\"mode== 'View'  || mode== 'Delete'\">\r\n        <div class=\"Payee Detail\">\r\n            <div class=\"row\">\r\n                <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                    <div class=\"form-group\">\r\n                        <strong class=\"vp-title\"> Title:</strong>\r\n                        <p class=\"vp-value\">{{entity.itemHierMinMaxAllocationsEntity.titleDescription}}</p>\r\n                    </div>\r\n                </div>\r\n                <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                    <div class=\"form-group\">\r\n                        <strong class=\"vp-title\">Release Group:</strong>\r\n                        <p class=\"vp-value\">{{entity.itemHierMinMaxAllocationsEntity.releaseGroupDescription}}</p>\r\n                    </div>\r\n                </div>\r\n                <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                    <div class=\"form-group\">\r\n                        <strong class=\"vp-title\">Territory:</strong>\r\n                        <p class=\"vp-value\">{{entity.itemHierMinMaxAllocationsEntity.territoryName}}</p>\r\n                    </div>\r\n                </div>\r\n                <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                    <div class=\"form-group\">\r\n                        <strong class=\"vp-title\">Effective Date:</strong>\r\n                        <p class=\"vp-value\">{{entity.itemHierMinMaxAllocationsEntity.effectiveDateFormatted}}</p>\r\n                    </div>\r\n                </div>\r\n            </div>\r\n            <div class=\"row\">\r\n                <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                    <div class=\"form-group\">\r\n                        <strong class=\"vp-title\">Expiration Date:</strong>\r\n                        <p class=\"vp-value\">{{entity.itemHierMinMaxAllocationsEntity.expirationDateFormatted}}</p>\r\n                    </div>\r\n                </div>\r\n                <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                    <div class=\"form-group\">\r\n                        <strong class=\"vp-title\">Allocation %:</strong>\r\n                        <p class=\"vp-value\">{{entity.itemHierMinMaxAllocationsEntity.allocationPercentage}}</p>\r\n                    </div>\r\n                </div>\r\n                <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                    <div class=\"form-group\">\r\n                        <strong class=\"vp-title\"> Allocation Amt :</strong>\r\n                        <p class=\"vp-value\">{{entity.itemHierMinMaxAllocationsEntity.allocationAmount}}</p>\r\n                    </div>\r\n                </div>\r\n            </div>\r\n        </div>\r\n    </div>\r\n    <div class=\"ad-ed-panel\" *ngIf=\"mode== 'Add' || mode== 'Edit'\">\r\n        <div class=\"row\">\r\n            <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                <div class=\"form-group\">\r\n                    <div class=\"mask-text\">\r\n                        <autocompletelist [(AutodataSource)]=\"autoDataSource.titleList\" [(selectedValue)]=\"entity.itemHierMinMaxAllocationsEntity.titleDescription\" (onValueChange)=\"onTitleChange($event)\" [istoggle]=\"'true'\" [AutoReset]=\"'true'\" class=\"cust-widget\"></autocompletelist>\r\n                        <label class=\"control-label\">Title </label>\r\n                        <i class=\"bar\"></i>\r\n                    </div>\r\n                </div>\r\n            </div>\r\n            <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                <div class=\"form-group\">\r\n                    <div class=\"mask-text\">\r\n                        <autocompletelist [(AutodataSource)]=\"autoDataSource.releaseGroupList\" [(selectedValue)]=\"entity.itemHierMinMaxAllocationsEntity.releaseGroupDescription\" (onValueChange)=\"onReleaseGroupChange($event)\" [istoggle]=\"'true'\" [AutoReset]=\"'true'\" class=\"cust-widget\"></autocompletelist>\r\n                        <label class=\"control-label\">Release Group </label>\r\n                        <i class=\"bar\"></i>\r\n                    </div>\r\n                </div>\r\n            </div>\r\n            <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                <div class=\"form-group\">\r\n                    <div class=\"mask-text data-clear-button\">\r\n                        <input type=\"text\" name=\"TerritoryName\" #TerritoryName=\"ngModel\" [(ngModel)]=\"entity.itemHierMinMaxAllocationsEntity.territoryName\" readonly />\r\n                        <label class=\"control-label\" for=\"TerritoryName\"> Territory </label>\r\n                        <span class=\"cust-side-btn\" (click)=\"openFlyoffSearch()\" title=\"Flyoff Search\">\r\n                            <span class=\"k-icon k-i-find-and-replace\"></span>\r\n                        </span>\r\n                        <span class=\"k-icon k-clear-value k-i-close\" title=\"clear\" (click)=\"clearFlyOffSearch($event)\">\r\n                        </span>\r\n                        <i class=\"bar\"></i>\r\n                    </div>\r\n                </div>\r\n            </div>\r\n            <div class=\"col-xs-12 col-md-6 col-md-3\">\r\n                <div class=\"form-group\">\r\n                    <div class=\"mask-text cust-text-focus\">\r\n                        <datepicker id=\"EffectiveDate\" [(datepickerValue)]=\"entity.itemHierMinMaxAllocationsEntity.effectiveDate\" (onChange)=\"onChangeEffectiveDate($event)\" (onClear)=\"onClearEffectiveDate($event)\" [(ngModel)]=\"entity.itemHierMinMaxAllocationsEntity.effectiveDateFormatted\" ngDefaultControl name=\"EffectiveDate\" class=\"cust-widget\" [isDisabled]=\"mode=='Edit'\" required></datepicker>\r\n                        <label class=\"control-label\">Effective Date <span class=\"k-required\">*</span></label>\r\n                        <i class=\"bar\"></i>\r\n                    </div>\r\n                </div>\r\n            </div>\r\n        </div>\r\n        <div class=\"row\">\r\n            <div class=\"col-xs-12 col-md-6 col-md-3\">\r\n                <div class=\"form-group\">\r\n                    <div class=\"mask-text cust-text-focus\">\r\n                        <datepicker id=\"ExpirationDate\" [(datepickerValue)]=\"entity.itemHierMinMaxAllocationsEntity.expirationDate\" (onChange)=\"onChangeExpirationDate($event)\" (onClear)=\"onClearExpirationDate($event)\" [(ngModel)]=\"entity.itemHierMinMaxAllocationsEntity.expirationDateFormatted\" ngDefaultControl name=\"ExpirationDate\" class=\"cust-widget\"></datepicker>\r\n                        <label class=\"control-label\">Expiration Date </label>\r\n                        <i class=\"bar\"></i>\r\n                    </div>\r\n                </div>\r\n            </div>\r\n            <div class=\"col-xs-12 col-lg-6 or-operator-wrap\">\r\n                <div class=\"row\">\r\n                    <div class=\"col-xs-12 col-sm-6\">\r\n                        <div class=\"form-group\">\r\n                            <span class=\"k-icon k-i-percent icon-placeholder\">\r\n                            </span>\r\n                            <div class=\"mask-text focused cust-widget\">\r\n                                <kendo-numerictextbox [value]=\"entity.itemHierMinMaxAllocationsEntity.allocationPercentage\" [format]=\"'n2'\" [min]=\"0.01\" [max]=\"100.00\" [autoCorrect]=\"true\" [(ngModel)]=\"entity.itemHierMinMaxAllocationsEntity.allocationPercentage\"></kendo-numerictextbox>\r\n                                <label class=\"control-label\">Allocation <span class=\"k-required\">*</span></label>\r\n                                <i class=\"bar\"></i>\r\n                            </div>\r\n                        </div>\r\n                        <span class=\"or-operator\">\r\n                            <strong>OR</strong>\r\n                        </span>\r\n                    </div>\r\n                    <div class=\"col-xs-12 col-sm-6\">\r\n                        <div class=\"form-group\">\r\n                            <div class=\"mask-text focused cust-widget\">\r\n                                <kendo-numerictextbox name=\"allocationAmount\" [value]=\"entity.itemHierMinMaxAllocationsEntity.allocationAmount\" [format]=\"'n2'\" [min]=\"-999999\" [max]=\"9999999\" [autoCorrect]=\"true\" [(ngModel)]=\"entity.itemHierMinMaxAllocationsEntity.allocationAmount\"></kendo-numerictextbox>\r\n                                <label class=\"control-label\"> Allocation Amt <span class=\"k-required\">*</span></label>\r\n                                <i class=\"bar\"></i>\r\n                            </div>\r\n                        </div>\r\n                    </div>\r\n                </div>\r\n            </div>\r\n        </div>\r\n    </div>\r\n</div>\r\n<div class=\"kendo-panel-footer\" *ngIf=\"mode== 'View'  || mode== 'Delete'\">\r\n    <auditdetail [CreatedBy]=\"entity.itemHierMinMaxAllocationsEntity.createdby\" [CreatedOn]=\"entity.itemHierMinMaxAllocationsEntity.createdDate | date\" [ModifiedBy]=\"entity.itemHierMinMaxAllocationsEntity.revisedBy\" [ModifiedOn]=\"entity.itemHierMinMaxAllocationsEntity.revisedDate | date\"></auditdetail>\r\n    <div class=\"text-right\" *ngIf=\"mode == 'Delete'\">\r\n        <deletecancelbuttonpanel (onOkClick)=\"onClickDelete()\" (onCancelClick)=\"closeChild()\"></deletecancelbuttonpanel>\r\n    </div>\r\n</div>\r\n<div class=\"kendo-panel-footer\" *ngIf=\"mode== 'Add' || mode== 'Edit'\">\r\n    <auditdetail *ngIf=\"mode== 'Edit'\" [CreatedBy]=\"entity.itemHierMinMaxAllocationsEntity.createdby\" [CreatedOn]=\"entity.itemHierMinMaxAllocationsEntity.createdDate | date\" [ModifiedBy]=\"entity.itemHierMinMaxAllocationsEntity.revisedBy\" [ModifiedOn]=\"entity.itemHierMinMaxAllocationsEntity.revisedDate | date\"></auditdetail>\r\n    <savecancelbuttonpanel [disableSaveButton]=\"!entity.itemHierMinMaxAllocationsEntity.effectiveDateFormatted||  disableSaveButton \" (onSaveClick)=\"onClickSave()\" (onCancelClick)=\"closeChild()\"></savecancelbuttonpanel>\r\n</div>\r\n\r\n<kendo-dialog title=\"Search Detail\" *ngIf=\"isTerritoryOpenSearch\" (close)=\"closeSearch()\" class=\"cust-kendo-dialog edit-dialog lg-dialog\" [ngDraggable]=\"draggable\" [handle]=\"myHandle\">\r\n    <div class=\"dlg-draggable \" #myHandle>\r\n    </div>\r\n    <div class=\"cust-kendo-content minHeight\">\r\n        <territory-hierarchy (onTreeNodeClick)=\"onClickflyoff($event)\" [treeViewHeight]=\"treeViewHeightDlgCal\"></territory-hierarchy>\r\n    </div>\r\n    <div class=\"cust-kendo-dialog-buttons\">\r\n        <div class=\"text-right\">\r\n            <button class=\"k-button k-primary\" (click)=\"onFlyOffOk()\">OK</button>\r\n            <button class=\"k-button\" (click)=\"closeSearch()\">Cancel</button>\r\n        </div>\r\n    </div>\r\n</kendo-dialog>\r\n<loader *ngIf=\"isLoading\"></loader>\r\n";

/***/ }),

/***/ 2159:
/***/ (function(module, exports) {

module.exports = "<div class=\"cust-kendo-content\">\r\n    <div class=\"row\">\r\n        <div class=\"col-xs-12 col-sm-6\">\r\n            <div class=\"form-group\">\r\n                <div class=\"mask-text\">\r\n                    <input type=\"text\" name=\"descriptiontxt\" [(ngModel)]=\"entity.itemHierNewVersionEntity.itemDescription\" class=\"input-text\" inputfocus required />\r\n                    <label class=\"control-label\" for=\"descriptiontxt\">Item Description  <span class=\"k-required\"> * </span></label>\r\n                    <i class=\"bar\"></i>\r\n                </div>\r\n            </div>\r\n        </div>\r\n        <div class=\"col-xs-12 col-sm-6\">\r\n            <div class=\"form-group\">\r\n                <div class=\"mask-text cust-text-focus\">\r\n                    <datepicker id=\"periodEndDate\" [(datepickerValue)]=\"entity.itemHierNewVersionEntity.effectiveDate\" (onClear)=\"onEffectiveDateClear()\" (onChange)=\"onEffectiveDateChange($event)\" [(ngModel)]=\"entity.itemHierNewVersionEntity.effectiveDateFormatted\" ngDefaultControl class=\" cust-widget\" required></datepicker>\r\n                    <label class=\"control-label\"> Effective Date <span class=\"k-required\"> * </span> </label>\r\n                    <i class=\"bar\"></i>\r\n                </div>\r\n            </div>\r\n        </div>\r\n    </div>\r\n</div>\r\n<div class=\"cust-kendo-dialog-buttons\">\r\n    <div class=\"inline-control text-right\">\r\n        <div class=\"inline-group\">\r\n            <button class=\"k-button\" type=\"button\" (click)=\"onClickReset()\">Reset</button>\r\n        </div>\r\n        <div class=\"inline-group\">\r\n            <savecancelbuttonpanel [disableSaveButton]=\"!entity.itemHierNewVersionEntity.itemDescription || !this.entity.itemHierNewVersionEntity.effectiveDate || this.disableSaveButton\" (onSaveClick)=\"onClickSave()\" (onCancelClick)=\"closeChild()\"></savecancelbuttonpanel>\r\n        </div>\r\n    </div>\r\n</div>\r\n<loader *ngIf=\"isLoading\"></loader>\r\n";

/***/ }),

/***/ 2160:
/***/ (function(module, exports) {

module.exports = "<div class=\"kendo-panel-body view-panel\" [style.height.px]=\"kpScrollHeight\">\r\n    <div class=\"fix-panel\" *ngIf=\"mode== 'View'  || mode== 'Delete'\">\r\n        <h5 class=\"h5\"> <span>Recoup From...</span></h5>\r\n        <div class=\"row\">\r\n            <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                <div class=\"form-group\">\r\n                    <strong class=\"vp-title\">Statement :</strong>\r\n                    <p class=\"vp-value\">{{entity.itemHierRecoupableStmtEntity.obligationNumber}}</p>\r\n                </div>\r\n            </div>\r\n            <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                <div class=\"form-group\">\r\n                    <strong class=\"vp-title\">Item : </strong>\r\n                    <p class=\"vp-value\">{{entity.itemHierRecoupableStmtEntity.recoupDescription}}</p>\r\n                </div>\r\n            </div>\r\n            <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                <div class=\"form-group\">\r\n                    <strong class=\"vp-title\">Recoupment Pct : </strong>\r\n                    <p class=\"vp-value\">{{entity.itemHierRecoupableStmtEntity.recoupPercent}}</p>\r\n                </div>\r\n            </div>\r\n        </div>\r\n    </div>\r\n    <div class=\"ad-ed-panel\" *ngIf=\"mode== 'Edit'\">\r\n        <h5 class=\"h5\"> <span>Recoup From...</span></h5>\r\n        <div class=\"row\">\r\n            <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                <div class=\"form-group\">\r\n                    <div class=\"mask-text\">\r\n                        <input type=\"text\" name=\"statementtxt\" [(ngModel)]=\"entity.itemHierRecoupableStmtEntity.obligationNumber\" [disabled]=\"mode=='Edit'\" class=\"input-text\" inputfocus />\r\n                        <label class=\"control-label\" for=\"itemtxt\">Statement </label>\r\n                        <i class=\"bar\"></i>\r\n                    </div>\r\n                </div>\r\n            </div>\r\n            <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                <div class=\"form-group\">\r\n                    <div class=\"mask-text\">\r\n                        <input type=\"text\" name=\"itemtxt\" [(ngModel)]=\"entity.itemHierRecoupableStmtEntity.recoupDescription\" [disabled]=\"mode=='Edit'\" class=\"input-text\" inputfocus />\r\n                        <label class=\"control-label\" for=\"descriptiontxt\">Item </label>\r\n                        <i class=\"bar\"></i>\r\n                    </div>\r\n                </div>\r\n            </div>\r\n            <div class=\"col-xs-12 col-sm-3 col-md-3\">\r\n                <div class=\"form-group\">\r\n                    <div class=\"mask-text cust-widget cust-text-focus\">\r\n                        <kendo-numerictextbox name=\"recoupmentpct\" [format]=\"'n2'\" [value]=\"entity.itemHierRecoupableStmtEntity.recoupPercent\" [autoCorrect]=\"true\" [(ngModel)]=\"entity.itemHierRecoupableStmtEntity.recoupPercent\" [min]=\"-100\" [max]=\"100\" inputfocus>\r\n                        </kendo-numerictextbox>\r\n                        <label class=\"control-label\" for=\"recoupmentpct\"> Recoupment Pct <span class=\"k-required\"> * </span> </label>\r\n                        <i class=\"bar\"></i>\r\n                    </div>\r\n                </div>\r\n            </div>\r\n        </div>\r\n    </div>\r\n    <div class=\"ad-ed-panel\" *ngIf=\"mode== 'Add'\">\r\n        <h5 class=\"h5\"> <span>Recoup From...</span></h5>\r\n        <div class=\"row\">\r\n            <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                <div class=\"form-group\">\r\n                    <div class=\"mask-text data-clear-button\">\r\n                        <input type=\"text\" name=\"contract\" [ngModel]=\"entity.itemHierRecoupableStmtEntity.obligationNumber\" readonly inputfocus required />\r\n                        <label class=\"control-label\" for=\"contract\"> Obligation Nbr  <span class=\"k-required\">*</span></label>\r\n                        <span class=\"k-icon k-clear-value k-i-close\" title=\"clear\" (click)=\"clearFlyOffSearch($event)\">\r\n                        </span>\r\n                        <span class=\"cust-side-btn\" (click)=\"openFlyoffSearch()\" title=\"Flyoff Search\">\r\n                            <span class=\"k-icon k-i-find-and-replace\"></span>\r\n                        </span>\r\n                        <i class=\"bar\"></i>\r\n                    </div>\r\n                </div>\r\n            </div>\r\n            <button (click)=\"onClickSearch()\" [disabled]=\"!entity.itemHierRecoupableStmtEntity.obligationNumber\" class=\"k-button\" [primary]=\"true\" kendoButton>Search</button>\r\n        </div>\r\n        <div class=\"row\">\r\n            <div class=\"col-xs-12\">\r\n                <gridview *ngIf=\"gridData\" [data]=\"gridData\" [config]=\"config\" [columns]=\"GridModel\" [state]=\"state\" (resetFilter)=\"resetFilter()\" (dataStateChange)=\"dataStateChange($event)\" [selectOnlyCell]=\"true\" preserveWHiteSpace=\"true\" (onSelectrow)=\"onSelectGridRow($event)\" (ondblClickrow)=\"onSelectGridRow($event)\"></gridview>\r\n            </div>\r\n        </div>\r\n    </div>\r\n</div>\r\n<div class=\"kendo-panel-footer text-right\" *ngIf=\"mode== 'View' || mode== 'Delete'\">\r\n    <deletecancelbuttonpanel *ngIf=\"mode== 'Delete'\" (onOkClick)=\"onClickDelete()\" (onCancelClick)=\"closeChild()\"></deletecancelbuttonpanel>\r\n</div>\r\n<div class=\"kendo-panel-footer\" *ngIf=\"mode== 'Add' || mode== 'Edit'\">\r\n    <div class=\"inline-control text-right\">\r\n        <div class=\"inline-group\">\r\n            <savecancelbuttonpanel [disableSaveButton]=\"(mode== 'Edit' && !entity.itemHierRecoupableStmtEntity.recoupPercent) ||(mode== 'Add' &&(GridResult == null || GridResult.length == 0))\" (onSaveClick)=\"onClickSave()\" (onCancelClick)=\"closeChild()\"></savecancelbuttonpanel>\r\n        </div>\r\n    </div>\r\n</div>\r\n<kendo-dialog title=\"Statement Search\" *ngIf=\"flyOffMode !=''\" (close)=\"closeSearch()\" class=\"cust-kendo-dialog edit-dialog lg-dialog\" [ngDraggable]=\"draggable\" [handle]=\"myHandle\">\r\n    <div class=\"dlg-draggable \" #myHandle>\r\n    </div>\r\n    <statementsearch (ondblClickRow)=\"ondblClickflyoff($event)\" (onselRow)=\"onClickFlyoff($event)\"></statementsearch>\r\n    <div class=\"cust-kendo-dialog-buttons\">\r\n        <div class=\"text-right\">\r\n            <button class=\"k-button k-primary\" (click)=\"onFlyOffOk()\">OK</button>\r\n            <button class=\"k-button\" (click)=\"closeSearch()\">Cancel</button>\r\n        </div>\r\n    </div>\r\n</kendo-dialog>\r\n<loader *ngIf=\"isLoading\"></loader>";

/***/ }),

/***/ 2162:
/***/ (function(module, exports) {

module.exports = "<div class=\"kendo-panel-body view-panel\" [style.height.px]=\"kpScrollHeight\">\r\n    <div class=\"fix-panel\" *ngIf=\"mode== 'View'  || mode== 'Delete'\">\r\n        <section class=\"top-result-ctrl\" #topResultCtrl>\r\n            <h5 class=\"h5\"> <span> Items Detail </span></h5>\r\n            <div class=\"row\">\r\n                <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                    <div class=\"form-group\">\r\n                        <strong class=\"vp-title\"> Item Code:</strong>\r\n                        <p class=\"vp-value\">{{entity.itemHierTotalEntity.statementItemCode}}</p>\r\n                    </div>\r\n                </div>\r\n                <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                    <div class=\"form-group\">\r\n                        <strong class=\"vp-title\"> Item Description:</strong>\r\n                        <p class=\"vp-value\">{{entity.itemHierTotalEntity.statementItemDescription}}</p>\r\n                    </div>\r\n                </div>\r\n                <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                    <div class=\"form-group\">\r\n                        <strong class=\"vp-title\">Effective Date:</strong>\r\n                        <p class=\"vp-value\">{{entity.itemHierTotalEntity.effectiveDateFormatted}}</p>\r\n                    </div>\r\n                </div>\r\n                <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                    <div class=\"form-group\">\r\n                        <strong class=\"vp-title\">Expiration Date:</strong>\r\n                        <p class=\"vp-value\">{{entity.itemHierTotalEntity.expirationDateFormatted}}</p>\r\n                    </div>\r\n                </div>\r\n            </div>\r\n            <div class=\"row\">\r\n                <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                    <div class=\"form-group\">\r\n                        <strong class=\"vp-title\"> Item Code:</strong>\r\n                        <p class=\"vp-value\">{{entity.itemHierTotalEntity.columnDesc}}</p>\r\n                    </div>\r\n                </div>\r\n            </div>\r\n            <h5 class=\"h5\"> <span> Item Options </span></h5>\r\n            <div class=\"row\">\r\n\r\n                <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                    <div class=\"form-group\">\r\n                        <label class=\"control control-checkbox\">\r\n                            Exclude from Calculate\r\n                            <input type=\"checkbox\" disabled name=\"excludefromCalcIndicator\" [checked]=\"entity.itemHierTotalEntity.excludefromCalcIndicator\" [(ngModel)]=\"entity.itemHierTotalEntity.excludefromCalcIndicator\" [disabled]=\"true\">\r\n                            <div class=\"control-indicator\"></div>\r\n                        </label>\r\n                    </div>\r\n                </div>\r\n                <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                    <div class=\"form-group control-inline-row\">\r\n                        <label class=\"control control-radio radio-inline\">\r\n                            Totals\r\n                            <input type=\"radio\" name=\"totalOnlyIndicator\" [(ngModel)]=\"entity.itemHierTotalEntity.totalOnlyIndicator\" [disabled]=\"true\" [value]=\"1\" />\r\n                            <div class=\"control-indicator\"></div>\r\n                        </label>\r\n                        <label class=\"control control-radio radio-inline\">\r\n                            Detail\r\n                            <input type=\"radio\" name=\"totalOnlyIndicator\" [(ngModel)]=\"entity.itemHierTotalEntity.totalOnlyIndicator\" [disabled]=\"true\" [value]=\"0\" />\r\n                            <div class=\"control-indicator\"></div>\r\n                        </label>\r\n                    </div>\r\n                </div>\r\n                <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                    <div class=\"form-group\">\r\n                        <label class=\"control control-checkbox\">\r\n                            Wizard Item\r\n                            <input type=\"checkbox\" disabled name=\"wizardIndicator\" [checked]=\"entity.itemHierTotalEntity.wizardIndicator\" [disabled]=\"true\" [(ngModel)]=\"entity.itemHierTotalEntity.wizardIndicator\">\r\n                            <div class=\"control-indicator\"></div>\r\n                        </label>\r\n                    </div>\r\n                </div>\r\n                <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                    <div class=\"form-group\">\r\n                        <strong class=\"vp-title\">Report in Schedule A column :</strong>\r\n                        <p class=\"vp-value\">{{entity.itemHierTotalEntity.scheduleDesc}}</p>\r\n                    </div>\r\n                </div>\r\n            </div>\r\n        </section>\r\n        <div class=\"row\">\r\n            <div class=\"col-xs-6 view-panel\">\r\n                <h5 class=\"h5\"> <span> Available </span></h5>\r\n                <gridviewcomplex [name]=\"'UnAssigned'\" *ngIf=\"gridDataUnAssign\" [data]=\"gridDataUnAssign\" [excelExportData]=\"gridResultUnAssign\" [selectAll]=\"false\" [config]=\"gridConfigUnAssign\" [columns]=\"GridModelUnAssigned\" [state]=\"gridUnAssignState\" (onMultiSelect)=\"onMultiselectUnAssign($event)\" (dataStateChange)=\"dataStateChangeUnAssign($event)\" (resetFilter)=\"resetFilterUnAssign()\"></gridviewcomplex>\r\n            </div>\r\n            <div class=\"col-xs-6 view-panel\">\r\n                <h5 class=\"h5\"> <span> Assigned </span> </h5>\r\n                <gridviewcomplex [name]=\"'Assigned'\" *ngIf=\"gridDataAssign\" [data]=\"gridDataAssign\" [excelExportData]=\"gridResultAssign\" [selectAll]=\"false\" [config]=\"gridConfigAssign\" [columns]=\"GridModelAssigned\" [state]=\"gridAssignState\" (onMultiSelect)=\"onMultiselectAssign($event)\" (dataStateChange)=\"dataStateChangeAssign($event)\" (resetFilter)=\"resetFilterAssign()\"></gridviewcomplex>\r\n            </div>\r\n        </div>\r\n    </div>\r\n    <div class=\"ad-ed-panel\" *ngIf=\"mode== 'Add' || mode== 'Edit'\">\r\n        <section class=\"top-result-ctrl\" #topResultCtrl>\r\n            <h5 class=\"h5\"> <span> Items Detail </span></h5>\r\n            <div class=\"row\">\r\n                <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                    <div class=\"form-group\">\r\n                        <div class=\"mask-text\">\r\n                            <input name=\"totalitemCode\" type=\"text\" #totalitemCode=\"ngModel\" [(ngModel)]=\"entity.itemHierTotalEntity.statementItemCode\" [disabled]=\"mode=='Edit'\" inputfocus required />\r\n                            <label class=\"control-label\">Item Code <span class=\"k-required\">*</span></label>\r\n                            <i class=\"bar\"></i>\r\n                        </div>\r\n                    </div>\r\n                </div>\r\n                <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                    <div class=\"form-group\">\r\n                        <div class=\"mask-text\">\r\n                            <input name=\"itemCode\" type=\"text\" #itemCode=\"ngModel\" [(ngModel)]=\"entity.itemHierTotalEntity.statementItemDescription\" inputfocus required />\r\n                            <label class=\"control-label\">Item Description <span class=\"k-required\">*</span></label>\r\n                            <i class=\"bar\"></i>\r\n                        </div>\r\n                    </div>\r\n                </div>\r\n                <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                    <div class=\"form-group\">\r\n                        <div class=\"mask-text cust-text-focus\">\r\n                            <datepicker id=\"EffectiveDate\" [(datepickerValue)]=\"entity.itemHierTotalEntity.effectiveDate\" (onChange)=\"onChangeEffectiveDate($event)\" (onClear)=\"onClearEffectiveDate($event)\" [(ngModel)]=\"entity.itemHierTotalEntity.effectiveDateFormatted\" ngDefaultControl name=\"EffectiveDate\" class=\"cust-widget\" [isDisabled]=\"mode=='Edit'\" required></datepicker>\r\n                            <label class=\"control-label\">Effective Date  <span class=\"k-required\">*</span></label>\r\n                            <i class=\"bar\"></i>\r\n                        </div>\r\n                    </div>\r\n                </div>\r\n                <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                    <div class=\"form-group\">\r\n                        <div class=\"mask-text cust-text-focus\">\r\n                            <datepicker id=\"ExpirationDate\" [(datepickerValue)]=\"entity.itemHierTotalEntity.expirationDate\" (onChange)=\"onChangeExpirationDate($event)\" (onClear)=\"onClearExpirationDate($event)\" [(ngModel)]=\"entity.itemHierTotalEntity.expirationDateFormatted\" ngDefaultControl name=\"ExpirationDate\" class=\"cust-widget\"></datepicker>\r\n                            <label class=\"control-label\">Expiration Date </label>\r\n                            <i class=\"bar\"></i>\r\n                        </div>\r\n                    </div>\r\n                </div>\r\n            </div>\r\n            <div class=\"row\">\r\n                <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                    <div class=\"form-group\">\r\n                        <div class=\"mask-text\">\r\n                            <autocompletelist [(AutodataSource)]=\"autoDataSource.itemCategoryList\" [(selectedValue)]=\"entity.itemHierTotalEntity.itemCategoryDesc\" (onValueChange)=\"onItemCategoryChange($event)\" [istoggle]=\"'true'\" [AutoReset]=\"'true'\" class=\"cust-widget\" required></autocompletelist>\r\n                            <label class=\"control-label\">Item Category<span class=\"k-required\">*</span> </label>\r\n                            <i class=\"bar\"></i>\r\n                        </div>\r\n                    </div>\r\n                </div>\r\n            </div>\r\n            <h5 class=\"h5\"> <span> Item Options </span></h5>\r\n            <div class=\"row\">\r\n                <div class=\"col-xs-6 col-md-3\">\r\n                    <div class=\"form-group\">\r\n                        <label class=\"control pad0\"> Exclude from Calculate:</label>\r\n                        <label class=\"control control-checkbox checkbox-inline\">\r\n                            Yes\r\n                            <input type=\"checkbox\" name=\"excludeFromCalcIndicator\" [checked]=\"entity.itemHierTotalEntity.excludeFromCalcIndicator\" [(ngModel)]=\"entity.itemHierTotalEntity.excludeFromCalcIndicator\">\r\n                            <div class=\"control-indicator\"></div>\r\n                        </label>\r\n                    </div>\r\n                </div>\r\n                <div class=\"col-xs-6 col-md-3\">\r\n                    <div class=\"form-group control-inline-row\">\r\n                        <label class=\"control radio-inline pad0\"> Results: </label>\r\n                        <label class=\"control control-radio radio-inline\">\r\n                            Total\r\n                            <input type=\"radio\" name=\"totalOnlyIndicator\" [(ngModel)]=\"entity.itemHierTotalEntity.totalOnlyIndicator\" [disabled]=\"true\" [value]=\"1\">\r\n                            <div class=\"control-indicator\"></div>\r\n                        </label>\r\n                        <label class=\"control control-radio radio-inline\">\r\n                            Details\r\n                            <input type=\"radio\" name=\"totalOnlyIndicator\" [(ngModel)]=\"entity.itemHierTotalEntity.totalOnlyIndicator\" [disabled]=\"true\" [value]=\"0\">\r\n                            <div class=\"control-indicator\"></div>\r\n                        </label>\r\n                    </div>\r\n                </div>\r\n                <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                    <div class=\"form-group\">\r\n                        <label class=\"control control-checkbox\">\r\n                            Wizard Item\r\n                            <input type=\"checkbox\" name=\"wizardIndicator\" [checked]=\"entity.itemHierTotalEntity.wizardIndicator\" [(ngModel)]=\"entity.itemHierTotalEntity.wizardIndicator\" [disabled]=\"entity.contractId>10\">\r\n                            <div class=\"control-indicator\"></div>\r\n                        </label>\r\n                    </div>\r\n                </div>\r\n                <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                    <div class=\"form-group\">\r\n                        <div class=\"mask-text\">\r\n                            <autocompletelist [(AutodataSource)]=\"autoDataSource.scheduleAList\" [(selectedValue)]=\"entity.itemHierTotalEntity.scheduleDesc\" (onValueChange)=\"onScheduleAChange($event)\" [istoggle]=\"'true'\" [AutoReset]=\"'true'\" class=\"cust-widget\" [Disabled]=\"true\"></autocompletelist>\r\n                            <label class=\"control-label\">Report in Schedule A column </label>\r\n                            <i class=\"bar\"></i>\r\n                        </div>\r\n                    </div>\r\n                </div>\r\n            </div>\r\n        </section>\r\n        <div class=\"row\">\r\n            <div class=\"col-xs-6 view-panel\">\r\n                <h5 class=\"h5\"> <span> Available </span></h5>\r\n                <gridviewcomplexdraggable [name]=\"'UnAssigned'\" [data]=\"gridDataUnAssign\" [excelExportData]=\"gridResultUnAssign\" [selectAll]=\"false\" [config]=\"gridConfigUnAssign\" [columns]=\"GridModelUnAssigned\" [state]=\"gridUnAssignState\" (onMultiSelect)=\"onMultiselectUnAssign($event)\" (dataStateChange)=\"dataStateChangeUnAssign($event)\" (resetFilter)=\"resetFilterUnAssign()\"></gridviewcomplexdraggable>\r\n            </div>\r\n            <div class=\"col-xs-6 view-panel\">\r\n                <h5 class=\"h5\"> <span> Assigned </span> </h5>\r\n                <gridviewcomplexdraggable [name]=\"'Assigned'\" [data]=\"gridDataAssign\" [excelExportData]=\"gridResultAssign\" [selectAll]=\"false\" [config]=\"gridConfigAssign\" [columns]=\"GridModelAssigned\" [state]=\"gridAssignState\" (onMultiSelect)=\"onMultiselectAssign($event)\" (dataStateChange)=\"dataStateChangeAssign($event)\" (resetFilter)=\"resetFilterAssign()\"></gridviewcomplexdraggable>\r\n            </div>\r\n        </div>\r\n        <div class=\"row form-group-reverse\" #btmResultCtrl>\r\n            <div class=\"col-xs-12 text-center\">\r\n                <div class=\"inline-control\">\r\n                    <div class=\"inline-group\">\r\n                        <button class=\"k-button  k-primary\" (click)=\"onClickAdd()\" [disabled]=\"!this.gridDataUnAssign && !this.entity.itemHierTotalEntity.mySelectionsUnassigned\">Add</button>\r\n                    </div>\r\n                    <div class=\"inline-group\">\r\n                        <button class=\"k-button  k-primary\" (click)=\"onClickSubstract()\" [disabled]=\"!this.gridDataUnAssign && !this.entity.itemHierTotalEntity.mySelectionsUnassigned\">Substract</button>\r\n                    </div>\r\n                    <div class=\"inline-group\">\r\n                        <button class=\"k-button\" (click)=\"onClickRemove()\" [disabled]=\"!this.gridResultAssign && !this.entity.itemHierTotalEntity.mySelectionsAssigned\">Remove</button>\r\n                    </div>\r\n                </div>\r\n            </div>\r\n        </div>\r\n    </div>\r\n</div>\r\n<div class=\"kendo-panel-footer text-right\" *ngIf=\"mode== 'Delete'\">\r\n    <deletecancelbuttonpanel (onOkClick)=\"onClickDelete()\" (onCancelClick)=\"closeChild()\"></deletecancelbuttonpanel>\r\n</div>\r\n<div class=\"kendo-panel-footer text-right\" *ngIf=\"mode== 'Add' || mode== 'Edit'\">\r\n    <savecancelbuttonpanel [disableSaveButton]=\"checkFormValid()\" (onSaveClick)=\"onClickSave()\" (onCancelClick)=\"closeChild()\"></savecancelbuttonpanel>\r\n</div>\r\n<kendo-dialog title=\"Item Deletion - Dependency List\" *ngIf=\"showDependency\" (close)=\"onClickClose()\" class=\"cust-kendo-dialog edit-dialog lg-dialog\" [ngDraggable]=\"draggable\" [handle]=\"myHandle\">\r\n    <div class=\"dlg-draggable \" #myHandle>\r\n    </div>\r\n    <setupstmtItemHier-deletiondependency [itemCode]=\"itemCode\" [stmtItemCode]=\"entity.itemHierTotalEntity.statementItemCode\" [header]=\"header\" [statementId]=\"entity.statementId\" (onclickClose)=\"onClickClose($event)\"></setupstmtItemHier-deletiondependency>\r\n</kendo-dialog>\r\n<loader *ngIf=\"isLoading\"></loader>\r\n";

/***/ }),

/***/ 2163:
/***/ (function(module, exports) {

module.exports = "<div class=\"kendo-panel-body view-panel\" [style.height.px]=\"kpScrollHeight\">\r\n    <div class=\"fix-panel\" *ngIf=\"mode== 'View'  || mode== 'Delete'\">\r\n        <div class=\"row\">\r\n            <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                <div class=\"form-group\">\r\n                    <strong class=\"vp-title\"> Item Code:</strong>\r\n                    <p class=\"vp-value\">{{entity.itemHierarchyContractEntity.statementItemCode}}</p>\r\n                </div>\r\n            </div>\r\n            <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                <div class=\"form-group\">\r\n                    <strong class=\"vp-title\">Item Category :</strong>\r\n                    <p class=\"vp-value\">{{entity.itemHierarchyContractEntity.itemCategoryDesc}}</p>\r\n                </div>\r\n            </div>\r\n            <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                <div class=\"form-group\">\r\n                    <strong class=\"vp-title\">Description:</strong>\r\n                    <p class=\"vp-value\">{{entity.itemHierarchyContractEntity.statementItemDesc}}</p>\r\n                </div>\r\n            </div>\r\n            <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                <div class=\"form-group\">\r\n                    <strong class=\"vp-title\">Effective Date:</strong>\r\n                    <p class=\"vp-value\">{{entity.itemHierarchyContractEntity.effectiveDateFormatted}}</p>\r\n                </div>\r\n            </div>\r\n        </div>\r\n        <div class=\"row\">\r\n            <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                <div class=\"form-group\">\r\n                    <strong class=\"vp-title\">Expiration Date:</strong>\r\n                    <p class=\"vp-value\">{{entity.itemHierarchyContractEntity.expirationDateFormatted}}</p>\r\n                </div>\r\n            </div>\r\n            <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                <div class=\"form-group\">\r\n                    <strong class=\"vp-title\">Unit of Measurement:</strong>\r\n                    <p class=\"vp-value\">{{entity.itemHierarchyContractEntity.dbLocationDesc}}</p>\r\n                </div>\r\n            </div>\r\n        </div>\r\n        <h5 class=\"h5\"> <span> Item Options </span></h5>\r\n        <div class=\"row\">\r\n            <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                <div class=\"form-group\">\r\n                    <label class=\"control pad0\">\r\n                        Exclude from Calculate:\r\n                    </label>\r\n                    <label class=\"control control-checkbox\">\r\n                        Yes\r\n                        <input type=\"checkbox\" disabled name=\"excludeFromCalcInd\" [checked]=\"entity.itemHierarchyContractEntity.excludeFromCalcInd\" [(ngModel)]=\"entity.itemHierarchyContractEntity.excludeFromCalcInd\">\r\n                        <div class=\"control-indicator\"></div>\r\n                    </label>\r\n                </div>\r\n            </div>\r\n            <div class=\"col-xs-12 col-sm-6 col-md-3 col-lg-3\">\r\n                <div class=\"form-group\">\r\n                    <label class=\"control pad0\">\r\n                        Results :\r\n                    </label>\r\n                    <label class=\"control control-radio radio-inline\">\r\n                        Total\r\n                        <input type=\"radio\" name=\"totalOnlyInd\" [(ngModel)]=\"entity.itemHierarchyContractEntity.totalOnlyInd\" [disabled]=\"true\" [value]=\"1\" />\r\n                        <div class=\"control-indicator\"></div>\r\n                    </label>\r\n                    <label class=\"control control-radio radio-inline\">\r\n                        Detail\r\n                        <input type=\"radio\" name=\"totalOnlyInd\" [(ngModel)]=\"entity.itemHierarchyContractEntity.totalOnlyInd\" [disabled]=\"true\" [value]=\"0\" />\r\n                        <div class=\"control-indicator\"></div>\r\n                    </label>\r\n                </div>\r\n            </div>\r\n            <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                <div class=\"form-group\">\r\n                    <label class=\"control pad0\">\r\n                        Wizard Item :\r\n                    </label>\r\n                    <label class=\"control control-checkbox\">\r\n                        Yes\r\n                        <input type=\"checkbox\" disabled name=\"WizardInd\" [checked]=\"entity.itemHierarchyContractEntity.wizardInd\" [(ngModel)]=\"entity.itemHierarchyContractEntity.wizardInd\">\r\n                        <div class=\"control-indicator\"></div>\r\n                    </label>\r\n                </div>\r\n            </div>\r\n            <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                <div class=\"form-group\">\r\n                    <strong class=\"vp-title\">Schedule:</strong>\r\n                    <p class=\"vp-value\">{{entity.itemHierarchyContractEntity.scheduleDesc}}</p>\r\n                </div>\r\n            </div>\r\n        </div>\r\n        <h5 class=\"h5\"> <span> Constants </span></h5>\r\n        <div class=\" row\">\r\n            <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                <div class=\"form-group\">\r\n                    <strong class=\"vp-title\">Date:</strong>\r\n                    <p class=\"vp-value\">{{entity.itemHierarchyContractEntity.constantDateFormatted}}</p>\r\n                </div>\r\n            </div>\r\n            <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                <div class=\"form-group\">\r\n                    <strong class=\"vp-title\"> Amount:</strong>\r\n                    <p class=\"vp-value\">{{entity.itemHierarchyContractEntity.constantAmount}}</p>\r\n                </div>\r\n            </div>\r\n            <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                <div class=\"form-group\">\r\n                    <strong class=\"vp-title\"> String:</strong>\r\n                    <p class=\"vp-value\">{{entity.itemHierarchyContractEntity.constantString}}</p>\r\n                </div>\r\n            </div>\r\n        </div>\r\n        <h5 class=\"h5\"> <span> Expression </span></h5>\r\n        <div class=\"row\">\r\n            <div class=\"col-xs-12\">\r\n                <div class=\"form-group\">\r\n                    <strong class=\"vp-title\"> Expression:</strong>\r\n                    <p class=\"vp-value\">{{entity.itemHierarchyContractEntity.expr}}</p>\r\n                </div>\r\n            </div>\r\n        </div>\r\n    </div>\r\n    <div class=\"ad-ed-panel\" *ngIf=\"mode== 'Add' || mode== 'Edit'\">\r\n        <div class=\"row\">\r\n            <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                <div class=\"form-group\">\r\n                    <div class=\"mask-text\">\r\n                        <input name=\"itemCode\" type=\"text\" #itemCode=\"ngModel\" [(ngModel)]=\"entity.itemHierarchyContractEntity.statementItemCode\" inputfocus maxlength=\"20\" [disabled]=\"mode=='Edit'\" required />\r\n                        <label class=\"control-label\">Item Code:<span class=\"k-required\">*</span></label>\r\n                        <i class=\"bar\"></i>\r\n                    </div>\r\n                </div>\r\n            </div>\r\n            <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                <div class=\"form-group\">\r\n                    <div class=\"mask-text\">\r\n                        <autocompletelist [(AutodataSource)]=\"autoDataSource.itemCategoryList\" [(selectedValue)]=\"entity.itemHierarchyContractEntity.itemCategoryDesc\" (onValueChange)=\"onitemCategoryTypeChange($event)\" [istoggle]=\"'true'\" [AutoReset]=\"'true'\" class=\"cust-widget\" [Disabled]=\"mode=='Edit'\" required></autocompletelist>\r\n                        <label class=\"control-label\">Item Category:<span class=\"k-required\">*</span> </label>\r\n                        <i class=\"bar\"></i>\r\n                    </div>\r\n                </div>\r\n            </div>\r\n            <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                <div class=\"form-group\">\r\n                    <div class=\"mask-text\">\r\n                        <input name=\"description\" type=\"text\" #description=\"ngModel\" [(ngModel)]=\"entity.itemHierarchyContractEntity.statementItemDesc\" inputfocus maxlength=\"40\" required />\r\n                        <label class=\"control-label\">Description <span class=\"k-required\">*</span></label>\r\n                        <i class=\"bar\"></i>\r\n                    </div>\r\n                </div>\r\n            </div>\r\n            <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                <div class=\"form-group\">\r\n                    <div class=\"mask-text\">\r\n                        <autocompletelist [(AutodataSource)]=\"autoDataSource.unitofMeasurementList\" [(selectedValue)]=\"entity.itemHierarchyContractEntity.dbLocationDesc\" (onValueChange)=\"onunitofMeasurementChange($event)\" [istoggle]=\"'true'\" [AutoReset]=\"'true'\" class=\"cust-widget\"></autocompletelist>\r\n                        <label class=\"control-label\">Unit Of Measurement </label>\r\n                        <i class=\"bar\"></i>\r\n                    </div>\r\n                </div>\r\n            </div>\r\n        </div>\r\n        <div class=\"row\">\r\n            <div class=\"col-xs-12 col-md-6 col-md-3\">\r\n                <div class=\"form-group\">\r\n                    <div class=\"mask-text cust-text-focus\">\r\n                        <datepicker id=\"EffectiveDate\" [(datepickerValue)]=\"entity.itemHierarchyContractEntity.effectiveDate\" (onChange)=\"onChangeEffectiveDate($event)\" (onClear)=\"onClearEffectiveDate($event)\" [(ngModel)]=\"entity.itemHierarchyContractEntity.effectiveDateFormatted\" ngDefaultControl name=\"EffectiveDate\" class=\"cust-widget\" [isDisabled]=\"mode=='Edit'\" required></datepicker>\r\n                        <label class=\"control-label\">Effective Date <span class=\"k-required\">*</span></label>\r\n                        <i class=\"bar\"></i>\r\n                    </div>\r\n                </div>\r\n            </div>\r\n\r\n            <div class=\"col-xs-12 col-md-6 col-md-3\">\r\n                <div class=\"form-group\">\r\n                    <div class=\"mask-text cust-text-focus\">\r\n                        <datepicker id=\"ExpirationDate\" [(datepickerValue)]=\"entity.itemHierarchyContractEntity.expirationDate\" (onChange)=\"onChangeExpirationDate($event)\" (onClear)=\"onClearExpirationDate($event)\" [(ngModel)]=\"entity.itemHierarchyContractEntity.expirationDateFormatted\" ngDefaultControl name=\"ExpirationDate\" class=\"cust-widget\"></datepicker>\r\n                        <label class=\"control-label\">Expiration Date </label>\r\n                        <i class=\"bar\"></i>\r\n                    </div>\r\n                </div>\r\n            </div>\r\n        </div>\r\n        <h5 class=\"h5\"> <span> Item Options </span></h5>\r\n        <div class=\"row\">\r\n            <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                <div class=\"form-group\">\r\n                    <label class=\"control pad0\">\r\n                        Exclude from Calculate : \r\n                    </label>\r\n                    <label class=\"control control-checkbox\">\r\n                        Yes\r\n                        <input type=\"checkbox\" name=\"excludeFromCalcInd\" [checked]=\"entity.itemHierarchyContractEntity.excludeFromCalcInd\" [(ngModel)]=\"entity.itemHierarchyContractEntity.excludeFromCalcInd\">\r\n                        <div class=\"control-indicator\"></div>\r\n                    </label>\r\n                </div>\r\n            </div>\r\n            <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                <div class=\"form-group\">\r\n                    <label class=\"control pad0\">\r\n                        Results :\r\n                    </label>\r\n                    <label class=\"control control-radio radio-inline\">\r\n                         Total\r\n                        <input type=\"radio\" name=\"totalOnlyInd\" [(ngModel)]=\"entity.itemHierarchyContractEntity.totalOnlyInd\" [value]=\"1\">\r\n                        <div class=\"control-indicator\"></div>\r\n                    </label>\r\n                    <label class=\"control control-radio radio-inline\">\r\n                        Details\r\n                        <input type=\"radio\" name=\"totalOnlyInd\" [(ngModel)]=\"entity.itemHierarchyContractEntity.totalOnlyInd\" [value]=\"0\">\r\n                        <div class=\"control-indicator\"></div>\r\n                    </label>\r\n                </div>\r\n            </div>\r\n            <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                <div class=\"form-group\">\r\n                    <label class=\"control pad0\">\r\n                        Wizard Item : \r\n                    </label>\r\n                    <label class=\"control control-checkbox\">\r\n                     Yes\r\n                        <input type=\"checkbox\" name=\"wizardInd\" [checked]=\"entity.itemHierarchyContractEntity.wizardInd\" [(ngModel)]=\"entity.itemHierarchyContractEntity.wizardInd\" [disabled]=\"entity.contractId>10\">\r\n                        <div class=\"control-indicator\"></div>\r\n                    </label>\r\n                </div>\r\n            </div>\r\n            <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                <div class=\"form-group\">\r\n                    <div class=\"mask-text\">\r\n                        <autocompletelist [(AutodataSource)]=\"autoDataSource.scheduleAList\" [(selectedValue)]=\"entity.itemHierarchyContractEntity.scheduleDesc\" (onValueChange)=\"onscheduleAChange($event)\" [istoggle]=\"'true'\" [AutoReset]=\"'true'\" class=\"cust-widget\"></autocompletelist>\r\n                        <label class=\"control-label\">Schedule A </label>\r\n                        <i class=\"bar\"></i>\r\n                    </div>\r\n                </div>\r\n            </div>\r\n        </div>\r\n        <h5 class=\"h5\"> <span> Constant </span></h5>\r\n        <div class=\"row\">\r\n            <div class=\"col-xs-6 col-md-3 \">\r\n                <div class=\"form-group\">\r\n                    <div class=\"mask-text cust-text-focus\">\r\n                        <datepicker id=\"constantDate\" [isDisabled]=\"entity.itemHierarchyContractEntity.itemCategoryDesc !='DCONSTANT'\" [(datepickerValue)]=\"entity.itemHierarchyContractEntity.constantDate\" (onChange)=\"onDateChange($event)\" (onClear)=\"onDateClear($event)\" [(ngModel)]=\"entity.itemHierarchyContractEntity.constantDateFormatted\" ngDefaultControl name=\"constantDate\" class=\"cust-widget\"></datepicker>\r\n                        <label class=\"control-label\">Date</label>\r\n                        <i class=\"bar\"></i>\r\n                    </div>\r\n                </div>\r\n            </div>\r\n            <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                <div class=\"form-group\">\r\n                    <div class=\"mask-text focused cust-widget\">\r\n                        <kendo-numerictextbox [format]=\"'n6'\" [disabled]=\"entity.itemHierarchyContractEntity.itemCategoryDesc !='NCONSTANT'\" [value]=\"entity.itemHierarchyContractEntity.constantAmount\" [min]=\"0.01\" [max]=\"999999999999.99\" [autoCorrect]=\"true\" [(ngModel)]=\"entity.itemHierarchyContractEntity.constantAmount\"></kendo-numerictextbox>\r\n                        <label class=\"control-label\">Amount</label>\r\n                        <i class=\"bar\"></i>\r\n                    </div>\r\n                </div>\r\n            </div>\r\n            <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                <div class=\"form-group\">\r\n                    <div class=\"mask-text\">\r\n                        <input name=\"constantString\" maxlength=\"20\" [disabled]=\"entity.itemHierarchyContractEntity.itemCategoryDesc !='SCONSTANT'\" [value]=\"entity.itemHierarchyContractEntity.constantString\" type=\"text\" #constantString=\"ngModel\" [(ngModel)]=\"entity.itemHierarchyContractEntity.constantString\" inputfocus />\r\n                        <label class=\"control-label\">String</label>\r\n                        <i class=\"bar\"></i>\r\n                    </div>\r\n                </div>\r\n            </div>\r\n        </div>\r\n        <h5 class=\"h5\"> <span> Expression </span></h5>\r\n        <div class=\"row\">\r\n            <div class=\"col-xs-12 col-md-9\">\r\n                <div class=\"form-group\">\r\n                    <div class=\"mask-text\">\r\n                        <input name=\"expr\" type=\"text\" #expr=\"ngModel\" [disabled]=\"!entity.itemHierarchyContractEntity.itemCategoryDesc !='SCONSTANT'\" [(ngModel)]=\"entity.itemHierarchyContractEntity.expr\" inputfocus />\r\n                        <label class=\"control-label\">Expression</label>\r\n                        <i class=\"bar\"></i>\r\n                    </div>\r\n                </div>\r\n            </div>\r\n        </div>\r\n    </div>\r\n</div>\r\n<div class=\"kendo-panel-footer\" *ngIf=\"mode== 'View'  || mode== 'Delete'\">\r\n    <div class=\"text-right\" *ngIf=\"mode == 'Delete'\">\r\n        <deletecancelbuttonpanel (onOkClick)=\"onClickDelete()\" (onCancelClick)=\"closeChild()\"></deletecancelbuttonpanel>\r\n    </div>\r\n</div>\r\n<div class=\"kendo-panel-footer\" *ngIf=\"mode== 'Add' || mode== 'Edit'\">\r\n    <savecancelbuttonpanel [disableSaveButton]=\"checkFormValid()\" (onSaveClick)=\"onClickSave()\" (onCancelClick)=\"closeChild()\"></savecancelbuttonpanel>\r\n</div>\r\n<kendo-dialog title=\"Item Deletion - Dependency List\" *ngIf=\"showDependency\" (close)=\"onClickClose()\" class=\"cust-kendo-dialog edit-dialog lg-dialog\" [ngDraggable]=\"draggable\" [handle]=\"myHandle\">\r\n    <div class=\"dlg-draggable \" #myHandle>\r\n    </div>\r\n    <setupstmtItemHier-deletiondependency [itemCode]=\"itemCode\" [stmtItemCode]=\"entity.itemHierarchyContractEntity.statementItemCode\" [header]=\"header\" [statementId]=\"entity.statementId\" (onclickClose)=\"onClickClose($event)\"></setupstmtItemHier-deletiondependency>\r\n</kendo-dialog>\r\n<loader *ngIf=\"isLoading\"></loader>";

/***/ }),

/***/ 2164:
/***/ (function(module, exports) {

module.exports = "<stmt-search [menuData]=\"statementSetupMenuData\" (ondblClick)=\"onContractGroupSelect($event)\" [selectedMenuValue]=\"selectedMenuValue\" [isOpenedSearch]=\"isOpenedSearch\" (getNaturalSourceHeight)=\"getNaturalSourceHeight($event)\" [(selectedContractGroup)]=selectedContractGroup [isSearchRequired]=\"isSearchRequired\">\r\n    <ng-container cp-extra-control>\r\n        <div class=\"row\">\r\n            <div class=\"col-xs-6 col-md-2\">\r\n                <div class=\"form-group\">\r\n                    <strong class=\"vp-title\">Exhibit :</strong>\r\n                    <p class=\"vp-value\">{{headerData?.exhibitStmtDescription}}</p>\r\n                </div>\r\n            </div>\r\n            <div class=\"col-xs-6 col-md-2\" *ngIf=\"pageSource == 'StmtFormat'\">\r\n                <div class=\"form-group\">\r\n                    <strong class=\"vp-title\">Row Heading :</strong>\r\n                    <p class=\"vp-value\">{{rowHeading}}</p>\r\n                </div>\r\n            </div>\r\n            <div class=\"col-xs-6 col-md-2\" *ngIf=\"pageSource == 'StmtFormat'\">\r\n                <div class=\"form-group\">\r\n                    <strong class=\"vp-title\">Column Heading  :</strong>\r\n                    <p class=\"vp-value\">{{columnHeading}}</p>\r\n                </div>\r\n            </div>\r\n        </div>\r\n    </ng-container>\r\n</stmt-search>\r\n<div class=\"split-widget\" [style.height.px]=\"splitHeight\">\r\n    <split direction=\"horizontal\" [gutterSize]=\"spliterSepratorSize\" (dragEnd)=\"onDrag($event)\">\r\n        <split-area [size]=\"panSize\" #spliAreaHeight>\r\n            <div class=\"kendo-panel kendo-panel-default\" [class.disable-uppanel]=\"togglePanel.showPanelUpdate\">\r\n                <div class=\"kendo-panel-heading\">\r\n                    <b> Item Hierarchy for Statement </b>\r\n                    <buttonpanel (onClickAdd)=\"onClickAdd()\" (onClickUpdate)=\"onClickUpdate()\" (onClickDelete)=\"onClickDelete()\"\r\n                                 [PanelAccess]=\"buttonPanelAccess\"></buttonpanel>\r\n                </div>\r\n                <div class=\"kendo-panel-body view-panel\">\r\n                    <section class=\"top-result-ctrl\" #topResultCtrl>\r\n                        <div class=\"row\">\r\n                            <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                                <div class=\"form-group\">\r\n                                    <div class=\"mask-text\">\r\n                                        <input type=\"text\" name=\"itemDescription\" inputfocus [(ngModel)]=\"itemDescription\" />\r\n                                        <label class=\"control-label\">Item description contains</label>\r\n                                        <i class=\"bar\"></i>\r\n                                    </div>\r\n                                </div>\r\n                            </div>\r\n                            <div class=\"col-xs-12 col-sm-6 col-md-3 sr-notfor-ns\">\r\n                                <searchresetbuttonpanel [AllowSearch]=\"!(treeEntity?.treeNodes)\" (onSearchClick)=\"onClickSearch()\" (onResetClick)=\"onClickReset()\"></searchresetbuttonpanel>\r\n                            </div>\r\n                        </div>\r\n                        <div class=\"clearfix\"> </div>\r\n                        <div class=\"short-divider row\">\r\n                            <hr />\r\n                        </div>\r\n                    </section>\r\n                    <div class=\"clearfix\"> </div>\r\n                    <div [style.height.px]=\"treeViewHeight\" class=\"tree-vert-scroll\">\r\n                        <div class=\"row\">\r\n                            <div class=\"col-xs-12\">\r\n                                <div class=\"fix-panel\">\r\n                                    <treeviewkendo *ngIf=\"treeEntity?.treeNodes\" [treeNodes]=\"treeEntity.treeNodes\" [config]=\"treeconfig\" [isDashed]=\"'true'\" [(expandedNodeKeys)]=\"treeEntity.expandedKeys\"\r\n                                                   [(selectedNodeKeys)]=\"treeEntity.selectedKeys\" (onSelectNode)=\"onTreeNodeSelect($event)\" (ondblClickNode)=\"ondblClickTreeNode($event)\"\r\n                                                   [expandAllTreeNode]=\"treeEntity.expandAllNodes\" (onExpandAllNodeClick)=\"onTreeNodeExpand($event)\"\r\n                                                   [checkableSetting]=\"checkableSetting\" [menuItems]=\"menuItems\" (onMenuItemclicked)=\"onMenuItemClicked($event)\"></treeviewkendo>\r\n                                </div>\r\n                            </div>\r\n                        </div>\r\n                    </div>\r\n                </div>\r\n            </div>\r\n        </split-area>\r\n        <split-area [size]=\"100-panSize\" *ngIf=\"togglePanel.showPanelUpdate || togglePanel.showPanelDetail\">\r\n            <div class=\"kendo-panel  kendo-panel-default\">\r\n                <div class=\"kendo-panel-heading\">\r\n                    <b>{{headerSetupContract}}</b>\r\n                    <span data-tooltip-left=\"Return\" class=\"pull-right p-btn-return \" (click)=\"close();\">\r\n                        <i class=\"glyphicon glyphicon-share-alt\"> </i>\r\n                    </span>\r\n                    <span *ngIf=\"togglePanel.showPanelUpdate\" class=\" pull-right mode-label\"> <small> Mode : </small>  <span class=\"label label-info\">{{mode}}</span> &nbsp;</span>\r\n                </div>\r\n                <includeexclude [excludeId]=\"selectedNode.nodeId1\" [versionId]=\"parentVersionId\" [calledFrom]=\"'I'\" [mode]=mode *ngIf=\"selectedNode.nodeType == 'EXC' || selectedNode.nodeType == 'EXC-HV'\" (onclickCancel)=\"close()\" (onSaveSuccess)=\"onclickSaveSuccess($event)\" (onDeleteSuccess)=\"onclickSaveSuccess($event)\" [kpScrollHeight]=\"kpScrollHeightSet\"></includeexclude>\r\n                <setupstmtItemHier-contractconstant [calledFrom]=\"selectedNode.nodeType\" [mode]=mode [itemCode]=\"itemCode\" [versionId]=\"versionId\" *ngIf=\"selectedNode.nodeType =='CONT'|| selectedNode.nodeType == 'CONS'\" [header]=\"headerSetupContract\" (onclickCancel)=\"close()\" (onSaveSuccess)=\"onclickSaveSuccess($event)\" (onDeleteSuccess)=\"onclickSaveSuccess($event)\" [kpScrollHeight]=\"kpScrollHeightSet\"></setupstmtItemHier-contractconstant>\r\n                <setupstmtItemHier-calcgrossparticipation [mode]=mode [itemCode]=\"itemCode\" [versionId]=\"versionId\" *ngIf=\"selectedNode.nodeType == 'GRS'\" [header]=\"headerSetupContract\" (onclickCancel)=\"close()\" (onSaveSuccess)=\"onclickSaveSuccess($event)\" (onDeleteSuccess)=\"onclickSaveSuccess($event)\" [kpScrollHeight]=\"kpScrollHeightSet\"></setupstmtItemHier-calcgrossparticipation>\r\n                <setupstmtItemHier-bonus [mode]=mode [itemCode]=\"itemCode\" [versionId]=\"versionId\" *ngIf=\"selectedNode.nodeType == 'BON'\" [header]=\"headerSetupContract\" (onclickCancel)=\"close()\" (onSaveSuccess)=\"onclickSaveSuccess($event)\" (onDeleteSuccess)=\"onclickSaveSuccess($event)\" [kpScrollHeight]=\"kpScrollHeightSet\"></setupstmtItemHier-bonus>\r\n                <setupstmtItemHier-homevideoroyalty [mode]=mode [versionId]=\"versionId\" [itemCode]=\"itemCode\" *ngIf=\"selectedNode.nodeType == 'HV'\" [header]=\"headerSetupContract\" (onclickCancel)=\"close()\" (onSaveSuccess)=\"onclickSaveSuccess($event)\" (onDeleteSuccess)=\"onclickSaveSuccess($event)\" [kpScrollHeight]=\"kpScrollHeightSet\"></setupstmtItemHier-homevideoroyalty>\r\n                <setupstmtItemHier-calculateresiduals [mode]=mode [versionId]=\"versionId\" [itemCode]=\"itemCode\" *ngIf=\"selectedNode.nodeType == 'RES'\" [header]=\"headerSetupContract\" (onclickCancel)=\"close()\" (onSaveSuccess)=\"onclickSaveSuccess($event)\" (onDeleteSuccess)=\"onclickSaveSuccess($event)\" [kpScrollHeight]=\"kpScrollHeightSet\"></setupstmtItemHier-calculateresiduals>\r\n                <setupstmtItemHier-getcell [mode]=mode [versionId]=\"versionId\" [itemCode]=\"itemCode\" *ngIf=\"selectedNode.nodeType == 'CELL'\" [header]=\"headerSetupContract\" (onclickCancel)=\"close()\" (onSaveSuccess)=\"onclickSaveSuccess($event)\" (onDeleteSuccess)=\"onclickSaveSuccess($event)\" [kpScrollHeight]=\"kpScrollHeightSet\"></setupstmtItemHier-getcell>\r\n                <setupstmtItemHier-calculatetermsdealshare [mode]=mode [versionId]=\"versionId\" [itemCode]=\"itemCode\" *ngIf=\"selectedNode.nodeType == 'TDS'\" [header]=\"headerSetupContract\" (onclickCancel)=\"close()\" (onSaveSuccess)=\"onclickSaveSuccess($event)\" (onDeleteSuccess)=\"onclickSaveSuccess($event)\" [kpScrollHeight]=\"kpScrollHeightSet\"></setupstmtItemHier-calculatetermsdealshare>\r\n                <setupstmtItemHier-calcfee [mode]=mode [versionId]=\"versionId\" [itemCode]=\"itemCode\" *ngIf=\"selectedNode.nodeType == 'FEE'\" [header]=\"headerSetupContract\" (onclickCancel)=\"close()\" (onSaveSuccess)=\"onclickSaveSuccess($event)\" (onDeleteSuccess)=\"onclickSaveSuccess($event)\" [kpScrollHeight]=\"kpScrollHeightSet\"></setupstmtItemHier-calcfee>\r\n                <setupstmtItemHier-due [mode]=mode [versionId]=\"versionId\" [itemCode]=\"itemCode\" *ngIf=\"selectedNode.nodeType == 'DUE'\" [header]=\"headerSetupContract\" (onclickCancel)=\"close()\" (onSaveSuccess)=\"onclickSaveSuccess($event)\" (onDeleteSuccess)=\"onclickSaveSuccess($event)\" [kpScrollHeight]=\"kpScrollHeightSet\"></setupstmtItemHier-due>\r\n                <setupstmtItemHier-calcproductioncostinterest [mode]=mode [versionId]=\"versionId\" [itemCode]=\"itemCode\" *ngIf=\"selectedNode.nodeType == 'INT'\" [header]=\"headerSetupContract\" (onclickCancel)=\"close()\" (onSaveSuccess)=\"onclickSaveSuccess($event)\" (onDeleteSuccess)=\"onclickSaveSuccess($event)\" [kpScrollHeight]=\"kpScrollHeightSet\"></setupstmtItemHier-calcproductioncostinterest>\r\n                <setupstmtItemHier-minmax [mode]=mode [parentVersionId]=\"parentVersionId\" [itemCode]=\"itemCode\" *ngIf=\"selectedNode.nodeType == 'MMX'\" (onclickCancel)=\"close()\" (onSaveSuccess)=\"onclickSaveSuccess($event)\" (onDeleteSuccess)=\"onclickSaveSuccess($event)\" [kpScrollHeight]=\"kpScrollHeightSet\"></setupstmtItemHier-minmax>\r\n                <setupstmtItemHier-adjustmentitemdetail [calledFrom]=\"'setupStmtItemHierarchy'\" [mode]=mode [itemCode]=\"itemCode\" *ngIf=\"selectedNode.nodeType =='ADJ'\" (onclickCancel)=\"closeDialog($event)\" (onSaveSuccess)=\"onclickSaveSuccess($event)\" (onDeleteSuccess)=\"onclickSaveSuccess($event)\" [templateType]=\"'kendoPanel'\" [kpScrollHeight]=\"kpScrollHeightSet\"></setupstmtItemHier-adjustmentitemdetail>\r\n                <setupstmtItemHier-event [mode]=mode [eventId]=\"selectedNode.nodeId1\" [versionId]=\"parentVersionId\" [stmtId]=\"stmtId\" *ngIf=\"selectedNode.nodeType == 'EVT'\" (onclickCancel)=\"close()\" (onSaveSuccess)=\"onclickSaveSuccess($event)\" (onDeleteSuccess)=\"onclickSaveSuccess($event)\" [kpScrollHeight]=\"kpScrollHeightSet\"></setupstmtItemHier-event>\r\n                <setupstmtItemHier-minmaxallocations [mode]=mode [minMaxId]=\"minMaxId\" [parentVersionId]=\"parentVersionId\" *ngIf=\"selectedNode.nodeType == 'ALL'\" (onclickCancel)=\"close()\" (onSaveSuccess)=\"onclickSaveSuccess($event)\" (onDeleteSuccess)=\"onclickSaveSuccess($event)\" [kpScrollHeight]=\"kpScrollHeightSet\"></setupstmtItemHier-minmaxallocations>\r\n                <setupstmtItemHier-advance [mode]=mode [versionId]=\"versionId\" [itemCode]=\"itemCode\" [header]=\"headerSetupContract\" *ngIf=\"selectedNode.nodeType == 'ADV'\" (onclickCancel)=\"close()\" (onSaveSuccess)=\"onclickSaveSuccess($event)\" (onDeleteSuccess)=\"onclickSaveSuccess($event)\" [kpScrollHeight]=\"kpScrollHeightSet\"></setupstmtItemHier-advance>\r\n                <setupstmtItemHier-total [mode]=mode [versionId]=\"versionId\" [itemCode]=\"itemCode\" *ngIf=\"selectedNode.nodeType == 'TOT'\" [header]=\"headerSetupContract\" (onclickCancel)=\"close()\" (onSaveSuccess)=\"onclickSaveSuccess($event)\" (onDeleteSuccess)=\"onclickSaveSuccess($event)\" [kpScrollHeight]=\"kpScrollHeightSet\"></setupstmtItemHier-total>\r\n                <setupstmtItemHier-recoupablestmt [recoupSequenceNumber]=\"recoupSequenceNumber\" [recoupItemCode]=\"recoupItemCode\" [recoupStatementId]=\"recoupStatementId\" [mode]=mode [itemCode]=\"itemCode\" *ngIf=\"selectedNode.nodeType == 'RCP'\" (onclickCancel)=\"close()\" (onSaveSuccess)=\"onclickSaveSuccess($event)\" (onDeleteSuccess)=\"onclickSaveSuccess($event)\" [kpScrollHeight]=\"kpScrollHeightSet\"></setupstmtItemHier-recoupablestmt>\r\n            </div>\r\n        </split-area>\r\n    </split>\r\n</div>\r\n<kendo-dialog title=\"Assign Standard Item (to statement)\" *ngIf=\"dialogTitle == 'Assign Item'\" (close)=\"closeDlg()\" class=\"cust-kendo-dialog edit-dialog lg-dialog\" [ngDraggable]=\"draggable\" [handle]=\"myHandle\">\r\n    <div class=\"dlg-draggable \" #myHandle>\r\n    </div>\r\n    <setupstmtItemHier-assignitem [stmtId]=\"stmtId\" (onclickCancel)=\"closeDlg()\" (onSaveSuccess)=\"onclickSaveSuccess($event)\"></setupstmtItemHier-assignitem>\r\n</kendo-dialog>\r\n<kendo-dialog title=\"Item Version\" *ngIf=\"dialogTitle == 'New Version'\" (close)=\"closeDlg()\" class=\"cust-kendo-dialog edit-dialog\" [ngDraggable]=\"draggable\" [handle]=\"myHandle\">\r\n    <div class=\"dlg-draggable \" #myHandle>\r\n    </div>\r\n    <setupstmtItemHier-newversion [stmtId]=\"stmtId\" (onclickCancel)=\"closeDlg()\" (onSaveSuccess)=\"onclickSaveSuccess($event)\"></setupstmtItemHier-newversion>\r\n</kendo-dialog>\r\n<kendo-dialog title={{expressionDialogTitle}} *ngIf=\"dialogTitle == 'Expression'\" (close)=\"closeDlg()\" class=\"cust-kendo-dialog edit-dialog lg-dialog\" [ngDraggable]=\"draggable\" [handle]=\"myHandle\">\r\n    <div class=\"dlg-draggable \" #myHandle>\r\n    </div>\r\n    <setupstmtItemHier-expression [stmtId]=\"stmtId\" [itemCode]=\"itemCode\" [versionId]=\"selectedNode.nodeType == 'EVT' ? selectedNode.nodeId1 : versionId\" [level]=\"selectedNode.nodeType == 'EVT' ? 'E' : (selectedNode.nodeType == 'MMX' ? 'M' : 'I')\" (onclickCancel)=\"closeDlg()\" (onSaveSuccess)=\"onclickSaveSuccess($event)\" [accessControl]=\"actualButtonPanelMatrix?.AllowAdd\" [minMaxId]=\"selectedNode.nodeType == 'MMX' ? selectedNode.nodeId1 : null\"></setupstmtItemHier-expression>\r\n</kendo-dialog>\r\n<kendo-dialog title=\"Update Item\" *ngIf=\"dialogTitle == 'Copy Attributes' || dialogTitle == 'Copy Item'\" (close)=\"closeDlg()\" class=\"cust-kendo-dialog edit-dialog lg-dialog\" [ngDraggable]=\"draggable\" [handle]=\"myHandle\">\r\n    <div class=\"dlg-draggable \" #myHandle>\r\n    </div>\r\n    <setupstmtItemHier-copyitemcopyattributes [mode]=\"dialogTitle\" [calledFrom]=\"'item_hier'\" [itemCode]=\"selectedNode.nodeParentId\" [itemCopyIndictor]=\"dialogTitle == 'Copy Item' ? 'Yes' : 'No'\" [stmtId]=\"stmtId\" [versionId]=\"versionId\" (onclickCancel)=\"closeDlg()\" (onSaveSuccess)=\"onclickSaveSuccess($event)\"></setupstmtItemHier-copyitemcopyattributes>\r\n</kendo-dialog>\r\n<loader *ngIf=\"isLoading\"></loader>";

/***/ })

});
//# sourceMappingURL=5-chunk.js.map