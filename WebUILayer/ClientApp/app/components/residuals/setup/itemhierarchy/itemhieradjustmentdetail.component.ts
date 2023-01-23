import { Component, ViewContainerRef, Router, Input, Output, EventEmitter } from '../../../angular.component';
import { DialogService } from "../../../kendo.component";
import { BaseComponent, ItemData } from '../../../common/base.component';
import { ParisDBService, AuthenticationService, AutocompleteService } from '../../../../../providers/providers.component';
import { GlobalSettings } from '../../../../config/global-settings';
import { ToastsManager, ToastOptions } from 'ng2-toastr/ng2-toastr';
import { UserMessages, Formats, ApiActionName, ResidualsProductItemHierAdjustment } from '../../../common/constants';
import { forkJoin } from "rxjs/observable/forkJoin";

@Component({
    selector: 'itemhieradjustmentdetailres',
    templateUrl: './itemhieradjustmentdetail.component.html',
    host: { '(window:resize)': 'onWindowResize($event)' }
})

export class SetupProductDetailItemHierAdjustmentDetailComponent extends BaseComponent {
    public isOpenTerritorySearch: boolean = false;
    private tempFlyOffData: any;
    public autoDataSource: AutoDataSource;
    @Input('itemAdjustmentId') itemAdjustmentId;
    @Input('productId') productId;
    @Input('calledFrom') calledFrom;
    @Input('mode') mode;
    @Output('onSaveSuccess') onSaveSuccess = new EventEmitter<any>();
    @Output('onclickCancel') onclickCancel = new EventEmitter<any>();
    @Input('kpScrollHeight') kpScrollHeight;

    constructor(public router: Router, public aservice: AuthenticationService, public _message: DialogService, public toastr: ToastsManager, public vcr: ViewContainerRef, public toastrOptions: ToastOptions, public service: ParisDBService, private autoservice: AutocompleteService) {
        super(router, aservice, _message, toastr, vcr, toastrOptions, service);
        this.entity = new Entity();
        this.autoDataSource = new AutoDataSource();
        this.isLoading = true;
        this.controllerName = 'SetupProductDetailItemHierarchy';
    }

    ngOnInit() {
        forkJoin([this.autoservice.GetListItemData({}, ApiActionName.GetDistributionChannelList),
        this.autoservice.GetListItemData({ sort: "1" }, ApiActionName.GetFinancialSourcesList),
        this.autoservice.GetListItemData({}, ApiActionName.GetLabelList),
        this.autoservice.GetListItemData({ itemValue: 4 }, ApiActionName.GetMktCodeList)]).subscribe(results => {
            this.autoDataSource.distributionChannelList = results[0].json();
            this.autoDataSource.financialSourcesList = results[1].json();
            this.autoDataSource.labelList = results[2].json();
            this.autoDataSource.marketCodeList = results[3].json();
            this.setEntity();
            this.getDetail();
        }, error => { this.isLoading = false; });
    }


    private setEntity() {
        this.searchModel = [];
        this.entity.productId = this.productId;
        this.entity.nodeType = this.calledFrom;
        var selectedItemHierarchyNode = JSON.parse(localStorage.getItem("selectedItemHierarchyNode"));
        if (selectedItemHierarchyNode)
            this.searchModel.itemCode = selectedItemHierarchyNode.nodeParentDescription;
        this.entity.flag = this.ActionFlags.Add;
        this.onChangeAutoComplete(ResidualsProductItemHierAdjustment.FinancialSourceSAPGL, 'financialSource')
    }

