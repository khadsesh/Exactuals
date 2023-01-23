import { Component, ViewContainerRef } from '@angular/core';
import { Router } from '@angular/router';
import { BaseComponent, ItemData } from '../../common/base.component';
import { ParisDBService, AuthenticationService, AutocompleteService } from '../../../../providers/providers.component';
import { DialogService } from '@progress/kendo-angular-dialog';
import { ToastsManager, ToastOptions } from 'ng2-toastr/ng2-toastr';
import { GlobalSettings } from '../../../config/global-settings';
import { ToasterType, ApiActionName, UserMessages, DefaultSelections, Formats } from '../../common/constants';
@Component({
    selector: 'schedulingcalcmasterrates',
    templateUrl: './schedulingcalcmasterrates.component.html',
    host: { '(window:resize)': 'onWindowResize($event)' }
})

export class SchedulingCalcMasterRatesComponent extends BaseComponent {
    private sourceCodeAutoDataList: Array<ItemData>;
    private previousPeriodsDataList: Array<ItemData>;
    private localVariables: LocalVariables;
    private selectedSource: string = DefaultSelections.DataStagingSelectedSource;

    constructor(public _router: Router, public aservice: AuthenticationService, public _message: DialogService, public toastr: ToastsManager, public vcr: ViewContainerRef, public toastrOptions: ToastOptions, private globalSettings: GlobalSettings, public service: ParisDBService, private autoservice: AutocompleteService) {
        super(_router, aservice, _message, toastr, vcr, toastrOptions, service);
        this.isLoading = true;
        this.resetContainers();
        this.fillAutoComplete();
    }

    ngOnInit() {
        this.setWindowAccessId(this.globalSettings);
        this.SetSpliterHeight(window.innerHeight);
    }

    ngDoCheck() {
        this.config.height = this.setGridViewHeight(50);
    }

    private fillAutoComplete() {
        this.getCalcMasterSourceTypeList();
        this.getPreviousPeriodsTypeList();
    }

    private resetContainers() {
        this.entity = new Entity();
        this.localVariables = new LocalVariables();
    }

    private gridSearch() {
        this.getGridData(this.entity);
    }

    private getCalcMasterSourceTypeList() {
        this.autoservice.GetListItemData({}, ApiActionName.GetCalcMasterR2MSourceList).subscribe(result => {
            this.sourceCodeAutoDataList = result.json();
            if (this.globalSettings.dataStagingUserSelection.SourceCode) {
                if ((this.sourceCodeAutoDataList ? this.sourceCodeAutoDataList.findIndex(i => i.itemValue == this.globalSettings.dataStagingUserSelection.SourceCode) : -1) >= 0)
                    this.entity.source = this.selectedSource = this.globalSettings.dataStagingUserSelection.SourceCode
            }
            else
                this.entity.source = this.getItemDataFromContainer(this.sourceCodeAutoDataList, DefaultSelections.DataStagingSelectedSource);
            this.gridSearch();
        }, errData => { this.isLoading = false; });
    }

    private getPreviousPeriodsTypeList() {
        this.autoservice.GetListItemData({}, ApiActionName.GetPreviousPeriodsList).subscribe(result => {
            this.previousPeriodsDataList = result.json();
        }, errData => { this.isLoading = false; });
    }

    private onSourceCodeAutoDataChange(value) {
        if (value) {
            this.entity.source = this.globalSettings.dataStagingUserSelection.SourceCode = value;
            this.selectedSource = value;
        }
        else
            this.entity.source = this.selectedSource = null;
        this.mode = null;
        this.gridSearch();
    }

    private onPreviousPeriodsAutoDataChange(value) {
        this.entity.priorPeriod = value
        this.localVariables.selectedPriorPeriodData = this.getItemDataFromContainer(this.previousPeriodsDataList, this.entity.priorPeriod);
    }

    private onClickAdd() {
        if (!this.entity.source) {
            this.showMessage("Please select source");
            return;
        }
        this.resetContainers()
        this.entity.source = this.selectedSource;
        this.onClickAddRecord();
    }

    private onClickDelete() {
        this.onClickDeleteRecord();
    }

    public postonDeleteGridRow() {
        this.entity.source = this.selectedSource;
        this.getGridData(this.entity);
    }

    private onClickSave() {
        this.entity.rate = (this.entity.ratePercent / 100).toFixed(2);
        this.entity.source = this.selectedSource;
        this.onClickSaveRecord(this.entity);
    }

    public postInsertUpdateGrid() {
        this.gridSearch();
    }

    public postonSelectGridRow(e) {
        this.getSelectedRecordData();
        this.entity.source = this.selectedSource;
    }

    public postonDoubleClickGridRow() {
        this.getSelectedRecordData();
        this.entity.source = this.selectedSource;
    }

    public postclickUpdateRecord() {
        this.entity.ratePercent = this.entity.rate * 100;
    }

    private getSelectedRecordData() {
        this.localVariables.selectedPriorPeriodData = this.getItemDataFromContainer(this.previousPeriodsDataList, this.entity.priorPeriod);
    }

    private closeChild() {
        this.close();
        if (this.selectedRow)
            this.onSelectGridRow(this.selectedRow);
    }

    private onClickClear() {
        this.localVariables.selectedPriorPeriodData = null;
        this.entity.ratePercent = null;
    }

    public processGridResultBeforeLoadData() {
        this.GridResult.forEach((d) => {
            if (d.effectiveDate)
                d.effectiveDate = new Date(this.datePipe.transform(d.effectiveDate, Formats.DateFormat));
        });
    }

    GridModel = [
        {
            field: 'hvArCalcRulesRateId',
            title: 'HvArCalcRulesRateId',
            width: 0,
            filterable: true,
            hidden: true
        },
        {
            field: 'priorPeriodGridCol',
            title: 'Prior Period',
            width: 100,
            filterable: true,
        },
        {
            field: 'priorPeriod',
            title: 'Prior Period',
            width: 100,
            hidden: true
        },
        {
            field: 'rate',
            title: 'Rate',
            width: 150,
            filterable: true,
            format: '{0:n}',
            filter: 'numeric'
        },
        {
            field: 'effectiveDate',
            title: 'Effective Date',
            width: 150,
            filterable: true,
            filter: "date",
            format: "{0:d}"
        }
    ];
}

class Entity {
    priorPeriod: string;
    rate: number;
    ratePercent: number;
    hvArCalcRulesRateId: number;
    effectiveDate: string;
    source: string;
}

class LocalVariables {
    selectedPriorPeriodData: string;
}