import { Component, Inject, ViewEncapsulation, AfterViewInit, NgZone, ViewContainerRef,DoCheck } from '@angular/core';
import { Router, ActivatedRoute } from '@angular/router';
import { GroupDescriptor, process, State } from '@progress/kendo-data-query';
import { GridComponent, GridDataResult, DataStateChangeEvent } from '@progress/kendo-angular-grid';
import { DialogService } from '@progress/kendo-angular-dialog';
import { BaseComponent, ItemData } from '../../common/base.component';
import { ToasterType, SystemCodeConstants, UserMessages } from '../../common/constants';
import { ParisDBService, AuthenticationService, AutocompleteService } from '../../../../providers/providers.component';
import { FormsModule, ControlValueAccessor } from '@angular/forms';
import { ToastsManager, ToastOptions } from 'ng2-toastr/ng2-toastr';
import { GlobalSettings } from "../../../config/global-settings";

@Component({
    selector: 'stakeholderrelproduct',
    templateUrl: './stakeholderrelproduct.component.html',
    encapsulation: ViewEncapsulation.None,    
    host: {
        '(window:resize)': 'onWindowResize($event)'
    }
})
export class StakeHolderRelProductComponent extends BaseComponent {
    public columns = stakeholderRelProductGridModel;

    constructor(public service: ParisDBService, public AutoService: AutocompleteService, public aservice: AuthenticationService,  public _router: Router, private zone: NgZone, private _message: DialogService, private route: ActivatedRoute, public toastr: ToastsManager, vcr: ViewContainerRef, public toastrOptions: ToastOptions, private globalSettings: GlobalSettings) {
        super(_router, aservice, _message, toastr, vcr, toastrOptions, service);
        this.entity = new Entity();
        this.isLoading = true;
    }

    ngOnInit() {
        this.SetSpliterHeight(window.innerHeight);
        this.windowCurrentHeight = window.innerHeight;
        if (this.globalSettings.mySelections.StakeHolderId != undefined) {

            this.searchModel = new searchContext();
            this.getStakeHolderRelProductDetails();
            this.togglePanel.ShowPanelResult = false;
        }
        else {
            this.showToastrMessage(UserMessages.StakeHolderSelectionError, '', ToasterType.Info);
            this.isLoading = false;
        }
    }

    ngDoCheck() {
        this.config.height = this.setGridViewHeight(50);
    }

    public getStakeHolderRelProductDetails() {
        this.searchModel.stakeHolderId = this.globalSettings.mySelections.StakeHolderId;
        this.searchModel.stakeHolderRoleId = this.globalSettings.mySelections.StakeHolderRoleId;
        this.isLoading = true;
        this.service.SearchData(this.searchModel, this.controllerName).subscribe(result => {
            if (result.json().message.status) {
                this.isLoading = false;
                this.GridResult = result.json().entityList;
                this.togglePanel.ShowPanelResult = true;
                this.loadData();
                this.entity = new Entity();
            }
            else {
                this.isLoading = false;
                this.showToastrMessage(result.json().message.lastUserMessage, '', ToasterType.Error);               
            }
        },
            errData => { this.isLoading = false; console.log("Errors / Warnings" + errData + " =====Ok====="); });
    }
    toggleProductResult() {
        this.togglePanel.ShowPanelResult = !this.togglePanel.ShowPanelResult;
    }

}
export class searchContext {
  
    stakeHolderRoleId:number
    stakeHolderId:number   
}
export const stakeholderRelProductGridModel = [{
    field: 'productTitle',
    title: 'Product Title',
    width: 300,
    filterable: true,
    hidden: false
},
{
    field: 'relation',
    title: 'Relation',
    width: 300,
    filterable: true,
    hidden: false
},
{
    field: 'module',
    title: 'Module',
    width: 120,
    filterable: true,
    hidden: false
},
{
    field: 'productType',
    title: 'Product Type',
    width: 120,
    filterable: true,
    hidden: false
},
{
    field: 'payeeType',
    title: 'Payee Type',
    width: 120,
    filterable: true,
    hidden: false
},
    {
        field: 'family',
        title: 'Family',
        width: 120,
        filterable: true,
        hidden: false
},
{
    field: 'product',
    title: 'Product',
    width: 120,
    filterable: true,
    hidden: false
},
{
    field: 'issue',
    title: 'Issue',
    width: 120,
    filterable: true,
    hidden: false
},
{
    field: 'productId',
    title: 'ProductId',
    width: 0,
    filterable: true,
    hidden: true
}
];

export class Entity {
    StakeHolderId: Number;
    Flag: Number;
}