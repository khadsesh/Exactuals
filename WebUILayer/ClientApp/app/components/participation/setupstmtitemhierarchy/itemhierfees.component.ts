import { Component, NgZone, ViewContainerRef, DoCheck } from '@angular/core';
import { Router } from '@angular/router';
import { BaseComponent, ItemData } from '../../common/base.component';
import { ParisDBService, AuthenticationService, AutocompleteService } from '../../../../providers/providers.component';
import { DialogService } from '@progress/kendo-angular-dialog';
import { ToastsManager, ToastOptions } from 'ng2-toastr/ng2-toastr';
import { GlobalSettings } from '../../../config/global-settings';
import { UserMessages, Formats, ApiActionName, ToasterType } from '../../common/constants';
import { RowClassArgs } from '@progress/kendo-angular-grid';

@Component({
    selector: 'setupstmtItemHier-fees',
    templateUrl: './itemhierfees.component.html',
    host: { '(window:resize)': 'onWindowResize($event)' }
})

export class SetupStmtItemHierFeesComponent extends BaseComponent {
    private autoDataSource: AutoDataSource;
    private isOpenReplace: boolean = false;
    private isOpenTerritorySearch: boolean = false;
    private isOpenItemSearch: boolean = false;
    private isOpenReverse: boolean = false;
    private tempFlyoffRow: any;
    private feeLocalStorage: any;
    private feeHeader: any;
    private enableButtonAccess: boolean = false;
    public amtFieldsIds = [7, 8];

    constructor(public _router: Router, public aservice: AuthenticationService, public _message: DialogService, public toastr: ToastsManager, public vcr: ViewContainerRef, public toastrOptions: ToastOptions, private zone: NgZone, private globalSettings: GlobalSettings, public service: ParisDBService, public autoService: AutocompleteService) {
        super(_router, aservice, _message, toastr, vcr, toastrOptions, service);
        this.entity = new Entity();
        this.autoDataSource = new AutoDataSource();
        this.config.rowCallback = this.changeGridRowColor;
    }

    ngOnInit() {
        this.overrideActualAccessControl(false, false, true);
        this.setWindowAccessId(this.globalSettings);
        this.SetSpliterHeight(window.innerHeight);
        this.windowCurrentHeight = window.innerHeight;
        this.setEntity();
        this.fillAutocomplete();
        this.gridSearch();
        if (this.feeLocalStorage.calledFrom == "StmtFormat")
            this.getGridSelectedRecord({ nodeType: "Fees_Header", statementId: this.entity.statementId, RowNumber: this.entity.rowNumber, ColumnSequenceNumber: this.entity.columnSeqNumber });
    }

    ngDoCheck() {
        this.SetSpliterHeight(window.innerHeight);
        this.windowCurrentHeight = window.innerHeight;
        this.config.height = this.setGridViewHeight(50);
    }

    private setEntity() {
        this.feeLocalStorage = JSON.parse(localStorage.getItem("setupStmtFeeMetaData"));
        this.entity.backUrl = this.feeLocalStorage.backUrl;
        if (this.feeLocalStorage.calledFrom == "StmtItemHierarchy") {
            this.entity.itemCode = JSON.parse(localStorage.getItem("selectedSetupStmtItemHierarchy")).nodeParentId;
            this.entity.nodeType = JSON.parse(localStorage.getItem("selectedSetupStmtItemHierarchy")).nodeType;
        }
        else {
            this.entity.rowNumber = this.feeLocalStorage.rowIndex;
            this.entity.columnSeqNumber = this.feeLocalStorage.columnIndex;
        }
        this.entity.statementId = JSON.parse(localStorage.getItem("selectedSetupStmtNode")).rootId;
        this.entity.contractId = JSON.parse(localStorage.getItem("selectedContractGroup")).contractId;
    }

    private fillAutocomplete() {
        this.getMarketGroupList();
        this.getReleaseGroupList();
    }

    private getMarketGroupList() {
        this.isLoading = true;
        this.autoService.GetListItemData({ ItemValue: 1 }, ApiActionName.GetMarketList).subscribe(result => {
            this.autoDataSource.madeForMarketTypeData = result.json();
            this.isLoading = false;
        }, errData => { this.isLoading = false; });
    }

    private getReleaseGroupList() {
        this.isLoading = true;
        this.autoService.GetListItemData({ ItemValue: 2 }, ApiActionName.GetMarketGroupList).subscribe(result => {
            this.autoDataSource.releaseGroupTypeData = result.json();
            this.isLoading = false;
        }, errData => { this.isLoading = false; });
    }

