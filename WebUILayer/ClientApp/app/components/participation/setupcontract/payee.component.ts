import { Component, ViewContainerRef, NgZone, AfterViewInit, Input, Output, EventEmitter, Router } from '../../angular.component';
import { BaseComponent, ItemData } from '../../common/base.component';
import { ParisDBService, AuthenticationService, AutocompleteService } from '../../../../providers/providers.component';
import { GlobalSettings } from '../../../config/global-settings';
import { DialogService } from "../../kendo.component";
import { ToastsManager, ToastOptions } from 'ng2-toastr/ng2-toastr';
import { ToasterType, UserMessages, ApiActionName, ApplicationId, Formats, DefaultSelections } from '../../common/constants';
import { forkJoin } from 'rxjs/observable/forkJoin';

@Component({
    selector: 'payee',
    templateUrl: './payee.component.html',
    host: { '(window:resize)': 'onWindowResize($event)' }
})

export class PayeeComponent extends BaseComponent {

    private tempFlyoffRow: any;
    private flyOffMode: string = '';
    private autoDataSource: AutoDataSource;

    @Input('mode') mode;
    @Input('kpScrollHeight') kpScrollHeight;
    @Output('onSaveSuccess') onSaveSuccess = new EventEmitter<any>();
    @Output('onDeleteSuccess') onDeleteSuccess = new EventEmitter<any>();
    @Output('onclickCancel') onclickCancel = new EventEmitter<any>();

    constructor(public router: Router, public aservice: AuthenticationService, public _message: DialogService, public toastr: ToastsManager, public vcr: ViewContainerRef, public toastrOptions: ToastOptions, public service: ParisDBService, public zone: NgZone, private autoservice: AutocompleteService) {
        super(router, aservice, _message, toastr, vcr, toastrOptions, service);
        this.entity = new Entity();
        this.autoDataSource = new AutoDataSource();
        this.controllerName = 'SetupContract';
    }

    ngOnInit() {
        this.setEntity();
        this.fillAutocomplete();
    }

    private setEntity() {
        let selectedContractGroup = localStorage.getItem("selectedContractGroup") ? JSON.parse(localStorage.getItem("selectedContractGroup")) : null;
        let selectedNode = localStorage.getItem("selectedNode") ? JSON.parse(localStorage.getItem("selectedNode")) : null;
        this.entity.nodeType = selectedNode.nodeType;
        this.entity.nodeId = selectedNode.nodeId;
        this.entity.nodeId1 = this.entity.payeeEntity.payeeIdParent = selectedNode.nodeId1;
        this.entity.nodeParentId1 = selectedNode.nodeParentId1;
        this.entity.contractId = selectedContractGroup.contractId;
        this.entity.groupId = selectedContractGroup.groupId;
        this.entity.flag = this.mode == "Add" ? this.ActionFlags.Add : this.ActionFlags.Update;
        this.entity.payeeEntity.effectiveDateFormatted = localStorage.getItem("selectedContractGroup") ? JSON.parse(localStorage.getItem("selectedContractGroup")).effectiveDate : null;
    }

