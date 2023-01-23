import { Component, ViewContainerRef, AfterViewInit, Input, Output, EventEmitter, Router } from '../../angular.component';
import { BaseComponent, ItemData } from '../../common/base.component';
import { ParisDBService, AuthenticationService, AutocompleteService } from '../../../../providers/providers.component';
import { DialogService } from "../../kendo.component";
import { ToastsManager, ToastOptions } from 'ng2-toastr/ng2-toastr';
import { ToasterType, UserMessages, Formats, ApiActionName } from '../../common/constants';
import { forkJoin } from 'rxjs/observable/forkJoin';

@Component({
    selector: 'setupstmtItemHier-calculateresiduals',
    templateUrl: './itemhiercalculateresidauls.component.html',
    host: { '(window:resize)': 'onWindowResize($event)' }
})

export class SetupStmtItemHierCalculateResidualsComponent extends BaseComponent {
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
        forkJoin(
            [this.autoservice.GetListItemData({ ItemData: 'RES_TYPE', itemValue: '1' }, ApiActionName.GetSystemCodeListCommonCode),
            this.autoservice.GetListItemData({}, ApiActionName.GetGLLocationList),
            this.autoservice.GetListItemData({ ItemValue: this.entity.statementId }, ApiActionName.GetScheduleAList),
            this.autoservice.GetListItemData({}, ApiActionName.GetGuildList)
            ]).subscribe(results => {
                this.autoDataSource.SystemCodeData = results[0].json();
                this.autoDataSource.DbLocData = results[1].json();
                this.autoDataSource.SchedATypeData = results[2].json();
                this.autoDataSource.GuildData = results[3].json();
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
        this.entity.itemHierCalculateResidualsEntity.effectiveDateFormatted = selectedContractGroup.effectiveDate;
        this.entity.itemHierCalculateResidualsEntity.effectiveDate = this.ConvertToDateFormat(this.entity.itemHierCalculateResidualsEntity.effectiveDateFormatted);
    }

    private getSelectedRecord(): void {
        this.isLoading = true;
        this.service.SearchDataForDetail({ versionId: this.versionId, nodeType: this.entity.nodeType }, this.controllerName).subscribe(result => {
            if (result.json().message.status)
                this.setLocalvariables(result.json().entity);
            else
                this.showMessage(result.json().message.lastUserMessage, UserMessages.showMessageTitle, result.json().message.userMessages);
            this.isLoading = false;
        },
            function (error) { this.isLoading = false; });
    }

    private setLocalvariables(resultEntity) {
        this.entity.itemHierCalculateResidualsEntity = resultEntity.itemHierCalculateResidualsEntity;
        this.entity.itemHierCalculateResidualsEntity.effectiveDate = this.ConvertToDateFormat(resultEntity.itemHierCalculateResidualsEntity.effectiveDateFormatted);
        this.entity.itemHierCalculateResidualsEntity.expirationDate = this.ConvertToDateFormat(resultEntity.itemHierCalculateResidualsEntity.expirationDateFormatted);
        this.entity.itemHierCalculateResidualsEntity.selectedSchedA = this.getItemData(this.autoDataSource.SchedATypeData, this.entity.itemHierCalculateResidualsEntity.reportAsSchAColumn, null);
        this.entity.itemHierCalculateResidualsEntity.selectedDbLoc = this.getItemData(this.autoDataSource.DbLocData, this.entity.itemHierCalculateResidualsEntity.dbLocationCode, null);
        this.entity.itemHierCalculateResidualsEntity.selectedSystemCode = this.getItemData(this.autoDataSource.SystemCodeData, this.entity.itemHierCalculateResidualsEntity.residualsAmountTypeCode, null);
        this.entity.itemHierCalculateResidualsEntity.selectedGuild = this.getItemData(this.autoDataSource.GuildData, this.entity.itemHierCalculateResidualsEntity.residualsGuildStkRoleId, null);
        this.getInputfocusElem();
    }

    private onEffectiveDateClear() {
        this.entity.itemHierCalculateResidualsEntity.effectiveDateFormatted = this.entity.itemHierCalculateResidualsEntity.effectiveDate = null;
    }

    private onEffectiveDateChange(value) {
        this.entity.itemHierCalculateResidualsEntity.effectiveDate = value;
        this.entity.itemHierCalculateResidualsEntity.effectiveDateFormatted = value ? this.ConvertToStringDateFormatFullLength(value) : null;
    }

    private onExpirationDateClear() {
        this.entity.itemHierCalculateResidualsEntity.expirationDate = this.entity.itemHierCalculateResidualsEntity.expirationDateFormatted = null;
    }

    private onExpirationDateChange(value) {
        this.entity.itemHierCalculateResidualsEntity.expirationDate = value;
        this.entity.itemHierCalculateResidualsEntity.expirationDateFormatted = value ? this.ConvertToStringDateFormatFullLength(value) : null;
    }


    private onSchedAtypeDataChange(value) {
        this.entity.itemHierCalculateResidualsEntity.reportAsSchAColumn = value;
        this.entity.itemHierCalculateResidualsEntity.selectedSchedA = this.getItemData(this.autoDataSource.SchedATypeData, value, null);
    }

    private onDbLocDataChange(value) {
        this.entity.itemHierCalculateResidualsEntity.dbLocationCode = value;
        this.entity.itemHierCalculateResidualsEntity.selectedDbLoc = this.getItemData(this.autoDataSource.DbLocData, value, null);
    }

    private onSystemCodeDataChange(value) {
        this.entity.itemHierCalculateResidualsEntity.residualsAmountTypeCode = value;
        this.entity.itemHierCalculateResidualsEntity.selectedSystemCode = this.getItemData(this.autoDataSource.SystemCodeData, value, null);
    }

    private onGuildDataChange(value) {
        this.entity.itemHierCalculateResidualsEntity.residualsGuildStkRoleId = value;
        this.entity.itemHierCalculateResidualsEntity.selectedGuild = this.getItemData(this.autoDataSource.GuildData, value, null);
    }

    private onClickClear() {
        this.entity.itemHierCalculateResidualsEntity.stmtItemCode = null;
        this.entity.itemHierCalculateResidualsEntity.effectiveDateFormatted = this.entity.itemHierCalculateResidualsEntity.effectiveDateFormatted = null;
        this.onGuildDataChange(null);
        this.onSystemCodeDataChange(null);
        this.entity.itemHierCalculateResidualsEntity.residualsPaidIndicator = false;
    }

    private onClickSave() {
        if (!this.IsAlphaNumeric(this.entity.itemHierCalculateResidualsEntity.stmtItemCode)) {
            this.showMessage('ItemCode accepts only Alpha Numeric').subscribe(result => {
                this.setFocusAfterValidation("itemCode", "HTML");
            });
            return;
        }
        if (this.entity.itemHierCalculateResidualsEntity.effectiveDateFormatted && !this.isValidDateRange("Effective Date", this.entity.itemHierCalculateResidualsEntity.effectiveDate))
            return;
        if (this.entity.itemHierCalculateResidualsEntity.expirationDateFormatted && !this.isValidDateRange("Expiration Date", this.entity.itemHierCalculateResidualsEntity.expirationDate))
            return;
        if (!this.validateDate(this.entity.itemHierCalculateResidualsEntity.expirationDateFormatted)) {
            if (this.entity.itemHierCalculateResidualsEntity.expirationDateFormatted == Formats.DatePlaceHolder)
                this.entity.itemHierCalculateResidualsEntity.expirationDateFormatted = null;
            else {
                this.showMessage("Invalid Expiration Date ").subscribe(result => {
                    this.setFocusAfterValidation("expirationDate");
                });
                return;
            }
        }
        if (this.entity.itemHierCalculateResidualsEntity.effectiveDate != null && this.entity.itemHierCalculateResidualsEntity.expirationDate != null && this.entity.itemHierCalculateResidualsEntity.expirationDate < this.entity.itemHierCalculateResidualsEntity.effectiveDate) {
            this.showMessage("Expiration Date should be greater than or equal to Effective Date").subscribe(result => {
                this.setFocusAfterValidation("expirationDate");
            });
            return;
        }
        this.isLoading = true;
        this.service.InsertUpdateData(this.entity, this.controllerName).subscribe(result => {
            this.message = result.json();
            if (this.message.status) {
                this.message.itemCode = this.entity.itemHierCalculateResidualsEntity.stmtItemCode;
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
            this.showConfirmation('Do you want to delete the selected Calculate Residual?').subscribe(result => {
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
    itemHierCalculateResidualsEntity: ItemHierCalculateResidualsEntity = new ItemHierCalculateResidualsEntity();
}

class ItemHierCalculateResidualsEntity {
    stmtItemCode: string;
    itemCategoryCode: number;
    itemCategoryDescription: string;
    stmtItemDescription: string;
    effectiveDateFormatted: string;
    expiryDateFormatted: string;
    dbLocationCode: string;
    residualsAmountTypeCode: number;
    residualsPaidIndicator: Boolean = false;
    r2mGroupCode: number;
    residualsGuildStkRoleId: number;
    participantIndicator: Boolean;
    excludeFromCalcIndicator: Boolean;
    totalOnlyIndicator: Boolean = false;
    wizardIndicator: Boolean;
    reportAsSchAColumn: number;
    effectiveDate: Date;
    expirationDate: Date;
    selectedDbLoc: string;
    selectedSchedA: string;
    selectedSystemCode: string;
    selectedGuild: string;
}

class AutoDataSource {
    SchedATypeData: Array<ItemData>;
    DbLocData: Array<ItemData>;
    SystemCodeData: Array<ItemData>;
    GuildData: Array<ItemData>;
}