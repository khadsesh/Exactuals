import { Component, ViewContainerRef, DoCheck, NgZone } from '@angular/core';
import { Router } from '@angular/router';
import { BaseComponent } from '../../common/base.component';
import { ParisDBService, AuthenticationService } from '../../../../providers/providers.component';
import { DialogService } from '@progress/kendo-angular-dialog';
import { ToastsManager, ToastOptions } from 'ng2-toastr/ng2-toastr';
import { GlobalSettings } from '../../../config/global-settings';
import { UserMessages, ToasterType } from '../../common/constants';

@Component({
    selector: 'setupstmtformat-excludes',
    templateUrl: './stmtformatexcludes.component.html',
    host: { '(window:resize)': 'onWindowResize($event)' }
})

export class SetupStmtFormatExcludesComponent extends BaseComponent {
    private selectedNode: any;
    private excludesLocalStorage: any;

    constructor(public _router: Router, public aservice: AuthenticationService, public _message: DialogService, public toastr: ToastsManager, public vcr: ViewContainerRef, public toastrOptions: ToastOptions, private globalSettings: GlobalSettings, public service: ParisDBService, public zone: NgZone) {
        super(_router, aservice, _message, toastr, vcr, toastrOptions, service);
        this.isLoading = true;
        this.entity = new Entity();
    }

    ngOnInit() {
        this.setWindowAccessId(this.globalSettings);
        this.SetSpliterHeight(window.innerHeight);
        this.excludesLocalStorage = JSON.parse(localStorage.getItem("setupStmtFormatExcludesMetaData"));
        localStorage.removeItem("setupStmtFormatExcludesMetaData");
        this.selectedNode = localStorage.getItem("selectedSetupStmtNode") ? JSON.parse(localStorage.getItem("selectedSetupStmtNode")) : null;
        let searchModelContract = JSON.parse(localStorage.getItem("selectedContractGroup"));
        if (this.excludesLocalStorage && this.selectedNode && searchModelContract) {
            this.selectedNode.contractId = searchModelContract.contractId;            
            this.getGridData({ stmtId: this.selectedNode.rootId, columnSeqNumber: this.excludesLocalStorage.columnIndex });
        }
        else {
            this.isLoading = false;
            this.showMessage("Please Select a Column");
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

    private onClickSaveSuccess(message) {
        if (message.status) {
            this.showToastrMessage(message.lastUserMessage, '', ToasterType.Success);
            this.getGridData({ stmtId: this.selectedNode.rootId, columnSeqNumber: this.excludesLocalStorage.columnIndex });
            this.close();
        }
        else
            this.showMessage(message.lastUserMessage, UserMessages.showMessageTitle, message.userMessages);
    }
    
    private closeChild() {
        this.close();
        if (this.selectedRow)
            this.onSelectGridRow(this.selectedRow);
    }

    public postonSelectGridRow() {
        this.mode = 'View';
    }

    public postonDoubleClickGridRow() {
        this.mode = 'View';
    }

    private onDeleteClick() {
        if (this.selectedRow) {
            this.disableAllButtons();
            this.mode = UserMessages.PageModeDelete;
            this.setTogglePanel(true, true, true);
            this.ChangePanSizeToMin();
        }
        else
            this.showMessage(UserMessages.SelectRowFromGrid, UserMessages.showMessageTitle);
    }

    private onClickBack() {
        this.globalSettings.currentScreen.routelink = "/participation/setup-stmt-format";
        this.navigateToParentChildPage(this.globalSettings, this.zone);
    }

    GridModel = [{ field: 'excludeDescription', title: 'Description', width: 100, filterable: true },
    { field: 'perspective', title: 'Perspective', width: 80, filterable: true },
    { field: 'marketSource', title: 'Market / Source', width: 80, filterable: true },
    { field: 'territoryCode', title: 'Territory', width: 80, filterable: true },
    { field: 'financialSource', title: 'Financial Source', width: 120, filterable: true },
    { field: 'product', title: 'Product', width: 80, filterable: true },
    { field: 'labelDescription', title: 'Label', width: 80, filterable: true },
    { field: 'dataOriginDescription', title: 'License Source', width: 80, filterable: true },
    { field: 'collectiontype', title: 'Collection Type', width: 80, filterable: true },
    { field: 'revenueType', title: 'Revenue Type', width: 80, filterable: true },
    { field: 'distChannelDescription', title: 'Distribution Channel', width: 80, filterable: true }]
}

class Entity {   
}