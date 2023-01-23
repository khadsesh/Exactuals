import { Component, NgZone, ViewContainerRef, ViewChild, ElementRef, Renderer } from '@angular/core';
import { Router } from '@angular/router';
import { BaseComponent, ItemData, ItemDataComplex } from '../../common/base.component';
import { ParisDBService, AuthenticationService, AutocompleteService } from '../../../../providers/providers.component';
import { DialogService } from '@progress/kendo-angular-dialog';
import { ToastsManager, ToastOptions } from 'ng2-toastr/ng2-toastr';
import { GlobalSettings } from '../../../config/global-settings';
import { UserMessages, ApiActionName, RevenueExpenseConstants, SystemCodeConstants } from '../../common/constants';
import { RevenueExpMidComponent } from '../revenueexpmid/revenueexpmid.component';
import { SourceStatusDetailSearchComponent } from "../../flyoffsearch/sourcestatusdetailsearch.component";

@Component({
    selector: 'tmpdatastagingrevenueexp',
    templateUrl: './tmpdatastagingrevenueexp.component.html',
    host: { '(window:resize)': 'onWindowResize($event)' }
})

export class TmpDataStagingRevenueExpComponent extends BaseComponent {
    private localvariables: LocalVariables;
    private isOpenedSearch: boolean;
    private dataContainers: DataContainers;
    private readonly msgValidStatus = 'Status does not fall under acceptable range. Please try again';
    private readonly msgValidProdCastLicSource = "Only License source of 'VP-LICENSOR' can be seleted";
    private readonly msgValidHomeVideLicensee = "Only Licensee's prefixed with CP-Consumer Products can be seleted";
    @ViewChild(RevenueExpMidComponent) revenueExpMidComponent;
    @ViewChild('advanceSearchElm') advanceSearchElementView: ElementRef;
    @ViewChild(SourceStatusDetailSearchComponent) sourcestatusdetailsearchComponent;

    constructor(public _router: Router, public aservice: AuthenticationService, public _message: DialogService, public toastr: ToastsManager, public vcr: ViewContainerRef, public toastrOptions: ToastOptions, private zone: NgZone, private globalSettings: GlobalSettings, public service: ParisDBService, private autoservice: AutocompleteService, private renderer: Renderer) {
        super(_router, aservice, _message, toastr, vcr, toastrOptions, service);
        this.isLoading = true;
        this.resetCommonContainers();
        this.dataContainers = new DataContainers();
        this.fillAutoComplete();
    }

    ngOnInit() {
        this.overrideActualAccessControl(false, true, true);
        this.setWindowAccessId(this.globalSettings);
    }

    ngAfterViewInit() {
        this.SetSpliterHeight(window.innerHeight);
        this.windowCurrentHeight = window.innerHeight;
    }

    private fillAutoComplete() {
        this.dataContainers.reportTypeDisableItemData = [];
        this.dataContainers.reportTypeDisableItemData.push('Prod Cost');
        this.dataContainers.reportTypeDisableItemData.push('Home Video');
        this.localvariables.selectedTableIndicatorValue = 'R';
        this.getTableIndicatorTypeList();
        this.getQuantityTypeList();
    }

    private getTableIndicatorTypeList() {
        this.autoservice.GetListItemData({}, ApiActionName.GetTableIndicatorTypeList).subscribe(result => {
            this.dataContainers.tableIndicatorTypeData = result.json();
            if (this.dataContainers.tableIndicatorTypeData && this.dataContainers.tableIndicatorTypeData.length) {
                this.localvariables.selectedTableIndicatorValue = this.getFirstItemValueFromContainer(this.dataContainers.tableIndicatorTypeData);
                if (this.revenueExpMidComponent)
                    this.revenueExpMidComponent.enableDisableControl(this.localvariables.selectedTableIndicatorValue);
            }
            this.getRevenueExpenseSourceCodeTypeList();
        }, errData => { this.isLoading = false; });
    }

    private getRevenueExpenseSourceCodeTypeList() {
        this.isLoading = true;
        this.autoservice.GetListItemData({ ItemData: this.localvariables.selectedTableIndicatorValue, ItemValue: RevenueExpenseConstants.LimitIndicator }, ApiActionName.GetRevenueExpenseSourceCodeTypeList).subscribe(result => {
            this.dataContainers.sourceCodeTypeData = result.json();
            this.localvariables.selectedSourceCodeValue = null;
            if (this.globalSettings.dataStagingUserSelection.sourceCode) {
                this.localvariables.selectedSourceCodeValue = this.globalSettings.dataStagingUserSelection.sourceCode;
                this.getRevenueExpenseScheduleDateTypeList();
            }
            this.isLoading = false;
        }, errData => { this.isLoading = false; });
    }