    private fillAutocomplete() {
        this.autoDataSource = new AutoDataSource();
        this.isLoading = true;
        forkJoin([
            this.autoservice.GetListItemData({ ItemData: 'CRCY', ItemValue: 1 }, ApiActionName.GetMarketSystemCodeDescriptionList),
            this.autoservice.GetListItemData({ ItemData: 'PART_PYMT_DELIVERY', ItemValue: 1 }, ApiActionName.GetPaymentDelivery),
            this.autoservice.GetListItemData({ ItemData: 'PYMT_METHOD_CD', ItemValue: 1 }, ApiActionName.GetMarketSystemCodeDescriptionList),
            this.autoservice.GetListItemData({ ItemData: '1' }, ApiActionName.GetWorkStateList),
            this.autoservice.GetListItemData({ ItemData: 'CL_TEMPLATE', ItemValue: 1 }, ApiActionName.GetMarketSystemCodeDescriptionList),
            this.autoservice.GetListItemData({ ItemData: 'CL_EBSC_SIG', ItemValue: 1 }, ApiActionName.GetMarketSystemCodeDescriptionList),
            this.autoservice.GetListItemData({ ItemData: 'CL_ON_BEHALF', ItemValue: 1 }, ApiActionName.GetMarketSystemCodeDescriptionList),
            this.autoservice.GetListItemData({ ItemData: 'CL_TAX_FORM', ItemValue: 1 }, ApiActionName.GetMarketSystemCodeDescriptionList),
            this.autoservice.GetListItemData({ ItemData: 'STMT_DELIVERY_TYPE', ItemValue: 1 }, ApiActionName.GetSystemCodeListCommonCode),
            this.autoservice.GetListItemData({ ItemData: 'PYMT_DUEDATE_METHOD', ItemValue: 1 }, ApiActionName.GetMarketSystemCodeDescriptionList)
        ]
        ).subscribe(results => {
            this.autoDataSource.payoutCurrency = results[0].json();
            this.autoDataSource.paymentDelivery = results[1].json();
            this.autoDataSource.paymentMethod = results[2].json();
            this.autoDataSource.workState = results[3].json();
            this.autoDataSource.coverLetter = results[4].json();
            this.autoDataSource.ebcsSignature = results[5].json();
            this.autoDataSource.onBehalfOf = results[6].json();
            this.autoDataSource.taxFormType = results[7].json();
            this.autoDataSource.stmtDeliveryMethod = results[8].json();
            this.autoDataSource.paymentDueDate = results[9].json();
            if (this.mode != "Add") {
                this.service.SearchDataForDetail(this.entity, this.controllerName).subscribe
                    (result => {
                        if (result.json().message.status) {
                            this.setLocalvariables(result.json().entity)
                        }
                    })
            }
            else {
                this.entity.payeeEntity.statementDeliveryMethodCode = this.getItemValueFromContainer(this.autoDataSource.stmtDeliveryMethod, this.entity.payeeEntity.stmtDeliveryMethodData);
                this.entity.payeeEntity.paymentDeliveryMethodCode = this.getItemValueFromContainer(this.autoDataSource.stmtDeliveryMethod, this.entity.payeeEntity.pymtStmtDeliveryMethodData);
                this.entity.payeeEntity.effectiveDate = this.ConvertToDateFormat(this.mode == 'Add' ? DefaultSelections.EffectiveDate : this.entity.payeeEntity.effectiveDateFormatted);
                this.entity.payeeEntity.curruncyCode = DefaultSelections.Currency;
                this.entity.payeeEntity.payTaxCode = this.getItemValueFromContainer(this.autoDataSource.workState, this.entity.payeeEntity.workStateData);
                this.entity.payeeEntity.clTemplateCode = this.getItemValueFromContainer(this.autoDataSource.coverLetter, this.entity.payeeEntity.coverLetterData);
                this.entity.payeeEntity.paymentMethodCode = this.getItemValueFromContainer(this.autoDataSource.paymentMethod, this.entity.payeeEntity.paymentMethodData);
                this.onEBCSSignatureChange(this.getItemValue(this.autoDataSource.ebcsSignature, "None"));
                this.onOnBehalfOfChange(this.getItemValue(this.autoDataSource.onBehalfOf, "None"));
                this.onTaxFormTypeChange(this.getItemValue(this.autoDataSource.taxFormType, "None"));
                this.getInputfocusElem();
            }
            this.isLoading = false;
        }, errData => { this.isLoading = false });
    }

