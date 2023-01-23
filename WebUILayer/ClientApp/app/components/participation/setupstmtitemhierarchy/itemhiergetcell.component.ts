import { Component, ViewContainerRef, NgZone, Router, Input, Output, EventEmitter } from '../../angular.component';
import { DialogService } from '../../kendo.component';
import { BaseComponent, ItemData } from '../../common/base.component';
import { ParisDBService, AuthenticationService, AutocompleteService } from '../../../../providers/providers.component';
import { ToastsManager, ToastOptions } from 'ng2-toastr/ng2-toastr';
import { UserMessages, ApiActionName, Formats } from '../../common/constants';
import { forkJoin } from "rxjs/observable/forkJoin";

@Component({
    selector: 'setupstmtItemHier-getcell',
    templateUrl: './itemhiergetcell.component.html',
    host: { '(window:resize)': 'onWindowResize($event)' }
})

export class ItmHieGetCellComponent extends BaseComponent {
    @Input('mode') mode;
    @Input('versionId') versionId;
    @Input('kpScrollHeight') kpScrollHeight;
    @Input('header') header;
    @Input('itemCode') itemCode;
    @Output('onSaveSuccess') onSaveSuccess = new EventEmitter<any>();
    @Output('onDeleteSuccess') onDeleteSuccess = new EventEmitter<any>();
    @Output('onclickCancel') onclickCancel = new EventEmitter<any>();
    private isOpenedSearch: boolean = false;
    private flyOffMode: string = '';
    private tempFlyoffRow: any;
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
        this.entity.groupId = searchModelContract.groupId;
        this.entity.groupName = searchModelContract.contractGroupName;
        this.entity.flag = this.entity.Flag = this.mode == "Add" ? this.ActionFlags.Add : this.ActionFlags.Update;
        this.entity.itemHierarchyGetCellEntity.effectiveDateFormatted = searchModelContract.effectiveDate;
        this.entity.itemHierarchyGetCellEntity.effectiveDate = this.ConvertToDateFormat(this.entity.itemHierarchyGetCellEntity.effectiveDateFormatted);
    }

    private fillAutocomplete() {
        this.isLoading = true;
        forkJoin([
            this.autoservice.GetListItemData({ ItemData: this.entity.statementId, ItemValue: this.entity.groupId }, ApiActionName.GetObligationIdList),
            this.autoservice.GetListItemData({ ItemData: null, ItemValue: this.entity.statementId }, ApiActionName.GetStmtColumnList),
            this.autoservice.GetListItemData({ ItemData: null, ItemValue: this.entity.statementId }, ApiActionName.GetScheduleAList),
            this.autoservice.GetListItemData({ ItemData: null, ItemValue: null }, ApiActionName.GetEndingAsOfList),
        ]).subscribe(results => {
            this.autoDataSource.obligationIdList = results[0].json();
            this.autoDataSource.columnList = results[1].json();
            this.autoDataSource.scheduleAList = results[2].json();
            this.autoDataSource.endingasofList = results[3].json();
            this.entity.itemHierarchyGetCellEntity.cellStatementId = this.getFirstItemValueFromContainer(this.autoDataSource.obligationIdList);
            this.entity.itemHierarchyGetCellEntity.obligationDesc = this.getFirstItemDataFromContainer(this.autoDataSource.obligationIdList);
            this.getColumnList(this.entity.itemHierarchyGetCellEntity.cellStatementId);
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
        this.entity.itemHierarchyGetCellEntity = resultEntity.itemHierarchyGetCellEntity;
        this.entity.versionId = this.versionId;
        this.entity.itemHierarchyGetCellEntity.effectiveDate = this.ConvertToDateFormat(resultEntity.itemHierarchyGetCellEntity.effectiveDateFormatted);
        this.entity.itemHierarchyGetCellEntity.expirationDate = this.ConvertToDateFormat(resultEntity.itemHierarchyGetCellEntity.expirationDateFormatted);
        this.entity.itemHierarchyGetCellEntity.cellStatementId = resultEntity.itemHierarchyGetCellEntity.cellStatementId;
        this.entity.itemHierarchyGetCellEntity.cellColumnContentCode = resultEntity.itemHierarchyGetCellEntity.cellColumnContentCode;
        this.entity.itemHierarchyGetCellEntity.scheduleDesc = this.getItemDataFromContainer(this.autoDataSource.scheduleAList, resultEntity.itemHierarchyGetCellEntity.reportAsSchdAColumn);
        this.entity.itemHierarchyGetCellEntity.monthDesc = this.getItemDataFromContainer(this.autoDataSource.endingasofList, resultEntity.itemHierarchyGetCellEntity.asofMonth);
        this.getObligationList(this.entity.itemHierarchyGetCellEntity.cellStatementId);
        this.getColumnList(this.entity.itemHierarchyGetCellEntity.cellStatementId);
        this.getInputfocusElem();
        this.isLoading = false;
    }

    private onContractGroupChange(value) {
        this.entity.groupName = value === '' ? null : value;
    }

    private openFlyoffSearch(mode) {
        this.flyOffMode = mode;
    }

    private closeSearch() {
        this.flyOffMode = "";
        this.tempFlyoffRow = null;
    }

    private onClickFlyoff(e) {
        this.tempFlyoffRow = e;
    }

    private getObligationList(cellStatementId) {
        this.autoservice.GetListItemData({ ItemData: cellStatementId ? cellStatementId : this.entity.statementId, ItemValue: this.entity.groupId }, "GetObligationIdList").subscribe(result => {
            this.isLoading = false;
            this.autoDataSource.obligationIdList = result.json();
            this.entity.itemHierarchyGetCellEntity.obligationDesc = this.getItemDataFromContainer(this.autoDataSource.obligationIdList, this.entity.itemHierarchyGetCellEntity.cellStatementId);
        }, errData => { this.isLoading = false; });
    }

    private getColumnList(cellStatementId) {
        this.autoservice.GetListItemData({ ItemData: null, ItemValue: cellStatementId ? cellStatementId : this.entity.statementId }, ApiActionName.GetStmtColumnList).subscribe(result => {
            this.isLoading = false;
            this.autoDataSource.columnList = result.json();
            this.entity.itemHierarchyGetCellEntity.columnDesc = this.getItemDataFromContainer(this.autoDataSource.columnList, this.entity.itemHierarchyGetCellEntity.cellColumnContentCode);
        }, errData => { this.isLoading = false; });
    }

    private ondblClickflyoff(e) {
        switch (this.flyOffMode) {
            case "contractgroup":
                this.entity.groupId = e.dataItem.contractGroupId;
                this.entity.itemHierarchyGetCellEntity.cellStatementGroupDescription = e.dataItem.contractGroupName;
                this.getObligationList(this.entity.itemHierarchyGetCellEntity.cellStatementId);
                this.getColumnList(this.entity.itemHierarchyGetCellEntity.cellStatementId);
                break;
            case "item":
                this.entity.itemHierarchyGetCellEntity.cellItemCode = e.dataItem.statementItemCode;
                break;
            default: break;
        }
        this.getInputfocusElem();
        this.closeSearch();
    }

    public postClearFlyOffSearch(source) {
        switch (source) {
            case "contractgroup":
                this.entity.groupId = null;
                this.entity.itemHierarchyGetCellEntity.cellStatementGroupDescription = null;
                break;
            case "item":
                this.entity.itemHierarchyGetCellEntity.cellItemCode = null;
                break;
            default: break;
        }
    }

    private onFlyOffOk() {
        if (!this.tempFlyoffRow) {
            this.showMessage(UserMessages.okselectRecord);
            return;
        }
        this.ondblClickflyoff(this.tempFlyoffRow);
    }

    private onChangeEffectiveDate(value) {
        this.entity.itemHierarchyGetCellEntity.effectiveDate = value;
        this.entity.itemHierarchyGetCellEntity.effectiveDateFormatted = value ? this.ConvertToStringDateFormatFullLength(value) : null;
    }

    private onClearEffectiveDate() {
        this.entity.itemHierarchyGetCellEntity.effectiveDate = this.entity.itemHierarchyGetCellEntity.effectiveDateFormatted = undefined;
    }

    private onChangeExpirationDate(value) {
        this.entity.itemHierarchyGetCellEntity.expirationDate = value;
        this.entity.itemHierarchyGetCellEntity.expirationDateFormatted = value ? this.ConvertToStringDateFormatFullLength(value) : null;
    }

    private onClearExpirationDate() {
        this.entity.itemHierarchyGetCellEntity.expirationDate = this.entity.itemHierarchyGetCellEntity.expirationDateFormatted = undefined;
    }

    private onobligationIdChange(value) {
        this.entity.itemHierarchyGetCellEntity.cellStatementId = value ? value : null;
        this.entity.itemHierarchyGetCellEntity.obligationDesc = this.getItemDataFromContainer(this.autoDataSource.obligationIdList, value);
        this.getColumnList(value);
    }

    private oncolumnChange(value) {
        this.entity.itemHierarchyGetCellEntity.cellColumnContentCode = value ? value : null;
        this.entity.itemHierarchyGetCellEntity.columnDesc = this.getItemDataFromContainer(this.autoDataSource.columnList, value);
    }

    private onscheduleAChange(value) {
        this.entity.itemHierarchyGetCellEntity.reportAsSchdAColumn = value ? value : null;
        this.entity.itemHierarchyGetCellEntity.scheduleDesc = this.getItemDataFromContainer(this.autoDataSource.scheduleAList, value);
    }

    private asofMonthChange(value) {
        this.entity.itemHierarchyGetCellEntity.asofMonth = value ? value : null;
        this.entity.itemHierarchyGetCellEntity.monthDesc = this.getItemDataFromContainer(this.autoDataSource.endingasofList, value);
    }

    private onClickSave() {
        if (!this.IsAlphaNumeric(this.entity.itemHierarchyGetCellEntity.statementItemCode)) {
            this.showMessage('Item Code accepts only Alpha Numeric').subscribe(result => {
                this.setFocusAfterValidation("getCellItemCode", "HTML");
            });
            return;
        }
        if (this.entity.itemHierarchyGetCellEntity.effectiveDate && !this.isValidDateRange("Effective Date", this.entity.itemHierarchyGetCellEntity.effectiveDate))
            return;
        if (this.entity.itemHierarchyGetCellEntity.expirationDate && !this.isValidDateRange("Expiration Date", this.entity.itemHierarchyGetCellEntity.expirationDate))
            return;
        if (!this.validateDate(this.entity.itemHierarchyGetCellEntity.expirationDateFormatted)) {
            if (this.entity.itemHierarchyGetCellEntity.expirationDateFormatted == Formats.DatePlaceHolder)
                this.entity.itemHierarchyGetCellEntity.expirationDateFormatted = null;
            else {
                this.showMessage("Invalid Expiration Date ").subscribe(result => {
                    this.setFocusAfterValidation("ExpirationDate");
                });
                return;
            }
        }
        if (this.entity.itemHierarchyGetCellEntity.effectiveDate && this.entity.itemHierarchyGetCellEntity.expirationDate && this.entity.itemHierarchyGetCellEntity.expirationDate < this.entity.itemHierarchyGetCellEntity.effectiveDate) {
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
                this.message.itemCode = this.entity.itemHierarchyGetCellEntity.statementItemCode;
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
            this.showConfirmation('Do you want to delete the selected Cell?').subscribe(result => {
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
    groupId: number;
    groupName: string;
    itemHierarchyGetCellEntity: ItemHierarchyGetCellEntity = new ItemHierarchyGetCellEntity();
}

class ItemHierarchyGetCellEntity {
    effectiveDateFormatted: string;
    expirationDateFormatted: string;
    effectiveDate: Date;
    expirationDate: Date;
    cellStatementId: number;
    obligationDesc: string;
    cellColumnContentCode: number;
    columnDesc: string;
    excludeFromCalcIndicator: boolean;
    totalOnlyIndicator: boolean = true;
    wizardIndicator: boolean;
    scheduleDesc: string;
    reportAsSchdAColumn: number;
    asofMonth: number;
    monthDesc: string;
    cellStatementGroupDescription: string;
}

class AutoDataSource {
    obligationIdList: Array<ItemData>;
    columnList: Array<ItemData>;
    scheduleAList: Array<ItemData>;
    endingasofList: Array<ItemData>;
}