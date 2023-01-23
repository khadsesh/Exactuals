import { Component, ViewContainerRef, Input, Output, EventEmitter, Router } from '../../angular.component';
import { BaseComponent, ItemData } from '../../common/base.component';
import { ParisDBService, AuthenticationService, AutocompleteService } from '../../../../providers/providers.component';
import { GlobalSettings } from '../../../config/global-settings';
import { DialogService } from "../../kendo.component";
import { ToastsManager, ToastOptions } from 'ng2-toastr/ng2-toastr';
import { ToasterType, UserMessages, ApiActionName, ApplicationId, Formats } from '../../common/constants';
import { forkJoin } from 'rxjs/observable/forkJoin';

@Component({
    selector: 'contract-product',
    templateUrl: './contractproduct.component.html',
    host: { '(window:resize)': 'onWindowResize($event)' }
})

export class ContractProductComponent extends BaseComponent {
    private mappedProductList: Array<ItemData>;
    private initialMappedProductList: Array<ItemData>;
    private unMappedProductList: Array<ItemData>;
    private autoDataDisplayTitlesLevelList: any = [];

    @Input('mode') mode;    
    @Input('calledFrom') calledFrom;
    @Input('stmtId') stmtId;
    @Input('kpScrollHeight') kpScrollHeight;
    @Output('onSaveSuccess') onSaveSuccess = new EventEmitter<any>();
    @Output('onDeleteSuccess') onDeleteSuccess = new EventEmitter<any>();
    @Output('onclickCancel') onclickCancel = new EventEmitter<any>();

    constructor(public router: Router, public aservice: AuthenticationService, public _message: DialogService, public toastr: ToastsManager, public vcr: ViewContainerRef, public toastrOptions: ToastOptions, public service: ParisDBService, private autoservice: AutocompleteService) {
        super(router, aservice, _message, toastr, vcr, toastrOptions, service);
        this.entity = new Entity();
        this.controllerName = 'SetupContract';
        this.isLoading = true;
    }

    ngOnInit() {
        this.setEntity();
        this.entity.nodeParentId1 = this.calledFrom == 'S' ? this.stmtId : null;
        this.entity.calledFrom = this.calledFrom;
        if (this.mode == "Add") {
            this.autoservice.GetListItemData(null, ApiActionName.GetDisplayTitlesLevelList).subscribe(result => {
                this.autoDataDisplayTitlesLevelList = result.json();
                this.entity.displayTitlesLevelListId = this.getFirstItemValueFromContainer(this.autoDataDisplayTitlesLevelList);
                this.entity.displayTitlesLevelListData = this.getFirstItemDataFromContainer(this.autoDataDisplayTitlesLevelList);
                this.getSelectedRecord();
            });
        } else
            this.getSelectedRecord();
    }

    private setEntity() {
        let selectedContractGroup = localStorage.getItem("selectedContractGroup") ? JSON.parse(localStorage.getItem("selectedContractGroup")) : null;
        let selectedNode = localStorage.getItem("selectedNode") ? JSON.parse(localStorage.getItem("selectedNode")) : null;
        let selectedSetupStmtNode = localStorage.getItem("selectedSetupStmtNode") ? JSON.parse(localStorage.getItem("selectedSetupStmtNode")) : null;
        this.entity.nodeType = this.calledFrom == 'S' ? (this.mode == 'Add' ? 'PC' : 'PD') :selectedNode.nodeType;
        this.entity.nodeId = this.calledFrom == 'S' ? selectedSetupStmtNode.nodeId1 : selectedNode.nodeId1;
        this.entity.contractId = selectedContractGroup.contractId;
        this.entity.groupId = selectedContractGroup.groupId;
        this.entity.parDeptCode = selectedContractGroup.parDeptCode;
        this.entity.flag = this.mode == "Add" ? this.ActionFlags.Add : this.ActionFlags.Update;
        this.entity.statementId = this.stmtId;
    }

    private getSelectedRecord() {
        this.isLoading = true;
        this.service.SearchDataForDetail(this.entity, this.controllerName).subscribe
            (result => {
                if (result.json().message.status) {
                    if (this.mode == "Add") {
                        this.mappedProductList = new Array<ItemData>();
                        this.unMappedProductList = new Array<ItemData>();
                        let mappinglst = result.json().entity.contractProductEntity.assignRemoveDetail;
                        mappinglst.forEach(d => {
                            if (d.status == "A")
                                this.mappedProductList.push({ itemData: d.productTitle, itemValue: d.productId });
                            this.unMappedProductList.push({ itemData: d.productTitle, itemValue: d.productId });
                        });
                        this.initialMappedProductList = this.mappedProductList.slice();
                    }
                    else {
                        this.entity.contractProductEntity = result.json().entity.contractProductEntity;
                        this.entity.contractProductEntity.productId = this.entity.nodeId;
                        this.entity.contractProductEntity.effectiveDate = this.ConvertToDateFormat(result.json().entity.contractProductEntity.effectiveDateFormatted);
                        this.entity.contractProductEntity.effectiveDateFormatted = this.entity.contractProductEntity.effectiveDate ? this.ConvertToStringDateFormatFullLength(this.entity.contractProductEntity.effectiveDate) : null;
                        this.entity.contractProductEntity.expirationDate = this.ConvertToDateFormat(result.json().entity.contractProductEntity.expirationDateFormatted);
                        this.entity.contractProductEntity.expirationDateFormatted = this.entity.contractProductEntity.expirationDate ? this.ConvertToStringDateFormatFullLength(this.entity.contractProductEntity.expirationDate) : null;
                        this.getInputfocusElem();
                    }
                    this.isLoading = false;
                }
            }, errData => { this.isLoading = false; });
    }

