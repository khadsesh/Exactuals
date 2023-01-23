import { Component, Renderer, Output, EventEmitter, ViewContainerRef, Router, Input, ViewChild, ElementRef } from '../angular.component';
import { ItemData, ItemDataInteger } from './base.component';
import { Formats, SearchSetting, UserMessages, SystemCodeConstants, ApiActionName, ProductDetailConstant } from './constants';
import { ParisDBService, AuthenticationService, AutocompleteService } from '../../../providers/providers.component';
import { ToastsManager, ToastOptions } from 'ng2-toastr/ng2-toastr';
import { SelectableSettings, CheckableSettings, DialogService } from "../kendo.component";
import { BaseTreeComponent } from './basetree.component';
import { forkJoin } from 'rxjs/observable/forkJoin';
import { GlobalSettings } from '../../config/global-settings';

@Component({
    selector: 'productsearchdetail',
    templateUrl: './productsearchdetail.component.html',
    host: {
        '(window:resize)': 'onWindowResize($event)',
        '(click)': 'autoResizeDataContainers()'
    }
})

export class ProductSearchDetailComponent extends BaseTreeComponent {
    private isExactSearch: boolean = false;
    private autoDataSource: AutoDataSource;
    private clickType: string;
    @Output('onSelProductSearchRow')
    onSelProductSearchRow = new EventEmitter<any>();
    @Output('ondblClickProductSearchRow')
    ondblClickProductSearchRow = new EventEmitter<any>();
    @Input('calledFrom') calledFrom;

    public checkableSetting: CheckableSettings = { checkChildren: false, enabled: false, checkParents: false }

    constructor(public service: ParisDBService, public AutoService: AutocompleteService, public _router: Router, public _message: DialogService, public aservice: AuthenticationService, private renderer: Renderer, vcr: ViewContainerRef, public toastr: ToastsManager, public toastrOptions: ToastOptions, private globalSettings: GlobalSettings) {
        super(_router, aservice, _message, toastr, vcr, toastrOptions, service);
        this.isLoading = true;
        this.entity = new Entity();
        this.treeEntity = new TreeEntity();
        this.searchModel = new searchContext();
        this.searchModel.selectedViewTypeData = 'Hierarchical';
        this.searchModel.ResultViewType = 2;
        this.autoDataSource = new AutoDataSource();
    }

    private ngOnInit() {
        this.controllerName = ProductConstant.ControllerName;
        this.fillAutoComplete();
    }

    onWindowResize(event) {
        this.calGridHeight();
        this.calTreeHeight();
    }

    private calGridHeight() {
        if (this.topResultCtrlElementView != undefined) {
            const prntH = this.topResultCtrlElementView.nativeElement.closest(".minHeight").offsetHeight;
            setTimeout(() => {
                this.splitHeight = prntH - (this.topResultCtrlElementView.nativeElement.offsetHeight + 20);
                this.config.height = this.splitAreaHeightElem.nativeElement.offsetHeight - 50;
            }, 100);
        }
    }

    private calTreeHeight() {
        if (this.topResultCtrlElementView != undefined) {
            const prntH = this.topResultCtrlElementView.nativeElement.closest(".minHeight").offsetHeight;
            setTimeout(() => {
                this.splitHeight = prntH - (this.topResultCtrlElementView.nativeElement.offsetHeight + 20);
                this.treeViewHeight = this.splitAreaHeightElem.nativeElement.offsetHeight - 50;
            }, 100);
        }
    }

    private searchProductDetail() {
        if (this.searchModel.ResultViewType == 1) {
            this.controllerName = ProductConstant.ControllerName;
            this.getGridData(this.searchModel);
        }
        else {
            this.controllerName = ProductConstant.ControllerNameForTree;
            this.GetTreeData(this.searchModel);
        }
    }

    public postLoadGridData() {
        this.autoResizeDataContainers();
    }

    public postGetTreeData() {
        if (!this.treeEntity.treeNodes || (this.treeEntity.treeNodes && this.treeEntity.treeNodes.length == 0))
            this.treeEntity.treeNodes.push({ nodeDescription: "No Records Matched" });
        this.autoResizeDataContainers();
    }

