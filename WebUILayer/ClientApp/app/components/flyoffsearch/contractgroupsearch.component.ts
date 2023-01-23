import { Component, Input, Output, AfterViewInit, EventEmitter, ViewEncapsulation, NgZone, ViewContainerRef, Renderer2 } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { InputsModule } from '@progress/kendo-angular-inputs';
import { DropDownsModule } from '@progress/kendo-angular-dropdowns';
import { GroupDescriptor, process, State } from '@progress/kendo-data-query';
import { GridModule, GridComponent, GridDataResult, DataStateChangeEvent } from '@progress/kendo-angular-grid';
import { DialogModule, DialogService } from '@progress/kendo-angular-dialog';
import { ToastsManager, ToastOptions } from 'ng2-toastr/ng2-toastr';
import { BaseComponent } from '../common/base.component';
import { UserMessages, ToasterType } from '../common/constants';
import { ParisDBService, AuthenticationService, AutocompleteService, FlyOffSearchService } from '../../../providers/providers.component';

@Component({
    selector: 'contractgroupsearch',
    template: require('./contractgroupsearch.component.html'),    
    host: {
        '(window:resize)': 'onWindowResize($event)'
    }
})

export class ContractGroupSearchComponent extends BaseComponent {


    public columns = contractGroupSearchGridModel;
    public gridConfig = this.config;

    @Input('ContractGroup') selectedContractGroup;

    @Output('ondblClickContractGroupRow')
    ondblClickContractGroupRow = new EventEmitter<any>();

    @Output('onselContractGroupRow')
    onselContractGroupRow = new EventEmitter<any>();

    constructor(public fservice: FlyOffSearchService, public AutoService: AutocompleteService, public aservice: AuthenticationService, public _router: Router, private zone: NgZone, _message: DialogService, public toastr: ToastsManager, vcr: ViewContainerRef, public toastrOptions: ToastOptions, service: ParisDBService, private render: Renderer2) {
        super(_router, aservice, _message, toastr, vcr, toastrOptions, service);
        this.entity = new Entity();
    }

    onWindowResize(event) {
        this.resizeFlyOffSearch(20, this.render);
    }

    ngAfterViewInit() {
        this.resizeFlyOffSearch(20, this.render);
    }

    ngOnChanges() {
        this.entity = new Entity();
        this.GridResult = new Array<Entity>();
        this.searchModel = { ContractGroupName: this.selectedContractGroup };
        if (this.searchModel !== null && this.searchModel !== undefined && this.searchModel !== '')
            this.SearchContractGroup(this.searchModel);
        else
            this.showToastrMessage(UserMessages.contractGroupSelectionError, '', ToasterType.Info);
    }

    public SearchContractGroup(searchModel): void {
        this.isLoading = true;
        this.fservice.SearchContractGroup(searchModel).subscribe(result => {
            if (result.json().message.status) {
                this.GridResult = result.json().entityList;
                this.loadData();
                this.isLoading = false;
            }
            else {
                this.isLoading = false;
                this.showToastrMessage(UserMessages.contractGroupSelectionError, '', ToasterType.Info);
            }
        },
            errData => { this.isLoading = false; });
    }

    onSelectrow(e) {
        this.onselContractGroupRow.emit(e);
    }

    ondblClickrow(e) {
        this.ondblClickContractGroupRow.emit(e);
    }

}
export class Entity {
    contractGroupName: string;
    contractGroupId: number;
}
export const contractGroupSearchGridModel = [
    {
        field: 'contractGroupId',
        title: 'ContractGroupId',
        hidden: true,
        filterable: false
    },
    {
        field: 'contractGroupName',
        title: 'Contract Group Name',
        width: 300,
        filterable: false
    }];