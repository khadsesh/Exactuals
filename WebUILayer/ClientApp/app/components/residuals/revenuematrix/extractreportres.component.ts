import { Component, ViewContainerRef, Router } from '../../angular.component';
import { BaseComponent, ItemData, } from '../../common/base.component';
import { ParisDBService, AuthenticationService, AutocompleteService, GlobalProdSearch } from '../../../../providers/providers.component';
import { GlobalSettings } from '../../../config/global-settings';
import { ToastsManager, ToastOptions } from 'ng2-toastr/ng2-toastr';
import { DialogService } from "../../kendo.component";
import { ApiActionName, UserMessages, Formats } from '../../common/constants';

@Component({
    selector: 'extract-reportres',
    templateUrl: './extractreportres.component.html',
    host: { '(window:resize)': 'onWindowResize($event)' }
})

export class ExtractReportResComponent extends BaseComponent {
    public reportGroupList: Array<ItemData>;
    private tempFlyoffRow: any;

    constructor(public _router: Router, public aservice: AuthenticationService, public _message: DialogService, public toastr: ToastsManager, public vcr: ViewContainerRef, public toastrOptions: ToastOptions, private globalSettings: GlobalSettings, public service: ParisDBService, private autoservice: AutocompleteService, private globalProdSearch: GlobalProdSearch) {
        super(_router, aservice, _message, toastr, vcr, toastrOptions, service);
        this.isLoading = true;
        this.entity = new Entity();
        this.globalProdSearch.singleClickRowSelected.subscribe(row => {
            this.tempFlyoffRow = { dataItem: row };
            this.onclickOk();
        });
        this.globalProdSearch.doubleClickRowSelected.subscribe(row => {
            this.ondblClickflyoff(row);
        });
    }

    ngOnInit() {
        this.setWindowAccessId(this.globalSettings);
        this.windowCurrentHeight = window.innerHeight;
        this.SetSpliterHeight(window.innerHeight);
        this.getReportGroupList();
    }

    ngOnDestroy() {
        this.globalProdSearch.singleClickRowSelected.observers = [];
        this.globalProdSearch.doubleClickRowSelected.observers = [];
    }

    private getReportGroupList() {
        this.autoservice.GetListItemData({ itemData: 'MatrixRefresh' }, ApiActionName.GetTVReportGroupList).subscribe(results => {
            this.reportGroupList = results.json();
            this.isLoading = false;
        }, errData => { this.isLoading = false });
    }

    public onChangeReportGroup(value) {
        [this.entity.selectedReportGroup, this.entity.reportGroup] = this.prepareMultiselectValue(value);
    }

    public onChangePeriodEndDate(value) {
        this.entity.periodEndDate = value ? value : null;
        this.entity.periodEndDateFormatted = value ? this.ConvertToStringDateFormatFullLength(this.entity.periodEndDate) : null;
    }

    public onClearPeriodEndDate() {
        this.entity.periodEndDate = this.entity.periodEndDateFormatted = null;
    }

    public openFlyoffSearch() {
        this.globalProdSearch.openGlobalProdSearch(true);
        this.tempFlyoffRow = null;
    }

    public ondblClickflyoff(e) {
        this.globalProdSearch.openGlobalProdSearch(false);
        this.entity.seriesTitle = e.dataItem.seriesTitle;
        this.entity.seasonTitle = e.dataItem.seasonTitle;
        this.entity.episodeTitle = e.dataItem.episodeTitle;
        this.entity.productId = e.dataItem.productId;        
        this.isLoading = true;
        this.service.SearchDataForDetail({ productId: this.entity.productId, actionType: "ProductType" }, "SetupTalent").subscribe(result => {
            if (result.json().message.status) {
                let productTypeEntity = result.json().entity.setupTalentProductTypeEntity;
                localStorage.removeItem("setupTalentPayeeBeneficMetaData");
                localStorage.setItem("selectedProduct", JSON.stringify({
                    "productId": e.dataItem.productId, "productTitle": e.dataItem.productTitle, "mpmNumber": e.dataItem.mpmNumber, "type": e.dataItem.type,
                    "productType": e.dataItem.productType, "seriesTitle": e.dataItem.seriesTitle, "seasonTitle": e.dataItem.seasonTitle,
                    "productSearchType": (productTypeEntity.productType == "SERIES" || productTypeEntity.productType == "SEASON" || productTypeEntity.productType == "EPISODE") ? 1 : 2,
                    "tvIndicator": e.dataItem.tvIndicator, "principalPhotography": e.dataItem.formatedPhotoBeginDate, "madeForDescription": e.dataItem.madeForDescription
                }));
            }
            else
                this.showMessage(result.json().message.lastUserMessage, UserMessages.showMessageTitle, result.json().message.userMessages);
            this.isLoading = false;
        }, function (error) { this.isLoading = false; });
        setTimeout(() => { this.setFocusAfterValidation('product', 'HTML') });
    }

    public onClickflyoff(e) {
        this.tempFlyoffRow = e;
    }

    public onclickOk() {
        if (!this.tempFlyoffRow) {
            this.showMessage(UserMessages.okselectRecord);
            return;
        }
        this.ondblClickflyoff(this.tempFlyoffRow);
    }

    public postClearFlyOffSearch(source) {
        this.entity.seriesTitle = this.entity.seasonTitle = this.entity.episodeTitle = this.entity.productId = null;
    }

    public onClickSubmit() {
        if (!this.validateDate(this.entity.periodEndDateFormatted)) {
            if (this.entity.periodEndDateFormatted == Formats.DatePlaceHolder)
                this.onChangePeriodEndDate(null);
            else {
                this.showMessage("Invalid Period End Date").subscribe(result => {
                    this.setFocusAfterValidation("periodEndDate");
                });
                return;
            }
        }
        this.entity.Flag = this.ActionFlags.Add;
        this.entity.reportParameter = (this.entity.reportGroup ? this.entity.reportGroup : '') + "|" +
            (this.entity.periodEndDateFormatted ? this.entity.periodEndDateFormatted : '') + "|" + (this.entity.productId ? this.entity.productId : '');
        this.entity.toDate = this.ConvertToStringDateFormatFullLength(new Date());
        this.onClickSaveRecord(this.entity);
    }

    public onClickClear() {
        this.entity = new Entity();
    }

    public postInsertUpdateGrid() {
        if (this.message.status) {
            this.showMessage('Your Request has been batched and you will be notified by e-mail when it is completed.');
            this.onClickClear();
        }
    }
}

class Entity { }