import { Component, ViewContainerRef, NgZone, AfterViewInit, Output, EventEmitter, Router } from '../../angular.component';
import { BaseComponent, ItemData } from '../../common/base.component';
import { ParisDBService, AuthenticationService, AutocompleteService } from '../../../../providers/providers.component';
import { GlobalSettings } from '../../../config/global-settings';
import { DialogService } from "../../kendo.component";
import { ToastsManager, ToastOptions } from 'ng2-toastr/ng2-toastr';
import { ToasterType, UserMessages, ApiActionName, ApplicationId } from '../../common/constants';
import { forkJoin } from 'rxjs/observable/forkJoin';

@Component({
    selector: 'setupcontractcopycontract',
    templateUrl: './setupcontractcopycontract.component.html',
    host: { '(window:resize)': 'onWindowResize($event)' }
})

export class SetupContractCopyContractComponent extends BaseComponent {
    private copyContractEntity: CopyContractEntity;
    private selectedContractGroup: any;
    private selectedParticipant: any;
    private isContractGroupOpenSearch: boolean = false;
    private isParticipantOpenSearch: boolean = false;
    private autoDataSource: AutoDataSource;
    private selectDestContractGroup: any;

    @Output('onclickCancel') onclickCancel = new EventEmitter<any>();
    @Output('onSaveSuccess') onSaveSuccess = new EventEmitter<any>();

    constructor(public router: Router, public aservice: AuthenticationService, public _message: DialogService, public toastr: ToastsManager, public vcr: ViewContainerRef, public toastrOptions: ToastOptions, public service: ParisDBService, public zone: NgZone, private autoservice: AutocompleteService) {
        super(router, aservice, _message, toastr, vcr, toastrOptions, service);
        this.copyContractEntity = new CopyContractEntity()
        this.controllerName = 'SetupContractCopyContract';
    }

    ngOnInit() {
        this.selectedContractGroup = localStorage.getItem("selectedContractGroup") ? JSON.parse(localStorage.getItem("selectedContractGroup")) : null;
        this.copyContractEntity.contractGroupId = this.selectedContractGroup.groupId;
        this.copyContractEntity.contractId = this.selectedContractGroup.contractId;
        this.fillAutocomplete();
    }

    private fillAutocomplete() {
        this.autoDataSource = new AutoDataSource();
        this.isLoading = true;
        forkJoin([this.autoservice.GetListItemData({ itemData: 'N', itemValue: ApplicationId.Participation }, ApiActionName.GetTemplateTerritoryList),
        this.autoservice.GetListItemData({ ItemData: 'PART_FREQ', itemValue: 1 }, ApiActionName.GetMarketSystemCodeDescriptionList),
        this.autoservice.GetListItemData({ ItemData: 'FINANCIAL_STATUS' }, ApiActionName.GetSystemCodeNetList),
        this.autoservice.GetListItemData({ ItemData: 'PART_JOB_CATEGORY', itemValue: 1 }, ApiActionName.GetMarketSystemCodeDescriptionList)]
        ).subscribe(results => {
            this.autoDataSource.terrHierarch = results[0].json();
            this.autoDataSource.terrHierarch.push({ itemData: this.selectedContractGroup.contractNumber + ' ' + this.selectedContractGroup.stakeHolderName, itemValue: this.selectedContractGroup.contractId });
            this.autoDataSource.initFrequency = results[1].json();
            this.autoDataSource.financialStatus = results[2].json();
            this.autoDataSource.role = results[3].json();
            this.isLoading = false;
            this.onTerrHierarchyChange(this.getItemValue(this.autoDataSource.terrHierarch, 'Paramount Std D/F'));
        }, errData => { this.isLoading = false });
        this.copyContractEntity.effectiveDate = this.ConvertToDateFormat(this.copyContractEntity.effectiveDateFormatted);
    }


    private onTerrHierarchyChange(value) {
        this.copyContractEntity.terrTemplateId = value ? value : this.getItemValue(this.autoDataSource.terrHierarch, 'Paramount Std D/F');
        this.copyContractEntity.terrTemplateItemData = this.getItemData(this.autoDataSource.terrHierarch, this.copyContractEntity.terrTemplateId);
    }