    private getDetail() {
        this.entity.nodeId1 = this.itemAdjustmentId;
        if (this.calledFrom == "IADJSUB" || this.calledFrom == "DADJSUB") {
            this.service.SearchDataForDetail({ nodeId1: this.entity.nodeId1, nodeType: this.entity.nodeType }, this.controllerName).subscribe(result => {
                if (result.json().message.status) {
                    this.entity.setupProductDetailItemHierAdjustmentDetailEntity = result.json().entity.setupProductDetailItemHierAdjustmentDetailEntity;
                    this.entity.setupProductDetailItemHierAdjustmentDetailEntity.effectiveDate = this.ConvertToDateFormat(this.entity.setupProductDetailItemHierAdjustmentDetailEntity.effectiveDate);
                    this.entity.setupProductDetailItemHierAdjustmentDetailEntity.effectiveDateFormatted = this.ConvertToStringDateFormatFullLength(this.entity.setupProductDetailItemHierAdjustmentDetailEntity.effectiveDate);
                    this.entity.setupProductDetailItemHierAdjustmentDetailEntity.expirationDate = this.ConvertToDateFormat(this.entity.setupProductDetailItemHierAdjustmentDetailEntity.expirationDate);
                    this.entity.setupProductDetailItemHierAdjustmentDetailEntity.expirationDateFormatted = this.ConvertToStringDateFormatFullLength(this.entity.setupProductDetailItemHierAdjustmentDetailEntity.expirationDate);
                    this.entity.setupProductDetailItemHierAdjustmentDetailEntity.selectedMarket = this.getItemData(this.autoDataSource.marketCodeList, this.entity.setupProductDetailItemHierAdjustmentDetailEntity.r2mCode, null);
                    this.entity.setupProductDetailItemHierAdjustmentDetailEntity.selectedLabel = this.getItemData(this.autoDataSource.labelList, this.entity.setupProductDetailItemHierAdjustmentDetailEntity.stgLabelCode, null);
                    this.entity.setupProductDetailItemHierAdjustmentDetailEntity.selectedDistribution = this.getItemData(this.autoDataSource.distributionChannelList, this.entity.setupProductDetailItemHierAdjustmentDetailEntity.distChannelId, null);
                    this.entity.setupProductDetailItemHierAdjustmentDetailEntity.selectedFinancialSource = this.getItemData(this.autoDataSource.financialSourcesList, this.entity.setupProductDetailItemHierAdjustmentDetailEntity.sourceCode, null);
                    this.entity.setupProductDetailItemHierAdjustmentDetailEntity.adjustmentAmt = this.entity.setupProductDetailItemHierAdjustmentDetailEntity.adjustmentAmount.toFixed(2);
                    this.entity.setupProductDetailItemHierAdjustmentDetailEntity.adjustmentAmount *= -1;
                    this.entity.setupProductDetailItemHierAdjustmentDetailEntity.AdjustmentPercent = this.entity.setupProductDetailItemHierAdjustmentDetailEntity.AdjustmentPercent != null ? (this.entity.setupProductDetailItemHierAdjustmentDetailEntity.AdjustmentPercent *= -100) : null;
                }
                else
                    this.entity.setupProductDetailItemHierAdjustmentDetailEntity = [];
                this.isLoading = false;
            }, error => { this.isLoading = false; });
        }
        else {
            this.entity.setupProductDetailItemHierAdjustmentDetailEntity.productItemId = (this.calledFrom == "IADJ" ? this.itemAdjustmentId : null);
            this.entity.setupProductDetailItemHierAdjustmentDetailEntity.defItemId = (this.calledFrom == "DADJ" ? this.itemAdjustmentId : null);
            this.entity.setupProductDetailItemHierAdjustmentDetailEntity.productItemId = this.itemAdjustmentId;
            this.isLoading = false;
        }
    }

    public onChangeAutoComplete(value, source) {
        switch (source) {
            case "market":
                this.entity.setupProductDetailItemHierAdjustmentDetailEntity.selectedMarket = this.getItemData(this.autoDataSource.marketCodeList, value, null);
                this.entity.setupProductDetailItemHierAdjustmentDetailEntity.r2mCode = value;
                break;
            case "label":
                this.entity.setupProductDetailItemHierAdjustmentDetailEntity.selectedLabel = this.getItemData(this.autoDataSource.labelList, value, null);
                this.entity.setupProductDetailItemHierAdjustmentDetailEntity.stgLabelCode = value;
                break;
            case "disributionChannel":
                this.entity.setupProductDetailItemHierAdjustmentDetailEntity.selectedDistribution = this.getItemData(this.autoDataSource.distributionChannelList, value, null);
                this.entity.setupProductDetailItemHierAdjustmentDetailEntity.distChannelId = value;
                break;
            case "financialSource":
                this.entity.setupProductDetailItemHierAdjustmentDetailEntity.selectedFinancialSource = this.getItemData(this.autoDataSource.financialSourcesList, value, null);
                this.entity.setupProductDetailItemHierAdjustmentDetailEntity.sourceCode = value;
                break;
            default: break;
        }
    }

    public onClickCalculate() {
        if (!this.entity.setupProductDetailItemHierAdjustmentDetailEntity.amountOnFile)
            this.entity.setupProductDetailItemHierAdjustmentDetailEntity.amountOnFile = 0;
        if (!this.entity.setupProductDetailItemHierAdjustmentDetailEntity.newAmount)
            this.entity.setupProductDetailItemHierAdjustmentDetailEntity.newAmount = 0;
        this.entity.setupProductDetailItemHierAdjustmentDetailEntity.adjustmentAmount = this.entity.setupProductDetailItemHierAdjustmentDetailEntity.newAmount - this.entity.setupProductDetailItemHierAdjustmentDetailEntity.amountOnFile;
    }

    public onChangeDate(value, source) {
        switch (source) {
            case "effectiveDate":
                this.entity.setupProductDetailItemHierAdjustmentDetailEntity.effectiveDate = value;
                this.entity.setupProductDetailItemHierAdjustmentDetailEntity.effectiveDateFormatted = value ? this.ConvertToStringDateFormatFullLength(value) : null;
                break;
            case "expirationDate":
                this.entity.setupProductDetailItemHierAdjustmentDetailEntity.expirationDate = value;
                this.entity.setupProductDetailItemHierAdjustmentDetailEntity.expirationDateFormatted = value ? this.ConvertToStringDateFormatFullLength(value) : null;
                break;
            default: break;
        }
    }

