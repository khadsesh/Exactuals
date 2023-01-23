import { Component, ViewContainerRef, NgZone, AfterViewInit, Router, Input } from '../../angular.component';
import { BaseComponent } from '../../common/base.component';
import { GlobalSettings } from '../../../config/global-settings';
import { ToastsManager, ToastOptions } from 'ng2-toastr/ng2-toastr';
import { AuthenticationService, ParisDBService } from "../../../../providers/providers.component";
import { DialogService } from "../../kendo.component";

@Component({
    selector: 'setup-templates',
    templateUrl: './setuptemplates.component.html',
    host: { '(window:resize)': 'onWindowResize($event)' }
})

export class SetupTemplatesComponent extends BaseComponent {
    @Input('selectedMenuValue') selectedMenuValue;

    constructor(public _router: Router, public aservice: AuthenticationService, public _message: DialogService, public toastr: ToastsManager, public vcr: ViewContainerRef, public toastrOptions: ToastOptions, private globalSettings: GlobalSettings, public zone: NgZone, public service: ParisDBService) {
        super(_router, aservice, _message, toastr, vcr, toastrOptions, null);
    }

    ngOnInit() {
        if (this.selectedMenuValue != '/participation/setup-templates-terr-template')
            localStorage.removeItem("setupTempTerrTempMetaData");
        localStorage.removeItem("setupStmtTempMgmtMetaData");
    }

    private onTemplatesOptionChange(value) {
        if (value) {
            if (value == "/participation/setup-stmt") {
                localStorage.removeItem("selectedContractGroup");
                localStorage.removeItem("selectedSetupStmtNode");
                localStorage.setItem("selectedContractGroup", JSON.stringify({
                    "groupId": 0, "contractId": 0
                }));
            }
            this.globalSettings.currentScreen.routelink = value;
            this.navigateToParentChildPage(this.globalSettings, this.zone);
        }
    }
}
