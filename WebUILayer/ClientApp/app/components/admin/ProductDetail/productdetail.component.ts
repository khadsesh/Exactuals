import { Component, Inject, ViewEncapsulation, NgZone, AfterViewInit, ViewContainerRef, ElementRef, ViewChild, DoCheck, Renderer, OnDestroy } from '@angular/core';
import { Router, ActivatedRoute } from '@angular/router';
import { DatePipe } from '@angular/common';
import { GroupDescriptor, process, State } from '@progress/kendo-data-query';
import { GridComponent, GridDataResult, DataStateChangeEvent } from '@progress/kendo-angular-grid';
import { TreeModule, TREE_ACTIONS, KEYS, IActionMapping, ITreeOptions, ITreeState } from 'angular-tree-component';
import { DialogService } from '@progress/kendo-angular-dialog';
import { BaseComponent, ItemData } from '../../common/base.component';
import { Formats, ToasterType, SearchSetting, UserMessages, SystemCodeConstants, ApiActionName, ProductDetailConstant } from '../../common/constants';
import { ParisDBService, AuthenticationService, AutocompleteService } from '../../../../providers/providers.component';
import { FormsModule, ControlValueAccessor } from '@angular/forms';
import { ToastsManager, ToastOptions } from 'ng2-toastr/ng2-toastr';
import { GlobalSettings } from '../../../config/global-settings';

@Component({
    selector: 'productdetail',
    templateUrl: './productdetail.component.html',
    encapsulation: ViewEncapsulation.None,   
    host: {
        '(window:resize)': 'onWindowResize($event)'
    }
})

export class ProductDetailComponent extends BaseComponent {
    private isExactSearch: boolean = false;
    private columns = productDetailGridModel;
    private viewTypeData: Array<{ itemValue: number, itemData: string }> = [{ itemData: "Grid", itemValue: 1 }, { itemData: "Hierarchical", itemValue: 2 }];
    private searchTypeData: Array<{ itemValue: number, itemData: string }>;
    private reportTypeData: Array<{ itemValue: number, itemData: string }>;
    private productTitleData: Array<{ itemValue: number, itemData: string }>;
    private productTypeData: Array<{ itemValue: number, itemData: string }>;
    private productLengthTypeData: Array<{ itemValue: number, itemData: string }>;
    private genreTypeData: Array<{ itemValue: number, itemData: string }>;
    private performanceTypeData: Array<{ itemValue: number, itemData: string }>;
    private mfmTypeData: Array<{ itemValue: number, itemData: string }>;
    private initialR2mTypeData: Array<{ itemValue: number, itemData: string }>;
    private seriesTypeData: Array<ItemData>;
    private localvariables: LocalVariables;
    private updateModel: any;
    public nodes: any;
    private options: any;
    private treeState: ITreeState;
    @ViewChild('advanceSearchElm') advanceSearchElementView: ElementRef;

    constructor(public service: ParisDBService, public AutoService: AutocompleteService, public aservice: AuthenticationService, public _router: Router, private zone: NgZone, private _message: DialogService, private route: ActivatedRoute, public toastr: ToastsManager, vcr: ViewContainerRef, public toastrOptions: ToastOptions, private globalSettings: GlobalSettings, private renderer: Renderer) {
        super(_router, aservice, _message, toastr, vcr, toastrOptions, service);
        this.globalSettings.isSearchReset = false;
        this.preservesearchcontext = true;
        this.entity = new Entity();
        this.searchModel = new searchContext();
        this.localvariables = new LocalVariables();
        this.FillAutoComplete();
        this.productTitleData = new Array<{ itemValue: number, itemData: string }>();
        this.panSize = 95;
        this.options = {
            displayField: 'productTitle',
            isExpandedField: 'expanded',
            idField: 'productId',
            childrenField: 'childProduct',
            actionMapping: {
                mouse: {
                    dblClick: (tree, node, $event) => {
                        if (node.hasChildren) TREE_ACTIONS.TOGGLE_EXPANDED(tree, node, $event);
                    },
                    click: (tree, node, $event) => {
                        this.getProductDetail({ ProductId: node.data.productId });
                        this.setTogglePanel(true, true, false);
                        this.ChangePanSizeToHalf();
                        this.setTreeScrollPosition();
                        this.treeState = {
                            activeNodeIds: node.id,
                            expandedNodeIds: this.SetTreeNodeAsActive(node.path),
                            focusedNodeId: node.id,
                            hiddenNodeIds: {}
                        }
                        this.selectedRow = { dataItem: { productId: node.data.productId } };
                    }
                }
            },
            nodeHeight: 23
        }
    }

