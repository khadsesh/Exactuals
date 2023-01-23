import { Component, NgZone, ViewContainerRef, DoCheck,ViewChild, ElementRef,Renderer2 } from '@angular/core';
import { Router } from '@angular/router';
import { BaseComponent, ItemData } from '../../common/base.component';
import { ParisDBService, AuthenticationService, AutocompleteService } from '../../../../providers/providers.component';
import { DialogService } from '@progress/kendo-angular-dialog';
import { ToastsManager, ToastOptions } from 'ng2-toastr/ng2-toastr';
import { GlobalSettings } from '../../../config/global-settings';
import { UserMessages, Formats, ApiActionName } from '../../common/constants';
import { forkJoin } from 'rxjs/observable/forkJoin';

@Component({
    selector: 'setuptemp-feeitem',
    templateUrl: './setuptempfeeitem.component.html',
    host: { '(window:resize)': 'onWindowResize($event)' }
})

export class SetupTempFeeItemComponent extends BaseComponent {
    private madeForMarketList: Array<ItemData>;
    private releaseGroupList: Array<ItemData>;
    private stmtItemList: Array<ItemData>;
    private isOpenTerritorySearch: boolean = false;
    private isOpenItemSearch: boolean = false;
    private tempFlyoffRow: any;
    @ViewChild('topResultCtrlDlgElementView') topResultCtrlDlgElementView: ElementRef;
    private treeViewHeightCal;

    constructor(public _router: Router, public aservice: AuthenticationService, public _message: DialogService, public toastr: ToastsManager, public vcr: ViewContainerRef, public toastrOptions: ToastOptions, private zone: NgZone, private globalSettings: GlobalSettings, public service: ParisDBService, public autoService: AutocompleteService, private renderer: Renderer2) {
        super(_router, aservice, _message, toastr, vcr, toastrOptions, service);
        this.entity = new Entity();
        this.madeForMarketList = new Array<ItemData>();
        this.releaseGroupList = new Array<ItemData>();
        this.stmtItemList = new Array<ItemData>();
        this.isLoading = true;
    }

    ngOnInit() {
        this.setWindowAccessId(this.globalSettings);
        this.SetSpliterHeight(window.innerHeight);
        this.windowCurrentHeight = window.innerHeight;
        localStorage.removeItem("setupTempTerrTempMetaData");
        this.searchModel = JSON.parse(localStorage.getItem("setupTempFeeItemMetaData")) ? JSON.parse(localStorage.getItem("setupTempFeeItemMetaData")) : null;
        this.fillAutoCompleteAndGrid();
    }

    ngDoCheck() {       
        this.config.height = this.setGridViewHeight(50);
        this.onWindowResize(event); 
    }

    onWindowResize(event) {
        this.resizeFlyOffSearchForTree(117, this.renderer);
    }

    private resizeFlyOffSearchForTree(extraPadd, render) {
        if (this.topResultCtrlDlgElementView != undefined) {
            const prntH = render.parentNode(this.topResultCtrlDlgElementView.nativeElement);
            this.treeViewHeightCal = prntH.offsetHeight - (this.topResultCtrlDlgElementView.nativeElement.offsetHeight + extraPadd);
        }
    }

    private fillAutoCompleteAndGrid() {
        forkJoin([this.service.SearchData({ FeeTemplateId: this.searchModel.feeTemplateId }, this.controllerName),
        this.autoService.GetListItemData({ ItemValue: 1 }, ApiActionName.GetMarketList),
        this.autoService.GetListItemData({ ItemValue: 2 }, ApiActionName.GetMarketGroupList),
        this.autoService.GetListItemData({}, "GetStmtItemList")]).subscribe(results => {
            this.bindGrid(results[0]);
            this.madeForMarketList = results[1].json();
            this.releaseGroupList = results[2].json();
            this.stmtItemList = results[3].json();
            this.isLoading = false;
        }, errData => { this.isLoading = false });
    }

    public postonSelectGridRow(e) {
        this.gridRowClick(e);
    }

    public postonDoubleClickGridRow(e) {
        this.gridRowClick(e);
    }

    private gridRowClick(e) {
        this.searchModel.feeTemplateId = e.dataItem.feeTemplateId;
        this.searchModel.feeId = e.dataItem.feeId;
        this.getGridSelectedRecord({ FeeTemplateId: e.dataItem.feeTemplateId, FeeId: e.dataItem.feeId });
    }

    public postSelectedRecord() {
        this.entity.selectedPeriodEnd = this.ConvertToDateFormat(this.entity.periodEndDate);
        this.entity.selectedMFM = this.getItemData(this.madeForMarketList, this.entity.mfmCode, null);
        this.entity.selectedR2M = this.getItemData(this.releaseGroupList, this.entity.r2mGroupCode, null);
        this.entity.selectedStmtItem = this.getItemData(this.stmtItemList, this.entity.stmtItemCode, null);
    }

    private onClickAdd() {
        this.entity = new Entity();
        this.onClickAddRecord();
    }

