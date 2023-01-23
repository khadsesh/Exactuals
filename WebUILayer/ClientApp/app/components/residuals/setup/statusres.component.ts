import { Component, ViewContainerRef, Router, Renderer2 } from '../../angular.component';
import { BaseComponent } from '../../common/base.component';
import { ParisDBService, AuthenticationService, GlobalProdSearch } from '../../../../providers/providers.component';
import { GlobalSettings } from '../../../config/global-settings';
import { ToastsManager, ToastOptions } from 'ng2-toastr/ng2-toastr';
import { DialogService, GridDataResult, State } from "../../kendo.component";
import { UserMessages, ToasterType, ResidaulsSetupStatus, Formats, GridRecordNavDirection } from "../../common/constants";
import { forkJoin } from "rxjs/observable/forkJoin";

@Component({
    selector: 'statusres',
    templateUrl: './statusres.component.html',
    host: { '(window:resize)': 'onWindowResize($event)' },
    styles: [`
>>> .prs-audti-details{
    padding-top: 5px;   
    padding-bottom: 5px;
    margin-bottom: 5px;
}
:host ::ng-deep auditdetail .prs-ad-sp:nth-of-type(1){display:none;}`]
})

export class StatusResComponent extends BaseComponent {
    private tempFlyoffRow: any;
    public flyOffMode: string;
    public dialogTitle: string;
    public customGridData: GridDataResult;
    private customGridResult: any[];
    public guildUserDetail: any;
    public coProductionList: Array<{ itemValue: number, itemData: string }> = [{ itemValue: 3, itemData: 'No' }, { itemValue: 1, itemData: 'NBCUni Responsible' }, { itemValue: 0, itemData: 'NBCUni Not Responsible' }];
    public priorityList: Array<{ itemValue: number, itemData: string }> = [{ itemValue: 3, itemData: 'TBD' }, { itemValue: 1, itemData: 'High Priority' }, { itemValue: 0, itemData: 'Low Priority' }];
    public obligationList: Array<{ itemValue: number, itemData: string }> = [{ itemValue: 3, itemData: 'TBD' }, { itemValue: 1, itemData: 'YES' }, { itemValue: 0, itemData: 'NO' }];
    public amtFieldsIds: any = [];

    constructor(public _router: Router, public aservice: AuthenticationService, private renderer: Renderer2, public _message: DialogService, public toastr: ToastsManager, public vcr: ViewContainerRef, public toastrOptions: ToastOptions, private globalSettings: GlobalSettings, public service: ParisDBService, private globalProdSearch: GlobalProdSearch) {
        super(_router, aservice, _message, toastr, vcr, toastrOptions, service);
        this.isLoading = true;
        this.entity = new Entity();
        this.searchModel = {};
        this.customGridConfig = this.cloneGridConfig();
        this.customGridConfig.height = 300;
        this.customGridConfig.selectable.enabled = false;
        this.globalProdSearch.singleClickRowSelected.subscribe(row => {
            this.tempFlyoffRow = { dataItem: row };
            this.onFlyOffOk();
        });
        this.globalProdSearch.doubleClickRowSelected.subscribe(row => {
            this.ondblClickflyoff(row);
        });
    }

    ngOnInit() {
        this.setWindowAccessId(this.globalSettings);
        forkJoin([this.service.GetData({}, "SharedServices", "GetGuildUserDetail"),
        this.service.GetData({ winTagId: "NPRS2036" }, "SharedServices", "CheckScreenAccess")]).subscribe(results => {
            this.guildUserDetail = results[0].json().entity;
            this.guildUserDetail.checkAccess = results[1].json().message.status ? results[1].json().message.outParam[0].paramValue : 'N';
        }, error => { this.isLoading = false; });
        this.setEntity();
        this.SetSpliterHeight(window.innerHeight);
        this.windowCurrentHeight = window.innerHeight;
    }

