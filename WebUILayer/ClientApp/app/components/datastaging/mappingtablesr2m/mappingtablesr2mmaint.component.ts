import { Component, NgZone, ViewContainerRef, DoCheck } from '@angular/core';
import { Router } from '@angular/router';
import { BaseComponent, ItemData } from '../../common/base.component';
import { ParisDBService, AuthenticationService, AutocompleteService } from '../../../../providers/providers.component';
import { DialogService } from '@progress/kendo-angular-dialog';
import { ToastsManager, ToastOptions } from 'ng2-toastr/ng2-toastr';
import { GlobalSettings } from '../../../config/global-settings';
import { UserMessages, SystemCodeConstants } from '../../common/constants';

@Component({
    selector: 'mappingtablesr2mmaint',
    templateUrl: './mappingtablesr2mmaint.component.html',    
    host: { '(window:resize)': 'onWindowResize($event)' }
})

export class MappingTablesR2MMaintComponent extends BaseComponent {
    private readonly parentPageUrl: string = "/datastaging/datastg-map-r2m";
    private feederSystemTypeData: Array<ItemData>;
    private localVariables: LocalVariables;

    constructor(public _router: Router, public aservice: AuthenticationService, public _message: DialogService, public toastr: ToastsManager, public vcr: ViewContainerRef, public toastrOptions: ToastOptions, private zone: NgZone, private globalSettings: GlobalSettings, public service: ParisDBService, private autoservice: AutocompleteService) {
        super(_router, aservice, _message, toastr, vcr, toastrOptions, service);
        this.isLoading = true;
        this.resetContainer();
        this.feederSystemTypeData = [{ itemData: Datatype.itemData1, itemValue: Datatype.itemValue1 }, { itemData: Datatype.itemData2, itemValue: Datatype.itemValue2 }];
    }

    private ngOnInit() {
        this.setWindowAccessId(this.globalSettings);
        this.SetSpliterHeight(window.innerHeight);
        if (this.globalSettings.dataStagingUserSelection.mappingtabler2mfeederSystem == Datatype.itemValue2) {
            this.localVariables.selectFeederSystemTypeData = this.getItemDataFromContainer(this.feederSystemTypeData, this.globalSettings.dataStagingUserSelection.mappingtabler2mfeederSystem);
            this.localVariables.r2MlIndicator = this.globalSettings.dataStagingUserSelection.mappingtabler2mfeederSystem;
        }
        else {
            this.localVariables.selectFeederSystemTypeData = this.getItemDataFromContainer(this.feederSystemTypeData, Datatype.itemValue1);
            this.localVariables.r2MlIndicator = Datatype.itemValue1
        }
        this.gridSearch();
    }

    private ngDoCheck() {
        this.config.height = this.setGridViewHeight(50);
    }

    private resetContainer() {
        this.localVariables = new LocalVariables();
        this.entity = new Entity();
    }

    private onFeederSystemTypeChange(value) {
        if (value) {
            this.localVariables.r2MlIndicator = value;
            this.gridSearch();
        }
        else {
            this.localVariables.r2MlIndicator = this.gridData = null;
            this.setTogglePanel(true, false, false);
        }
    }

    private gridSearch() {
        this.getGridData({ indicator: this.localVariables.r2MlIndicator });
    }

    public postLoadGridData() {
        this.setButtonPanelAccess(true, true, true);
    }

    public postonSelectGridRow(e) {
        if (this.selectedRow)
            this.getGridSelectedRecord({ indicator: this.localVariables.r2MlIndicator, r2MCode: this.entity.r2MCode, r2MDescription: this.entity.r2MDescription });
    }

