import { Component, ViewContainerRef, Router, Input, Output, EventEmitter, ViewChild } from '../../angular.component';
import { DialogService } from '../../kendo.component';
import { ParisDBService, AuthenticationService, AutocompleteService } from '../../../../providers/providers.component';
import { ToastsManager, ToastOptions } from 'ng2-toastr/ng2-toastr';
import { UserMessages, ApiActionName, Formats, RulesContractConstant } from '../../common/constants';
import { BaseComponent, ItemDataInteger } from '../../common/base.component';
import { forkJoin } from 'rxjs/observable/forkJoin';

@Component({
    selector: 'contract-versionres',
    templateUrl: './contractversionres.component.html',
    host: { '(window:resize)': 'onWindowResize($event)' }
})
export class ContractVersionResComponent extends BaseComponent {
    @Input('mode') mode;
    @Input('guildStkRoleId') guildStkRoleId;
    @Input('nodeId1') nodeId1;
    @Input('contractVersionId') contractVersionId;
    @Input('versionNameId') versionNameId;
    @Input('calledFrom') calledFrom;
    @Output('onSaveSuccess') onSaveSuccess = new EventEmitter<any>();
    @Output('onDeleteSuccess') onDeleteSuccess = new EventEmitter<any>();
    @Output("onclickCancel") onclickCancel = new EventEmitter<any>();
    @Input("kpHeight") kpHeight: any;
    @ViewChild("MinCeilingRatio") MinCeilingRatio: any;

    public autoDataSource: AutoDataSource;

    constructor(public _router: Router, public aservice: AuthenticationService, public _message: DialogService, public toastr: ToastsManager, public vcr: ViewContainerRef, public toastrOptions: ToastOptions, public service: ParisDBService, private autoservice: AutocompleteService) {
        super(_router, aservice, _message, toastr, vcr, toastrOptions, service);
        this.isLoading = true;
        this.entity = new Entity();
        this.autoDataSource = new AutoDataSource();
        this.controllerName = "RulesContractHierarchy";
    }

    ngOnInit() {
        this.setEntity();
        this.getData();
    }

    public ngAfterViewChecked() {
        if (this.MinCeilingRatio)
            this.MinCeilingRatio.numericInput.nativeElement.setAttribute('maxlength', 8);
    }

    private setEntity() {
        this.entity.guildStkRoleId = this.guildStkRoleId;
        this.entity.nodeId1 = this.nodeId1;
        this.entity.nodeType = this.calledFrom;
        this.entity.contractVersionId = this.contractVersionId;
        this.entity.flag = this.mode == "Add" ? this.ActionFlags.Add : this.ActionFlags.Update;
    }

