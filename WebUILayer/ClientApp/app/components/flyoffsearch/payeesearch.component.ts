import { Component, Input, Output, AfterViewInit, EventEmitter, ViewContainerRef, Renderer2 } from '@angular/core';
import { Router } from '@angular/router';
import { DialogService } from '@progress/kendo-angular-dialog';
import { ToastsManager, ToastOptions } from 'ng2-toastr/ng2-toastr';
import { BaseComponent } from '../common/base.component';
import { UserMessages, ToasterType } from '../common/constants';
import { ParisDBService, AuthenticationService, FlyOffSearchService } from '../../../providers/providers.component';

@Component({
    selector: 'payeesearch',
    template: require('./payeesearch.component.html'),
    host: {
        '(window:resize)': 'onWindowResize($event)'
    }
})

export class PayeeSearchComponent extends BaseComponent {
    @Input('selectedPayee') selectedPayee;
    @Output('ondblClickPayeeRow')
    ondblClickPayeeRow = new EventEmitter<any>();
    @Output('onselPayeeRow')
    onselPayeeRow = new EventEmitter<any>();

    constructor(public fservice: FlyOffSearchService, public aservice: AuthenticationService, public _router: Router, _message: DialogService, public toastr: ToastsManager, vcr: ViewContainerRef, public toastrOptions: ToastOptions, service: ParisDBService, private render: Renderer2) {
        super(_router, aservice, _message, toastr, vcr, toastrOptions, service);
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
        this.GridResult = new Array<Entity>();
        this.searchModel = { payeeName: this.selectedPayee };
        if (this.searchModel !== null && this.searchModel !== undefined && this.searchModel !== '')
            this.SearchPayee(this.searchModel);
        else
            this.showToastrMessage(UserMessages.payeeSelectionError, '', ToasterType.Info);
    }

    public SearchPayee(searchModel): void {
        this.fservice.GetPayeeList(searchModel).subscribe(result => {
            if (result.json().message.status) {
                this.GridResult = result.json().entityList;
                this.loadData();
            }
            this.isLoading = false;
        }, errData => { this.isLoading = false; });
    }

    onSelectrow(e) {
        this.onselPayeeRow.emit(e);
    }

    ondblClickrow(e) {
        this.ondblClickPayeeRow.emit(e);
    }

    PayeeSearchGridModel = [
        { field: 'payeeId', title: 'Payee Id', hidden: true, filterable: false },
        { field: 'payeeName', title: 'Payee Name', width: 300, filterable: false }];
}

export class Entity {
    payeeName: string;
    payeeId: number;
}