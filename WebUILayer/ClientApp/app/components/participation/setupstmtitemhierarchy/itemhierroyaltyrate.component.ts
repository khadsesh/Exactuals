import { Component, ViewContainerRef, DoCheck, NgZone } from '@angular/core';
import { Router } from '@angular/router';
import { BaseComponent } from '../../common/base.component';
import { ParisDBService, AuthenticationService } from '../../../../providers/providers.component';
import { DialogService } from '@progress/kendo-angular-dialog';
import { ToastsManager, ToastOptions } from 'ng2-toastr/ng2-toastr';
import { GlobalSettings } from '../../../config/global-settings';
import { UserMessages, ToasterType } from '../../common/constants';

@Component({
    selector: 'setupstmtItemHier-royaltyrate',
    templateUrl: './itemhierroyaltyrate.component.html',
    host: { '(window:resize)': 'onWindowResize($event)' },
    styles: [`
        .brdr-bttm
        {
            border-b:1px solid #ddd;  
        }
    `]

})

export class SetupStmtItemHierRoyaltyRateComponent extends BaseComponent {
    private selectedNode: any;
    private isPOLYGRAM: any = false;
    public amtFieldsIds = [3, 4, 5, 6, 7, 8, 9, 10, 11];

    constructor(public _router: Router, public aservice: AuthenticationService, public _message: DialogService, public toastr: ToastsManager, public vcr: ViewContainerRef, public toastrOptions: ToastOptions, private globalSettings: GlobalSettings, public service: ParisDBService, public zone: NgZone) {
        super(_router, aservice, _message, toastr, vcr, toastrOptions, service);
        this.isLoading = true;
        this.entity = new Entity();
    }

    ngOnInit() {
        this.overrideActualAccessControl(true, false, true);
        this.setWindowAccessId(this.globalSettings);
        this.SetSpliterHeight(window.innerHeight);
        this.selectedNode = localStorage.getItem("selectedSetupStmtItemHierRoyaltyRate") ? JSON.parse(localStorage.getItem("selectedSetupStmtItemHierRoyaltyRate")) : null;
        let searchModelContract = JSON.parse(localStorage.getItem("selectedContractGroup"));
        if (this.selectedNode && searchModelContract) {
            this.selectedNode.contractId = searchModelContract.contractId;
            this.getGridData({ versionId: this.selectedNode.versionId, contractId: this.selectedNode.contractId });
        }
        else {
            this.isLoading = false;
            this.showMessage("Please Select a Homevideo Royalty Item Version");
        }
    }

    ngDoCheck() {
        this.SetSpliterHeight(window.innerHeight - this.naturalSrce);
        this.windowCurrentHeight = window.innerHeight;
        this.config.height = this.setGridViewHeight(50);
    }

    private getNaturalSourceHeight(e) {
        this.naturalSrce = e;
    }

    public postonSelectGridRow(e) {
        this.handleGridRowSelect(e);
    }

    public postonDoubleClickGridRow(e) {
        this.handleGridRowSelect(e);
    }

    private handleGridRowSelect(e) {
        this.entity.territoryCode = e.dataItem.territoryCode;
        this.getGridSelectedRecord({ versionId: this.selectedNode.versionId, contractId: this.selectedNode.contractId, territoryCode: this.entity.territoryCode });
    }

    private onClickSave() {
        this.entity.contractId = this.selectedNode.contractId;
        this.entity.versionId = this.selectedNode.versionId;
        this.onClickSaveRecord(this.entity);
    }

    public postInsertUpdateGrid() {
        this.getGridData({ versionId: this.selectedNode.versionId, contractId: this.selectedNode.contractId });
    }

    private closeChild() {
        this.close();
        if (this.selectedRow)
            this.onSelectGridRow(this.selectedRow);
    }

    private onClickBack() {
        this.globalSettings.currentScreen.routelink = "/participation/setup-stmt-itemhierarchy";
        this.navigateToParentChildPage(this.globalSettings, this.zone);
    }

    GridModel = [{ field: 'territoryCode', title: 'Region', width: 120, filterable: true },
    { field: 'breakoutbyTerritory', title: 'Terr Break', width: 80, filterable: true },
    { field: 'breakoutbyLicensee', title: 'Lic Break', width: 80, filterable: true },
    { field: 'vhsSellThrough', title: 'Sell Through', width: 80, filterable: true, alignment: 'text-right', format: "#,0.00;(#,0.00)", filter: 'numeric' },
    { field: 'vhsRental', title: 'Rental', width: 80, filterable: true, alignment: 'text-right', format: "#,0.00;(#,0.00)", filter: 'numeric' },
    { field: 'vhsRentalRevenue', title: 'Rental Revenue ', width: 80, filterable: true, alignment: 'text-right', format: "#,0.00;(#,0.00)", filter: 'numeric' },
    { field: 'dvdDiscSellThrough', title: 'Sell Through', width: 80, filterable: true, alignment: 'text-right', format: "#,0.00;(#,0.00)", filter: 'numeric' },
    { field: 'dvdDiscRental', title: 'Rental', width: 80, filterable: true, alignment: 'text-right', format: "#,0.00;(#,0.00)", filter: 'numeric' },
    { field: 'netLicensingReceiptsSellThrough', title: 'Sell Through', width: 80, filterable: true, alignment: 'text-right', format: "#,0.00;(#,0.00)", filter: 'numeric' },
    { field: 'netLicensingReceiptsRental', title: 'Rental', width: 80, filterable: true, alignment: 'text-right', format: "#,0.00;(#,0.00)", filter: 'numeric' },
    { field: 'netLicensingReceiptsUnalloc', title: 'Unalloc', width: 80, filterable: true, alignment: 'text-right', format: "#,0.00;(#,0.00)", filter: 'numeric' },
    { field: 'netLicensingReceiptsRentalRevenue', title: 'Rental Revenue', width: 80, filterable: true, alignment: 'text-right', format: "#,0.00;(#,0.00)", filter: 'numeric' }]
}

class Entity {
    contractId: number;
    versionId: number;
    territoryCode: string;
    breakoutbyTerritoryIndicator: boolean;
    breakoutbyLicenseeIndicator: boolean;
    hvFormatCode: string;
    commonCode: string;
    breakoutbyTerritory: string;
    breakoutbyLicensee: string
    vhsSellThrough: number;
    vhsRental: number;
    vhsRentalRevenue: number;
    dvdDiscSellThrough: number;
    dvdDiscRental: number;
    netLicensingReceiptsSellThrough: number;
    netLicensingReceiptsRental: number;
    netLicensingReceiptsUnalloc: number;
    netLicensingReceiptsRentalRevenue: number;
    noColumnName10: number;
    noColumnName11: number;
    noColumnName12: number;
}