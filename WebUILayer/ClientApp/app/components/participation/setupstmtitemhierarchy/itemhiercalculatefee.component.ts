import { Component, ViewContainerRef, NgZone, Router, Input, Output, EventEmitter } from '../../angular.component';
import { DialogService } from '../../kendo.component';
import { BaseComponent, ItemData } from '../../common/base.component';
import { ParisDBService, AuthenticationService, AutocompleteService } from '../../../../providers/providers.component';
import { ToastsManager, ToastOptions } from 'ng2-toastr/ng2-toastr';
import { UserMessages, ApiActionName, Formats } from '../../common/constants';
import { forkJoin } from "rxjs/observable/forkJoin";

@Component({
    selector: 'setupstmtItemHier-calcfee',
    templateUrl: './itemhiercalculatefee.component.html',
    host: { '(window:resize)': 'onWindowResize($event)' }
})

export class  SetupStmtItemHierCalcFeeComponent extends BaseComponent {
    @Input('mode') mode;
    @Input('versionId') versionId;
    @Input('kpScrollHeight') kpScrollHeight;
    @Input('header') header;
    @Input('itemCode') itemCode;
    @Output('onSaveSuccess') onSaveSuccess = new EventEmitter<any>();
    @Output('onDeleteSuccess') onDeleteSuccess = new EventEmitter<any>();
    @Output('onclickCancel') onclickCancel = new EventEmitter<any>();
    private autoDataSource: AutoDataSource;
    private showDependency: Boolean;

    constructor(public _router: Router, public aservice: AuthenticationService, public _message: DialogService, public toastr: ToastsManager, public vcr: ViewContainerRef, public toastrOptions: ToastOptions, public service: ParisDBService, private zone: NgZone, private autoservice: AutocompleteService) {
        super(_router, aservice, _message, toastr, vcr, toastrOptions, service);
        this.entity = new Entity();
        this.autoDataSource = new AutoDataSource();
        this.controllerName = "SetupStmtItemHierarchy";
    }

    ngOnInit() {
        this.setEntity();
        this.fillAutocomplete();
    }

    private setEntity() {
        let selectedItemHierNode = localStorage.getItem("selectedSetupStmtItemHierarchy") ? JSON.parse(localStorage.getItem("selectedSetupStmtItemHierarchy")) : null;
        let selectedStmtNode = localStorage.getItem("selectedSetupStmtNode") ? JSON.parse(localStorage.getItem("selectedSetupStmtNode")) : null;
        let searchModelContract = JSON.parse(localStorage.getItem("selectedContractGroup"));
        this.entity.nodeType = selectedItemHierNode.nodeType;
        this.entity.nodeId = selectedItemHierNode.nodeId;
        this.entity.nodeId1 = selectedItemHierNode.nodeId1;
        this.entity.nodeParentId1 = selectedItemHierNode.nodeParentId1;
        this.entity.statementId = selectedStmtNode.rootId;
        this.entity.contractId = searchModelContract.contractId;
        this.entity.versionId = this.versionId;
        this.entity.flag = this.entity.Flag = this.mode == "Add" ? this.ActionFlags.Add : this.ActionFlags.Update;
        this.entity.itemHierarchyCalcFeeEntity.effectiveDateFormatted = searchModelContract.effectiveDate;
        this.entity.itemHierarchyCalcFeeEntity.effectiveDate = this.ConvertToDateFormat(this.entity.itemHierarchyCalcFeeEntity.effectiveDateFormatted);
    }

    private fillAutocomplete() {
        this.isLoading = true;
        forkJoin([this.autoservice.GetListItemData({ ItemData: null, ItemValue: null }, ApiActionName.GetGLLocationList),
        this.autoservice.GetListItemData({ ItemData: null, ItemValue: this.entity.statementId }, ApiActionName.GetScheduleAList)]).subscribe(results => {
            this.autoDataSource.unitofMeasurementList = results[0].json();
            this.autoDataSource.scheduleAList = results[1].json();
            if (this.mode != "Add") {
                this.service.SearchDataForDetail({ versionId: this.entity.versionId, nodeType: this.entity.nodeType }, this.controllerName).subscribe
                    (result => {
                        if (result.json().message.status) { this.setLocalvariables(result.json().entity) }
                    });
            } else
                this.isLoading = false;
        }, errData => { this.isLoading = false });
    }

    private setLocalvariables(resultEntity) {
        this.entity.itemHierarchyCalcFeeEntity = resultEntity.itemHierarchyCalcFeeEntity;
        this.entity.versionId = this.versionId;
        this.entity.itemHierarchyCalcFeeEntity.effectiveDate = this.ConvertToDateFormat(resultEntity.itemHierarchyCalcFeeEntity.effectiveDateFormatted);
        this.entity.itemHierarchyCalcFeeEntity.expirationDate = this.ConvertToDateFormat(resultEntity.itemHierarchyCalcFeeEntity.expirationDateFormatted);
        this.entity.itemHierarchyCalcFeeEntity.dbLocationDesc = this.getItemDataFromContainer(this.autoDataSource.unitofMeasurementList, resultEntity.itemHierarchyCalcFeeEntity.dblocationCode);
        this.entity.itemHierarchyCalcFeeEntity.scheduleDesc = this.getItemDataFromContainer(this.autoDataSource.scheduleAList, resultEntity.itemHierarchyCalcFeeEntity.rptasschacolumn);
        this.getInputfocusElem();
        this.isLoading = false;
    }

    private onUnitofMeasurementChange(value) {
        this.entity.itemHierarchyCalcFeeEntity.dbLocationCode = value ? value : null;
        this.entity.itemHierarchyCalcFeeEntity.dbLocationDesc = this.getItemDataFromContainer(this.autoDataSource.unitofMeasurementList, value);
    }

