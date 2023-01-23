import { Component, NgZone, ViewContainerRef, DoCheck, Renderer2, Renderer, ViewChild, Input } from '@angular/core';
import { Router } from '@angular/router';
import { DialogService } from "@progress/kendo-angular-dialog/dist/es/dialog/dialog.service";
import { ToastsManager, ToastOptions } from "ng2-toastr";
import { ParisDBService, AuthenticationService, AutocompleteService, FlyOffSearchService } from '../../../../providers/providers.component';
import { BaseComponent, ItemData, TreeNode } from "../../common/base.component";
import { ApiActionName, UserMessages, RevenueExpenseConstants, RevenueExpenseTableIndicator, TerritaryTypeConstants, SystemCodeConstants, RevenueExpenseTitleSeries, SystemFrequencySourceCodes } from "../../common/constants";
import { GlobalSettings } from "../../../config/global-settings";
import { DataSourceOriginSearchComponent } from "../../flyoffsearch/datasourceoriginsearch.component";
import { RevenueExpenseLicenseSearchComponent } from "../../flyoffsearch/revenueexpenselicensesearch.component";
import { GLSearchComponent } from "../../flyoffsearch/glsearch.component";
import { RevenueExpenseTitleSearchComponent } from "../../flyoffsearch/revenueexpensetitlesearch.component";

@Component({
    selector: 'revenueexpmid',
    template: require('./revenueexpmid.component.html')
})
export class RevenueExpMidComponent extends BaseComponent {
    AutoService: any;
    public localvariables: LocalVariables;
    private openDataOriginSourceSearch: boolean = false;
    private isOpenedSearch: boolean = false;
    private openLicenseSearch: boolean = false;
    private openTerritorySearch: boolean = false;
    private openGlSearch: boolean = false;
    private openTitleSearch: boolean = false;
    private controls: EnableDisableControls
    private flyOffMode: FlyoffMode;
    private flyOffTitle: string;
    private dataContainers: DataContainers;

    @Input('tableIndicator') tableIndicator: string = RevenueExpenseTableIndicator.Revenue;
    @Input('showFiscalDaySelection') showFiscalDaySelection: boolean = false;
    @Input('isAddMode') isAddMode: boolean = false;
    @Input('quantityType') quantityType: string ;
    @ViewChild(DataSourceOriginSearchComponent) dataSourceOriginSearchComponent;
    @ViewChild(RevenueExpenseLicenseSearchComponent) revenueExpenseLicenseSearchComponent;
    @ViewChild(GLSearchComponent) gLSearchComponent;
    @ViewChild(RevenueExpenseTitleSearchComponent) revenueExpenseTitleSearchComponent;

    constructor(public _router: Router, public aservice: AuthenticationService, public _message: DialogService, public toastr: ToastsManager, public vcr: ViewContainerRef, public toastrOptions: ToastOptions, private zone: NgZone, private globalSettings: GlobalSettings, public service: ParisDBService, private autoservice: AutocompleteService, private renderer: Renderer) {
        super(_router, aservice, _message, toastr, vcr, toastrOptions, service);
        this.isLoading = true;
        this.entity = new Entity();
        this.localvariables = new LocalVariables();
        this.controls = new EnableDisableControls();
        this.dataContainers = new DataContainers();
        this.fillAutoComplete();
    }

    ngOnInit() {
        this.enableDisableControl(this.tableIndicator);
    }

    private fillAutoComplete() {
        this.getMadeForMarketTypeList();
        this.getReleaseToMarketTypeList();
        this.getDistributionChannelTypeList();
        this.getTitleSeriesSelectionTypeList();
        this.getRevenueExpenseSortTypeList();
        this.getMeasureTypeList();
        this.getCalendarSourceList();
        this.getSourceFrequencyList();
    }

    private getMadeForMarketTypeList() {
        this.autoservice.GetListItemData({ ItemValue: RevenueExpenseConstants.MadeForMarketConstant }, ApiActionName.GetMarketList).subscribe(result => {
            this.dataContainers.madeForMarketTypeData = result.json();
            this.isLoading = false;
        }, errData => { this.isLoading = false; });
    }