    ngOnDestroy() {
        this.globalProdSearch.singleClickRowSelected.observers = [];
        this.globalProdSearch.doubleClickRowSelected.observers = [];
    }

    ngDoCheck() {
        this.SetSpliterHeight(window.innerHeight);
        this.config.height = this.setGridViewHeight(50);
    }

    public onWindowResize(e) {
        this.resizeFlyOffSearch(30, this.renderer);
    }

    private setEntity() {
        let selectedProduct = localStorage.getItem("selectedProduct") ? JSON.parse(localStorage.getItem("selectedProduct")) : null;
        if (selectedProduct) {
            this.searchModel.productId = selectedProduct.productId;
            this.searchModel.pageLoad = true;
            this.getDetails(true);
        }
        else {
            this.openFlyoffSearch('product');
            this.isLoading = false;
        }
    }

    private getDetails(isForHeader: Boolean) {
        this.isLoading = true;
        this.service.SearchDataForDetail({ productId: this.searchModel.productId, mode: "Header" }, this.controllerName).subscribe(result => {
            if (result.json().message.status) {
                if (isForHeader == true) {
                    if (result.json().entity) {
                        this.searchModel.activeEpisodes = result.json().entity.activeEpisodes;
                        this.searchModel.productId = result.json().entity.productId;
                        this.searchModel.episodeDesc = result.json().entity.episodeDesc;
                        this.searchModel.episodeNumber = result.json().entity.episodeNumber;
                        this.searchModel.lowestLevelIndicator = result.json().entity.lowestLevelIndicator;
                        this.searchModel.mfmDesc = result.json().entity.mfmDesc;
                        this.searchModel.obligation = result.json().entity.obligation;
                        this.searchModel.productTitle = result.json().entity.productTitle;
                        this.searchModel.productType = result.json().entity.productType;
                        this.searchModel.revisedBy = result.json().entity.revisedBy;
                        this.searchModel.revisedDate = result.json().entity.revisedDate;
                        this.searchModel.seasonDesc = result.json().entity.seasonDesc;
                        this.searchModel.seriesDesc = result.json().entity.seriesDesc;
                        this.searchModel.showType = result.json().entity.showType;
                        this.searchModel.type = result.json().entity.type;
                        this.searchModel.photoBeginDate = result.json().entity.photoBeginDate;
                        this.searchModel.coProductionIndicator = result.json().entity.coProductionIndicator;
                        this.searchModel.priority = result.json().entity.priority;
                        this.searchModel.coProductionWith = result.json().entity.coProductionWith;
                        this.searchModel.comments = result.json().entity.comments;
                        this.searchModel.conversionIndicator = result.json().entity.conversionIndicator;
                        this.searchModel.promoLaunchIndicator = result.json().entity.promoLaunchIndicator;
                        this.searchModel.preMktIndicator = result.json().entity.preMktIndicator;
                        this.searchModel.sagIndicator = result.json().entity.sagIndicator;
                        this.setSearchModel();
                        this.amtFieldsIds = this.searchModel.lowestLevelIndicator == 'Y' ? [4, 5] : [];
                        this.resetGridState(); 
                        this.getGridData({ productId: this.searchModel.productId, lowestLevelIndicator: this.searchModel.lowestLevelIndicator });
                    }
                    else this.setDefaultValues();
                }
                else {
                    this.entity = result.json().entity;
                    this.entity.completeIndicator = 0;
                    this.searchModel.obligation == true ? this.onChangeAutoComplete(1, "obligation") : (this.searchModel.coProductionIndicator == false ? this.onChangeAutoComplete(0, "obligation") : this.onChangeAutoComplete(3, "obligation"));
                    this.searchModel.coProductionIndicator == "1" ? this.onChangeAutoComplete(1, "coProduction") : (this.searchModel.coProductionIndicator == "0" ? this.onChangeAutoComplete(0, "coProduction") : this.onChangeAutoComplete(3, "coProduction"));
                    this.searchModel.priority == "True" ? this.onChangeAutoComplete(1, "priority") : (this.searchModel.priority == "False" ? this.onChangeAutoComplete(0, "priority") : this.onChangeAutoComplete(3, "priority"));
                    this.entity.stakeHolderName = this.entity.coProductionWith;
                    this.entity.seriesDesc = (this.entity.seriesDesc == "" || this.entity.seriesDesc == null) ? this.entity.productTitle : this.entity.seriesDesc;
                    this.isLoading = false;
                }
            }
            else {
                this.showMessage(result.json().message.lastUserMessage, UserMessages.showMessageTitle, result.json().message.userMessages);
                this.isLoading = false;
            }
        }, function (error) { this.isLoading = false; });
    }

