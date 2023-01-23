import { Component, ViewContainerRef, Router, NgZone } from '../../angular.component';
import { BaseComponent, ItemData, ItemDataWithSort } from '../../common/base.component';
import { ParisDBService, AuthenticationService } from '../../../../providers/providers.component';
import { DialogService } from '../../kendo.component';
import { GlobalSettings } from '../../../config/global-settings';
import { ToastsManager, ToastOptions } from 'ng2-toastr/ng2-toastr';
import { UserMessages } from "../../common/constants";
import { AutocompleteService } from "../../../../providers/AutocompleteService";
import { Observable } from "rxjs/Observable";
import { StatementWizardBase, ContractTypes } from "./stmtwizardbase.component";

@Component({
    selector: 'stmtwizardassigntemplates',
    templateUrl: './stmtwizardassigntemplates.component.html',
    host: { '(window:resize)': 'onWindowResize($event)' }
})

export class StmtWizardAssignTemplatesComponent extends StatementWizardBase {
    private feeTemplateTypeData: Array<ItemDataWithSort>;
    private netTemplateTypeData: Array<ItemData>;
    private grossTemplateTypeData: Array<ItemData>;
    private breakEvenTempGrosData: Array<ItemData>;
    private fixedTypeData: Array<ItemData>;
    private rollingTypeData: Array<ItemData>;
    private dropdownArray: Array<string>;
    private localvariables: LocalVariables;
    private listItems: any;
    private presentationTemplateData: Array<ItemData>;
    private templateData: Array<ItemData>;
    private wizardOptionsData: Array<{ itemValue: string, itemData: string }> = [{ itemValue: 'SER', itemData: 'Add a Series' },
    { itemValue: 'OTH', itemData: 'Other' }]

    constructor(public _router: Router, public autoService: AutocompleteService, public aservice: AuthenticationService, public _message: DialogService, public toastr: ToastsManager, public vcr: ViewContainerRef, public toastrOptions: ToastOptions, private globalSettings: GlobalSettings, public service: ParisDBService, public zone: NgZone) {
        super(_router, aservice, _message, toastr, vcr, toastrOptions, service, zone);
        this.entity = new Entity();
        this.localvariables = new LocalVariables();
        this.isLoading = true;
    }

    ngOnInit() {
        this.overrideActualAccessControl(true, true, true);
        this.setWindowAccessId(this.globalSettings);
        this.getLocalStorage();
    }

    ngDoCheck() {
        this.SetSpliterHeight(window.innerHeight - this.naturalSrce);
        this.windowCurrentHeight = window.innerHeight;
        this.config.height = this.setGridViewHeight(50);
    }

    private getExhibitType() {
        this.service.GetData({ contractId: this.entity.contractId, cGFlag: 'C' }, "SharedServices", "GetCotractGroupHeader").subscribe(result => {
            if (result.json().message.status) {
                this.entity.wizardType = result.json().entity.exhibitType;
                var localStorageValues = JSON.parse(localStorage.getItem("setupContractStmtWizard"));
                if (!localStorageValues.wizardType)
                    localStorage.setItem("setupContractStmtWizard", JSON.stringify({ "wizardType": this.entity.wizardType, "contractId": localStorageValues.contractId, "ctype": localStorageValues.Net }));
                this.postWizardType();
            }
            else {
                this.showMessage("Contract's exhibit type does not support wizard");
                this.isLoading = false;
                this.onClickCancel();
            }
        },
            errData => { this.isLoading = false; });
    }

    private postWizardType() {
        this.getStmtWizardLocalStorage();
        this.setEntity();
        if (this.entity.wizardType == "TV") {
            this.setContrcatType();
            this.fillTVAutoComplete();
        }
        else {
            this.setLocalStorageAndControls();
            this.fillAutoComplete();
        }
    }

    private getNaturalSourceHeight(e) {
        this.naturalSrce = e;
    }

    private setMultiProgressBar() {
        if (this.entity.wizardType == "TV") {
            this.listItems = this.getMultiStateProgressBarList("TV", 1);
        }
        else {
            if (this.entity.ctype == ContractTypes.Gross || !this.entity.ctype)
                this.listItems = this.getMultiStateProgressBarList(ContractTypes.Gross, 1);
            else if (this.entity.ctype == ContractTypes.Net)
                this.listItems = this.getMultiStateProgressBarList(ContractTypes.Net, 1);
            else if (this.entity.ctype == ContractTypes.Bonus)
                this.listItems = this.getMultiStateProgressBarList(ContractTypes.Bonus, 1);
            else if ((this.entity.ctype == ContractTypes.Breakeven || this.entity.ctype == ContractTypes.AGBreakeven) && ((this.entity.breakevenFixedId && !this.entity.breakevenRollingId) || (!this.entity.breakevenFixedId && this.entity.breakevenRollingId)))
                this.listItems = this.getMultiStateProgressBarList("BREAKEVENFixedOrRolling", 1);
            else if ((this.entity.ctype == ContractTypes.Breakeven || this.entity.ctype == ContractTypes.AGBreakeven) && (this.entity.breakevenFixedId && this.entity.breakevenRollingId))
                this.listItems = this.getMultiStateProgressBarList("BREAKEVENFixedAndRolling", 1);
        }
    }

