import { Component, ViewContainerRef, Router, NgZone } from '../../angular.component';
import { BaseComponent, ItemData } from '../../common/base.component';
import { ParisDBService, AuthenticationService } from '../../../../providers/providers.component';
import { DialogService } from '../../kendo.component';
import { GlobalSettings } from '../../../config/global-settings';
import { ToastsManager, ToastOptions } from 'ng2-toastr/ng2-toastr';
import { UserMessages, ToasterType } from "../../common/constants";
import { AutocompleteService } from "../../../../providers/AutocompleteService";
import { Observable } from "rxjs/Observable";
import { forkJoin } from "rxjs/observable/forkJoin";
import { Injectable } from "@angular/core";
import { StatementWizardBase, ContractTypes } from './stmtwizardbase.component';

@Component({
    selector: 'stmtwizardroyaltyrateoverride',
    templateUrl: './stmtwizardroyaltyrateoverride.component.html',
    host: { '(window:resize)': 'onWindowResize($event)' }
})

export class StmtWizardRoyaltyRateOverrideComponent extends StatementWizardBase {
    private localvariables: LocalVariables;
    private formatTypeData: Array<ItemData>;
    private categoryTypeData: Array<ItemData>;
    private mySelection: Object[] = [];
    private glIndicator: number;
    private royaltyRateWizardEntity: RoyaltyRateWizardEntity = new RoyaltyRateWizardEntity();
    private flyoffType: FlyOffEnum;
    private isOpenSearch: boolean;
    private listItems: any;

    constructor(public _router1: Router, public autoService: AutocompleteService, public aservice: AuthenticationService, public _message: DialogService, public toastr: ToastsManager, public vcr: ViewContainerRef, public toastrOptions: ToastOptions, public globalSettings: GlobalSettings, public service: ParisDBService, public zone: NgZone) {
        super(_router1, aservice, _message, toastr, vcr, toastrOptions, service, zone);
        this.entity = new Entity();
        this.localvariables = new LocalVariables();
        this.config.selectable.mode = "multiple";
    }

    ngOnInit() {
        this.overrideActualAccessControl(false, false, false);
        this.setWindowAccessId(this.globalSettings);
        this.isLoading = true;
        this.getStmtWizardLocalStorage();
        this.setEntity();
        forkJoin(this.getFormatTypeList(), this.getCategoryTypeList(), this.getRoyaltyOverride()).subscribe(results => {
            this.fillAutoComplete(results.slice(0, 2));
            this.processRoyaltyOverrideData(results[2]);
        },
            error => {
                this.isLoading = false;
            });
        if (this.entity.wizardType == "TV") {
            this.getTVWizardId();
        }
        else
            this.getGridData({ wizardId: this.entity.wizardId });
        this.setMultiProgressBar();
    }

    ngDoCheck() {
        this.SetSpliterHeight(window.innerHeight - this.naturalSrce);
        this.windowCurrentHeight = window.innerHeight;
        this.config.height = this.setGridViewHeight(50);
    }

    private getNaturalSourceHeight(e) {
        this.naturalSrce = e;
    }

    public postWizardTVStmt() {
        this.setEntity();
        this.getTemplateStmtId();
        this.getGridData(this.entity);
    }

    private setMultiProgressBar() {
        if (this.entity.wizardType == "TV")
            this.listItems = this.getMultiStateProgressBarList("TV", 4);
        else if (this.entity.ctype == ContractTypes.Gross)
            this.listItems = this.getMultiStateProgressBarList(ContractTypes.Gross, 3);
        else if (this.entity.ctype == ContractTypes.Net)
            this.listItems = this.getMultiStateProgressBarList(ContractTypes.Net, 3);
        else if ((this.entity.ctype == ContractTypes.Breakeven || this.entity.ctype == ContractTypes.AGBreakeven) && ((this.entity.breakevenFixedId && !this.entity.breakevenRollingId) || (!this.entity.breakevenFixedId && this.entity.breakevenRollingId)))
            this.listItems = this.getMultiStateProgressBarList("BREAKEVENFixedOrRolling", 4);
        else if ((this.entity.ctype == ContractTypes.Breakeven || this.entity.ctype == ContractTypes.AGBreakeven) && (this.entity.breakevenFixedId && this.entity.breakevenRollingId))
            this.listItems = this.getMultiStateProgressBarList("BREAKEVENFixedAndRolling", 5);
    }

