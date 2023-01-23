import { Component, Input, Output, AfterViewInit, EventEmitter, ViewEncapsulation, NgZone, ViewContainerRef, Renderer2 } from '@angular/core';
import { Router } from '@angular/router';
import { DialogService } from '@progress/kendo-angular-dialog';
import { ParisDBService, AuthenticationService, AutocompleteService, FlyOffSearchService } from '../../../providers/providers.component';
import { ToastsManager, ToastOptions } from 'ng2-toastr/ng2-toastr';
import { BaseComponent, ItemData } from '../common/base.component';
import { ApiActionName } from '../common/constants';

@Component({
    selector: 'datasourceoriginsearch',
    template: require('./datasourceoriginsearch.component.html'),
    host: { '(window:resize)': 'onWindowResize($event)' }
})

export class DataSourceOriginSearchComponent extends BaseComponent {

    public columns = DataSourceGridModel;
    public gridConfig = this.config;
    private dataOriginSourceList: ItemData[] = new Array<ItemData>();

    @Input('DefaultSource') DefaultSource: any;
    @Output('onselDataSourceRow')
    onselDataSourceRow = new EventEmitter<any>();

    @Output('ondblClickDataSourceSearch')
    ondblClickDataSourceSearch = new EventEmitter<any>();

    constructor(public fservice: FlyOffSearchService, public autoservice: AutocompleteService, public aservice: AuthenticationService, public _router: Router, private zone: NgZone, _message: DialogService, public toastr: ToastsManager, vcr: ViewContainerRef, public toastrOptions: ToastOptions, public service: ParisDBService, private render: Renderer2) {
        super(_router, aservice, _message, toastr, vcr, toastrOptions, service);
        this.entity = new Entity();
        this.fillAutocomplete();
    }

    ngAfterViewInit() {
        this.resizeFlyOffSearch(20, this.render);
    }

    onWindowResize(event) {
        this.resizeFlyOffSearch(20, this.render);
    }

    private fillAutocomplete() {
        this.getDataSourceOriginList();
    }

    private getDataSourceOriginList(): void {
        this.isLoading = true;
        this.autoservice.GetListItemData({ itemValue: "1" }, ApiActionName.GetDataOriginSourceTypeList).subscribe(result => {
            if (this.DefaultSource) {
                let data = result.json();
                data.forEach(d => {
                    if (d.itemValue == this.DefaultSource) {
                        this.dataOriginSourceList.push({ itemValue: d.itemValue, itemData: d.itemData });                        
                    }
                });
                this.onDataSourceOriginChange(this.DefaultSource);
            }
            else {
                this.dataOriginSourceList = result.json();
                this.isLoading = false;
            }
        }, errData => { this.isLoading = false; });
    }

    private onDataSourceOriginChange(value: any) {
        this.entity.dataSourceOrigin = value ? value : null;
        this.SearchDataSource();
    }

    public SearchDataSource(): void {
        this.isLoading = true;
        this.fservice.SearchDataSource({ DataOriginSourceCode: this.entity.dataSourceOrigin }).subscribe(result => {
            if (result.json().message.status) {
                this.GridResult = result.json().entityList;
                this.loadData();
                this.isLoading = false;
            }
        },
            errData => { this.isLoading = false; });
    }

    public onSelectrow(e) {
        this.isChildComponentRowSelected = true;
        this.onselDataSourceRow.emit(e);
    }

    public ondblClickrow(grid) {
        this.ondblClickDataSourceSearch.emit(grid);
    }
}
class Entity {
    dataSourceOrigin: string;
}

export const DataSourceGridModel = [
    {
        field: 'myIndex',
        title: 'myIndex',
        width: 0,
        filterable: true,
        hidden: true
    },
    {
        field: 'dataOriginSourceCode',
        title: 'Data Origin SourceCode',
        width: 50,
        filterable: true,
        hidden: true
    },
    {
        field: 'dataOriginCode',
        title: 'Data Origin Code',
        width: 50,
        filterable: true
    }, {
        field: 'commonCode',
        title: 'Data Origin Type',
        width: 50,
        filterable: true
    },
    {
        field: 'dataOriginDesc',
        title: 'Data Origin Description',
        width: 50,
        filterable: true
    }
];