    private setLocalStorageAndControls() {
        this.dropdownArray = new Array<string>();
        this.localvariables.disableFeeTemplate = false;
        var localStorageValues = JSON.parse(localStorage.getItem("setupContractStmtWizard"));
        if (!this.entity && !this.entity.contractType) {
            this.localvariables.disableFeeTemplate = true;
            this.showMessage("Wizard does not currently support this contract type");
            return;
        }
        else if (this.entity.contractType.toUpperCase().indexOf("GROSS PROCEEDS") >= 0 && this.entity.contractType.toUpperCase().indexOf("NET PROCEEDS") < 0 && this.entity.contractType.toUpperCase().indexOf(ContractTypes.Bonus) < 0 && this.entity.contractType.toUpperCase().indexOf("ACCT") < 0 && this.entity.contractType.toUpperCase().indexOf("BREAK") < 0) {
            if (!localStorageValues.ctype)
                localStorage.setItem("setupContractStmtWizard", JSON.stringify({ "wizardType": localStorageValues.wizardType, "contractId": localStorageValues.contractId, "ctype": ContractTypes.Gross }));
            this.localvariables.disableGrossTemplate = false;
            this.dropdownArray.push("GrossTemplate");
        }
        else if (this.entity.contractType.toUpperCase().indexOf("GROSS PROCEEDS") < 0 && this.entity.contractType.toUpperCase().indexOf("NET PROCEEDS") >= 0 && this.entity.contractType.toUpperCase().indexOf(ContractTypes.Bonus) < 0 && this.entity.contractType.toUpperCase().indexOf("ACCT") < 0 && this.entity.contractType.toUpperCase().indexOf("BREAK") < 0) {
            if (!localStorageValues.ctype)
                localStorage.setItem("setupContractStmtWizard", JSON.stringify({ "wizardType": localStorageValues.wizardType, "contractId": localStorageValues.contractId, "ctype": ContractTypes.Net }));
            this.localvariables.disableNetTemplate = false;
            this.dropdownArray.push("Net");
        }
        else if (this.entity.contractType.toUpperCase().indexOf(ContractTypes.Bonus) >= 0) {
            if (!localStorageValues.ctype)
                localStorage.setItem("setupContractStmtWizard", JSON.stringify({ "wizardType": localStorageValues.wizardType, "contractId": localStorageValues.contractId, "ctype": ContractTypes.Bonus }));
            this.localvariables.disableGrossTemplate = false;
            this.localvariables.disableFeeTemplate = false;
            this.dropdownArray.push("GrossTemplate");
        }
        else if (this.entity.contractType.toUpperCase().indexOf("GROSS PROCEEDS") >= 0 && this.entity.contractType.toUpperCase().indexOf("BREAK") >= 0) {
            if (!localStorageValues.ctype)
                localStorage.setItem("setupContractStmtWizard", JSON.stringify({ "wizardType": localStorageValues.wizardType, "contractId": localStorageValues.contractId, "ctype": ContractTypes.Breakeven }));
            this.localvariables.disableGrossTemplate = false;
            this.localvariables.disableBreakEvenTempGros = false;
            this.localvariables.disableNumberBreak = false;
            this.localvariables.disableRolling = false;
            this.dropdownArray.push("rolling");
            if (this.entity.contractType.toUpperCase().indexOf("ROLLING") > 0) {
                this.localvariables.disableFixed = true;
            }
            else {
                this.localvariables.disableFixed = false;
                this.dropdownArray.push("Fixed");
            }
            this.dropdownArray = this.dropdownArray.concat(["breakEven", "GrossTemplate"]);
        }
        else if (this.entity.contractType.toUpperCase().indexOf("ACCT") >= 0) {
            if (!localStorageValues.ctype)
                localStorage.setItem("setupContractStmtWizard", JSON.stringify({ "wizardType": localStorageValues.wizardType, "contractId": localStorageValues.contractId, "ctype": ContractTypes.AGBreakeven }));
            this.localvariables.disableGrossTemplate = false;
            this.localvariables.disableNumberBreak = false;
            this.dropdownArray.push("rolling");
            if (this.entity.contractType.toUpperCase().indexOf("ROLLING") > 0) {
                this.localvariables.disableFixed = true;
            }
            else {
                this.localvariables.disableFixed = false;
                this.dropdownArray.push("Fixed");
            }
            this.dropdownArray = this.dropdownArray.concat(["GrossTemplate"]);
        }
        else {
            if (!localStorageValues.ctype)
                localStorage.setItem("setupContractStmtWizard", JSON.stringify({ "wizardType": localStorageValues.wizardType, "contractId": localStorageValues.contractId, "ctype": ContractTypes.Other }));
            this.localvariables.disableFeeTemplate = true;
            this.showMessage("Wizard does not currently support this contract type");
        }
    }

