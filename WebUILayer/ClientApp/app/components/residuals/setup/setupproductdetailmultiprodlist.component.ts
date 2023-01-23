import { Component, ViewContainerRef, NgZone, Router } from '../../angular.component';
import { BaseComponent } from '../../common/base.component';
import { ParisDBService, AuthenticationService, GlobalProdSearch } from '../../../../providers/providers.component';
import { GlobalSettings } from '../../../config/global-settings';
import { ToastsManager, ToastOptions } from 'ng2-toastr/ng2-toastr';
import { DialogService } from "../../kendo.component";
import { ApiActionName, UserMessages, ToasterType } from '../../common/constants';
import { Subscription } from "rxjs/Subscription";
import { forkJoin } from 'rxjs/observable/forkJoin';

@Component({
    selector: 'ssetup-product-detail-multi-prod-list',
    templateUrl: './setupproductdetailmultiprodlist.component.html',
    host: { '(window:resize)': 'onWindowResize($event)' }
})

export class SetupProductDetailMultiProdListComponent extends BaseComponent {
    public tempFlyoffRow: any;
    public flyOffMode: string = '';
    public isOpenedSearch: boolean = false;
    private subscriptions: Subscription[] = [];
    public selectedMenuValue: any;

    constructor(public _router: Router, public aservice: AuthenticationService, public _message: DialogService, public toastr: ToastsManager, public vcr: ViewContainerRef, public toastrOptions: ToastOptions, private globalSettings: GlobalSettings, public service: ParisDBService, public zone: NgZone, private globalProdSearch: GlobalProdSearch) {
        super(_router, aservice, _message, toastr, vcr, toastrOptions, service);
        this.isLoading = true;
        this.entity = new Entity();
        this.searchModel = {};
        this.selectedMenuValue = { itemData: "Multiple Product List", itemValue: '/residuals/setup/product-detail-multi-prod-list' }; 
    }

    ngOnInit() {
        this.setWindowAccessId(this.globalSettings);
        this.SetSpliterHeight(window.innerHeight);
        this.windowCurrentHeight = window.innerHeight;
        this.getMultipleProdList();
    }

    ngOnDestroy() {
        this.globalProdSearch.singleClickRowSelected.observers = [];
        this.globalProdSearch.doubleClickRowSelected.observers = [];
    }

    ngDoCheck() {
        this.SetSpliterHeight(window.innerHeight);
        this.config.height = this.setGridViewHeight(50);
    }

    private getMultipleProdList() {
        if (localStorage.getItem("selectedProduct")) {
            this.searchModel.parentProductId = JSON.parse(localStorage.getItem("selectedProduct")).productId;
            this.searchModel.madeForDescription = JSON.parse(localStorage.getItem("selectedProduct")).madeForDescription;
            this.searchModel.principalPhotography = JSON.parse(localStorage.getItem("selectedProduct")).principalPhotography;
            forkJoin([this.service.SearchData({ parentProductId: this.searchModel.parentProductId }, this.controllerName),
            this.service.GetData({ productId: this.searchModel.parentProductId }, "SharedServices", "GetProductLowestLevelDetail")
            ]).subscribe(results => {
                this.bindGrid(results[0]);
                this.searchModel.lowestLevelIndicator = results[1].json().entity.lowestLevelIndicator;
                this.isLoading = false;
            }, errData => { this.isLoading = false });
        }
        else {
            this.isOpenedSearch = true;
            this.isLoading = false;
        }
    }

    public postonSelectGridRow(e) {
        this.entity.multipleProductId = e.dataItem.multipleProductId;
        this.getGridSelectedRecord({ multipleProductId: this.entity.multipleProductId });
    }

    public postSelectedRecord() {
        this.entity.allocationPercentageFormatted = this.entity.allocationPercentageFormatted * 100;
    }

    public postonDoubleClickGridRow(e) {
        this.postonSelectGridRow(e);
    }

    public onClickAdd() {
        this.entity = new Entity();
        this.onClickAddRecord();
    }

    public onClickUpdate() {
        if (!this.selectedRow) {
            this.showMessage("No data to Edit");
            return false;
        }
        this.onClickUpdateRecord();
    }

    public onClickDelete() {
        if (!this.selectedRow) {
            this.showMessage("No data to Edit");
            return false;
        }
        this.mode = UserMessages.PageModeDelete;
        this.entity.parentProductId = this.searchModel.parentProductId;
        this.onClickDeleteRecord();
    }

    public postonDeleteGridRow() {
        this.getGridData({ parentProductId: this.searchModel.parentProductId });
    }

