webpackJsonp([42],{

/***/ 2113:
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "a", function() { return ContractHierResComponent; });
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_0__angular_component__ = __webpack_require__(46);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_1__kendo_component__ = __webpack_require__(69);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_2__providers_providers_component__ = __webpack_require__(9);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_3_ng2_toastr_ng2_toastr__ = __webpack_require__(12);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_3_ng2_toastr_ng2_toastr___default = __webpack_require__.n(__WEBPACK_IMPORTED_MODULE_3_ng2_toastr_ng2_toastr__);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_4__common_basetree_component__ = __webpack_require__(866);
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
        var _this = this;
        if (!this.searchModel.myIndex && this.treeEntity.treeNodes.length > 0)
            this.treeEntity.expandedKeys = [0];
        else if (this.searchModel.myIndex && this.treeEntity.treeNodes.length > 0) {
            var node = this.getNodesBySearchCriteria({ childNodes: this.treeEntity.treeNodes }, this.searchModel.nodeId, "nodeId");
            if (!node)
                node = this.getNodesBySearchCriteria({ childNodes: this.treeEntity.treeNodes }, this.searchModel.guildStkRoleId, "guildStkRoleId");
            if (node) {
                this.searchModel.myIndex = node.myIndex;
                this.treeEntity.selectedKeys = [];
                this.treeEntity.selectedKeys = [node.myIndex];
                this.updateGuildLocalStorage({ dataItem: node });
                this.treeEntity.expandedKeys = [];
                node.nodeFullPath.forEach(function (i) { return _this.treeEntity.expandedKeys.push(i); });
            }
        }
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
                this.treeEntity.expandedKeys = node.nodeFullPath;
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
    ContractHierResComponent.prototype.onExpandNode = function (expandedNodes) {
        var _this = this;
        this.treeEntity.treeNodes.forEach(function (d) { _this.removeChildFromExpand(d, expandedNodes); });
    };
    ContractHierResComponent.prototype.removeChildFromExpand = function (item, expandedNodes) {
        var _this = this;
        if (item.childNodes && item.childNodes.length > 0) {
            if (expandedNodes.filter(function (d) { return d == item.myIndex; }).length == 0) {
                this.treeEntity.expandedNotReqKeys = [];
                this.getChildNodeId(item);
                this.treeEntity.expandedKeys = this.treeEntity.expandedKeys.filter(function (x) { return !_this.treeEntity.expandedNotReqKeys.includes(x); });
                this.treeEntity.expandedNotReqKeys = [];
            }
            else
                for (var i = 0; i < item.childNodes.length; i++)
                    this.removeChildFromExpand(item.childNodes[i], expandedNodes);
        }
    };
    ContractHierResComponent.prototype.getChildNodeId = function (item) {
        var _this = this;
        this.treeEntity.expandedNotReqKeys.push(item.myIndex);
        if (item.childNodes && item.childNodes.length > 0)
            item.childNodes.forEach(function (d) { _this.getChildNodeId(d); });
        return;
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
        template: __webpack_require__(2122),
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
        this.expandedNotReqKeys = [];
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

/***/ 2114:
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "a", function() { return ProductSearchResComponent; });
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_0__angular_component__ = __webpack_require__(46);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_1__progress_kendo_angular_dialog__ = __webpack_require__(21);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_2__config_global_settings__ = __webpack_require__(25);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_3__common_constants__ = __webpack_require__(14);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_4__common_message_component__ = __webpack_require__(275);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_5__providers_providers_component__ = __webpack_require__(9);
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
    Object.defineProperty(ProductSearchResComponent.prototype, "clearSelectedProduct", {
        set: function (value) {
            if (value == true)
                this.selectedProduct = null;
        },
        enumerable: true,
        configurable: true
    });
    ProductSearchResComponent.prototype.ngOnInit = function () {
        this.updateSelectedProduct();
    };
    ProductSearchResComponent.prototype.ngOnDestroy = function () {
        this.globalProdSearch.singleClickRowSelected.observers = [];
        this.globalProdSearch.doubleClickRowSelected.observers = [];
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
        localStorage.removeItem("setupTalentPayeeBeneficMetaData");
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
    __webpack_require__.i(__WEBPACK_IMPORTED_MODULE_0__angular_component__["i" /* Input */])(),
    __metadata("design:type", Boolean),
    __metadata("design:paramtypes", [Boolean])
], ProductSearchResComponent.prototype, "clearSelectedProduct", null);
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
        template: __webpack_require__(2123),
        encapsulation: __WEBPACK_IMPORTED_MODULE_0__angular_component__["p" /* ViewEncapsulation */].None
    }),
    __metadata("design:paramtypes", [typeof (_a = typeof __WEBPACK_IMPORTED_MODULE_0__angular_component__["l" /* Router */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_0__angular_component__["l" /* Router */]) === "function" && _a || Object, typeof (_b = typeof __WEBPACK_IMPORTED_MODULE_0__angular_component__["o" /* NgZone */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_0__angular_component__["o" /* NgZone */]) === "function" && _b || Object, typeof (_c = typeof __WEBPACK_IMPORTED_MODULE_1__progress_kendo_angular_dialog__["d" /* DialogService */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_1__progress_kendo_angular_dialog__["d" /* DialogService */]) === "function" && _c || Object, typeof (_d = typeof __WEBPACK_IMPORTED_MODULE_2__config_global_settings__["a" /* GlobalSettings */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_2__config_global_settings__["a" /* GlobalSettings */]) === "function" && _d || Object, typeof (_e = typeof __WEBPACK_IMPORTED_MODULE_5__providers_providers_component__["b" /* ParisDBService */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_5__providers_providers_component__["b" /* ParisDBService */]) === "function" && _e || Object, typeof (_f = typeof __WEBPACK_IMPORTED_MODULE_5__providers_providers_component__["d" /* GlobalProdSearch */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_5__providers_providers_component__["d" /* GlobalProdSearch */]) === "function" && _f || Object])
], ProductSearchResComponent);

var _a, _b, _c, _d, _e, _f;


/***/ }),

/***/ 2115:
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "a", function() { return ItemHierResCommonComponent; });
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_0__angular_component__ = __webpack_require__(46);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_1__kendo_component__ = __webpack_require__(69);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_2__providers_providers_component__ = __webpack_require__(9);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_3__config_global_settings__ = __webpack_require__(25);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_4_ng2_toastr_ng2_toastr__ = __webpack_require__(12);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_4_ng2_toastr_ng2_toastr___default = __webpack_require__.n(__WEBPACK_IMPORTED_MODULE_4_ng2_toastr_ng2_toastr__);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_5__common_constants__ = __webpack_require__(14);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_6_rxjs_observable_forkJoin__ = __webpack_require__(97);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_6_rxjs_observable_forkJoin___default = __webpack_require__.n(__WEBPACK_IMPORTED_MODULE_6_rxjs_observable_forkJoin__);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_7__common_basetree_component__ = __webpack_require__(866);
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
                var node = _this.getNodesBySearchCriteria({ childNodes: results.json().entityList }, _this.newNodePrimaryKey, (_this.newNodePrimaryKey.indexOf("D") == 0 || _this.newNodePrimaryKey.indexOf("Iadj") == 0) ? 'nodeId' : 'nodeId1');
                if (node) {
                    if (node.nodeType.indexOf('INCEXC') > -1 || node.nodeType == 'ITM' || node.nodeType == 'ITMSUB' || node.nodeType == 'TITMSUB' || _this.newNodePrimaryKey.indexOf("D") == 0 || node.nodeType == 'IADJ')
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
        template: __webpack_require__(2128),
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

/***/ 2116:
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "a", function() { return ResidualsCommonModule; });
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_0__angular_component__ = __webpack_require__(46);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_1__common_pariscommon_Module__ = __webpack_require__(449);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_2__flyoffsearch_flyoffsearch_module__ = __webpack_require__(865);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_3__kendo_component__ = __webpack_require__(69);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_4__common_loader_module__ = __webpack_require__(274);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_5__productsearchres_productsearchres_component__ = __webpack_require__(2114);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_6__contracthierarchy_contracthierarchy_component__ = __webpack_require__(2113);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_7__setup_itemhierarchy_setupproductdetailitemhierarchy_component__ = __webpack_require__(2115);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_8__setup_itemhierarchy_includeexcluderes_component__ = __webpack_require__(2119);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_9__setup_itemhierarchy_itemhieradjustmentdetail_component__ = __webpack_require__(2120);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_10__setup_itemhierarchy_itemhieritemdetail_component__ = __webpack_require__(2121);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_11__setup_itemhierarchy_definition_component__ = __webpack_require__(2118);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_12__directives_parisdirective_module__ = __webpack_require__(450);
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

/***/ 2118:
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "a", function() { return SetupProductDetailItemHierDefinitionComponent; });
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_0__angular_component__ = __webpack_require__(46);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_1__kendo_component__ = __webpack_require__(69);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_2__providers_providers_component__ = __webpack_require__(9);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_3__config_global_settings__ = __webpack_require__(25);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_4_ng2_toastr_ng2_toastr__ = __webpack_require__(12);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_4_ng2_toastr_ng2_toastr___default = __webpack_require__.n(__WEBPACK_IMPORTED_MODULE_4_ng2_toastr_ng2_toastr__);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_5__common_constants__ = __webpack_require__(14);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_6__common_basetree_component__ = __webpack_require__(866);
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
        var _this = this;
        setTimeout(function () { _this.setFocusAfterValidation('glItemCode', 'HTML'); });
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
        template: __webpack_require__(2124),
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

/***/ 2119:
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "a", function() { return SetupProductDetailItemHierIncExcComponent; });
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
        var _this = this;
        setTimeout(function () { _this.setFocusAfterValidation('TerritoryName', 'HTML'); });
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
        template: __webpack_require__(2125),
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

/***/ 2120:
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "a", function() { return SetupProductDetailItemHierAdjustmentDetailComponent; });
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
        this.onChangeAutoComplete(__WEBPACK_IMPORTED_MODULE_5__common_constants__["k" /* ResidualsProductItemHierAdjustment */].FinancialSourceSAPGL, 'financialSource');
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
                _this.message.primaryKey = _this.calledFrom == "IADJ" ? "Iadj" + _this.itemAdjustmentId : _this.itemAdjustmentId;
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
        var _this = this;
        setTimeout(function () { _this.setFocusAfterValidation('Territory', 'HTML'); });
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
        template: __webpack_require__(2126),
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

/***/ 2121:
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "a", function() { return SetupProductDetailItemHierItemDetailComponent; });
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
        if (!this.numberRangeValidationWithFocus(this.entity.setupProductDetailItemHierItemDetailEntity.distPercent, 0.01, 100.00, 'Distribution percentage should range only between 0.01 and 100.00', "distribution"))
            return false;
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
        template: __webpack_require__(2127),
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

/***/ 2122:
/***/ (function(module, exports) {

module.exports = "<div [style.height.px]=\"treeViewHeight\" class=\"tree-vert-scroll\">\r\n    <div class=\"row\">\r\n        <div class=\"col-xs-12\">\r\n            <div class=\"fix-panel\">\r\n                <treeviewkendo *ngIf=\"treeEntity?.treeNodes\" [treeNodes]=\"treeEntity.treeNodes\" [config]=\"treeconfig\" [(expandedNodeKeys)]=\"treeEntity.expandedKeys\"\r\n                               [(selectedNodeKeys)]=\"treeEntity.selectedKeys\" (onSelectNode)=\"onTreeNodeSelect($event)\" (ondblClickNode)=\"onTreeNodeSelect($event)\"\r\n                               [expandAllTreeNode]=\"treeEntity.expandAllNodes\" (onExpandAllNodeClick)=\"onTreeNodeExpand($event)\"\r\n                               [checkableSetting]=\"checkableSetting\" (onExpandNode)=\"onExpandNode($event)\"></treeviewkendo>\r\n            </div>\r\n        </div>\r\n    </div>\r\n</div>\r\n<loader *ngIf=\"isLoading\"></loader>\r\n";

/***/ }),

/***/ 2123:
/***/ (function(module, exports) {

module.exports = "<div class=\"row\">\r\n    <div class=\"natural-source\" #naturalSource>\r\n        <div class=\"center-block ns-all-controls two-lvl-ctrl full-width btn-txt-grp cover-partial\">\r\n            <div class=\"lt-control\">\r\n                <div class=\"view-panel\">\r\n                    <div class=\"inline-control ex-marg all-top\">\r\n                        <div class=\"inline-group\" *ngIf=\"selectedProduct?.type=='TITLE'\">\r\n                            <div class=\"form-group\">\r\n                                <strong class=\"vp-title\">Product Title:  </strong>\r\n                                <p class=\"vp-value\">{{selectedProduct?.productTitle}}</p>\r\n                            </div>\r\n                        </div>\r\n                        <ng-container *ngIf=\"selectedProduct?.type!='TITLE'\">\r\n                            <div class=\"inline-group\">\r\n                                <div class=\"form-group\">\r\n                                    <strong class=\"vp-title\">Series Title:  </strong>\r\n                                    <p class=\"vp-value\">{{selectedProduct?.seriesTitle}}</p>\r\n                                </div>\r\n                            </div>\r\n                            <div class=\"inline-group\" *ngIf=\"selectedProduct?.mpmNumber && (selectedProduct?.mpmNumber.substring(0,1) == '2' || selectedProduct?.mpmNumber.substring(0,1) == '3')\">\r\n                                <div class=\"form-group\">\r\n                                    <strong class=\"vp-title\">Season Title:</strong>\r\n                                    <p class=\"vp-value\"> {{selectedProduct?.seasonTitle}} </p>\r\n                                </div>\r\n                            </div>\r\n                            <div class=\"inline-group\" *ngIf=\"selectedProduct?.mpmNumber && selectedProduct?.mpmNumber.substring(0,1) == '3'\">\r\n                                <div class=\"form-group\">\r\n                                    <strong class=\"vp-title\">Episode Title:</strong>\r\n                                    <p class=\"vp-value\"> {{selectedProduct?.episodeTitle}} </p>\r\n                                </div>\r\n                            </div>\r\n                        </ng-container>\r\n                        <div class=\"inline-group\">\r\n                            <div class=\"form-group\">\r\n                                <strong class=\"vp-title\">Product Type:</strong>\r\n                                <p class=\"vp-value\"> {{selectedProduct?.productType}} </p>\r\n                            </div>\r\n                        </div>\r\n                        <div class=\"inline-group\">\r\n                            <div class=\"form-group\">\r\n                                <strong class=\"vp-title\">MPM Number: </strong>\r\n                                <p class=\"vp-value\"> {{ selectedProduct?.mpmNumber}} </p>\r\n                            </div>\r\n                        </div>\r\n                        <ng-content select=\"[cp-extra-control-1]\"></ng-content>\r\n                    </div>\r\n                </div>\r\n            </div>\r\n            <div class=\"rt-control ns-rt-shadow\">\r\n                <div class=\"btn-txt-grp\">\r\n                    <ng-content select=\"[cp-menu]\">\r\n                    </ng-content>\r\n                    &nbsp;\r\n                    <div class=\"rt-control\">\r\n                        <button *ngIf=\"isSearchRequired\" kendoButton [icon]=\"'find-and-replace'\" [primary]=\"true\" (click)=\"openFlyoffSearch()\" class=\"ns-btn align-mc float-none\" [disabled]=\"isDisabled\"> </button>\r\n                    </div>\r\n                </div>\r\n            </div>\r\n        </div>\r\n    </div>\r\n</div>\r\n<loader *ngIf=\"isLoading\"></loader>\r\n";

/***/ }),

