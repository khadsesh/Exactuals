import { Component, NgZone, ViewContainerRef, DoCheck, Renderer2, Input, Output, EventEmitter } from '@angular/core';
import { Router } from '@angular/router';
import { ToastsManager, ToastOptions } from "ng2-toastr";
import { ParisDBService, AuthenticationService, AutocompleteService ,FlyOffSearchService} from '../../../providers/providers.component';
import { BaseComponent, ItemData, ItemDataComplex } from "../common/base.component";
import { ApiActionName, CriteriaTypeConstants, ToasterType, Formats, GridRecordNavDirection, UserMessages, SearchSetting } from "../common/constants";
import { DialogService } from "@progress/kendo-angular-dialog/dist/es/dialog/dialog.service";
import { DatePipe } from '@angular/common';
import { GlobalSettings } from '../../config/global-settings';

@Component({
    selector: 'revenueexpensetitlesearch',
    template: require('./revenueexpensetitlesearch.component.html'),   
    host: { '(window:resize)': 'onWindowResize($event)' }
})

export class RevenueExpenseTitleSearchComponent extends BaseComponent {
    private localvariables: localVariables;
    private lastPaggingDirection: string;
    private categoryTypeData: Array<ItemDataComplex>;
    private criteriaTypeDataOne: Array<ItemDataComplex>;
    private criteriaTypeDataTwo: Array<ItemDataComplex>;
    private valueTypeDataOne: Array<ItemData>
    private valueTypeDataTwo: Array<ItemData>;
    private objRevenueExpenseProductSearchEntity: RevenueExpenseProductSearchEntity;
    private objPreviousSelection: RevenueExpenseProductSearchEntity;
    @Input("searchType") searchType: string;
    @Output('onselTitleSearchRow') onselTitleSearchRow = new EventEmitter<any>();
    @Output('ondblClickTitleSearch') ondblClickTitleSearch = new EventEmitter<any>();

    constructor(public fservice: FlyOffSearchService, public AutoService: AutocompleteService, public aservice: AuthenticationService, public _router: Router, private zone: NgZone, _message: DialogService, public toastr: ToastsManager, vcr: ViewContainerRef, public toastrOptions: ToastOptions, public service: ParisDBService, private render: Renderer2, private globalSettings: GlobalSettings) {
        super(_router, aservice, _message, toastr, vcr, toastrOptions, service);
        this.isLoading = true;
        this.localvariables = new localVariables();
        this.entity = new Entity();
        this.objRevenueExpenseProductSearchEntity = new RevenueExpenseProductSearchEntity();

        if (this.globalSettings.dataStagingUserSelection.revenueExpProductSelection) {
            this.objPreviousSelection = this.globalSettings.dataStagingUserSelection.revenueExpProductSelection;
        }
        this.getCategoryTypeList();
    }

    ngOnInit() {
        this.objRevenueExpenseProductSearchEntity.showIndicator = 'A';
        this.objRevenueExpenseProductSearchEntity.searchType = this.searchType;
        switch (this.searchType) {
            case "T":
                this.localvariables.searchTypeModeHeader = "Title";
                break;
            case "S":
                this.localvariables.searchTypeModeHeader = "Series";
                break;
            case "H":
                this.localvariables.searchTypeModeHeader = "Home Video";
                break;
            case "C":
                this.localvariables.searchTypeModeHeader = "Cons. Products";
                break;
            default: break;
        }
    }

    ngAfterViewInit() {
        this.resizeFlyOffSearch(50, this.render);
    }

    onWindowResize(event) {
        this.resizeFlyOffSearch(50, this.render);
    }

    private getCriteriaTypeListOne(): void {
        this.AutoService.GetListItemData({ ItemAbbreviation: this.localvariables.selectedCategoryItemAbbrivationOne }, ApiActionName.GetCriteriaTypeList).subscribe(result => {
            this.criteriaTypeDataOne = result.json();
            this.setDefaultCriteriaOne();
            this.getCriteriaValueListOne();
        }, errData => { });
    }

    private getCriteriaTypeListTwo(): void {
        this.AutoService.GetListItemData({ ItemAbbreviation: this.localvariables.selectedCategoryItemAbbrivationTwo }, ApiActionName.GetCriteriaTypeList).subscribe(result => {
            this.criteriaTypeDataTwo = result.json();
            this.setDefaultCriteriaTwo();
            this.getCriteriaValueListTwo()
        }, errData => { });
    }

