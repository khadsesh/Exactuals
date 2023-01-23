import { Component, ViewContainerRef, Router, ViewChild, NgZone } from '../../angular.component';
import { DialogService } from '../../kendo.component';
import { BaseComponent, ItemData } from '../../common/base.component';
import { ParisDBService, AuthenticationService, AutocompleteService } from '../../../../providers/providers.component';
import { GlobalSettings } from '../../../config/global-settings';
import { ToastsManager, ToastOptions } from 'ng2-toastr/ng2-toastr';
import { ApiActionName, UserMessages } from '../../common/constants';
import { forkJoin } from 'rxjs/observable/forkJoin';

@Component({
    selector: 'pictureanalysisfiltersincludeexclude',
    templateUrl: './pictureanalysisfiltersincludeexclude.component.html',
    host: { '(window:resize)': 'onWindowResize($event)' }
})

export class PictureAnalysisFiltersIncludeExcludeComponent extends BaseComponent {
    @ViewChild('pdf') pdf;
    private filterId: number;
    private filterDescription: string;
    private filterExcludeId: number;
    private flyOffMode: any = '';
    private flyOffTitle: string = '';
    private tempFlyOffData: any;
    private autoDataSource: AutoDataSource;

    constructor(public _router: Router, public aservice: AuthenticationService, public _message: DialogService, public toastr: ToastsManager, public vcr: ViewContainerRef, public toastrOptions: ToastOptions, private globalSettings: GlobalSettings, public service: ParisDBService, public zone: NgZone, private autoservice: AutocompleteService) {
        super(_router, aservice, _message, toastr, vcr, toastrOptions, service);
        this.isLoading = true;
        this.entity = new Entity();
        this.autoDataSource = new AutoDataSource();
    }

    ngOnInit() {
        this.setWindowAccessId(this.globalSettings);
        this.SetSpliterHeight(window.innerHeight);
        this.setEntity();
        this.fillAutocomplete();
    }

    ngDoCheck() {
        this.config.height = this.setGridViewHeight(50);
    }

    private setEntity() {
        let metaData = localStorage.getItem("pictureAnalysisFiltersMetaData") ? JSON.parse(localStorage.getItem("pictureAnalysisFiltersMetaData")) : null;
        this.filterId = metaData ? metaData.filterId : null;
        this.filterDescription = metaData ? metaData.filterDescription : null;
        localStorage.removeItem("pictureAnalysisFiltersMetaData");
    }

    private fillAutocomplete() {
        forkJoin([
            this.autoservice.GetListItemData({ ItemData: null, ItemValue: 2 }, ApiActionName.GetMarketGroupList),
            this.autoservice.GetListItemData({ ItemData: 'COLL_TYPE', ItemValue: 1 }, ApiActionName.GetMarketSystemCodeDescriptionList),
            this.autoservice.GetListItemData({ ItemData: 'REV_TYPE', ItemValue: 1 }, ApiActionName.GetMarketSystemCodeDescriptionList),
            this.autoservice.GetListItemData({ ItemData: null, ItemValue: null }, ApiActionName.GetDistributionChannelList),
            this.autoservice.GetListItemData({ ItemData: null, ItemValue: null }, ApiActionName.GetFinancialSourcesList),
            this.autoservice.GetListItemData({ ItemData: null, ItemValue: null }, ApiActionName.GetLabelList),
            this.autoservice.GetListItemData({}, ApiActionName.GetSalesCategoryList),
            this.service.SearchData({ filterId: this.filterId }, this.controllerName),
        ]).subscribe(results => {
            this.autoDataSource.marketGroupList = results[0].json();
            this.autoDataSource.collectionTypeList = results[1].json();
            this.autoDataSource.revenueTypeList = results[2].json();
            this.autoDataSource.distChannelList = results[3].json();
            this.autoDataSource.financialSourcesList = results[4].json();
            this.autoDataSource.labelList = results[5].json();
            this.autoDataSource.salesCategoryList = results[6].json();
            this.bindGrid(results[7]);
            this.isLoading = false;
        }, errData => { this.isLoading = false });
    }

    private gridSearch() {
        this.getGridData({ filterId: this.filterId });
    }