    public postSelectedRecord() {
        if (this.localVariables.r2MlIndicator == Datatype.itemValue2) {
            this.entity.r2MCode = this.entity.sapMarketCode;
            this.entity.r2MDescription = this.entity.sapMarketDescription;
        }
        else {
            this.entity.r2MCode = this.entity.marketCode;
            this.entity.r2MDescription = this.entity.primMktDescription;
        }
        this.entity.indicator = this.localVariables.r2MlIndicator;
        this.localVariables.selectedBeginDate = this.ConvertToDateFormat(this.entity.effectiveDate);
        this.setButtonPanelAccess(false, false, false);
        this.setGridScrollPosition();
    }

    public postonDoubleClickGridRow(e) {
        if (e.dataItem.r2MCode)
            this.getGridSelectedRecord({ indicator: this.localVariables.selectFeederSystemTypeData, r2MCode: e.dataItem.r2MCode, r2MDescription: e.dataItem.r2MDescription });
    }

    private onClickAdd() {
        this.onClickAddRecord();
        this.entity.r2MCode = this.entity.r2MDescription = this.localVariables.selectedBeginDate = null;
        this.entity.indicator = this.localVariables.r2MlIndicator;

    }

    private onClickUpdate() {
        this.onClickUpdateRecord();
        this.SetOlddata();
    }

    private onClickDelete() {
        if (this.selectedRow) {
            this.showConfirmation("This R2M will be deleted. Would you like to continue ?").subscribe(result => {
                this.confirmResult = result;
                if (this.confirmResult.value)
                    this.deleteGridSelectedRecord();
            });
        }
        else
            this.showMessage(UserMessages.OnDeleteNoRecordSelectedError);
    }

    private SetOlddata() {
        if (this.localVariables.r2MlIndicator == Datatype.itemValue2) {
            this.entity.pOldR2MCode = this.entity.sapMarketCode;
            this.entity.poldR2MDesc = this.entity.sapMarketDescription;
        }
        else {
            this.entity.pOldR2MCode = this.entity.marketCode;
            this.entity.poldR2MDesc = this.entity.primMktDescription;
        }
    }

    public postonDeleteGridRow() {
        this.gridSearch();
        this.setTogglePanel(true, false, false);
    }

    private onChangeBeginDate(value) {
        this.localVariables.selectedBeginDate = value;
        this.entity.effectiveDate = this.ConvertToStringDateFormatFullLength(value);
    }

    private onClearBeginDate(value) {
        this.entity.effectiveDate = this.localVariables.selectedBeginDate = null;;
    }

    private onClickSave() {
        this.onClickSaveRecord(this.entity);
    }

    public postInsertUpdateGrid() {
        this.entity.pOldR2MCode = this.entity.poldR2MDesc = null;
        if (this.selectedRow) {
            this.entity.r2MCode = this.entity.r2MCode.substring(0, 4);
            this.selectedRow.dataItem = this.entity;
        }
        this.gridSearch();
    }

    private closeChild() {
        this.close();
        if (this.selectedRow)
            this.onSelectGridRow(this.selectedRow);
    }

    private onClickR2MMaint() {
        this.globalSettings.currentScreen.routelink = this.parentPageUrl;
        this.navigateToParentChildPage(this.globalSettings, this.zone);
    }

    public postOnReturn() {
        if (this.mode == UserMessages.PageModeAdd)
            this.setButtonPanelAccess(true, true, true);
    }

    GridModel = [{ field: 'r2MCode', title: 'R2M Code', width: 100, filterable: true },
    { field: 'r2MDescription', title: 'R2M Description', width: 80, filterable: true }];
}

class LocalVariables {
    selectFeederSystemTypeData
    selectedBeginDate: Date;
    r2MlIndicator: string;
}

class Entity {
    marketCode: string;
    primMktDescription: string;
    effectiveDate: string;
    sapMarketCode: string;
    sapMarketDescription: string;
    r2MCode: string;
    r2MDescription: string;
    indicator: string;
    pOldR2MCode: string;
    poldR2MDesc: string;
}

const Datatype = {
    itemData1: "RC - REVENUE & COST",
    itemData2: "SAP",
    itemValue1: "RC",
    itemValue2: "SAP",
}