    public openFlyoffSearch(mode) {
        this.flyOffMode = mode;
        if (this.flyOffMode == 'product') {
            this.searchModel.oldProductId = this.searchModel != null ? this.searchModel.productId : "";
            this.globalProdSearch.openGlobalProdSearch(true);
        }
        this.dialogTitle = this.flyOffMode == 'stakeholder' ? "StakeHolder Search" : "Product Search";
    }

    private setDefaultValues() {
        this.gridData = this.GridResult = null;
        this.searchModel = {};
        this.searchModel.conversionIndicator = this.searchModel.promoLaunchIndicator = this.searchModel.lowActivityIndicator = this.searchModel.preMktIndicator = this.searchModel.sagIndicator = false;
        this.searchModel.selectedObligationType = this.searchModel.selectedPriorityType = "TBD";
        this.isLoading = false;
    }

    public setSearchModel() {
        this.searchModel.photoBeginDate = this.ConvertToDateFormat(this.searchModel.photoBeginDate);
        this.searchModel.photoBeginDateFormatted = this.ConvertToStringDateFormatFullLength(this.searchModel.photoBeginDate);
        this.searchModel.selectedObligationType = (this.searchModel.obligation == true ? "YES" : (this.searchModel.coProductionIndicator == false ? "No" : "TBD"));
        this.searchModel.selectedCoProductionType = (this.searchModel.coProductionIndicator == "1" ? "NBCUni Responsible" : (this.searchModel.coProductionIndicator == "0" ? "NBCUni Not Responsible" : ""));
        this.searchModel.selectedPriorityType = (this.searchModel.priority == "True" ? "High Priortiy" : (this.searchModel.priority == "False" ? "Low Priority" : "TBD"));
        this.searchModel.seriesIndicator = (this.searchModel.type == "SERIES" || this.searchModel.type == "SEASON" || this.searchModel.type == "EPISODE") ? 1 : 2;
        if (!this.searchModel.pageLoad)
            localStorage.setItem("selectedProduct", JSON.stringify({
                "productId": this.searchModel.productId, "productTitle": this.searchModel.productTitle, "mpmNumber": this.searchModel.mpmNumber, "type": this.searchModel.type,
                "productType": this.searchModel.producttype, "seriesTitle": this.searchModel.seriesDesc, "seasonTitle": this.searchModel.seasonDesc, "productSearchType": this.searchModel.seriesIndicator,
                "tvIndicator": this.searchModel.tvIndicator, "principalPhotography": this.searchModel.principalPhotography, "madeForDescription": this.searchModel.madeForDescription, "episodeTitle": this.searchModel.episodeTitle
            }));
        this.searchModel.pageLoad = false;
    }

    public closeSearch(mode) {
        if (this.flyOffMode == "stakeholder")
            setTimeout(() => { this.setFocusAfterValidation('With', 'HTML') });
        this.flyOffMode = this.dialogTitle = "";
        this.tempFlyoffRow = null;
        if (this.searchModel.productId != this.searchModel.oldProductId && mode == "product")
            this.getProductData();
    }

    public onClickflyoff(e) {
        this.tempFlyoffRow = e;
    }

