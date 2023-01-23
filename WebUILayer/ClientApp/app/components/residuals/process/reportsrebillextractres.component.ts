import { Component, ViewContainerRef, Router, ViewChild } from '../../angular.component';
import { BaseComponent, ItemData } from '../../common/base.component';
import { ParisDBService, AuthenticationService, AutocompleteService, GlobalProdSearch } from '../../../../providers/providers.component';
import { GlobalSettings } from '../../../config/global-settings';
import { ToastsManager, ToastOptions } from 'ng2-toastr/ng2-toastr';
import { DialogService } from "../../kendo.component";
import { ApiActionName, UserMessages, Formats } from '../../common/constants';
import { forkJoin } from 'rxjs/observable/forkJoin';

@Component({
    selector: 'reportsrebillextractres',
    templateUrl: './reportsrebillextractres.component.html',
    host: { '(window:resize)': 'onWindowResize($event)' }
})
export class ReportsReBillExtractResComponent extends BaseComponent {
    public tempFlyoffRow: any;
    public mySelection: any = [];
    public emailRecipientList: Array<ItemData>;
    public r2MList: Array<ItemData>;
    public currentUser: any;
    public selectedMenuValue: any;
    @ViewChild("taxRate") taxRate: any;

    constructor(public _router: Router, public aservice: AuthenticationService, public _message: DialogService, public toastr: ToastsManager, public vcr: ViewContainerRef, public toastrOptions: ToastOptions, private globalSettings: GlobalSettings, public service: ParisDBService, private autoservice: AutocompleteService, private globalProdSearch: GlobalProdSearch) {
        super(_router, aservice, _message, toastr, vcr, toastrOptions, service);
        this.isLoading = true;
        this.searchModel = new SearchModel();
        this.selectedMenuValue = { itemData: "Re-Bill Extract", itemValue: "/residuals/process/reports-re-bill-extract" };
        this.config.selectable.mode = 'multiple';
        this.config.selectable.checkboxOnly = true;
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
        this.windowCurrentHeight = window.innerHeight;
        this.taxRate.numericInput.nativeElement.setAttribute('maxlength', 8);
        this.fillAutoComplete();
    }

    ngOnDestroy() {
        this.globalProdSearch.singleClickRowSelected.observers = [];
        this.globalProdSearch.doubleClickRowSelected.observers = [];
    }

    ngDoCheck() {
        this.config.height = this.setGridViewHeight(50);
    }

    private fillAutoComplete() {
        forkJoin([this.autoservice.GetListItemData({ sort: 1 }, ApiActionName.GetMarketListRes),
        this.autoservice.GetListItemData({}, ApiActionName.GetRecipientList),
        this.service.GetData({}, "SharedServices", "GetLoggedInUser")]).subscribe(results => {
            let tempData = [];
            results[0].json().forEach(d => {
                if ((d.itemValue == 'FOD') || (d.itemValue == 'NW') || (d.itemData == 'ALL'))
                    tempData.push({ itemValue: d.itemValue, itemData: d.itemValue == null ? 'ALL' : d.itemValue });
            });
            this.r2MList = tempData;
            this.emailRecipientList = results[1].json();
            this.currentUser = results[2].json().entity.userId;
            this.onChangeAutoComplete(null, 'r2MList');
            this.onChangeAutoComplete(this.currentUser, 'emailRecipientList');
            this.isLoading = false;
        }, errData => { this.isLoading = false });
    }

    public onChangeAlphaCode() {
        this.onClickSearch();
    }

    public onChangeAutoComplete(value, mode) {
        switch (mode) {
            case 'r2MList':
                this.searchModel.r2MCode = value ? value : null;
                this.searchModel.r2MDesc = this.getItemData(this.r2MList, value, null);
                break;
            case 'emailRecipientList':
                this.searchModel.emailRecipient = value ? value : null;
                this.searchModel.emailRecipientDesc = this.getItemData(this.emailRecipientList, value, null);
                break;
            default:
                break;
        }
    }

    public openFlyoffSearch() {
        this.globalProdSearch.openGlobalProdSearch(true);
    }

    public postClearFlyOffSearch() {
        this.searchModel.productId = this.searchModel.productTitle = null;
    }

    public onClickflyoff(e) {
        this.tempFlyoffRow = e;
    }

    public ondblClickflyoff(e) {
        this.searchModel.productId = e.dataItem.productId;
        this.searchModel.productTitle = e.dataItem.mpmNumber + ' - ' + e.dataItem.productTitle;
        this.updateProductLocalStorage(e);
        this.closeSearch();
    }

    public closeSearch() {
        this.globalProdSearch.openGlobalProdSearch(false);
        setTimeout(() => { this.setFocusAfterValidation('product', 'HTML') });
        this.tempFlyoffRow = null;
    }

    public onFlyOffOk() {
        if (!this.tempFlyoffRow) {
            this.showMessage(UserMessages.okselectRecord);
            return;
        }
        this.ondblClickflyoff(this.tempFlyoffRow);
    }