    private getReleaseToMarketTypeList() {
        this.autoservice.GetListItemData({ ItemValue: RevenueExpenseConstants.ReleaseToMarketConstant }, ApiActionName.GetMarketList).subscribe(result => {
            this.dataContainers.releaseToMarketTypeData = result.json();
            this.isLoading = false;
        }, errData => { this.isLoading = false; });
    }

    private getDistributionChannelTypeList() {
        this.autoservice.GetListItemData({}, ApiActionName.GetDistributionChannelList).subscribe(result => {
            this.dataContainers.distributionChannelTypeData = result.json();
            this.isLoading = false;
        }, errData => { this.isLoading = false; });
    }

    private getTitleSeriesSelectionTypeList() {
        this.autoservice.GetListItemData({ ItemValue: this.tableIndicator }, ApiActionName.GetTitleSeriesSelectionTypeList).subscribe(result => {
            this.dataContainers.titleSeriesSelectionTypeData = result.json();
            this.setTitleSeriesSelectionDefaultValue();
        })
    }

    private onMadeForMarketTypeChange(value) {
        this.localvariables.selectedMadeForMarketData = this.getItemDataFromContainer(this.dataContainers.madeForMarketTypeData, value);
    }

    private onReleaseToMarketTypeChange(value) {
        this.localvariables.selectedReleaseToMarketData = this.getItemDataFromContainer(this.dataContainers.releaseToMarketTypeData, value);
    }

    private openDataSourceFlyoffSearch() {
        this.isOpenedSearch = true;
        this.flyOffMode = FlyoffMode.DataSource;
        this.flyOffTitle = UserMessages.SearchDataOriginCodes;
        this.openDataOriginSourceSearch = true;
    }

    private openLicensorFlyoffSearch() {
        this.isOpenedSearch = this.openLicenseSearch = true;
        this.flyOffMode = FlyoffMode.License;
        this.flyOffTitle = UserMessages.DataStagingLicenseSearch;
    }

    private clearLicensorFlyOffSearch(value) {
        this.localvariables.selectedLicensorSource = this.localvariables.selectedAddLicenseSrce = this.localvariables.selectedLicenseSrce = null;
    }

    private clearDataSourceOriginFlyOffSearch(value) {
        this.localvariables.selectedDataSource = this.localvariables.selectedDataSourceOrigin = null;
    }

    private openTerritoryFlyOffSearch() {
        this.localvariables.selectedTerritoryType = this.localvariables.selectedTerritoryName = null;
        this.isOpenedSearch = this.openTerritorySearch = true;
        this.flyOffMode = FlyoffMode.Territory;
        this.flyOffTitle = UserMessages.RevenueExpenseSearchTerritory;
    }

    private clearTerritoryFlyOffSearch(value) {
        this.localvariables.selectedTerritoryType = this.localvariables.selectedTerritoryName = null;
    }

    private openGLFlyOffSearch() {
        this.isOpenedSearch = this.openGlSearch = true;
        this.flyOffMode = FlyoffMode.GLSearch;
        this.flyOffTitle = UserMessages.GLSearch;
    }

    private closeSearch() {
        this.isOpenedSearch = false;
        switch (this.flyOffMode) {
            case FlyoffMode.DataSource: this.openDataOriginSourceSearch = false; break;
            case FlyoffMode.License: this.openLicenseSearch = false; break;
            case FlyoffMode.Territory: this.openTerritorySearch = false; break;
            case FlyoffMode.GLSearch: this.openGlSearch = false; break;
            case FlyoffMode.Title: this.openTitleSearch = false; break;
            default: break;
        }
        this.flyOffMode = FlyoffMode.None;
    }

    public enableDisableControl(value: string) {
        this.controls = new EnableDisableControls();
        this.tableIndicator = value;
        switch (value) {
            case RevenueExpenseTableIndicator.Revenue:
                this.controls.disableLicense = this.controls.disableDistributionChannel = true;
                break;
            case RevenueExpenseTableIndicator.ProdCast:
                this.controls.disableTerritoryType = this.controls.disableLicense = this.controls.disableDistributionChannel = this.controls.disableDataSourceOrigin = this.controls.disableReleaseToMarket = true;
                break;
            case RevenueExpenseTableIndicator.HomeVideo:
                this.controls.disableMadeForMarket = true;
                break;
            default: break;
        }
    }