    public getGridSelectedRecord(searchContext): void {
        this.isLoading = true;
        this.service.SearchDataForDetail(searchContext, this.controllerName).subscribe(result => {
            if (result.json().message.status) {
                if (result.json().entity.itemHierarchyFeesEntity.rowLabel) {
                    this.feeHeader = result.json().entity.itemHierarchyFeesEntity;
                    this.entity.itemCode = result.json().entity.itemHierarchyFeesEntity.itemCode;
                }
                else
                    this.entity.itemHierarchyFeesEntity = result.json().entity.itemHierarchyFeesEntity;
            }
            else
                this.showMessage(result.json().message.lastUserMessage, UserMessages.showMessageTitle, result.json().message.userMessages);
            this.postSelectedRecord();
            this.isLoading = false;
        },
            function (error) { this.isLoading = false; });
    }

    private gridSearch() {
        this.isLoading = true;
        this.gridData = null;
        this.GridResult = null;
        if (this.mode != UserMessages.PageModeEdit)
            this.selectedRow = null;
        this.service.SearchDataForDetail({ nodeType: "Fees_GridResult", statementId: this.entity.statementId, RowNumber: this.entity.rowNumber, ColumnSequenceNumber: this.entity.columnSeqNumber, ItemCode: this.entity.itemCode }, this.controllerName).subscribe(result => {
            if (result.json().message.status) {
                this.GridResult = result.json().entity.itemHierarchyFeesEntity.itemHierFeesListEntity;
                if (this.selectedRow)
                    this.onSelectGridRow(this.selectedRow);
                else
                    this.onReturn();
                this.disableEditDeletewithNoResult();
                this.preLoadGridData();
                this.loadData();
                this.postLoadGridData();
            }
            else {
                this.showMessage(result.json().message.lastUserMessage, UserMessages.showMessageTitle, result.json().message.userMessages);
                this.loadData();
            }
            this.isLoading = false;
        }, errData => { this.isLoading = false });
    }

    public onSelectGridRow(e) {
        this.ChangePanSizeToHalf();
        this.gridRowClick(e);
    }

    public onDoubleClickGridRow(e) {
        this.ChangePanSizeToMin();
        this.gridRowClick(e);
    }

    private gridRowClick(e) {
        this.selectedRow = e;
        this.setTogglePanel(true, true, false);
        this.setGridScrollPosition();
        this.entity.itemHierarchyFeesEntity.stmtFeeId = e.dataItem.stmtFeeId;
        this.entity.itemHierarchyFeesEntity.indicator = e.dataItem.indicator;
        this.entity.feePeriodId = e.dataItem.feePeriodId;
        this.getGridSelectedRecord({ nodeType: "Fees_Detail", feeId: e.dataItem.stmtFeeId, Indicator: e.dataItem.indicator });
    }

    public postSelectedRecord() {
        this.entity.itemHierarchyFeesEntity.selectedPeriodEnd = this.ConvertToDateFormat(this.entity.itemHierarchyFeesEntity.periodEndDate);
        this.entity.itemHierarchyFeesEntity.selectedMFM = this.getItemData(this.autoDataSource.madeForMarketTypeData, this.entity.itemHierarchyFeesEntity.mfmCode, null);
        this.entity.itemHierarchyFeesEntity.selectedR2M = this.getItemData(this.autoDataSource.releaseGroupTypeData, this.entity.itemHierarchyFeesEntity.r2MGroupCode, null);
        this.entity.itemHierarchyFeesEntity.feePeriodId = this.entity.feePeriodId;
    }

    private onClickAdd() {
        this.entity.itemHierarchyFeesEntity = new ItemHierarchyFeesEntity();
        this.entity.itemHierarchyFeesEntity.action = "a";
        this.entity.nodeType = "Fees";
        this.onClickAddRecord();
    }

    private onClickUpdate() {
        this.entity.itemHierarchyFeesEntity.action = "e";
        this.entity.nodeType = "Fees";
        this.onClickUpdateRecord();
    }

    private onClickReverse() {
        if (this.selectedRow) {
            if (this.entity.itemHierarchyFeesEntity.indicator && this.entity.itemHierarchyFeesEntity.indicator.toUpperCase() != "RED") {
                this.showMessage("Cannot reverse a template fee item. Please pick a fee item that is in 'Red'");
                return false;
            }
            this.entity.itemHierarchyFeesEntity.action = "d";
            this.entity.nodeType = "Fees";
            this.autoDataSource.madeForMarketReverse = [{ itemData: this.entity.itemHierarchyFeesEntity.selectedMFM, itemValue: this.entity.itemHierarchyFeesEntity.mfmCode }];
            this.autoDataSource.releaseGroupReverse = [{ itemData: this.entity.itemHierarchyFeesEntity.selectedR2M, itemValue: this.entity.itemHierarchyFeesEntity.r2MGroupCode }];
            this.isOpenReverse = true;
            this.getInputfocusElem();
        }
        else
            this.showMessage("Please select an Item Code");
    }

