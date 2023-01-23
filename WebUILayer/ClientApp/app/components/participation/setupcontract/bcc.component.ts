import { Component, ViewContainerRef, Router, Input, Output, EventEmitter } from '../../angular.component';
import { DialogService } from '../../kendo.component';
import { BaseComponent } from '../../common/base.component';
import { ParisDBService, AuthenticationService } from '../../../../providers/providers.component';
import { GlobalSettings } from '../../../config/global-settings';
import { ToastsManager, ToastOptions } from 'ng2-toastr/ng2-toastr';
import { UserMessages, Formats } from '../../common/constants';

@Component({
    selector: 'bcc',
    templateUrl: './bcc.component.html',
    host: { '(window:resize)': 'onWindowResize($event)' }
})

export class BCCComponent extends BaseComponent {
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
        this.entity.nodeParentId1 = selectedNode.nodeParentId1;
        this.entity.flag = this.mode == "Add" ? this.ActionFlags.Add : this.ActionFlags.Update;
        this.entity.bccEntity.effectiveDate = localStorage.getItem("selectedContractGroup") ? JSON.parse(localStorage.getItem("selectedContractGroup")).effectiveDate : null;
        this.entity.bccEntity.effectiveDateSelected = this.ConvertToDateFormat(this.entity.bccEntity.effectiveDate);
    }

    private onChangeEffectiveDate(value) {
        this.entity.bccEntity.effectiveDateSelected = value ? value : null;
        this.entity.bccEntity.effectiveDate = value ? this.ConvertToStringDateFormat(this.entity.bccEntity.effectiveDateSelected) : null;
    }

    private onClearEffectiveDate() {
        this.entity.bccEntity.effectiveDate = this.entity.bccEntity.effectiveDateSelected = null;
    }

    private onChangeExpirationDate(value) {
        this.entity.bccEntity.expirationDateSelected = value ? value : null;
        this.entity.bccEntity.expirationDate = value ? this.ConvertToStringDateFormat(this.entity.bccEntity.expirationDateSelected) : null;
    }

    private onClearExpirationDate() {
        this.entity.bccEntity.expirationDate = this.entity.bccEntity.expirationDateSelected = null;
    }

    private openFlyoffSearch(mode) {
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
            case "BccName":
                this.entity.bccEntity.stakeHolderRoleId = e.dataItem.stakeHolderRoleId;
                this.entity.bccEntity.stakeholderName = e.dataItem.name;
                this.entity.bccEntity.stakeholderAddressId = e.dataItem.stakeholderAddressId;
                this.entity.bccEntity.address = (e.dataItem.addressLine1 ? e.dataItem.addressLine1 : '') + (e.dataItem.addressLine2 ? (' ' + e.dataItem.addressLine2) : '') + (e.dataItem.addressLine3 ? (' ' + e.dataItem.addressLine3) : '');
                break;
            case "Address":
                this.entity.bccEntity.stakeholderAddressId = e.dataItem.addrId;
                this.entity.bccEntity.address = (e.dataItem.addr1 ? e.dataItem.addr1 : '') + (e.dataItem.addr2 ? (' ' + e.dataItem.addr2) : '') + (e.dataItem.addr3 ? (' ' + e.dataItem.addr3) : '');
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
            case "BccName":
                this.entity.bccEntity.stakeHolderRoleId = null;
                this.entity.bccEntity.stakeholderName = null;
                break;
            case "Address":
                this.entity.bccEntity.stakeholderAddressId = null;;
                this.entity.bccEntity.address = this.entity.address = null;;
                break;
            default: break;
        }
    }

    private onClickSave() {
        if (this.entity.bccEntity.effectiveDateSelected && !this.isValidDateRange("Effective Date", this.entity.bccEntity.effectiveDateSelected))
            return;
        if (this.entity.bccEntity.expirationDateSelected && !this.isValidDateRange("Expiration Date", this.entity.bccEntity.expirationDateSelected))
            return;
        if (!this.validateDate(this.entity.bccEntity.expirationDate)) {
            if (this.entity.bccEntity.expirationDate == Formats.DatePlaceHolder)
                this.entity.bccEntity.expirationDate = null;
            else {
                this.showMessage("Invalid Expiration Date").subscribe(result => {
                    this.setFocusAfterValidation("expirationDate");
                });
                return;
            }
        }
        if (this.entity.bccEntity.effectiveDateSelected && this.entity.bccEntity.expirationDateSelected && this.entity.bccEntity.expirationDateSelected < this.entity.bccEntity.effectiveDateSelected) {
            this.showMessage(UserMessages.ExpirationDateError).subscribe(result => {
                this.setFocusAfterValidation("expirationDate");
            });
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
        },
            function (error) { this.isLoading = false; });
    }

    private onClickDelete() {
        if (this.mode == "Delete")
            this.showConfirmation('Do you Want to delete the selected BCC?').subscribe(result => {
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
        this.service.SearchDataForDetail(this.entity, this.controllerName).subscribe(result => {
            if (result.json().message.status) {
                this.entity.bccEntity = result.json().entity.bccEntity;
                this.entity.bccEntity.address = result.json().entity.bccEntity.addressLine1 + result.json().entity.bccEntity.addressLine2 + result.json().entity.bccEntity.addressLine3;
                this.onChangeEffectiveDate(this.ConvertToDateFormat(result.json().entity.bccEntity.effectiveDate));
                this.onChangeExpirationDate(this.ConvertToDateFormat(result.json().entity.bccEntity.expirationDate));
                this.getInputfocusElem();
            }
            else
                this.showMessage(result.json().message.lastUserMessage, UserMessages.showMessageTitle, result.json().message.userMessages);
            this.isLoading = false;
        },
            function (error) { this.isLoading = false; });
    }
}

class Entity {
    nodeType: string;
    nodeId: any;
    nodeId1: number;
    nodeParentId1: number;
    contractGroupId: string;
    bccEntity: BCCEntity = new BCCEntity();
}

class BCCEntity {
    stakeHolderRoleId: number;
    stakeholderName: string;
    address: string;
    effectiveDate: string = '01/01/1971';
    expirationDate: string;
    stakeholderAddressId: number;
    participantId: number;
    addressLine1: string;
    addressLine2: string;
    addressLine3: string;
    addrId: number;
    effectiveDateSelected: Date;
    expirationDateSelected: Date;
}