    private getCategoryTypeList(): void {
        this.isLoading = true;
        this.AutoService.GetListItemData({}, ApiActionName.GetProductCategoryTypeList).subscribe(result => {
            this.categoryTypeData = result.json();
            if (this.objPreviousSelection) {
                let itmCatOne = this.getItemFromContainer(this.categoryTypeData, this.objPreviousSelection.arg1Category);
                this.localvariables.selectedCategoryTypeValueOne = this.objPreviousSelection.arg1Category;
                this.localvariables.selectedCategoryTypeDataOne = itmCatOne.itemData;
                this.localvariables.selectedCategoryItemAbbrivationOne = itmCatOne.itemAbbreviation;
                this.objRevenueExpenseProductSearchEntity.arg1Category = this.objPreviousSelection.arg1Category;

                let itmCatTwo = this.getItemFromContainer(this.categoryTypeData, this.objPreviousSelection.arg2Category);
                this.localvariables.selectedCategoryTypeValueTwo = this.objPreviousSelection.arg1Category;
                this.localvariables.selectedCategoryTypeDataTwo = itmCatTwo.itemData;
                this.localvariables.selectedCategoryItemAbbrivationTwo = itmCatTwo.itemAbbreviation;
                this.objRevenueExpenseProductSearchEntity.arg2Category = this.objPreviousSelection.arg2Category;

                this.objRevenueExpenseProductSearchEntity.arg1Value = this.objPreviousSelection.arg1Value;
                if (this.objPreviousSelection.arg2Value)
                    this.objRevenueExpenseProductSearchEntity.arg2Value = this.objPreviousSelection.arg2Value;
                this.getInputfocusElem();
            }
            else {
                this.localvariables.selectedCategoryTypeDataOne = this.localvariables.selectedCategoryTypeDataTwo = this.getFirstItemDataFromContainer(result.json());
                this.localvariables.selectedCategoryTypeValueOne = this.localvariables.selectedCategoryTypeValueTwo = this.getFirstItemValueFromContainer(result.json());
                this.localvariables.selectedCategoryItemAbbrivationOne = this.localvariables.selectedCategoryItemAbbrivationTwo = this.getItemAbbrivationFromContainer(result.json(), this.getFirstItemValueFromContainer(result.json()));
                this.objRevenueExpenseProductSearchEntity.arg1Category = this.objRevenueExpenseProductSearchEntity.arg2Category = this.getFirstItemValueFromContainer(result.json());
            }
            this.getCriteriaTypeListOne();
            this.getCriteriaTypeListTwo();
            this.isLoading = false;
        }, errData => { this.isLoading = false; });
    }

    private gridSearch() {
        this.isLoading = true;
        this.fservice.SearchData(this.objRevenueExpenseProductSearchEntity, ApiActionName.SearchRevenueExpenseProductType).subscribe(result => {
            if (result.json().message.status) {
                this.GridResult = result.json().entityList;
                var datePipe = new DatePipe('en-US');
                this.GridResult.forEach((d) => {
                    if (d.effectiveDate1 != null)
                        d.effectiveDate1 = new Date(datePipe.transform(d.effectiveDate1, Formats.DateFormat));
                    if (d.expireDate1 != null)
                        d.expireDate1 = new Date(datePipe.transform(d.expireDate1, Formats.DateFormat));
                    if (d.effectiveDate2 != null)
                        d.effectiveDate2 = new Date(datePipe.transform(d.effectiveDate2, Formats.DateFormat));
                    if (d.expireDate2 != null)
                        d.expireDate2 = new Date(datePipe.transform(d.expireDate2, Formats.DateFormat));
                });
                this.loadData();
            }
            else
                this.showMessage(result.json().message.lastUserMessage, UserMessages.showMessageTitle, result.json().message.userMessages);
            this.isLoading = false;
        }, errData => { this.isLoading = false });
    }