    private onScheduleAChange(value) {
        this.entity.itemHierarchyCalcFeeEntity.rptasschacolumn = value ? value : null;
        this.entity.itemHierarchyCalcFeeEntity.scheduleDesc = this.getItemDataFromContainer(this.autoDataSource.scheduleAList, value);
    }

    private onChangeEffectiveDate(value) {
        this.entity.itemHierarchyCalcFeeEntity.effectiveDate = value;
        this.entity.itemHierarchyCalcFeeEntity.effectiveDateFormatted = value ? this.ConvertToStringDateFormatFullLength(value) : null;
    }

    private onClearEffectiveDate() {
        this.entity.itemHierarchyCalcFeeEntity.effectiveDate = this.entity.itemHierarchyCalcFeeEntity.effectiveDateFormatted = undefined;
    }

    private onChangeExpirationDate(value) {
        this.entity.itemHierarchyCalcFeeEntity.expirationDate = value;
        this.entity.itemHierarchyCalcFeeEntity.expirationDateFormatted = value ? this.ConvertToStringDateFormatFullLength(value) : null;
    }

    private onClearExpirationDate() {
        this.entity.itemHierarchyCalcFeeEntity.expirationDate = this.entity.itemHierarchyCalcFeeEntity.expirationDateFormatted = undefined;
    }

    private onClickSave() {
        if (!this.IsAlphaNumeric(this.entity.itemHierarchyCalcFeeEntity.statementItemCode)) {
            this.showMessage('Item Code accepts only Alpha Numeric').subscribe(result => {
                this.setFocusAfterValidation("itemCode", "HTML");
            });
            return;
        }
        if (this.entity.itemHierarchyCalcFeeEntity.effectiveDate && !this.isValidDateRange("Effective Date", this.entity.itemHierarchyCalcFeeEntity.effectiveDate))
            return;
        if (this.entity.itemHierarchyCalcFeeEntity.expirationDate && !this.isValidDateRange("Expiration Date", this.entity.itemHierarchyCalcFeeEntity.expirationDate))
            return;
        if (!this.validateDate(this.entity.itemHierarchyCalcFeeEntity.expirationDateFormatted)) {
            if (this.entity.itemHierarchyCalcFeeEntity.expirationDateFormatted == Formats.DatePlaceHolder)
                this.entity.itemHierarchyCalcFeeEntity.expirationDateFormatted = null;
            else {
                this.showMessage("Invalid Expiration Date ").subscribe(result => {
                    this.setFocusAfterValidation("ExpirationDate");
                });
                return;
            }
        }
        if (this.entity.itemHierarchyCalcFeeEntity.effectiveDate && this.entity.itemHierarchyCalcFeeEntity.expirationDate && this.entity.itemHierarchyCalcFeeEntity.expirationDate < this.entity.itemHierarchyCalcFeeEntity.effectiveDate) {
            this.showMessage(UserMessages.ExpirationDateError).subscribe(result => {
                this.setFocusAfterValidation("ExpirationDate");
            });
            return;
        }
        this.isLoading = true;
        this.disableSaveButton = true;
        this.service.InsertUpdateData(this.entity, this.controllerName).subscribe(result => {
            this.message = result.json();
            if (this.message.status) {
                this.message.itemCode = this.entity.itemHierarchyCalcFeeEntity.statementItemCode;
                this.onSaveSuccess.emit(this.message);
            }
            else {
                this.showMessage(this.message.lastUserMessage, UserMessages.showMessageTitle, this.message.userMessages);
                this.disableSaveButton = false;
            }
            this.isLoading = false;
        }, function (error) { this.isLoading = false; this.disableSaveButton = false; });
    }

    private onClickDelete() {
        if (this.mode == "Delete") {
            this.showConfirmation('Do you want to delete the selected Calc Fee?').subscribe(result => {
                this.confirmResult = result;
                if (this.confirmResult.value) {
                    this.isLoading = true;
                    this.service.SearchDataForDetail({ statementId: this.entity.statementId, nodeType: "ItemDeletion", itemCode: this.itemCode, Indicator: 1 }, this.controllerName).subscribe(result => {
                        if (!result.json().message.status) {
                            this.showDependency = true;
                            this.isLoading = false;
                        }
                        else
                            this.service.DeleteByEntity(this.entity, this.controllerName).subscribe(result => {
                                this.onDeleteSuccess.emit(result.json());
                                this.isLoading = false;
                            }, function (error) { this.isLoading = false; });

                    }, function (error) { this.isLoading = false; });
                }
            })
        }
        else
            this.closeChild();
    }

    private onClickClose() {
        this.showDependency = false;
    }

    closeChild() {
        this.onclickCancel.emit();
    }

}

class Entity {
    nodeType: string;
    nodeId: any;
    nodeId1: number;
    nodeParentId1: number;
    contractGroupId: string;
    contractId: number;
    contractName: string;
    itemHierarchyCalcFeeEntity: ItemHierarchyCalcFeeEntity = new ItemHierarchyCalcFeeEntity();
}

class ItemHierarchyCalcFeeEntity {
    statementItemCode: string;
    statementItemDescription; string;
    effectiveDateFormatted: string;
    expirationDateFormatted: string;
    dbLocationDesc: string;
    dblocationCode: string;
    excludefromcalcIndicator: boolean;
    totalonlyIndicator: boolean = false;
    wizardIndicator: boolean;
    scheduleDesc: string;
    rptasschacolumn: number;
    effectiveDate: Date;
    expirationDate: Date;
}


class AutoDataSource {
    scheduleAList: Array<ItemData>;
    unitofMeasurementList: Array<ItemData>;
}