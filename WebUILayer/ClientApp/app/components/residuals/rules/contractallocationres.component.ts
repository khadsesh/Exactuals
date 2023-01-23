import { Component, ViewContainerRef, Router, NgZone } from '../../angular.component';
import { BaseComponent, ItemDataInteger, ItemData, } from '../../common/base.component';
import { ParisDBService, AuthenticationService, AutocompleteService } from '../../../../providers/providers.component';
import { GlobalSettings } from '../../../config/global-settings';
import { ToastsManager, ToastOptions } from 'ng2-toastr/ng2-toastr';
import { DialogService } from "../../kendo.component";
import { forkJoin } from 'rxjs/observable/forkJoin';
import { UserMessages, ApiActionName, Formats } from '../../common/constants';

@Component({
    selector: 'contract-allocationres',
    templateUrl: './contractallocationres.component.html',
    host: { '(window:resize)': 'onWindowResize($event)' }
})
export class ContractAllocationResComponent extends BaseComponent {
    public selectedMenuValue: any;
    public madeForMarketList: Array<ItemData>;
    public productTypeList: Array<ItemDataInteger>;
    public productLengthList: Array<ItemDataInteger>;
    public allocationOpionList: Array<ItemDataInteger>;

    constructor(public _router: Router, public aservice: AuthenticationService, public _message: DialogService, public toastr: ToastsManager, public vcr: ViewContainerRef, public toastrOptions: ToastOptions, private globalSettings: GlobalSettings, public service: ParisDBService, private autoservice: AutocompleteService, public zone: NgZone) {
        super(_router, aservice, _message, toastr, vcr, toastrOptions, service);
        this.isLoading = true;
        this.selectedMenuValue = { itemData: "Allocation", itemValue: "/residuals/rules/allocation" };
        this.entity = new Entity();
        this.searchModel = { versionEffDate: '', versionExpDate: '' };
    }

    ngOnInit() {
        this.setEntity();
        this.setWindowAccessId(this.globalSettings);
        this.SetSpliterHeight(window.innerHeight);
        this.windowCurrentHeight = window.innerHeight;
        this.getData();
    }

    ngDoCheck() {
        this.SetSpliterHeight(window.innerHeight);
        this.config.height = this.setGridViewHeight(50);
    }

    private setEntity() {
        let selectedNode = localStorage.getItem("selectedGuild") ? JSON.parse(localStorage.getItem("selectedGuild")) : null;
        if (selectedNode) {
            this.entity.guildStkRoleId = selectedNode.guildStkRoleId;
            this.entity.contractVersionId = selectedNode.contractVersionId;
        }
    }

    private getData() {
        forkJoin([this.autoservice.GetListItemData({ ItemValue: 1 }, ApiActionName.GetMFMList),
        this.autoservice.GetListItemData({ ItemData: "PRODUCT_TYPE", ItemValue: 1, SortOrder: '1' }, ApiActionName.GetMarketSystemCodeDescriptionList),
        this.autoservice.GetListItemData({ ItemData: "PRODUCT_LENGTH", ItemValue: 1 }, ApiActionName.GetMarketSystemCodeDescriptionList),
        this.autoservice.GetListItemData({ ItemData: "RES_ALLOC_OPTIONS", ItemValue: 1 }, ApiActionName.GetMarketSystemCodeDescriptionList),
        this.service.GetData({ guildStkRoleId: this.entity.guildStkRoleId, contractVersionId: this.entity.contractVersionId, mode: 'C' }, "SharedServices", "GetResidualContractHeader"),
        this.service.SearchData({ contractVersionId: this.entity.contractVersionId }, this.controllerName)]).subscribe(results => {
            this.madeForMarketList = results[0].json();
            this.madeForMarketList.unshift({ itemData: "ALL", itemValue: null });
            this.productTypeList = results[1].json();
            this.productLengthList = results[2].json();
            this.allocationOpionList = results[3].json();
            this.bindHeader(results[4]);
            this.bindGrid(results[5]);
            this.isLoading = false;
        }, errData => { this.isLoading = false });
    }

