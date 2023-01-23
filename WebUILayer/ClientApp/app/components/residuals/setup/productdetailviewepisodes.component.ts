import { Component, ViewContainerRef, NgZone, Router } from '../../angular.component';
import { DialogService } from '../../kendo.component';
import { BaseComponent } from '../../common/base.component';
import { ParisDBService, AuthenticationService } from '../../../../providers/providers.component';
import { GlobalSettings } from '../../../config/global-settings';
import { ToastsManager, ToastOptions } from 'ng2-toastr/ng2-toastr';
import { forkJoin } from 'rxjs/observable/forkJoin';
import { UserMessages, ToasterType } from '../../common/constants';

@Component({
    selector: 'productdetailviewepisodes',
    templateUrl: './productdetailviewepisodes.component.html',
    host: { '(window:resize)': 'onWindowResize($event)' }
})

export class ProductDetailViewEpisodesComponent extends BaseComponent {
    public gridHeight: number;

    constructor(public _router: Router, public aservice: AuthenticationService, public _message: DialogService, public toastr: ToastsManager, public vcr: ViewContainerRef, public toastrOptions: ToastOptions, private globalSettings: GlobalSettings, public service: ParisDBService, private zone: NgZone) {
        super(_router, aservice, _message, toastr, vcr, toastrOptions, service);
        this.entity = new Entity();
        this.isLoading = true;
    }

    ngOnInit() {
        this.setWindowAccessId(this.globalSettings);
        this.SetSpliterHeight(window.innerHeight);
        this.searchModel = localStorage.getItem("selectedProduct") ? JSON.parse(localStorage.getItem("selectedProduct")) : null;
        this.getGridData({ ProductId: this.searchModel.productId, LevelIndicator: this.searchModel.type });
    }

    ngDoCheck() {
        this.config.height = this.setGridViewHeight(50);
        this.gridHeight = this.setGridViewHeight(50);
    }

    public onDoubleClickGridRow(e) {
        this.isLoading = true;
        forkJoin([this.service.SearchDataForDetail({ productId: e.dataItem.productId, calledFrom: "ResCommonProductSearch" }, "ProductSearch"),
        this.service.SearchDataForDetail({ productId: e.dataItem.productId, actionType: "ProductType" }, "SetupTalent")]).subscribe(results => {
            if (results[0].json().message.status) {
                this.searchModel.productId = results[0].json().entity.productId;
                this.searchModel.productTitle = results[0].json().entity.productTitle;
                this.searchModel.mpmNumber = results[0].json().entity.mpmNumber;
                this.searchModel.type = results[0].json().entity.type;
                this.searchModel.productType = results[0].json().entity.productType;
                this.searchModel.tvIndicator = results[0].json().entity.tvIndicator;
                this.searchModel.madeForDescription = results[0].json().entity.madeForDescription;
                this.searchModel.principalPhotography = results[0].json().entity.formatedPhotoBeginDate;
                this.searchModel.seriesTitle = results[0].json().entity.seriesTitle;
                this.searchModel.seasonTitle = results[0].json().entity.seasonTitle;
                this.searchModel.episodeTitle = results[0].json().entity.episodeTitle;
                localStorage.setItem("selectedProduct", JSON.stringify({
                    "productId": this.searchModel.productId, "productTitle": this.searchModel.productTitle, "mpmNumber": this.searchModel.mpmNumber, "type": this.searchModel.type,
                    "productType": this.searchModel.productType, "seriesTitle": this.searchModel.seriesTitle, "seasonTitle": this.searchModel.seasonTitle, "productSearchType": (results[1].json().entity.setupTalentProductTypeEntity.productType == "SERIES" || results[1].json().entity.setupTalentProductTypeEntity.productType == "SEASON" || results[1].json().entity.setupTalentProductTypeEntity.productType == "EPISODE") ? 1 : 2,
                    "tvIndicator": this.searchModel.tvIndicator, "principalPhotography": this.searchModel.principalPhotography, "madeForDescription": this.searchModel.madeForDescription, "episodeTitle": this.searchModel.episodeTitle
                }));
                this.onClickBack();
            }
            else {
                this.isLoading = false;
                this.showMessage(results[0].json().message.lastUserMessage, UserMessages.showMessageTitle, results[0].json().message.userMessages);
            }
        }, error => { this.isLoading = false; });
    }

    public onClickBack() {
        this.globalSettings.currentScreen.routelink = "/residuals/setup/product-detail";
        this.navigateToParentChildPage(this.globalSettings, this.zone);
    }

    public onClickUpdate() {
        this.disableAllButtons();
        this.mode = UserMessages.PageModeEdit;
        this.entity.Flag = this.ActionFlags.Update;
        this.setTogglePanel(true, true, true);
        this.ChangePanSizeToMin();
    }

    public onClickSaveSuccess(message) {
        if (message.status) {
            this.showToastrMessage(message.lastUserMessage, '', ToasterType.Success);
            this.closeDlg();
            this.getGridData({ ProductId: this.searchModel.productId, LevelIndicator: this.searchModel.type });
        }
        else
            this.showMessage(message.lastUserMessage, UserMessages.showMessageTitle, message.userMessages);
    }

    public closeDlg() {
        this.mode = null;
        this.setTogglePanel(true, false, false);
        this.ChangePanSizeToMax();
        if (this.actualButtonPanelMatrix)
            this.buttonPanelAccess.AllowEdit = this.actualButtonPanelMatrix.AllowEdit;
    }

    GridModel = [{ field: 'seasonProductTitle', title: 'Season', width: 200, filterable: true, },
    { field: 'mpmNumber', title: 'MPM Number', width: 100, filterable: true, },
    { field: 'episodeProductTitle', title: 'Episode', width: 150, filterable: true, },
    { field: 'activeIndicator', title: 'Active', width: 50, filterable: true, alignment: 'text-center' },
    { field: 'revenueAllocationIndicator', title: 'Rev Alloc', width: 70, filterable: true, alignment: 'text-center' },
    { field: 'allocationExcludeIndicator', title: 'Alloc Exclude', width: 70, filterable: true, alignment: 'text-center' },
    { field: 'timeSlot', title: 'Time Slot', width: 60, filterable: true, },
    { field: 'timeSlotOverride', title: 'Time Slot Override', width: 90, filterable: true, },
    { field: 'mediaType', title: 'Media', width: 60, filterable: true, },
    { field: 'showType', title: 'Show Type', width: 70, filterable: true, },
    { field: 'dramaticIndicator', title: 'Dramatic', width: 60, filterable: true, alignment: 'text-center' },
    { field: 'activeMiniSeriesIndicator', title: 'Mini Series', width: 60, filterable: true, alignment: 'text-center' },
    { field: 'analyst', title: 'Analyst', width: 100, filterable: true, },
    { field: 'defaultOverallBudgetAmount', title: 'Budget', width: 100, filterable: true, },
    { field: 'reportDescription', title: 'Reporting Group', width: 90, filterable: true, },
    { field: 'signatoryText', title: 'Signatory', width: 100, filterable: true, },
    { field: 'mfmDescription', title: 'Made For Market', width: 110, filterable: true, },
    { field: 'updNumber', title: 'UPD Number', width: 80, filterable: true, },
    { field: 'productType', title: 'Product Type', width: 70, filterable: true, },
    { field: 'photoBeginDate', title: 'Photo Date', width: 80, filterable: true, },
    { field: 'comments', title: 'Comments', width: 250, filterable: true, }];
}

class Entity { }