    public onChangeDate(value, source) {
        switch (source) {
            case "dateFrom":
                this.searchModel.dateFrom = value;
                this.searchModel.dateFromFormatted = value ? this.ConvertToStringDateFormatFullLength(value) : null;
                break;
            case "dateTo":
                this.searchModel.dateTo = value;
                this.searchModel.dateToFormatted = value ? this.ConvertToStringDateFormatFullLength(value) : null;
                break;
            default: break;
        }
    }

    public onClearDate(source) {
        switch (source) {
            case "dateFrom":
                this.searchModel.dateFrom = this.searchModel.dateFromFormatted = null;
                break;
            case "dateTo":
                this.searchModel.dateTo = this.searchModel.dateToFormatted = null;
                break;
            default: break;
        }
    }

    public processGridResultBeforeLoadData() {
        if (this.GridResult)
            this.GridResult.forEach((d) => {
                if (d.photoDt)
                    d.photoDt = new Date(this.datePipe.transform(d.photoDt, Formats.DateFormat));
            });
    }

    public postLoadGridData() {
        this.mySelection = [];
        this.mySelection = this.GridResult.filter(o => o.pickInd == 1);
        this.onMultiselect(this.mySelection);
    }

    public onMultiselect(SelectItems) {
        this.mySelection = SelectItems;
        let multiProductValue: string = '';
        let multiProductData: any = [];
        if (SelectItems.length > 0) {
            SelectItems.forEach(d => {
                multiProductData.push({ productStr: d.productId });
                multiProductValue = multiProductValue + <string>d.productId + "~";
            });
            multiProductValue == '' ? null : multiProductValue;
        }
        this.searchModel.productStr = multiProductValue;
    }

    public onClickSearch() {
        if (!this.validateDate(this.searchModel.dateFromFormatted)) {
            if (this.searchModel.dateFromFormatted == Formats.DatePlaceHolder)
                this.onChangeDate(null, "dateFrom");
            else {
                this.showMessage("Invalid From Date").subscribe(result => {
                    this.setFocusAfterValidation("dateFrom");
                });
                return false;
            }
        }
        if (!this.validateDate(this.searchModel.dateToFormatted)) {
            if (this.searchModel.dateToFormatted == Formats.DatePlaceHolder)
                this.onChangeDate(null, "dateTo");
            else {
                this.showMessage("Invalid To Date").subscribe(result => {
                    this.setFocusAfterValidation("dateTo");
                });
                return false;
            }
        }
        this.getGridData({ productId: this.searchModel.productId, alphaCode: this.searchModel.alphaCode });
    }

    public onClickReset() {
        this.searchModel = new SearchModel();
        this.GridResult = null;
        this.gridData = null;
        this.onChangeAutoComplete(null, 'r2MList');
        this.onChangeAutoComplete(this.currentUser, 'emailRecipientList');
    }

    private validateExtract() {
        if (!this.searchModel.alphaCode && !this.searchModel.productId) {
            this.showMessage("Please enter a Series Alpha Code or select a Product title");
            return false;
        }
        if (this.searchModel.dateFrom && !this.isValidDateRange("Check Date From", this.searchModel.dateFrom))
            return;
        if (this.searchModel.dateTo && !this.isValidDateRange("Check Date To", this.searchModel.dateTo))
            return;
        if (this.searchModel.dateFrom && this.searchModel.dateTo && this.searchModel.dateTo < this.searchModel.dateFrom) {
            this.showMessage('Check Date To should be greater or equal to Check Date From').subscribe(result => {
                this.setFocusAfterValidation("dateTo");
            });
            return;
        }
        if (!this.mySelection) {
            this.showMessage("No Products to Extract");
            return false;
        }
        return true;
    }

    public onClickExtract() {
        if (this.validateExtract()) {
            this.isLoading = true;
            this.searchModel.taxRate = this.searchModel.taxRateFormatted ? this.searchModel.taxRateFormatted.toFixed(2) : null;
            if (this.searchModel.alphaCode && this.searchModel.productId)
                this.searchModel.alphaCode = null;
            this.service.InsertUpdateData(this.searchModel, this.controllerName).subscribe(result => {
                this.message = result.json();
                if (this.message.status) {
                    this.close();
                    if (this.message.userMessages.length == 1)
                        this.showMessage(this.message.lastUserMessage, UserMessages.showMessageTitle);
                    this.onClickSearch();
                }
                else {
                    this.showMessage(this.message.lastUserMessage, UserMessages.showMessageTitle, this.message.userMessages);
                    this.isLoading = false;
                }
            }, function (error) { this.isLoading = false; });
        }
    }

    GridModel = [{ field: "episodeNbr", title: "Product #", width: 200, filterable: true },
    { field: "seasonProductTitle", title: "Season", width: 200, filterable: true },
    { field: "productTitle", title: "Title", width: 150, filterable: true },
    { field: "photoDt", title: "Photo Date", width: 150, filterable: true, filter: 'date', format: "{0:MM/dd/yyyy}" }]
}

class SearchModel { }