    private getRevenueExpenseScheduleDateTypeList() {
        this.isLoading = true;
        this.localvariables.selectedScheduledDateValue = null;
        this.localvariables.selectedScheduledDateAbbr = null;
        this.localvariables.selectedScheduledDateData = null;
        this.localvariables.selectedScheduleDateTimeValue = null
        this.autoservice.GetListItemData({ ItemValue: this.localvariables.selectedSourceCodeValue }, ApiActionName.GetRevenueExpenseScheduleDateList).subscribe(result => {
            this.isLoading = false;
            this.dataContainers.scheduleDateDisableItemData = [];
            result.json().forEach((d) => {
                if (d.sort == 'N')
                    this.dataContainers.scheduleDateDisableItemData.push(d.itemData);
            });
            this.dataContainers.scheduleDateTypeData = result.json();
            if (this.globalSettings.dataStagingUserSelection.scheduleDateValue) {
                this.localvariables.selectedScheduledDateAbbr = this.globalSettings.dataStagingUserSelection.scheduleDateAbbr;
                this.localvariables.selectedScheduledDateValue = this.globalSettings.dataStagingUserSelection.scheduleDateValue;
                this.localvariables.selectedScheduledDateData = this.getItemDataFromContainer(this.dataContainers.scheduleDateTypeData, this.localvariables.selectedScheduledDateValue);
                this.localvariables.selectedScheduleDateTimeValue = this.globalSettings.dataStagingUserSelection.scheduleDateTime;
                this.getRevenueExpenseScheduleDateTimeList();
                this.onClickSearch();
            }
        }, errData => { this.isLoading = false; });
    }

    private getRevenueExpenseScheduleDateTimeList() {
        this.isLoading = true;
        this.autoservice.GetListItemData
            ({
                sourceCode: this.localvariables.selectedSourceCodeValue,
                dayId: this.localvariables.selectedScheduledDateValue,
                scheduleId: this.localvariables.selectedScheduledDateAbbr
            },
            ApiActionName.GetRevenueExpenseScheduleDateTimeList
            ).subscribe(result => {
                this.isLoading = false;

                this.dataContainers.scheduleDateTimeDisableItemData = [];
                result.json().forEach((d) => {
                    if (d.itemAbbreviation == 'N')
                        this.dataContainers.scheduleDateTimeDisableItemData.push(d.itemData);
                });
                this.dataContainers.scheduleDateTimeTypeData = result.json();
            }, errData => { this.isLoading = false; });
    }

    private getQuantityTypeList() {
        this.autoservice.GetListItemData({ itemValue: RevenueExpenseConstants.MeasureConstant, itemData: SystemCodeConstants.QTY_TYPE }, ApiActionName.GetSystemCodesList).subscribe(result => {
            this.dataContainers.quantityTypeData = result.json();
            this.localvariables.selectedQuantityTypeData = this.getFirstItemDataFromContainer(result.json());
            this.isLoading = false;
        }, errData => { this.isLoading = false; });
    }

    private setTableIndicatorDefaultValue() {
        if (this.dataContainers.tableIndicatorTypeData && this.dataContainers.tableIndicatorTypeData.length) {
            if (this.revenueExpMidComponent) {
                this.revenueExpMidComponent.enableDisableControl(this.localvariables.selectedTableIndicatorValue);
            }
        }
    }

    private onTableIndicatorTypeChange(value) {
        value ? this.localvariables.selectedTableIndicatorValue = value : this.localvariables.selectedTableIndicatorValue = null;
        this.getRevenueExpenseSourceCodeTypeList();
        if (this.revenueExpMidComponent)
            this.revenueExpMidComponent.enableDisableControl(value);
    }

    private onSourceCodeTypeChange(value) {
        this.globalSettings.dataStagingUserSelection.scheduleDateValue = null;
        this.localvariables.selectedSourceCodeValue = value;
        this.getRevenueExpenseScheduleDateTypeList();
    }

    private onScheduleDateTypeChange(value) {
        this.localvariables.selectedScheduledDateValue = value;
        this.localvariables.selectedScheduledDateAbbr = Number(this.getItemAbbrivationFromContainer(this.dataContainers.scheduleDateTypeData, value));
        this.localvariables.selectedScheduledDateData = this.getItemDataFromContainer(this.dataContainers.scheduleDateTypeData, value);
        this.getRevenueExpenseScheduleDateTimeList();
    }