    private getTemplateStmtId() {
        this.service.GetData({ WizardTVStmtId: this.entity.wizardTVStmtId }, this.controllerName, "GetTVRoyaltyOverrideTemplateId").subscribe(result => {
            if (result.json().message.status && result.json().entity) {
                this.setEntity();
                this.entity.statementId = result.json().entity.templateStmtId;
            }
            else {
                this.showMessage(result.json().message.lastUserMessage);
            }
        },
            errData => { this.isLoading = false; });
    }

    private getFormatTypeList(): Observable<any> {
        return this.autoService.GetListItemData({ itemData: "HV_FORMAT", itemValue: 1 }, "GetSystemCodeListCommonCode");
    }

    private getCategoryTypeList(): Observable<any> {
        return this.autoService.GetListItemData({ itemData: "HV_CATEGORY" }, "GetSystemCodesList");
    }

    private processRoyaltyOverrideData(result) {
        if (result.json().message.status) {
            this.royaltyRateWizardEntity = result.json().entity;
            if (this.royaltyRateWizardEntity.homeVideoFormatCode)
                this.localvariables.selectedFormat = this.getItemData(this.formatTypeData, this.royaltyRateWizardEntity.homeVideoFormatCode);
            else {
                let data = this.formatTypeData.find(d => d.itemData.toUpperCase() == "UNIVERSAL OLD");
                if (data) {
                    this.royaltyRateWizardEntity.homeVideoFormatCode = parseInt(data[0].itemValue);
                    this.localvariables.selectedFormat = data[0].itemData;
                }
                else {
                    this.royaltyRateWizardEntity.homeVideoFormatCode = this.getFirstItemValueFromContainer(this.formatTypeData);
                    this.localvariables.selectedFormat = this.getFirstItemDataFromContainer(this.formatTypeData);
                }
            }
            if (this.royaltyRateWizardEntity.firstTimeLoad == "Y") {
                [this.royaltyRateWizardEntity.sellThru, this.royaltyRateWizardEntity.rental] = [20, 20];
            }
            [this.localvariables.initialSellPercent, this.localvariables.initialRental] = [this.royaltyRateWizardEntity.sellThru, this.royaltyRateWizardEntity.rental]
        }
    }

    private getRoyaltyOverride(): Observable<any> {
        return this.service.GetData(this.entity, this.controllerName, "GetRoyaltyOverride");
    }

    private updateRoyaltyOverride() {
        this.royaltyRateWizardEntity.wizardType = this.entity.wizardType;
        this.royaltyRateWizardEntity.wizardId = this.entity.wizardId;
        this.royaltyRateWizardEntity.wizardTVStmtId = this.entity.wizardTVStmtId;
        this.isLoading = true;
        this.service.PostData(this.royaltyRateWizardEntity, this.controllerName, "UpdateRoyaltyOverride").subscribe(result => {
            this.message = result.json();
            this.isLoading = false;
            if (this.message.status) {
                this.showToastrMessage(this.message.lastUserMessage, '', ToasterType.Success);
                this.postUpdateRoyaltyWizard()
            }
            else {
                this.showMessage(this.message.lastUserMessage, UserMessages.showMessageTitle);
            }
        },
            error => { this.isLoading = false; });
    }

    private fillAutoComplete(results: Array<any>) {
        this.formatTypeData = results[0].json();
        this.categoryTypeData = results[1].json();
    }

    private onCategoryTypeChange(value) {
        this.localvariables.selectedHomeVideoCategoryData = this.getItemData(this.categoryTypeData, value);
        this.entity.homeVideoCategoryCode = value;
    }

