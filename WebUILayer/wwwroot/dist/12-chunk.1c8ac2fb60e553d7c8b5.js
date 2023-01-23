webpackJsonp([12],{

/***/ 1711:
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "a", function() { return ContractHierResComponent; });
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_0__angular_component__ = __webpack_require__(49);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_1__kendo_component__ = __webpack_require__(66);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_2__providers_providers_component__ = __webpack_require__(7);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_3_ng2_toastr_ng2_toastr__ = __webpack_require__(11);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_3_ng2_toastr_ng2_toastr___default = __webpack_require__.n(__WEBPACK_IMPORTED_MODULE_3_ng2_toastr_ng2_toastr__);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_4__common_basetree_component__ = __webpack_require__(819);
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





var ContractHierResComponent = (function (_super) {
    __extends(ContractHierResComponent, _super);
    function ContractHierResComponent(_router, aservice, _message, toastr, vcr, toastrOptions, service) {
        var _this = _super.call(this, _router, aservice, _message, toastr, vcr, toastrOptions, service) || this;
        _this._router = _router;
        _this.aservice = aservice;
        _this._message = _message;
        _this.toastr = toastr;
        _this.vcr = vcr;
        _this.toastrOptions = toastrOptions;
        _this.service = service;
        _this.checkableSetting = {
            checkChildren: false,
            enabled: false,
            checkParents: false
        };
        _this.mode = "";
        _this.onNodeSelect = new __WEBPACK_IMPORTED_MODULE_0__angular_component__["h" /* EventEmitter */]();
        _this.isLoading = true;
        _this.searchModel = {};
        _this.treeEntity = new TreeEntity();
        _this.entity = new Entity();
        _this.controllerName = "RulesGuildObligationContractHier";
        _this.treeconfig.screenName = "Contract Hierarchy";
        _this.localStorageSelectedNodeName = "selectedGuild";
        return _this;
    }
    ContractHierResComponent.prototype.ngOnInit = function () {
        this.getContractHierarchyTree(null);
    };
    ContractHierResComponent.prototype.getContractHierarchyTree = function (newNode) {
        this.newlyNodeAdded = newNode;
        this.searchModel = localStorage.getItem(this.localStorageSelectedNodeName) ? JSON.parse(localStorage.getItem(this.localStorageSelectedNodeName)) : {};
        this.GetTreeData({});
    };
    ContractHierResComponent.prototype.postGetTreeData = function () {
        if (!this.searchModel.myIndex && this.treeEntity.treeNodes.length > 0)
            this.treeEntity.expandedKeys = [0];
        if (this.newlyNodeAdded) {
            var keyValue = void 0, keyName = void 0;
            if (this.newlyNodeAdded.nodeType == 'CONT' || this.newlyNodeAdded.nodeType == 'CON') {
                if (this.newlyNodeAdded.mode == 'Add') {
                    keyValue = this.newlyNodeAdded.primaryKey;
                    keyName = "nodeId1";
                }
                if (this.newlyNodeAdded.mode == 'Delete') {
                    keyValue = this.searchModel.guildStkRoleId;
                    keyName = "guildStkRoleId";
                }
            }
            if (this.newlyNodeAdded.nodeType == 'CONTGLD' || this.newlyNodeAdded.nodeType == 'CONTNM' || this.newlyNodeAdded.nodeType == 'CONTVER') {
                if (this.newlyNodeAdded.mode == 'Add') {
                    keyValue = this.newlyNodeAdded.primaryKey;
                    keyName = "contractVersionId";
                }
                if (this.newlyNodeAdded.mode == 'Delete') {
                    keyValue = this.searchModel.nodeId1;
                    keyName = "nodeId1";
                }
            }
            if (this.newlyNodeAdded.mode == 'Add' || this.newlyNodeAdded.mode == 'Delete') {
                var node = this.getNodesBySearchCriteria({ childNodes: this.treeEntity.treeNodes }, keyValue, keyName);
                this.treeEntity.selectedKeys = [node.myIndex];
                this.onTreeNodeSelect({ dataItem: node });
            }
        }
    };
    ContractHierResComponent.prototype.onTreeNodeSelect = function (e) {
        this.onNodeSelect.emit(e);
    };
    ContractHierResComponent.prototype.updateGuildLocalStorage = function (e) {
        localStorage.setItem(this.localStorageSelectedNodeName, JSON.stringify({
            "contractVersionId": e.dataItem.contractVersionId, "guildStkRoleId": e.dataItem.guildStkRoleId, "myIndex": e.dataItem.myIndex, "flag": e.dataItem.flag,
            "nodeDescription": e.dataItem.nodeDescription, "nodeId": e.dataItem.nodeId, "nodeId1": e.dataItem.nodeId1,
            "nodeLevelNumber": e.dataItem.nodeLevelNumber, "nodeLevelNumber2": e.dataItem.nodeLevelNumber2, "nodeLevelNumber3": e.dataItem.nodeLevelNumber3,
            "nodeParentId": e.dataItem.nodeParentId, "nodeParentId1": e.dataItem.nodeParentId1, "nodeType": e.dataItem.nodeType, "versionNameId": e.dataItem.versionNameId
        }));
    };
    ContractHierResComponent.prototype.expandContractTreeNode = function (e) {
        this.expandNodeAndChild(e);
    };
    return ContractHierResComponent;
}(__WEBPACK_IMPORTED_MODULE_4__common_basetree_component__["a" /* BaseTreeComponent */]));
__decorate([
    __webpack_require__.i(__WEBPACK_IMPORTED_MODULE_0__angular_component__["i" /* Input */])('mode'),
    __metadata("design:type", String)
], ContractHierResComponent.prototype, "mode", void 0);
__decorate([
    __webpack_require__.i(__WEBPACK_IMPORTED_MODULE_0__angular_component__["i" /* Input */])('treeViewHeight'),
    __metadata("design:type", Object)
], ContractHierResComponent.prototype, "treeViewHeight", void 0);
__decorate([
    __webpack_require__.i(__WEBPACK_IMPORTED_MODULE_0__angular_component__["j" /* Output */])('onNodeSelect'),
    __metadata("design:type", Object)
], ContractHierResComponent.prototype, "onNodeSelect", void 0);
ContractHierResComponent = __decorate([
    __webpack_require__.i(__WEBPACK_IMPORTED_MODULE_0__angular_component__["k" /* Component */])({
        selector: 'contract-hier',
        template: __webpack_require__(1719),
        encapsulation: __WEBPACK_IMPORTED_MODULE_0__angular_component__["p" /* ViewEncapsulation */].None
    }),
    __metadata("design:paramtypes", [typeof (_a = typeof __WEBPACK_IMPORTED_MODULE_0__angular_component__["l" /* Router */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_0__angular_component__["l" /* Router */]) === "function" && _a || Object, typeof (_b = typeof __WEBPACK_IMPORTED_MODULE_2__providers_providers_component__["a" /* AuthenticationService */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_2__providers_providers_component__["a" /* AuthenticationService */]) === "function" && _b || Object, typeof (_c = typeof __WEBPACK_IMPORTED_MODULE_1__kendo_component__["j" /* DialogService */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_1__kendo_component__["j" /* DialogService */]) === "function" && _c || Object, typeof (_d = typeof __WEBPACK_IMPORTED_MODULE_3_ng2_toastr_ng2_toastr__["ToastsManager"] !== "undefined" && __WEBPACK_IMPORTED_MODULE_3_ng2_toastr_ng2_toastr__["ToastsManager"]) === "function" && _d || Object, typeof (_e = typeof __WEBPACK_IMPORTED_MODULE_0__angular_component__["m" /* ViewContainerRef */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_0__angular_component__["m" /* ViewContainerRef */]) === "function" && _e || Object, typeof (_f = typeof __WEBPACK_IMPORTED_MODULE_3_ng2_toastr_ng2_toastr__["ToastOptions"] !== "undefined" && __WEBPACK_IMPORTED_MODULE_3_ng2_toastr_ng2_toastr__["ToastOptions"]) === "function" && _f || Object, typeof (_g = typeof __WEBPACK_IMPORTED_MODULE_2__providers_providers_component__["b" /* ParisDBService */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_2__providers_providers_component__["b" /* ParisDBService */]) === "function" && _g || Object])
], ContractHierResComponent);

var TreeEntity = (function () {
    function TreeEntity() {
        this.expandAllNodes = false;
        this.expandedKeys = [];
        this.selectedKeys = [];
        this.selection = { mode: 'multiple' };
    }
    return TreeEntity;
}());
var Entity = (function () {
    function Entity() {
    }
    return Entity;
}());
var _a, _b, _c, _d, _e, _f, _g;


/***/ }),

/***/ 1712:
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "a", function() { return ProductSearchResComponent; });
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_0__angular_component__ = __webpack_require__(49);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_1__progress_kendo_angular_dialog__ = __webpack_require__(21);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_2__config_global_settings__ = __webpack_require__(25);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_3__common_constants__ = __webpack_require__(13);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_4__common_message_component__ = __webpack_require__(254);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_5__providers_providers_component__ = __webpack_require__(7);
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};






var ProductSearchResComponent = (function () {
    function ProductSearchResComponent(_router, zone, dialogService, globalSettings, service, globalProdSearch) {
        this._router = _router;
        this.zone = zone;
        this.dialogService = dialogService;
        this.globalSettings = globalSettings;
        this.service = service;
        this.globalProdSearch = globalProdSearch;
        this._isOpenedSearch = false;
        this.isSearchRequired = true;
        this.ondblClick = new __WEBPACK_IMPORTED_MODULE_0__angular_component__["h" /* EventEmitter */]();
        this.isLoading = false;
        this.subscriptions = [];
    }
    ;
    Object.defineProperty(ProductSearchResComponent.prototype, "isOpenedSearch", {
        get: function () {
            return this._isOpenedSearch;
        },
        set: function (value) {
            this._isOpenedSearch = value;
            if (value == true)
                this.openFlyoffSearch();
            else
                this.subscriptions.forEach(function (subscription) { return subscription.unsubscribe(); });
        },
        enumerable: true,
        configurable: true
    });
    ProductSearchResComponent.prototype.ngOnInit = function () {
        this.updateSelectedProduct();
    };
    ProductSearchResComponent.prototype.openFlyoffSearch = function () {
        var _this = this;
        this.subscriptions = [];
        this.subscriptions.push(this.globalProdSearch.singleClickRowSelected.subscribe(function (row) {
            _this.tempFlyoffSelectedRowData = row;
            _this.onclickOk();
        }));
        this.subscriptions.push(this.globalProdSearch.doubleClickRowSelected.subscribe(function (row) {
            _this.ondblClickflyoff(row);
        }));
        this.subscriptions.push(this.globalProdSearch.closeSearch.subscribe(function (row) {
            _this.subscriptions.forEach(function (subscription) { return subscription.unsubscribe(); });
        }));
        this.globalProdSearch.openGlobalProdSearch(true);
        this.tempFlyoffSelectedRowData = null;
    };
    ProductSearchResComponent.prototype.ondblClickflyoff = function (e) {
        this.entity = e.dataItem;
        this.getProductSearchType();
    };
    ProductSearchResComponent.prototype.onClickflyoff = function (e) {
        this.tempFlyoffSelectedRowData = e.dataItem;
    };
    ProductSearchResComponent.prototype.onclickOk = function () {
        if (this.tempFlyoffSelectedRowData) {
            this.entity = this.tempFlyoffSelectedRowData;
            this.getProductSearchType();
        }
        else
            this.showMessage(__WEBPACK_IMPORTED_MODULE_3__common_constants__["a" /* UserMessages */].okselectRecord);
    };
    ProductSearchResComponent.prototype.closeSearch = function () {
        this.isOpenedSearch = false;
    };
    ProductSearchResComponent.prototype.getProductSearchType = function () {
        var _this = this;
        this.isLoading = true;
        this.service.SearchDataForDetail({ productId: this.entity.productId, actionType: "ProductType" }, "SetupTalent").subscribe(function (result) {
            if (result.json().message.status) {
                var productTypeEntity = result.json().entity.setupTalentProductTypeEntity;
                if (productTypeEntity.productType == "SERIES" || productTypeEntity.productType == "SEASON" || productTypeEntity.productType == "EPISODE")
                    _this.entity.productSearchType = 1;
                else
                    _this.entity.productSearchType = 2;
                _this.setEventActionParam();
            }
            else
                _this.showMessage(result.json().message.lastUserMessage, __WEBPACK_IMPORTED_MODULE_3__common_constants__["a" /* UserMessages */].showMessageTitle, result.json().message.userMessages);
            _this.isLoading = false;
        }, function (error) { this.isLoading = false; });
    };
    ProductSearchResComponent.prototype.setEventActionParam = function () {
        this.isOpenedSearch = false;
        localStorage.setItem("selectedProduct", JSON.stringify({
            "productId": this.entity.productId, "productTitle": this.entity.productTitle, "mpmNumber": this.entity.mpmNumber, "type": this.entity.type,
            "productType": this.entity.productType, "seriesTitle": this.entity.seriesTitle, "seasonTitle": this.entity.seasonTitle, "productSearchType": this.entity.productSearchType,
            "tvIndicator": this.entity.tvIndicator, "principalPhotography": this.entity.formatedPhotoBeginDate, "madeForDescription": this.entity.madeForDescription, "episodeTitle": this.entity.episodeTitle
        }));
        this.selectedProduct = this.entity;
        this.ondblClick.emit(this.entity);
        this.subscriptions.forEach(function (subscription) { return subscription.unsubscribe(); });
        this.globalProdSearch.openGlobalProdSearch(false);
    };
    ProductSearchResComponent.prototype.showMessage = function (content, title, userMessages) {
        if (title === void 0) { title = __WEBPACK_IMPORTED_MODULE_3__common_constants__["a" /* UserMessages */].showMessageTitle; }
        if (userMessages === void 0) { userMessages = null; }
        var dialog = this.dialogService.open({
            content: __WEBPACK_IMPORTED_MODULE_4__common_message_component__["a" /* MessageComponent */],
            actions: [
                { text: "Ok", primary: true }
            ],
            minWidth: 320
        });
        var messageInfo = dialog.content.instance;
        messageInfo.message = content;
        messageInfo.userMessages = userMessages ? userMessages.slice(0, userMessages.length - 1) : null;
        return dialog.result;
    };
    ProductSearchResComponent.prototype.updateSelectedProduct = function () {
        this.selectedProduct = localStorage.getItem("selectedProduct") ? JSON.parse(localStorage.getItem("selectedProduct")) : null;
    };
    return ProductSearchResComponent;
}());
__decorate([
    __webpack_require__.i(__WEBPACK_IMPORTED_MODULE_0__angular_component__["i" /* Input */])(),
    __metadata("design:type", Boolean),
    __metadata("design:paramtypes", [Boolean])
], ProductSearchResComponent.prototype, "isOpenedSearch", null);
__decorate([
    __webpack_require__.i(__WEBPACK_IMPORTED_MODULE_0__angular_component__["i" /* Input */])('isSearchRequired'),
    __metadata("design:type", Boolean)
], ProductSearchResComponent.prototype, "isSearchRequired", void 0);
__decorate([
    __webpack_require__.i(__WEBPACK_IMPORTED_MODULE_0__angular_component__["i" /* Input */])('selectedProduct'),
    __metadata("design:type", Object)
], ProductSearchResComponent.prototype, "selectedProduct", void 0);
__decorate([
    __webpack_require__.i(__WEBPACK_IMPORTED_MODULE_0__angular_component__["i" /* Input */])('isDisabled'),
    __metadata("design:type", Object)
], ProductSearchResComponent.prototype, "isDisabled", void 0);
__decorate([
    __webpack_require__.i(__WEBPACK_IMPORTED_MODULE_0__angular_component__["j" /* Output */])('ondblClick'),
    __metadata("design:type", Object)
], ProductSearchResComponent.prototype, "ondblClick", void 0);
ProductSearchResComponent = __decorate([
    __webpack_require__.i(__WEBPACK_IMPORTED_MODULE_0__angular_component__["k" /* Component */])({
        selector: 'product-search',
        template: __webpack_require__(1720),
        encapsulation: __WEBPACK_IMPORTED_MODULE_0__angular_component__["p" /* ViewEncapsulation */].None
    }),
    __metadata("design:paramtypes", [typeof (_a = typeof __WEBPACK_IMPORTED_MODULE_0__angular_component__["l" /* Router */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_0__angular_component__["l" /* Router */]) === "function" && _a || Object, typeof (_b = typeof __WEBPACK_IMPORTED_MODULE_0__angular_component__["o" /* NgZone */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_0__angular_component__["o" /* NgZone */]) === "function" && _b || Object, typeof (_c = typeof __WEBPACK_IMPORTED_MODULE_1__progress_kendo_angular_dialog__["d" /* DialogService */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_1__progress_kendo_angular_dialog__["d" /* DialogService */]) === "function" && _c || Object, typeof (_d = typeof __WEBPACK_IMPORTED_MODULE_2__config_global_settings__["a" /* GlobalSettings */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_2__config_global_settings__["a" /* GlobalSettings */]) === "function" && _d || Object, typeof (_e = typeof __WEBPACK_IMPORTED_MODULE_5__providers_providers_component__["b" /* ParisDBService */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_5__providers_providers_component__["b" /* ParisDBService */]) === "function" && _e || Object, typeof (_f = typeof __WEBPACK_IMPORTED_MODULE_5__providers_providers_component__["d" /* GlobalProdSearch */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_5__providers_providers_component__["d" /* GlobalProdSearch */]) === "function" && _f || Object])
], ProductSearchResComponent);

var _a, _b, _c, _d, _e, _f;


/***/ }),

/***/ 1713:
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "a", function() { return ItemHierResCommonComponent; });
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_0__angular_component__ = __webpack_require__(49);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_1__kendo_component__ = __webpack_require__(66);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_2__providers_providers_component__ = __webpack_require__(7);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_3__config_global_settings__ = __webpack_require__(25);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_4_ng2_toastr_ng2_toastr__ = __webpack_require__(11);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_4_ng2_toastr_ng2_toastr___default = __webpack_require__.n(__WEBPACK_IMPORTED_MODULE_4_ng2_toastr_ng2_toastr__);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_5__common_constants__ = __webpack_require__(13);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_6_rxjs_observable_forkJoin__ = __webpack_require__(118);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_6_rxjs_observable_forkJoin___default = __webpack_require__.n(__WEBPACK_IMPORTED_MODULE_6_rxjs_observable_forkJoin__);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_7__common_basetree_component__ = __webpack_require__(819);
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








var ItemHierResCommonComponent = (function (_super) {
    __extends(ItemHierResCommonComponent, _super);
    function ItemHierResCommonComponent(_router, aservice, _message, toastr, vcr, toastrOptions, globalSettings, service, zone) {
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
        _this.lowestLevelIndicator = "N";
        _this.mySelection = [];
        _this.openCopyProduct = false;
        _this.headerForMode = '';
        _this.scrollObj = {
            scrollToNode: null,
            scrollPos: 0,
            treePos: null,
            treeDataIndex: null
        };
        _this.checkableSetting = {
            checkChildren: false,
            enabled: false,
            checkParents: false
        };
        _this.GridModel = [{ field: 'productTitle', title: 'Season', width: 80, filterable: true },
            { field: 'productTitle1', title: 'Episode', width: 80, filterable: true }];
        _this.isLoading = true;
        _this.treeEntity = new TreeEntity();
        _this.localStorageSelectedNodeName = "selectedItemHierarchyNode";
        _this.selectedNode = new __WEBPACK_IMPORTED_MODULE_7__common_basetree_component__["b" /* SelectedNode */]();
        _this.treeconfig.screenName = "Rules Filter List";
        return _this;
    }
    ItemHierResCommonComponent.prototype.ngOnInit = function () {
        this.setWindowAccessId(this.globalSettings);
        this.windowCurrentHeight = window.innerHeight;
        this.config.selectable.mode = 'multiple';
        this.fillData();
    };
    ItemHierResCommonComponent.prototype.fillData = function () {
        var _this = this;
        this.getItemHierarcyNodeData();
        __webpack_require__.i(__WEBPACK_IMPORTED_MODULE_6_rxjs_observable_forkJoin__["forkJoin"])([this.service.GetData({ winTagId: this.buttonPanelAccess.windowTag }, "SharedServices", "CheckScreenAccess"),
            this.service.GetData({ productId: this.productId }, "SharedServices", "GetProductLowestLevelDetail")]).subscribe(function (results) {
            _this.checkAccess = results[0].json().message.status ? results[0].json().message.outParam[0].paramValue : 'N';
            _this.lowestLevelIndicator = results[1].json().entity.lowestLevelIndicator;
        }, function (errData) { _this.isLoading = false; });
    };
    ItemHierResCommonComponent.prototype.ngDoCheck = function () {
        var _this = this;
        this.zone.runOutsideAngular(function () {
            _this.treeViewHeight = _this.setTreeViewHeight(90);
            _this.SetSpliterHeight(window.innerHeight);
            _this.adjstVAEPanelHeighIntHorzMode(window.innerHeight - 40);
            _this.kpScrollHeightSet = _this.kpScrollHeight;
        });
    };
    ItemHierResCommonComponent.prototype.ngOnDestroy = function () {
        this.selectedMenuItem.menuItem.displayName = "";
    };
    ItemHierResCommonComponent.prototype.onTreeNodeSelect = function (e) {
        localStorage.setItem(this.localStorageSelectedNodeName, JSON.stringify({
            "nodeId": e.dataItem.nodeId,
            "nodeId1": e.dataItem.nodeId1,
            "nodeParentId": e.dataItem.nodeParentId, "nodeParentId1": e.dataItem.nodeParentId1,
            "nodeType": e.dataItem.nodeType, "nodeDescription": e.dataItem.nodeDescription, "contractNumber": e.dataItem.nodeId,
            "rootId": e.dataItem.nodeParentId1, "myIndex": e.dataItem.myIndex, "nodeParentDescription": e.dataItem.extraInfo
        }));
        this.selectedNode = JSON.parse(localStorage.getItem(this.localStorageSelectedNodeName));
        this.handelButtonAccess();
        if (e.selectedNodeElem) {
            this.scrollObj.scrollToNode = e.selectedNodeElem;
            this.scrollObj.treePos = this.scrollObj.scrollToNode.closest(".tree-vert-scroll");
            this.scrollObj.scrollPos = this.scrollObj.scrollToNode.closest(".tree-vert-scroll").scrollTop;
            this.scrollObj.treeDataIndex = e.index;
        }
    };
    ItemHierResCommonComponent.prototype.handelButtonAccess = function () {
        this.setButtonPanelAccess(true, true, true);
        var allowAdd = false;
        var allowEdit = false;
        var allowDelete = false;
        var productId = this.productId ? this.productId : "";
        if (this.lowestLevelIndicator == 'Y') {
            switch (this.selectedNode.nodeType) {
                case 'ITM':
                case 'ITMSUB':
                case 'TITMSUB':
                    this.headerForMode = 'Item Detail';
                    allowAdd = true;
                    if (this.selectedNode.nodeType == 'ITMSUB' || this.selectedNode.nodeType == 'TITMSUB')
                        allowEdit = true;
                    if (this.selectedNode.nodeType == 'ITMSUB')
                        allowDelete = true;
                    this.setButtonPanelAccess(!allowAdd, !allowEdit, !allowDelete);
                    break;
                case 'IADJ':
                case 'IADJSUB':
                case 'DADJSUB':
                    this.headerForMode = 'Adjustment Detail';
                    this.setButtonPanelAccess(false, true, true);
                    break;
            }
            if (productId == "") {
                switch (this.selectedNode.nodeType) {
                    case 'ITMDEF':
                    case 'TITMDEF':
                    case 'ITMDEFSUB':
                    case 'TITMDEFSUB':
                        this.headerForMode = 'Definition Item Maintenace';
                        if (this.selectedNode.nodeType != "ITMDEFSUB")
                            allowAdd = true;
                        if (this.selectedNode.nodeType == "ITMDEFSUB" || this.selectedNode.nodeType == "TITMDEFSUB") {
                            allowAdd = false;
                            allowEdit = allowDelete = true;
                        }
                        this.setButtonPanelAccess(!allowAdd, !allowEdit, !allowDelete);
                        break;
                }
            }
            else {
                switch (this.selectedNode.nodeType) {
                    case 'ITMDEF':
                    case 'ITMDEFSUB':
                        this.headerForMode = 'Definition Item Maintenace';
                        if (this.selectedNode.nodeType != "ITMDEFSUB")
                            allowAdd = true;
                        else if (this.selectedNode.nodeType == "ITMDEFSUB") {
                            allowAdd = false;
                            allowEdit = allowDelete = true;
                        }
                        this.setButtonPanelAccess(!allowAdd, !allowEdit, !allowDelete);
                        break;
                }
            }
            if (productId == "") {
                switch (this.selectedNode.nodeType) {
                    case 'TINCEXC':
                    case 'TITMINCEXC':
                    case 'TINCEXCSUB':
                    case 'INCEXC':
                    case 'ITMINCEXC':
                    case 'INCEXCSUB':
                        this.headerForMode = 'Product Include/Exclude Detail';
                        allowAdd = true;
                        if (this.selectedNode.nodeType == 'INCEXCSUB' || this.selectedNode.nodeType == 'TINCEXCSUB') {
                            allowAdd = false;
                            allowEdit = allowDelete = true;
                        }
                        this.setButtonPanelAccess(!allowAdd, !allowEdit, !allowDelete);
                        break;
                }
            }
            else {
                switch (this.selectedNode.nodeType) {
                    case 'INCEXC':
                    case 'ITMINCEXC':
                    case 'INCEXCSUB':
                        this.headerForMode = 'Product Include/Exclude Detail';
                        allowAdd = true;
                        if (this.selectedNode.nodeType == 'INCEXCSUB') {
                            allowAdd = false;
                            allowEdit = allowDelete = true;
                        }
                        this.setButtonPanelAccess(!allowAdd, !allowEdit, !allowDelete);
                        break;
                    case 'TITMINCEXC':
                        this.setButtonPanelAccess(false, true, true);
                        break;
                }
            }
        }
        else {
            switch (this.selectedNode.nodeType) {
                case 'IADJ':
                case 'IADJSUB':
                case 'DADJSUB':
                    this.headerForMode = 'Adjustment Detail';
                    this.setButtonPanelAccess(false, true, true);
                    break;
            }
        }
    };
    ItemHierResCommonComponent.prototype.ondblClickTreeNode = function (e) {
        this.onTreeNodeSelect(e);
        if (this.selectedNode.nodeId1 > 0 && (this.selectedNode.nodeType == 'IADJSUB' || this.selectedNode.nodeType == 'DADJSUB')) {
            this.mode = __WEBPACK_IMPORTED_MODULE_5__common_constants__["a" /* UserMessages */].PageModeView;
            this.setTogglePanel(true, true, true);
            this.ChangePanSizeToMin();
        }
    };
    ItemHierResCommonComponent.prototype.postBindTree = function () {
        var _this = this;
        if (this.treeEntity) {
            this.treeEntity.treeNodes.forEach(function (d) { _this.assignNodeColor(d); });
            if (this.searchModel.myIndex == 0) {
                var node = this.getNodesBySearchCriteria({ childNodes: this.treeEntity.treeNodes }, "Itm1", "nodeId");
                if (node) {
                    this.treeEntity.expandedKeys = node.nodeFullPath;
                    this.treeEntity.expandedKeys.push(node.myIndex);
                }
            }
            else if (this.newNodePrimaryKey) {
                var node = this.getNodesBySearchCriteria({ childNodes: this.treeEntity.treeNodes }, this.newNodePrimaryKey, this.newNodePrimaryKey.indexOf("D") == 0 ? 'nodeId' : 'nodeId1');
                if (node) {
                    this.treeEntity.expandedNotReqKeys = [];
                    if (node.childNodes && node.childNodes.length > 0)
                        node.childNodes.forEach(function (d) { _this.getChildNodeId(d); });
                    this.treeEntity.expandedKeys = this.treeEntity.expandedKeys.filter(function (x) { return !_this.treeEntity.expandedNotReqKeys.includes(x); });
                    this.treeEntity.expandedNotReqKeys = [];
                    this.onTreeNodeSelect({ dataItem: node });
                }
                this.newNodePrimaryKey = null;
            }
        }
        setTimeout(function () {
            if (_this.scrollObj.treePos) {
                _this.scrollObj.treePos.scrollTop = _this.scrollObj.scrollPos;
                if (_this.scrollObj.treePos.querySelector("[data-treeindex='" + _this.scrollObj.treeDataIndex + "']")) {
                    _this.scrollObj.treePos.querySelector("[data-treeindex='" + _this.scrollObj.treeDataIndex + "'].k-in").classList.add("k-state-focused");
                }
                else {
                    var tempIndex = _this.scrollObj.treeDataIndex;
                    var tempArr = tempIndex.split('_');
                    tempIndex = tempArr[0] + '_' + tempArr[1] + '_' + tempArr[2];
                    if (_this.scrollObj.treePos.querySelector("[data-treeindex='" + tempIndex + "']")) {
                        _this.scrollObj.treePos.querySelector("[data-treeindex='" + tempIndex + "'].k-in").classList.add("k-state-focused");
                    }
                }
            }
        }, 2000);
        this.handelButtonAccess();
    };
    ItemHierResCommonComponent.prototype.getChildNodeId = function (item) {
        var _this = this;
        this.treeEntity.expandedNotReqKeys.push(item.myIndex);
        if (item.childNodes && item.childNodes.length > 0)
            item.childNodes.forEach(function (d) { _this.getChildNodeId(d); });
        return;
    };
    ItemHierResCommonComponent.prototype.assignNodeColor = function (item) {
        var _this = this;
        if (item.nodeType == "TGITMSUB" || item.nodeType == "TITMSUB" && this.productId != "")
            item.nodeForeColor = 'rgb(58,124,175)';
        else if (item.nodeType == "IADJSUB" || item.nodeType == "DADJSUB" || item.nodeType == "INCEXCSUB") {
            var oneLUpParent = this.getNodesBySearchCriteria(this.treeEntity.treeNodes[0], item.nodeFullPath[item.nodeFullPath.length - 2]);
            if (oneLUpParent && oneLUpParent.nodeForeColor == 'rgb(58,124,175)')
                oneLUpParent.nodeForeColor = 'rgb(255, 0, 0)';
        }
        if (item.childNodes && item.childNodes.length > 0)
            item.childNodes.forEach(function (d) { _this.assignNodeColor(d); });
    };
    ItemHierResCommonComponent.prototype.getItemHierarcyNodeData = function () {
        var _this = this;
        this.isLoading = true;
        this.service.SearchTreeData({ "productId": this.productId }, "SetupProductDetailItemHierarchyTree").subscribe(function (results) {
            if (!_this.searchModel)
                _this.searchModel = { contractNumber: '', myIndex: 0 };
            if (_this.newNodePrimaryKey) {
                var node = _this.getNodesBySearchCriteria({ childNodes: results.json().entityList }, _this.newNodePrimaryKey, _this.newNodePrimaryKey.indexOf("D") == 0 ? 'nodeId' : 'nodeId1');
                if (node) {
                    if (node.nodeType.indexOf('INCEXC') > -1 || node.nodeType == 'ITM' || node.nodeType == 'ITMSUB' || node.nodeType == 'TITMSUB' || _this.newNodePrimaryKey.indexOf("D") == 0)
                        _this.searchModel = { contractNumber: _this.newNodePrimaryKey, myIndex: node.myIndex };
                }
            }
            _this.bindTree(results);
            _this.isLoading = false;
        }, function (errData) { _this.isLoading = false; });
    };
    ItemHierResCommonComponent.prototype.onClickProductVersion = function () {
        var _this = this;
        if (this.selectedNode.nodeType != "TITMSUB" && this.selectedNode.nodeType != "TITMDEF") {
            this.showMessage("Please select a template Item", "");
            return false;
        }
        this.isLoading = true;
        this.service.InsertUpdateData({ "NodeType": "ProductVersion", productId: this.productId, nodeParentDescription: JSON.parse(localStorage.getItem(this.localStorageSelectedNodeName)).nodeParentDescription }, this.controllerName).subscribe(function (result) {
            _this.message = result.json();
            if (_this.message.status) {
                _this.close();
                _this.getItemHierarcyNodeData();
                if (_this.message.userMessages.length == 1)
                    _this.showToastrMessage(_this.message.lastUserMessage, '', __WEBPACK_IMPORTED_MODULE_5__common_constants__["b" /* ToasterType */].Success);
            }
            else
                _this.showMessage(_this.message.lastUserMessage, __WEBPACK_IMPORTED_MODULE_5__common_constants__["a" /* UserMessages */].showMessageTitle, _this.message.userMessages);
            _this.isLoading = false;
        }, function (error) { this.isLoading = false; });
    };
    ItemHierResCommonComponent.prototype.onClickCopyProduct = function () {
        this.openCopyProduct = true;
        this.entity = new Entity();
        this.mySelection = [];
        this.getGridSelectedRecord({ "NodeType": "CopyProduct", nodeId1: this.productId });
    };
    ItemHierResCommonComponent.prototype.postSelectedRecord = function () {
        this.GridResult = this.entity.setupProductDetailItemHierCopyProductEntity;
        this.gridData = this.loadDataCustom(this.GridResult);
    };
    ItemHierResCommonComponent.prototype.onMultiselect = function (selectedItems) {
        this.mySelection = selectedItems;
    };
    ItemHierResCommonComponent.prototype.onClickOk = function () {
        var _this = this;
        if (this.mySelection.length == 0) {
            this.showMessage('Please check at least one episode to copy', __WEBPACK_IMPORTED_MODULE_5__common_constants__["a" /* UserMessages */].showMessageTitle);
            return false;
        }
        var rowData = "";
        this.mySelection.forEach(function (d) {
            rowData = rowData + d.productId + "|";
        });
        this.isLoading = true;
        this.service.InsertUpdateData({ nodeType: 'CopyProduct', nodeId1: this.productId, nodeParentDescription: rowData }, this.controllerName).subscribe(function (result) {
            _this.message = result.json();
            if (_this.message.status) {
                _this.openCopyProduct = false;
                _this.getItemHierarcyNodeData();
            }
            else
                _this.showMessage(_this.message.lastUserMessage, __WEBPACK_IMPORTED_MODULE_5__common_constants__["a" /* UserMessages */].showMessageTitle, _this.message.userMessages);
            _this.isLoading = false;
        }, function (error) { this.isLoading = false; this.disableSaveButton = false; });
    };
    ItemHierResCommonComponent.prototype.closeSearch = function () {
        this.openCopyProduct = false;
    };
    ItemHierResCommonComponent.prototype.onClickCancel = function () {
        this.openCopyProduct = false;
    };
    ItemHierResCommonComponent.prototype.onClickAdd = function () {
        this.mode = __WEBPACK_IMPORTED_MODULE_5__common_constants__["a" /* UserMessages */].PageModeAdd;
        this.onClickAddNode();
    };
    ItemHierResCommonComponent.prototype.onClickUpdate = function () {
        this.mode = __WEBPACK_IMPORTED_MODULE_5__common_constants__["a" /* UserMessages */].PageModeEdit;
        this.onClickUpdateNode();
    };
    ItemHierResCommonComponent.prototype.onClickDelete = function () {
        this.mode = __WEBPACK_IMPORTED_MODULE_5__common_constants__["a" /* UserMessages */].PageModeDelete;
        this.onClickDeleteNode();
    };
    ItemHierResCommonComponent.prototype.onclickSaveSuccess = function (message) {
        if (message.status) {
            this.showToastrMessage(message.lastUserMessage, '', __WEBPACK_IMPORTED_MODULE_5__common_constants__["b" /* ToasterType */].Success);
            if (this.mode == __WEBPACK_IMPORTED_MODULE_5__common_constants__["a" /* UserMessages */].PageModeAdd)
                if (message && message.primaryKey)
                    this.newNodePrimaryKey = message.primaryKey.toString();
                else
                    this.searchModel = { contractNumber: '', myIndex: 0 };
            this.close();
            this.getItemHierarcyNodeData();
        }
        else
            this.showMessage(message.lastUserMessage, __WEBPACK_IMPORTED_MODULE_5__common_constants__["a" /* UserMessages */].showMessageTitle, message.userMessages);
    };
    ItemHierResCommonComponent.prototype.postInsertUpdateNode = function () {
        this.getItemHierarcyNodeData();
    };
    ItemHierResCommonComponent.prototype.setNodeColor = function (e) {
        return e.nodeForeColor ? e.nodeForeColor : '';
    };
    ItemHierResCommonComponent.prototype.refreshTree = function () {
        this.treeEntity = new TreeEntity();
        this.selectedNode = new __WEBPACK_IMPORTED_MODULE_7__common_basetree_component__["b" /* SelectedNode */]();
        this.close();
        this.fillData();
    };
    return ItemHierResCommonComponent;
}(__WEBPACK_IMPORTED_MODULE_7__common_basetree_component__["a" /* BaseTreeComponent */]));
__decorate([
    __webpack_require__.i(__WEBPACK_IMPORTED_MODULE_0__angular_component__["i" /* Input */])('productId'),
    __metadata("design:type", Object)
], ItemHierResCommonComponent.prototype, "productId", void 0);
__decorate([
    __webpack_require__.i(__WEBPACK_IMPORTED_MODULE_0__angular_component__["i" /* Input */])('mpmNumber'),
    __metadata("design:type", Object)
], ItemHierResCommonComponent.prototype, "mpmNumber", void 0);
__decorate([
    __webpack_require__.i(__WEBPACK_IMPORTED_MODULE_0__angular_component__["i" /* Input */])('productTitle'),
    __metadata("design:type", Object)
], ItemHierResCommonComponent.prototype, "productTitle", void 0);
ItemHierResCommonComponent = __decorate([
    __webpack_require__.i(__WEBPACK_IMPORTED_MODULE_0__angular_component__["k" /* Component */])({
        selector: 'itemhierarchy-res-common',
        template: __webpack_require__(1725),
        host: { '(window:resize)': 'onWindowResize($event)' }
    }),
    __metadata("design:paramtypes", [typeof (_a = typeof __WEBPACK_IMPORTED_MODULE_0__angular_component__["l" /* Router */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_0__angular_component__["l" /* Router */]) === "function" && _a || Object, typeof (_b = typeof __WEBPACK_IMPORTED_MODULE_2__providers_providers_component__["a" /* AuthenticationService */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_2__providers_providers_component__["a" /* AuthenticationService */]) === "function" && _b || Object, typeof (_c = typeof __WEBPACK_IMPORTED_MODULE_1__kendo_component__["j" /* DialogService */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_1__kendo_component__["j" /* DialogService */]) === "function" && _c || Object, typeof (_d = typeof __WEBPACK_IMPORTED_MODULE_4_ng2_toastr_ng2_toastr__["ToastsManager"] !== "undefined" && __WEBPACK_IMPORTED_MODULE_4_ng2_toastr_ng2_toastr__["ToastsManager"]) === "function" && _d || Object, typeof (_e = typeof __WEBPACK_IMPORTED_MODULE_0__angular_component__["m" /* ViewContainerRef */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_0__angular_component__["m" /* ViewContainerRef */]) === "function" && _e || Object, typeof (_f = typeof __WEBPACK_IMPORTED_MODULE_4_ng2_toastr_ng2_toastr__["ToastOptions"] !== "undefined" && __WEBPACK_IMPORTED_MODULE_4_ng2_toastr_ng2_toastr__["ToastOptions"]) === "function" && _f || Object, typeof (_g = typeof __WEBPACK_IMPORTED_MODULE_3__config_global_settings__["a" /* GlobalSettings */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_3__config_global_settings__["a" /* GlobalSettings */]) === "function" && _g || Object, typeof (_h = typeof __WEBPACK_IMPORTED_MODULE_2__providers_providers_component__["b" /* ParisDBService */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_2__providers_providers_component__["b" /* ParisDBService */]) === "function" && _h || Object, typeof (_j = typeof __WEBPACK_IMPORTED_MODULE_0__angular_component__["o" /* NgZone */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_0__angular_component__["o" /* NgZone */]) === "function" && _j || Object])
], ItemHierResCommonComponent);

var Entity = (function () {
    function Entity() {
    }
    return Entity;
}());
var TreeEntity = (function () {
    function TreeEntity() {
        this.expandAllNodes = false;
        this.expandedKeys = [];
        this.selectedKeys = [];
        this.selection = { mode: 'multiple' };
        this.expandedNotReqKeys = [];
    }
    return TreeEntity;
}());
var _a, _b, _c, _d, _e, _f, _g, _h, _j;


/***/ }),

/***/ 1714:
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "a", function() { return ResidualsCommonModule; });
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_0__angular_component__ = __webpack_require__(49);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_1__common_pariscommon_Module__ = __webpack_require__(422);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_2__flyoffsearch_flyoffsearch_module__ = __webpack_require__(820);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_3__kendo_component__ = __webpack_require__(66);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_4__common_loader_module__ = __webpack_require__(253);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_5__productsearchres_productsearchres_component__ = __webpack_require__(1712);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_6__contracthierarchy_contracthierarchy_component__ = __webpack_require__(1711);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_7__setup_itemhierarchy_setupproductdetailitemhierarchy_component__ = __webpack_require__(1713);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_8__setup_itemhierarchy_includeexcluderes_component__ = __webpack_require__(1716);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_9__setup_itemhierarchy_itemhieradjustmentdetail_component__ = __webpack_require__(1717);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_10__setup_itemhierarchy_itemhieritemdetail_component__ = __webpack_require__(1718);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_11__setup_itemhierarchy_definition_component__ = __webpack_require__(1715);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_12__directives_parisdirective_module__ = __webpack_require__(423);
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};













var ResidualsCommonModule = (function () {
    function ResidualsCommonModule() {
    }
    return ResidualsCommonModule;
}());
ResidualsCommonModule = __decorate([
    __webpack_require__.i(__WEBPACK_IMPORTED_MODULE_0__angular_component__["a" /* NgModule */])({
        imports: [
            __WEBPACK_IMPORTED_MODULE_0__angular_component__["g" /* HttpModule */], __WEBPACK_IMPORTED_MODULE_0__angular_component__["b" /* FormsModule */], __WEBPACK_IMPORTED_MODULE_0__angular_component__["c" /* CommonModule */], __WEBPACK_IMPORTED_MODULE_0__angular_component__["d" /* AngularSplitModule */], __WEBPACK_IMPORTED_MODULE_0__angular_component__["e" /* AngularDraggableModule */], __WEBPACK_IMPORTED_MODULE_1__common_pariscommon_Module__["a" /* ParisCommonModule */], __WEBPACK_IMPORTED_MODULE_2__flyoffsearch_flyoffsearch_module__["a" /* FlyoffSearchModule */], __WEBPACK_IMPORTED_MODULE_3__kendo_component__["c" /* DialogModule */], __WEBPACK_IMPORTED_MODULE_3__kendo_component__["b" /* ButtonsModule */], __WEBPACK_IMPORTED_MODULE_4__common_loader_module__["a" /* LoaderModule */], __WEBPACK_IMPORTED_MODULE_3__kendo_component__["a" /* InputsModule */], __WEBPACK_IMPORTED_MODULE_12__directives_parisdirective_module__["a" /* ParisDirectiveModule */]
        ],
        declarations: [__WEBPACK_IMPORTED_MODULE_5__productsearchres_productsearchres_component__["a" /* ProductSearchResComponent */], __WEBPACK_IMPORTED_MODULE_6__contracthierarchy_contracthierarchy_component__["a" /* ContractHierResComponent */],
            __WEBPACK_IMPORTED_MODULE_7__setup_itemhierarchy_setupproductdetailitemhierarchy_component__["a" /* ItemHierResCommonComponent */], __WEBPACK_IMPORTED_MODULE_8__setup_itemhierarchy_includeexcluderes_component__["a" /* SetupProductDetailItemHierIncExcComponent */], __WEBPACK_IMPORTED_MODULE_9__setup_itemhierarchy_itemhieradjustmentdetail_component__["a" /* SetupProductDetailItemHierAdjustmentDetailComponent */], __WEBPACK_IMPORTED_MODULE_10__setup_itemhierarchy_itemhieritemdetail_component__["a" /* SetupProductDetailItemHierItemDetailComponent */], __WEBPACK_IMPORTED_MODULE_11__setup_itemhierarchy_definition_component__["a" /* SetupProductDetailItemHierDefinitionComponent */]],
        exports: [__WEBPACK_IMPORTED_MODULE_5__productsearchres_productsearchres_component__["a" /* ProductSearchResComponent */], __WEBPACK_IMPORTED_MODULE_6__contracthierarchy_contracthierarchy_component__["a" /* ContractHierResComponent */],
            __WEBPACK_IMPORTED_MODULE_7__setup_itemhierarchy_setupproductdetailitemhierarchy_component__["a" /* ItemHierResCommonComponent */], __WEBPACK_IMPORTED_MODULE_8__setup_itemhierarchy_includeexcluderes_component__["a" /* SetupProductDetailItemHierIncExcComponent */], __WEBPACK_IMPORTED_MODULE_9__setup_itemhierarchy_itemhieradjustmentdetail_component__["a" /* SetupProductDetailItemHierAdjustmentDetailComponent */], __WEBPACK_IMPORTED_MODULE_10__setup_itemhierarchy_itemhieritemdetail_component__["a" /* SetupProductDetailItemHierItemDetailComponent */], __WEBPACK_IMPORTED_MODULE_11__setup_itemhierarchy_definition_component__["a" /* SetupProductDetailItemHierDefinitionComponent */]]
    })
], ResidualsCommonModule);



/***/ }),

/***/ 1715:
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "a", function() { return SetupProductDetailItemHierDefinitionComponent; });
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







var SetupProductDetailItemHierDefinitionComponent = (function (_super) {
    __extends(SetupProductDetailItemHierDefinitionComponent, _super);
    function SetupProductDetailItemHierDefinitionComponent(_router, aservice, _message, toastr, vcr, toastrOptions, globalSettings, service) {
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
        _this.isOpenSearch = false;
        _this.mySelection = [];
        _this.checkableSetting = {
            checkChildren: false,
            checkParents: false,
            enabled: true,
            mode: 'multiple'
        };
        _this.GridModel = [{ field: 'itemCodeList', title: 'Item Code', width: 250, filterable: true },
            { field: 'itemDescription', title: 'Item Description', width: 250, filterable: true }];
        _this.isLoading = true;
        _this.entity = new Entity();
        _this.treeEntity = new TreeEntity();
        _this.controllerName = "SetupProductDetailItemHierarchy";
        _this.config.selectable.mode = 'multiple';
        _this.config.selectable.checkboxOnly = true;
        _this.treeconfig.checkByIdField = "nodeId1";
        _this.config.height = 200;
        return _this;
    }
    SetupProductDetailItemHierDefinitionComponent.prototype.ngOnInit = function () {
        this.setWindowAccessId(this.globalSettings);
        this.setEntity();
        if (this.mode != __WEBPACK_IMPORTED_MODULE_5__common_constants__["a" /* UserMessages */].PageModeAdd)
            this.getSelectedRecord();
        this.getGrid();
    };
    SetupProductDetailItemHierDefinitionComponent.prototype.getGrid = function () {
        var _this = this;
        this.service.SearchData({ productId: this.entity.productId, nodeParentDescription: this.entity.setupProductDetailItemHierDefinitionEntity.nodeParentDescription }, this.controllerName).subscribe(function (result) {
            if (result.json().message.status)
                _this.GridResult = result.json().entityList;
            else
                _this.showMessage(result.json().message.lastUserMessage, __WEBPACK_IMPORTED_MODULE_5__common_constants__["a" /* UserMessages */].showMessageTitle, result.json().message.userMessages);
            _this.loadData();
            _this.postLoadGridData();
            _this.isLoading = false;
        }, function (errData) { _this.disableSaveButton = true; _this.isLoading = false; });
    };
    SetupProductDetailItemHierDefinitionComponent.prototype.setEntity = function () {
        this.entity.nodeType = this.calledFrom;
        this.entity.nodeId1 = this.nodeId1;
        this.entity.productId = this.productId;
        var selectedItemHierarchyNode = JSON.parse(localStorage.getItem("selectedItemHierarchyNode"));
        if (selectedItemHierarchyNode)
            this.entity.setupProductDetailItemHierDefinitionEntity.nodeParentDescription = selectedItemHierarchyNode.nodeParentDescription;
        this.entity.flag = this.mode == __WEBPACK_IMPORTED_MODULE_5__common_constants__["a" /* UserMessages */].PageModeAdd ? this.ActionFlags.Add : this.ActionFlags.Update;
    };
    SetupProductDetailItemHierDefinitionComponent.prototype.getSelectedRecord = function () {
        var _this = this;
        this.isLoading = true;
        this.service.SearchDataForDetail({ nodeId1: this.entity.nodeId1, nodeType: this.entity.nodeType }, this.controllerName).subscribe(function (result) {
            if (result.json().message.status) {
                _this.entity.setupProductDetailItemHierDefinitionEntity = result.json().entity.setupProductDetailItemHierDefinitionEntity;
                _this.entity.setupProductDetailItemHierDefinitionEntity.distPercentage = _this.entity.setupProductDetailItemHierDefinitionEntity.distPercentage == null ? _this.entity.setupProductDetailItemHierDefinitionEntity.distPercentage : Math.round(_this.entity.setupProductDetailItemHierDefinitionEntity.distPercentage * 100);
                _this.entity.setupProductDetailItemHierDefinitionEntity.distPercentageFormatted = _this.entity.setupProductDetailItemHierDefinitionEntity.distPercentage + " % ";
                _this.setEntity();
            }
            else
                _this.showMessage(result.json().message.lastUserMessage, __WEBPACK_IMPORTED_MODULE_5__common_constants__["a" /* UserMessages */].showMessageTitle, result.json().message.userMessages);
            _this.isLoading = false;
        }, function (error) { this.isLoading = false; });
    };
    SetupProductDetailItemHierDefinitionComponent.prototype.postLoadGridData = function () {
        this.mySelection = [];
        this.mySelection = this.GridResult.filter(function (o) { return o.selection == 1; });
        this.onMultiselect(this.mySelection);
    };
    SetupProductDetailItemHierDefinitionComponent.prototype.onMultiselect = function (SelectItems) {
        this.mySelection = SelectItems;
        var multiProductValue = '';
        var multiProductData = [];
        if (SelectItems.length > 0) {
            SelectItems.forEach(function (d) {
                multiProductData.push({ productStr: d.productId });
                multiProductValue = multiProductValue + d.productItemId + "|";
            });
            multiProductValue == '' ? null : multiProductValue;
        }
        this.entity.setupProductDetailItemHierDefinitionEntity.definitionStr = multiProductValue;
    };
    SetupProductDetailItemHierDefinitionComponent.prototype.openFlyoffSearch = function () {
        this.isOpenSearch = true;
    };
    SetupProductDetailItemHierDefinitionComponent.prototype.closeSearch = function () {
        this.isOpenSearch = false;
        this.tempFlyOffData = null;
    };
    SetupProductDetailItemHierDefinitionComponent.prototype.onClickflyoff = function (e) {
        this.tempFlyOffData = e;
    };
    SetupProductDetailItemHierDefinitionComponent.prototype.ondblClickflyoff = function (e) {
        this.entity.setupProductDetailItemHierDefinitionEntity.itemCode = e.dataItem.itemCode;
        this.getInputfocusElem();
        this.closeSearch();
        this.getTree();
        this.getGrid();
    };
    SetupProductDetailItemHierDefinitionComponent.prototype.onFlyOffOk = function () {
        if (!this.tempFlyOffData) {
            this.showMessage(__WEBPACK_IMPORTED_MODULE_5__common_constants__["a" /* UserMessages */].okselectRecord);
            return;
        }
        this.ondblClickflyoff(this.tempFlyOffData);
    };
    SetupProductDetailItemHierDefinitionComponent.prototype.postClearFlyOffSearch = function (source) {
        this.entity.setupProductDetailItemHierDefinitionEntity.itemCode = null;
        this.treeEntity = new TreeEntity();
    };
    SetupProductDetailItemHierDefinitionComponent.prototype.getTree = function () {
        var _this = this;
        this.searchModel = JSON.parse(localStorage.getItem(this.localStorageSelectedNodeName));
        this.isLoading = true;
        this.service.SearchTreeData({ "itemCode": this.entity.setupProductDetailItemHierDefinitionEntity.itemCode }, "SetupProductDetailItemHierDefinitionTree").subscribe(function (results) {
            if (!_this.searchModel)
                _this.searchModel = { contractNumber: '', myIndex: 0 };
            _this.bindTree(results);
            _this.isLoading = false;
        }, function (errData) { _this.isLoading = false; });
    };
    SetupProductDetailItemHierDefinitionComponent.prototype.onCheckedKeysChange = function (e) {
        this.entity.checkedNodes = e;
    };
    SetupProductDetailItemHierDefinitionComponent.prototype.onClickSelectAll = function (status) {
        this.treeEntity.selectAll = status;
        this.treeEntity.checkedNodes = this.entity.checkedNodes = this.treeEntity.selectedKeys = [];
        if (this.treeEntity.selectAll)
            this.selectAllTreeNodes(this.treeEntity.treeNodes);
    };
    SetupProductDetailItemHierDefinitionComponent.prototype.selectAllTreeNodes = function (nodes) {
        var _this = this;
        nodes.forEach(function (d) {
            if (!_this.entity.checkedNodes.find(function (i) { return i == d.nodeId1; }))
                _this.entity.checkedNodes.push(d.nodeId1);
            if (d.childNodes)
                _this.selectAllTreeNodes(d.childNodes);
        });
    };
    SetupProductDetailItemHierDefinitionComponent.prototype.onClickSave = function () {
        var _this = this;
        if (this.entity.checkedNodes.length != 0) {
            var checkedItemList_1 = [];
            this.entity.checkedNodes.forEach(function (d) { checkedItemList_1.push("GL." + d); });
            this.entity.setupProductDetailItemHierDefinitionEntity.definitionStr = this.entity.setupProductDetailItemHierDefinitionEntity.definitionStr + checkedItemList_1.join("|") + '|';
        }
        if (this.mode != __WEBPACK_IMPORTED_MODULE_5__common_constants__["a" /* UserMessages */].PageModeEdit && this.mySelection.length == 0 && this.entity.setupProductDetailItemHierDefinitionEntity.definitionStr == "") {
            this.showMessage("Please select atleast an item code from the list").subscribe(function (result) {
                _this.setFocusAfterValidation("glItemCode", "HTML");
            });
            return false;
        }
        this.isLoading = true;
        this.service.InsertUpdateData(this.entity, this.controllerName).subscribe(function (result) {
            _this.message = result.json();
            if (_this.message.status) {
                _this.message.primaryKey = _this.nodeId;
                _this.onSaveSuccess.emit(_this.message);
            }
            else
                _this.showMessage(_this.message.lastUserMessage, __WEBPACK_IMPORTED_MODULE_5__common_constants__["a" /* UserMessages */].showMessageTitle, _this.message.userMessages);
            _this.disableSaveButton = false;
            _this.isLoading = false;
        }, function (error) { this.isLoading = false; this.disableSaveButton = false; });
    };
    SetupProductDetailItemHierDefinitionComponent.prototype.onClickDelete = function () {
        var _this = this;
        if (this.mode == __WEBPACK_IMPORTED_MODULE_5__common_constants__["a" /* UserMessages */].PageModeDelete)
            this.showConfirmation('Do you want to delete the selected Definition?').subscribe(function (result) {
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
    SetupProductDetailItemHierDefinitionComponent.prototype.closeChild = function () {
        this.onclickCancel.emit();
    };
    return SetupProductDetailItemHierDefinitionComponent;
}(__WEBPACK_IMPORTED_MODULE_6__common_basetree_component__["a" /* BaseTreeComponent */]));
__decorate([
    __webpack_require__.i(__WEBPACK_IMPORTED_MODULE_0__angular_component__["i" /* Input */])('mode'),
    __metadata("design:type", Object)
], SetupProductDetailItemHierDefinitionComponent.prototype, "mode", void 0);
__decorate([
    __webpack_require__.i(__WEBPACK_IMPORTED_MODULE_0__angular_component__["i" /* Input */])('nodeId'),
    __metadata("design:type", Object)
], SetupProductDetailItemHierDefinitionComponent.prototype, "nodeId", void 0);
__decorate([
    __webpack_require__.i(__WEBPACK_IMPORTED_MODULE_0__angular_component__["i" /* Input */])('nodeId1'),
    __metadata("design:type", Object)
], SetupProductDetailItemHierDefinitionComponent.prototype, "nodeId1", void 0);
__decorate([
    __webpack_require__.i(__WEBPACK_IMPORTED_MODULE_0__angular_component__["i" /* Input */])('calledFrom'),
    __metadata("design:type", Object)
], SetupProductDetailItemHierDefinitionComponent.prototype, "calledFrom", void 0);
__decorate([
    __webpack_require__.i(__WEBPACK_IMPORTED_MODULE_0__angular_component__["j" /* Output */])('onSaveSuccess'),
    __metadata("design:type", Object)
], SetupProductDetailItemHierDefinitionComponent.prototype, "onSaveSuccess", void 0);
__decorate([
    __webpack_require__.i(__WEBPACK_IMPORTED_MODULE_0__angular_component__["j" /* Output */])('onDeleteSuccess'),
    __metadata("design:type", Object)
], SetupProductDetailItemHierDefinitionComponent.prototype, "onDeleteSuccess", void 0);
__decorate([
    __webpack_require__.i(__WEBPACK_IMPORTED_MODULE_0__angular_component__["j" /* Output */])("onclickCancel"),
    __metadata("design:type", Object)
], SetupProductDetailItemHierDefinitionComponent.prototype, "onclickCancel", void 0);
__decorate([
    __webpack_require__.i(__WEBPACK_IMPORTED_MODULE_0__angular_component__["i" /* Input */])('kpScrollHeight'),
    __metadata("design:type", Object)
], SetupProductDetailItemHierDefinitionComponent.prototype, "kpScrollHeight", void 0);
__decorate([
    __webpack_require__.i(__WEBPACK_IMPORTED_MODULE_0__angular_component__["i" /* Input */])('productId'),
    __metadata("design:type", Object)
], SetupProductDetailItemHierDefinitionComponent.prototype, "productId", void 0);
SetupProductDetailItemHierDefinitionComponent = __decorate([
    __webpack_require__.i(__WEBPACK_IMPORTED_MODULE_0__angular_component__["k" /* Component */])({
        selector: 'definition',
        template: __webpack_require__(1721),
        host: { '(window:resize)': 'onWindowResize($event)' }
    }),
    __metadata("design:paramtypes", [typeof (_a = typeof __WEBPACK_IMPORTED_MODULE_0__angular_component__["l" /* Router */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_0__angular_component__["l" /* Router */]) === "function" && _a || Object, typeof (_b = typeof __WEBPACK_IMPORTED_MODULE_2__providers_providers_component__["a" /* AuthenticationService */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_2__providers_providers_component__["a" /* AuthenticationService */]) === "function" && _b || Object, typeof (_c = typeof __WEBPACK_IMPORTED_MODULE_1__kendo_component__["j" /* DialogService */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_1__kendo_component__["j" /* DialogService */]) === "function" && _c || Object, typeof (_d = typeof __WEBPACK_IMPORTED_MODULE_4_ng2_toastr_ng2_toastr__["ToastsManager"] !== "undefined" && __WEBPACK_IMPORTED_MODULE_4_ng2_toastr_ng2_toastr__["ToastsManager"]) === "function" && _d || Object, typeof (_e = typeof __WEBPACK_IMPORTED_MODULE_0__angular_component__["m" /* ViewContainerRef */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_0__angular_component__["m" /* ViewContainerRef */]) === "function" && _e || Object, typeof (_f = typeof __WEBPACK_IMPORTED_MODULE_4_ng2_toastr_ng2_toastr__["ToastOptions"] !== "undefined" && __WEBPACK_IMPORTED_MODULE_4_ng2_toastr_ng2_toastr__["ToastOptions"]) === "function" && _f || Object, typeof (_g = typeof __WEBPACK_IMPORTED_MODULE_3__config_global_settings__["a" /* GlobalSettings */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_3__config_global_settings__["a" /* GlobalSettings */]) === "function" && _g || Object, typeof (_h = typeof __WEBPACK_IMPORTED_MODULE_2__providers_providers_component__["b" /* ParisDBService */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_2__providers_providers_component__["b" /* ParisDBService */]) === "function" && _h || Object])
], SetupProductDetailItemHierDefinitionComponent);

var Entity = (function () {
    function Entity() {
        this.checkedNodes = [];
        this.setupProductDetailItemHierDefinitionEntity = new SetupProductDetailItemHierDefinitionEntity();
    }
    return Entity;
}());
var SetupProductDetailItemHierDefinitionEntity = (function () {
    function SetupProductDetailItemHierDefinitionEntity() {
        this.itemTypeIndicator = 1;
        this.distPercentage = 100;
    }
    return SetupProductDetailItemHierDefinitionEntity;
}());
var TreeEntity = (function () {
    function TreeEntity() {
        this.expandAllNodes = false;
        this.expandedKeys = [];
        this.selectedKeys = [];
        this.selection = { mode: 'multiple' };
    }
    return TreeEntity;
}());
var _a, _b, _c, _d, _e, _f, _g, _h;


/***/ }),

/***/ 1716:
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "a", function() { return SetupProductDetailItemHierIncExcComponent; });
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








var SetupProductDetailItemHierIncExcComponent = (function (_super) {
    __extends(SetupProductDetailItemHierIncExcComponent, _super);
    function SetupProductDetailItemHierIncExcComponent(_router, aservice, _message, toastr, vcr, toastrOptions, globalSettings, service, autoservice) {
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
        _this.onSaveSuccess = new __WEBPACK_IMPORTED_MODULE_0__angular_component__["h" /* EventEmitter */]();
        _this.onDeleteSuccess = new __WEBPACK_IMPORTED_MODULE_0__angular_component__["h" /* EventEmitter */]();
        _this.onclickCancel = new __WEBPACK_IMPORTED_MODULE_0__angular_component__["h" /* EventEmitter */]();
        _this.isOpenSearch = false;
        _this.entity = new Entity();
        _this.autoDataSource = new AutoDataSource();
        _this.controllerName = "SetupProductDetailItemHierarchy";
        _this.calledFromFlyOff = "Residuals";
        return _this;
    }
    ;
    SetupProductDetailItemHierIncExcComponent.prototype.ngOnInit = function () {
        this.setEntity();
        this.fillAutocomplete();
    };
    SetupProductDetailItemHierIncExcComponent.prototype.setEntity = function () {
        this.entity.nodeType = this.calledFrom;
        this.entity.nodeId1 = this.excludeId;
        this.entity.productId = this.productId;
        this.searchModel = [];
        var selectedItemHierarchyNode = JSON.parse(localStorage.getItem("selectedItemHierarchyNode"));
        if (selectedItemHierarchyNode)
            this.searchModel.itemCode = selectedItemHierarchyNode.nodeParentDescription;
        this.entity.flag = this.mode == __WEBPACK_IMPORTED_MODULE_6__common_constants__["a" /* UserMessages */].PageModeAdd ? this.ActionFlags.Add : this.ActionFlags.Update;
    };
    SetupProductDetailItemHierIncExcComponent.prototype.fillAutocomplete = function () {
        var _this = this;
        this.isLoading = true;
        __webpack_require__.i(__WEBPACK_IMPORTED_MODULE_7_rxjs_observable_forkJoin__["forkJoin"])([this.autoservice.GetListItemData({}, __WEBPACK_IMPORTED_MODULE_6__common_constants__["h" /* ApiActionName */].GetMarketListRes),
            this.autoservice.GetListItemData({}, __WEBPACK_IMPORTED_MODULE_6__common_constants__["h" /* ApiActionName */].GetFinancialSourcesList),
            this.autoservice.GetListItemData({}, __WEBPACK_IMPORTED_MODULE_6__common_constants__["h" /* ApiActionName */].GetDistributionChannelList),
            this.autoservice.GetListItemData({}, __WEBPACK_IMPORTED_MODULE_6__common_constants__["h" /* ApiActionName */].GetLabelList)]).subscribe(function (results) {
            _this.autoDataSource.marketGroupList = results[0].json();
            _this.autoDataSource.financialSourcesList = results[1].json();
            _this.autoDataSource.distChannelList = results[2].json();
            _this.autoDataSource.labelList = results[3].json();
            if (_this.mode != __WEBPACK_IMPORTED_MODULE_6__common_constants__["a" /* UserMessages */].PageModeAdd) {
                _this.service.SearchDataForDetail({ nodeId1: _this.entity.nodeId1, nodeType: _this.entity.nodeType }, _this.controllerName).subscribe(function (result) {
                    if (result.json().message.status)
                        _this.setLocalvariables(result.json().entity);
                });
            }
            else
                _this.isLoading = false;
        }, function (errData) { _this.isLoading = false; });
    };
    SetupProductDetailItemHierIncExcComponent.prototype.setLocalvariables = function (resultEntity) {
        this.entity.setupProductDetailItemHierIncExcEntity = resultEntity.setupProductDetailItemHierIncExcEntity;
        this.entity.setupProductDetailItemHierIncExcEntity.excludeId = this.excludeId;
        this.entity.setupProductDetailItemHierIncExcEntity.dataOriginDesc = resultEntity.setupProductDetailItemHierIncExcEntity.dataOriginDesc;
        this.entity.setupProductDetailItemHierIncExcEntity.selectedTerritoryName = resultEntity.setupProductDetailItemHierIncExcEntity.territoryName;
        this.entity.setupProductDetailItemHierIncExcEntity.marketGroupDesc = this.getItemDataFromContainer(this.autoDataSource.marketGroupList, resultEntity.setupProductDetailItemHierIncExcEntity.marketGroupCode);
        this.entity.setupProductDetailItemHierIncExcEntity.distChannelDesc = this.getItemDataFromContainer(this.autoDataSource.distChannelList, resultEntity.setupProductDetailItemHierIncExcEntity.distChannelCode);
        this.entity.setupProductDetailItemHierIncExcEntity.financialSourceDesc = this.getItemDataFromContainer(this.autoDataSource.financialSourcesList, resultEntity.setupProductDetailItemHierIncExcEntity.financialSourceCode);
        this.entity.setupProductDetailItemHierIncExcEntity.labelDesc = this.getItemDataFromContainer(this.autoDataSource.labelList, resultEntity.setupProductDetailItemHierIncExcEntity.labelCode);
        this.getInputfocusElem();
        this.isLoading = false;
    };
    SetupProductDetailItemHierIncExcComponent.prototype.onChangeAutoComplete = function (value, mode) {
        switch (mode) {
            case 'marketGroup':
                this.entity.setupProductDetailItemHierIncExcEntity.marketGroupCode = value ? value : null;
                this.entity.setupProductDetailItemHierIncExcEntity.marketGroupDesc = this.getItemDataFromContainer(this.autoDataSource.marketGroupList, value);
                break;
            case 'distChannel':
                this.entity.setupProductDetailItemHierIncExcEntity.distChannelCode = value ? value : null;
                this.entity.setupProductDetailItemHierIncExcEntity.distChannelDesc = this.getItemDataFromContainer(this.autoDataSource.distChannelList, value);
                break;
            case 'financialSources':
                this.entity.setupProductDetailItemHierIncExcEntity.financialSourceCode = value ? value : null;
                this.entity.setupProductDetailItemHierIncExcEntity.financialSourceDesc = this.getItemDataFromContainer(this.autoDataSource.financialSourcesList, value);
                break;
            case 'label':
                this.entity.setupProductDetailItemHierIncExcEntity.labelCode = value ? value : null;
                this.entity.setupProductDetailItemHierIncExcEntity.labelDesc = this.getItemDataFromContainer(this.autoDataSource.labelList, value);
                break;
            default:
                break;
        }
    };
    SetupProductDetailItemHierIncExcComponent.prototype.openFlyoffSearch = function () {
        this.isOpenSearch = true;
    };
    SetupProductDetailItemHierIncExcComponent.prototype.closeSearch = function () {
        this.isOpenSearch = false;
        this.tempFlyOffData = null;
    };
    SetupProductDetailItemHierIncExcComponent.prototype.onClickflyoff = function (e) {
        this.tempFlyOffData = e;
    };
    SetupProductDetailItemHierIncExcComponent.prototype.ondblClickflyoff = function (e) {
        this.entity.setupProductDetailItemHierIncExcEntity.territoryCode = e.territoryCode;
        this.entity.setupProductDetailItemHierIncExcEntity.selectedTerritoryName = e.territoryName;
        this.getInputfocusElem();
        this.closeSearch();
    };
    SetupProductDetailItemHierIncExcComponent.prototype.onFlyOffOk = function () {
        if (!this.tempFlyOffData) {
            this.showMessage(__WEBPACK_IMPORTED_MODULE_6__common_constants__["a" /* UserMessages */].okselectRecord);
            return;
        }
        this.ondblClickflyoff(this.tempFlyOffData);
    };
    SetupProductDetailItemHierIncExcComponent.prototype.postClearFlyOffSearch = function (source) {
        this.entity.setupProductDetailItemHierIncExcEntity.territoryCode = this.entity.setupProductDetailItemHierIncExcEntity.selectedTerritoryName = null;
    };
    SetupProductDetailItemHierIncExcComponent.prototype.onClickSave = function () {
        var _this = this;
        if ((this.entity.setupProductDetailItemHierIncExcEntity.territoryCode == "" || !this.entity.setupProductDetailItemHierIncExcEntity.territoryCode) && (!this.entity.setupProductDetailItemHierIncExcEntity.marketGroupCode) &&
            (!this.entity.setupProductDetailItemHierIncExcEntity.financialSourceCode) && (!this.entity.setupProductDetailItemHierIncExcEntity.distChannelCode) &&
            (!this.entity.setupProductDetailItemHierIncExcEntity.labelCode)) {
            this.showMessage('Please select atleast one include/exclude criteria');
            return;
        }
        this.isLoading = true;
        this.disableSaveButton = true;
        this.service.InsertUpdateData(this.entity, this.controllerName).subscribe(function (result) {
            _this.message = result.json();
            if (_this.message.status)
                _this.onSaveSuccess.emit(_this.message);
            else
                _this.showMessage(_this.message.lastUserMessage, __WEBPACK_IMPORTED_MODULE_6__common_constants__["a" /* UserMessages */].showMessageTitle, _this.message.userMessages);
            _this.disableSaveButton = false;
            _this.isLoading = false;
        }, function (error) { this.isLoading = false; this.disableSaveButton = false; });
    };
    SetupProductDetailItemHierIncExcComponent.prototype.onClickDelete = function () {
        var _this = this;
        if (this.mode == __WEBPACK_IMPORTED_MODULE_6__common_constants__["a" /* UserMessages */].PageModeDelete)
            this.showConfirmation('Do you want to delete the selected Include/Exclude?').subscribe(function (result) {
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
    SetupProductDetailItemHierIncExcComponent.prototype.closeChild = function () {
        this.onclickCancel.emit();
    };
    return SetupProductDetailItemHierIncExcComponent;
}(__WEBPACK_IMPORTED_MODULE_2__common_base_component__["a" /* BaseComponent */]));
__decorate([
    __webpack_require__.i(__WEBPACK_IMPORTED_MODULE_0__angular_component__["i" /* Input */])('mode'),
    __metadata("design:type", Object)
], SetupProductDetailItemHierIncExcComponent.prototype, "mode", void 0);
__decorate([
    __webpack_require__.i(__WEBPACK_IMPORTED_MODULE_0__angular_component__["i" /* Input */])('excludeId'),
    __metadata("design:type", Object)
], SetupProductDetailItemHierIncExcComponent.prototype, "excludeId", void 0);
__decorate([
    __webpack_require__.i(__WEBPACK_IMPORTED_MODULE_0__angular_component__["i" /* Input */])('calledFrom'),
    __metadata("design:type", Object)
], SetupProductDetailItemHierIncExcComponent.prototype, "calledFrom", void 0);
__decorate([
    __webpack_require__.i(__WEBPACK_IMPORTED_MODULE_0__angular_component__["j" /* Output */])('onSaveSuccess'),
    __metadata("design:type", Object)
], SetupProductDetailItemHierIncExcComponent.prototype, "onSaveSuccess", void 0);
__decorate([
    __webpack_require__.i(__WEBPACK_IMPORTED_MODULE_0__angular_component__["j" /* Output */])('onDeleteSuccess'),
    __metadata("design:type", Object)
], SetupProductDetailItemHierIncExcComponent.prototype, "onDeleteSuccess", void 0);
__decorate([
    __webpack_require__.i(__WEBPACK_IMPORTED_MODULE_0__angular_component__["j" /* Output */])("onclickCancel"),
    __metadata("design:type", Object)
], SetupProductDetailItemHierIncExcComponent.prototype, "onclickCancel", void 0);
__decorate([
    __webpack_require__.i(__WEBPACK_IMPORTED_MODULE_0__angular_component__["i" /* Input */])('kpScrollHeight'),
    __metadata("design:type", Object)
], SetupProductDetailItemHierIncExcComponent.prototype, "kpScrollHeight", void 0);
__decorate([
    __webpack_require__.i(__WEBPACK_IMPORTED_MODULE_0__angular_component__["i" /* Input */])('productId'),
    __metadata("design:type", Object)
], SetupProductDetailItemHierIncExcComponent.prototype, "productId", void 0);
SetupProductDetailItemHierIncExcComponent = __decorate([
    __webpack_require__.i(__WEBPACK_IMPORTED_MODULE_0__angular_component__["k" /* Component */])({
        selector: 'includeexcluderes',
        template: __webpack_require__(1722),
        host: { '(window:resize)': 'onWindowResize($event)' }
    }),
    __metadata("design:paramtypes", [typeof (_a = typeof __WEBPACK_IMPORTED_MODULE_0__angular_component__["l" /* Router */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_0__angular_component__["l" /* Router */]) === "function" && _a || Object, typeof (_b = typeof __WEBPACK_IMPORTED_MODULE_3__providers_providers_component__["a" /* AuthenticationService */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_3__providers_providers_component__["a" /* AuthenticationService */]) === "function" && _b || Object, typeof (_c = typeof __WEBPACK_IMPORTED_MODULE_1__kendo_component__["j" /* DialogService */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_1__kendo_component__["j" /* DialogService */]) === "function" && _c || Object, typeof (_d = typeof __WEBPACK_IMPORTED_MODULE_5_ng2_toastr_ng2_toastr__["ToastsManager"] !== "undefined" && __WEBPACK_IMPORTED_MODULE_5_ng2_toastr_ng2_toastr__["ToastsManager"]) === "function" && _d || Object, typeof (_e = typeof __WEBPACK_IMPORTED_MODULE_0__angular_component__["m" /* ViewContainerRef */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_0__angular_component__["m" /* ViewContainerRef */]) === "function" && _e || Object, typeof (_f = typeof __WEBPACK_IMPORTED_MODULE_5_ng2_toastr_ng2_toastr__["ToastOptions"] !== "undefined" && __WEBPACK_IMPORTED_MODULE_5_ng2_toastr_ng2_toastr__["ToastOptions"]) === "function" && _f || Object, typeof (_g = typeof __WEBPACK_IMPORTED_MODULE_4__config_global_settings__["a" /* GlobalSettings */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_4__config_global_settings__["a" /* GlobalSettings */]) === "function" && _g || Object, typeof (_h = typeof __WEBPACK_IMPORTED_MODULE_3__providers_providers_component__["b" /* ParisDBService */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_3__providers_providers_component__["b" /* ParisDBService */]) === "function" && _h || Object, typeof (_j = typeof __WEBPACK_IMPORTED_MODULE_3__providers_providers_component__["c" /* AutocompleteService */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_3__providers_providers_component__["c" /* AutocompleteService */]) === "function" && _j || Object])
], SetupProductDetailItemHierIncExcComponent);

var Entity = (function () {
    function Entity() {
        this.setupProductDetailItemHierIncExcEntity = new setupProductDetailItemHierIncExcEntity();
    }
    return Entity;
}());
var setupProductDetailItemHierIncExcEntity = (function () {
    function setupProductDetailItemHierIncExcEntity() {
        this.excludeIndicator = 0;
    }
    return setupProductDetailItemHierIncExcEntity;
}());
var AutoDataSource = (function () {
    function AutoDataSource() {
    }
    return AutoDataSource;
}());
var _a, _b, _c, _d, _e, _f, _g, _h, _j;


/***/ }),

/***/ 1717:
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "a", function() { return SetupProductDetailItemHierAdjustmentDetailComponent; });
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_0__angular_component__ = __webpack_require__(49);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_1__kendo_component__ = __webpack_require__(66);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_2__common_base_component__ = __webpack_require__(17);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_3__providers_providers_component__ = __webpack_require__(7);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_4_ng2_toastr_ng2_toastr__ = __webpack_require__(11);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_4_ng2_toastr_ng2_toastr___default = __webpack_require__.n(__WEBPACK_IMPORTED_MODULE_4_ng2_toastr_ng2_toastr__);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_5__common_constants__ = __webpack_require__(13);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_6_rxjs_observable_forkJoin__ = __webpack_require__(118);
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







var SetupProductDetailItemHierAdjustmentDetailComponent = (function (_super) {
    __extends(SetupProductDetailItemHierAdjustmentDetailComponent, _super);
    function SetupProductDetailItemHierAdjustmentDetailComponent(router, aservice, _message, toastr, vcr, toastrOptions, service, autoservice) {
        var _this = _super.call(this, router, aservice, _message, toastr, vcr, toastrOptions, service) || this;
        _this.router = router;
        _this.aservice = aservice;
        _this._message = _message;
        _this.toastr = toastr;
        _this.vcr = vcr;
        _this.toastrOptions = toastrOptions;
        _this.service = service;
        _this.autoservice = autoservice;
        _this.isOpenTerritorySearch = false;
        _this.onSaveSuccess = new __WEBPACK_IMPORTED_MODULE_0__angular_component__["h" /* EventEmitter */]();
        _this.onclickCancel = new __WEBPACK_IMPORTED_MODULE_0__angular_component__["h" /* EventEmitter */]();
        _this.entity = new Entity();
        _this.autoDataSource = new AutoDataSource();
        _this.isLoading = true;
        _this.controllerName = 'SetupProductDetailItemHierarchy';
        return _this;
    }
    SetupProductDetailItemHierAdjustmentDetailComponent.prototype.ngOnInit = function () {
        var _this = this;
        __webpack_require__.i(__WEBPACK_IMPORTED_MODULE_6_rxjs_observable_forkJoin__["forkJoin"])([this.autoservice.GetListItemData({}, __WEBPACK_IMPORTED_MODULE_5__common_constants__["h" /* ApiActionName */].GetDistributionChannelList),
            this.autoservice.GetListItemData({ sort: "1" }, __WEBPACK_IMPORTED_MODULE_5__common_constants__["h" /* ApiActionName */].GetFinancialSourcesList),
            this.autoservice.GetListItemData({}, __WEBPACK_IMPORTED_MODULE_5__common_constants__["h" /* ApiActionName */].GetLabelList),
            this.autoservice.GetListItemData({ itemValue: 4 }, __WEBPACK_IMPORTED_MODULE_5__common_constants__["h" /* ApiActionName */].GetMktCodeList)]).subscribe(function (results) {
            _this.autoDataSource.distributionChannelList = results[0].json();
            _this.autoDataSource.financialSourcesList = results[1].json();
            _this.autoDataSource.labelList = results[2].json();
            _this.autoDataSource.marketCodeList = results[3].json();
            _this.setEntity();
            _this.getDetail();
        }, function (error) { _this.isLoading = false; });
    };
    SetupProductDetailItemHierAdjustmentDetailComponent.prototype.setEntity = function () {
        this.searchModel = [];
        this.entity.productId = this.productId;
        this.entity.nodeType = this.calledFrom;
        var selectedItemHierarchyNode = JSON.parse(localStorage.getItem("selectedItemHierarchyNode"));
        if (selectedItemHierarchyNode)
            this.searchModel.itemCode = selectedItemHierarchyNode.nodeParentDescription;
        this.entity.flag = this.ActionFlags.Add;
    };
    SetupProductDetailItemHierAdjustmentDetailComponent.prototype.getDetail = function () {
        var _this = this;
        this.entity.nodeId1 = this.itemAdjustmentId;
        if (this.calledFrom == "IADJSUB" || this.calledFrom == "DADJSUB") {
            this.service.SearchDataForDetail({ nodeId1: this.entity.nodeId1, nodeType: this.entity.nodeType }, this.controllerName).subscribe(function (result) {
                if (result.json().message.status) {
                    _this.entity.setupProductDetailItemHierAdjustmentDetailEntity = result.json().entity.setupProductDetailItemHierAdjustmentDetailEntity;
                    _this.entity.setupProductDetailItemHierAdjustmentDetailEntity.effectiveDate = _this.ConvertToDateFormat(_this.entity.setupProductDetailItemHierAdjustmentDetailEntity.effectiveDate);
                    _this.entity.setupProductDetailItemHierAdjustmentDetailEntity.effectiveDateFormatted = _this.ConvertToStringDateFormatFullLength(_this.entity.setupProductDetailItemHierAdjustmentDetailEntity.effectiveDate);
                    _this.entity.setupProductDetailItemHierAdjustmentDetailEntity.expirationDate = _this.ConvertToDateFormat(_this.entity.setupProductDetailItemHierAdjustmentDetailEntity.expirationDate);
                    _this.entity.setupProductDetailItemHierAdjustmentDetailEntity.expirationDateFormatted = _this.ConvertToStringDateFormatFullLength(_this.entity.setupProductDetailItemHierAdjustmentDetailEntity.expirationDate);
                    _this.entity.setupProductDetailItemHierAdjustmentDetailEntity.selectedMarket = _this.getItemData(_this.autoDataSource.marketCodeList, _this.entity.setupProductDetailItemHierAdjustmentDetailEntity.r2mCode, null);
                    _this.entity.setupProductDetailItemHierAdjustmentDetailEntity.selectedLabel = _this.getItemData(_this.autoDataSource.labelList, _this.entity.setupProductDetailItemHierAdjustmentDetailEntity.stgLabelCode, null);
                    _this.entity.setupProductDetailItemHierAdjustmentDetailEntity.selectedDistribution = _this.getItemData(_this.autoDataSource.distributionChannelList, _this.entity.setupProductDetailItemHierAdjustmentDetailEntity.distChannelId, null);
                    _this.entity.setupProductDetailItemHierAdjustmentDetailEntity.selectedFinancialSource = _this.getItemData(_this.autoDataSource.financialSourcesList, _this.entity.setupProductDetailItemHierAdjustmentDetailEntity.sourceCode, null);
                    _this.entity.setupProductDetailItemHierAdjustmentDetailEntity.adjustmentAmt = _this.entity.setupProductDetailItemHierAdjustmentDetailEntity.adjustmentAmount.toFixed(2);
                    _this.entity.setupProductDetailItemHierAdjustmentDetailEntity.adjustmentAmount *= -1;
                    _this.entity.setupProductDetailItemHierAdjustmentDetailEntity.AdjustmentPercent = _this.entity.setupProductDetailItemHierAdjustmentDetailEntity.AdjustmentPercent != null ? (_this.entity.setupProductDetailItemHierAdjustmentDetailEntity.AdjustmentPercent *= -100) : null;
                }
                else
                    _this.entity.setupProductDetailItemHierAdjustmentDetailEntity = [];
                _this.isLoading = false;
            }, function (error) { _this.isLoading = false; });
        }
        else {
            this.entity.setupProductDetailItemHierAdjustmentDetailEntity.productItemId = (this.calledFrom == "IADJ" ? this.itemAdjustmentId : null);
            this.entity.setupProductDetailItemHierAdjustmentDetailEntity.defItemId = (this.calledFrom == "DADJ" ? this.itemAdjustmentId : null);
            this.entity.setupProductDetailItemHierAdjustmentDetailEntity.productItemId = this.itemAdjustmentId;
            this.isLoading = false;
        }
    };
    SetupProductDetailItemHierAdjustmentDetailComponent.prototype.onChangeAutoComplete = function (value, source) {
        switch (source) {
            case "market":
                this.entity.setupProductDetailItemHierAdjustmentDetailEntity.selectedMarket = this.getItemData(this.autoDataSource.marketCodeList, value, null);
                this.entity.setupProductDetailItemHierAdjustmentDetailEntity.r2mCode = value;
                break;
            case "label":
                this.entity.setupProductDetailItemHierAdjustmentDetailEntity.selectedLabel = this.getItemData(this.autoDataSource.labelList, value, null);
                this.entity.setupProductDetailItemHierAdjustmentDetailEntity.stgLabelCode = value;
                break;
            case "disributionChannel":
                this.entity.setupProductDetailItemHierAdjustmentDetailEntity.selectedDistribution = this.getItemData(this.autoDataSource.distributionChannelList, value, null);
                this.entity.setupProductDetailItemHierAdjustmentDetailEntity.distChannelId = value;
                break;
            case "financialSource":
                this.entity.setupProductDetailItemHierAdjustmentDetailEntity.selectedFinancialSource = this.getItemData(this.autoDataSource.financialSourcesList, value, null);
                this.entity.setupProductDetailItemHierAdjustmentDetailEntity.sourceCode = value;
                break;
            default: break;
        }
    };
    SetupProductDetailItemHierAdjustmentDetailComponent.prototype.onClickCalculate = function () {
        if (!this.entity.setupProductDetailItemHierAdjustmentDetailEntity.amountOnFile)
            this.entity.setupProductDetailItemHierAdjustmentDetailEntity.amountOnFile = 0;
        if (!this.entity.setupProductDetailItemHierAdjustmentDetailEntity.newAmount)
            this.entity.setupProductDetailItemHierAdjustmentDetailEntity.newAmount = 0;
        this.entity.setupProductDetailItemHierAdjustmentDetailEntity.adjustmentAmount = this.entity.setupProductDetailItemHierAdjustmentDetailEntity.newAmount - this.entity.setupProductDetailItemHierAdjustmentDetailEntity.amountOnFile;
    };
    SetupProductDetailItemHierAdjustmentDetailComponent.prototype.onChangeDate = function (value, source) {
        switch (source) {
            case "effectiveDate":
                this.entity.setupProductDetailItemHierAdjustmentDetailEntity.effectiveDate = value;
                this.entity.setupProductDetailItemHierAdjustmentDetailEntity.effectiveDateFormatted = value ? this.ConvertToStringDateFormatFullLength(value) : null;
                break;
            case "expirationDate":
                this.entity.setupProductDetailItemHierAdjustmentDetailEntity.expirationDate = value;
                this.entity.setupProductDetailItemHierAdjustmentDetailEntity.expirationDateFormatted = value ? this.ConvertToStringDateFormatFullLength(value) : null;
                break;
            default: break;
        }
    };
    SetupProductDetailItemHierAdjustmentDetailComponent.prototype.onClearDate = function (source) {
        switch (source) {
            case "effectiveDate":
                this.entity.setupProductDetailItemHierAdjustmentDetailEntity.effectiveDate = this.entity.setupProductDetailItemHierAdjustmentDetailEntity.effectiveDateFormatted = null;
                break;
            case "expirationDate":
                this.entity.setupProductDetailItemHierAdjustmentDetailEntity.expirationDate = this.entity.setupProductDetailItemHierAdjustmentDetailEntity.expirationDateFormatted = null;
                break;
            default: break;
        }
    };
    SetupProductDetailItemHierAdjustmentDetailComponent.prototype.onClickSave = function () {
        var _this = this;
        if (this.entity.setupProductDetailItemHierAdjustmentDetailEntity.effectiveDate && !this.isValidDateRange("Begin Date", this.entity.setupProductDetailItemHierAdjustmentDetailEntity.effectiveDate))
            return;
        if (this.entity.setupProductDetailItemHierAdjustmentDetailEntity.expirationDate && !this.isValidDateRange("End Date", this.entity.setupProductDetailItemHierAdjustmentDetailEntity.expirationDate))
            return;
        if (!this.validateDate(this.entity.setupProductDetailItemHierAdjustmentDetailEntity.expirationDateFormatted)) {
            if (this.entity.setupProductDetailItemHierAdjustmentDetailEntity.expirationDateFormatted == __WEBPACK_IMPORTED_MODULE_5__common_constants__["i" /* Formats */].DatePlaceHolder)
                this.entity.setupProductDetailItemHierAdjustmentDetailEntity.expirationDateFormatted = null;
            else {
                this.showMessage("Invalid End Date ").subscribe(function (result) {
                    _this.setFocusAfterValidation("expirationDate");
                });
                return;
            }
        }
        if (this.entity.setupProductDetailItemHierAdjustmentDetailEntity.effectiveDate != null && this.entity.setupProductDetailItemHierAdjustmentDetailEntity.expirationDate != null && this.entity.setupProductDetailItemHierAdjustmentDetailEntity.expirationDate < this.entity.setupProductDetailItemHierAdjustmentDetailEntity.effectiveDate) {
            this.showMessage("Begin Date should be greater than or equal to End Date").subscribe(function (result) {
                _this.setFocusAfterValidation("expirationDate");
            });
            return;
        }
        if (this.entity.setupProductDetailItemHierAdjustmentDetailEntity.comments.match(/\n/g) != null) {
            this.showMessage('Cannot hit Enter key while entering comments. Please remove all the carriage returns and try again.');
            return;
        }
        this.entity.setupProductDetailItemHierAdjustmentDetailEntity.adjustmentPercent = this.entity.setupProductDetailItemHierAdjustmentDetailEntity.adjustmentPercent == null ? null : (this.entity.setupProductDetailItemHierAdjustmentDetailEntity.adjustmentPercent / 100);
        this.isLoading = true;
        this.disableSaveButton = true;
        this.service.InsertUpdateData(this.entity, this.controllerName).subscribe(function (result) {
            _this.message = result.json();
            if (_this.message.status) {
                _this.message.primaryKey = _this.itemAdjustmentId;
                _this.onSaveSuccess.emit(_this.message);
            }
            else
                _this.showMessage(_this.message.lastUserMessage, __WEBPACK_IMPORTED_MODULE_5__common_constants__["a" /* UserMessages */].showMessageTitle, _this.message.userMessages);
            _this.disableSaveButton = false;
            _this.isLoading = false;
        }, function (error) { this.isLoading = false; this.disableSaveButton = false; });
    };
    SetupProductDetailItemHierAdjustmentDetailComponent.prototype.openFlyoffSearch = function () {
        this.isOpenTerritorySearch = true;
    };
    SetupProductDetailItemHierAdjustmentDetailComponent.prototype.closeSearch = function () {
        this.isOpenTerritorySearch = false;
        this.tempFlyOffData = null;
    };
    SetupProductDetailItemHierAdjustmentDetailComponent.prototype.onClickflyoff = function (e) {
        this.tempFlyOffData = e;
    };
    SetupProductDetailItemHierAdjustmentDetailComponent.prototype.ondblClickflyoff = function (e) {
        this.entity.setupProductDetailItemHierAdjustmentDetailEntity.territoryCode = e.territoryCode;
        this.entity.setupProductDetailItemHierAdjustmentDetailEntity.territoryName = e.territoryName;
        this.closeSearch();
    };
    SetupProductDetailItemHierAdjustmentDetailComponent.prototype.onFlyOffOk = function () {
        if (!this.tempFlyOffData) {
            this.showMessage(__WEBPACK_IMPORTED_MODULE_5__common_constants__["a" /* UserMessages */].okselectRecord);
            return;
        }
        this.ondblClickflyoff(this.tempFlyOffData);
    };
    SetupProductDetailItemHierAdjustmentDetailComponent.prototype.postClearFlyOffSearch = function (source) {
        this.entity.setupProductDetailItemHierAdjustmentDetailEntity.territoryCode = this.entity.setupProductDetailItemHierAdjustmentDetailEntity.territoryName = null;
    };
    SetupProductDetailItemHierAdjustmentDetailComponent.prototype.closeChild = function () {
        this.onclickCancel.emit();
    };
    return SetupProductDetailItemHierAdjustmentDetailComponent;
}(__WEBPACK_IMPORTED_MODULE_2__common_base_component__["a" /* BaseComponent */]));
__decorate([
    __webpack_require__.i(__WEBPACK_IMPORTED_MODULE_0__angular_component__["i" /* Input */])('itemAdjustmentId'),
    __metadata("design:type", Object)
], SetupProductDetailItemHierAdjustmentDetailComponent.prototype, "itemAdjustmentId", void 0);
__decorate([
    __webpack_require__.i(__WEBPACK_IMPORTED_MODULE_0__angular_component__["i" /* Input */])('productId'),
    __metadata("design:type", Object)
], SetupProductDetailItemHierAdjustmentDetailComponent.prototype, "productId", void 0);
__decorate([
    __webpack_require__.i(__WEBPACK_IMPORTED_MODULE_0__angular_component__["i" /* Input */])('calledFrom'),
    __metadata("design:type", Object)
], SetupProductDetailItemHierAdjustmentDetailComponent.prototype, "calledFrom", void 0);
__decorate([
    __webpack_require__.i(__WEBPACK_IMPORTED_MODULE_0__angular_component__["i" /* Input */])('mode'),
    __metadata("design:type", Object)
], SetupProductDetailItemHierAdjustmentDetailComponent.prototype, "mode", void 0);
__decorate([
    __webpack_require__.i(__WEBPACK_IMPORTED_MODULE_0__angular_component__["j" /* Output */])('onSaveSuccess'),
    __metadata("design:type", Object)
], SetupProductDetailItemHierAdjustmentDetailComponent.prototype, "onSaveSuccess", void 0);
__decorate([
    __webpack_require__.i(__WEBPACK_IMPORTED_MODULE_0__angular_component__["j" /* Output */])('onclickCancel'),
    __metadata("design:type", Object)
], SetupProductDetailItemHierAdjustmentDetailComponent.prototype, "onclickCancel", void 0);
__decorate([
    __webpack_require__.i(__WEBPACK_IMPORTED_MODULE_0__angular_component__["i" /* Input */])('kpScrollHeight'),
    __metadata("design:type", Object)
], SetupProductDetailItemHierAdjustmentDetailComponent.prototype, "kpScrollHeight", void 0);
SetupProductDetailItemHierAdjustmentDetailComponent = __decorate([
    __webpack_require__.i(__WEBPACK_IMPORTED_MODULE_0__angular_component__["k" /* Component */])({
        selector: 'itemhieradjustmentdetailres',
        template: __webpack_require__(1723),
        host: { '(window:resize)': 'onWindowResize($event)' }
    }),
    __metadata("design:paramtypes", [typeof (_a = typeof __WEBPACK_IMPORTED_MODULE_0__angular_component__["l" /* Router */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_0__angular_component__["l" /* Router */]) === "function" && _a || Object, typeof (_b = typeof __WEBPACK_IMPORTED_MODULE_3__providers_providers_component__["a" /* AuthenticationService */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_3__providers_providers_component__["a" /* AuthenticationService */]) === "function" && _b || Object, typeof (_c = typeof __WEBPACK_IMPORTED_MODULE_1__kendo_component__["j" /* DialogService */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_1__kendo_component__["j" /* DialogService */]) === "function" && _c || Object, typeof (_d = typeof __WEBPACK_IMPORTED_MODULE_4_ng2_toastr_ng2_toastr__["ToastsManager"] !== "undefined" && __WEBPACK_IMPORTED_MODULE_4_ng2_toastr_ng2_toastr__["ToastsManager"]) === "function" && _d || Object, typeof (_e = typeof __WEBPACK_IMPORTED_MODULE_0__angular_component__["m" /* ViewContainerRef */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_0__angular_component__["m" /* ViewContainerRef */]) === "function" && _e || Object, typeof (_f = typeof __WEBPACK_IMPORTED_MODULE_4_ng2_toastr_ng2_toastr__["ToastOptions"] !== "undefined" && __WEBPACK_IMPORTED_MODULE_4_ng2_toastr_ng2_toastr__["ToastOptions"]) === "function" && _f || Object, typeof (_g = typeof __WEBPACK_IMPORTED_MODULE_3__providers_providers_component__["b" /* ParisDBService */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_3__providers_providers_component__["b" /* ParisDBService */]) === "function" && _g || Object, typeof (_h = typeof __WEBPACK_IMPORTED_MODULE_3__providers_providers_component__["c" /* AutocompleteService */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_3__providers_providers_component__["c" /* AutocompleteService */]) === "function" && _h || Object])
], SetupProductDetailItemHierAdjustmentDetailComponent);

var Entity = (function () {
    function Entity() {
        this.setupProductDetailItemHierAdjustmentDetailEntity = {};
    }
    return Entity;
}());
var AutoDataSource = (function () {
    function AutoDataSource() {
    }
    return AutoDataSource;
}());
var _a, _b, _c, _d, _e, _f, _g, _h;


/***/ }),

/***/ 1718:
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "a", function() { return SetupProductDetailItemHierItemDetailComponent; });
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_0__angular_component__ = __webpack_require__(49);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_1__kendo_component__ = __webpack_require__(66);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_2__common_base_component__ = __webpack_require__(17);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_3__providers_providers_component__ = __webpack_require__(7);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_4_ng2_toastr_ng2_toastr__ = __webpack_require__(11);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_4_ng2_toastr_ng2_toastr___default = __webpack_require__.n(__WEBPACK_IMPORTED_MODULE_4_ng2_toastr_ng2_toastr__);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_5__common_constants__ = __webpack_require__(13);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_6_rxjs_observable_forkJoin__ = __webpack_require__(118);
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







var SetupProductDetailItemHierItemDetailComponent = (function (_super) {
    __extends(SetupProductDetailItemHierItemDetailComponent, _super);
    function SetupProductDetailItemHierItemDetailComponent(router, aservice, _message, toastr, vcr, toastrOptions, service, autoservice) {
        var _this = _super.call(this, router, aservice, _message, toastr, vcr, toastrOptions, service) || this;
        _this.router = router;
        _this.aservice = aservice;
        _this._message = _message;
        _this.toastr = toastr;
        _this.vcr = vcr;
        _this.toastrOptions = toastrOptions;
        _this.service = service;
        _this.autoservice = autoservice;
        _this.onSaveSuccess = new __WEBPACK_IMPORTED_MODULE_0__angular_component__["h" /* EventEmitter */]();
        _this.onDeleteSuccess = new __WEBPACK_IMPORTED_MODULE_0__angular_component__["h" /* EventEmitter */]();
        _this.onclickCancel = new __WEBPACK_IMPORTED_MODULE_0__angular_component__["h" /* EventEmitter */]();
        _this.entity = new Entity();
        _this.isLoading = true;
        _this.controllerName = 'SetupProductDetailItemHierarchy';
        return _this;
    }
    SetupProductDetailItemHierItemDetailComponent.prototype.ngOnInit = function () {
        var _this = this;
        this.setEntity();
        __webpack_require__.i(__WEBPACK_IMPORTED_MODULE_6_rxjs_observable_forkJoin__["forkJoin"])([this.autoservice.GetListItemData({}, __WEBPACK_IMPORTED_MODULE_5__common_constants__["h" /* ApiActionName */].GetAnimationTerritoryList),
            this.autoservice.GetListItemData({}, __WEBPACK_IMPORTED_MODULE_5__common_constants__["h" /* ApiActionName */].GetGLLocationList)]).subscribe(function (results) {
            _this.territoryList = results[0].json();
            _this.measurementList = results[1].json();
            _this.measurementList.unshift({ itemData: "Any", itemValue: null });
            if (_this.mode != __WEBPACK_IMPORTED_MODULE_5__common_constants__["a" /* UserMessages */].PageModeAdd)
                _this.getSelectedRecord();
            else {
                _this.entity.setupProductDetailItemHierItemDetailEntity.selectedMeasurement = _this.getFirstItemDataFromContainer(_this.measurementList);
                _this.entity.setupProductDetailItemHierItemDetailEntity.dbLocationCode = _this.getFirstItemValueFromContainer(_this.measurementList);
                _this.isLoading = false;
            }
        }, function (error) { _this.isLoading = false; });
    };
    SetupProductDetailItemHierItemDetailComponent.prototype.setEntity = function () {
        this.entity.nodeId1 = this.productItemId;
        this.entity.nodeType = this.calledFrom;
        this.entity.flag = this.mode == __WEBPACK_IMPORTED_MODULE_5__common_constants__["a" /* UserMessages */].PageModeAdd ? this.ActionFlags.Add : this.ActionFlags.Update;
    };
    SetupProductDetailItemHierItemDetailComponent.prototype.getSelectedRecord = function () {
        var _this = this;
        this.service.SearchDataForDetail({ nodeId1: this.entity.nodeId1, nodeType: this.entity.nodeType }, this.controllerName).subscribe(function (result) {
            if (result.json().message.status)
                _this.setLocalvariables(result.json().entity);
            else
                _this.entity.setupProductDetailItemHierItemDetailEntity = [];
            _this.isLoading = false;
        }, function (error) { _this.isLoading = false; });
    };
    SetupProductDetailItemHierItemDetailComponent.prototype.setLocalvariables = function (resultEntity) {
        this.entity.setupProductDetailItemHierItemDetailEntity = resultEntity.setupProductDetailItemHierItemDetailEntity;
        this.entity.setupProductDetailItemHierItemDetailEntity.effectiveDate = this.ConvertToDateFormat(resultEntity.setupProductDetailItemHierItemDetailEntity.effectiveDateFormatted);
        this.entity.setupProductDetailItemHierItemDetailEntity.expirationDate = this.ConvertToDateFormat(resultEntity.setupProductDetailItemHierItemDetailEntity.expirationDateFormatted);
        this.entity.setupProductDetailItemHierItemDetailEntity.selectedMeasurement = this.getItemData(this.measurementList, this.entity.setupProductDetailItemHierItemDetailEntity.dbLocationCode, null);
        this.entity.setupProductDetailItemHierItemDetailEntity.selectedTerritory = this.getItemData(this.territoryList, this.entity.setupProductDetailItemHierItemDetailEntity.animationTemplateId, null);
        this.entity.setupProductDetailItemHierItemDetailEntity.distPercent = this.entity.setupProductDetailItemHierItemDetailEntity.distPercent == null ? null : (this.entity.setupProductDetailItemHierItemDetailEntity.distPercent * 100);
    };
    SetupProductDetailItemHierItemDetailComponent.prototype.onChangeAutoComplete = function (value, source) {
        switch (source) {
            case "territory":
                this.entity.setupProductDetailItemHierItemDetailEntity.selectedTerritory = this.getItemData(this.territoryList, value, null);
                this.entity.setupProductDetailItemHierItemDetailEntity.animationTemplateId = value;
                break;
            case "measurement":
                this.entity.setupProductDetailItemHierItemDetailEntity.selectedMeasurement = this.getItemData(this.measurementList, value, null);
                this.entity.setupProductDetailItemHierItemDetailEntity.dbLocationCode = value;
                break;
            default: break;
        }
    };
    SetupProductDetailItemHierItemDetailComponent.prototype.onChangeDate = function (value, source) {
        switch (source) {
            case "effectiveDate":
                this.entity.setupProductDetailItemHierItemDetailEntity.effectiveDate = value;
                this.entity.setupProductDetailItemHierItemDetailEntity.effectiveDateFormatted = value ? this.ConvertToStringDateFormatFullLength(value) : null;
                break;
            case "expirationDate":
                this.entity.setupProductDetailItemHierItemDetailEntity.expirationDate = value;
                this.entity.setupProductDetailItemHierItemDetailEntity.expirationDateFormatted = value ? this.ConvertToStringDateFormatFullLength(value) : null;
                break;
            default: break;
        }
    };
    SetupProductDetailItemHierItemDetailComponent.prototype.onClearDate = function (source) {
        switch (source) {
            case "effectiveDate":
                this.entity.setupProductDetailItemHierItemDetailEntity.effectiveDate = this.entity.setupProductDetailItemHierItemDetailEntity.effectiveDateFormatted = null;
                break;
            case "expirationDate":
                this.entity.setupProductDetailItemHierItemDetailEntity.expirationDate = this.entity.setupProductDetailItemHierItemDetailEntity.expirationDateFormatted = null;
                break;
            default: break;
        }
    };
    SetupProductDetailItemHierItemDetailComponent.prototype.onClickSave = function () {
        var _this = this;
        if (this.entity.setupProductDetailItemHierItemDetailEntity.animationRulesIndicator == true && this.entity.setupProductDetailItemHierItemDetailEntity.selectedTerritory == null) {
            this.showMessage("Please select an item from Animation Territory Percent").subscribe(function (result) {
                _this.setFocusAfterValidation("territoryLst");
            });
            return;
        }
        if (this.entity.setupProductDetailItemHierItemDetailEntity.effectiveDate && !this.isValidDateRange("Begin Date", this.entity.setupProductDetailItemHierItemDetailEntity.effectiveDate))
            return;
        if (this.entity.setupProductDetailItemHierItemDetailEntity.expirationDate && !this.isValidDateRange("End Date", this.entity.setupProductDetailItemHierItemDetailEntity.expirationDate))
            return;
        if (!this.validateDate(this.entity.setupProductDetailItemHierItemDetailEntity.expirationDateFormatted)) {
            if (this.entity.setupProductDetailItemHierItemDetailEntity.expirationDateFormatted == __WEBPACK_IMPORTED_MODULE_5__common_constants__["i" /* Formats */].DatePlaceHolder)
                this.entity.setupProductDetailItemHierItemDetailEntity.expirationDateFormatted = null;
            else {
                this.showMessage("Invalid End Date ").subscribe(function (result) {
                    _this.setFocusAfterValidation("expirationDate");
                });
                return;
            }
        }
        if (this.entity.setupProductDetailItemHierItemDetailEntity.effectiveDate != null && this.entity.setupProductDetailItemHierItemDetailEntity.expirationDate != null && this.entity.setupProductDetailItemHierItemDetailEntity.expirationDate < this.entity.setupProductDetailItemHierItemDetailEntity.effectiveDate) {
            this.showMessage(__WEBPACK_IMPORTED_MODULE_5__common_constants__["a" /* UserMessages */].ExpirationDateError).subscribe(function (result) {
                _this.setFocusAfterValidation("expirationDate");
            });
            return;
        }
        this.isLoading = true;
        this.entity.productId = this.productId;
        this.disableSaveButton = true;
        this.service.InsertUpdateData(this.entity, this.controllerName).subscribe(function (result) {
            _this.message = result.json();
            if (_this.message.status) {
                _this.message.primaryKey = _this.message.outParam[0].paramValue;
                _this.onSaveSuccess.emit(_this.message);
            }
            else
                _this.showMessage(_this.message.lastUserMessage, __WEBPACK_IMPORTED_MODULE_5__common_constants__["a" /* UserMessages */].showMessageTitle, _this.message.userMessages);
            _this.disableSaveButton = false;
            _this.isLoading = false;
        }, function (error) { this.isLoading = false; this.disableSaveButton = false; });
    };
    SetupProductDetailItemHierItemDetailComponent.prototype.closeChild = function () {
        this.onclickCancel.emit();
    };
    SetupProductDetailItemHierItemDetailComponent.prototype.onClickDelete = function () {
        var _this = this;
        if (this.mode == __WEBPACK_IMPORTED_MODULE_5__common_constants__["a" /* UserMessages */].PageModeDelete)
            this.showConfirmation('Do you want to delete the selected Item?').subscribe(function (result) {
                _this.confirmResult = result;
                if (_this.confirmResult.value) {
                    _this.isLoading = true;
                    _this.entity.productId = _this.productId;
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
    return SetupProductDetailItemHierItemDetailComponent;
}(__WEBPACK_IMPORTED_MODULE_2__common_base_component__["a" /* BaseComponent */]));
__decorate([
    __webpack_require__.i(__WEBPACK_IMPORTED_MODULE_0__angular_component__["i" /* Input */])('mode'),
    __metadata("design:type", Object)
], SetupProductDetailItemHierItemDetailComponent.prototype, "mode", void 0);
__decorate([
    __webpack_require__.i(__WEBPACK_IMPORTED_MODULE_0__angular_component__["i" /* Input */])('productId'),
    __metadata("design:type", Object)
], SetupProductDetailItemHierItemDetailComponent.prototype, "productId", void 0);
__decorate([
    __webpack_require__.i(__WEBPACK_IMPORTED_MODULE_0__angular_component__["i" /* Input */])('productItemId'),
    __metadata("design:type", Object)
], SetupProductDetailItemHierItemDetailComponent.prototype, "productItemId", void 0);
__decorate([
    __webpack_require__.i(__WEBPACK_IMPORTED_MODULE_0__angular_component__["i" /* Input */])('calledFrom'),
    __metadata("design:type", Object)
], SetupProductDetailItemHierItemDetailComponent.prototype, "calledFrom", void 0);
__decorate([
    __webpack_require__.i(__WEBPACK_IMPORTED_MODULE_0__angular_component__["j" /* Output */])('onSaveSuccess'),
    __metadata("design:type", Object)
], SetupProductDetailItemHierItemDetailComponent.prototype, "onSaveSuccess", void 0);
__decorate([
    __webpack_require__.i(__WEBPACK_IMPORTED_MODULE_0__angular_component__["j" /* Output */])('onDeleteSuccess'),
    __metadata("design:type", Object)
], SetupProductDetailItemHierItemDetailComponent.prototype, "onDeleteSuccess", void 0);
__decorate([
    __webpack_require__.i(__WEBPACK_IMPORTED_MODULE_0__angular_component__["j" /* Output */])('onclickCancel'),
    __metadata("design:type", Object)
], SetupProductDetailItemHierItemDetailComponent.prototype, "onclickCancel", void 0);
__decorate([
    __webpack_require__.i(__WEBPACK_IMPORTED_MODULE_0__angular_component__["i" /* Input */])('kpScrollHeight'),
    __metadata("design:type", Object)
], SetupProductDetailItemHierItemDetailComponent.prototype, "kpScrollHeight", void 0);
SetupProductDetailItemHierItemDetailComponent = __decorate([
    __webpack_require__.i(__WEBPACK_IMPORTED_MODULE_0__angular_component__["k" /* Component */])({
        selector: 'itemhieritemdetailres',
        template: __webpack_require__(1724),
        host: { '(window:resize)': 'onWindowResize($event)' }
    }),
    __metadata("design:paramtypes", [typeof (_a = typeof __WEBPACK_IMPORTED_MODULE_0__angular_component__["l" /* Router */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_0__angular_component__["l" /* Router */]) === "function" && _a || Object, typeof (_b = typeof __WEBPACK_IMPORTED_MODULE_3__providers_providers_component__["a" /* AuthenticationService */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_3__providers_providers_component__["a" /* AuthenticationService */]) === "function" && _b || Object, typeof (_c = typeof __WEBPACK_IMPORTED_MODULE_1__kendo_component__["j" /* DialogService */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_1__kendo_component__["j" /* DialogService */]) === "function" && _c || Object, typeof (_d = typeof __WEBPACK_IMPORTED_MODULE_4_ng2_toastr_ng2_toastr__["ToastsManager"] !== "undefined" && __WEBPACK_IMPORTED_MODULE_4_ng2_toastr_ng2_toastr__["ToastsManager"]) === "function" && _d || Object, typeof (_e = typeof __WEBPACK_IMPORTED_MODULE_0__angular_component__["m" /* ViewContainerRef */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_0__angular_component__["m" /* ViewContainerRef */]) === "function" && _e || Object, typeof (_f = typeof __WEBPACK_IMPORTED_MODULE_4_ng2_toastr_ng2_toastr__["ToastOptions"] !== "undefined" && __WEBPACK_IMPORTED_MODULE_4_ng2_toastr_ng2_toastr__["ToastOptions"]) === "function" && _f || Object, typeof (_g = typeof __WEBPACK_IMPORTED_MODULE_3__providers_providers_component__["b" /* ParisDBService */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_3__providers_providers_component__["b" /* ParisDBService */]) === "function" && _g || Object, typeof (_h = typeof __WEBPACK_IMPORTED_MODULE_3__providers_providers_component__["c" /* AutocompleteService */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_3__providers_providers_component__["c" /* AutocompleteService */]) === "function" && _h || Object])
], SetupProductDetailItemHierItemDetailComponent);

var Entity = (function () {
    function Entity() {
        this.setupProductDetailItemHierItemDetailEntity = new SetupProductDetailItemHierItemDetailEntity();
    }
    return Entity;
}());
var SetupProductDetailItemHierItemDetailEntity = (function () {
    function SetupProductDetailItemHierItemDetailEntity() {
        this.distPercent = 100;
        this.animationRulesIndicator = false;
    }
    return SetupProductDetailItemHierItemDetailEntity;
}());
var _a, _b, _c, _d, _e, _f, _g, _h;


/***/ }),

/***/ 1719:
/***/ (function(module, exports) {

module.exports = "<div [style.height.px]=\"treeViewHeight\" class=\"tree-vert-scroll\">\r\n    <div class=\"row\">\r\n        <div class=\"col-xs-12\">\r\n            <div class=\"fix-panel\">\r\n                <treeviewkendo *ngIf=\"treeEntity?.treeNodes\" [treeNodes]=\"treeEntity.treeNodes\" [config]=\"treeconfig\" [(expandedNodeKeys)]=\"treeEntity.expandedKeys\"\r\n                               [(selectedNodeKeys)]=\"treeEntity.selectedKeys\" (onSelectNode)=\"onTreeNodeSelect($event)\" (ondblClickNode)=\"onTreeNodeSelect($event)\"\r\n                               [expandAllTreeNode]=\"treeEntity.expandAllNodes\" (onExpandAllNodeClick)=\"onTreeNodeExpand($event)\"\r\n                               [checkableSetting]=\"checkableSetting\"></treeviewkendo>\r\n            </div>\r\n        </div>\r\n    </div>\r\n</div>\r\n<loader *ngIf=\"isLoading\"></loader>\r\n";

/***/ }),

/***/ 1720:
/***/ (function(module, exports) {

module.exports = "<div class=\"row\">\r\n    <div class=\"natural-source\" #naturalSource>\r\n        <div class=\"center-block ns-all-controls two-lvl-ctrl full-width btn-txt-grp cover-partial\">\r\n            <div class=\"lt-control\">\r\n                <div class=\"view-panel\">\r\n                    <div class=\"inline-control ex-marg all-top\">\r\n                        <div class=\"inline-group\" *ngIf=\"selectedProduct?.type=='TITLE'\">\r\n                            <div class=\"form-group\">\r\n                                <strong class=\"vp-title\">Product Title:  </strong>\r\n                                <p class=\"vp-value\">{{selectedProduct?.productTitle}}</p>\r\n                            </div>\r\n                        </div>\r\n                        <ng-container *ngIf=\"selectedProduct?.type!='TITLE'\">\r\n                            <div class=\"inline-group\">\r\n                                <div class=\"form-group\">\r\n                                    <strong class=\"vp-title\">Series Title:  </strong>\r\n                                    <p class=\"vp-value\">{{selectedProduct?.seriesTitle}}</p>\r\n                                </div>\r\n                            </div>\r\n                            <div class=\"inline-group\" *ngIf=\"selectedProduct?.mpmNumber.substring(0,1) == '2' || selectedProduct?.mpmNumber.substring(0,1) == '3'\">\r\n                                <div class=\"form-group\">\r\n                                    <strong class=\"vp-title\">Season Title:</strong>\r\n                                    <p class=\"vp-value\"> {{selectedProduct?.seasonTitle}} </p>\r\n                                </div>\r\n                            </div>\r\n                            <div class=\"inline-group\" *ngIf=\"selectedProduct?.mpmNumber.substring(0,1) == '3'\">\r\n                                <div class=\"form-group\">\r\n                                    <strong class=\"vp-title\">Episode Title:</strong>\r\n                                    <p class=\"vp-value\"> {{selectedProduct?.episodeTitle}} </p>\r\n                                </div>\r\n                            </div>\r\n                        </ng-container>\r\n                        <div class=\"inline-group\">\r\n                            <div class=\"form-group\">\r\n                                <strong class=\"vp-title\">Product Type:</strong>\r\n                                <p class=\"vp-value\"> {{selectedProduct?.productType}} </p>\r\n                            </div>\r\n                        </div>\r\n                        <div class=\"inline-group\">\r\n                            <div class=\"form-group\">\r\n                                <strong class=\"vp-title\">MPM Number: </strong>\r\n                                <p class=\"vp-value\"> {{ selectedProduct?.mpmNumber}} </p>\r\n                            </div>\r\n                        </div>\r\n                        <ng-content select=\"[cp-extra-control-1]\"></ng-content>\r\n                    </div>\r\n                </div>\r\n            </div>\r\n            <div class=\"rt-control ns-rt-shadow\">\r\n                <div class=\"btn-txt-grp\">\r\n                    <ng-content select=\"[cp-menu]\">\r\n                    </ng-content>\r\n                    &nbsp;\r\n                    <div class=\"rt-control\">\r\n                        <button *ngIf=\"isSearchRequired\" kendoButton [icon]=\"'find-and-replace'\" [primary]=\"true\" (click)=\"openFlyoffSearch()\" class=\"ns-btn align-mc float-none\" [disabled]=\"isDisabled\"> </button>\r\n                    </div>\r\n                </div>\r\n            </div>\r\n        </div>\r\n    </div>\r\n</div>\r\n<loader *ngIf=\"isLoading\"></loader>\r\n";

/***/ }),

/***/ 1721:
/***/ (function(module, exports) {

module.exports = "<div class=\"kendo-panel-body view-panel\" [style.height.px]=\"kpScrollHeight\">\r\n    <div class=\"fix-panel\" *ngIf=\"mode== 'View'|| mode== 'Delete'\">\r\n        <div class=\"row\">\r\n            <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                <div class=\"form-group\">\r\n                    <strong class=\"vp-title\">Item:</strong>\r\n                    <p class=\"vp-value\">{{entity.setupProductDetailItemHierDefinitionEntity.defItemCode}}</p>\r\n                </div>\r\n            </div>\r\n        </div>\r\n        <h5 class=\"h5\"> <span> Definition Item Maintenance </span></h5>\r\n        <div class=\"row\">\r\n            <div class=\"col-xs-12 col-md-6 col-lg-4\">\r\n                <div class=\"form-group control-inline-row\">\r\n                    <label class=\"control radio-inline\">\r\n                        Item Type:\r\n                    </label>\r\n                    <label class=\"control control-radio radio-inline\">\r\n                        Revenue\r\n                        <input type=\"radio\" name=\"revenueIndicator\" [(ngModel)]=\"entity.setupProductDetailItemHierDefinitionEntity.itemTypeIndicator\" [disabled]=\"true\" [value]=\"1\" />\r\n                        <div class=\"control-indicator\"></div>\r\n                    </label>\r\n                    <label class=\"control control-radio radio-inline\">\r\n                        Expense\r\n                        <input type=\"radio\" name=\"revenueIndicator\" [(ngModel)]=\"entity.setupProductDetailItemHierDefinitionEntity.itemTypeIndicator\" [disabled]=\"true\" [value]=\"0\" />\r\n                        <div class=\"control-indicator\"></div>\r\n                    </label>\r\n                </div>\r\n            </div>\r\n            <div class=\"col-xs-12 col-md-4\">\r\n                <div class=\"form-group\">\r\n                    <strong class=\"vp-title\">Distribution Pct:</strong>\r\n                    <p class=\"vp-value\">{{entity.setupProductDetailItemHierDefinitionEntity.distPercentageFormatted}}</p>\r\n                </div>\r\n            </div>\r\n        </div>\r\n    </div>\r\n    <div class=\"ad-ed-panel\" *ngIf=\"mode== 'Add'|| mode== 'Edit'\">\r\n        <div class=\"row\">\r\n            <div class=\"col-xs-12 col-sm-6 col-md-3\" *ngIf=\"mode== 'Add'\">\r\n                <div class=\"form-group\">\r\n                    <strong class=\"vp-title\">Item:</strong>\r\n                    <p class=\"vp-value\">{{entity.setupProductDetailItemHierDefinitionEntity.nodeParentDescription}}</p>\r\n                </div>\r\n            </div>\r\n            <div class=\"col-xs-12 col-sm-6 col-md-3\" *ngIf=\"mode != 'Add'\">\r\n                <div class=\"form-group\">\r\n                    <strong class=\"vp-title\">Item:</strong>\r\n                    <p class=\"vp-value\">{{entity.setupProductDetailItemHierDefinitionEntity.defItemCode}}</p>\r\n                </div>\r\n            </div>\r\n        </div>\r\n        <h5 class=\"h5\"> <span> Definition Item Maintenance </span></h5>    \r\n        <div class=\"row\">\r\n            <div class=\"col-xs-12 col-md-6 col-lg-4\">\r\n                <div class=\"form-group control-inline-row\">\r\n                    <label class=\"control radio-inline\">\r\n                        Item Type:\r\n                    </label>\r\n                    <label class=\"control control-radio radio-inline\">\r\n                        Revenue\r\n                        <input type=\"radio\" name=\"revenueIndicator\" [(ngModel)]=\"entity.setupProductDetailItemHierDefinitionEntity.itemTypeIndicator\" [value]=\"1\">\r\n                        <div class=\"control-indicator\"></div>\r\n                    </label>\r\n                    <label class=\"control control-radio radio-inline\">\r\n                        Expense\r\n                        <input type=\"radio\" name=\"revenueIndicator\" [(ngModel)]=\"entity.setupProductDetailItemHierDefinitionEntity.itemTypeIndicator\" [value]=\"0\">\r\n                        <div class=\"control-indicator\"></div>\r\n                    </label>\r\n                </div>\r\n            </div>\r\n            <div class=\"col-xs-12 col-md-4\">\r\n                <div class=\"form-group\">\r\n                    <div class=\"mask-text cust-widget cust-text-focus\">\r\n                        <span class=\"k-icon k-i-percent icon-placeholder\">\r\n                        </span>\r\n                        <kendo-numerictextbox [value]=\"entity.setupProductDetailItemHierDefinitionEntity.distPercentage\" [format]=\"'n6'\" [(ngModel)]=\"entity.setupProductDetailItemHierDefinitionEntity.distPercentage\"></kendo-numerictextbox>\r\n                        <label class=\"control-label\">Distribution Pct <span class=\"k-required\">*</span></label>\r\n                        <i class=\"bar\"></i>\r\n                    </div>\r\n                </div>\r\n            </div>\r\n        </div>\r\n        <ng-container *ngIf=\"mode== 'Add'\">\r\n            <h5 class=\"h5\"> <span> Definition Items List </span></h5>\r\n            <div class=\"row\">\r\n                <div class=\"col-xs-12\">\r\n                    <div class=\"fix-panel\">\r\n                        <gridviewcomplex *ngIf=\"gridData\" [data]=\"gridData\" [config]=\"config\" [columns]=\"GridModel\" [state]=\"state\" [selectAll]=\"'true'\" [(mySelection)]=\"mySelection\" (onMultiSelect)=\"onMultiselect($event)\" (resetFilter)=\"resetFilter()\" (dataStateChange)=\"dataStateChange($event)\"></gridviewcomplex>\r\n                    </div>\r\n                </div>\r\n            </div>\r\n            <h5 class=\"h5\"> <span>  Item List </span></h5>\r\n            <div class=\"row\">\r\n                <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                    <div class=\"form-group\">\r\n                        <div class=\"mask-text data-clear-button\">\r\n                            <input type=\"text\" name=\"glItemCode\" inputfocus [(ngModel)]=\"entity.setupProductDetailItemHierDefinitionEntity.itemCode\" readonly />\r\n                            <label class=\"control-label\">Item  Code</label>\r\n                            <span class=\"k-icon k-clear-value k-i-close\" title=\"clear\" (click)=\"clearFlyOffSearch($event)\"></span>\r\n                            <span class=\"cust-side-btn \" (click)=\"openFlyoffSearch()\" title=\"Flyoff Search\">\r\n                                <span class=\"k-icon k-i-find-and-replace\"></span>\r\n                            </span>\r\n                            <i class=\"bar\"></i>\r\n                        </div>\r\n                    </div>\r\n                </div>\r\n            </div>\r\n            <div class=\"row\">\r\n                <div class=\"col-xs-12\">\r\n                    <strong *ngIf=\"!treeEntity?.treeNodes\" class=\"vp-title\">Please select an Item Code</strong>\r\n                    <treeviewkendo *ngIf=\"treeEntity?.treeNodes\" [treeNodes]=\"treeEntity.treeNodes\" [config]=\"treeconfig\" [isDashed]=\"'true'\" [(expandedNodeKeys)]=\"treeEntity.expandedKeys\"\r\n                                   [(selectedNodeKeys)]=\"treeEntity.selectedKeys\" (oncheckedKeysChange)=\"onCheckedKeysChange($event)\" [expandAllTreeNode]=\"treeEntity.expandAllNodes\" (onExpandAllNodeClick)=\"onTreeNodeExpand($event)\"\r\n                                   [checkableSetting]=\"checkableSetting\" [requireSelectAll]=\"'true'\" (onSelectAllNodeClick)=\"onClickSelectAll($event)\" [(checkedNodeKeys)]=\"entity.checkedNodes\"></treeviewkendo>\r\n                </div>\r\n            </div>\r\n        </ng-container>\r\n    </div>\r\n</div>\r\n<div class=\"kendo-panel-footer text-right\" *ngIf=\"mode== 'View'|| mode== 'Delete'\">\r\n    <deletecancelbuttonpanel *ngIf=\"mode== 'Delete'\" (onOkClick)=\"onClickDelete()\" (onCancelClick)=\"closeChild()\"></deletecancelbuttonpanel>\r\n</div>\r\n<div class=\"kendo-panel-footer text-right\" *ngIf=\"mode== 'Add' || mode== 'Edit'\">\r\n    <savecancelbuttonpanel [disableSaveButton]=\"!entity.setupProductDetailItemHierDefinitionEntity.distPercentage || disableSaveButton\" (onSaveClick)=\"onClickSave()\" (onCancelClick)=\"closeChild()\"></savecancelbuttonpanel>\r\n</div>\r\n<kendo-dialog title=\"Select Item\" *ngIf=\"isOpenSearch\" (close)=\"closeSearch()\" class=\"cust-kendo-dialog edit-dialog lg-dialog\" [ngDraggable]=\"draggable\" [handle]=\"myHandle\">\r\n    <div class=\"dlg-draggable \" #myHandle>\r\n    </div>\r\n    <glitemcodesearch [GLIndicator]=\"'G'\" *ngIf=\"isOpenSearch\" (ondblClickGLItemRow)=\"ondblClickflyoff($event)\" (onselGLItemRow)=\"onClickflyoff($event)\" [calledFrom]=\"'Residuals'\"></glitemcodesearch>\r\n    <div class=\"cust-kendo-dialog-buttons\">\r\n        <div class=\"text-right\">\r\n            <button class=\"k-button k-primary\" (click)=\"onFlyOffOk()\">OK</button>\r\n            <button class=\"k-button\" (click)=\"closeSearch()\">Cancel</button>\r\n        </div>\r\n    </div>\r\n</kendo-dialog>\r\n<loader *ngIf=\"isLoading\"></loader>\r\n\r\n\r\n";

/***/ }),

/***/ 1722:
/***/ (function(module, exports) {

module.exports = "<div class=\"kendo-panel-body view-panel\" [style.height.px]=\"kpScrollHeight\">\r\n    <div class=\"fix-panel\" *ngIf=\"mode== 'View'|| mode== 'Delete'\">\r\n        <div class=\"row\">\r\n            <div class=\"col-xs-12 col-sm-6\">\r\n                <div class=\"form-group\">\r\n                    <strong class=\"vp-title\">Item Code:</strong>\r\n                    <p class=\"vp-value\">{{searchModel.itemCode}}</p>\r\n                </div>\r\n            </div>\r\n        </div>\r\n        <h5 class=\"h5\"> <span> Includes / Excludes - General </span></h5>\r\n        <div class=\"row\">\r\n            <div class=\"col-xs-12\">\r\n                <div class=\"form-grop control-inline-row\">\r\n                    <label class=\"control control-radio radio-inline\">\r\n                        Include\r\n                        <input type=\"radio\" name=\"includeIndicator\" [(ngModel)]=\"entity.setupProductDetailItemHierIncExcEntity.excludeIndicator\" [disabled]=\"true\" [value]=\"0\" />\r\n                        <div class=\"control-indicator\"></div>\r\n                    </label>\r\n                    <label class=\"control control-radio radio-inline\">\r\n                        Exclude\r\n                        <input type=\"radio\" name=\"includeIndicator\" [(ngModel)]=\"entity.setupProductDetailItemHierIncExcEntity.excludeIndicator\" [disabled]=\"true\" [value]=\"1\" />\r\n                        <div class=\"control-indicator\"></div>\r\n                    </label>\r\n                </div>\r\n            </div>\r\n        </div>\r\n        <div class=\"row\">\r\n            <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                <div class=\"form-group\">\r\n                    <strong class=\"vp-title\">Description:</strong>\r\n                    <p class=\"vp-value\">{{entity.setupProductDetailItemHierIncExcEntity.excludeDescription}}</p>\r\n                </div>\r\n            </div>\r\n            <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                <div class=\"form-group\">\r\n                    <strong class=\"vp-title\">Market:</strong>\r\n                    <p class=\"vp-value\">{{entity.setupProductDetailItemHierIncExcEntity.marketGroupDesc}}</p>\r\n                </div>\r\n            </div>\r\n            <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                <div class=\"form-group\">\r\n                    <strong class=\"vp-title\">Territory:</strong>\r\n                    <p class=\"vp-value\">{{entity.setupProductDetailItemHierIncExcEntity.selectedTerritoryName}}</p>\r\n                </div>\r\n            </div>\r\n            <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                <div class=\"form-group\">\r\n                    <strong class=\"vp-title\">Financial Sources:</strong>\r\n                    <p class=\"vp-value\">{{entity.setupProductDetailItemHierIncExcEntity.financialSourceDesc}}</p>\r\n                </div>\r\n            </div>\r\n        </div>\r\n        <div class=\"row\">\r\n            <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                <div class=\"form-group\">\r\n                    <strong class=\"vp-title\">Dist Channel :</strong>\r\n                    <p class=\"vp-value\">{{entity.setupProductDetailItemHierIncExcEntity.distChannelDesc}}</p>\r\n                </div>\r\n            </div>\r\n            <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                <div class=\"form-group\">\r\n                    <strong class=\"vp-title\">Label:</strong>\r\n                    <p class=\"vp-value\">{{entity.setupProductDetailItemHierIncExcEntity.labelDesc}}</p>\r\n                </div>\r\n            </div>\r\n            <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                <div class=\"form-group\">\r\n                    <strong class=\"vp-title\">License Source :</strong>\r\n                    <p class=\"vp-value\">{{entity.setupProductDetailItemHierIncExcEntity.dataOriginDesc}}</p>\r\n                </div>\r\n            </div>\r\n        </div>\r\n    </div>\r\n    <div class=\"ad-ed-panel\" *ngIf=\"mode== 'Add' || mode== 'Edit'\">\r\n        <div class=\"row\">\r\n            <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                <div class=\"form-group\">\r\n                    <strong class=\"vp-title\">Item Code:</strong>\r\n                    <p class=\"vp-value\">{{searchModel.itemCode}}</p>\r\n                </div>\r\n            </div>\r\n        </div>\r\n        <h5 class=\"h5\"> <span> Includes / Excludes - General </span></h5>\r\n        <div class=\"row\">\r\n            <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                <div class=\"form-group\">\r\n                    <label class=\"control control-radio radio-inline\">\r\n                        Include\r\n                        <input type=\"radio\" name=\"includeIndicator\" [(ngModel)]=\"entity.setupProductDetailItemHierIncExcEntity.excludeIndicator\" [value]=\"0\">\r\n                        <div class=\"control-indicator\"></div>\r\n                    </label>\r\n                </div>\r\n            </div>\r\n            <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                <div class=\"form-group\">\r\n                    <label class=\"control control-radio radio-inline\">\r\n                        Exclude\r\n                        <input type=\"radio\" name=\"includeIndicator\" [(ngModel)]=\"entity.setupProductDetailItemHierIncExcEntity.excludeIndicator\" [value]=\"1\">\r\n                        <div class=\"control-indicator\"></div>\r\n                    </label>\r\n                </div>\r\n            </div>\r\n        </div>\r\n        <div class=\"row\">\r\n            <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                <div class=\"form-group\">\r\n                    <div class=\"mask-text\">\r\n                        <input name=\"Description\" type=\"text\" #includeexcludeItemName=\"ngModel\" [(ngModel)]=\"entity.setupProductDetailItemHierIncExcEntity.excludeDescription\" inputfocus maxlength=\"60\" required />\r\n                        <label class=\"control-label\">Description <span class=\"k-required\">*</span></label>\r\n                        <i class=\"bar\"></i>\r\n                    </div>\r\n                </div>\r\n            </div>\r\n            <div class=\"col-xs-12 col-sm-6 col-md-3 \">\r\n                <div class=\"form-group\">\r\n                    <div class=\"mask-text\">\r\n                        <autocompletelist name=\"marketGroup\" [(AutodataSource)]=\"autoDataSource.marketGroupList\" [(selectedValue)]=\"entity.setupProductDetailItemHierIncExcEntity.marketGroupDesc\" (onValueChange)=\"onChangeAutoComplete($event,'marketGroup')\" [istoggle]=\"'true'\" [AutoReset]=\"'true'\" class=\"cust-widget\"></autocompletelist>\r\n                        <label class=\"control-label\">Market</label>\r\n                        <i class=\"bar\"></i>\r\n                    </div>\r\n                </div>\r\n            </div>\r\n            <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                <div class=\"form-group\">\r\n                    <div class=\"mask-text data-clear-button\">\r\n                        <input type=\"text\" name=\"TerritoryName\" #TerritoryName=\"ngModel\" [(ngModel)]=\"entity.setupProductDetailItemHierIncExcEntity.selectedTerritoryName\" readonly />\r\n                        <label class=\"control-label\" for=\"TerritoryName\"> Territory </label>\r\n                        <span class=\"cust-side-btn\" (click)=\"openFlyoffSearch()\" title=\"Flyoff Search\">\r\n                            <span class=\"k-icon k-i-find-and-replace\"></span>\r\n                        </span>\r\n                        <span class=\"k-icon k-clear-value k-i-close\" title=\"clear\" (click)=\"clearFlyOffSearch($event,'Territory')\">\r\n                        </span>\r\n                        <i class=\"bar\"></i>\r\n                    </div>\r\n                </div>\r\n            </div>\r\n            <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                <div class=\"form-group\">\r\n                    <div class=\"mask-text\">\r\n                        <autocompletelist [(AutodataSource)]=\"autoDataSource.financialSourcesList\" [(selectedValue)]=\"entity.setupProductDetailItemHierIncExcEntity.financialSourceDesc\" (onValueChange)=\"onChangeAutoComplete($event,'financialSources')\" [istoggle]=\"'true'\" [AutoReset]=\"'true'\" class=\"cust-widget\"></autocompletelist>\r\n                        <label class=\"control-label\">Financial Sources </label>\r\n                        <i class=\"bar\"></i>\r\n                    </div>\r\n                </div>\r\n            </div>\r\n        </div>\r\n        <div class=\"row\">\r\n            <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                <div class=\"form-group\">\r\n                    <div class=\"mask-text\">\r\n                        <autocompletelist [(AutodataSource)]=\"autoDataSource.distChannelList\" [(selectedValue)]=\"entity.setupProductDetailItemHierIncExcEntity.distChannelDesc\" (onValueChange)=\"onChangeAutoComplete($event,'distChannel')\" [istoggle]=\"'true'\" [AutoReset]=\"'true'\" class=\"cust-widget\"></autocompletelist>\r\n                        <label class=\"control-label\">Dist Channel</label>\r\n                        <i class=\"bar\"></i>\r\n                    </div>\r\n                </div>\r\n            </div>\r\n            <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                <div class=\"form-group\">\r\n                    <div class=\"mask-text\">\r\n                        <autocompletelist [(AutodataSource)]=\"autoDataSource.labelList\" [(selectedValue)]=\"entity.setupProductDetailItemHierIncExcEntity.labelDesc\" (onValueChange)=\"onChangeAutoComplete($event,'label')\" [istoggle]=\"'true'\" [AutoReset]=\"'true'\" class=\"cust-widget\"></autocompletelist>\r\n                        <label class=\"control-label\">Label </label>\r\n                        <i class=\"bar\"></i>\r\n                    </div>\r\n                </div>\r\n            </div>\r\n            <div class=\"col-xs-12 col-sm-6 col-md-3 \">\r\n                <div class=\"form-group\">\r\n                    <div class=\"mask-text data-clear-button\">\r\n                        <input type=\"text\" name=\"DataSourceOrigin\" #DataSource=\"ngModel\" inputfocus [(ngModel)]=\"entity.setupProductDetailItemHierIncExcEntity.dataOriginDesc\" readonly />\r\n                        <label class=\"control-label\" for=\"DataSource\">License Source  </label>\r\n                        <span class=\"cust-side-btn\" (click)=\"openFlyoffSearch()\" title=\"Flyoff Search\" [class.disable-flyoff]=\"true\">\r\n                            <span class=\"k-icon k-i-find-and-replace\"></span>\r\n                        </span>\r\n                        <span class=\"k-icon k-clear-value k-i-close\" title=\"clear\" (click)=\"clearFlyOffSearch($event)\">\r\n                        </span>\r\n                        <i class=\"bar\"></i>\r\n                    </div>\r\n                </div>\r\n            </div>\r\n        </div>\r\n    </div>\r\n</div>\r\n<div class=\"kendo-panel-footer text-right\" *ngIf=\"mode== 'View'|| mode== 'Delete'\">\r\n    <deletecancelbuttonpanel *ngIf=\"mode== 'Delete'\" (onOkClick)=\"onClickDelete()\" (onCancelClick)=\"closeChild()\"></deletecancelbuttonpanel>\r\n</div>\r\n<div class=\"kendo-panel-footer text-right\" *ngIf=\"mode== 'Add' || mode== 'Edit'\">\r\n    <savecancelbuttonpanel [disableSaveButton]=\"!entity.setupProductDetailItemHierIncExcEntity.excludeDescription||disableSaveButton\" (onSaveClick)=\"onClickSave()\" (onCancelClick)=\"closeChild()\"></savecancelbuttonpanel>\r\n</div>\r\n<kendo-dialog title=\"Search Detail\" *ngIf=\"isOpenSearch\" (close)=\"closeSearch()\" class=\"cust-kendo-dialog edit-dialog lg-dialog\" [ngDraggable]=\"draggable\" [handle]=\"myHandle\">\r\n    <div class=\"dlg-draggable \" #myHandle>\r\n    </div>\r\n    <div class=\"cust-kendo-content minHeight\">\r\n        <territorycodesearch *ngIf=\"isOpenSearch\" [selectedNode]=\"selectedNode\" (onDestinationNodeClick)=\"onClickflyoff($event)\" (onDestinationRootNodeSelected)=\"onClickflyoff($event)\" [calledFromFlyOff]=\"calledFromFlyOff\"></territorycodesearch>\r\n    </div>\r\n    <div class=\"cust-kendo-dialog-buttons\">\r\n        <div class=\"text-right\">\r\n            <button class=\"k-button k-primary\" (click)=\"onFlyOffOk()\">OK</button>\r\n            <button class=\"k-button\" (click)=\"closeSearch()\">Cancel</button>\r\n        </div>\r\n    </div>\r\n</kendo-dialog>\r\n<loader *ngIf=\"isLoading\"></loader>\r\n";

/***/ }),

/***/ 1723:
/***/ (function(module, exports) {

module.exports = "<div class=\"kendo-panel-body view-panel\" [style.height.px]=\"kpScrollHeight\">\r\n    <div class=\"fix-panel\" *ngIf=\"mode== 'View'\">\r\n        <div class=\"row\">\r\n            <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                <div class=\"form-group\">\r\n                    <strong class=\"vp-title\">Item Code :</strong>\r\n                    <p class=\"vp-value\">{{searchModel?.itemCode}}</p>\r\n                </div>\r\n            </div>\r\n        </div>\r\n        <h5 class=\"h5\"> <span>Adjustment</span></h5>\r\n        <div class=\"row\">\r\n            <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                <div class=\"form-group\">\r\n                    <strong class=\"vp-title\">Market:</strong>\r\n                    <p class=\"vp-value\">{{entity.setupProductDetailItemHierAdjustmentDetailEntity.selectedMarket}}</p>\r\n                </div>\r\n            </div>\r\n            <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                <div class=\"form-group\">\r\n                    <strong class=\"vp-title\">Territory:</strong>\r\n                    <p class=\"vp-value\">{{entity.setupProductDetailItemHierAdjustmentDetailEntity.territoryName}}</p>\r\n                </div>\r\n            </div>\r\n            <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                <div class=\"form-group\">\r\n                    <strong class=\"vp-title\">Financial Sources:</strong>\r\n                    <p class=\"vp-value\">{{entity.setupProductDetailItemHierAdjustmentDetailEntity.selectedFinancialSource}}</p>\r\n                </div>\r\n            </div>\r\n            <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                <div class=\"form-group\">\r\n                    <strong class=\"vp-title\">Dist Channel  :</strong>\r\n                    <p class=\"vp-value\">{{entity.setupProductDetailItemHierAdjustmentDetailEntity.selectedDistribution}}</p>\r\n                </div>\r\n            </div>\r\n        </div>\r\n        <div class=\"row\">\r\n            <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                <div class=\"form-group\">\r\n                    <strong class=\"vp-title\">Label :</strong>\r\n                    <p class=\"vp-value\">{{entity.setupProductDetailItemHierAdjustmentDetailEntity.selectedLabel}}</p>\r\n                </div>\r\n            </div>\r\n            <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                <div class=\"form-group\">\r\n                    <strong class=\"vp-title\">License Source : </strong>\r\n                    <p class=\"vp-value\">{{entity.setupProductDetailItemHierAdjustmentDetailEntity.DataOriginDesc}}</p>\r\n                </div>\r\n            </div>\r\n            <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                <div class=\"form-group\">\r\n                    <strong class=\"vp-title\">Begin Date:</strong>\r\n                    <p class=\"vp-value\">{{entity.setupProductDetailItemHierAdjustmentDetailEntity.effectiveDateFormatted}}</p>\r\n                </div>\r\n            </div>\r\n            <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                <div class=\"form-group\">\r\n                    <strong class=\"vp-title\">End Date:</strong>\r\n                    <p class=\"vp-value\">{{entity.setupProductDetailItemHierAdjustmentDetailEntity.expirationDateFormatted}}</p>\r\n                </div>\r\n            </div>\r\n        </div>\r\n        <div class=\"row\">\r\n            <div class=\"col-xs-12 col-md-3\">\r\n                <strong class=\"vp-title\">Amount:</strong>\r\n                <p class=\"vp-value\">{{entity.setupProductDetailItemHierAdjustmentDetailEntity.adjustmentAmt}}</p>\r\n            </div>\r\n            <div class=\"col-xs-12 col-md-3\">\r\n                <strong class=\"vp-title\">Comments:</strong>\r\n                <p class=\"vp-value\">{{entity.setupProductDetailItemHierAdjustmentDetailEntity.comments}}</p>\r\n            </div>\r\n        </div>\r\n    </div>\r\n    <div class=\"ad-ed-panel\" *ngIf=\"mode == 'Add'\">\r\n        <div class=\"row\">\r\n            <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                <div class=\"form-group\">\r\n                    <strong class=\"vp-title\">Item Code :</strong>\r\n                    <p class=\"vp-value\">{{searchModel?.itemCode}}</p>\r\n                </div>\r\n            </div>\r\n        </div>\r\n        <h5 class=\"h5\"> <span>Adjustment</span></h5>\r\n        <div class=\"row\">\r\n            <div class=\"col-xs-12 col-md-3\">\r\n                <div class=\"form-group\">\r\n                    <div class=\"mask-text\">\r\n                        <autocompletelist [(AutodataSource)]=\"autoDataSource.marketCodeList\" [(selectedValue)]=\"entity.setupProductDetailItemHierAdjustmentDetailEntity.selectedMarket\" (onValueChange)=\"onChangeAutoComplete($event,'market')\" [istoggle]=\"'true'\" [AutoReset]=\"'true'\" class=\"cust-widget\"></autocompletelist>\r\n                        <label class=\"control-label\"> Market <span class=\"k-required\"> * </span>  </label>\r\n                        <i class=\"bar\"></i>\r\n                    </div>\r\n                </div>\r\n            </div>\r\n            <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                <div class=\"form-group\">\r\n                    <div class=\"mask-text data-clear-button\">\r\n                        <input type=\"text\" name=\"Territory\" [(ngModel)]=\"entity.setupProductDetailItemHierAdjustmentDetailEntity.territoryName\" inputfocus readonly />\r\n                        <label class=\"control-label\" for=\"Territory\"> Territory <span class=\"k-required\"> * </span> </label>\r\n                        <span class=\"k-icon k-clear-value k-i-close\" title=\"clear\" (click)=\"postClearFlyOffSearch($event)\">\r\n                        </span>\r\n                        <span class=\"cust-side-btn\" (click)=\"openFlyoffSearch()\" title=\"Flyoff Search\">\r\n                            <span class=\"k-icon k-i-find-and-replace\"></span>\r\n                        </span>\r\n                        <i class=\"bar\"></i>\r\n                    </div>\r\n                </div>\r\n            </div>\r\n            <div class=\"col-xs-12 col-md-3\">\r\n                <div class=\"form-group\">\r\n                    <div class=\"mask-text\">\r\n                        <autocompletelist [(AutodataSource)]=\"autoDataSource.financialSourcesList\" [(selectedValue)]=\"entity.setupProductDetailItemHierAdjustmentDetailEntity.selectedFinancialSource\" (onValueChange)=\"onChangeAutoComplete($event,'financialSource')\" [istoggle]=\"'true'\" [AutoReset]=\"'true'\" class=\"cust-widget\"></autocompletelist>\r\n                        <label class=\"control-label\"> Financial Sources <span class=\"k-required\"> * </span>  </label>\r\n                        <i class=\"bar\"></i>\r\n                    </div>\r\n                </div>\r\n            </div>\r\n            <div class=\"col-xs-12 col-md-3\">\r\n                <div class=\"form-group\">\r\n                    <div class=\"mask-text\">\r\n                        <autocompletelist [(AutodataSource)]=\"autoDataSource.distributionChannelList\" [(selectedValue)]=\"entity.setupProductDetailItemHierAdjustmentDetailEntity.selectedDistribution\" (onValueChange)=\"onChangeAutoComplete($event,'disributionChannel')\" [istoggle]=\"'true'\" [AutoReset]=\"'true'\" class=\"cust-widget\"></autocompletelist>\r\n                        <label class=\"control-label\"> Dist Channel </label>\r\n                        <i class=\"bar\"></i>\r\n                    </div>\r\n                </div>\r\n            </div>\r\n        </div>\r\n        <div class=\"row\">\r\n            <div class=\"col-xs-12 col-md-3\">\r\n                <div class=\"form-group\">\r\n                    <div class=\"mask-text\">\r\n                        <autocompletelist [(AutodataSource)]=\"autoDataSource.labelList\" [(selectedValue)]=\"entity.setupProductDetailItemHierAdjustmentDetailEntity.selectedLabel\" (onValueChange)=\"onChangeAutoComplete($event,'label')\" [istoggle]=\"'true'\" [AutoReset]=\"'true'\" class=\"cust-widget\"></autocompletelist>\r\n                        <label class=\"control-label\"> Label </label>\r\n                        <i class=\"bar\"></i>\r\n                    </div>\r\n                </div>\r\n            </div>\r\n            <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                <div class=\"form-group\">\r\n                    <div class=\"mask-text data-clear-button\">\r\n                        <input type=\"text\" name=\"license\" [(ngModel)]=\"entity.setupProductDetailItemHierAdjustmentDetailEntity.dataOriginDesc\" inputfocus readonly />\r\n                        <label class=\"control-label\" for=\"license\"> License Source </label>\r\n                        <span class=\"k-icon k-clear-value k-i-close\" title=\"clear\">\r\n                        </span>\r\n                        <span class=\"cust-side-btn\" title=\"Flyoff Search\" [class.disable-flyoff]=\"true\">\r\n                            <span class=\"k-icon k-i-find-and-replace\"></span>\r\n                        </span>\r\n                        <i class=\"bar\"></i>\r\n                    </div>\r\n                </div>\r\n            </div>\r\n            <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                <div class=\"form-group\">\r\n                    <div class=\"mask-text cust-text-focus\">\r\n                        <datepicker name=\"beginDate\" id=\"beginDate\" [(datepickerValue)]=\"entity.setupProductDetailItemHierAdjustmentDetailEntity.effectiveDate\" (onClear)=\"onClearDate('effectiveDate')\" (onChange)=\"onChangeDate($event,'effectiveDate')\" [(ngModel)]=\"entity.setupProductDetailItemHierAdjustmentDetailEntity.effectiveDateFormatted\" ngDefaultControl class=\" cust-widget\" required></datepicker>\r\n                        <label class=\"control-label\"> Begin Date <span class=\"k-required\"> * </span>  </label>\r\n                        <i class=\"bar\"></i>\r\n                    </div>\r\n                </div>\r\n            </div>\r\n            <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                <div class=\"form-group\">\r\n                    <div class=\"mask-text cust-text-focus\">\r\n                        <datepicker name=\"expirationDate\" id=\"expirationDate\" [(datepickerValue)]=\"entity.setupProductDetailItemHierAdjustmentDetailEntity.expirationDate\" (onClear)=\"onClearDate('expirationDate')\" (onChange)=\"onChangeDate($event,'expirationDate')\" [(ngModel)]=\"entity.setupProductDetailItemHierAdjustmentDetailEntity.expirationDateFormatted\" ngDefaultControl class=\" cust-widget\"></datepicker>\r\n                        <label class=\"control-label\"> End Date </label>\r\n                        <i class=\"bar\"></i>\r\n                    </div>\r\n                </div>\r\n            </div>\r\n        </div>\r\n        <div class=\"row\">\r\n            <div class=\"col-xs-12 col-sm-3 col-md-3\">\r\n                <div class=\"form-group\">\r\n                    <div class=\"mask-text cust-widget cust-text-focus\">\r\n                        <kendo-numerictextbox name=\"Amount\" [format]=\"'n2'\" [value]=\"entity.setupProductDetailItemHierAdjustmentDetailEntity.adjustmentAmount\" [(ngModel)]=\"entity.setupProductDetailItemHierAdjustmentDetailEntity.adjustmentAmount\" inputfocus></kendo-numerictextbox>\r\n                        <label class=\"control-label\" for=\"Amount\"> Amount <span class=\"k-required\"> * </span>  </label>\r\n                        <i class=\"bar\"></i>\r\n                    </div>\r\n                </div>\r\n            </div>\r\n            <div class=\"col-xs-12 col-md-3\">\r\n                <div class=\"form-group\">\r\n                    <div class=\"mask-text\">\r\n                        <textarea rows=\"3\" id=\"Comments\" [(ngModel)]=\"entity.setupProductDetailItemHierAdjustmentDetailEntity.comments\" name=\"Comments\" maxlength=\"256\" inputfocus></textarea>\r\n                        <label class=\"control-label\"> Comments <span class=\"k-required\"> * </span> </label>\r\n                        <i class=\"bar\"></i>\r\n                    </div>\r\n                </div>\r\n            </div>\r\n        </div>\r\n        <h5 class=\"h5\"> <span>Optional Work Area</span></h5>\r\n        <div class=\"row\">\r\n            <div class=\"col-xs-12 col-sm-3 col-md-3\">\r\n                <div class=\"form-group\">\r\n                    <div class=\"mask-text cust-widget cust-text-focus\">\r\n                        <kendo-numerictextbox name=\"amountOnFile\" [format]=\"'n2'\" [value]=\"entity.setupProductDetailItemHierAdjustmentDetailEntity.amountOnFile\" [(ngModel)]=\"entity.setupProductDetailItemHierAdjustmentDetailEntity.amountOnFile\" inputfocus></kendo-numerictextbox>\r\n                        <label class=\"control-label\" for=\"amountOnFile\">Amount on File </label>\r\n                        <i class=\"bar\"></i>\r\n                    </div>\r\n                </div>\r\n            </div>\r\n            <div class=\"col-xs-12 col-sm-3 col-md-3\">\r\n                <div class=\"form-group\">\r\n                    <div class=\"mask-text cust-widget cust-text-focus\">\r\n                        <kendo-numerictextbox name=\"newAmount\" [format]=\"'n2'\" [value]=\"entity.setupProductDetailItemHierAdjustmentDetailEntity.newAmount\" [(ngModel)]=\"entity.setupProductDetailItemHierAdjustmentDetailEntity.newAmount\" inputfocus></kendo-numerictextbox>\r\n                        <label class=\"control-label\" for=\"newAmount\">New Amount </label>\r\n                        <i class=\"bar\"></i>\r\n                    </div>\r\n                </div>\r\n            </div>\r\n            <div class=\"col-xs-12 col-sm-3 col-md-3\">\r\n                <button (click)=\"onClickCalculate()\" kendoButton [primary]=\"true\" class=\"k-button\">Calc</button>\r\n            </div>\r\n        </div>\r\n    </div>\r\n</div>\r\n<div class=\"kendo-panel-footer\" *ngIf=\"mode == 'Add'\">\r\n    <savecancelbuttonpanel [disableSaveButton]=\"!entity.setupProductDetailItemHierAdjustmentDetailEntity.comments ||!entity.setupProductDetailItemHierAdjustmentDetailEntity.effectiveDate || !entity.setupProductDetailItemHierAdjustmentDetailEntity.selectedMarket ||!entity.setupProductDetailItemHierAdjustmentDetailEntity.selectedFinancialSource || !this.entity.setupProductDetailItemHierAdjustmentDetailEntity.territoryName ||!entity.setupProductDetailItemHierAdjustmentDetailEntity.adjustmentAmount\" (onSaveClick)=\"onClickSave()\" (onCancelClick)=\"closeChild()\"></savecancelbuttonpanel>\r\n</div>\r\n<kendo-dialog title=\"Territory Search\" *ngIf=\"isOpenTerritorySearch\" (close)=\"closeSearch()\" class=\"cust-kendo-dialog edit-dialog lg-dialog\" [ngDraggable]=\"draggable\" [handle]=\"myHandle\">\r\n    <div class=\"dlg-draggable\" #myHandle>\r\n    </div>\r\n    <div class=\"cust-kendo-content minHeight\">\r\n        <territorycodesearch (onDestinationNodeClick)=\"onClickflyoff($event)\" (onDestinationRootNodeSelected)=\"onClickflyoff($event)\" [calledFromFlyOff]=\"'Residuals'\"></territorycodesearch>\r\n    </div>\r\n    <div class=\"cust-kendo-dialog-buttons\">\r\n        <div class=\"text-right\">\r\n            <button class=\"k-button k-primary\" (click)=\"onFlyOffOk()\">OK</button>\r\n            <button class=\"k-button\" (click)=\"closeSearch()\">Cancel</button>\r\n        </div>\r\n    </div>\r\n</kendo-dialog>\r\n<loader *ngIf=\"isLoading\"></loader>";

/***/ }),

/***/ 1724:
/***/ (function(module, exports) {

module.exports = "<div class=\"kendo-panel-body view-panel\" [style.height.px]=\"kpScrollHeight\">\r\n    <div class=\"fix-panel\" *ngIf=\"mode== 'View' || mode=='Delete'\">\r\n        <h5 class=\"h5\"> <span>Item Detail</span></h5>\r\n        <div class=\"row\">\r\n            <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                <div class=\"form-group\">\r\n                    <strong class=\"vp-title\">Item Code :</strong>\r\n                    <p class=\"vp-value\">{{entity.setupProductDetailItemHierItemDetailEntity.itemCode}}</p>\r\n                </div>\r\n            </div>\r\n            <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                <div class=\"form-group\">\r\n                    <strong class=\"vp-title\">Decsription:</strong>\r\n                    <p class=\"vp-value\">{{entity.setupProductDetailItemHierItemDetailEntity.itemDesc}}</p>\r\n                </div>\r\n            </div>\r\n            <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                <div class=\"form-group\">\r\n                    <strong class=\"vp-title\">Effective Date :</strong>\r\n                    <p class=\"vp-value\">{{entity.setupProductDetailItemHierItemDetailEntity.effectiveDateFormatted}}</p>\r\n                </div>\r\n            </div>\r\n            <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                <div class=\"form-group\">\r\n                    <strong class=\"vp-title\">Expiration Date :</strong>\r\n                    <p class=\"vp-value\">{{entity.setupProductDetailItemHierItemDetailEntity.expirationDateFormatted}}</p>\r\n                </div>\r\n            </div>\r\n        </div>\r\n        <div class=\"row\">\r\n            <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                <div class=\"form-group\">\r\n                    <strong class=\"vp-title\">Distribution Pct :</strong>\r\n                    <p class=\"vp-value\">{{entity.setupProductDetailItemHierItemDetailEntity.distPercent}}</p>\r\n                </div>\r\n            </div>\r\n            <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                <label class=\"control control-checkbox\">\r\n                    Animation Rules\r\n                    <input type=\"checkbox\" name=\"animationRulesIndicator\" [(ngModel)]=\"entity.setupProductDetailItemHierItemDetailEntity.animationRulesIndicator\" [checked]=\"entity.setupProductDetailItemHierItemDetailEntity.animationRulesIndicator\" [disabled]=\"true\">\r\n                    <div class=\"control-indicator\"></div>\r\n                </label>\r\n            </div>\r\n            <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                <div class=\"form-group\">\r\n                    <strong class=\"vp-title\">Animation Territory Pct:</strong>\r\n                    <p class=\"vp-value\">{{entity.setupProductDetailItemHierItemDetailEntity.selectedTerritory}}</p>\r\n                </div>\r\n            </div>\r\n            <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                <div class=\"form-group\">\r\n                    <strong class=\"vp-title\">Unit Of Measurement:</strong>\r\n                    <p class=\"vp-value\">{{entity.setupProductDetailItemHierItemDetailEntity.selectedMeasurement}}</p>\r\n                </div>\r\n            </div>\r\n        </div>\r\n    </div>\r\n    <div class=\"ad-ed-panel\" *ngIf=\"mode == 'Add' || mode == 'Edit'\">\r\n        <h5 class=\"h5\"> <span>Item Detail</span></h5>\r\n        <div class=\"row\">\r\n            <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                <div class=\"form-group\">\r\n                    <div class=\"mask-text\">\r\n                        <input name=\"itemCode\" type=\"text\" #Description=\"ngModel\" [(ngModel)]=\"entity.setupProductDetailItemHierItemDetailEntity.itemCode\" inputfocus maxlength=\"20\" />\r\n                        <label class=\"control-label\" for=\"itemCode\"> Item Code <span class=\"k-required\"> * </span>   </label>\r\n                        <i class=\"bar\"></i>\r\n                    </div>\r\n                </div>\r\n            </div>\r\n            <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                <div class=\"form-group\">\r\n                    <div class=\"mask-text\">\r\n                        <input name=\"description\" type=\"text\" #Description=\"ngModel\" [(ngModel)]=\"entity.setupProductDetailItemHierItemDetailEntity.itemDesc\" inputfocus maxlength=\"60\" />\r\n                        <label class=\"control-label\" for=\"description\"> Description  <span class=\"k-required\"> * </span>  </label>\r\n                        <i class=\"bar\"></i>\r\n                    </div>\r\n                </div>\r\n            </div>\r\n            <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                <div class=\"form-group\">\r\n                    <div class=\"mask-text cust-text-focus\">\r\n                        <datepicker name=\"effectiveDate\" id=\"effectiveDate\" [(datepickerValue)]=\"entity.setupProductDetailItemHierItemDetailEntity.effectiveDate\" (onClear)=\"onClearDate('effectiveDate')\" (onChange)=\"onChangeDate($event,'effectiveDate')\" [(ngModel)]=\"entity.setupProductDetailItemHierItemDetailEntity.effectiveDateFormatted\" ngDefaultControl class=\" cust-widget\"></datepicker>\r\n                        <label class=\"control-label\">Effective Date <span class=\"k-required\"> * </span>  </label>\r\n                        <i class=\"bar\"></i>\r\n                    </div>\r\n                </div>\r\n            </div>\r\n            <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                <div class=\"form-group\">\r\n                    <div class=\"mask-text cust-text-focus\">\r\n                        <datepicker name=\"expirationDate\" id=\"expirationDate\" [(datepickerValue)]=\"entity.setupProductDetailItemHierItemDetailEntity.expirationDate\" (onClear)=\"onClearDate('expirationDate')\" (onChange)=\"onChangeDate($event,'expirationDate')\" [(ngModel)]=\"entity.setupProductDetailItemHierItemDetailEntity.expirationDateFormatted\" ngDefaultControl class=\" cust-widget\"></datepicker>\r\n                        <label class=\"control-label\">Expiration  Date </label>\r\n                        <i class=\"bar\"></i>\r\n                    </div>\r\n                </div>\r\n            </div>\r\n        </div>\r\n        <div class=\"row\">\r\n            <div class=\"col-xs-12 col-sm-3 col-md-3\">\r\n                <div class=\"form-group\">\r\n                    <div class=\"mask-text cust-widget cust-text-focus\">\r\n                        <span class=\"k-icon k-i-percent icon-placeholder\"></span>\r\n                        <kendo-numerictextbox name=\"distribution\" [format]=\"'n2'\" [value]=\"entity.setupProductDetailItemHierItemDetailEntity.distPercent\" [autoCorrect]=\"true\" [(ngModel)]=\"entity.setupProductDetailItemHierItemDetailEntity.distPercent\" [min]=\"0.01\" [max]=\"100.00\" inputfocus></kendo-numerictextbox>\r\n                        <label class=\"control-label\" for=\"distribution\"> Distribution Pct </label>\r\n                        <i class=\"bar\"></i>\r\n                    </div>\r\n                </div>\r\n            </div>\r\n            <div class=\"col-xs-12 col-sm-3 col-md-3\">\r\n                <div class=\"form-group\">\r\n                    <label class=\"control control-checkbox\">\r\n                        Animation Rules\r\n                        <input type=\"checkbox\" name=\"Animation\" [checked]=\"entity.setupProductDetailItemHierItemDetailEntity.animationRulesIndicator\" [(ngModel)]=\"entity.setupProductDetailItemHierItemDetailEntity.animationRulesIndicator\">\r\n                        <div class=\"control-indicator\"></div>\r\n                    </label>\r\n                </div>\r\n            </div>\r\n            <div class=\"col-xs-12 col-md-3\">\r\n                <div class=\"form-group\">\r\n                    <div class=\"mask-text\">\r\n                        <autocompletelist name=\"territoryLst\" [(AutodataSource)]=\"territoryList\" [(selectedValue)]=\"entity.setupProductDetailItemHierItemDetailEntity.selectedTerritory\" (onValueChange)=\"onChangeAutoComplete($event,'territory')\" [istoggle]=\"'true'\" [AutoReset]=\"'true'\" class=\"cust-widget\"></autocompletelist>\r\n                        <label class=\"control-label\">Animation Territory Pct</label>\r\n                        <i class=\"bar\"></i>\r\n                    </div>\r\n                </div>\r\n            </div>\r\n            <div class=\"col-xs-12 col-md-3\">\r\n                <div class=\"form-group\">\r\n                    <div class=\"mask-text\">\r\n                        <autocompletelist [(AutodataSource)]=\"measurementList\" [(selectedValue)]=\"entity.setupProductDetailItemHierItemDetailEntity.selectedMeasurement\" (onValueChange)=\"onChangeAutoComplete($event,'measurement')\" [istoggle]=\"'true'\" [AutoReset]=\"'true'\" class=\"cust-widget\"></autocompletelist>\r\n                        <label class=\"control-label\">Unit Of Measurement</label>\r\n                        <i class=\"bar\"></i>\r\n                    </div>\r\n                </div>\r\n            </div>\r\n        </div>\r\n    </div>\r\n</div>\r\n<div class=\"kendo-panel-footer\" *ngIf=\"mode== 'View'|| mode== 'Delete'\">\r\n    <auditdetail *ngIf=\"mode== 'Delete'\" [CreatedBy]=\"entity.setupProductDetailItemHierItemDetailEntity.createdby\" [CreatedOn]=\"entity.setupProductDetailItemHierItemDetailEntity.createdDate\"></auditdetail>\r\n    <deletecancelbuttonpanel *ngIf=\"mode== 'Delete'\" (onOkClick)=\"onClickDelete()\" (onCancelClick)=\"closeChild()\"></deletecancelbuttonpanel>\r\n</div>\r\n<div class=\"kendo-panel-footer\" *ngIf=\"mode == 'Add'|| mode == 'Edit'\">\r\n    <auditdetail *ngIf=\"mode== 'Edit'\" [CreatedBy]=\"entity.setupProductDetailItemHierItemDetailEntity.createdby\" [CreatedOn]=\"entity.setupProductDetailItemHierItemDetailEntity.createdDate\" [ModifiedBy]=\"entity.setupProductDetailItemHierItemDetailEntity.revisedBy\" [ModifiedOn]=\"entity.setupProductDetailItemHierItemDetailEntity.revisedDate\"></auditdetail>\r\n    <savecancelbuttonpanel [disableSaveButton]=\"!entity.setupProductDetailItemHierItemDetailEntity.itemCode ||!entity.setupProductDetailItemHierItemDetailEntity.itemDesc || !entity.setupProductDetailItemHierItemDetailEntity.effectiveDateFormatted ||!entity.setupProductDetailItemHierItemDetailEntity.distPercent\" (onSaveClick)=\"onClickSave()\" (onCancelClick)=\"closeChild()\"></savecancelbuttonpanel>\r\n</div>\r\n<loader *ngIf=\"isLoading\"></loader>";

/***/ }),

/***/ 1725:
/***/ (function(module, exports) {

module.exports = "<div #naturalSource>\r\n    <ng-content select=\"[for-product-search]\">\r\n    </ng-content>\r\n</div>\r\n<div class=\"split-widget\" [style.height.px]=\"splitHeight\">\r\n    <split direction=\"horizontal\" [gutterSize]=\"spliterSepratorSize\" (dragEnd)=\"onDrag($event)\">\r\n        <split-area [size]=\"panSize\" #spliAreaHeight>\r\n            <div class=\"kendo-panel kendo-panel-default\" [class.disable-uppanel]=\"togglePanel.showPanelUpdate\">\r\n                <div class=\"kendo-panel-heading\">\r\n                    <buttonpanel (onClickAdd)=\"onClickAdd()\" (onClickUpdate)=\"onClickUpdate()\" (onClickDelete)=\"onClickDelete()\"\r\n                                 [PanelAccess]=\"buttonPanelAccess\"></buttonpanel>\r\n                </div>\r\n                <div class=\"kendo-panel-body view-panel\">\r\n                    <section class=\"top-result-ctrl\" #topResultCtrl [class.hide]=\"true\">\r\n                        <div class=\"inline-control form-group\">\r\n                            <div class=\"inline-group\"><button *ngIf=\"productId && lowestLevelIndicator=='Y' && checkAccess=='N'\" (click)=\"onClickProductVersion()\" kendoButton [primary]=\"true\" class=\"k-button\">Product Version</button></div>\r\n                            <div class=\"inline-group\"><button *ngIf=\"productId && lowestLevelIndicator=='Y' && checkAccess=='N' && selectedNode.type!='TITLE'\" (click)=\"onClickCopyProduct()\" kendoButton [primary]=\"true\" class=\"k-button\"> Copy Product</button></div>\r\n                        </div>\r\n                    </section>\r\n                    <div class=\"clearfix\"> </div>\r\n                    <div [style.height.px]=\"treeViewHeight\" class=\"tree-vert-scroll\">\r\n                        <div class=\"row\">\r\n                            <div class=\"col-xs-12\">\r\n                                <treeviewkendo *ngIf=\"treeEntity?.treeNodes\" [treeNodes]=\"treeEntity.treeNodes\" [config]=\"treeconfig\" [isDashed]=\"'true'\" [(expandedNodeKeys)]=\"treeEntity.expandedKeys\"\r\n                                               [(selectedNodeKeys)]=\"treeEntity.selectedKeys\" (onSelectNode)=\"onTreeNodeSelect($event)\" (ondblClickNode)=\"ondblClickTreeNode($event)\"\r\n                                               [expandAllTreeNode]=\"treeEntity.expandAllNodes\" (onExpandAllNodeClick)=\"onTreeNodeExpand($event)\"\r\n                                               [checkableSetting]=\"checkableSetting\" [menuItems]=\"menuItems\" (onMenuItemclicked)=\"onMenuItemClicked($event)\" (onsetNodeColor)=\"setNodeColor($event)\"></treeviewkendo>\r\n                            </div>\r\n                        </div>\r\n                    </div>\r\n                </div>\r\n            </div>\r\n        </split-area>\r\n        <split-area [size]=\"100-panSize\" *ngIf=\"togglePanel.showPanelUpdate || togglePanel.showPanelDetail\">\r\n            <div class=\"kendo-panel  kendo-panel-default\">\r\n                <div class=\"kendo-panel-heading\">\r\n                    <b>{{headerForMode}}</b>\r\n                    <span data-tooltip-left=\"Return\" class=\"pull-right p-btn-return \" (click)=\"close();\">\r\n                        <i class=\"glyphicon glyphicon-share-alt\"> </i>\r\n                    </span>\r\n                    <span *ngIf=\"togglePanel.showPanelUpdate\" class=\" pull-right mode-label\"> <small> Mode : </small>  <span class=\"label label-info\">{{mode}}</span> &nbsp;</span>\r\n                </div>\r\n                <includeexcluderes [mode]=mode [productId]=\"productId\" [excludeId]=\"selectedNode.nodeId1\" [calledFrom]=\"selectedNode.nodeType\" *ngIf=\"selectedNode.nodeType == 'INCEXC'||selectedNode.nodeType == 'INCEXCSUB'||selectedNode.nodeType == 'ITMINCEXC'||selectedNode.nodeType == 'TINCEXC'||selectedNode.nodeType == 'TINCEXCSUB'||selectedNode.nodeType == 'TITMINCEXC'\" (onclickCancel)=\"close()\" (onSaveSuccess)=\"onclickSaveSuccess($event)\" (onDeleteSuccess)=\"onclickSaveSuccess($event)\" [kpScrollHeight]=\"kpScrollHeightSet\"></includeexcluderes>\r\n                <itemhieradjustmentdetailres [mode]=\"mode\" [productId]=\"productId\" [itemAdjustmentId]=\"selectedNode.nodeId1\" [calledFrom]=\"selectedNode.nodeType\" *ngIf=\"productId && (selectedNode.nodeType == 'IADJSUB'||selectedNode.nodeType == 'DADJSUB'|| selectedNode.nodeType == 'IADJ' || selectedNode.nodeType == 'DADJ')\" (onclickCancel)=\"close()\" (onSaveSuccess)=\"onclickSaveSuccess($event)\" [kpScrollHeight]=\"kpScrollHeightSet\"></itemhieradjustmentdetailres>\r\n                <itemhieritemdetailres [mode]=\"mode\" [productId]=\"productId\" [productItemId]=\"selectedNode.nodeId1\" [calledFrom]=\"selectedNode.nodeType\" *ngIf=\"selectedNode.nodeType == 'TITMSUB'||selectedNode.nodeType == 'ITM' ||selectedNode.nodeType == 'ITMSUB'\" (onclickCancel)=\"close()\" (onSaveSuccess)=\"onclickSaveSuccess($event)\" [kpScrollHeight]=\"kpScrollHeightSet\" (onDeleteSuccess)=\"onclickSaveSuccess($event)\"></itemhieritemdetailres>\r\n                <definition [mode]=\"mode\" [productId]=\"productId\" [nodeId]=\"selectedNode.nodeId\" [nodeId1]=\"selectedNode.nodeId1\" [calledFrom]=\"selectedNode.nodeType\" *ngIf=\"selectedNode.nodeType == 'ITMDEF'||selectedNode.nodeType == 'ITMDEFSUB'||selectedNode.nodeType == 'TITMDEF'||selectedNode.nodeType == 'TITMDEFSUB'\" (onclickCancel)=\"close()\" (onSaveSuccess)=\"onclickSaveSuccess($event)\" (onDeleteSuccess)=\"onclickSaveSuccess($event)\" [kpScrollHeight]=\"kpScrollHeightSet\"></definition>\r\n            </div>\r\n        </split-area>\r\n    </split>\r\n</div>\r\n<kendo-dialog title=\"NPRS2121 - Copy Product\" *ngIf=\"openCopyProduct\" (close)=\"closeSearch()\" class=\"cust-kendo-dialog edit-dialog lg-dialog\" [ngDraggable]=\"draggable\" [handle]=\"myHandle\">\r\n    <div class=\"dlg-draggable \" #myHandle>\r\n    </div>\r\n    <div class=\"cust-kendo-content minHeight\">\r\n        <section class=\"top-result-ctrl\" #topResultDlgCtrl>\r\n            <div class=\"view-panel\">\r\n                <div class=\"row\">\r\n                    <div class=\"col-xs-6 col-md-3\">\r\n                        <div class=\"form-group\">\r\n                            <strong class=\"vp-title\">Title:  </strong>\r\n                            <p class=\"vp-value\">{{mpmNumber + productTitle}}</p>\r\n                        </div>\r\n                    </div>\r\n                </div>\r\n            </div>\r\n        </section>\r\n        <div class=\"row\">\r\n            <div class=\"col-xs-12\">\r\n                <gridviewcomplex *ngIf=\"gridData\" [data]=\"gridData\" [config]=\"config\" [columns]=\"GridModel\" [state]=\"state\" [selectAll]=\"'true'\" [(mySelection)]=\"mySelection\" (onMultiSelect)=\"onMultiselect($event)\" (resetFilter)=\"resetFilter()\" (dataStateChange)=\"dataStateChange($event)\"></gridviewcomplex>\r\n            </div>\r\n        </div>\r\n    </div>\r\n    <div class=\"cust-kendo-dialog-buttons text-right\">\r\n        <button (click)=\"onClickOk()\" [primary]=\"true\" kendoButton>Ok</button>\r\n        <button (click)=\"onClickCancel()\" [primary]=\"true\" kendoButton>Cancel</button>\r\n    </div>\r\n</kendo-dialog>\r\n<loader *ngIf=\"isLoading\"></loader>\r\n";

/***/ }),

/***/ 2037:
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "a", function() { return QueueResComponent; });
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_0__angular_component__ = __webpack_require__(49);
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};

var QueueResComponent = (function () {
    function QueueResComponent() {
        this.isLoading = true;
    }
    QueueResComponent.prototype.ngOnInit = function () {
    };
    return QueueResComponent;
}());
QueueResComponent = __decorate([
    __webpack_require__.i(__WEBPACK_IMPORTED_MODULE_0__angular_component__["k" /* Component */])({
        selector: 'queueres',
        template: __webpack_require__(2378),
    }),
    __metadata("design:paramtypes", [])
], QueueResComponent);



/***/ }),

/***/ 2038:
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
Object.defineProperty(__webpack_exports__, "__esModule", { value: true });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "QueueResModule", function() { return QueueResModule; });
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_0__angular_component__ = __webpack_require__(49);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_1__kendo_component__ = __webpack_require__(66);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_2__common_pariscommon_Module__ = __webpack_require__(422);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_3__common_loader_module__ = __webpack_require__(253);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_4__directives_parisdirective_module__ = __webpack_require__(423);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_5__usagesingleupdateres_component__ = __webpack_require__(2041);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_6__usagemassupdateres_component__ = __webpack_require__(2039);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_7__usageuploadusageres_component__ = __webpack_require__(2042);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_8__flyoffsearch_flyoffsearch_module__ = __webpack_require__(820);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_9__usageres_component__ = __webpack_require__(2040);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_10__queueres_component__ = __webpack_require__(2037);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_11__common_residualscommon_module__ = __webpack_require__(1714);
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};












var QueueResModule = (function () {
    function QueueResModule() {
    }
    return QueueResModule;
}());
QueueResModule = __decorate([
    __webpack_require__.i(__WEBPACK_IMPORTED_MODULE_0__angular_component__["a" /* NgModule */])({
        declarations: [__WEBPACK_IMPORTED_MODULE_10__queueres_component__["a" /* QueueResComponent */], __WEBPACK_IMPORTED_MODULE_9__usageres_component__["a" /* UsageResComponent */], __WEBPACK_IMPORTED_MODULE_5__usagesingleupdateres_component__["a" /* UsageSingleUpdateResComponent */], __WEBPACK_IMPORTED_MODULE_6__usagemassupdateres_component__["a" /* UsageMassUpdateResComponent */], __WEBPACK_IMPORTED_MODULE_7__usageuploadusageres_component__["a" /* UsageUploadUsageResComponent */]],
        imports: [
            __WEBPACK_IMPORTED_MODULE_0__angular_component__["b" /* FormsModule */], __WEBPACK_IMPORTED_MODULE_0__angular_component__["c" /* CommonModule */], __WEBPACK_IMPORTED_MODULE_0__angular_component__["d" /* AngularSplitModule */], __WEBPACK_IMPORTED_MODULE_0__angular_component__["e" /* AngularDraggableModule */], __WEBPACK_IMPORTED_MODULE_4__directives_parisdirective_module__["a" /* ParisDirectiveModule */],
            __WEBPACK_IMPORTED_MODULE_1__kendo_component__["a" /* InputsModule */], __WEBPACK_IMPORTED_MODULE_1__kendo_component__["b" /* ButtonsModule */], __WEBPACK_IMPORTED_MODULE_1__kendo_component__["d" /* DatePickerModule */], __WEBPACK_IMPORTED_MODULE_1__kendo_component__["c" /* DialogModule */], __WEBPACK_IMPORTED_MODULE_1__kendo_component__["e" /* ExcelModule */], __WEBPACK_IMPORTED_MODULE_1__kendo_component__["f" /* GridModule */], __WEBPACK_IMPORTED_MODULE_1__kendo_component__["g" /* AutoCompleteModule */], __WEBPACK_IMPORTED_MODULE_1__kendo_component__["h" /* PDFExportModule */],
            __WEBPACK_IMPORTED_MODULE_2__common_pariscommon_Module__["a" /* ParisCommonModule */], __WEBPACK_IMPORTED_MODULE_3__common_loader_module__["a" /* LoaderModule */], __WEBPACK_IMPORTED_MODULE_8__flyoffsearch_flyoffsearch_module__["a" /* FlyoffSearchModule */], __WEBPACK_IMPORTED_MODULE_11__common_residualscommon_module__["a" /* ResidualsCommonModule */],
            __WEBPACK_IMPORTED_MODULE_0__angular_component__["f" /* RouterModule */].forChild([{ path: '', component: __WEBPACK_IMPORTED_MODULE_10__queueres_component__["a" /* QueueResComponent */] },
                { path: 'usage', component: __WEBPACK_IMPORTED_MODULE_9__usageres_component__["a" /* UsageResComponent */] }])
        ],
        exports: [__WEBPACK_IMPORTED_MODULE_10__queueres_component__["a" /* QueueResComponent */], __WEBPACK_IMPORTED_MODULE_9__usageres_component__["a" /* UsageResComponent */]]
    })
], QueueResModule);



/***/ }),

/***/ 2039:
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "a", function() { return UsageMassUpdateResComponent; });
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_0__angular_component__ = __webpack_require__(49);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_1__common_base_component__ = __webpack_require__(17);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_2__providers_providers_component__ = __webpack_require__(7);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_3__config_global_settings__ = __webpack_require__(25);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_4_ng2_toastr_ng2_toastr__ = __webpack_require__(11);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_4_ng2_toastr_ng2_toastr___default = __webpack_require__.n(__WEBPACK_IMPORTED_MODULE_4_ng2_toastr_ng2_toastr__);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_5__kendo_component__ = __webpack_require__(66);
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






var UsageMassUpdateResComponent = (function (_super) {
    __extends(UsageMassUpdateResComponent, _super);
    function UsageMassUpdateResComponent(_router, aservice, _message, toastr, vcr, toastrOptions, globalSettings, service, autoservice, zone, renderer) {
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
        _this.zone = zone;
        _this.renderer = renderer;
        _this.onSaveSuccess = new __WEBPACK_IMPORTED_MODULE_0__angular_component__["h" /* EventEmitter */]();
        _this.onclickCancel = new __WEBPACK_IMPORTED_MODULE_0__angular_component__["h" /* EventEmitter */]();
        _this.isLoading = true;
        _this.entity = new Entity();
        _this.entity.Flag = _this.ActionFlags.Add;
        _this.controllerName = "QueueUsage";
        _this.entity.usageIndicator = 1;
        return _this;
    }
    return UsageMassUpdateResComponent;
}(__WEBPACK_IMPORTED_MODULE_1__common_base_component__["a" /* BaseComponent */]));
__decorate([
    __webpack_require__.i(__WEBPACK_IMPORTED_MODULE_0__angular_component__["j" /* Output */])('onSaveSuccess'),
    __metadata("design:type", Object)
], UsageMassUpdateResComponent.prototype, "onSaveSuccess", void 0);
__decorate([
    __webpack_require__.i(__WEBPACK_IMPORTED_MODULE_0__angular_component__["j" /* Output */])('onclickCancel'),
    __metadata("design:type", Object)
], UsageMassUpdateResComponent.prototype, "onclickCancel", void 0);
UsageMassUpdateResComponent = __decorate([
    __webpack_require__.i(__WEBPACK_IMPORTED_MODULE_0__angular_component__["k" /* Component */])({
        selector: 'usage-massupdate-res',
        template: __webpack_require__(2379),
        host: { '(window:resize)': 'onWindowResize($event)' }
    }),
    __metadata("design:paramtypes", [typeof (_a = typeof __WEBPACK_IMPORTED_MODULE_0__angular_component__["l" /* Router */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_0__angular_component__["l" /* Router */]) === "function" && _a || Object, typeof (_b = typeof __WEBPACK_IMPORTED_MODULE_2__providers_providers_component__["a" /* AuthenticationService */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_2__providers_providers_component__["a" /* AuthenticationService */]) === "function" && _b || Object, typeof (_c = typeof __WEBPACK_IMPORTED_MODULE_5__kendo_component__["j" /* DialogService */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_5__kendo_component__["j" /* DialogService */]) === "function" && _c || Object, typeof (_d = typeof __WEBPACK_IMPORTED_MODULE_4_ng2_toastr_ng2_toastr__["ToastsManager"] !== "undefined" && __WEBPACK_IMPORTED_MODULE_4_ng2_toastr_ng2_toastr__["ToastsManager"]) === "function" && _d || Object, typeof (_e = typeof __WEBPACK_IMPORTED_MODULE_0__angular_component__["m" /* ViewContainerRef */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_0__angular_component__["m" /* ViewContainerRef */]) === "function" && _e || Object, typeof (_f = typeof __WEBPACK_IMPORTED_MODULE_4_ng2_toastr_ng2_toastr__["ToastOptions"] !== "undefined" && __WEBPACK_IMPORTED_MODULE_4_ng2_toastr_ng2_toastr__["ToastOptions"]) === "function" && _f || Object, typeof (_g = typeof __WEBPACK_IMPORTED_MODULE_3__config_global_settings__["a" /* GlobalSettings */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_3__config_global_settings__["a" /* GlobalSettings */]) === "function" && _g || Object, typeof (_h = typeof __WEBPACK_IMPORTED_MODULE_2__providers_providers_component__["b" /* ParisDBService */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_2__providers_providers_component__["b" /* ParisDBService */]) === "function" && _h || Object, typeof (_j = typeof __WEBPACK_IMPORTED_MODULE_2__providers_providers_component__["c" /* AutocompleteService */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_2__providers_providers_component__["c" /* AutocompleteService */]) === "function" && _j || Object, typeof (_k = typeof __WEBPACK_IMPORTED_MODULE_0__angular_component__["o" /* NgZone */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_0__angular_component__["o" /* NgZone */]) === "function" && _k || Object, typeof (_l = typeof __WEBPACK_IMPORTED_MODULE_0__angular_component__["s" /* Renderer2 */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_0__angular_component__["s" /* Renderer2 */]) === "function" && _l || Object])
], UsageMassUpdateResComponent);

var Entity = (function () {
    function Entity() {
    }
    return Entity;
}());
var _a, _b, _c, _d, _e, _f, _g, _h, _j, _k, _l;


/***/ }),

/***/ 2040:
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "a", function() { return UsageResComponent; });
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_0__angular_component__ = __webpack_require__(49);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_1__common_base_component__ = __webpack_require__(17);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_2__providers_providers_component__ = __webpack_require__(7);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_3__config_global_settings__ = __webpack_require__(25);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_4_ng2_toastr_ng2_toastr__ = __webpack_require__(11);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_4_ng2_toastr_ng2_toastr___default = __webpack_require__.n(__WEBPACK_IMPORTED_MODULE_4_ng2_toastr_ng2_toastr__);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_5__kendo_component__ = __webpack_require__(66);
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








var UsageResComponent = (function (_super) {
    __extends(UsageResComponent, _super);
    function UsageResComponent(_router, aservice, _message, toastr, vcr, toastrOptions, globalSettings, service, autoservice, globalProdSearch, ngZone) {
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
        _this.globalProdSearch = globalProdSearch;
        _this.ngZone = ngZone;
        _this.mySelection = [];
        _this.maxProduct = 25;
        _this.subscriptions = [];
        _this.GridModel = [{ field: "seriesTitle", title: "Series / Title", width: 200, filterable: true },
            { field: "seasonTitle", title: "Season", width: 200, filterable: true },
            { field: "episodeTitle", title: "Episode", width: 200, filterable: true },
            { field: "mpmNumber", title: "Prod # ", width: 200, filterable: true },
            { field: "versionId", title: "Version ", width: 80, filterable: true },
            { field: "runNumber", title: "Run # ", width: 80, filterable: true },
            { field: "r2mCode", title: "R2M", width: 70, filterable: true },
            { field: "airDate", title: "Trigger Dt", width: 80, filterable: true, filter: 'date', format: "{0:MM/dd/yyyy}" },
            { field: "exhibitionYear", title: "Exhb. Yr", width: 100, filterable: true },
            { field: "windowNumber", title: "Window ", width: 100, filterable: true },
            { field: "levelNumber", title: "Level", width: 70, filterable: true },
            { field: "r2MGroupCode", title: "R2M Group", width: 100, filterable: true },
            { field: "availabilityFromDate", title: "Avail From Dt ", width: 80, filterable: true },
            { field: "availabilityToDate", title: "Avail To Dt", width: 80, filterable: true },
            { field: "callLetterCode", title: "Call Ltr", width: 100, filterable: true },
            { field: "terrCode", title: "Terr ", width: 100, filterable: true },
            { field: "sagStatus", title: "SAG (Status)", width: 150, filterable: true },
            { field: "wgaStatus", title: "WGA (Status)", width: 150, filterable: true },
            { field: "dgaStatus", title: "DGA (Status)", width: 150, filterable: true },
            { field: "iatseStatus", title: "IATSE (Status)", width: 150, filterable: true },
            { field: "afmStatus", title: "AFM(Status)", width: 150, filterable: true }];
        _this.isLoading = true;
        _this.searchModel = {};
        _this.entity = new Entity();
        _this.autoDataSource = new AutoDataSource();
        _this.config.selectable.mode = 'multiple';
        _this.config.selectable.checkboxOnly = true;
        return _this;
    }
    UsageResComponent.prototype.ngOnInit = function () {
        this.setWindowAccessId(this.globalSettings);
        this.SetSpliterHeight(window.innerHeight);
        this.windowCurrentHeight = window.innerHeight;
        this.fillAutocomplete();
    };
    UsageResComponent.prototype.ngDoCheck = function () {
        var _this = this;
        this.ngZone.runOutsideAngular(function () {
            _this.SetSpliterHeight(window.innerHeight);
            _this.config.height = _this.setGridViewHeight(50);
        });
    };
    UsageResComponent.prototype.toggleAdvanceSearch = function () {
        this.SetSpliterHeight(this.windowCurrentHeight);
    };
    UsageResComponent.prototype.fillAutocomplete = function () {
        var _this = this;
        __webpack_require__.i(__WEBPACK_IMPORTED_MODULE_7_rxjs_observable_forkJoin__["forkJoin"])([this.autoservice.GetListItemData({ ItemData: 'RES_CALC_TYPE', itemValue: 1 }, __WEBPACK_IMPORTED_MODULE_6__common_constants__["h" /* ApiActionName */].GetMarketSystemCodeDescriptionList),
            this.autoservice.GetListItemData({ Sort: 1 }, __WEBPACK_IMPORTED_MODULE_6__common_constants__["h" /* ApiActionName */].GetTVReportGroupList),
            this.autoservice.GetListItemData({ Sort: 1 }, __WEBPACK_IMPORTED_MODULE_6__common_constants__["h" /* ApiActionName */].GetBatchRequestAnalystList),
            this.autoservice.GetListItemData({ ItemData: 'SHOW_TYPE', itemValue: 1 }, __WEBPACK_IMPORTED_MODULE_6__common_constants__["h" /* ApiActionName */].GetMarketSystemCodeDescriptionList),
            this.autoservice.GetListItemData({}, __WEBPACK_IMPORTED_MODULE_6__common_constants__["h" /* ApiActionName */].GetTVGuildList),
            this.autoservice.GetListItemData({ itemValue: 'U' }, __WEBPACK_IMPORTED_MODULE_6__common_constants__["h" /* ApiActionName */].GetR2MGroupList),
            this.autoservice.GetListItemData({ itemValue: 1 }, __WEBPACK_IMPORTED_MODULE_6__common_constants__["h" /* ApiActionName */].GetMFMList)]).subscribe(function (results) {
            var tempItemCatData = [];
            results[0].json().forEach(function (d) {
                if (d.itemData.toUpperCase() == "CALCULATION")
                    tempItemCatData.push(d);
            });
            _this.autoDataSource.calculationTypeList = tempItemCatData;
            _this.autoDataSource.reportingGroupList = results[1].json();
            _this.autoDataSource.analystList = results[2].json();
            _this.autoDataSource.showTypeList = results[3].json();
            _this.autoDataSource.guildList = results[4].json();
            _this.autoDataSource.r2mGroupList = results[5].json();
            _this.autoDataSource.mfmList = results[6].json();
            _this.onChangeMenuType(__WEBPACK_IMPORTED_MODULE_6__common_constants__["u" /* ResidualProcessInitiate */].ReportGroupCode, 'calculationType');
            _this.onChangeMenuType(__WEBPACK_IMPORTED_MODULE_6__common_constants__["x" /* ResidualsQueueUsage */].ReportingGroup, 'reportingGroup');
            _this.onChangeMenuType('0', 'processingMode');
            _this.onChangeMenuType(null, 'analyst');
            var selectedGuild = [];
            for (var i = 0; i < _this.autoDataSource.guildList.length; i++)
                if (_this.autoDataSource.guildList[i].itemData == "SAG" || _this.autoDataSource.guildList[i].itemData == "WGA" || _this.autoDataSource.guildList[i].itemData == "DGA" || _this.autoDataSource.guildList[i].itemData == "AFM" || _this.autoDataSource.guildList[i].itemData == "IATSE")
                    selectedGuild.push(_this.autoDataSource.guildList[i]);
            _this.onChangeMultiselect(selectedGuild, 'guild');
            _this.isLoading = false;
        }, function (errData) { _this.isLoading = false; });
    };
    UsageResComponent.prototype.onChangeMenuType = function (value, mode) {
        switch (mode) {
            case "calculationType":
                this.searchModel.calculationTypeCode = value ? value : null;
                this.searchModel.calculationDesc = this.getItemData(this.autoDataSource.calculationTypeList, value, null);
                break;
            case "processingMode":
                this.searchModel.processingMode = (value != null) ? value : null;
                this.searchModel.processingModeDesc = this.getItemData(this.autoDataSource.processingModeList, value, null);
                break;
            case "reportingGroup":
                this.searchModel.reportGroup = value ? value : null;
                this.searchModel.reportingGroupDesc = this.getItemData(this.autoDataSource.reportingGroupList, value, null);
                break;
            case "analyst":
                this.searchModel.analyst = value ? value : null;
                this.searchModel.analystDesc = this.getItemData(this.autoDataSource.analystList, value, null);
                break;
            case "showType":
                this.searchModel.showTypeCode = value ? value : null;
                this.searchModel.showTypeDesc = this.getItemData(this.autoDataSource.showTypeList, value, null);
                break;
            default:
                break;
        }
    };
    UsageResComponent.prototype.onChangeMultiselect = function (value, mode) {
        switch (mode) {
            case "guild":
                _a = this.prepareMultiselectValues(value), this.searchModel.guildDesc = _a[0], this.searchModel.guildStr = _a[1];
                break;
            case "r2mGroup":
                _b = this.prepareMultiselectValues(value), this.searchModel.r2mGroupDesc = _b[0], this.searchModel.r2MGroupStr = _b[1];
                break;
            case "mfm":
                _c = this.prepareMultiselectValues(value), this.searchModel.mfmDesc = _c[0], this.searchModel.mFMStr = _c[1];
                break;
            default:
                break;
        }
        var _a, _b, _c;
    };
    UsageResComponent.prototype.prepareMultiselectValues = function (value) {
        var multiSelectValue = '';
        var multiSelectData = [];
        if (value && value.length > 0) {
            value.forEach(function (d) {
                multiSelectData.push({ itemData: d.itemData, itemValue: d.itemValue });
                multiSelectValue = multiSelectValue + d.itemValue + ",";
            });
            multiSelectValue = multiSelectValue.replace(/,\s*$/, '');
        }
        return [multiSelectData, multiSelectValue == '' ? null : multiSelectValue];
    };
    UsageResComponent.prototype.onChangeReportingDate = function (value) {
        this.searchModel.reportingDate = value;
        this.searchModel.reportingDateFormatted = value ? this.ConvertToStringDateFormatFullLength(value) : null;
    };
    UsageResComponent.prototype.onClearReportingDate = function () {
        this.searchModel.reportingDate = this.searchModel.reportingDateFormatted = null;
    };
    UsageResComponent.prototype.openFlyoffSearch = function () {
        var _this = this;
        this.subscriptions = [];
        this.subscriptions.push(this.globalProdSearch.singleClickRowSelected.subscribe(function (row) {
            _this.tempFlyoffRow = { dataItem: row };
            _this.onFlyOffOk();
        }));
        this.subscriptions.push(this.globalProdSearch.doubleClickRowSelected.subscribe(function (row) {
            _this.ondblClickflyoff(row);
        }));
        this.subscriptions.push(this.globalProdSearch.closeSearch.subscribe(function (row) {
            _this.subscriptions.forEach(function (subscription) { return subscription.unsubscribe(); });
        }));
        this.globalProdSearch.openGlobalProdSearch(true);
    };
    UsageResComponent.prototype.postClearFlyOffSearch = function () {
        this.searchModel.productId = this.searchModel.productTitle = null;
    };
    UsageResComponent.prototype.onClickflyoff = function (e) {
        this.tempFlyoffRow = e;
    };
    UsageResComponent.prototype.ondblClickflyoff = function (e) {
        this.searchModel.productId = e.dataItem.productId;
        this.searchModel.productTitle = e.dataItem.mpmNumber + ' - ' + e.dataItem.productTitle;
        this.searchModel.episodeTitle = e.dataItem.episodeTitle;
        this.searchModel.seriesTitle = e.dataItem.seriesTitle;
        this.searchModel.seasonTitle = e.dataItem.seasonTitle;
        this.closeSearch();
    };
    UsageResComponent.prototype.closeSearch = function () {
        this.subscriptions.forEach(function (subscription) { return subscription.unsubscribe(); });
        this.globalProdSearch.openGlobalProdSearch(false);
        this.tempFlyoffRow = null;
    };
    UsageResComponent.prototype.onFlyOffOk = function () {
        if (!this.tempFlyoffRow) {
            this.showMessage(__WEBPACK_IMPORTED_MODULE_6__common_constants__["a" /* UserMessages */].okselectRecord);
            return;
        }
        this.ondblClickflyoff(this.tempFlyoffRow);
    };
    UsageResComponent.prototype.onClickAdd = function () {
        this.onClickAddRecord();
    };
    UsageResComponent.prototype.validateSearch = function () {
        var _this = this;
        if (!this.searchModel.calculationTypeCode) {
            this.showMessage("Please select an item from Calculation Type");
            return false;
        }
        if (this.searchModel.reportingDateFormatted) {
            if (!this.isValidDateRange("Reporting Date", this.searchModel.reportingDate) || !this.validateLastDayOfMonth(this.searchModel.reportingDate, "reportingDate"))
                return false;
        }
        else {
            this.showMessage('Reporting Date should not be blank.').subscribe(function (result) {
                _this.setFocusAfterValidation("reportingDate");
            });
            return false;
        }
        if (!this.searchModel.reportGroup && !this.searchModel.productId) {
            this.showMessage("Please select a Title to submit");
            return false;
        }
        return true;
    };
    UsageResComponent.prototype.onClickSearch = function () {
        if (this.validateSearch()) {
            this.searchModel.productStr = null;
            this.getGridData(this.searchModel);
        }
    };
    UsageResComponent.prototype.processGridResultBeforeLoadData = function () {
        var _this = this;
        if (this.GridResult)
            this.GridResult.forEach(function (d) {
                d.airDate = d.airDate ? new Date(_this.datePipe.transform(d.airDate, __WEBPACK_IMPORTED_MODULE_6__common_constants__["i" /* Formats */].DateFormat)) : d.airDate;
            });
    };
    UsageResComponent.prototype.onClickReset = function () {
        this.searchModel = {};
        this.GridResult = null;
        this.gridData = null;
    };
    UsageResComponent.prototype.postLoadGridData = function () {
        this.mySelection = [];
        this.mySelection = this.GridResult.filter(function (o) { return o.selectedIndicator == 1; });
        this.onMultiselect(this.mySelection);
    };
    UsageResComponent.prototype.onMultiselect = function (SelectItems) {
        var _this = this;
        this.mySelection = SelectItems;
        var multiProductValue = '';
        var multiProductIds = '';
        var multiProductData = [];
        if (SelectItems.length > 0) {
            SelectItems.forEach(function (d) {
                multiProductData.push({ productStr: d.productId });
                multiProductValue = multiProductValue + (d.uTrackId ? d.uTrackId : "") + "~" + (d.availabilityFromDate ? d.availabilityFromDate : "") + "~" + (d.calcType ? d.calcType : "") + "~" + (d.genericId ? d.genericId : "") + "~" + (d.guildsSubmit ? d.guildsSubmit : "") + "~" + (d.r2MGroupCode ? d.r2MGroupCode : "") + "~" + (d.referenceDayId ? d.referenceDayId : "") + "~" + (d.r2mCode ? d.r2mCode : "") + "~" + (d.airDate ? _this.ConvertToStringDateFormatFullLength(d.airDate) : "") + "~" + (d.versionId ? d.versionId : "") + "~~" + "|";
                multiProductIds = multiProductIds + +d.productId + "~";
            });
            multiProductValue == '' ? null : multiProductValue;
            multiProductIds == '' ? null : multiProductIds;
        }
        this.searchModel.productStr = multiProductValue;
        this.searchModel.multipleProductIds = multiProductIds;
    };
    UsageResComponent.prototype.validateSave = function () {
        var _this = this;
        if (!this.searchModel.productId) {
            if ((this.searchModel.multipleProductIds && this.searchModel.multipleProductIds.match(/~/g).length) > this.maxProduct)
                this.showConfirmation('You are submitting more than' + this.maxProduct + 'products! Want to proceed?').subscribe(function (result) {
                    _this.confirmResult = result;
                    if (_this.confirmResult.value)
                        _this.validateConfirmation();
                });
            else if (!this.searchModel.multipleProductIds)
                this.showConfirmation('You have not selected a title, which may result in submitting multiple products! Want to proceed?').subscribe(function (result) {
                    _this.confirmResult = result;
                    if (_this.confirmResult.value)
                        _this.validateConfirmation();
                });
            else {
                this.confirmResult = {};
                this.confirmResult.value = false;
                this.validateConfirmation();
            }
        }
        else {
            if ((this.searchModel.multipleProductIds && this.searchModel.multipleProductIds.match(/~/g).length) > this.maxProduct)
                this.showConfirmation('You are submitting more than ' + this.maxProduct + ' products! Want to proceed?').subscribe(function (result) {
                    _this.confirmResult = result;
                    if (_this.confirmResult.value)
                        _this.validateConfirmation();
                });
            else if ((this.searchModel.multipleProductIds && this.searchModel.multipleProductIds.match(/~/g).length) == 0) {
                if (!this.searchModel.episodeTitle && this.searchModel.seasonTitle) {
                    this.showConfirmation('You are submitting an entire season! Want to proceed?').subscribe(function (result) {
                        _this.confirmResult = result;
                        if (_this.confirmResult.value)
                            _this.validateConfirmation();
                    });
                }
                else if (!this.searchModel.episodeTitle && !this.searchModel.seasonTitle && this.searchModel.seriesTitle) {
                    this.showConfirmation('You are submitting an entire series! Want to proceed?').subscribe(function (result) {
                        _this.confirmResult = result;
                        if (_this.confirmResult.value)
                            _this.validateConfirmation();
                    });
                }
                else {
                    this.confirmResult = {};
                    this.confirmResult.value = false;
                    this.validateConfirmation();
                }
            }
            else {
                this.confirmResult = {};
                this.confirmResult.value = false;
                this.validateConfirmation();
            }
        }
    };
    UsageResComponent.prototype.validateConfirmation = function () {
        var _this = this;
        this.searchModel.calledFrom = 'UsageTriggering';
        this.searchModel.guildStr = this.searchModel.guildStr ? this.searchModel.guildStr.replace(/,/gi, '~') : null;
        if (this.confirmResult.value) {
            if (this.validateSearch()) {
                if (this.GridResult.length == 0) {
                    this.showMessage('No Products available for your selection.Please review your selection criteria');
                    return false;
                }
                else if (this.mySelection.length == 0) {
                    this.showMessage('Please select atleast one product from the list.');
                    return false;
                }
                else {
                    this.isLoading = true;
                    this.service.InsertUpdateData(this.searchModel, this.controllerName).subscribe(function (result) {
                        _this.message = result.json();
                        if (_this.message.status) {
                            _this.showToastrMessage(_this.message.lastUserMessage, '', __WEBPACK_IMPORTED_MODULE_6__common_constants__["b" /* ToasterType */].Success);
                            _this.searchModel.guildStr = _this.searchModel.guildStr ? _this.searchModel.guildStr.replace(/~/gi, ',') : null;
                            _this.onClickSearch();
                        }
                        else {
                            _this.showMessage(_this.message.lastUserMessage, __WEBPACK_IMPORTED_MODULE_6__common_constants__["a" /* UserMessages */].showMessageTitle, _this.message.userMessages);
                            _this.disableSaveButton = false;
                        }
                        _this.isLoading = false;
                    }, function (error) { this.isLoading = false; });
                }
            }
        }
        else {
            if (this.validateSearch()) {
                if (this.GridResult.length == 0) {
                    this.showMessage('No Products available for your selection.Please review your selection criteria');
                    return false;
                }
                else if (this.mySelection.length == 0) {
                    this.showMessage('Please select atleast one product from the list.');
                    return false;
                }
                else {
                    this.isLoading = true;
                    this.service.InsertUpdateData(this.searchModel, this.controllerName).subscribe(function (result) {
                        _this.message = result.json();
                        if (_this.message.status) {
                            _this.showToastrMessage(_this.message.lastUserMessage, '', __WEBPACK_IMPORTED_MODULE_6__common_constants__["b" /* ToasterType */].Success);
                            _this.searchModel.guildStr = _this.searchModel.guildStr ? _this.searchModel.guildStr.replace(/~/gi, ',') : null;
                            _this.onClickSearch();
                        }
                        else {
                            _this.showMessage(_this.message.lastUserMessage, __WEBPACK_IMPORTED_MODULE_6__common_constants__["a" /* UserMessages */].showMessageTitle, _this.message.userMessages);
                            _this.disableSaveButton = false;
                        }
                        _this.isLoading = false;
                    }, function (error) { this.isLoading = false; });
                }
            }
        }
    };
    UsageResComponent.prototype.onClickSave = function () {
        this.validateSave();
    };
    UsageResComponent.prototype.onclickSaveSuccess = function (message) {
        if (message.status) {
            this.showToastrMessage(message.lastUserMessage, '', __WEBPACK_IMPORTED_MODULE_6__common_constants__["b" /* ToasterType */].Success);
            this.close();
        }
    };
    return UsageResComponent;
}(__WEBPACK_IMPORTED_MODULE_1__common_base_component__["a" /* BaseComponent */]));
UsageResComponent = __decorate([
    __webpack_require__.i(__WEBPACK_IMPORTED_MODULE_0__angular_component__["k" /* Component */])({
        selector: 'usageres',
        template: __webpack_require__(2380),
        host: { '(window:resize)': 'onWindowResize($event)' }
    }),
    __metadata("design:paramtypes", [typeof (_a = typeof __WEBPACK_IMPORTED_MODULE_0__angular_component__["l" /* Router */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_0__angular_component__["l" /* Router */]) === "function" && _a || Object, typeof (_b = typeof __WEBPACK_IMPORTED_MODULE_2__providers_providers_component__["a" /* AuthenticationService */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_2__providers_providers_component__["a" /* AuthenticationService */]) === "function" && _b || Object, typeof (_c = typeof __WEBPACK_IMPORTED_MODULE_5__kendo_component__["j" /* DialogService */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_5__kendo_component__["j" /* DialogService */]) === "function" && _c || Object, typeof (_d = typeof __WEBPACK_IMPORTED_MODULE_4_ng2_toastr_ng2_toastr__["ToastsManager"] !== "undefined" && __WEBPACK_IMPORTED_MODULE_4_ng2_toastr_ng2_toastr__["ToastsManager"]) === "function" && _d || Object, typeof (_e = typeof __WEBPACK_IMPORTED_MODULE_0__angular_component__["m" /* ViewContainerRef */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_0__angular_component__["m" /* ViewContainerRef */]) === "function" && _e || Object, typeof (_f = typeof __WEBPACK_IMPORTED_MODULE_4_ng2_toastr_ng2_toastr__["ToastOptions"] !== "undefined" && __WEBPACK_IMPORTED_MODULE_4_ng2_toastr_ng2_toastr__["ToastOptions"]) === "function" && _f || Object, typeof (_g = typeof __WEBPACK_IMPORTED_MODULE_3__config_global_settings__["a" /* GlobalSettings */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_3__config_global_settings__["a" /* GlobalSettings */]) === "function" && _g || Object, typeof (_h = typeof __WEBPACK_IMPORTED_MODULE_2__providers_providers_component__["b" /* ParisDBService */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_2__providers_providers_component__["b" /* ParisDBService */]) === "function" && _h || Object, typeof (_j = typeof __WEBPACK_IMPORTED_MODULE_2__providers_providers_component__["c" /* AutocompleteService */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_2__providers_providers_component__["c" /* AutocompleteService */]) === "function" && _j || Object, typeof (_k = typeof __WEBPACK_IMPORTED_MODULE_2__providers_providers_component__["d" /* GlobalProdSearch */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_2__providers_providers_component__["d" /* GlobalProdSearch */]) === "function" && _k || Object, typeof (_l = typeof __WEBPACK_IMPORTED_MODULE_0__angular_component__["o" /* NgZone */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_0__angular_component__["o" /* NgZone */]) === "function" && _l || Object])
], UsageResComponent);

var Entity = (function () {
    function Entity() {
    }
    return Entity;
}());
var AutoDataSource = (function () {
    function AutoDataSource() {
        this.processingModeList = [{ itemValue: '0', itemData: 'Immediate' },
            { itemValue: '1', itemData: 'Overnight' }, { itemValue: '2', itemData: 'Weekend' }];
        this.calculationTypeList = [];
        this.reportingGroupList = [];
        this.guildList = [];
        this.r2mGroupList = [];
        this.analystList = [];
        this.mfmList = [];
        this.showTypeList = [];
    }
    return AutoDataSource;
}());
var _a, _b, _c, _d, _e, _f, _g, _h, _j, _k, _l;


/***/ }),

/***/ 2041:
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "a", function() { return UsageSingleUpdateResComponent; });
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_0__angular_component__ = __webpack_require__(49);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_1__common_base_component__ = __webpack_require__(17);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_2__providers_providers_component__ = __webpack_require__(7);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_3__config_global_settings__ = __webpack_require__(25);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_4_ng2_toastr_ng2_toastr__ = __webpack_require__(11);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_4_ng2_toastr_ng2_toastr___default = __webpack_require__.n(__WEBPACK_IMPORTED_MODULE_4_ng2_toastr_ng2_toastr__);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_5__kendo_component__ = __webpack_require__(66);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_6_rxjs_observable_forkJoin__ = __webpack_require__(118);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_6_rxjs_observable_forkJoin___default = __webpack_require__.n(__WEBPACK_IMPORTED_MODULE_6_rxjs_observable_forkJoin__);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_7__common_constants__ = __webpack_require__(13);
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








var UsageSingleUpdateResComponent = (function (_super) {
    __extends(UsageSingleUpdateResComponent, _super);
    function UsageSingleUpdateResComponent(_router, aservice, _message, toastr, vcr, toastrOptions, globalSettings, service, autoservice, globalProdSearch) {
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
        _this.globalProdSearch = globalProdSearch;
        _this.onSaveSuccess = new __WEBPACK_IMPORTED_MODULE_0__angular_component__["h" /* EventEmitter */]();
        _this.onclickCancel = new __WEBPACK_IMPORTED_MODULE_0__angular_component__["h" /* EventEmitter */]();
        _this.disableNextButton = true;
        _this.disablePrevButton = true;
        _this.maxRowPerPage = 10;
        _this.flyOffMode = "";
        _this.dialogTitle = "";
        _this.appsettingsData = new __WEBPACK_IMPORTED_MODULE_7__common_constants__["q" /* AppsettingsModel */]();
        _this.subscriptions = [];
        _this.GridModel = [{ field: 'picNumber', title: "Picnbr", width: 120, filterable: true },
            { field: 'r2MCode', title: 'R2m cd', width: 80, filterable: true },
            { field: 'runNumber', title: 'Run number #', width: 150, filterable: true },
            { field: 'telecastDate', title: 'Telecast Date', width: 100, filterable: true },
            { field: 'callLetter', title: 'Call Letter', width: 150, filterable: true },
            { field: 'comment', title: 'Comment', width: 250, filterable: true }];
        _this.entity = new Entity();
        _this.autoDataSource = new AutoDataSource();
        _this.isLoading = true;
        _this.entity.Flag = _this.ActionFlags.Add;
        _this.controllerName = "QueueUsage";
        _this.entity.usageIndicator = 0;
        _this.mode = __WEBPACK_IMPORTED_MODULE_7__common_constants__["a" /* UserMessages */].PageModeAdd;
        _this.config.rowCallback = _this.changeGridRowColor;
        return _this;
    }
    UsageSingleUpdateResComponent.prototype.ngOnInit = function () {
        var _this = this;
        __webpack_require__.i(__WEBPACK_IMPORTED_MODULE_6_rxjs_observable_forkJoin__["forkJoin"])([this.autoservice.GetListItemData({ ItemValue: 2 }, __WEBPACK_IMPORTED_MODULE_7__common_constants__["h" /* ApiActionName */].GetMFMList),
            this.autoservice.GetListItemData({ ItemData: "RES_UTRACK_CANCEL" }, __WEBPACK_IMPORTED_MODULE_7__common_constants__["h" /* ApiActionName */].GetSystemCodeListCommonCode),
            this.service.GetDatafromJSONFile("ClientConfiguration"),
        ]).subscribe(function (results) {
            _this.appsettingsData = results[2].json();
            var strReportServer = _this.appsettingsData.ssrsReportSetting.ssrsReportServerUrl.split('/reportserver?');
            _this.entity.uploadReportUrl = strReportServer[0] + '/Reports/Pages/Report.aspx?ItemPath=%2f' + _this.appsettingsData.database.databaseName + "%2f" + "Residuals" + "%2fAirdates";
            _this.entity.errorReportUrl = strReportServer[0] + '/Reports/Pages/Report.aspx?ItemPath=%2f' + _this.appsettingsData.database.databaseName + "%2f" + "Residuals" + "%2fUsage+Upload+Errors";
            _this.autoDataSource.completeR2MList = results[0].json();
            _this.autoDataSource.cancellationReasonList = results[1].json();
            _this.autoDataSource.r2MList = _this.autoDataSource.completeR2MList.filter(function (item) { if ((item.itemValue.substring(0, 2) == "NW") || (item.itemValue.substring(0, 2) == "SY") || (item.itemValue.substring(0, 2) == "FX") || (item.itemValue.substring(0, 2) == "PT") || (item.itemValue.substring(0, 2) == "BC"))
                return item; });
            _this.isLoading = false;
        }, function (errData) { _this.isLoading = false; });
    };
    UsageSingleUpdateResComponent.prototype.onClickRadio = function (source) {
        switch (source) {
            case "singleUpdate":
                this.entity.showMassUpdateDetailPanel = false;
                this.clearFlyOffSearchCustom(null, "productMass");
                break;
            case "massUpdate":
                this.entity.showSingleUpdateDetailPanel = false;
                this.onChangeAutoComplete("SY", null, "runGroup");
                break;
            case "uploadUsage":
                this.entity.showMassUpdateDetailPanel = false;
                this.entity.showSingleUpdateDetailPanel = false;
                break;
            default: break;
        }
    };
    UsageSingleUpdateResComponent.prototype.onBlurEpisodeNumber = function (source) {
        switch (source) {
            case "singleUpdate":
                this.onChangeAutoComplete("NWPT", null, "r2M");
                this.entity.showSingleUpdateDetailPanel = true;
                break;
            case "massUpdate":
                this.clearFlyOffSearchCustom(null, "productMass");
                this.entity.currentPage = 1;
                this.getPageData();
                break;
            default: break;
        }
    };
    UsageSingleUpdateResComponent.prototype.onClickPreviousNext = function (mode) {
        var _this = this;
        if (this.validateMassUpdateSave()) {
            this.isLoading = true;
            this.getMassUpdateString();
            this.entity.calledFrom = "MassUpdate";
            this.service.InsertUpdateData(this.entity, this.controllerName).subscribe(function (result) {
                _this.message = result.json();
                if (_this.message.status) {
                    mode == 'Previous' ? _this.entity.currentPage-- : _this.entity.currentPage++;
                    _this.entity.mode = _this.mode == "Add" ? "Add" : null;
                    _this.getPageData();
                }
                else {
                    _this.showMessage(_this.message.lastUserMessage, __WEBPACK_IMPORTED_MODULE_7__common_constants__["a" /* UserMessages */].showMessageTitle, _this.message.userMessages);
                    _this.isLoading = false;
                }
            }, function (error) { this.isLoading = false; });
        }
    };
    UsageSingleUpdateResComponent.prototype.getPageData = function () {
        var _this = this;
        this.isLoading = true;
        this.service.SearchDataForDetail({ ProductId: this.entity.productId, EpisodeNumber: this.entity.episodeNumber, RunGroupCode: this.entity.runGroupCode, CurrentPage: this.entity.currentPage, CalledFrom: "MassDetail" }, this.controllerName).subscribe(function (result) {
            if (result.json().message.status) {
                _this.GridResult = result.json().entity.queueUsageMassUpdateEntityList;
                _this.entity.currentPage = result.json().entity.currentPage;
                _this.entity.pageCount = result.json().entity.pageCount;
                _this.autoDataSource.filteredRunGroupList = _this.autoDataSource.completeR2MList.filter(function (item) { if ((_this.entity.runGroupCode == "SY" && item.itemValue.substring(0, 2) == "NW") || (_this.entity.runGroupCode == "SY" && item.itemValue.substring(0, 2) == "SY") || (_this.entity.runGroupCode == "PT" && item.itemValue.substring(0, 2) == "PT") || (_this.entity.runGroupCode == "FXPT" && item.itemValue.substring(0, 2) == "FX") || (_this.entity.runGroupCode == "BC" && item.itemValue.substring(0, 2) == "BC"))
                    return item; });
                _this.GridResult.forEach(function (dataItem, index) {
                    dataItem.myIndex = index;
                    if (dataItem.runNumber)
                        dataItem.disableRunNumber = true;
                    else {
                        if (dataItem.myIndex == 0) {
                            if (_this.entity.prevRunNumber != null) {
                                dataItem.runNumber = _this.entity.prevRunNumber + 1;
                                dataItem.r2MCode = _this.entity.prevR2MCode;
                                dataItem.selectedr2MMass = _this.entity.prevSelectedr2MMass;
                                dataItem.historicalIndicator = _this.entity.prevHistoricalIndicator;
                                dataItem.nonUtrackIndicator = _this.entity.prevNonUtrackIndicator;
                                dataItem.oneThirdHouseholdIndicator = _this.entity.prevOneThirdHouseholdIndicator;
                                dataItem.callLetter = _this.entity.prevCallLetter;
                            }
                            else
                                dataItem.runNumber = 1;
                        }
                        if (dataItem.myIndex == (_this.maxRowPerPage - 1))
                            _this.enableDisableNext();
                    }
                    if (dataItem.r2MCode)
                        _this.onChangeAutoComplete(dataItem.r2MCode, dataItem, "r2MMass");
                    else {
                        dataItem.r2MCode = _this.getFirstItemValueFromContainer(_this.autoDataSource.filteredRunGroupList);
                        dataItem.selectedr2MMass = _this.getFirstItemDataFromContainer(_this.autoDataSource.filteredRunGroupList);
                    }
                    if (dataItem.telecastDateFormatted) {
                        dataItem.telecastDate = _this.ConvertToDateFormat(dataItem.telecastDateFormatted);
                        dataItem.telecastDateDash = _this.convertToDashSeparatedDate(dataItem.telecastDate);
                    }
                });
                _this.getProductData();
            }
        }, function (errData) { _this.isLoading = false; });
    };
    UsageSingleUpdateResComponent.prototype.convertToDashSeparatedDate = function (dt) {
        var month = dt.getMonth() + 1;
        var date = dt.getDate();
        if (month.toString().length == 1)
            var monthString = "0" + month.toString();
        else
            monthString = month.toString();
        if (date.toString().length == 1)
            var dateString = "0" + date.toString();
        else
            dateString = date.toString();
        return dt.getFullYear() + '-' + monthString + '-' + dateString;
    };
    UsageSingleUpdateResComponent.prototype.getProductData = function () {
        var _this = this;
        this.isLoading = true;
        __webpack_require__.i(__WEBPACK_IMPORTED_MODULE_6_rxjs_observable_forkJoin__["forkJoin"])([this.service.SearchDataForDetail({ ProductId: this.entity.productId, EpisodeNumber: this.entity.episodeNumber, R2MCode: 'get mfm_cd and product_length', CalledFrom: "TriggerDetail" }, this.controllerName),
            this.service.SearchDataForDetail({ productId: this.entity.productId, calledFrom: "ResCommonProductSearch" }, "ProductSearch")]).subscribe(function (results) {
            _this.entity.productLengthCode = results[0].json().entity ? results[0].json().entity.productLengthCode : null;
            _this.entity.mfmCode = results[0].json().entity ? results[0].json().entity.mfmCode : null;
            if (results[1].json().entity && results[1].json().entity.type == "TITLE") {
                _this.entity.combinedProduct = results[1].json().entity.productTitle;
                if (results[1].json().entity && results[1].json().entity.productType)
                    _this.entity.combinedProduct += " - " + results[1].json().entity.productType;
            }
            else {
                _this.entity.combinedProduct = results[1].json().entity ? results[1].json().entity.seasonTitle : "";
                if (results[1].json().entity && results[1].json().entity.episodeNumber)
                    _this.entity.combinedProduct += " - " + results[1].json().entity.episodeNumber;
                if (results[1].json().entity && results[1].json().entity.episodeTitle)
                    _this.entity.combinedProduct += " - " + results[1].json().entity.episodeTitle;
                if (results[1].json().entity && results[1].json().entity.productType)
                    _this.entity.combinedProduct += " - " + results[1].json().entity.productType;
            }
            _this.entity.combinedProduct = _this.entity.combinedProduct == "" ? "No Match Found" : _this.entity.combinedProduct;
            _this.enableDisableNextPrevious();
            _this.entity.showMassUpdateDetailPanel = true;
            _this.isLoading = false;
        }, function (errData) { _this.isLoading = false; });
    };
    UsageSingleUpdateResComponent.prototype.enableDisableNextPrevious = function () {
        if (this.entity.currentPage != 1 && this.entity.pageCount > 1 && this.entity.currentPage != this.entity.pageCount) {
            this.disableNextButton = this.disablePrevButton = false;
        }
        else if (this.entity.currentPage == 1 && this.entity.pageCount > 1) {
            this.disableNextButton = false;
            this.disablePrevButton = true;
        }
        else if (this.entity.currentPage == this.entity.pageCount && this.entity.pageCount != 1) {
            this.disableNextButton = true;
            this.disablePrevButton = false;
        }
        else if (this.entity.pageCount == 1)
            this.disableNextButton = this.disablePrevButton = true;
        this.enableDisableNext();
    };
    UsageSingleUpdateResComponent.prototype.onClickNextEpisode = function () {
        if (!this.entity.episodeNumber && !this.entity.productId)
            this.showMessage('Please enter an episode number or select a product first');
    };
    UsageSingleUpdateResComponent.prototype.getMassUpdateString = function () {
        var _this = this;
        this.entity.UpdateString = "";
        this.GridResult.forEach(function (item) {
            if (item.runNumber || item.telecastDate) {
                _this.entity.UpdateString += item.runId ? item.runId : "";
                _this.entity.UpdateString += "~";
                _this.entity.UpdateString += item.r2MCode ? item.r2MCode : "";
                _this.entity.UpdateString += "~";
                _this.entity.UpdateString += item.runNumber ? item.runNumber : "";
                _this.entity.UpdateString += "~";
                _this.entity.UpdateString += item.telecastDateDash ? item.telecastDateDash : "";
                _this.entity.UpdateString += "~";
                _this.entity.UpdateString += item.marketId ? item.marketId : "";
                _this.entity.UpdateString += "~";
                _this.entity.UpdateString += item.historicalIndicator == true ? 1 : 0;
                _this.entity.UpdateString += "~";
                _this.entity.UpdateString += item.nonUtrackIndicator == true ? 1 : 0;
                _this.entity.UpdateString += "~";
                _this.entity.UpdateString += item.oneThirdHouseholdIndicator == true ? 1 : 0;
                _this.entity.UpdateString += "~";
                _this.entity.UpdateString += item.cancellationCode ? item.cancellationCode : "";
                _this.entity.UpdateString += "|";
            }
        });
    };
    UsageSingleUpdateResComponent.prototype.onClickSave = function () {
        var _this = this;
        if (this.entity.usageIndicator == 0) {
            if (this.entity.queueUsageSingleUpdateEntity.historicalIndicator == true && this.entity.queueUsageSingleUpdateEntity.runNumber == null) {
                this.showMessage("Please enter Historical Run Number when Historical Run is checked ").subscribe(function (result) {
                    _this.setFocusAfterValidation("runNumber");
                });
                return;
            }
            if (this.entity.queueUsageSingleUpdateEntity.historicalIndicator != true && this.entity.queueUsageSingleUpdateEntity.runNumber != null) {
                this.showMessage("Cannot have Historical Run Number when Historical run is not checked");
                return;
            }
            if (this.entity.queueUsageSingleUpdateEntity.marketId == null && this.entity.queueUsageSingleUpdateEntity.r2MCode.substring(0, 2) == "PT" && this.entity.queueUsageSingleUpdateEntity.nonUtrackIndicator != true) {
                this.showMessage("Pay TV runs has to be Non-Interfaced runs. Please select a market");
                this.entity.queueUsageSingleUpdateEntity.nonUtrackIndicator = true;
                return;
            }
            if (this.entity.queueUsageSingleUpdateEntity.marketId == null && this.entity.queueUsageSingleUpdateEntity.r2MCode.substring(0, 2) == "PT") {
                this.showMessage("Please select a market when adding/ editing a Pay TV run");
                return;
            }
            if (this.entity.queueUsageSingleUpdateEntity.marketId == null && this.entity.queueUsageSingleUpdateEntity.nonUtrackIndicator == true && this.entity.queueUsageSingleUpdateEntity.r2MCode.substring(0, 2) == "SY") {
                this.showMessage("Please select a market when adding/editing a Non-Interface Run for Syndication");
                return;
            }
            this.entity.calledFrom = "SingleUpdate";
            this.SaveData();
        }
        if (this.entity.usageIndicator == 1) {
            if (this.validateMassUpdateSave()) {
                this.entity.calledFrom = "MassUpdate";
                this.getMassUpdateString();
                this.SaveData();
            }
        }
        if (this.entity.usageIndicator == 2) {
            this.entity.calledFrom = "UploadUsage";
            this.isLoading = true;
            this.service.InsertUpdateData({ fileContent: this.entity.fileContent, calledFrom: this.entity.calledFrom, Flag: this.entity.Flag, fileName: this.entity.fileName, uploadReportUrl: this.entity.uploadReportUrl, errorReportUrl: this.entity.errorReportUrl }, "QueueUsageUploadUsage").subscribe(function (result) {
                _this.message = result.json();
                if (_this.message.status) {
                    _this.GridResult = result.json().outParam;
                    _this.loadData();
                }
                else {
                    _this.showMessage(_this.message.lastUserMessage, __WEBPACK_IMPORTED_MODULE_7__common_constants__["a" /* UserMessages */].showMessageTitle, _this.message.userMessages);
                    _this.disableSaveButton = false;
                }
                _this.isLoading = false;
            }, function (error) { this.isLoading = false; });
        }
    };
    UsageSingleUpdateResComponent.prototype.validateMassUpdateSave = function () {
        var _this = this;
        for (var i = 0; i < this.GridResult.length; i++) {
            if (!this.GridResult[i].runNumber && this.GridResult[i].telecastDate) {
                this.showMessage("Please enter Run Number").subscribe(function (result) {
                    _this.setFocusAfterValidation("runNumberMass" + _this.GridResult[i].myIndex);
                });
                return;
            }
            if (!this.GridResult[i].telecastDate && this.GridResult[i].runNumber) {
                this.showMessage("Please enter Telecast Date").subscribe(function (result) {
                    _this.setFocusAfterValidation("airDate" + _this.GridResult[i].myIndex);
                });
                return;
            }
            if (this.GridResult[i].telecastDate && !this.validateDate(this.GridResult[i].telecastDateFormatted)) {
                if (this.GridResult[i].telecastDateFormatted == __WEBPACK_IMPORTED_MODULE_7__common_constants__["i" /* Formats */].DatePlaceHolder)
                    this.GridResult[i].telecastDateFormatted = null;
                else {
                    this.showMessage("Invalid Telecast Date").subscribe(function (result) {
                        _this.setFocusAfterValidation("airDate" + _this.GridResult[i].myIndex);
                    });
                    return;
                }
            }
            if (this.GridResult[i].cancellationCode && this.GridResult[i].r2MCode.substring(0, 2) == "PT" && this.GridResult[i].nonUtrackIndicator != true) {
                this.showMessage("Pay TV runs has to be Non- Interfaced runs.Please check Non- Interfaced checkbox and try again");
                return;
            }
            if (this.GridResult[i].runNumber != null && this.GridResult[i].marketId != null && this.GridResult[i].cancellationCode && this.GridResult[i].r2MCode.substring(0, 2) == 'PT') {
                this.showMessage("Please select a call letter when adding/editing a Pay TV run").subscribe(function (result) {
                    _this.setFocusAfterValidation("callLetter" + _this.GridResult[i].myIndex);
                });
                return;
            }
            if (this.GridResult[i].nonUtrackIndicator == true) {
                if (this.GridResult[i].runNumber != null && this.GridResult[i].marketId != null && this.GridResult[i].r2MCode.substring(0, 2) == 'SY') {
                    this.showMessage("Please select a call letter when adding/editing a Non-Interface Run for Syndication").subscribe(function (result) {
                        _this.setFocusAfterValidation("callLetter" + _this.GridResult[i].myIndex);
                    });
                    return;
                }
            }
        }
        if (this.GridResult[this.maxRowPerPage - 1] && this.GridResult[this.maxRowPerPage - 1].runNumber != null) {
            this.entity.prevRunNumber = this.GridResult[this.maxRowPerPage - 1].runNumber;
            this.entity.prevSelectedr2MMass = this.GridResult[this.maxRowPerPage - 1].selectedr2MMass;
            this.entity.prevR2MCode = this.GridResult[this.maxRowPerPage - 1].r2MCode;
            this.entity.prevHistoricalIndicator = this.GridResult[this.maxRowPerPage - 1].historicalIndicator;
            this.entity.prevNonUtrackIndicator = this.GridResult[this.maxRowPerPage - 1].nonUtrackIndicator;
            this.entity.prevOneThirdHouseholdIndicator = this.GridResult[this.maxRowPerPage - 1].oneThirdHouseholdIndicator;
            this.entity.prevCallLetter = this.GridResult[this.maxRowPerPage - 1].callLetter;
        }
        return true;
    };
    UsageSingleUpdateResComponent.prototype.SaveData = function () {
        var _this = this;
        this.isLoading = true;
        this.service.InsertUpdateData(this.entity, this.controllerName).subscribe(function (result) {
            _this.message = result.json();
            if (_this.message.status)
                _this.onSaveSuccess.emit(_this.message);
            else {
                _this.showMessage(_this.message.lastUserMessage, __WEBPACK_IMPORTED_MODULE_7__common_constants__["a" /* UserMessages */].showMessageTitle, _this.message.userMessages);
                _this.disableSaveButton = false;
            }
            _this.isLoading = false;
        }, function (error) { this.isLoading = false; });
    };
    UsageSingleUpdateResComponent.prototype.closeChild = function () {
        this.onclickCancel.emit();
    };
    UsageSingleUpdateResComponent.prototype.onChangeAutoComplete = function (value, dataItem, source) {
        var _this = this;
        switch (source) {
            case "r2M":
                this.entity.queueUsageSingleUpdateEntity.selectedR2M = this.getItemData(this.autoDataSource.r2MList, value, null);
                this.entity.queueUsageSingleUpdateEntity.r2MCode = value;
                this.isLoading = true;
                this.service.SearchDataForDetail({ ProductId: this.entity.queueUsageSingleUpdateEntity.productId, EpisodeNumber: this.entity.queueUsageSingleUpdateEntity.episodeNumber, R2MCode: this.entity.queueUsageSingleUpdateEntity.r2MCode, CalledFrom: "TriggerDetail" }, this.controllerName).subscribe(function (result) {
                    if (result.json().message.status)
                        _this.entity.queueUsageSingleUpdateEntity.triggeringRun = result.json().entity.triggeringRun;
                    _this.isLoading = false;
                }, function (errData) { _this.isLoading = false; });
                break;
            case "cancellation":
                this.entity.queueUsageSingleUpdateEntity.selectedCancellationReason = this.getItemData(this.autoDataSource.cancellationReasonList, value, null);
                this.entity.queueUsageSingleUpdateEntity.cancellationCode = value;
                break;
            case "runGroup":
                this.entity.selectedRunGroup = this.getItemData(this.autoDataSource.runGroupList, value, null);
                this.entity.runGroupCode = value;
                if (this.entity.productId || this.entity.episodeNumber) {
                    this.entity.currentPage = 1;
                    this.getPageData();
                }
                break;
            case "r2MMass":
                _a = [value, this.getItemData(this.autoDataSource.r2MList, value)], dataItem.r2MCode = _a[0], dataItem.selectedr2MMass = _a[1];
                if (dataItem.runNumber == null)
                    dataItem.runNumber = this.GridResult[dataItem.myIndex - 1].runNumber + 1;
                this.enableDisableNext();
                if (this.entity.productLengthCode == 145 && (this.entity.mfmCode == "FXPT" || this.entity.runGroupCode == "NW")) {
                    if (dataItem.r2MCode == "SY" || dataItem.r2MCode == "NWLN")
                        dataItem.oneThirdHouseholdIndicator = true;
                    else
                        dataItem.oneThirdHouseholdIndicator = false;
                }
                break;
            case "cancellationMass":
                _b = [value, this.getItemData(this.autoDataSource.cancellationReasonList, value)], dataItem.cancellationCode = _b[0], dataItem.selectedCancellationReason = _b[1];
                break;
            default: break;
        }
        var _a, _b;
    };
    UsageSingleUpdateResComponent.prototype.enableDisableNext = function () {
        var runNumberCount = 0;
        this.GridResult.forEach(function (item) {
            if (item.runNumber != null)
                runNumberCount++;
        });
        if (runNumberCount == this.maxRowPerPage)
            this.disableNextButton = false;
        else
            this.disableNextButton = true;
    };
    UsageSingleUpdateResComponent.prototype.onClearDate = function (dataItem, source) {
        switch (source) {
            case "telecastDate":
                this.entity.queueUsageSingleUpdateEntity.telecastDate = this.entity.queueUsageSingleUpdateEntity.telecastDateFormatted = null;
                break;
            case "airDate":
                dataItem.telecastDate = dataItem.telecastDateFormatted = null;
                break;
        }
    };
    UsageSingleUpdateResComponent.prototype.onChangeDate = function (value, dataItem, source) {
        switch (source) {
            case "telecastDate":
                this.entity.queueUsageSingleUpdateEntity.telecastDate = value;
                this.entity.queueUsageSingleUpdateEntity.telecastDateFormatted = this.ConvertToStringDateFormatFullLength(value);
                break;
            case "airDate":
                dataItem.telecastDate = value;
                dataItem.telecastDateFormatted = this.ConvertToStringDateFormatFullLength(value);
                dataItem.telecastDateDash = this.convertToDashSeparatedDate(dataItem.telecastDate);
                break;
            default: break;
        }
    };
    UsageSingleUpdateResComponent.prototype.openFlyoffSearch = function (rowIndex, mode) {
        var _this = this;
        this.flyOffMode = mode;
        this.flyoffRowIndex = rowIndex;
        if (this.flyOffMode == 'productMass')
            this.entity.oldProductId = this.entity != null ? this.entity.productId : "";
        if (mode == "product" || mode == "productMass") {
            this.subscriptions = [];
            this.subscriptions.push(this.globalProdSearch.singleClickRowSelected.subscribe(function (row) {
                _this.tempFlyoffRow = { dataItem: row };
                _this.onFlyOffOk();
            }));
            this.subscriptions.push(this.globalProdSearch.doubleClickRowSelected.subscribe(function (row) {
                _this.ondblClickflyoff(row);
            }));
            this.subscriptions.push(this.globalProdSearch.closeSearch.subscribe(function (row) {
                _this.subscriptions.forEach(function (subscription) { return subscription.unsubscribe(); });
            }));
            this.globalProdSearch.openGlobalProdSearch(true);
        }
    };
    UsageSingleUpdateResComponent.prototype.closeSearch = function (mode) {
        this.flyOffMode = "";
        this.tempFlyoffRow = null;
        if (mode == "product" || mode == "productMass") {
            this.subscriptions.forEach(function (subscription) { return subscription.unsubscribe(); });
            this.globalProdSearch.openGlobalProdSearch(false);
        }
        if (mode == "productMass" && this.entity.episodeNumber != null)
            this.entity.episodeNumber = null;
        if (this.entity.productId != this.entity.oldProductId && mode == "productMass") {
            this.entity.currentPage = 1;
            this.getPageData();
        }
    };
    UsageSingleUpdateResComponent.prototype.onClickflyoff = function (e) {
        this.tempFlyoffRow = e;
    };
    UsageSingleUpdateResComponent.prototype.ondblClickflyoff = function (e) {
        switch (this.flyOffMode) {
            case "product":
                this.entity.queueUsageSingleUpdateEntity.productId = e.dataItem.productId;
                this.entity.queueUsageSingleUpdateEntity.productTitle = e.dataItem.mpmNumber + ' - ' + e.dataItem.productTitle;
                break;
            case "marketSelection":
                this.entity.queueUsageSingleUpdateEntity.marketId = e.dataItem.marketId;
                this.entity.queueUsageSingleUpdateEntity.callLetterDigitalId = e.dataItem.callLetterDigitalId;
                this.entity.queueUsageSingleUpdateEntity.territoryCode = e.dataItem.territoryCode;
                this.entity.queueUsageSingleUpdateEntity.parisAffiliation = e.dataItem.parisAffiliation;
                this.entity.queueUsageSingleUpdateEntity.parisMarket = e.dataItem.parisMarket;
                this.entity.queueUsageSingleUpdateEntity.callLetter = e.dataItem.callLetter;
                this.entity.queueUsageSingleUpdateEntity.timezone = e.dataItem.timezone;
                break;
            case "productMass":
                this.entity.productId = e.dataItem.productId;
                this.entity.productTitle = e.dataItem.mpmNumber + ' - ' + e.dataItem.productTitle;
                break;
            case "marketSelectionMass":
                this.GridResult[this.flyoffRowIndex].callLetter = e.dataItem.callLetter;
                this.GridResult[this.flyoffRowIndex].marketId = e.dataItem.marketId;
                break;
            default: break;
        }
        this.closeSearch(this.flyOffMode);
    };
    UsageSingleUpdateResComponent.prototype.onFlyOffOk = function () {
        if (!this.tempFlyoffRow) {
            this.showMessage(__WEBPACK_IMPORTED_MODULE_7__common_constants__["a" /* UserMessages */].okselectRecord);
            return;
        }
        this.ondblClickflyoff(this.tempFlyoffRow);
    };
    UsageSingleUpdateResComponent.prototype.clearFlyOffSearchCustom = function (rowindex, source) {
        switch (source) {
            case "product":
                this.entity.queueUsageSingleUpdateEntity.productId = this.entity.queueUsageSingleUpdateEntity.productTitle = null;
                break;
            case "marketSelection":
                this.entity.queueUsageSingleUpdateEntity.marketId = this.entity.queueUsageSingleUpdateEntity.callLetterDigitalId = this.entity.queueUsageSingleUpdateEntity.territoryCode = this.entity.queueUsageSingleUpdateEntity.parisAffiliation = this.entity.queueUsageSingleUpdateEntity.parisMarket = this.entity.queueUsageSingleUpdateEntity.callLetter = this.entity.queueUsageSingleUpdateEntity.timezone = null;
                break;
            case "productMass":
                this.entity.productId = this.entity.productTitle = null;
                break;
            case "marketSelectionMass":
                this.GridResult[this.flyoffRowIndex].callLetter = this.GridResult[this.flyoffRowIndex].marketId = null;
                break;
            default: break;
        }
    };
    UsageSingleUpdateResComponent.prototype.onFileSelect = function (e) {
        var me = this;
        if (e.files[0].name.length > __WEBPACK_IMPORTED_MODULE_7__common_constants__["w" /* UploadUsageConstant */].UsageMaxFileLength)
            this.showMessage(__WEBPACK_IMPORTED_MODULE_7__common_constants__["a" /* UserMessages */].QueueUploadUsageFileLengthError);
        else if (e.files[0].name.indexOf(',') == -1) {
            me.entity.fileName = e.files[0].name;
            var reader = new FileReader();
            reader.readAsDataURL(e.files[0].rawFile);
            reader.onload = function () {
                me.entity.fileContent = reader.result;
            };
        }
        else
            this.showMessage(__WEBPACK_IMPORTED_MODULE_7__common_constants__["a" /* UserMessages */].DSAdjusmentsFileNameError);
    };
    UsageSingleUpdateResComponent.prototype.onFileRemove = function (e) {
        this.entity.fileName = null;
    };
    UsageSingleUpdateResComponent.prototype.changeGridRowColor = function (context) {
        return { red: context.dataItem.comment != "Uploaded Successfully" };
    };
    return UsageSingleUpdateResComponent;
}(__WEBPACK_IMPORTED_MODULE_1__common_base_component__["a" /* BaseComponent */]));
__decorate([
    __webpack_require__.i(__WEBPACK_IMPORTED_MODULE_0__angular_component__["j" /* Output */])('onSaveSuccess'),
    __metadata("design:type", Object)
], UsageSingleUpdateResComponent.prototype, "onSaveSuccess", void 0);
__decorate([
    __webpack_require__.i(__WEBPACK_IMPORTED_MODULE_0__angular_component__["j" /* Output */])('onclickCancel'),
    __metadata("design:type", Object)
], UsageSingleUpdateResComponent.prototype, "onclickCancel", void 0);
UsageSingleUpdateResComponent = __decorate([
    __webpack_require__.i(__WEBPACK_IMPORTED_MODULE_0__angular_component__["k" /* Component */])({
        selector: 'usage-singleupdate-res',
        template: __webpack_require__(2381),
        host: { '(window:resize)': 'onWindowResize($event)' }
    }),
    __metadata("design:paramtypes", [typeof (_a = typeof __WEBPACK_IMPORTED_MODULE_0__angular_component__["l" /* Router */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_0__angular_component__["l" /* Router */]) === "function" && _a || Object, typeof (_b = typeof __WEBPACK_IMPORTED_MODULE_2__providers_providers_component__["a" /* AuthenticationService */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_2__providers_providers_component__["a" /* AuthenticationService */]) === "function" && _b || Object, typeof (_c = typeof __WEBPACK_IMPORTED_MODULE_5__kendo_component__["j" /* DialogService */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_5__kendo_component__["j" /* DialogService */]) === "function" && _c || Object, typeof (_d = typeof __WEBPACK_IMPORTED_MODULE_4_ng2_toastr_ng2_toastr__["ToastsManager"] !== "undefined" && __WEBPACK_IMPORTED_MODULE_4_ng2_toastr_ng2_toastr__["ToastsManager"]) === "function" && _d || Object, typeof (_e = typeof __WEBPACK_IMPORTED_MODULE_0__angular_component__["m" /* ViewContainerRef */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_0__angular_component__["m" /* ViewContainerRef */]) === "function" && _e || Object, typeof (_f = typeof __WEBPACK_IMPORTED_MODULE_4_ng2_toastr_ng2_toastr__["ToastOptions"] !== "undefined" && __WEBPACK_IMPORTED_MODULE_4_ng2_toastr_ng2_toastr__["ToastOptions"]) === "function" && _f || Object, typeof (_g = typeof __WEBPACK_IMPORTED_MODULE_3__config_global_settings__["a" /* GlobalSettings */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_3__config_global_settings__["a" /* GlobalSettings */]) === "function" && _g || Object, typeof (_h = typeof __WEBPACK_IMPORTED_MODULE_2__providers_providers_component__["b" /* ParisDBService */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_2__providers_providers_component__["b" /* ParisDBService */]) === "function" && _h || Object, typeof (_j = typeof __WEBPACK_IMPORTED_MODULE_2__providers_providers_component__["c" /* AutocompleteService */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_2__providers_providers_component__["c" /* AutocompleteService */]) === "function" && _j || Object, typeof (_k = typeof __WEBPACK_IMPORTED_MODULE_2__providers_providers_component__["d" /* GlobalProdSearch */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_2__providers_providers_component__["d" /* GlobalProdSearch */]) === "function" && _k || Object])
], UsageSingleUpdateResComponent);

var Entity = (function () {
    function Entity() {
        this.showSingleUpdateDetailPanel = false;
        this.showMassUpdateDetailPanel = false;
        this.queueUsageSingleUpdateEntity = new QueueUsageSingleUpdateEntity();
    }
    return Entity;
}());
var QueueUsageSingleUpdateEntity = (function () {
    function QueueUsageSingleUpdateEntity() {
        this.nonUtrackIndicator = false;
        this.oneThirdHouseholdIndicator = false;
        this.historicalIndicator = false;
    }
    return QueueUsageSingleUpdateEntity;
}());
var AutoDataSource = (function () {
    function AutoDataSource() {
        this.completeR2MList = [];
        this.r2MList = [];
        this.cancellationReasonList = [];
        this.runGroupList = [{ itemData: "Basic Cable", itemValue: "BC" }, { itemData: "Fox Prime Time", itemValue: "FXPT" }, { itemData: "Pay TV", itemValue: "PT" }, { itemData: "Syndication/Network", itemValue: "SY" }];
        this.filteredRunGroupList = [];
    }
    return AutoDataSource;
}());
var _a, _b, _c, _d, _e, _f, _g, _h, _j, _k;


/***/ }),

/***/ 2042:
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "a", function() { return UsageUploadUsageResComponent; });
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_0__angular_component__ = __webpack_require__(49);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_1__common_base_component__ = __webpack_require__(17);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_2__providers_providers_component__ = __webpack_require__(7);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_3__config_global_settings__ = __webpack_require__(25);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_4_ng2_toastr_ng2_toastr__ = __webpack_require__(11);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_4_ng2_toastr_ng2_toastr___default = __webpack_require__.n(__WEBPACK_IMPORTED_MODULE_4_ng2_toastr_ng2_toastr__);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_5__kendo_component__ = __webpack_require__(66);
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






var UsageUploadUsageResComponent = (function (_super) {
    __extends(UsageUploadUsageResComponent, _super);
    function UsageUploadUsageResComponent(_router, aservice, _message, toastr, vcr, toastrOptions, globalSettings, service, autoservice, zone, renderer) {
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
        _this.zone = zone;
        _this.renderer = renderer;
        _this.onSaveSuccess = new __WEBPACK_IMPORTED_MODULE_0__angular_component__["h" /* EventEmitter */]();
        _this.onclickCancel = new __WEBPACK_IMPORTED_MODULE_0__angular_component__["h" /* EventEmitter */]();
        _this.isLoading = true;
        _this.entity = new Entity();
        _this.entity.Flag = _this.ActionFlags.Add;
        _this.controllerName = "QueueUsage";
        _this.entity.usageIndicator = 2;
        return _this;
    }
    return UsageUploadUsageResComponent;
}(__WEBPACK_IMPORTED_MODULE_1__common_base_component__["a" /* BaseComponent */]));
__decorate([
    __webpack_require__.i(__WEBPACK_IMPORTED_MODULE_0__angular_component__["j" /* Output */])('onSaveSuccess'),
    __metadata("design:type", Object)
], UsageUploadUsageResComponent.prototype, "onSaveSuccess", void 0);
__decorate([
    __webpack_require__.i(__WEBPACK_IMPORTED_MODULE_0__angular_component__["j" /* Output */])('onclickCancel'),
    __metadata("design:type", Object)
], UsageUploadUsageResComponent.prototype, "onclickCancel", void 0);
UsageUploadUsageResComponent = __decorate([
    __webpack_require__.i(__WEBPACK_IMPORTED_MODULE_0__angular_component__["k" /* Component */])({
        selector: 'usage-uploadusage-res',
        template: __webpack_require__(2382),
        host: { '(window:resize)': 'onWindowResize($event)' }
    }),
    __metadata("design:paramtypes", [typeof (_a = typeof __WEBPACK_IMPORTED_MODULE_0__angular_component__["l" /* Router */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_0__angular_component__["l" /* Router */]) === "function" && _a || Object, typeof (_b = typeof __WEBPACK_IMPORTED_MODULE_2__providers_providers_component__["a" /* AuthenticationService */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_2__providers_providers_component__["a" /* AuthenticationService */]) === "function" && _b || Object, typeof (_c = typeof __WEBPACK_IMPORTED_MODULE_5__kendo_component__["j" /* DialogService */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_5__kendo_component__["j" /* DialogService */]) === "function" && _c || Object, typeof (_d = typeof __WEBPACK_IMPORTED_MODULE_4_ng2_toastr_ng2_toastr__["ToastsManager"] !== "undefined" && __WEBPACK_IMPORTED_MODULE_4_ng2_toastr_ng2_toastr__["ToastsManager"]) === "function" && _d || Object, typeof (_e = typeof __WEBPACK_IMPORTED_MODULE_0__angular_component__["m" /* ViewContainerRef */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_0__angular_component__["m" /* ViewContainerRef */]) === "function" && _e || Object, typeof (_f = typeof __WEBPACK_IMPORTED_MODULE_4_ng2_toastr_ng2_toastr__["ToastOptions"] !== "undefined" && __WEBPACK_IMPORTED_MODULE_4_ng2_toastr_ng2_toastr__["ToastOptions"]) === "function" && _f || Object, typeof (_g = typeof __WEBPACK_IMPORTED_MODULE_3__config_global_settings__["a" /* GlobalSettings */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_3__config_global_settings__["a" /* GlobalSettings */]) === "function" && _g || Object, typeof (_h = typeof __WEBPACK_IMPORTED_MODULE_2__providers_providers_component__["b" /* ParisDBService */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_2__providers_providers_component__["b" /* ParisDBService */]) === "function" && _h || Object, typeof (_j = typeof __WEBPACK_IMPORTED_MODULE_2__providers_providers_component__["c" /* AutocompleteService */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_2__providers_providers_component__["c" /* AutocompleteService */]) === "function" && _j || Object, typeof (_k = typeof __WEBPACK_IMPORTED_MODULE_0__angular_component__["o" /* NgZone */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_0__angular_component__["o" /* NgZone */]) === "function" && _k || Object, typeof (_l = typeof __WEBPACK_IMPORTED_MODULE_0__angular_component__["s" /* Renderer2 */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_0__angular_component__["s" /* Renderer2 */]) === "function" && _l || Object])
], UsageUploadUsageResComponent);

var Entity = (function () {
    function Entity() {
    }
    return Entity;
}());
var _a, _b, _c, _d, _e, _f, _g, _h, _j, _k, _l;


/***/ }),

/***/ 2378:
/***/ (function(module, exports) {

module.exports = "\r\nQueue";

/***/ }),

/***/ 2379:
/***/ (function(module, exports) {

module.exports = "Mass Upload\r\n";

/***/ }),

/***/ 2380:
/***/ (function(module, exports) {

module.exports = "<div class=\"row\">\r\n    <div class=\"natural-source\" #naturalSource>\r\n        <div class=\"center-block ns-all-controls two-lvl-ctrl full-width\">\r\n            <div class=\"row dsp-flex\">\r\n                <div class=\"col-xs-12 col-sm-6 col-md-4 col-lg-3\">\r\n                    <div class=\"form-group\">\r\n                        <div class=\"mask-text data-clear-button\">\r\n                            <input type=\"text\" name=\"product\" inputfocus [(ngModel)]=\"searchModel.productTitle\" readonly />\r\n                            <label class=\"control-label\" for=\"product\"> Title </label>\r\n                            <span class=\"k-icon k-clear-value k-i-close\" title=\"clear\" (click)=\"clearFlyOffSearch($event,'product')\">\r\n                            </span>\r\n                            <span class=\"cust-side-btn\" (click)=\"openFlyoffSearch('product')\" title=\"Flyoff Search\">\r\n                                <span class=\"k-icon k-i-find-and-replace\"></span>\r\n                            </span>\r\n                            <i class=\"bar\"></i>\r\n                        </div>\r\n                    </div>\r\n                </div>\r\n                <div class=\"col-xs-12 col-sm-6 col-md-2\">\r\n                    <div class=\"form-group\">\r\n                        <div class=\"mask-text cust-text-focus\">\r\n                            <datepicker name=\"reportingDate\" id=\"reportingDate\" [(datepickerValue)]=\"searchModel.reportingDate\" (onClear)=\"onClearReportingDate()\" (onChange)=\"onChangeReportingDate($event)\" [(ngModel)]=\"searchModel.reportingDateFormatted\" ngDefaultControl class=\" cust-widget\"></datepicker>\r\n                            <label class=\"control-label\">Reporting Date <span class=\"k-required\">*</span></label>\r\n                            <i class=\"bar\"></i>\r\n                        </div>\r\n                    </div>\r\n                </div>\r\n                <div class=\"col-xs-12 col-sm-6 col-lg-3\">\r\n                    <div class=\"form-group\">\r\n                        <div class=\"mask-text cust-text-focus\">\r\n                            <multiselect [(dataSource)]=\"autoDataSource.guildList\" [(selectedValues)]=\"searchModel.guildDesc\" class=\"cust-widget\" (OnValueChange)=\"onChangeMultiselect($event,'guild')\"></multiselect>\r\n                            <label class=\"control-label\">Guild <span class=\"k-required\">*</span> </label>\r\n                            <i class=\"bar\"></i>\r\n                        </div>\r\n                    </div>\r\n                </div>\r\n                <div class=\"col-xs-12 col-sm-3 col-md-3 col-lg-2\">\r\n                    <div class=\"form-group\">\r\n                        <div class=\"mask-text cust-text-focus\">\r\n                            <multiselect [(dataSource)]=\"autoDataSource.r2mGroupList\" [(selectedValues)]=\"searchModel.r2mGroupDesc\" class=\"cust-widget\" (OnValueChange)=\"onChangeMultiselect($event,'r2mGroup')\"></multiselect>\r\n                            <label class=\"control-label\">R2M Grp </label>\r\n                            <i class=\"bar\"></i>\r\n                        </div>\r\n                    </div>\r\n                </div>\r\n                <div class=\"col-xs-12 col-sm-3 col-md-3 col-lg-2\">\r\n                    <div class=\"form-group\">\r\n                        <div class=\"mask-text\">\r\n                            <autocompletelist [(AutodataSource)]=\"autoDataSource.reportingGroupList\" [(selectedValue)]=\"searchModel.reportingGroupDesc\" (onValueChange)=\"onChangeMenuType($event,'reportingGroup')\" [istoggle]=\"'true'\" class=\"cust-widget\"></autocompletelist>\r\n                            <label class=\"control-label\">Reporting Group <span class=\"k-required\">*</span> </label>\r\n                            <i class=\"bar\"></i>\r\n                        </div>\r\n                    </div>\r\n                </div>\r\n                <div class=\"col-xs-12 col-sm-6 col-md-3 col-lg-offset-3\">\r\n                    <div class=\"form-group\">\r\n                        <searchresetbuttonpanel (onSearchClick)=\"onClickSearch()\" (onResetClick)=\"onClickReset()\"></searchresetbuttonpanel>\r\n                    </div>\r\n                </div>\r\n                <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                    <div class=\"form-group\">\r\n                        <span class=\"ad-search\"> Advance Search </span>\r\n                        <kendo-switch [(ngModel)]=\"togglePanel.showAdvancedSearch\" (click)=\"toggleAdvanceSearch()\"></kendo-switch>\r\n                    </div>\r\n                </div>\r\n            </div>\r\n        </div>\r\n    </div>\r\n</div>\r\n<div class=\"kendo-panel kendo-panel-default\" *ngIf=\"togglePanel.showAdvancedSearch\" #advanceSearchElm>\r\n    <div class=\"kendo-panel-heading\">\r\n        <b> Advance Search</b>\r\n    </div>\r\n    <div class=\"kendo-panel-body\">\r\n        <div class=\"row\">\r\n            <div class=\"col-xs-12 col-sm-6 col-md-3 col-lg-2\">\r\n                <div class=\"form-group\">\r\n                    <div class=\"mask-text\">\r\n                        <autocompletelist name=\"calculationTypeList\" [(AutodataSource)]=\"autoDataSource.calculationTypeList\" [(selectedValue)]=\"searchModel.calculationDesc\" (onValueChange)=\"onChangeMenuType($event,'calculationType')\" [istoggle]=\"'true'\" class=\"cust-widget\"></autocompletelist>\r\n                        <label class=\"control-label\">Calculation Type <span class=\"k-required\">*</span> </label>\r\n                        <i class=\"bar\"></i>\r\n                    </div>\r\n                </div>\r\n            </div>\r\n            <div class=\"col-xs-12 col-sm-6 col-md-3 col-lg-2\">\r\n                <div class=\"form-group\">\r\n                    <div class=\"mask-text\">\r\n                        <autocompletelist [(AutodataSource)]=\"autoDataSource.processingModeList\" [(selectedValue)]=\"searchModel.processingModeDesc\" (onValueChange)=\"onChangeMenuType($event,'processingMode')\" [istoggle]=\"'true'\" class=\"cust-widget\"></autocompletelist>\r\n                        <label class=\"control-label\">Processing Mode <span class=\"k-required\">*</span></label>\r\n                        <i class=\"bar\"></i>\r\n                    </div>\r\n                </div>\r\n            </div>\r\n            <div class=\"col-xs-12 col-md-3 col-lg-2\">\r\n                <div class=\"form-group\">\r\n                    <div class=\"mask-text\">\r\n                        <autocompletelist [(AutodataSource)]=\"autoDataSource.analystList\" [(selectedValue)]=\"searchModel.analystDesc\" (onValueChange)=\"onChangeMenuType($event,'analyst')\" [istoggle]=\"'true'\" class=\"cust-widget\"></autocompletelist>\r\n                        <label class=\"control-label\">Analyst </label>\r\n                        <i class=\"bar\"></i>\r\n                    </div>\r\n                </div>\r\n            </div>\r\n\r\n            <div class=\"col-xs-12 col-md-3 col-lg-2\">\r\n                <div class=\"form-group\">\r\n                    <div class=\"mask-text\">\r\n                        <autocompletelist [(AutodataSource)]=\"autoDataSource.showTypeList\" [(selectedValue)]=\"searchModel.showTypeDesc\" (onValueChange)=\"onChangeMenuType($event,'showType')\" [istoggle]=\"'true'\" class=\"cust-widget\"></autocompletelist>\r\n                        <label class=\"control-label\">Show Type </label>\r\n                        <i class=\"bar\"></i>\r\n                    </div>\r\n                </div>\r\n            </div>\r\n            <div class=\"col-xs-12 col-md-6 col-lg-4\">\r\n                <div class=\"form-group control-inline-row\">\r\n                    <label class=\"control control-checkbox checkbox-inline\">\r\n                        Historical\r\n                        <input type=\"checkbox\" name=\"historicalIndicator\" [checked]=\"searchModel.historicalIndicator\" [value]=true [(ngModel)]=\"searchModel.historicalIndicator\">\r\n                        <div class=\"control-indicator\"></div>\r\n                    </label>\r\n                    <label class=\"control control-checkbox checkbox-inline\">\r\n                        Version\r\n                        <input type=\"checkbox\" name=\"versionIndicator\" [checked]=\"searchModel.versionIndicator\" [value]=true [(ngModel)]=\"searchModel.versionIndicator\">\r\n                        <div class=\"control-indicator\"></div>\r\n                    </label>\r\n                    <label class=\"control control-checkbox checkbox-inline\">\r\n                        Override Threshold\r\n                        <input type=\"checkbox\" name=\"overrideThresholdIndicator\" [checked]=\"searchModel.overrideThresholdIndicator\" [value]=true [(ngModel)]=\"searchModel.overrideThresholdIndicator\">\r\n                        <div class=\"control-indicator\"></div>\r\n                    </label>\r\n                </div>\r\n            </div>\r\n            <div class=\"clearfix visible-lg-block\">\r\n            </div>\r\n            <div class=\"col-xs-12 col-md-2 col-lg-3\">\r\n                <div class=\"form-group\">\r\n                    <div class=\"mask-text cust-text-focus\">\r\n                        <multiselect [(dataSource)]=\"autoDataSource.mfmList\" [(selectedValues)]=\"searchModel.mfmDesc\" class=\"cust-widget\" (OnValueChange)=\"onChangeMultiselect($event,'mfm')\"></multiselect>\r\n                        <label class=\"control-label\">MFM </label>\r\n                        <i class=\"bar\"></i>\r\n                    </div>\r\n                </div>\r\n            </div>\r\n        </div>\r\n    </div>\r\n</div>\r\n<div class=\"split-widget\" [style.height.px]=\"splitHeight\">\r\n    <split direction=\"vertical\" [gutterSize]=\"spliterSepratorSize\">\r\n        <split-area [size]=\"panSize\" #spliAreaHeight>\r\n            <div class=\"kendo-panel kendo-panel-default\" [class.disable-uppanel]=\"togglePanel.showPanelUpdate\">\r\n                <div class=\"kendo-panel-heading\">\r\n                    <div class=\"row\">\r\n                        <div class=\"col-xs-4\"><b>Selected Product</b></div>\r\n                    </div>\r\n                    <buttonpanel (onClickAdd)=\"onClickAdd()\" (onClickUpdate)=\"onClickUpdateRecord()\" (onClickDelete)=\"onClickDelete()\" [PanelAccess]=\"buttonPanelAccess\"></buttonpanel>\r\n                </div>\r\n                <div class=\"kendo-panel-body\">\r\n                    <section class=\"top-result-ctrl\" #topResultCtrl>\r\n                        <div class=\"form-group\">\r\n                            <button [disabled]=\"(GridResult == null || GridResult.length == 0 || mySelection.length == 0)\" (click)=\"onClickSave()\" [primary]=\"true\" kendoButton>Submit</button>\r\n                        </div>\r\n                    </section>\r\n                    <div class=\"clearfix\"></div>\r\n                    <div class=\"row\">\r\n                        <div class=\"col-xs-12\">\r\n                            <gridviewcomplex [class.visibilityHidden]=\"!gridData\" [data]=\"gridData\" [config]=\"config\" [columns]=\"GridModel\" [state]=\"state\" [selectAll]=\"'true'\" [(mySelection)]=\"mySelection\" (onMultiSelect)=\"onMultiselect($event)\" (resetFilter)=\"resetFilter()\" (dataStateChange)=\"dataStateChange($event)\"></gridviewcomplex>\r\n                        </div>\r\n                    </div>\r\n                </div>\r\n            </div>\r\n        </split-area>\r\n        <split-area [size]=\"100-panSize\" *ngIf=\"togglePanel.showPanelUpdate\">\r\n            <div class=\"kendo-panel kendo-panel-default\">\r\n                <div class=\"kendo-panel-heading\" data-panel=\"data-panel\" *ngIf=\"togglePanel.showPanelUpdate\">\r\n                    <span data-tooltip-left=\"Return\" class=\"pull-right p-btn-return \" (click)=\"onReturn();\">\r\n                        <i class=\"glyphicon glyphicon-share-alt\"> </i>\r\n                    </span>\r\n                    <span *ngIf=\"togglePanel.showPanelUpdate\" class=\"pull-right mode-label\">\r\n                        <small> Mode : </small>  <span class=\"label label-info\">{{mode}}</span>\r\n                    </span>\r\n                </div>\r\n                <ng-container>\r\n                    <usage-singleupdate-res (onclickCancel)=\"close()\" (onSaveSuccess)=\"onclickSaveSuccess($event)\"></usage-singleupdate-res>\r\n                </ng-container>\r\n            </div>\r\n        </split-area>\r\n    </split>\r\n</div>\r\n<loader *ngIf=\"isLoading\"></loader>";

/***/ }),

/***/ 2381:
/***/ (function(module, exports) {

module.exports = "<div class=\"kendo-panel-body view-panel\">\r\n    <div class=\"row form-group\">\r\n        <div class=\"col-xs-12\">\r\n            <div class=\"form-group control-inline-row\">\r\n                <label class=\"control control-radio radio-inline\">\r\n                    Single Update\r\n                    <input type=\"radio\" name=\"usageAddOption\" [value]=\"0\" [(ngModel)]=\"entity.usageIndicator\" (click)=\"onClickRadio('singleUpdate')\">\r\n                    <div class=\"control-indicator\"></div>\r\n                </label>\r\n                <label class=\"control control-radio radio-inline\">\r\n                    Mass Update\r\n                    <input type=\"radio\" name=\"usageAddOption\" [value]=\"1\" [(ngModel)]=\"entity.usageIndicator\" (click)=\"onClickRadio('massUpdate')\">\r\n                    <div class=\"control-indicator\"></div>\r\n                </label>\r\n                <label class=\"control control-radio radio-inline\">\r\n                    Upload Usage\r\n                    <input type=\"radio\" name=\"usageAddOption\" [value]=\"2\" [(ngModel)]=\"entity.usageIndicator\" (click)=\"onClickRadio('uploadUsage')\">\r\n                    <div class=\"control-indicator\"></div>\r\n                </label>\r\n            </div>\r\n        </div>\r\n    </div>\r\n    <div class=\"row\" *ngIf=\"entity.usageIndicator == 0\">\r\n        <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n            <div class=\"form-group\">\r\n                <div class=\"mask-text\">\r\n                    <input type=\"text\" name=\"episodeNumber\" inputfocus maxlength=\"25\" [(ngModel)]=\"entity.queueUsageSingleUpdateEntity.episodeNumber\" (blur)=\"onBlurEpisodeNumber('singleUpdate')\" />\r\n                    <label class=\"control-label\">Episode Number</label>\r\n                    <i class=\"bar\"></i>\r\n                </div>\r\n            </div>\r\n        </div>\r\n        <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n            <div class=\"form-group\">\r\n                <div class=\"mask-text data-clear-button\">\r\n                    <input type=\"text\" name=\"Product\" inputfocus [(ngModel)]=\"entity.queueUsageSingleUpdateEntity.productTitle\" readonly />\r\n                    <label class=\"control-label\" for=\"Product\"> Product </label>\r\n                    <span class=\"k-icon k-clear-value k-i-close\" title=\"clear\" (click)=\"clearFlyOffSearchCustom(null,'product')\">\r\n                    </span>\r\n                    <span class=\"cust-side-btn\" (click)=\"openFlyoffSearch(null,'product')\" title=\"Flyoff Search\">\r\n                        <span class=\"k-icon k-i-find-and-replace\"></span>\r\n                    </span>\r\n                    <i class=\"bar\"></i>\r\n                </div>\r\n            </div>\r\n        </div>\r\n    </div>\r\n    <div class=\"row\" *ngIf=\"entity.showSingleUpdateDetailPanel && entity.usageIndicator == 0\">\r\n        <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n            <div class=\"form-group\">\r\n                <div class=\"mask-text\">\r\n                    <autocompletelist [(AutodataSource)]=\"autoDataSource.r2MList\" [(selectedValue)]=\"entity.queueUsageSingleUpdateEntity.selectedR2M\" (onValueChange)=\"onChangeAutoComplete($event,null,'r2M')\" [istoggle]=\"'true'\" class=\"cust-widget\"></autocompletelist>\r\n                    <label class=\"control-label\"> R2M <span class=\"k-required\"> * </span></label>\r\n                    <i class=\"bar\"></i>\r\n                </div>\r\n            </div>\r\n        </div>\r\n        <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n            <div class=\"form-group\">\r\n                <label class=\"control control-checkbox\">\r\n                    Historical Run\r\n                    <input type=\"checkbox\" name=\"historicalRun\" [checked]=\"entity.queueUsageSingleUpdateEntity.historicalIndicator\" [(ngModel)]=\"entity.queueUsageSingleUpdateEntity.historicalIndicator\" />\r\n                    <div class=\"control-indicator\"></div>\r\n                </label>\r\n            </div>\r\n        </div>\r\n        <div class=\"visible-sm-block clearfix\"></div>\r\n        <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n            <div class=\"form-group cust-widget\">\r\n                <kendo-numerictextbox name=\"runNumber\" [format]=\"'#'\" [decimals]=\"0\" [value]=\"entity.queueUsageSingleUpdateEntity.runNumber\" [min]=\"1\" [max]=\"9999\" [autoCorrect]=\"true\" [(ngModel)]=\"entity.queueUsageSingleUpdateEntity.runNumber\">\r\n                </kendo-numerictextbox>\r\n                <label class=\"control-label\">Run Nbr</label>\r\n                <i class=\"bar\"></i>\r\n            </div>\r\n        </div>\r\n        <div class=\"col-xs-12 col-sm-6 col-md-3\" *ngIf=\"entity.queueUsageSingleUpdateEntity.historicalIndicator !=true\">\r\n            <div class=\"form-group\">\r\n                <div class=\"mask-text\">\r\n                    <input type=\"text\" name=\"triggeringRun\" inputfocus [(ngModel)]=\"entity.queueUsageSingleUpdateEntity.triggeringRun\" maxlength=\"5\" [disabled]=\"true\" />\r\n                    <label class=\"control-label\">Triggering Run</label>\r\n                    <i class=\"bar\"></i>\r\n                </div>\r\n            </div>\r\n        </div>\r\n    </div>\r\n    <div class=\"row\" *ngIf=\"entity.showSingleUpdateDetailPanel && entity.usageIndicator == 0\">\r\n        <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n            <div class=\"form-group\">\r\n                <div class=\"mask-text cust-text-focus\">\r\n                    <datepicker name=\"telecastDate\" id=\"telecastDate\" [(datepickerValue)]=\"entity.queueUsageSingleUpdateEntity.telecastDate\" (onClear)=\"onClearDate('telecastDate')\" (onChange)=\"onChangeDate($event,null,'telecastDate')\" [(ngModel)]=\"entity.queueUsageSingleUpdateEntity.telecastDateFormatted\" ngDefaultControl class=\" cust-widget\"></datepicker>\r\n                    <label class=\"control-label\">Telecast Date <span class=\"k-required\"> * </span> </label>\r\n                    <i class=\"bar\"></i>\r\n                </div>\r\n            </div>\r\n        </div>\r\n        <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n            <div class=\"row\">\r\n                <div class=\"col-xs-6\">\r\n                    <div class=\"form-group\">\r\n                        <label class=\"control control-checkbox\">\r\n                            Non-Interfaced Run\r\n                            <input type=\"checkbox\" name=\"nonInterfacedRun\" [checked]=\"entity.queueUsageSingleUpdateEntity.nonUtrackIndicator\" [(ngModel)]=\"entity.queueUsageSingleUpdateEntity.nonUtrackIndicator\" />\r\n                            <div class=\"control-indicator\"></div>\r\n                        </label>\r\n                    </div>\r\n                </div>\r\n                <div class=\"col-xs-6\">\r\n                    <div class=\"form-group\">\r\n                        <label class=\"control control-checkbox\">\r\n                            More than or equal to 1/3 Household\r\n                            <input type=\"checkbox\" name=\"household\" [checked]=\"entity.queueUsageSingleUpdateEntity.oneThirdHouseholdIndicator\" [(ngModel)]=\"entity.queueUsageSingleUpdateEntity.oneThirdHouseholdIndicator\" />\r\n                            <div class=\"control-indicator\"></div>\r\n                        </label>\r\n                    </div>\r\n                </div>\r\n            </div>\r\n        </div>\r\n        <div class=\"col-xs-12 col-md-6\">\r\n            <div class=\"form-group\">\r\n                <div class=\"mask-text\">\r\n                    <textarea rows=\"3\" id=\"comment\" [(ngModel)]=\"entity.queueUsageSingleUpdateEntity.comment\" name=\"comment\" maxlength=\"1000\" inputfocus></textarea>\r\n                    <label class=\"control-label\">Comment </label>\r\n                    <i class=\"bar\"></i>\r\n                </div>\r\n            </div>\r\n        </div>\r\n    </div>\r\n    <div class=\"row\" *ngIf=\"entity.showSingleUpdateDetailPanel && entity.usageIndicator == 0\">\r\n        <div class=\"col-xs-12\">\r\n            <h5 class=\"h5\"> <span>Interfaced Run</span></h5>\r\n        </div>\r\n        <div class=\"col-xs-12 col-sm-6 col-md-2\">\r\n            <div class=\"form-group\">\r\n                <div class=\"mask-text\">\r\n                    <input type=\"text\" name=\"trackId\" inputfocus [(ngModel)]=\"entity.queueUsageSingleUpdateEntity.uTrackId\" [disabled]=\"true\" />\r\n                    <label class=\"control-label\">ID</label>\r\n                    <i class=\"bar\"></i>\r\n                </div>\r\n            </div>\r\n        </div>\r\n        <div class=\"col-xs-12 col-sm-6 col-md-2\">\r\n            <div class=\"form-group\">\r\n                <div class=\"mask-text data-clear-button\">\r\n                    <input type=\"text\" name=\"territoryCode\" inputfocus [(ngModel)]=\"entity.queueUsageSingleUpdateEntity.territoryCode\" readonly />\r\n                    <label class=\"control-label\" for=\"Product\"> Territory </label>\r\n                    <span class=\"k-icon k-clear-value k-i-close\" title=\"clear\" (click)=\"clearFlyOffSearchCustom(null,'marketSelection')\">\r\n                    </span>\r\n                    <span class=\"cust-side-btn\" (click)=\"openFlyoffSearch(null,'marketSelection')\" title=\"Flyoff Search\" [class.disable-flyoff]=\"entity.queueUsageSingleUpdateEntity.nonUtrackIndicator != true\">\r\n                        <span class=\"k-icon k-i-find-and-replace\"></span>\r\n                    </span>\r\n                    <i class=\"bar\"></i>\r\n                </div>\r\n            </div>\r\n        </div>\r\n        <div class=\"col-xs-12 col-sm-6 col-md-2\">\r\n            <div class=\"form-group\">\r\n                <div class=\"mask-text\">\r\n                    <input type=\"text\" name=\"r2M\" inputfocus [(ngModel)]=\"entity.queueUsageSingleUpdateEntity.r2M\" [disabled]=\"true\" />\r\n                    <label class=\"control-label\">R2M</label>\r\n                    <i class=\"bar\"></i>\r\n                </div>\r\n            </div>\r\n        </div>\r\n        <div class=\"col-xs-12 col-sm-6 col-md-2\">\r\n            <div class=\"form-group\">\r\n                <div class=\"mask-text\">\r\n                    <input type=\"text\" name=\"run\" inputfocus [(ngModel)]=\"entity.queueUsageSingleUpdateEntity.run\" [disabled]=\"true\" />\r\n                    <label class=\"control-label\">Run</label>\r\n                    <i class=\"bar\"></i>\r\n                </div>\r\n            </div>\r\n        </div>\r\n        <div class=\"col-xs-12 col-sm-6 col-md-2\">\r\n            <div class=\"form-group\">\r\n                <div class=\"mask-text\">\r\n                    <input type=\"text\" name=\"callSign\" inputfocus [(ngModel)]=\"entity.queueUsageSingleUpdateEntity.callLetter\" [disabled]=\"true\" />\r\n                    <label class=\"control-label\">Call Sign</label>\r\n                    <i class=\"bar\"></i>\r\n                </div>\r\n            </div>\r\n        </div>\r\n        <div class=\"col-xs-12 col-sm-6 col-md-2\">\r\n            <div class=\"form-group\">\r\n                <div class=\"mask-text\">\r\n                    <input type=\"text\" name=\"callSignDig\" inputfocus [(ngModel)]=\"entity.queueUsageSingleUpdateEntity.callLetterDigitalId\" [disabled]=\"true\" />\r\n                    <label class=\"control-label\">Call Sign (Dig)</label>\r\n                    <i class=\"bar\"></i>\r\n                </div>\r\n            </div>\r\n        </div>\r\n    </div>\r\n    <div class=\"row\" *ngIf=\"entity.showSingleUpdateDetailPanel && entity.usageIndicator == 0\">\r\n        <div class=\"col-xs-12 col-sm-6 col-md-2\">\r\n            <div class=\"form-group\">\r\n                <div class=\"mask-text\">\r\n                    <input type=\"text\" name=\"airDate\" inputfocus [(ngModel)]=\"entity.queueUsageSingleUpdateEntity.airDate\" [disabled]=\"true\" />\r\n                    <label class=\"control-label\">Air Date</label>\r\n                    <i class=\"bar\"></i>\r\n                </div>\r\n            </div>\r\n        </div>\r\n        <div class=\"col-xs-12 col-sm-6 col-md-2\">\r\n            <div class=\"form-group\">\r\n                <div class=\"mask-text\">\r\n                    <input type=\"text\" name=\"parisMarket\" inputfocus [(ngModel)]=\"entity.queueUsageSingleUpdateEntity.parisMarket\" [disabled]=\"true\" />\r\n                    <label class=\"control-label\">Paris Market</label>\r\n                    <i class=\"bar\"></i>\r\n                </div>\r\n            </div>\r\n        </div>\r\n        <div class=\"col-xs-12 col-sm-6 col-md-2\">\r\n            <div class=\"form-group\">\r\n                <div class=\"mask-text\">\r\n                    <input type=\"text\" name=\"parisAffiliation\" inputfocus [(ngModel)]=\"entity.queueUsageSingleUpdateEntity.parisAffiliation\" [disabled]=\"true\" />\r\n                    <label class=\"control-label\">Paris Affiliation</label>\r\n                    <i class=\"bar\"></i>\r\n                </div>\r\n            </div>\r\n        </div>\r\n        <div class=\"col-xs-12 col-sm-6 col-md-2\">\r\n            <div class=\"form-group\">\r\n                <div class=\"mask-text\">\r\n                    <input type=\"text\" name=\"startTime\" inputfocus [(ngModel)]=\"entity.queueUsageSingleUpdateEntity.startTime\" [disabled]=\"true\" />\r\n                    <label class=\"control-label\">Start Time</label>\r\n                    <i class=\"bar\"></i>\r\n                </div>\r\n            </div>\r\n        </div>\r\n        <div class=\"col-xs-12 col-sm-6 col-md-2\">\r\n            <div class=\"form-group\">\r\n                <div class=\"mask-text\">\r\n                    <input type=\"text\" name=\"endTime\" inputfocus [(ngModel)]=\"entity.queueUsageSingleUpdateEntity.endTime\" [disabled]=\"true\" />\r\n                    <label class=\"control-label\">End Time</label>\r\n                    <i class=\"bar\"></i>\r\n                </div>\r\n            </div>\r\n        </div>\r\n        <div class=\"col-xs-12 col-sm-6 col-md-2\">\r\n            <div class=\"form-group\">\r\n                <div class=\"mask-text\">\r\n                    <input type=\"text\" name=\"timeZone\" inputfocus [(ngModel)]=\"entity.queueUsageSingleUpdateEntity.timezone\" [disabled]=\"true\" />\r\n                    <label class=\"control-label\">Time Zone</label>\r\n                    <i class=\"bar\"></i>\r\n                </div>\r\n            </div>\r\n        </div>\r\n    </div>\r\n    <div class=\"row\" *ngIf=\"entity.showSingleUpdateDetailPanel && entity.usageIndicator == 0\">\r\n        <div class=\"col-xs-12 col-sm-6 col-md-2\">\r\n            <div class=\"form-group\">\r\n                <div class=\"mask-text\">\r\n                    <input type=\"text\" name=\"created\" inputfocus [(ngModel)]=\"entity.queueUsageSingleUpdateEntity.created\" [disabled]=\"true\" />\r\n                    <label class=\"control-label\">Created</label>\r\n                    <i class=\"bar\"></i>\r\n                </div>\r\n            </div>\r\n        </div>\r\n        <div class=\"col-xs-12 col-sm-6 col-md-2\">\r\n            <div class=\"form-group\">\r\n                <div class=\"mask-text\">\r\n                    <input type=\"text\" name=\"revised\" inputfocus [(ngModel)]=\"entity.queueUsageSingleUpdateEntity.revised\" [disabled]=\"true\" />\r\n                    <label class=\"control-label\">Revised</label>\r\n                    <i class=\"bar\"></i>\r\n                </div>\r\n            </div>\r\n        </div>\r\n    </div>\r\n    <div class=\"row\" *ngIf=\"entity.showSingleUpdateDetailPanel && entity.usageIndicator == 0\">\r\n        <div class=\"col-xs-12\">\r\n            <h5 class=\"h5\"> <span>Cancellation</span></h5>\r\n        </div>\r\n        <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n            <div class=\"form-group\">\r\n                <div class=\"mask-text\">\r\n                    <autocompletelist [(AutodataSource)]=\"autoDataSource.cancellationReasonList\" [(selectedValue)]=\"entity.queueUsageSingleUpdateEntity.selectedCancellationReason\" (onValueChange)=\"onChangeAutoComplete($event,null,'cancellation')\" [istoggle]=\"'true'\" class=\"cust-widget\" [Disabled]=\"mode =='Add'\"></autocompletelist>\r\n                    <label class=\"control-label\">Reason</label>\r\n                    <i class=\"bar\"></i>\r\n                </div>\r\n            </div>\r\n        </div>\r\n        <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n            <div class=\"form-group\">\r\n                <div class=\"mask-text\">\r\n                    <input type=\"text\" name=\"CancelledOn\" inputfocus [(ngModel)]=\"entity.queueUsageSingleUpdateEntity.cancelledDate\" [disabled]=\"true\" />\r\n                    <label class=\"control-label\">Cancelled On</label>\r\n                    <i class=\"bar\"></i>\r\n                </div>\r\n            </div>\r\n        </div>\r\n        <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n            <div class=\"form-group\">\r\n                <div class=\"mask-text\">\r\n                    <input type=\"text\" name=\"CancelledBy\" inputfocus [(ngModel)]=\"entity.queueUsageSingleUpdateEntity.cancelledBy\" [disabled]=\"true\" />\r\n                    <label class=\"control-label\">Cancelled By</label>\r\n                    <i class=\"bar\"></i>\r\n                </div>\r\n            </div>\r\n        </div>\r\n\r\n    </div>\r\n    <div class=\"row\" *ngIf=\"entity.usageIndicator == 1\">\r\n        <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n            <div class=\"form-group\">\r\n                <div class=\"mask-text\">\r\n                    <input type=\"text\" name=\"episodeNumberMass\" inputfocus maxlength=\"25\" [(ngModel)]=\"entity.episodeNumber\" (blur)=\"onBlurEpisodeNumber('massUpdate')\" />\r\n                    <label class=\"control-label\">Episode Number</label>\r\n                    <i class=\"bar\"></i>\r\n                </div>\r\n            </div>\r\n        </div>\r\n        <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n            <div class=\"form-group\">\r\n                <div class=\"mask-text data-clear-button\">\r\n                    <input type=\"text\" name=\"Product\" inputfocus [(ngModel)]=\"entity.productTitle\" readonly />\r\n                    <label class=\"control-label\" for=\"Product\"> Product </label>\r\n                    <span class=\"k-icon k-clear-value k-i-close\" title=\"clear\" (click)=\"clearFlyOffSearchCustom(null,'productMass')\">\r\n                    </span>\r\n                    <span class=\"cust-side-btn\" (click)=\"openFlyoffSearch(null,'productMass')\" title=\"Flyoff Search\">\r\n                        <span class=\"k-icon k-i-find-and-replace\"></span>\r\n                    </span>\r\n                    <i class=\"bar\"></i>\r\n                </div>\r\n            </div>\r\n        </div>\r\n        <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n            <div class=\"form-group\">\r\n                <div class=\"mask-text\">\r\n                    <autocompletelist [(AutodataSource)]=\"autoDataSource.runGroupList\" [(selectedValue)]=\"entity.selectedRunGroup\" (onValueChange)=\"onChangeAutoComplete($event,null,'runGroup')\" [istoggle]=\"'true'\" class=\"cust-widget\"></autocompletelist>\r\n                    <label class=\"control-label\">Run Group <span class=\"k-required\"> * </span></label>\r\n                    <i class=\"bar\"></i>\r\n                </div>\r\n            </div>\r\n        </div>\r\n        <div class=\"col-xs-12 col-xs-offset-5 col-sm-6 col-sm-offset-0 col-md-3\">\r\n            <button (click)=\"onClickNextEpisode()\" [primary]=\"true\" kendoButton>Next Episode</button>\r\n        </div>\r\n    </div>\r\n    <div class=\"row\" *ngIf=\"entity.showMassUpdateDetailPanel\">\r\n        <div class=\"col-xs-12 col-sm-6 col-md-6\">\r\n            <div class=\"form-group\">\r\n                <strong class=\"vp-title\">Product :</strong>\r\n                <p class=\"vp-value\">{{entity?.combinedProduct}}</p>\r\n            </div>\r\n        </div>\r\n    </div>\r\n    <div class=\"row\" *ngIf=\"entity.showMassUpdateDetailPanel\">\r\n        <div class=\"col-xs-12\">\r\n            <h5 class=\"h5\"> <span>Usage Maintenance</span></h5>\r\n        </div>\r\n    </div>\r\n    <div class=\"row\" *ngIf=\"entity.showMassUpdateDetailPanel\">\r\n        <div class=\"tbl-content table-responsive\" [style.height.px]=\"500\" #tblContent>\r\n            <table class=\"table table-bordered table-condensed table-striped\">\r\n                <thead>\r\n                    <tr>\r\n                        <th width=\"150\" align=\"center\"><b>R2M</b></th>\r\n                        <th width=\"100\" align=\"center\"><b>Run </b></th>\r\n                        <th width=\"100\" align=\"center\"><b>Air Date</b></th>\r\n                        <th width=\"200\" align=\"center\"><b>City/Call Letter</b></th>\r\n                        <th width=\"50\" align=\"center\"><b>Historical Run</b></th>\r\n                        <th width=\"100\" align=\"center\"><b>Non-Interfaced Run </b></th>\r\n                        <th width=\"200\" align=\"center\"><b> More than or equal to 1/3 Household </b></th>\r\n                        <th width=\"200\" align=\"center\"><b>Cancellation Reason</b></th>\r\n                    </tr>\r\n                </thead>\r\n                <tbody>\r\n                    <tr *ngFor=\"let dataItem of GridResult;let rowIndex=index;\">\r\n                        <td width=\"150\">\r\n                            <div class=\"form-group resetMarg\">\r\n                                <div class=\"mask-text\">\r\n                                    <autocompletelist attr.name=\"runGroup{{dataItem.myIndex}}\" [(AutodataSource)]=\"autoDataSource.filteredRunGroupList\" (onValueChange)=\"onChangeAutoComplete($event,dataItem,'r2MMass')\" [(selectedValue)]=\"dataItem.selectedr2MMass\" [istoggle]=\"'true'\" class=\"cust-widget\" [Disabled]=\"dataItem.disableRowIndicator==true\"></autocompletelist>\r\n                                    <i class=\"bar\"></i>\r\n                                </div>\r\n                            </div>\r\n                        </td>\r\n                        <td width=\"100\">\r\n                            <div class=\"form-group resetMarg\">\r\n                                <div class=\"mask-text cust-widget cust-text-focus\">\r\n                                    <kendo-numerictextbox attr.name=\"runNumberMass{{dataItem.myIndex}}\" [format]=\"'#'\" [decimals]=\"0\" [min]=\"1\" [max]=\"999999999\" [value]=\"dataItem.runNumber\" [autoCorrect]=\"true\" [step]=\"1\" [(ngModel)]=\"dataItem.runNumber\" [disabled]=\"(dataItem.disableRowIndicator==true ||dataItem.disableRunNumber ==true)\"> </kendo-numerictextbox>\r\n                                    <i class=\"bar\"></i>\r\n                                </div>\r\n                            </div>\r\n                        </td>\r\n                        <td width=\"100\">\r\n                            <div class=\"form-group resetMarg\">\r\n                                <div class=\"mask-text cust-text-focus\">\r\n                                    <datepicker attr.name=\"airDate{{dataItem.myIndex}}\" id=\"airDate\" [(datepickerValue)]=\"dataItem.telecastDate\" (onClear)=\"onClearDate('airDate')\" (onChange)=\"onChangeDate($event,dataItem,'airDate')\" [(ngModel)]=\"dataItem.telecastDateFormatted\" ngDefaultControl class=\" cust-widget\" [isDisabled]=\"dataItem.disableRowIndicator==true\"></datepicker>\r\n                                    <i class=\"bar\"></i>\r\n                                </div>\r\n                            </div>\r\n                        </td>\r\n                        <td width=\"200\">\r\n                            <div class=\"form-group resetMarg\">\r\n                                <div class=\"mask-text data-clear-button\">\r\n                                    <input type=\"text\" name=\"callLetter{{dataItem.myIndex}}\" inputfocus [(ngModel)]=\"dataItem.callLetter\" readonly />\r\n                                    <span class=\"k-icon k-clear-value k-i-close\" title=\"clear\" (click)=\"clearFlyOffSearchCustom($event,dataItem,'marketSelectionMass')\">\r\n                                    </span>\r\n                                    <span class=\"cust-side-btn\" (click)=\"openFlyoffSearch(dataItem.myIndex,'marketSelectionMass')\" title=\"Flyoff Search\" [class.disable-flyoff]=\"dataItem.disableRowIndicator==true\">\r\n                                        <span class=\"k-icon k-i-find-and-replace\"></span>\r\n                                    </span>\r\n                                    <i class=\"bar\"></i>\r\n                                </div>\r\n                            </div>\r\n                        </td>\r\n                        <td width=\"50\">\r\n                            <div class=\"form-group resetMarg\">\r\n                                <label class=\"control control-checkbox\">\r\n                                    <input type=\"checkbox\" name=\"historicalRunMass\" [checked]=\"dataItem.historicalIndicator\" [(ngModel)]=\"dataItem.historicalIndicator\" [disabled]=\"dataItem.disableHistoricalIndicator == 'Y' ||dataItem.disableRowIndicator==true \" />\r\n                                    <div class=\"control-indicator\"></div>\r\n                                </label>\r\n                            </div>\r\n                        </td>\r\n                        <td width=\"100\">\r\n                            <div class=\"form-group resetMarg\">\r\n                                <label class=\"control control-checkbox\">\r\n                                    <input type=\"checkbox\" name=\"nonInterfaceRunMass\" [checked]=\"dataItem.nonUtrackIndicator\" [(ngModel)]=\"dataItem.nonUtrackIndicator\" [disabled]=\"dataItem.disableRowIndicator==true \" />\r\n                                    <div class=\"control-indicator\"></div>\r\n                                </label>\r\n                            </div>\r\n                        </td>\r\n                        <td width=\"200\">\r\n                            <div class=\"form-group resetMarg\">\r\n                                <label class=\"control control-checkbox\">\r\n                                    <input type=\"checkbox\" name=\"householdMass\" [checked]=\"dataItem.oneThirdHouseholdIndicator\" [(ngModel)]=\"dataItem.oneThirdHouseholdIndicator\" [disabled]=\"dataItem.disableRowIndicator==true \" />\r\n                                    <div class=\"control-indicator\"></div>\r\n                                </label>\r\n                            </div>\r\n                        </td>\r\n                        <td width=\"200\">\r\n                            <div class=\"form-group resetMarg\">\r\n                                <div class=\"mask-text\">\r\n                                    <autocompletelist [(AutodataSource)]=\"autoDataSource.cancellationReasonList\" [(selectedValue)]=\"dataItem.selectedCancellationReason\" (onValueChange)=\"onChangeAutoComplete($event,dataItem,'cancellationMass')\" [istoggle]=\"'true'\" class=\"cust-widget\" [Disabled]=\"dataItem.disableCancellationIndicator=='Y' || dataItem.runNumber == null\"></autocompletelist>\r\n                                    <i class=\"bar\"></i>\r\n                                </div>\r\n                            </div>\r\n                        </td>\r\n                    </tr>\r\n                </tbody>\r\n            </table>\r\n        </div>\r\n    </div>\r\n    <div class=\"row\" *ngIf=\"entity.usageIndicator == 2\">\r\n        <div class=\"col-xs-12 col-md-6\">\r\n            <div class=\"form-group\">\r\n                <strong class=\"vp-title float-none\"> Data File(.csv) : <span class=\"k-required\"> *</span></strong>\r\n                <div class=\"mask-text\">\r\n                    <fileupload (onSelectFile)=\"onFileSelect($event)\" (onRemoveFile)=\"onFileRemove($event)\"></fileupload>\r\n                </div>\r\n            </div>\r\n            <div class=\"row\">\r\n                <div class=\"col-xs-12\">\r\n                    <gridview *ngIf=\"gridData\" [data]=\"gridData\" [config]=\"config\" [columns]=\"GridModel\" [state]=\"state\" (resetFilter)=\"resetFilter()\" (dataStateChange)=\"dataStateChange($event)\"></gridview>\r\n                </div>\r\n            </div>\r\n        </div>\r\n    </div>\r\n    <div class=\"kendo-panel-footer\">\r\n        <div class=\"pull-left label label-default\" *ngIf=\"entity.showMassUpdateDetailPanel\">\r\n            <i style=\"font-size:13px\"> Page <strong> {{ entity?.currentPage }}</strong> of <strong>{{ entity?.pageCount }} </strong></i>\r\n        </div>\r\n        <div class=\"inline-control text-right\">\r\n            <div class=\"inline-group\"><button [disabled]=\"!entity.showMassUpdateDetailPanel || disablePrevButton\" (click)=\"onClickPreviousNext('Previous')\" [primary]=\"true\" kendoButton>Previous</button></div>\r\n            <div class=\"inline-group\"> <button [disabled]=\"!entity.showMassUpdateDetailPanel || disableNextButton\" (click)=\"onClickPreviousNext('Next')\" [primary]=\"true\" kendoButton>Next</button></div>\r\n            <div class=\"inline-group\"><savecancelbuttonpanel [disableSaveButton]=\"((entity.usageIndicator == 0 && !entity.queueUsageSingleUpdateEntity.telecastDate)|| (entity.usageIndicator == 1 && (!entity.selectedRunGroup ||GridResult == null)) ||(entity.usageIndicator == 2 &&!entity.fileName ))\" (onSaveClick)=\"onClickSave()\" (onCancelClick)=\"closeChild()\"></savecancelbuttonpanel></div>\r\n        </div>\r\n    </div>\r\n</div>\r\n<kendo-dialog title=\"Market Selection\" *ngIf=\"flyOffMode =='marketSelection'|| flyOffMode =='marketSelectionMass'\" (close)=\"closeSearch()\" [ngClass]=\"'cust-kendo-dialog edit-dialog full-dialog'\" [ngDraggable]=\"draggable\" [handle]=\"myHandle\">\r\n    <div class=\"dlg-draggable \" #myHandle>\r\n    </div>\r\n    <marketselectionsearch (ondblClickRow)=\"ondblClickflyoff($event)\" (onSingleClickRow)=\"onClickflyoff($event)\"></marketselectionsearch>\r\n    <div class=\"cust-kendo-dialog-buttons text-right\">\r\n        <button class=\"k-button k-primary\" (click)=\"onFlyOffOk()\">OK</button>\r\n        <button class=\"k-button\" (click)=\"closeSearch()\">Cancel</button>\r\n    </div>\r\n</kendo-dialog>\r\n<kendo-dialog *ngIf=\"gridData\" (close)=\"closeChild()\" [ngClass]=\"'cust-kendo-dialog edit-dialog lg-dialog'\" [ngDraggable]=\"draggable\" [handle]=\"myHandle\">\r\n    <div class=\"dlg-draggable \" #myHandle>\r\n    </div>\r\n    <div class=\"cust-kendo-content minHeight view-panel\">\r\n        <section class=\"top-result-ctrl\" #topResultCtrl></section>\r\n        <div class=\"clearfix\"></div>\r\n        <div class=\"row\">\r\n            <div class=\"col-xs-12\">\r\n                <gridview *ngIf=\"gridData\" [data]=\"gridData\" [config]=\"config\" [columns]=\"GridModel\" [state]=\"state\" (resetFilter)=\"resetFilter()\" (dataStateChange)=\"dataStateChange($event)\"></gridview>\r\n            </div>\r\n        </div>\r\n    </div>\r\n    <div class=\"cust-kendo-dialog-buttons\">\r\n        <div class=\"inline-control form-group text-right\">\r\n            <div class=\"inline-group \"><button (click)=\"closeChild()\" kendoButton [primary]=\"true\">Close</button></div>\r\n        </div>\r\n    </div>\r\n</kendo-dialog>\r\n<loader *ngIf=\"isLoading\"></loader>";

/***/ }),

/***/ 2382:
/***/ (function(module, exports) {

module.exports = "Usage Upload";

/***/ })

});
//# sourceMappingURL=12-chunk.1c8ac2fb60e553d7c8b5.js.map