    private setLocalvariables(resultEntity) {
        this.entity.payeeEntity = resultEntity.payeeEntity;
        this.entity.payeeEntity.payeeId = this.entity.nodeId1;
        this.entity.payeeEntity.payeeIdParent = this.entity.nodeId1;
        this.entity.payeeEntity.payeeStakeholderRoleIdold = resultEntity.payeeEntity.payeeStakeholderRoleId;
        this.entity.payeeEntity.effectiveDate = this.ConvertToDateFormat(resultEntity.payeeEntity.effectiveDateFormatted);
        this.entity.payeeEntity.expirationDate = this.ConvertToDateFormat(resultEntity.payeeEntity.expirationDateFormatted);
        this.entity.payeeEntity.paymentDeliveryData = this.getItemDataFromContainer(this.autoDataSource.paymentDelivery, resultEntity.payeeEntity.paymentDeliveryCode);
        this.entity.payeeEntity.paymentMethodData = this.getItemDataFromContainer(this.autoDataSource.paymentMethod, resultEntity.payeeEntity.paymentMethodCode);
        this.entity.payeeEntity.workStateData = this.getItemDataFromContainer(this.autoDataSource.workState, resultEntity.payeeEntity.payTaxCode);
        this.entity.payeeEntity.coverLetterData = this.getItemDataFromContainer(this.autoDataSource.coverLetter, resultEntity.payeeEntity.clTemplateCode);
        this.entity.payeeEntity.ebcsSignatureData = this.getItemDataFromContainer(this.autoDataSource.ebcsSignature, resultEntity.payeeEntity.clebscSigCode);
        this.entity.payeeEntity.onBehalfOfData = this.getItemDataFromContainer(this.autoDataSource.onBehalfOf, resultEntity.payeeEntity.clOnBehalfCode);
        this.entity.payeeEntity.taxFormTypeData = this.getItemDataFromContainer(this.autoDataSource.taxFormType, resultEntity.payeeEntity.taxFormCode);
        this.entity.payeeEntity.stmtDeliveryMethodData = this.getItemDataFromContainer(this.autoDataSource.stmtDeliveryMethod, resultEntity.payeeEntity.statementDeliveryMethodCode);
        this.entity.payeeEntity.pymtStmtDeliveryMethodData = this.getItemDataFromContainer(this.autoDataSource.stmtDeliveryMethod, resultEntity.payeeEntity.paymentDeliveryMethodCode);
        this.entity.payeeEntity.stmtCOAddressData = (resultEntity.payeeEntity.statementCOAddressLine1 != null ? resultEntity.payeeEntity.statementCOAddressLine1 + ' ' : '') + (resultEntity.payeeEntity.statementCOAddressLine2 != null ? resultEntity.payeeEntity.statementCOAddressLine2 + ' ' : '') + (resultEntity.payeeEntity.statementCOAddressLine3 != null ? resultEntity.payeeEntity.statementCOAddressLine3 : '');
        this.entity.payeeEntity.pymtCOAddressData = (resultEntity.payeeEntity.paymentCOAddressLine1 != null ? resultEntity.payeeEntity.paymentCOAddressLine1 + ' ' : '') + (resultEntity.payeeEntity.paymentCOAddressLine2 != null ? resultEntity.payeeEntity.paymentCOAddressLine2 + ' ' : '') + (resultEntity.payeeEntity.paymentCOAddressLine3 != null ? resultEntity.payeeEntity.paymentCOAddressLine3 : '');
        this.entity.payeeEntity.stmtContactEmailData = this.getItemDataFromContainer(this.autoDataSource.stmtContactEmail, resultEntity.payeeEntity.statementContactEmailId);
        this.entity.payeeEntity.pymtContactEmailData = this.getItemDataFromContainer(this.autoDataSource.pymtContactEmail, resultEntity.payeeEntity.paymentContactEmailId);
        this.entity.payeeEntity.payoutCurrencyData = this.getItemDataFromContainer(this.autoDataSource.payoutCurrency, this.entity.payeeEntity.curruncyCode);
        if (this.entity.payeeEntity.stakeholderId2) {
            this.entity.setStmtContactFlag = true;
            this.getEmailList("StmtContact");
        }
        if (this.entity.payeeEntity.stakeholderId3) {
            this.entity.setPymtContactFlag = true;
            this.getEmailList("PymtContact");
        }
        this.getInputfocusElem();
        this.isLoading = false;
    }

    private onPayoutCurrencyChange(value) {
        this.entity.payeeEntity.curruncyCode = value ? value : null;
    }

    private onPaymentDeliveryChange(value) {
        this.entity.payeeEntity.paymentDeliveryCode = value ? value : null;
        this.entity.payeeEntity.paymentDeliveryData = this.getItemDataFromContainer(this.autoDataSource.paymentDelivery, value);
    }

    private onPaymentMethodChange(value) {
        this.entity.payeeEntity.paymentMethodCode = value ? value : null;
        this.entity.payeeEntity.paymentMethodData = this.getItemDataFromContainer(this.autoDataSource.paymentMethod, value);
    }

    private onWorkStateChange(value) {
        this.entity.payeeEntity.payTaxCode = value ? value : null;
        this.entity.payeeEntity.workStateData = this.getItemDataFromContainer(this.autoDataSource.workState, value);
    }

    private onCoverLetterChange(value) {
        this.entity.payeeEntity.clTemplateCode = value ? value : null;
        this.entity.payeeEntity.coverLetterData = this.getItemDataFromContainer(this.autoDataSource.coverLetter, value);
    }

    private onEBCSSignatureChange(value) {
        this.entity.payeeEntity.clebscSigCode = value ? value : null;
        this.entity.payeeEntity.ebcsSignatureData = this.getItemDataFromContainer(this.autoDataSource.ebcsSignature, value);
    }

    private onOnBehalfOfChange(value) {
        this.entity.payeeEntity.clOnBehalfCode = value ? value : null;
        this.entity.payeeEntity.onBehalfOfData = this.getItemDataFromContainer(this.autoDataSource.onBehalfOf, value);
    }

    private onTaxFormTypeChange(value) {
        this.entity.payeeEntity.taxFormCode = value ? value : null;
        this.entity.payeeEntity.taxFormTypeData = this.getItemDataFromContainer(this.autoDataSource.taxFormType, value);
    }

