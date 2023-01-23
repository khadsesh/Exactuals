import { Component, ViewContainerRef, NgZone, Router, Input, Output, EventEmitter, ViewChild, ElementRef } from '../../angular.component';
import { DialogService, GridDataResult, State, process, DataStateChangeEvent } from '../../kendo.component';
import { BaseComponent, ItemData } from '../../common/base.component';
import { ParisDBService, AuthenticationService, AutocompleteService } from '../../../../providers/providers.component';
import { ToastsManager, ToastOptions } from 'ng2-toastr/ng2-toastr';
import { UserMessages, ApiActionName, Formats } from '../../common/constants';
import { forkJoin } from "rxjs/observable/forkJoin";


@Component({
    selector: 'setupstmtItemHier-total',
    templateUrl: './itemhiertotal.component.html',
    host: { '(window:resize)': 'onWindowResize($event)' }
})

export class ItmHieTotalComponent extends BaseComponent {
    @Input('mode') mode;
    @Input('versionId') versionId;
    @Input('kpScrollHeight') kpScrollHeight;
    @Input('header') header;
    @Input('itemCode') itemCode;
    @Output('resultCtrlHeightGet') resultCtrlHeightGet = new EventEmitter<any>();
    @Output('onSaveSuccess') onSaveSuccess = new EventEmitter<any>();
    @Output('onDeleteSuccess') onDeleteSuccess = new EventEmitter<any>();
    @Output('onclickCancel') onclickCancel = new EventEmitter<any>();
    private autoDataSource: AutoDataSource;
    private showDependency: Boolean;
    @ViewChild('btmResultCtrl') btmResultCtrlElementView: ElementRef;

    private gridResultUnAssign: any[];
    private gridDataUnAssign: GridDataResult;
    private gridResultAssign: any[];
    private gridDataAssign: GridDataResult;
    private gridAssignState: State = { skip: this.state.skip, take: this.state.take };
    private gridUnAssignState: State = { skip: this.state.skip, take: this.state.take };
    private gridConfigUnAssign = this.cloneGridConfig();
    private gridConfigAssign = this.cloneGridConfig();

    constructor(public _router: Router, public aservice: AuthenticationService, public _message: DialogService, public toastr: ToastsManager, public vcr: ViewContainerRef, public toastrOptions: ToastOptions, public service: ParisDBService, private zone: NgZone, private autoservice: AutocompleteService) {
        super(_router, aservice, _message, toastr, vcr, toastrOptions, service);
        this.entity = new Entity();
        this.autoDataSource = new AutoDataSource();
        this.controllerName = "SetupStmtItemHierarchy";
        this.gridConfigUnAssign.selectable.mode = 'multiple';
        this.gridConfigUnAssign.selectable.checkboxOnly = false;
        this.gridConfigAssign.selectable.mode = 'multiple';
        this.gridConfigAssign.selectable.checkboxOnly = false;
    }

    ngOnInit() {
        this.setEntity();
        this.fillAutocomplete();
    }

    ngDoCheck() {
        this.gridConfigUnAssign.height = this.kpScrollHeight - this.calDynamicHeight();
        this.gridConfigAssign.height = this.kpScrollHeight - this.calDynamicHeight();
    }

    private calDynamicHeight(): any {
        let tempVar;
        if (this.mode == 'Add' || this.mode == 'Edit') {
            if (this.topResultCtrlElementView != undefined && this.btmResultCtrlElementView != undefined)
                tempVar = this.topResultCtrlElementView.nativeElement.offsetHeight + this.btmResultCtrlElementView.nativeElement.offsetHeight + 60;
        }
        else {
            if (this.topResultCtrlElementView != undefined)
                tempVar = this.topResultCtrlElementView.nativeElement.offsetHeight + 55;
        }
        return tempVar;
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
        this.entity.itemHierTotalEntity.effectiveDateFormatted = searchModelContract.effectiveDate;
        this.entity.itemHierTotalEntity.effectiveDate = this.ConvertToDateFormat(this.entity.itemHierTotalEntity.effectiveDateFormatted);
    }