    ngOnInit() {
        this.SetSpliterHeight(window.innerHeight);
        this.windowCurrentHeight = window.innerHeight;
        this.isLoading = true;
        if (this.globalSettings != null && this.globalSettings.routeWinIdMapping != null) {
            var detail = this.globalSettings.routeWinIdMapping.find(i => i.routeLink == this.currenturl);
            if (detail != null) {
                this.buttonPanelAccess.WindowId = detail.winid;
                this.buttonPanelAccess.EncruptedWindowId = detail.winidencrypted;
                this.setButtonPanelAccess(true, true, true);
            }
        }
        if (this.globalSettings.mySelections.ProductId != undefined) {
            this.setTogglePanel(true, true, false);
            this.getProductDetail({ productId: this.globalSettings.mySelections.ProductId });
            this.ChangePanSizeToHalf();
            this.isLoading = false;
        }
        if (this.preservesearchcontext) {
            this.isLoading = true;
            this.service.GetData({ "preferenceKey": "SearchDefinition" }, this.controllerName, ApiActionName.GetUserPreferences).subscribe(result => {
                if (result.json().preferenceValue == null) {
                    this.localvariables.selectedViewTypeData = 'Grid';
                    this.isLoading = false;
                }
                else {
                    this.searchModel = JSON.parse(result.json().preferenceValue);
                    if (this.searchModel.ReportGroupCode != null || this.searchModel.SearchType != 0 || this.searchModel.MPMNumber != null || this.searchModel.SeriesDescription != null || this.searchModel.EpisodeTitle != null || this.searchModel.ProductTypeCode != null || this.searchModel.ShowIndex != "A") {
                        this.togglePanel.showAdvancedSearch = true;
                        setTimeout(() => {
                            this.SetSpliterHeight(window.innerHeight);
                        });
                    }
                    if (this.searchModel.ReportGroupCode != null)
                        this.localvariables.selectedReportTypeData = this.reportTypeData.find(i => i.itemValue == this.searchModel.ReportGroupCode).itemData;
                    if (this.searchModel.SearchType != 0)
                        this.localvariables.selectedSearchTypeData = this.searchTypeData.find(i => i.itemValue == this.searchModel.SearchType).itemData;
                    this.localvariables.selectedViewTypeData = this.viewTypeData.length > 0 ? this.viewTypeData.find(i => i.itemValue == this.searchModel.ResultViewType).itemData : 'Grid';
                    this.searchModel.PreserveSearchContext = false;
                    this.searchProductDetail();
                    this.getInputfocusElem();
                    this.searchModel.PreserveSearchContext = true;
                }
            });
        }
        else
            this.localvariables.selectedViewTypeData = 'Grid';
    }

    ngDoCheck() {
        this.config.height = this.setGridViewHeight(50);
        this.treeViewHeight = this.setTreeViewHeight(50);
    }

    ngOnDestroy() {
        this.globalSettings.isSearchReset = false;
    }

    private getNodeFullPath(o) {
        if (o.productId === this.globalSettings.mySelections.ProductId) {
            return o;
        }
        var result, p;
        for (var i = 0; i < o.childProduct.length; i++) {
            result = this.getNodeFullPath(o.childProduct[i]);
            if (result) {
                return result;
            }
        }
        return result;
    }

    private getSearchTypeList() {
        this.AutoService.GetListItemData({ itemValue: 0, itemData: 'SEARCH_TYPE' }, ApiActionName.GetSystemCodeList).subscribe(result => {
            this.searchTypeData = result.json();
        }, errData => { this.isLoading = false; });
    }

    private getProductTitleList() {
        this.AutoService.GetListItemData({ itemValue: SearchSetting.MaxNumofRecsforProductAutocomplete, itemData: this.searchModel.SeasonDescription }, ApiActionName.GetProductTitleList).subscribe(result => {
            if (result.json().message.status)
                this.productTitleData = result.json().entityList;
            else
                this.showMessage(result.json().message.lastUserMessage);
        }, errData => { this.isLoading = false; });
    }

    private getReportTypeList() {
        this.AutoService.GetListItemData(null, ApiActionName.GetReportList).subscribe(result => {
            this.reportTypeData = result.json();
        }, errData => { this.isLoading = false; });
    }

    private getProductTypeList() {
        this.AutoService.GetListItemData({ itemValue: 0, itemData: SystemCodeConstants.PRODUCT_TYPE, sortOrder: 1 }, ApiActionName.GetSystemCodeNetList).subscribe(result => {
            this.productTypeData = result.json();
            this.productTypeData = this.productTypeData;
        }, errData => { this.isLoading = false; });
    }

