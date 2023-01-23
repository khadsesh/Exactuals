import { Component, ViewContainerRef, Router, Input, Output, EventEmitter } from '../../../angular.component';
import { DialogService } from "../../../kendo.component";
import { BaseComponent, ItemData } from '../../../common/base.component';
import { ParisDBService, AuthenticationService, AutocompleteService } from '../../../../../providers/providers.component';
import { GlobalSettings } from '../../../../config/global-settings';
import { ToastsManager, ToastOptions } from 'ng2-toastr/ng2-toastr';
import { UserMessages, Formats, ApiActionName } from '../../../common/constants';
import { forkJoin } from "rxjs/observable/forkJoin";

@Component({
    selector: 'itemhieritemdetailres',
    templateUrl: './itemhieritemdetail.component.html',
    host: { '(window:resize)': 'onWindowResize($event)' }
})

export class SetupProductDetailItemHierItemDetailComponent extends BaseComponent {
    public measurementList: Array<ItemData>;
    public territoryList: Array<ItemData>;
    @Input('mode') mode;
    @Input('productId') productId;
    @Input('productItemId') productItemId;
    @Input('calledFrom') calledFrom;
    @Output('onSaveSuccess') onSaveSuccess = new EventEmitter<any>();
    @Output('onDeleteSuccess') onDeleteSuccess = new EventEmitter<any>();
    @Output('onclickCancel') onclickCancel = new EventEmitter<any>();
    @Input('kpScrollHeight') kpScrollHeight;

    constructor(public router: Router, public aservice: AuthenticationService, public _message: DialogService, public toastr: ToastsManager, public vcr: ViewContainerRef, public toastrOptions: ToastOptions, public service: ParisDBService, private autoservice: AutocompleteService) {
        super(router, aservice, _message, toastr, vcr, toastrOptions, service);
        this.entity = new Entity();
        this.isLoading = true;
        this.controllerName = 'SetupProductDetailItemHierarchy';
    }

    ngOnInit() {
        this.setEntity();
        forkJoin([this.autoservice.GetListItemData({}, ApiActionName.GetAnimationTerritoryList),
        this.autoservice.GetListItemData({}, ApiActionName.GetGLLocationList)]).subscribe(results => {
            this.territoryList = results[0].json();
            this.measurementList = results[1].json();
            this.measurementList.unshift({ itemData: "Any", itemValue: null });
            if (this.mode != UserMessages.PageModeAdd)
                this.getSelectedRecord();
            else {
                this.entity.setupProductDetailItemHierItemDetailEntity.selectedMeasurement = this.getFirstItemDataFromContainer(this.measurementList);
                this.entity.setupProductDetailItemHierItemDetailEntity.dbLocationCode = this.getFirstItemValueFromContainer(this.measurementList);
                this.isLoading = false;
            }
        }, error => { this.isLoading = false; });
    }

    private setEntity() {
        this.entity.nodeId1 = this.productItemId;
        this.entity.nodeType = this.calledFrom;
        this.entity.flag = this.mode == UserMessages.PageModeAdd ? this.ActionFlags.Add : this.ActionFlags.Update;
    }

    private getSelectedRecord() {
        this.service.SearchDataForDetail({ nodeId1: this.entity.nodeId1, nodeType: this.entity.nodeType }, this.controllerName).subscribe(result => {
            if (result.json().message.status)
                this.setLocalvariables(result.json().entity);
            else
                this.entity.setupProductDetailItemHierItemDetailEntity = [];
            this.isLoading = false;
        }, error => { this.isLoading = false; });
    }

    private setLocalvariables(resultEntity) {
        this.entity.setupProductDetailItemHierItemDetailEntity = resultEntity.setupProductDetailItemHierItemDetailEntity;
        this.entity.setupProductDetailItemHierItemDetailEntity.effectiveDate = this.ConvertToDateFormat(resultEntity.setupProductDetailItemHierItemDetailEntity.effectiveDateFormatted);
        this.entity.setupProductDetailItemHierItemDetailEntity.expirationDate = this.ConvertToDateFormat(resultEntity.setupProductDetailItemHierItemDetailEntity.expirationDateFormatted);
        this.entity.setupProductDetailItemHierItemDetailEntity.selectedMeasurement = this.getItemData(this.measurementList, this.entity.setupProductDetailItemHierItemDetailEntity.dbLocationCode, null);
        this.entity.setupProductDetailItemHierItemDetailEntity.selectedTerritory = this.getItemData(this.territoryList, this.entity.setupProductDetailItemHierItemDetailEntity.animationTemplateId, null);
        this.entity.setupProductDetailItemHierItemDetailEntity.distPercent = this.entity.setupProductDetailItemHierItemDetailEntity.distPercent == null ? null : (this.entity.setupProductDetailItemHierItemDetailEntity.distPercent * 100);
    }

    public onChangeAutoComplete(value, source) {
        switch (source) {
            case "territory":
                this.entity.setupProductDetailItemHierItemDetailEntity.selectedTerritory = this.getItemData(this.territoryList, value, null);
                this.entity.setupProductDetailItemHierItemDetailEntity.animationTemplateId = value;
                break;
            case "measurement":
                this.entity.setupProductDetailItemHierItemDetailEntity.selectedMeasurement = this.getItemData(this.measurementList, value, null);
                this.entity.setupProductDetailItemHierItemDetailEntity.dbLocationCode = value;
                break;
            default: break;
        }
    }