    public processGridResultBeforeLoadData() {
        if (this.GridResult)
            this.GridResult.forEach((d) => {
                if (d.expirationDate != null)
                    d.expirationDate = new Date(this.datePipe.transform(d.expirationDate, Formats.DateFormat));
                if (d.effectiveDate != null)
                    d.effectiveDate = new Date(this.datePipe.transform(d.effectiveDate, Formats.DateFormat));
                if (d.photoBeginDate != null)
                    d.photoBeginDate = new Date(this.datePipe.transform(d.photoBeginDate, Formats.DateFormat));
            });
    }

    private onClickSearch() {
        if (!this.togglePanel.showAdvancedSearch)
            this.searchModel.EpisodeTitle = this.searchModel.ProductTypeCode = this.searchModel.PPCNumber = '';
        if (this.ValidateSearch())
            this.showMessage(UserMessages.ProductSearchError);
        else {
            if (this.searchModel.SeasonDescription != null && this.searchModel.SeasonDescription.trim().length > 0 && this.searchModel.SeasonDescription.trim().length < SearchSetting.MinimumLettersForSearch)
                this.showMessage(UserMessages.SearchMinLengthError);
            else {
                this.collapseAdvanceSearch();
                this.gridData = this.treeEntity.treeNodes = this.GridResult = null;
                this.entity = new Entity();
                this.isExactSearch = this.searchModel.SearchType == SearchSetting.Exact ? true : false;
                this.onReturn();
                this.searchProductDetail();
            }
        }
    }

    private ValidateSearch(): boolean {
        return (this.searchModel.MPMNumber == null || this.searchModel.MPMNumber.trim() == '') && (this.searchModel.SeriesDescription == null || this.searchModel.SeriesDescription.trim() == "") && (this.searchModel.SeasonDescription == null || this.searchModel.SeasonDescription == undefined || this.searchModel.SeasonDescription.trim() == "") && (this.searchModel.EpisodeTitle == null || this.searchModel.EpisodeTitle.trim() == "") && (this.searchModel.PPCNumber == null || this.searchModel.PPCNumber.trim() == "")
    }

    private toggleAdvanceSearch() {
        this.SetSpliterHeight(this.windowCurrentHeight);
    }

    private onSearchTypeChange(value) {
        this.searchModel.SearchType = value;
        this.searchModel.selectedSearchTypeData = this.getItemDataFromContainer(this.autoDataSource.searchTypeData, value);
    }

    private onProductTitleChange(value) {
        this.searchModel.SeasonDescription = value;
    }

    private onProductTitleFilter(value) {
        if (value.trim().length >= 3) {
            this.searchModel.SeasonDescription = value.trim();
            this.getProductTitleList();
        }
    }

    private onReportTypeChange(value) {
        this.searchModel.ReportGroupCode = value;
        this.searchModel.selectedReportTypeData = this.getItemDataFromContainer(this.autoDataSource.reportTypeData, value == '' ? null : value);
    }

    private onviewTypeChange(value) {
        this.searchModel.ResultViewType = value;
        this.searchModel.selectedViewTypeData = this.getItemDataFromContainer(this.autoDataSource.viewTypeData, value);
    }

    private onProductTypeChangeSearch(value) {
        this.searchModel.selectedproductTypeData = '';
        for (let prod of value)
            this.searchModel.selectedproductTypeData = this.searchModel.selectedproductTypeData + <string>prod.itemValue + ",";
        this.searchModel.ProductTypeCode = this.searchModel.selectedproductTypeData.replace(/,\s*$/, '');
    }

    private onSelectrow(e) {
        this.clickType = "single";
        this.onSelectGridRow(e);
        if (this.calledFrom != "ResCommonProductSearch")
            this.onSelProductSearchRow.emit(e);
    }

    private ondblClickrow(e) {
        if (this.calledFrom == "ResCommonProductSearch") {
            this.clickType = "double";
            this.getGridSelectedRecord({ ProductId: e.dataItem.productId, calledFrom: this.calledFrom });
        }
        else
            this.ondblClickProductSearchRow.emit(e);
    }