    private updateEntity(resultEntity) {
        this.entity.itemHierTotalEntity = resultEntity.itemHierTotalEntity;
        this.entity.versionId = this.versionId;
        this.entity.itemHierTotalEntity.effectiveDate = this.ConvertToDateFormat(resultEntity.itemHierTotalEntity.effectiveDateFormatted);
        this.entity.itemHierTotalEntity.expirationDate = this.ConvertToDateFormat(resultEntity.itemHierTotalEntity.expirationDateFormatted);
        this.entity.itemHierTotalEntity.columnDesc = this.getItemDataFromContainer(this.autoDataSource.itemCategoryList, resultEntity.itemHierTotalEntity.itemCategoryCode);
        this.entity.itemHierTotalEntity.scheduleDesc = this.getItemDataFromContainer(this.autoDataSource.scheduleAList, resultEntity.itemHierTotalEntity.rptAsSchaColumn);
        this.getInputfocusElem();
        this.isLoading = false;
    }

    private fillAutocomplete() {
        this.isLoading = true;
        forkJoin([this.autoservice.GetListItemData({ ItemData: 'ITEM_CATEGORY', ItemValue: 1 }, ApiActionName.GetMarketSystemCodeDescriptionList),
        this.autoservice.GetListItemData({ ItemData: null, ItemValue: this.entity.statementId }, ApiActionName.GetScheduleAList),
        this.service.SearchDataForDetail({ statementId: this.entity.statementId, versionId: this.entity.versionId, nodeType: "TOT_Available" }, this.controllerName)
        ]).subscribe(results => {
            let tempItemCatData = [];
            results[0].json().forEach(d => {
                if (this.entity.nodeType == "TOT" && (d.itemData.toUpperCase() == "TOTAL"))
                    tempItemCatData.push(d);
            });
            this.autoDataSource.itemCategoryList = tempItemCatData;
            this.autoDataSource.scheduleAList = results[1].json();

            if (results[2].json().message.status) {
                this.gridResultUnAssign = results[2].json().entity.itemHierTotalEntityList;
                this.gridDataUnAssign = this.loadDataCustom(this.gridResultUnAssign);
            }
            else {
                this.showMessage(results[2].json().message.lastUserMessage, UserMessages.showMessageTitle, results[2].json().message.userMessages);
                this.isLoading = false;
                return;
            }

            if (this.mode != "Add") {
                forkJoin([
                    this.service.SearchDataForDetail({ versionId: this.entity.versionId, nodeType: this.entity.nodeType, indicator: '0' }, this.controllerName),
                    this.service.SearchDataForDetail({ versionId: this.entity.versionId, nodeType: "TOT_Assigned", indicator: '1' }, this.controllerName)]).subscribe
                    (results => {
                        if (results[0].json().message.status) {
                            this.updateEntity(results[0].json().entity)
                        }
                        else
                            this.showMessage(results[0].json().message.lastUserMessage, UserMessages.showMessageTitle, results[0].json().message.userMessages);
                        this.bindGrid(results[1]);
                    });
            }
            else
                this.isLoading = false;
        }, errData => { this.isLoading = false });
    }

    public bindGrid(result) {
        this.isLoading = true;
        if (result.json().message.status) {
            this.gridResultAssign = result.json().entity.itemHierTotalEntityList;
        }
        else {
            this.showMessage(result.json().message.lastUserMessage, UserMessages.showMessageTitle, result.json().message.userMessages);
        }
        this.gridDataAssign = this.loadDataCustom(this.gridResultAssign);
        this.isLoading = false;
    }

    private onChangeEffectiveDate(value) {
        this.entity.itemHierTotalEntity.effectiveDate = value;
        this.entity.itemHierTotalEntity.effectiveDateFormatted = value ? this.ConvertToStringDateFormatFullLength(value) : null;
    }

    private onClearEffectiveDate() {
        this.entity.itemHierTotalEntity.effectiveDate = this.entity.itemHierTotalEntity.effectiveDateFormatted = undefined;
    }

    private onChangeExpirationDate(value) {
        this.entity.itemHierTotalEntity.expirationDate = value;
        this.entity.itemHierTotalEntity.expirationDateFormatted = value ? this.ConvertToStringDateFormatFullLength(value) : null;
    }

    private onClearExpirationDate() {
        this.entity.itemHierTotalEntity.expirationDate = this.entity.itemHierTotalEntity.expirationDateFormatted = undefined;
    }

