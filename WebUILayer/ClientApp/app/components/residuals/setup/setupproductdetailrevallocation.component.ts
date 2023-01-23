import { Component, ViewContainerRef, Router } from '../../angular.component';
import { DialogService } from "../../kendo.component";
import { BaseComponent } from '../../common/base.component';
import { ParisDBService, AuthenticationService } from '../../../../providers/providers.component';
import { GlobalSettings } from '../../../config/global-settings';
import { ToastsManager, ToastOptions } from 'ng2-toastr/ng2-toastr';
import { forkJoin } from "rxjs/observable/forkJoin";

@Component({
    selector: 'setup-product-detail-rev-allocation',
    templateUrl: './setupproductdetailrevallocation.component.html',
    host: { '(window:resize)': 'onWindowResize($event)' }
})

export class SetupProductDetailRevAllocationComponent extends BaseComponent {
    public mySelection: Object[] = [];
    public selectedMenuValue: any;

    constructor(public _router: Router, public aservice: AuthenticationService, public _message: DialogService, public toastr: ToastsManager, public vcr: ViewContainerRef, public toastrOptions: ToastOptions, private globalSettings: GlobalSettings, public service: ParisDBService) {
        super(_router, aservice, _message, toastr, vcr, toastrOptions, service);
        this.isLoading = true;
        this.selectedMenuValue = { itemData: "Revenue Allocation", itemValue: "/residuals/setup/product-detail-rev-allocation" };
        this.entity = new Entity();
        this.config.selectable.mode = "multiple";
        this.config.selectable.checkboxOnly = true;
    }

    ngOnInit() {
        this.setWindowAccessId(this.globalSettings);
        this.windowCurrentHeight = window.innerHeight;
    }

    public postGetWindowAccessForUserRoleSuccess() {
        this.setButtonPanelAccess(true, true, true);
        this.searchModel = localStorage.getItem("selectedProduct") ? JSON.parse(localStorage.getItem("selectedProduct")) : null;
        forkJoin([this.service.SearchDataForDetail({ productId: this.searchModel.productId, seriesIndicator: 1 }, "ProcessInitiate"),
        this.service.GetData({ productId: this.searchModel.productId }, "SharedServices", "GetProductLowestLevelDetail")]).subscribe(results => {
            this.entity.seriesTitle = results[0].json().entity.seriesTitle;
            this.entity.seasonTitle = results[0].json().entity.seasonTitle;
            this.entity.episodeTitle = results[0].json().entity.episodeTitle;
            this.entity.lowestLevelIndicator = results[1].json().entity.lowestLevelIndicator;
            this.getGridData({ productId: this.searchModel.productId });
        }, error => { this.isLoading = false; });
    }

    ngDoCheck() {
        this.SetSpliterHeight(window.innerHeight);
        this.config.height = this.setGridViewHeight(50);
    }

    public postLoadGridData() {
        this.mySelection = [];
        this.disableAllButtons();
        this.mySelection = this.GridResult.filter(o => o.revenueAllocationIndicator == true);
    }

    public onMultiselect(selectedItems) {
        this.mySelection = selectedItems;
    }

    public onClickSave() {
        this.entity.setupProductDetailRevAllocationEntityList = [];
        this.GridResult.forEach((value, index) => {
            this.entity.setupProductDetailRevAllocationEntityList.push({ productId: value.productId, revenueAllocationIndicator: (this.mySelection.indexOf(value) > -1) });
        });
        this.onClickSaveRecord(this.entity);
    }

    public postInsertUpdateGrid() {
        this.getGridData({ productId: this.searchModel.productId });
    }

    public postInsertUpdateFailGrid() {
        this.getGridData({ productId: this.searchModel.productId });
    }

    GridModel = [{ field: 'issueMpmNumber', title: 'Issue MPM Number', width: 100, filterable: true },
    { field: 'familyTitle', title: 'Family Title', width: 200, filterable: true },
    { field: 'productTitle', title: 'Product Title', width: 200, filterable: true },
    { field: 'issueTitle', title: 'Episode Title', width: 300, filterable: true }];
}
class Entity { }