    private setContrcatType() {
        var localStorageValues = JSON.parse(localStorage.getItem("setupContractStmtWizard"));
        if (!this.entity && !this.entity.contractType) {
            this.localvariables.disableFeeTemplate = true;
            this.showMessage("Wizard does not currently support this contract type");
            return;
        }
        else if (this.entity.contractType.toUpperCase().indexOf("GROSS PROCEEDS") >= 0 && this.entity.contractType.toUpperCase().indexOf("NET PROCEEDS") < 0 && this.entity.contractType.toUpperCase().indexOf(ContractTypes.Bonus) < 0 && this.entity.contractType.toUpperCase().indexOf("ACCT") < 0 && this.entity.contractType.toUpperCase().indexOf("BREAK") < 0) {
            if (!localStorageValues.ctype)
                localStorage.setItem("setupContractStmtWizard", JSON.stringify({ "wizardType": localStorageValues.wizardType, "contractId": localStorageValues.contractId, "ctype": ContractTypes.Gross }));
        }
        else if (this.entity.contractType.toUpperCase().indexOf("GROSS PROCEEDS") < 0 && this.entity.contractType.toUpperCase().indexOf("NET PROCEEDS") >= 0 && this.entity.contractType.toUpperCase().indexOf(ContractTypes.Bonus) < 0 && this.entity.contractType.toUpperCase().indexOf("ACCT") < 0 && this.entity.contractType.toUpperCase().indexOf("BREAK") < 0) {
            if (!localStorageValues.ctype)
                localStorage.setItem("setupContractStmtWizard", JSON.stringify({ "wizardType": localStorageValues.wizardType, "contractId": localStorageValues.contractId, "ctype": ContractTypes.Net }));
        }
        else if (this.entity.contractType.toUpperCase().indexOf(ContractTypes.Bonus) >= 0) {
            if (!localStorageValues.ctype)
                localStorage.setItem("setupContractStmtWizard", JSON.stringify({ "wizardType": localStorageValues.wizardType, "contractId": localStorageValues.contractId, "ctype": ContractTypes.Bonus }));
        }
        else if (this.entity.contractType.toUpperCase().indexOf("GROSS PROCEEDS") >= 0 && this.entity.contractType.toUpperCase().indexOf("BREAK") >= 0) {
            if (!localStorageValues.ctype)
                localStorage.setItem("setupContractStmtWizard", JSON.stringify({ "wizardType": localStorageValues.wizardType, "contractId": localStorageValues.contractId, "ctype": ContractTypes.Breakeven }));
        }
        else if (this.entity.contractType.toUpperCase().indexOf("ACCT") >= 0) {
            if (!localStorageValues.ctype)
                localStorage.setItem("setupContractStmtWizard", JSON.stringify({ "wizardType": localStorageValues.wizardType, "contractId": localStorageValues.contractId, "ctype": ContractTypes.AGBreakeven }));
        }
        else {
            if (!localStorageValues.ctype)
                localStorage.setItem("setupContractStmtWizard", JSON.stringify({ "wizardType": localStorageValues.wizardType, "contractId": localStorageValues.contractId, "ctype": ContractTypes.Other }));
            this.localvariables.disableFeeTemplate = true;
            this.showMessage("Wizard does not currently support this contract type");
        }
    }

    private fillAutoComplete() {
        this.getStatementTypeList();
        this.getFeeTemplateTypeList();
    }

    private fillTVAutoComplete() {
        this.getTemplateTypeList();
        this.getFeeTemplateTypeList();
    }

