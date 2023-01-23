import { Component, NgZone, ViewContainerRef, DoCheck, ViewChild, ElementRef, Renderer } from '@angular/core';
import { Router } from '@angular/router';
import { BaseComponent, ItemData, ItemDataComplex } from '../../common/base.component';
import { ParisDBService, AuthenticationService, AutocompleteService } from '../../../../providers/providers.component';
import { DialogService } from '@progress/kendo-angular-dialog';
import { ToastsManager, ToastOptions } from 'ng2-toastr/ng2-toastr';
import { GlobalSettings } from '../../../config/global-settings';
import { UserMessages, ApiActionName, RevenueExpenseConstants, SystemCodeConstants, SystemFrequencySourceCodes, GridRecordNavDirection, SearchSetting, ToasterType } from '../../common/constants';
import { RevenueExpMidComponent } from "../revenueexpmid/revenueexpmid.component";
import { RevenueExpenseTitleSearchComponent } from "../../flyoffsearch/revenueexpensetitlesearch.component";
import { SourceStatusDetailSearchComponent } from "../../flyoffsearch/sourcestatusdetailsearch.component";

@Component({
    selector: 'datastagingrevenueexp',
    templateUrl: './datastagingrevenueexp.component.html',    
    host: { '(window:resize)': 'onWindowResize($event)' }
})

export class DataStagingRevenueExpComponent extends BaseComponent {
    private lastPaggingDirection: string;
    private localvariables: LocalVariables;
    private dataContainers: DataContainers;
    private isToggleSearch: boolean = false;
    @ViewChild(RevenueExpMidComponent) revenueExpMidComponent;
    @ViewChild('advanceSearchElm') advanceSearchElementView: ElementRef;
    @ViewChild(RevenueExpenseTitleSearchComponent) revenueExpenseTitleSearchComponent;
    @ViewChild(SourceStatusDetailSearchComponent) sourcestatusdetailsearchComponent;

    constructor(public _router: Router, public aservice: AuthenticationService, public _message: DialogService, public toastr: ToastsManager, public vcr: ViewContainerRef, public toastrOptions: ToastOptions, private zone: NgZone, private globalSettings: GlobalSettings, public service: ParisDBService, private autoservice: AutocompleteService, private renderer: Renderer) {
        super(_router, aservice, _message, toastr, vcr, toastrOptions, service);
        this.isLoading = true;
        this.localvariables = new LocalVariables();
        this.dataContainers = new DataContainers();
        this.fillAutoComplete();
    }

    ngOnInit() {
        this.overrideActualAccessControl(true, true, true);
        this.setWindowAccessId(this.globalSettings);
        this.SetSpliterHeight(window.innerHeight);
        this.windowCurrentHeight = window.innerHeight;
        this.buttonPanelAccess.DisableAdd = true;
    }

    ngDoCheck() {
        this.config.height = this.setGridViewHeight(80);
    }

    private fillAutoComplete() {
        this.dataContainers.reportTypeDisableItemData = [];
        this.dataContainers.reportTypeDisableItemData.push('Prod Cost');
        this.dataContainers.reportTypeDisableItemData.push('Home Video');
        this.localvariables.selectedTableIndicatorValue = 'R';
        this.getTableIndicatorTypeList();
    }

    private getTableIndicatorTypeList() {
        this.autoservice.GetListItemData({}, ApiActionName.GetTableIndicatorTypeList).subscribe(result => {
            this.dataContainers.tableIndicatorTypeData = result.json();
            this.isLoading = false;
        }, errData => { this.isLoading = false; });
    }

    private onClickSearch() {
        if (!this.revenueExpMidComponent.localvariables.selectedProductId) {
            this.showMessage('Please select a Product');
            return;
        } else if (!this.revenueExpMidComponent.localvariables.selectedFiscalDate) {
            this.showMessage('Please select a Fiscal Day');
            return;
        }
        this.isToggleSearch = !this.isToggleSearch;
        this.toggleSearch();
        this.gridSearch();
        this.getHeaderDetails();
    }

    private getHeaderDetails() {
        this.localvariables.revExpHeaderDetails = null;
        this.service.GetData({
            typeIndicator: this.localvariables.selectedTableIndicatorValue,            
            OldRevenueId: this.localvariables.oldId,
            productId: this.revenueExpMidComponent.localvariables.selectedProductId,
            glSourceCode: this.revenueExpMidComponent.localvariables.selectedGLSrc,
            glCode: this.revenueExpMidComponent.localvariables.selectedGLSrc,
            territoryCode: this.revenueExpMidComponent.localvariables.selectedTerritoryName,
            licenseId: this.revenueExpMidComponent.localvariables.selectedLicenseSrce,
            dataOriginSourceCd: this.revenueExpMidComponent.localvariables.electedDataSourceOrigin,
            dataOriginCode: this.revenueExpMidComponent.localvariables.selectedDataSource,
            distributorChannelId: this.revenueExpMidComponent.localvariables.selectedDistributionChannelData,
            mfmCode: this.revenueExpMidComponent.localvariables.selectedMadeForMarketData,
            r2mCode: this.revenueExpMidComponent.localvariables.selectedReleaseToMarketData,
            dayId: this.convertDateToYYYYMMDDFormat(this.revenueExpMidComponent.localvariables.selectedFiscalDate),
            CalaculateSourceCode: this.revenueExpMidComponent.localvariables.selectedcalendarSourceValue
        }, this.controllerName, 'GetRevExpTotalDetails').subscribe(result => {
            if (result.json().message.status) {
                this.localvariables.revExpHeaderDetails = result.json().entity;
            }
            else
                this.showToastrMessage(result.json().message.lastUserMessage, '', ToasterType.Info);
            this.isLoading = false;
        }, errData => { this.isLoading = false });
    }