    private feesReverse() {
        this.isLoading = true;
        this.service.DeleteByEntity(this.entity, this.controllerName).subscribe(result => {
            this.message = result.json();
            if (this.message.status) {
                this.setTogglePanel(true, false, false);
                this.ChangePanSizeToMax();
                this.mode = null;
                this.showToastrMessage("Update Successful", '', ToasterType.Success);
                this.selectedRow = null;
                this.highlightedRows = [];
                this.postonDeleteGridRow();
            }
            else
                this.showMessage(this.message.lastUserMessage, UserMessages.showMessageTitle, this.message.userMessages);
            this.isLoading = false;
            this.isOpenReverse = false;
        },
            function (error) { this.isLoading = false; });
    }

    private onClickReplace() {
        this.entity.itemHierarchyFeesEntity.fromFeePercent = this.entity.itemHierarchyFeesEntity.toFeePercent = 0.00;
        this.isOpenReplace = true;
    }

    private onClickReplaceSave() {
        if (this.entity.itemHierarchyFeesEntity.fromFeePercent > 100) {
            this.showMessage("From Fee Percentage should not exceed 100").subscribe(result => {
                this.setFocusAfterValidation("fromFeePercent");
            });
            return false;
        }
        if (this.entity.itemHierarchyFeesEntity.toFeePercent > 100) {
            this.showMessage("To Fee Percentage should not exceed 100").subscribe(result => {
                this.setFocusAfterValidation("toFeePercent");
            });
            return false;
        }
        this.entity.itemHierarchyFeesEntity.fromFeePercent = this.entity.itemHierarchyFeesEntity.fromFeePercent == null ? 0 : this.entity.itemHierarchyFeesEntity.fromFeePercent;
        this.entity.itemHierarchyFeesEntity.toFeePercent = this.entity.itemHierarchyFeesEntity.toFeePercent == null ? 0 : this.entity.itemHierarchyFeesEntity.toFeePercent;
        this.entity.nodeType = "Fees_Replace";
        this.onClickSaveRecord(this.entity);
    }

    private onClickSave() {
        if (this.entity.itemHierarchyFeesEntity.action == "d")
            this.feesReverse();
        else {
            if (this.checkFormValid()) {
                if (this.entity.itemHierarchyFeesEntity.selectedPeriodEnd) {
                    this.isLoading = true;
                    this.service.GetData({ IsValidDate: this.convertDateToYYYYMMDDFormat(this.entity.itemHierarchyFeesEntity.selectedPeriodEnd) }, "SharedServices", "GetDateValidationResult").subscribe(result => {
                        if (result.json().entity) {
                            this.onClickSaveRecord(this.entity);
                        }
                        else {
                            this.isLoading = false;
                            this.showMessage("Please enter a valid Period End Date").subscribe(result => {
                                this.setFocusAfterValidation("periodEndDate");
                            });
                            return false;
                        }
                    }, errData => { this.isLoading = false; });
                }
                else
                    this.onClickSaveRecord(this.entity);
            }
        }
    }

    public postonDeleteGridRow() {
        this.gridSearch();
    }

    public postInsertUpdateGrid() {
        this.isOpenReplace = false;
        this.isLoading = false;
        this.gridSearch();
    }

    private onClickApply() {
        this.entity.nodeType = "Fees";
        if (this.selectedRow) {
            if (this.entity.itemHierarchyFeesEntity.indicator && this.entity.itemHierarchyFeesEntity.indicator.toUpperCase() == "RED") {
                this.showMessage("Only Un Assigned Items can be Applied");
                return false;
            }
            this.entity.itemHierarchyFeesEntity.action = "p";
            this.onClickSaveRecord(this.entity);
        }
        else
            this.showMessage("Please select an Item Code");
    }

    private onClickBack() {
        this.globalSettings.currentScreen.routelink = this.entity.backUrl;
        this.navigateToParentChildPage(this.globalSettings, this.zone);
    }

    private closeChild() {
        this.close();
        if (this.selectedRow)
            this.onSelectGridRow(this.selectedRow);
    }

    private onMadeForMarketChange(value) {
        this.entity.itemHierarchyFeesEntity.selectedMFM = this.getItemData(this.autoDataSource.madeForMarketTypeData, value, null);
        this.entity.itemHierarchyFeesEntity.mfmCode = value ? value : null;
    }