/***/ 2124:
/***/ (function(module, exports) {

module.exports = "<div class=\"kendo-panel-body view-panel\" [style.height.px]=\"kpScrollHeight\">\r\n    <div class=\"fix-panel\" *ngIf=\"mode== 'View'|| mode== 'Delete'\">\r\n        <div class=\"row\">\r\n            <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                <div class=\"form-group\">\r\n                    <strong class=\"vp-title\">Item:</strong>\r\n                    <p class=\"vp-value\">{{entity.setupProductDetailItemHierDefinitionEntity.defItemCode}}</p>\r\n                </div>\r\n            </div>\r\n        </div>\r\n        <h5 class=\"h5\"> <span> Definition Item Maintenance </span></h5>\r\n        <div class=\"row\">\r\n            <div class=\"col-xs-12 col-md-6 col-lg-4\">\r\n                <div class=\"form-group control-inline-row\">\r\n                    <label class=\"control radio-inline\">\r\n                        Item Type:\r\n                    </label>\r\n                    <label class=\"control control-radio radio-inline\">                        \r\n                        <input type=\"radio\" name=\"revenueIndicator\" [(ngModel)]=\"entity.setupProductDetailItemHierDefinitionEntity.itemTypeIndicator\" [disabled]=\"true\" [value]=\"1\" />\r\n                        <span>Revenue</span>\r\n                        <div class=\"control-indicator\"></div>\r\n                    </label>\r\n                    <label class=\"control control-radio radio-inline\">                        \r\n                        <input type=\"radio\" name=\"revenueIndicator\" [(ngModel)]=\"entity.setupProductDetailItemHierDefinitionEntity.itemTypeIndicator\" [disabled]=\"true\" [value]=\"0\" />\r\n                        <span>Expense</span>\r\n                        <div class=\"control-indicator\"></div>\r\n                    </label>\r\n                </div>\r\n            </div>\r\n            <div class=\"col-xs-12 col-md-4\">\r\n                <div class=\"form-group\">\r\n                    <strong class=\"vp-title\">Distribution Pct:</strong>\r\n                    <p class=\"vp-value\">{{entity.setupProductDetailItemHierDefinitionEntity.distPercentageFormatted}}</p>\r\n                </div>\r\n            </div>\r\n        </div>\r\n    </div>\r\n    <div class=\"ad-ed-panel\" *ngIf=\"mode== 'Add'|| mode== 'Edit'\">\r\n        <div class=\"row\">\r\n            <div class=\"col-xs-12 col-sm-6 col-md-3\" *ngIf=\"mode== 'Add'\">\r\n                <div class=\"form-group\">\r\n                    <strong class=\"vp-title\">Item:</strong>\r\n                    <p class=\"vp-value\">{{entity.setupProductDetailItemHierDefinitionEntity.nodeParentDescription}}</p>\r\n                </div>\r\n            </div>\r\n            <div class=\"col-xs-12 col-sm-6 col-md-3\" *ngIf=\"mode != 'Add'\">\r\n                <div class=\"form-group\">\r\n                    <strong class=\"vp-title\">Item:</strong>\r\n                    <p class=\"vp-value\">{{entity.setupProductDetailItemHierDefinitionEntity.defItemCode}}</p>\r\n                </div>\r\n            </div>\r\n        </div>\r\n        <h5 class=\"h5\"> <span> Definition Item Maintenance </span></h5>    \r\n        <div class=\"row\">\r\n            <div class=\"col-xs-12 col-md-6 col-lg-4\">\r\n                <div class=\"form-group control-inline-row\">\r\n                    <label class=\"control radio-inline\">\r\n                        Item Type:\r\n                    </label>\r\n                    <label class=\"control control-radio radio-inline\">\r\n                        Revenue\r\n                        <input type=\"radio\" name=\"revenueIndicator\" [(ngModel)]=\"entity.setupProductDetailItemHierDefinitionEntity.itemTypeIndicator\" [value]=\"1\">\r\n                        <div class=\"control-indicator\"></div>\r\n                    </label>\r\n                    <label class=\"control control-radio radio-inline\">\r\n                        Expense\r\n                        <input type=\"radio\" name=\"revenueIndicator\" [(ngModel)]=\"entity.setupProductDetailItemHierDefinitionEntity.itemTypeIndicator\" [value]=\"0\">\r\n                        <div class=\"control-indicator\"></div>\r\n                    </label>\r\n                </div>\r\n            </div>\r\n            <div class=\"col-xs-12 col-md-4\">\r\n                <div class=\"form-group\">\r\n                    <div class=\"mask-text cust-widget cust-text-focus\">\r\n                        <span class=\"k-icon k-i-percent icon-placeholder\">\r\n                        </span>\r\n                        <kendo-numerictextbox [value]=\"entity.setupProductDetailItemHierDefinitionEntity.distPercentage\" [format]=\"'n6'\" [(ngModel)]=\"entity.setupProductDetailItemHierDefinitionEntity.distPercentage\"></kendo-numerictextbox>\r\n                        <label class=\"control-label\">Distribution Pct <span class=\"k-required\">*</span></label>\r\n                        <i class=\"bar\"></i>\r\n                    </div>\r\n                </div>\r\n            </div>\r\n        </div>\r\n        <ng-container *ngIf=\"mode== 'Add'\">\r\n            <h5 class=\"h5\"> <span> Definition Items List </span></h5>\r\n            <div class=\"row\">\r\n                <div class=\"col-xs-12\">\r\n                    <div class=\"fix-panel\">\r\n                        <gridviewcomplex *ngIf=\"gridData\" [data]=\"gridData\" [config]=\"config\" [columns]=\"GridModel\" [state]=\"state\" [selectAll]=\"'true'\" [(mySelection)]=\"mySelection\" (onMultiSelect)=\"onMultiselect($event)\" (resetFilter)=\"resetFilter()\" (dataStateChange)=\"dataStateChange($event)\" tooltipRequired=\"'true'\"></gridviewcomplex>\r\n                    </div>\r\n                </div>\r\n            </div>\r\n            <h5 class=\"h5\"> <span>  Item List </span></h5>\r\n            <div class=\"row\">\r\n                <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                    <div class=\"form-group\">\r\n                        <div class=\"mask-text data-clear-button\">\r\n                            <input type=\"text\" name=\"glItemCode\" inputfocus [(ngModel)]=\"entity.setupProductDetailItemHierDefinitionEntity.itemCode\" readonly />\r\n                            <label class=\"control-label\">Item  Code</label>\r\n                            <span class=\"k-icon k-clear-value k-i-close\" title=\"clear\" (click)=\"clearFlyOffSearch($event)\"></span>\r\n                            <span class=\"cust-side-btn \" (click)=\"openFlyoffSearch()\" title=\"Flyoff Search\">\r\n                                <span class=\"k-icon k-i-find-and-replace\"></span>\r\n                            </span>\r\n                            <i class=\"bar\"></i>\r\n                        </div>\r\n                    </div>\r\n                </div>\r\n            </div>\r\n            <div class=\"row\">\r\n                <div class=\"col-xs-12\">\r\n                    <strong *ngIf=\"!treeEntity?.treeNodes\" class=\"vp-title\">Please select an Item Code</strong>\r\n                    <treeviewkendo *ngIf=\"treeEntity?.treeNodes\" [treeNodes]=\"treeEntity.treeNodes\" [config]=\"treeconfig\" [isDashed]=\"'true'\" [(expandedNodeKeys)]=\"treeEntity.expandedKeys\"\r\n                                   [(selectedNodeKeys)]=\"treeEntity.selectedKeys\" (oncheckedKeysChange)=\"onCheckedKeysChange($event)\" [expandAllTreeNode]=\"treeEntity.expandAllNodes\" (onExpandAllNodeClick)=\"onTreeNodeExpand($event)\"\r\n                                   [checkableSetting]=\"checkableSetting\" [requireSelectAll]=\"'true'\" (onSelectAllNodeClick)=\"onClickSelectAll($event)\" [(checkedNodeKeys)]=\"entity.checkedNodes\"></treeviewkendo>\r\n                </div>\r\n            </div>\r\n        </ng-container>\r\n    </div>\r\n</div>\r\n<div class=\"kendo-panel-footer text-right\" *ngIf=\"mode== 'View'|| mode== 'Delete'\">\r\n    <deletecancelbuttonpanel *ngIf=\"mode== 'Delete'\" (onOkClick)=\"onClickDelete()\" (onCancelClick)=\"closeChild()\"></deletecancelbuttonpanel>\r\n</div>\r\n<div class=\"kendo-panel-footer text-right\" *ngIf=\"mode== 'Add' || mode== 'Edit'\">\r\n    <savecancelbuttonpanel [disableSaveButton]=\"!entity.setupProductDetailItemHierDefinitionEntity.distPercentage || disableSaveButton\" (onSaveClick)=\"onClickSave()\" (onCancelClick)=\"closeChild()\"></savecancelbuttonpanel>\r\n</div>\r\n<kendo-dialog title=\"Select Item\" *ngIf=\"isOpenSearch\" (close)=\"closeSearch()\" class=\"cust-kendo-dialog edit-dialog lg-dialog\" [ngDraggable]=\"draggable\" [handle]=\"myHandle\">\r\n    <div class=\"dlg-draggable \" #myHandle>\r\n    </div>\r\n    <glitemcodesearch [GLIndicator]=\"'G'\" *ngIf=\"isOpenSearch\" (ondblClickGLItemRow)=\"ondblClickflyoff($event)\" (onselGLItemRow)=\"onClickflyoff($event)\" [calledFrom]=\"'Residuals'\"></glitemcodesearch>\r\n    <div class=\"cust-kendo-dialog-buttons\">\r\n        <div class=\"text-right\">\r\n            <button class=\"k-button k-primary\" (click)=\"onFlyOffOk()\">OK</button>\r\n            <button class=\"k-button\" (click)=\"closeSearch()\">Cancel</button>\r\n        </div>\r\n    </div>\r\n</kendo-dialog>\r\n<loader *ngIf=\"isLoading\"></loader>\r\n\r\n\r\n";

/***/ }),