    public postonSelectGridRow(e) {
        this.getGridSelectedRecord({ ProductId: this.entity.productId, calledFrom: this.calledFrom });
    }

    public postSelectedRecord() {
        this.entity.photoEndDate = this.ConvertToDateFormat(this.entity.formatedPhotoEndDate);
        this.entity.photoBeginDate = this.ConvertToDateFormat(this.entity.formatedPhotoBeginDate);
        this.entity.productTypeData = this.getItemDataFromContainer(this.autoDataSource.productTypeData, this.entity.formatedProductTypeCode);
        this.searchModel.coProductionRadio = '';
        if (this.entity.jointVentureIndex)
            this.searchModel.coProductionRadio = this.searchModel.jointVentureReadOnlyVariable;
        if (this.entity.coProductionIndex)
            this.searchModel.coProductionRadio = this.searchModel.coProductionReadOnlyVariable;
        if (this.calledFrom == "ResCommonProductSearch") {
            this.entity.formatedAnswerPrintDate ? this.entity.formatedAnswerPrintDate = this.ConvertToStringDateFormatFullLength(this.ConvertToDateFormat(this.entity.formatedAnswerPrintDate)) : null;
            this.entity.formatedEffectiveDate ? this.entity.formatedEffectiveDate = this.ConvertToStringDateFormatFullLength(this.ConvertToDateFormat(this.entity.formatedEffectiveDate)) : null;
            this.entity.formatedExpirationDate ? this.entity.formatedExpirationDate = this.ConvertToStringDateFormatFullLength(this.ConvertToDateFormat(this.entity.formatedExpirationDate)) : null;
            this.entity.pickUpDate ? this.entity.pickUpDate = this.ConvertToStringDateFormatFullLength(this.ConvertToDateFormat(this.entity.pickUpDate)) : null;
            this.clickType == "single" ? this.onSelProductSearchRow.emit({ dataItem: this.entity }) : this.ondblClickProductSearchRow.emit({ dataItem: this.entity });
        }
    }

    private onTreeNodeSelect(e) {
        if (e.dataItem.productId) {
            this.clickType = "single";
            this.getGridSelectedRecord({ ProductId: e.dataItem.productId, calledFrom: this.calledFrom });
            this.setTogglePanel(true, true, false);
            this.ChangePanSizeToHalf();
            this.onSelProductSearchRow.emit(e);
        }
    }

    private onClickReset() {
        this.onClickResetSearch(this.globalSettings, this.renderer);
        this.entity = this.treeEntity.treeNodes = null;
        this.searchModel = new searchContext();
        this.searchModel.selectedViewTypeData = 'Hierarchical';
        this.searchModel.selectedReportTypeData = ProductDetailConstant.All;
        this.autoDataSource.productTitleData = new Array<ItemDataInteger>();
        this.autoDataSource.mpmNumberListData = new Array<ItemData>();
        this.autoDataSource.familyTitleListData = new Array<ItemData>();
        this.autoDataSource.issueTitleListData = new Array<ItemData>();
        this.autoDataSource.ppcNumberListData = new Array<ItemData>();
        this.searchModel.ResultViewType = this.getItemValueFromContainer(this.autoDataSource.viewTypeData, this.searchModel.selectedViewTypeData);
        this.searchModel.ReportGroupCode = this.autoDataSource.reportTypeData.find(i => i.itemData.trim() == this.searchModel.selectedReportTypeData.trim()).itemValue;
        this.searchModel.SearchType = this.getItemValueFromContainer(this.autoDataSource.searchTypeData, this.searchModel.selectedSearchTypeData);
        this.searchModel.ProductTypeCode = this.searchModel.selectedproductTypeData ? this.searchModel.selectedproductTypeData.replace(/,\s*$/, '') : null;
        this.onSelProductSearchRow.emit(null);
    }