    private getPresentationTemplateList() {
        this.autoService.GetListItemData({ itemValue: this.entity.wizardId }, "GetPresentationTemplateList").subscribe(result => {
            this.presentationTemplateData = result.json().length > 0 ? result.json() : null;
            if (this.presentationTemplateData && this.presentationTemplateData[0].itemValue) {
                this.wizardOptionsData = [{ itemValue: 'SER', itemData: 'Add a Series' },
                { itemValue: 'SEA', itemData: 'Add a Season' },
                { itemValue: 'OTH', itemData: 'Other' }]
            }
        }, errData => { });
    }

    private getTemplateTypeList() {
        this.autoService.GetListItemData({ itemValue: this.entity.contractId }, "GetTemplateList").subscribe(result => {
            this.templateData = result.json();
            this.postSelectedRecord();
        }, errData => { });
    }

    private getLocalStorage() {
        let selectedContract = JSON.parse(localStorage.getItem('selectedContractGroup'));
        if (selectedContract) {
            this.entity.contractId = this.localvariables.contractId = selectedContract.contractId;
            this.entity.contractType = this.localvariables.contractType = selectedContract.contractType;
            this.entity.numberOfBreak = this.localvariables.numberOfBreak = selectedContract.numberOfBreakevens;
            if (!JSON.parse(localStorage.getItem("setupContractStmtWizard")).contractId)
                localStorage.setItem("setupContractStmtWizard", JSON.stringify({ "contractId": this.entity.contractId }));
            this.getStmtWizardLocalStorage();
            this.setEntity();
            this.getExhibitType();
        }
        else
            this.onClickCancel();
    }

    private getFeeTemplateTypeList() {
        this.isLoading = true;
        this.autoService.GetListItemData({}, "GetFeeTemplateList").subscribe(result => {
            this.feeTemplateTypeData = result.json();
            if (this.entity.wizardType == "TV") {
                if (!this.entity.wizardId)
                    this.getTVCloneWizardId();
                else {
                    this.getGridSelectedRecord({ wizardId: this.entity.wizardId, wizardType: this.entity.wizardType });
                    this.getPresentationTemplateList();
                }
            }
            else {
                if (!this.entity.wizardId)
                    this.getCloneWizardId();
                else
                    this.getGridSelectedRecord({ wizardId: this.entity.wizardId, wizardType: this.entity.wizardType });
            }
            this.postSelectedRecord();
        }, errData => { });
    }

    private getCloneWizardId() {
        this.isLoading = true;
        this.service.GetData({ wizardType: this.entity.wizardType, contractId: this.entity.contractId }, this.controllerName, "GetCloneWizardId").subscribe(result => {
            this.message = result.json().message;
            if (this.message.status && result.json().entity.wizardId) {
                this.entity.wizardId = result.json().entity.wizardId;
                var localStorageValues = JSON.parse(localStorage.getItem("setupContractStmtWizard"));
                if (!localStorageValues.wizardId)
                    localStorage.setItem("setupContractStmtWizard", JSON.stringify({ "wizardType": localStorageValues.wizardType, "contractId": localStorageValues.contractId, "ctype": localStorageValues.ctype, "wizardId": this.entity.wizardId }));
                this.getGridSelectedRecord({ wizardId: this.entity.wizardId, wizardType: this.entity.wizardType });
            }
            else {
                this.setMultiProgressBar();
                this.entity.wizardId = null;
                this.entity.feeTemplateId = this.feeTemplateTypeData ? this.feeTemplateTypeData.filter(d => d.sort.toString() == "True")[0].itemValue : null;
                this.localvariables.selectedFeeTemplateTypeData = this.getItemDataFromContainer(this.feeTemplateTypeData, this.entity.feeTemplateId);
                this.isLoading = false;
            }
        }, errData => { this.isLoading = false });
    }

    private getTVCloneWizardId() {
        this.isLoading = true;
        if (!this.localvariables.reloadInd) {
            this.service.GetData({ wizardType: this.entity.wizardType, contractId: this.entity.contractId }, this.controllerName, "GetCloneWizardId").subscribe(result => {
                this.message = result.json().message;
                if (this.message.status && result.json().entity.wizardId) {
                    this.entity.wizardId = result.json().entity.wizardId;
                    var localStorageValues = JSON.parse(localStorage.getItem("setupContractStmtWizard"));
                    if (!localStorageValues.wizardId)
                        localStorage.setItem("setupContractStmtWizard", JSON.stringify({ "wizardType": localStorageValues.wizardType, "contractId": localStorageValues.contractId, "ctype": localStorageValues.ctype, "wizardId": this.entity.wizardId }));
                    this.getGridSelectedRecord({ wizardId: this.entity.wizardId, wizardType: this.entity.wizardType });
                    this.getPresentationTemplateList();
                }
                else {
                    this.setMultiProgressBar();
                    this.entity.wizardId = null;
                    this.entity.stmtWizardTVAssignTemplatesEntity.stmtDescription = "Presentation";
                    this.isLoading = false;
                }
            }, errData => { this.isLoading = false });
        }
        else {
            this.entity.stmtWizardTVAssignTemplatesEntity.stmtDescription = "Presentation";
            this.onWizardOptionsChange(this.entity.stmtWizardTVAssignTemplatesEntity.tvOptionCode);
            this.isLoading = false;
        }
    }

