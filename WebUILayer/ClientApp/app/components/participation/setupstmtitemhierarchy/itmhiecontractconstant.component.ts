import { Component, ViewContainerRef, NgZone, Router, Input, Output, EventEmitter } from '../../angular.component';
import { DialogService } from '../../kendo.component';
import { BaseComponent, ItemData } from '../../common/base.component';
import { ParisDBService, AuthenticationService, AutocompleteService } from '../../../../providers/providers.component';
import { ToastsManager, ToastOptions } from 'ng2-toastr/ng2-toastr';
import { UserMessages, ApiActionName, Formats } from '../../common/constants';
import { forkJoin } from "rxjs/observable/forkJoin";

@Component({
    selector: 'setupstmtItemHier-contractconstant',
    templateUrl: './itmhiecontractconstant.component.html',
    host: { '(window:resize)': 'onWindowResize($event)' }
})

export class ItmHieContractConstantComponent extends BaseComponent {
    @Input('calledFrom') calledFrom;
    @Input('mode') mode;
    @Input('itemCode') itemCode;
    @Input('versionId') versionId;
    @Input('header') header;
    @Input('kpScrollHeight') kpScrollHeight;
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
        this.entity.itemHierarchyContractEntity.calledFrom = this.calledFrom;
        this.entity.itemHierarchyContractEntity.itemCode = this.itemCode;
        this.entity.itemHierarchyContractEntity.effectiveDateFormatted = searchModelContract.effectiveDate;
        this.entity.itemHierarchyContractEntity.effectiveDate = this.ConvertToDateFormat(this.entity.itemHierarchyContractEntity.effectiveDateFormatted);
    }

    private fillAutocomplete() {
        this.isLoading = true;
        forkJoin([
            this.autoservice.GetListItemData({ ItemData: 'ITEM_CATEGORY', ItemValue: 1 }, ApiActionName.GetMarketSystemCodeDescriptionList),
            this.autoservice.GetListItemData({ ItemData: null, ItemValue: null }, ApiActionName.GetGLLocationList),
            this.autoservice.GetListItemData({ ItemData: null, ItemValue: this.entity.statementId }, "GetScheduleAList"),

        ]).subscribe(results => {
            let tempItemCatData = [];
            results[0].json().forEach(d => {
                if (this.calledFrom == "CONT" && (d.itemData.toUpperCase() == "CONTRACT"))
                    tempItemCatData.push(d);
                else if (this.calledFrom == "CONS" && (d.itemData.toUpperCase() == "CONSTANT" || d.itemData.toUpperCase() == "NCONSTANT" || d.itemData.toUpperCase() == "DCONSTANT" || d.itemData.toUpperCase() == "SCONSTANT"))
                    tempItemCatData.push(d);

                else if ((this.calledFrom != "CONT" && this.calledFrom != "CONS") && d.itemData.toUpperCase() != "ADVANCE" && d.itemData.toUpperCase() != "BONUS" && d.itemData.toUpperCase() != "DEFERMENT" && d.itemData.toUpperCase() != "GLMAPPING")
                    tempItemCatData.push(d);
            });
            this.autoDataSource.itemCategoryList = tempItemCatData;
            this.autoDataSource.unitofMeasurementList = results[1].json();
            this.autoDataSource.scheduleAList = results[2].json();
            this.entity.itemHierarchyContractEntity.itemCategoryCode = this.getFirstItemValueFromContainer(this.autoDataSource.itemCategoryList);
            this.entity.itemHierarchyContractEntity.itemCategoryDesc = this.getFirstItemDataFromContainer(this.autoDataSource.itemCategoryList);
            if (this.mode != "Add") {
                this.service.SearchDataForDetail({ versionId: this.versionId, nodeType: this.entity.nodeType }, this.controllerName).subscribe
                    (result => {
                        if (result.json().message.status) {
                            this.setLocalvariables(result.json().entity)
                        }
                    });
            }
            else
                this.isLoading = false;
        }, errData => { this.isLoading = false });
    }

    private setLocalvariables(resultEntity) {
        this.entity.itemHierarchyContractEntity = resultEntity.itemHierarchyContractEntity;
        this.entity.versionId = this.versionId;
        this.entity.itemCode = this.itemCode;
        this.entity.calledFrom = this.calledFrom;
        this.entity.itemHierarchyContractEntity.statementItemCode = resultEntity.itemHierarchyContractEntity.statementItemCode;
        this.entity.itemHierarchyContractEntity.statementItemDesc = resultEntity.itemHierarchyContractEntity.statementItemDesc;
        this.entity.itemHierarchyContractEntity.effectiveDate = this.ConvertToDateFormat(resultEntity.itemHierarchyContractEntity.effectiveDateFormatted);
        this.entity.itemHierarchyContractEntity.expirationDate = this.ConvertToDateFormat(resultEntity.itemHierarchyContractEntity.expirationDateFormatted);
        this.entity.itemHierarchyContractEntity.constantDateFormatted = this.ConvertToStringDateFormatFullLength(this.ConvertToDateFormat(resultEntity.itemHierarchyContractEntity.constantDate));
        this.entity.itemHierarchyContractEntity.itemCategoryDesc = this.getItemDataFromContainer(this.autoDataSource.itemCategoryList, resultEntity.itemHierarchyContractEntity.itemCategoryCode);
        this.entity.itemHierarchyContractEntity.dbLocationDesc = this.getItemDataFromContainer(this.autoDataSource.unitofMeasurementList, resultEntity.itemHierarchyContractEntity.dbLocationCode);
        this.entity.itemHierarchyContractEntity.scheduleDesc = this.getItemDataFromContainer(this.autoDataSource.scheduleAList, resultEntity.itemHierarchyContractEntity.reportAsSchAColumn);
        if (this.entity.itemHierarchyContractEntity.itemCategoryDesc == "DCONSTANT") {
            this.entity.itemHierarchyContractEntity.constantDate = this.ConvertToDateFormat(resultEntity.itemHierarchyContractEntity.constantDate);
        }
        this.getInputfocusElem();
        this.isLoading = false;
    }

    private onitemCategoryTypeChange(value) {
        this.entity.itemHierarchyContractEntity.itemCategoryCode = value ? value : null;
        this.entity.itemHierarchyContractEntity.itemCategoryDesc = this.getItemDataFromContainer(this.autoDataSource.itemCategoryList, value);
    }

    private onunitofMeasurementChange(value) {
        this.entity.itemHierarchyContractEntity.dbLocationCode = value ? value : null;
        this.entity.itemHierarchyContractEntity.dbLocationDesc = this.getItemDataFromContainer(this.autoDataSource.unitofMeasurementList, value);
    }

    private onscheduleAChange(value) {
        this.entity.itemHierarchyContractEntity.reportAsSchAColumn = value ? value : null;
        this.entity.itemHierarchyContractEntity.scheduleDesc = this.getItemDataFromContainer(this.autoDataSource.scheduleAList, value);
    }

    private onChangeEffectiveDate(value) {
        this.entity.itemHierarchyContractEntity.effectiveDate = value;
        this.entity.itemHierarchyContractEntity.effectiveDateFormatted = value ? this.ConvertToStringDateFormatFullLength(value) : null;
    }

    private onClearEffectiveDate() {
        this.entity.itemHierarchyContractEntity.effectiveDate = this.entity.itemHierarchyContractEntity.effectiveDateFormatted = undefined;
    }

    private onChangeExpirationDate(value) {
        this.entity.itemHierarchyContractEntity.expirationDate = value;
        this.entity.itemHierarchyContractEntity.expirationDateFormatted = value ? this.ConvertToStringDateFormatFullLength(value) : null;
    }

    private onClearExpirationDate() {
        this.entity.itemHierarchyContractEntity.expirationDate = this.entity.itemHierarchyContractEntity.expirationDateFormatted = undefined;
    }

    private onDateChange(value) {
        this.entity.itemHierarchyContractEntity.constantDate = value ? value : null;
        this.entity.itemHierarchyContractEntity.constantDateFormatted = value ? this.ConvertToStringDateFormatFullLength(value) : null;
    }

    private onDateClear() {
        this.entity.itemHierarchyContractEntity.constantDate = this.entity.itemHierarchyContractEntity.constantDateFormatted = null;
    }

    private onClickSave() {
        if (!this.IsAlphaNumeric(this.entity.itemHierarchyContractEntity.statementItemCode)) {
            this.showMessage('Item Code accepts only Alpha Numeric').subscribe(result => {
                this.setFocusAfterValidation("itemCode", "HTML");
            });
            return;
        }
        if (this.entity.itemHierarchyContractEntity.effectiveDate && !this.isValidDateRange("Effective Date", this.entity.itemHierarchyContractEntity.effectiveDate))
            return;
        if (this.entity.itemHierarchyContractEntity.expirationDate && !this.isValidDateRange("Expiration Date", this.entity.itemHierarchyContractEntity.expirationDate))
            return;
        if (!this.validateDate(this.entity.itemHierarchyContractEntity.expirationDateFormatted)) {
            if (this.entity.itemHierarchyContractEntity.expirationDateFormatted == Formats.DatePlaceHolder)
                this.entity.itemHierarchyContractEntity.expirationDateFormatted = null;
            else {
                this.showMessage("Invalid Expiration Date ").subscribe(result => {
                    this.setFocusAfterValidation("ExpirationDate");
                });
                return;
            }
        }
        if (this.entity.itemHierarchyContractEntity.effectiveDate && this.entity.itemHierarchyContractEntity.expirationDate && this.entity.itemHierarchyContractEntity.expirationDate < this.entity.itemHierarchyContractEntity.effectiveDate) {
            this.showMessage(UserMessages.ExpirationDateError).subscribe(result => {
                this.setFocusAfterValidation("ExpirationDate");
            });
            return;
        }
        this.isLoading = true;
        this.service.InsertUpdateData(this.entity, this.controllerName).subscribe(result => {
            this.message = result.json();
            if (this.message.status) {
                this.message.itemCode = this.entity.itemHierarchyContractEntity.statementItemCode;
                this.onSaveSuccess.emit(this.message);
            }
            else {
                this.showMessage(this.message.lastUserMessage, UserMessages.showMessageTitle, this.message.userMessages);
                this.disableSaveButton = false;
            }
            this.isLoading = false;
        },
            function (error) { this.isLoading = false; });
    }

    private onClickDelete() {
        if (this.mode == "Delete") {
            this.showConfirmation(this.calledFrom == "CONT" ? 'Do you want to delete the selected Contract?' : 'Do you want to delete the selected Constant?').subscribe(result => {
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

    private closeChild() {
        this.onclickCancel.emit();
    }

    private checkFormValid(): boolean {
        return (!this.entity.itemHierarchyContractEntity.statementItemCode || !this.entity.itemHierarchyContractEntity.itemCategoryDesc || !this.entity.itemHierarchyContractEntity.statementItemDesc || !this.entity.itemHierarchyContractEntity.effectiveDate || this.disableSaveButton)
    }
}

class Entity {
    nodeType: string;
    nodeId: any;
    nodeId1: number;
    nodeParentId1: number;
    contractGroupId: string;
    contractId: number;
    itemHierarchyContractEntity: ItemHierarchyContractEntity = new ItemHierarchyContractEntity();
}

class ItemHierarchyContractEntity {
    statementItemCode: string;
    itemCategoryDesc: string;
    itemCategoryCode: number;
    statementItemDesc: string;
    effectiveDateFormatted: string;
    expirationDateFormatted: string;
    dbLocationDesc: string;
    dbLocationCode: string;
    excludeFromCalcInd: number;
    totalOnlyInd: number = 0;
    wizardInd: number;
    scheduleDesc: string;
    reportAsSchAColumn: number;
    constantDateFormatted: string;
    constantAmount: number;
    constantString: string;
    constantDate: Date;
    expr: string;
    effectiveDate: Date;
    expirationDate: Date;
}

class AutoDataSource {
    itemCategoryList: Array<ItemData>;
    unitofMeasurementList: Array<ItemData>;
    scheduleAList: Array<ItemData>;
}