    public enableDisableTitleTypeControl(value: string) {
        this.controls = new EnableDisableControls();
        switch (value) {
            case RevenueExpenseTitleSeries.Title || RevenueExpenseTitleSeries.Selection:
                this.controls.disableEpisode = this.controls.disableSeason = true;
                break;
            default: break;
        }
    }

    private clearGLFlyOffSearch() {
        this.localvariables.selectedGLSrc = this.localvariables.selectedGLDescription = null;
    }

    private flyoffOk() {
        this.isOpenedSearch = false;
        switch (this.flyOffMode) {
            case FlyoffMode.DataSource:
                if (!this.dataSourceOriginSearchComponent.isChildComponentRowSelected) {
                    this.showMessage(UserMessages.okselectRecord);
                    this.isOpenedSearch = true;
                    return;
                }
                else {
                    this.openDataOriginSourceSearch = false;
                    this.localvariables.selectedDataSource = this.localvariables.selectedDataSourceTemp;
                    this.localvariables.selectedDataSourceOrigin = this.localvariables.selectedDataSourceOriginTemp;
                    this.getInputfocusElem();
                }
                this.localvariables.selectedDataSourceTemp = null;
                this.localvariables.selectedDataSourceOriginTemp = null;
                break;
            case FlyoffMode.License:
                if (!this.revenueExpenseLicenseSearchComponent.isChildComponentRowSelected) {
                    this.showMessage(UserMessages.okselectRecord);
                    this.isOpenedSearch = true;
                    return;
                }
                else {
                    this.openLicenseSearch = false;
                    this.localvariables.selectedLicenseSrce = this.localvariables.selectedLicenseSrceTemp;
                    this.localvariables.selectedLicensorSource = this.localvariables.selectedLicensorSourceTemp;
                    this.getInputfocusElem();
                }
                this.localvariables.selectedLicenseSrceTemp = null;
                this.localvariables.selectedLicensorSourceTemp = null;
                break;
            case FlyoffMode.Territory:
                if (!this.localvariables.selectedTerritoryName) {
                    this.showMessage(UserMessages.SelectDestinationTerritoryError);
                    this.isOpenedSearch = true;
                    return;
                }
                else
                    this.openTerritorySearch = false;
                break;
            case FlyoffMode.GLSearch:
                if (!this.gLSearchComponent.isChildComponentRowSelected) {
                    this.showMessage(UserMessages.okselectRecord);
                    this.isOpenedSearch = true;
                    return;
                }
                else {
                    this.openGlSearch = false;
                    this.localvariables.selectedGLSrc = this.localvariables.selectedglsrcTemp;
                    this.localvariables.selectedGLDescription = this.localvariables.selectedGLDescriptionTemp;
                    this.getInputfocusElem();
                }
                this.localvariables.selectedglsrcTemp = null;
                this.localvariables.selectedGLDescriptionTemp = null;
                break;
            case FlyoffMode.Title:
                if (!this.revenueExpenseTitleSearchComponent.isChildComponentRowSelected) {
                    this.showMessage(UserMessages.okselectRecord);
                    this.isOpenedSearch = true;
                    return;
                }
                else {
                    this.openTitleSearch = false;
                    this.setProductDetailsFromTemp();
                    this.getInputfocusElem();
                }
                this.localvariables.selectedTitleTemp = null

                break;
            default:
        }
        this.flyOffMode = FlyoffMode.None;
    }

