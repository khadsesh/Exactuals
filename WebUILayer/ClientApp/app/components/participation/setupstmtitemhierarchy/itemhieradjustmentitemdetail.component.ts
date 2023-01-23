import { Component, ViewContainerRef, NgZone, Input, Output, EventEmitter, Router } from '../../angular.component';
import { BaseComponent, ItemData } from '../../common/base.component';
import { ParisDBService, AuthenticationService, AutocompleteService } from '../../../../providers/providers.component';
import { GlobalSettings } from '../../../config/global-settings';
import { DialogService } from "../../kendo.component";
import { ToastsManager, ToastOptions } from 'ng2-toastr/ng2-toastr';
import { ToasterType, UserMessages, ApiActionName, Formats } from '../../common/constants';
import { forkJoin } from 'rxjs/observable/forkJoin';

@Component({
    selector: 'setupstmtItemHier-adjustmentitemdetail',
    templateUrl: './itemhieradjustmentitemdetail.component.html',
    host: { '(window:resize)': 'onWindowResize($event)' }
})

export class SetupStmtItemHierAdjustmentItemDetailComponent extends BaseComponent {

    private tempFlyoffRow: any;
    private flyOffMode: string = '';
    private autoDataSource: AutoDataSource;
    private refreshOnClose: boolean = false;

    @Input('mode') mode;
    @Input('adjustmentId') adjustmentId;
    @Input('dayId') dayId;
    @Input('itemCode') itemCode;
    @Input('calledFrom') calledFrom;
    @Input() templateType;
    @Input('kpScrollHeight') kpScrollHeight;
    @Output('onSaveSuccess') onSaveSuccess = new EventEmitter<any>();
    @Output('onDeleteSuccess') onDeleteSuccess = new EventEmitter<any>();
    @Output('onclickCancel') onclickCancel = new EventEmitter<any>();

    constructor(public router: Router, public aservice: AuthenticationService, public _message: DialogService, public toastr: ToastsManager, public vcr: ViewContainerRef, public toastrOptions: ToastOptions, public service: ParisDBService, public zone: NgZone, private autoservice: AutocompleteService) {
        super(router, aservice, _message, toastr, vcr, toastrOptions, service);
        this.entity = new Entity();
        this.autoDataSource = new AutoDataSource();
        this.controllerName = 'SetupStmtItemHierarchy';
    }

    ngOnInit() {
        this.setEntity();
        this.fillAutocomplete();
    }

    private setEntity() {
        if (this.calledFrom == "setupStmtItemHierarchy") {
            let selectedItemHierNode = localStorage.getItem("selectedSetupStmtItemHierarchy") ? JSON.parse(localStorage.getItem("selectedSetupStmtItemHierarchy")) : null;
            this.entity.nodeType = selectedItemHierNode.nodeType;
            this.entity.nodeId = selectedItemHierNode.nodeId;
            this.entity.nodeId1 = selectedItemHierNode.nodeId1;
            this.entity.nodeParentId1 = selectedItemHierNode.nodeParentId1;
        }
        else
            this.entity.nodeType = 'ADJ';
        let selectedStmtNode = localStorage.getItem("selectedSetupStmtNode") ? JSON.parse(localStorage.getItem("selectedSetupStmtNode")) : null;
        let searchModelContract = JSON.parse(localStorage.getItem("selectedContractGroup"));
        this.entity.statementId = selectedStmtNode.rootId;
        this.entity.itemHierAdjustmentItemDetailEntity.contractId = searchModelContract.contractId;
        this.entity.itemHierAdjustmentItemDetailEntity.adjustItemCode = this.itemCode;
        this.entity.flag = this.ActionFlags.Add;
    }