/***/ 2125:
/***/ (function(module, exports) {

module.exports = "<div class=\"kendo-panel-body view-panel\" [style.height.px]=\"kpScrollHeight\">\r\n    <div class=\"fix-panel\" *ngIf=\"mode== 'View'|| mode== 'Delete'\">\r\n        <div class=\"row\">\r\n            <div class=\"col-xs-12 col-sm-6\">\r\n                <div class=\"form-group\">\r\n                    <strong class=\"vp-title\">Item Code:</strong>\r\n                    <p class=\"vp-value\">{{searchModel.itemCode}}</p>\r\n                </div>\r\n            </div>\r\n        </div>\r\n        <h5 class=\"h5\"> <span> Includes / Excludes - General </span></h5>\r\n        <div class=\"row\">\r\n            <div class=\"col-xs-12\">\r\n                <div class=\"form-grop control-inline-row\">\r\n                    <label class=\"control control-radio radio-inline\">                        \r\n                        <input type=\"radio\" name=\"includeIndicator\" [(ngModel)]=\"entity.setupProductDetailItemHierIncExcEntity.excludeIndicator\" [disabled]=\"true\" [value]=\"0\" />\r\n                        <span>Include</span>\r\n                        <div class=\"control-indicator\"></div>\r\n                    </label>\r\n                    <label class=\"control control-radio radio-inline\">                        \r\n                        <input type=\"radio\" name=\"includeIndicator\" [(ngModel)]=\"entity.setupProductDetailItemHierIncExcEntity.excludeIndicator\" [disabled]=\"true\" [value]=\"1\" />\r\n                        <span>Exclude</span>\r\n                        <div class=\"control-indicator\"></div>\r\n                    </label>\r\n                </div>\r\n            </div>\r\n        </div>\r\n        <div class=\"row\">\r\n            <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                <div class=\"form-group\">\r\n                    <strong class=\"vp-title\">Description:</strong>\r\n                    <p class=\"vp-value\">{{entity.setupProductDetailItemHierIncExcEntity.excludeDescription}}</p>\r\n                </div>\r\n            </div>\r\n            <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                <div class=\"form-group\">\r\n                    <strong class=\"vp-title\">Market:</strong>\r\n                    <p class=\"vp-value\">{{entity.setupProductDetailItemHierIncExcEntity.marketGroupDesc}}</p>\r\n                </div>\r\n            </div>\r\n            <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                <div class=\"form-group\">\r\n                    <strong class=\"vp-title\">Territory:</strong>\r\n                    <p class=\"vp-value\">{{entity.setupProductDetailItemHierIncExcEntity.selectedTerritoryName}}</p>\r\n                </div>\r\n            </div>\r\n            <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                <div class=\"form-group\">\r\n                    <strong class=\"vp-title\">Financial Sources:</strong>\r\n                    <p class=\"vp-value\">{{entity.setupProductDetailItemHierIncExcEntity.financialSourceDesc}}</p>\r\n                </div>\r\n            </div>\r\n        </div>\r\n        <div class=\"row\">\r\n            <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                <div class=\"form-group\">\r\n                    <strong class=\"vp-title\">Dist Channel :</strong>\r\n                    <p class=\"vp-value\">{{entity.setupProductDetailItemHierIncExcEntity.distChannelDesc}}</p>\r\n                </div>\r\n            </div>\r\n            <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                <div class=\"form-group\">\r\n                    <strong class=\"vp-title\">Label:</strong>\r\n                    <p class=\"vp-value\">{{entity.setupProductDetailItemHierIncExcEntity.labelDesc}}</p>\r\n                </div>\r\n            </div>\r\n            <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                <div class=\"form-group\">\r\n                    <strong class=\"vp-title\">License Source :</strong>\r\n                    <p class=\"vp-value\">{{entity.setupProductDetailItemHierIncExcEntity.dataOriginDesc}}</p>\r\n                </div>\r\n            </div>\r\n        </div>\r\n    </div>\r\n    <div class=\"ad-ed-panel\" *ngIf=\"mode== 'Add' || mode== 'Edit'\">\r\n        <div class=\"row\">\r\n            <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                <div class=\"form-group\">\r\n                    <strong class=\"vp-title\">Item Code:</strong>\r\n                    <p class=\"vp-value\">{{searchModel.itemCode}}</p>\r\n                </div>\r\n            </div>\r\n        </div>\r\n        <h5 class=\"h5\"> <span> Includes / Excludes - General </span></h5>\r\n        <div class=\"row\">\r\n            <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                <div class=\"form-group\">\r\n                    <label class=\"control control-radio radio-inline\">\r\n                        Include\r\n                        <input type=\"radio\" name=\"includeIndicator\" [(ngModel)]=\"entity.setupProductDetailItemHierIncExcEntity.excludeIndicator\" [value]=\"0\">\r\n                        <div class=\"control-indicator\"></div>\r\n                    </label>\r\n                </div>\r\n            </div>\r\n            <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                <div class=\"form-group\">\r\n                    <label class=\"control control-radio radio-inline\">\r\n                        Exclude\r\n                        <input type=\"radio\" name=\"includeIndicator\" [(ngModel)]=\"entity.setupProductDetailItemHierIncExcEntity.excludeIndicator\" [value]=\"1\">\r\n                        <div class=\"control-indicator\"></div>\r\n                    </label>\r\n                </div>\r\n            </div>\r\n        </div>\r\n        <div class=\"row\">\r\n            <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                <div class=\"form-group\">\r\n                    <div class=\"mask-text\">\r\n                        <input name=\"Description\" type=\"text\" #includeexcludeItemName=\"ngModel\" [(ngModel)]=\"entity.setupProductDetailItemHierIncExcEntity.excludeDescription\" inputfocus maxlength=\"60\" required />\r\n                        <label class=\"control-label\">Description <span class=\"k-required\">*</span></label>\r\n                        <i class=\"bar\"></i>\r\n                    </div>\r\n                </div>\r\n            </div>\r\n            <div class=\"col-xs-12 col-sm-6 col-md-3 \">\r\n                <div class=\"form-group\">\r\n                    <div class=\"mask-text\">\r\n                        <autocompletelist name=\"marketGroup\" [(AutodataSource)]=\"autoDataSource.marketGroupList\" [(selectedValue)]=\"entity.setupProductDetailItemHierIncExcEntity.marketGroupDesc\" (onValueChange)=\"onChangeAutoComplete($event,'marketGroup')\" [istoggle]=\"'true'\" [AutoReset]=\"'true'\" class=\"cust-widget\"></autocompletelist>\r\n                        <label class=\"control-label\">Market</label>\r\n                        <i class=\"bar\"></i>\r\n                    </div>\r\n                </div>\r\n            </div>\r\n            <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                <div class=\"form-group\">\r\n                    <div class=\"mask-text data-clear-button\">\r\n                        <input type=\"text\" name=\"TerritoryName\" #TerritoryName=\"ngModel\" [(ngModel)]=\"entity.setupProductDetailItemHierIncExcEntity.selectedTerritoryName\" readonly />\r\n                        <label class=\"control-label\" for=\"TerritoryName\"> Territory </label>\r\n                        <span class=\"cust-side-btn\" (click)=\"openFlyoffSearch()\" title=\"Flyoff Search\">\r\n                            <span class=\"k-icon k-i-find-and-replace\"></span>\r\n                        </span>\r\n                        <span class=\"k-icon k-clear-value k-i-close\" title=\"clear\" (click)=\"clearFlyOffSearch($event,'Territory')\">\r\n                        </span>\r\n                        <i class=\"bar\"></i>\r\n                    </div>\r\n                </div>\r\n            </div>\r\n            <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                <div class=\"form-group\">\r\n                    <div class=\"mask-text\">\r\n                        <autocompletelist [(AutodataSource)]=\"autoDataSource.financialSourcesList\" [(selectedValue)]=\"entity.setupProductDetailItemHierIncExcEntity.financialSourceDesc\" (onValueChange)=\"onChangeAutoComplete($event,'financialSources')\" [istoggle]=\"'true'\" [AutoReset]=\"'true'\" class=\"cust-widget\"></autocompletelist>\r\n                        <label class=\"control-label\">Financial Sources </label>\r\n                        <i class=\"bar\"></i>\r\n                    </div>\r\n                </div>\r\n            </div>\r\n        </div>\r\n        <div class=\"row\">\r\n            <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                <div class=\"form-group\">\r\n                    <div class=\"mask-text\">\r\n                        <autocompletelist [(AutodataSource)]=\"autoDataSource.distChannelList\" [(selectedValue)]=\"entity.setupProductDetailItemHierIncExcEntity.distChannelDesc\" (onValueChange)=\"onChangeAutoComplete($event,'distChannel')\" [istoggle]=\"'true'\" [AutoReset]=\"'true'\" class=\"cust-widget\"></autocompletelist>\r\n                        <label class=\"control-label\">Dist Channel</label>\r\n                        <i class=\"bar\"></i>\r\n                    </div>\r\n                </div>\r\n            </div>\r\n            <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                <div class=\"form-group\">\r\n                    <div class=\"mask-text\">\r\n                        <autocompletelist [(AutodataSource)]=\"autoDataSource.labelList\" [(selectedValue)]=\"entity.setupProductDetailItemHierIncExcEntity.labelDesc\" (onValueChange)=\"onChangeAutoComplete($event,'label')\" [istoggle]=\"'true'\" [AutoReset]=\"'true'\" class=\"cust-widget\"></autocompletelist>\r\n                        <label class=\"control-label\">Label </label>\r\n                        <i class=\"bar\"></i>\r\n                    </div>\r\n                </div>\r\n            </div>\r\n            <div class=\"col-xs-12 col-sm-6 col-md-3 \">\r\n                <div class=\"form-group\">\r\n                    <div class=\"mask-text data-clear-button\">\r\n                        <input type=\"text\" name=\"DataSourceOrigin\" #DataSource=\"ngModel\" inputfocus [(ngModel)]=\"entity.setupProductDetailItemHierIncExcEntity.dataOriginDesc\" readonly />\r\n                        <label class=\"control-label\" for=\"DataSource\">License Source  </label>\r\n                        <span class=\"cust-side-btn\" (click)=\"openFlyoffSearch()\" title=\"Flyoff Search\" [class.disable-flyoff]=\"true\">\r\n                            <span class=\"k-icon k-i-find-and-replace\"></span>\r\n                        </span>\r\n                        <span class=\"k-icon k-clear-value k-i-close\" title=\"clear\" (click)=\"clearFlyOffSearch($event)\">\r\n                        </span>\r\n                        <i class=\"bar\"></i>\r\n                    </div>\r\n                </div>\r\n            </div>\r\n        </div>\r\n    </div>\r\n</div>\r\n<div class=\"kendo-panel-footer text-right\" *ngIf=\"mode== 'View'|| mode== 'Delete'\">\r\n    <deletecancelbuttonpanel *ngIf=\"mode== 'Delete'\" (onOkClick)=\"onClickDelete()\" (onCancelClick)=\"closeChild()\"></deletecancelbuttonpanel>\r\n</div>\r\n<div class=\"kendo-panel-footer text-right\" *ngIf=\"mode== 'Add' || mode== 'Edit'\">\r\n    <savecancelbuttonpanel [disableSaveButton]=\"!entity.setupProductDetailItemHierIncExcEntity.excludeDescription||disableSaveButton\" (onSaveClick)=\"onClickSave()\" (onCancelClick)=\"closeChild()\"></savecancelbuttonpanel>\r\n</div>\r\n<kendo-dialog title=\"Search Detail\" *ngIf=\"isOpenSearch\" (close)=\"closeSearch()\" class=\"cust-kendo-dialog edit-dialog lg-dialog\" [ngDraggable]=\"draggable\" [handle]=\"myHandle\">\r\n    <div class=\"dlg-draggable \" #myHandle>\r\n    </div>\r\n    <div class=\"cust-kendo-content minHeight\">\r\n        <territorycodesearch *ngIf=\"isOpenSearch\" [selectedNode]=\"selectedNode\" (onDestinationNodeClick)=\"onClickflyoff($event)\" (onDestinationRootNodeSelected)=\"onClickflyoff($event)\" [calledFromFlyOff]=\"calledFromFlyOff\"></territorycodesearch>\r\n    </div>\r\n    <div class=\"cust-kendo-dialog-buttons\">\r\n        <div class=\"text-right\">\r\n            <button class=\"k-button k-primary\" (click)=\"onFlyOffOk()\">OK</button>\r\n            <button class=\"k-button\" (click)=\"closeSearch()\">Cancel</button>\r\n        </div>\r\n    </div>\r\n</kendo-dialog>\r\n<loader *ngIf=\"isLoading\"></loader>\r\n";

/***/ }),

/***/ 2126:
/***/ (function(module, exports) {

module.exports = "<div class=\"kendo-panel-body view-panel\" [style.height.px]=\"kpScrollHeight\">\r\n    <div class=\"fix-panel\" *ngIf=\"mode== 'View'\">\r\n        <div class=\"row\">\r\n            <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                <div class=\"form-group\">\r\n                    <strong class=\"vp-title\">Item Code :</strong>\r\n                    <p class=\"vp-value\">{{searchModel?.itemCode}}</p>\r\n                </div>\r\n            </div>\r\n        </div>\r\n        <h5 class=\"h5\"> <span>Adjustment</span></h5>\r\n        <div class=\"row\">\r\n            <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                <div class=\"form-group\">\r\n                    <strong class=\"vp-title\">Market:</strong>\r\n                    <p class=\"vp-value\">{{entity.setupProductDetailItemHierAdjustmentDetailEntity.selectedMarket}}</p>\r\n                </div>\r\n            </div>\r\n            <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                <div class=\"form-group\">\r\n                    <strong class=\"vp-title\">Territory:</strong>\r\n                    <p class=\"vp-value\">{{entity.setupProductDetailItemHierAdjustmentDetailEntity.territoryName}}</p>\r\n                </div>\r\n            </div>\r\n            <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                <div class=\"form-group\">\r\n                    <strong class=\"vp-title\">Financial Sources:</strong>\r\n                    <p class=\"vp-value\">{{entity.setupProductDetailItemHierAdjustmentDetailEntity.selectedFinancialSource}}</p>\r\n                </div>\r\n            </div>\r\n            <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                <div class=\"form-group\">\r\n                    <strong class=\"vp-title\">Dist Channel  :</strong>\r\n                    <p class=\"vp-value\">{{entity.setupProductDetailItemHierAdjustmentDetailEntity.selectedDistribution}}</p>\r\n                </div>\r\n            </div>\r\n        </div>\r\n        <div class=\"row\">\r\n            <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                <div class=\"form-group\">\r\n                    <strong class=\"vp-title\">Label :</strong>\r\n                    <p class=\"vp-value\">{{entity.setupProductDetailItemHierAdjustmentDetailEntity.selectedLabel}}</p>\r\n                </div>\r\n            </div>\r\n            <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                <div class=\"form-group\">\r\n                    <strong class=\"vp-title\">License Source : </strong>\r\n                    <p class=\"vp-value\">{{entity.setupProductDetailItemHierAdjustmentDetailEntity.DataOriginDesc}}</p>\r\n                </div>\r\n            </div>\r\n            <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                <div class=\"form-group\">\r\n                    <strong class=\"vp-title\">Begin Date:</strong>\r\n                    <p class=\"vp-value\">{{entity.setupProductDetailItemHierAdjustmentDetailEntity.effectiveDateFormatted}}</p>\r\n                </div>\r\n            </div>\r\n            <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                <div class=\"form-group\">\r\n                    <strong class=\"vp-title\">End Date:</strong>\r\n                    <p class=\"vp-value\">{{entity.setupProductDetailItemHierAdjustmentDetailEntity.expirationDateFormatted}}</p>\r\n                </div>\r\n            </div>\r\n        </div>\r\n        <div class=\"row\">\r\n            <div class=\"col-xs-12 col-md-3\">\r\n                <strong class=\"vp-title\">Amount:</strong>\r\n                <p class=\"vp-value\">{{entity.setupProductDetailItemHierAdjustmentDetailEntity.adjustmentAmt}}</p>\r\n            </div>\r\n            <div class=\"col-xs-12 col-md-3\">\r\n                <strong class=\"vp-title\">Comments:</strong>\r\n                <p class=\"vp-value\">{{entity.setupProductDetailItemHierAdjustmentDetailEntity.comments}}</p>\r\n            </div>\r\n        </div>\r\n    </div>\r\n    <div class=\"ad-ed-panel\" *ngIf=\"mode == 'Add'\">\r\n        <div class=\"row\">\r\n            <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                <div class=\"form-group\">\r\n                    <strong class=\"vp-title\">Item Code :</strong>\r\n                    <p class=\"vp-value\">{{searchModel?.itemCode}}</p>\r\n                </div>\r\n            </div>\r\n        </div>\r\n        <h5 class=\"h5\"> <span>Adjustment</span></h5>\r\n        <div class=\"row\">\r\n            <div class=\"col-xs-12 col-md-3\">\r\n                <div class=\"form-group\">\r\n                    <div class=\"mask-text\">\r\n                        <autocompletelist [(AutodataSource)]=\"autoDataSource.marketCodeList\" [(selectedValue)]=\"entity.setupProductDetailItemHierAdjustmentDetailEntity.selectedMarket\" (onValueChange)=\"onChangeAutoComplete($event,'market')\" [istoggle]=\"'true'\" [AutoReset]=\"'true'\" class=\"cust-widget\"></autocompletelist>\r\n                        <label class=\"control-label\"> Market <span class=\"k-required\"> * </span>  </label>\r\n                        <i class=\"bar\"></i>\r\n                    </div>\r\n                </div>\r\n            </div>\r\n            <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                <div class=\"form-group\">\r\n                    <div class=\"mask-text data-clear-button\">\r\n                        <input type=\"text\" name=\"Territory\" [(ngModel)]=\"entity.setupProductDetailItemHierAdjustmentDetailEntity.territoryName\" inputfocus readonly />\r\n                        <label class=\"control-label\" for=\"Territory\"> Territory <span class=\"k-required\"> * </span> </label>\r\n                        <span class=\"k-icon k-clear-value k-i-close\" title=\"clear\" (click)=\"clearFlyOffSearch($event)\">\r\n                        </span>\r\n                        <span class=\"cust-side-btn\" (click)=\"openFlyoffSearch()\" title=\"Flyoff Search\">\r\n                            <span class=\"k-icon k-i-find-and-replace\"></span>\r\n                        </span>\r\n                        <i class=\"bar\"></i>\r\n                    </div>\r\n                </div>\r\n            </div>\r\n            <div class=\"col-xs-12 col-md-3\">\r\n                <div class=\"form-group\">\r\n                    <div class=\"mask-text\">\r\n                        <autocompletelist [(AutodataSource)]=\"autoDataSource.financialSourcesList\" [(selectedValue)]=\"entity.setupProductDetailItemHierAdjustmentDetailEntity.selectedFinancialSource\" (onValueChange)=\"onChangeAutoComplete($event,'financialSource')\" [istoggle]=\"'true'\" [AutoReset]=\"'true'\" class=\"cust-widget\"></autocompletelist>\r\n                        <label class=\"control-label\"> Financial Sources <span class=\"k-required\"> * </span>  </label>\r\n                        <i class=\"bar\"></i>\r\n                    </div>\r\n                </div>\r\n            </div>\r\n            <div class=\"col-xs-12 col-md-3\">\r\n                <div class=\"form-group\">\r\n                    <div class=\"mask-text\">\r\n                        <autocompletelist [(AutodataSource)]=\"autoDataSource.distributionChannelList\" [(selectedValue)]=\"entity.setupProductDetailItemHierAdjustmentDetailEntity.selectedDistribution\" (onValueChange)=\"onChangeAutoComplete($event,'disributionChannel')\" [istoggle]=\"'true'\" [AutoReset]=\"'true'\" class=\"cust-widget\"></autocompletelist>\r\n                        <label class=\"control-label\"> Dist Channel </label>\r\n                        <i class=\"bar\"></i>\r\n                    </div>\r\n                </div>\r\n            </div>\r\n        </div>\r\n        <div class=\"row\">\r\n            <div class=\"col-xs-12 col-md-3\">\r\n                <div class=\"form-group\">\r\n                    <div class=\"mask-text\">\r\n                        <autocompletelist [(AutodataSource)]=\"autoDataSource.labelList\" [(selectedValue)]=\"entity.setupProductDetailItemHierAdjustmentDetailEntity.selectedLabel\" (onValueChange)=\"onChangeAutoComplete($event,'label')\" [istoggle]=\"'true'\" [AutoReset]=\"'true'\" class=\"cust-widget\"></autocompletelist>\r\n                        <label class=\"control-label\"> Label </label>\r\n                        <i class=\"bar\"></i>\r\n                    </div>\r\n                </div>\r\n            </div>\r\n            <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                <div class=\"form-group\">\r\n                    <div class=\"mask-text data-clear-button\">\r\n                        <input type=\"text\" name=\"license\" [(ngModel)]=\"entity.setupProductDetailItemHierAdjustmentDetailEntity.dataOriginDesc\" inputfocus readonly />\r\n                        <label class=\"control-label\" for=\"license\"> License Source </label>\r\n                        <span class=\"k-icon k-clear-value k-i-close\" title=\"clear\">\r\n                        </span>\r\n                        <span class=\"cust-side-btn\" title=\"Flyoff Search\" [class.disable-flyoff]=\"true\">\r\n                            <span class=\"k-icon k-i-find-and-replace\"></span>\r\n                        </span>\r\n                        <i class=\"bar\"></i>\r\n                    </div>\r\n                </div>\r\n            </div>\r\n            <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                <div class=\"form-group\">\r\n                    <div class=\"mask-text cust-text-focus\">\r\n                        <datepicker name=\"beginDate\" id=\"beginDate\" [(datepickerValue)]=\"entity.setupProductDetailItemHierAdjustmentDetailEntity.effectiveDate\" (onClear)=\"onClearDate('effectiveDate')\" (onChange)=\"onChangeDate($event,'effectiveDate')\" [(ngModel)]=\"entity.setupProductDetailItemHierAdjustmentDetailEntity.effectiveDateFormatted\" ngDefaultControl class=\" cust-widget\" required></datepicker>\r\n                        <label class=\"control-label\"> Begin Date <span class=\"k-required\"> * </span>  </label>\r\n                        <i class=\"bar\"></i>\r\n                    </div>\r\n                </div>\r\n            </div>\r\n            <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                <div class=\"form-group\">\r\n                    <div class=\"mask-text cust-text-focus\">\r\n                        <datepicker name=\"expirationDate\" id=\"expirationDate\" [(datepickerValue)]=\"entity.setupProductDetailItemHierAdjustmentDetailEntity.expirationDate\" (onClear)=\"onClearDate('expirationDate')\" (onChange)=\"onChangeDate($event,'expirationDate')\" [(ngModel)]=\"entity.setupProductDetailItemHierAdjustmentDetailEntity.expirationDateFormatted\" ngDefaultControl class=\" cust-widget\"></datepicker>\r\n                        <label class=\"control-label\"> End Date </label>\r\n                        <i class=\"bar\"></i>\r\n                    </div>\r\n                </div>\r\n            </div>\r\n        </div>\r\n        <div class=\"row\">\r\n            <div class=\"col-xs-12 col-sm-3 col-md-3\">\r\n                <div class=\"form-group\">\r\n                    <div class=\"mask-text cust-widget cust-text-focus\">\r\n                        <kendo-numerictextbox name=\"Amount\" [format]=\"'n2'\" [value]=\"entity.setupProductDetailItemHierAdjustmentDetailEntity.adjustmentAmount\" [(ngModel)]=\"entity.setupProductDetailItemHierAdjustmentDetailEntity.adjustmentAmount\" inputfocus></kendo-numerictextbox>\r\n                        <label class=\"control-label\" for=\"Amount\"> Amount <span class=\"k-required\"> * </span>  </label>\r\n                        <i class=\"bar\"></i>\r\n                    </div>\r\n                </div>\r\n            </div>\r\n            <div class=\"col-xs-12 col-md-3\">\r\n                <div class=\"form-group\">\r\n                    <div class=\"mask-text\">\r\n                        <textarea rows=\"3\" id=\"Comments\" [(ngModel)]=\"entity.setupProductDetailItemHierAdjustmentDetailEntity.comments\" name=\"Comments\" maxlength=\"256\" inputfocus></textarea>\r\n                        <label class=\"control-label\"> Comments <span class=\"k-required\"> * </span> </label>\r\n                        <i class=\"bar\"></i>\r\n                    </div>\r\n                </div>\r\n            </div>\r\n        </div>\r\n        <h5 class=\"h5\"> <span>Optional Work Area</span></h5>\r\n        <div class=\"row\">\r\n            <div class=\"col-xs-12 col-sm-3 col-md-3\">\r\n                <div class=\"form-group\">\r\n                    <div class=\"mask-text cust-widget cust-text-focus\">\r\n                        <kendo-numerictextbox name=\"amountOnFile\" [format]=\"'n2'\" [value]=\"entity.setupProductDetailItemHierAdjustmentDetailEntity.amountOnFile\" [(ngModel)]=\"entity.setupProductDetailItemHierAdjustmentDetailEntity.amountOnFile\" inputfocus></kendo-numerictextbox>\r\n                        <label class=\"control-label\" for=\"amountOnFile\">Amount on File </label>\r\n                        <i class=\"bar\"></i>\r\n                    </div>\r\n                </div>\r\n            </div>\r\n            <div class=\"col-xs-12 col-sm-3 col-md-3\">\r\n                <div class=\"form-group\">\r\n                    <div class=\"mask-text cust-widget cust-text-focus\">\r\n                        <kendo-numerictextbox name=\"newAmount\" [format]=\"'n2'\" [value]=\"entity.setupProductDetailItemHierAdjustmentDetailEntity.newAmount\" [(ngModel)]=\"entity.setupProductDetailItemHierAdjustmentDetailEntity.newAmount\" inputfocus></kendo-numerictextbox>\r\n                        <label class=\"control-label\" for=\"newAmount\">New Amount </label>\r\n                        <i class=\"bar\"></i>\r\n                    </div>\r\n                </div>\r\n            </div>\r\n            <div class=\"col-xs-12 col-sm-3 col-md-3\">\r\n                <button (click)=\"onClickCalculate()\" kendoButton [primary]=\"true\" class=\"k-button\">Calc</button>\r\n            </div>\r\n        </div>\r\n    </div>\r\n</div>\r\n<div class=\"kendo-panel-footer\" *ngIf=\"mode == 'Add'\">\r\n    <savecancelbuttonpanel [disableSaveButton]=\"!entity.setupProductDetailItemHierAdjustmentDetailEntity.comments ||!entity.setupProductDetailItemHierAdjustmentDetailEntity.effectiveDate || !entity.setupProductDetailItemHierAdjustmentDetailEntity.selectedMarket ||!entity.setupProductDetailItemHierAdjustmentDetailEntity.selectedFinancialSource || !this.entity.setupProductDetailItemHierAdjustmentDetailEntity.territoryName ||!entity.setupProductDetailItemHierAdjustmentDetailEntity.adjustmentAmount\" (onSaveClick)=\"onClickSave()\" (onCancelClick)=\"closeChild()\"></savecancelbuttonpanel>\r\n</div>\r\n<kendo-dialog title=\"Territory Search\" *ngIf=\"isOpenTerritorySearch\" (close)=\"closeSearch()\" class=\"cust-kendo-dialog edit-dialog lg-dialog\" [ngDraggable]=\"draggable\" [handle]=\"myHandle\">\r\n    <div class=\"dlg-draggable\" #myHandle>\r\n    </div>\r\n    <div class=\"cust-kendo-content minHeight\">\r\n        <territorycodesearch (onDestinationNodeClick)=\"onClickflyoff($event)\" (onDestinationRootNodeSelected)=\"onClickflyoff($event)\" [calledFromFlyOff]=\"'Residuals'\"></territorycodesearch>\r\n    </div>\r\n    <div class=\"cust-kendo-dialog-buttons\">\r\n        <div class=\"text-right\">\r\n            <button class=\"k-button k-primary\" (click)=\"onFlyOffOk()\">OK</button>\r\n            <button class=\"k-button\" (click)=\"closeSearch()\">Cancel</button>\r\n        </div>\r\n    </div>\r\n</kendo-dialog>\r\n<loader *ngIf=\"isLoading\"></loader>";

/***/ }),