    private onMarketGroupTypeChange(value) {
        this.entity.r2mGroupCode = value ? value : null;
        this.entity.r2mGroupDescription = value ? this.getItemData(this.autoDataSource.marketGroupList, value, null) : null;
    }

    private onCollectionTypeChange(value) {
        this.entity.collectionTypeCode = value ? value : null;
        this.entity.collectionTypeDescription = value ? this.getItemData(this.autoDataSource.collectionTypeList, value, null) : null;
    }

    private onRevenueTypeChange(value) {
        this.entity.revenueTypeCode = value ? value : null;
        this.entity.revenueTypeDescription = value ? this.getItemData(this.autoDataSource.revenueTypeList, value, null) : null;
    }

    private onDistChannelTypeChange(value) {
        this.entity.distChannelId = value ? value : null;
        this.entity.distChannelDescription = value ? this.getItemData(this.autoDataSource.distChannelList, value, null) : null;
    }

    private onSalesCategoryTypeChange(value) {
        this.entity.salesCategoryCode = value ? value : null;
        this.entity.salesCategoryDescription = value ? this.getItemData(this.autoDataSource.salesCategoryList, value, null) : null;
    }

    private onFinancialSourcesTypeChange(value) {
        this.entity.sourceCode = value ? value : null;
        this.entity.sourceDescription = value ? this.getItemData(this.autoDataSource.financialSourcesList, value, null) : null;
    }

    private onLabelTypeChange(value) {
        this.entity.labelCode = value ? value : null;
        this.entity.labelDescription = value ? this.getItemData(this.autoDataSource.labelList, value, null) : null;
    }

    private onVideoChange(value) {
        this.entity.labelCode = null;
        this.entity.labelDescription = null;
        this.entity.dataOriginSourceCode = null;
        this.entity.dataOriginDescription = null;
        this.entity.dataOriginCode = null;
        this.entity.collectionTypeCode = null;
        this.entity.collectionTypeDescription = null;
        this.entity.revenueTypeCode = null;
        this.entity.revenueTypeDescription = null;
        this.entity.distChannelId = null;
        this.entity.distChannelDesription = null;
        this.entity.videoIndicator = value ? 1 : 0;
    }

    private onClickAdd() {
        this.entity = new Entity();
        this.entity.filterId = this.filterId;
        this.onClickAddRecord();
    }

    public postonSelectGridRow(e) {
        this.postSelectGridRow(e);
    }

    public postonDoubleClickGridRow(e) {
        this.postSelectGridRow(e);
    }

    private postSelectGridRow(e) {
        this.filterExcludeId = this.entity.filterExcludeId;
        this.getGridSelectedRecord({ filterExcludeId: this.entity.filterExcludeId });
    }

    public postSelectedRecord() {
        this.entity.filterId = this.filterId;
        this.entity.filterExcludeId = this.filterExcludeId;
        this.entity.r2mGroupDescription = this.entity.r2mGroupCode ? this.getItemData(this.autoDataSource.marketGroupList, this.entity.r2mGroupCode, null) : null;
        this.entity.collectionTypeDescription = this.entity.collectionTypeCode ? this.getItemData(this.autoDataSource.collectionTypeList, this.entity.collectionTypeCode, null) : null;
        this.entity.revenueTypeDescription = this.entity.revenueTypeCode ? this.getItemData(this.autoDataSource.revenueTypeList, this.entity.revenueTypeCode, null) : null;
        this.entity.distChannelDescription = this.entity.distChannelId ? this.getItemData(this.autoDataSource.distChannelList, this.entity.distChannelId, null) : null;
        this.entity.salesCategoryDescription = this.entity.salesCategoryCode ? this.getItemData(this.autoDataSource.salesCategoryList, this.entity.salesCategoryCode, null) : null;
        this.entity.sourceDescription = this.entity.sourceCode ? this.getItemData(this.autoDataSource.financialSourcesList, this.entity.sourceCode, null) : null;
        this.entity.labelDescription = this.entity.labelCode ? this.getItemData(this.autoDataSource.labelList, this.entity.labelCode, null) : null;
    }

