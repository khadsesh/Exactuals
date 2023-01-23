import { Component, ViewContainerRef, NgZone, Router, Input, Output, EventEmitter } from '../../angular.component';
import { DialogService } from '../../kendo.component';
import { BaseComponent, ItemData } from '../../common/base.component';
import { ParisDBService, AuthenticationService, AutocompleteService } from '../../../../providers/providers.component';
import { ToastsManager, ToastOptions } from 'ng2-toastr/ng2-toastr';
import { UserMessages, ApiActionName, Formats } from '../../common/constants';
import { forkJoin } from "rxjs/observable/forkJoin";

@Component({
    selector: 'setupstmtItemHier-bonus',
    templateUrl: './bonus.component.html',
    host: { '(window:resize)': 'onWindowResize($event)' }
})

export class ItmHieBonusComponent extends BaseComponent {
    @Input('mode') mode;
    @Input('itemCode') itemCode;
    @Input('versionId') versionId;
    @Input('kpScrollHeight') kpScrollHeight;
    @Input('header') header;
    @Output('onSaveSuccess') onSaveSuccess = new EventEmitter<any>();
    @Output('onDeleteSuccess') onDeleteSuccess = new EventEmitter<any>();
    @Output('onclickCancel') onclickCancel = new EventEmitter<any>();
    private showDependency: Boolean;
    private autoDataSource: AutoDataSource;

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
        this.entity.itemHierarchyBonusEntity.itemCode = this.itemCode;
        this.entity.itemHierarchyBonusEntity.effectiveDateFormatted = searchModelContract.effectiveDate;
        this.entity.itemHierarchyBonusEntity.effectiveDate = this.ConvertToDateFormat(this.entity.itemHierarchyBonusEntity.effectiveDateFormatted);
    }

    private fillAutocomplete() {
        this.isLoading = true;
        forkJoin([
            this.autoservice.GetListItemData({ ItemData: 'BONUS_TYPE', ItemValue: 1 }, ApiActionName.GetMarketSystemCodeDescriptionList),
            this.autoservice.GetListItemData({ ItemData: 'PAYMENT_ACTION', ItemValue: 1 }, ApiActionName.GetMarketSystemCodeDescriptionList),
            this.service.GetData({ contractId: this.entity.statementId, cGFlag: 'S' }, "SharedServices", "GetCotractGroupHeader"),
        ]).subscribe(results => {
            this.autoDataSource.bonusTypeList = results[0].json();
            this.autoDataSource.paymentTypeList = results[1].json();
            this.autoDataSource.participantTypeData = [{ itemValue: results[2].json().entity.parStakeRoleId, itemData: results[2].json().entity.participantName }];
            this.entity.itemHierarchyBonusEntity.sName = this.getFirstItemDataFromContainer(this.autoDataSource.participantTypeData);
            this.entity.itemHierarchyBonusEntity.participantStkRoleId = this.getFirstItemValueFromContainer(this.autoDataSource.participantTypeData);;
            if (this.mode != "Add") {
                this.service.SearchDataForDetail(this.entity, this.controllerName).subscribe
                    (result => {
                        if (result.json().message.status) {
                            this.setLocalvariables(result.json().entity);
                        }
                    });
            }
            else
                this.isLoading = false;
        }, errData => { this.isLoading = false });
    }

    private setLocalvariables(resultEntity) {
        this.entity.itemHierarchyBonusEntity = resultEntity.itemHierarchyBonusEntity;
        this.entity.versionId = this.versionId;
        this.entity.itemCode = this.itemCode;
        this.entity.itemHierarchyBonusEntity.effectiveDate = this.ConvertToDateFormat(resultEntity.itemHierarchyBonusEntity.effectiveDateFormatted);
        this.entity.itemHierarchyBonusEntity.expirationDate = this.ConvertToDateFormat(resultEntity.itemHierarchyBonusEntity.expirationDateFormatted);
        this.entity.itemHierarchyBonusEntity.checkDate = this.ConvertToDateFormat(resultEntity.itemHierarchyBonusEntity.checkDateFormatted);
        this.entity.itemHierarchyBonusEntity.bonusDesc = this.getItemDataFromContainer(this.autoDataSource.bonusTypeList, resultEntity.itemHierarchyBonusEntity.advanceTypeCode);
        this.entity.itemHierarchyBonusEntity.paymentDesc = this.getItemDataFromContainer(this.autoDataSource.paymentTypeList, resultEntity.itemHierarchyBonusEntity.paymentActionCode);
        this.getInputfocusElem();
        this.isLoading = false;
    }

    private onbonusTypeChange(value) {
        this.entity.itemHierarchyBonusEntity.advanceTypeCode = value ? value : null;
        this.entity.itemHierarchyBonusEntity.bonusDesc = this.getItemDataFromContainer(this.autoDataSource.bonusTypeList, value);
        if (this.entity.itemHierarchyBonusEntity.bonusDesc) {
            switch (this.entity.itemHierarchyBonusEntity.bonusDesc.toUpperCase()) {
                case "CONTRACTUAL":
                    this.onpaymentChange(null);
                    break;
                case "NON-CONTRACTUAL":
                    this.onpaymentChange(this.autoDataSource.paymentTypeList[0].itemValue);
                    if (!this.entity.itemHierarchyBonusEntity.checkDateFormatted) {
                        this.entity.itemHierarchyBonusEntity.checkDateFormatted = JSON.parse(localStorage.getItem("selectedContractGroup")).effectiveDate;
                    }
                    this.entity.itemHierarchyBonusEntity.checkDate = this.ConvertToDateFormat(this.entity.itemHierarchyBonusEntity.checkDateFormatted);
                    break;
                default: break;
            }
        }
    }

    private onpaymentChange(value) {
        this.entity.itemHierarchyBonusEntity.paymentActionCode = value ? value : null;
        this.entity.itemHierarchyBonusEntity.paymentDesc = this.getItemDataFromContainer(this.autoDataSource.paymentTypeList, value);
    }

    private onParticipantTypeDataChange(value) {
        this.entity.itemHierarchyBonusEntity.sName = this.getItemData(this.autoDataSource.participantTypeData, value, null);
        this.entity.itemHierarchyBonusEntity.participantStkRoleId = value;
    }

    private onChangeEffectiveDate(value) {
        this.entity.itemHierarchyBonusEntity.effectiveDate = value;
        this.entity.itemHierarchyBonusEntity.effectiveDateFormatted = value ? this.ConvertToStringDateFormatFullLength(value) : null;
    }

    private onClearEffectiveDate() {
        this.entity.itemHierarchyBonusEntity.effectiveDate = this.entity.itemHierarchyBonusEntity.effectiveDateFormatted = undefined;
    }

    private onChangeExpirationDate(value) {
        this.entity.itemHierarchyBonusEntity.expirationDate = value;
        this.entity.itemHierarchyBonusEntity.expirationDateFormatted = value ? this.ConvertToStringDateFormatFullLength(value) : null;
    }

    private onClearExpirationDate() {
        this.entity.itemHierarchyBonusEntity.expirationDate = this.entity.itemHierarchyBonusEntity.expirationDateFormatted = undefined;
    }

    private onChangeCheckDate(value) {
        this.entity.itemHierarchyBonusEntity.checkDate = value;
        this.entity.itemHierarchyBonusEntity.checkDateFormatted = value ? this.ConvertToStringDateFormatFullLength(value) : null;
    }

    private onClearCheckDate() {
        this.entity.itemHierarchyBonusEntity.checkDate = this.entity.itemHierarchyBonusEntity.checkDateFormatted = undefined;
    }

    private onClickSave() {
        if (!this.IsAlphaNumeric(this.entity.itemHierarchyBonusEntity.statementItemCode)) {
            this.showMessage('ItemCode accepts only Alpha Numeric').subscribe(result => {
                this.setFocusAfterValidation("bonusItemCode", "HTML");
            });
            return;
        }
        if (this.entity.itemHierarchyBonusEntity.effectiveDate && !this.isValidDateRange("Effective Date", this.entity.itemHierarchyBonusEntity.effectiveDate))
            return;
        if (this.entity.itemHierarchyBonusEntity.expirationDate && !this.isValidDateRange("Expiration Date", this.entity.itemHierarchyBonusEntity.expirationDate))
            return;
        if (!this.validateDate(this.entity.itemHierarchyBonusEntity.expirationDateFormatted)) {
            if (this.entity.itemHierarchyBonusEntity.expirationDateFormatted == Formats.DatePlaceHolder)
                this.entity.itemHierarchyBonusEntity.expirationDateFormatted = null;
            else {
                this.showMessage("Invalid Expiration Date ").subscribe(result => {
                    this.setFocusAfterValidation("expirationDate");
                });
                return;
            }
        }
        if (this.entity.itemHierarchyBonusEntity.effectiveDate && this.entity.itemHierarchyBonusEntity.expirationDate && this.entity.itemHierarchyBonusEntity.expirationDate < this.entity.itemHierarchyBonusEntity.effectiveDate) {
            this.showMessage(UserMessages.ExpirationDateError).subscribe(result => {
                this.setFocusAfterValidation("expirationDate");
            });
            return;
        }
        if (!this.checkFormValid())
            return;
        this.isLoading = true;
        this.service.InsertUpdateData(this.entity, this.controllerName).subscribe(result => {
            this.message = result.json();
            if (this.message.status) {
                this.message.itemCode = this.entity.itemHierarchyBonusEntity.statementItemCode;
                this.onSaveSuccess.emit(this.message);
            }
            else {
                this.showMessage(this.message.lastUserMessage, UserMessages.showMessageTitle, this.message.userMessages);
                this.disableSaveButton = false;
            }
            this.isLoading = false;
        }, function (error) { this.isLoading = false; });
    }

    private onClickDelete() {
        if (this.mode == "Delete") {
            this.showConfirmation('Do you want to delete the selected Bonus?').subscribe(result => {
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

    public checkFormValid() {
        if (this.entity.itemHierarchyBonusEntity.advanceAmount > 0) {
            if (!this.numberRangeValidation(this.entity.itemHierarchyBonusEntity.advanceAmount, 0.01, 999999999999.99, "Amount"))
                return false;
        }
        if (this.entity.itemHierarchyBonusEntity.paymentDesc == "PAID" && (!this.entity.itemHierarchyBonusEntity.checkDateFormatted)) {
            this.showMessage("Please enter check date when Payment is paid").subscribe(result => {
                this.setFocusAfterValidation("checkDate");
            });
            return false;
        }
        if ((!this.entity.itemHierarchyBonusEntity.paymentDesc) && (this.entity.itemHierarchyBonusEntity.checkDateFormatted)) {
            this.showMessage("Please select Payment Type when check date is entered").subscribe(result => {
                this.setFocusAfterValidation("paymentType");
            });
            return false;
        }
        return true;
    }
}

class Entity {
    nodeType: string;
    nodeId: any;
    nodeId1: number;
    nodeParentId1: number;
    contractGroupId: string;
    contractId: number;
    itemHierarchyBonusEntity: ItemHierarchyBonusEntity = new ItemHierarchyBonusEntity();
}

class ItemHierarchyBonusEntity {
    effectiveDateFormatted: string;
    expirationDateFormatted: string;
    checkDateFormatted: string;
    effectiveDate: Date;
    expirationDate: Date;
    checkDate: Date;
    bonusDesc: string;
    paymentDesc: string;
    advanceTypeCode: number;
    paymentActionCode: number;
    daystoPayNumber: number;
    sName: string;
    advanceAmount: number;
    adminFeeIndicator: boolean = true;
    expression: string;
}

class AutoDataSource {
    bonusTypeList: Array<ItemData>;
    paymentTypeList: Array<ItemData>;
    participantTypeData: Array<ItemData>;
}