    private getProductLengthList() {
        this.AutoService.GetListItemData({ itemValue: 0, itemData: SystemCodeConstants.PRODUCT_LENGTH }, ApiActionName.GetSystemCodesList).subscribe(result => {
            this.productLengthTypeData = result.json();
        }, errData => { this.isLoading = false; });
    }

    private getGenreTypeList() {
        this.AutoService.GetListItemData({ itemValue: 0, itemData: SystemCodeConstants.GENRE }, ApiActionName.GetSystemCodesList).subscribe(result => {
            this.genreTypeData = result.json();
        }, errData => { this.isLoading = false; });
    }

    private getPerformanceTypeList() {
        this.AutoService.GetListItemData({ itemValue: 0, itemData: SystemCodeConstants.PERFORMANCE_TYPE }, ApiActionName.GetSystemCodesList).subscribe(result => {
            this.performanceTypeData = result.json();
        }, errData => { this.isLoading = false; });
    }

    private getMFMTypeList() {
        this.AutoService.GetListItemData({ itemValue: 1, itemData: '' }, ApiActionName.GetMarketList).subscribe(result => {
            this.mfmTypeData = result.json();
        }, errData => { this.isLoading = false; });
    }

    private getInitialR2MTypeList() {
        this.AutoService.GetListItemData(null, ApiActionName.GetMarketR2MList).subscribe(result => {
            this.initialR2mTypeData = result.json();
        }, errData => { this.isLoading = false; });
    }

    private searchProductDetail() {
        if (!this.ValidateSearch()) {
            this.isLoading = true;
            this.service.SearchData(this.searchModel, this.controllerName).subscribe(result => {
                if (result.json().message.status) {
                    this.GridResult = result.json().entityList;
                    if (this.GridResult.length > 0)
                        this.setButtonPanelAccess(true, false, true);
                    else
                        this.setButtonPanelAccess(true, true, true);

                    if (this.searchModel.ResultViewType == 2) {
                        this.nodes = result.json().entityList[0].treeViewData;
                        if (this.globalSettings.mySelections.ProductId != undefined) {
                            var node: NodeDetail = new NodeDetail();
                            node.id = this.globalSettings.mySelections.ProductId;
                            for (var i = 0; i < this.nodes.length; i++) {
                                var data = this.getNodeFullPath(this.nodes[i]);
                                if (data != undefined)
                                    break;
                            }
                            if (data && data.nodeFullPath) {
                                node.path = data.nodeFullPath;
                                var temp: any;
                                temp = node;
                                this.treeState = {
                                    activeNodeIds: temp.id,
                                    expandedNodeIds: this.SetTreeNodeAsActive(temp.path),
                                    focusedNodeId: temp.id,
                                    hiddenNodeIds: {}
                                }
                            }
                        }
                    }
                    else {
                        if (this.selectedRow)
                            this.onSelectrow(this.selectedRow);
                        else if (this.globalSettings.mySelections.ProductId != undefined) {
                            this.selectedRow = { dataItem: this.GridResult.find(i => i.productId == this.globalSettings.mySelections.ProductId) };
                            this.highlightedRows = [];
                            this.highlightedRows.push(this.selectedRow.dataItem.myIndex);
                        }
                        else
                            this.onReturn();
                        this.GridResult.forEach((d) => {
                            var datePipe = new DatePipe('en-US');
                            if (d.expirationDate != null)
                                d.expirationDate = new Date(datePipe.transform(d.expirationDate, Formats.DateFormat));
                            if (d.effectiveDate != null)
                                d.effectiveDate = new Date(datePipe.transform(d.effectiveDate, Formats.DateFormat));
                            if (d.photoBeginDate != null)
                                d.photoBeginDate = new Date(datePipe.transform(d.photoBeginDate, Formats.DateFormat));
                        });
                        this.loadData();

                    }
                    this.isLoading = false;
                }
                else {
                    this.showMessage(result.json().message.lastUserMessage);
                    this.isLoading = false;
                }

            }, errData => { this.isLoading = false });
        }
        else
            this.isLoading = false
    }

