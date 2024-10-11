import { Component, ViewContainerRef, Router, NgZone, ViewChild, HostListener } from '../../angular.component';
import { BaseComponent } from '../../common/base.component';
import { ParisDBService, AuthenticationService, AutocompleteService } from '../../../../providers/providers.component';
import { GlobalSettings } from '../../../config/global-settings';
import { ToastsManager, ToastOptions } from 'ng2-toastr/ng2-toastr';
import { DialogService, RowClassArgs } from "../../kendo.component";
import { UserMessages, ApiActionName, ToasterType, ResidaulsSetupStatus, GridRecordNavDirection, KeyCodes } from "../../common/constants";
import { forkJoin } from "rxjs/observable/forkJoin";
import { MinusSignToParens } from "../../common/custompipe";
import { ProductSearchResComponent } from '../common/productsearchres/productsearchres.component';

@Component({
    selector: 'productdetailres',
    templateUrl: './productdetailres.component.html',
    styles: [require('../../common/contextmenu.component.css'), `
      :host .kendo-panel-body [class*="col-"] .form-group
        {
            display:table;
            width:100%;
        }
    `],
    host: { '(window:resize)': 'onWindowResize($event)' }
})
export class ProductDetailResComponent extends BaseComponent {
    public isOpenedSearch: boolean = false;
    public isOpenCopySetup: boolean;
    public isOpenDeleteTalent: boolean;
    public windowOverrideList: any;
    public allocExcludesList: any;
    public menuItems: Array<MenuItems> = [];
    public guildUserDetail: any;
    public dialogTitle: string;
    @ViewChild(ProductSearchResComponent) ProductSearch;
    public gridHeight: number;
    public selectedMenuValue: any;

    constructor(public _router: Router, public aservice: AuthenticationService, public _message: DialogService, public toastr: ToastsManager, public vcr: ViewContainerRef, public toastrOptions: ToastOptions, private globalSettings: GlobalSettings, public service: ParisDBService, private autoservice: AutocompleteService, private zone: NgZone) {
        super(_router, aservice, _message, toastr, vcr, toastrOptions, service);
        this.isLoading = true;
        this.entity = new Entity();
        this.selectedMenuValue = { itemData: "Product Detail", itemValue: "/residuals/setup/product-detail" };
        this.config.rowCallback = this.changeGridRowColor;
    }

    ngOnInit() {
        this.windowCurrentHeight = window.innerHeight;
        this.SetSpliterHeight(window.innerHeight);
        this.setWindowAccessId(this.globalSettings);
        this.searchModel = localStorage.getItem("selectedProduct") ? JSON.parse(localStorage.getItem("selectedProduct")) : null;
    }

