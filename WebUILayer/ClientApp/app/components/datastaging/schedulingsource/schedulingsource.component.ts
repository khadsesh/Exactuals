import { Component, NgZone, ViewContainerRef, DoCheck, Renderer } from '@angular/core';
import { Router } from '@angular/router';
import { BaseComponent, ItemData } from '../../common/base.component';
import { ParisDBService, AuthenticationService, AutocompleteService } from '../../../../providers/providers.component';
import { DialogService } from '@progress/kendo-angular-dialog';
import { ToastsManager, ToastOptions } from 'ng2-toastr/ng2-toastr';
import { GlobalSettings } from '../../../config/global-settings';
import { ApiActionName, UserMessages, SchedulingSourceConstants, Formats, SystemSourceCodes, SystemFrequencySourceCodes, SystemSourceCodesFeeder } from '../../common/constants';

@Component({
    selector: 'schedulingsource',
    templateUrl: './schedulingsource.component.html',
    host: { '(window:resize)': 'onWindowResize($event)' }
})

export class SchedulingSourceComponent extends BaseComponent {
    private sourceCodeTypeData: Array<ItemData>;
    private quantityTypeCodeData: Array<ItemData>;
    private feederSystemCodeTypeData: Array<ItemData>;
    private sourceTypeCodeData: Array<ItemData>;
    private sourceFrequencyTypeData: Array<ItemData>;
    private localVariables: LocalVariables;

    constructor(public _router: Router, public aservice: AuthenticationService, public _message: DialogService, public toastr: ToastsManager, public vcr: ViewContainerRef, public toastrOptions: ToastOptions, private zone: NgZone, private globalSettings: GlobalSettings, public service: ParisDBService, private autoservice: AutocompleteService, private renderer: Renderer) {
        super(_router, aservice, _message, toastr, vcr, toastrOptions, service);
        this.isLoading = true;
        this.reInitialiseContainers();
        this.preservesearchcontext = true;
        this.globalSettings.dataStagingUserSelection.sourceCode = this.globalSettings.dataStagingUserSelection.feederSystemCode = this.globalSettings.dataStagingUserSelection.calculateSourceCode = this.globalSettings.dataStagingUserSelection.sourceScheduleHeader = this.globalSettings.dataStagingUserSelection.sourceLayoutHeader = this.globalSettings.dataStagingUserSelection.sourceLayoutHeader = "";
        this.fillAutoComplete();
    }

    ngOnInit() {
        this.setWindowAccessId(this.globalSettings);
        this.SetSpliterHeight(window.innerHeight);
        if (this.preservesearchcontext)
            this.GetPreferenceDetails();
    }

    ngDoCheck() {
        this.config.height = this.setGridViewHeight(50);
    }

    ngOnDestroy() {
        this.globalSettings.isSearchReset = false;
    }

    private fillAutoComplete() {
        this.getSourceCodeList();
        this.getSourceTypeList();
        this.getSourceFrequencyList();
        this.getQuantityTypeCodeList();
        this.getFeederSystemCodeList();
    }

    private onClickSearch() {
        this.mode = null;
        this.entity = new Entity();
        this.searchModel.PreserveSearchContext = this.preservesearchcontext;
        this.getGridData(this.searchModel);
    }

    private onClickReset() {
        this.onClickResetSearch(this.globalSettings, this.renderer);
        this.reInitialiseContainers();
    }

    private reInitialiseContainers() {
        this.searchModel = new SearchContext();
        this.localVariables = new LocalVariables();
        this.entity = new Entity();
    }

    public postLoadGridData() {
        this.GridResult.forEach((d) => {
            if (d.effectiveDate != null)
                d.effectiveDate = new Date(this.datePipe.transform(d.effectiveDate, Formats.DateFormat));
            if (d.expiryDate != null)
                d.expiryDate = new Date(this.datePipe.transform(d.expiryDate, Formats.DateFormat));
        });
    }

    public postonSelectGridRow(e) {
        this.postGridRowClick(e);
    }

    public postonDoubleClickGridRow(e) {
        this.postGridRowClick(e)
    }

    private postGridRowClick(e) {
        this.setGloblaVariables(e.dataItem.sourceCode, e.dataItem.feederSystemCode, e.dataItem.calculateSourceCode, e.dataItem.sourceCode + ", " + e.dataItem.frequency, e.dataItem.sourceCode + ", " + e.dataItem.sourceType + ", " + e.dataItem.frequency)
        this.getGridSelectedRecord({ sourceCode: e.dataItem.sourceCode });
    }