    private getData() {
        forkJoin([this.service.GetData({ guildStkRoleId: this.entity.guildStkRoleId, mode: 'G' }, "SharedServices", "GetResidualContractHeader"),
        this.service.SearchDataForDetail({ guildStkRoleId: this.entity.guildStkRoleId, nodeId1: this.entity.nodeId1, nodeType: 'CONT', mode: 'e' }, this.controllerName),
        this.autoservice.GetListItemData({}, ApiActionName.GetContractVersionNameList),
        this.autoservice.GetListItemData({ ItemValue: this.entity.guildStkRoleId }, ApiActionName.GetPriorContractVersionList),
        this.autoservice.GetListItemData({ ItemData: "RES_PEN_CEIL_BASE", ItemValue: 1 }, ApiActionName.GetMarketSystemCodeDescriptionList),
        this.autoservice.GetListItemData({ ItemData: "RES_ALLOC_OPTIONS", ItemValue: 1 }, ApiActionName.GetMarketSystemCodeDescriptionList)]).subscribe(results => {
            if (results[0].json().message.status)
                this.entity.guildName = results[0].json().entity ? results[0].json().entity.guildName : null;
            else
                this.showMessage(results[0].json().message.lastUserMessage, UserMessages.showMessageTitle, results[0].json().message.userMessages);
            if (results[1].json().message.status)
                this.entity.rulesContractContractEntity = results[1].json().entity ? results[1].json().entity.rulesContractContractEntity : null;
            else
                this.showMessage(results[1].json().message.lastUserMessage, UserMessages.showMessageTitle, results[1].json().message.userMessages);
            this.autoDataSource.contractGroupList = results[2].json();
            this.autoDataSource.priorContractGroupList = results[3].json();
            this.autoDataSource.ratioList = results[4].json();
            this.autoDataSource.allocationOptionList = results[5].json();
            if (this.mode != 'Add') {
                this.service.SearchDataForDetail({ contractVersionId: this.entity.contractVersionId, nodeType: this.calledFrom }, this.controllerName).subscribe(result => {
                    if (result.json().message.status) {
                        this.entity.rulesContractVersionEntity = result.json().entity ? result.json().entity.rulesContractVersionEntity : null;
                        this.entity.rulesContractVersionEntity.minCeilingRatio = this.entity.rulesContractVersionEntity.minCeilingRatio != null ? Number(this.entity.rulesContractVersionEntity.minCeilingRatio) : null;
                        this.fillVersionAutocomplete(this.entity.rulesContractVersionEntity.releaseDate, 'detail');
                    }
                    else
                        this.showMessage(result.json().message.lastUserMessage, UserMessages.showMessageTitle, result.json().message.userMessages);
                },
                    function (error) { this.isLoading = false; });
            }
            else {
                this.entity.rulesContractVersionEntity.versionNameId = this.versionNameId;
                this.entity.rulesContractVersionEntity.selectedVersionNameData = this.getItemData(this.autoDataSource.contractGroupList, this.entity.rulesContractVersionEntity.versionNameId, null);
                this.entity.rulesContractVersionEntity.basicGuildIndicator = true;
                if (this.entity.guildName.toUpperCase() == "WGA" || this.entity.guildName.toUpperCase() == "DGA") {
                    this.entity.rulesContractVersionEntity.pensionCeilingRatioIndicator = '0';
                    this.entity.rulesContractVersionEntity.minCeilingRatio = 2.5000
                    this.entity.guildName.toUpperCase() == "WGA" ? this.onChangeAutoComplete(RulesContractConstant.Minimums, 'ratioList') : this.onChangeAutoComplete(RulesContractConstant.InitialCompMinimums, 'ratioList');
                }
                else
                    this.entity.rulesContractVersionEntity.pensionCeilingRatioIndicator = '1';
                this.autoDataSource.contractParentVersionList.push({ itemData: 'None (0 Option(s))', itemValue: null });
                this.onChangeAutoComplete(null, 'contractParentVersionList');
                this.isLoading = false;
            }
        }, errData => { this.isLoading = false });
    }

    public postSelectedRecord() {
        this.entity.rulesContractVersionEntity.selectedVersionNameData = this.getItemData(this.autoDataSource.contractGroupList, this.entity.rulesContractVersionEntity.versionNameId, null);
        this.entity.rulesContractVersionEntity.effectiveDateSelected = this.ConvertToDateFormat(this.entity.rulesContractVersionEntity.effectiveDate);
        this.entity.rulesContractVersionEntity.expirationDateSelected = this.ConvertToDateFormat(this.entity.rulesContractVersionEntity.expirationDate);
        this.entity.rulesContractVersionEntity.airReleaseExpDateSelected = this.ConvertToDateFormat(this.entity.rulesContractVersionEntity.airReleaseExpDate);
        this.entity.rulesContractVersionEntity.airReleaseEffDateSelected = this.ConvertToDateFormat(this.entity.rulesContractVersionEntity.releaseDate);
        this.entity.rulesContractVersionEntity.airReleaseEffDate = this.entity.rulesContractVersionEntity.airReleaseEffDateSelected ? this.ConvertToStringDateFormatFullLength(this.entity.rulesContractVersionEntity.airReleaseEffDateSelected) : null;
        this.entity.rulesContractVersionEntity.selectedParentContractVersionData = this.getItemData(this.autoDataSource.contractParentVersionList, this.entity.rulesContractVersionEntity.parentContractVersionId, null);
        this.entity.rulesContractVersionEntity.selectedAllocationOptionData = this.getItemData(this.autoDataSource.allocationOptionList, this.entity.rulesContractVersionEntity.allocationOptionCode, null);
        this.entity.rulesContractVersionEntity.minCeilingRatio = this.entity.rulesContractVersionEntity.minCeilingRatio != null ? Number(this.entity.rulesContractVersionEntity.minCeilingRatio) : null;
        this.entity.rulesContractVersionEntity.selectedPensionCeilingBaseData = this.getItemData(this.autoDataSource.ratioList, this.entity.rulesContractVersionEntity.pensionCeilingBaseCode, null);
    }