    private gridSearch() {
        forkJoin([this.service.GetData({ guildStkRoleId: this.entity.guildStkRoleId, contractVersionId: this.entity.contractVersionId, mode: 'C' }, "SharedServices", "GetResidualContractHeader"),
        this.service.SearchData({ contractVersionId: this.entity.contractVersionId }, this.controllerName)]).subscribe(results => {
            this.bindHeader(results[0]);
            this.bindGrid(results[1]);
            this.isLoading = false;
        }, errData => { this.isLoading = false });
    }

    private bindHeader(result) {
        if (result.json().message.status) {
            this.searchModel = result.json().entity;
            if (this.searchModel)
                this.searchModel.allocationType = (this.searchModel.allocationType && this.searchModel.allocationType.toUpperCase() != "MULTIPLE") ? this.searchModel.allocationType + " (Maintenance is required only when the contract version's Allocation option is 'Multiple')" : this.searchModel.allocationType
        }
        else
            this.showMessage(result.json().message.lastUserMessage, UserMessages.showMessageTitle, result.json().message.userMessages);
    }

    public postLoadGridData() {
        if (this.selectedRow) {
            var selectedRecord = this.gridData.data.filter((i) => i.contractAllocationOptionId == this.selectedRow.dataItem.contractAllocationOptionId);
            if (selectedRecord)
                this.highlightedRows = [selectedRecord[0].myIndex];
            else
                this.highlightedRows = [];
        }
        if (this.GridResult.length == 0)
            this.setButtonPanelAccess(true, true, true);
    }

    public processGridResultBeforeLoadData() {
        if (this.GridResult)
            this.GridResult.forEach((d) => {
                if (d.beginReleaseDate != null)
                    d.beginReleaseDate = new Date(this.datePipe.transform(d.beginReleaseDate, Formats.DateFormat));
                if (d.endReleaseDate != null)
                    d.endReleaseDate = new Date(this.datePipe.transform(d.endReleaseDate, Formats.DateFormat));
            });
    }

    public postonSelectGridRow(e) {
        this.postSelectGridRow(e);
    }

    public postonDoubleClickGridRow(e) {
        this.postSelectGridRow(e);
    }

    private postSelectGridRow(e) {
        this.searchModel.contractAllocationOptionId = this.entity.contractAllocationOptionId;
        this.getGridSelectedRecord({ contractAllocationOptionId: this.entity.contractAllocationOptionId });
    }

    public postSelectedRecord() {
        this.setEntity();
        this.entity.contractAllocationOptionId = this.searchModel.contractAllocationOptionId;
        this.entity.selectedMadeForMarketData = this.getItemData(this.madeForMarketList, this.entity.madeForMarketCode, null);
        this.entity.selectedProductTypeData = this.getItemData(this.productTypeList, this.entity.productTypeCode, null);
        this.entity.selectedProductLengthData = this.getItemData(this.productLengthList, this.entity.productLengthCode, null);
        this.entity.selectedAllocationOptionCodeData = this.getItemData(this.allocationOpionList, this.entity.allocationOptionCode, null);
        this.entity.beginReleaseDateSelected = this.ConvertToDateFormat(this.entity.beginReleaseDate);
        this.entity.endReleaseDateSelected = this.ConvertToDateFormat(this.entity.endReleaseDate);
    }

    public onChangeAutoComplete(value, source) {
        switch (source) {
            case 'madeForMarketList':
                this.entity.madeForMarketCode = value;
                this.entity.selectedMadeForMarketData = this.getItemData(this.madeForMarketList, value, null);
                break;
            case 'productTypeList':
                this.entity.productTypeCode = value;
                this.entity.selectedProductTypeData = this.getItemData(this.productTypeList, value, null);
                break;
            case 'productLengthList':
                this.entity.productLengthCode = value ? value : null;
                this.entity.selectedProductLengthData = this.getItemData(this.productLengthList, value, null);
                break;
            case 'allocationOpionList':
                this.entity.allocationOptionCode = value ? value : null;
                this.entity.selectedAllocationOptionCodeData = this.getItemData(this.allocationOpionList, value, null);
                break;
            default: break;
        }
    }

    public onClearDatepicker(value, source) {
        switch (source) {
            case 'beginningDate':
                this.entity.beginReleaseDateSelected = this.entity.beginReleaseDate = null;
                break;
            case 'endingDate':
                this.entity.endReleaseDateSelected = this.entity.endReleaseDate = null;
                break;
            default: break;
        }
    }