    private onStmtDeliveryMethodChange(value) {
        this.entity.payeeEntity.statementDeliveryMethodCode = value ? value : null;
        this.entity.payeeEntity.stmtDeliveryMethodData = this.getItemDataFromContainer(this.autoDataSource.stmtDeliveryMethod, value);
    }

    private onPaymentStmtDeliveryMethodChange(value) {
        this.entity.payeeEntity.paymentDeliveryMethodCode = value ? value : null;
        this.entity.payeeEntity.pymtStmtDeliveryMethodData = this.getItemDataFromContainer(this.autoDataSource.stmtDeliveryMethod, value);
    }

    private onPaymentDueDateChange(value) {
        this.entity.payeeEntity.paymentDueDateId = value ? value : null;
        this.entity.payeeEntity.paymentDueDateData = this.getItemDataFromContainer(this.autoDataSource.paymentDueDate, value);
    }

    private onStmtContactEmailChange(value) {
        this.entity.payeeEntity.statementContactEmailId = value ? value : null;
        this.entity.payeeEntity.stmtContactEmailData = this.getItemDataFromContainer(this.autoDataSource.stmtContactEmail, value);
    }

    private onPymtContactEmailChange(value) {
        this.entity.payeeEntity.paymentContactEmailId = value ? value : null;
        this.entity.payeeEntity.pymtContactEmailData = this.getItemDataFromContainer(this.autoDataSource.pymtContactEmail, value);
    }

    private openFlyoffSearch(mode) {
        if ((mode == 'StmtCOAddress' && !this.entity.payeeEntity.statementStakeholdername) || (mode == 'PymtCOAddress' && !this.entity.payeeEntity.paymentStakeholderMailName)) {
            if (mode == 'StmtCOAddress')
                this.showMessage("Please select a Stakeholder first").subscribe(result => {
                    this.setFocusAfterValidation("stmtCO", "HTML");
                });
            else if (mode == 'PymtCOAddress')
                this.showMessage("Please select a Stakeholder first").subscribe(result => {
                    this.setFocusAfterValidation("paymentCO", "HTML");
                });
            return;
        }
        this.flyOffMode = mode;
    }

    public postClearFlyOffSearch(source) {
        switch (source) {
            case "Payee":
                this.entity.payeeEntity.payeeId = this.entity.payeeEntitypayeeName = this.entity.payeeEntity.payeeStakeholderRoleId = null;
                this.entity.payeeEntity.payeeName = this.entity.payeeEntity.sapVendorId = this.entity.payeeEntity.employeeId = this.entity.payeeEntity.employeeId = null;
                this.entity.payeeEntity.paymentDeliveryCode = this.entity.payeeEntity.paymentDeliveryData = this.entity.payeeEntity.paymentMethodCode = this.entity.payeeEntity.paymentMethodData = null;
                this.entity.payeeEntity.wireABANumber = this.entity.payeeEntity.company = this.entity.payeeEntity.employeerCode = this.entity.payeeEntity.employeeClass = null;
                break;
            case "StmtCO":
                this.entity.payeeEntity.statementStakeholdername = this.entity.payeeEntity.statementMailStakeholderRoleId = null;
                this.entity.payeeEntity.paymentStakeholderMailName = this.entity.payeeEntity.paymentMailStakeholdeRoleId = null;
                break;
            case "StmtContact":
                this.entity.payeeEntity.statementContactStakeholderRoleId = this.entity.payeeEntity.statementContact = null;
                this.entity.payeeEntity.stakeholderRoleCode2 = this.entity.payeeEntity.stakeholderId2 = null;
                this.entity.payeeEntity.pymtContactId = this.entity.payeeEntity.paymentContactName = null;
                this.entity.payeeEntity.stakeholderRoleCode3 = this.entity.payeeEntity.stakeholderId3 = null;
                this.entity.payeeEntity.stmtDeliveryMethodData = this.entity.payeeEntity.pymtStmtDeliveryMethodData = "ELECTRONIC/EMAIL";
                this.entity.payeeEntity.statementDeliveryMethodCode = this.getItemValueFromContainer(this.autoDataSource.stmtDeliveryMethod, this.entity.payeeEntity.stmtDeliveryMethodData);
                this.entity.payeeEntity.paymentDeliveryMethodCode = this.getItemValueFromContainer(this.autoDataSource.stmtDeliveryMethod, this.entity.payeeEntity.pymtStmtDeliveryMethodData);
                break;
            case "PymtCO":
                this.entity.payeeEntity.paymentStakeholderMailName = this.entity.payeeEntity.paymentMailStakeholdeRoleId = null;
                break;
            case "PymtContact":
                this.entity.payeeEntity.pymtContactId = this.entity.payeeEntity.paymentContactName = null;
                this.entity.payeeEntity.stakeholderRoleCode3 = this.entity.payeeEntity.stakeholderId3 = null;
                this.entity.payeeEntity.pymtStmtDeliveryMethodData = "ELECTRONIC/EMAIL";
                this.entity.payeeEntity.paymentDeliveryMethodCode = this.getItemValueFromContainer(this.autoDataSource.stmtDeliveryMethod, this.entity.payeeEntity.pymtStmtDeliveryMethodData);
                break;
            case "StmtCOAddress":
                this.entity.payeeEntity.statementMailAddressId = this.entity.payeeEntity.stmtCOAddressData = null;
                this.entity.payeeEntity.paymentMailAddressId = this.entity.payeeEntity.pymtCOAddressData = null;
                break;
            case "PymtCOAddress":
                this.entity.payeeEntity.paymentMailAddressId = this.entity.payeeEntity.pymtCOAddressData = null;
                break;
            default: break;
        }
    }