    public onChangeDate(value, source) {
        switch (source) {
            case "effectiveDate":
                this.entity.setupProductDetailItemHierItemDetailEntity.effectiveDate = value;
                this.entity.setupProductDetailItemHierItemDetailEntity.effectiveDateFormatted = value ? this.ConvertToStringDateFormatFullLength(value) : null;
                break;
            case "expirationDate":
                this.entity.setupProductDetailItemHierItemDetailEntity.expirationDate = value;
                this.entity.setupProductDetailItemHierItemDetailEntity.expirationDateFormatted = value ? this.ConvertToStringDateFormatFullLength(value) : null;
                break;
            default: break;
        }
    }

    public onClearDate(source) {
        switch (source) {
            case "effectiveDate":
                this.entity.setupProductDetailItemHierItemDetailEntity.effectiveDate = this.entity.setupProductDetailItemHierItemDetailEntity.effectiveDateFormatted = null;
                break;
            case "expirationDate":
                this.entity.setupProductDetailItemHierItemDetailEntity.expirationDate = this.entity.setupProductDetailItemHierItemDetailEntity.expirationDateFormatted = null;
                break;
            default: break;
        }
    }

    public onClickSave() {
        if (!this.numberRangeValidationWithFocus(this.entity.setupProductDetailItemHierItemDetailEntity.distPercent, 0.01, 100.00, 'Distribution percentage should range only between 0.01 and 100.00', "distribution"))
            return false;
        if (this.entity.setupProductDetailItemHierItemDetailEntity.animationRulesIndicator == true && this.entity.setupProductDetailItemHierItemDetailEntity.selectedTerritory == null) {
            this.showMessage("Please select an item from Animation Territory Percent").subscribe(result => {
                this.setFocusAfterValidation("territoryLst");
            });
            return;
        }
        if (this.entity.setupProductDetailItemHierItemDetailEntity.effectiveDate && !this.isValidDateRange("Begin Date", this.entity.setupProductDetailItemHierItemDetailEntity.effectiveDate))
            return;
        if (this.entity.setupProductDetailItemHierItemDetailEntity.expirationDate && !this.isValidDateRange("End Date", this.entity.setupProductDetailItemHierItemDetailEntity.expirationDate))
            return;
        if (!this.validateDate(this.entity.setupProductDetailItemHierItemDetailEntity.expirationDateFormatted)) {
            if (this.entity.setupProductDetailItemHierItemDetailEntity.expirationDateFormatted == Formats.DatePlaceHolder)
                this.entity.setupProductDetailItemHierItemDetailEntity.expirationDateFormatted = null;
            else {
                this.showMessage("Invalid End Date ").subscribe(result => {
                    this.setFocusAfterValidation("expirationDate");
                });
                return;
            }
        }
        if (this.entity.setupProductDetailItemHierItemDetailEntity.effectiveDate != null && this.entity.setupProductDetailItemHierItemDetailEntity.expirationDate != null && this.entity.setupProductDetailItemHierItemDetailEntity.expirationDate < this.entity.setupProductDetailItemHierItemDetailEntity.effectiveDate) {
            this.showMessage(UserMessages.ExpirationDateError).subscribe(result => {
                this.setFocusAfterValidation("expirationDate");
            });
            return;
        }
        this.isLoading = true;
        this.entity.productId = this.productId;
        this.disableSaveButton = true;
        this.service.InsertUpdateData(this.entity, this.controllerName).subscribe(result => {
            this.message = result.json();
            if (this.message.status) {
                this.message.primaryKey = this.message.outParam[0].paramValue;
                this.onSaveSuccess.emit(this.message);
            }
            else
                this.showMessage(this.message.lastUserMessage, UserMessages.showMessageTitle, this.message.userMessages);
            this.disableSaveButton = false;
            this.isLoading = false;
        }, function (error) { this.isLoading = false; this.disableSaveButton = false; });
    }

    public closeChild() {
        this.onclickCancel.emit();
    }

    public onClickDelete() {
        if (this.mode == UserMessages.PageModeDelete)
            this.showConfirmation('Do you want to delete the selected Item?').subscribe(result => {
                this.confirmResult = result;
                if (this.confirmResult.value) {
                    this.isLoading = true;
                    this.entity.productId = this.productId;
                    this.service.DeleteByEntity(this.entity, this.controllerName).subscribe(result => {
                        this.message = result.json();
                        this.onDeleteSuccess.emit(this.message);
                        this.isLoading = false;
                    },
                        function (error) { this.isLoading = false; });
                }
            });
        else
            this.closeChild();
        this.isLoading = false;
    }
}

class Entity {
    setupProductDetailItemHierItemDetailEntity: SetupProductDetailItemHierItemDetailEntity = new SetupProductDetailItemHierItemDetailEntity();
}

class SetupProductDetailItemHierItemDetailEntity {
    distPercent: number = 100;
    animationRulesIndicator: Boolean = false;
}