    private getStatementTypeList() {
        this.dropdownArray.forEach(f => {
            switch (f) {
                case "Net":
                    this.tempStatementTypeList("N", this.entity.contractType.toUpperCase().trim() == ContractTypes.Bonus ? 1913 : 1609, "").
                        subscribe(result => {
                            this.netTemplateTypeData = result.json();
                        }, error => { });
                    break;
                case "GrossTemplate":
                    this.tempStatementTypeList("G", this.entity.contractType.toUpperCase().trim() == ContractTypes.Bonus ? 1913 : 1609, "").
                        subscribe(result => { this.grossTemplateTypeData = result.json() }, error => { });
                    break;
                case "Fixed": this.tempStatementTypeList("N", 1617, "F").
                    subscribe(result => { this.fixedTypeData = result.json() }, error => { });
                    break;
                case "breakEven": this.tempStatementTypeList("G", 1617, "").
                    subscribe(result => { this.breakEvenTempGrosData = result.json() }, error => { });
                    break;
                case "rolling": this.tempStatementTypeList("N", 1617, "R").
                    subscribe(result => { this.rollingTypeData = result.json() }, error => { });
                    break;
                default:
                    break;
            }
            this.postSelectedRecord();
        })
    }

    private tempStatementTypeList(flag: string, statementCategoryCode: number, fixedRollingIndicator: string): Observable<any> {
        return this.autoService.GetListItemData(
            {
                contractId: this.entity.contractId,
                flag: flag,
                statementCategoryCode: statementCategoryCode,
                fixedRollingIndicator: fixedRollingIndicator
            }, "GetTempStatementList");
    }

    public postSelectedRecord() {
        this.getStmtWizardLocalStorage();
        this.setEntity();
        if (this.entity.wizardType == "TV") {
            if (!this.localvariables.reloadInd) {
                this.localvariables.selectedWizardOption = this.getItemData(this.wizardOptionsData, this.entity.stmtWizardTVAssignTemplatesEntity.tvOptionCode, null);
                this.localvariables.selectedSeasonTemplate = this.getItemData(this.templateData, this.entity.stmtWizardTVAssignTemplatesEntity.tvSeasonTemplateId, null);
                this.localvariables.selectedSummaryTemplate = this.getItemData(this.templateData, this.entity.stmtWizardTVAssignTemplatesEntity.tvSummaryTemplateId, null);
            }
            else {
                this.localvariables.selectedSummaryTemplate = this.localvariables.selectedSeasonTemplate = this.entity.stmtWizardTVAssignTemplatesEntity.numberOfSummaryStmts = this.entity.stmtWizardTVAssignTemplatesEntity.numberOfSeasonStmts = this.entity.stmtWizardTVAssignTemplatesEntity.tvSummaryTemplateId = this.entity.stmtWizardTVAssignTemplatesEntity.tvSeasonTemplateId = null;
            }
            this.localvariables.selectedPresentationTemplate = this.getItemData(this.templateData, this.entity.stmtWizardTVAssignTemplatesEntity.tvSeriesTemplateId, null);
            this.localvariables.selectedFeeTemplateTypeData = this.getItemDataFromContainer(this.feeTemplateTypeData, this.entity.stmtWizardTVAssignTemplatesEntity.feeTemplateId);
        }
        else {
            this.localvariables.selectedFeeTemplateTypeData = this.getItemDataFromContainer(this.feeTemplateTypeData, this.entity.feeTemplateId);
            this.localvariables.selectedNetTemplateTypeData = this.getItemDataFromContainer(this.netTemplateTypeData, this.entity.netTemplateId);
            this.localvariables.selectedBreakEvenTempGrosData = this.getItemDataFromContainer(this.breakEvenTempGrosData, this.entity.breakEvenGrossTemplateId);
            this.localvariables.selectedFixedData = this.getItemDataFromContainer(this.fixedTypeData, this.entity.breakEvenNetFixedTemplateId);
            this.localvariables.selectedRollingData = this.getItemDataFromContainer(this.rollingTypeData, this.entity.breakEvenNetRollingTemplateId);
            this.localvariables.selectedGrossTemplateData = this.getItemDataFromContainer(this.grossTemplateTypeData, this.entity.grossTemplateId);
            this.entity.numberOfBreak = this.localvariables.numberOfBreak;
            var localStorageValues = JSON.parse(localStorage.getItem("setupContractStmtWizard"));
            if (!localStorageValues.breakEvenNetFixedTemplateId || !localStorageValues.breakEvenNetRollingTemplateId)
                localStorage.setItem("setupContractStmtWizard", JSON.stringify({ "wizardType": localStorageValues.wizardType, "contractId": localStorageValues.contractId, "ctype": localStorageValues.ctype, "wizardId": localStorageValues.wizardId, "breakevenFixedId": this.entity.breakEvenNetFixedTemplateId, "breakevenRollingId": this.entity.breakEvenNetRollingTemplateId }));
            this.getStmtWizardLocalStorage();
            this.setEntity();
            this.entity.statementDesc = (this.entity.ctype.toUpperCase().indexOf(ContractTypes.Bonus) >= 0) ? "Bonus Only" : (this.entity.statementDesc ? this.entity.statementDesc : "Summary");
        }
        this.setMultiProgressBar();
    }

