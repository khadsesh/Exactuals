import { Component, ViewContainerRef, Router, ViewChild } from '../../angular.component';
import { BaseComponent, } from '../../common/base.component';
import { ParisDBService, AuthenticationService, AutocompleteService } from '../../../../providers/providers.component';
import { GlobalSettings } from '../../../config/global-settings';
import { ToastsManager, ToastOptions } from 'ng2-toastr/ng2-toastr';
import { DialogService } from "../../kendo.component";
import { ItemHierResCommonComponent } from "./itemhierarchy/setupproductdetailitemhierarchy.component";

@Component({
    selector: 'productdetail-itemhier',
    templateUrl: './productdetailitemhier.component.html',
    host: { '(window:resize)': 'onWindowResize($event)' }
})
export class ProductDetailItemHierResComponent extends BaseComponent {
    @ViewChild(ItemHierResCommonComponent) itemHierResCommonComponent;
    public selectedProduct: any;
    private isSearchRequired: boolean = true;
    private isOpenedSearch: boolean = false;
    public selectedMenuValue: any;
    constructor(public _router: Router, public aservice: AuthenticationService, public _message: DialogService, public toastr: ToastsManager, public vcr: ViewContainerRef, public toastrOptions: ToastOptions, private globalSettings: GlobalSettings, public service: ParisDBService, private autoservice: AutocompleteService) {
        super(_router, aservice, _message, toastr, vcr, toastrOptions, service);
        this.isLoading = true;
        this.selectedMenuValue = { itemData: "Item Hierarchy", itemValue: '/residuals/setup/product-detail-itemhier' }; 
    }

    ngOnInit() {
        this.setEntity();
    }

    private setEntity() {
        if (localStorage.getItem("selectedProduct")) {
            this.isOpenedSearch = false
            this.searchModel = JSON.parse(localStorage.getItem("selectedProduct"));
            this.service.GetData({ productId: this.searchModel.productId }, "SharedServices", "GetProductLowestLevelDetail").subscribe(result => {
                this.searchModel.lowestLevelIndicator = result.json().entity.lowestLevelIndicator;
            }, error => { });
        }
        else
            this.isOpenedSearch = true;
        this.isLoading = false;
    }

    public onProductFlyoffSelect(e) {
        this.setEntity();
        this.itemHierResCommonComponent.productId = this.searchModel.productId;
        this.itemHierResCommonComponent.refreshTree();
    }
}