    private setProductDetailsFromTemp() {
        this.localvariables.selectedTitle = this.localvariables.selectedTitleTemp.dataItem.productTitle;
        this.localvariables.selectedProductId = this.localvariables.selectedTitleTemp.dataItem.productId;
        this.localvariables.genNumber = this.localvariables.selectedTitleTemp.dataItem.genNumber;
        this.localvariables.systemNumberId = this.localvariables.selectedTitleTemp.dataItem.systemNumberId;
        this.localvariables.systemProduct = this.localvariables.selectedTitleTemp.dataItem.systemProduct;
        this.localvariables.UPDNumber = this.localvariables.selectedTitleTemp.dataItem.updNumber;
        this.localvariables.pictureNumber = this.localvariables.selectedTitleTemp.dataItem.pictureNumber;
        if (this.localvariables.selectedTitleSeriesSelectionValue == "S") {
            this.localvariables.selectedProductId = this.localvariables.selectedTitleTemp.seriesdata.seriesProductId;
            this.localvariables.selectedTitle = this.localvariables.selectedTitleTemp.seriesdata.seriesTitle;
            this.localvariables.seasonProductId = this.localvariables.selectedTitleTemp.seriesdata.seasonProductId;
            this.localvariables.seasonTitle = this.localvariables.selectedTitleTemp.seriesdata.seasonTitle;
            this.localvariables.episodeProductId = this.localvariables.selectedTitleTemp.seriesdata.episodeProductId;
            this.localvariables.episodeTitle = this.localvariables.selectedTitleTemp.seriesdata.episodeTitle;
        }
        this.localvariables.selectedTitleTemp = null;
    }

    private onSelectClickflyoffGlCode(e) {
        this.localvariables.selectedglsrcTemp = e.dataItem.glSourceCode;
        this.localvariables.selectedGLDescriptionTemp = e.dataItem.glCode;
    }

    private ondblClickflyoffGlCode(e) {
        this.localvariables.selectedGLSrc = e.dataItem.glSourceCode;
        this.localvariables.selectedGLDescription = e.dataItem.glCode;
        this.isOpenedSearch = this.openGlSearch = false;
        this.getInputfocusElem();
    }

    private onDestinationRootNodeSelected(e) {
        this.localvariables.selectedTerritoryType = this.localvariables.selectedTerritoryName = e;
    }

    private onDestinationNodeClick(node: TreeNode) {
        this.getTerritoryTypeList(node.territoryTypeCode);
        this.localvariables.selectedTerritoryName = node.territoryName.replace(' (' + node.currentNode + ')', '').trim();
        this.getInputfocusElem();
    }

    private getTerritoryTypeList(territoryTypeCode: string) {
        this.autoservice.GetListItemData({ itemValue: 0, itemData: TerritaryTypeConstants.Type }, ApiActionName.GetTerritoryTypeLangList).subscribe(result => {
            this.localvariables.selectedTerritoryType = this.getItemDataFromContainer(result.json(), territoryTypeCode);
        }, errData => { });
    }

    private onSelectClickflyoffDataSource(e) {
        this.localvariables.selectedDataSourceTemp = e.dataItem.dataOriginSourceCode;
        this.localvariables.selectedDataSourceOriginTemp = e.dataItem.dataOriginDesc;
    }

    private ondblClickflyoffDataSource(e) {
        this.localvariables.selectedDataSource = e.dataItem.dataOriginSourceCode;
        this.localvariables.selectedDataSourceOrigin = e.dataItem.dataOriginDesc;
        this.isOpenedSearch = this.openDataOriginSourceSearch = false;
        this.getInputfocusElem();
    }

    private ondblClickLicenseSearchSearch(e) {
        this.localvariables.selectedLicenseSrce = this.localvariables.selectedLicensorSource = e.dataItem.licenseSourceCode;
        this.isOpenedSearch = this.openLicenseSearch = false;
        this.getInputfocusElem();
    }

    private onselLicenseSearchRow(e) {
        this.localvariables.selectedLicenseSrceTemp = this.localvariables.selectedLicensorSourceTemp = e.dataItem.licenseSourceCode;
    }

    private onTitleSeriesSelectionChange(value) {
        this.localvariables.selectedTitleSeriesSelectionData = this.getItemDataFromContainer(this.dataContainers.titleSeriesSelectionTypeData, value);
        this.localvariables.selectedTitleSeriesSelectionValue = value;
        this.enableDisableTitleTypeControl(value);
        this.resetTitleSeriesValues();
    }

    private resetTitleSeriesValues() {
        this.localvariables.genNumber = null;
        this.localvariables.systemNumberId = null;
        this.localvariables.systemProduct = null;
        this.localvariables.UPDNumber = null;
        this.localvariables.pictureNumber = null;
        this.localvariables.episodeProductId = null;
        this.localvariables.episodeTitle = null;
        this.localvariables.seasonProductId = null;
        this.localvariables.seasonTitle = null;
        this.localvariables.selectedTitle = null;
        this.localvariables.selectedProductId = null;
    }