    private getProductDetail(searchProdcutModel) {
        this.isLoading = true;
        this.service.SearchDataForDetail(searchProdcutModel, this.controllerName).subscribe(result => {
            if (result.json().message.status) {
                this.isLoading = true;
                this.entity = result.json().entity;
                this.entity.photoEndDate = this.ConvertToDateFormat(this.entity.formatedPhotoEndDate);
                this.entity.photoBeginDate = this.ConvertToDateFormat(this.entity.formatedPhotoBeginDate);
                this.globalSettings.mySelections.ProductId = this.entity.productId;
                this.globalSettings.mySelections.ProductTitle = this.entity.productTitle;
                this.globalSettings.mySelections.MPMNumber = this.entity.mpmNumber;
                this.entity.productTypeData = this.getItemDataFromContainer(this.productTypeData, this.entity.formatedProductTypeCode);
                this.localvariables.coProductionRadio = '';
                if (this.entity.jointVentureIndex)
                    this.localvariables.coProductionRadio = this.localvariables.jointVentureReadOnlyVariable;
                if (this.entity.coProductionIndex)
                    this.localvariables.coProductionRadio = this.localvariables.coProductionReadOnlyVariable;
                this.setGridScrollPosition();
            }
            else
                this.showMessage(result.json().message.lastUserMessage);
            this.isLoading = false;
        },
            errData => { });
    }

    private getSeriesTypeList() {
        this.AutoService.GetListItemData({ itemValue: 0, itemData: SystemCodeConstants.SERIES_TYPE }, ApiActionName.GetSystemCodesList).subscribe(result => {
            this.seriesTypeData = result.json();
        }, errData => { this.isLoading = false; });
    }

    private onClickSearch() {
        if (this.ValidateSearch())
            this.showMessage(UserMessages.ProductSearchError);
        else {
            if (this.searchModel.SeasonDescription != null && this.searchModel.SeasonDescription.trim().length > 0 && this.searchModel.SeasonDescription.trim().length < SearchSetting.MinimumLettersForSearch)
                this.showMessage(UserMessages.SearchMinLengthError);
            else {
                this.mode = null;
                this.treeState = null;
                this.gridData = null;
                this.nodes = null;
                this.GridResult = null;
                this.isLoading = true;
                this.entity = new Entity();
                this.isExactSearch = this.searchModel.SearchType == SearchSetting.Exact ? true : false;
                this.searchModel.PreserveSearchContext = this.preservesearchcontext;
                this.onReturn();
                this.globalSettings.mySelections.ProductId = undefined;
                this.searchProductDetail();
            }
        }
    }

    private ValidateSearch(): boolean {
        var status: boolean = (this.searchModel.MPMNumber == null || this.searchModel.MPMNumber.trim() == '') && (this.searchModel.SeriesDescription == null || this.searchModel.SeriesDescription.trim() == "") && (this.searchModel.SeasonDescription == null || this.searchModel.SeasonDescription == undefined || this.searchModel.SeasonDescription.trim() == "") && (this.searchModel.EpisodeTitle == null || this.searchModel.EpisodeTitle.trim() == "") && (this.searchModel.PPCNumber == null || this.searchModel.PPCNumber.trim() == "")
        return status;
    }

    private toggleAdvanceSearch() {
        this.SetSpliterHeight(this.windowCurrentHeight);
        this.globalSettings.isSearchReset = false;
        if (!this.togglePanel.showAdvancedSearch) {
            this.localvariables.selectedReportTypeData = null;
            this.localvariables.selectedSearchTypeData = null;
            this.searchModel.MPMNumber = '';
            this.searchModel.EpisodeTitle = '';
            this.searchModel.PPCNumber = '';
            this.searchModel.SeriesDescription = '';
            this.searchModel.ReportGroupCode = null;
            this.localvariables.selectedReportTypeData = ProductDetailConstant.All;
            this.searchModel.ReportGroupCode = this.reportTypeData.find(i => i.itemData.trim() === this.localvariables.selectedReportTypeData.trim()).itemValue;
            this.localvariables.selectedSearchTypeData = 'Contains';
            this.searchModel.SearchType = this.searchTypeData.find(i => i.itemData == this.localvariables.selectedSearchTypeData).itemValue;
            this.localvariables.selectedproductTypeData = '';
            this.searchModel.ProductTypeCode = this.localvariables.selectedproductTypeData ? this.localvariables.selectedproductTypeData.replace(/,\s*$/, '') : null;
        }
    }

    private onSearchTypeChange(value) {
        this.searchModel.SearchType = value;
        if (value != 0)
            this.localvariables.selectedSearchTypeData = this.searchTypeData ? this.searchTypeData.find(i => i.itemValue === value).itemData : '';
    }

    private onProductTitleChange(value) {
        this.searchModel.SeasonDescription = value;
    }

    private onProductTitleFilter(value) {
        if (value.trim().length >= 3) {
            this.searchModel.SeasonDescription = value.trim();
            this.getProductTitleList();
        }
        else
            this.productTitleData = null;

    }

    private onReportTypeChange(value) {
        this.searchModel.ReportGroupCode = value;
        this.localvariables.selectedReportTypeData = this.reportTypeData ? this.reportTypeData.find(i => i.itemValue === value).itemData : ProductDetailConstant.All;
    }