    private getProductSeriesDetails(e, mode) {
        this.isLoading = true;
        this.fservice.SearchRevenueExpenseProductType({ ProductId: e.dataItem.productId, PDLevel: e.dataItem.pdLevel }, "GetProductRevenueExpenseProductSeriesDetails").subscribe(result => {
            if (result.json().message.status) {
                if (mode == 'singleClick')
                    this.onselTitleSearchRow.emit({ dataItem: e.dataItem, seriesdata: result.json().entity })
                else if (mode == 'doubleClick')
                    this.ondblClickTitleSearch.emit({ dataItem: e.dataItem, seriesdata: result.json().entity });
            }
            else
                this.showToastrMessage(result.json().message.lastUserMessage, '', ToasterType.Info);
            this.isLoading = false;
        }, errData => { this.isLoading = false });
    }

    private getProductTypeList(layer: LayerType) {
        this.AutoService.GetListItemData({}, ApiActionName.GetProductTypeList).subscribe(result => {
            if (layer == LayerType.LayerOne) {
                this.valueTypeDataOne = result.json();
                this.setDefaultValueOne();
            }
            else if (layer == LayerType.LayerTwo) {
                this.valueTypeDataTwo = result.json();
                this.setDefaultValueTwo();
            }
        }, errData => { });
    }

    private getSystemNumericId(layer: LayerType) {
        this.AutoService.GetListItemData({}, ApiActionName.GetSystemNumericId).subscribe(result => {
            if (layer == LayerType.LayerOne) {
                this.valueTypeDataOne = result.json();
                this.setDefaultValueOne();
            }
            else if (layer == LayerType.LayerTwo) {
                this.valueTypeDataTwo = result.json();
                this.setDefaultValueTwo();
            }
        }, errData => { });
    }

    private GetRevenueExpenseLevelTypeList(layer: LayerType) {
        this.AutoService.GetListItemData({}, ApiActionName.GetSystemNumericId).subscribe(result => {
            if (layer == LayerType.LayerOne) {
                this.valueTypeDataOne = result.json();
                this.setDefaultValueOne();
            }
            else if (layer == LayerType.LayerTwo) {
                this.valueTypeDataTwo = result.json();
                this.setDefaultValueTwo();
            }
        }, errData => { });
    }

    private setDefaulValues() {
        this.setDefaultCriteriaOne();
        this.setDefaultCriteriaTwo();
        this.setDefaultValueOne();
        this.setDefaultValueTwo();
    }

    private setDefaultCriteriaOne() {
        if (this.objPreviousSelection) {
            this.localvariables.selectedCriteriaTypeDataOne = this.getItemDataFromContainer(this.criteriaTypeDataOne, this.objPreviousSelection.arg1Criteria);
            this.localvariables.selectedCriteriaTypeValueOne = this.objPreviousSelection.arg1Criteria;
            this.objRevenueExpenseProductSearchEntity.arg1Criteria = this.objPreviousSelection.arg1Criteria;
        }
        else {
            this.localvariables.selectedCriteriaTypeDataOne = this.getFirstItemDataFromContainer(this.criteriaTypeDataOne);
            this.localvariables.selectedCriteriaTypeValueOne = this.getFirstItemValueFromContainer(this.criteriaTypeDataOne);
            this.objRevenueExpenseProductSearchEntity.arg1Criteria = this.getFirstItemValueFromContainer(this.criteriaTypeDataOne);
        }
    }

    private setDefaultCriteriaTwo() {
        if (this.objPreviousSelection) {
            this.localvariables.selectedCriteriaTypeDataTwo = this.getItemDataFromContainer(this.criteriaTypeDataTwo, this.objPreviousSelection.arg2Criteria);
            this.localvariables.selectedCriteriaTypeValueTwo = this.objPreviousSelection.arg2Criteria;
            this.objRevenueExpenseProductSearchEntity.arg2Criteria = this.objPreviousSelection.arg2Criteria;
        }
        else {
            this.localvariables.selectedCriteriaTypeDataTwo = this.getFirstItemDataFromContainer(this.criteriaTypeDataTwo);
            this.localvariables.selectedCriteriaTypeValueTwo = this.getFirstItemValueFromContainer(this.criteriaTypeDataTwo);
            this.objRevenueExpenseProductSearchEntity.arg2Criteria = this.getFirstItemValueFromContainer(this.criteriaTypeDataTwo);
        }
    }

