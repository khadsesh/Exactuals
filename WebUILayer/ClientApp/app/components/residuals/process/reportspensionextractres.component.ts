import { Component, ViewContainerRef, Router } from '../../angular.component';
import { BaseComponent, ItemData } from '../../common/base.component';
import { ParisDBService, AuthenticationService, AutocompleteService, GlobalProdSearch } from '../../../../providers/providers.component';
import { GlobalSettings } from '../../../config/global-settings';
import { ToastsManager, ToastOptions } from 'ng2-toastr/ng2-toastr';
import { DialogService } from "../../kendo.component";
import { ApiActionName, UserMessages, ToasterType } from '../../common/constants';
import { forkJoin } from 'rxjs/observable/forkJoin';

@Component({
    selector: 'reportspensionextractres',
    templateUrl: './reportspensionextractres.component.html',
    host: { '(window:resize)': 'onWindowResize($event)' }
})
export class ReportsPensionExtractResComponent extends BaseComponent {
    public selectedMenuValue: any;
    public tempFlyoffRow: any;
    public recipientTypeList: Array<ItemData>;
    public productTypeList: Array<{ itemValue: string, itemData: string }> = [{ itemValue: '1', itemData: 'Theatrical' }, { itemValue: '0', itemData: 'Non-Theatrical' }];

    constructor(public _router: Router, public aservice: AuthenticationService, public _message: DialogService, public toastr: ToastsManager, public vcr: ViewContainerRef, public toastrOptions: ToastOptions, private globalSettings: GlobalSettings, public service: ParisDBService, private autoservice: AutocompleteService, private globalProdSearch: GlobalProdSearch) {
        super(_router, aservice, _message, toastr, vcr, toastrOptions, service);
        this.isLoading = true;
        this.searchModel = new SearchModel();
        this.selectedMenuValue = { itemData: "Pension Extract", itemValue: "/residuals/process/reports-pension-extract" };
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
        forkJoin([this.autoservice.GetListItemData({}, ApiActionName.GetRecipientList),
        this.service.GetData({}, "SharedServices", "GetLoggedInUser")
        ]).subscribe(results => {
            this.recipientTypeList = results[0].json();
            this.searchModel.currentUser = results[1].json().entity.userId;
            this.onChangeMenuType(this.searchModel.currentUser, 'recipientType');
            this.isLoading = false;
        }, errData => { this.isLoading = false });
    }

    public onChangeMenuType(value, mode: string) {
        switch (mode) {
            case "recipientType":
                this.searchModel.recipientTypeCode = value ? value : null;
                this.searchModel.recipientTypeDesc = this.getItemData(this.recipientTypeList, value, null);
                break;
            case "productType":
                this.searchModel.productTypeCode = value ? value : null;
                this.searchModel.productTypeDesc = this.getItemData(this.productTypeList, value, null);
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

    public onClearPeriodEndingDate() {
        this.searchModel.periodEndDateFormatted = this.searchModel.periodEndDate = null;
    }

    public onChangePeriodEndingDate(value) {
        this.searchModel.periodEndDate = value;
        this.searchModel.periodEndDateFormatted = value ? this.ConvertToStringDateFormatFullLength(value) : null;
    }

    public onClickExtract() {
        if (this.searchModel.periodEndDate && !this.validateLastDayOfMonth(this.searchModel.periodEndDate, "periodEndDateFormatted"))
            return false;
        else {
            this.searchModel.pensionExtractStr = this.searchModel.periodEndDateFormatted + "~" + this.searchModel.recipientTypeCode + "~" + (this.searchModel.productId ? this.searchModel.productId : "") + "~" + this.searchModel.productTypeCode;
            this.isLoading = true;
            this.service.InsertUpdateData({ periodEndDateFormatted: this.searchModel.periodEndDateFormatted, pensionExtractStr: this.searchModel.pensionExtractStr }, this.controllerName).subscribe(result => {
                this.message = result.json();
                if (this.message.status) {
                    this.showToastrMessage(this.message.lastUserMessage, '', ToasterType.Success);
                    this.showMessage("Your request has been submitted and will be e-mailed to the specified recipient");
                }
                else
                    this.showMessage(this.message.lastUserMessage, UserMessages.showMessageTitle, this.message.userMessages);
                this.isLoading = false;
            }, errData => { this.isLoading = false });

        }
    }

    public onClickClear() {
        this.postClearFlyOffSearch();
        this.onClearPeriodEndingDate();
        this.onChangeMenuType(null, 'productType');
    }
}

class SearchModel { }