    private onClickflyoff(e) {
        this.tempFlyoffRow = e;
    }

    private ondblClickflyoff(e) {
        switch (this.flyOffMode) {
            case "Payee":
                this.entity.payeeEntity.payeeId = e.dataItem.stakeHolderId;
                this.entity.payeeEntity.payeeStakeholderRoleId = e.dataItem.stakeHolderRoleId;
                this.entity.payeeEntity.payeeName = e.dataItem.name;
                this.entity.payeeEntity.sapVendorId = e.dataItem.sapVendorId;
                this.entity.payeeEntity.employeeId = e.dataItem.emplClassId;
                this.entity.payeeEntity.paymentDeliveryCode = e.dataItem.paymentDeliveryCodeDefault;
                this.entity.payeeEntity.paymentDeliveryData = this.getItemDataFromContainer(this.autoDataSource.paymentDelivery, this.entity.payeeEntity.paymentDeliveryCode);
                this.entity.payeeEntity.paymentMethodCode = e.dataItem.paymentMethodCodeDefault;
                this.entity.payeeEntity.paymentMethodData = this.getItemDataFromContainer(this.autoDataSource.paymentMethod, this.entity.payeeEntity.paymentMethodCode);
                this.entity.payeeEntity.wireABANumber = e.dataItem.wireAbaNumber;
                this.entity.payeeEntity.company = e.dataItem.company;
                this.entity.payeeEntity.employeerCode = e.dataItem.emplRecord;
                this.entity.payeeEntity.employeeClass = e.dataItem.emplClass;
                break;
            case "StmtCO":
                this.entity.payeeEntity.statementMailStakeholderRoleId = e.dataItem.stakeHolderRoleId;
                this.entity.payeeEntity.statementStakeholdername = e.dataItem.name;
                this.entity.payeeEntity.paymentMailStakeholdeRoleId = e.dataItem.stakeHolderRoleId;
                this.entity.payeeEntity.paymentStakeholderMailName = e.dataItem.name;
                this.entity.payeeEntity.statementMailAddressId = this.entity.payeeEntity.paymentMailAddressId = e.dataItem.stakeholderAddressId;
                this.entity.payeeEntity.stmtCOAddressData = this.entity.payeeEntity.pymtCOAddressData = (e.dataItem.addressLine1 ? e.dataItem.addressLine1 : '') + (e.dataItem.addressLine2 ? (' ' + e.dataItem.addressLine2) : '') + (e.dataItem.addressLine3 ? (' ' + e.dataItem.addressLine3) : '');
                break;
            case "StmtContact":
                this.entity.payeeEntity.stakeholderId2 = e.dataItem.stakeHolderId;
                this.entity.payeeEntity.statementContactStakeholderRoleId = e.dataItem.stakeHolderRoleId;
                this.entity.payeeEntity.stakeholderRoleCode2 = e.dataItem.stakeHolderRoleCode;
                this.entity.payeeEntity.statementContact = e.dataItem.name;
                this.entity.payeeEntity.statementContactEmailId = null;
                this.getEmailList(this.flyOffMode);
                this.entity.payeeEntity.stakeholderId3 = e.dataItem.stakeHolderId;
                this.entity.payeeEntity.paymentContactStakeholderRoleId = e.dataItem.stakeHolderRoleId;
                this.entity.payeeEntity.paymentContactName = e.dataItem.name;
                this.entity.payeeEntity.stakeholderRoleCode3 = e.dataItem.stakeHolderRoleCode;
                this.entity.payeeEntity.paymentContactEmailId = null;
                this.getEmailList("PymtContact");
                break;
            case "PymtCO":
                this.entity.payeeEntity.paymentMailStakeholdeRoleId = e.dataItem.stakeHolderRoleId;
                this.entity.payeeEntity.paymentStakeholderMailName = e.dataItem.name;
                this.entity.payeeEntity.paymentMailAddressId = e.dataItem.stakeholderAddressId;
                this.entity.payeeEntity.pymtCOAddressData = this.entity.payeeEntity.pymtCOAddressData = (e.dataItem.addressLine1 ? e.dataItem.addressLine1 : '') + (e.dataItem.addressLine2 ? (' ' + e.dataItem.addressLine2) : '') + (e.dataItem.addressLine3 ? (' ' + e.dataItem.addressLine3) : '');
                break;
            case "PymtContact":
                this.entity.payeeEntity.stakeholderId3 = e.dataItem.stakeHolderId;
                this.entity.payeeEntity.paymentContactStakeholderRoleId = e.dataItem.stakeHolderRoleId;
                this.entity.payeeEntity.paymentContactName = e.dataItem.name;
                this.entity.payeeEntity.stakeholderRoleCode3 = e.dataItem.stakeHolderRoleCode;
                this.entity.payeeEntity.paymentContactEmailId = null;
                this.getEmailList(this.flyOffMode);
                break;
            case "StmtCOAddress":
                this.entity.payeeEntity.statementMailAddressId = e.dataItem.addrId;
                this.entity.payeeEntity.stmtCOAddressData = e.dataItem.address;
                this.entity.payeeEntity.paymentMailAddressId = e.dataItem.addrId;
                this.entity.payeeEntity.pymtCOAddressData = (e.dataItem.addr1 ? e.dataItem.addr1 : '') + (e.dataItem.addr2 ? (' ' + e.dataItem.addr2) : '') + (e.dataItem.addr3 ? (' ' + e.dataItem.addr3) : '');
                break;
            case "PymtCOAddress":
                this.entity.payeeEntity.paymentMailAddressId = e.dataItem.addrId;
                this.entity.payeeEntity.pymtCOAddressData = (e.dataItem.addr1 ? e.dataItem.addr1 : '') + (e.dataItem.addr2 ? (' ' + e.dataItem.addr2) : '') + (e.dataItem.addr3 ? (' ' + e.dataItem.addr3) : '');
                break;
            default: break;
        }
        this.getInputfocusElem();
        this.closeSearch();
    }