/***/ 2127:
/***/ (function(module, exports) {

module.exports = "<div class=\"kendo-panel-body view-panel\" [style.height.px]=\"kpScrollHeight\">\r\n    <div class=\"fix-panel\" *ngIf=\"mode== 'View' || mode=='Delete'\">\r\n        <h5 class=\"h5\"> <span>Item Detail</span></h5>\r\n        <div class=\"row\">\r\n            <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                <div class=\"form-group\">\r\n                    <strong class=\"vp-title\">Item Code :</strong>\r\n                    <p class=\"vp-value\">{{entity.setupProductDetailItemHierItemDetailEntity.itemCode}}</p>\r\n                </div>\r\n            </div>\r\n            <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                <div class=\"form-group\">\r\n                    <strong class=\"vp-title\">Decsription:</strong>\r\n                    <p class=\"vp-value\">{{entity.setupProductDetailItemHierItemDetailEntity.itemDesc}}</p>\r\n                </div>\r\n            </div>\r\n            <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                <div class=\"form-group\">\r\n                    <strong class=\"vp-title\">Effective Date :</strong>\r\n                    <p class=\"vp-value\">{{entity.setupProductDetailItemHierItemDetailEntity.effectiveDateFormatted}}</p>\r\n                </div>\r\n            </div>\r\n            <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                <div class=\"form-group\">\r\n                    <strong class=\"vp-title\">Expiration Date :</strong>\r\n                    <p class=\"vp-value\">{{entity.setupProductDetailItemHierItemDetailEntity.expirationDateFormatted}}</p>\r\n                </div>\r\n            </div>\r\n        </div>\r\n        <div class=\"row\">\r\n            <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                <div class=\"form-group\">\r\n                    <strong class=\"vp-title\">Distribution Pct :</strong>\r\n                    <p class=\"vp-value\">{{entity.setupProductDetailItemHierItemDetailEntity.distPercent}}</p>\r\n                </div>\r\n            </div>\r\n            <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                <label class=\"control control-checkbox\">                    \r\n                    <input type=\"checkbox\" name=\"animationRulesIndicator\" [(ngModel)]=\"entity.setupProductDetailItemHierItemDetailEntity.animationRulesIndicator\" [checked]=\"entity.setupProductDetailItemHierItemDetailEntity.animationRulesIndicator\" [disabled]=\"true\">\r\n                    <span>Animation Rules</span>\r\n                    <div class=\"control-indicator\"></div>\r\n                </label>\r\n            </div>\r\n            <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                <div class=\"form-group\">\r\n                    <strong class=\"vp-title\">Animation Territory Pct:</strong>\r\n                    <p class=\"vp-value\">{{entity.setupProductDetailItemHierItemDetailEntity.selectedTerritory}}</p>\r\n                </div>\r\n            </div>\r\n            <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                <div class=\"form-group\">\r\n                    <strong class=\"vp-title\">Unit Of Measurement:</strong>\r\n                    <p class=\"vp-value\">{{entity.setupProductDetailItemHierItemDetailEntity.selectedMeasurement}}</p>\r\n                </div>\r\n            </div>\r\n        </div>\r\n    </div>\r\n    <div class=\"ad-ed-panel\" *ngIf=\"mode == 'Add' || mode == 'Edit'\">\r\n        <h5 class=\"h5\"> <span>Item Detail</span></h5>\r\n        <div class=\"row\">\r\n            <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                <div class=\"form-group\">\r\n                    <div class=\"mask-text\">\r\n                        <input name=\"itemCode\" type=\"text\" #Description=\"ngModel\" [(ngModel)]=\"entity.setupProductDetailItemHierItemDetailEntity.itemCode\" inputfocus maxlength=\"20\" />\r\n                        <label class=\"control-label\" for=\"itemCode\"> Item Code <span class=\"k-required\"> * </span>   </label>\r\n                        <i class=\"bar\"></i>\r\n                    </div>\r\n                </div>\r\n            </div>\r\n            <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                <div class=\"form-group\">\r\n                    <div class=\"mask-text\">\r\n                        <input name=\"description\" type=\"text\" #Description=\"ngModel\" [(ngModel)]=\"entity.setupProductDetailItemHierItemDetailEntity.itemDesc\" inputfocus maxlength=\"60\" />\r\n                        <label class=\"control-label\" for=\"description\"> Description  <span class=\"k-required\"> * </span>  </label>\r\n                        <i class=\"bar\"></i>\r\n                    </div>\r\n                </div>\r\n            </div>\r\n            <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                <div class=\"form-group\">\r\n                    <div class=\"mask-text cust-text-focus\">\r\n                        <datepicker name=\"effectiveDate\" id=\"effectiveDate\" [(datepickerValue)]=\"entity.setupProductDetailItemHierItemDetailEntity.effectiveDate\" (onClear)=\"onClearDate('effectiveDate')\" (onChange)=\"onChangeDate($event,'effectiveDate')\" [(ngModel)]=\"entity.setupProductDetailItemHierItemDetailEntity.effectiveDateFormatted\" ngDefaultControl class=\" cust-widget\"></datepicker>\r\n                        <label class=\"control-label\">Effective Date <span class=\"k-required\"> * </span>  </label>\r\n                        <i class=\"bar\"></i>\r\n                    </div>\r\n                </div>\r\n            </div>\r\n            <div class=\"col-xs-12 col-sm-6 col-md-3\">\r\n                <div class=\"form-group\">\r\n                    <div class=\"mask-text cust-text-focus\">\r\n                        <datepicker name=\"expirationDate\" id=\"expirationDate\" [(datepickerValue)]=\"entity.setupProductDetailItemHierItemDetailEntity.expirationDate\" (onClear)=\"onClearDate('expirationDate')\" (onChange)=\"onChangeDate($event,'expirationDate')\" [(ngModel)]=\"entity.setupProductDetailItemHierItemDetailEntity.expirationDateFormatted\" ngDefaultControl class=\" cust-widget\"></datepicker>\r\n                        <label class=\"control-label\">Expiration  Date </label>\r\n                        <i class=\"bar\"></i>\r\n                    </div>\r\n                </div>\r\n            </div>\r\n        </div>\r\n        <div class=\"row\">\r\n            <div class=\"col-xs-12 col-sm-3 col-md-3\">\r\n                <div class=\"form-group\">\r\n                    <div class=\"mask-text cust-widget cust-text-focus\">\r\n                        <span class=\"k-icon k-i-percent icon-placeholder\"></span>\r\n                        <kendo-numerictextbox name=\"distribution\" [format]=\"'n2'\" [value]=\"entity.setupProductDetailItemHierItemDetailEntity.distPercent\" [(ngModel)]=\"entity.setupProductDetailItemHierItemDetailEntity.distPercent\" inputfocus></kendo-numerictextbox>\r\n                        <label class=\"control-label\" for=\"distribution\"> Distribution Pct </label>\r\n                        <i class=\"bar\"></i>\r\n                    </div>\r\n                </div>\r\n            </div>\r\n            <div class=\"col-xs-12 col-sm-3 col-md-3\">\r\n                <div class=\"form-group\">\r\n                    <label class=\"control control-checkbox\">\r\n                        Animation Rules\r\n                        <input type=\"checkbox\" name=\"Animation\" [checked]=\"entity.setupProductDetailItemHierItemDetailEntity.animationRulesIndicator\" [(ngModel)]=\"entity.setupProductDetailItemHierItemDetailEntity.animationRulesIndicator\">\r\n                        <div class=\"control-indicator\"></div>\r\n                    </label>\r\n                </div>\r\n            </div>\r\n            <div class=\"col-xs-12 col-md-3\">\r\n                <div class=\"form-group\">\r\n                    <div class=\"mask-text\">\r\n                        <autocompletelist name=\"territoryLst\" [(AutodataSource)]=\"territoryList\" [(selectedValue)]=\"entity.setupProductDetailItemHierItemDetailEntity.selectedTerritory\" (onValueChange)=\"onChangeAutoComplete($event,'territory')\" [istoggle]=\"'true'\" [AutoReset]=\"'true'\" class=\"cust-widget\"></autocompletelist>\r\n                        <label class=\"control-label\">Animation Territory Pct</label>\r\n                        <i class=\"bar\"></i>\r\n                    </div>\r\n                </div>\r\n            </div>\r\n            <div class=\"col-xs-12 col-md-3\">\r\n                <div class=\"form-group\">\r\n                    <div class=\"mask-text\">\r\n                        <autocompletelist [(AutodataSource)]=\"measurementList\" [(selectedValue)]=\"entity.setupProductDetailItemHierItemDetailEntity.selectedMeasurement\" (onValueChange)=\"onChangeAutoComplete($event,'measurement')\" [istoggle]=\"'true'\" [AutoReset]=\"'true'\" class=\"cust-widget\"></autocompletelist>\r\n                        <label class=\"control-label\">Unit Of Measurement</label>\r\n                        <i class=\"bar\"></i>\r\n                    </div>\r\n                </div>\r\n            </div>\r\n        </div>\r\n    </div>\r\n</div>\r\n<div class=\"kendo-panel-footer\" *ngIf=\"mode== 'View'|| mode== 'Delete'\">\r\n    <auditdetail *ngIf=\"mode== 'Delete'\" [CreatedBy]=\"entity.setupProductDetailItemHierItemDetailEntity.createdby\" [CreatedOn]=\"entity.setupProductDetailItemHierItemDetailEntity.createdDate\"></auditdetail>\r\n    <deletecancelbuttonpanel *ngIf=\"mode== 'Delete'\" (onOkClick)=\"onClickDelete()\" (onCancelClick)=\"closeChild()\"></deletecancelbuttonpanel>\r\n</div>\r\n<div class=\"kendo-panel-footer\" *ngIf=\"mode == 'Add'|| mode == 'Edit'\">\r\n    <auditdetail *ngIf=\"mode== 'Edit'\" [CreatedBy]=\"entity.setupProductDetailItemHierItemDetailEntity.createdby\" [CreatedOn]=\"entity.setupProductDetailItemHierItemDetailEntity.createdDate\" [ModifiedBy]=\"entity.setupProductDetailItemHierItemDetailEntity.revisedBy\" [ModifiedOn]=\"entity.setupProductDetailItemHierItemDetailEntity.revisedDate\"></auditdetail>\r\n    <savecancelbuttonpanel [disableSaveButton]=\"!entity.setupProductDetailItemHierItemDetailEntity.itemCode ||!entity.setupProductDetailItemHierItemDetailEntity.itemDesc || !entity.setupProductDetailItemHierItemDetailEntity.effectiveDate ||!entity.setupProductDetailItemHierItemDetailEntity.distPercent\" (onSaveClick)=\"onClickSave()\" (onCancelClick)=\"closeChild()\"></savecancelbuttonpanel>\r\n</div>\r\n<loader *ngIf=\"isLoading\"></loader>";

/***/ }),