    public onChangeDatepicker(value, source) {
        switch (source) {
            case 'beginningDate':
                this.entity.beginReleaseDateSelected = value ? value : null;
                this.entity.beginReleaseDate = value ? this.ConvertToStringDateFormatFullLength(value) : null;
                break;
            case 'endingDate':
                this.entity.endReleaseDateSelected = value ? value : null;
                this.entity.endReleaseDate = value ? this.ConvertToStringDateFormatFullLength(value) : null;
                break;
            default: break;
        }
    }

    public onClickAdd() {
        this.entity = new Entity();
        this.setEntity();
        this.entity.selectedMadeForMarketData = this.getFirstItemDataFromContainer(this.madeForMarketList);
        this.entity.madeForMarketCode = this.getFirstItemValueFromContainer(this.madeForMarketList);
        this.entity.selectedProductTypeData = this.getFirstItemDataFromContainer(this.productTypeList);
        this.entity.productTypeCode = this.getFirstItemValueFromContainer(this.productTypeList);
        this.entity.selectedProductLengthData = this.getFirstItemDataFromContainer(this.productLengthList);
        this.entity.productLengthCode = this.getFirstItemValueFromContainer(this.productLengthList);
        this.onClickAddRecord();
    }

    public postInsertUpdateGrid() {
        this.gridSearch();
    }

    public postonDeleteGridRow() {
        this.gridSearch();
    }

    public closeChild() {
        this.close();
        if (this.selectedRow)
            this.onSelectGridRow(this.selectedRow);
    }

    public onClickBack() {
        this.globalSettings.currentScreen.routelink = "/residuals/rules/contract";
        this.navigateToParentChildPage(this.globalSettings, this.zone);
    }

    public onClickSave() {
        if (!(this.entity.beginReleaseDate || this.entity.endReleaseDate)) {
            this.showMessage('Both dates cannot be blank. Please enter either one or both.').subscribe(result => {
                this.setFocusAfterValidation("beginningDate");
            });
            return false;
        }
        if (this.entity.beginReleaseDateSelected && this.entity.endReleaseDateSelected && this.entity.endReleaseDateSelected < this.entity.beginReleaseDateSelected) {
            this.showMessage('Ending Date should be greater than Beginning Date.').subscribe(result => {
                this.setFocusAfterValidation("beginningDate");
            });
            return;
        }
        if (this.entity.beginReleaseDateSelected && !this.isValidDateRange("Beginning Date", this.entity.beginReleaseDateSelected))
            return;
        if (this.entity.endReleaseDateSelected && !this.isValidDateRange("Ending Date", this.entity.endReleaseDateSelected))
            return;
        if (!this.validateDate(this.entity.beginReleaseDate)) {
            if (this.entity.beginReleaseDate == Formats.DatePlaceHolder)
                this.entity.beginReleaseDate = null;
            else {
                this.showMessage("Invalid Beginning Date").subscribe(result => {
                    this.setFocusAfterValidation("beginningDate");
                });
                return;
            }
        }
        if (!this.validateDate(this.entity.endReleaseDate)) {
            if (this.entity.endReleaseDate == Formats.DatePlaceHolder)
                this.entity.endReleaseDate = null;
            else {
                this.showMessage("Invalid Ending Date").subscribe(result => {
                    this.setFocusAfterValidation("endingDate");
                });
                return;
            }
        }
        this.onClickSaveRecord(this.entity);
    }

    public postclickAddRecord() {
        setTimeout(() => {
            this.setFocusAfterValidation("madeForMarketList");
        }, 100);
    }

    public postclickUpdateRecord() {
        this.postclickAddRecord();
    }

    GridModel = [{ field: 'madeForMarketDesc', title: 'Made for Market', width: 120, filterable: true },
    { field: 'productType', title: 'Product Type', width: 120, filterable: true },
    { field: 'productLength', title: 'Product Length', width: 120, filterable: true },
    { field: 'beginReleaseDate', title: 'Beginning Date', width: 150, filterable: true, filter: "date", format: "{0:MM/dd/yyyy}" },
    { field: 'endReleaseDate', title: 'Ending Date', width: 150, filterable: true, filter: "date", format: "{0:MM/dd/yyyy}" },
    { field: 'allocationOption', title: 'Allocation Option', width: 150, filterable: true }]
}

class Entity { }