    private setDefaultValueOne() {
        if (this.objPreviousSelection) {
            this.localvariables.selectedValueTypeDataOne = this.getItemDataFromContainer(this.valueTypeDataOne, this.objPreviousSelection.arg1Value);
            this.localvariables.selectedValueTypeValueOne = this.objPreviousSelection.arg1Value;
            this.objRevenueExpenseProductSearchEntity.arg1Value = this.objPreviousSelection.arg1Value;
            this.getInputfocusElem();
        } else {
            this.localvariables.selectedValueTypeDataOne = this.getFirstItemDataFromContainer(this.valueTypeDataOne);
            this.localvariables.selectedValueTypeValueOne = this.getFirstItemValueFromContainer(this.valueTypeDataOne);
            this.objRevenueExpenseProductSearchEntity.arg1Value = this.getFirstItemValueFromContainer(this.valueTypeDataOne);
        }
    }

    private setDefaultValueTwo() {
        if (this.objPreviousSelection && this.objPreviousSelection.arg2Value) {
            this.localvariables.selectedValueTypeDataTwo = this.getItemDataFromContainer(this.valueTypeDataTwo, this.objPreviousSelection.arg2Value);
            this.localvariables.selectedValueTypeValueTwo = this.objPreviousSelection.arg2Value;
            this.objRevenueExpenseProductSearchEntity.arg2Value = this.objPreviousSelection.arg2Value;
        } else {
            this.localvariables.selectedValueTypeDataTwo = this.getFirstItemDataFromContainer(this.valueTypeDataTwo);
            this.localvariables.selectedValueTypeValueTwo = this.getFirstItemValueFromContainer(this.valueTypeDataTwo);
            this.objRevenueExpenseProductSearchEntity.arg2Value = this.getFirstItemValueFromContainer(this.valueTypeDataTwo);
        }
    }

    private getCriteriaValueListOne() {
        this.valueTypeDataOne = null
        switch (this.localvariables.selectedCategoryTypeValueOne) {
            case CriteriaTypeConstants.ERA_PDT: this.getProductTypeList(LayerType.LayerOne); break;
            case CriteriaTypeConstants.PI_SYSN: this.getSystemNumericId(LayerType.LayerOne); break;
            case CriteriaTypeConstants.PAR_PDT: this.getProductTypeList(LayerType.LayerOne); break;
            case CriteriaTypeConstants.ERA_LVL: this.GetRevenueExpenseLevelTypeList(LayerType.LayerOne); break;
            default: this.valueTypeDataOne = null; break;
        }
    }

    private getCriteriaValueListTwo() {
        this.valueTypeDataTwo = null;
        switch (this.localvariables.selectedCategoryTypeValueTwo) {
            case CriteriaTypeConstants.ERA_PDT: this.getProductTypeList(LayerType.LayerTwo); break;
            case CriteriaTypeConstants.PI_SYSN: this.getSystemNumericId(LayerType.LayerTwo); break;
            case CriteriaTypeConstants.PAR_PDT: this.getProductTypeList(LayerType.LayerOne); break;
            case CriteriaTypeConstants.ERA_LVL: this.GetRevenueExpenseLevelTypeList(LayerType.LayerOne); break;
            default: this.valueTypeDataTwo = null; break;
        }
    }

    private onSelectrow(e) {
        this.isChildComponentRowSelected = true;
        if (this.searchType == 'S')
            this.getProductSeriesDetails(e, 'singleClick');
        else
            this.onselTitleSearchRow.emit(e);
    }

    private ondblClickrow(e) {
        this.isChildComponentRowSelected = true;
        if (this.searchType == 'S')
            this.getProductSeriesDetails(e, 'doubleClick');
        else
            this.ondblClickTitleSearch.emit(e);
    }

    private onCategoryTypeChangeOne(value: any) {
        if (value) {
            this.localvariables.selectedCategoryTypeValueOne = this.objRevenueExpenseProductSearchEntity.arg1Category = value;
            this.localvariables.selectedCategoryItemAbbrivationOne = this.getItemAbbrivationFromContainer(this.categoryTypeData, value);
            this.localvariables.selectedCategoryTypeDataOne = this.getItemDataFromContainer(this.categoryTypeData, value);
            this.getCriteriaTypeListOne();
        }
        else
            this.localvariables.selectedCategoryTypeValueOne = null;
    }