    private onInitFrequencyChange(value) {
        this.copyContractEntity.initFrequency = value ? value : null;
        this.copyContractEntity.initFrequencyItemData = this.getItemDataFromContainer(this.autoDataSource.initFrequency, value);
    }

    private onFinancialStatusChange(value) {
        this.copyContractEntity.financialStatus = value ? value : null;
        this.copyContractEntity.financialStatusItemData = this.getItemDataFromContainer(this.autoDataSource.financialStatus, value);
    }

    private onRoleChange(value) {
        this.copyContractEntity.roleId = value ? value : null;
        this.copyContractEntity.roleItemData = this.getItemDataFromContainer(this.autoDataSource.role, value);
    }

    private onContractGroupChange(value) {
        this.copyContractEntity.destinationContractGroupName = value === '' ? null : value;
    }

    private onStakeHolderChange(value) {
        this.copyContractEntity.participantName = value === '' ? null : value;
    }

    public postClearFlyOffSearch(source) {
        switch (source) {
            case 'contractgroup':
                this.copyContractEntity.destinationContractGroupId = null;
                this.copyContractEntity.destinationContractGroupName = null;
                break;
            case 'participant':
                this.copyContractEntity.participantStakholderId = null;
                this.copyContractEntity.participantName = null;
                break;
        }
    }

    private openContractGroupFlyoffSearch() {
        if (this.copyContractEntity.destinationContractGroupName != undefined && this.copyContractEntity.destinationContractGroupName != null) {
            this.isContractGroupOpenSearch = true;
        }
        else {
            this.showMessage(UserMessages.contractGroupSelectionError).subscribe(result => {
                this.setFocusAfterValidation("contractGroup", "HTML");
            });
        }
    }

    private openStakeHolderFlyoffSearch() {
        this.isParticipantOpenSearch = true;
        this.selectedParticipant = null; //PRS-667
    }

    private closeSearch() {
        this.isContractGroupOpenSearch = false;
        this.isParticipantOpenSearch = false;
    }

    private onClickContractGroup(e) {
        this.selectDestContractGroup = e;
    }

    private ondblClickContractGroup(e) {
        this.copyContractEntity.destinationContractGroupId = e.dataItem.contractGroupId;
        this.copyContractEntity.destinationContractGroupName = e.dataItem.contractGroupName;
        this.getInputfocusElem();
        this.closeSearch();
    }

    private onClickParticipaint(e) {
        this.selectedParticipant = e;
    }

    private ondblClickParticipaint(e) {
        this.copyContractEntity.participantStakholderId = e.dataItem.stakeHolderRoleId; //PRS-667
        this.copyContractEntity.participantName = e.dataItem.name;
        this.getInputfocusElem();
        this.closeSearch();
    }

    private onFlyOffOk() {
        if (!this.selectedContractGroup && !this.selectedParticipant) {
            this.showMessage(UserMessages.okselectRecord);
            return;
        }
        if (this.isContractGroupOpenSearch)
            this.ondblClickContractGroup(this.selectDestContractGroup);
        else if (this.isParticipantOpenSearch)
            this.ondblClickParticipaint(this.selectedParticipant);
    }

    private onEffectiveDateChange(value) {
        this.copyContractEntity.effectiveDate = value;
        this.copyContractEntity.effectiveDateFormatted = this.ConvertToStringDateFormatFullLength(value);
    }

    private onEffectiveDateClear() {
        this.copyContractEntity.effectiveDate = this.copyContractEntity.effectiveDateFormatted = undefined;
    }

    private onFirstStmtDateChange(value) {
        this.copyContractEntity.firstStmtDate = value;
        this.copyContractEntity.firstStmtDateFormatted = this.ConvertToStringDateFormatFullLength(value);
    }

    private onFirstStmtDateClear() {
        this.copyContractEntity.firstStmtDate = this.copyContractEntity.firstStmtDateFormatted = undefined;
    }

    private closeChild() {
        this.onclickCancel.emit();
    }