    private onSourceDateTimeTypeChange(value) {
        this.localvariables.selectedScheduleDateTimeValue = value;
    }

    private onQuantityTypChange(value) {
        this.localvariables.selectedQuantityTypeData = value ? this.getItemDataFromContainer(this.dataContainers.quantityTypeData, value) : null
    }

    private toggleAdvanceSearch() {
        this.SetSpliterHeight(this.windowCurrentHeight);
        this.globalSettings.isSearchReset = false;
    }

    private clearCurrentStatusFlyOffSearch() {
        this.localvariables.selectedSourceStatusData = this.localvariables.selectedSourceStatusDataTwo = null;
    }

    private onClickSearch() {
        if ((this.localvariables.selectedScheduledDateValue && this.getItemFromContainer(this.dataContainers.scheduleDateTypeData, this.localvariables.selectedScheduledDateValue.toString()).sort == 'N')
            ||
            (this.localvariables.selectedScheduleDateTimeValue && this.getItemFromContainer(this.dataContainers.scheduleDateTimeTypeData, this.localvariables.selectedScheduleDateTimeValue).itemAbbreviation == 'N')
        ) {

            this.showMessage(this.msgValidStatus);
            return;
        }

        if (this.localvariables.selectedTableIndicatorValue == 'P' && this.revenueExpMidComponent) {
            if (this.revenueExpMidComponent.localvariables.selectedLicensorSource.toUpperCase() != "VP-LICENSOR") {
                this.showMessage(this.msgValidProdCastLicSource);
                return false;
            }
        }
        else if (this.localvariables.selectedTableIndicatorValue == 'H' && this.revenueExpMidComponent) {
            if (this.revenueExpMidComponent.lo.value.toUpperCase() != "VP-LICENSOR")
                if ((this.revenueExpMidComponent.localvariables.selectedLicensorSource.toUpperCase() != "CP-MP-LICENSEE")
                    && (this.revenueExpMidComponent.localvariables.selectedLicensorSource.toUpperCase() != "CP-PU-LICENSEE")
                    && (this.revenueExpMidComponent.localvariables.selectedLicensorSource.toUpperCase() != "CP-NL-LICENSEE")
                    && (this.revenueExpMidComponent.localvariables.selectedLicensorSource.toUpperCase() != "CP-AN-LICENSEE")) {
                    this.showMessage(this.msgValidHomeVideLicensee);
                    return false;
                }
            {
                this.showMessage(this.msgValidProdCastLicSource);
                return false;
            }
        }
        this.getGridSelectedRecord({
            tableIndicator: this.localvariables.selectedTableIndicatorValue,
            sourceCode: this.localvariables.selectedSourceCodeValue,
            scheduleId: this.localvariables.selectedScheduledDateAbbr,
            sourceScheduleList: this.localvariables.selectedScheduleDateTimeValue
        });
    }

    public postSelectedRecord() {
        this.globalSettings.dataStagingUserSelection.tableIndicator = this.localvariables.selectedTableIndicatorValue;
        this.globalSettings.dataStagingUserSelection.sourceCode = this.localvariables.selectedSourceCodeValue;
        this.globalSettings.dataStagingUserSelection.scheduleDateAbbr = this.localvariables.selectedScheduledDateAbbr;
        this.globalSettings.dataStagingUserSelection.scheduleDateValue = this.localvariables.selectedScheduledDateValue;
        this.globalSettings.dataStagingUserSelection.scheduleDateTime = this.localvariables.selectedScheduleDateTimeValue;
        this.setTogglePanel(false, true, false);
        if ((this.entity.revenueExpenseHeadingDetailEntity.sourceTypeDescription == "MANUAL" || this.entity.revenueExpenseHeadingDetailEntity.sourceTypeCodeOverrideDesc == "MANUAL")
            && this.entity.revenueExpenseHeadingDetailEntity.noSourceIndicator == false && this.entity.revenueExpenseHeadingDetailEntity.addEdit != "Y")
            this.setButtonPanelAccess(false, true, true);
        else
            this.setButtonPanelAccess(true, true, true);
        this.ChangePanSizeToMax();
    }