    private closeSearch() {
        this.flyOffMode = "";
        this.tempFlyoffRow = null;
    }

    private onFlyOffOk() {
        if (!this.tempFlyoffRow) {
            this.showMessage(UserMessages.okselectRecord);
            return;
        }
        this.ondblClickflyoff(this.tempFlyoffRow);
    }

    private onEffectiveDateChange(value) {
        this.entity.payeeEntity.effectiveDate = value;
        this.entity.payeeEntity.effectiveDateFormatted = value ? this.ConvertToStringDateFormatFullLength(value) : null;
    }

    private onEffectiveDateClear() {
        this.entity.payeeEntity.effectiveDate = this.entity.payeeEntity.effectiveDateFormatted = null;
    }

    private onExpirationDateChange(value) {
        this.entity.payeeEntity.expirationDate = value;
        this.entity.payeeEntity.expirationDateFormatted = value ? this.ConvertToStringDateFormatFullLength(value) : null;
    }

    private onExpirationDateClear() {
        this.entity.payeeEntity.expirationDate = this.entity.payeeEntity.expirationDateFormatted = null;
    }

    private closeChild() {
        this.onclickCancel.emit();
    }

    private onClickSave() {
        if (this.entity.payeeEntity.payeepct && !(this.entity.payeeEntity.payeepct <= 100 && this.entity.payeeEntity.payeepct >= 0.01)) {
            this.showMessage("Payee Percentage should range only between .01 and 100.00").subscribe(result => {
                this.setFocusAfterValidation("payeepct");
            });
            return false;
        }
        if (!this.entity.payeeEntity.paymentDeliveryData && this.entity.payeeEntity.paymentDeliveryData == "Electronic") {
            if (this.entity.payeeEntity.sapVendorId == "" && this.entity.payeeEntity.employeeId == "") {
                this.showMessage('Payment Delivery cannot be Electronic. The Payee doesnt have a SAP Vendor ID or an Empl ID').subscribe(result => {
                    this.setFocusAfterValidation("paymentDelivery");
                });
                return false;
            }
        }
        if (this.entity.payeeEntity.coverLetterData == "EBSC" && !this.entity.payeeEntity.ebcsSignatureData) {
            this.showMessage('Please select "EBSC Signature", if cover letter is "EBSC"').subscribe(result => {
                this.setFocusAfterValidation("ebcsSignatureData");
            });
            return false;
        }

        if (this.entity.payeeEntity.coverLetterData == "On Behalf Of" && !this.entity.payeeEntity.onBehalfOfData) {
            this.showMessage('Please select "On Behalf Of", if cover letter is "On Behalf Of".').subscribe(result => {
                this.setFocusAfterValidation("onBehalfOf");
            });
            return false;

        }
        if (this.entity.payeeEntity.coverLetterData == 'Tax Form Missing' && !this.entity.payeeEntity.taxFormTypeData) {
            this.showMessage(' Please select "Tax Form type", if cover letter is "Tax Form Missing".').subscribe(result => {
                this.setFocusAfterValidation("taxFormType");
            });
            return false;
        }
        if (this.entity.payeeEntity.effectiveDate && !this.isValidDateRange("Effective Date", this.entity.payeeEntity.effectiveDate))
            return;
        if (this.entity.payeeEntity.expirationDate && !this.isValidDateRange("Expiration Date", this.entity.payeeEntity.expirationDate))
            return;
        if (!this.validateDate(this.entity.payeeEntity.expirationDateFormatted)) {
            if (this.entity.payeeEntity.expirationDateFormatted == Formats.DatePlaceHolder)
                this.entity.payeeEntity.expirationDateFormatted = null;
            else {
                this.showMessage("Invalid Expiration Date ").subscribe(result => {
                    this.setFocusAfterValidation("expirationDate");
                });
                return;
            }
        }
        if (this.entity.payeeEntity.effectiveDate && this.entity.payeeEntity.expirationDate && this.entity.payeeEntity.expirationDate < this.entity.payeeEntity.effectiveDate) {
            this.showMessage(UserMessages.ExpirationDateError).subscribe(result => {
                this.setFocusAfterValidation("expirationDate");
            });
            return;
        }
        this.insertUpdate();
    }