    private onCategoryTypeChangeTwo(value: any) {
        if (value) {
            this.localvariables.selectedCategoryTypeValueTwo = this.objRevenueExpenseProductSearchEntity.arg2Category = value;
            this.localvariables.selectedCategoryItemAbbrivationTwo = this.getItemAbbrivationFromContainer(this.categoryTypeData, value);
            this.localvariables.selectedCategoryTypeDataTwo = this.getItemDataFromContainer(this.categoryTypeData, value);
            this.getCriteriaTypeListTwo();
        }
        else
            this.localvariables.selectedCategoryTypeValueTwo = null;
    }

    private onCriteriaTypeChangeOne(value: any) {
        this.localvariables.selectedCriteriaTypeValueOne = value ? value : null;
        this.localvariables.selectedCriteriaTypeDataOne = this.getItemDataFromContainer(this.criteriaTypeDataOne, value);
    }

    private onCriteriaTypeChangeTwo(value: any) {
        this.localvariables.selectedCriteriaTypeValueTwo = value ? value : null;
        this.localvariables.selectedCriteriaTypeDataTwo = this.getItemDataFromContainer(this.criteriaTypeDataTwo, value);
    }

    private onValueTypeChangeTwo(value) {
        this.localvariables.selectedValueTypeValueTwo = value ? value : null;
        this.localvariables.selectedValueTypeDataTwo = this.getItemDataFromContainer(this.valueTypeDataTwo, value);
    }

    private onValueTypeChangeOne(value) {
        this.localvariables.selectedValueTypeValueOne = value ? value : null;
        this.localvariables.selectedValueTypeDataOne = this.getItemDataFromContainer(this.valueTypeDataOne, value);
    }

    private onClickSearch() {
        this.isChildComponentRowSelected = false;
        if (!this.objRevenueExpenseProductSearchEntity.arg1Value || this.objRevenueExpenseProductSearchEntity.arg1Value == '') {
            this.showMessage('Please enter a Category Value.');
            return;
        }
        if (this.objRevenueExpenseProductSearchEntity.arg1Category == "ERA_PID" && !Number(this.objRevenueExpenseProductSearchEntity.arg1Value)) {
            this.showMessage('Please enter a Numeric Value.');
            return;
        }
        if (this.objRevenueExpenseProductSearchEntity.arg2Category == "ERA_PID" && this.objRevenueExpenseProductSearchEntity.arg2Value && !Number(this.objRevenueExpenseProductSearchEntity.arg2Value)) {
            this.showMessage('Please enter a Numeric Value.');
            return;
        }
        this.globalSettings.dataStagingUserSelection.revenueExpProductSelection = this.objRevenueExpenseProductSearchEntity;
        this.gridSearch();
        this.resizeFlyOffSearch(50, this.render);
    }

    private onClickReset() {
        this.localvariables = new localVariables();
        this.objPreviousSelection = null;
        this.getCategoryTypeList();
        this.GridResult = null;
        this.isChildComponentRowSelected = false;
        this.setDefaulValues();
    }

    private validateSearch(): boolean {
        return false;
    }

    private onClickFirst() {
        this.lastPaggingDirection = '';
        this.processGridReBind(GridRecordNavDirection.First);
    }

    private onClickPrevious() {
        this.lastPaggingDirection = '';
        this.processGridReBind(GridRecordNavDirection.Previous);
    }

    private onClickNext() {
        if (this.lastPaggingDirection == GridRecordNavDirection.Last) {
            this.showMessage(UserMessages.PaggingRevertingMsg).subscribe(result => {
            this.lastPaggingDirection = '';
            this.objRevenueExpenseProductSearchEntity.direction = GridRecordNavDirection.Current;
                this.gridSearch();
            });
        }
        else {
            this.lastPaggingDirection = '';
            this.processGridReBind(GridRecordNavDirection.Next);
        }
    }

    private onClickLast() {
        this.lastPaggingDirection = GridRecordNavDirection.Last;
        this.processGridReBind(GridRecordNavDirection.Last);
    }

    private processGridReBind(direction) {
        this.objRevenueExpenseProductSearchEntity.direction = direction;
        if (this.gridData.total > SearchSetting.DBPaggingSize || (direction == GridRecordNavDirection.Previous || direction == GridRecordNavDirection.First || direction == GridRecordNavDirection.Last)) {
            this.objRevenueExpenseProductSearchEntity.oldPitId = this.gridData.data[SearchSetting.DBPaggingSize].piT1800Id;
            this.objRevenueExpenseProductSearchEntity.oldProductId = this.gridData.data[SearchSetting.DBPaggingSize].productId;
            this.objRevenueExpenseProductSearchEntity.oldProductTitle = this.gridData.data[SearchSetting.DBPaggingSize].productTitle;
            this.objRevenueExpenseProductSearchEntity.oldSysTitle = this.gridData.data[SearchSetting.DBPaggingSize].genNumber;
            this.gridSearch();
        }
        else
            this.showMessage(UserMessages.NoMoreRecordError);
    }