    public postGetWindowAccessForUserRoleSuccess() {
        if (localStorage.getItem("product-detail-guildSetup-nav")) {
            localStorage.removeItem("product-detail-guildSetup-nav");
            this.showToastrMessage('Record Updated Successfully', '', ToasterType.Success);
        }
        if (this.searchModel) {
            if (localStorage.getItem("updateSelectedProductRes")) {
                localStorage.removeItem("updateSelectedProductRes")
                forkJoin([this.service.SearchDataForDetail({ productId: this.searchModel.productId, calledFrom: "ResCommonProductSearch" }, "ProductSearch"),
                    this.service.SearchDataForDetail({ productId: this.searchModel.productId, actionType: "ProductType" }, "SetupTalent")]).subscribe(results => {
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
                        productModel.eidrNumber = results[0].json().entity.eidrNumber;
                        localStorage.setItem("selectedProduct", JSON.stringify({
                            "productId": productModel.productId, "productTitle": productModel.productTitle, "mpmNumber": productModel.mpmNumber, "type": productModel.type,
                            "productType": productModel.productType, "seriesTitle": productModel.seriesTitle, "seasonTitle": productModel.seasonTitle, "productSearchType": (results[1].json().entity.setupTalentProductTypeEntity.productType == "SERIES" || results[1].json().entity.setupTalentProductTypeEntity.productType == "SEASON" || results[1].json().entity.setupTalentProductTypeEntity.productType == "EPISODE") ? 1 : 2,
                            "tvIndicator": productModel.tvIndicator, "principalPhotography": productModel.principalPhotography, "madeForDescription": productModel.madeForDescription, "episodeTitle": productModel.episodeTitle,
                            "eidrNumber": productModel.eidrNumber
                        }));
                        this.getDetail();
                    }
                    else
                        this.showMessage(results[0].json().message.lastUserMessage, UserMessages.showMessageTitle, results[0].json().message.userMessages);
                    this.isLoading = false;
                }, error => { this.isLoading = false; });           
            }
            else
                this.getDetail();
        }
        else {
            this.isOpenedSearch = true;
            this.isLoading = false;
        }
        this.enviOptions.toggleMainMenu = false;
    }

    ngDoCheck() {
        this.SetSpliterHeight(window.innerHeight);
        this.gridHeight = this.setGridViewHeight(50);
    }

    private getDetail() {
        this.isLoading = true;
        forkJoin([this.service.SearchDataForDetail({ productId: this.searchModel.productId, mode: "SelectedProductDetail" }, this.controllerName),
        this.service.GetData({ productId: this.searchModel.productId }, "SharedServices", "GetProductLowestLevelDetail"),
        this.autoservice.GetListItemData({}, ApiActionName.GetFreeWindowOverrideList),
        this.autoservice.GetListItemData({ ItemValue: this.searchModel.productId }, ApiActionName.GetAllocationExcludesList),
        this.service.GetData({}, "SharedServices", "GetGuildUserDetail"),
        ]).subscribe(results => {
            this.entity = results[0].json().entity;
            this.entity.lowestLevelIndicator = results[1].json().entity.lowestLevelIndicator;
            this.windowOverrideList = results[2].json();
            let tempAllocExcludesData = [];
            results[3].json().forEach(d => {
                if (d.sort == "1")
                    tempAllocExcludesData.push(d);
            });
            this.allocExcludesList = tempAllocExcludesData;
            this.setLocalVariables();
            this.guildUserDetail = results[4].json().entity;
            localStorage.setItem("guildUserDetail", JSON.stringify({ "departmentDesc": this.guildUserDetail.departmentDesc, "jobTitle": this.guildUserDetail.jobTitle }));
            this.setContextMenu();
            this.isLoading = false;
        }, error => { this.isLoading = false; });
    }

    private setContextMenu() {
        this.menuItems = [{ displayName: 'Guild / Contract Setup', index: 1, isEnable: (this.entity.lowestLevelIndicator == "Y"), shortCutKey: 'Alt + G' },
        { displayName: 'Copy Setup', index: 2, isEnable: ((this.entity.productTypeDescription == "EPISODE" || this.entity.ActiveMiniSeriesIndex == "1") && (this.guildUserDetail.jobTitle == "MANAGER" || this.guildUserDetail.jobTitle == "ANALYST")), shortCutKey: 'Alt + C' },
        { displayName: 'View Episodes', index: 3, isEnable: (this.entity.productTypeDescription == "SEASON" && this.entity.lowestLevelIndicator == "N"), shortCutKey: 'Alt + V' },
        { displayName: 'Allocation Base', index: 4, isEnable: (this.entity.productTypeDescription == "SERIES"), shortCutKey: 'Alt + A' },
        { displayName: 'Delete Talent', index: 5, isEnable: (this.entity.lowestLevelIndicator == "Y" && ((this.guildUserDetail.departmentDesc.toUpperCase().trim() == "RESIDUALS") && (this.guildUserDetail.jobTitle == "SR ANALYST" || this.guildUserDetail.jobTitle == "DIRECTOR" || this.guildUserDetail.jobTitle == "MANAGER" || this.guildUserDetail.jobTitle == "CONTROLLER" || this.guildUserDetail.jobTitle == "EXEC DIRECTOR" || this.guildUserDetail.jobTitle == "VICE PRESIDENT"))), shortCutKey: 'Alt + D' },
        { displayName: 'Complete', index: 6, isEnable: ((this.entity.productTypeDescription == "SEASON" && this.entity.lowestLevelIndicator == "N") && (this.entity.setupCompleteIndex == "N" && (this.guildUserDetail.jobTitle == "SR ANALYST" || this.guildUserDetail.jobTitle == "DIRECTOR" || this.guildUserDetail.jobTitle == "MANAGER" || this.guildUserDetail.jobTitle == "CONTROLLER" || this.guildUserDetail.jobTitle == "EXEC DIRECTOR" || this.guildUserDetail.jobTitle == "VICE PRESIDENT"))), shortCutKey: 'Alt + C' },
        { displayName: 'Back', index: 8, isEnable: ((this.entity.productTypeDescription == "SEASON" || this.entity.productTypeDescription == "SERIES") && (localStorage.getItem("selectedProduct") != null && JSON.parse(localStorage.getItem("selectedProduct")).previousProductId)), shortCutKey: 'Alt + B' },
        { displayName: 'Previous', index: 9, isEnable: (this.entity.productTypeDescription == "EPISODE"), shortCutKey: 'Alt + P' },
        { displayName: 'Next', index: 10, isEnable: (this.entity.productTypeDescription == "EPISODE"), shortCutKey: 'Alt + N' },
        { displayName: 'Season', index: 11, isEnable: (this.entity.productTypeDescription == "EPISODE"), shortCutKey: 'Alt + S' },
        { displayName: 'Series', index: 12, isEnable: (this.entity.productTypeDescription == "EPISODE"), shortCutKey: 'Alt + R' }];
    }

    private setLocalVariables() {
        this.entity.obligation = (this.entity.residualObligation == true ? "YES" : (this.entity.residualObligation == false ? "NO" : "TBD"));
        if (this.entity.productTypeDescription == "TITLE") {
            this.entity.tempSeriesTitle = this.entity.productTitle;
            this.entity.seriesDescription = "";
        }
        else {
            if (this.entity.rssTitleId == null)
                this.entity.tempSeriesTitle = "";
            else this.entity.tempSeriesTitle = this.entity.rssTitleId;
        }
        if (this.entity.rssProdNo)
            this.entity.SeasonDescription = this.entity.rssProdNo + " " + this.entity.seasonDescription;
        if (this.entity.productTitle)
            this.entity.episodeTitle = this.entity.episodeNumber + " " + this.entity.productTitle;
        else this.entity.episodeTitle = this.entity.productTitle;
        this.entity.title = this.entity.tempSeriesTitle;
        if (this.entity.lowestLevelIndicator == "Y") {
            this.entity.dramaticIndicator = this.entity.dramatic == 1 ? true : false;
            this.entity.activeIndicator = this.entity.active == 1 ? true : false;
            this.entity.activeMiniSeriesIndicator = this.entity.activeMiniSeriesIndex == 1 ? true : false;
        }
        this.entity.selectedFreeWindowOverride = this.getItemData(this.windowOverrideList, this.entity.freeWindowOverrideCode, "None");
        if (this.allocExcludesList.length == 0)
            this.allocExcludesList.push({ itemData: "None", itemValue: "" });
        this.entity.selectedAllocationExcludes = this.getFirstItemDataFromContainer(this.allocExcludesList);
        if (this.entity.defaultOverallBudgetAmount) {
            let minusPipe = new MinusSignToParens();
            this.entity.defaultOverallBudgetAmount = minusPipe.numberWithCommas(this.entity.defaultOverallBudgetAmount);
        }
        if (this.actualButtonPanelMatrix)
            this.buttonPanelAccess.AllowEdit = this.actualButtonPanelMatrix.AllowEdit;
    }

    public onClickUpdateRecord() {
        this.disableAllButtons();
        this.entity.Flag = this.ActionFlags.Update;
        this.setTogglePanel(true, true, true);
        this.ChangePanSizeToMin();
    }

    public closeChild() {
        this.selectedMenuItem.menuItem.displayName = "";
        this.onReturn();
        if (this.actualButtonPanelMatrix)
            this.buttonPanelAccess.AllowEdit = this.actualButtonPanelMatrix.AllowEdit;
    }

    public onProductFlyoffSelect(e) {
        this.searchModel = localStorage.getItem("selectedProduct") ? JSON.parse(localStorage.getItem("selectedProduct")) : null;
        this.getDetail();
        this.isOpenedSearch = false;
    }

    public onMenuItemSelected(value) {
        this.selectedMenuItem.menuItem.displayName = value.displayName;
        this.selectedMenuItem.menuItem.isEnable = this.menuItems.length > 0 ? this.menuItems.find(i => i.displayName == this.selectedMenuItem.menuItem.displayName) ? this.menuItems.find(i => i.displayName == this.selectedMenuItem.menuItem.displayName).isEnable : false : false;
        if (value.isEnable) {
            switch (value.displayName) {
                case "Guild / Contract Setup":
                    this.globalSettings.currentScreen.routelink = "/residuals/setup/product-detail-guild-contract-setup";
                    this.selectedMenuItem.menuItem.displayName = "";
                    this.navigateToParentChildPage(this.globalSettings, this.zone);
                    break;
                case "Copy Setup":
                    this.isOpenCopySetup = true;
                    this.dialogTitle = 'NPPS2340 - Episode Copy';
                    break;
                case "Delete Talent":
                    this.selectedMenuItem.menuItem.displayName = "";
                    this.showConfirmation('Are you sure you want to delete all of the talent(s) for this product ?').subscribe(result => {
                        this.confirmResult = result;
                        if (this.confirmResult.value) {
                            this.dialogTitle = 'NPRS2046 - Residual Product Talent Delete';
                            this.getGridData({ productId: this.searchModel.productId });
                        }
                    });
                    break;
                case "Previous":
                    this.navigatePage(GridRecordNavDirection.Previous);
                    break;
                case "Next":
                    this.navigatePage(GridRecordNavDirection.Next);
                    break;
                case "Series":
                    this.searchModel.previousProductId = this.searchModel.productId;
                    this.navigatePage(ResidaulsSetupStatus.Series);
                    break;
                case "Season":
                    this.searchModel.previousProductId = this.searchModel.productId;
                    this.navigatePage(ResidaulsSetupStatus.Season);
                    break;
                case "Back":
                    this.searchModel.previousProductId = null;
                    this.searchModel.productId = JSON.parse(localStorage.getItem("selectedProduct")).previousProductId;
                    this.navigatePage(ResidaulsSetupStatus.Episode);
                    break;
                case "View Episodes":
                    this.globalSettings.currentScreen.routelink = "/residuals/setup/product-detail-season-view-episodes";
                    this.selectedMenuItem.menuItem.displayName = "";
                    this.navigateToParentChildPage(this.globalSettings, this.zone);
                    break;
                case "Complete":
                    this.selectedMenuItem.menuItem.displayName = "";
                    this.showConfirmation('This will mark all episodes under the season complete for all guilds. Continue?').subscribe(result => {
                        this.confirmResult = result;
                        if (this.confirmResult.value) {
                            this.isLoading = true;
                            this.service.InsertUpdateData({ ProductId: this.searchModel.productId }, "SetupProductSeason").subscribe(result => {
                                this.message = result.json();
                                if (this.message.status) {
                                    this.getDetail();
                                    if (this.message.userMessages.length == 1)
                                        this.showToastrMessage(this.message.lastUserMessage, '', ToasterType.Success);
                                }
                                else {
                                    this.showMessage(this.message.lastUserMessage, UserMessages.showMessageTitle, this.message.userMessages);
                                    this.isLoading = false;
                                }
                            }, function (error) { this.isLoading = false; });
                        }
                    });
                    break;
                case "Allocation Base":
                    this.globalSettings.currentScreen.routelink = "/residuals/setup/product-detail-series-allocation-base";
                    this.selectedMenuItem.menuItem.displayName = "";
                    this.navigateToParentChildPage(this.globalSettings, this.zone);
                    break;
                default:
                    break;
            }
        }
        else
            this.selectedMenuItem.menuItem.displayName = "";
    }

    public postLoadGridData() {
        this.isOpenDeleteTalent = true;
    }

    private navigatePage(direction: string) {
        this.selectedMenuItem.menuItem.displayName = "";
        this.isLoading = true;
        this.service.SearchDataForDetail({ productId: this.searchModel.productId, direction: direction, mode: "Navigate" }, "SetupStatus").subscribe(result => {
            if (result.json().message.status) {
                this.searchModel.productId = result.json().entity.productId;
                this.searchModel.productTitle = result.json().entity.productTitle;
                this.updateLocalStorageAndGetResult();
            }
            else {
                this.showMessage(result.json().message.lastUserMessage, UserMessages.showMessageTitle, result.json().message.userMessages);
                this.isLoading = false;
            }
        },
            function (error) { this.isLoading = false; });
    }

    private updateLocalStorageAndGetResult() {
        forkJoin([this.service.SearchDataForDetail({ productId: this.searchModel.productId, calledFrom: "ResCommonProductSearch" }, "ProductSearch"),
        this.service.SearchDataForDetail({ productId: this.searchModel.productId, actionType: "ProductType" }, "SetupTalent")]).subscribe(results => {
            if (results[0].json().message.status) {
                this.searchModel.mpmNumber = results[0].json().entity.mpmNumber;
                this.searchModel.type = results[0].json().entity.type;
                this.searchModel.productType = results[0].json().entity.productType;
                this.searchModel.tvIndicator = results[0].json().entity.tvIndicator;
                this.searchModel.madeForDescription = results[0].json().entity.madeForDescription;
                this.searchModel.principalPhotography = results[0].json().entity.formatedPhotoBeginDate;
                this.searchModel.seriesTitle = results[0].json().entity.seriesTitle;
                this.searchModel.seasonTitle = results[0].json().entity.seasonTitle;
                this.searchModel.episodeTitle = results[0].json().entity.episodeTitle;
                this.searchModel.eidrNumber = results[0].json().entity.eidrNumber;
                localStorage.setItem("selectedProduct", JSON.stringify({
                    "productId": this.searchModel.productId, "productTitle": this.searchModel.productTitle, "mpmNumber": this.searchModel.mpmNumber, "type": this.searchModel.type,
                    "productType": this.searchModel.productType, "seriesTitle": this.searchModel.seriesTitle, "seasonTitle": this.searchModel.seasonTitle, "productSearchType": (results[1].json().entity.setupTalentProductTypeEntity.productType == "SERIES" || results[1].json().entity.setupTalentProductTypeEntity.productType == "SEASON" || results[1].json().entity.setupTalentProductTypeEntity.productType == "EPISODE") ? 1 : 2,
                    "tvIndicator": this.searchModel.tvIndicator, "principalPhotography": this.searchModel.principalPhotography, "madeForDescription": this.searchModel.madeForDescription, "episodeTitle": this.searchModel.episodeTitle, "previousProductId": this.searchModel.previousProductId, "eidrNumber": this.searchModel.eidrNumber
                }));
                this.ProductSearch.updateSelectedProduct();
                this.getDetail();
            }
            else {
                this.isLoading = false;
                this.showMessage(results[0].json().message.lastUserMessage, UserMessages.showMessageTitle, results[0].json().message.userMessages);
            }
        }, error => { this.isLoading = false; });
    }

    public closeDlg() {
        this.selectedMenuItem.menuItem.displayName = "";
        this.isOpenCopySetup = false;
        this.isOpenDeleteTalent = false;
        this.dialogTitle = '';
        this.gridData = null;
        this.GridResult = null;
        this.close();
        if (this.actualButtonPanelMatrix)
            this.buttonPanelAccess.AllowEdit = this.actualButtonPanelMatrix.AllowEdit;
    }

    public onClickSaveSuccess(message) {
        if (message.status) {
            this.showToastrMessage(message.lastUserMessage, '', ToasterType.Success);
            this.closeDlg();
            this.searchModel = localStorage.getItem("selectedProduct") ? JSON.parse(localStorage.getItem("selectedProduct")) : null;
            if (this.searchModel)
                this.getDetail();
        }
        else
            this.showMessage(message.lastUserMessage, UserMessages.showMessageTitle, message.userMessages);
    }

    private changeGridRowColor(context: RowClassArgs) {
        return { red: context.dataItem.status == '0' };
    }

    @HostListener('window:keydown', ['$event']) handleShortcutKey(evt) {
        if (evt.altKey) {
            if (!evt) evt = event;
            evt.preventDefault();
            if (this.selectedMenuItem.menuItem.displayName == "") {
                switch (evt.keyCode) {
                    case KeyCodes.G:
                        this.selectedMenuItem.menuItem.displayName = "Guild / Contract Setup";
                        this.selectedMenuItem.menuItem.isEnable = this.menuItems.length > 0 ? this.menuItems.find(i => i.displayName == this.selectedMenuItem.menuItem.displayName) ? this.menuItems.find(i => i.displayName == this.selectedMenuItem.menuItem.displayName).isEnable : false : false;
                        this.onMenuItemSelected(this.selectedMenuItem.menuItem);
                        break;
                    case KeyCodes.C:
                        this.selectedMenuItem.menuItem.displayName = this.entity.productTypeDescription == "SEASON" ? "Complete" : "Copy Setup";
                        this.selectedMenuItem.menuItem.isEnable = this.menuItems.length > 0 ? this.menuItems.find(i => i.displayName == this.selectedMenuItem.menuItem.displayName) ? this.menuItems.find(i => i.displayName == this.selectedMenuItem.menuItem.displayName).isEnable : false : false;
                        this.onMenuItemSelected(this.selectedMenuItem.menuItem);
                        break;
                    case KeyCodes.V:
                        this.selectedMenuItem.menuItem.displayName = "View Episodes";
                        this.selectedMenuItem.menuItem.isEnable = this.menuItems.length > 0 ? this.menuItems.find(i => i.displayName == this.selectedMenuItem.menuItem.displayName) ? this.menuItems.find(i => i.displayName == this.selectedMenuItem.menuItem.displayName).isEnable : false : false;
                        this.onMenuItemSelected(this.selectedMenuItem.menuItem);
                        break;
                    case KeyCodes.A:
                        this.selectedMenuItem.menuItem.displayName = "Allocation Base";
                        this.selectedMenuItem.menuItem.isEnable = this.menuItems.length > 0 ? this.menuItems.find(i => i.displayName == this.selectedMenuItem.menuItem.displayName) ? this.menuItems.find(i => i.displayName == this.selectedMenuItem.menuItem.displayName).isEnable : false : false;
                        this.onMenuItemSelected(this.selectedMenuItem.menuItem);
                        break;
                    case KeyCodes.D:
                        this.selectedMenuItem.menuItem.displayName = "Delete Talent";
                        this.selectedMenuItem.menuItem.isEnable = this.menuItems.length > 0 ? this.menuItems.find(i => i.displayName == this.selectedMenuItem.menuItem.displayName) ? this.menuItems.find(i => i.displayName == this.selectedMenuItem.menuItem.displayName).isEnable : false : false;
                        this.onMenuItemSelected(this.selectedMenuItem.menuItem);
                        break;
                    case KeyCodes.B:
                        this.selectedMenuItem.menuItem.displayName = "Back";
                        this.selectedMenuItem.menuItem.isEnable = this.menuItems.length > 0 ? this.menuItems.find(i => i.displayName == this.selectedMenuItem.menuItem.displayName) ? this.menuItems.find(i => i.displayName == this.selectedMenuItem.menuItem.displayName).isEnable : false : false;
                        this.onMenuItemSelected(this.selectedMenuItem.menuItem);
                        break;
                    case KeyCodes.P:
                        this.selectedMenuItem.menuItem.displayName = "Previous";
                        this.selectedMenuItem.menuItem.isEnable = this.menuItems.length > 0 ? this.menuItems.find(i => i.displayName == this.selectedMenuItem.menuItem.displayName) ? this.menuItems.find(i => i.displayName == this.selectedMenuItem.menuItem.displayName).isEnable : false : false;
                        this.onMenuItemSelected(this.selectedMenuItem.menuItem);
                        break;
                    case KeyCodes.N:
                        this.selectedMenuItem.menuItem.displayName = "Next";
                        this.selectedMenuItem.menuItem.isEnable = this.menuItems.length > 0 ? this.menuItems.find(i => i.displayName == this.selectedMenuItem.menuItem.displayName) ? this.menuItems.find(i => i.displayName == this.selectedMenuItem.menuItem.displayName).isEnable : false : false;
                        this.onMenuItemSelected(this.selectedMenuItem.menuItem);
                        break;
                    case KeyCodes.S:
                        this.selectedMenuItem.menuItem.displayName = "Season";
                        this.selectedMenuItem.menuItem.isEnable = this.menuItems.length > 0 ? this.menuItems.find(i => i.displayName == this.selectedMenuItem.menuItem.displayName) ? this.menuItems.find(i => i.displayName == this.selectedMenuItem.menuItem.displayName).isEnable : false : false;
                        this.onMenuItemSelected(this.selectedMenuItem.menuItem);
                        break;
                    case KeyCodes.R:
                        this.selectedMenuItem.menuItem.displayName = "Series";
                        this.selectedMenuItem.menuItem.isEnable = this.menuItems.length > 0 ? this.menuItems.find(i => i.displayName == this.selectedMenuItem.menuItem.displayName) ? this.menuItems.find(i => i.displayName == this.selectedMenuItem.menuItem.displayName).isEnable : false : false;
                        this.onMenuItemSelected(this.selectedMenuItem.menuItem);
                        break;
                    default:
                        break;
                }
            }
        }
    }

    public onClickTalentPage() {
        this.globalSettings.currentScreen.routelink = "/residuals/setup/talent";
        this.navigateToParentChildPage(this.globalSettings, this.zone);
    }

    GridModel = [{ field: 'union', title: 'Union', width: 60, filterable: true },
    { field: 'talentName', title: 'Talent', width: 200, filterable: true },
    { field: 'payeeName', title: 'Payee', width: 380, filterable: true },
    { field: 'payeeEmpId', title: 'Payee Employee Id', width: 100, filterable: true },
    { field: 'deleteMessage', title: 'Status', width: 500, filterable: true }];
}

class Entity { }

class MenuItems {
    displayName: string;
    index: any;
    isEnable: boolean = true;
    shortCutKey?: string;
}