    private onFormatTypeChange(value) {
        this.localvariables.selectedFormat = this.getItemData(this.formatTypeData, value);
        this.royaltyRateWizardEntity.homeVideoFormatCode = value;
    }

    private onMultiselect(selectedItems) {
        this.mySelection = selectedItems;
    }

    public postLoadGridData() {
        this.mySelection = [];
        let j: number = 0;
        for (var i = 1; i <= this.GridResult.length; i++) {
            if (this.GridResult[i - 1].defaultIndicator == true) {
                this.mySelection[j] = this.GridResult[i - 1];
                j++;
            }
        }
    }

    public postonSelectGridRow(e) {
        this.processRowSelection(e);
    }

    public postonDoubleClickGridRow(e) {
        this.processRowSelection(e);
    }

    private processRowSelection(e) {
        this.setEntity();
        this.getGridSelectedRecord({ wizardType: this.entity.wizardType, wizardId: this.entity.wizardId, itemCode: e.dataItem.itemCode, wizardTVStmtId: this.entity.wizardTVStmtId });
    }

    public postSelectedRecord() {
        this.setEntity();
        if (this.entity) {
            this.localvariables.selectedHomeVideoCategoryData = this.getItemData(this.categoryTypeData, this.entity.homeVideoCategoryCode);
        }
    }

    private onClickSelectContractItem() {
        this.isOpenSearch = true;
        this.flyoffType = FlyOffEnum.ContractItemSearch;
        this.glIndicator = 0;
    }

    private onClickSelectGLItem() {
        this.isOpenSearch = true;
        this.flyoffType = FlyOffEnum.GLItemSearch;
        this.glIndicator = 1;
    }

    private closeSearch() {
        this.isOpenSearch = false;
    }

    private onDblClickGLItemRow(e) {
        this.setItemCode(e);
        this.flyoffType == FlyOffEnum.ContractItemSearch ? this.entity.contractItemCode = this.localvariables.selectedGLItemCode : this.entity.glItemCode = this.localvariables.selectedGLItemCode;
        this.closeSearch();
    }

    private onSelGLItemRow(e) {
        this.setItemCode(e);
    }

    private setItemCode(e) {
        this.localvariables.selectedGLItemCode = this.flyoffType == FlyOffEnum.ContractItemSearch ? e.dataItem.statementItemCode : e.dataItem.itemCode;
    }

    private onClickFlyoffOk() {
        if (!this.localvariables.selectedGLItemCode) {
            this.showMessage(UserMessages.okselectRecord);
            return;
        }
        this.flyoffType == FlyOffEnum.ContractItemSearch ? this.entity.contractItemCode = this.localvariables.selectedGLItemCode : this.entity.glItemCode = this.localvariables.selectedGLItemCode;
        this.localvariables.selectedGLItemCode = null;
        this.closeSearch();
    }

    private onClickAdd() {
        this.onClickAddRecord();
    }

    public postclickAddRecord() {
        this.entity.contractItemCode = this.entity.glItemCode = this.localvariables.selectedHomeVideoCategoryData = null;
    }

    private onClickUpdate() {
        if (this.mySelection.length == 0)
            this.showMessage(UserMessages.SelectRowFromGrid, UserMessages.showMessageTitle);
        else if (this.mySelection.length == 1) {
            this.selectedRow = {};
            this.selectedRow.dataItem = this.mySelection[0];
            this.onClickUpdateRecord();
            this.getGridSelectedRecord({ wizardType: this.entity.wizardType, wizardId: this.entity.wizardId, itemCode: this.selectedRow.dataItem.itemCode, wizardTVStmtId: this.entity.wizardTVStmtId });
        }
        else
            this.showMessage("Please select only one record to Edit");
    }