    GridModel = [{
        field: 'genNumber',
        title: 'Sgenno',
        width: 120,
        filterable: true,

    },
    {
        field: 'systemTitle',
        title: 'Title',
        width: 120,
        filterable: true,

    },
    {
        field: 'systemNumberId',
        title: 'System Number',
        width: 120,
        filterable: true,

    },
    {
        field: 'pictureNumber',
        title: 'Picnbr',
        width: 120,
        filterable: true,

    },
    {
        field: 'systemProduct',
        title: 'SysProd',
        width: 120,
        filterable: true,

    },
    {
        field: 'updNumber',
        title: 'UpdNbr',
        width: 120,
        filterable: true,

    },
    {
        field: 'effectiveDate1',
        title: 'Effective Date',
        width: 120,
        filterable: true,
        filter: "date",
        format: "{0:d}"
    },
    {
        field: 'expireDate1',
        title: 'Expire Date',
        width: 120,
        filterable: true,
        filter: "date",
        format: "{0:d}"
    },
    {
        field: 'productId',
        title: 'ID',
        width: 120,
        filterable: true,
        format: '{0:d}', filter: 'numeric',
    },
    {
        field: 'productTitle',
        title: 'Title',
        width: 120,
        filterable: true,

    },
    {
        field: 'eraProductTypeDesc',
        title: 'Type',
        width: 120,
        filterable: true,

    },
    {
        field: 'pdLevel',
        title: 'Level',
        width: 120,
        filterable: true,

    },
    {
        field: 'startYear',
        title: 'Start Year',
        width: 120,
        filterable: true,
        filter: "date",
        format: "{0:d}"
    },
    {
        field: 'seasonYear',
        title: 'Season',
        width: 120,
        filterable: true,

    },
    {
        field: 'effectiveDate1',
        title: 'Effective Date',
        width: 120,
        filterable: true,
        filter: "date",
        format: "{0:d}"
    },
    {
        field: 'expireDate2',
        title: 'Expiration Date',
        width: 120,
        filterable: true,
        filter: "date",
        format: "{0:d}"
    }
    ];
}

class localVariables {
    selectedCategoryTypeDataOne: string;
    selectedCriteriaTypeDataOne: string;
    selectedCategoryTypeDataTwo: string;
    selectedCriteriaTypeDataTwo: string;
    selectedCategoryTypeValueOne: string;
    selectedCriteriaTypeValueOne: string;
    selectedCategoryTypeValueTwo: string;
    selectedCriteriaTypeValueTwo: string;
    selectedCategoryItemAbbrivationOne: string;
    selectedCategoryItemAbbrivationTwo: string;
    selectedValueTypeDataTwo: string;
    selectedValueTypeDataOne: string;
    selectedValueTypeValueOne: string;
    selectedValueTypeValueTwo: string;
    selectedValueRdProducts: string;
    searchTypeModeHeader: string;
}

class Entity {
    valueOne: string;
    valueTwo: string;
}

class RevenueExpenseProductSearchEntity extends Entity {
    public showIndicator: string;
    public searchType: string;
    public arg1Category: string;
    public arg1Criteria: string;
    public arg1Value: string;
    public arg2Category: string;
    public arg2Criteria: string;
    public arg2Value: string;
    public sgenno: string;
    public title: string;
    public sysnum: string;
    public picnbr: string;
    public sysprod: string;
    public updnbr: string;
    public effectiveDate: string;
    public expireDate: string;
    oldPitId: number;
    oldProductId: number;
    oldProductTitle: string;
    oldSysTitle: string;
    direction: string = GridRecordNavDirection.Current;
}

enum CriteriaType {
    Numeric = 1,
    String = 2,
    Equal = 3
}

enum CriteriaValue {
    ProductType = 1,
    Level = 2,
    ParisProductType = 3,
    PISYSNUMD = 4,
}

enum LayerType {
    LayerOne = 1,
    LayerTwo = 2
}