    private fillAutocomplete() {
        this.autoDataSource = new AutoDataSource();
        this.isLoading = true;
        forkJoin([
            this.autoservice.GetListItemData({ ItemData: 'ADJUST_REASON', ItemValue: 1 }, ApiActionName.GetMarketSystemCodeDescriptionList),
            this.autoservice.GetListItemData({ ItemValue: this.entity.statementId }, ApiActionName.GetStmtAdjustmentProductList),
            this.autoservice.GetListItemData({ ItemValue: 1 }, ApiActionName.GetStmtAdjustmentR2MList),
            this.autoservice.GetListItemData({ ItemData: '1', ItemValue: 1 }, ApiActionName.GetSystemSourceCodesDescription),
            this.autoservice.GetListItemData({}, ApiActionName.GetStmtAdjustmentDataOriginList),
            this.autoservice.GetListItemData({ ItemData: 'COLL_TYPE', ItemValue: 1 }, ApiActionName.GetHVMarketTypeList),
            this.autoservice.GetListItemData({ ItemData: 'REV_TYPE', ItemValue: 1 }, ApiActionName.GetHVMarketTypeList),
            this.autoservice.GetListItemData({}, ApiActionName.GetDistributionChannelList),
            this.autoservice.GetListItemData({ itemData: this.entity.statementId }, ApiActionName.GetSelectionList),
            this.service.SearchDataForDetail({ nodeType: this.entity.nodeType, statementId: this.entity.statementId, itemCode: this.itemCode, dayId: this.dayId, versionId: this.adjustmentId, itemPath: this.mode == "Add" ? "a" : "v" }, this.controllerName)]).subscribe(results => {
                this.autoDataSource.reason = results[0].json();
                this.autoDataSource.product = results[1].json();
                this.onProductChange(this.getFirstItemValueFromContainer(this.autoDataSource.product));
                this.autoDataSource.marketSource = results[2].json();
                this.autoDataSource.source = results[3].json();
                this.autoDataSource.licensor = results[4].json();
                this.autoDataSource.collectionType = results[5].json();
                this.autoDataSource.revenueType = results[6].json();
                this.autoDataSource.distributionChannel = results[7].json();
                this.autoDataSource.selection = results[8].json();
                this.setLocalvariables(results[9].json())
                this.isLoading = false;
            }, errData => { this.isLoading = false });
    }

    private setLocalvariables(resultEntity) {
        if (this.mode == "Add") {
            this.entity.itemHierAdjustmentItemDetailEntity.totalOnlyIndicator = resultEntity.entity.itemHierAdjustmentItemDetailEntity.totalOnlyIndicator;
        }
        else {
            this.entity.itemHierAdjustmentItemDetailEntity = resultEntity.entity.itemHierAdjustmentItemDetailEntity;
            this.entity.itemHierAdjustmentItemDetailEntity.tempIndicator = !resultEntity.entity.itemHierAdjustmentItemDetailEntity.tempIndicator;
            if (this.entity.itemHierAdjustmentItemDetailEntity.adjustEffDayIdFormatted) {
                this.entity.itemHierAdjustmentItemDetailEntity.adjustEffDay = this.ConvertToDateFormat(this.entity.itemHierAdjustmentItemDetailEntity.adjustEffDayIdFormatted);
                this.entity.itemHierAdjustmentItemDetailEntity.adjustEffDayId = this.convertDateToYYYYMMDDFormat(this.entity.itemHierAdjustmentItemDetailEntity.adjustEffDay);
            }
            if (this.entity.itemHierAdjustmentItemDetailEntity.adjustExpDayIdFormatted) {
                this.entity.itemHierAdjustmentItemDetailEntity.adjustExpDay = this.ConvertToDateFormat(this.entity.itemHierAdjustmentItemDetailEntity.adjustExpDayIdFormatted);
                this.entity.itemHierAdjustmentItemDetailEntity.adjustExpDayId = this.convertDateToYYYYMMDDFormat(this.entity.itemHierAdjustmentItemDetailEntity.adjustExpDay);
            }
            if (this.entity.itemHierAdjustmentItemDetailEntity.processEffDayIdFormatted) {
                this.entity.itemHierAdjustmentItemDetailEntity.processEffDay = this.ConvertToDateFormat(this.entity.itemHierAdjustmentItemDetailEntity.processEffDayIdFormatted);
                this.entity.itemHierAdjustmentItemDetailEntity.processEffDayId = this.convertDateToYYYYMMDDFormat(this.entity.itemHierAdjustmentItemDetailEntity.processEffDay);
            }
            if (this.entity.itemHierAdjustmentItemDetailEntity.adjustAmount)
                this.entity.itemHierAdjustmentItemDetailEntity.adjustAmount = this.entity.itemHierAdjustmentItemDetailEntity.adjustAmount * -1;
            if (this.entity.itemHierAdjustmentItemDetailEntity.adjustUnits)
                this.entity.itemHierAdjustmentItemDetailEntity.adjustUnits = this.entity.itemHierAdjustmentItemDetailEntity.adjustUnits * -1;
            this.getInputfocusElem();
        }
    }

