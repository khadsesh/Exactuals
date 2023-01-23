import { Component, NgZone, ViewContainerRef } from '@angular/core';
import { Router } from '@angular/router';
import { BaseComponent } from '../common/base.component';
import { GlobalSettings } from "../../config/global-settings";
import { DialogService } from '@progress/kendo-angular-dialog';
import { ParisDBService, AuthenticationService } from '../../../providers/providers.component';
import { ToastsManager, ToastOptions } from 'ng2-toastr/ng2-toastr';

@Component({
    selector: 'home',    
    templateUrl: './home.component.html'
})
export class HomeComponent extends BaseComponent {
    constructor(public aservice: AuthenticationService, public _router: Router, private zone: NgZone, private globalSettings: GlobalSettings, private _message: DialogService, public toastr: ToastsManager, vcr: ViewContainerRef, public toastrOptions: ToastOptions, public service: ParisDBService) {
        super(_router, aservice, _message, toastr, vcr, toastrOptions, service);
    }
    ngOnInit() {
        this.aservice.ValidateUserSession().subscribe(result => {
            this.message = result.json();
            if (!this.message.status) {
                this.zone.run(() =>
                    this._router.navigate(['/login']));
            }
            else
                this.globalSettings.showMenu = true;
        });
    }
}
