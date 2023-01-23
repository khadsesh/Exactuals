import { Component, ViewContainerRef, Router, Input, Output, EventEmitter, NgZone, ViewChild, ElementRef } from '../../angular.component';
import { BaseComponent, ItemData, ItemDataInteger } from '../../common/base.component';
import { ParisDBService, AuthenticationService, AutocompleteService } from '../../../../providers/providers.component';
import { ToastsManager, ToastOptions } from 'ng2-toastr/ng2-toastr';
import { DialogService } from "../../kendo.component";
import { forkJoin } from 'rxjs/observable/forkJoin';
import { UserMessages, ApiActionName, RulesMinimumsConstant } from '../../common/constants';

@Component({
    selector: 'productdetailupdateres',
    templateUrl: './productdetailupdateres.component.html',
    host: { '(window:resize)': 'onWindowResize($event)' },
    styles: [`
>>> .prs-audti-details{
    padding-top: 5px;
    padding-bottom: 5px;
    margin-bottom: 5px;
}
:host ::ng-deep auditdetail .prs-ad-sp:nth-of-type(1){display:none;}`]
})

export class ProductDetailUpdateResComponent extends BaseComponent {
    @Input('mode') mode;
    @Input('productId') productId;
    @Input('calledFrom') calledFrom;
    @Output('onSaveSuccess') onSaveSuccess = new EventEmitter<any>();
    @Output("onclickCancel") onclickCancel = new EventEmitter<any>();
    @Input("gridHeight") gridHeight: number;
    @ViewChild('siblingHeight') siblingHeightElem: ElementRef;

    public seriesIndicator: string = "2";
    public autoDataSource: AutoDataSource;
    public mySelection: any = [];

    constructor(public _router: Router, public aservice: AuthenticationService, public _message: DialogService, public toastr: ToastsManager, public vcr: ViewContainerRef, public toastrOptions: ToastOptions, public service: ParisDBService, private autoservice: AutocompleteService, private zone: NgZone) {
        super(_router, aservice, _message, toastr, vcr, toastrOptions, service);
        this.isLoading = true;
        this.entity = new Entity();
        this.autoDataSource = new AutoDataSource();
        this.controllerName = "SetupProductDetail";
        this.config.selectable.mode = 'multiple';
        this.config.selectable.checkboxOnly = true;
    }

    ngOnInit() {
        this.setEntity();
        this.getDetail();
    }

    ngDoCheck() {
        this.zone.runOutsideAngular(() => {
            this.kpScrollHeight = this.gridHeight - 130;
            this.config.height = this.kpScrollHeight - 115;
            if (this.siblingHeightElem != undefined)
                if (this.config.height <= this.siblingHeightElem.nativeElement.offsetHeight)
                    this.config.height = this.siblingHeightElem.nativeElement.offsetHeight - 40;
                else
                    this.config.height = this.kpScrollHeight - 115;
        });
    }

    private setEntity() {
        this.entity.productId = this.productId;
        this.entity.seriesIndicator = this.seriesIndicator;
        this.entity.flag = this.mode == "Add" ? this.ActionFlags.Add : this.ActionFlags.Update;
    }