    private onItemCategoryChange(value) {
        this.entity.itemHierTotalEntity.itemCategoryCode = value ? value : null;
        this.entity.itemHierTotalEntity.columnDesc = this.getItemDataFromContainer(this.autoDataSource.itemCategoryList, value);
    }

    private onScheduleAChange(value) {
        this.entity.itemHierTotalEntity.rptAsSchaColumn = value ? value : null;
        this.entity.itemHierTotalEntity.scheduleDesc = this.getItemDataFromContainer(this.autoDataSource.scheduleAList, value);
    }

    private onMultiselectUnAssign(rows) {
        this.entity.itemHierTotalEntity.mySelectionsUnassigned = rows;
    }

    private onMultiselectAssign(rows) {
        this.entity.itemHierTotalEntity.mySelectionsAssigned = rows;
    }

    private dataStateChangeUnAssign(state: DataStateChangeEvent): void {
        this.gridUnAssignState = state;
        this.gridDataUnAssign = process(this.gridResultUnAssign, this.gridUnAssignState);
    }

    private dataStateChangeAssign(state: DataStateChangeEvent): void {
        this.gridAssignState = state;
        this.gridDataAssign = process(this.gridResultAssign, this.gridAssignState);
    }

    private resetFilterUnAssign(): void {
        this.gridUnAssignState.filter = undefined;
        this.gridDataUnAssign = { data: this.gridResultUnAssign, total: this.gridResultUnAssign.length };
    }

    private resetFilterAssign(): void {
        this.gridAssignState.filter = undefined;
        this.gridDataAssign = { data: this.gridResultAssign, total: this.gridResultAssign.length };
    }

    private onClickAdd() {
        this.pushData("+");
    }

    private onClickSubstract() {
        this.pushData("-");
    }

    private pushData(mode) {
        let fromLabel = "";
        let fromSequenceNumber: number = 0;
        let toRowLabel = "";
        let toSequenceNumber: number = 0;
        for (var i = 0; i < this.entity.itemHierTotalEntity.mySelectionsUnassigned.length; i++) {
            if (this.gridResultAssign && this.gridResultAssign.filter(d => {
                return this.entity.itemHierTotalEntity.mySelectionsUnassigned[i].rowSequenceNumber >= d.fromSequenceNumber
                    && this.entity.itemHierTotalEntity.mySelectionsUnassigned[i].rowSequenceNumber <= d.toSequenceNumber
            }).length > 0) {
                this.showMessage("Cannot add/subtract duplicate rows");
                return;
            }
            if (i == 0) {
                fromLabel = this.entity.itemHierTotalEntity.mySelectionsUnassigned[i].rowLabel;
                fromSequenceNumber = this.entity.itemHierTotalEntity.mySelectionsUnassigned[i].rowSequenceNumber;
            }
            if (i == this.entity.itemHierTotalEntity.mySelectionsUnassigned.length - 1) {
                toRowLabel = this.entity.itemHierTotalEntity.mySelectionsUnassigned[i].rowLabel;
                toSequenceNumber = this.entity.itemHierTotalEntity.mySelectionsUnassigned[i].rowSequenceNumber;
            }
            if (i != 0 && this.entity.itemHierTotalEntity.mySelectionsUnassigned[i].rowSequenceNumber != fromSequenceNumber + i) {
                this.showMessage("Can only have continues selection");
                return;
            }
        }
        if (!this.gridResultAssign) {
            this.gridResultAssign = [];
        }
        this.gridResultAssign.push({
            rowOperationCode: mode, fromRowLabel: fromLabel, toRowLabel: toRowLabel, fromSequenceNumber: fromSequenceNumber, toSequenceNumber: toSequenceNumber
        });
        this.gridDataAssign = this.loadDataCustom(this.gridResultAssign);
    }

    private onClickRemove() {
        var index: number;
        for (var i = 0; i < this.entity.itemHierTotalEntity.mySelectionsAssigned.length; i++) {
            index = this.gridResultAssign.findIndex(ind => (ind.fromSequenceNumber == this.entity.itemHierTotalEntity.mySelectionsAssigned[i].fromSequenceNumber && ind.toSequenceNumber == this.entity.itemHierTotalEntity.mySelectionsAssigned[i].toSequenceNumber));
            if (index > -1) {
                this.gridResultAssign.splice(index, 1);
            }
        }
        this.gridDataAssign = this.loadDataCustom(this.gridResultAssign);
    }