    private onReleaseGroupChange(value) {
        this.entity.itemHierarchyFeesEntity.selectedR2M = this.getItemData(this.autoDataSource.releaseGroupTypeData, value, null);
        this.entity.itemHierarchyFeesEntity.r2MGroupCode = value ? value : null;
    }

    private onPeriodEndDateChange(value) {
        value = this.setLastDayOfMonth(value);
        this.entity.itemHierarchyFeesEntity.selectedPeriodEnd = value;
        this.entity.itemHierarchyFeesEntity.periodEndDate = value ? this.ConvertToStringDateFormatFullLength(value) : null;
    }

    private onClearCalendarDate(value) {
        this.entity.itemHierarchyFeesEntity.selectedPeriodEnd = this.entity.itemHierarchyFeesEntity.periodEndDate = null;
    }

    public postClearFlyOffSearch(source) {
        switch (source) {
            case 'glitem':
                this.entity.itemHierarchyFeesEntity.feeItemCode = null;
                break;
            case 'territory':
                this.entity.itemHierarchyFeesEntity.shortName = this.entity.itemHierarchyFeesEntity.terrCode = null;
                break;
        }
    }

    private openFlyoffSearch(source) {
        source == "glitem" ? this.isOpenItemSearch = true : this.isOpenTerritorySearch = true;
    }

    private onSelFlyoffRow(e) {
        this.setTempFlyoffRow(e)
    }

    private onDblClickFlyoffRow(e) {
        this.setTempFlyoffRow(e);
        this.setFlyoffSearch();
    }

    private setFlyoffSearch() {
        if (this.tempFlyoffRow.terrCode) {
            this.entity.itemHierarchyFeesEntity.terrCode = this.tempFlyoffRow.terrCode;
            this.entity.itemHierarchyFeesEntity.shortName = this.tempFlyoffRow.shortName;
        }
        else
            this.entity.itemHierarchyFeesEntity.feeItemCode = this.tempFlyoffRow.statementItemCode;
        this.getInputfocusElem();
        this.closeSearch();
    }

    private setTempFlyoffRow(e) {
        this.tempFlyoffRow = e.dataItem;
    }

    private onClickFlyoffOk() {
        if (!this.tempFlyoffRow) {
            this.showMessage(UserMessages.okselectRecord);
            return;
        }
        this.setFlyoffSearch();
    }

    private closeSearch() {
        this.isOpenTerritorySearch = false;
        this.isOpenItemSearch = false;
        this.isOpenReplace = false;
        this.isOpenReverse = false;
    }

    private checkFormValid() {
        if (this.entity.itemHierarchyFeesEntity.periodEndAmount || this.entity.itemHierarchyFeesEntity.periodEndAmount == 0) {
            if (!this.numberRangeValidation(this.entity.itemHierarchyFeesEntity.periodEndAmount, -999999999999.99, 999999999999.99, "End Amount"))
                return false;
        }
        if (!this.entity.itemHierarchyFeesEntity.selectedPeriodEnd && (this.entity.itemHierarchyFeesEntity.periodEndAmount || this.entity.itemHierarchyFeesEntity.periodEndAmount == 0)) {
            this.showMessage('Cannot have an End Amount without a Period End Date').subscribe(result => {
                this.setFocusAfterValidation("periodEndDate");
            });
            return false;
        }
        if (this.entity.itemHierarchyFeesEntity.feePercent && (this.entity.itemHierarchyFeesEntity.feeNumerator || this.entity.itemHierarchyFeesEntity.feeDenominator)) {
            this.showMessage("Cannot enter both Fee % and numeric value").subscribe(result => {
                this.setFocusAfterValidation("feePercent");
            });
            return false;
        }
        if ((this.entity.itemHierarchyFeesEntity.feeNumerator && !this.entity.itemHierarchyFeesEntity.feeDenominator)) {
            this.showMessage("Please enter both Fee numerator and denominator").subscribe(result => {
                this.setFocusAfterValidation("feeDenominator");
            });
            return false;
        }
        if ((!this.entity.itemHierarchyFeesEntity.feeNumerator && this.entity.itemHierarchyFeesEntity.feeDenominator)) {
            this.showMessage("Please enter both Fee numerator and denominator").subscribe(result => {
                this.setFocusAfterValidation("feeNumerator");
            });
            return false;
        }
        if (this.entity.itemHierarchyFeesEntity.feePercent || this.entity.itemHierarchyFeesEntity.feePercent == 0) {
            if (!this.numberRangeValidation(this.entity.itemHierarchyFeesEntity.feePercent, 0.00, 100.00, "Fee %"))
                return false;
        }
        if (this.entity.itemHierarchyFeesEntity.feeNumerator || this.entity.itemHierarchyFeesEntity.feeNumerator == 0) {
            if (!this.numberRangeValidation(this.entity.itemHierarchyFeesEntity.feeNumerator, 1, 100, "Fee Numerator"))
                return false;
        }
        if (this.entity.itemHierarchyFeesEntity.feeDenominator || this.entity.itemHierarchyFeesEntity.feeDenominator == 0) {
            if (!this.numberRangeValidation(this.entity.itemHierarchyFeesEntity.feeDenominator, 1, 100, "Fee Denominator"))
                return false;
        }
        if (this.entity.itemHierarchyFeesEntity.selectedPeriodEnd && !this.isValidDateRange("Period End Date", this.entity.itemHierarchyFeesEntity.selectedPeriodEnd))
            return false;
        if (!this.validateDate(this.entity.itemHierarchyFeesEntity.periodEndDate)) {
            if (this.entity.itemHierarchyFeesEntity.periodEndDate == Formats.DatePlaceHolder)
                this.entity.itemHierarchyFeesEntity.periodEndDate = null;
            else {
                this.showMessage("Invalid Period End Date").subscribe(result => {
                    this.setFocusAfterValidation("periodEndDate");
                });
                return false;
            }
        }
        return true;
    }

