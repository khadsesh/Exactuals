import { Component, ViewContainerRef, AfterViewInit, Input, Output, EventEmitter, Router } from '../../angular.component';
import { BaseComponent, ItemData } from '../../common/base.component';
import { ParisDBService, AuthenticationService, AutocompleteService } from '../../../../providers/providers.component';
import { DialogService } from "../../kendo.component";
import { ToastsManager, ToastOptions } from 'ng2-toastr/ng2-toastr';
import { ToasterType, UserMessages, Formats, ApiActionName } from '../../common/constants';
import { forkJoin } from 'rxjs/observable/forkJoin';

@Component({
    selector: 'setupstmtItemHier-calculatetermsdealshare',
    templateUrl: './itemhiercalculatetermsdealshare.component.html',
    host: { '(window:resize)': 'onWindowResize($event)' }
})

export class SetupStmtItemHierCalculateTermsDealShareComponent extends BaseComponent {
    private autoDataSource: AutoDataSource;
    private showDependency: Boolean;
    @Input('mode') mode;
    @Input('versionId') versionId;
    @Input('kpScrollHeight') kpScrollHeight;
    @Input('header') header;
    @Input('itemCode') itemCode;
    @Output('onSaveSuccess') onSaveSuccess = new EventEmitter<any>();
    @Output('onDeleteSuccess') onDeleteSuccess = new EventEmitter<any>();
    @Output('onclickCancel') onclickCancel = new EventEmitter<any>();

    constructor(public router: Router, public aservice: AuthenticationService, public _message: DialogService, public toastr: ToastsManager, public vcr: ViewContainerRef, public toastrOptions: ToastOptions, public service: ParisDBService, private autoservice: AutocompleteService) {
        super(router, aservice, _message, toastr, vcr, toastrOptions, service);
        this.entity = new Entity();
        this.autoDataSource = new AutoDataSource();
        this.controllerName = 'SetupStmtItemHierarchy';
    }

    ngOnInit() {
        this.setEntity();
        this.fillAutocomplete();
    }

    private fillAutocomplete() {
        this.autoDataSource = new AutoDataSource();
        this.isLoading = true;
        forkJoin([this.autoservice.GetListItemData({}, ApiActionName.GetGLLocationList),
        this.autoservice.GetListItemData({ ItemValue: this.entity.statementId }, ApiActionName.GetScheduleAList)]).subscribe(results => {
            this.autoDataSource.DbLocData = results[0].json();
            this.autoDataSource.SchedATypeData = results[1].json();
            if (this.mode != "Add") {
                this.getSelectedRecord();
            }
            this.isLoading = false;
        }, errData => { this.isLoading = false });
    }

    private setEntity() {
        let selectedNode = localStorage.getItem("selectedSetupStmtItemHierarchy") ? JSON.parse(localStorage.getItem("selectedSetupStmtItemHierarchy")) : null;
        let selectedSetupStmtNode = localStorage.getItem("selectedSetupStmtNode") ? JSON.parse(localStorage.getItem("selectedSetupStmtNode")) : null;
        let selectedContractGroup = localStorage.getItem("selectedContractGroup") ? JSON.parse(localStorage.getItem("selectedContractGroup")) : null;
        this.entity.contractId = selectedContractGroup.contractId;
        this.entity.statementId = selectedSetupStmtNode.rootId;
        this.entity.nodeType = selectedNode.nodeType;
        this.entity.nodeId = selectedNode.nodeId;
        this.entity.nodeId1 = selectedNode.nodeId1;
        this.entity.nodeParentId1 = selectedNode.nodeParentId1;
        this.entity.versionId = this.versionId;
        this.entity.flag = this.mode == "Add" ? this.ActionFlags.Add : this.ActionFlags.Update;
        this.entity.itemHierCalculateTermDealShareEntity.effectiveDateFormatted = selectedContractGroup.effectiveDate;
        this.entity.itemHierCalculateTermDealShareEntity.effectiveDate = this.ConvertToDateFormat(this.entity.itemHierCalculateTermDealShareEntity.effectiveDateFormatted);
    }

    private getSelectedRecord(): void {
        this.isLoading = true;
        this.service.SearchDataForDetail({ versionId: this.versionId, statementId: this.entity.statementId, nodeType: this.entity.nodeType }, this.controllerName).subscribe(result => {
            if (result.json().message.status)
                this.setLocalvariables(result.json().entity);
            else
                this.showMessage(result.json().message.lastUserMessage, UserMessages.showMessageTitle, result.json().message.userMessages);
            this.isLoading = false;
        },
            function (error) { this.isLoading = false; });
    }

    private setLocalvariables(resultEntity) {
        this.entity.itemHierCalculateTermDealShareEntity = resultEntity.itemHierCalculateTermDealShareEntity;
        this.entity.itemHierCalculateTermDealShareEntity.effectiveDate = this.ConvertToDateFormat(resultEntity.itemHierCalculateTermDealShareEntity.effectiveDateFormatted);
        this.entity.itemHierCalculateTermDealShareEntity.expirationDate = this.ConvertToDateFormat(resultEntity.itemHierCalculateTermDealShareEntity.expirationDateFormatted);
        this.entity.itemHierCalculateTermDealShareEntity.selectedSchedA = this.getItemData(this.autoDataSource.SchedATypeData, this.entity.itemHierCalculateTermDealShareEntity.reportAsSchAColumn, null);
        this.entity.itemHierCalculateTermDealShareEntity.selectedDbLoc = this.getItemData(this.autoDataSource.DbLocData, this.entity.itemHierCalculateTermDealShareEntity.dbLocationCode, null);
        this.getInputfocusElem();
    }

