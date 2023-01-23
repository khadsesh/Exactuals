import { Component, Inject, ViewEncapsulation, NgZone, AfterViewInit, ViewContainerRef, DoCheck } from '@angular/core';
import { Router, ActivatedRoute } from '@angular/router';
import { DialogService } from '@progress/kendo-angular-dialog';
import { GroupDescriptor, process, State } from '@progress/kendo-data-query';
import { GridComponent, GridDataResult, DataStateChangeEvent } from '@progress/kendo-angular-grid';
import { BaseComponent, ButtonPanelAccess } from '../../common/base.component';
import { ToasterType, UserMessages } from '../../common/constants';
import { ParisDBService, AuthenticationService, AutocompleteService } from '../../../../providers/providers.component';
import { FormsModule, ControlValueAccessor } from '@angular/forms';
import { ToastsManager, ToastOptions } from 'ng2-toastr/ng2-toastr';
import { GlobalSettings } from '../../../config/global-settings';

@Component({
    selector: 'productrelstakeholder',
    templateUrl: './productrelstakeholder.component.html',
    encapsulation: ViewEncapsulation.None,    
    host: {
        '(window:resize)': 'onWindowResize($event)'
    }
})

export class ProductRelStakeholderComponent extends BaseComponent {
    private columns = GridModel;
    constructor(public service: ParisDBService, private AutoService: AutocompleteService, public aservice: AuthenticationService,  public _router: Router, private zone: NgZone, private _message: DialogService, private route: ActivatedRoute, public toastr: ToastsManager, vcr: ViewContainerRef, public toastrOptions: ToastOptions, private globalSettings: GlobalSettings) {
        super(_router, aservice, _message, toastr, vcr, toastrOptions, service);
        this.isLoading = true;
    }

    ngOnInit() {
        this.SetSpliterHeight(window.innerHeight);
        this.windowCurrentHeight = window.innerHeight;
        if (this.globalSettings.mySelections.ProductId != undefined)
            this.getProductRelStakeholder();
        else {
            this.showToastrMessage(UserMessages.ProductRelatedSelectionError, '', ToasterType.Info);
            this.isLoading = false;
        }
    }


    ngDoCheck() {
        this.config.height = this.setGridViewHeight(50);
    }

    private getProductRelStakeholder(): void {
        this.service.SearchData({ ProductId: this.globalSettings.mySelections.ProductId }, this.controllerName).subscribe(result => {
            if (result.json().message.status) {
                this.GridResult = result.json().entityList;
                this.loadData();
                this.setTogglePanel(true, false, false);
            }
            else
                this.showToastrMessage(result.json().message.lastUserMessage, '', ToasterType.Info);
            this.isLoading = false;
        }, errData => { this.isLoading = false; });
    }
}

export const GridModel = [{
    field: 'stakeholderName',
    title: 'Related Stakeholder',
    width: 150,
    filterable: true,
    hidden: false
}, {
    field: 'relation',
    title: 'Relation',
    width: 150,
    filterable: true,
    hidden: false
}, {
    field: 'module',
    title: 'Module',
    width: 150,
    filterable: true,
    hidden: false
}, {
    field: 'payeeType',
    title: 'Payee Type',
    width: 150,
    filterable: true,
    hidden: false
}];