    public postSelectedRecord() {
        this.localVariables.selectedQuantityTypeCodeTypeData = this.getItemDataFromContainer(this.quantityTypeCodeData, this.entity.quantityTypeCode);
        this.localVariables.selectedFeederSystemCodeTypeData = this.getItemDataFromContainer(this.feederSystemCodeTypeData, this.entity.feederSystemCode);
        this.localVariables.selectedSourceTypeCodeTypeData = this.getItemDataFromContainer(this.sourceTypeCodeData, this.entity.sourceTypeCode);
        this.localVariables.selectedReconSourceTypeCodeTypeData = this.getItemDataFromContainer(this.sourceTypeCodeData, this.entity.reconSourceTypeCode);
        this.localVariables.selectedSourceFrequencyTypeData = this.getItemDataFromContainer(this.sourceFrequencyTypeData, this.entity.frequencyCode);
        this.localVariables.selectedbeginDate = this.ConvertToDateFormat(this.entity.effectiveDate);
        this.localVariables.selectedendDate = this.ConvertToDateFormat(this.entity.expiryDate);
        this.entity.effectiveDate = this.entity.effectiveDate ? this.ConvertToStringDateFormat(new Date(this.datePipe.transform(this.entity.effectiveDate, Formats.DateFormat))) : null;
        this.entity.expiryDate = this.entity.expiryDate ? this.ConvertToStringDateFormat(new Date(this.datePipe.transform(this.entity.expiryDate, Formats.DateFormat))) : null;
    }

    private onClickAdd() {
        this.entity = new Entity();
        this.localVariables = new LocalVariables();
        this.onClickAddRecord();
    }

    public postclickAddRecord() {
        this.entity.financialindicator = true;
        this.localVariables.selectedFeederSystemCodeTypeData = this.getItemDataFromContainer(this.feederSystemCodeTypeData, SchedulingSourceConstants.ME);
        this.entity.feederSystemCode = SchedulingSourceConstants.ME;
        this.entity.sourceFileName = SchedulingSourceConstants.SourceFileName;
        this.entity.glSourceCode = SchedulingSourceConstants.GLSourceCode;
        this.localVariables.selectedQuantityTypeCodeTypeData = this.getFirstItemDataFromContainer(this.quantityTypeCodeData);
        this.localVariables.selectedSourceTypeCodeTypeData = this.getFirstItemDataFromContainer(this.sourceTypeCodeData);
        this.localVariables.selectedReconSourceTypeCodeTypeData = this.getFirstItemDataFromContainer(this.sourceTypeCodeData);
        this.localVariables.selectedSourceFrequencyTypeData = this.getFirstItemDataFromContainer(this.sourceFrequencyTypeData);
        this.entity.quantityTypeCode = this.getFirstItemValueFromContainer(this.quantityTypeCodeData);
        this.entity.sourceTypeCode = this.getFirstItemValueFromContainer(this.sourceTypeCodeData);
        this.entity.reconSourceTypeCode = this.getFirstItemValueFromContainer(this.sourceTypeCodeData);
        this.entity.frequencyCode = this.getFirstItemValueFromContainer(this.sourceFrequencyTypeData);
        this.getInputfocusElem();
    }

    private onClickDelete() {
        this.entity.sourceCode ? this.onClickDeleteRecord() : this.showMessage(UserMessages.OnDeleteNoRecordSelectedError);
    }

    public postonDeleteGridRow() {
        this.entity = new Entity();
        this.localVariables = new LocalVariables();
        this.searchModel.SourceCode = null;
        this.getSourceCodeList();
        this.getGridData(this.searchModel);
        this.setGloblaVariables('', '', '', '', '');
    }

    private onClickSave() {
        if (this.localVariables.selectedbeginDate && !this.isValidDateRange("Begin Date", this.localVariables.selectedbeginDate))
            return;
        if (this.localVariables.selectedendDate && !this.isValidDateRange("End Date", this.localVariables.selectedendDate))
            return;
        if (this.localVariables.selectedbeginDate && this.localVariables.selectedendDate && this.localVariables.selectedendDate < this.localVariables.selectedbeginDate) {
            this.showMessage(UserMessages.EndDateError);
            return;
        }
        if (!this.validateDate(this.entity.expiryDate)) {
            if (this.entity.expiryDate == Formats.DatePlaceHolder)
                this.entity.expiryDate = null;
            else {
                this.showMessage("Invalid End Date ");
                return;
            }
        }
        this.onClickSaveRecord(this.entity);
    }

    public postInsertUpdateGrid() {
        this.getSourceCodeList();
        this.getGridData(this.searchModel);
    }