    private collapseAdvanceSearch() {
        if (
            (this.searchModel.EpisodeTitle != null && this.searchModel.EpisodeTitle.trim() != '') ||
            (this.searchModel.ProductTypeCode != null && this.searchModel.ProductTypeCode.trim() != '') ||
            this.searchModel.ShowIndex != 'A')
            this.togglePanel.showAdvancedSearch = true;
        else {
            this.togglePanel.showAdvancedSearch = false;
            setTimeout(() => { this.SetSpliterHeight(window.innerHeight); });
        }
    }

    private closeChild() {
        this.close();
        if (this.selectedRow)
            this.onSelectrow(this.selectedRow);
    }

    private fillAutoComplete() {
        forkJoin([this.AutoService.GetListItemData({ itemValue: 0, itemData: ProductConstant.SEARCH_TYPE }, ApiActionName.GetSystemCodeList),
        this.AutoService.GetListItemData(null, ApiActionName.GetReportList),
        this.AutoService.GetListItemData({ itemData: SystemCodeConstants.PRODUCT_TYPE, sortOrder: 1 }, ApiActionName.GetSystemCodeNetList)]).subscribe(results => {
            this.autoDataSource.searchTypeData = results[0].json();
            this.autoDataSource.reportTypeData = results[1].json();
            this.autoDataSource.productTypeData = results[2].json();
            this.searchModel.SearchType = this.getItemValueFromContainer(this.autoDataSource.searchTypeData, this.searchModel.selectedSearchTypeData);
            this.isLoading = false;
        }, errData => { this.isLoading = false });
    }

    private getProductTitleList() {
        this.AutoService.GetListItemData({ itemValue: SearchSetting.MaxNumofRecsforProductAutocomplete, itemData: this.searchModel.SeasonDescription }, ApiActionName.GetProductTitleList).subscribe(result => {
            result.json().message.status ? this.autoDataSource.productTitleData = result.json().entityList : this.showMessage(result.json().message.lastUserMessage);
        }, errData => { this.isLoading = false; });
    }

    private getAllNodeIdToExpand(node) {
        this.treeEntity.expandedKeys.push(node.myIndex);
        if (node.childNodes)
            node.childNodes.forEach((d) => {
                this.treeEntity.expandedKeys.push(d.myIndex);
                this.getAllNodeIdToExpand(d);
            });
    }

    private onClickExpandTree(status) {
        this.treeEntity.expandAllNodes = status;
        this.treeEntity.expandedKeys = [];
        if (this.treeEntity.expandAllNodes) {
            this.treeEntity.treeNodes.forEach((d) => {
                this.getAllNodeIdToExpand(d);
            });
        }
    }

    public onChangeAutocomplete(value, source) {
        switch (source) {
            case "mpmNumberListData":
                this.searchModel.MPMNumber = value;
                break;
            case "familyTitleListData":
                this.searchModel.SeriesDescription = value;
                break;
            case "issueTitleListData":
                this.searchModel.EpisodeTitle = value;
                break;
            case "ppcNumberListData":
                this.searchModel.PPCNumber = value;
                break;
            default: break;
        }
    }

    public onFilterAutocomplete(value, source) {
        switch (source) {
            case "mpmNumberListData":
                if (value.trim().length >= 2)
                    this.getMPMNumberList(value.trim());
                break;
            case "familyTitleListData":
                if (value.trim().length >= 2)
                    this.getFamilyTitleList(value.trim());
                break;
            case "issueTitleListData":
                if (value.trim().length >= 2)
                    this.getIssueTitleList(value.trim());
                break;
            case "ppcNumberListData":
                if (value.trim().length >= 2)
                    this.getPPCNumberList(value.trim());
                break;
            default: break;
        }
    }

    private getMPMNumberList(value) {
        this.AutoService.GetListItemData({ itemValue: SearchSetting.MaxNumofRecsforProductAutocomplete, itemData: value }, ApiActionName.GetMPMNumberList).subscribe(result => {
            result.json().message.status ? this.autoDataSource.mpmNumberListData = result.json().entityList : this.showMessage(result.json().message.lastUserMessage);
        }, errData => { this.isLoading = false; });
    }

