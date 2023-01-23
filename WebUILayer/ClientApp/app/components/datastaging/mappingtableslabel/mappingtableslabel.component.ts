import { Component, ViewContainerRef, DoCheck } from '@angular/core';
import { BaseComponent, ItemData } from '../../common/base.component';
import { ParisDBService, AuthenticationService } from '../../../../providers/providers.component';
import { ToastsManager, ToastOptions } from 'ng2-toastr/ng2-toastr';
import { Router } from '@angular/router';
import { DialogService } from '@progress/kendo-angular-dialog';
import { GlobalSettings } from '../../../config/global-settings';
import { UserMessages } from "../../common/constants";

@Component({
    selector: 'mappingtableslabel',
    templateUrl: './mappingtableslabel.component.html',    
    host: { '(window:resize)': 'onWindowResize($event)' }
})

export class MappingTablesLabelComponent extends BaseComponent {
    private dataPARISLabelData: Array<ItemData>;
    constructor(public _router: Router, public aservice: AuthenticationService, public _message: DialogService, public toastr: ToastsManager, public vcr: ViewContainerRef, public toastrOptions: ToastOptions, private globalSettings: GlobalSettings, public service: ParisDBService) {
        super(_router, aservice, _message, toastr, vcr, toastrOptions, service);
        this.entity = new Entity();
    }

    ngOnInit() {
        this.overrideActualAccessControl(true, false, true);
        this.setWindowAccessId(this.globalSettings);
        this.SetSpliterHeight(window.innerHeight);
        this.getGridData(this.entity);
    }

    ngDoCheck() {
        this.config.height = this.setGridViewHeight(50);
    }

    public postonSelectGridRow(e) {
        this.getDetail();
    }

    public postonDoubleClickGridRow(e) {
        this.getDetail();
    }

    private getDetail() {
        this.getGridSelectedRecord({
            formatCode: this.entity.formatCode,
            formatDescription: this.entity.formatDescription
        });
    }

    private onClickAdd() {
        this.entity = new Entity();
        this.onClickAddRecord();
    }

    private checkFormValid() {
        return (!this.entity.formatCode || !this.entity.formatDescription || !this.entity.labelCode || !this.entity.labelDescription || this.disableSaveButton);
    }

    private closeChild() {
        this.close();
        if (this.selectedRow)
            this.onSelectGridRow(this.selectedRow);
    }

    private onClickSave() {
        this.onClickSaveRecord(this.entity);
    }

    public postInsertUpdateGrid() {
        this.getGridData(this.entity);
    }

    public postonDeleteGridRow() {
        this.getGridData(this.entity);
    }

    GridModel = [{ field: 'formatCode', title: "SAP Format Code", width: 50, filterable: true },
    { field: 'formatDescription', title: "SAP Format Description", width: 70, filterable: true },
    { field: 'labelCode', title: "SAP Label Code", width: 50, filterable: true },
    { field: 'labelDescription', title: "SAP Label Description", width: 70, filterable: true },
    { field: 'parisCode', title: "PARIS Label Code", width: 50, filterable: true },
    { field: 'ParisDescription', title: "PARIS Description", width: 70, filterable: true }];
}
class Entity {
    selectedPARISLabelTypeCodeData: string;
    formatCode: string;
    formatDescription: string;
    labelCode: string;
    labelDescription: string;
    parisDescription: string;
}