    private getDetail() {
        if (this.calledFrom == 'streamingDate') {
            forkJoin([this.service.SearchDataForDetail({ productId: this.entity.productId, seriesIndicator: this.seriesIndicator, mode: "UpdateProductDetail" }, this.controllerName),
            this.service.SearchDataForDetail({ productId: this.entity.productId, mode: "StreamingDateDetail" }, this.controllerName)]).subscribe(results => {
                if (results[0].json().message.status)
                    this.entity.updateProductDetailEntity = results[0].json().entity ? results[0].json().entity.updateProductDetailEntity : null;
                else
                    this.showMessage(results[0].json().message.lastUserMessage, UserMessages.showMessageTitle, results[0].json().message.userMessages);
                if (results[1].json().message.status) {
                    this.entity.streamingDateDetail = results[1].json().entity;
                    this.entity.streamingDateDetail.selectedFreeStreamingWinDate = this.ConvertToDateFormat(this.entity.streamingDateDetail.freeStreamingWinDate);
                    this.entity.streamingDateDetail.selectedFirstWinStartDate = this.ConvertToDateFormat(this.entity.streamingDateDetail.firstWinStartDate);
                    this.entity.streamingDateDetail.selectedSecWinStartDate = this.ConvertToDateFormat(this.entity.streamingDateDetail.secWinStartDate);
                }
                else
                    this.showMessage(results[1].json().message.lastUserMessage, UserMessages.showMessageTitle, results[1].json().message.userMessages);
                this.isLoading = false;
            }, error => { this.isLoading = false; });
        }
        else {
            this.mySelection = [];
            forkJoin([this.service.SearchDataForDetail({ productId: this.entity.productId, seriesIndicator: this.seriesIndicator, mode: "UpdateProductDetail" }, this.controllerName),
            this.autoservice.GetListItemData({}, ApiActionName.GetResidualUsersList),
            this.autoservice.GetListItemData({ itemData: 'MEDIA', itemValue: 1 }, ApiActionName.GetMarketSystemCodeDescriptionList),
            this.autoservice.GetListItemData({ itemData: 1, itemValue: this.entity.productId }, ApiActionName.GetProductNumberList),
            this.autoservice.GetListItemData({ itemData: 'SHOW_TYPE', itemValue: 1 }, ApiActionName.GetMarketSystemCodeDescriptionList),
            this.autoservice.GetListItemData({ ItemValue: this.entity.productId }, ApiActionName.GetUPDNumberList),
            this.autoservice.GetListItemData({}, ApiActionName.GetReportTextList),
            this.autoservice.GetListItemData({}, ApiActionName.GetFreeWindowOverrideList),
                this.autoservice.GetListItemData({ itemData: 'NEW_MEDIA_PRODUCTION', itemValue: 1 }, ApiActionName.GetMarketSystemCodeDescriptionList),
            this.service.SearchDataForDetail({ productId: this.entity.productId, mode: "AllocationExcludesList" }, this.controllerName),
            ]).subscribe(results => {
                if (results[0].json().message.status) {
                    this.entity.updateProductDetailEntity = results[0].json().entity ? results[0].json().entity.updateProductDetailEntity : null;
                    this.entity.updateProductDetailEntity.budgetAmount = (this.entity.updateProductDetailEntity && this.entity.updateProductDetailEntity.defaultOverallBudgetAmount) ? this.entity.updateProductDetailEntity.defaultOverallBudgetAmount : null;
                }
                else
                    this.showMessage(results[0].json().message.lastUserMessage, UserMessages.showMessageTitle, results[0].json().message.userMessages);
                this.autoDataSource.analystList = results[1].json();
                this.autoDataSource.mediaTypeList = [];
                let mediaTypeList = results[2].json();
                this.autoDataSource.productionNumberList = results[3].json();
                this.autoDataSource.showTypeList = results[4].json();
                this.autoDataSource.updNumberList = results[5].json();
                this.autoDataSource.reportGroupList = results[6].json();
                this.autoDataSource.freeWindowOverrideList = results[7].json();
                this.autoDataSource.newMediaProductionList = results[8].json();
                mediaTypeList.forEach((d) => {
                    if (d.itemValue != RulesMinimumsConstant.MediaCode)
                        this.autoDataSource.mediaTypeList.push(d);
                });
                if (results[9].json().message.status) {
                    this.GridResult = results[9].json().entity.productDetailAllocationExcludesEntity;
                    this.loadData();
                    this.postLoadGridData();
                }
                else {
                    this.showMessage(results[9].json().message.lastUserMessage, UserMessages.showMessageTitle, results[9].json().message.userMessages);
                    this.loadData();
                }
                this.setUpdateEntity();
                this.isLoading = false;
            }, error => { this.isLoading = false; });
        }
    }

