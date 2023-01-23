import { Component, Router, Input, EventEmitter, Output, NgZone, ViewChild, ElementRef, ViewEncapsulation } from '../../../angular.component';
import { DialogService, DialogResult, DialogRef } from '@progress/kendo-angular-dialog';
import { GlobalSettings } from '../../../../config/global-settings';
import { UserMessages } from '../../../common/constants';
import { Observable } from 'rxjs/Observable';
import { MessageComponent } from '../../../common/message.component';
import { ParisDBService, GlobalProdSearch } from '../../../../../providers/providers.component';
import { Subscription } from "rxjs/Subscription";

@Component({
    selector: 'product-search',
    templateUrl: './productsearchres.component.html',
    encapsulation: ViewEncapsulation.None
})

export class ProductSearchResComponent {
    private _isOpenedSearch: boolean = false;;

    @Input() set isOpenedSearch(value: boolean) {
        this._isOpenedSearch = value;
        if (value == true)
            this.openFlyoffSearch();
        else
            this.subscriptions.forEach(subscription => subscription.unsubscribe());
    }
    get isOpenedSearch(): boolean {
        return this._isOpenedSearch;
    }

    @Input() set clearSelectedProduct(value: boolean) {
        if (value == true)
            this.selectedProduct = null;
    }

    @Input('isSearchRequired') isSearchRequired: boolean = true;
    @Input('selectedProduct') selectedProduct;
    @Input('isDisabled') isDisabled;
    @Output('ondblClick')
    ondblClick = new EventEmitter<any>();

    public entity: any;
    private tempFlyoffSelectedRowData: any;
    public isLoading: boolean = false;
    private subscriptions: Subscription[] = [];

    constructor(public _router: Router, private zone: NgZone, public dialogService: DialogService, private globalSettings: GlobalSettings, public service: ParisDBService, private globalProdSearch: GlobalProdSearch) {
    }

    ngOnInit() {
        this.updateSelectedProduct();
    }

    ngOnDestroy() {
        this.globalProdSearch.singleClickRowSelected.observers = [];
        this.globalProdSearch.doubleClickRowSelected.observers = [];
    }

    private openFlyoffSearch() {
        this.subscriptions = [];
        this.subscriptions.push(this.globalProdSearch.singleClickRowSelected.subscribe(row => {
            this.tempFlyoffSelectedRowData = row;
            this.onclickOk();
        }));
        this.subscriptions.push(this.globalProdSearch.doubleClickRowSelected.subscribe(row => {
            this.ondblClickflyoff(row);
        }));
        this.subscriptions.push(this.globalProdSearch.closeSearch.subscribe(row => {
            this.subscriptions.forEach(subscription => subscription.unsubscribe());
        }));
        this.globalProdSearch.openGlobalProdSearch(true);
        this.tempFlyoffSelectedRowData = null;
    }

    private ondblClickflyoff(e) {
        this.entity = e.dataItem;
        this.getProductSearchType();
    }

    private onClickflyoff(e) {
        this.tempFlyoffSelectedRowData = e.dataItem;
    }

    private onclickOk() {
        if (this.tempFlyoffSelectedRowData) {
            this.entity = this.tempFlyoffSelectedRowData;
            this.getProductSearchType();
        }
        else
            this.showMessage(UserMessages.okselectRecord);
    }

    private closeSearch() {
        this.isOpenedSearch = false;
    }

    private getProductSearchType() {
        this.isLoading = true;
        localStorage.removeItem("setupTalentPayeeBeneficMetaData");
        this.service.SearchDataForDetail({ productId: this.entity.productId, actionType: "ProductType" }, "SetupTalent").subscribe(result => {
            if (result.json().message.status) {
                let productTypeEntity = result.json().entity.setupTalentProductTypeEntity;
                if (productTypeEntity.productType == "SERIES" || productTypeEntity.productType == "SEASON" || productTypeEntity.productType == "EPISODE")
                    this.entity.productSearchType = 1
                else
                    this.entity.productSearchType = 2
                this.setEventActionParam();
            }
            else
                this.showMessage(result.json().message.lastUserMessage, UserMessages.showMessageTitle, result.json().message.userMessages);
            this.isLoading = false;
        },
            function (error) { this.isLoading = false; });
    }

    private setEventActionParam() {
        this.isOpenedSearch = false;
        localStorage.setItem("selectedProduct", JSON.stringify({
            "productId": this.entity.productId, "productTitle": this.entity.productTitle, "mpmNumber": this.entity.mpmNumber, "type": this.entity.type,
            "productType": this.entity.productType, "seriesTitle": this.entity.seriesTitle, "seasonTitle": this.entity.seasonTitle, "productSearchType": this.entity.productSearchType,
            "tvIndicator": this.entity.tvIndicator, "principalPhotography": this.entity.formatedPhotoBeginDate, "madeForDescription": this.entity.madeForDescription, "episodeTitle": this.entity.episodeTitle
        }));
        this.selectedProduct = this.entity;
        this.ondblClick.emit(this.entity);
        this.subscriptions.forEach(subscription => subscription.unsubscribe());
        this.globalProdSearch.openGlobalProdSearch(false);
    }

    private showMessage(content: string, title: string = UserMessages.showMessageTitle, userMessages: Array<string> = null): Observable<DialogResult> {
        const dialog: DialogRef = this.dialogService.open({
            content: MessageComponent,
            actions: [
                { text: "Ok", primary: true }
            ],
            minWidth: 320
        });
        const messageInfo = dialog.content.instance;
        messageInfo.message = content;
        messageInfo.userMessages = userMessages ? userMessages.slice(0, userMessages.length - 1) : null;
        return dialog.result;
    }

    public updateSelectedProduct() {
        this.selectedProduct = localStorage.getItem("selectedProduct") ? JSON.parse(localStorage.getItem("selectedProduct")) : null;
    }
}