    private onReasonChange(value) {
        this.entity.itemHierAdjustmentItemDetailEntity.adjustReasonCode = value ? value : null;
        this.entity.itemHierAdjustmentItemDetailEntity.adjustReasonCodeData = this.getItemDataFromContainer(this.autoDataSource.reason, value);
    }

    private onProductChange(value) {
        this.entity.itemHierAdjustmentItemDetailEntity.productId = value ? value : null;
        this.entity.itemHierAdjustmentItemDetailEntity.productIdData = this.getItemDataFromContainer(this.autoDataSource.product, value);

        this.isLoading = true;
        this.onSelectionChange(null);
        this.autoservice.GetListItemData({ itemData: this.entity.statementId, itemValue: value }, ApiActionName.GetSelectionList).subscribe
            (results => {
                this.autoDataSource.selection = results.json();
                this.isLoading = false;
            }, errData => { this.isLoading = false });
    }

    private onMarketSourceChange(value) {
        this.entity.itemHierAdjustmentItemDetailEntity.r2MCode = value ? value : null;
        this.entity.itemHierAdjustmentItemDetailEntity.r2MCodeData = this.getItemDataFromContainer(this.autoDataSource.marketSource, value);
    }

    private onSourceChange(value) {
        this.entity.itemHierAdjustmentItemDetailEntity.sourceCode = value ? this.getItemDataFromContainer(this.autoDataSource.source, value) : null;
    }

    private onSelectionChange(value) {
        this.entity.itemHierAdjustmentItemDetailEntity.selectionId = value ? value : null;
        this.entity.itemHierAdjustmentItemDetailEntity.selectionIdData = this.getItemDataFromContainer(this.autoDataSource.selection, value);
    }

    private onLicensorChange(value) {
        this.entity.itemHierAdjustmentItemDetailEntity.dataOriginCode = value ? value : null;
        this.entity.itemHierAdjustmentItemDetailEntity.dataOriginCodeData = this.getItemDataFromContainer(this.autoDataSource.licensor, value);
    }

    private onRevenueTypeChange(value) {
        this.entity.itemHierAdjustmentItemDetailEntity.revTypeCode = value ? value : null;
        this.entity.itemHierAdjustmentItemDetailEntity.revTypeCodeData = this.getItemDataFromContainer(this.autoDataSource.revenueType, value);
    }

    private onCollectionTypeChange(value) {
        this.entity.itemHierAdjustmentItemDetailEntity.collTypeCode = value ? value : null;
        this.entity.itemHierAdjustmentItemDetailEntity.collTypeCodeData = this.getItemDataFromContainer(this.autoDataSource.collectionType, value);
    }

    private onDistributionChannelChange(value) {
        this.entity.itemHierAdjustmentItemDetailEntity.distChannelId = value ? value : null;
        this.entity.itemHierAdjustmentItemDetailEntity.distChannelIdData = this.getItemDataFromContainer(this.autoDataSource.distributionChannel, value);
    }

    private openFlyoffSearch(mode) {
        this.flyOffMode = mode;
    }

    public postClearFlyOffSearch(source) {
        this.entity.itemHierAdjustmentItemDetailEntity.terrCode = this.entity.itemHierAdjustmentItemDetailEntity.terrCodeData = null;
    }

    private onClickflyoff(e) {
        this.tempFlyoffRow = e;
    }

