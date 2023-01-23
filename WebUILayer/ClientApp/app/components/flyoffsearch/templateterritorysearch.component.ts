import { Component, Input, Output, AfterViewInit, EventEmitter, ViewEncapsulation, NgZone, ViewContainerRef, Renderer2 } from '@angular/core';
import { Router } from '@angular/router';
import { DialogModule, DialogService } from '@progress/kendo-angular-dialog';
import { ToastsManager, ToastOptions } from 'ng2-toastr/ng2-toastr';
import { BaseComponent } from '../common/base.component';
import { UserMessages, ToasterType } from '../common/constants';
import {  AuthenticationService, FlyOffSearchService } from '../../../providers/providers.component';

@Component({
    selector: 'template-territory-search',
    template: require('./templateterritorysearch.component.html'),
    host: {
        '(window:resize)': 'onWindowResize($event)'
    }
})

export class TemplateTerritorySearchComponent extends BaseComponent {

    public columns = territorySearchGridModel;
    public gridConfig = this.config;

    @Input('TerritoryName') selectedTerritoryName;
    @Input('TerrTemplateId') TerrTemplateId;

    @Output('ondblClickTerritoryRow')
    ondblClickTerritoryRow = new EventEmitter<any>();

    @Output('onselTerritoryRow')
    onselTerritoryRow = new EventEmitter<any>();

    constructor(public fservice: FlyOffSearchService, public aservice: AuthenticationService, public _router: Router, private zone: NgZone, _message: DialogService, public toastr: ToastsManager, vcr: ViewContainerRef, public toastrOptions: ToastOptions, private render: Renderer2) {
        super(_router, aservice, _message, toastr, vcr, toastrOptions, null);
        this.entity = new Entity();
    }

    onWindowResize(event) {
        this.resizeFlyOffSearch(20, this.render);
    }

    ngAfterViewInit() {
        this.resizeFlyOffSearch(20, this.render);
    }

    ngOnInit() {
        this.entity = new Entity();
        this.GridResult = new Array<Entity>();
        this.searchModel = { TerritoryTemplateId: this.TerrTemplateId, TerrCode: this.selectedTerritoryName };
        if (this.selectedTerritoryName)
            this.SearchTerritory(this.searchModel);
        else
            this.showToastrMessage(UserMessages.TerritorySearchError, '', ToasterType.Info);
    }

    public SearchTerritory(searchModel): void {
        this.isLoading = true;
        this.fservice.SearchData(searchModel,"SearchTemplateTerritoryList").subscribe(result => {
            if (result.json().message.status) {
                this.GridResult = result.json().entityList;
                this.loadData();
                this.isLoading = false;
            }
            else {
                this.isLoading = false;
                this.showToastrMessage(UserMessages.TerritorySearchError, '', ToasterType.Info);
            }
        },
            errData => { this.isLoading = false; });
    }

    onSelectrow(e) {
        this.onselTerritoryRow.emit(e);
    }

    ondblClickrow(e) {
        this.ondblClickTerritoryRow.emit(e);
    }

}
export class Entity {
    terrCode: string;
    shortName: string;
}
export const territorySearchGridModel = [
    {
        field: 'terrCode',
        title: 'Territory Code',
        width: 50,
        filterable: false
    },
    {
        field: 'shortName',
        title: 'Territory Name',
        width: 50,
        filterable: false
    }];