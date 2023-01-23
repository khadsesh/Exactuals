import { Component, ViewContainerRef, DoCheck, NgZone } from '@angular/core';
import { Router } from '@angular/router';
import { BaseComponent, ItemData } from '../../common/base.component';
import { ParisDBService, AuthenticationService, AutocompleteService } from '../../../../providers/providers.component';
import { DialogService } from '@progress/kendo-angular-dialog';
import { ToastsManager, ToastOptions } from 'ng2-toastr/ng2-toastr';
import { GlobalSettings } from '../../../config/global-settings';
import { UserMessages, ToasterType } from '../../common/constants';
import { forkJoin } from 'rxjs/observable/forkJoin';

@Component({
    selector: 'conversion-sourceupdate',
    templateUrl: './setupstmtconversionsourceupdate.component.html',
    host: { '(window:resize)': 'onWindowResize($event)' }
})

export class SetupStmtConversionSourceUpdateComponent extends BaseComponent {
    private conversionPeriodEnding: string;
    private parisConversionDate: string;
    private productTypeData: Array<ItemData>;

    constructor(public _router: Router, public aservice: AuthenticationService, public _message: DialogService, public toastr: ToastsManager, public vcr: ViewContainerRef, public toastrOptions: ToastOptions, private globalSettings: GlobalSettings, public service: ParisDBService, public zone: NgZone, private autoservice: AutocompleteService) {
        super(_router, aservice, _message, toastr, vcr, toastrOptions, service);
        this.isLoading = true;
        this.entity = new Entity();
        this.searchModel = [];
    }

    ngOnInit() {
        this.setEntity();
        this.setWindowAccessId(this.globalSettings);
        this.SetSpliterHeight(window.innerHeight);
        forkJoin([this.service.SearchData({ statementId: this.entity.statementId, itemCode: this.entity.itemCode }, this.controllerName),
        this.autoservice.GetListItemData({ itemValue: this.entity.statementId, SortOrder: '1' }, "GetStmtConversionProductList"),
        this.service.GetData({ "contractId": this.entity.statementId, "cGFlag": 'S' }, "SharedServices", "GetCotractGroupHeader")
        ]).subscribe(results => {
            this.bindGrid(results[0]);
            this.bindProductData(results[1]);
            this.conversionPeriodEnding = results[2].json().entity.conversionPeriodEnding;
            this.parisConversionDate = results[2].json().entity.parisConversionDate;
            this.isLoading = false;
        }, errData => { this.isLoading = false });
    }

    private bindProductData(result) {
        this.productTypeData = result.json();
        let conversionLocalStorage = JSON.parse(localStorage.getItem("setupStmtConversionMetaData")) ? JSON.parse(localStorage.getItem("setupStmtConversionMetaData")) : null;
        this.searchModel.productId = conversionLocalStorage.productId;
        this.searchModel.selectedProductData = this.getItemData(this.productTypeData, conversionLocalStorage.productId, null);
    }

    private onProductChange(value) {
        this.searchModel.productId = value ? value : null;
        this.searchModel.selectedProductData = this.getItemData(this.productTypeData, value, null);
        localStorage.setItem("setupStmtConversionProductMetaData", JSON.stringify({ "productId": this.searchModel.productId }));
        this.globalSettings.currentScreen.routelink = "/participation/setup-stmt-conversion";
        this.navigateToParentChildPage(this.globalSettings, this.zone);
    }

    private setEntity() {
        let selectedStmtNode = localStorage.getItem("selectedSetupStmtNode") ? JSON.parse(localStorage.getItem("selectedSetupStmtNode")) : null;
        let searchModelContract = JSON.parse(localStorage.getItem("selectedContractGroup"));
        let conversionLocalStorage = JSON.parse(localStorage.getItem("setupStmtConversionMetaData"));
        this.entity.statementId = selectedStmtNode.rootId;
        this.entity.itemCode = conversionLocalStorage.itemCode;
        this.entity.rowNumber = conversionLocalStorage.rowNumber;
    }

    ngDoCheck() {
        this.config.height = this.setGridViewHeight(50);
    }

    private getNaturalSourceHeight(e) {
        this.naturalSrce = e;
    }

    private closeChild() {
        this.close();
        if (this.selectedRow)
            this.onSelectGridRow(this.selectedRow);
    }

    public postonSelectGridRow(e) {
        this.mode = 'View';
        this.entity.conversionSourceCodeNew = this.entity.conversionSourceCodeOld;
        this.setEntity();
    }

    public postonDoubleClickGridRow(e) {
        this.mode = 'View';
        this.entity.conversionSourceCodeNew = this.entity.conversionSourceCodeOld;
        this.setEntity();
    }

    private onClickAdd() {
        this.entity.conversionSourceCodeNew = null;
        this.onClickAddRecord();
    }

    private onClickBack() {
        localStorage.setItem("setupStmtConversionProductMetaData", JSON.stringify({ "productId": this.searchModel.productId }));
        this.globalSettings.currentScreen.routelink = "/participation/setup-stmt-conversion";
        this.navigateToParentChildPage(this.globalSettings, this.zone);
    }

    private onClickSave() {
        this.onClickSaveRecord(this.entity);
    }

    public postInsertUpdateGrid() {
        this.getGridData({ statementId: this.entity.statementId, itemCode: this.entity.itemCode });
    }

    public postonDeleteGridRow() {
        this.getGridData({ statementId: this.entity.statementId, itemCode: this.entity.itemCode });
    }

    public postLoadGridData() {
        this.setTogglePanel(true, false, false);
        this.ChangePanSizeToMax();
        this.selectedRow = null;
    }

    GridModel = [{ field: 'itemCode', title: 'Item Code', width: 100, filterable: true },
    { field: 'conversionSourceCodeOld', title: 'Source Description', width: 100, filterable: true }]
}

class Entity {
    statementId: number;
    itemCode: string;
    conversionSourceCodeNew: string;
    conversionSourceCodeOld: string;
    rowNumber: number;
}
