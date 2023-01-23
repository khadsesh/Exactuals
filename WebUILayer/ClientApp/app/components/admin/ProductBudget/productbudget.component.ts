import { Component, Inject, ViewEncapsulation, NgZone, AfterViewInit, ViewContainerRef } from '@angular/core';
import { Router, ActivatedRoute } from '@angular/router';
import { DialogService } from '@progress/kendo-angular-dialog';
import { BaseComponent, ButtonPanelAccess } from '../../common/base.component';
import { Formats, ToasterType, UserMessages } from '../../common/constants';
import { ParisDBService, AuthenticationService, AutocompleteService } from '../../../../providers/providers.component';
import { FormsModule, ControlValueAccessor } from '@angular/forms';
import { ToastsManager, ToastOptions } from 'ng2-toastr/ng2-toastr';
import { GlobalSettings } from '../../../config/global-settings';
import { NumberFormatStyle, DecimalPipe } from '@angular/common';
@Component({
    selector: 'productbudget',
    templateUrl: './productbudget.component.html',
    encapsulation: ViewEncapsulation.None,    
    host: {
        '(window:resize)': 'onWindowResize($event)'
    }
})

export class ProductBudgetComponent extends BaseComponent {
    constructor(public service: ParisDBService, public AutoService: AutocompleteService, public aservice: AuthenticationService,  public _router: Router, private zone: NgZone, private _message: DialogService, private route: ActivatedRoute, public toastr: ToastsManager, vcr: ViewContainerRef, public toastrOptions: ToastOptions, private globalSettings: GlobalSettings) {
        super(_router, aservice, _message, toastr, vcr, toastrOptions, service);
        this.entity = new Entity();
        this.isLoading = true;
    }

    ngOnInit() {
        this.panSizeMarginForChildPage = 0;
        this.setTogglePanel(true, false, false);
        this.SetSpliterHeight(window.innerHeight);
        this.windowCurrentHeight = window.innerHeight;
        if (this.globalSettings.mySelections.ProductId != undefined) {
            this.getProductBudget();
            this.sub = this.route.params.subscribe(params => {
                if (this.globalSettings != null && this.globalSettings.routeWinIdMapping != null) {
                    var detail = this.globalSettings.routeWinIdMapping.find(i => i.routeLink == this.currenturl);
                    if (detail != null) {
                        this.buttonPanelAccess.WindowId = detail.winid;
                        this.buttonPanelAccess.EncruptedWindowId = detail.winidencrypted;
                        this.GetWindowAccessForUserRole();
                    }
                }
            });
        }
        else {
            this.showToastrMessage(UserMessages.ProductSelectionError, '', ToasterType.Info);
            this.isLoading = false;
        }
    }
    
    private getProductBudget() {
        this.isLoading = true;
        this.service.SearchData({ ProductId: this.globalSettings.mySelections.ProductId }, this.controllerName).subscribe(result => {
            if (result.json().message.status) {
                this.entity = result.json().entityList[0];
                this.setTogglePanel(true, true, false);
            }
            else
                this.showToastrMessage(result.json().message.lastUserMessage, '', ToasterType.Error);
            this.isLoading = false;
        }, errData => { this.isLoading = false; });
    }

    private insertUpdateProductBudget() {
        this.service.InsertUpdateData(this.entity, this.controllerName).subscribe(result => {
            this.disableSaveButton = false;
            this.isLoading = false;
            this.message = result.json();
            if (this.message.status) {
                this.getProductBudget();
                this.setTogglePanel(true, true, false);
                this.ChangePanSizeToMax();
                this.showToastrMessage(this.message.lastUserMessage, '', ToasterType.Success);
            }
            else
                this.showMessage(this.message.lastUserMessage, UserMessages.showMessageTitle, this.message.userMessages);
        }, errData => { this.isLoading = false; });
    }

    private onClickUpdate() {
        this.entity.productId = this.globalSettings.mySelections.ProductId;
        this.entity.flag = this.ActionFlags.Update;
        this.mode = UserMessages.PageModeEdit;
        this.setTogglePanel(true, true, true);
        this.ChangePanSizeToMin();
    }

    private onClickSave() {
        this.disableSaveButton = true;
        this.isLoading = true;
        this.insertUpdateProductBudget();
    }

    close() {
        this.entity.flag = null;
        this.setTogglePanel(true, true, false);
        this.ChangePanSizeToHalf();
        this.getProductBudget();
    }
}

class Entity {
    defaultOverallBudgetAmount: number;
    aboveLineBudgetAmount: number;
    belowLineBudgetAmount: number;
    productId: number;
    flag: number;
}