    public ondblClickflyoff(e) {
        switch (this.flyOffMode) {
            case "stakeholder":
                this.entity.stakeHolderName = e.dataItem.name;
                this.entity.coProdStkRoleId = e.dataItem.stakeHolderRoleId;
                break;
            case "product":
                this.searchModel.productId = e.dataItem.productId;
                this.searchModel.productTitle = e.dataItem.productTitle;
                this.updateProductLocalStorage(e);
                this.globalProdSearch.openGlobalProdSearch(false);
                break;
            default: break;
        }
        this.closeSearch(this.flyOffMode);
    }

    public onFlyOffOk() {
        if (!this.tempFlyoffRow) {
            this.showMessage(UserMessages.okselectRecord);
            return;
        }
        this.ondblClickflyoff(this.tempFlyoffRow);
    }

    public postClearFlyOffSearch(source) {
        this.entity.stakeHolderName = this.entity.coProdStkRoleId = null;
    }

    private getProductData() {
        this.isLoading = true;
        this.service.SearchDataForDetail({ productId: this.searchModel.productId, calledFrom: "ResCommonProductSearch" }, "ProductSearch").subscribe(result => {
            if (result.json().message.status) {
                this.searchModel.mpmNumber = result.json().entity.mpmNumber;
                this.searchModel.producttype = result.json().entity.productType;
                this.searchModel.tvIndicator = result.json().entity.tvIndicator;
                this.searchModel.episodeCount = this.entity.activeEpisodes = result.json().entity.episodeCount;
                this.searchModel.episodeTitle = result.json().entity.episodeTitle;
                this.searchModel.madeForDescription = result.json().entity.madeForDescription;
                this.searchModel.principalPhotography = result.json().entity.formatedPhotoBeginDate;
                this.getDetails(true);
            }
            else
                this.showMessage(result.json().message.lastUserMessage, UserMessages.showMessageTitle, result.json().message.userMessages);
        }, function (error) { this.isLoading = false; });
    }

    public onChangeAutoComplete(value, source) {
        switch (source) {
            case "obligation":
                this.entity.selectedObligationType = this.getItemData(this.obligationList, value, null);
                this.entity.obligationCode = value;
                break;
            case "priority":
                this.entity.selectedPriorityType = this.getItemData(this.priorityList, value, null);
                this.entity.priorityCode = value;
                break;
            case "coProduction":
                this.entity.selectedCoProductionType = this.getItemData(this.coProductionList, value, null);
                this.entity.coProductionCode = value;
                if (this.entity.selectedCoProductionType == "No")
                    this.postClearFlyOffSearch("stakeholder");
                break;
            default: break;
        }
    }

    public processGridResultBeforeLoadData() {
        this.GridResult.forEach((d) => {
            if (d.lastCalcDate != null)
                d.lastCalcDate = new Date(this.datePipe.transform(d.lastCalcDate, Formats.DateFormat));
            if (d.completeDate != null)
                d.completeDate = new Date(this.datePipe.transform(d.completeDate, Formats.DateFormat));
        });
    }

    public postLoadGridData() {
        if (this.searchModel.lowestLevelIndicator != "Y") {
            if (this.GridResult[0].episodes != "0.00 %")
                this.searchModel.autoStat = this.GridResult[this.GridResult.length - 1].autoStatus2;
        }
        else
            this.searchModel.autoStat = this.GridResult[0].autoStat;
        if (this.searchModel.autoStat == "RELEASED")
            this.searchModel.autoStat = "PAID";
    }

    public onClickBack() {
        this.searchModel.calledFrom = "";
        this.searchModel.productId = this.searchModel.previousProductId;
        this.getDetails(true);
    }

    public onClickPrevious() {
        this.searchModel.calledFrom = ResidaulsSetupStatus.SeasonSeries;
        this.searchModel.previousProductId = this.searchModel.productId;
        this.moveToProduct(GridRecordNavDirection.Previous);
    }

