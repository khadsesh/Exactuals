import { Component, ViewContainerRef, Router, NgZone } from '../../angular.component';
import { BaseComponent, } from '../../common/base.component';
import { ParisDBService, AuthenticationService } from '../../../../providers/providers.component';
import { GlobalSettings } from '../../../config/global-settings';
import { ToastsManager, ToastOptions } from 'ng2-toastr/ng2-toastr';
import { DialogService } from "../../kendo.component";
import { forkJoin } from 'rxjs/observable/forkJoin';
import { UserMessages } from '../../common/constants';

@Component({
    selector: 'setup-talentlookup-productlist',
    templateUrl: './talentlookupproductlist.component.html',
    host: { '(window:resize)': 'onWindowResize($event)' }
})
export class SetupTalentLookupProductListComponent extends BaseComponent {
    public mySelection: Object[] = [];
    public isOpenedSearch: boolean = false;
    public selectedMenuValue: any;

    constructor(public _router: Router, public aservice: AuthenticationService, public _message: DialogService, public toastr: ToastsManager, public vcr: ViewContainerRef, public toastrOptions: ToastOptions, private globalSettings: GlobalSettings, public service: ParisDBService, public zone: NgZone) {
        super(_router, aservice, _message, toastr, vcr, toastrOptions, service);
        this.selectedMenuValue = { itemData: "Product List", itemValue: "/residuals/setup/talentlookup-product-list" };
        this.searchModel = {};
        this.isOpenedSearch = false;
    }

    ngOnInit() {
        this.setWindowAccessId(this.globalSettings);
        this.windowCurrentHeight = window.innerHeight;
        this.config.selectable.mode = "multiple";
        this.searchModel = localStorage.getItem("selectedStakeholder") ? JSON.parse(localStorage.getItem("selectedStakeholder")) : null;
        if (this.searchModel)
            this.getGridData(this.searchModel);
        else {
            this.isOpenedSearch = true;
            this.isLoading = false;
        }
    }

    ngDoCheck() {
        this.SetSpliterHeight(window.innerHeight);
        this.windowCurrentHeight = window.innerHeight;
        this.config.height = this.setGridViewHeight(50);
    }

    public onStakeholderFlyoffSelect(e) {
        this.searchModel = localStorage.getItem("selectedStakeholder") ? JSON.parse(localStorage.getItem("selectedStakeholder")) : null;
        this.getGridData(this.searchModel);
    }

    public onClickPayeeUpdate() {
        if (!this.mySelection || this.mySelection.length == 0)
            this.showMessage("Please select a row in the grid");
        else {
            this.searchModel.productString = "";
            this.mySelection.forEach((value, index) => {
                let detail = value as Entity;
                this.searchModel.productString = this.searchModel.productString + "~" + detail.productId;
            });
            this.searchModel.productString += "~";
            this.searchModel.massUpdateIndicator = (this.mySelection.length > 1) ? 1 : 0;
            localStorage.setItem("selectedStakeholder", JSON.stringify({
                "stakeholderId": this.searchModel.stakeholderId, "stakeholderName": this.searchModel.stakeholderName, "stakeholderRoleId": this.searchModel.stakeholderRoleId,
                "productString": this.searchModel.productString, "massUpdateIndicator": this.searchModel.massUpdateIndicator, "stakeholderSSN": this.searchModel.stakeholderSSN
            }));
            this.globalSettings.currentScreen.routelink = "/residuals/setup/talentlookup-product-list-payee-update";
            this.navigateToParentChildPage(this.globalSettings, this.zone);
        }
    }

    public onMultiselect(selectedItems) {
        this.mySelection = selectedItems;
        if (this.mySelection.length > 0) {
            let productId: any = (this.mySelection[0] as Entity).productId;
            if (!localStorage.getItem("selectedProduct") || JSON.parse(localStorage.getItem("selectedProduct")).productId != productId ){
                this.isLoading = true;
                forkJoin([this.service.SearchDataForDetail({ productId: productId, calledFrom: "ResCommonProductSearch" }, "ProductSearch"),
                this.service.SearchDataForDetail({ productId: productId, actionType: "ProductType" }, "SetupTalent")]).subscribe(results => {
                    if (results[0].json().message.status) {
                        let productModel: any = {}
                        productModel.productId = results[0].json().entity.productId;
                        productModel.productTitle = results[0].json().entity.productTitle;
                        productModel.mpmNumber = results[0].json().entity.mpmNumber;
                        productModel.type = results[0].json().entity.type;
                        productModel.productType = results[0].json().entity.productType;
                        productModel.tvIndicator = results[0].json().entity.tvIndicator;
                        productModel.madeForDescription = results[0].json().entity.madeForDescription;
                        productModel.principalPhotography = results[0].json().entity.formatedPhotoBeginDate;
                        productModel.seriesTitle = results[0].json().entity.seriesTitle;
                        productModel.seasonTitle = results[0].json().entity.seasonTitle;
                        productModel.episodeTitle = results[0].json().entity.episodeTitle;
                        localStorage.setItem("selectedProduct", JSON.stringify({
                            "productId": productModel.productId, "productTitle": productModel.productTitle, "mpmNumber": productModel.mpmNumber, "type": productModel.type,
                            "productType": productModel.productType, "seriesTitle": productModel.seriesTitle, "seasonTitle": productModel.seasonTitle, "productSearchType": (results[1].json().entity.setupTalentProductTypeEntity.productType == "SERIES" || results[1].json().entity.setupTalentProductTypeEntity.productType == "SEASON" || results[1].json().entity.setupTalentProductTypeEntity.productType == "EPISODE") ? 1 : 2,
                            "tvIndicator": productModel.tvIndicator, "principalPhotography": productModel.principalPhotography, "madeForDescription": productModel.madeForDescription, "episodeTitle": productModel.episodeTitle
                        }));
                    }
                    else                        
                        this.showMessage(results[0].json().message.lastUserMessage, UserMessages.showMessageTitle, results[0].json().message.userMessages);
                    this.isLoading = false;
                }, error => { this.isLoading = false; });
            }
        }
    }

    GridModel = [{ field: 'productTitle', title: 'Series', width: 200, filterable: true },
    { field: 'relation', title: 'Season', width: 100, filterable: true },
    { field: 'productTypecode', title: 'MPM Number', width: 100, filterable: true },
    { field: 'payeeType', title: 'Product / Episode', width: 100, filterable: true },
    { field: 'picNbr', title: 'Relation', width: 100, filterable: true },
    { field: 'rssProdNo', title: 'Product Type', width: 100, filterable: true },
    { field: 'rssTitleId', title: 'Payee Type', width: 100, filterable: true }];
}

class Entity {
    productId: number;
}