    private ondblClickflyoff(e) {
        this.entity.itemHierAdjustmentItemDetailEntity.terrCode = e.dataItem.terrCode;
        this.entity.itemHierAdjustmentItemDetailEntity.terrCodeData = e.dataItem.shortName;
        this.getInputfocusElem();
        this.closeSearch();
    }

    private closeSearch() {
        this.flyOffMode = "";
        this.tempFlyoffRow = null;
    }

    private onFlyOffOk() {
        if (!this.tempFlyoffRow) {
            this.showMessage(UserMessages.okselectRecord);
            return;
        }
        this.ondblClickflyoff(this.tempFlyoffRow);
    }

    private onBeginAdjustmentPeriodEndChange(value) {
        this.entity.itemHierAdjustmentItemDetailEntity.adjustEffDay = value;
        this.entity.itemHierAdjustmentItemDetailEntity.adjustEffDayIdFormatted = value ? this.ConvertToStringDateFormatFullLength(value) : null;
        this.entity.itemHierAdjustmentItemDetailEntity.adjustEffDayId = this.convertDateToYYYYMMDDFormat(value);
        if (value)
            this.onApplyBeginningOnChange(value);
    }

    private onBeginAdjustmentPeriodEndClear() {
        this.entity.itemHierAdjustmentItemDetailEntity.adjustEffDay = this.entity.itemHierAdjustmentItemDetailEntity.adjustEffDayId = this.entity.itemHierAdjustmentItemDetailEntity.adjustEffDayIdFormatted = undefined;
    }

    private onEndAdjustmentPeriodEndChange(value) {
        this.entity.itemHierAdjustmentItemDetailEntity.adjustExpDay = value;
        this.entity.itemHierAdjustmentItemDetailEntity.adjustExpDayIdFormatted = value ? this.ConvertToStringDateFormatFullLength(value) : null;
        this.entity.itemHierAdjustmentItemDetailEntity.adjustExpDayId = this.convertDateToYYYYMMDDFormat(value);
    }

    private onEndAdjustmentPeriodEndClear() {
        this.entity.itemHierAdjustmentItemDetailEntity.adjustExpDay = this.entity.itemHierAdjustmentItemDetailEntity.adjustExpDayId = this.entity.itemHierAdjustmentItemDetailEntity.adjustExpDayIdFormatted = undefined;
    }

    private onApplyBeginningOnChange(value) {
        this.entity.itemHierAdjustmentItemDetailEntity.processEffDay = value;
        this.entity.itemHierAdjustmentItemDetailEntity.processEffDayIdFormatted = value ? this.ConvertToStringDateFormatFullLength(value) : null;
        this.entity.itemHierAdjustmentItemDetailEntity.processEffDayId = this.convertDateToYYYYMMDDFormat(value);
    }

    private onApplyBeginningOnClear() {
        this.entity.itemHierAdjustmentItemDetailEntity.processEffDay = this.entity.itemHierAdjustmentItemDetailEntity.processEffDayId = this.entity.itemHierAdjustmentItemDetailEntity.processEffDayIdFormatted = undefined;
    }

    private closeChild() {
        this.refreshOnClose ? this.onclickCancel.emit("Refresh") : this.onclickCancel.emit();
    }

