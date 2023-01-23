import { Component, ViewContainerRef, Router } from '../../angular.component';
import { BaseComponent, } from '../../common/base.component';
import { ParisDBService, AuthenticationService } from '../../../../providers/providers.component';
import { ToastsManager, ToastOptions } from 'ng2-toastr/ng2-toastr';
import { DialogService } from "../../kendo.component";

@Component({
    selector: 'reportsres',
    templateUrl: './reportsres.component.html',
    host: { '(window:resize)': 'onWindowResize($event)' }
})
export class ReportsResComponent extends BaseComponent {

    constructor(public _router: Router, public aservice: AuthenticationService, public _message: DialogService, public toastr: ToastsManager, public vcr: ViewContainerRef, public toastrOptions: ToastOptions, public service: ParisDBService) {
        super(_router, aservice, _message, toastr, vcr, toastrOptions, service);
    }

    ngOnInit() { }
}