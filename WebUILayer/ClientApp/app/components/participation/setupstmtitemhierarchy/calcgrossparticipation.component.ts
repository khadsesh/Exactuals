import { Component, ViewContainerRef, AfterViewInit, Input, Output, EventEmitter, Router, ViewChild } from '../../angular.component';
import { BaseComponent, ItemData } from '../../common/base.component';
import { ParisDBService, AuthenticationService, AutocompleteService } from '../../../../providers/providers.component';
import { DialogService } from "../../kendo.component";
import { ToastsManager, ToastOptions } from 'ng2-toastr/ng2-toastr';
import { ToasterType, UserMessages, Formats } from '../../common/constants';

@Component({
    selector: 'setupstmtItemHier-calcgrossparticipation',
    templateUrl: './calcgrossparticipation.component.html',
    host: { '(window:resize)': 'onWindowResize($event)' }
})

export class SetupStmtItemHierCalcGrossParticipationComponent extends BaseComponent {
    private flyOffMode: string = '';
    private tempFlyoffRow: any;
    private autoDataSource: AutoDataSource;
    private showDependency: Boolean;
    @Input('header') header;
    @Input('mode') mode;
    @Input('versionId') versionId;
    @Input('itemCode') itemCode;
    @Input('kpScrollHeight') kpScrollHeight;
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
        this.autoservice.GetListItemData({ ItemValue: this.entity.statementId }, "GetScheduleAList").subscribe(result => {
            this.isLoading = false;
            this.autoDataSource.SchedATypeData = result.json();
            if (this.mode != "Add") {
                this.getSelectedRecord();
            }
        }, errData => { this.isLoading = false; });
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
        this.entity.calcGrossParticipationEntity.effectiveDateFormatted = selectedContractGroup.effectiveDate;
        this.entity.calcGrossParticipationEntity.effectiveDate = this.ConvertToDateFormat(this.entity.calcGrossParticipationEntity.effectiveDateFormatted);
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
        this.entity.calcGrossParticipationEntity = resultEntity.calcGrossParticipationEntity;
        this.entity.calcGrossParticipationEntity.effectiveDate = this.ConvertToDateFormat(resultEntity.calcGrossParticipationEntity.effectiveDateFormatted);
        this.entity.calcGrossParticipationEntity.expirationDate = this.ConvertToDateFormat(resultEntity.calcGrossParticipationEntity.expirationDateFormatted);
        this.entity.calcGrossParticipationEntity.selectedSchedA = this.getItemData(this.autoDataSource.SchedATypeData, this.entity.calcGrossParticipationEntity.reportAsSchdAColumn, null);
        this.getInputfocusElem();
    }

    private onEffectiveDateClear() {
        this.entity.calcGrossParticipationEntity.effectiveDateFormatted = this.entity.calcGrossParticipationEntity.effectiveDate = null;
    }

    private onEffectiveDateChange(value) {
        this.entity.calcGrossParticipationEntity.effectiveDate = value;
        this.entity.calcGrossParticipationEntity.effectiveDateFormatted = value ? this.ConvertToStringDateFormatFullLength(value) : null;
    }

    private onExpirationDateClear() {
        this.entity.calcGrossParticipationEntity.expirationDate = this.entity.calcGrossParticipationEntity.expirationDateFormatted = null;
    }

    private onExpirationDateChange(value) {
        this.entity.calcGrossParticipationEntity.expirationDate = value;
        this.entity.calcGrossParticipationEntity.expirationDateFormatted = value ? this.ConvertToStringDateFormatFullLength(value) : null;
    }

    private onSchedAtypeDataChange(value) {
        this.entity.calcGrossParticipationEntity.selectedSchedA = this.getItemData(this.autoDataSource.SchedATypeData, value, null);
        this.entity.calcGrossParticipationEntity.reportAsSchdAColumn = value;
    }

    private onClickClear() {
        this.entity.calcGrossParticipationEntity.stmtItemDescription = null;
        this.entity.calcGrossParticipationEntity.expirationDate = this.entity.calcGrossParticipationEntity.expirationDateFormatted = null;
        this.entity.calcGrossParticipationEntity.preBreakItemDescription = this.entity.calcGrossParticipationEntity.deemedBaseItemDescription = null;
        this.entity.calcGrossParticipationEntity.deemedPartBaseAmount = this.entity.calcGrossParticipationEntity.grsPartPre = null;
        this.entity.calcGrossParticipationEntity.thirdPartyIndicator = false;
    }

    private onClickSave() {
        if (!this.IsAlphaNumeric(this.entity.calcGrossParticipationEntity.stmtItemCode)) {
            this.showMessage('ItemCode accepts only Alpha Numeric').subscribe(result => {
                this.setFocusAfterValidation("itemCode", "HTML");
            });
            return;
        }
        if (this.entity.calcGrossParticipationEntity.effectiveDateFormatted && !this.isValidDateRange("Effective Date", this.entity.calcGrossParticipationEntity.effectiveDate))
            return;
        if (this.entity.calcGrossParticipationEntity.expirationDateFormatted && !this.isValidDateRange("Expiration Date", this.entity.calcGrossParticipationEntity.expirationDate))
            return;
        if (!this.validateDate(this.entity.calcGrossParticipationEntity.expirationDateFormatted)) {
            if (this.entity.calcGrossParticipationEntity.expirationDateFormatted == Formats.DatePlaceHolder)
                this.entity.calcGrossParticipationEntity.expirationDateFormatted = null;
            else {
                this.showMessage("Invalid Expiration Date ").subscribe(result => {
                    this.setFocusAfterValidation("expirationDate");
                });
                return;
            }
        }
        if (this.entity.calcGrossParticipationEntity.effectiveDate != null && this.entity.calcGrossParticipationEntity.expirationDate != null && this.entity.calcGrossParticipationEntity.expirationDate < this.entity.calcGrossParticipationEntity.effectiveDate) {
            this.showMessage("Expiration Date should be greater than or equal to Effective Date").subscribe(result => {
                this.setFocusAfterValidation("expirationDate");
            });
            return;
        }
        this.isLoading = true;
        this.service.InsertUpdateData(this.entity, this.controllerName).subscribe(result => {
            this.message = result.json();
            if (this.message.status) {
                this.message.itemCode = this.entity.calcGrossParticipationEntity.stmtItemCode;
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

    private ondblClickflyoff(e) {
        switch (this.flyOffMode) {
            case "preBreakItem":
                this.entity.calcGrossParticipationEntity.preBreakItemDescription = e.dataItem.statementItemDesc;
                this.entity.calcGrossParticipationEntity.grsPartPre = e.dataItem.statementItemCode;

                break;
            case "deemedBaseItem":
                this.entity.calcGrossParticipationEntity.deemedBaseItemDescription = e.dataItem.statementItemDesc;
                this.entity.calcGrossParticipationEntity.deemedPartBaseAmount = e.dataItem.statementItemCode;
                break;
            default: break;
        }
        this.getInputfocusElem();
        this.closeSearch();
    }

    public postClearFlyOffSearch(source) {
        switch (source) {
            case "preBreakItem":
                this.entity.calcGrossParticipationEntity.preBreakItemDescription = this.entity.calcGrossParticipationEntity.grsPartPre = null;
                break;
            case "deemedBaseItem":
                this.entity.calcGrossParticipationEntity.deemedBaseItemDescription = this.entity.calcGrossParticipationEntity.deemedPartBaseAmount = null;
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

    private closeChild() {
        this.onclickCancel.emit();
    }

    private onClickDelete() {
        if (this.mode == "Delete") {
            this.showConfirmation('Do you want to delete the selected Calc Gross Participant?').subscribe(result => {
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
    calcGrossParticipationEntity: CalcGrossParticipationEntity = new CalcGrossParticipationEntity();
}

class CalcGrossParticipationEntity {
    stmtItemCode: string;
    stmtItemDescription: string;
    effectiveDateFormatted: string;
    expirationDateFormatted: string;
    deemedBaseItemDescription: string;
    preBreakItemDescription: string;
    thirdPartyIndicator: Boolean;
    excludeFromCalcIndicator: Boolean;
    totalOnlyIndicator: Boolean = true;
    wizardIndicator: Boolean;
    effectiveDate: Date;
    expirationDate: Date;
    selectedSchedA: string;
    reportAsSchdAColumn: number;
    grsPartPre: string;
    deemedPartBaseAmount: string;
}

class AutoDataSource {
    SchedATypeData: Array<ItemData>;
}