/***/ 2128:
/***/ (function(module, exports) {

module.exports = "<div #naturalSource>\r\n    <ng-content select=\"[for-product-search]\">\r\n    </ng-content>\r\n</div>\r\n<div class=\"split-widget\" [style.height.px]=\"splitHeight\">\r\n    <split direction=\"horizontal\" [gutterSize]=\"spliterSepratorSize\" (dragEnd)=\"onDrag($event)\">\r\n        <split-area [size]=\"panSize\" #spliAreaHeight>\r\n            <div class=\"kendo-panel kendo-panel-default\" [class.disable-uppanel]=\"togglePanel.showPanelUpdate\">\r\n                <div class=\"kendo-panel-heading\">\r\n                    <buttonpanel (onClickAdd)=\"onClickAdd()\" (onClickUpdate)=\"onClickUpdate()\" (onClickDelete)=\"onClickDelete()\"\r\n                                 [PanelAccess]=\"buttonPanelAccess\"></buttonpanel>\r\n                </div>\r\n                <div class=\"kendo-panel-body view-panel\">\r\n                    <section class=\"top-result-ctrl\" #topResultCtrl [class.hide]=\"true\">\r\n                        <div class=\"inline-control form-group\">\r\n                            <div class=\"inline-group\"><button *ngIf=\"productId && lowestLevelIndicator=='Y' && checkAccess=='N'\" (click)=\"onClickProductVersion()\" kendoButton [primary]=\"true\" class=\"k-button\">Product Version</button></div>\r\n                            <div class=\"inline-group\"><button *ngIf=\"productId && lowestLevelIndicator=='Y' && checkAccess=='N' && selectedNode.type!='TITLE'\" (click)=\"onClickCopyProduct()\" kendoButton [primary]=\"true\" class=\"k-button\"> Copy Product</button></div>\r\n                        </div>\r\n                    </section>\r\n                    <div class=\"clearfix\"> </div>\r\n                    <div [style.height.px]=\"treeViewHeight\" class=\"tree-vert-scroll\">\r\n                        <div class=\"row\">\r\n                            <div class=\"col-xs-12\">\r\n                                <treeviewkendo *ngIf=\"treeEntity?.treeNodes\" [treeNodes]=\"treeEntity.treeNodes\" [config]=\"treeconfig\" [isDashed]=\"'true'\" [(expandedNodeKeys)]=\"treeEntity.expandedKeys\"\r\n                                               [(selectedNodeKeys)]=\"treeEntity.selectedKeys\" (onSelectNode)=\"onTreeNodeSelect($event)\" (ondblClickNode)=\"ondblClickTreeNode($event)\"\r\n                                               [expandAllTreeNode]=\"treeEntity.expandAllNodes\" (onExpandAllNodeClick)=\"onTreeNodeExpand($event)\"\r\n                                               [checkableSetting]=\"checkableSetting\" [menuItems]=\"menuItems\" (onMenuItemclicked)=\"onMenuItemClicked($event)\" (onsetNodeColor)=\"setNodeColor($event)\"></treeviewkendo>\r\n                            </div>\r\n                        </div>\r\n                    </div>\r\n                </div>\r\n            </div>\r\n        </split-area>\r\n        <split-area [size]=\"100-panSize\" *ngIf=\"togglePanel.showPanelUpdate || togglePanel.showPanelDetail\">\r\n            <div class=\"kendo-panel  kendo-panel-default\">\r\n                <div class=\"kendo-panel-heading\">\r\n                    <b>{{headerForMode}}</b>\r\n                    <span data-tooltip-left=\"Return\" class=\"pull-right p-btn-return \" (click)=\"close();\">\r\n                        <i class=\"glyphicon glyphicon-share-alt\"> </i>\r\n                    </span>\r\n                    <span *ngIf=\"togglePanel.showPanelUpdate\" class=\" pull-right mode-label\"> <small> Mode : </small>  <span class=\"label label-info\">{{mode}}</span> &nbsp;</span>\r\n                </div>\r\n                <includeexcluderes [mode]=mode [productId]=\"productId\" [excludeId]=\"selectedNode.nodeId1\" [calledFrom]=\"selectedNode.nodeType\" *ngIf=\"selectedNode.nodeType == 'INCEXC'||selectedNode.nodeType == 'INCEXCSUB'||selectedNode.nodeType == 'ITMINCEXC'||selectedNode.nodeType == 'TINCEXC'||selectedNode.nodeType == 'TINCEXCSUB'||selectedNode.nodeType == 'TITMINCEXC'\" (onclickCancel)=\"close()\" (onSaveSuccess)=\"onclickSaveSuccess($event)\" (onDeleteSuccess)=\"onclickSaveSuccess($event)\" [kpScrollHeight]=\"kpScrollHeightSet\"></includeexcluderes>\r\n                <itemhieradjustmentdetailres [mode]=\"mode\" [productId]=\"productId\" [itemAdjustmentId]=\"selectedNode.nodeId1\" [calledFrom]=\"selectedNode.nodeType\" *ngIf=\"productId && (selectedNode.nodeType == 'IADJSUB'||selectedNode.nodeType == 'DADJSUB'|| selectedNode.nodeType == 'IADJ' || selectedNode.nodeType == 'DADJ')\" (onclickCancel)=\"close()\" (onSaveSuccess)=\"onclickSaveSuccess($event)\" [kpScrollHeight]=\"kpScrollHeightSet\"></itemhieradjustmentdetailres>\r\n                <itemhieritemdetailres [mode]=\"mode\" [productId]=\"productId\" [productItemId]=\"selectedNode.nodeId1\" [calledFrom]=\"selectedNode.nodeType\" *ngIf=\"selectedNode.nodeType == 'TITMSUB'||selectedNode.nodeType == 'ITM' ||selectedNode.nodeType == 'ITMSUB'\" (onclickCancel)=\"close()\" (onSaveSuccess)=\"onclickSaveSuccess($event)\" [kpScrollHeight]=\"kpScrollHeightSet\" (onDeleteSuccess)=\"onclickSaveSuccess($event)\"></itemhieritemdetailres>\r\n                <definition [mode]=\"mode\" [productId]=\"productId\" [nodeId]=\"selectedNode.nodeId\" [nodeId1]=\"selectedNode.nodeId1\" [calledFrom]=\"selectedNode.nodeType\" *ngIf=\"selectedNode.nodeType == 'ITMDEF'||selectedNode.nodeType == 'ITMDEFSUB'||selectedNode.nodeType == 'TITMDEF'||selectedNode.nodeType == 'TITMDEFSUB'\" (onclickCancel)=\"close()\" (onSaveSuccess)=\"onclickSaveSuccess($event)\" (onDeleteSuccess)=\"onclickSaveSuccess($event)\" [kpScrollHeight]=\"kpScrollHeightSet\"></definition>\r\n            </div>\r\n        </split-area>\r\n    </split>\r\n</div>\r\n<kendo-dialog title=\"NPRS2121 - Copy Product\" *ngIf=\"openCopyProduct\" (close)=\"closeSearch()\" class=\"cust-kendo-dialog edit-dialog lg-dialog\" [ngDraggable]=\"draggable\" [handle]=\"myHandle\">\r\n    <div class=\"dlg-draggable \" #myHandle>\r\n    </div>\r\n    <div class=\"cust-kendo-content minHeight\">\r\n        <section class=\"top-result-ctrl\" #topResultDlgCtrl>\r\n            <div class=\"view-panel\">\r\n                <div class=\"row\">\r\n                    <div class=\"col-xs-6 col-md-3\">\r\n                        <div class=\"form-group\">\r\n                            <strong class=\"vp-title\">Title:  </strong>\r\n                            <p class=\"vp-value\">{{mpmNumber + productTitle}}</p>\r\n                        </div>\r\n                    </div>\r\n                </div>\r\n            </div>\r\n        </section>\r\n        <div class=\"row\">\r\n            <div class=\"col-xs-12\">\r\n                <gridviewcomplex *ngIf=\"gridData\" [data]=\"gridData\" [config]=\"config\" [columns]=\"GridModel\" [state]=\"state\" [selectAll]=\"'true'\" [(mySelection)]=\"mySelection\" (onMultiSelect)=\"onMultiselect($event)\" (resetFilter)=\"resetFilter()\" (dataStateChange)=\"dataStateChange($event)\" tooltipRequired=\"'true'\"></gridviewcomplex>\r\n            </div>\r\n        </div>\r\n    </div>\r\n    <div class=\"cust-kendo-dialog-buttons text-right\">\r\n        <button (click)=\"onClickOk()\" [primary]=\"true\" kendoButton>Ok</button>\r\n        <button (click)=\"onClickCancel()\" [primary]=\"true\" kendoButton>Cancel</button>\r\n    </div>\r\n</kendo-dialog>\r\n<loader *ngIf=\"isLoading\"></loader>\r\n";

/***/ }),

/***/ 2222:
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "a", function() { return AvailabilityResComponent; });
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_0__angular_component__ = __webpack_require__(46);
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};

var AvailabilityResComponent = (function () {
    function AvailabilityResComponent() {
        this.isLoading = true;
    }
    AvailabilityResComponent.prototype.ngOnInit = function () {
    };
    return AvailabilityResComponent;
}());
AvailabilityResComponent = __decorate([
    __webpack_require__.i(__WEBPACK_IMPORTED_MODULE_0__angular_component__["k" /* Component */])({
        selector: 'availabilityres',
        template: __webpack_require__(2422),
    }),
    __metadata("design:paramtypes", [])
], AvailabilityResComponent);



/***/ }),

/***/ 2223:
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
Object.defineProperty(__webpack_exports__, "__esModule", { value: true });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "AvailabilityResModule", function() { return AvailabilityResModule; });
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_0__angular_component__ = __webpack_require__(46);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_1__kendo_component__ = __webpack_require__(69);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_2__common_pariscommon_Module__ = __webpack_require__(449);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_3__common_loader_module__ = __webpack_require__(274);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_4__availabilityres_component__ = __webpack_require__(2222);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_5__datesres_component__ = __webpack_require__(2224);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_6__common_residualscommon_module__ = __webpack_require__(2116);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_7__directives_parisdirective_module__ = __webpack_require__(450);
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};








var AvailabilityResModule = (function () {
    function AvailabilityResModule() {
    }
    return AvailabilityResModule;
}());
AvailabilityResModule = __decorate([
    __webpack_require__.i(__WEBPACK_IMPORTED_MODULE_0__angular_component__["a" /* NgModule */])({
        declarations: [__WEBPACK_IMPORTED_MODULE_4__availabilityres_component__["a" /* AvailabilityResComponent */], __WEBPACK_IMPORTED_MODULE_5__datesres_component__["a" /* DatesResComponent */]],
        imports: [
            __WEBPACK_IMPORTED_MODULE_0__angular_component__["b" /* FormsModule */], __WEBPACK_IMPORTED_MODULE_0__angular_component__["c" /* CommonModule */], __WEBPACK_IMPORTED_MODULE_0__angular_component__["d" /* AngularSplitModule */], __WEBPACK_IMPORTED_MODULE_0__angular_component__["e" /* AngularDraggableModule */], __WEBPACK_IMPORTED_MODULE_7__directives_parisdirective_module__["a" /* ParisDirectiveModule */],
            __WEBPACK_IMPORTED_MODULE_1__kendo_component__["a" /* InputsModule */], __WEBPACK_IMPORTED_MODULE_1__kendo_component__["b" /* ButtonsModule */], __WEBPACK_IMPORTED_MODULE_1__kendo_component__["d" /* DatePickerModule */], __WEBPACK_IMPORTED_MODULE_1__kendo_component__["c" /* DialogModule */], __WEBPACK_IMPORTED_MODULE_1__kendo_component__["e" /* ExcelModule */], __WEBPACK_IMPORTED_MODULE_1__kendo_component__["f" /* GridModule */], __WEBPACK_IMPORTED_MODULE_1__kendo_component__["g" /* AutoCompleteModule */], __WEBPACK_IMPORTED_MODULE_1__kendo_component__["h" /* PDFExportModule */],
            __WEBPACK_IMPORTED_MODULE_2__common_pariscommon_Module__["a" /* ParisCommonModule */], __WEBPACK_IMPORTED_MODULE_3__common_loader_module__["a" /* LoaderModule */], __WEBPACK_IMPORTED_MODULE_6__common_residualscommon_module__["a" /* ResidualsCommonModule */],
            __WEBPACK_IMPORTED_MODULE_0__angular_component__["f" /* RouterModule */].forChild([{ path: '', component: __WEBPACK_IMPORTED_MODULE_4__availabilityres_component__["a" /* AvailabilityResComponent */] },
                { path: 'dates', component: __WEBPACK_IMPORTED_MODULE_5__datesres_component__["a" /* DatesResComponent */] }])
        ],
        exports: [__WEBPACK_IMPORTED_MODULE_4__availabilityres_component__["a" /* AvailabilityResComponent */], __WEBPACK_IMPORTED_MODULE_5__datesres_component__["a" /* DatesResComponent */]]
    })
], AvailabilityResModule);