    private onClickReset() {
        this.onClickResetSearch(this.globalSettings, this.renderer);
        this.globalSettings.dataStagingUserSelection.tableIndicator = null;
        this.globalSettings.dataStagingUserSelection.sourceCode = null;
        this.globalSettings.dataStagingUserSelection.scheduleDateAbbr = null;
        this.globalSettings.dataStagingUserSelection.scheduleDateValue = null;
        this.globalSettings.dataStagingUserSelection.scheduleDateTime = null;
        this.globalSettings.dataStagingUserSelection.parentChildSharedVariables = null;
        this.dataContainers.scheduleDateTypeData = null;
        this.resetCommonContainers();
        if (this.revenueExpMidComponent)
            this.revenueExpMidComponent.resetSearch();
        this.fillAutoComplete();
    }

    private resetCommonContainers() {
        this.localvariables = new LocalVariables();
        this.entity = new RevenueExpenseDetailEntity();
    }

    private flyoffOk() {
        this.getInputfocusElem();
        this.isOpenedSearch = false;
    }

    private openCloseCurrentStatusFlyoffSearch() {
        this.isOpenedSearch = !this.isOpenedSearch;
        this.localvariables.selectedSourceStatusDataTemp = null;

    }

    private onClickAdd() {    
        this.SetSpliterHeight(this.windowCurrentHeight);
        this.onClickAddRecord();
    }

    private onselSourceStatusDetail(e) {
        this.localvariables.selectedSourceStatusDataTemp = e.dataItem.sourceStatus;
    }

    private ondblClickSourceStatusDetailSearch(e) {
        this.localvariables.selectedSourceStatusDataTemp = null;
        this.getInputfocusElem();
    }

    private onClickViewSearchDetails() {
        this.globalSettings.dataStagingUserSelection.parentChildSharedVariables = new SharedData();
        this.globalSettings.dataStagingUserSelection.parentChildSharedVariables.headerSourceCode = this.entity.revenueExpenseHeadingDetailEntity.sourceCode;
        this.globalSettings.dataStagingUserSelection.parentChildSharedVariables.headerFrequencyDesc = this.entity.revenueExpenseHeadingDetailEntity.frequencyDesc;
        this.globalSettings.dataStagingUserSelection.parentChildSharedVariables.headerSourceTypeDescription = this.entity.revenueExpenseHeadingDetailEntity.sourceTypeDescription;
        this.globalSettings.dataStagingUserSelection.parentChildSharedVariables.headerSelectedScheduledDateData = this.localvariables.selectedScheduledDateData;
        this.globalSettings.dataStagingUserSelection.parentChildSharedVariables.typeIndicator = this.localvariables.selectedTableIndicatorValue;
        this.globalSettings.dataStagingUserSelection.parentChildSharedVariables.sourceCode = this.localvariables.selectedSourceCodeValue;
        this.globalSettings.dataStagingUserSelection.parentChildSharedVariables.scheduleId = this.localvariables.selectedScheduledDateAbbr;
        this.globalSettings.dataStagingUserSelection.parentChildSharedVariables.sourceScheduleId = this.localvariables.selectedScheduledDateValue;
        this.globalSettings.dataStagingUserSelection.parentChildSharedVariables.sortType = this.revenueExpMidComponent.localvariables.selectedSortTypeValue;
        this.globalSettings.dataStagingUserSelection.parentChildSharedVariables.measureTypeCode = this.revenueExpMidComponent.localvariables.selectedMeasureTypeValue;
        this.globalSettings.dataStagingUserSelection.parentChildSharedVariables.sourceScheduleList = this.localvariables.selectedScheduleDateTimeValue;
        if (this.revenueExpMidComponent) {
            this.globalSettings.dataStagingUserSelection.parentChildSharedVariables.productId = this.revenueExpMidComponent.selectedTitleSeriesSelectionValue == 'T' ? this.revenueExpMidComponent.localvariables.selectedProductId : this.revenueExpMidComponent.localvariables.episodeProductId;
            this.globalSettings.dataStagingUserSelection.parentChildSharedVariables.glSourceCode = this.revenueExpMidComponent.localvariables.selectedGLSrc;
            this.globalSettings.dataStagingUserSelection.parentChildSharedVariables.glCode = this.revenueExpMidComponent.localvariables.selectedGLSrc;
            this.globalSettings.dataStagingUserSelection.parentChildSharedVariables.territoryCode = this.revenueExpMidComponent.localvariables.selectedTerritoryName;
            this.globalSettings.dataStagingUserSelection.parentChildSharedVariables.licenseId = this.revenueExpMidComponent.localvariables.selectedLicenseSrce;
            this.globalSettings.dataStagingUserSelection.parentChildSharedVariables.dataOriginSourceCd = this.revenueExpMidComponent.localvariables.electedDataSourceOrigin;
            this.globalSettings.dataStagingUserSelection.parentChildSharedVariables.dataOriginCode = this.revenueExpMidComponent.localvariables.selectedDataSource;
            this.globalSettings.dataStagingUserSelection.parentChildSharedVariables.distributorChannelId = this.revenueExpMidComponent.localvariables.selectedDistributionChannelData;
            this.globalSettings.dataStagingUserSelection.parentChildSharedVariables.mfmCode = this.revenueExpMidComponent.localvariables.selectedMadeForMarketData;
            this.globalSettings.dataStagingUserSelection.parentChildSharedVariables.r2mCode = this.revenueExpMidComponent.localvariables.selectedReleaseToMarketData;

        }
        this.globalSettings.currentScreen.routelink = "/datastaging/datastg-tmp-revexpsearchdtls";
        this.navigateToParentChildPage(this.globalSettings, this.zone);
    }

