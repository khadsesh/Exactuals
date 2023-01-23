import { Component, ViewContainerRef, AfterViewInit, Router, Input } from '../../angular.component';
import { BaseComponent } from '../../common/base.component';
import { ToastsManager, ToastOptions } from 'ng2-toastr/ng2-toastr';
import { AuthenticationService } from "../../../../providers/providers.component";
import { DialogService } from "../../kendo.component";

@Component({
    selector: 'setup-pictureanalysislanding',
    templateUrl: './setuppictureanalysislanding.component.html',
    host: { '(window:resize)': 'onWindowResize($event)' }
})

export class SetupPictureAnalysisLandingComponent extends BaseComponent {

    constructor(public _router: Router, public aservice: AuthenticationService, public _message: DialogService, public toastr: ToastsManager, public vcr: ViewContainerRef, public toastrOptions: ToastOptions) {
        super(_router, aservice, _message, toastr, vcr, toastrOptions, null);
    }

    ngOnInit() {
    }
}