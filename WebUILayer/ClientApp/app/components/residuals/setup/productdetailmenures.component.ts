import { Component, Input, Router, NgZone } from '../../angular.component';
import { DialogModule, DialogService, DialogRef, DialogResult } from '../../kendo.component';
import { Observable } from "rxjs/Observable";
import { ControllerURLMapperComponent } from "../../common/controllerurlmapper.component";
import { GlobalSettings } from "../../../config/global-settings";
import { UserMessages } from "../../common/constants";
import { MessageComponent } from "../../common/message.component";

@Component({
    selector: 'product-detail-menu',
    templateUrl: './productdetailmenures.component.html'
})
export class ProductDetailMenuResComponent extends ControllerURLMapperComponent {
    public menuData: Array<{ itemValue: string, itemData: string }> = [{ itemData: "Product Detail", itemValue: "/residuals/setup/product-detail" },
    { itemData: "Item Hierarchy", itemValue: "/residuals/setup/product-detail-itemhier" }, { itemData: "Streaming Date", itemValue: "/residuals/setup/product-detail-streaming-dates" },
    { itemData: "Multiple Product List", itemValue: "/residuals/setup/product-detail-multi-prod-list" }, { itemData: "Revenue Allocation", itemValue: "/residuals/setup/product-detail-rev-allocation" },
    { itemData: "Talent List", itemValue: "/residuals/setup/product-detail-talent-list" }];
    @Input('selectedMenuValue') selectedMenuValue;
    @Input('isDisabled') isDisabled = false;

    constructor(public _router: Router, private zone: NgZone, public dialogService: DialogService, private globalSettings: GlobalSettings) {
        super();
    }

    public onChangeMenuType(item) {
        let selectedProduct = localStorage.getItem("selectedProduct") ? JSON.parse(localStorage.getItem("selectedProduct")) : null;
        if (selectedProduct) {
            this.globalSettings.currentScreen.routelink = item.itemValue;
            this.navigateToParentChildPage(this.globalSettings, this.zone);
            return false;
        }
        else {
            this.showMessage("Please select a Product");
            this.selectedMenuValue = { itemData: "Product Detail", itemValue: "/residuals/setup/product-detail" };
            return false;
        }
    }

    private navigateToParentChildPage(globalSettings: any, zone: any) {
        let window = this.controllerurlMapper.find(i => i.itemURL == globalSettings.currentScreen.routelink);
        globalSettings.winTagId = window.winTagId;
        globalSettings.winTagDesc = window.winTagDesc;
        zone.run(() =>
            this._router.navigate([globalSettings.currentScreen.routelink]));
    }

    private showMessage(content: string, title: string = UserMessages.showMessageTitle, userMessages: Array<string> = null): Observable<DialogResult> {
        const dialog: DialogRef = this.dialogService.open({
            content: MessageComponent,
            actions: [
                { text: "Ok", primary: true }
            ],
            minWidth: 320
        });
        const messageInfo = dialog.content.instance;
        messageInfo.message = content;
        messageInfo.userMessages = userMessages ? userMessages.slice(0, userMessages.length - 1) : null;
        return dialog.result;
    }
}