    public openFlyoffSearch(mode) {
        this.flyOffMode = mode;
        this.subscriptions = [];
        this.subscriptions.push(this.globalProdSearch.singleClickRowSelected.subscribe(row => {
            this.tempFlyoffRow = { dataItem: row };
            this.onFlyOffOk();
        }));
        this.subscriptions.push(this.globalProdSearch.doubleClickRowSelected.subscribe(row => {
            this.ondblClickflyoff(row);
        }));
        this.subscriptions.push(this.globalProdSearch.closeSearch.subscribe(row => {
            this.subscriptions.forEach(subscription => subscription.unsubscribe());
        }));
        this.globalProdSearch.openGlobalProdSearch(true);
    }

    public postClearFlyOffSearch(source) {
        this.entity.productId = this.entity.productTitle = null;
    }

    public onClickflyoff(e) {
        this.tempFlyoffRow = e;
    }

    public ondblClickflyoff(e) {
        this.entity.productId = e.dataItem.productId;
        this.entity.productTitle = e.dataItem.mpmNumber + ' - ' + e.dataItem.productTitle;     
        this.updateProductLocalStorage(e);
        this.closeSearch();
    }

    public closeSearch() {
        this.flyOffMode = '';
        this.tempFlyoffRow = null;
        this.globalProdSearch.openGlobalProdSearch(false);
        this.subscriptions.forEach(subscription => subscription.unsubscribe());
        setTimeout(() => { this.setFocusAfterValidation('product', 'HTML') });
    }

    public onFlyOffOk() {
        if (!this.tempFlyoffRow) {
            this.showMessage(UserMessages.okselectRecord);
            return;
        }
        this.ondblClickflyoff(this.tempFlyoffRow);
    }

    private validateSave() {
        if (this.entity.allocationPercentageFormatted <= 0 || this.entity.allocationPercentageFormatted > 100) {
            this.showMessage('Allocation Percentage is invalid').subscribe(result => { this.setFocusAfterValidation("allocationPercentage"); });
            return false;
        }
        return true;
    }

    public onClickSave() {
        if (this.validateSave()) {
            this.isLoading = true;
            this.entity.parentProductId = this.searchModel.parentProductId;
            this.service.InsertUpdateData(this.entity, this.controllerName).subscribe(result => {
                this.message = result.json();
                if (this.message.status) {
                    this.showToastrMessage(this.message.lastUserMessage, '', ToasterType.Success);
                    if (this.mode == UserMessages.PageModeEdit) {
                        this.highlightedRows = [];
                        if (this.selectedRow.dataItem)
                            this.highlightedRows.push(this.selectedRow.dataItem.myIndex);
                    }
                    this.getGridData({ parentProductId: this.entity.parentProductId });
                }
                else {
                    this.showMessage(this.message.lastUserMessage, UserMessages.showMessageTitle, this.message.userMessages);
                    this.isLoading = false;
                }
                let userInfo = "";
                if (this.mode.toUpperCase() == "ADD") {
                    this.message.outParam.forEach((d) => {
                        if (d.totalAllocation != null) {
                            d.totalAllocation = this.entity.allocationPercentageFormatted + d.totalAllocation;
                            if (d.totalAllocation < 100)
                                userInfo = userInfo + "<li>" + "Total Allocation Percentage is less than 100% for " + d.productTitle + "</li>";
                            else if (d.totalAllocation > 100)
                                userInfo = userInfo + "<li>" + "Allocation Percentage for " + d.productTitle + " is higher than 100%" + "</li>";
                        }
                    });
                }
                else if (this.mode.toUpperCase() == "EDIT") {
                    this.message.outParam.forEach((d) => {
                        if (d.reportProductId != this.entity.parentProductId)
                            d.totalAllocation = this.entity.allocationPercentageFormatted + d.totalAllocation;
                        if (d.totalAllocation < 100)
                            userInfo = userInfo + "<li>" + "Total Allocation Percentage is less than 100% for " + d.productTitle + "</li>";
                        else if (d.totalAllocation > 100)
                            userInfo = userInfo + "<li>" + "Allocation Percentage for " + d.productTitle + " is higher than 100%" + "</li>";
                    });
                }
                if (userInfo != "")
                    this.showMessage("<ul>" + userInfo + "</ul>", UserMessages.showMessageTitle);
            }, errData => { this.isLoading = false; });
        }
    }

    public closeChild() {
        this.close();
        if (this.selectedRow)
            this.onSelectGridRow(this.selectedRow);
    }

    public onProductFlyoffSelect(e) {
        this.getMultipleProdList();
        this.isOpenedSearch = false;
    }

    GridModel = [{ field: 'status', title: 'Status', width: 250, filterable: true },
    { field: 'mpmNumber', title: 'MPM Number', width: 250, filterable: true },
    { field: 'productTitle', title: 'Product Title', width: 250, filterable: true },
    { field: 'allocationPercentage', title: 'Allocation Percentage', width: 150, filterable: true }];
}

class Entity { }