    private onNetTemplateChange(value) {
        this.entity.netTemplateId = value;
        this.localvariables.selectedNetTemplateTypeData = this.getItemDataFromContainer(this.netTemplateTypeData, value);
    }

    private onGrossTemplateChange(value) {
        this.entity.grossTemplateId = value;
        this.localvariables.selectedGrossTemplateData = this.getItemDataFromContainer(this.grossTemplateTypeData, value);
    }

    private onBreakEvenTempGrosChange(value) {
        this.entity.breakEvenGrossTemplateId = value;
        this.localvariables.selectedBreakEvenTempGrosData = this.getItemDataFromContainer(this.breakEvenTempGrosData, value);
    }

    private onFixedChange(value) {
        this.entity.breakEvenNetFixedTemplateId = value;
        this.localvariables.selectedFixedData = this.getItemDataFromContainer(this.fixedTypeData, value);
    }

    private onRollingChange(value) {
        this.entity.breakEvenNetRollingTemplateId = value;
        this.localvariables.selectedRollingData = this.getItemDataFromContainer(this.rollingTypeData, value);
    }

    private onFeeTemplateChange(value) {
        this.entity.stmtWizardTVAssignTemplatesEntity.feeTemplateId = this.entity.feeTemplateId = value;
        this.localvariables.selectedFeeTemplateTypeData = this.getItemDataFromContainer(this.feeTemplateTypeData, value);
    }

    private onClickNext() {
        this.entity.deleteAllIndicator = 0;
        this.entity.Flag = this.ActionFlags.Update;
        if (this.entity.wizardType == "TV") {
            this.entity.stmtWizardTVAssignTemplatesEntity.tvOptionCode = this.localvariables.tvOptionCode;
            if (!this.validateTVForm())
                return false;
            else
                this.onClickSaveRecord(this.entity);
        }
        else {
            this.entity.contractType = this.localvariables.contractType;
            this.getStmtWizardLocalStorage();
            this.setEntity();
            if (this.entity.contractType.toUpperCase().indexOf(ContractTypes.Breakeven) >= 0 || this.entity.contractType.toUpperCase().indexOf(ContractTypes.AGBreakeven) >= 0) {
                if (!this.localvariables.selectedFixedData && !this.localvariables.selectedRollingData) {
                    this.showMessage('Please select at least one among Fixed and Rolling templates').subscribe(result => {
                        this.setFocusAfterValidation("fixed");
                    });
                    return false;
                }
            }
            this.onClickSaveRecord(this.entity);
        }
    }

