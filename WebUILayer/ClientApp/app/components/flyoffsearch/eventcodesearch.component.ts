import { Component, Input, Output, AfterViewInit, EventEmitter, ViewEncapsulation, NgZone, ViewContainerRef, Renderer2 } from '@angular/core';
import { Router } from '@angular/router';
import { DialogModule, DialogService } from '@progress/kendo-angular-dialog';
import { ToastsManager, ToastOptions } from 'ng2-toastr/ng2-toastr';
import { BaseComponent } from '../common/base.component';
import { UserMessages, ToasterType } from '../common/constants';
import { AuthenticationService, FlyOffSearchService } from '../../../providers/providers.component';

@Component({
    selector: 'eventcodesearch',
    template: require('./eventcodesearch.component.html'),
    host: {
        '(window:resize)': 'onWindowResize($event)'
    }
})

export class EventCodeSearchComponent extends BaseComponent {

    public columns = eventCodeSearchGridModel;
    public gridConfig = this.config;

    @Input('Indicator') Indicator;
    @Input('StmtId') StmtId;

    @Output('ondblClickEventCodeRow')
    ondblClickEventCodeRow = new EventEmitter<any>();

    @Output('onselEventCodeRow')
    onselEventCodeRow = new EventEmitter<any>();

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

    private onClickSearch() {
        this.isLoading = true;
        this.fservice.SearchData({ eventCode: this.entity.eventCode, eventDescription: this.entity.eventDescription, indicator: this.Indicator, stmtId: this.StmtId }, "SearchEventCodeList").subscribe(result => {
            if (result.json().message.status) {
                this.GridResult = result.json().entityList;
                this.loadData();
                this.isLoading = false;
            }
            else {
                this.isLoading = false;
                this.loadData();
                this.showMessage(result.json().message.lastUserMessage, UserMessages.showMessageTitle, result.json().message.userMessages);
            }
        },errData => { this.isLoading = false; });
    }

    private onClickReset() {
        this.entity = new Entity();
        this.gridData = this.GridResult = null;
    }

    onSelectrow(e) {
        this.onselEventCodeRow.emit(e);
    }

    ondblClickrow(e) {
        this.ondblClickEventCodeRow.emit(e);
    }

}
export class Entity {
    eventCode: string;
    eventDescription: string;
    typeCode: number;
    typeDescription: string;
    freqCode: number;
    freqDescription: string;
    eventId: number;
}
export const eventCodeSearchGridModel = [
    {
        field: 'eventCode',
        title: 'Event Code',
        width: 80,
        filterable: false
    },
    {
        field: 'eventDescription',
        title: 'Event Description',
        width: 80,
        filterable: false
    },
    {
        field: 'typeDescription',
        title: 'Event Type',
        width: 80,
        filterable: false
    },
    {
        field: 'freqDescription',
        title: 'Event Frequency',
        width: 80,
        filterable: false
    }];