    private setUpdateEntity() {
        this.entity.updateProductDetailEntity.selectedAnalystData = this.getItemData(this.autoDataSource.analystList, this.entity.updateProductDetailEntity.preparerId, null);
        this.entity.updateProductDetailEntity.selectedMediaTypeData = this.getItemData(this.autoDataSource.mediaTypeList, this.entity.updateProductDetailEntity.mediaCode, null);
        this.entity.updateProductDetailEntity.selectedShowTypeData = this.getItemData(this.autoDataSource.showTypeList, this.entity.updateProductDetailEntity.showTypeCode, null);
        this.entity.updateProductDetailEntity.selectedUPDNumberData = this.getItemData(this.autoDataSource.updNumberList, this.entity.updateProductDetailEntity.updNumber, null);
        this.entity.updateProductDetailEntity.selectedObligationData = this.getItemData(this.autoDataSource.obligationList, this.entity.updateProductDetailEntity.resObligation, null);
        this.entity.updateProductDetailEntity.selectedProductionNumberData = this.getItemData(this.autoDataSource.productionNumberList, this.entity.updateProductDetailEntity.productionNumber, null);
        this.entity.updateProductDetailEntity.selectedReportGroupData = this.getItemData(this.autoDataSource.reportGroupList, this.entity.updateProductDetailEntity.reportGroupCode, null);
        this.entity.updateProductDetailEntity.selectedFreeWindowOverrideData = this.getItemData(this.autoDataSource.freeWindowOverrideList, this.entity.updateProductDetailEntity.freeWindowOverrideCode, null);
        this.entity.updateProductDetailEntity.selectedNewMediaProductionData = this.getItemData(this.autoDataSource.newMediaProductionList, this.entity.updateProductDetailEntity.newMediaProductionCode, null);
        if (this.entity.updateProductDetailEntity.productType == null)
            this.entity.updateProductDetailEntity.productType = "TITLE";
    }

    public postLoadGridData() {
        this.mySelection = [];
        this.mySelection = this.GridResult.filter(o => o.excludeIndicator == true);
    }

    public onMultiselect(selectedItems) {
        this.mySelection = selectedItems;
    }

    public onClickSave() {
        if (!this.numberRangeValidationWithFocus(this.entity.updateProductDetailEntity.budgetAmount, 0.01, 999999999999.99, 'Budget Amount should range only between 0.01 and 999,999,999,999.99', "budgetAmount"))
            return false;
        if (this.entity.updateProductDetailEntity.productType != "SERIES" && this.entity.updateProductDetailEntity.productType != "SEASON") {
            if (!this.numberRangeValidationWithFocus(this.entity.updateProductDetailEntity.runTimeOverride, 0, 999999999, 'Override Time Slot should range only between 0 and 999999999', "overrideTimeSlot"))
                return false;
        }
        if (this.entity.updateProductDetailEntity.productType == "SEASON") {
            if (!this.numberRangeValidationWithFocus(this.entity.updateProductDetailEntity.contractEpisodeCount, 0, 999999999, 'Contracted Episodes should range only between 0 and 999999999', "ContractedEpisode"))
                return false;
            if (!this.numberRangeValidationWithFocus(this.entity.updateProductDetailEntity.contractEpisodeHours, 0, 9999.999999, 'Contracted Hours should range only between 0 and 9,999.999999', "ContractedHours"))
                return false;
        }
        this.isLoading = true;
        if (this.entity.updateProductDetailEntity.productType != "SERIES" && this.entity.updateProductDetailEntity.productType != "SEASON" && this.mySelection.length > 0) {
            this.entity.allocationExcludeString = '';
            this.mySelection.forEach((d) => {
                this.entity.allocationExcludeString = this.entity.allocationExcludeString + d['r2mCode'] + '|'
            });
            this.entity.allocationExcludeString = this.entity.allocationExcludeString.substring(0, this.entity.allocationExcludeString.length - 1);
        }
        if (this.entity.updateProductDetailEntity.pictureNumber)
            this.entity.updateProductDetailEntity.pictureNumber = this.entity.updateProductDetailEntity.pictureNumber;
        else if (this.entity.updateProductDetailEntity.episodeNumber && this.seriesIndicator == '1')
            this.entity.updateProductDetailEntity.pictureNumber = this.entity.updateProductDetailEntity.episodeNumber;
        this.entity.mode = "Product";
        this.entity.updateProductDetailEntity.defaultOverallBudgetAmount = this.entity.updateProductDetailEntity.budgetAmount ? this.entity.updateProductDetailEntity.budgetAmount.toFixed(2) : null;
        this.service.InsertUpdateData(this.entity, this.controllerName).subscribe(result => {
            this.message = result.json();
            if (this.message.status)
                this.onSaveSuccess.emit(this.message);
            else
                this.showMessage(this.message.lastUserMessage, UserMessages.showMessageTitle, this.message.userMessages);
            this.isLoading = false;
        }, function (error) { this.isLoading = false; });
    }