    private setTitleSeriesSelectionDefaultValue() {
        this.localvariables.selectedTitleSeriesSelectionData = this.getFirstItemDataFromContainer(this.dataContainers.titleSeriesSelectionTypeData);
        this.localvariables.selectedTitleSeriesSelectionValue = this.getFirstItemValueFromContainer(this.dataContainers.titleSeriesSelectionTypeData);
        this.enableDisableTitleTypeControl(this.localvariables.selectedTitleSeriesSelectionValue);
    }

    private onselTitleSearchRow(e) {
        this.localvariables.selectedTitleTemp = e;
    }

    private ondblClickTitleSearch(e) {
        this.onselTitleSearchRow(e);
        this.setProductDetailsFromTemp();
        this.openTitleSearch = false;
        this.isOpenedSearch = false;
        this.getInputfocusElem();
    }

    private openTitleFlyoffSearch() {
        this.isOpenedSearch = this.openTitleSearch = true;
        this.flyOffMode = FlyoffMode.Title;
        this.flyOffTitle = UserMessages.DataStagingProductSearch;
    }

    private clearTitleFlyOffSearch(value) {
        this.resetTitleSeriesValues();
    }

    public resetSearch() {
        this.localvariables = new LocalVariables();
        this.setTitleSeriesSelectionDefaultValue();
        this.getRevenueExpenseSortTypeList();
        this.getMeasureTypeList();
    }

    private onSortTypeChange(value) {
        this.localvariables.selectedSortTypeValue = value;
        this.localvariables.selectedSortTypeData = this.getItemDataFromContainer(this.dataContainers.sortTypeData, value);
    }

    private onCalenderSourceChange(value) {
        this.localvariables.selectedcalendarSourceValue = value;
        this.localvariables.selectedcalendarSourceData = this.getItemDataFromContainer(this.dataContainers.calendarSourceTypeData, value);
    }

    private onSourceFrequencyChange(value) {
        this.localvariables.selectedSourceFrequencyValue = value;
        this.localvariables.selectedSourceFrequencyData = this.getItemDataFromContainer(this.dataContainers.sourceFrequencyTypeData, value);
    }

    private onMeasureTypeChange(value) {
        this.localvariables.selectedMeasureTypeValue = value;
        this.localvariables.selectedMeasureTypeData = this.getItemDataFromContainer(this.dataContainers.measureTypeData, value);
    }

    private getRevenueExpenseSortTypeList() {
        this.autoservice.GetListItemData({}, ApiActionName.GetRevenueExpenseSortTypeList).subscribe(result => {
            this.dataContainers.sortTypeData = result.json();
            this.localvariables.selectedSortTypeData = this.getFirstItemDataFromContainer(result.json())
            this.localvariables.selectedSortTypeValue = this.getFirstItemValueFromContainer(result.json())
        }, errData => { this.isLoading = false; });
    }

    private getMeasureTypeList() {
        this.autoservice.GetListItemData({ itemValue: RevenueExpenseConstants.MeasureConstant, itemData: SystemCodeConstants.MEAS_TYPE }, ApiActionName.GetSystemCodesList).subscribe(result => {
            this.dataContainers.measureTypeData = result.json();
            this.localvariables.selectedMeasureTypeData = this.getFirstItemDataFromContainer(result.json());
            this.localvariables.selectedMeasureTypeValue = this.getFirstItemValueFromContainer(result.json());
        }, errData => { this.isLoading = false; });
    }

    private onMeasureTypeCodeChange(value) {
        this.localvariables.selectedMeasureTypeCodeData = value ? this.getItemDataFromContainer(this.dataContainers.measureTypeData, value) : null;
    }

    private getCalendarSourceList() {
        this.autoservice.GetListItemData({ itemValue: SystemFrequencySourceCodes.CalendarSource, Sort: "2" }, ApiActionName.GetSystemCalendarSourceCodes).subscribe(result => {
            this.dataContainers.calendarSourceTypeData = result.json();
            this.localvariables.selectedcalendarSourceData = this.getFirstItemDataFromContainer(result.json());
            this.isLoading = false;
        }, errData => { this.isLoading = false; });
    }

