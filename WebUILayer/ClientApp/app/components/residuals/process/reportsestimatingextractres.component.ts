import { Component, ViewContainerRef, Router, ViewChild } from '../../angular.component';
import { BaseComponent, ItemData } from '../../common/base.component';
import { ParisDBService, AuthenticationService, AutocompleteService, GlobalProdSearch } from '../../../../providers/providers.component';
import { GlobalSettings } from '../../../config/global-settings';
import { ToastsManager, ToastOptions } from 'ng2-toastr/ng2-toastr';
import { DialogService } from "../../kendo.component";
import { ApiActionName, UserMessages, Formats } from '../../common/constants';
import { forkJoin } from 'rxjs/observable/forkJoin';

@Component({
    selector: 'reportsestimatingextractres',
    templateUrl: './reportsestimatingextractres.component.html',
    host: { '(window:resize)': 'onWindowResize($event)' }
})
export class ReportsEstimatingExtractResComponent extends BaseComponent {
    public tempFlyoffRow: any;
    public mySelection: any = [];
    public currentUser: any;
    public emailRecipientList: Array<ItemData>;
    public selectedMenuValue: any;
    @ViewChild("runFrom") runFrom: any;
    @ViewChild("runTo") runTo: any;

    public runR2MList: Array<{ itemValue: string, itemData: string }> = [{ itemValue: '0', itemData: 'All' }, { itemValue: 'ADJ', itemData: 'Adjustments' },
    { itemValue: 'REV', itemData: 'Revenue and Expense' }, { itemValue: 'CIV', itemData: 'Calculation Item Code Value' }];

    constructor(public _router: Router, public aservice: AuthenticationService, public _message: DialogService, public toastr: ToastsManager, public vcr: ViewContainerRef, public toastrOptions: ToastOptions, private globalSettings: GlobalSettings, public service: ParisDBService, private autoservice: AutocompleteService, private globalProdSearch: GlobalProdSearch) {
        super(_router, aservice, _message, toastr, vcr, toastrOptions, service);
        this.isLoading = true;
        this.searchModel = new SearchModel();
        this.selectedMenuValue = { itemData: "Estimating Extract", itemValue: "/residuals/process/reports-estimating-extract" };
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
        this.runFrom.numericInput.nativeElement.setAttribute('maxlength', 3);
        this.runTo.numericInput.nativeElement.setAttribute('maxlength', 3);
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
        forkJoin([this.autoservice.GetListItemData({ itemValue: 2 }, ApiActionName.GetRunR2MList),
        this.autoservice.GetListItemData({}, ApiActionName.GetRecipientList),
        this.service.GetData({}, "SharedServices", "GetLoggedInUser")]).subscribe(results => {
            let tempData = [];
            results[0].json().forEach(d => {
                if ((d.itemValue.substring(0, 2) == 'NW') || (d.itemValue.substring(0, 2) == 'SY') || (d.itemValue.substring(0, 2) == 'FX') || (d.itemValue.substring(0, 2) == 'PT') || (d.itemValue.substring(0, 2) == 'BC'))
                    tempData.push(d);
            });
            this.runR2MList = tempData;
            this.emailRecipientList = results[1].json();
            this.currentUser = results[2].json().entity.userId;
            this.onChangeAutoComplete(this.getFirstItemValueFromContainer(this.runR2MList), 'runR2MList');
            this.onChangeAutoComplete(this.currentUser, 'emailRecipientList');
            this.isLoading = false;
        }, errData => { this.isLoading = false });
    }

    public onChangeAutoComplete(value, mode) {
        switch (mode) {
            case 'runR2MList':
                this.searchModel.runR2MCode = value ? value : null;
                this.searchModel.runR2MDesc = this.getItemData(this.runR2MList, value, null);
                break;
            case 'emailRecipientList':
                this.searchModel.emailRecipient = value ? value : null;
                this.searchModel.emailRecipientDesc = this.getItemData(this.emailRecipientList, value, null);
                break;
            default:
                break;
        }
    }

    public onChangeSeriesAlphaCode() {
        this.onClickSearch();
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
                multiProductValue = multiProductValue + <string>d.episodeNbr + "~|";
            });
            multiProductValue == '' ? null : multiProductValue;
        }
        this.searchModel.productStr = multiProductValue;
    }

    public onClickSearch() {
        this.getGridData({ productId: this.searchModel.productId, seriesAlphaCode: this.searchModel.seriesAlphaCode });
    }

    public onClickReset() {
        this.searchModel = new SearchModel();
        this.GridResult = null;
        this.gridData = null;
        this.onChangeAutoComplete(this.currentUser, 'emailRecipientList');
    }

    private validateExtract() {
        if (!this.searchModel.seriesAlphaCode && !this.searchModel.productId) {
            this.showMessage("Please enter a Series Alpha Code or select a Product title");
            return false;
        }
        if (!this.searchModel.foreignFreeLevelIndicator) {
            if (!this.searchModel.runTo) {
                this.showMessage("Run To should not be blank.")
                return false;
            }
            if (!this.searchModel.avgContractRevEpisodeFormatted && this.searchModel.avgContractRevEpisodeFormatted < 0) {
                this.showMessage("Average Contracted Revenue Per Episode should not be blank.")
                return false;
            }
        }
        if (!this.mySelection) {
            this.showMessage("No Products to Extract");
            return false;
        }
        return true
    }

    public onClickExtract() {
        if (this.validateExtract()) {
            this.isLoading = true;
            this.searchModel.avgContractRevEpisode = this.searchModel.avgContractRevEpisodeFormatted ? this.searchModel.avgContractRevEpisodeFormatted.toFixed(2) : null;
            if (this.searchModel.seriesAlphaCode && this.searchModel.productId)
                this.searchModel.seriesAlphaCode = null;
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

    public onClickForeignFreeLevel() {
        if (this.searchModel.foreignFreeLevelIndicator == true) {
            this.searchModel.runFrom = null;
            this.searchModel.runTo = null;
            this.searchModel.avgContractRevEpisodeFormatted = this.searchModel.avgContractRevEpisode = 0.00;
            this.onChangeAutoComplete(this.getFirstItemValueFromContainer(this.runR2MList), 'runR2MList');
        }
    }

    GridModel = [{ field: "episodeNbr", title: "Product #", width: 200, filterable: true },
    { field: "seasonProductTitle", title: "Season", width: 200, filterable: true },
    { field: "productTitle", title: "Title", width: 150, filterable: true },
    { field: "photoDt", title: "Photo Date", width: 150, filterable: true, filter: 'date', format: "{0:MM/dd/yyyy}" }]
}

class SearchModel {
    avgContractRevEpisodeFormatted: number = 0.00;
    foreignFreeLevelIndicator: boolean = false;
    breakByGuild: boolean = false;
}