    private fillVersionAutocomplete(releaseEffDate, mode) {
        this.autoDataSource.contractParentVersionList = [];
        if (releaseEffDate) {
            this.autoservice.GetListItemData({
                ContractVersionId: this.entity.contractVersionId, GuildStkRoleId: this.entity.guildStkRoleId, ContractId: this.entity.nodeId1,
                VersionNameId: this.entity.rulesContractVersionEntity.versionNameId, VersionEffectiveDate: this.entity.rulesContractVersionEntity.effectiveDate, VersionExpirationDate: this.entity.rulesContractVersionEntity.expirationDate
            }, ApiActionName.GetContractParentVersionList).subscribe(versionResult => {
                this.autoDataSource.contractParentVersionList = versionResult.json();
                if (this.autoDataSource.contractParentVersionList.length == 0)
                    this.autoDataSource.contractParentVersionList.push({ itemData: 'None (0 Option(s))', itemValue: null });
                if (mode == 'detail')
                    this.postSelectedRecord();
                else
                    this.onChangeAutoComplete(null, 'contractParentVersionList');
                this.isLoading = false;
            }, errData => { this.isLoading = false });
        }
        else {
            this.autoDataSource.contractParentVersionList.push({ itemData: 'None (0 Option(s))', itemValue: null });
            if (mode == 'detail')
                this.postSelectedRecord();
            else
                this.onChangeAutoComplete(null, 'contractParentVersionList');
            this.isLoading = false;
        }
    }

    public onChangeAutoComplete(value, source) {
        switch (source) {
            case 'contractGroupList':
                this.entity.rulesContractVersionEntity.versionNameId = value;
                this.entity.rulesContractVersionEntity.selectedVersionNameData = this.getItemData(this.autoDataSource.contractGroupList, value, null);
                this.fillAutocomplete();
                break;
            case 'contractParentVersionList':
                this.entity.rulesContractVersionEntity.parentContractVersionId = value;
                this.entity.rulesContractVersionEntity.selectedParentContractVersionData = this.getItemData(this.autoDataSource.contractParentVersionList, value, null);
                if (this.mode == 'Add' && value) {
                    var priorContractList = this.autoDataSource.priorContractGroupList.filter(d => d.itemValue == value);
                    if (priorContractList.length > 0) {
                        this.entity.rulesContractVersionEntity.copyContractVersionId = value;
                        this.entity.rulesContractVersionEntity.selectedCopyContractVersionData = this.getItemData(this.autoDataSource.priorContractGroupList, value, null);
                    }
                }
                break;
            case 'priorContractGroupList':
                this.entity.rulesContractVersionEntity.copyContractVersionId = value ? value : null;
                this.entity.rulesContractVersionEntity.selectedCopyContractVersionData = this.getItemData(this.autoDataSource.priorContractGroupList, value, null);
                break;
            case 'allocationOptionList':
                this.entity.rulesContractVersionEntity.allocationOptionCode = value ? value : null;
                this.entity.rulesContractVersionEntity.selectedAllocationOptionData = this.getItemData(this.autoDataSource.allocationOptionList, value, null);
                break;
            case 'ratioList':
                this.entity.rulesContractVersionEntity.pensionCeilingBaseCode = value ? value : null;
                this.entity.rulesContractVersionEntity.selectedPensionCeilingBaseData = this.getItemData(this.autoDataSource.ratioList, value, null);
                break;
            default: break;
        }
    }

