webpackJsonp([4],{

/***/ 1708:
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
Object.defineProperty(__webpack_exports__, "__esModule", { value: true });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "ResidualsModule", function() { return ResidualsModule; });
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_0__angular_component__ = __webpack_require__(49);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_1__kendo_component__ = __webpack_require__(66);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_2__common_pariscommon_Module__ = __webpack_require__(422);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_3__directives_parisdirective_module__ = __webpack_require__(423);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_4__flyoffsearch_flyoffsearch_module__ = __webpack_require__(820);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_5__common_loader_module__ = __webpack_require__(253);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_6__residuals_component__ = __webpack_require__(2043);
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};







var ResidualsModule = (function () {
    function ResidualsModule() {
    }
    return ResidualsModule;
}());
ResidualsModule = __decorate([
    __webpack_require__.i(__WEBPACK_IMPORTED_MODULE_0__angular_component__["a" /* NgModule */])({
        declarations: [__WEBPACK_IMPORTED_MODULE_6__residuals_component__["a" /* ResidualsComponent */]],
        imports: [
            __WEBPACK_IMPORTED_MODULE_0__angular_component__["b" /* FormsModule */], __WEBPACK_IMPORTED_MODULE_0__angular_component__["c" /* CommonModule */], __WEBPACK_IMPORTED_MODULE_0__angular_component__["d" /* AngularSplitModule */], __WEBPACK_IMPORTED_MODULE_0__angular_component__["e" /* AngularDraggableModule */],
            __WEBPACK_IMPORTED_MODULE_1__kendo_component__["a" /* InputsModule */], __WEBPACK_IMPORTED_MODULE_1__kendo_component__["b" /* ButtonsModule */], __WEBPACK_IMPORTED_MODULE_1__kendo_component__["d" /* DatePickerModule */], __WEBPACK_IMPORTED_MODULE_1__kendo_component__["c" /* DialogModule */], __WEBPACK_IMPORTED_MODULE_1__kendo_component__["e" /* ExcelModule */], __WEBPACK_IMPORTED_MODULE_1__kendo_component__["f" /* GridModule */], __WEBPACK_IMPORTED_MODULE_1__kendo_component__["g" /* AutoCompleteModule */], __WEBPACK_IMPORTED_MODULE_1__kendo_component__["h" /* PDFExportModule */],
            __WEBPACK_IMPORTED_MODULE_2__common_pariscommon_Module__["a" /* ParisCommonModule */], __WEBPACK_IMPORTED_MODULE_3__directives_parisdirective_module__["a" /* ParisDirectiveModule */], __WEBPACK_IMPORTED_MODULE_4__flyoffsearch_flyoffsearch_module__["a" /* FlyoffSearchModule */], __WEBPACK_IMPORTED_MODULE_5__common_loader_module__["a" /* LoaderModule */], __WEBPACK_IMPORTED_MODULE_1__kendo_component__["i" /* ContextMenuModule */],
            __WEBPACK_IMPORTED_MODULE_0__angular_component__["f" /* RouterModule */].forChild([{ path: '', component: __WEBPACK_IMPORTED_MODULE_6__residuals_component__["a" /* ResidualsComponent */] },
                { path: 'setup', loadChildren: function () { return new Promise(function (resolve, reject) { __webpack_require__.e/* require.ensure */(10).then((function (require) { resolve(__webpack_require__(2096)['SetupResModule']); }).bind(null, __webpack_require__)).catch(function () { reject({ loadChunkError: true }); }); }); } },
                { path: 'availability', loadChildren: function () { return new Promise(function (resolve, reject) { __webpack_require__.e/* require.ensure */(13).then((function (require) { resolve(__webpack_require__(2005)['AvailabilityResModule']); }).bind(null, __webpack_require__)).catch(function () { reject({ loadChunkError: true }); }); }); } },
                { path: 'queue', loadChildren: function () { return new Promise(function (resolve, reject) { __webpack_require__.e/* require.ensure */(12).then((function (require) { resolve(__webpack_require__(2038)['QueueResModule']); }).bind(null, __webpack_require__)).catch(function () { reject({ loadChunkError: true }); }); }); } },
                { path: 'process', loadChildren: function () { return new Promise(function (resolve, reject) { __webpack_require__.e/* require.ensure */(9).then((function (require) { resolve(__webpack_require__(2020)['ProcessResModule']); }).bind(null, __webpack_require__)).catch(function () { reject({ loadChunkError: true }); }); }); } },
                { path: 'revenue-matrix', loadChildren: function () { return new Promise(function (resolve, reject) { __webpack_require__.e/* require.ensure */(22).then((function (require) { resolve(__webpack_require__(2046)['RevenueMatrixResModule']); }).bind(null, __webpack_require__)).catch(function () { reject({ loadChunkError: true }); }); }); } },
                { path: 'rules', loadChildren: function () { return new Promise(function (resolve, reject) { __webpack_require__.e/* require.ensure */(8).then((function (require) { resolve(__webpack_require__(2070)['RulesResModule']); }).bind(null, __webpack_require__)).catch(function () { reject({ loadChunkError: true }); }); }); } }])
        ],
        exports: [__WEBPACK_IMPORTED_MODULE_6__residuals_component__["a" /* ResidualsComponent */]]
    })
], ResidualsModule);



/***/ }),

/***/ 2043:
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "a", function() { return ResidualsComponent; });
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_0__angular_component__ = __webpack_require__(49);
/* harmony import */ var __WEBPACK_IMPORTED_MODULE_1__config_global_settings__ = __webpack_require__(25);
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};


var ResidualsComponent = (function () {
    function ResidualsComponent(globalSettings, renderer) {
        this.globalSettings = globalSettings;
        this.renderer = renderer;
        this.isLoading = true;
        this.globalSettings.showMenu = true;
        this.renderer.removeClass(document.body, "app-full-view");
    }
    ResidualsComponent.prototype.ngOnInit = function () {
    };
    return ResidualsComponent;
}());
ResidualsComponent = __decorate([
    __webpack_require__.i(__WEBPACK_IMPORTED_MODULE_0__angular_component__["k" /* Component */])({
        selector: 'residuals',
        template: __webpack_require__(2383),
    }),
    __metadata("design:paramtypes", [typeof (_a = typeof __WEBPACK_IMPORTED_MODULE_1__config_global_settings__["a" /* GlobalSettings */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_1__config_global_settings__["a" /* GlobalSettings */]) === "function" && _a || Object, typeof (_b = typeof __WEBPACK_IMPORTED_MODULE_0__angular_component__["s" /* Renderer2 */] !== "undefined" && __WEBPACK_IMPORTED_MODULE_0__angular_component__["s" /* Renderer2 */]) === "function" && _b || Object])
], ResidualsComponent);

var _a, _b;


/***/ }),

/***/ 2383:
/***/ (function(module, exports) {

module.exports = "";

/***/ })

});
//# sourceMappingURL=4-chunk.9e10cfe09b9808d185d5.js.map