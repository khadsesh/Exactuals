webpackJsonp([23],{

/***/ 1938:
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "a", function() { return SelectionRangeComponent; });
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_0__angular_component__ = __webpack_require__(49);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_1__kendo_component__ = __webpack_require__(66);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_2__common_base_component__ = __webpack_require__(17);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_3__providers_providers_component__ = __webpack_require__(7);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_4__config_global_settings__ = __webpack_require__(25);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_5_ng2_toastr_ng2_toastr__ = __webpack_require__(11);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_5_ng2_toastr_ng2_toastr___default = __webpack_require__.n(__WEBPACK_IMPORTED_MODULE_5_ng2_toastr_ng2_toastr__);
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







var SelectionRangeComponent = (function (_super) {
    __extends(SelectionRangeComponent, _super);
    function SelectionRangeComponent(_router, aservice, _message, toastr, vcr, toastrOptions, globalSettings, service) {
        var _this = _super.call(this, _router, aservice, _message, toastr, vcr, toastrOptions, service) || this;
        _this._router = _router;
        _this.aservice = aservice;
        _this._message = _message;
        _this.toastr = toastr;
        _this.vcr = vcr;
        _this.toastrOptions = toastrOptions;
        _this.globalSettings = globalSettings;
        _this.service = service;
        _this.onSaveSuccess = new __WEBPACK_IMPORTED_MODULE_0__angular_component__["h" /* EventEmitter */]();
        _this.onDeleteSuccess = new __WEBPACK_IMPORTED_MODULE_0__angular_component__["h" /* EventEmitter */]();
        _this.onclickCancel = new __WEBPACK_IMPORTED_MODULE_0__angular_component__["h" /* EventEmitter */]();
        _this.entity = new Entity();
        _this.controllerName = "SetupStmt";
        return _this;
    }
    SelectionRangeComponent.prototype.ngOnInit = function () {
        this.setEntity();
        if (this.mode != "Add") {
            this.getSelectedRecord();
        }
    };
    SelectionRangeComponent.prototype.setEntity = function () {
        var selectedNode = localStorage.getItem("selectedSetupStmtNode") ? JSON.parse(localStorage.getItem("selectedSetupStmtNode")) : null;
        this.entity.nodeType = selectedNode.nodeType;
        this.entity.nodeId = selectedNode.nodeId;
        this.entity.nodeId1 = selectedNode.nodeId1;
        this.entity.nodeParentId1 = selectedNode.nodeParentId1;
        this.entity.statementId = selectedNode.rootId;
        this.entity.flag = this.mode == "Add" ? this.ActionFlags.Add : this.ActionFlags.Update;
    };
    SelectionRangeComponent.prototype.getSelectedRecord = function () {
        var _this = this;
        this.isLoading = true;
        this.service.SearchDataForDetail(this.entity, this.controllerName).subscribe(function (result) {
            if (result.json().message.status) {
                _this.entity.setupStmtSelectionRangeEntity = result.json().entity.setupStmtSelectionRangeEntity;
                _this.getInputfocusElem();
            }
            else
                _this.showMessage(result.json().message.lastUserMessage, __WEBPACK_IMPORTED_MODULE_6__common_constants__["a" /* UserMessages */].showMessageTitle, result.json().message.userMessages);
            _this.isLoading = false;
        }, function (error) { this.isLoading = false; });
    };
    SelectionRangeComponent.prototype.onClickSave = function () {
        var _this = this;
        if (this.entity.setupStmtSelectionRangeEntity.fromProductNumber.toString().length < 8) {
            this.showMessage("Please enter a eight characters From Product Number").subscribe(function (result) {
                _this.setFocusAfterValidation("fromProductNumber");
            });
            return false;
        }
        if (this.entity.setupStmtSelectionRangeEntity.toProductNumber.toString().length < 8) {
            this.showMessage("Please enter a eight digit To Product Number").subscribe(function (result) {
                _this.setFocusAfterValidation("toProductNumber");
            });
            return false;
        }
        this.isLoading = true;
        this.entity.nodeId1 = this.mode == "Add" ? null : this.entity.nodeId1;
        this.service.InsertUpdateData(this.entity, this.controllerName).subscribe(function (result) {
            _this.message = result.json();
            if (_this.message.status) {
                _this.onSaveSuccess.emit(_this.message);
            }
            else {
                _this.showMessage(_this.message.lastUserMessage, __WEBPACK_IMPORTED_MODULE_6__common_constants__["a" /* UserMessages */].showMessageTitle, _this.message.userMessages);
                _this.disableSaveButton = false;
            }
            _this.isLoading = false;
        }, function (error) { this.isLoading = false; });
    };
    SelectionRangeComponent.prototype.onClickDelete = function () {
        var _this = this;
        if (this.mode == "Delete")
            this.showConfirmation('Do you Want to delete the selected Range?').subscribe(function (result) {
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
    SelectionRangeComponent.prototype.closeChild = function () {
        this.onclickCancel.emit();
    };
    return SelectionRangeComponent;
}(__WEBPACK_IMPORTED_MODULE_2__common_base_component__["a" /* BaseComponent */]));
__decorate([
    __webpack_require__.i(__WEBPACK_IMPORTED_MODULE_0__angular_component__["i" /* Input */])('mode'),
    __metadata("design:type", Object)
], SelectionRangeComponent.prototype, "mode", void 0);
__decorate([
    __webpack_require__.i(__WEBPACK_IMPORTED_MODULE_0__angular_component__["i" /* Input */])('kpScrollHeight'),
    __metadata("design:type", Object)
], SelectionRangeComponent.prototype, "kpScrollHeight", void 0);
__decorate([
    __webpack_require__.i(__WEBPACK_IMPORTED_MODULE_0__angular_component__["j" /* Output */])('onSaveSuccess'),
    __metadata("design:type", Object)
], SelectionRangeComponent.prototype, "onSaveSuccess", void 0);
__decorate([
    __webpack_require__.i(__WEBPACK_IMPORTED_MODULE_0__angular_component__["j" /* Output */])('onDeleteSuccess'),
    __metadata("design:type", Object)
], SelectionRangeComponent.prototype, "onDeleteSuccess", void 0);
__decorate([
    __webpack_require__.i(__WEBPACK_IMPORTED_MODULE_0__angular_component__["j" /* Output */])("onclickCancel"),
    __metadata("design:type", Object)
], SelectionRangeComponent.prototype, "onclickCancel", void 0);
SelectionRangeComponent = __decorate([
    __webpack_require__.i(__WEBPACK_IMPORTED_MODULE_0__angular_component__["k" /* Component */])({
        selector: 'selectionrange',
        template: __webpack_require__(2291),
        host: { '(window:resize)': 'onWindowResize($event)' }
    }),
    __metadata("design:paramtypes", [typeof (_a = typeof __WEBPACK_IMPORTED_MODULE_0__angular_component__["l" /* Router */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_0__angular_component__["l" /* Router */]) === "function" && _a || Object, typeof (_b = typeof __WEBPACK_IMPORTED_MODULE_3__providers_providers_component__["a" /* AuthenticationService */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_3__providers_providers_component__["a" /* AuthenticationService */]) === "function" && _b || Object, typeof (_c = typeof __WEBPACK_IMPORTED_MODULE_1__kendo_component__["j" /* DialogService */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_1__kendo_component__["j" /* DialogService */]) === "function" && _c || Object, typeof (_d = typeof __WEBPACK_IMPORTED_MODULE_5_ng2_toastr_ng2_toastr__["ToastsManager"] !== "undefined" && __WEBPACK_IMPORTED_MODULE_5_ng2_toastr_ng2_toastr__["ToastsManager"]) === "function" && _d || Object, typeof (_e = typeof __WEBPACK_IMPORTED_MODULE_0__angular_component__["m" /* ViewContainerRef */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_0__angular_component__["m" /* ViewContainerRef */]) === "function" && _e || Object, typeof (_f = typeof __WEBPACK_IMPORTED_MODULE_5_ng2_toastr_ng2_toastr__["ToastOptions"] !== "undefined" && __WEBPACK_IMPORTED_MODULE_5_ng2_toastr_ng2_toastr__["ToastOptions"]) === "function" && _f || Object, typeof (_g = typeof __WEBPACK_IMPORTED_MODULE_4__config_global_settings__["a" /* GlobalSettings */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_4__config_global_settings__["a" /* GlobalSettings */]) === "function" && _g || Object, typeof (_h = typeof __WEBPACK_IMPORTED_MODULE_3__providers_providers_component__["b" /* ParisDBService */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_3__providers_providers_component__["b" /* ParisDBService */]) === "function" && _h || Object])
], SelectionRangeComponent);

var Entity = (function () {
    function Entity() {
        this.setupStmtSelectionRangeEntity = new SetupStmtSelectionRangeEntity();
    }
    return Entity;
}());
var SetupStmtSelectionRangeEntity = (function () {
    function SetupStmtSelectionRangeEntity() {
        this.productNumberType = "HV";
    }
    return SetupStmtSelectionRangeEntity;
}());
var _a, _b, _c, _d, _e, _f, _g, _h;


/***/ }),

/***/ 1939:
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "a", function() { return SetupStmtComponent; });
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_0__angular_component__ = __webpack_require__(49);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_1__kendo_component__ = __webpack_require__(66);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_2__providers_providers_component__ = __webpack_require__(7);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_3__config_global_settings__ = __webpack_require__(25);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_4_ng2_toastr_ng2_toastr__ = __webpack_require__(11);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_4_ng2_toastr_ng2_toastr___default = __webpack_require__.n(__WEBPACK_IMPORTED_MODULE_4_ng2_toastr_ng2_toastr__);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_5__common_constants__ = __webpack_require__(13);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_6__common_basetree_component__ = __webpack_require__(819);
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







var SetupStmtComponent = (function (_super) {
    __extends(SetupStmtComponent, _super);
    function SetupStmtComponent(_router, aservice, _message, toastr, vcr, toastrOptions, globalSettings, service, zone, autoservice) {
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
        _this.isOpenedStmtCopyDlg = false;
        _this.dialogTitle = '';
        _this.headerSetupContract = '';
        _this.isOpenedCopyIncExcDlg = false;
        _this.isSearchRequired = true;
        _this.updateMyIndexForSearchSel = false;
        _this.checkableSetting = {
            checkChildren: false,
            enabled: false,
            checkParents: false
        };
        _this.isLoading = true;
        _this.treeEntity = new TreeEntity();
        _this.localStorageSelectedNodeName = "selectedSetupStmtNode";
        _this.selectedNode = new __WEBPACK_IMPORTED_MODULE_6__common_basetree_component__["b" /* SelectedNode */]();
        _this.selectedMenuValue = '/participation/setup-stmt';
        _this.treeconfig.screenName = "Setup Statement";
        _this.menuItems = [{ displayName: 'Format', index: 1, isEnable: true, shortCutKey: 'Alt + R' },
            { displayName: 'Conversion', index: 2, isEnable: true, shortCutKey: 'Alt + N' },
            { displayName: 'Statement Copy', index: 3, isEnable: false, shortCutKey: 'Alt + C' },
            { displayName: 'Wizard Order', index: 4, isEnable: true },
            { displayName: 'Template Management', index: 5, isEnable: true },
            { displayName: 'Item Snapshot', index: 6, isEnable: true },
            { displayName: 'View', index: 7, isEnable: true, shortCutKey: 'Alt + V' },
            { displayName: 'Copy Inc/Excl', index: 8, isEnable: true }];
        return _this;
    }
    SetupStmtComponent.prototype.ngOnInit = function () {
        this.setWindowAccessId(this.globalSettings);
        this.SetSpliterHeight(window.innerHeight);
        this.windowCurrentHeight = window.innerHeight;
    };
    SetupStmtComponent.prototype.postGetWindowAccessForUserRoleSuccess = function () {
        var _this = this;
        this.setButtonPanelAccess(true, true, true);
        var searchModelContract = JSON.parse(localStorage.getItem("selectedContractGroup"));
        if (searchModelContract && searchModelContract.groupId == 0) {
            this.isLoading = true;
            this.isSearchRequired = false;
            var menuData_1 = [];
            this.statementSetupMenuData.forEach(function (d) { if (d.itemData == "Statement Hierarchy" || d.itemData == "Statement Format" || d.itemData == "Item Hierarchy" || d.itemData == "Schedule A Hierarchy")
                menuData_1.push(d); });
            this.statementSetupMenuData = menuData_1;
            this.service.GetData({ "contractId": 0, "cGFlag": 'C' }, "SharedServices", "GetCotractGroupHeader").subscribe(function (result) {
                if (result.json().message.status) {
                    _this.entity = result.json().entity;
                    localStorage.setItem("selectedContractGroup", JSON.stringify({
                        "contractGroupName": _this.entity.contractGroupDescription, "groupId": 0, "contractNumber": _this.entity.obligationNumber,
                        "contractId": 0, "stakeHolderName": _this.entity.participantName,
                        "parJobCategoryDesc": _this.entity.parJobCategoryDesc, "parDeptCode": _this.entity.parDeptCode, "contractType": _this.entity.contractType,
                        "cgFlag": 'C', "obligationNumber": _this.entity.obligationNumber, "nodeDescription": _this.entity.obligationNumber + " " + _this.entity.participantName, "nodeId": 0,
                        "numberOfBreakevens": _this.entity.numberOfBreakevens, "effectiveDate": _this.entity.effectiveDate
                    }));
                    _this.selectedContractGroup = JSON.parse(localStorage.getItem("selectedContractGroup"));
                }
                _this.isLoading = false;
            }, function (errData) { _this.isLoading = false; });
        }
        this.getStmtNodeData();
    };
    SetupStmtComponent.prototype.postSetButtonPanelAccess = function () {
        if (this.isSearchRequired == true) {
            this.menuItems = this.menuItems.filter(function (item) { return item.displayName !== "Wizard Order"; });
            this.menuItems = this.menuItems.filter(function (item) { return item.displayName !== "Template Management"; });
            if (this.actualButtonPanelMatrix.AllowAdd)
                this.menuItems.forEach(function (d) { if (d.displayName == "Statement Copy")
                    d.isEnable = true; });
        }
        else {
            this.menuItems = this.menuItems.filter(function (item) { return item.displayName !== "Conversion"; });
            this.menuItems = this.menuItems.filter(function (item) { return item.displayName !== "Statement Copy"; });
        }
    };
    SetupStmtComponent.prototype.ngDoCheck = function () {
        this.SetSpliterHeight(window.innerHeight - this.naturalSrce);
        this.windowCurrentHeight = window.innerHeight;
        this.treeViewHeight = this.setTreeViewHeight(130 - this.topResultCtrlElementView.nativeElement.offsetHeight);
        this.adjstVAEPanelHeighIntHorzMode(window.innerHeight - (this.naturalSrce + 40));
        this.kpScrollHeightSet = this.kpScrollHeight;
    };
    SetupStmtComponent.prototype.ngOnDestroy = function () {
        this.selectedMenuItem.menuItem.displayName = "";
    };
    SetupStmtComponent.prototype.getNaturalSourceHeight = function (e) {
        this.naturalSrce = e;
    };
    SetupStmtComponent.prototype.onStmtFlyoffSelect = function (e) {
        this.close();
        this.updateMyIndexForSearchSel = true;
        this.getContractGroupData();
        this.getStmtNodeData();
    };
    SetupStmtComponent.prototype.getContractGroupData = function (message) {
        var _this = this;
        if (message === void 0) { message = null; }
        if (localStorage.getItem("selectedContractGroup")) {
            this.isLoading = true;
            var searchModelContract_1 = JSON.parse(localStorage.getItem("selectedContractGroup"));
            this.service.GetData(searchModelContract_1, "SharedServices", "GetCotractGroupHeader").subscribe(function (result) {
                if (result.json().message.status) {
                    localStorage.setItem("selectedContractGroup", JSON.stringify({
                        "contractGroupName": searchModelContract_1.contractGroupName, "groupId": searchModelContract_1.groupId, "contractNumber": result.json().entity.obligationNumber,
                        "contractId": searchModelContract_1.contractId, "stakeHolderName": result.json().entity.participantName,
                        "parJobCategoryDesc": result.json().entity.parJobCategoryDesc, "parDeptCode": result.json().entity.parDeptCode, "contractType": result.json().entity.contractType,
                        "cgFlag": searchModelContract_1.cgFlag, "obligationNumber": result.json().entity.obligationNumber, "nodeDescription": searchModelContract_1.contractNumber + " " + result.json().entity.participantName, "nodeId": searchModelContract_1.nodeId,
                        "numberOfBreakevens": result.json().entity.numberOfBreakevens, "effectiveDate": result.json().entity.effectiveDate
                    }));
                    _this.selectedContractGroup = JSON.parse(localStorage.getItem("selectedContractGroup"));
                }
                _this.isLoading = false;
            }, function (errData) { _this.isLoading = false; });
        }
    };
    SetupStmtComponent.prototype.onTreeNodeSelect = function (e) {
        this.selectedNode = JSON.parse(localStorage.getItem(this.localStorageSelectedNodeName));
        var oldNodeId = this.selectedNode ? this.selectedNode.nodeId1 : 0;
        localStorage.setItem(this.localStorageSelectedNodeName, JSON.stringify({
            "nodeId": e.dataItem.nodeId,
            "nodeId1": (e.dataItem.nodeType == "PROD" && e.dataItem.nodeId.indexOf('PROD') > -1) ? e.dataItem.nodeId.replace("PROD", "") : e.dataItem.statementId,
            "nodeParentId": e.dataItem.nodeParentId, "nodeParentId1": e.dataItem.nodeType == "STMT" ? e.dataItem.nodeId1 : this.selectedNode.nodeParentId1,
            "nodeType": e.dataItem.nodeType, "nodeDescription": e.dataItem.nodeDescription,
            "rootId": e.dataItem.nodeType == "STMT" ? e.dataItem.statementId : this.selectedNode.rootId, "myIndex": e.dataItem.myIndex
        }));
        this.selectedNode = JSON.parse(localStorage.getItem(this.localStorageSelectedNodeName));
        if (oldNodeId != e.dataItem.nodeId1 && e.dataItem.nodeType == "STMT")
            this.getStmtNodeData();
        this.setButtonAccessAsperNodeType(e);
    };
    SetupStmtComponent.prototype.setButtonAccessAsperNodeType = function (e) {
        switch (e.dataItem.nodeType) {
            case 'STMT':
                e.dataItem.nodeId != e.dataItem.nodeType ? this.setButtonPanelAccess(false, false, false) : this.setButtonPanelAccess(false, true, true);
                break;
            case 'SDOC':
                this.setButtonPanelAccess(true, false, true);
                break;
            default:
                e.dataItem.nodeId != e.dataItem.nodeType ? this.setButtonPanelAccess(true, false, false) : this.setButtonPanelAccess(false, true, true);
                break;
        }
    };
    SetupStmtComponent.prototype.onMenuItemClicked = function (e) {
        var _this = this;
        this.selectedMenuItem.menuItem.displayName = e.menuItem.displayName;
        this.selectedMenuItem.menuItem.isEnable = this.menuItems.length > 0 ? this.menuItems.find(function (i) { return i.displayName == _this.selectedMenuItem.menuItem.displayName; }) ? this.menuItems.find(function (i) { return i.displayName == _this.selectedMenuItem.menuItem.displayName; }).isEnable : false : false;
        if (this.selectedMenuItem.menuItem.isEnable)
            switch (e.menuItem.displayName) {
                case "Format":
                    if (this.selectedNode && this.selectedNode.nodeType == 'STMT' && this.selectedNode.nodeDescription != "Statements")
                        this.zone.run(function () {
                            return _this._router.navigate(['/participation/setup-stmt-format']);
                        });
                    else {
                        this.selectedMenuItem.menuItem.displayName = "";
                        this.showMessage("Please Select a Statement to Format");
                    }
                    break;
                case "Conversion":
                    if (this.selectedNode && this.selectedNode.nodeType == 'STMT' && this.selectedNode.nodeDescription != "Statements")
                        this.zone.run(function () {
                            return _this._router.navigate(['/participation/setup-stmt-conversion']);
                        });
                    else {
                        this.selectedMenuItem.menuItem.displayName = "";
                        this.showMessage("Please Select a Statement");
                    }
                    break;
                case "Statement Copy":
                    if (this.selectedNode && this.selectedNode.nodeType == 'STMT' && this.selectedNode.nodeId1 > 0 && this.selectedNode.nodeId != "STMT") {
                        this.isOpenedStmtCopyDlg = true;
                        this.dialogTitle = e.menuItem.displayName;
                    }
                    else {
                        this.selectedMenuItem.menuItem.displayName = "";
                        this.showMessage("Please select a Statement");
                    }
                    break;
                case "Item Snapshot":
                    if (this.selectedNode && this.selectedNode.nodeType == 'STMT' && this.selectedNode.nodeId1 > 0 && this.selectedNode.nodeDescription != "Statements") {
                        this.globalSettings.currentScreen.routelink = "/participation/setup-stmt-itemsnapshot";
                        this.navigateToParentChildPage(this.globalSettings, this.zone);
                    }
                    else {
                        this.selectedMenuItem.menuItem.displayName = "";
                        this.showMessage("Please select a statement");
                    }
                    break;
                case "View":
                    if (this.selectedNode && this.selectedNode.nodeId != this.selectedNode.nodeType) {
                        this.setHeaderSetupContract();
                        this.mode = __WEBPACK_IMPORTED_MODULE_5__common_constants__["a" /* UserMessages */].PageModeView;
                        this.setTogglePanel(true, true, true);
                        this.ChangePanSizeToMin();
                    }
                    else {
                        this.selectedMenuItem.menuItem.displayName = "";
                        this.showMessage("Cannot view at this level");
                    }
                    break;
                case "Copy Inc/Excl":
                    this.isOpenedCopyIncExcDlg = true;
                    break;
                case "Wizard Order":
                    this.globalSettings.currentScreen.routelink = "/participation/setup-templates-stmt-wizard-order";
                    this.navigateToParentChildPage(this.globalSettings, this.zone);
                    break;
                case "Template Management":
                    localStorage.setItem("setupStmtTempMgmtMetaData", JSON.stringify({ "calledFrom": "Setup-Stmt" }));
                    this.globalSettings.currentScreen.routelink = "/participation/setup-templates-terr-template-mgmt";
                    this.navigateToParentChildPage(this.globalSettings, this.zone);
                    break;
                default:
            }
        else
            this.selectedMenuItem.menuItem.displayName = "";
    };
    SetupStmtComponent.prototype.getStmtNodeData = function () {
        var _this = this;
        this.controllerName = "SetupStmtHierarchy";
        var searchContractGroupModel = JSON.parse(localStorage.getItem("selectedContractGroup"));
        this.searchModel = JSON.parse(localStorage.getItem(this.localStorageSelectedNodeName));
        if ((searchContractGroupModel && searchContractGroupModel.contractId != null) || this.searchModel) {
            this.isLoading = true;
            this.service.SearchTreeData({ "contractId": searchContractGroupModel ? searchContractGroupModel.contractId : (this.searchModel ? this.searchModel.nodeParentId1 : null), "statementId": this.searchModel ? this.searchModel.rootId : null }, this.controllerName).subscribe(function (result) {
                if (!_this.searchModel)
                    _this.searchModel = [];
                if (_this.updateMyIndexForSearchSel == true || (_this.searchModel && !_this.searchModel.myIndex)) {
                    _this.updateMyIndexForSearchSel = false;
                    var node = _this.getNodesBySearchCriteria({ childNodes: result.json().entityList }, _this.searchModel.contractNumber, "nodeId");
                    _this.searchModel.myIndex = node ? node.myIndex : 0;
                }
                _this.bindTree(result);
                if (_this.searchModel.rootId) {
                    _this.setButtonAccessAsperNodeType({ dataItem: { nodeId: _this.searchModel.nodeId, nodeType: _this.searchModel.nodeType } });
                }
                else if (result.json().message.status && result.json().entityList[0].childNodes)
                    _this.onTreeNodeSelect({ dataItem: result.json().entityList[0].childNodes[0] });
                _this.isLoading = false;
            }, function (errData) { _this.isLoading = false; });
        }
        else {
            this.isOpenedSearch = true;
            this.isLoading = false;
        }
    };
    SetupStmtComponent.prototype.onClickAdd = function () {
        this.mode = __WEBPACK_IMPORTED_MODULE_5__common_constants__["a" /* UserMessages */].PageModeAdd;
        this.onClickAddNode();
        this.setHeaderSetupContract();
    };
    SetupStmtComponent.prototype.onClickUpdate = function () {
        this.mode = __WEBPACK_IMPORTED_MODULE_5__common_constants__["a" /* UserMessages */].PageModeEdit;
        this.onClickUpdateNode();
        this.setHeaderSetupContract();
    };
    SetupStmtComponent.prototype.onClickDelete = function () {
        this.mode = __WEBPACK_IMPORTED_MODULE_5__common_constants__["a" /* UserMessages */].PageModeDelete;
        this.onClickDeleteNode();
        this.setHeaderSetupContract();
    };
    SetupStmtComponent.prototype.onclickSaveSuccess = function (message) {
        if (message.status) {
            this.showToastrMessage(message.lastUserMessage, '', __WEBPACK_IMPORTED_MODULE_5__common_constants__["b" /* ToasterType */].Success);
            if (message.primaryKey != "SuccessCopyIncExcl") {
                if (this.mode == "Delete" && this.selectedNode.nodeType == "STMT")
                    localStorage.removeItem(this.localStorageSelectedNodeName);
                this.getStmtNodeData();
            }
            this.close();
            this.closeDlg();
        }
        else
            this.showMessage(message.lastUserMessage, __WEBPACK_IMPORTED_MODULE_5__common_constants__["a" /* UserMessages */].showMessageTitle, message.userMessages);
    };
    SetupStmtComponent.prototype.postInsertUpdateNode = function () {
        this.getStmtNodeData();
    };
    SetupStmtComponent.prototype.closeDlg = function () {
        this.dialogTitle = '';
        this.isOpenedStmtCopyDlg = false;
        this.isOpenedCopyIncExcDlg = false;
        this.selectedMenuItem.menuItem.displayName = "";
    };
    SetupStmtComponent.prototype.postClickAddNode = function () {
    };
    SetupStmtComponent.prototype.setHeaderSetupContract = function () {
        switch (this.selectedNode.nodeType) {
            case "PROD":
                this.headerSetupContract = "Product";
                break;
            case "SEL":
                this.headerSetupContract = "SEL";
                break;
            case "STMT":
                this.headerSetupContract = "Statement";
                break;
            case "STMTDET":
                this.headerSetupContract = "Statement Detail";
                break;
            case "PRODSRCH":
                this.headerSetupContract = "Product Search";
                break;
            case "SELDET":
                this.headerSetupContract = "SELDET";
                break;
            case "EXC":
                this.headerSetupContract = "Include Exclude";
                break;
            case "EXECDET":
                this.headerSetupContract = "EXECDET";
                break;
            case "EXECHV":
                this.headerSetupContract = "EXECHV";
                break;
            case "SELE":
                this.headerSetupContract = "Selection Range";
                break;
            case "SDOC":
                this.headerSetupContract = "Document Selection";
                break;
        }
    };
    SetupStmtComponent.prototype.onClickBack = function () {
        this.globalSettings.currentScreen.routelink = "/participation/setup-templates";
        this.navigateToParentChildPage(this.globalSettings, this.zone);
    };
    SetupStmtComponent.prototype.postonClose = function () {
        this.selectedMenuItem.menuItem.displayName = "";
    };
    SetupStmtComponent.prototype.handleShortcutKey = function (evt) {
        var _this = this;
        if (evt.altKey) {
            if (!evt)
                evt = event;
            evt.preventDefault();
            if (this.selectedMenuItem.menuItem.displayName == "") {
                switch (evt.keyCode) {
                    case __WEBPACK_IMPORTED_MODULE_5__common_constants__["v" /* KeyCodes */].R:
                        this.selectedMenuItem.menuItem.displayName = "Format";
                        this.selectedMenuItem.menuItem.isEnable = this.menuItems.length > 0 ? this.menuItems.find(function (i) { return i.displayName == _this.selectedMenuItem.menuItem.displayName; }) ? this.menuItems.find(function (i) { return i.displayName == _this.selectedMenuItem.menuItem.displayName; }).isEnable : false : false;
                        this.onMenuItemClicked(this.selectedMenuItem);
                        break;
                    case __WEBPACK_IMPORTED_MODULE_5__common_constants__["v" /* KeyCodes */].N:
                        this.selectedMenuItem.menuItem.displayName = "Conversion";
                        this.selectedMenuItem.menuItem.isEnable = this.menuItems.length > 0 ? this.menuItems.find(function (i) { return i.displayName == _this.selectedMenuItem.menuItem.displayName; }) ? this.menuItems.find(function (i) { return i.displayName == _this.selectedMenuItem.menuItem.displayName; }).isEnable : false : false;
                        this.onMenuItemClicked(this.selectedMenuItem);
                        break;
                    case __WEBPACK_IMPORTED_MODULE_5__common_constants__["v" /* KeyCodes */].C:
                        this.selectedMenuItem.menuItem.displayName = "Statement Copy";
                        this.selectedMenuItem.menuItem.isEnable = this.menuItems.length > 0 ? this.menuItems.find(function (i) { return i.displayName == _this.selectedMenuItem.menuItem.displayName; }) ? this.menuItems.find(function (i) { return i.displayName == _this.selectedMenuItem.menuItem.displayName; }).isEnable : false : false;
                        this.onMenuItemClicked(this.selectedMenuItem);
                        break;
                    case __WEBPACK_IMPORTED_MODULE_5__common_constants__["v" /* KeyCodes */].V:
                        this.selectedMenuItem.menuItem.displayName = "View";
                        this.selectedMenuItem.menuItem.isEnable = this.menuItems.length > 0 ? this.menuItems.find(function (i) { return i.displayName == _this.selectedMenuItem.menuItem.displayName; }) ? this.menuItems.find(function (i) { return i.displayName == _this.selectedMenuItem.menuItem.displayName; }).isEnable : false : false;
                        this.onMenuItemClicked(this.selectedMenuItem);
                        break;
                    default:
                }
            }
        }
    };
    return SetupStmtComponent;
}(__WEBPACK_IMPORTED_MODULE_6__common_basetree_component__["a" /* BaseTreeComponent */]));
__decorate([
    __webpack_require__.i(__WEBPACK_IMPORTED_MODULE_0__angular_component__["u" /* HostListener */])('window:keydown', ['$event']),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], SetupStmtComponent.prototype, "handleShortcutKey", null);
SetupStmtComponent = __decorate([
    __webpack_require__.i(__WEBPACK_IMPORTED_MODULE_0__angular_component__["k" /* Component */])({
        selector: 'setupstmt',
        template: __webpack_require__(2292),
        host: { '(window:resize)': 'onWindowResize($event)' }
    }),
    __metadata("design:paramtypes", [typeof (_a = typeof __WEBPACK_IMPORTED_MODULE_0__angular_component__["l" /* Router */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_0__angular_component__["l" /* Router */]) === "function" && _a || Object, typeof (_b = typeof __WEBPACK_IMPORTED_MODULE_2__providers_providers_component__["a" /* AuthenticationService */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_2__providers_providers_component__["a" /* AuthenticationService */]) === "function" && _b || Object, typeof (_c = typeof __WEBPACK_IMPORTED_MODULE_1__kendo_component__["j" /* DialogService */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_1__kendo_component__["j" /* DialogService */]) === "function" && _c || Object, typeof (_d = typeof __WEBPACK_IMPORTED_MODULE_4_ng2_toastr_ng2_toastr__["ToastsManager"] !== "undefined" && __WEBPACK_IMPORTED_MODULE_4_ng2_toastr_ng2_toastr__["ToastsManager"]) === "function" && _d || Object, typeof (_e = typeof __WEBPACK_IMPORTED_MODULE_0__angular_component__["m" /* ViewContainerRef */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_0__angular_component__["m" /* ViewContainerRef */]) === "function" && _e || Object, typeof (_f = typeof __WEBPACK_IMPORTED_MODULE_4_ng2_toastr_ng2_toastr__["ToastOptions"] !== "undefined" && __WEBPACK_IMPORTED_MODULE_4_ng2_toastr_ng2_toastr__["ToastOptions"]) === "function" && _f || Object, typeof (_g = typeof __WEBPACK_IMPORTED_MODULE_3__config_global_settings__["a" /* GlobalSettings */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_3__config_global_settings__["a" /* GlobalSettings */]) === "function" && _g || Object, typeof (_h = typeof __WEBPACK_IMPORTED_MODULE_2__providers_providers_component__["b" /* ParisDBService */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_2__providers_providers_component__["b" /* ParisDBService */]) === "function" && _h || Object, typeof (_j = typeof __WEBPACK_IMPORTED_MODULE_0__angular_component__["o" /* NgZone */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_0__angular_component__["o" /* NgZone */]) === "function" && _j || Object, typeof (_k = typeof __WEBPACK_IMPORTED_MODULE_2__providers_providers_component__["c" /* AutocompleteService */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_2__providers_providers_component__["c" /* AutocompleteService */]) === "function" && _k || Object])
], SetupStmtComponent);

var TreeEntity = (function () {
    function TreeEntity() {
        this.expandAllNodes = false;
        this.expandedKeys = [];
        this.selectedKeys = [];
        this.selection = { mode: 'multiple' };
    }
    return TreeEntity;
}());
var _a, _b, _c, _d, _e, _f, _g, _h, _j, _k;


/***/ }),

/***/ 1940:
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
Object.defineProperty(__webpack_exports__, "__esModule", { value: true });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "SetupStmtModule", function() { return SetupStmtModule; });
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_0__angular_component__ = __webpack_require__(49);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_1__common_participationcommon_module__ = __webpack_require__(1709);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_2__kendo_component__ = __webpack_require__(66);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_3__common_pariscommon_Module__ = __webpack_require__(422);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_4__directives_parisdirective_module__ = __webpack_require__(423);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_5__common_loader_module__ = __webpack_require__(253);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_6__setupstmt_component__ = __webpack_require__(1939);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_7__selectionrange_component__ = __webpack_require__(1938);
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};








var SetupStmtModule = (function () {
    function SetupStmtModule() {
    }
    return SetupStmtModule;
}());
SetupStmtModule = __decorate([
    __webpack_require__.i(__WEBPACK_IMPORTED_MODULE_0__angular_component__["a" /* NgModule */])({
        declarations: [__WEBPACK_IMPORTED_MODULE_6__setupstmt_component__["a" /* SetupStmtComponent */], __WEBPACK_IMPORTED_MODULE_7__selectionrange_component__["a" /* SelectionRangeComponent */]],
        imports: [__WEBPACK_IMPORTED_MODULE_0__angular_component__["b" /* FormsModule */], __WEBPACK_IMPORTED_MODULE_0__angular_component__["c" /* CommonModule */], __WEBPACK_IMPORTED_MODULE_0__angular_component__["d" /* AngularSplitModule */], __WEBPACK_IMPORTED_MODULE_0__angular_component__["e" /* AngularDraggableModule */],
            __WEBPACK_IMPORTED_MODULE_2__kendo_component__["a" /* InputsModule */], __WEBPACK_IMPORTED_MODULE_2__kendo_component__["b" /* ButtonsModule */], __WEBPACK_IMPORTED_MODULE_2__kendo_component__["d" /* DatePickerModule */], __WEBPACK_IMPORTED_MODULE_2__kendo_component__["c" /* DialogModule */], __WEBPACK_IMPORTED_MODULE_2__kendo_component__["e" /* ExcelModule */], __WEBPACK_IMPORTED_MODULE_2__kendo_component__["f" /* GridModule */], __WEBPACK_IMPORTED_MODULE_2__kendo_component__["g" /* AutoCompleteModule */], __WEBPACK_IMPORTED_MODULE_2__kendo_component__["h" /* PDFExportModule */],
            __WEBPACK_IMPORTED_MODULE_3__common_pariscommon_Module__["a" /* ParisCommonModule */], __WEBPACK_IMPORTED_MODULE_4__directives_parisdirective_module__["a" /* ParisDirectiveModule */], __WEBPACK_IMPORTED_MODULE_5__common_loader_module__["a" /* LoaderModule */], __WEBPACK_IMPORTED_MODULE_1__common_participationcommon_module__["a" /* ParticipationCommonModule */], __WEBPACK_IMPORTED_MODULE_0__angular_component__["f" /* RouterModule */].forChild([{ path: '', component: __WEBPACK_IMPORTED_MODULE_6__setupstmt_component__["a" /* SetupStmtComponent */] }])],
        exports: [__WEBPACK_IMPORTED_MODULE_6__setupstmt_component__["a" /* SetupStmtComponent */], __WEBPACK_IMPORTED_MODULE_7__selectionrange_component__["a" /* SelectionRangeComponent */]]
    })
], SetupStmtModule);



/***/ }),

/***/ 2291:
/***/ (function(module, exports) {

module.exports = "<div class=\"kendo-panel-body view-panel\" [style.height.px]=\"kpScrollHeight\">\r\n    <div class=\"fix-panel\" *ngIf=\"mode== 'View'|| mode== 'Delete'\">\r\n        <h5 class=\"h5\"> <span> Define Home Video Selection Range </span></h5>\r\n        <div class=\"row\">\r\n            <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                <div class=\"form-group\">\r\n                    <strong class=\"vp-title\">Type:</strong>\r\n                    <p class=\"vp-value\">{{entity.setupStmtSelectionRangeEntity.productNumberType}}</p>\r\n                </div>\r\n            </div>\r\n            <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                <div class=\"form-group\">\r\n                    <strong class=\"vp-title\">From:</strong>\r\n                    <p class=\"vp-value\">{{entity.setupStmtSelectionRangeEntity.fromProductNumber}}</p>\r\n                </div>\r\n            </div>\r\n            <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                <div class=\"form-group\">\r\n                    <strong class=\"vp-title\">To:</strong>\r\n                    <p class=\"vp-value\">{{entity.setupStmtSelectionRangeEntity.toProductNumber}}</p>\r\n                </div>\r\n            </div>\r\n        </div>\r\n    </div>\r\n    <div class=\"ad-ed-panel\" *ngIf=\"mode== 'Add' || mode== 'Edit'\">\r\n        <h5 class=\"h5\"> <span> Define Home Video Selection Range </span></h5>\r\n        <div class=\"row\">\r\n            <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                <div class=\"form-group\">\r\n                    <strong class=\"vp-title\">Type:</strong>\r\n                    <p class=\"vp-value\">{{entity.setupStmtSelectionRangeEntity.productNumberType}}</p>\r\n                </div>\r\n            </div>\r\n            <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                <div class=\"form-group\">\r\n                    <div class=\"mask-text cust-widget cust-text-focus\">\r\n                        <kendo-numerictextbox name=\"fromProductNumber\" [value]=\"entity.setupStmtSelectionRangeEntity.fromProductNumber\" [min]=\"0\" [max]=\"99999999\" [autoCorrect]=\"true\" [(ngModel)]=\"entity.setupStmtSelectionRangeEntity.fromProductNumber\"></kendo-numerictextbox>\r\n                        <label class=\"control-label\">From <span class=\"k-required\"> * </span> </label>\r\n                        <i class=\"bar\"></i>\r\n                    </div>\r\n                </div>\r\n            </div>\r\n            <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                <div class=\"form-group\">\r\n                    <div class=\"mask-text cust-widget cust-text-focus\">\r\n                        <kendo-numerictextbox name=\"toProductNumber\" [value]=\"entity.setupStmtSelectionRangeEntity.toProductNumber\" [min]=\"0\" [max]=\"99999999\" [autoCorrect]=\"true\" [(ngModel)]=\"entity.setupStmtSelectionRangeEntity.toProductNumber\"></kendo-numerictextbox>\r\n                        <label class=\"control-label\">To <span class=\"k-required\"> * </span> </label>\r\n                        <i class=\"bar\"></i>\r\n                    </div>\r\n                </div>\r\n            </div>\r\n        </div>\r\n    </div>\r\n</div>\r\n\r\n<div class=\"kendo-panel-footer\" *ngIf=\"mode== 'View'|| mode== 'Delete'\">\r\n    <auditdetail [CreatedBy]=\"entity.setupStmtSelectionRangeEntity.createdby\" [CreatedOn]=\"entity.setupStmtSelectionRangeEntity.createdDate | date\" [ModifiedBy]=\"entity.setupStmtSelectionRangeEntity.revisedBy\" [ModifiedOn]=\"entity.setupStmtSelectionRangeEntity.revisedDate | date\"></auditdetail>\r\n    <div class=\"text-right\">\r\n        <deletecancelbuttonpanel *ngIf=\"mode== 'Delete'\" (onOkClick)=\"onClickDelete()\" (onCancelClick)=\"closeChild()\"></deletecancelbuttonpanel>\r\n    </div>\r\n</div>\r\n<div class=\"kendo-panel-footer\" *ngIf=\"mode== 'Add' || mode== 'Edit'\">\r\n    <auditdetail *ngIf=\"mode== 'Edit'\" [CreatedBy]=\"entity.setupStmtSelectionRangeEntity.createdby\" [CreatedOn]=\"entity.setupStmtSelectionRangeEntity.createdDate | date\" [ModifiedBy]=\"entity.setupStmtSelectionRangeEntity.revisedBy\" [ModifiedOn]=\"entity.setupStmtSelectionRangeEntity.revisedDate | date\"></auditdetail>\r\n    <savecancelbuttonpanel [disableSaveButton]=\"!entity.setupStmtSelectionRangeEntity.fromProductNumber|| !entity.setupStmtSelectionRangeEntity.toProductNumber|| disableSaveButton \" (onSaveClick)=\"onClickSave()\" (onCancelClick)=\"closeChild()\"></savecancelbuttonpanel>\r\n</div>\r\n\r\n<loader *ngIf=\"isLoading\"></loader>";

/***/ }),

/***/ 2292:
/***/ (function(module, exports) {

module.exports = "<stmt-search [menuData]=\"statementSetupMenuData\" (ondblClick)=\"onStmtFlyoffSelect($event)\" [selectedMenuValue]=\"selectedMenuValue\" [isOpenedSearch]=\"isOpenedSearch\" (getNaturalSourceHeight)=\"getNaturalSourceHeight($event)\" [(selectedContractGroup)]=selectedContractGroup [isSearchRequired]=\"isSearchRequired\"></stmt-search>\r\n<div class=\"split-widget\" [style.height.px]=\"splitHeight\">\r\n    <split direction=\"horizontal\" [gutterSize]=\"spliterSepratorSize\" (dragEnd)=\"onDrag($event)\">\r\n        <split-area [size]=\"panSize\" #spliAreaHeight>\r\n            <div class=\"kendo-panel kendo-panel-default\" [class.disable-uppanel]=\"togglePanel.showPanelUpdate\">\r\n                <div class=\"kendo-panel-heading\">\r\n                    <b> Tree View Statement Grouping </b>\r\n                    <buttonpanel (onClickAdd)=\"onClickAdd()\" (onClickUpdate)=\"onClickUpdate()\" (onClickDelete)=\"onClickDelete()\"\r\n                                 [PanelAccess]=\"buttonPanelAccess\"></buttonpanel>\r\n                </div>\r\n                <div class=\"kendo-panel-body\">\r\n                    <section class=\"top-result-ctrl\" #topResultCtrl>\r\n                        <div class=\"inline-control form-group\">\r\n                            <div class=\"inline-group\" *ngIf=\"!isSearchRequired\"><button (click)=\"onClickBack()\" kendoButton>Back</button></div>\r\n                        </div>\r\n                    </section>\r\n                    <div class=\"clearfix\">\r\n                    </div>\r\n                    <div class=\"row\">\r\n                        <div class=\"col-xs-12\">\r\n                            <div [style.height.px]=\"treeViewHeight\" class=\"tree-vert-scroll\">\r\n                                <treeviewkendo *ngIf=\"treeEntity?.treeNodes\" [treeNodes]=\"treeEntity.treeNodes\" [config]=\"treeconfig\" [(expandedNodeKeys)]=\"treeEntity.expandedKeys\"\r\n                                               [(selectedNodeKeys)]=\"treeEntity.selectedKeys\" (onSelectNode)=\"onTreeNodeSelect($event)\"\r\n                                               [expandAllTreeNode]=\"treeEntity.expandAllNodes\" (onExpandAllNodeClick)=\"onTreeNodeExpand($event)\"\r\n                                               [checkableSetting]=\"checkableSetting\" [menuItems]=\"menuItems\" (onMenuItemclicked)=\"onMenuItemClicked($event)\"></treeviewkendo>\r\n                            </div>\r\n                        </div>\r\n                    </div>\r\n                </div>\r\n            </div>\r\n        </split-area>\r\n        <split-area [size]=\"100-panSize\" *ngIf=\"togglePanel.showPanelUpdate || togglePanel.showPanelDetail\">\r\n            <div class=\"kendo-panel  kendo-panel-default\">\r\n                <div class=\"kendo-panel-heading\">\r\n                    <b>{{headerSetupContract}}</b>\r\n                    <span data-tooltip-left=\"Return\" class=\"pull-right p-btn-return \" (click)=\"close();\">\r\n                        <i class=\"glyphicon glyphicon-share-alt\"> </i>\r\n                    </span>\r\n                    <span *ngIf=\"togglePanel.showPanelUpdate\" class=\" pull-right mode-label\"> <small> Mode : </small>  <span class=\"label label-info\">{{mode}}</span> &nbsp;</span>\r\n                </div>\r\n                <stmt [calledFrom]=\"'S'\" [mode]=mode *ngIf=\"selectedNode.nodeType == 'STMT' || selectedNode.nodeType == 'STMTDET'\" (onclickCancel)=\"close()\" (onSaveSuccess)=\"onclickSaveSuccess($event)\" (onDeleteSuccess)=\"onclickSaveSuccess($event)\" [kpScrollHeight]=\"kpScrollHeightSet\"></stmt>\r\n                <contract-product [calledFrom]=\"'S'\" [stmtId]=\"selectedNode.rootId\" [mode]=\"mode\" *ngIf=\"selectedNode.nodeType == 'PROD'\" (onclickCancel)=\"close()\" (onSaveSuccess)=\"onclickSaveSuccess($event)\" (onDeleteSuccess)=\"onclickSaveSuccess($event)\" [kpScrollHeight]=\"kpScrollHeightSet\"></contract-product>\r\n                <stmt-document [mode]=\"mode\" *ngIf=\"selectedNode.nodeType == 'SDOC'\" (onclickCancel)=\"close()\" (onSaveSuccess)=\"onclickSaveSuccess($event)\" (onDeleteSuccess)=\"onclickSaveSuccess($event)\" [templateType]=\"'kendoPanel'\" [kpScrollHeight]=\"kpScrollHeightSet\"></stmt-document>\r\n                <selectionrange [mode]=mode *ngIf=\"selectedNode.nodeType == 'SELE'\" (onclickCancel)=\"close()\" (onSaveSuccess)=\"onclickSaveSuccess($event)\" (onDeleteSuccess)=\"onclickSaveSuccess($event)\" [kpScrollHeight]=\"kpScrollHeightSet\"></selectionrange>\r\n                <includeexclude [calledFrom]=\"'S'\" [mode]=mode *ngIf=\"selectedNode.nodeType == 'EXC'\" (onclickCancel)=\"close()\" (onSaveSuccess)=\"onclickSaveSuccess($event)\" (onDeleteSuccess)=\"onclickSaveSuccess($event)\" [kpScrollHeight]=\"kpScrollHeightSet\"></includeexclude>\r\n            </div>\r\n        </split-area>\r\n    </split>\r\n</div>\r\n\r\n<kendo-dialog title={{dialogTitle}} *ngIf=\"isOpenedStmtCopyDlg\" (close)=\"closeDlg()\" class=\"cust-kendo-dialog edit-dialog lg-dialog\" [ngDraggable]=\"draggable\" [handle]=\"myHandle\">\r\n    <div class=\"dlg-draggable \" #myHandle>\r\n    </div>\r\n    <setupcontractstmtcopy (onclickCancel)=\"closeDlg()\" (onSaveSuccess)=\"onclickSaveSuccess($event)\" [screenSource]=\"'Statement'\"></setupcontractstmtcopy>\r\n</kendo-dialog>\r\n<kendo-dialog title={{dialogTitle}} *ngIf=\"isOpenedCopyContractDlg\" (close)=\"closeDlg()\" class=\"cust-kendo-dialog edit-dialog lg-dialog\" [ngDraggable]=\"draggable\" [handle]=\"myHandle\">\r\n    <div class=\"dlg-draggable \" #myHandle>\r\n    </div>\r\n    <setupcontractcopycontract (onclickCancel)=\"closeDlg($event)\" (onSaveSuccess)=\"onclickSaveSuccess($event)\"></setupcontractcopycontract>\r\n</kendo-dialog>\r\n<kendo-dialog title={{dialogTitle}} *ngIf=\"isOpenedOverrideRouteDlg\" (close)=\"closeDlg()\" class=\"cust-kendo-dialog edit-dialog\" [ngDraggable]=\"draggable\" [handle]=\"myHandle\">\r\n    <div class=\"dlg-draggable \" #myHandle>\r\n    </div>\r\n    <setupcontract-overrideroute (onclickCancel)=\"closeDlg()\" (onSaveSuccess)=\"onclickSaveSuccess($event)\"></setupcontract-overrideroute>\r\n</kendo-dialog>\r\n<kendo-dialog title=\"Update Item\" *ngIf=\"isOpenedCopyIncExcDlg\" (close)=\"closeDlg()\" class=\"cust-kendo-dialog edit-dialog lg-dialog\" [ngDraggable]=\"draggable\" [handle]=\"myHandle\">\r\n    <div class=\"dlg-draggable \" #myHandle>\r\n    </div>\r\n    <setupstmtItemHier-copyitemcopyattributes [mode]=\"'CopyItem'\" [calledFrom]=\"'stmt_hier'\" [itemCode]=\"''\" [itemCopyIndictor]=\"'Yes'\" [stmtId]=\"searchModel.rootId\" (onclickCancel)=\"closeDlg()\" (onSaveSuccess)=\"onclickSaveSuccess($event)\"></setupstmtItemHier-copyitemcopyattributes>\r\n</kendo-dialog>\r\n<loader *ngIf=\"isLoading\"></loader>\r\n";

/***/ })

});
//# sourceMappingURL=23-chunk.905214d03a337063481b.js.map