    public onClickNext() {
        this.searchModel.previousProductId = this.searchModel.productId;
        this.searchModel.calledFrom = ResidaulsSetupStatus.SeasonSeries;
        this.moveToProduct(GridRecordNavDirection.Next);
    }

    public onClickSeason() {
        this.searchModel.calledFrom = ResidaulsSetupStatus.SeasonSeries;
        this.moveToProduct(ResidaulsSetupStatus.Season);
    }

    public onClickSeries() {
        this.searchModel.calledFrom = ResidaulsSetupStatus.SeasonSeries;
        this.moveToProduct(ResidaulsSetupStatus.Series);
    }

    private moveToProduct(direction: string) {
        this.isLoading = true;
        this.service.SearchDataForDetail({ productId: this.searchModel.productId, direction: direction, mode: "Navigate" }, this.controllerName).subscribe(result => {
            if (result.json().message.status) {
                this.searchModel.productId = result.json().entity.productId;
                this.searchModel.productTitle = result.json().entity.productTitle;
                this.getProductData();
            }
            else {
                this.isLoading = false;
                this.showMessage(result.json().message.lastUserMessage, UserMessages.showMessageTitle, result.json().message.userMessages);
            }
        }, function (error) { this.isLoading = false; });
    }

    public onClickDetails() {
        if (!this.selectedRow)
            this.showMessage("Please select a guild");
        else
            this.fillGuildDetailHeaderAndGrid();
    }

    private fillGuildDetailHeaderAndGrid() {
        this.isLoading = true;
        this.customGridData = this.customGridResult = null;
        this.service.SearchDataForDetail({ productId: this.searchModel.productId, guildStkRoleId: this.selectedRow.dataItem.guildStkRoleId, mode: "GuildDetail" }, this.controllerName).subscribe(result => {
            if (result.json().message.status) {
                if (result.json().entity.setupStatusGuildDetailEntity) {
                    this.entity.setupStatusGuildDetailEntity = result.json().entity.setupStatusGuildDetailEntity;
                    this.customGridResult = result.json().entity.setupStatusGuildDetailEntity.setupStatusGuildR2MEntityList;
                    this.customGridData = { data: this.customGridResult, total: this.customGridResult.length };
                }
                else {
                    this.entity.setupStatusGuildDetailEntity = new SetupStatusGuildDetailEntity();
                    this.customGridData = { data: [], total: 0 };
                }
                this.resizeFlyOffSearch(30, this.renderer);
                this.flyOffMode = "Product Guild Detail";
            }
            else {
                this.showMessage(result.json().message.lastUserMessage, UserMessages.showMessageTitle, result.json().message.userMessages);
                this.customGridData = { data: this.entity, total: 0 };
            }
            this.isLoading = false;
        }, function (error) { this.isLoading = false; });
    }

    public setDataItem(e) {
        this.selectedRow = e;
        this.setTogglePanel(true, true, false);
        this.setGridScrollPosition();
    }

    public postonSelectGridRow(e) {
        this.getDetails(false);
    }

    public onClickSave() {
        if (this.flyOffMode == "Product Guild Detail") {
            if (this.entity.productType == "TVSER") {
                if (this.entity.setupStatusGuildDetailEntity.allGuildIndicator == true)
                    this.entity.setupStatusGuildDetailEntity.allEpisodeIndicator == false ? this.getConfirmationAndSaveGuild("Are you sure you want to save to all guilds for the episodes?") : this.getConfirmationAndSaveGuild("Are you sure you want to save to all episodes in the season?");
                else if (this.entity.setupStatusGuildDetailEntity.allEpisodeIndicator == true && this.entity.setupStatusGuildDetailEntity.allGuildIndicator == false)
                    this.getConfirmationAndSaveGuild("Are you sure you want to save to all episodes in the season?");

                else this.saveGuildDetail();
            }
            else this.saveGuildDetail();
        }
        else {
            if (this.validateSave()) {
                this.entity.mode = "UpdateStatus";
                this.onClickSaveRecord(this.entity);
            }
        }
    }

