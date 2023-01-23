webpackJsonp([39],{

/***/ 1916:
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "a", function() { return SetupFootnotesComponent; });
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_0__angular_component__ = __webpack_require__(49);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_1__kendo_component__ = __webpack_require__(66);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_2__common_base_component__ = __webpack_require__(17);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_3__providers_providers_component__ = __webpack_require__(7);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_4__config_global_settings__ = __webpack_require__(25);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_5_ng2_toastr_ng2_toastr__ = __webpack_require__(11);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_5_ng2_toastr_ng2_toastr___default = __webpack_require__.n(__WEBPACK_IMPORTED_MODULE_5_ng2_toastr_ng2_toastr__);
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








var SetupFootnotesComponent = (function (_super) {
    __extends(SetupFootnotesComponent, _super);
    function SetupFootnotesComponent(_router, autoService, aservice, _message, toastr, vcr, toastrOptions, globalSettings, service, zone) {
        var _this = _super.call(this, _router, aservice, _message, toastr, vcr, toastrOptions, service) || this;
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
        _this.customGridStateRowDesc = { skip: _this.state.skip, take: _this.state.take };
        _this.customGridConfigRowDesc = _this.cloneGridConfig();
        _this.customMySelectionRowDesc = [];
        _this.customGridStateProdHeading = { skip: _this.state.skip, take: _this.state.take };
        _this.customGridConfigProdHeading = _this.cloneGridConfig();
        _this.customMySelectionProdHeading = [];
        _this.GridModel = [{ field: 'sequenceNumber', title: 'Footnote Order', width: 50, filterable: true, alignment: 'text-center', format: "{0:d}", filter: 'numeric' },
            { field: 'periodFrom', title: 'Period From', width: 80, filterable: true, filter: "date", format: "{0:MM/dd/yyyy}" },
            { field: 'periodTo', title: 'Period To', filterable: true, width: 80, filter: "date", format: "{0:MM/dd/yyyy}" },
            { field: 'placementType', title: 'Placement Type', filterable: true, width: 80 },
            { field: 'notePlacement', title: 'Note Placement', width: 80, filterable: true },
            { field: 'footnoteDesc', title: 'Footnote', width: 150, filterable: true, template: '<input type="text" />' }];
        _this.CustomGridModelRowDesc = [{ field: 'rowLabel', title: 'Row Description', width: 200, filterable: true }];
        _this.CustomGridModelProdHeading = [{ field: 'productTitle', title: 'Product', width: 200, filterable: true }];
        _this.isLoading = true;
        _this.entity = new Entity();
        _this.autoDataSource = new AutoDataSource();
        _this.searchModel = new SearchModel();
        _this.detailEntityList = [];
        _this.customGridConfigRowDesc.selectable.mode = _this.customGridConfigProdHeading.selectable.mode = 'multiple';
        _this.customGridConfigRowDesc.selectable.checkboxOnly = _this.customGridConfigProdHeading.selectable.checkboxOnly = true;
        return _this;
    }
    SetupFootnotesComponent.prototype.ngOnInit = function () {
        var _this = this;
        this.setWindowAccessId(this.globalSettings);
        this.SetSpliterHeight(window.innerHeight);
        if (localStorage.getItem("selectedSetupStmtNode")) {
            this.setEntity();
            this.getPeriodEndingList();
        }
        else {
            this.isLoading = false;
            this.showMessage('Please select a Statement').subscribe(function (result) {
                _this.globalSettings.currentScreen.routelink = "/participation/setup-stmt";
                _this.navigateToParentChildPage(_this.globalSettings, _this.zone);
            });
        }
    };
    SetupFootnotesComponent.prototype.ngDoCheck = function () {
        this.config.height = this.setGridViewHeight(50);
        this.SetSpliterHeight(window.innerHeight - this.naturalSrce);
        this.windowCurrentHeight = window.innerHeight;
        this.customGridConfigRowDesc.height = 200;
        this.customGridConfigProdHeading.height = 200;
    };
    SetupFootnotesComponent.prototype.getNaturalSourceHeight = function (e) {
        this.naturalSrce = e;
    };
    SetupFootnotesComponent.prototype.setEntity = function () {
        var selectedStmtNode = localStorage.getItem("selectedSetupStmtNode") ? JSON.parse(localStorage.getItem("selectedSetupStmtNode")) : null;
        this.searchModel.statementId = this.entity.statementId = selectedStmtNode.rootId;
        this.searchModel.obligationNumber = selectedStmtNode.nodeDescription;
    };
    SetupFootnotesComponent.prototype.getPeriodEndingList = function () {
        var _this = this;
        this.autoService.GetListItemData({ itemValue: this.entity.statementId, sortOrder: "1" }, "GetSetupAdjustmentsDayDateList").subscribe(function (result) {
            _this.autoDataSource.periodEndingData = result.json();
            _this.searchModel.dayIdData = _this.getFirstItemDataFromContainer(_this.autoDataSource.periodEndingData);
            _this.searchModel.dayIdValue = _this.getFirstItemValueFromContainer(_this.autoDataSource.periodEndingData);
            _this.isLoading = false;
            _this.gridSearch();
        }, function (errData) { _this.isLoading = false; });
    };
    SetupFootnotesComponent.prototype.onPeriodEndingChange = function (value) {
        this.searchModel.dayIdValue = value ? Number(value) : null;
        this.searchModel.dayIdData = this.getItemData(this.autoDataSource.periodEndingData, value, null);
        this.selectedRow = null;
        this.gridSearch();
    };
    SetupFootnotesComponent.prototype.gridSearch = function () {
        this.getGridData({ StatementId: this.entity.statementId, DayId: this.searchModel.dayIdValue, Indicator: "List" });
    };
    SetupFootnotesComponent.prototype.postonDoubleClickGridRow = function () {
        this.customGridConfigRowDesc.selectable.enabled = this.customGridConfigProdHeading.selectable.enabled = true;
        this.getDetail();
    };
    SetupFootnotesComponent.prototype.postonSelectGridRow = function () {
        this.customGridConfigRowDesc.selectable.enabled = this.customGridConfigProdHeading.selectable.enabled = true;
        this.getDetail();
    };
    SetupFootnotesComponent.prototype.getDetail = function () {
        var _this = this;
        this.searchModel.footnoteId = this.entity.footnoteId;
        this.isLoading = true;
        __webpack_require__.i(__WEBPACK_IMPORTED_MODULE_7_rxjs_observable_forkJoin__["forkJoin"])([this.service.GetData({ ContractId: this.searchModel.statementId, CGFlag: "S" }, "SharedServices", "GetCotractGroupHeader"),
            this.service.SearchData({ FootnoteId: this.searchModel.footnoteId, Indicator: "Detail" }, this.controllerName),
            this.service.SearchData({ StatementId: this.searchModel.statementId, Indicator: "ROW_HEADING", FootnoteId: this.entity.footnoteId }, this.controllerName),
            this.service.SearchData({ StatementId: this.searchModel.statementId, Indicator: "COLUMN_HEADING", FootnoteId: this.entity.footnoteId }, this.controllerName),
            this.service.SearchData({ StatementId: this.searchModel.statementId, Indicator: "PRODUCT", FootnoteId: this.entity.footnoteId }, this.controllerName)]).subscribe(function (results) {
            _this.bindHeaderResult(results[0]);
            if (_this.mode != __WEBPACK_IMPORTED_MODULE_6__common_constants__["a" /* UserMessages */].PageModeAdd)
                _this.bindDetails(results[1]);
            _this.bindCustomGridRowDesc(results[2]);
            _this.bindAutocomplete(results[3]);
            _this.bindCustomGridProdHeading(results[4]);
            _this.entity.footnoteId = _this.searchModel.footnoteId;
            _this.isLoading = false;
        }, function (error) {
            _this.isLoading = false;
        });
    };
    SetupFootnotesComponent.prototype.bindHeaderResult = function (result) {
        if (result.json().message.status) {
            this.entity.multiProductIndicator = result.json().entity.multiProductIndicator;
            if (this.entity.multiProductIndicator == 'N')
                this.customGridConfigProdHeading.rowCallback = this.disableCustomGridProdHeading;
            else
                this.customGridConfigProdHeading.rowCallback = this.gridrowCallback;
        }
    };
    SetupFootnotesComponent.prototype.bindDetails = function (result) {
        this.message = result.json != undefined ? result.json().message : result.message;
        if (this.message.status) {
            this.detailEntityList = result.entityList ? result.entityList : result.json().entityList;
            this.postBindDetail();
        }
        else
            this.showMessage(result.json().message.lastUserMessage, __WEBPACK_IMPORTED_MODULE_6__common_constants__["a" /* UserMessages */].showMessageTitle, result.json().message.userMessages);
    };
    SetupFootnotesComponent.prototype.postBindDetail = function () {
        this.isLoading = true;
        this.entity.fromDayDate = this.detailEntityList[0].fromDayDate;
        this.entity.toDayDate = this.detailEntityList[0].toDayDate;
        this.entity.footnoteDesc = this.detailEntityList[0].footnoteDesc;
        this.entity.createdBy = this.detailEntityList[0].createdBy;
        this.entity.createdDate = this.detailEntityList[0].createdDate;
        this.entity.revisedBy = this.detailEntityList[0].revisedBy;
        this.entity.revisedDate = this.detailEntityList[0].revisedDate;
        this.entity.obligationExists = this.detailEntityList[0].obligationExists;
        this.entity.columnNumber = this.detailEntityList[0].columnNumber;
        this.entity.selectedFromDayDate = this.ConvertToDateFormat(this.detailEntityList[0].fromDayDate);
        this.entity.selectedToDayDate = this.ConvertToDateFormat(this.detailEntityList[0].toDayDate);
        this.entity.columnLabel = this.getItemData(this.autoDataSource.columnHeadingData, this.detailEntityList[0].columnNumber, null);
        this.isLoading = false;
    };
    SetupFootnotesComponent.prototype.bindCustomGridRowDesc = function (result) {
        this.customGridDataRowDesc = null;
        this.customGridResultRowDesc = null;
        this.message = result.json != undefined ? result.json().message : result.message;
        if (this.message.status) {
            this.customGridResultRowDesc = result.entityList ? result.entityList : result.json().entityList;
            this.customMySelectionRowDesc = [];
            var j = 0;
            for (var i = 0; i < this.customGridResultRowDesc.length; i++) {
                if (this.customGridResultRowDesc[i].selectedIndicator) {
                    this.customMySelectionRowDesc[j] = this.customGridResultRowDesc[i];
                    j++;
                }
            }
        }
        this.customGridDataRowDesc = this.loadDataCustom(this.customGridResultRowDesc);
    };
    SetupFootnotesComponent.prototype.bindCustomGridProdHeading = function (result) {
        this.customGridDataProdHeading = null;
        this.customGridResultProdHeading = null;
        this.message = result.json != undefined ? result.json().message : result.message;
        if (this.message.status) {
            this.customGridResultProdHeading = result.entityList ? result.entityList : result.json().entityList;
            this.customMySelectionProdHeading = [];
            var j = 0;
            for (var i = 0; i < this.customGridResultProdHeading.length; i++) {
                if (this.customGridResultProdHeading[i].selectedIndicator) {
                    this.customMySelectionProdHeading[j] = this.customGridResultProdHeading[i];
                    j++;
                }
            }
        }
        this.customGridDataProdHeading = this.loadDataCustom(this.customGridResultProdHeading);
    };
    SetupFootnotesComponent.prototype.bindAutocomplete = function (result) {
        var _this = this;
        this.message = result.json != undefined ? result.json().message : result.message;
        if (this.message.status) {
            var columnHeadings = result.entityList ? result.entityList : result.json().entityList;
            this.autoDataSource.columnHeadingData = [];
            columnHeadings.forEach(function (d) { _this.autoDataSource.columnHeadingData.push({ itemData: d.columnLabel, itemValue: d.columnNumber }); });
        }
    };
    SetupFootnotesComponent.prototype.onMultiSelectRowDesc = function (SelectItems) {
        this.customMySelectionRowDesc = SelectItems;
    };
    SetupFootnotesComponent.prototype.onMultiSelectProdHeading = function (SelectItems) {
        this.customMySelectionProdHeading = SelectItems;
    };
    SetupFootnotesComponent.prototype.onClickReseq = function () {
        if (this.gridData.total > 1) {
            this.entity.stringSeq = "";
            var datasourcedata = this.gridData.data;
            for (var i = 0; i < this.gridData.data.length; i++) {
                var sequenceNumber = datasourcedata.findIndex(function (d) { return d.sequenceNumber == i + 1; });
                if (i == datasourcedata.length - 1)
                    this.entity.stringSeq = this.entity.stringSeq + (i + 1) + '=' + (sequenceNumber + 1);
                else
                    this.entity.stringSeq = this.entity.stringSeq + (i + 1) + '=' + (sequenceNumber + 1) + '|';
            }
            this.resequence();
        }
    };
    SetupFootnotesComponent.prototype.resequence = function () {
        var _this = this;
        this.isLoading = true;
        this.service.PostData({ StatementId: this.entity.statementId, DayId: this.searchModel.dayIdValue, StringSeq: this.entity.stringSeq }, this.controllerName, "Resequence").subscribe(function (result) {
            _this.disableSaveButton = true;
            _this.message = result.json();
            if (_this.message.status) {
                _this.mode = null;
                _this.onReturn();
                _this.gridSearch();
            }
            else
                _this.showMessage(_this.message.lastUserMessage, __WEBPACK_IMPORTED_MODULE_6__common_constants__["a" /* UserMessages */].showMessageTitle, _this.message.userMessages);
            _this.isLoading = false;
            _this.disableSaveButton = false;
        }, function (errData) { _this.disableSaveButton = true; _this.isLoading = false; });
    };
    SetupFootnotesComponent.prototype.onClickAdd = function () {
        this.customMySelectionRowDesc = [];
        this.customMySelectionProdHeading = [];
        this.entity = new Entity();
        this.getDetail();
        this.customGridConfigRowDesc.selectable.enabled = this.customGridConfigProdHeading.selectable.enabled = true;
        this.onClickAddRecord();
    };
    SetupFootnotesComponent.prototype.postclickUpdateRecord = function () {
        this.customGridConfigRowDesc.selectable.enabled = this.customGridConfigProdHeading.selectable.enabled = true;
        this.entity.footnoteDesc = this.entity.footnoteDesc.replace(/<br>/gi, '\n');
    };
    SetupFootnotesComponent.prototype.fillStringSeq = function () {
        if (this.customMySelectionRowDesc.length == 1) {
            this.entity.rowStringSeq = this.customMySelectionRowDesc[0].rowNumber;
        }
        else {
            this.entity.rowStringSeq = '';
            for (var i = this.customMySelectionRowDesc[0] ? 0 : 1; i < this.customMySelectionRowDesc.length; i++) {
                this.entity.rowStringSeq += this.customMySelectionRowDesc[i].rowNumber + '|';
            }
            this.entity.rowStringSeq = this.entity.rowStringSeq.slice(0, this.entity.rowStringSeq.lastIndexOf('|'));
        }
        if (this.customMySelectionProdHeading.length == 1) {
            this.entity.productStringSeq = this.customMySelectionProdHeading[0].productId;
        }
        else {
            this.entity.productStringSeq = '';
            for (var i = this.customMySelectionProdHeading[0] ? 0 : 1; i < this.customMySelectionProdHeading.length; i++) {
                this.entity.productStringSeq += this.customMySelectionProdHeading[i].productId + '|';
            }
            this.entity.productStringSeq = this.entity.productStringSeq.slice(0, this.entity.productStringSeq.lastIndexOf('|'));
        }
    };
    SetupFootnotesComponent.prototype.onClickSave = function () {
        var _this = this;
        this.fillStringSeq();
        if (!this.entity.rowStringSeq && !this.entity.productStringSeq && !this.entity.columnNumber) {
            this.showMessage('Please select an item from Place Footnote indicator ( Row(s)/Column Heading/Product(s) )');
            return false;
        }
        if ((this.entity.rowStringSeq && this.entity.columnNumber) || (this.entity.productStringSeq && this.entity.rowStringSeq) || (this.entity.productStringSeq && this.entity.columnNumber)) {
            this.showMessage('Please select only one among ( Row(s)/Column/Product(s) )');
            return false;
        }
        if (this.entity.footnoteDesc.length > 1000) {
            this.showMessage('Note Description can be only up to 1000 characters. Please fix it and try again').subscribe(function (result) {
                _this.setFocusAfterValidation("footNoteDesc", "HTML");
            });
            return false;
        }
        this.checkDateFields();
    };
    SetupFootnotesComponent.prototype.checkDateFields = function () {
        var _this = this;
        if (this.entity.selectedFromDayDate != null && this.entity.selectedToDayDate != null && this.entity.selectedToDayDate < this.entity.selectedFromDayDate) {
            this.showMessage("Period Ending To should be greater than or equal to Period Ending From").subscribe(function (result) {
                _this.setFocusAfterValidation("toDayDate");
            });
            return false;
        }
        if (!this.validateDate(this.entity.toDayDate)) {
            if (this.entity.toDayDate == __WEBPACK_IMPORTED_MODULE_6__common_constants__["i" /* Formats */].DatePlaceHolder)
                this.entity.toDayDate = null;
            else {
                this.showMessage("Invalid Period Ending To").subscribe(function (result) {
                    _this.setFocusAfterValidation("toDayDate");
                });
                return false;
            }
        }
        this.isLoading = true;
        this.service.GetData({ IsValidDate: this.convertDateToYYYYMMDDFormat(this.entity.selectedFromDayDate) }, "SharedServices", "GetDateValidationResult").subscribe(function (result) {
            if (result.json().entity) {
                if (_this.entity.selectedToDayDate) {
                    _this.isLoading = true;
                    _this.service.GetData({ IsValidDate: _this.convertDateToYYYYMMDDFormat(_this.entity.selectedToDayDate) }, "SharedServices", "GetDateValidationResult").subscribe(function (result) {
                        if (result.json().entity) {
                            _this.isLoading = false;
                            _this.saveRecord();
                        }
                        else {
                            _this.showMessage("Please enter a valid Period Ending To").subscribe(function (result) {
                                _this.setFocusAfterValidation("toDayDate");
                            });
                            _this.isLoading = false;
                        }
                    }, function (errData) { _this.isLoading = false; });
                }
                else {
                    _this.isLoading = false;
                    _this.saveRecord();
                }
            }
            else {
                _this.showMessage("Please enter a valid Period Ending From").subscribe(function (result) {
                    _this.setFocusAfterValidation("fromDayDate");
                });
                _this.isLoading = false;
            }
            _this.isLoading = false;
        }, function (errData) { _this.isLoading = false; });
    };
    SetupFootnotesComponent.prototype.saveRecord = function () {
        this.entity.indicator = this.entity.rowStringSeq ? "R" : this.entity.productStringSeq ? "P" : null;
        this.entity.stringSeq = this.entity.rowStringSeq ? this.entity.rowStringSeq : this.entity.productStringSeq ? this.entity.productStringSeq : null;
        this.entity.statementId = this.searchModel.statementId;
        this.onClickSaveRecord(this.entity);
    };
    SetupFootnotesComponent.prototype.onClickDelete = function () {
        this.entity.statementId = this.searchModel.statementId;
        this.onClickDeleteRecord();
    };
    SetupFootnotesComponent.prototype.postInsertUpdateGrid = function () {
        this.gridSearch();
    };
    SetupFootnotesComponent.prototype.postonDeleteGridRow = function () {
        this.gridSearch();
    };
    SetupFootnotesComponent.prototype.onColumnHeadingChange = function (value) {
        this.entity.columnLabel = this.getItemData(this.autoDataSource.columnHeadingData, value, null);
        this.entity.columnNumber = value;
    };
    SetupFootnotesComponent.prototype.onChangeFromDate = function (value) {
        this.entity.selectedFromDayDate = value;
        this.entity.fromDayDate = this.ConvertToStringDateFormatFullLength(value);
    };
    SetupFootnotesComponent.prototype.onClearFromDate = function (value) {
        this.entity.fromDayDate = this.entity.selectedFromDayDate = null;
    };
    SetupFootnotesComponent.prototype.onChangeToDate = function (value) {
        this.entity.selectedToDayDate = value;
        this.entity.toDayDate = this.ConvertToStringDateFormatFullLength(value);
    };
    SetupFootnotesComponent.prototype.onClearToDate = function (value) {
        this.entity.toDayDate = this.entity.selectedToDayDate = null;
    };
    SetupFootnotesComponent.prototype.dataStateChangeCustomRowDesc = function (state) {
        this.customGridStateRowDesc = state;
        this.customGridDataRowDesc = __webpack_require__.i(__WEBPACK_IMPORTED_MODULE_1__kendo_component__["k" /* process */])(this.customGridResultRowDesc, this.customGridStateRowDesc);
    };
    SetupFootnotesComponent.prototype.resetFilterCustomRowDesc = function () {
        this.customGridStateRowDesc.filter = undefined;
        this.customGridDataRowDesc = { data: this.customGridResultRowDesc, total: this.customGridResultRowDesc.length };
    };
    SetupFootnotesComponent.prototype.dataStateChangeCustomProdHeading = function (state) {
        this.customGridStateProdHeading = state;
        this.customGridDataProdHeading = __webpack_require__.i(__WEBPACK_IMPORTED_MODULE_1__kendo_component__["k" /* process */])(this.customGridResultProdHeading, this.customGridStateProdHeading);
    };
    SetupFootnotesComponent.prototype.resetFilterCustomProdHeading = function () {
        this.customGridStateProdHeading.filter = undefined;
        this.customGridDataProdHeading = { data: this.customGridResultProdHeading, total: this.customGridResultProdHeading.length };
    };
    SetupFootnotesComponent.prototype.closeChild = function () {
        this.close();
        if (this.selectedRow) {
            this.entity.footnoteDesc = this.entity.footnoteDesc.replace(/\n/gi, '<br>');
            this.onSelectGridRow(this.selectedRow);
        }
    };
    SetupFootnotesComponent.prototype.postOnReturn = function () {
        this.entity.footnoteDesc = this.entity.footnoteDesc ? this.entity.footnoteDesc.replace(/\n/gi, '<br>') : null;
    };
    SetupFootnotesComponent.prototype.disableCustomGridProdHeading = function () {
        return "row-disabled";
    };
    SetupFootnotesComponent.prototype.processGridResultBeforeLoadData = function () {
        var _this = this;
        if (this.GridResult)
            this.GridResult.forEach(function (d) {
                if (d.periodFrom != null)
                    d.periodFrom = new Date(_this.datePipe.transform(d.periodFrom, __WEBPACK_IMPORTED_MODULE_6__common_constants__["i" /* Formats */].DateFormat));
                if (d.periodTo != null)
                    d.periodTo = new Date(_this.datePipe.transform(d.periodTo, __WEBPACK_IMPORTED_MODULE_6__common_constants__["i" /* Formats */].DateFormat));
            });
    };
    return SetupFootnotesComponent;
}(__WEBPACK_IMPORTED_MODULE_2__common_base_component__["a" /* BaseComponent */]));
SetupFootnotesComponent = __decorate([
    __webpack_require__.i(__WEBPACK_IMPORTED_MODULE_0__angular_component__["k" /* Component */])({
        selector: 'setupfootnotes',
        template: __webpack_require__(2276),
        host: { '(window:resize)': 'onWindowResize($event)' }
    }),
    __metadata("design:paramtypes", [typeof (_a = typeof __WEBPACK_IMPORTED_MODULE_0__angular_component__["l" /* Router */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_0__angular_component__["l" /* Router */]) === "function" && _a || Object, typeof (_b = typeof __WEBPACK_IMPORTED_MODULE_3__providers_providers_component__["c" /* AutocompleteService */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_3__providers_providers_component__["c" /* AutocompleteService */]) === "function" && _b || Object, typeof (_c = typeof __WEBPACK_IMPORTED_MODULE_3__providers_providers_component__["a" /* AuthenticationService */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_3__providers_providers_component__["a" /* AuthenticationService */]) === "function" && _c || Object, typeof (_d = typeof __WEBPACK_IMPORTED_MODULE_1__kendo_component__["j" /* DialogService */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_1__kendo_component__["j" /* DialogService */]) === "function" && _d || Object, typeof (_e = typeof __WEBPACK_IMPORTED_MODULE_5_ng2_toastr_ng2_toastr__["ToastsManager"] !== "undefined" && __WEBPACK_IMPORTED_MODULE_5_ng2_toastr_ng2_toastr__["ToastsManager"]) === "function" && _e || Object, typeof (_f = typeof __WEBPACK_IMPORTED_MODULE_0__angular_component__["m" /* ViewContainerRef */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_0__angular_component__["m" /* ViewContainerRef */]) === "function" && _f || Object, typeof (_g = typeof __WEBPACK_IMPORTED_MODULE_5_ng2_toastr_ng2_toastr__["ToastOptions"] !== "undefined" && __WEBPACK_IMPORTED_MODULE_5_ng2_toastr_ng2_toastr__["ToastOptions"]) === "function" && _g || Object, typeof (_h = typeof __WEBPACK_IMPORTED_MODULE_4__config_global_settings__["a" /* GlobalSettings */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_4__config_global_settings__["a" /* GlobalSettings */]) === "function" && _h || Object, typeof (_j = typeof __WEBPACK_IMPORTED_MODULE_3__providers_providers_component__["b" /* ParisDBService */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_3__providers_providers_component__["b" /* ParisDBService */]) === "function" && _j || Object, typeof (_k = typeof __WEBPACK_IMPORTED_MODULE_0__angular_component__["o" /* NgZone */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_0__angular_component__["o" /* NgZone */]) === "function" && _k || Object])
], SetupFootnotesComponent);

var Entity = (function () {
    function Entity() {
    }
    return Entity;
}());
var AutoDataSource = (function () {
    function AutoDataSource() {
    }
    return AutoDataSource;
}());
var SearchModel = (function () {
    function SearchModel() {
    }
    return SearchModel;
}());
var _a, _b, _c, _d, _e, _f, _g, _h, _j, _k;


/***/ }),

/***/ 1917:
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
Object.defineProperty(__webpack_exports__, "__esModule", { value: true });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "SetupFootNotesModule", function() { return SetupFootNotesModule; });
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_0__angular_component__ = __webpack_require__(49);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_1__kendo_component__ = __webpack_require__(66);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_2__common_loader_module__ = __webpack_require__(253);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_3__common_pariscommon_Module__ = __webpack_require__(422);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_4__directives_parisdirective_module__ = __webpack_require__(423);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_5__common_participationcommon_module__ = __webpack_require__(1709);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_6__setupfootnotes_component__ = __webpack_require__(1916);
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};







var SetupFootNotesModule = (function () {
    function SetupFootNotesModule() {
    }
    return SetupFootNotesModule;
}());
SetupFootNotesModule = __decorate([
    __webpack_require__.i(__WEBPACK_IMPORTED_MODULE_0__angular_component__["a" /* NgModule */])({
        declarations: [__WEBPACK_IMPORTED_MODULE_6__setupfootnotes_component__["a" /* SetupFootnotesComponent */]],
        imports: [
            __WEBPACK_IMPORTED_MODULE_0__angular_component__["b" /* FormsModule */], __WEBPACK_IMPORTED_MODULE_0__angular_component__["c" /* CommonModule */], __WEBPACK_IMPORTED_MODULE_0__angular_component__["d" /* AngularSplitModule */], __WEBPACK_IMPORTED_MODULE_0__angular_component__["e" /* AngularDraggableModule */],
            __WEBPACK_IMPORTED_MODULE_1__kendo_component__["a" /* InputsModule */], __WEBPACK_IMPORTED_MODULE_1__kendo_component__["b" /* ButtonsModule */], __WEBPACK_IMPORTED_MODULE_1__kendo_component__["d" /* DatePickerModule */], __WEBPACK_IMPORTED_MODULE_1__kendo_component__["c" /* DialogModule */], __WEBPACK_IMPORTED_MODULE_1__kendo_component__["e" /* ExcelModule */], __WEBPACK_IMPORTED_MODULE_1__kendo_component__["f" /* GridModule */], __WEBPACK_IMPORTED_MODULE_1__kendo_component__["g" /* AutoCompleteModule */], __WEBPACK_IMPORTED_MODULE_1__kendo_component__["h" /* PDFExportModule */],
            __WEBPACK_IMPORTED_MODULE_3__common_pariscommon_Module__["a" /* ParisCommonModule */], __WEBPACK_IMPORTED_MODULE_4__directives_parisdirective_module__["a" /* ParisDirectiveModule */], __WEBPACK_IMPORTED_MODULE_2__common_loader_module__["a" /* LoaderModule */], __WEBPACK_IMPORTED_MODULE_5__common_participationcommon_module__["a" /* ParticipationCommonModule */],
            __WEBPACK_IMPORTED_MODULE_0__angular_component__["f" /* RouterModule */].forChild([{ path: '', component: __WEBPACK_IMPORTED_MODULE_6__setupfootnotes_component__["a" /* SetupFootnotesComponent */] }])
        ],
        exports: [__WEBPACK_IMPORTED_MODULE_6__setupfootnotes_component__["a" /* SetupFootnotesComponent */]]
    })
], SetupFootNotesModule);



/***/ }),

/***/ 2276:
/***/ (function(module, exports) {

module.exports = "<contract-search [isSearchRequired]=\"'false'\" (getNaturalSourceHeight)=\"getNaturalSourceHeight($event)\">\r\n    <ng-container cp-extra-control>\r\n        <div class=\"row form-group-reverse\">\r\n            <div class=\"col-xs-6 col-md-3\">\r\n                <div class=\"form-group\">\r\n                    <strong class=\"vp-title\">Obligation Number : </strong>\r\n                    <p class=\"vp-value\">{{searchModel.obligationNumber}}</p>\r\n                </div>\r\n            </div>                <div class=\"col-xs-6 col-md-3\">\r\n                <div class=\"form-group\">\r\n                    <div class=\"mask-text center-block\">\r\n                        <autocompletelist [(AutodataSource)]=\"autoDataSource.periodEndingData\" [(selectedValue)]=\"searchModel.dayIdData\" (onValueChange)=\"onPeriodEndingChange($event)\" [istoggle]=\"'true'\" [AutoReset]=\"'true'\" class=\"cust-widget\"></autocompletelist>\r\n                        <label class=\"control-label\">Period Ending</label>\r\n                        <i class=\"bar\"></i>\r\n                    </div>\r\n                </div>\r\n            </div>\r\n        </div>\r\n    </ng-container>\r\n</contract-search>\r\n\r\n<div class=\"split-widget\" [style.height.px]=\"splitHeight\">\r\n    <split direction=\"vertical\" [gutterSize]=\"spliterSepratorSize\" [disabled]=\"false\" (dragEnd)=\"onDrag($event)\">\r\n        <split-area [size]=\"panSize\" #spliAreaHeight>\r\n            <div class=\"kendo-panel kendo-panel-default\" [class.disable-uppanel]=\"togglePanel.showPanelUpdate\">\r\n                <div class=\"kendo-panel-heading\" data-panel=\"data-panel\">\r\n                    <b>List Footnotes</b>\r\n                    <buttonpanel (onClickAdd)=\"onClickAdd()\" (onClickUpdate)=\"onClickUpdateRecord()\" (onClickDelete)=\"onClickDelete()\" [PanelAccess]=\"buttonPanelAccess\"></buttonpanel>\r\n                </div>\r\n                <div class=\"kendo-panel-body\" [hidden]=\"!togglePanel.ShowPanelResult\">\r\n                    <section class=\"top-result-ctrl \" #topResultCtrl>\r\n                        <div class=\"form-group\">\r\n                            <button (click)=\"onClickReseq()\" kendoButton [primary]=\"true\" [disabled]=\"(GridResult == null) || (GridResult.length == 0) || disableSaveButton\">Resequence</button>\r\n                        </div>\r\n                    </section>\r\n                    <div class=\"clearfix\"> </div>\r\n                    <div class=\"row\">\r\n                        <div class=\"col-xs-12\">\r\n                            <gridviewdraggable *ngIf=\"gridData\" [data]=\"gridData\" [IsDraggable]=\"'true'\" [config]=\"config\" [columns]=\"GridModel\" [state]=\"state\" (onSelectrow)=\"onSelectGridRow($event)\" (ondblClickrow)=\"onDoubleClickGridRow($event)\" (resetFilter)=\"resetFilter()\" (dataStateChange)=\"dataStateChange($event)\" [(highlightedRow)]=\"highlightedRows\"></gridviewdraggable>\r\n                        </div>\r\n                    </div>\r\n                </div>\r\n            </div>\r\n        </split-area>\r\n        <split-area [size]=\"100-panSize\">\r\n            <div class=\"kendo-panel kendo-panel-default\" *ngIf=\"togglePanel.showPanelUpdate || togglePanel.showPanelDetail\">\r\n                <div class=\"kendo-panel-heading\" data-panel=\"data-panel\">\r\n                    <b>Footnote Maintenance </b>  <b *ngIf=\"entity.obligationExists=='Y'\">: Obligation Statement Exists</b>\r\n                    <span data-tooltip-left=\"Return\" class=\"pull-right p-btn-return \" (click)=\"onReturn()\">\r\n                        <i class=\"glyphicon glyphicon-share-alt\"> </i>\r\n                    </span>\r\n                    <span *ngIf=\"togglePanel.showPanelUpdate\" class=\" pull-right mode-label\">\r\n                        <small> Mode : </small>  <span class=\"label label-info\">{{mode}}</span>\r\n                    </span>\r\n                </div>\r\n                <div class=\"kendo-panel-body view-panel\">\r\n                    <div class=\"fix-panel\" [hidden]=\"togglePanel.showPanelUpdate\">\r\n                        <h5 class=\"h5\"> <span> Period Ending </span></h5>\r\n                        <div class=\"row\">\r\n                            <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                                <div class=\"form-group\">\r\n                                    <strong class=\"vp-title\">From:</strong>\r\n                                    <p class=\"vp-value\">{{entity.fromDayDate}}</p>\r\n                                </div>\r\n                            </div>\r\n                            <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                                <div class=\"form-group\">\r\n                                    <strong class=\"vp-title\">To :</strong>\r\n                                    <p class=\"vp-value\">{{entity.toDayDate }}</p>\r\n                                </div>\r\n                            </div>\r\n                        </div>\r\n                        <h5 class=\"h5\"> <span> Place Footnote Indicator </span></h5>\r\n                        <div class=\"row\">\r\n                            <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                                <div class=\"form-group\">\r\n                                    <strong class=\"vp-title\">After Column Heading :</strong>\r\n                                    <p class=\"vp-value\">{{entity.columnLabel }}</p>\r\n                                </div>\r\n                            </div>\r\n                        </div>\r\n                        <div class=\"row form-group\">\r\n                            <div class=\"col-xs-12 col-sm-2 \">\r\n                                <strong class=\"vp-title\">After Row Description :</strong>\r\n                            </div>\r\n                            <div class=\"col-xs-12 col-sm-6\">\r\n                                <fieldset [disabled]=\"'true'\">\r\n                                    <gridviewcomplex [name]=\"'Row-Detail'\" *ngIf=\"customGridDataRowDesc\" [data]=\"customGridDataRowDesc\" [config]=\"customGridConfigRowDesc\" [columns]=\"CustomGridModelRowDesc\" [state]=\"customGridStateRowDesc\" [selectAll]=\"'true'\" [(mySelection)]=\"customMySelectionRowDesc\" (onMultiSelect)=\"onMultiSelectRowDesc($event)\" (resetFilter)=\"resetFilterCustomRowDesc()\" (dataStateChange)=\"dataStateChangeCustomRowDesc($event)\" [disableSelectAll]=\"'false'\"></gridviewcomplex>\r\n                                </fieldset>\r\n                            </div>\r\n                        </div>\r\n                        <div class=\"row form-group\">\r\n                            <div class=\"col-xs-12 col-sm-2\">\r\n                                <strong class=\"vp-title\">After Product Heading:</strong>\r\n                            </div>\r\n                            <div class=\"col-xs-12 col-sm-6\">\r\n                                <fieldset [disabled]=\"'true'\">\r\n                                    <gridviewcomplex [name]=\"'Product-Detail'\" *ngIf=\"customGridDataProdHeading\" [data]=\"customGridDataProdHeading\" [config]=\"customGridConfigProdHeading\" [columns]=\"CustomGridModelProdHeading\" [state]=\"customGridStateProdHeading\" [selectAll]=\"'true'\" [(mySelection)]=\"customMySelectionProdHeading\" (onMultiSelect)=\"onMultiSelectProdHeading($event)\" (resetFilter)=\"resetFilterCustomProdHeading()\" (dataStateChange)=\"dataStateChangeCustomProdHeading($event)\" [disableSelectAll]=\"'false'\"></gridviewcomplex>\r\n                                </fieldset>\r\n                            </div>\r\n                        </div>\r\n                        <h5 class=\"h5\"> <span> Note Description </span></h5>\r\n                        <div class=\"row\">\r\n                            <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                                <div class=\"form-group\">\r\n                                    <strong class=\"vp-title\">Note Description:</strong>\r\n                                    <p class=\"vp-value\" [innerHTML]=\"entity.footnoteDesc\"></p>\r\n                                </div>\r\n                            </div>\r\n                        </div>\r\n\r\n                    </div>\r\n\r\n                    <div class=\"ad-ed-panel\" *ngIf=\"togglePanel.showPanelUpdate\">\r\n                        <h5 class=\"h5\"> <span> Period Ending </span></h5>\r\n                        <div class=\"row\">\r\n                            <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                                <div class=\"form-group\">\r\n                                    <div class=\"mask-text cust-text-focus\">\r\n                                        <datepicker id=\"From\" [(datepickerValue)]=\"entity.selectedFromDayDate\" (onChange)=\"onChangeFromDate($event)\" (onClear)=\"onClearFromDate($event)\"\r\n                                                    [(ngModel)]=\"entity.fromDayDate\" ngDefaultControl name=\"fromDayDate\" [isDisabled]=\"mode == 'Edit'\" class=\" cust-widget\" required></datepicker>\r\n                                        <label class=\"control-label\"> From  <span class=\"k-required\">*</span></label>\r\n                                        <i class=\"bar\"></i>\r\n                                    </div>\r\n                                </div>\r\n                            </div>\r\n                            <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                                <div class=\"form-group\">\r\n                                    <div class=\"mask-text cust-text-focus\">\r\n                                        <datepicker id=\"To\" [(datepickerValue)]=\"entity.selectedToDayDate\" (onChange)=\"onChangeToDate($event)\" (onClear)=\"onClearToDate($event)\"\r\n                                                    [(ngModel)]=\"entity.toDayDate\" ngDefaultControl name=\"toDayDate\" class=\" cust-widget\"></datepicker>\r\n                                        <label class=\"control-label\"> To  </label>\r\n                                        <i class=\"bar\"></i>\r\n                                    </div>\r\n                                </div>\r\n                            </div>\r\n                        </div>\r\n                        <h5 class=\"h5\"> <span> Place Footnote Indicator </span></h5>\r\n                        <div class=\"row\">\r\n                            <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                                <div class=\"form-group\">\r\n                                    <div class=\"mask-text center-block \">\r\n                                        <autocompletelist [(AutodataSource)]=\"autoDataSource.columnHeadingData\" [Disabled]=\"mode=='View'\" [(selectedValue)]=\"entity.columnLabel\" (onValueChange)=\"onColumnHeadingChange($event)\" [istoggle]=\"'true'\" [AutoReset]=\"'true'\" class=\"cust-widget\"></autocompletelist>\r\n                                        <label class=\"control-label\">After Column Heading </label>\r\n                                        <i class=\"bar\"></i>\r\n                                    </div>\r\n                                </div>\r\n                            </div>\r\n                        </div>\r\n                        <div class=\"row form-group\">\r\n                            <div class=\"col-xs-12 col-sm-2\">\r\n                                <strong class=\"vp-title\">After Row Description :</strong>\r\n                            </div>\r\n                            <div class=\"col-xs-12 col-sm-6\">\r\n                                <gridviewcomplex [name]=\"'Row-AUD'\" *ngIf=\"customGridDataRowDesc\" [data]=\"customGridDataRowDesc\" [config]=\"customGridConfigRowDesc\" [columns]=\"CustomGridModelRowDesc\" [state]=\"customGridStateRowDesc\" [selectAll]=\"'true'\" [(mySelection)]=\"customMySelectionRowDesc\" (onMultiSelect)=\"onMultiSelectRowDesc($event)\" (resetFilter)=\"resetFilterCustomRowDesc()\" (dataStateChange)=\"dataStateChangeCustomRowDesc($event)\"></gridviewcomplex>\r\n                            </div>\r\n                        </div>\r\n                        <div class=\"row form-group\">\r\n                            <div class=\"col-xs-12 col-sm-2\">\r\n                                <strong class=\"vp-title\">After Product Heading:</strong>\r\n                            </div>\r\n                            <div class=\"col-xs-12 col-sm-6\">\r\n                                <gridviewcomplex [name]=\"'Product-AUD'\" *ngIf=\"customGridDataProdHeading\" [data]=\"customGridDataProdHeading\" [config]=\"customGridConfigProdHeading\" [columns]=\"CustomGridModelProdHeading\" [state]=\"customGridStateProdHeading\" [selectAll]=\"'true'\" [(mySelection)]=\"customMySelectionProdHeading\" (onMultiSelect)=\"onMultiSelectProdHeading($event)\" (resetFilter)=\"resetFilterCustomProdHeading()\" (dataStateChange)=\"dataStateChangeCustomProdHeading($event)\" [disableSelectAll]=\"entity.multiProductIndicator == 'N'\"></gridviewcomplex>\r\n                            </div>\r\n                        </div>\r\n\r\n                        <h5 class=\"h5\"> <span> Note Description </span></h5>\r\n                        <div class=\"row\">\r\n                            <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                                <div class=\"form-group dynamic-textarea\">\r\n                                    <div class=\"mask-text\">\r\n                                        <textarea rows=\"8\" cols=\"70\" id=\"noteDesc\" [innerHTML]=\"entity.footnoteDesc\" [(ngModel)]=\"entity.footnoteDesc\" name=\"footNoteDesc\" inputfocus></textarea>\r\n                                        <label class=\"control-label\"> Note Description <span class=\"k-required\">*</span></label>\r\n                                        <i class=\"bar\"></i>\r\n                                    </div>\r\n                                </div>\r\n                            </div>\r\n                        </div>\r\n                    </div>\r\n                </div>\r\n                <div class=\"kendo-panel-footer\" *ngIf=\"togglePanel.showPanelUpdate\">\r\n                    <auditdetail *ngIf=\"mode==='Edit'\" [CreatedBy]=\"entity.createdby\" [CreatedOn]=\"entity.createdDate | date\" [ModifiedBy]=\"entity.revisedBy\" [ModifiedOn]=\"entity.revisedDate | date\"></auditdetail>\r\n                    <savecancelbuttonpanel [disableSaveButton]=\"!entity.footnoteDesc || !entity.selectedFromDayDate || disableSaveButton\" (onSaveClick)=\"onClickSave()\" (onCancelClick)=\"closeChild()\"></savecancelbuttonpanel>\r\n                </div>\r\n            </div>\r\n        </split-area>\r\n    </split>\r\n</div>\r\n<loader *ngIf=\"isLoading\"></loader>";

/***/ })

});
//# sourceMappingURL=39-chunk.07d5533d2f54b6207122.js.map