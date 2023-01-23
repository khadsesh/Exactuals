import { Component, ViewContainerRef, Router, Input, Output, EventEmitter } from '../../angular.component';
import { DialogService } from '../../kendo.component';
import { BaseComponent } from '../../common/base.component';
import { ParisDBService, AuthenticationService } from '../../../../providers/providers.component';
import { GlobalSettings } from '../../../config/global-settings';
import { ToastsManager, ToastOptions } from 'ng2-toastr/ng2-toastr';
import { UserMessages, Formats } from '../../common/constants';

@Component({
    selector: 'ccs',
    templateUrl: './ccs.component.html',
    host: { '(window:resize)': 'onWindowResize($event)' }
})

export class CCsComponent extends BaseComponent {
    private flyOffMode: string = '';
    private tempStakeholderData: any;
    @Input('mode') mode;
    @Input('kpScrollHeight') kpScrollHeight;
    @Output('onSaveSuccess') onSaveSuccess = new EventEmitter<any>();
    @Output('onDeleteSuccess') onDeleteSuccess = new EventEmitter<any>();
    @Output("onclickCancel") onclickCancel = new EventEmitter<any>();

    constructor(public _router: Router, public aservice: AuthenticationService, public _message: DialogService, public toastr: ToastsManager, public vcr: ViewContainerRef, public toastrOptions: ToastOptions, private globalSettings: GlobalSettings, public service: ParisDBService) {
        super(_router, aservice, _message, toastr, vcr, toastrOptions, service);
        this.entity = new Entity();
        this.controllerName = "SetupContract";
    }

    ngOnInit() {
        this.setEntity();
        if (this.mode != "Add") {
            this.getSelectedRecord();
        }
    }

    private setEntity() {
        let selectedNode = localStorage.getItem("selectedNode") ? JSON.parse(localStorage.getItem("selectedNode")) : null;
        this.entity.nodeType = selectedNode.nodeType;
        this.entity.nodeId = selectedNode.nodeId;
        this.entity.nodeId1 = selectedNode.nodeId1;
        this.entity.cCsEntity.payeeId = this.entity.nodeParentId1 = selectedNode.nodeParentId1;
        this.entity.flag = this.mode == "Add" ? this.ActionFlags.Add : this.ActionFlags.Update;
        this.entity.cCsEntity.effectiveDate = localStorage.getItem("selectedContractGroup") ? JSON.parse(localStorage.getItem("selectedContractGroup")).effectiveDate : null;
        this.entity.cCsEntity.effectiveDateSelected = this.ConvertToDateFormat(this.entity.cCsEntity.effectiveDate);
    }

    private onChangeEffectiveDate(value) {
        this.entity.cCsEntity.effectiveDateSelected = value;
        this.entity.cCsEntity.effectiveDate = value ? this.ConvertToStringDateFormat(this.entity.cCsEntity.effectiveDateSelected) : null;
    }

    private onClearEffectiveDate() {
        this.entity.cCsEntity.effectiveDate = this.entity.cCsEntity.effectiveDateSelected = null;
    }

    private onChangeExpirationDate(value) {
        this.entity.cCsEntity.expirationDateSelected = value;
        this.entity.cCsEntity.expirationDate = value ? this.ConvertToStringDateFormat(this.entity.cCsEntity.expirationDateSelected) : null;
    }

    private onClearExpirationDate() {
        this.entity.cCsEntity.expirationDate = this.entity.cCsEntity.expirationDateSelected = null;
    }

    private openFlyoffSearch(mode) {
        if ((mode == 'address' && !this.entity.cCsEntity.ccName) || (mode == 'caddrline' && !this.entity.cCsEntity.contactName)) {
            if (mode == 'address')
                this.showMessage("Please select a Stakeholder first").subscribe(result => {
                    this.setFocusAfterValidation("ccName", "HTML");
                });
            else if (mode == 'caddrline')
                this.showMessage("Please select a Stakeholder first").subscribe(result => {
                    this.setFocusAfterValidation("contactName", "HTML");
                });
            return;
        }
        this.flyOffMode = mode;
    }

    private closeSearch() {
        this.flyOffMode = "";
        this.tempStakeholderData = null;
    }

    private onClickflyoff(e) {
        this.tempStakeholderData = e;
    }

    private ondblClickflyoff(e) {
        switch (this.flyOffMode) {
            case "ccName":
                this.entity.cCsEntity.ccStakeholderId = e.dataItem.stakeHolderRoleId;
                this.entity.cCsEntity.ccName = e.dataItem.name;
                this.entity.cCsEntity.addrId = e.dataItem.stakeholderAddressId;
                this.entity.cCsEntity.address = (e.dataItem.addressLine1 ? e.dataItem.addressLine1 : '') + (e.dataItem.addressLine2 ? e.dataItem.addressLine2 : '') + (e.dataItem.addressLine3 ? e.dataItem.addressLine3 : '');
                break;
            case "address":
                this.entity.cCsEntity.addrId = e.dataItem.addrId;
                this.entity.cCsEntity.address = (e.dataItem.addr1 ? e.dataItem.addr1 : '') + (e.dataItem.addr2 ? (' ' + e.dataItem.addr2) : '') + (e.dataItem.addr3 ? (' ' + e.dataItem.addr3) : '');
                break;
            case "contactName":
                this.entity.cCsEntity.contactName = e.dataItem.name;
                this.entity.cCsEntity.cCcontactstkroleId = e.dataItem.stakeHolderRoleId;
                this.entity.cCsEntity.ccContactMailAddrId = e.dataItem.stakeholderAddressId;
                this.entity.cCsEntity.caddrLine = (e.dataItem.addressLine1 ? e.dataItem.addressLine1 : '') + (e.dataItem.addressLine2 ? (' ' + e.dataItem.addressLine2) : '') + (e.dataItem.addressLine3 ? (' ' + e.dataItem.addressLine3) : '');
                break;
            case "caddrline":
                this.entity.cCsEntity.ccContactMailAddrId = e.dataItem.addrId;
                this.entity.cCsEntity.caddrLine = (e.dataItem.addr1 ? e.dataItem.addr1 : '') + (e.dataItem.addr2 ? (' ' + e.dataItem.addr2) : '') + (e.dataItem.addr3 ? (' ' + e.dataItem.addr3) : '');
                break;
            default: break;
        }
        this.getInputfocusElem();
        this.closeSearch();
    }