    private onClickDelete() {
        if (this.mySelection.length == 0)
            this.showMessage(UserMessages.SelectRowFromGrid, UserMessages.showMessageTitle);
        else if (this.mySelection.length == 1) {
            this.selectedRow = {};
            this.selectedRow.dataItem = this.mySelection[0];
            this.onClickDeleteRecord();
            this.getGridSelectedRecord({ wizardType: this.entity.wizardType, wizardId: this.entity.wizardId, itemCode: this.selectedRow.dataItem.itemCode, wizardTVStmtId: this.entity.wizardTVStmtId });
        }
        else
            this.showMessage("Please select only one record to Delete");
    }

    public postonDeleteGridRow() {
        this.setEntity();
        this.getGridData(this.entity);
    }

    private onClickSave() {
        if (this.checkValidForm()) {
            this.setEntity();
            this.onClickSaveRecord(this.entity);
        }
    }

    public postInsertUpdateGrid() {
        this.setEntity();
        this.getGridData(this.entity);
    }

    private onClickBack() {
        this.getStmtWizardLocalStorage();
        this.setEntity();
        var localStorageValues = JSON.parse(localStorage.getItem("setupContractStmtWizard"));
        if (this.entity.wizardType == "TV" || this.entity.ctype == ContractTypes.Gross) {
            this.onBackClick('/participation/setup-contract-gross-stmt-terms', this.globalSettings, this.zone);
        }
        else if (this.entity.ctype == ContractTypes.Net) {
            this.onBackClick('/participation/setup-contract-net-stmt-terms', this.globalSettings, this.zone);
        }
        else if (this.entity.ctype == ContractTypes.Breakeven || this.entity.ctype == ContractTypes.AGBreakeven) {
            if (this.entity.breakevenRollingId) {
                localStorage.setItem("setupContractStmtWizard", JSON.stringify({ "contractId": localStorageValues.contractId, "ctype": localStorageValues.ctype, "wizardId": localStorageValues.wizardId, "breakevenFixedId": localStorageValues.breakevenFixedId, "breakevenRollingId": localStorageValues.breakevenRollingId, "grossTemplateId": localStorageValues.grossTemplateId, "netTemplateId": localStorageValues.netTemplateId, "load": "R" }));
                this.onBackClick('/participation/setup-contract-net-stmt-terms/loadR', this.globalSettings, this.zone);
            }
            else {
                localStorage.setItem("setupContractStmtWizard", JSON.stringify({ "contractId": localStorageValues.contractId, "ctype": localStorageValues.ctype, "wizardId": localStorageValues.wizardId, "breakevenFixedId": localStorageValues.breakevenFixedId, "breakevenRollingId": localStorageValues.breakevenRollingId, "grossTemplateId": localStorageValues.grossTemplateId, "netTemplateId": localStorageValues.netTemplateId, "load": "F" }));
                this.onBackClick('/participation/setup-contract-net-stmt-terms/loadF', this.globalSettings, this.zone);
            }
        }
    }

    private onClickNext() {
        if (this.royaltyRateWizardEntity.rental && !this.numberRangeValidation(this.royaltyRateWizardEntity.rental, 0, 100, "Home Video - Rental"))
            return false;
        if (this.royaltyRateWizardEntity.sellThru && !this.numberRangeValidation(this.royaltyRateWizardEntity.sellThru, 0, 100, "Home Video - Sell Thru"))
            return false;
        this.setRentalSellChanged();
        if (this.mySelection && this.mySelection.length > 0) {
            this.royaltyRateWizardEntity.itemStr = "";
            this.royaltyRateWizardEntity.homeVideoCategoryStr = "";
            this.mySelection.forEach((value, index) => {
                let detail = value as Entity;
                if (index < this.mySelection.length - 1) {
                    this.royaltyRateWizardEntity.itemStr += detail.itemCode + "~";
                    this.royaltyRateWizardEntity.homeVideoCategoryStr += detail.homeVideoCategoryCode + "~";
                }
                else {
                    this.royaltyRateWizardEntity.itemStr += detail.itemCode;
                    this.royaltyRateWizardEntity.homeVideoCategoryStr += detail.homeVideoCategoryCode;
                }
            });
        }
        this.setEntity();
        this.updateRoyaltyOverride();
    }