    private onviewTypeChange(value) {
        this.searchModel.ResultViewType = value ? value : 1;
        this.localvariables.selectedViewTypeData = this.getItemDataFromContainer(this.viewTypeData, value);
        this.searchModel.selectedViewTypeData = this.getItemDataFromContainer(this.viewTypeData, value);
    }

    private onMFMTypeChange(value) {
        this.localvariables.selectedMfmValue = value;
        this.localvariables.selectedMfmData = this.getItemDataFromContainer(this.mfmTypeData, value);
    }

    private onInitialR2MTypeChange(value) {
        this.localvariables.selectedInitialR2mValue = value;
        this.localvariables.selectedInitialR2mData = this.getItemDataFromContainer(this.initialR2mTypeData, value);
    }

    private onPerformanceTypeChange(value) {
        this.localvariables.selectedPerformanceValue = value;
        this.localvariables.selectedPerformanceData = this.getItemDataFromContainer(this.performanceTypeData, value);
    }

    private onGenreTypeChange(value) {
        this.localvariables.selectedGenreValue = value;
        this.localvariables.selectedGenreData = this.getItemDataFromContainer(this.genreTypeData, value);
    }

    private onLengthTypeChange(value) {
        this.localvariables.selectedproductLengthValue = value;
        this.localvariables.selectedproductLengthData = this.getItemDataFromContainer(this.productLengthTypeData, value);
    }

    private onProductTypeChangeUpdate(value) {
        this.localvariables.selectedproductTypeUpdateValue = value;
        this.localvariables.selectedproductTypeUpdateData = this.getItemDataFromContainer(this.productTypeData, value) == '' ? "All" : this.getItemDataFromContainer(this.productTypeData, value);
    }

    private onSeriesTypeChangeUpdate(value) {
        this.localvariables.selectedSeriesTypeValue = value;
        this.localvariables.selectedSeriesTypeData = this.getItemDataFromContainer(this.seriesTypeData, value);
    }

    private onProductTypeChangeSearch(value) {
        this.localvariables.selectedproductTypeData = '';
        for (let prod of value)
            this.localvariables.selectedproductTypeData = this.localvariables.selectedproductTypeData + <string>prod.itemValue + ",";
        this.searchModel.ProductTypeCode = this.localvariables.selectedproductTypeData.replace(/,\s*$/, '');
    }

    private onSelectrow(e) {
        this.ChangePanSizeToHalf();
        this.setEventParams(e);
    }

    private onDoubleClick(e) {
        this.ChangePanSizeToMin();
        this.setEventParams(e);
    }

    private setEventParams(e) {
        this.selectedRow = e;
        this.setTogglePanel(true, true, false);
        this.entity = e.dataItem;
        this.getProductDetail({ ProductId: this.entity.productId });
    }

    private onStartDateChange(value) {
        this.entity.photoBeginDate = value;
        this.entity.formatedPhotoBeginDate = this.ConvertToStringDateFormat(value);
    }

    private onEndDateChange(value) {
        this.entity.photoEndDate = value;
        this.entity.formatedPhotoEndDate = this.ConvertToStringDateFormat(value);
    }

    private onClickUpdate() {
        this.setGridScrollPosition();
        this.setTreeScrollPosition();
        this.globalSettings.isSearchReset = false;
        if (this.selectedRow) {
            if (this.entity.guildStatus == 'Y') {
                this.showMessage(UserMessages.ProductDetailEditError);
            }
            else {
                this.entity.Flag = this.ActionFlags.Update;
                this.mode = UserMessages.PageModeEdit;
                this.SetLocalVariablesFromEntity();
                this.setTogglePanel(true, true, true);
                this.ChangePanSizeToMin();
                this.disableAllButtons();
            }
        }
        else
            this.showMessage(UserMessages.ProductSelectionError);
    }