    private onEffectiveDateClear() {
        this.entity.itemHierCalculateTermDealShareEntity.effectiveDateFormatted = this.entity.itemHierCalculateTermDealShareEntity.effectiveDate = null;
    }

    private onEffectiveDateChange(value) {
        this.entity.itemHierCalculateTermDealShareEntity.effectiveDate = value;
        this.entity.itemHierCalculateTermDealShareEntity.effectiveDateFormatted = value ? this.ConvertToStringDateFormatFullLength(value) : null;
    }

    private onExpirationDateClear() {
        this.entity.itemHierCalculateTermDealShareEntity.expirationDate = this.entity.itemHierCalculateTermDealShareEntity.expirationDateFormatted = null;
    }

    private onExpirationDateChange(value) {
        this.entity.itemHierCalculateTermDealShareEntity.expirationDate = value;
        this.entity.itemHierCalculateTermDealShareEntity.expirationDateFormatted = value ? this.ConvertToStringDateFormatFullLength(value) : null;
    }


    private onSchedAtypeDataChange(value) {
        this.entity.itemHierCalculateTermDealShareEntity.reportAsSchAColumn = value;
        this.entity.itemHierCalculateTermDealShareEntity.selectedSchedA = this.getItemData(this.autoDataSource.SchedATypeData, value, null);
    }

    private DbLocDataDataChange(value) {
        this.entity.itemHierCalculateTermDealShareEntity.dbLocationCode = value;
        this.entity.itemHierCalculateTermDealShareEntity.selectedDbLoc = this.getItemData(this.autoDataSource.DbLocData, value, null);
    }

    private onClickSave() {
        if (!this.IsAlphaNumeric(this.entity.itemHierCalculateTermDealShareEntity.stmtItemCode)) {
            this.showMessage('Item Code accepts only Alpha Numeric').subscribe(result => {
                this.setFocusAfterValidation("itemCode", "HTML");
            });
            return;
        }
        if (this.entity.itemHierCalculateTermDealShareEntity.effectiveDateFormatted && !this.isValidDateRange("Effective Date", this.entity.itemHierCalculateTermDealShareEntity.effectiveDate))
            return;
        if (this.entity.itemHierCalculateTermDealShareEntity.expirationDateFormatted && !this.isValidDateRange("Expiration Date", this.entity.itemHierCalculateTermDealShareEntity.expirationDate))
            return;
        if (!this.validateDate(this.entity.itemHierCalculateTermDealShareEntity.expirationDateFormatted)) {
            if (this.entity.itemHierCalculateTermDealShareEntity.expirationDateFormatted == Formats.DatePlaceHolder)
                this.entity.itemHierCalculateTermDealShareEntity.expirationDateFormatted = null;
            else {
                this.showMessage("Invalid Expiration Date ").subscribe(result => {
                    this.setFocusAfterValidation("expirationDate");
                });
                return;
            }
        }
        if (this.entity.itemHierCalculateTermDealShareEntity.effectiveDate != null && this.entity.itemHierCalculateTermDealShareEntity.expirationDate != null && this.entity.itemHierCalculateTermDealShareEntity.expirationDate < this.entity.itemHierCalculateTermDealShareEntity.effectiveDate) {
            this.showMessage("Expiration Date should be greater than or equal to Effective Date").subscribe(result => {
                this.setFocusAfterValidation("expirationDate");
            });
            return;
        }
        this.isLoading = true;
        this.service.InsertUpdateData(this.entity, this.controllerName).subscribe(result => {
            this.message = result.json();
            if (this.message.status) {
                this.message.itemCode = this.entity.itemHierCalculateTermDealShareEntity.stmtItemCode;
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

    private closeChild() {
        this.onclickCancel.emit();
    }

    private onClickDelete() {
        if (this.mode == "Delete") {
            this.showConfirmation('Do you want to delete the selected Calculate Terms Deal Share?').subscribe(result => {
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

    GridModel =
        [{ title: 'Select', width: 100, filterable: true, },
        { title: 'Term Deal', width: 100, filterable: true, }];
}

class Entity {
    nodeType: string;
    nodeId: any;
    nodeId1: number;
    nodeParentId1: number;
    statementId: number;
    versionId: number;
    itemCode: string;
    contractId: number;
    flag: number;
    itemHierCalculateTermDealShareEntity: ItemHierCalculateTermDealShareEntity = new ItemHierCalculateTermDealShareEntity();
}

class ItemHierCalculateTermDealShareEntity {
    stmtItemCode: string;
    stmtItemDescription: string;
    effectiveDateFormatted: string;
    expirationDateFormatted: string;
    termDealShareItemCode: string;
    dbLocationCode: string;
    excludeFromCalcIndicator: Boolean;
    totalOnlyIndicator: Boolean = false;
    wizardIndicator: Boolean;
    reportAsSchAColumn: number;
    effectiveDate: Date;
    expirationDate: Date;
    selectedSchedA: string;
    selectedDbLoc: string;
}

class AutoDataSource {
    SchedATypeData: Array<ItemData>;
    DbLocData: Array<ItemData>;
}