    public onClearDatepicker(value, source) {
        switch (source) {
            case 'effectiveDate':
                this.entity.rulesContractVersionEntity.effectiveDateSelected = this.entity.rulesContractVersionEntity.effectiveDate = null;
                break;
            case 'expirationDate':
                this.entity.rulesContractVersionEntity.expirationDateSelected = this.entity.rulesContractVersionEntity.expirationDate = null;
                break;
            case 'airReleaseEffDate':
                this.entity.rulesContractVersionEntity.airReleaseEffDateSelected = this.entity.rulesContractVersionEntity.airReleaseEffDate = null;
                break;
            case 'airReleaseExpDate':
                this.entity.rulesContractVersionEntity.airReleaseExpDateSelected = this.entity.rulesContractVersionEntity.airReleaseExpDate = null;
                break;
            default: break;
        }
    }

    public onChangeDatepicker(value, source) {
        switch (source) {
            case 'effectiveDate':
                this.entity.rulesContractVersionEntity.effectiveDateSelected = value ? value : null;
                this.entity.rulesContractVersionEntity.effectiveDate = value ? this.ConvertToStringDateFormatFullLength(value) : null;
                break;
            case 'expirationDate':
                this.entity.rulesContractVersionEntity.expirationDateSelected = value ? value : null;
                this.entity.rulesContractVersionEntity.expirationDate = value ? this.ConvertToStringDateFormatFullLength(value) : null;
                break;
            case 'airReleaseEffDate':
                this.entity.rulesContractVersionEntity.airReleaseEffDateSelected = value ? value : null;
                this.entity.rulesContractVersionEntity.airReleaseEffDate = value ? this.ConvertToStringDateFormatFullLength(value) : null;
                break;
            case 'airReleaseExpDate':
                this.entity.rulesContractVersionEntity.airReleaseExpDateSelected = value ? value : null;
                this.entity.rulesContractVersionEntity.airReleaseExpDate = value ? this.ConvertToStringDateFormatFullLength(value) : null;
                break;
            default: break;
        }
    }

    private fillAutocomplete() {
        this.isLoading = true;
        forkJoin([this.autoservice.GetListItemData({}, ApiActionName.GetContractVersionNameList),
        this.autoservice.GetListItemData({ ItemValue: this.entity.guildStkRoleId }, ApiActionName.GetPriorContractVersionList),
        this.autoservice.GetListItemData({ ItemData: "RES_PEN_CEIL_BASE", ItemValue: 1 }, ApiActionName.GetMarketSystemCodeDescriptionList),
        this.autoservice.GetListItemData({ ItemData: "RES_ALLOC_OPTIONS", ItemValue: 1 }, ApiActionName.GetMarketSystemCodeDescriptionList)]).subscribe(results => {
            this.autoDataSource.contractGroupList = results[0].json();
            this.autoDataSource.priorContractGroupList = results[1].json();
            this.autoDataSource.ratioList = results[2].json();
            this.autoDataSource.allocationOptionList = results[3].json();
            this.fillVersionAutocomplete(this.entity.rulesContractVersionEntity.airReleaseEffDate, 'autocompleteChange');
        }, errData => { this.isLoading = false });
    }