    public postInsertUpdateGrid() {
        this.setEntity();
        this.entity.wizardId = this.message.primaryKey;
        if (this.entity.wizardType == "TV") {
            var localStorageValues = JSON.parse(localStorage.getItem("setupContractStmtWizard"));
            if (!localStorageValues.breakEvenNetFixedTemplateId || !localStorageValues.breakEvenNetRollingTemplateId || !localStorageValues.grossTemplateId || !localStorageValues.netTemplateId)
                localStorage.setItem("setupContractStmtWizard", JSON.stringify({ "wizardType": localStorageValues.wizardType, "contractId": localStorageValues.contractId, "ctype": localStorageValues.ctype, "wizardId": this.entity.wizardId, "breakevenFixedId": this.entity.breakEvenNetFixedTemplateId, "breakevenRollingId": this.entity.breakEvenNetRollingTemplateId, "grossTemplateId": this.entity.grossTemplateId, "netTemplateId": this.entity.netTemplateId }));
            this.onNextClick('/participation/setup-contract-stmt-tv', this.globalSettings, this.zone);
        }
        else {
            var localStorageValues = JSON.parse(localStorage.getItem("setupContractStmtWizard"));
            if (!localStorageValues.breakEvenNetFixedTemplateId || !localStorageValues.breakEvenNetRollingTemplateId || !localStorageValues.grossTemplateId || !localStorageValues.netTemplateId)
                localStorage.setItem("setupContractStmtWizard", JSON.stringify({ "wizardType": localStorageValues.wizardType, "contractId": localStorageValues.contractId, "ctype": localStorageValues.ctype, "wizardId": this.entity.wizardId, "breakevenFixedId": this.entity.breakEvenNetFixedTemplateId, "breakevenRollingId": this.entity.breakEvenNetRollingTemplateId, "grossTemplateId": this.entity.grossTemplateId, "netTemplateId": this.entity.netTemplateId }));
            let ctype = this.entity.ctype;
            if (ctype == ContractTypes.Gross || ctype == ContractTypes.Breakeven || ctype == ContractTypes.AGBreakeven) {
                this.onNextClick('/participation/setup-contract-gross-stmt-terms', this.globalSettings, this.zone);
            }
            else if (ctype == ContractTypes.Net) {
                this.onNextClick('/participation/setup-contract-net-stmt-terms', this.globalSettings, this.zone);
            }
            else if (ctype == ContractTypes.Bonus) {
                this.onNextClick('/participation/setup-contract-bonus-list', this.globalSettings, this.zone);
            }
        }
    }

    private checkFormValid() {
        if (this.entity.wizardType && this.entity.wizardType == "TV") {
            if (!this.localvariables.selectedWizardOption || !this.localvariables.selectedPresentationTemplate || !this.entity.stmtWizardTVAssignTemplatesEntity.stmtDescription || !this.entity.stmtWizardTVAssignTemplatesEntity.feeTemplateId)
                return true;
            if (this.entity.stmtWizardTVAssignTemplatesEntity.tvOptionCode != "OTH") {
                if (!this.entity.stmtWizardTVAssignTemplatesEntity.numberOfSeasonStmts || !this.localvariables.selectedSeasonTemplate)
                    return true;
            }
        }
        else {
            if (!localStorage.getItem('selectedContractGroup'))
                return true;
            if ((!this.localvariables.disableGrossTemplate && !this.entity.grossTemplateId)
                || (!this.localvariables.disableNetTemplate && !this.entity.netTemplateId)
                || (!this.localvariables.disableNumberBreak && !this.entity.numberOfBreak)
                || (!this.localvariables.disableBreakEvenTempGros && !this.entity.breakEvenGrossTemplateId)
                || (!this.localvariables.disableFeeTemplate && !this.entity.feeTemplateId)
                || (!this.entity.statementDesc))
                return true;
        }
        return false;
    }

    private onClickCancel() {
        localStorage.removeItem("setupContractStmtWizard");
        this.stmtWizardDetails = null;
        this.onBackClick('/participation/setup-contract', this.globalSettings, this.zone);
    }

    private onWizardOptionsChange(value) {
        this.localvariables.reloadInd = true;
        this.localvariables.tvOptionCode = value;
        this.entity.stmtWizardTVAssignTemplatesEntity.tvOptionCode = value;
        this.localvariables.selectedWizardOption = this.getItemData(this.wizardOptionsData, value, null);
        if (this.entity.wizardId) {
            this.getGridSelectedRecord({ wizardId: this.entity.wizardId, wizardType: this.entity.wizardType });
            this.getPresentationTemplateList();
        }
        switch (value) {
            case "SER":
                this.localvariables.seasonRequired = true;
                this.localvariables.disableNumberOfSummaryStmts = this.localvariables.disableSummaryTemplate = this.localvariables.disableNumberOfSeasonStmts = this.localvariables.disableSeasonTemplate = false;
                break;
            case "SEA":
                this.localvariables.seasonRequired = true;
                if (this.localvariables.reloadInd) {
                    this.onPresentationTemplateChange(this.presentationTemplateData[0].itemValue);
                    this.entity.stmtWizardTVAssignTemplatesEntity.stmtDescription = this.presentationTemplateData[0].itemData;
                }
                this.localvariables.disableNumberOfSummaryStmts = this.localvariables.disableSummaryTemplate = this.localvariables.disableNumberOfSeasonStmts = this.localvariables.disableSeasonTemplate = false;
                break;
            case "OTH":
                this.localvariables.disableNumberOfSummaryStmts = this.localvariables.disableSummaryTemplate = this.localvariables.disableNumberOfSeasonStmts = this.localvariables.disableSeasonTemplate = true;
                this.localvariables.seasonRequired = false;
                break;
        }
    }

