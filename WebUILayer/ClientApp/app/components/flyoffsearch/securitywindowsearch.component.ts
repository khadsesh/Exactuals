import { Component, Input, Output, AfterViewInit, EventEmitter, ViewEncapsulation, NgZone, ViewContainerRef, Renderer2 } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { InputsModule } from '@progress/kendo-angular-inputs';
import { DropDownsModule } from '@progress/kendo-angular-dropdowns';
import { GroupDescriptor, process, State } from '@progress/kendo-data-query';
import { GridModule, GridComponent, GridDataResult, DataStateChangeEvent } from '@progress/kendo-angular-grid';
import { DialogModule, DialogService } from '@progress/kendo-angular-dialog';
import { ParisDBService, AuthenticationService, FlyOffSearchService } from '../../../providers/providers.component';
import { ToastsManager, ToastOptions } from 'ng2-toastr/ng2-toastr';
import { BaseComponent, ItemData } from '../common/base.component';
import { ApiActionName, UserMessages } from '../common/constants';

@Component({
    selector: 'securitywindowsearch',
    template: require('./securitywindowsearch.component.html'),    
    host: {
        '(window:resize)': 'onWindowResize($event)'
    }
})

export class SecurityWindowSearchComponent extends BaseComponent {
    public columns = securityWindowGridModel;
    public gridConfig = this.config;

    @Output('onselSecurityWindowRow')
    onselSecurityWindowRow = new EventEmitter<any>();

    @Output('ondblClickSecurityWindowSearch')
    ondblClickSecurityWindowSearch = new EventEmitter<any>();

    constructor(public fservice: FlyOffSearchService, public aservice: AuthenticationService, public _router: Router, private zone: NgZone, _message: DialogService, public toastr: ToastsManager, vcr: ViewContainerRef, public toastrOptions: ToastOptions, public service: ParisDBService, private render: Renderer2) {
        super(_router, aservice, _message, toastr, vcr, toastrOptions, service);
        this.GridResult = new Array<Entity>();
        this.searchSecurityWindow();
    }

    ngAfterViewInit() {
        this.resizeFlyOffSearch(20, this.render);
    }

    onWindowResize(event) {
        this.resizeFlyOffSearch(20, this.render);
    }

    private searchSecurityWindow(): void {
        this.isLoading = true;
        this.searchModel = { ApplicationId: null, RoleId: null, WindowId: null };
        this.fservice.GetSecurityWindowList(this.searchModel).subscribe(result => {
            if (result.json().message.status) {
                this.GridResult = result.json().entityList;
                this.loadData();
                this.isLoading = false;
            }
        },
            errData => { this.isLoading = false; });
    }

    public onSelectrow(e) {
        this.onselSecurityWindowRow.emit(e);
    }

    public ondblClickrow(grid) {
        this.ondblClickSecurityWindowSearch.emit(grid);
    }
}

export class Entity {
    windowId: number;
    windowDescription: string;
    windowTag: string
}

export const securityWindowGridModel = [
    {
        field: 'windowId',
        title: 'windowId',
        width: 0,
        filterable: true,
        hidden: true
    }, {
        field: 'windowTag',
        title: 'Win Tag',
        width: 20,
        filterable: true
    }, {
        field: 'windowDescription',
        title: 'Window Description',
        width: 160,
        filterable: true
    }];