    private getSourceFrequencyList() {
        this.autoservice.GetListItemData({ itemValue: SystemFrequencySourceCodes.SourceFrequency }, ApiActionName.GetSystemFrequencySourceCodes).subscribe(result => {
            this.dataContainers.sourceFrequencyTypeData = result.json();
            this.isLoading = false;
        }, errData => { this.isLoading = false; });
    }

    private onChangeFiscalDate(value) {
        this.localvariables.selectedFiscalDate = value;
        this.localvariables.selectedReportingDate = value;
    }

    private onClearFiscalDate() {
        this.localvariables.selectedFiscalDate = null;
        this.localvariables.selectedReportingDate = null;
    }

    private onChangeReportingDate(value) {
        this.localvariables.selectedReportingDate = value;
    }

    private onClearReportingDate() {
        this.localvariables.selectedReportingDate = null;
    }

    private onChangeOriginatingFiscalDate(value) {
        this.localvariables.selectedOriginatingFiscalDate = value;
    }

    private onClearOriginatingFiscalDate() {
        this.localvariables.selectedOriginatingFiscalDate = null;
    }

    public onClickReset() {
        this.onClickResetSearch(this.globalSettings, this.renderer);
        this.localvariables = new LocalVariables();
        this.fillAutoComplete();
    }
}

class Entity {
}

class LocalVariables {
    public selectedMadeForMarketData: string;
    public selectedReleaseToMarketData: string;
    public selectedDistributionChannelData: string;
    public selectedGLSrc: string;
    public selectedGLDescription: string;
    public selectedTerritoryType: string;
    public selectedTerritoryName: string;
    public selectedDataSource: string;
    public selectedDataSourceOrigin: string;
    public selectedLicenseSrce: string;
    public selectedLicensorSource: string;
    public selectedAddTerritoryName: string;
    public selectedAddLicenseSrce: string;
    public selectedAddMadeForMarketData: string;
    public selectedDataSourceTemp: string;
    public selectedDataSourceOriginTemp: string;
    public selectedLicenseSrceTemp: string;
    public selectedLicensorSourceTemp: string;
    public selectedglsrcTemp: string;
    public selectedGLDescriptionTemp: string;
    public selectedTitleSeriesSelectionData: string;
    public selectedTitleSeriesSelectionValue: string;
    public selectedSortTypeData: string;
    public selectedSortTypeValue: number;
    public selectedMeasureTypeData: string;
    public selectedMeasureTypeValue: string;
    public selectedMeasureTypeCodeData: string;
    public genNumber: number;
    public systemNumberId: string;
    public systemProduct: string;
    public UPDNumber: string;
    public pictureNumber: string;
    public episodeProductId: number;
    public episodeTitle: string;
    public seasonProductId: number;
    public seasonTitle: string;
    public selectedTitle: string;
    public selectedProductId: string;
    public selectedTitleTemp: any;
    public selectedcalendarSourceData: string;
    public selectedcalendarSourceValue: string;
    public selectedSourceFrequencyData: string;
    public selectedSourceFrequencyValue: string;
    public selectedFiscalDate: string = '';
    public selectedReportingDate: string = '';
    public selectedOriginatingFiscalDate: string = '';
    public dollars: number;
}

class EnableDisableControls {
    disableTerritoryType: boolean = false;
    disableLicense: boolean = false;
    disableDistributionChannel: boolean = false;
    disableDataSourceOrigin: boolean = false;
    disableMadeForMarket: boolean = false;
    disableReleaseToMarket: boolean = false;
    disableSeason: boolean = false;
    disableEpisode: boolean = false;
}

enum FlyoffMode {
    None = 0,
    DataSource = 1,
    License = 2,
    Territory = 3,
    GLSearch = 4,
    Title = 5
}

class DataContainers {
    madeForMarketTypeData: Array<ItemData>;
    releaseToMarketTypeData: Array<ItemData>;
    distributionChannelTypeData: Array<ItemData>;
    titleSeriesSelectionTypeData: Array<ItemData>;
    sortTypeData: Array<ItemData>;
    measureTypeData: Array<ItemData>;
    calendarSourceTypeData: Array<ItemData>;
    sourceFrequencyTypeData: Array<ItemData>;
}