    private onClickReset() {
        this.setButtonPanelAccess(true, true, true);
        this.searchModel = new searchContext();
        this.GridResult = null;
        this.gridData = null;
        this.entity = null;
        this.nodes = null;
        this.mode = null;
        this.globalSettings.isSearchReset = true;
        this.productTitleData = new Array<{ itemValue: number, itemData: string }>();
        Array.from(document.querySelectorAll('.mask-text')).forEach(item => {
            this.renderer.setElementClass(item, 'focused', false);
            this.renderer.setElementAttribute(item.children[0], 'value', "");
        });
        this.searchModel.MPMNumber = '';
        this.searchModel.EpisodeTitle = '';
        this.searchModel.PPCNumber = '';
        this.searchModel.SeriesDescription = '';
        this.localvariables.selectedReportTypeData = null;
        this.localvariables.selectedSearchTypeData = null;
        this.globalSettings.mySelections.ProductId = undefined;
        this.onReturn();
        this.service.DeleteUserPrefernces({ 'preferenceKey': 'SearchDefinition' }, this.controllerName).subscribe(result => {
            this.showToastrMessage(result.json().lastUserMessage, 'Information', ToasterType.Info);
            this.localvariables.selectedViewTypeData = 'Grid';
            this.localvariables.selectedReportTypeData = ProductDetailConstant.All;
            this.searchModel.ReportGroupCode = this.reportTypeData.find(i => i.itemData.trim() === this.localvariables.selectedReportTypeData.trim()).itemValue;
            this.localvariables.selectedSearchTypeData = 'Contains';
            this.searchModel.SearchType = this.searchTypeData.find(i => i.itemData == this.localvariables.selectedSearchTypeData).itemValue;
            this.localvariables.selectedproductTypeData = '';
            this.searchModel.ProductTypeCode = this.localvariables.selectedproductTypeData ? this.localvariables.selectedproductTypeData.replace(/,\s*$/, '') : null;

        });
    }

    private onClickSave() {
        var isSaveValid: boolean = true;
        if (this.validateSave()) {
            if ((this.ConvertToDateFormat(this.entity.photoBeginDate) != null && this.ConvertToDateFormat(this.entity.photoEndDate) != null) || this.localvariables.selectedMfmValue) {
                isSaveValid = false;
                this.showConfirmation(UserMessages.ProductUpdatePhotoDataConfirmation).subscribe(result => {
                    this.confirmResult = result;
                    isSaveValid = this.confirmResult.value;
                    if (this.confirmResult.value) {
                        this.saveData();
                    }
                })
            }
            else {
                this.saveData();
            }
        }
    }

    private saveData() {
        this.disableSaveButton = true;
        this.isLoading = true;
        this.updateModel = {
            Flag: this.entity.Flag, resultViewType: 2, productId: this.entity.productId,
            productTypeCode: this.localvariables.selectedproductTypeUpdateValue, genreCode: this.localvariables.selectedGenreValue,
            productLengthType: this.localvariables.selectedproductLengthValue, performanceTypeCode: this.localvariables.selectedPerformanceValue,
            coProductionIndex: this.localvariables.coProductionRadio === this.localvariables.coProductionReadOnlyVariable ? true : false,
            jointVentureIndex: this.localvariables.coProductionRadio === this.localvariables.jointVentureReadOnlyVariable ? true : false,
            residualsForecastIndex: this.entity.residualsForecastIndex, jointDistributionIndex: this.entity.jointDistributionIndex,
            residualPaymentCode: null,
            photoBeginDate: this.ConvertToDateFormat(this.entity.photoBeginDate),
            photoEndDate: this.ConvertToDateFormat(this.entity.photoEndDate),
            madeForMarketCode: this.localvariables.selectedMfmValue,
            initialReleaseToMarketCode: this.localvariables.selectedInitialR2mValue,
            seriesTypeCode: this.localvariables.selectedSeriesTypeValue,
            participationEpisodeCount: this.entity.partEpisodeCount
        }
        this.insertUpdateProductDetail(this.updateModel);
    }

    private validateSave(): boolean {
        var isValid = false;
        if (!this.validateDate(this.entity.formatedPhotoBeginDate)) {
            if (this.entity.formatedPhotoBeginDate == Formats.DatePlaceHolder)
                this.entity.formatedPhotoBeginDate = null;
            else {
                this.showMessage("Invalid Photo Start date ");
                return false;
            }
        }

        if (!this.validateDate(this.entity.formatedPhotoEndDate)) {
            if (this.entity.formatedPhotoEndDate == Formats.DatePlaceHolder)
                this.entity.formatedPhotoEndDate = null;
            else {
                this.showMessage("Invalid Photo End date ");
                return false;
            }
        }

        if (this.entity.photoEndDate!= null && this.entity.photoEndDate >= this.minDate && this.entity.photoEndDate < this.entity.photoBeginDate) {
            this.showMessage(UserMessages.ProductPhotoEndDateValidation);
            isValid = false;
        }
        else
            isValid = true;
        return isValid;
    }