    private onPresentationTemplateChange(value) {
        this.localvariables.selectedPresentationTemplate = this.getItemData(this.templateData, value, null);
        this.entity.stmtWizardTVAssignTemplatesEntity.tvSeriesTemplateId = value;
    }

    private onSummaryTemplateChange(value) {
        this.localvariables.selectedSummaryTemplate = this.getItemData(this.templateData, value, null);
        this.entity.stmtWizardTVAssignTemplatesEntity.tvSummaryTemplateId = value;
    }

    private onSeasonTemplateChange(value) {
        this.localvariables.selectedSeasonTemplate = this.getItemData(this.templateData, value, null);
        this.entity.stmtWizardTVAssignTemplatesEntity.tvSeasonTemplateId = value;
    }

    private validateTVForm() {
        if (this.entity.stmtWizardTVAssignTemplatesEntity.tvOptionCode != "OTH") {
            if ((this.entity.stmtWizardTVAssignTemplatesEntity.numberOfSummaryStmts && !this.localvariables.selectedSummaryTemplate)) {
                this.showMessage('Either provide values for both Season Summary Number and Template or leave them blank. Cannot select one and leave the other one blank').subscribe(result => {
                    this.setFocusAfterValidation("template");
                });
                return false;
            }
            if ((!this.entity.stmtWizardTVAssignTemplatesEntity.numberOfSummaryStmts && this.localvariables.selectedSummaryTemplate)) {
                this.showMessage('Either provide values for both Season Summary Number and Template or leave them blank. Cannot select one and leave the other one blank').subscribe(result => {
                    this.setFocusAfterValidation("numberOfSummaryStmts");
                });
                return false;
            }
            if (this.entity.stmtWizardTVAssignTemplatesEntity.numberOfSummaryStmts == 0) {
                this.showMessage('Season Summary Number should be more than or equal to 1').subscribe(result => {
                    this.setFocusAfterValidation("numberOfSummaryStmts");
                });
                return false;
            }
            if (this.entity.stmtWizardTVAssignTemplatesEntity.numberOfSeasonStmts == 0) {
                this.showMessage('Season Number should be more than or equal to 1').subscribe(result => {
                    this.setFocusAfterValidation("numberOfSeasonStmts");
                });
                return false;
            }
        }
        return true;
    }
}

class StmtWizardTVAssignTemplatesEntity {
    tvOptionCode: number;
    tvSeriesTemplateId: number;
    stmtDescription: string;
    numberOfSummaryStmts: number;
    tvSummaryTemplateId: number;
    numberOfSeasonStmts: number;
    tvSeasonTemplateId: number;
}

class Entity {
    feeTemplateId: number;
    grossTemplateId: number;
    netTemplateId: number;
    wizardId: number;
    statementDesc: string;
    breakEvenGrossTemplateId: number;
    breakEvenNetFixedTemplateId: number;
    breakEvenNetRollingTemplateId: number;
    contractId: number;
    deleteAllIndicator: number;
    numberOfBreak: number;
    Flag: number;
    contractType: string;
    ctype: string;
    load: string;
    breakevenFixedId: number;
    breakevenRollingId: number;
    wizardType: string;
    wizardTVStmtId: number;
    stmtWizardTVAssignTemplatesEntity: StmtWizardTVAssignTemplatesEntity = new StmtWizardTVAssignTemplatesEntity();
}

class LocalVariables {
    selectedFeeTemplateTypeData: string;
    selectedNetTemplateTypeData: string;
    selectedGrossTemplateData: string;
    selectedRollingData: string;
    selectedFixedData: string;
    selectedBreakEvenTempGrosData: string;
    disableGrossTemplate: boolean = true;
    disableNetTemplate: boolean = true;
    disableBreakEvenTempGros: boolean = true;
    disableFixed: boolean = true;
    disableRolling: boolean = true;
    disableFeeTemplate: boolean = true;
    disableNumberBreak: boolean = true;
    contractId: number;
    contractType: number;
    numberOfBreak: number;
    selectedWizardOption: string;
    selectedSeasonTemplate: string;
    selectedSummaryTemplate: string;
    disableNumberOfSummaryStmts: boolean = false;
    disableSummaryTemplate: boolean = false;
    disableNumberOfSeasonStmts: boolean = false;
    disableSeasonTemplate: boolean = false;
    seasonRequired: boolean;
    selectedPresentationTemplate: string;
    reloadInd: boolean = false;
    tvOptionCode: string;
}