    private onClickSave() {
        this.entity.feeTemplateId = this.searchModel.feeTemplateId;
        this.entity.feeId = this.searchModel.feeId;
        this.entity.terrTemplateId = this.searchModel.territoryTemplateId;
        if (this.checkFormValid()) {
            if (this.entity.selectedPeriodEnd) {
                this.isLoading = true;
                this.service.GetData({ IsValidDate: this.convertDateToYYYYMMDDFormat(this.entity.selectedPeriodEnd) }, "SharedServices", "GetDateValidationResult").subscribe(result => {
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

    public postonDeleteGridRow() {
        this.getGridData({ FeeTemplateId: this.searchModel.feeTemplateId });
    }

    public postInsertUpdateGrid() {
        this.getGridData({ FeeTemplateId: this.searchModel.feeTemplateId });
    }

    private onClickBack() {
        this.globalSettings.currentScreen.routelink = "/participation/setup-templates-fee-template";
        this.navigateToParentChildPage(this.globalSettings, this.zone);
    }

    private closeChild() {
        this.close();
        if (this.selectedRow)
            this.onSelectGridRow(this.selectedRow);
    }

    private onMadeForMarketChange(value) {
        this.entity.selectedMFM = this.getItemData(this.madeForMarketList, value, null);
        this.entity.mfmCode = value ? value : null;
    }

    private onReleaseGroupChange(value) {
        this.entity.selectedR2M = this.getItemData(this.releaseGroupList, value, null);
        this.entity.r2mGroupCode = value ? value : null;
    }

    private onStatementItemChange(value) {
        this.entity.selectedStmtItem = this.getItemData(this.stmtItemList, value, null);
        this.entity.stmtItemCode = value ? value : null;
    }

    private onPeriodEndDateChange(value) {
        value = this.setLastDayOfMonth(value);
        this.entity.selectedPeriodEnd = value;
        this.entity.periodEndDate = value ? this.ConvertToStringDateFormatFullLength(value) : null;
    }

    public postClearFlyOffSearch(source) {
        switch (source) {
            case 'glitem':
                this.entity.itemCode = null;
                break;
            case 'territory':
                this.entity.shortName = this.entity.terrCode = null;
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
        if (this.tempFlyoffRow.nodeId) {
            this.entity.terrCode = this.tempFlyoffRow.nodeId;
            this.entity.shortName = this.tempFlyoffRow.nodeDescription;
        }
        else {
            this.entity.itemCode = this.tempFlyoffRow.itemCode;
            this.entity.itemDesc = this.tempFlyoffRow.itemDescription;
        }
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
    }

    private checkFormValid() {
        if (this.entity.feePercent && (this.entity.feeNumerator || this.entity.feeDenominator)) {
            this.showMessage("Cannot enter both Fee % and numeric value").subscribe(result => {
                this.setFocusAfterValidation("feePercent");
            });
            return false;
        }
        if ((this.entity.feeNumerator && !this.entity.feeDenominator)) {
            this.showMessage("Please enter both Fee numerator and denominator").subscribe(result => {
                this.setFocusAfterValidation("feeDenominator");
            });
            return false;
        }
        if ((!this.entity.feeNumerator && this.entity.feeDenominator)) {
            this.showMessage("Please enter both Fee numerator and denominator").subscribe(result => {
                this.setFocusAfterValidation("feeNumerator");
            });
            return false;
        }
        if (this.entity.feePercent || this.entity.feePercent == 0) {
            if (!this.numberRangeValidation(this.entity.feePercent, 0.00, 100.00, "Fee %"))
                return false;
        }
        if (this.entity.feeNumerator || this.entity.feeNumerator == 0) {
            if (!this.numberRangeValidation(this.entity.feeNumerator, 1, 100, "Fee Numerator"))
                return false;
        }
        if (this.entity.feeDenominator || this.entity.feeDenominator == 0) {
            if (!this.numberRangeValidation(this.entity.feeDenominator, 1, 100, "Fee Denominator"))
                return false;
        }
        if (this.entity.selectedPeriodEnd && !this.isValidDateRange("Period End Date", this.entity.selectedPeriodEnd))
            return false;
        if (!this.validateDate(this.entity.periodEndDate)) {
            if (this.entity.periodEndDate == Formats.DatePlaceHolder)
                this.entity.periodEndDate = null;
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
        this.entity.selectedPeriodEnd = this.entity.periodEndDate = null;
    }

    public processGridResultBeforeLoadData() {
        this.GridResult.forEach((d) => {
            if (d.periodBegin != null)
                d.periodBegin = new Date(this.datePipe.transform(d.periodBegin, Formats.DateFormat));
            if (d.periodEnd != null)
                d.periodEnd = new Date(this.datePipe.transform(d.periodEnd, Formats.DateFormat));
        });
    }

    GridModel = [{ field: 'stmtItemCode', title: 'Statement Item', width: 100, filterable: true },
    { field: 'itemCode', title: 'Fee Item', width: 80, filterable: true },
    { field: 'itemDesc', title: 'Item Code Description', width: 150, filterable: true },
    { field: 'mfmCode', title: 'Made For Market', width: 80, filterable: true },
    { field: 'r2mGroupCode', title: 'Release Group', width: 60, filterable: true },
    { field: 'shortName', title: 'Territory', width: 60, filterable: true },
    { field: 'periodBegin', title: 'Period Begin', width: 60, filterable: true, format: "{0:MM/dd/yyyy}", filter: 'date' },
    { field: 'periodEnd', title: 'Period End', width: 60, filterable: true, format: "{0:MM/dd/yyyy}", filter: 'date' },
    { field: 'feePercent', title: 'Dist Fee', width: 60, filterable: true, alignment: 'text-right' }]
}

class Entity { }