    private insertUpdateProductDetail(updateModel) {
        this.service.InsertUpdateData(updateModel, this.controllerName).subscribe(result => {
            this.disableSaveButton = false;
            this.isLoading = false;
            this.message = result.json();
            if (this.message.status) {
                this.close();
                this.getProductDetail({ productId: this.entity.productId });
                this.searchProductDetail();
                this.showToastrMessage(this.message.lastUserMessage, '', ToasterType.Success);
                this.entity = new Entity();
                this.resetLocalVariablesForAddUpdate();
                this.setButtonAccessFromActualPageMatrix();
                let resProductSelected = localStorage.getItem("selectedProduct") ? JSON.parse(localStorage.getItem("selectedProduct")) : null;
                if (resProductSelected != null && resProductSelected.productId == updateModel.productId)
                    localStorage.setItem("updateSelectedProductRes", JSON.stringify({update:true}));
            }
            else
                this.showMessage(this.message.lastUserMessage, UserMessages.showMessageTitle, this.message.userMessages);
        },
            errData => {
                this.disableSaveButton = false;
                this.isLoading = false;
            });
    }

    private FillAutoComplete() {
        this.getSearchTypeList();
        this.getReportTypeList();

        this.getGenreTypeList();
        this.getMFMTypeList();
        this.getInitialR2MTypeList();

        this.getProductLengthList();
        this.getPerformanceTypeList();
        this.getProductTypeList();
        this.getSeriesTypeList();

    }

    private SetLocalVariablesFromEntity() {
        this.localvariables.distribution = this.entity.resPymtRespCd;
        this.localvariables.selectedMfmData = this.entity.madeForDescription;
        this.localvariables.selectedMfmValue = this.entity.madeForMarketCode;
        this.localvariables.selectedInitialR2mData = this.entity.initialReleaseToMarket;
        this.localvariables.selectedInitialR2mValue = this.entity.initialReleaseToMarketCode;
        this.localvariables.selectedproductLengthData = this.entity.productLengthType;
        this.localvariables.selectedproductLengthValue = this.entity.productLengthType === null ? null : this.productLengthTypeData.find(i => i.itemData === (this.entity.productLengthType)).itemValue;
        this.localvariables.selectedGenreData = this.entity.genreType;
        this.localvariables.selectedGenreValue = this.entity.genreCode;
        this.localvariables.selectedPerformanceData = this.entity.performanceType;
        this.localvariables.selectedPerformanceValue = this.entity.performanceType === null ? 0 : this.performanceTypeData.find(i => i.itemData.trim() === (this.entity.performanceType.trim())).itemValue;
        this.localvariables.selectedproductTypeUpdateData = this.entity.formatedProductTypeCode === null ? '' : this.productTypeData.find(i => i.itemValue === (this.entity.formatedProductTypeCode)).itemData;
        this.localvariables.selectedproductTypeUpdateValue = this.entity.formatedProductTypeCode;
        this.localvariables.selectedSeriesTypeValue = this.entity.seriesTypeCode;
        this.localvariables.selectedSeriesTypeData = this.entity.seriesTypeCode === null ? '' : this.seriesTypeData.find(i => i.itemValue == (this.entity.seriesTypeCode)).itemData;
    }

    private collapseAdvanceSearch() {

        if ((this.searchModel.MPMNumber != null && this.searchModel.MPMNumber.trim() != '') ||
            (this.searchModel.SeriesDescription != null && this.searchModel.SeriesDescription.trim() != '') ||
            (this.searchModel.EpisodeTitle != null && this.searchModel.EpisodeTitle.trim() != '') ||
            (this.searchModel.ProductTypeCode != null && this.searchModel.ProductTypeCode.trim() != '') ||
            this.searchModel.ShowIndex != 'A')
            this.togglePanel.showAdvancedSearch = true;
        else {
            this.togglePanel.showAdvancedSearch = false;
            setTimeout(() => {
                this.SetSpliterHeight(window.innerHeight);
            });
        }
    }

    closeChild() {
        this.entity = new Entity();
        this.resetLocalVariablesForAddUpdate()
        this.close();
        if (this.selectedRow)
            this.onSelectrow(this.selectedRow);
    }

    private resetLocalVariablesForAddUpdate() {
        this.localvariables.selectedproductLengthValue = null;
        this.localvariables.selectedproductLengthData = '';
        this.localvariables.selectedproductTypeValue = null;
        this.localvariables.selectedproductTypeUpdateValue = null;
        this.localvariables.selectedproductTypeUpdateData = '';
        this.localvariables.selectedGenreValue = null;
        this.localvariables.selectedGenreData = '';
        this.localvariables.selectedPerformanceValue = null;
        this.localvariables.selectedPerformanceData = '';
        this.localvariables.selectedMfmValue = '';
        this.localvariables.selectedMfmData = '';
        this.localvariables.selectedInitialR2mValue = '';
        this.localvariables.selectedInitialR2mData = '';
        this.localvariables.coProductionRadio = '';
        this.localvariables.distribution = '';
        this.localvariables.selectedSeriesTypeData = '';
        this.localvariables.selectedSeriesTypeValue = '';
        this.localvariables.coProductionReadOnlyVariable = 'coProduction';
        this.localvariables.jointVentureReadOnlyVariable = 'jointVenture';
    }

