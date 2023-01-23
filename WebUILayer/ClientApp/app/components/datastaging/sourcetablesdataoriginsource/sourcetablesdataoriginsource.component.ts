import { Component, ViewContainerRef, DoCheck } from '@angular/core';
import { Router } from '@angular/router';
import { BaseComponent } from '../../common/base.component';
import { ParisDBService, AuthenticationService } from '../../../../providers/providers.component';
import { DialogService } from '@progress/kendo-angular-dialog';
import { ToastsManager, ToastOptions } from 'ng2-toastr/ng2-toastr';
import { GlobalSettings } from '../../../config/global-settings';
import { ToasterType, ApiActionName, UserMessages } from '../../common/constants';

@Component({
    selector: 'sourcetablesdataoriginsource',
    templateUrl: './sourcetablesdataoriginsource.component.html',    
    host: { '(window:resize)': 'onWindowResize($event)' }
})

export class SourceTablesDataOriginSourceComponent extends BaseComponent {

    constructor(public _router: Router, public aservice: AuthenticationService, public _message: DialogService, public toastr: ToastsManager, public vcr: ViewContainerRef, public toastrOptions: ToastOptions, private globalSettings: GlobalSettings, public service: ParisDBService) {
        super(_router, aservice, _message, toastr, vcr, toastrOptions, service);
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

    private onClickAdd() {
        this.entity = new Entity();
        this.onClickAddRecord();
    }
   
    public postonSelectGridRow(e) {
        this.postSelectGridRow(e);
    }

    public postonDoubleClickGridRow(e) {
        this.postSelectGridRow(e);
    }

    private postSelectGridRow(e)
    {
        this.getGridSelectedRecord({
            dataOriginSourceCode: this.entity.dataOriginSourceCode
        });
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

    private closeChild() {
        this.close();
        if (this.selectedRow)
            this.onSelectGridRow(this.selectedRow);
    }

    GridModel = [
        {
            field: 'dataOriginSourceCode',
            title: "Data Origin Source",
            width: 100,
            filterable: true
        },
        {
            field: 'description',
            title: 'Data Origin Source Description',
            width: 100,
            filterable: true
        }];
}

class Entity {
    dataOriginSourceCode: string;
    description: string;
}