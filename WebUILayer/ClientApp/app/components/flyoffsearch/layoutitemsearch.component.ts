import { Component, Input, Output, AfterViewInit, EventEmitter, ViewEncapsulation, NgZone, ViewContainerRef, Renderer2 } from '@angular/core';
import { Router } from '@angular/router';
import { DialogModule, DialogService } from '@progress/kendo-angular-dialog';
import { ToastsManager, ToastOptions } from 'ng2-toastr/ng2-toastr';
import { BaseComponent } from '../common/base.component';
import { UserMessages, ToasterType } from '../common/constants';
import { AuthenticationService, FlyOffSearchService } from '../../../providers/providers.component';

@Component({
    selector: 'layoutitem-search',
    template: require('./layoutitemsearch.component.html'),
    host: {
        '(window:resize)': 'onWindowResize($event)'
    }
})

export class LayoutItemSearchComponent extends BaseComponent {
    public gridConfig = this.config;
    public GridModel: any = []

    @Input('statementId') statementId;

    @Output('ondblClick')
    ondblClick = new EventEmitter<any>();

    @Output('onSelect')
    onSelect = new EventEmitter<any>();

    constructor(public fservice: FlyOffSearchService, public aservice: AuthenticationService, public _router: Router, private zone: NgZone, _message: DialogService, public toastr: ToastsManager, vcr: ViewContainerRef, public toastrOptions: ToastOptions, private render: Renderer2) {
        super(_router, aservice, _message, toastr, vcr, toastrOptions, null);
        this.isLoading = true;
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
        this.GetLayoutItemList(this.searchModel);
    }

    public GetLayoutItemList(searchModel): void {
        this.isLoading = true;
        this.fservice.SearchData({ StatementId: this.statementId, WindowFlag: "LayoutItemFlyoff" }, "SearchTemplateLayoutItemList").subscribe(result => {
            if (result.json().message.status) {
                let tempResult = result.json().entityList[0].formatDynamicData;
                tempResult.message = result.json().message;
                tempResult.entityList = result.json().entityList[0].formatDynamicData;
                this.bindGrid(tempResult);
                this.isLoading = false;
            }
            else {
                this.isLoading = false;
            }
        },
            errData => { this.isLoading = false; });
    }

    public preLoadGridData() {
        this.GridModel = [];
        this.GridModel.push({ field: "description", title: "Description", width: 70, filterable: true, alignment: 'text-left' });
        for (let colName of Object.keys(this.GridResult[this.GridResult.length - 1])) {
            if (colName != "description")
                this.GridModel.push({ field: colName, title: this.GridResult[this.GridResult.length - 1][colName], width: 30, filterable: true, hidden: (colName.indexOf("column") >= 0 || (colName == "rowNbr")) ? true : false, alignment: 'text-left' });
            this.GridResult = this.GridResult.map((i, index) => {
                i.myIndex = index + 1;
                return i;
            });
        }
        this.GridResult.splice(this.GridResult.length - 1);
    }

    onSelectGridRow(e) {
        this.onSelect.emit(e);
    }

    onDoubleClickGridRow(e) {
        this.ondblClick.emit(e);
    }

}
export class Entity {
}