import { Component, NgZone, ViewContainerRef, DoCheck } from '@angular/core';
import { Router } from '@angular/router';
import { BaseComponent, ItemData } from '../../common/base.component';
import { ParisDBService, AuthenticationService } from '../../../../providers/providers.component';
import { DialogService } from '@progress/kendo-angular-dialog';
import { ToastsManager, ToastOptions } from 'ng2-toastr/ng2-toastr';
import { GlobalSettings } from '../../../config/global-settings';
import { UserMessages } from '../../common/constants';

@Component({
    selector: 'sourcetableslicensor',
    templateUrl: './sourcetableslicensor.component.html',    
    host: { '(window:resize)': 'onWindowResize($event)' }
})

export class SourceTablesLicensorComponent extends BaseComponent {
    private readonly childPageUrl: string = "/datastaging/datastg-src-licensee-sor-license";

    constructor(public _router: Router, public aservice: AuthenticationService, public _message: DialogService, public toastr: ToastsManager, public vcr: ViewContainerRef, public toastrOptions: ToastOptions, private zone: NgZone, private globalSettings: GlobalSettings, public service: ParisDBService) {
        super(_router, aservice, _message, toastr, vcr, toastrOptions, service);
        this.isLoading = true;
        this.globalSettings.isSearchReset = false;
        this.entity = new Entity();
        this.getGridData(this.entity);
    }

    ngOnInit() {
        this.setWindowAccessId(this.globalSettings);
        this.SetSpliterHeight(window.innerHeight);
    }

    ngDoCheck() {
        this.config.height = this.setGridViewHeight(50);
    }

    ngOnDestroy() {
        this.globalSettings.isSearchReset = false;
    }

    private onClickLicenceNbrs() {
        if (this.globalSettings.dataStagingUserSelection.licenseSourceCode) {
            this.globalSettings.currentScreen.routelink = this.childPageUrl;
            this.navigateToParentChildPage(this.globalSettings, this.zone);
        }
        else {
            this.showMessage(UserMessages.okselectRecord);
            this.isLoading = false;
        }
    }

    private onClickAdd() {
        this.entity = new Entity();
        this.onClickAddRecord();
    }
    
    public postonDeleteGridRow() {
        this.getGridData(this.entity);
    }

    public postonSelectGridRow(e) {
        this.handleGridRowSelection();
    }

    public postonDoubleClickGridRow(e) {
        this.handleGridRowSelection();
    }

    private handleGridRowSelection() {
        this.globalSettings.dataStagingUserSelection.licenseSourceCode = this.entity.licenseSourceCode;
        this.getGridSelectedRecord(this.entity);
    }

    private onClickSave() {
        this.onClickSaveRecord(this.entity);
    }

    public postInsertUpdateGrid() {
        this.getGridData(this.entity);
    }

    private closeChild() {
        this.close();
        if (this.selectedRow)
            this.onSelectGridRow(this.selectedRow);
    }

    GridModel = [
        {
            field: 'licenseSourceCode',
            title: 'Licensee / Licensor Source Code',
            width: 150,
            filterable: true,
        }, {
            field: 'licenseSourceDescription',
            title: 'Licensee / Licensor Source Description',
            width: 150,
            filterable: true,
        }];
}

class Entity {
    licenseSourceCode: string;
    licenseSourceDescription: string;
}