    public onClearDate(source) {
        switch (source) {
            case "effectiveDate":
                this.entity.setupProductDetailItemHierAdjustmentDetailEntity.effectiveDate = this.entity.setupProductDetailItemHierAdjustmentDetailEntity.effectiveDateFormatted = null;
                break;
            case "expirationDate":
                this.entity.setupProductDetailItemHierAdjustmentDetailEntity.expirationDate = this.entity.setupProductDetailItemHierAdjustmentDetailEntity.expirationDateFormatted = null;
                break;
            default: break;
        }
    }

    public onClickSave() {
        if (this.entity.setupProductDetailItemHierAdjustmentDetailEntity.effectiveDate && !this.isValidDateRange("Begin Date", this.entity.setupProductDetailItemHierAdjustmentDetailEntity.effectiveDate))
            return;
        if (this.entity.setupProductDetailItemHierAdjustmentDetailEntity.expirationDate && !this.isValidDateRange("End Date", this.entity.setupProductDetailItemHierAdjustmentDetailEntity.expirationDate))
            return;
        if (!this.validateDate(this.entity.setupProductDetailItemHierAdjustmentDetailEntity.expirationDateFormatted)) {
            if (this.entity.setupProductDetailItemHierAdjustmentDetailEntity.expirationDateFormatted == Formats.DatePlaceHolder)
                this.entity.setupProductDetailItemHierAdjustmentDetailEntity.expirationDateFormatted = null;
            else {
                this.showMessage("Invalid End Date ").subscribe(result => {
                    this.setFocusAfterValidation("expirationDate");
                });
                return;
            }
        }
        if (this.entity.setupProductDetailItemHierAdjustmentDetailEntity.effectiveDate != null && this.entity.setupProductDetailItemHierAdjustmentDetailEntity.expirationDate != null && this.entity.setupProductDetailItemHierAdjustmentDetailEntity.expirationDate < this.entity.setupProductDetailItemHierAdjustmentDetailEntity.effectiveDate) {
            this.showMessage("Begin Date should be greater than or equal to End Date").subscribe(result => {
                this.setFocusAfterValidation("expirationDate");
            });
            return;
        }
        if (this.entity.setupProductDetailItemHierAdjustmentDetailEntity.comments.match(/\n/g) != null) {
            this.showMessage('Cannot hit Enter key while entering comments. Please remove all the carriage returns and try again.');
            return;
        }
        this.entity.setupProductDetailItemHierAdjustmentDetailEntity.adjustmentPercent = this.entity.setupProductDetailItemHierAdjustmentDetailEntity.adjustmentPercent == null ? null : (this.entity.setupProductDetailItemHierAdjustmentDetailEntity.adjustmentPercent / 100);
        this.isLoading = true;
        this.disableSaveButton = true;
        this.service.InsertUpdateData(this.entity, this.controllerName).subscribe(result => {
            this.message = result.json();
            if (this.message.status) {
                this.message.primaryKey = this.calledFrom == "IADJ" ? "Iadj" + this.itemAdjustmentId : this.itemAdjustmentId;
                this.onSaveSuccess.emit(this.message);
            }
            else
                this.showMessage(this.message.lastUserMessage, UserMessages.showMessageTitle, this.message.userMessages);
            this.disableSaveButton = false;
            this.isLoading = false;
        }, function (error) { this.isLoading = false; this.disableSaveButton = false; });
    }

    public openFlyoffSearch() {
        this.isOpenTerritorySearch = true;
    }

    public closeSearch() {
        setTimeout(() => { this.setFocusAfterValidation('Territory', 'HTML') });
        this.isOpenTerritorySearch = false;
        this.tempFlyOffData = null;
    }

    public onClickflyoff(e) {
        this.tempFlyOffData = e;
    }

    private ondblClickflyoff(e) {
        this.entity.setupProductDetailItemHierAdjustmentDetailEntity.territoryCode = e.territoryCode
        this.entity.setupProductDetailItemHierAdjustmentDetailEntity.territoryName = e.territoryName;
        this.closeSearch();
    }

    public onFlyOffOk() {
        if (!this.tempFlyOffData) {
            this.showMessage(UserMessages.okselectRecord);
            return;
        }
        this.ondblClickflyoff(this.tempFlyOffData);
    }

    public postClearFlyOffSearch(source) {
        this.entity.setupProductDetailItemHierAdjustmentDetailEntity.territoryCode = this.entity.setupProductDetailItemHierAdjustmentDetailEntity.territoryName = null;
    }

    public closeChild() {
        this.onclickCancel.emit();
    }
}

class Entity {
    setupProductDetailItemHierAdjustmentDetailEntity: any = {};
}

class AutoDataSource {
    marketCodeList: Array<ItemData>;
    labelList: Array<ItemData>;
    distributionChannelList: Array<ItemData>;
    financialSourcesList: Array<ItemData>;
}