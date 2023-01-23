import { Component, ViewContainerRef, NgZone, Router, EventEmitter, Output, Renderer2 } from '../../angular.component';
import { BaseComponent } from '../../common/base.component';
import { ParisDBService, AuthenticationService, AutocompleteService } from '../../../../providers/providers.component';
import { GlobalSettings } from '../../../config/global-settings';
import { ToastsManager, ToastOptions } from 'ng2-toastr/ng2-toastr';
import { DialogService } from "../../kendo.component";

@Component({
    selector: 'usage-uploadusage-res',
    templateUrl: './usageuploadusageres.component.html',
    host: { '(window:resize)': 'onWindowResize($event)' }
})

export class UsageUploadUsageResComponent extends BaseComponent {
    @Output('onSaveSuccess') onSaveSuccess = new EventEmitter<any>();
    @Output('onclickCancel') onclickCancel = new EventEmitter<any>();

    constructor(public _router: Router, public aservice: AuthenticationService, public _message: DialogService, public toastr: ToastsManager, public vcr: ViewContainerRef, public toastrOptions: ToastOptions, private globalSettings: GlobalSettings, public service: ParisDBService, private autoservice: AutocompleteService, public zone: NgZone, private renderer: Renderer2) {
        super(_router, aservice, _message, toastr, vcr, toastrOptions, service);
        this.isLoading = true;
        this.entity = new Entity();
        this.entity.Flag = this.ActionFlags.Add;
        this.controllerName = "QueueUsage";
        this.entity.usageIndicator = 2;
    }

}

class Entity { }                   