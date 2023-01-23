import { Component, ViewContainerRef, DoCheck } from '@angular/core';
import { BaseComponent, ItemData } from '../../common/base.component';
import { ParisDBService, AuthenticationService, AutocompleteService } from '../../../../providers/providers.component';
import { Router } from '@angular/router';
import { ToastsManager, ToastOptions } from 'ng2-toastr/ng2-toastr';
import { DialogService } from '@progress/kendo-angular-dialog';
import { GlobalSettings } from '../../../config/global-settings';
import { ApiActionName, SystemCodeConstants, UserMessages } from "../../common/constants";

@Component({
    selector: 'mappingtableshvmarket',
    templateUrl: './mappingtableshvmarket.component.html',    
    host: { '(window:resize)': 'onWindowResize($event)' }
})

export class MappingTablesHVMarketComponent extends BaseComponent {
    private collectionTypeData: Array<ItemData>;
    private revenueTypeData: Array<ItemData>;
    private distributionChannelTypeData: Array<ItemData>;
    private localVariables: LocalVariables;
    
    constructor(public _router: Router, public aservice: AuthenticationService, public _message: DialogService, public toastr: ToastsManager, public vcr: ViewContainerRef, public toastrOptions: ToastOptions, private globalSettings: GlobalSettings, public service: ParisDBService, private autoservice: AutocompleteService) {
        super(_router, aservice, _message, toastr, vcr, toastrOptions, service);
        this.entity = new Entity();
        this.localVariables = new LocalVariables();
        this.fillAutoComplete();
    }

    ngOnInit() {
        this.overrideActualAccessControl(true, false, true);
        this.setWindowAccessId(this.globalSettings);
        this.SetSpliterHeight(window.innerHeight);
        this.getGridData({});
    }

    ngDoCheck() {
        this.config.height = this.setGridViewHeight(50);
    }

    private fillAutoComplete() {
        this.getCollectionTypeDataList();
        this.getRevenueTypeDataList();
        this.getDistributionChannelTypeDataList();
    }

    private getCollectionTypeDataList() {
        this.autoservice.GetListItemData({ itemValue: 1, itemData: SystemCodeConstants.COLL_TYPE }, ApiActionName.GetHVMarketTypeList).subscribe(result => {
            this.collectionTypeData = result.json();
        }, errData => { this.isLoading = false; });
    }

    private getDistributionChannelTypeDataList() {
        this.autoservice.GetListItemData({}, ApiActionName.GetDistributionChannelList).subscribe(result => {
            this.distributionChannelTypeData = result.json();
        }, errData => { this.isLoading = false; });

    }

    private getRevenueTypeDataList() {
        this.autoservice.GetListItemData({ itemValue: 1, itemData: SystemCodeConstants.REV_TYPE }, ApiActionName.GetHVMarketTypeList).subscribe(result => {
            this.revenueTypeData = result.json();
        }, errData => { this.isLoading = false; });

    }

    private onCollectionTypeDataChange(value) {
        this.entity.collectionType = value;
        this.localVariables.selectedCollectionTypeData = this.getItemDataFromContainer(this.collectionTypeData, value);
    }

    private onRevenueTypeDataChange(value) {
        this.entity.revenueType = value;
        this.localVariables.selectedRevenueTypeData = this.getItemDataFromContainer(this.revenueTypeData, value);
    }

    private onDistributionChannelTypeDataChange(value) {
        this.entity.distributionChannelId = value;
        this.localVariables.selectedDistributionChannelTypeData = this.getItemDataFromContainer(this.distributionChannelTypeData, value);
    }

    public postonSelectGridRow(e) {
        this.postGridRowClick(e);
    }

    public postonDoubleClickGridRow(e) {
        this.postGridRowClick(e);
    }

    private postGridRowClick(e) {
        this.getGridSelectedRecord({ sapMarketCode: this.entity.sapMarketCode });
    }

    public postSelectedRecord() {
        this.localVariables.selectedCollectionTypeData = this.getItemDataFromContainer(this.collectionTypeData, this.entity.collectionType);
        this.localVariables.selectedRevenueTypeData = this.getItemDataFromContainer(this.revenueTypeData, this.entity.revenueType);
        this.localVariables.selectedDistributionChannelTypeData = this.getItemDataFromContainer(this.distributionChannelTypeData, this.entity.distributionChannelId);
    }

    public postclickUpdateRecord() {
        if (!this.entity.distributionChannelId) {
            this.localVariables.selectedDistributionChannelTypeData = this.getFirstItemDataFromContainer(this.distributionChannelTypeData);
        }
        this.entity.distributionChannelId = this.getItemValueFromContainer(this.distributionChannelTypeData, this.localVariables.selectedDistributionChannelTypeData);
        this.entity.oldCollectionType = this.entity.collectionType;
        this.entity.oldRevenueType = this.entity.revenueType;
        this.entity.oldDistributionChannelId = this.entity.distributionChannelId;
    }

    public postInsertUpdateGrid() {
        this.getGridData({});
    }

    private onClickSave() {
        this.onClickSaveRecord(this.entity);
    }

    private closeChild() {
        this.close();
        if (this.selectedRow)
            this.onSelectGridRow(this.selectedRow);
    }

    GridModel = [
        {
            field: 'sapMarketCode',
            title: "SAP Market Code",
            width: 50,
            filterable: true
        },
        {
            field: 'sapMarketDescription',
            title: "SAP Market Description",
            width: 100,
            filterable: true
        },
        {
            field: 'collectionType',
            title: "PARIS Collection Type",
            width: 50,
            filterable: true
        },
        {
            field: 'revenueType',
            title: "PARIS Revenue Type",
            width: 50,
            filterable: true
        },
        {
            field: 'distributionChannelType',
            title: "PARIS Distribution Channel",
            width: 50,
            filterable: true
        }];
}

class Entity {
    sapMarketCode: string;
    sapMarketDescription: string;
    collectionType: string;
    revenueType: string;
    distributionChannelId: number;
    oldCollectionType: string;
    oldRevenueType: string;
    oldDistributionChannelId: number;
}

class LocalVariables {
    selectedCollectionTypeData: string;
    selectedRevenueTypeData: string;
    selectedDistributionChannelTypeData: string;
}