    private onphotoStartDateClear(value) {
        this.entity.photoBeginDate = null;
        this.entity.formatedPhotoBeginDate = null;
    }

    private onphotoEndDateClear(value) {
        this.entity.photoEndDate = null;
        this.entity.formatedPhotoEndDate = null;
    }

    public postOnReturn() {
        if (this.mode != UserMessages.PageModeEdit) {
            let expandednodeDtls: any = null;
            if (this.treeState)
                expandednodeDtls = this.treeState.expandedNodeIds;
            this.treeState = {
                activeNodeIds: null,
                focusedNodeId: null,
                expandedNodeIds: expandednodeDtls,
                hiddenNodeIds: {}
            }
        }
    }
}

export const productDetailGridModel = [{
    field: 'productId',
    title: 'Product Id',
    width: 0,
    filterable: true,
    hidden: true
}, {
    field: 'productTitle',
    title: 'Product Title',
    width: 270,
    filterable: true,
    hidden: false
}, {
    field: 'photoBeginDate',
    title: 'Photo Date',
    width: 150,
    filterable: true,
    filter: "date",
    format: "{0:d}",
    hidden: false
}, {
    field: 'effectiveDate',
    title: 'Eff Date',
    width: 150,
    filterable: true,
    filter: "date",
    format: "{0:d}",
    hidden: false
}, {
    field: 'expirationDate',
    title: 'Exp Date',
    width: 150,
    filterable: true,
    filter: "date",
    format: "{0:d}",
    hidden: false
}, {
    field: 'familyMpmNumber',
    title: 'MPM Family',
    width: 100,
    filterable: true,
    hidden: false
}, {
    field: 'productMpmNumber',
    title: 'MPM Product',
    width: 100,
    filterable: true,
    hidden: false
}, {
    field: 'issueMpmNumber',
    title: 'MPM Issue',
    width: 100,
    filterable: true,
    hidden: this.isExactSearch
}, {
    field: 'episodeNumber',
    title: 'MPM Issue',
    width: 100,
    filterable: true,
    hidden: !this.isExactSearch
}];

class Entity {
    productId: number;
    productTitle: string;
    formatedPhotoBeginDate: string;
    photoBeginDate: Date;
    photoEndDate: Date;
    formatedPhotoEndDate: string;
    answerPrintDate: string;
    pickupDate: string;
    madeForDescription: string;
    initialReleaseToMarket: string;
    initialReleaseToMarketDate: string;
    formatedEffectiveDate: string;
    formatedExpirationDate: string;
    productType: string;
    performanceType: string;
    productLengthType: string;
    genreType: string;
    currency: string;
    coProductionIndex: boolean;
    jointVentureIndex: boolean;
    residualsForecastIndex: boolean;
    jointDistributionIndex: boolean;
    Flag: number;
    guildStatus: string;
    actualEpisodeCount: number;
    partEpisodeCount: number;
    seriesType: string;
    productTypeData: string;
    eidrNumber: string;
}

class searchContext {
    MPMNumber: string = ''; SeriesDescription: string = ''; SeasonDescription: string = ''; EpisodeTitle: string = '';
    ProductTypeCode: string = ''; PPCNumber: string = ''; ShowIndex: string = 'A'; PreserveSearchContext: boolean = false
    ReportGroupCode: string = ''; ResultViewType = 1;
};

class LocalVariables {
    selectedViewTypeData: string = '';
    selectedReportTypeData: string = 'All'; selectedSearchTypeData: string = 'Contains';
    selectedproductLengthValue: number; selectedproductLengthData: string;
    selectedproductTypeValue: number; selectedproductTypeData: string;
    selectedproductTypeUpdateValue: number; selectedproductTypeUpdateData: string;
    selectedGenreValue: number; selectedGenreData: string;
    selectedPerformanceValue: number; selectedPerformanceData: string;
    selectedMfmValue: string; selectedMfmData: string;
    selectedInitialR2mValue: string; selectedInitialR2mData: string;
    coProductionRadio: string; distribution: string;
    selectedSeriesTypeData: string; selectedSeriesTypeValue: string;
    coProductionReadOnlyVariable: string = 'coProduction';
    jointVentureReadOnlyVariable: string = 'jointVenture';
}

class NodeDetail {
    id: number;
    path: Array<string> = [];
}