    private onEffectiveDateChange(value) {
        this.entity.contractProductEntity.effectiveDate = value;
        this.entity.contractProductEntity.effectiveDateFormatted = value ? this.ConvertToStringDateFormatFullLength(value) : null;
    }

    private onEffectiveDateClear() {
        this.entity.contractProductEntity.effectiveDate = this.entity.contractProductEntity.effectiveDateFormatted = undefined;
    }

    private onExpirationDateChange(value) {
        this.entity.contractProductEntity.expirationDate = value;
        this.entity.contractProductEntity.expirationDateFormatted = value ? this.ConvertToStringDateFormatFullLength(value) : null;
    }

    private onExpirationDateClear() {
        this.entity.contractProductEntity.expirationDate = this.entity.contractProductEntity.expirationDateFormatted = undefined;
    }

    private closeChild() {
        this.onclickCancel.emit();
    }

    private checkFormValid(): boolean {
        return ((this.mode != "Add") && (!this.entity.contractProductEntity.productId || !this.entity.contractProductEntity.allocatedPercent || !this.entity.contractProductEntity.effectiveDate || this.disableSaveButton));
    }

    private onClickSave() {
        if (this.mode != "Add") {
            if (this.entity.contractProductEntity.effectiveDate && !this.isValidDateRange("Effective Date", this.entity.contractProductEntity.effectiveDate))
                return;
            if (this.entity.contractProductEntity.expirationDate && !this.isValidDateRange("Expiration Date", this.entity.contractProductEntity.expirationDate))
                return;
            if (!this.validateDate(this.entity.contractProductEntity.expirationDateFormatted)) {
                if (this.entity.contractProductEntity.expirationDateFormatted == Formats.DatePlaceHolder)
                    this.entity.contractProductEntity.expirationDateFormatted = null;
                else {
                    this.showMessage("Invalid Expiration Date ").subscribe(result => {
                        this.setFocusAfterValidation("expirationDate");
                    });
                    return;
                }
            }
            if (this.entity.contractProductEntity.effectiveDate && this.entity.contractProductEntity.expirationDate && this.entity.contractProductEntity.expirationDate < this.entity.contractProductEntity.effectiveDate) {
                this.showMessage(UserMessages.ExpirationDateError).subscribe(result => {
                    this.setFocusAfterValidation("expirationDate");
                });
                return;
            }
        }
        this.insertUpdate();
    }

    private insertUpdate() {
        this.isLoading = true;
        this.disableSaveButton = true;
        if (this.mode == "Add") {
            var leftItems = this.differenceWith(this.initialMappedProductList, this.mappedProductList, "itemValue");
            var rightItems = this.differenceWith(this.mappedProductList, this.initialMappedProductList, "itemValue");
            this.entity.contractProductEntity.assignRemoveDetail = [];
            leftItems.forEach(d => { this.entity.contractProductEntity.assignRemoveDetail.push({ status: "U", productId: d.itemValue }) });
            rightItems.forEach(d => { this.entity.contractProductEntity.assignRemoveDetail.push({ status: "A", productId: d.itemValue }) });
        }
        this.service.InsertUpdateData(this.entity, this.controllerName).subscribe(result => {
            this.disableSaveButton = false;
            this.message = result.json();
            this.isLoading = false;
            if (this.message.status) {
                this.onSaveSuccess.emit(this.message);
            }
            else
                this.showMessage(this.message.lastUserMessage, UserMessages.showMessageTitle, this.message.userMessages);
        },
            errData => {
                this.disableSaveButton = false;
                this.isLoading = false;
            });
    }

    private onClickDelete() {
        this.showConfirmation('Do you Want to delete the selected Product?').subscribe(result => {
            this.confirmResult = result;
            if (this.confirmResult.value) {
                this.isLoading = true;
                this.service.DeleteByEntity(this.entity, this.controllerName).subscribe(result => {
                    this.message = result.json();
                    this.onDeleteSuccess.emit(this.message);
                    this.isLoading = false;
                },
                    function (error) { this.isLoading = false; });
            }
        });
    }

    private onDataDisplayTitlesLevelListChange(value) {
        this.entity.displayTitlesLevel = value ? value : null;
        this.entity.displayTitlesLevelListData = this.getItemDataFromContainer(this.autoDataDisplayTitlesLevelList, value);
        this.getSelectedRecord();
    }
}

class Entity {
    nodeType: string;
    nodeId: number;
    nodeId1: number;
    nodeParentId1: number;
    calledFrom: string;
    displayTitlesLevel: string;
    displayTitlesLevelListData: string;
    contractProductEntity: ContractProductEntity = new ContractProductEntity();
}

class ContractProductEntity {
    productId: number;
    productTitle: string;
    allocatedPercent: number;
    effectiveDate: Date;
    expirationDate: Date;
    effectiveDateFormatted: string;
    expirationDateFormatted: string;
    addToAllContractStmt: boolean;
    applyToAllIndicator: boolean = true;
    assignRemoveDetail: any = [];
}