    private onClickSave(mode) {
        if (this.entity.itemHierAdjustmentItemDetailEntity.adjustAmount == null && this.entity.itemHierAdjustmentItemDetailEntity.adjustUnits == null) {
            this.showMessage("Please enter either Amount or Units").subscribe(result => {
                this.setFocusAfterValidation("adjustAmount");
            });
            return;
        }
        if (this.entity.itemHierAdjustmentItemDetailEntity.adjustAmount != null && this.entity.itemHierAdjustmentItemDetailEntity.adjustUnits != null) {
            this.showMessage("Can only enter either Amount or Units").subscribe(result => {
                this.setFocusAfterValidation("adjustUnits");
            });
            return;
        }
        if (this.entity.itemHierAdjustmentItemDetailEntity.adjustEffDay && !this.isValidDateRange("Begin Adjustment Period End", this.entity.itemHierAdjustmentItemDetailEntity.adjustEffDay))
            return;
        if (this.entity.itemHierAdjustmentItemDetailEntity.adjustExpDay && !this.isValidDateRange("End Adjustment Period End", this.entity.itemHierAdjustmentItemDetailEntity.adjustExpDay))
            return;
        if (this.entity.itemHierAdjustmentItemDetailEntity.processEffDay && !this.isValidDateRange("Apply Beginning On ", this.entity.itemHierAdjustmentItemDetailEntity.processEffDay))
            return;
        if (!this.validateDate(this.entity.itemHierAdjustmentItemDetailEntity.adjustExpDayIdFormatted)) {
            if (this.entity.itemHierAdjustmentItemDetailEntity.adjustExpDayIdFormatted == Formats.DatePlaceHolder)
                this.entity.itemHierAdjustmentItemDetailEntity.adjustExpDayIdFormatted = null;
            else {
                this.showMessage("Invalid End Adjustment Period End ").subscribe(result => {
                    this.setFocusAfterValidation("adjustExpDayId");
                });
                return;
            }
        }
        if (this.entity.itemHierAdjustmentItemDetailEntity.adjustEffDay && this.entity.itemHierAdjustmentItemDetailEntity.adjustExpDay && this.entity.itemHierAdjustmentItemDetailEntity.adjustExpDay <= this.entity.itemHierAdjustmentItemDetailEntity.adjustEffDay) {
            this.showMessage("End Adjustment Period End should be greater than Begin Adjustment Period End").subscribe(result => {
                this.setFocusAfterValidation("adjustExpDayId");
            });
            return;
        }
        if (this.mode == "Add" && this.entity.itemHierAdjustmentItemDetailEntity.videoIndicator && this.entity.itemHierAdjustmentItemDetailEntity.r2MCode != "HV") {
            this.showMessage("Market/ Source has to be a Home Video Market when making an Home Video adjustment").subscribe(result => {
                this.setFocusAfterValidation("marketSource");
            });
            return;
        }
        this.insertUpdate(mode);
    }

    private insertUpdate(mode) {
        this.isLoading = true;
        this.disableSaveButton = true;
        this.service.InsertUpdateData(this.entity, this.controllerName).subscribe(result => {
            this.disableSaveButton = false;
            this.message = result.json();
            this.isLoading = false;
            if (this.message.status) {
                if (mode == 'Next') {
                    this.refreshOnClose = true;
                    this.showToastrMessage(this.message.lastUserMessage, '', ToasterType.Success);
                    this.entity.itemHierAdjustmentItemDetailEntity.adjustAmount = this.entity.itemHierAdjustmentItemDetailEntity.adjustUnits = null;
                }
                else
                    this.onSaveSuccess.emit(this.message);
            }
            else
                this.showMessage(this.message.lastUserMessage, UserMessages.showMessageTitle, this.message.userMessages);
        },
            errData => {
                this.disableSaveButton = false;
                this.isLoading = false;
            });
    }

    private checkFormValid(): boolean {
        return (this.disableSaveButton || !this.entity.itemHierAdjustmentItemDetailEntity.adjustItemCode || !this.entity.itemHierAdjustmentItemDetailEntity.calSourceCode || !this.entity.itemHierAdjustmentItemDetailEntity.adjustEffDayId || !this.entity.itemHierAdjustmentItemDetailEntity.processEffDayId || !this.entity.itemHierAdjustmentItemDetailEntity.productId || !this.entity.itemHierAdjustmentItemDetailEntity.terrCode || (this.entity.itemHierAdjustmentItemDetailEntity.totalOnlyIndicator == false && !this.entity.itemHierAdjustmentItemDetailEntity.r2MCode) || (this.entity.itemHierAdjustmentItemDetailEntity.totalOnlyIndicator == false && !this.entity.itemHierAdjustmentItemDetailEntity.sourceCode) || !this.entity.itemHierAdjustmentItemDetailEntity.adjustReasonCode || !this.entity.itemHierAdjustmentItemDetailEntity.adjustComment
            || (this.entity.itemHierAdjustmentItemDetailEntity.tempIndicator == true && !this.entity.itemHierAdjustmentItemDetailEntity.adjustExpDayId)
            || (this.entity.itemHierAdjustmentItemDetailEntity.videoIndicator == true && (!this.entity.itemHierAdjustmentItemDetailEntity.selectionId || !this.entity.itemHierAdjustmentItemDetailEntity.labelCode || !this.entity.itemHierAdjustmentItemDetailEntity.dataOriginSourceCode || !this.entity.itemHierAdjustmentItemDetailEntity.collTypeCode || !this.entity.itemHierAdjustmentItemDetailEntity.revTypeCode || !this.entity.itemHierAdjustmentItemDetailEntity.distChannelId || !this.entity.itemHierAdjustmentItemDetailEntity.dataOriginCode))
        )
    }

