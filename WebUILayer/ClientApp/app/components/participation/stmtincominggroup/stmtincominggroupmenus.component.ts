import { Component, ViewContainerRef, NgZone, Input } from '../../angular.component';
import { Router } from '@angular/router';
import { ParisDBService, AuthenticationService } from '../../../../providers/providers.component';
import { DialogService } from "../../kendo.component";
import { ItemData, BaseComponent } from '../../common/base.component';
import { ToastOptions, ToastsManager } from 'ng2-toastr';
import { GlobalSettings } from '../../../config/global-settings';

@Component({
    selector: 'stmtincominggroupmenus',
    templateUrl: './stmtincominggroupmenus.component.html'
})

export class StmtIncomingGroupMenusComponent extends BaseComponent {
    private menuList: Array<ItemData> = [{ itemData: "Contract Search", itemValue: "/participation/stmt-incoming-group" }, { itemData: "View Payment", itemValue: "/participation/stmt-incoming-view-payment" }, { itemData: "Active Frequency", itemValue: "/participation/stmt-incoming-active-frequency" }];
    @Input('selectedMenuData') selectedMenuData;
    @Input('selectedIncomingGroup') selectedIncomingGroup;

    constructor(public _router: Router, public aservice: AuthenticationService, public _message: DialogService, public toastr: ToastsManager, public vcr: ViewContainerRef, public toastrOptions: ToastOptions, public service: ParisDBService, public zone: NgZone, private globalSettings: GlobalSettings) {
        super(_router, aservice, _message, toastr, vcr, toastrOptions, service);
    }

    private onMenuChange(value) {
        if (value == "")
            return;
        else if (this.currenturl == "/participation/stmt-incoming-group" && value == "/participation/stmt-incoming-group")
            return;
        else if (this.currenturl == "/participation/stmt-incoming-group") {
            if (this.selectedIncomingGroup) {
                localStorage.setItem("stmtIncomingGroupMetadata", JSON.stringify({ "contractId": this.selectedIncomingGroup.dataItem.contractId }));
                this.globalSettings.currentScreen.routelink = value;
                this.navigateToParentChildPage(this.globalSettings, this.zone);
            }
            else {
                this.showMessage("Please select a contract first and try again.");
                this.selectedMenuData = "Contract Search";
                return;
            }
        }
        else {
            this.globalSettings.currentScreen.routelink = value;
            this.navigateToParentChildPage(this.globalSettings, this.zone);
        }
    }
}