    public onClickSave() {
        if (!this.entity.rulesContractVersionEntity.versionNameId && !this.entity.rulesContractVersionEntity.versionName) {
            this.showMessage('Please enter a new contract group or select an existing group from the drop down list').subscribe(result => {
                this.setFocusAfterValidation("ContractGroupList");
            });
            return;
        }
        if (this.entity.rulesContractVersionEntity.versionNameId && this.entity.rulesContractVersionEntity.versionName) {
            this.showMessage('Cannot enter a new contract name and also select an existing contract. Please select only one among them.').subscribe(result => {
                this.setFocusAfterValidation("ContractGroupList");
            });
            return;
        }
        if (this.entity.rulesContractVersionEntity.effectiveDateSelected && !this.isValidDateRange("Effective Date", this.entity.rulesContractVersionEntity.effectiveDateSelected))
            return;
        if (this.entity.rulesContractVersionEntity.expirationDateSelected && !this.isValidDateRange("Expiration Date", this.entity.rulesContractVersionEntity.expirationDateSelected))
            return;
        if (this.entity.rulesContractVersionEntity.effectiveDateSelected && this.entity.rulesContractVersionEntity.expirationDateSelected && this.entity.rulesContractVersionEntity.expirationDateSelected <= this.entity.rulesContractVersionEntity.effectiveDateSelected) {
            this.showMessage(UserMessages.ExpirationDateError).subscribe(result => {
                this.setFocusAfterValidation("ExpirationDate");
            });
            return;
        }
        if (this.entity.rulesContractVersionEntity.basicGuildIndicator) {
            if (this.entity.rulesContractVersionEntity.selectedVersionNameData != RulesContractConstant.BasicGuildAgreement) {
                this.showMessage('Basic Guild Agreement checkbox cannot be checked when "' + RulesContractConstant.BasicGuildAgreement + '" contract version is not selected').subscribe(result => {
                    this.setFocusAfterValidation("ContractGroupList");
                });
                return;
            }
            if (this.entity.rulesContractVersionEntity.airReleaseEffDate) {
                this.showMessage("Basic Guild Agreement checkbox cannot be checked when Air/Release Date is entered").subscribe(result => {
                    this.setFocusAfterValidation("AirReleaseEffDate");
                });
                return;
            }
        }
        if ((!this.entity.rulesContractVersionEntity.basicGuildIndicator) && (!this.entity.rulesContractVersionEntity.airReleaseEffDate)) {
            if (this.entity.rulesContractVersionEntity.selectedVersionNameData == RulesContractConstant.BasicGuildAgreement) {
                this.showMessage('Basic Guild Agreement checkbox must be checked when "' + RulesContractConstant.BasicGuildAgreement + '" contract version is selected and Air/Release Date is blank').subscribe(result => {
                    this.setFocusAfterValidation("BasicGuildIndicator", "HTML");
                });
                return;
            }
        }
        if (!this.validateDate(this.entity.rulesContractVersionEntity.airReleaseEffDate)) {
            if (this.entity.rulesContractVersionEntity.airReleaseEffDate == Formats.DatePlaceHolder)
                this.entity.rulesContractVersionEntity.airReleaseEffDate = null;
            else {
                this.showMessage("Invalid Air/Release Effective Date").subscribe(result => {
                    this.setFocusAfterValidation("AirReleaseEffDate");
                });
                return;
            }
        }
        if (this.entity.rulesContractVersionEntity.airReleaseEffDateSelected && !this.isValidDateRange("Air/Release Effective Date", this.entity.rulesContractVersionEntity.airReleaseEffDateSelected))
            return;
        if (this.entity.rulesContractVersionEntity.airReleaseExpDateSelected && !this.isValidDateRange("Air/Release Expiration Date", this.entity.rulesContractVersionEntity.airReleaseExpDateSelected))
            return;
        if (this.entity.rulesContractVersionEntity.effectiveDateSelected && this.entity.rulesContractVersionEntity.airReleaseEffDateSelected && this.entity.rulesContractVersionEntity.airReleaseEffDateSelected <= this.entity.rulesContractVersionEntity.effectiveDateSelected) {
            this.showMessage('Air/Release Effective Date should be greater than Effective Date.').subscribe(result => {
                this.setFocusAfterValidation("AirReleaseEffDate");
            });
            return;
        }
        if (this.entity.rulesContractVersionEntity.airReleaseEffDateSelected && this.entity.rulesContractVersionEntity.expirationDateSelected && this.entity.rulesContractVersionEntity.expirationDateSelected <= this.entity.rulesContractVersionEntity.airReleaseEffDateSelected) {
            this.showMessage('Expiration Date should be greater than Air/Release Effective Date.').subscribe(result => {
                this.setFocusAfterValidation("ExpirationDate");
            });
            return;
        }
        if (!this.validateDate(this.entity.rulesContractVersionEntity.airReleaseExpDate)) {
            if (this.entity.rulesContractVersionEntity.airReleaseExpDate == Formats.DatePlaceHolder)
                this.entity.rulesContractVersionEntity.airReleaseExpDate = null;
            else {
                this.showMessage("Invalid Air/Release Expiration Date").subscribe(result => {
                    this.setFocusAfterValidation("AirReleaseExpDate");
                });
                return;
            }
        }
        if (this.entity.rulesContractVersionEntity.airReleaseExpDateSelected && this.entity.rulesContractVersionEntity.airReleaseEffDateSelected && this.entity.rulesContractVersionEntity.airReleaseExpDateSelected <= this.entity.rulesContractVersionEntity.airReleaseEffDateSelected) {
            this.showMessage('Air/Release Expiration Date should be greater than Air/Release Effective Date.').subscribe(result => {
                this.setFocusAfterValidation("AirReleaseExpDate");
            });
            return;
        }
        if (this.entity.rulesContractVersionEntity.airReleaseEffDateSelected && !this.entity.rulesContractVersionEntity.parentContractVersionId) {
            this.showMessage('Please select a "Version of" contract, when Air/Release Effective Date is entered.').subscribe(result => {
                this.setFocusAfterValidation("ContractParentVersionList");
            });
            return;
        }
        if (this.entity.rulesContractVersionEntity.pensionCeilingRatioIndicator == '1' && ((this.entity.rulesContractVersionEntity.minCeilingRatio != null && this.entity.rulesContractVersionEntity.minCeilingRatio != undefined) || this.entity.rulesContractVersionEntity.selectedPensionCeilingBaseData)) {
            this.showMessage('Please clear Ratio values when Rules is selected as Pension Ceiling Option').subscribe(result => {
                this.setFocusAfterValidation("MinCeilingRatio");
            });
            return;
        }
        if (this.entity.rulesContractVersionEntity.pensionCeilingRatioIndicator == '0' && (this.entity.rulesContractVersionEntity.minCeilingRatio == null || this.entity.rulesContractVersionEntity.minCeilingRatio == undefined || !this.entity.rulesContractVersionEntity.selectedPensionCeilingBaseData)) {
            this.showMessage('Please fill out Pension Ceiling Ratio values').subscribe(result => {
                this.setFocusAfterValidation("MinCeilingRatio");
            });
            return;
        }
        if (this.entity.rulesContractVersionEntity.minCeilingRatio != null && this.entity.rulesContractVersionEntity.minCeilingRatio != undefined)
            this.entity.rulesContractVersionEntity.minCeilingRatio = Number(this.entity.rulesContractVersionEntity.minCeilingRatio.toFixed(2));
        this.isLoading = true;
        this.disableSaveButton = true;
        this.service.InsertUpdateData(this.entity, this.controllerName).subscribe(result => {
            this.message = result.json();
            if (this.message.status) {
                this.message.primaryKey = this.mode == 'Add' ? this.message.outParam[0].paramValue : this.entity.contractVersionId;
                this.message.mode = this.mode;
                this.onSaveSuccess.emit(this.message);
            }
            else
                this.showMessage(this.message.lastUserMessage, UserMessages.showMessageTitle, this.message.userMessages);
            this.disableSaveButton = false;
            this.isLoading = false;
        }, function (error) { this.isLoading = false; this.disableSaveButton = false; });
    }

    public onClickDelete() {
        if (this.mode == "Delete")
            this.showConfirmation('Do you want to delete the selected Version?').subscribe(result => {
                this.confirmResult = result;
                if (this.confirmResult.value) {
                    this.isLoading = true;
                    this.service.DeleteByEntity(this.entity, this.controllerName).subscribe(result => {
                        this.message = result.json();
                        this.message.mode = this.mode;
                        this.onDeleteSuccess.emit(this.message);
                        this.isLoading = false;
                    }, function (error) { this.isLoading = false; });
                }
            });
        else
            this.closeChild();
    }

    public closeChild() {
        this.onclickCancel.emit();
    }
}

class Entity {
    rulesContractContractEntity: any = { effectiveDate: '', expirationDate: '' };
    rulesContractVersionEntity: RulesContractVersionEntity = new RulesContractVersionEntity();
}

class RulesContractVersionEntity { }

class AutoDataSource {
    contractGroupList: Array<ItemDataInteger>;
    priorContractGroupList: Array<ItemDataInteger>;
    ratioList: Array<ItemDataInteger>;
    allocationOptionList: Array<ItemDataInteger>;
    contractParentVersionList: Array<ItemDataInteger> = [];
}