    private onClickSave() {
        if (this.copyContractEntity.copyConParticipants && this.copyContractEntity.participantStakholderId) {
            this.showMessage("Participant checkbox and Participant cannot be selected at the same time").subscribe(result => {
                this.setFocusAfterValidation("Participant", "HTML");
            });
            return false;
        }
        else if (!this.copyContractEntity.copyConParticipants && !this.copyContractEntity.participantStakholderId) {
            this.showMessage("Please select a Participant or check the 'Copy Participants' checkbox").subscribe(result => {
                this.setFocusAfterValidation("Participant", "HTML");
            });
            return false;
        }
        if (this.copyContractEntity.copyConParticipants) {
            this.copyContractEntity.roleItemData = this.copyContractEntity.roleId = null;
        }
        this.copyContractEntity.applicationId = ApplicationId.Participation;
        this.insertUpdate();
    }

    private insertUpdate() {
        this.isLoading = true;
        this.disableSaveButton = true;
        this.service.InsertUpdateData(this.copyContractEntity, this.controllerName).subscribe(result => {
            this.disableSaveButton = false;
            this.message = result.json();
            if (this.message.status) {
                this.getCopyContractSuccessStatus();
            }
            else
                this.showMessage(this.message.lastUserMessage, UserMessages.showMessageTitle, this.message.userMessages);
            this.isLoading = false;
        },
            errData => {
                this.disableSaveButton = false;
                this.isLoading = false;
            });
    }

    private getCopyContractSuccessStatus() {
        this.service.GetData({
            destinationContractGroupId: this.copyContractEntity.destinationContractGroupId,
            contractGroupId: this.copyContractEntity.contractGroupId,
            copyConProducts: this.copyContractEntity.copyConProducts,
            copyStmtProducts: this.copyContractEntity.copyStmtProducts
        }, this.controllerName, "GetCopyContractSuccessStatus").subscribe(result => {
            this.message = result.json();
            if (this.message.status) {
                this.isLoading = false;
                this.showToastrMessage(this.message.lastUserMessage, '', ToasterType.Success);
                this.onSaveSuccess.emit(this.message);
            }
            else
                this.getCopyContractSuccessStatus();
        }, errData => {
            this.isLoading = false;
        });
    }

    private checkFormValid(): boolean {
        return (!this.copyContractEntity.destinationContractGroupId || !this.copyContractEntity.effectiveDateFormatted || !this.copyContractEntity.terrTemplateId || !this.copyContractEntity.firstStmtDateFormatted || !this.copyContractEntity.initFrequency || !this.copyContractEntity.financialStatus || (this.copyContractEntity.participantName && !this.copyContractEntity.roleId) || this.disableSaveButton);
    }

    private onStmtCopyProductsChange(event) {
        if (!this.copyContractEntity.copyConProducts && event.target.checked == true) {
            this.copyContractEntity.copyStmtProducts = event.target.checked = false;
            this.showMessage('Contract products have to selected inorder to copy statement products');
            return;
        }
        else
            this.copyContractEntity.copyStmtProducts = true;
        if (!this.copyContractEntity.copyStmtProducts)
            this.copyContractEntity.copyStmtConversion = false;
    }

    private onStmtCopyConversionChange(event) {
        if (!this.copyContractEntity.copyConParticipants && event.target.checked == true) {
            this.copyContractEntity.copyStmtConversion = event.target.checked = false;
            this.showMessage('Statement products have to selected inorder to copy statement conversion');
        }
        else
            this.copyContractEntity.copyStmtConversion = true;
    }
}

class CopyContractEntity {
    destinationContractGroupName: string;
    destinationContractGroupId: number;
    contractGroupId: number;
    contractId: number;
    effectiveDate: Date;
    effectiveDateFormatted: string = "01/01/1970";
    terrTemplateId: number
    terrTemplateItemData: string
    firstStmtDate: Date;
    firstStmtDateFormatted: string;
    initFrequency: number;
    initFrequencyItemData: string;
    financialStatus: number;
    financialStatusItemData: string;
    participantName: string;
    participantStakholderId: number;
    roleId: number
    roleItemData: string
    copyConProducts: boolean = false;
    copyConParticipants: boolean = false;
    copyStmtProducts: boolean = false;
    copyStmtAdjustments: boolean = false;
    copyStmtConversion: boolean = false;
    copyStmtStatementIncExcl: boolean = false;
    copyStmtFeeOverrides: boolean = false;
    applicationId: number;
}

class AutoDataSource {
    terrHierarch: Array<ItemData>;
    initFrequency: Array<ItemData>;
    financialStatus: Array<ItemData>;
    role: Array<ItemData>;
}