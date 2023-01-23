import { Component, Input, Router, NgZone, EventEmitter, ViewChild, ElementRef, Output } from '../../angular.component';
import { DialogModule, DialogService, DialogRef, DialogResult } from '../../kendo.component';
import { ControllerURLMapperComponent } from "../../common/controllerurlmapper.component";
import { GlobalSettings } from "../../../config/global-settings";
import { UserMessages } from "../../common/constants";
import { MessageComponent } from "../../common/message.component";

@Component({
    selector: 'tables-menu',
    templateUrl: './tablesmenures.component.html',
})

export class TablesMenuResComponent extends ControllerURLMapperComponent {
    public menuData: Array<{ itemValue: string, itemData: string }> = [{ itemData: "Calculation Formulas", itemValue: "/residuals/rules/tables" },
    { itemData: "Time Slot Conversion", itemValue: "/residuals/rules/tables-time-slot-conversion" }, { itemData: "Allocation Base List", itemValue: "/residuals/rules/tables-allocation-base-list" },
    { itemData: "SAP Market Format Mapping List", itemValue: "/residuals/rules/tables-sap-market-format-mapping-list" }, { itemData: "SAP GL Account Mapping List", itemValue: "/residuals/rules/tables-sap-gl-account-mapping-list" },
    { itemData: "Platform", itemValue: "/residuals/rules/tables-platform-maintenance" }, { itemData: "Platform Subscriber Count", itemValue: "/residuals/rules/tables-platform-subscriber-maintenance" }
    ];
    @Input('selectedMenuValue') selectedMenuValue;
    @Input('isDisabled') isDisabled = false;

    constructor(public _router: Router, private zone: NgZone, public dialogService: DialogService, private globalSettings: GlobalSettings) {
        super();
    }

    public onChangeMenuType(value) {
        this.globalSettings.currentScreen.routelink = value.itemValue;
        this.navigateToParentChildPage(this.globalSettings, this.zone);
    }

    private navigateToParentChildPage(globalSettings: any, zone: any) {
        let window = this.controllerurlMapper.find(i => i.itemURL == globalSettings.currentScreen.routelink);
        globalSettings.winTagId = window.winTagId;
        globalSettings.winTagDesc = window.winTagDesc;
        zone.run(() =>
            this._router.navigate([globalSettings.currentScreen.routelink]));
    }
}