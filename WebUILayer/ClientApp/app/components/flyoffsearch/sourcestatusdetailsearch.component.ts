import { Component, Input, Output, AfterViewInit, EventEmitter, ViewEncapsulation, NgZone, ViewContainerRef, Renderer2 } from '@angular/core';
import { DatePipe } from '@angular/common';
import { Router } from '@angular/router';
import { DialogService } from '@progress/kendo-angular-dialog';
import { ParisDBService, AuthenticationService, FlyOffSearchService } from '../../../providers/providers.component';
import { ToastsManager, ToastOptions } from 'ng2-toastr/ng2-toastr';
import { BaseComponent } from '../common/base.component';
import { Formats } from '../common/constants';

@Component({
    selector: 'sourcestatusdetailsearch',
    template: require('./sourcestatusdetailsearch.component.html'),    
    host: { '(window:resize)': 'onWindowResize($event)' }
})

export class SourceStatusDetailSearchComponent extends BaseComponent {
    public gridConfig = this.config;
    @Output('onselSourceStatusDetail')
    onselSourceStatusDetail = new EventEmitter<any>();
    @Output('ondblClickSourceStatusDetail')
    ondblClickSourceStatusDetail = new EventEmitter<any>();
    @Input("sourceCode") sourceCode: string;
    @Input("dayId") dayId: number;

    constructor(public fservice: FlyOffSearchService, public aservice: AuthenticationService, public _router: Router, private zone: NgZone, _message: DialogService, public toastr: ToastsManager, vcr: ViewContainerRef, public toastrOptions: ToastOptions, public service: ParisDBService, private render: Renderer2) {
        super(_router, aservice, _message, toastr, vcr, toastrOptions, service);
        this.entity = new Entity();
    }

    ngOnInit() {
        this.searchSourceStatusDetail();
    }

    ngAfterViewInit() {
        this.resizeFlyOffSearch(20, this.render);
    }

    onWindowResize(event) {
        this.resizeFlyOffSearch(20, this.render);
    }

    private searchSourceStatusDetail(): void {
        this.isLoading = true;
        this.fservice.GetSourceStatusDetail({ sourcecode: this.sourceCode, scheduleDate: this.dayId }).subscribe(result => {
            if (result.json().message.status) {
                this.GridResult = result.json().entityList;
                var datePipe = new DatePipe('en-US');
                this.GridResult.forEach((d) => {
                    if (d.effectiveDate != null)
                        d.effectiveDate = new Date(datePipe.transform(d.effectiveDate, Formats.DateFormat));
                });
                this.loadData();
                this.isLoading = false;
            }
        },
            errData => { this.isLoading = false; });
    }

    public onSelectrow(e) {
        this.isChildComponentRowSelected = true;
        this.onselSourceStatusDetail.emit(e);
    }

    public ondblClickrow(grid) {
        this.ondblClickSourceStatusDetail.emit(grid);
    }

    sourceStatusDetailSearchGridModel = [
         {
            field: 'sourceStatus',
            title: 'Status',
            width: 50,
            filterable: true
        }, {
            field: 'StatusDateTime',
            title: 'Status Date/Time',
            width: 50,
            filterable: true,
            filter: "date",
            format: "{0:d}"
        }, {
            field: 'OrderbyDate',
            title: 'Order by Date',
            width: 0,
            filterable: true,
            hidden: true
        }];
}

export class Entity {
    sourceScheduleId: number;
    scheduleId: number;
    sourceCode: string;
    dayId: number;
}