    private setRentalSellChanged() {
        if (this.royaltyRateWizardEntity.firstTimeLoad == "Y")
            this.royaltyRateWizardEntity.sellPercentChanged = "Y";
        else if (this.localvariables.initialSellPercent != this.royaltyRateWizardEntity.sellThru)
            this.royaltyRateWizardEntity.sellPercentChanged = "Y";
        else
            this.royaltyRateWizardEntity.sellPercentChanged = "N";

        if (this.royaltyRateWizardEntity.firstTimeLoad == "Y")
            this.royaltyRateWizardEntity.rentPercentChanged = "Y";
        else if (this.localvariables.initialRental != this.royaltyRateWizardEntity.rental)
            this.royaltyRateWizardEntity.rentPercentChanged = "Y";
        else
            this.royaltyRateWizardEntity.rentPercentChanged = "N";
    }

    private postUpdateRoyaltyWizard() {
        this.setEntity();
        if (this.entity.wizardType == "TV") {
            this.onNextClick('/participation/setup-contract-break-part-share', this.globalSettings, this.zone);
        }
        if (this.entity.ctype == ContractTypes.Gross || this.entity.ctype == ContractTypes.Net) {
            this.onNextClick('/participation/setup-contract-break-part-share', this.globalSettings, this.zone);
        }
        else if (this.entity.ctype == ContractTypes.Breakeven || this.entity.ctype == ContractTypes.AGBreakeven) {
            this.onNextClick('/participation/setup-contract-breakeven', this.globalSettings, this.zone);
        }
    }

    private onClickCancel() {
        this.onCancelClick(this.entity.wizardId, this.entity.contractId, this.globalSettings, this.zone);
    }

    private checkValidForm() {
        if (this.entity.contractItemCode && this.entity.glItemCode) {
            this.showMessage("Cannot select both Contract and G/L Item").subscribe(result => {
                this.setFocusAfterValidation("glItemCode", "HTML");
            });
            return false;
        }
        return true;
    }

    public postClearFlyOffSearch(source) {
        this.localvariables.selectedGLItemCode = null;
        switch (source) {
            case "contractitem":
                this.entity.contractItemCode = null;
                break;
            case "glitem":
                this.entity.glItemCode = null;
                break;
            default: break;
        }
    }

    private closeChild() {
        this.close();
        if (this.selectedRow)
            this.onSelectGridRow(this.selectedRow);
    }

    GridModel = [{ field: 'itemCode', title: 'Item Code', width: 100, filterable: true },
    { field: 'statementItemDesc', title: 'Item Description', width: 100, filterable: true },
    { field: 'homeVideoCategory', title: 'HV Category', width: 100, filterable: true },
    { field: 'itemCategory', title: 'Item Category', width: 100, filterable: true }];
}

class Entity {
    homeVideoCategoryCode: number;
    itemCode: string
    contractItemCode: string
    glItemCode: string
    wizardId: number
    royaltyRateWizardEntity: RoyaltyRateWizardEntity = new RoyaltyRateWizardEntity();
    ctype: string;
    load: string;
    contractId: number;
    breakevenFixedId: number;
    breakevenRollingId: number;
    netTemplateId: number;
    grossTemplateId: number;
    statementId: number;
    wizardTVStmtId: number;
    wizardType: string;
}

class RoyaltyRateWizardEntity {
    homeVideoFormatCode: number;
    deductReservesInd: boolean;
    sellThru: number;
    rental: number;
    firstTimeLoad: string;
    wizardId: string;
    itemStr: string;
    homeVideoCategoryStr: string;
    sellPercentChanged: string;
    rentPercentChanged: string;
    wizardTVStmtId: number;
    wizardType: string;
}

class LocalVariables {
    selectedFormat: string;
    selectedHomeVideoCategoryData: string
    selectedGLItemCode: string;
    initialSellPercent: number;
    initialRental: number;
    templateStmtId: number;
}

enum FlyOffEnum {
    ContractItemSearch = 1,
    GLItemSearch = 2,
}