    private insertUpdate() {
        this.isLoading = true;
        this.disableSaveButton = true;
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

    private checkFormValid(): boolean {
        return (!this.entity.payeeEntity.payeeId || !this.entity.payeeEntity.payeepct || !this.entity.payeeEntity.effectiveDate || !this.entity.payeeEntity.curruncyCode || !this.entity.payeeEntity.paymentDeliveryCode || !this.entity.payeeEntity.paymentMethodCode || this.disableSaveButton);
    }

    private getEmailList(mode) {
        switch (mode) {
            case "StmtContact":
                this.isLoading = true;
                forkJoin([this.autoservice.GetListItemData({ ItemData: this.entity.payeeEntity.stakeholderRoleCode2, ItemValue: this.entity.payeeEntity.stakeholderId2 }, ApiActionName.GetParticipaintPayeeEmailList),
                this.service.SearchDataForDetail({ stakeHolderId: this.entity.payeeEntity.stakeholderId2 }, "StakeHolder")]).subscribe(results => {
                    this.autoDataSource.stmtContactEmail = results[0].json();
                    if (results[1].json().message.status) {
                        if (this.entity.setStmtContactFlag) {
                            if (!this.entity.payeeEntity.stmtDeliveryMethodData)
                                this.onStmtDeliveryMethodChange(results[1].json().entity.statementDeliveryMethodCode);
                            this.entity.setStmtContactFlag = false;
                        }
                        else
                            this.onStmtDeliveryMethodChange(results[1].json().entity.statementDeliveryMethodCode);
                    }
                    if (!this.entity.payeeEntity.statementContactEmailId)
                        this.entity.payeeEntity.statementContactEmailId = this.getFirstItemValueFromContainer(this.autoDataSource.stmtContactEmail);
                    this.entity.payeeEntity.stmtContactEmailData = this.getItemDataFromContainer(this.autoDataSource.stmtContactEmail, this.entity.payeeEntity.statementContactEmailId);
                    // this.entity.payeeEntity.stmtContactEmailData = this.getFirstItemDataFromContainer(this.autoDataSource.stmtContactEmail);
                    this.isLoading = false;
                }, errData => { this.isLoading = false });
                break;
            case "PymtContact":
                this.isLoading = true;
                forkJoin([this.autoservice.GetListItemData({ ItemData: this.entity.payeeEntity.stakeholderRoleCode3, ItemValue: this.entity.payeeEntity.stakeholderId3 }, ApiActionName.GetParticipaintPayeeEmailList),
                this.service.SearchDataForDetail({ stakeHolderId: this.entity.payeeEntity.stakeholderId3 }, "StakeHolder")]).subscribe(results => {
                    this.autoDataSource.pymtContactEmail = results[0].json();
                    if (results[1].json().message.status) {
                        if (this.entity.setPymtContactFlag) {
                            if (!this.entity.payeeEntity.pymtStmtDeliveryMethodData)
                                this.onPaymentStmtDeliveryMethodChange(results[1].json().entity.statementDeliveryMethodCode);
                            this.entity.setPymtContactFlag = false;
                        }
                        else
                            this.onPaymentStmtDeliveryMethodChange(results[1].json().entity.statementDeliveryMethodCode);
                    }
                    if (!this.entity.payeeEntity.paymentContactEmailId)
                        this.entity.payeeEntity.paymentContactEmailId = this.getFirstItemValueFromContainer(this.autoDataSource.pymtContactEmail);
                    //this.entity.payeeEntity.pymtContactEmailData = this.getItemDataFromContainer(this.autoDataSource.pymtContactEmail, this.entity.payeeEntity.paymentContactEmailId);
                    this.entity.payeeEntity.pymtContactEmailData = this.getFirstItemDataFromContainer(this.autoDataSource.pymtContactEmail);
                    this.isLoading = false;
                }, errData => { this.isLoading = false });
                break;
            default: break;
        }
    }

    private onClickDelete() {
        if (this.mode == "Delete") {
            this.showConfirmation('Do you Want to delete the selected Payee?').subscribe(result => {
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
        else
            this.closeChild();
        this.isLoading = false;
    }
}

class Entity {
    nodeType: string;
    nodeId: any;
    nodeId1: number;
    nodeParentId1: number;
    payeeEntity: PayeeEntity = new PayeeEntity();
}

class PayeeEntity {
    participantId: number;
    payeeIdParent: number;
    payeeStakeholderRoleId: number;
    effectiveDate: Date;
    expirationDate: Date;
    effectiveDateFormatted: string;
    expirationDateFormatted: string;
    paymentDeliveryCode: number;
    paymentMethodCode: number;
    curruncyCode: number;
    wireABANumber: string;
    wireAccountNumber: string;
    statementMailStakeholderRoleId: number;
    statementContactStakeholderRoleId: number;
    paymentMailStakeholdeRoleId: number;
    paymentContactStakeholderRoleId: number;
    statementMailAddressId: number;
    statementContactAddressId: number;
    paymentMailAddressId: number;
    paymentContactAddressId: number;
    paymentHoldIndicator: boolean;
    paymentHoldComment: string;
    payeeItemCode: string;
    payeeStakeholderRoleIdold: number;
    payeepct: number = 100.00;
    paymentDueDateMethodCode: number;
    singleCheckIndicatorDefault: boolean = true;
    statementDeliveryMethodCode: number;
    paymentDeliveryMethodCode: number;
    statementContactEmailId: number;
    paymentContactEmailId: number;
    clTemplateCode: number;
    vlEBSCsigCode: number;
    clOnBehalfCode: number;
    employeeId: string;
    employeeClass: string;
    employeerCode: number;
    company: string;
    taxForm: number;
    payTaxCode: number;
    sapVendorId: string;
    statementContact: string;

    paymentDeliveryData: string;
    paymentMethodData: string = "OTHER";
    workStateData: string = "CA";
    coverLetterData: string = "Standard";
    ebcsSignatureData: string;
    onBehalfOfData: string;
    taxFormTypeData: string;
    stmtDeliveryMethodData: string = "ELECTRONIC/EMAIL";
    pymtStmtDeliveryMethodData: string = "ELECTRONIC/EMAIL";

    stmtCOAddressData: string;
    stmtContactEmailData: string;
    pymtCOAddressData: string;
    pymtContactEmailData: string;

    payeeId: number;
    stakeholderRoleCode2: number;
    stakeholderRoleCode3: number;
    stakeholderId2: number;
    stakeholderId3: number;
}

class AutoDataSource {
    payoutCurrency: Array<ItemData>;
    paymentDelivery: Array<ItemData>;
    paymentMethod: Array<ItemData>;
    workState: Array<ItemData>;
    coverLetter: Array<ItemData>;
    ebcsSignature: Array<ItemData>;
    onBehalfOf: Array<ItemData>;
    taxFormType: Array<ItemData>;
    stmtDeliveryMethod: Array<ItemData>;
    paymentDueDate: Array<ItemData>;
    stmtContactEmail: Array<ItemData>;
    pymtContactEmail: Array<ItemData>;
}