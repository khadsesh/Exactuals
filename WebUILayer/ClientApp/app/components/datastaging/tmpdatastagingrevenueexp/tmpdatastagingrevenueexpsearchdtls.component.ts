import { Component, ViewContainerRef, Renderer, NgZone } from '@angular/core';
import { Router } from '@angular/router';
import { ParisDBService, AuthenticationService } from '../../../../providers/providers.component';
import { DialogService } from '@progress/kendo-angular-dialog';
import { ToastsManager, ToastOptions } from 'ng2-toastr/ng2-toastr';
import { GlobalSettings } from '../../../config/global-settings';
import { ToasterType, ApiActionName, UserMessages, GridRecordNavDirection, SearchSetting } from '../../common/constants';
import { GridDataResult, DataStateChangeEvent } from "@progress/kendo-angular-grid";
import { State, process } from "@progress/kendo-data-query";
import { BaseComponent } from "../../common/base.component";

@Component({
    selector: 'tmpdatastagingrevenueexpsearchdtls',
    templateUrl: './tmpdatastagingrevenueexpsearchdtls.component.html',    
    host: { '(window:resize)': 'onWindowResize($event)' }
})

export class TmpDataStagingRevenueExpSearchDtlsComponent extends BaseComponent {
    private lastPaggingDirection: string;

    constructor(public _router: Router, public aservice: AuthenticationService, public _message: DialogService, public toastr: ToastsManager, public vcr: ViewContainerRef, public toastrOptions: ToastOptions, private globalSettings: GlobalSettings, public service: ParisDBService, private renderer: Renderer, private zone: NgZone) {
        super(_router, aservice, _message, toastr, vcr, toastrOptions, service);
        this.isLoading = true;        
        this.searchModel = new SearchContext();
    }

    ngOnInit() {
        this.overrideActualAccessControl(true, true, true);
        this.setWindowAccessId(this.globalSettings, true);
        this.SetSpliterHeight(window.innerHeight);
        this.windowCurrentHeight = window.innerHeight;
        this.gridSearch();
    }

    ngDoCheck() {
        this.config.height = this.setGridViewHeight(50);
    }

    ngOnDestroy()
    {
        this.globalSettings.dataStagingUserSelection.parentChildSharedVariables = null;
    }

    private gridSearch() {               
        this.isLoading = true;
        this.gridData = null;
        this.GridResult = null;
        this.service.PostData({
            SearchParameter: this.globalSettings.dataStagingUserSelection.parentChildSharedVariables,
            Direction: this.searchModel.direction,
            OldTempId: this.searchModel.oldTempId,
            OldSortValue: this.searchModel.oldSortValue
        }, this.controllerName, 'GetRevenueExpSearchDetails').subscribe(result => {
            this.message = result.json().message;
            this.isLoading = false;
            if (this.message.status) {
                this.GridResult = result.json().entityList;
                if (this.mode != UserMessages.PageModeEdit)
                    this.onReturn();
                if (this.selectedRow)
                    this.onSelectGridRow(this.selectedRow);
                this.disableEditDeletewithNoResult();
                this.loadData();
                this.postLoadGridData();
            }
            else
                this.showToastrMessage(result.json().message.lastUserMessage, '', ToasterType.Info);
            this.isLoading = false;
        }, errData => { this.isLoading = false; });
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
        if (this.lastPaggingDirection == GridRecordNavDirection.Last) {
            this.showMessage(UserMessages.PaggingRevertingMsg).subscribe(result => {
                this.lastPaggingDirection = '';
                this.searchModel.Direction = GridRecordNavDirection.Current;
                this.gridSearch();
            });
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
        this.searchModel.direction = direction;
        let index = this.gridData.total;
        if (index > SearchSetting.DBPaggingSize || (direction == GridRecordNavDirection.Previous || direction == GridRecordNavDirection.First || direction == GridRecordNavDirection.Last)) {
            this.searchModel.OldTempId = this.gridData.data[0].TempRevenueId,
                this.gridSearch();
        }
        else
            this.showMessage(UserMessages.NoMoreRecordError);
    }

    private onClickBack() {     
        this.globalSettings.currentScreen.routelink = "/datastaging/datastg-tmp-revexp";
        this.navigateToParentChildPage(this.globalSettings, this.zone);
    }

    GridModel = [
        { field: 'TempRevenueId', title: 'Temp Revenue id', width: 0, filterable: true, hidden: true },
        { field: 'ProductId', title: 'Product id', width: 0, filterable: true, hidden: true },
        { field: 'ProductTitle', title: 'Product Title', width: 150, filterable: true, },
        { field: 'SelectionId', title: 'Selection id', width: 0, filterable: true, hidden: true },
        { field: 'SelectionTitle', title: 'Selection Title', width: 150, filterable: true, },
        { field: 'GLSourceCode', title: 'GL Source', width: 100, filterable: true, },
        { field: 'GLCode', title: 'GL Cd', width: 100, filterable: true, },
        { field: 'GLDescription', title: 'GL Description', width: 150, filterable: true, },
        { field: 'GLTolIndicator', title: 'GL Tol', width: 100, filterable: true, },
        { field: 'TerritoryCode', title: 'Terr Code', width: 100, filterable: true, },
        { field: 'TerritoryName', title: 'Terr Name', width: 100, filterable: true, },
        { field: 'MFMCode', title: 'MFM', width: 100, filterable: true, },
        { field: 'R2MCode', title: 'R2M', width: 100, filterable: true, },
        { field: 'ProductAllocationIndicator', title: 'Alloc', width: 100, filterable: true, },
        { field: 'TerritoryAllococationIndicator', title: 'Terr Alloc', width: 100, filterable: true, },
        { field: 'SelectionAllocationIndicator', title: 'Selection Alloc', width: 150, filterable: true, },
        { field: 'PropertyAllocationIndicator', title: 'Property Alloc', width: 150, filterable: true, },
        { field: 'QTYTypeCode', title: 'Qty Type Cd', width: 150, filterable: true, },
        { field: 'QuantityTypeDescription', title: 'Qty Type', width: 150, filterable: true, },
        { field: 'DollarAmount', title: 'Dollars', width: 150, filterable: true, },
        { field: 'UnitAmount', title: 'Units', width: 150, filterable: true, },
        { field: 'LicenseSourceCode', title: 'License Srce', width: 150, filterable: true, },
        { field: 'LicenseCode', title: 'License cd', width: 150, filterable: true, },
        { field: 'ContractSourceCode', title: 'Contract Srce', width: 150, filterable: true, },
        { field: 'ContractCode', title: 'Contract cd', width: 150, filterable: true, },
        { field: 'SourceScheduleId', title: 'Source Schedule Id', width: 150, filterable: true, },
        { field: 'CategoryAllocIndicator', title: 'Category Alloc Ind', width: 150, filterable: true, },
        { field: 'PIT1800Id', title: 'Pit1800 id', width: 150, filterable: true, },
    ];
}

class SearchContext {    
    direction: string = GridRecordNavDirection.Current;
    oldTempId: number;
    oldSortValue : string
}