    closeChild() {
        this.onclickCancel.emit();
    }

    public onChangeAutoComplete(value, source) {
        switch (source) {
            case "analystList":
                this.entity.updateProductDetailEntity.preparerId = value ? value : null;
                this.entity.updateProductDetailEntity.selectedAnalystData = this.getItemData(this.autoDataSource.analystList, this.entity.updateProductDetailEntity.preparerId, null);
                break;
            case "productionNumberList":
                this.entity.updateProductDetailEntity.productionNumber = value ? value : null;
                this.entity.updateProductDetailEntity.selectedProductionNumberData = this.getItemData(this.autoDataSource.productionNumberList, this.entity.updateProductDetailEntity.productionNumber, null);
                break;
            case "updNumberList":
                this.entity.updateProductDetailEntity.updNumber = value ? value : null;
                this.entity.updateProductDetailEntity.selectedUPDNumberData = this.getItemData(this.autoDataSource.updNumberList, this.entity.updateProductDetailEntity.updNumber, null);
                break;
            case "obligationList":
                this.entity.updateProductDetailEntity.resObligation = value ? value : null;
                this.entity.updateProductDetailEntity.selectedObligationData = this.getItemData(this.autoDataSource.obligationList, this.entity.updateProductDetailEntity.resObligation, null);
                break;
            case "mediaTypeList":
                this.entity.updateProductDetailEntity.mediaCode = value ? value : null;
                this.entity.updateProductDetailEntity.selectedMediaTypeData = this.getItemData(this.autoDataSource.mediaTypeList, this.entity.updateProductDetailEntity.mediaCode, null);
                break;
            case "showTypeList":
                this.entity.updateProductDetailEntity.showTypeCode = value ? value : null;
                this.entity.updateProductDetailEntity.selectedShowTypeData = this.getItemData(this.autoDataSource.showTypeList, this.entity.updateProductDetailEntity.showTypeCode, null);
                break;
            case "reportGroupList":
                this.entity.updateProductDetailEntity.reportGroupCode = value ? value : null;
                this.entity.updateProductDetailEntity.selectedReportGroupData = this.getItemData(this.autoDataSource.reportGroupList, this.entity.updateProductDetailEntity.reportGroupCode, null);
                break;
            case "freeWindowOverrideList":
                this.entity.updateProductDetailEntity.freeWindowOverrideCode = value ? value : null;
                this.entity.updateProductDetailEntity.selectedFreeWindowOverrideData = this.getItemData(this.autoDataSource.freeWindowOverrideList, this.entity.updateProductDetailEntity.freeWindowOverrideCode, null);
                break;
            case "newMediaProductionList":
                this.entity.updateProductDetailEntity.newMediaProductionCode = value ? value : null;
                this.entity.updateProductDetailEntity.selectedNewMediaProductionData = this.getItemData(this.autoDataSource.newMediaProductionList, this.entity.updateProductDetailEntity.newMediaProductionCode, null);
                break;
            default: break;
        }
    }

    GridModel = [{ field: 'r2mDescription', title: 'R2M Market', width: 200, filterable: true, }]
}

class Entity {
    updateProductDetailEntity: any[] = [];
}

class AutoDataSource {
    analystList: Array<ItemData>;
    mediaTypeList: Array<ItemDataInteger>;
    productionNumberList: Array<ItemData>;
    showTypeList: Array<ItemDataInteger>;
    updNumberList: Array<ItemData>;
    reportGroupList: Array<ItemData>;
    freeWindowOverrideList: Array<ItemDataInteger>;
    newMediaProductionList: Array<ItemData>;
    obligationList: Array<{ itemValue: number, itemData: string }> =
        [{ itemValue: null, itemData: 'TBD' },
        { itemValue: 0, itemData: 'NO' },
        { itemValue: 1, itemData: 'YES' }];
}