    private closeCustom()
    {
        this.pageIsInAddEditMode = false;        
        this.setTogglePanel(true, true, false);
        this.ChangePanSizeToMax();                 
        if ((this.entity.revenueExpenseHeadingDetailEntity.sourceTypeDescription == "MANUAL" || this.entity.revenueExpenseHeadingDetailEntity.sourceTypeCodeOverrideDesc == "MANUAL")
            && this.entity.revenueExpenseHeadingDetailEntity.noSourceIndicator == false && this.entity.revenueExpenseHeadingDetailEntity.addEdit != "Y")
            this.setButtonPanelAccess(false, true, true);
        else
            this.setButtonPanelAccess(true, true, true);
    }
}

class LocalVariables {
    selectedTableIndicatorValue: string;
    selectedSourceCodeValue: string;
    selectedScheduledDateValue: number;
    selectedScheduledDateAbbr: number;
    selectedScheduledDateData: string;
    selectedScheduleDateTimeValue: string;
    selectedSourceStatusData: string;
    selectedSourceStatusDataTwo: string;
    selectedQuantityTypeData: string;
    selectedFiscalDay: Date;
    selectedAddSeries: string;
    selectedAddFiscalDay: string;
    selectedAddReportingDay: string;
    selectedAddOriginatingFiscalDay: string;
    selectedAddDollars: string;
    selectedSourceStatusDataTemp: string;
}

class RevenueExpenseDetailEntity {
    actualDebitDollar: number;
    actualCreditDollar: number;
    actualDebitDollarCount: number;
    actualCreditDollarCount: number;
    errorDebitDollar: number;
    errorCreditDollar: number;
    errorDebitDollarCount: number;
    errorCreditDollarCount: number;
    actualDebitUnit: number;
    actualCreditUnit: number;
    actualDebitUnitCount: number;
    actualCreditUnitCount: number;
    errorDebitUnit: number;
    errorCreditUnit: number;
    errorDebitUnitCount: number;
    errorCreditUnitCount: number;
    sourceScheduleId: number;
    sourceScheduleSateTime: Date;
    scheduleId: number;
    tableIndicator: string;
    sourceScheduleList: string;
    revenueExpenseHeadingDetailEntity: RevenueExpenseHeadingDetailEntity;
}

class DataContainers {
    tableIndicatorTypeData: Array<ItemData>;
    sourceCodeTypeData: Array<ItemData>;
    scheduleDateTimeTypeData: Array<ItemDataComplex>;
    scheduleDateTypeData: Array<ItemDataComplex>;
    quantityTypeData: Array<ItemData>;
    reportTypeDisableItemData: any = [];
    scheduleDateDisableItemData: any = [];
    scheduleDateTimeDisableItemData: any = [];
}

class RevenueExpenseHeadingDetailEntity {
    sourceCode: string;
    frequencyDesc: string;
    sourceTypeDescription: string;
}

class SharedData {
    typeIndicator: string;
    scheduleId: number;
    sourceCode: string;
    sourceScheduleId: number;
    sourceScheduleList: string;
    productId: string;
    labelCode: string;
    pit1800IdChild: string;
    glSourceCode: string;
    glCode: string;
    territoryCode: string;
    contractId: string;
    licenseId: string;
    dataOriginSourceCd: string;
    dataOriginCode: string;
    distributorChannelId: string;
    mfmCode: string;
    r2mCode: string;
    measureTypeCode: string;
    headerSourceCode: string;
    headerFrequencyDesc: string
    headerSourceTypeDescription: string
    headerSelectedScheduledDateData: string;
    sortType: number;
}