    private OnTemporaryRadioChange(event) {
        if (event.currentTarget.value)
            this.onEndAdjustmentPeriodEndClear();
    }

    private onVideoIndicatorChange(value) {
        this.entity.itemHierAdjustmentItemDetailEntity.selectionId = this.entity.itemHierAdjustmentItemDetailEntity.selectionIdData = null;
        this.entity.itemHierAdjustmentItemDetailEntity.dataOriginCode = this.entity.itemHierAdjustmentItemDetailEntity.dataOriginCodeData = null;
        this.entity.itemHierAdjustmentItemDetailEntity.revTypeCode = this.entity.itemHierAdjustmentItemDetailEntity.revTypeCodeData = null;
        this.entity.itemHierAdjustmentItemDetailEntity.collTypeCode = this.entity.itemHierAdjustmentItemDetailEntity.collTypeCodeData = null;
        this.entity.itemHierAdjustmentItemDetailEntity.distChannelId = this.entity.itemHierAdjustmentItemDetailEntity.distChannelIdData = null;
    }

    private setScrollHeight(val) {
        let styles = {
            'height': this.templateType == 'kendoPanel' ? this.kpScrollHeight + "px" : "auto"
        }
        return styles;
    }
}

class Entity {
    nodeType: string;
    nodeId: any;
    nodeId1: number;
    nodeParentId1: number;
    itemHierAdjustmentItemDetailEntity: AdjustmentItemDetailEntity = new AdjustmentItemDetailEntity();
}

class AdjustmentItemDetailEntity {
    adjustId: number;
    adjustItemCode: string;
    calSourceCode: string = "PARIS";
    adjustEffDayId: number;
    adjustEffDay: Date;
    adjustEffDayIdFormatted: string;
    adjustExpDayId: number;
    adjustExpDay: Date;
    adjustExpDayIdFormatted: string;
    processEffDayId: number;
    processEffDay: Date;
    processEffDayIdFormatted: string;
    contractId: number;
    productId: number;
    productIdData: string;
    terrCode: string;
    terrCodeData: string;
    r2MCode: string;
    r2MCodeData: string;
    sourceCode: string;
    adjustReasonCode: number;
    adjustReasonCodeData: string
    adjustAmount: number;
    adjustUnits: number;
    adjustComment: string;
    tempIndicator: boolean = false;
    videoIndicator: boolean;
    selectionId: string;
    selectionIdData: string;
    labelCode: string;
    labelCodeData: string;
    dataOriginSourceCode: string;
    dataOriginSourceCodeData: string;
    collTypeCode: number;
    collTypeCodeData: string
    revTypeCode: number;
    revTypeCodeData: string
    distChannelId: number;
    distChannelIdData: string
    dataOriginCode: string;
    dataOriginCodeData: string;
}

class AutoDataSource {
    reason: Array<ItemData>;
    product: Array<ItemData>;
    marketSource: Array<ItemData>;
    source: Array<ItemData>;
    selection: Array<ItemData>;
    licensor: Array<ItemData>;
    revenueType: Array<ItemData>;
    collectionType: Array<ItemData>;
    distributionChannel: Array<ItemData>;
}