    private onClickSave() {
        if (this.entity.includeIndicator != 0 && this.entity.includeIndicator != 1) {
            this.showMessage("Please indicate either Include or Exclude");
            return;
        }
        if (this.entity.videoIndicator && this.entity.r2mGroupCode.slice(0, 2) != 'HV') {
            this.showMessage("Market Group has to be Home Video when adding a Home Video Include/Exclude").subscribe(result => {
                this.setFocusAfterValidation("marketGroup");
            });
            return;
        }
        this.onClickSaveRecord(this.entity);
    }

    public postInsertUpdateGrid() {
        this.gridSearch();
    }

    public postonDeleteGridRow() {
        this.gridSearch();
    }

    private closeChild() {
        this.close();
        if (this.selectedRow)
            this.onSelectGridRow(this.selectedRow);
    }

    private closeSearch() {
        this.flyOffMode = "";
        this.flyOffTitle = "";
        this.tempFlyOffData = null;
    }

    private openFlyoffSearch(mode) {
        this.flyOffMode = mode;
        switch (this.flyOffMode) {
            case "Territory":
                this.flyOffTitle = "Search Territory";
                break;
            case "License Source":
                this.flyOffTitle = "Search Data Origin Codes";
                break;
            default: break;
        }
    }

    private onClickflyoff(e) {
        this.tempFlyOffData = e;
    }

    private ondblClickflyoff(e) {
        switch (this.flyOffMode) {
            case "Territory":
                this.entity.territoryCode = e.territoryCode ;
                this.entity.shortName = e.territoryName;
                break;
            case "License Source":
                this.entity.dataOriginSourceCode = e.dataItem.dataOriginSourceCode;
                this.entity.dataOriginDescription = e.dataItem.dataOriginDesc;
                this.entity.dataOriginCode = e.dataItem.dataOriginCode;
                break;
            default: break;
        }
        this.getInputfocusElem();
        this.closeSearch();
    }

    private onFlyOffOk() {
        if (!this.tempFlyOffData) {
            this.showMessage(UserMessages.okselectRecord);
            return;
        }
        this.ondblClickflyoff(this.tempFlyOffData);
    }

    public postClearFlyOffSearch(source) {
        switch (source) {
            case "Territory":
                this.entity.territoryCode = this.entity.setupStmtIncludeExcludeEntity.shortName = null;
                break;
            case "License Source":
                this.entity.dataOriginSourceCode = null;
                this.entity.dataOriginDescription = null;
                this.entity.dataOriginCode = null;
                break;
            default: break;
        }
    }

    private onClickBack() {
        this.globalSettings.currentScreen.routelink = "/participation/pict-analysis-filters";
        this.navigateToParentChildPage(this.globalSettings, this.zone);
    }

    private onClickReport() {
        this.pdf.saveAs('IncludeExcludeReport.pdf');
    }

    private checkFormValid(): boolean {
        if (this.entity.videoIndicator)
            return (!this.entity.excludeDescription || !this.entity.r2mGroupCode || this.disableSaveButton);
        else
            return (!this.entity.excludeDescription || this.disableSaveButton);
    }

    GridModel = [
        { field: 'includeType', title: 'Type', width: 80, filterable: true },
        { field: 'excludeDescription', title: 'Description', width: 100, filterable: true, },
        { field: 'detail', title: 'Details', width: 300, filterable: true }];
}

class Entity {
    filterId: number;
    filterExcludeId: number;
    includeIndicator: number;
    excludeDescription: string;
    r2mGroupCode: string;
    r2mGroupDescription: string;
    territoryCode: string;
    shortName: string;
    sourceCode: string;
    sourceDescription: string;
    videoIndicator: number = 0;
    labelCode: string;
    labelDescription: string;
    dataOriginSourceCode: string;
    dataOriginDescription: string;
    dataOriginCode: string;
    collectionTypeCode: number;
    collectionTypeDescription: string;
    revenueTypeCode: number;
    revenueTypeDescription: string;
    distChannelId: number;
    distChannelDescription: string;
    salesCategoryCode: number;
    salesCategoryDescription: string;
}

class AutoDataSource {
    marketGroupList: Array<ItemData>;
    collectionTypeList: Array<ItemData>;
    revenueTypeList: Array<ItemData>;
    distChannelList: Array<ItemData>;
    financialSourcesList: Array<ItemData>;
    labelList: Array<ItemData>;
    salesCategoryList: Array<ItemData>;
}