    private checkFormValid() {
        if (!this.entity.sourceCode || !this.entity.sourceDescription || !this.entity.quantityTypeCode || !this.entity.feederSystemCode || !this.entity.sourceTypeCode || !this.entity.reconSourceTypeCode ||
            !this.entity.frequencyCode || !this.entity.effectiveDate || this.disableSaveButton || !this.localVariables.selectedbeginDate)
            return true;
        if (this.entity.feederSystemCode == SchedulingSourceConstants.ME && (!this.entity.sourceFileName || !this.entity.glSourceCode || this.disableSaveButton))
            return true;
        else
            return false;
    }

    private closeChild() {
        this.close();
        if (this.selectedRow)
            this.onSelectGridRow(this.selectedRow);
    }

    private navigateToChildpage(childUrl) {
        if (this.globalSettings.dataStagingUserSelection.sourceCode) {
            this.globalSettings.currentScreen.routelink = childUrl;
            this.navigateToParentChildPage(this.globalSettings, this.zone);
        }
        else {
            this.showMessage(UserMessages.SecheduleSelectSourceCodeError);
            this.isLoading = false;
        }
    }

    private getSourceCodeList() {
        this.autoservice.GetListItemData({ itemValue: SystemSourceCodes.SourceCode }, ApiActionName.GetSystemSourceCodesDescription).subscribe(result => {
            this.sourceCodeTypeData = result.json();
            this.isLoading = false;
        }, errData => { this.isLoading = false; });
    }

    private getSourceTypeList() {
        this.autoservice.GetListItemData({ itemValue: SystemFrequencySourceCodes.SourceType }, ApiActionName.GetSystemFrequencySourceCodes).subscribe(result => {
            this.sourceTypeCodeData = result.json();
            this.isLoading = false;
        }, errData => { this.isLoading = false; });
    }

    private getSourceFrequencyList() {
        this.autoservice.GetListItemData({ itemValue: SystemFrequencySourceCodes.SourceFrequency }, ApiActionName.GetSystemFrequencySourceCodes).subscribe(result => {
            this.sourceFrequencyTypeData = result.json();
            this.isLoading = false;
        }, errData => { this.isLoading = false; });
    }

    private getQuantityTypeCodeList() {
        this.autoservice.GetListItemData({ itemValue: SystemFrequencySourceCodes.QuantityType }, ApiActionName.GetSystemFrequencySourceCodes).subscribe(result => {
            this.quantityTypeCodeData = result.json();
            this.isLoading = false;
        }, errData => { this.isLoading = false; });
    }

    private getFeederSystemCodeList() {
        this.autoservice.GetListItemData({ itemValue: SystemSourceCodesFeeder.FeederSystem }, ApiActionName.GetSystemSourceCodesFeeder).subscribe(result => {
            this.feederSystemCodeTypeData = result.json();
            this.isLoading = false;
        }, errData => { this.isLoading = false; });
    }

    private onRdFinancialDataClick() {
        this.localVariables.selectedFinancialIndicator = this.entity.financialindicator = true;
    }

    private onRdNonFinancialDataClick() {
        this.localVariables.selectedFinancialIndicator = this.entity.financialindicator = false;
    }

    private onSearchSourceCodeChange(value) {
        this.searchModel.SourceCode = value ? this.getItemDataFromContainer(this.sourceCodeTypeData, value) : null;
    }

    private onSearchSourceTypeChange(value) {
        this.searchModel.SourceTypeCode = value ? value : null;
        this.searchModel.searchSourceTypeData = value ? this.getItemDataFromContainer(this.sourceTypeCodeData, value) : null;
    }

    private onSearchSourceFrequency(value) {
        this.searchModel.FrequencyCode = value ? value : null;
        this.searchModel.searchFrequencyTypeData = value ? this.getItemDataFromContainer(this.sourceFrequencyTypeData, value) : null;
    }

    private onQuantityTypeChange(value) {
        this.entity.quantityTypeCode = value;
        this.localVariables.selectedQuantityTypeCodeTypeData = this.getItemDataFromContainer(this.quantityTypeCodeData, value);
    }

    private onFeederSystemCodeTypeChange(value) {
        this.entity.feederSystemCode = value;
        this.localVariables.selectedFeederSystemCodeTypeData = this.getItemDataFromContainer(this.feederSystemCodeTypeData, value);
    }

    private onSourceTypeCodeTypeChange(value) {
        this.entity.sourceTypeCode = value;
        this.localVariables.selectedSourceTypeCodeTypeData = this.getItemDataFromContainer(this.sourceTypeCodeData, value);
    }

