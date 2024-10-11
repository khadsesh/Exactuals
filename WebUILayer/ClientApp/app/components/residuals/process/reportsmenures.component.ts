import { Component, Input, Router, NgZone } from '../../angular.component';
import { ControllerURLMapperComponent } from "../../common/controllerurlmapper.component";
import { GlobalSettings } from "../../../config/global-settings";

@Component({
    selector: 'reports-menu',
    templateUrl: './reportsmenures.component.html',
})

export class ReportsMenuResComponent extends ControllerURLMapperComponent {
    public menuData: Array<{ itemValue: string, itemData: string }> = [{ itemData: "Obligation Detail Extract", itemValue: "/residuals/process/reports-obligation-detail-extract" },
    { itemData: "Payments Extract", itemValue: "/residuals/process/reports-payments-extract" },
    { itemData: "Payments Extract For SAG", itemValue: "/residuals/process/reports-payments-extract-for-sag" },
    { itemData: "Talent Advance Extract", itemValue: "/residuals/process/reports-talent-advance-extract" },
    { itemData: "Guild Revenue By WorldArea Extract", itemValue: "/residuals/process/reports-guild-revenue-by-worldarea-extract" },
    { itemData: "SAP Payment Request Extract", itemValue: "/residuals/process/reports-sap-payment-request-extract" },
    { itemData: "Audit Reports", itemValue: "/residuals/process/reports-audit-reports" },
    { itemData: "Ep/Paris Payment Comparison", itemValue: "/residuals/process/reports-epparis-payment-comparision" },
    { itemData: "Estimating Extract", itemValue: "/residuals/process/reports-estimating-extract" },
    { itemData: "Forecasting Extract", itemValue: "/residuals/process/reports-forecasting-extract" },
    { itemData: "Pension Extract", itemValue: "/residuals/process/reports-pension-extract" },
    { itemData: "Re-Bill Extract", itemValue: "/residuals/process/reports-re-bill-extract" },
    { itemData: "Residuals Status", itemValue: "/residuals/process/reports-residual-status" }];
    @Input('selectedMenuValue') selectedMenuValue;

    constructor(public _router: Router, private zone: NgZone, private globalSettings: GlobalSettings) {
        super();
    }

    public onChangeMenuType(item) {
        if (item) {
            this.globalSettings.currentScreen.routelink = item.itemValue;
            let window = this.controllerurlMapper.find(i => i.itemURL == this.globalSettings.currentScreen.routelink);
            this.globalSettings.winTagId = window.winTagId;
            this.globalSettings.winTagDesc = window.winTagDesc;
            this.zone.run(() =>
                this._router.navigate([this.globalSettings.currentScreen.routelink]));
        }
    }
}