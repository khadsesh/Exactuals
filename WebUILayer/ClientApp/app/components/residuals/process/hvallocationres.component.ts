import { Component, ViewContainerRef, Router, DecimalPipe } from '../../angular.component';
import { DialogService } from "../../kendo.component";
import { BaseComponent, ItemData } from '../../common/base.component';
import { ParisDBService, AuthenticationService, AutocompleteService, GlobalProdSearch } from '../../../../providers/providers.component';
import { GlobalSettings } from '../../../config/global-settings';
import { ToastsManager, ToastOptions } from 'ng2-toastr/ng2-toastr';
import { ApiActionName, UserMessages } from '../../common/constants';

@Component({
    selector: 'hvallocationres',
    templateUrl: './hvallocationres.component.html',
    host: { '(window:resize)': 'onWindowResize($event)' }
})

export class HVAllocationResComponent extends BaseComponent {
    public allocationDtlMaxRowCount: number = 30;
    private flyoffIndex: number;
    public flyOffMode: string = '';
    private tempFlyoffRow: any;
    public tvProductList: Array<ItemData> = [];

    constructor(public _router: Router, public aservice: AuthenticationService, public _message: DialogService, public toastr: ToastsManager, public vcr: ViewContainerRef, public toastrOptions: ToastOptions, private globalSettings: GlobalSettings, public service: ParisDBService, private autoservice: AutocompleteService, private globalProdSearch: GlobalProdSearch) {
        super(_router, aservice, _message, toastr, vcr, toastrOptions, service);
        this.isLoading = true;
        this.entity = new Entity();
        this.searchModel = {};
        this.entity.processHVAllocationDetail = new ProcessHVAllocationDetail();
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
        this.SetSpliterHeight(window.innerHeight);
        this.getGridData({});
    }

    ngDoCheck() {
        this.config.height = this.setGridViewHeight(50);
    }

    ngOnDestroy() {
        this.globalProdSearch.singleClickRowSelected.observers = [];
        this.globalProdSearch.doubleClickRowSelected.observers = [];
    }

    public postonSelectGridRow(e) {
        this.getDetail(e);
    }

    public postonDoubleClickGridRow(e) {
        this.getDetail(e);
    }

    public getDetail(e) {
        this.searchModel.sourceProductId = e.dataItem.sourceProductId;
        this.searchModel.productTitle = e.dataItem.productTitle;
        this.searchModel.level = e.dataItem.level;
        this.getGridSelectedRecord({ SourceProductId: this.searchModel.sourceProductId });
    }

    public postSelectedRecord() {
        this.autoservice.GetListItemData({ itemData: this.searchModel.sourceProductId }, ApiActionName.GetTVProductList).subscribe(result => {
            this.tvProductList = result.json();
        }, errData => { this.isLoading = false });
        this.entity.detailLength = this.entity.processHVAllocationDetail.length;
        this.entity.sourceProductId = this.searchModel.sourceProductId;
        this.entity.productTitle = this.searchModel.productTitle;
        this.entity.level = this.searchModel.level;
        this.entity.processHVAllocationDetail.forEach((item) => { item.allocationPercent = parseFloat(item.allocationPercent.toFixed(2)); });
        this.pushEmptyRows(this.entity.processHVAllocationDetail.length, this.allocationDtlMaxRowCount);
    }

    private pushEmptyRows(startIndex, noOfRows) {
        for (let index = startIndex; index < noOfRows; index++)
            this.entity.processHVAllocationDetail.push({
                sourceProductId: null, allocationPercent: null, episodeProductId: null, episodeTitle: null, productLevel: null, tvProductId: null, tvProductTitle: null, flag: 0, mainGridIndex: 0, myIndex: 0, preserveSearchContext: false, createdDate: null, createdby: null, primaryKey: null, revisedBy: null, revisedDate: null
            });
    }

    public onClickAdd() {
        this.entity = new Entity();
        this.pushEmptyRows(0, this.allocationDtlMaxRowCount);
        this.searchModel = {};
        this.onClickAddRecord();
    }

    public onClickCalculate() {
        let enteredPercentage = 0;
        let numberOfAllocations = 0;
        let allocatePercentage = 0;
        this.entity.processHVAllocationDetail.filter(item => { return (item.episodeProductId != null && item.allocationPercent != null) }).forEach((item) => { enteredPercentage += item.allocationPercent })
        numberOfAllocations = this.entity.processHVAllocationDetail.filter(item => { return (item.episodeProductId != null && item.allocationPercent == null) }).length;
        if (numberOfAllocations) {
            allocatePercentage = parseFloat(((100 - (+(Math.round(parseFloat(enteredPercentage + "e+6")) + "e-6"))) / numberOfAllocations).toFixed(6));
            this.entity.processHVAllocationDetail.filter(item => { return (item.episodeProductId != null && item.allocationPercent == null) }).forEach((item) => { item.allocationPercent = allocatePercentage })
        }
    }