    private onClickReset() {
        this.onClickResetSearch(this.globalSettings, this.renderer);
        this.localvariables = new LocalVariables();
        this.fillAutoComplete();
        this.revenueExpMidComponent.onClickReset();
    }

    private onTableIndicatorTypeChange(value) {
        value ? this.localvariables.selectedTableIndicatorValue = value : this.localvariables.selectedTableIndicatorValue = null;
        if (this.revenueExpMidComponent)
            this.revenueExpMidComponent.enableDisableControl(value);
    }

    private gridSearch() {
        this.getGridData({
            typeIndicator: this.localvariables.selectedTableIndicatorValue,
            direction: this.localvariables.direction,
            OldRevenueId: this.localvariables.oldId,
            productId: this.revenueExpMidComponent.selectedTitleSeriesSelectionValue == 'T' ? this.revenueExpMidComponent.localvariables.selectedProductId : this.revenueExpMidComponent.localvariables.episodeProductId,
            glSourceCode: this.revenueExpMidComponent.localvariables.selectedGLSrc,
            glCode: this.revenueExpMidComponent.localvariables.selectedGLSrc,
            territoryCode: this.revenueExpMidComponent.localvariables.selectedTerritoryName,
            licenseId: this.revenueExpMidComponent.localvariables.selectedLicenseSrce,
            dataOriginSourceCd: this.revenueExpMidComponent.localvariables.electedDataSourceOrigin,
            dataOriginCode: this.revenueExpMidComponent.localvariables.selectedDataSource,
            distributorChannelId: this.revenueExpMidComponent.localvariables.selectedDistributionChannelData,
            mfmCode: this.revenueExpMidComponent.localvariables.selectedMadeForMarketData,
            r2mCode: this.revenueExpMidComponent.localvariables.selectedReleaseToMarketData,
            dayId: this.convertDateToYYYYMMDDFormat(this.revenueExpMidComponent.localvariables.selectedFiscalDate),
            CalaculateSourceCode: this.revenueExpMidComponent.localvariables.selectedcalendarSourceValue
        });
    }

    private onClickFirst() {
        this.lastPaggingDirection = '';
        this.processGridReBind(GridRecordNavDirection.First);
    }

    private onClickPrevious() {
        this.lastPaggingDirection = '';
        this.processGridReBind(GridRecordNavDirection.Previous);
    }

    private onClickNext() {
        if (this.lastPaggingDirection == GridRecordNavDirection.Last || this.gridData.total < SearchSetting.DBPaggingSize) {
            this.showMessage(UserMessages.NoMoreRecordError);
        }
        else {
            this.lastPaggingDirection = '';
            this.processGridReBind(GridRecordNavDirection.Next);
        }
    }

    private onClickLast() {
        this.lastPaggingDirection = GridRecordNavDirection.Last;
        this.processGridReBind(GridRecordNavDirection.Last);
    }

    private processGridReBind(direction) {
        this.localvariables.oldId = null;
        this.localvariables.direction = direction;
        let index = this.gridData.total;
        let rowIndex = 0;
        if (this.localvariables.direction != GridRecordNavDirection.Previous) {
            rowIndex = index - 1;
        }
        if (this.localvariables.direction == GridRecordNavDirection.Previous || this.localvariables.direction == GridRecordNavDirection.Next) {
            this.localvariables.oldId = this.gridData.data[rowIndex].revenueId;
        }
        this.gridSearch();
    }

    public postonDoubleClickGridRow(e) {
        this.getRecordDetail(e);
    }

    public postonSelectGridRow(e) {
        this.getRecordDetail(e);
    }

    private getRecordDetail(e) {
        this.getGridSelectedRecord({
            revenueId: this.entity.revenueId,
            TypeIndicator: this.localvariables.selectedTableIndicatorValue
        });
    }

    private toggleSearch()
    {
        this.SetSpliterHeight(window.innerHeight);
        this.windowCurrentHeight = window.innerHeight;
    }


    GridModel = [
        { field: 'productTitle', title: 'Product', width: 150, filterable: true, },
        { field: 'glSourceCode', title: 'GL Source', width: 100, filterable: true, },
        { field: 'glDescription', title: 'GL Description', width: 250, filterable: true, },
        { field: 'territoryCode', title: 'Territory Type', width: 100, filterable: true, },
        { field: 'territoryName', title: 'Territory', width: 250, filterable: true, },
        { field: 'mfmCode', title: 'MFM', width: 70, filterable: true, },
        { field: 'r2MCode', title: 'R2M', width: 70, filterable: true, },
        { field: 'qtyTypeCode', title: 'Qty Type', width: 100, filterable: true, },
        { field: 'dollarAmount', title: 'Dollars Net', width: 150, filterable: true, filter: 'numeric'},
        { field: 'unitNet', title: 'Units Amt', width: 150, filterable: true, },
        { field: 'licenseSourceCode', title: 'License Source', width: 150, filterable: true, },
        { field: 'licenseCode', title: 'License Code', width: 150, filterable: true, }
    ];
}

class LocalVariables {
    selectedTableIndicatorData: string;
    selectedTableIndicatorValue: string;
    direction: string = GridRecordNavDirection.Current;
    oldId: number;
    revExpHeaderDetails: any;
}

class DataContainers {
    tableIndicatorTypeData: Array<ItemData>;
    reportTypeDisableItemData: any = [];
}