    private onFlyOffOk() {
        if (!this.tempStakeholderData) {
            this.showMessage(UserMessages.okselectRecord);
            return;
        }
        this.ondblClickflyoff(this.tempStakeholderData);
    }

    public postClearFlyOffSearch(source) {
        switch (source) {
            case "ccName":
                this.entity.cCsEntity.ccName = null;
                this.entity.cCsEntity.ccStakeholderId = null;
                break;
            case "address":
                this.entity.cCsEntity.addrId = null;;
                this.entity.cCsEntity.address = null;;
                break;
            case "contactName":
                this.entity.cCsEntity.contactName = null;
                this.entity.cCsEntity.cCcontactstkroleId = null;
                break;
            case "caddrline":
                this.entity.cCsEntity.caddrline = null;
                this.entity.cCsEntity.ccContactMailAddrId = null;
                break;
            default: break;
        }
    }

    private onClickSave() {
        if (this.entity.cCsEntity.effectiveDateSelected && !this.isValidDateRange("Effective Date", this.entity.cCsEntity.effectiveDateSelected))
            return;
        if (this.entity.cCsEntity.expirationDateSelected && !this.isValidDateRange("Expiration Date", this.entity.cCsEntity.expirationDateSelected))
            return;
        if (!this.validateDate(this.entity.cCsEntity.expirationDate)) {
            if (this.entity.cCsEntity.expirationDate == Formats.DatePlaceHolder)
                this.entity.cCsEntity.expirationDate = null;
            else {
                this.showMessage("Invalid Expiration Date").subscribe(result => {
                    this.setFocusAfterValidation("expirationDate");
                });;
                return;
            }
        }
        if (this.entity.cCsEntity.effectiveDateSelected && this.entity.cCsEntity.expirationDateSelected && this.entity.cCsEntity.expirationDateSelected < this.entity.cCsEntity.effectiveDateSelected) {
            this.showMessage(UserMessages.ExpirationDateError).subscribe(result => {
                this.setFocusAfterValidation("expirationDate");
            });;
            return;
        }
        this.isLoading = true;
        this.service.InsertUpdateData(this.entity, this.controllerName).subscribe(result => {
            this.message = result.json();
            if (this.message.status) {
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
        if (this.mode == "Delete")
            this.showConfirmation('Do you Want to delete the selected CC?').subscribe(result => {
                this.confirmResult = result;
                if (this.confirmResult.value) {
                    this.isLoading = true;
                    this.service.DeleteByEntity(this.entity, this.controllerName).subscribe(result => {
                        this.message = result.json();
                        this.onDeleteSuccess.emit(this.message);
                        this.isLoading = false;
                    }, function (error) { this.isLoading = false; });
                }
            });
        else
            this.closeChild();
        this.isLoading = false;
    }

    closeChild() {
        this.onclickCancel.emit();
    }

    private getSelectedRecord(): void {
        this.isLoading = true;
        this.service.SearchDataForDetail({ nodeId1: this.entity.nodeId1, nodeType: this.entity.nodeType }, this.controllerName).subscribe(result => {
            if (result.json().message.status) {
                this.entity.cCsEntity = result.json().entity.cCsEntity;
                this.entity.cCsEntity.caddrLine = this.entity.cCsEntity.caddrLine1 + this.entity.cCsEntity.caddrLine2 + this.entity.cCsEntity.caddrLine3;
                this.entity.cCsEntity.caddrLine = this.entity.cCsEntity.caddrLine == 0 ? null : this.entity.cCsEntity.caddrLine;
                this.entity.cCsEntity.address = this.entity.cCsEntity.addrLine1 + this.entity.cCsEntity.addrLine2 + this.entity.cCsEntity.addrLine3;
                this.entity.cCsEntity.effectiveDateSelected = this.ConvertToDateFormat(this.entity.cCsEntity.effectiveDate);
                this.entity.cCsEntity.expirationDateSelected = this.ConvertToDateFormat(this.entity.cCsEntity.expirationDate);
                this.getInputfocusElem();
            }
            else
                this.showMessage(result.json().message.lastUserMessage, UserMessages.showMessageTitle, result.json().message.userMessages);

            this.isLoading = false;
        }, function (error) { this.isLoading = false; });
    }
}

class Entity {
    nodeType: string;
    nodeId: any;
    nodeId1: number;
    nodeParentId1: number;
    contractGroupId: string;
    cCsEntity: CCsEntity = new CCsEntity();
}

class CCsEntity {
    ccName: string;
    address: string;
    addrId: number;
    effectiveDate: string;
    effectiveDateSelected: Date
    expirationDate: string;
    expirationDateSelected: Date;
    contactName: string;
    cCcontactstkroleId: string;
    caddrLine: string;
    stakeholderId: number;
    ccStakeholderId: number;
    stakeHolderName: string;
    payeeId: number;
    ccContactMailAddrId: number;
}