    public onClickSave() {
        if (this.entity.level.toUpperCase().trim() != "SEASON" && this.entity.level.toUpperCase().trim() != "SERIES") {
            this.showMessage("Please select a Series or Season level product for criteria").subscribe(result => {
                this.setFocusAfterValidation("series/season", "HTML");
            });
            return;
        }
        for (let index = 0; index < this.entity.processHVAllocationDetail.length; index++) {
            if ((this.entity.processHVAllocationDetail[index].allocationPercent || this.entity.processHVAllocationDetail[index].allocationPercent == 0) && this.entity.processHVAllocationDetail[index].productLevel && this.entity.processHVAllocationDetail[index].productLevel.toUpperCase().trim() != "EPISODE") {
                this.showMessage("To Episode '" + this.entity.processHVAllocationDetail[index].episodeTitle + "' is not valid. Please select an episode level product").subscribe(result => {
                    this.setFocusAfterValidation("episode" + index, "HTML");
                });
                return;
            }
        }
        this.entity.allocationDetail = this.setAllocations();
        if (!this.entity.allocationDetail) {
            this.showMessage("Please select atleast one To Episode and Allocation Percentage").subscribe(result => {
                if (!this.entity.processHVAllocationDetail[0].episodeProductId)
                    this.setFocusAfterValidation("episode0", "HTML");
                else if (!this.entity.processHVAllocationDetail[0].allocationPercent)
                    this.setFocusAfterValidation("allocationPercent0", "HTML");
            });
            return;
        }
        else
            this.onClickSaveRecord({ Flag: this.entity.Flag, SourceProductId: this.entity.sourceProductId, AllocationDetail: this.entity.allocationDetail });
    }

    private setAllocations(): string {
        let manualAllocations = "";
        this.entity.processHVAllocationDetail.filter((item) => { return item.episodeProductId != null }).forEach((item) => { if (item.allocationPercent || item.allocationPercent == 0) { manualAllocations += ((item.tvProductId ? item.tvProductId : "Null") + "~" + item.episodeProductId + "~" + item.allocationPercent.toFixed(6) + "|") } })
        return manualAllocations;
    }

    public postInsertUpdateGrid() {
        this.getGridData({});
    }

    public postOnReturn() {
        if (this.mode == UserMessages.PageModeAdd)
            this.entity = new Entity();
    }

    public postonDeleteGridRow() {
        this.entity = new Entity();
        this.getGridData({});
    }

    public onChangeFromSelection(rowIndex, value) {
        this.entity.processHVAllocationDetail[rowIndex].tvProductTitle = this.getItemData(this.tvProductList, value, null);
        this.entity.processHVAllocationDetail[rowIndex].tvProductId = value;
    }

    public openFlyoffSearch(rowIndex, mode) {
        this.flyOffMode = mode;
        this.flyoffIndex = rowIndex;
        this.globalProdSearch.openGlobalProdSearch(true);
    }

    public closeDialog() {
        this.flyOffMode == "series/season" ? setTimeout(() => { this.setFocusAfterValidation('series/season', 'HTML') }) : setTimeout(() => { this.setFocusAfterValidation('episode' + this.flyoffIndex, 'HTML') });
        this.flyOffMode = "";
        this.tempFlyoffRow = null;
    }

    public onClickflyoff(e) {
        this.tempFlyoffRow = e;
    }

    public ondblClickflyoff(e) {
        switch (this.flyOffMode) {
            case "series/season":
                this.entity.level = e.dataItem.level;
                this.entity.sourceProductId = e.dataItem.productId;
                this.entity.productTitle = e.dataItem.productTitle;
                this.updateProductLocalStorage(e);
                break;
            case "episode":
                this.entity.processHVAllocationDetail[this.flyoffIndex].productLevel = e.dataItem.level;
                this.entity.processHVAllocationDetail[this.flyoffIndex].episodeProductId = e.dataItem.productId;
                this.entity.processHVAllocationDetail[this.flyoffIndex].episodeTitle = e.dataItem.productTitle;
                this.updateProductLocalStorage(e);
                break;
            default: break;
        }
        this.closeDialog();
        this.globalProdSearch.openGlobalProdSearch(false);
    }

    public onFlyOffOk() {
        if (!this.tempFlyoffRow) {
            this.showMessage(UserMessages.okselectRecord);
            return;
        }
        this.ondblClickflyoff(this.tempFlyoffRow);
    }

    public clearFlyOffSearchCustom(event, rowindex, source) {
        event.target.previousElementSibling.previousElementSibling.value = "";
        event.target.parentNode.classList.remove('focused');
        switch (source) {
            case "series/season":
                this.entity.productTitle = this.entity.sourceProductId = this.entity.level = null;
                break;
            case "episode":
                this.entity.processHVAllocationDetail[rowindex].productLevel = null;
                this.entity.processHVAllocationDetail[rowindex].episodeProductId = null;
                this.entity.processHVAllocationDetail[rowindex].episodeTitle = null;
                break;
            default: break;
        }
    }

    public closeChild() {
        this.close();
        if (this.selectedRow)
            this.onSelectGridRow(this.selectedRow);
    }

    GridModel = [{ field: "productTitle", title: "Title", width: 400, filterable: true },
    { field: "level", title: "Level", width: 200, filterable: true },
    { field: "sourceSelectionId", title: "Selection", width: 140, filterable: true }];
}

class Entity {
    detailLength: number = 0;
    allocationDetail: string = '';
    level: string = '';
    sourceProductId: string = '';
    productTitle: string = '';
    processHVAllocationDetail: ProcessHVAllocationDetail[] = new Array<ProcessHVAllocationDetail>();
}

class ProcessHVAllocationDetail {
    tvProductTitle: string = null;
    tvProductId: string = null;
    productLevel: string = null;
    episodeTitle: string = null;
    episodeProductId: string = null;
    allocationPercent: number = null;
}