    private getConfirmationAndSaveGuild(message) {
        this.showConfirmation(message).subscribe(result => {
            this.confirmResult = result;
            if (this.confirmResult.value)
                this.saveGuildDetail();
        })
    }

    public saveGuildDetail() {
        this.isLoading = true;
        this.entity.setupStatusGuildDetailEntity.guildStkRoleId = this.selectedRow.dataItem.guildStkRoleId;
        this.entity.mode = "UpdateGuildDetail";
        this.onClickSaveRecord(this.entity);
    }

    public postInsertUpdateGrid() {
        this.dialogTitle = this.flyOffMode = "";
        this.selectedRow = null;
        this.onReturn();
        this.close();
        this.getDetails(true);
    }

    public validateSave() {
        if (this.entity.selectedCoProductionType != 'No' && this.entity.stakeHolderName == null) {
            this.showMessage("Co-Prod With should have a value");
            return false;
        }
        else
            this.entity.stakeHolderName = this.entity.coProdStkRoleId = null;
        if (this.entity.selectedPriorityType == "TBD")
            this.entity.priorityCode = null;
        if (this.entity.selectedCoProductionType == "No")
            this.entity.coProductionCode = this.entity.coProdStkRoleId = null;
        if (this.entity.selectedObligationType == "TBD")
            this.entity.obligationCode = null;
        return true;
    }

    public onClickComplete() {
        if (this.entity.stakeHolderName == null && this.entity.selectedCoProductionType != "No") {
            this.showMessage("Co-Prod With should have a value");
            return;
        }
        this.showConfirmation('Are you sure you want to save to all episodes?').subscribe(result => {
            this.confirmResult = result;
            if (this.confirmResult.value) {
                this.entity.completeIndicator = 1;
                this.onClickSave();
            }
        })
    }

    public closeChild() {
        this.selectedRow = null;
        this.onReturn();
        this.close();
        this.flyOffMode = "";
    }

    GridModelObligation = [{ field: 'guildName', title: 'Guild', width: 100, filterable: true },
    { field: 'autoStatus', title: 'Auto Status', width: 100, filterable: true },
    { field: 'lastCalcDate', title: 'Last Calculation Date', width: 130, filterable: true, filter: "date", format: "{0:MM/dd/yyyy}" },
    { field: 'completeDate', title: 'Complete Date', width: 110, filterable: true, filter: "date", format: "{0:MM/dd/yyyy}" },
    { field: 'applicableMinAmount', title: 'Applicable Minimum Amount', width: 100, filterable: true, alignment: 'text-right', format: "#,0.00;(#,0.00)", filter: 'numeric' },
    { field: 'primetimeBaseAmount', title: 'Primetime Base', width: 100, filterable: true, alignment: 'text-right', format: "#,0.00;(#,0.00)", filter: 'numeric' }];

    GridModelEpisodes = [{ field: 'autoStatus2', title: 'Auto Status', width: 100, filterable: true },
    { field: 'episodes', title: 'Episodes', width: 100, filterable: true }];

    GridModelGuild = [{ field: 'r2MGroupCode', title: 'Release To Market', width: 100, filterable: true },
    { field: 'formulaCode', title: 'Formula', width: 100, filterable: true },
    { field: 'lastRevenueCalculated', title: 'Last Revenue Calc', width: 100, filterable: true },
    { field: 'lastRunCalculated', title: 'Last Run Calc', width: 100, filterable: true }];
}

class Entity {
    setupStatusGuildDetailEntity: SetupStatusGuildDetailEntity = new SetupStatusGuildDetailEntity();
}

class SetupStatusGuildDetailEntity {
    claim: Boolean = false;
    prePaid: Boolean = false;
    wgaRoyalty: Boolean = false;
    allGuildIndicator: Boolean = false;
    allEpisodeIndicator: Boolean = false;
}