import { Component, ViewContainerRef, NgZone, AfterViewInit, Router, Input } from '../../angular.component';
import { BaseComponent } from '../../common/base.component';
import { GlobalSettings } from '../../../config/global-settings';
import { ToastsManager, ToastOptions } from 'ng2-toastr/ng2-toastr';
import { AuthenticationService } from "../../../../providers/providers.component";
import { DialogService } from "../../kendo.component";

@Component({
    selector: 'setup-pictureanalysis',
    templateUrl: './setuppictureanalysis.component.html',
    host: { '(window:resize)': 'onWindowResize($event)' }
})

export class SetupPictureAnalysisComponent extends BaseComponent {
    @Input('selectedMenuValue') selectedMenuValue;

    constructor(public _router: Router, public aservice: AuthenticationService, public _message: DialogService, public toastr: ToastsManager, public vcr: ViewContainerRef, public toastrOptions: ToastOptions, private globalSettings: GlobalSettings, public zone: NgZone) {
        super(_router, aservice, _message, toastr, vcr, toastrOptions, null);
    }

    ngOnInit() {
    }

    private onPictureAnalysisOptionChange(value, mode) {
        if (value) {
            localStorage.setItem("setupPictureAnalysis", JSON.stringify({
                "mode": mode
            }));
            this.globalSettings.currentScreen.routelink = value;
            this.navigateToParentChildPage(this.globalSettings, this.zone);
        }
    }
}