    private onReconSourceTypeCodeTypeChange(value) {
        this.entity.reconSourceTypeCode = value;
        this.localVariables.selectedReconSourceTypeCodeTypeData = this.getItemDataFromContainer(this.sourceTypeCodeData, value);
    }

    private onSourceFrequencyTypeChange(value) {
        this.entity.frequencyCode = value;
        this.localVariables.selectedSourceFrequencyTypeData = this.getItemDataFromContainer(this.sourceFrequencyTypeData, value);
    }

    private onChangeBeginDate(value) {
        this.localVariables.selectedbeginDate = value;
        this.entity.effectiveDate = this.ConvertToStringDateFormat(value);
    }

    private onChangeEndDate(value) {
        this.localVariables.selectedendDate = value;
        this.entity.expiryDate = this.ConvertToStringDateFormat(value);
    }

    private onClearBeginDate(value) {
        this.entity.effectiveDate = this.localVariables.selectedbeginDate = null;
    }

    private onClearEndDate(value) {
        this.entity.expiryDate = this.localVariables.selectedendDate = null;
    }

    public postGetPreferenceDetails() {
        if (this.searchModel) {
            this.getGridData(this.searchModel);
            this.searchModel.PreserveSearchContext = true;
            this.searchModel.searchSourceTypeData = this.getItemDataFromContainer(this.sourceTypeCodeData, this.searchModel.SourceTypeCode);
            this.searchModel.searchFrequencyTypeData = this.getItemDataFromContainer(this.sourceFrequencyTypeData, this.searchModel.FrequencyCode);
        }
    }

    private setGloblaVariables(sourceCode, feederSystemCode, calculateSourceCode, sourceScheduleHeader, sourceLayoutHeader) {
        this.globalSettings.dataStagingUserSelection.sourceCode = sourceCode;
        this.globalSettings.dataStagingUserSelection.feederSystemCode = feederSystemCode;
        this.globalSettings.dataStagingUserSelection.calculateSourceCode = calculateSourceCode;
        this.globalSettings.dataStagingUserSelection.sourceScheduleHeader = sourceScheduleHeader;
        this.globalSettings.dataStagingUserSelection.sourceLayoutHeader = sourceLayoutHeader;
    }

    GridModel = [
        {
            field: 'sourceCode',
            title: 'Source Code',
            width: 70,
            filterable: true,

        },
        {
            field: 'sourceType',
            title: 'Source Type',
            width: 50,
            filterable: true,

        },
        {
            field: 'frequency',
            title: 'Frequency',
            width: 40,
            filterable: true,

        },
        {
            field: 'quantityType',
            title: 'Quantity Type',
            width: 40,
            filterable: true,

        },
        {
            field: 'effectiveDate',
            title: 'Begin Date',
            width: 40,
            filterable: true,
            filter: "date",
            format: "{0:d}",

        },
        {
            field: 'expiryDate',
            title: 'End Date',
            width: 40,
            filterable: true,
            filter: "date",
            format: "{0:d}",

        },
        {
            field: 'reconSourceType',
            title: 'Recon Source Type',
            width: 40,
            filterable: true,

        },
        {
            field: 'feederSystemCode',
            title: 'Feeder Code',
            width: 40,
            filterable: true
        },
        {
            field: 'calculateSourceCode',
            title: 'Calculate Code',
            width: 40,
            filterable: true
        }];
}
class SearchContext {
    SourceCode: string; SourceTypeCode: number; FrequencyCode: number;
    searchSourceTypeData: string;
    searchFrequencyTypeData: string;
};
class LocalVariables {
    selectedSourceFrequencyTypeData: string;
    selectedQuantityTypeCodeTypeData: string;
    selectedFeederSystemCodeTypeData: string = '';
    selectedSourceTypeCodeTypeData: string;
    selectedReconSourceTypeCodeTypeData: string;
    selectedbeginDate: Date;
    selectedendDate: Date;
    selectedFinancialIndicator: boolean;
}

class Entity {
    sourceCode: string;
    financialindicator: boolean;
    feederSystemCode: string = '';
    frequencyCode: number;
    effectiveDate: string;
    expiryDate: string;
    sourceType: string;
    frequency: string;
    quantityType: number;
    calculateSourceCode: string;
    reconSourceType: string;
    sourceDescription: string;
    quantityTypeCode: number;
    sourceTypeCode: number;
    sourceCount: number;
    periodCloseIndicator: boolean;
    reconSourceTypeCode: number;
    duplicateAllowedIndicator: boolean;
    sourceFileName: string;
    glSourceCode: string;
    calculateSourceIndicator: boolean;
    localCurrencyIndicator: boolean;
    runRevenueMatrix: boolean = true;
}





