import { Component, ViewContainerRef, NgZone, Router, Input, Output, EventEmitter } from '../../angular.component';
import { DialogService } from '../../kendo.component';
import { BaseComponent, ItemData } from '../../common/base.component';
import { ParisDBService, AuthenticationService, AutocompleteService } from '../../../../providers/providers.component';
import { ToastsManager, ToastOptions } from 'ng2-toastr/ng2-toastr';
import { UserMessages, ApiActionName, Formats } from '../../common/constants';
import { forkJoin } from "rxjs/observable/forkJoin";

@Component({
    selector: 'setupstmtItemHier-due',
    templateUrl: './itemhierdue.component.html',
    host: { '(window:resize)': 'onWindowResize($event)' }
})

export class SetupStmtItemHierDueComponent extends BaseComponent {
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
        this.entity.itemHierarchyDueEntity.effectiveDateFormatted = searchModelContract.effectiveDate;
        this.entity.itemHierarchyDueEntity.effectiveDate = this.ConvertToDateFormat(this.entity.itemHierarchyDueEntity.effectiveDateFormatted);
    }

    private fillAutocomplete() {
        this.isLoading = true;
        forkJoin([
            this.autoservice.GetListItemData({ ItemData: 'ITEM_CATEGORY', ItemValue: 1 }, ApiActionName.GetMarketSystemCodeDescriptionList),
            this.autoservice.GetListItemData({ ItemData: null, ItemValue: null }, ApiActionName.GetGLLocationList),
            this.autoservice.GetListItemData({ ItemData: 'ADVANCE_TYPE', ItemValue: 1 }, ApiActionName.GetMarketSystemCodeDescriptionList),
            this.autoservice.GetListItemData({ ItemData: null, ItemValue: this.entity.statementId }, ApiActionName.GetScheduleAList),
        ]).subscribe(results => {
            let tempItemCatData = [];
            results[0].json().forEach(d => {
                if (d.itemData.toUpperCase() == "GET DUE")
                    tempItemCatData.push(d);
            });
            this.autoDataSource.itemcategoryList = tempItemCatData;
            this.autoDataSource.unitofMeasurementList = results[1].json();
            this.autoDataSource.advancetypeList = results[2].json();
            this.autoDataSource.scheduleAList = results[3].json();
            this.entity.itemHierarchyDueEntity.itemCategoryCode = this.getFirstItemValueFromContainer(this.autoDataSource.itemcategoryList);
            this.entity.itemHierarchyDueEntity.itemCategoryDesc = this.getFirstItemDataFromContainer(this.autoDataSource.itemcategoryList);
            if (this.mode != "Add") {
                this.service.SearchDataForDetail({ versionId: this.entity.versionId, nodeType: this.entity.nodeType }, this.controllerName).subscribe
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
        this.entity.itemHierarchyDueEntity = resultEntity.itemHierarchyDueEntity;
        this.entity.versionId = this.versionId;
        this.entity.itemHierarchyDueEntity.effectiveDate = this.ConvertToDateFormat(resultEntity.itemHierarchyDueEntity.effectiveDateFormatted);
        this.entity.itemHierarchyDueEntity.expirationDate = this.ConvertToDateFormat(resultEntity.itemHierarchyDueEntity.expirationDateFormatted);
        this.entity.itemHierarchyDueEntity.itemCategoryDesc = this.getItemDataFromContainer(this.autoDataSource.itemcategoryList, resultEntity.itemHierarchyDueEntity.itemCategoryCode);
        this.entity.itemHierarchyDueEntity.dbLocationDesc = this.getItemDataFromContainer(this.autoDataSource.unitofMeasurementList, resultEntity.itemHierarchyDueEntity.dblocationCode);
        this.entity.itemHierarchyDueEntity.advancetypeDesc = this.getItemDataFromContainer(this.autoDataSource.advancetypeList, resultEntity.itemHierarchyDueEntity.advancetypeCode);
        this.entity.itemHierarchyDueEntity.scheduleDesc = this.getItemDataFromContainer(this.autoDataSource.scheduleAList, resultEntity.itemHierarchyDueEntity.rptasschacolumn);
        this.getInputfocusElem();
        this.isLoading = false;
    }

    private onItemcategoryChange(value) {
        this.entity.itemHierarchyDueEntity.itemCategoryCode = value ? value : null;
        this.entity.itemHierarchyDueEntity.itemCategoryDesc = this.getItemDataFromContainer(this.autoDataSource.itemcategoryList, value);
    }

    private onUnitofMeasurementChange(value) {
        this.entity.itemHierarchyDueEntity.dblocationCode = value ? value : null;
        this.entity.itemHierarchyDueEntity.dbLocationDesc = this.getItemDataFromContainer(this.autoDataSource.unitofMeasurementList, value);
    }

    private onAdvancetypeChange(value) {
        this.entity.itemHierarchyDueEntity.advancetypeCode = value ? value : null;
        this.entity.itemHierarchyDueEntity.advancetypeDesc = this.getItemDataFromContainer(this.autoDataSource.advancetypeList, value);
    }

    private onScheduleAChange(value) {
        this.entity.itemHierarchyDueEntity.rptasschacolumn = value ? value : null;
        this.entity.itemHierarchyDueEntity.scheduleDesc = this.getItemDataFromContainer(this.autoDataSource.scheduleAList, value);
    }

    public onBonusClick() {
        this.onAdvancetypeChange(null);
    }

    private onChangeEffectiveDate(value) {
        this.entity.itemHierarchyDueEntity.effectiveDate = value;
        this.entity.itemHierarchyDueEntity.effectiveDateFormatted = value ? this.ConvertToStringDateFormatFullLength(value) : null;
    }

    private onClearEffectiveDate() {
        this.entity.itemHierarchyDueEntity.effectiveDate = this.entity.itemHierarchyDueEntity.effectiveDateFormatted = undefined;
    }

    private onChangeExpirationDate(value) {
        this.entity.itemHierarchyDueEntity.expirationDate = value;
        this.entity.itemHierarchyDueEntity.expirationDateFormatted = value ? this.ConvertToStringDateFormatFullLength(value) : null;
    }

    private onClearExpirationDate() {
        this.entity.itemHierarchyDueEntity.expirationDate = this.entity.itemHierarchyDueEntity.expirationDateFormatted = undefined;
    }

    private onClickSave() {
        if (!this.IsAlphaNumeric(this.entity.itemHierarchyDueEntity.statementItemCode)) {
            this.showMessage('ItemCode accepts only Alpha Numeric').subscribe(result => {
                this.setFocusAfterValidation("dueitemCode", "HTML");
            });
            return;
        }
        if (this.entity.itemHierarchyDueEntity.advbonusIndicator && (!this.entity.itemHierarchyDueEntity.advancetypeDesc)) {
            this.showMessage("Please select an Item from Advance Type ").subscribe(result => {
                this.setFocusAfterValidation("advanceType");
            });
            return;
        }
        if (this.entity.itemHierarchyDueEntity.effectiveDate && !this.isValidDateRange("Effective Date", this.entity.itemHierarchyDueEntity.effectiveDate))
            return;
        if (this.entity.itemHierarchyDueEntity.expirationDate && !this.isValidDateRange("Expiration Date", this.entity.itemHierarchyDueEntity.expirationDate))
            return;
        if (!this.validateDate(this.entity.itemHierarchyDueEntity.expirationDateFormatted)) {
            if (this.entity.itemHierarchyDueEntity.expirationDateFormatted == Formats.DatePlaceHolder)
                this.entity.itemHierarchyDueEntity.expirationDateFormatted = null;
            else {
                this.showMessage("Invalid Expiration Date ").subscribe(result => {
                    this.setFocusAfterValidation("ExpirationDate");
                });

                return;
            }
        }
        if (this.entity.itemHierarchyDueEntity.effectiveDate && this.entity.itemHierarchyDueEntity.expirationDate && this.entity.itemHierarchyDueEntity.expirationDate < this.entity.itemHierarchyDueEntity.effectiveDate) {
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
                this.message.itemCode = this.entity.itemHierarchyDueEntity.statementItemCode;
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
            this.showConfirmation('Do you want to delete the selected Due?').subscribe(result => {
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
    itemHierarchyDueEntity: ItemHierarchyDueEntity = new ItemHierarchyDueEntity();
}

class ItemHierarchyDueEntity {
    statementItemCode: string;
    statementItemDescription: string;
    effectiveDateFormatted: string;
    expirationDateFormatted: string;
    itemCategoryCode: number;
    itemCategoryDesc: string;
    dbLocationDesc: string;
    dblocationCode: string;
    advancetypeCode: number;
    advancetypeDesc: string;
    excludefromcalcIndicator: boolean;
    totalonlyIndicator: boolean = true;
    wizardIndicator: boolean;
    scheduleDesc: string;
    rptasschacolumn: number;
    advbonusIndicator: boolean = true;
    effectiveDate: Date;
    expirationDate: Date;
}

class AutoDataSource {
    scheduleAList: Array<ItemData>;
    unitofMeasurementList: Array<ItemData>;
    itemcategoryList: Array<ItemData>;
    advancetypeList: Array<ItemData>;
}