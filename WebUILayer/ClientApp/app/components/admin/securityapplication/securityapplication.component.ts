import { Component, Inject, ViewEncapsulation, NgZone, ViewContainerRef, DoCheck } from '@angular/core';
import { Router, ActivatedRoute } from '@angular/router';
import { GroupDescriptor, process, State } from '@progress/kendo-data-query';
import { GridComponent, GridDataResult, DataStateChangeEvent } from '@progress/kendo-angular-grid';
import { DialogService } from '@progress/kendo-angular-dialog';
import { BaseComponent } from '../../common/base.component';
import { ToasterType } from '../../common/constants';
import { ParisDBService, AuthenticationService } from '../../../../providers/providers.component';
import { FormsModule } from '@angular/forms';
import { ToastsManager, ToastOptions } from 'ng2-toastr/ng2-toastr';
import { GlobalSettings } from '../../../config/global-settings';

@Component({
    selector: 'securityapplication',
    templateUrl: './securityapplication.component.html',
    encapsulation: ViewEncapsulation.None,    
    host: {
        '(window:resize)': 'onWindowResize($event)'
    }
})

export class SecurityApplicationComponent extends BaseComponent {
    private columns = securityApplicationGridModel;
    constructor(public service: ParisDBService, public aservice: AuthenticationService,  public _router: Router, private zone: NgZone, private _message: DialogService, private route: ActivatedRoute, public toastr: ToastsManager, vcr: ViewContainerRef, public toastrOptions: ToastOptions, private globalSettings: GlobalSettings) {
        super(_router, aservice, _message, toastr, vcr, toastrOptions, service);
    }

    ngOnInit() {
        this.panSizeMarginForChildPage = -2;
        this.SetSpliterHeight(window.innerHeight);
        this.windowCurrentHeight = window.innerHeight;
        this.sub = this.route.params.subscribe(params => {
            if (this.globalSettings != null && this.globalSettings.routeWinIdMapping != null) {
                var detail = this.globalSettings.routeWinIdMapping.find(i => i.routeLink == this.currenturl);
                if (detail != null) {
                    this.buttonPanelAccess.WindowId = detail.winid;
                    this.buttonPanelAccess.EncruptedWindowId = detail.winidencrypted;
                    this.buttonPanelAccess.DisableAdd = true;
                    this.buttonPanelAccess.DisableDelete = true;
                    this.buttonPanelAccess.DisableEdit = true;
                    this.GetWindowAccessForUserRole();
                }
            }
        });
        this.entity = new Entity();
        this.GridResult = new Array<Entity>();
        this.searchSecurityApplication();
        this.setTogglePanel(true, false, false);
    }


    ngDoCheck() {
        this.config.height = this.setGridViewHeight(50);
    }

    private searchSecurityApplication() {
        this.isLoading = true;
        this.service.SearchData({ ApplicationId: null, ApplicationDesc: null }, this.controllerName).subscribe(result => {
            if (result.json().message.status) {
                this.GridResult = result.json().entityList;
                this.loadData();
                this.isLoading = false;
            }
            else {
                this.isLoading = false;
                this.showToastrMessage(result.json().message.lastUserMessage, '', ToasterType.Info);
            }
        }, errData => { this.isLoading = false; });
    }

    private onSelectrow(e) {
        this.setEventParams(e);
        this.ChangePanSizeToHalf();
    }

    private ondblClickrow(e) {
        this.setEventParams(e);
        this.ChangePanSizeToMin();
    }

    private setEventParams(e) {
        this.entity = e.dataItem;
        this.setTogglePanel(true, true, false);
        this.globalSettings.adminSecuritySelectedAppId = this.entity.applicationId;
        this.setGridScrollPosition();
    }

}
class Entity {
    applicationDesc: string;
    presentationOrder: number;
    applicationId: number;
}
const securityApplicationGridModel = [{
    field: 'applicationId',
    title: 'ApplicationId',
    width: 0,
    filterable: true,
    hidden: true
},
{
    field: 'presentationOrder',
    title: 'Presentation Order',
    width: 120,
    filterable: true,
    filter: "numeric"
}, {
    field: 'applicationDesc',
    title: 'Application Desc',
    width: 200,
    filterable: true
}];