/***/ }),

/***/ 2224:
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "a", function() { return DatesResComponent; });
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_0__angular_component__ = __webpack_require__(46);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_1__common_base_component__ = __webpack_require__(17);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_2__providers_providers_component__ = __webpack_require__(9);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_3__config_global_settings__ = __webpack_require__(25);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_4_ng2_toastr_ng2_toastr__ = __webpack_require__(12);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_4_ng2_toastr_ng2_toastr___default = __webpack_require__.n(__WEBPACK_IMPORTED_MODULE_4_ng2_toastr_ng2_toastr__);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_5__kendo_component__ = __webpack_require__(69);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_6_rxjs_observable_forkJoin__ = __webpack_require__(97);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_6_rxjs_observable_forkJoin___default = __webpack_require__.n(__WEBPACK_IMPORTED_MODULE_6_rxjs_observable_forkJoin__);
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








var DatesResComponent = (function (_super) {
    __extends(DatesResComponent, _super);
    function DatesResComponent(_router, aservice, _message, toastr, vcr, toastrOptions, globalSettings, service, autoService) {
        var _this = _super.call(this, _router, aservice, _message, toastr, vcr, toastrOptions, service) || this;
        _this._router = _router;
        _this.aservice = aservice;
        _this._message = _message;
        _this.toastr = toastr;
        _this.vcr = vcr;
        _this.toastrOptions = toastrOptions;
        _this.globalSettings = globalSettings;
        _this.service = service;
        _this.autoService = autoService;
        _this.excelData = [];
        _this.isOpenedSearch = false;
        _this.mySelection = [];
        _this.pageSize = 25;
        _this.skip = 0;
        _this.ExcelExportModel = [{ field: 'productId', title: 'Product Id' },
            { field: 'familyTitle', title: 'Family Title' },
            { field: 'productTitle', title: 'Product Title' },
            { field: 'issueTitle', title: 'Issue Title' },
            { field: 'mpmNumber', title: 'MPM Number' },
            { field: 'platformName', title: 'Platform Name' },
            { field: 'fromDate', title: 'Availability From' },
            { field: 'toDate', title: 'Availability To' },
            { field: 'r2MGroupCode', title: 'R2M Group Code' },
            { field: 'r2MGroupDesc', title: 'R2M Group Desc' },
            { field: 'r2MCode', title: 'R2M Code' },
            { field: 'r2MDesc', title: 'R2M Desc' }];
        _this.isLoading = true;
        _this.autoDataSource = new AutoDataSource();
        _this.config.selectable.mode = 'multiple';
        _this.config.selectable.checkboxOnly = true;
        _this.searchModel = {};
        return _this;
    }
    DatesResComponent.prototype.ngOnInit = function () {
        this.setWindowAccessId(this.globalSettings);
        this.windowCurrentHeight = window.innerHeight;
        this.SetSpliterHeight(window.innerHeight);
    };
    DatesResComponent.prototype.postGetWindowAccessForUserRoleSuccess = function () {
        this.setButtonPanelAccess(true, true, true);
        this.searchModel = {};
        this.isOpenedSearch = true;
        this.isLoading = false;
    };
    DatesResComponent.prototype.ngDoCheck = function () {
        this.SetSpliterHeight(window.innerHeight);
        this.config.height = this.setGridViewHeight(50);
    };
    DatesResComponent.prototype.selectItem = function (e) {
        return e.dataItem;
    };
    DatesResComponent.prototype.fillAutocompletesAndGrid = function () {
        var _this = this;
        this.isLoading = true;
        this.searchModel.mode = "View/ Edit/ Delete";
        this.searchModel.pageLoad = true;
        __webpack_require__.i(__WEBPACK_IMPORTED_MODULE_6_rxjs_observable_forkJoin__["forkJoin"])([this.autoService.GetListItemData({}, __WEBPACK_IMPORTED_MODULE_7__common_constants__["h" /* ApiActionName */].GetAvailabilityPlatformList),
            this.autoService.GetListItemData({}, __WEBPACK_IMPORTED_MODULE_7__common_constants__["h" /* ApiActionName */].GetAvailabilityR2MList),
            this.service.GetData({ productId: this.searchModel.productId }, "SharedServices", "GetProductLowestLevelDetail"),
            this.autoService.GetListItemData({ ItemData: 'PALL' }, __WEBPACK_IMPORTED_MODULE_7__common_constants__["h" /* ApiActionName */].GetTVR2MList)
        ]).subscribe(function (results) {
            _this.autoDataSource.assignPlatformList = results[0].json();
            _this.autoDataSource.filterPlatformList = results[0].json();
            _this.autoDataSource.assignR2MGroupList = results[1].json();
            _this.autoDataSource.filterR2MGroupList = results[1].json();
            _this.searchModel.lowestLevelIndicator = results[2].json().entity.lowestLevelIndicator;
            _this.autoDataSource.completeR2MList = results[3].json();
            _this.autoDataSource.filterPlatformList.unshift({ itemValue: null, itemData: "All" });
            _this.autoDataSource.filterR2MList.unshift({ itemValue: null, itemData: "All" });
            _this.autoDataSource.filterR2MGroupList.unshift({ itemValue: null, itemData: "All" });
            _this.setFilterAssignValues();
            _this.skip = 0;
            _this.getGridData(_this.searchModel);
        }, function (errData) { _this.isLoading = false; });
    };
    DatesResComponent.prototype.postLoadGridData = function () {
        var _this = this;
        var datePipe = new __WEBPACK_IMPORTED_MODULE_0__angular_component__["v" /* DatePipe */]('en-US');
        this.GridResult.forEach(function (dataItem, index) {
            dataItem.myIndex = index;
            dataItem.errorList = null;
            if (dataItem.fromDate != null)
                dataItem.fromDate = new Date(datePipe.transform(dataItem.fromDate, __WEBPACK_IMPORTED_MODULE_7__common_constants__["i" /* Formats */].DateTimeFormat));
            if (dataItem.toDate != null)
                dataItem.toDate = new Date(datePipe.transform(dataItem.toDate, __WEBPACK_IMPORTED_MODULE_7__common_constants__["i" /* Formats */].DateTimeFormat));
            dataItem.assignR2MGroupList = _this.autoDataSource.assignR2MGroupList;
            dataItem.r2MList = [];
            _this.onChangeAutoComplete(dataItem.platformId, dataItem, "platform");
            dataItem.selectedR2MGroup = _this.getItemData(dataItem.assignR2MGroupList, dataItem.r2MGroupCode);
            dataItem.r2MList = _this.autoDataSource.completeR2MList.filter(function (item) { return item.sort == dataItem.r2MGroupCode; });
            _this.onChangeAutoComplete(dataItem.r2MCode, dataItem, "r2mList");
            if (dataItem.error)
                dataItem.errorList = dataItem.error.trim().split(". ");
        });
        this.mySelection = [];
        for (var a = 0; a < this.GridResult.length; a++) {
            this.mySelection.push(this.GridResult[a]);
        }
        this.buttonPanelAccess.AllowAdd = this.actualButtonPanelMatrix.AllowAdd;
        this.buttonPanelAccess.AllowEdit = this.actualButtonPanelMatrix.AllowEdit;
        this.buttonPanelAccess.AllowDelete = false;
        if (this.searchModel.pageLoad == true && this.searchModel.mode == "View/ Edit/ Delete" && (this.GridResult == null || this.GridResult == [] || this.GridResult.length == 0))
            this.onClickAdd();
        if (document.querySelector(".k-grid-content") != undefined)
            document.querySelector(".k-grid-content").scrollTo(0, 0);
        this.searchModel.pageLoad = false;
    };
    DatesResComponent.prototype.pageChange = function (event) {
        this.skip = event.skip;
        this.loadData();
    };
    DatesResComponent.prototype.loadData = function () {
        if (this.GridResult)
            this.gridData = { data: this.GridResult.slice(this.skip, this.skip + this.pageSize), total: this.GridResult.length };
        else
            this.gridData = { data: [], total: 0 };
    };
    DatesResComponent.prototype.setFilterAssignValues = function () {
        this.onChangeAutoComplete(null, null, "filterPlatform");
        this.onChangeAutoComplete(null, null, "filterR2MGroup");
        this.onChangeAutoComplete(null, null, "filterR2M");
        this.onChangeAutoComplete(null, null, "assignPlatform");
        this.onChangeAutoComplete(null, null, "assignR2MGroup");
        this.onChangeAutoComplete(null, null, "assignR2MList");
        this.onChangeDate(null, null, "filterFromDate");
        this.onChangeDate(null, null, "assignFromDate");
        this.onChangeDate(null, null, "assignToDate");
    };
    DatesResComponent.prototype.onChangeAutoComplete = function (value, dataItem, source) {
        var _this = this;
        switch (source) {
            case "assignPlatform":
                this.searchModel.selectedAssignPlatform = this.getItemData(this.autoDataSource.assignPlatformList, value, null);
                this.searchModel.assignPlatformCode = value;
                break;
            case "assignR2MGroup":
                this.searchModel.selectedAssignR2MGroup = this.getItemData(this.autoDataSource.assignR2MGroupList, value, null);
                this.searchModel.assignR2MGroupCode = value;
                this.autoDataSource.assignR2MList = this.autoDataSource.completeR2MList.filter(function (item) { return item.sort == _this.searchModel.assignR2MGroupCode; });
                this.onChangeAutoComplete(null, null, "assignR2MList");
                break;
            case "assignR2MList":
                this.searchModel.selectedAssignR2M = this.getItemData(this.autoDataSource.assignR2MList, value, null);
                this.searchModel.assignR2MCode = value;
                break;
            case "filterPlatform":
                this.searchModel.selectedFilterPlatform = this.getItemData(this.autoDataSource.filterPlatformList, value, null);
                this.searchModel.filterPlatformCode = value;
                break;
            case "filterR2MGroup":
                this.searchModel.selectedFilterR2MGroup = this.getItemData(this.autoDataSource.filterR2MGroupList, value, null);
                this.searchModel.filterR2MGroupCode = value;
                this.autoDataSource.filterR2MList = this.autoDataSource.completeR2MList.filter(function (item) { return item.sort == _this.searchModel.filterR2MGroupCode; });
                this.autoDataSource.filterR2MList.unshift({ itemValue: null, itemData: "All" });
                this.onChangeAutoComplete(null, null, "filterR2M");
                break;
            case "filterR2M":
                this.searchModel.selectedFilterR2M = this.getItemData(this.autoDataSource.filterR2MList, value, null);
                this.searchModel.filterR2MCode = value;
                break;
            case "platform":
                _a = [value, this.getItemData(this.autoDataSource.assignPlatformList, value)], dataItem.platformId = _a[0], dataItem.selectedPlatform = _a[1];
                break;
            case "r2mGroupList":
                _b = [value, this.getItemData(dataItem.assignR2MGroupList, value)], dataItem.r2MGroupCode = _b[0], dataItem.selectedR2MGroup = _b[1];
                dataItem.r2MList = this.autoDataSource.completeR2MList.filter(function (item) { return item.sort == dataItem.r2MGroupCode; });
                this.onChangeAutoComplete(null, dataItem, "r2mList");
                break;
            case "r2mList":
                _c = [value, this.getItemData(dataItem.r2MList, value)], dataItem.r2MCode = _c[0], dataItem.selectedR2M = _c[1];
                break;
            default: break;
        }
        var _a, _b, _c;
    };
    DatesResComponent.prototype.onChangeDate = function (value, dataItem, source) {
        switch (source) {
            case "filterFromDate":
                this.searchModel.selectedFilterFromDate = value;
                this.searchModel.filterFromDate = this.ConvertToStringDateFormatFullLength(value);
                break;
            case "assignFromDate":
                this.searchModel.assignFromDate = value;
                this.searchModel.assignFromDateFormatted = this.ConvertToStringDateFormatFullLength(value);
                break;
            case "assignToDate":
                this.searchModel.assignToDate = value;
                this.searchModel.assignToDateFormatted = this.ConvertToStringDateFormatFullLength(value);
                break;
            case "fromDate":
                dataItem.fromDate = value;
                dataItem.fromDateFormatted = this.ConvertToStringDateFormatFullLength(value);
                break;
            case "toDate":
                dataItem.toDate = value;
                dataItem.toDateFormatted = this.ConvertToStringDateFormatFullLength(value);
                break;
            default: break;
        }
    };
    DatesResComponent.prototype.onClearDate = function (dataItem, source) {
        switch (source) {
            case "filterFromDate":
                this.searchModel.selectedFilterFromDate = this.searchModel.filterFromDate = null;
                break;
            case "assignFromDate":
                this.searchModel.assignFromDate = this.searchModel.assignFromDateFormatted = null;
                break;
            case "assignToDate":
                this.searchModel.assignToDate = this.searchModel.assignToDateFormatted = null;
                break;
            case "fromDate":
                dataItem.fromDate = dataItem.fromDateFormatted = null;
                break;
            case "toDate":
                dataItem.toDate = dataItem.toDateFormatted = null;
                break;
            default: break;
        }
    };
    DatesResComponent.prototype.onClickRetrieve = function () {
        var _this = this;
        this.skip = 0;
        if (!this.validateDate(this.searchModel.filterfromDateFormatted)) {
            if (this.searchModel.filterFromDate == __WEBPACK_IMPORTED_MODULE_7__common_constants__["i" /* Formats */].DatePlaceHolder)
                this.searchModel.filterFromDate = null;
            else {
                this.showMessage("Invalid Availability  Date").subscribe(function (result) {
                    _this.setFocusAfterValidation("filterFromDate");
                });
                return;
            }
        }
        this.getGridData(this.searchModel);
    };
    DatesResComponent.prototype.onClickApply = function () {
        var _this = this;
        if (!this.mySelection) {
            this.showMessage("Please Select the records to which the filter has to be applied");
            return;
        }
        if (!this.validateDate(this.searchModel.assignFromDateFormatted)) {
            if (this.searchModel.assignFromDateFormatted == __WEBPACK_IMPORTED_MODULE_7__common_constants__["i" /* Formats */].DatePlaceHolder)
                this.searchModel.assignFromDateFormatted = null;
            else {
                this.showMessage("Invalid Availability From Date").subscribe(function (result) {
                    _this.setFocusAfterValidation("assignFromDate");
                });
                return;
            }
        }
        if (!this.validateDate(this.searchModel.assignToDateFormatted)) {
            if (this.searchModel.assignToDateFormatted == __WEBPACK_IMPORTED_MODULE_7__common_constants__["i" /* Formats */].DatePlaceHolder)
                this.searchModel.assignToDateFormatted = null;
            else {
                this.showMessage("Invalid Availability To Date").subscribe(function (result) {
                    _this.setFocusAfterValidation("assignToDate");
                });
                return;
            }
        }
        if (this.searchModel.mode == "View/ Edit/ Delete") {
            if (!this.searchModel.assignFromDateFormatted) {
                this.showMessage("Please Select Availability From Date to apply").subscribe(function (result) {
                    _this.setFocusAfterValidation("assignFromDate");
                });
                return;
            }
            this.clearError();
            this.mySelection.forEach(function (dataItem, index) {
                if (_this.searchModel.assignFromDate)
                    _this.onChangeDate(_this.searchModel.assignFromDate, dataItem, "fromDate");
                if (_this.searchModel.assignToDate)
                    _this.onChangeDate(_this.searchModel.assignToDate, dataItem, "toDate");
            });
        }
        else {
            var messsage = "Please select";
            var error = false;
            if (!this.searchModel.selectedAssignR2MGroup) {
                messsage = messsage + " R2M Group,";
                error = true;
            }
            if (!this.searchModel.selectedAssignR2M) {
                messsage = messsage + " R2M Code,";
                error = true;
            }
            if (!this.searchModel.selectedAssignPlatform) {
                messsage = messsage + " Platform,";
                error = true;
            }
            if (!this.searchModel.assignFromDate) {
                messsage = messsage + " Availability From Date,";
                error = true;
            }
            if (error == true) {
                messsage = messsage.substring(0, messsage.length - 1);
                messsage = messsage + " to apply";
                this.showMessage(messsage);
                return;
            }
            this.clearError();
            this.mySelection.forEach(function (dataItem, index) {
                if (_this.searchModel.assignFromDate)
                    _this.onChangeDate(_this.searchModel.assignFromDate, dataItem, "fromDate");
                if (_this.searchModel.assignToDate)
                    _this.onChangeDate(_this.searchModel.assignToDate, dataItem, "toDate");
                if (_this.searchModel.selectedAssignR2MGroup)
                    _this.onChangeAutoComplete(_this.searchModel.assignR2MGroupCode, dataItem, "r2mGroupList");
                if (_this.searchModel.selectedAssignR2M)
                    _this.onChangeAutoComplete(_this.searchModel.assignR2MCode, dataItem, "r2mList");
                if (_this.searchModel.selectedAssignPlatform)
                    _this.onChangeAutoComplete(_this.searchModel.assignPlatformCode, dataItem, "platform");
            });
            if (document.querySelector(".k-grid-content") != undefined)
                document.querySelector(".k-grid-content").scrollTo(0, 0);
        }
    };
    DatesResComponent.prototype.clearError = function () {
        if (this.GridResult.length > 0)
            this.GridResult.forEach(function (dataItem, index) { dataItem.errorList = null; });
    };
    DatesResComponent.prototype.onClickSave = function () {
        var _this = this;
        var _loop_1 = function (j) {
            if (!this_1.validateDate(this_1.GridResult[j].fromDateFormatted)) {
                if (this_1.GridResult[j].fromDateFormatted == __WEBPACK_IMPORTED_MODULE_7__common_constants__["i" /* Formats */].DatePlaceHolder)
                    this_1.GridResult[j].fromDateFormatted = null;
                else {
                    this_1.showMessage("Invalid Availability From Date ").subscribe(function (result) {
                        _this.setFocusAfterValidation("fromDate" + j);
                    });
                    return { value: void 0 };
                }
            }
            if (!this_1.validateDate(this_1.GridResult[j].toDateFormatted)) {
                if (this_1.GridResult[j].toDateFormatted == __WEBPACK_IMPORTED_MODULE_7__common_constants__["i" /* Formats */].DatePlaceHolder)
                    this_1.GridResult[j].toDateFormatted = null;
                else {
                    this_1.showMessage("Invalid Availability To Date ").subscribe(function (result) {
                        _this.setFocusAfterValidation("toDate" + j);
                    });
                    return { value: void 0 };
                }
            }
        };
        var this_1 = this;
        for (var j = 0; j < this.GridResult.length; j++) {
            var state_1 = _loop_1(j);
            if (typeof state_1 === "object")
                return state_1.value;
        }
        this.isLoading = true;
        this.searchModel.AvailabilityDatesEntityList = this.GridResult;
        this.service.InsertUpdateData(this.searchModel, this.controllerName).subscribe(function (result) {
            var bindresult = result.json();
            bindresult.message = result.json();
            bindresult.entityList = bindresult.message.outParam;
            _this.skip = 0;
            _this.bindGrid(bindresult);
            _this.isLoading = false;
        }, function (errData) { _this.isLoading = false; });
    };
    DatesResComponent.prototype.onClickAdd = function () {
        this.searchModel.mode = "Add";
        this.setFilterAssignValues();
        this.skip = 0;
        this.getGridData(this.searchModel);
    };
    DatesResComponent.prototype.onClickUpdate = function () {
        this.searchModel.mode = "View/ Edit/ Delete";
        this.setFilterAssignValues();
        this.skip = 0;
        this.getGridData(this.searchModel);
    };
    DatesResComponent.prototype.onClickExcelExport = function () {
        var _this = this;
        this.excelData = [];
        this.GridResult.forEach(function (record) {
            _this.excelData.push({
                productId: record.productId,
                familyTitle: record.familyTitle,
                productTitle: record.productTitle,
                issueTitle: record.issueTitle,
                mpmNumber: record.mpmNumber,
                platformName: record.selectedPlatform,
                fromDate: record.fromDate,
                toDate: record.toDate,
                r2MGroupCode: record.r2MGroupCode,
                r2MGroupDesc: record.selectedR2MGroup,
                r2MCode: record.r2MCode,
                r2MDesc: record.selectedR2M,
            });
        });
        setTimeout(function () { _this.extractoutput.save(); });
    };
    DatesResComponent.prototype.onProductFlyoffSelect = function (e) {
        this.searchModel = localStorage.getItem("selectedProduct") ? JSON.parse(localStorage.getItem("selectedProduct")) : null;
        this.fillAutocompletesAndGrid();
        this.isOpenedSearch = false;
    };
    DatesResComponent.prototype.showError = function (event) {
        setTimeout(function () {
            if (event.type == "mouseenter") {
                var currentPopoverTop = event.target.nextElementSibling.offsetHeight + event.target.nextElementSibling.getBoundingClientRect().top;
                var parentTop = event.target.closest(".k-grid-content").offsetHeight + event.target.closest(".k-grid-content").getBoundingClientRect().top;
                if (currentPopoverTop >= parentTop) {
                    event.target.nextElementSibling.style.top = "auto";
                    event.target.nextElementSibling.style.bottom = "7px";
                }
            }
            else {
                event.target.nextElementSibling.style.top = "0px";
                event.target.nextElementSibling.style.bottom = "auto";
            }
        });
    };
    return DatesResComponent;
}(__WEBPACK_IMPORTED_MODULE_1__common_base_component__["a" /* BaseComponent */]));
__decorate([
    __webpack_require__.i(__WEBPACK_IMPORTED_MODULE_0__angular_component__["q" /* ViewChild */])('excelexport'),
    __metadata("design:type", Object)
], DatesResComponent.prototype, "extractoutput", void 0);
DatesResComponent = __decorate([
    __webpack_require__.i(__WEBPACK_IMPORTED_MODULE_0__angular_component__["k" /* Component */])({
        selector: 'datesres',
        template: __webpack_require__(2423),
        styles: [__webpack_require__(2531)],
        host: { '(window:resize)': 'onWindowResize($event)' },
        encapsulation: __WEBPACK_IMPORTED_MODULE_0__angular_component__["p" /* ViewEncapsulation */].None
    }),
    __metadata("design:paramtypes", [typeof (_a = typeof __WEBPACK_IMPORTED_MODULE_0__angular_component__["l" /* Router */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_0__angular_component__["l" /* Router */]) === "function" && _a || Object, typeof (_b = typeof __WEBPACK_IMPORTED_MODULE_2__providers_providers_component__["a" /* AuthenticationService */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_2__providers_providers_component__["a" /* AuthenticationService */]) === "function" && _b || Object, typeof (_c = typeof __WEBPACK_IMPORTED_MODULE_5__kendo_component__["j" /* DialogService */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_5__kendo_component__["j" /* DialogService */]) === "function" && _c || Object, typeof (_d = typeof __WEBPACK_IMPORTED_MODULE_4_ng2_toastr_ng2_toastr__["ToastsManager"] !== "undefined" && __WEBPACK_IMPORTED_MODULE_4_ng2_toastr_ng2_toastr__["ToastsManager"]) === "function" && _d || Object, typeof (_e = typeof __WEBPACK_IMPORTED_MODULE_0__angular_component__["m" /* ViewContainerRef */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_0__angular_component__["m" /* ViewContainerRef */]) === "function" && _e || Object, typeof (_f = typeof __WEBPACK_IMPORTED_MODULE_4_ng2_toastr_ng2_toastr__["ToastOptions"] !== "undefined" && __WEBPACK_IMPORTED_MODULE_4_ng2_toastr_ng2_toastr__["ToastOptions"]) === "function" && _f || Object, typeof (_g = typeof __WEBPACK_IMPORTED_MODULE_3__config_global_settings__["a" /* GlobalSettings */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_3__config_global_settings__["a" /* GlobalSettings */]) === "function" && _g || Object, typeof (_h = typeof __WEBPACK_IMPORTED_MODULE_2__providers_providers_component__["b" /* ParisDBService */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_2__providers_providers_component__["b" /* ParisDBService */]) === "function" && _h || Object, typeof (_j = typeof __WEBPACK_IMPORTED_MODULE_2__providers_providers_component__["c" /* AutocompleteService */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_2__providers_providers_component__["c" /* AutocompleteService */]) === "function" && _j || Object])
], DatesResComponent);

var AutoDataSource = (function () {
    function AutoDataSource() {
        this.assignR2MGroupList = [];
        this.assignR2MList = [];
        this.assignPlatformList = [];
        this.filterR2MGroupList = [];
        this.filterR2MList = [];
        this.filterPlatformList = [];
        this.completeR2MList = [];
    }
    return AutoDataSource;
}());
var _a, _b, _c, _d, _e, _f, _g, _h, _j;


/***/ }),

/***/ 2332:
/***/ (function(module, exports, __webpack_require__) {

exports = module.exports = __webpack_require__(26)(undefined);
// imports


// module
exports.push([module.i, "td.td-visible {\r\n    overflow: visible;\r\n}\r\n\r\n.grid-editable-popover {\r\n    position: relative;\r\n}\r\n\r\n    .grid-editable-popover .popover {\r\n        left: 40px;\r\n        max-width: none;\r\n    }\r\n\r\n    .grid-editable-popover > span.k-icon {\r\n        cursor: pointer;\r\n    }\r\n\r\n        .grid-editable-popover > span.k-icon:hover + .popover {\r\n            display: block;\r\n        }\r\n\r\n.popover-content ul {\r\n    padding-left: 7px;\r\n    margin-bottom: 0px;\r\n}\r\n\r\n    .popover-content ul li {\r\n        font-size: 11px;\r\n        white-space: nowrap;\r\n    }\r\n\r\n.grid-editable td i.bar {\r\n    border-bottom: 1px solid #999;\r\n    display: block;\r\n}\r\n\r\n.grid-editable td > input {\r\n    border: 1px solid transparent;\r\n    padding: 4px 0px;\r\n    height: 1.81818em;\r\n    box-sizing: content-box;\r\n    border: 0;\r\n    outline: 0;\r\n    color: inherit;\r\n    background: none;\r\n    font: inherit;\r\n    line-height: 1.81818;\r\n    display: inline-block;\r\n    flex: 1;\r\n}\r\n\r\n.toolbarDisable {\r\n    position: relative;\r\n    -webkit-filter: grayscale(100%);\r\n    filter: grayscale(100%);\r\n    opacity: 0.8;\r\n}\r\n\r\n    .toolbarDisable:after {\r\n        content: \"\";\r\n        position: absolute;\r\n        left: -5px;\r\n        right: -5px;\r\n        bottom: -5px;\r\n        top: -5px;\r\n        background: rgba(255, 255, 255, 0.6392156862745098);\r\n    }\r\n\r\n.grid-total-record {\r\n    position: relative;\r\n    vertical-align: middle;\r\n    line-height: 100%;\r\n}\r\n\r\n.toolbarDisable .grid-total-record {\r\n    z-index: 11;\r\n}\r\n", ""]);

// exports


/***/ }),

/***/ 2422:
/***/ (function(module, exports) {

module.exports = "\r\nAvailability";

/***/ }),

/***/ 2423:
/***/ (function(module, exports) {

module.exports = "<div #naturalSource>\r\n    <product-search (ondblClick)=\"onProductFlyoffSelect($event)\" [isOpenedSearch]=\"isOpenedSearch\" [isSearchRequired]=\"true\" [clearSelectedProduct]=\"isOpenedSearch\">\r\n        <ng-container cp-extra-control-1>\r\n            <div class=\"inline-group\" *ngIf=\"searchModel?.type!='TITLE'\">\r\n                <div class=\"form-group\">\r\n                    <strong class=\"vp-title\">Product Title:  </strong>\r\n                    <p class=\"vp-value\">{{searchModel?.productTitle}}</p>\r\n                </div>\r\n            </div>\r\n            <div class=\"inline-group\" *ngIf=\"searchModel?.type=='TITLE'\">\r\n                <div class=\"form-group\">\r\n                    <strong class=\"vp-title\">Series Title:  </strong>\r\n                    <p class=\"vp-value\">{{searchModel?.seriesTitle}}</p>\r\n                </div>\r\n            </div>\r\n            <div class=\"inline-group\">\r\n                <div class=\"form-group\">\r\n                    <strong class=\"vp-title\">Made For:</strong>\r\n                    <p class=\"vp-value\">{{searchModel?.madeForDescription}}</p>\r\n                </div>\r\n            </div>\r\n            <div class=\"inline-group\" *ngIf=\"searchModel?.lowestLevelIndicator =='Y'\">\r\n                <div class=\"form-group\">\r\n                    <strong class=\"vp-title\">Principal Photo Date:</strong>\r\n                    <p class=\"vp-value\">{{searchModel?.principalPhotography}}</p>\r\n                </div>\r\n            </div>        \r\n            <div class=\"row fls-fieldset full-width\">\r\n                <span class=\"ff-legend\"> Filter By</span>\r\n                <div class=\"col-xs-6 col-md-3\">\r\n                    <div class=\"form-group\">\r\n                        <div class=\"mask-text\">\r\n                            <autocompletelist [(AutodataSource)]=\"autoDataSource.filterR2MGroupList\" [(selectedValue)]=\"searchModel.selectedFilterR2MGroup\" (onValueChange)=\"onChangeAutoComplete($event,null,'filterR2MGroup')\" [istoggle]=\"'true'\" class=\"cust-widget\" [Disabled]=\"searchModel?.mode == 'Add'\"></autocompletelist>\r\n                            <label class=\"control-label\"> R2M Group</label>\r\n                            <i class=\"bar\"></i>\r\n                        </div>\r\n                    </div>\r\n                </div>\r\n                <div class=\"col-xs-6 col-md-2\">\r\n                    <div class=\"form-group\">\r\n                        <div class=\"mask-text\">\r\n                            <autocompletelist [(AutodataSource)]=\"autoDataSource.filterR2MList\" [(selectedValue)]=\"searchModel.selectedFilterR2M\" (onValueChange)=\"onChangeAutoComplete($event,null,'filterR2M')\" [istoggle]=\"'true'\" class=\"cust-widget\" [Disabled]=\"searchModel?.mode == 'Add'\"></autocompletelist>\r\n                            <label class=\"control-label\">R2M </label>\r\n                            <i class=\"bar\"></i>\r\n                        </div>\r\n                    </div>\r\n                </div>\r\n                <div class=\"col-xs-6 col-md-3\">\r\n                    <div class=\"form-group\">\r\n                        <div class=\"mask-text\">\r\n                            <autocompletelist [(AutodataSource)]=\"autoDataSource.filterPlatformList\" [(selectedValue)]=\"searchModel.selectedFilterPlatform\" (onValueChange)=\"onChangeAutoComplete($event,null,'filterPlatform')\" [istoggle]=\"'true'\" class=\"cust-widget\" [Disabled]=\"searchModel?.mode == 'Add'\"></autocompletelist>\r\n                            <label class=\"control-label\">Platform </label>\r\n                            <i class=\"bar\"></i>\r\n                        </div>\r\n                    </div>\r\n                </div>\r\n                <div class=\"col-xs-6 col-md-2\">\r\n                    <div class=\"form-group\">\r\n                        <div class=\"mask-text cust-text-focus\">\r\n                            <datepicker name=\"filterFromDate\" id=\"fromDatePicker\" [(datepickerValue)]=\"searchModel.selectedFilterFromDate\" (onClear)=\"onClearDate(null,'filterFromDate')\" (onChange)=\"onChangeDate($event,null,'filterFromDate')\" [(ngModel)]=\"searchModel.filterFromDate\" ngDefaultControl class=\" cust-widget\" [isDisabled]=\"searchModel?.mode == 'Add'\"></datepicker>\r\n                            <label class=\"control-label\">Availability Date </label>\r\n                            <i class=\"bar\"></i>\r\n                        </div>\r\n                    </div>\r\n                </div>\r\n                <div class=\"col-xs-6 col-md-2\">\r\n                    <div class=\"inline-group\">\r\n                        <div class=\"form-group pull-left\">\r\n                            <button [disabled]=\"!searchModel.productId\" (click)=\"onClickRetrieve()\" [primary]=\"true\" kendoButton class=\"k-button ns-btn align-mc\">Retrieve </button>\r\n                        </div>\r\n                    </div>\r\n                </div>\r\n            </div>\r\n            <div class=\"row fls-fieldset full-width\">\r\n                <span class=\"ff-legend\">Assign</span>\r\n                <div class=\"col-xs-6 col-md-2\">\r\n                    <div class=\"form-group\">\r\n                        <div class=\"mask-text\">\r\n                            <autocompletelist attr.name=\"assignR2MGroupList\" [(AutodataSource)]=\"autoDataSource.assignR2MGroupList\" [(selectedValue)]=\"searchModel.selectedAssignR2MGroup\" (onValueChange)=\"onChangeAutoComplete($event,null,'assignR2MGroup')\" [istoggle]=\"'true'\" class=\"cust-widget\" [Disabled]=\"searchModel?.mode == 'View/ Edit/ Delete'\"></autocompletelist>\r\n                            <label class=\"control-label\"> R2M Group</label>\r\n                            <i class=\"bar\"></i>\r\n                        </div>\r\n                    </div>\r\n                </div>\r\n                <div class=\"col-xs-6 col-md-2\">\r\n                    <div class=\"form-group\">\r\n                        <div class=\"mask-text\">\r\n                            <autocompletelist [(AutodataSource)]=\"autoDataSource.assignR2MList\" [(selectedValue)]=\"searchModel.selectedAssignR2M\" (onValueChange)=\"onChangeAutoComplete($event,null,'assignR2MList')\" [istoggle]=\"'true'\" class=\"cust-widget\" [Disabled]=\"searchModel?.mode == 'View/ Edit/ Delete'\"></autocompletelist>\r\n                            <label class=\"control-label\">R2M </label>\r\n                            <i class=\"bar\"></i>\r\n                        </div>\r\n                    </div>\r\n                </div>\r\n                <div class=\"col-xs-6 col-md-2\">\r\n                    <div class=\"form-group\">\r\n                        <div class=\"mask-text\">\r\n                            <autocompletelist [(AutodataSource)]=\"autoDataSource.assignPlatformList\" [(selectedValue)]=\"searchModel.selectedAssignPlatform\" (onValueChange)=\"onChangeAutoComplete($event,null,'assignPlatform')\" [istoggle]=\"'true'\" class=\"cust-widget\" [Disabled]=\"searchModel?.mode == 'View/ Edit/ Delete'\"></autocompletelist>\r\n                            <label class=\"control-label\">Platform </label>\r\n                            <i class=\"bar\"></i>\r\n                        </div>\r\n                    </div>\r\n                </div>\r\n                <div class=\"col-xs-6 col-md-2\">\r\n                    <div class=\"form-group\">\r\n                        <div class=\"mask-text cust-text-focus\">\r\n                            <datepicker name=\"assignFromDate\" id=\"fromDatePicker\" [(datepickerValue)]=\"searchModel.assignFromDate\" (onClear)=\"onClearDate(null,'assignFromDate')\" (onChange)=\"onChangeDate($event,null,'assignFromDate')\" [(ngModel)]=\"searchModel.assignFromDateFormatted\" ngDefaultControl class=\" cust-widget\"></datepicker>\r\n                            <label class=\"control-label\">Availability From </label>\r\n                            <i class=\"bar\"></i>\r\n                        </div>\r\n                    </div>\r\n                </div>\r\n                <div class=\"col-xs-6 col-md-2\">\r\n                    <div class=\"form-group\">\r\n                        <div class=\"mask-text cust-text-focus\">\r\n                            <datepicker name=\"assignToDate\" id=\"toDatePicker\" [(datepickerValue)]=\"searchModel.assignToDate\" (onClear)=\"onClearDate(null,'assignToDate')\" (onChange)=\"onChangeDate($event,null,'assignToDate')\" [(ngModel)]=\"searchModel.assignToDateFormatted\" ngDefaultControl class=\" cust-widget\"></datepicker>\r\n                            <label class=\"control-label\">Availability To </label>\r\n                            <i class=\"bar\"></i>\r\n                        </div>\r\n                    </div>\r\n                </div>\r\n                <div class=\"col-xs-6 col-md-2\">\r\n                    <div class=\"inline-group\">\r\n                        <div class=\"form-group pull-left\">\r\n                            <button [disabled]=\"!searchModel.productId\" (click)=\"onClickApply()\" [primary]=\"true\" kendoButton class=\"k-button ns-btn align-mc\">Apply </button>\r\n                        </div>\r\n                    </div>\r\n                </div>\r\n            </div>\r\n        </ng-container>\r\n    </product-search>\r\n</div>\r\n<div class=\"split-widget\" [style.height.px]=\"splitHeight\" *ngIf=\"searchModel?.productId\">\r\n    <split direction=\"vertical\" [gutterSize]=\"spliterSepratorSize\" [disabled]=\"false\" (dragEnd)=\"onDrag($event)\">\r\n        <split-area [size]=\"panSize\" #spliAreaHeight>\r\n            <div class=\"kendo-panel kendo-panel-default\" [class.disable-uppanel]=\"togglePanel.showPanelUpdate\">\r\n                <div class=\"kendo-panel-heading\">\r\n                    <span class=\"mode-label\">\r\n                        <b> Availability Window - </b> <small> Mode : </small>  <span class=\"label label-info\">{{searchModel.mode}}</span>\r\n                    </span>\r\n                    <buttonpanel (onClickAdd)=\"onClickAdd()\" (onClickUpdate)=\"onClickUpdate()\" (onClickDelete)=\"onClickDelete()\" [PanelAccess]=\"buttonPanelAccess\"></buttonpanel>\r\n                </div>\r\n                <div class=\"kendo-panel-body\">\r\n                    <section class=\"top-result-ctrl\" #topResultCtrl>\r\n                        <div class=\"inline-control\">\r\n                            <div class=\"inline-group\">\r\n                                <div class=\"form-group\">\r\n                                    <button [disabled]=\"actualButtonPanelMatrix?.AllowEdit!= true || !(GridResult?.length)\" (click)=\"onClickSave()\" [primary]=\"true\" kendoButton class=\"k-button\">Save </button>\r\n                                </div>\r\n                            </div>\r\n                        </div>\r\n                    </section>\r\n                    <div class=\"clearfix\"></div>\r\n                    <div class=\"row\">\r\n                        <div class=\"col-xs-12\">\r\n                            <kendo-grid [data]=\"gridData\"\r\n                                        [reorderable]=\"true\"\r\n                                        [selectable]=\"config.selectable\"\r\n                                        [height]=\"config.height\"\r\n                                        [kendoGridSelectBy]=\"selectItem\"\r\n                                        class=\"grid-editable disable-grid-selection\"\r\n                                        [selectedKeys]=\"mySelection\"\r\n                                        [scrollable]=\"'virtual'\" [rowHeight]=\"30\" [skip]=\"skip\"\r\n                                        (pageChange)=\"pageChange($event)\" [pageSize]=\"pageSize\">\r\n                                <ng-template kendoGridToolbarTemplate>\r\n                                    <div [class.toolbarDisable]=\"(gridData && gridData.total==0) || !gridData\" class=\"tool-wrapper\">\r\n                                        <span (click)=\"onClickExcelExport()\" data-tooltip-right=\"Export To Excel\">\r\n                                            <span class=\"prs-excel k-button k-grid-excel\"></span>\r\n                                        </span>\r\n                                        <span class=\"grid-total-record\">(Total Records: {{gridData ? gridData.total : 0}})</span>\r\n                                    </div>\r\n                                </ng-template>\r\n                                <kendo-grid-column title=\"Error\" width=\"40\" class=\"td-visible text-center\" [headerClass]=\"'text-center'\">\r\n                                    <ng-template kendoGridCellTemplate let-dataItem>\r\n                                        <ng-container *ngIf=\"dataItem.error\">\r\n                                            <div class=\"grid-editable-popover\">\r\n                                                <span class=\"k-icon k-i-warning text-danger\" (mouseenter)=\"showError($event)\" (mouseleave)=\"showError($event)\"></span>\r\n                                                <div class=\"popover\" role=\"tooltip\">\r\n                                                    <div class=\"arrow\" style=\"top: 50%;\"></div>\r\n                                                    <div class=\"popover-content\">\r\n                                                        <ul class=\"text-danger\">\r\n                                                            <li *ngFor=\"let error of dataItem.errorList\">{{error}}</li>\r\n                                                        </ul>\r\n                                                    </div>\r\n                                                </div>\r\n                                            </div>\r\n                                        </ng-container>\r\n                                    </ng-template>\r\n                                </kendo-grid-column>\r\n                                <kendo-grid-checkbox-column title=\"Sel\" [width]=\"50\" [headerClass]=\"'text-center'\" class=\"text-center\"></kendo-grid-checkbox-column>\r\n                                <kendo-grid-column [field]=\"'familyTitle'\" [class]=\"'text-left'\" [title]=\"'Family Title'\" [width]=\"150\" [headerClass]=\"'text-center'\"></kendo-grid-column>\r\n                                <kendo-grid-column [field]=\"'productTitle'\" [class]=\"'text-left'\" [title]=\"'Product Title'\" [width]=\"230\" [headerClass]=\"'text-center'\"></kendo-grid-column>\r\n                                <kendo-grid-column [field]=\"'issueTitle'\" [class]=\"'text-left'\" [title]=\"'Issue Title'\" [width]=\"150\" [headerClass]=\"'text-center'\"></kendo-grid-column>\r\n                                <kendo-grid-column [field]=\"'mpmNumber'\" [class]=\"'text-left'\" [title]=\"'MPM Number'\" [width]=\"100\" [headerClass]=\"'text-center'\"></kendo-grid-column>\r\n                                <kendo-grid-column [title]=\"'Platform'\" [width]=\"130\" [headerClass]=\"'text-center'\">\r\n                                    <ng-template kendoGridCellTemplate let-dataItem>\r\n                                        <autocompletelist attr.name=\"platform{{dataItem.myIndex}}\" [(AutodataSource)]=\"autoDataSource.assignPlatformList\" (onValueChange)=\"onChangeAutoComplete($event,dataItem,'platform')\" [(selectedValue)]=\"dataItem.selectedPlatform\" [istoggle]=\"'true'\" class=\"cust-widget\"></autocompletelist>\r\n                                        <i class=\"bar\"></i>\r\n                                    </ng-template>\r\n                                </kendo-grid-column>\r\n                                <kendo-grid-column [title]=\"'Availability From'\" [width]=\"110\" [headerClass]=\"'text-center'\">\r\n                                    <ng-template kendoGridCellTemplate let-dataItem>\r\n                                        <datepicker attr.name=\"fromDate{{dataItem.myIndex}}\" id=\"fromDate{{dataItem.myIndex}}\" [(datepickerValue)]=\"dataItem.fromDate\" (onClear)=\"onClearDate(dataItem,'fromDate')\" (onChange)=\"onChangeDate($event,dataItem,'fromDate')\" [(ngModel)]=\"dataItem.fromDateFormatted\" ngDefaultControl class=\"cust-widget\"></datepicker>\r\n                                        <i class=\"bar\"></i>\r\n                                    </ng-template>\r\n                                </kendo-grid-column>\r\n                                <kendo-grid-column [title]=\"'Availability To'\" [width]=\"110\" [headerClass]=\"'text-center'\">\r\n                                    <ng-template kendoGridCellTemplate let-dataItem>\r\n                                        <datepicker attr.name=\"toDate{{dataItem.myIndex}}\" id=\"toDate{{dataItem.myIndex}}\" [(datepickerValue)]=\"dataItem.toDate\" (onClear)=\"onClearDate(dataItem,'toDate')\" (onChange)=\"onChangeDate($event,dataItem,'toDate')\" [(ngModel)]=\"dataItem.toDateFormatted\" ngDefaultControl class=\"cust-widget\"></datepicker>\r\n                                        <i class=\"bar\"></i>\r\n                                    </ng-template>\r\n                                </kendo-grid-column>\r\n                                <kendo-grid-column [title]=\"'R2M Group'\" [width]=\"190\" [headerClass]=\"'text-center'\">\r\n                                    <ng-template kendoGridCellTemplate let-dataItem>\r\n                                        <autocompletelist attr.name=\"r2mGroup{{dataItem.myIndex}}\" [(AutodataSource)]=\"dataItem.assignR2MGroupList\" (onValueChange)=\"onChangeAutoComplete($event,dataItem,'r2mGroupList')\" [(selectedValue)]=\"dataItem.selectedR2MGroup\" [istoggle]=\"'true'\" class=\"cust-widget\"></autocompletelist>\r\n                                        <i class=\"bar\"></i>\r\n                                    </ng-template>\r\n                                </kendo-grid-column>\r\n                                <kendo-grid-column [title]=\"'R2M Code'\" [width]=\"120\" [headerClass]=\"'text-center'\">\r\n                                    <ng-template kendoGridCellTemplate let-dataItem>\r\n                                        <autocompletelist attr.name=\"r2mList{{dataItem.myIndex}}\" [(AutodataSource)]=\"dataItem.r2MList\" (onValueChange)=\"onChangeAutoComplete($event,dataItem,'r2mList')\" [(selectedValue)]=\"dataItem.selectedR2M\" [istoggle]=\"'true'\" class=\"cust-widget\"></autocompletelist>\r\n                                        <i class=\"bar\"></i>\r\n                                    </ng-template>\r\n                                </kendo-grid-column>\r\n                            </kendo-grid>\r\n                        </div>\r\n                    </div>\r\n                </div>\r\n            </div>\r\n        </split-area>\r\n    </split>\r\n</div>\r\n<kendo-excelexport [data]=\"excelData\" fileName=\"AvailabilityDatesList.xlsx\" #excelexport>\r\n    <kendo-excelexport-column *ngFor=\"let column of ExcelExportModel\" [field]=\"column.field\" [title]=\"column.title\" [width]=\"230\">\r\n    </kendo-excelexport-column>\r\n</kendo-excelexport>\r\n<loader *ngIf=\"isLoading\"></loader>";

/***/ }),

/***/ 2531:
/***/ (function(module, exports, __webpack_require__) {


        var result = __webpack_require__(2332);

        if (typeof result === "string") {
            module.exports = result;
        } else {
            module.exports = result.toString();
        }
    

/***/ })

});
//# sourceMappingURL=42-chunk.js.map