    private checkFormValid(): boolean {
        return (!this.entity.itemHierTotalEntity.statementItemCode || !this.entity.itemHierTotalEntity.statementItemDescription || !this.entity.itemHierTotalEntity.effectiveDate || !this.entity.itemHierTotalEntity.columnDesc || this.disableSaveButton)
    }

    private onClickSave() {
        if (!this.IsAlphaNumeric(this.entity.itemHierTotalEntity.statementItemCode)) {
            this.showMessage('ItemCode accepts only Alpha Numeric').subscribe(result => {
                this.setFocusAfterValidation("totalitemCode", "HTML");
            });
            return;
        }
        if (this.entity.itemHierTotalEntity.effectiveDate && !this.isValidDateRange("Effective Date", this.entity.itemHierTotalEntity.effectiveDate))
            return;
        if (this.entity.itemHierTotalEntity.expirationDate && !this.isValidDateRange("Expiration Date", this.entity.itemHierTotalEntity.expirationDate))
            return;
        if (!this.validateDate(this.entity.itemHierTotalEntity.expirationDateFormatted)) {
            if (this.entity.itemHierTotalEntity.expirationDateFormatted == Formats.DatePlaceHolder)
                this.entity.itemHierTotalEntity.expirationDateFormatted = null;
            else {
                this.showMessage("Invalid Expiration Date ").subscribe(result => {
                    this.setFocusAfterValidation("ExpirationDate");
                });
                return;
            }
        }
        if (this.entity.itemHierTotalEntity.effectiveDate && this.entity.itemHierTotalEntity.expirationDate && this.entity.itemHierTotalEntity.expirationDate < this.entity.itemHierTotalEntity.effectiveDate) {
            this.showMessage(UserMessages.ExpirationDateError).subscribe(result => {
                this.setFocusAfterValidation("ExpirationDate");
            });
            return;
        }
        this.isLoading = true;
        this.disableSaveButton = true;
        let strListData;
        if (this.gridResultAssign)
            this.gridResultAssign.forEach(d => { strListData = (strListData ? strListData + "~" : "") + d.rowOperationCode + "|" + d.fromSequenceNumber + "|" + d.toSequenceNumber; });
        this.entity.itemHierTotalEntity.stringList = strListData;
        this.service.InsertUpdateData(this.entity, this.controllerName).subscribe(result => {
            this.message = result.json();
            if (this.message.status) {
                this.message.itemCode = this.entity.itemHierTotalEntity.statementItemCode;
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
            this.showConfirmation('Do you want to delete the selected Total?').subscribe(result => {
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

    GridModelUnAssigned = [{ field: 'statementSection', title: 'Section', width: 250, filterable: true, },
    { field: 'rowLabel', title: 'Row', width: 250, filterable: true, }];

    GridModelAssigned = [{ field: 'rowOperationCode', title: 'Operation', width: 110, filterable: true, },
    { field: 'fromRowLabel', title: 'Row From', width: 110, filterable: true, },
    { field: 'toRowLabel', title: 'Row To', width: 110, filterable: true, }];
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
    itemHierTotalEntity: ItemHierTotalEntity = new ItemHierTotalEntity();
}

class ItemHierTotalEntity {
    effectiveDate: Date;
    effectiveDateFormatted: string;
    expirationDate: Date;
    expirationDateFormatted: string;
    itemCategoryCode: number;
    columnDesc: string;
    rptAsSchaColumn: number;
    scheduleDesc: string;
    statementItemCode: string;
    statementItemDescription: string;
    excludefromCalcIndicator: boolean = false;
    totalOnlyIndicator: number = 1;
    wizardIndicator: boolean = false;
    statementSection: string;
    rowLabel: string;
    rowOperationCode: string;
    fromRowLabel: string;
    toRowLabel: string;
    rowSequenceNumber: number;
    mySelectionsUnassigned: any = [];
    mySelectionsAssigned: any = [];
    stringList: string;
}

class AutoDataSource {
    itemCategoryList: Array<ItemData>;
    scheduleAList: Array<ItemData>;
}