    private onClearPeriodEndDate() {
        this.entity.itemHierarchyFeesEntity.selectedPeriodEnd = this.entity.itemHierarchyFeesEntity.periodEndDate = null;
    }

    private changeGridRowColor(context: RowClassArgs) {
        return { red: context.dataItem.indicator == 'RED' };
    }

    public postSetButtonPanelAccess() {
        if (this.actualButtonPanelMatrix.AllowAdd)
            this.enableButtonAccess = true;
    }

    public processGridResultBeforeLoadData() {
        this.GridResult.forEach((d) => {
            if (d.periodBegin != null)
                d.periodBegin = new Date(this.datePipe.transform(d.periodBegin, Formats.DateFormat));
            if (d.periodEnd != null)
                d.periodEnd = new Date(this.datePipe.transform(d.periodEnd, Formats.DateFormat));
        });
    }

    GridModel = [{ field: 'feeItemCode', title: 'Item Code', width: 120, filterable: true },
    { field: 'mfmCode', title: 'MFM', width: 70, filterable: true },
    { field: 'r2MGroupCode', title: 'R2M Group', width: 80, filterable: true },
    { field: 'shortName', title: 'Territory', width: 85, filterable: true },
    { field: 'feePercent', title: 'Dist Fee', width: 80, filterable: true, alignment: 'text-right' },
    { field: 'periodBegin', title: 'Period Begin', width: 80, filterable: true, filter: "date", format: "{0:MM/dd/yyyy}" },
    { field: 'periodEnd', title: 'Period End', width: 80, filterable: true, filter: "date", format: "{0:MM/dd/yyyy}" },
    { field: 'periodBeginAmount', title: 'Period Begin Amount', width: 80, filterable: true, alignment: 'text-right', format: "#,0.00;(#,0.00)", filter: 'numeric' },
    { field: 'periodEndAmount', title: 'Period End Amount', width: 80, filterable: true, alignment: 'text-right', format: "#,0.00;(#,0.00)", filter: 'numeric' }];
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
    itemHierarchyFeesEntity: ItemHierarchyFeesEntity = new ItemHierarchyFeesEntity();
    rowNumber: number;
    columnSeqNumber: number;
    backUrl: string;
}

class ItemHierarchyFeesEntity {
    selectedPeriodEnd: Date;
    selectedMFM: string;
    selectedR2M: string;
    periodEndDate: string;
    mfmCode: string;
    r2MGroupCode: string;
    action: string;
    indicator: string;
    fromFeePercent: number;
    toFeePercent: number;
    itemHierarchyFeesListEntity: ItemHierarchyFeesListEntity = new ItemHierarchyFeesListEntity();
}

class ItemHierarchyFeesListEntity {
    itemCode: string;
    mfmCode: string;
    r2MGroupCode: string;
    itemCategory: string;
    shortName: string;
    feePercent: number;
    periodBegin: string;
    periodEnd: string;
    periodBeginAmount: number;
    periodEndAmount: number;
}

class AutoDataSource {
    madeForMarketTypeData: Array<ItemData>;
    releaseGroupTypeData: Array<ItemData>;
    madeForMarketReverse: Array<ItemData>;
    releaseGroupReverse: Array<ItemData>;
}