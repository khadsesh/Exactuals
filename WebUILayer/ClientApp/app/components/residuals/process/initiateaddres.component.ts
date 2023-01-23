import { Component, ViewContainerRef, NgZone, Router } from '../../angular.component';
import { BaseComponent } from '../../common/base.component';
import { ParisDBService, AuthenticationService } from '../../../../providers/providers.component';
import { GlobalSettings } from '../../../config/global-settings';
import { ToastsManager, ToastOptions } from 'ng2-toastr/ng2-toastr';
import { DialogService } from "../../kendo.component";
import { UserMessages, ToasterType } from '../../common/constants';

@Component({
    selector: 'initiateaddres',
    templateUrl: './initiateaddres.component.html',
    host: { '(window:resize)': 'onWindowResize($event)' }
})
export class InitiateAddResComponent extends BaseComponent {

    constructor(public _router: Router, public aservice: AuthenticationService, public _message: DialogService, public toastr: ToastsManager, public vcr: ViewContainerRef, public toastrOptions: ToastOptions, private globalSettings: GlobalSettings, public service: ParisDBService, public zone: NgZone) {
        super(_router, aservice, _message, toastr, vcr, toastrOptions, service);
        this.entity = new Entity();
    }

    ngDoCheck() {
        this.zone.runOutsideAngular(() => {
            this.adjstVAEPanelHeighIntHorzMode(window.innerHeight - 140);
        });
    }

    ngOnInit() {
        this.SetSpliterHeight(window.innerHeight);
        this.windowCurrentHeight = window.innerHeight;
    }

    public close() {
        this.globalSettings.currentScreen.routelink = "/residuals/process/initiate";
        this.navigateToParentChildPage(this.globalSettings, this.zone);
    }

    public onclickSaveSuccess(message) {
        if (message.status) {
            localStorage.setItem("process-initiate-add-success", "Success");
            this.close();
        }
        else
            this.showMessage(message.lastUserMessage, UserMessages.showMessageTitle, message.userMessages);
    }
}

class Entity {
    batchReqMode: number = 0;
}