    private getFamilyTitleList(value) {
        this.AutoService.GetListItemData({ itemValue: SearchSetting.MaxNumofRecsforProductAutocomplete, itemData: value }, ApiActionName.GetFamilyTitleList).subscribe(result => {
            result.json().message.status ? this.autoDataSource.familyTitleListData = result.json().entityList : this.showMessage(result.json().message.lastUserMessage);
        }, errData => { this.isLoading = false; });
    }

    private getIssueTitleList(value) {
        this.AutoService.GetListItemData({ itemValue: SearchSetting.MaxNumofRecsforProductAutocomplete, itemData: value }, ApiActionName.GetIssueTitleList).subscribe(result => {
            result.json().message.status ? this.autoDataSource.issueTitleListData = result.json().entityList : this.showMessage(result.json().message.lastUserMessage);
        }, errData => { this.isLoading = false; });
    }

    private getPPCNumberList(value) {
        this.AutoService.GetListItemData({ itemValue: SearchSetting.MaxNumofRecsforProductAutocomplete, itemData: value }, ApiActionName.GetPPCNumberList).subscribe(result => {
            result.json().message.status ? this.autoDataSource.ppcNumberListData = result.json().entityList : this.showMessage(result.json().message.lastUserMessage);
        }, errData => { this.isLoading = false; });
    }

    GridModel = [{ field: 'productTitle', title: 'Product Title', width: 270, filterable: true, },
    { field: 'photoBeginDate', title: 'Photo Date', width: 150, filterable: true, filter: "date", format: "{0:MM/dd/yyyy}" },
    { field: 'effectiveDate', title: 'Eff Date', width: 150, filterable: true, filter: "date", format: "{0:MM/dd/yyyy}" },
    { field: 'expirationDate', title: 'Exp Date', width: 150, filterable: true, filter: "date", format: "{0:MM/dd/yyyy}" },
    { field: 'familyMpmNumber', title: 'MPM Family', width: 100, filterable: true, },
    { field: 'productMpmNumber', title: 'MPM Product', width: 100, filterable: true, },
    { field: 'issueMpmNumber', title: 'MPM Issue', width: 100, filterable: true, hidden: this.isExactSearch },
    { field: 'episodeNumber', title: 'MPM Issue', width: 100, filterable: true, hidden: !this.isExactSearch }];
}

class Entity { }

class searchContext {
    MPMNumber: string = ''; SeriesDescription: string = ''; SeasonDescription: string = ''; EpisodeTitle: string = '';
    ProductTypeCode: string = ''; PPCNumber: string = ''; ShowIndex: string = 'A';
    ReportGroupCode: string = ''; ResultViewType = 1;
    selectedViewTypeData: string = 'Hierarchical';
    selectedReportTypeData: string = 'All'; selectedSearchTypeData: string = 'Contains';
    selectedproductTypeData: string; coProductionRadio: string;
    coProductionReadOnlyVariable: string = 'coProduction';
    jointVentureReadOnlyVariable: string = 'jointVenture';
};

const ProductConstant = {
    Grid: "Grid", Hierarchical: "Hierarchical",
    panSize: 95, nodeHeight: 23,
    SEARCH_TYPE: "SEARCH_TYPE", ControllerName: "ProductSearch", ControllerNameForTree: "ProductSearchTree",
    ShowIndexA: "A"
}

class AutoDataSource {
    viewTypeData: Array<ItemDataInteger> = [{ itemData: ProductConstant.Grid, itemValue: 1 }, { itemData: ProductConstant.Hierarchical, itemValue: 2 }];
    searchTypeData: Array<ItemDataInteger>;
    reportTypeData: Array<ItemDataInteger>;
    productTitleData: Array<ItemDataInteger>;
    productTypeData: Array<ItemDataInteger>;
    mpmNumberListData: Array<ItemData>;
    familyTitleListData: Array<ItemData>;
    issueTitleListData: Array<ItemData>;
    ppcNumberListData: Array<ItemData>;
}

class TreeEntity {
    expandAllNodes: boolean = false;
    expandedKeys: any[] = [];
    selectedKeys: any[] = [];
    treeNodes: any[];
    selection: SelectableSettings = { mode: 'single' };
}