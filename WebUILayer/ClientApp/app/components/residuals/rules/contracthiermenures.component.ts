import { Component, Input, Router, NgZone, ViewChild, Output, EventEmitter, ElementRef } from '../../angular.component';
import { DialogModule, DialogService, DialogRef, DialogResult } from '../../kendo.component';
import { Observable } from "rxjs/Observable";
import { ControllerURLMapperComponent } from "../../common/controllerurlmapper.component";
import { GlobalSettings } from "../../../config/global-settings";
import { UserMessages } from "../../common/constants";
import { MessageComponent } from "../../common/message.component";

@Component({
    selector: 'contract-hier-menu',
    templateUrl: './contracthiermenures.component.html',
})

export class ContractHierMenuResComponent extends ControllerURLMapperComponent {
    public menuData: Array<{ itemValue: string, itemData: string }> = [{ itemData: "Contract Hierarchy", itemValue: "/residuals/rules/contract" },
    { itemData: "Contract Due Dates", itemValue: "/residuals/rules/contract-duedates" }, { itemData: "Pension Groups", itemValue: "/residuals/rules/pension-groups" },
    { itemData: "Allocation", itemValue: "/residuals/rules/allocation" }];
    @Input('selectedMenuValue') selectedMenuValue;
    @Input('isDisabled') isDisabled = false;
 
    constructor(public _router: Router, private zone: NgZone, public dialogService: DialogService, private globalSettings: GlobalSettings) {
        super();
    }

    public onChangeMenuType(item) {
        if (item) {
            let selectedNode = localStorage.getItem("selectedGuild") ? JSON.parse(localStorage.getItem("selectedGuild")) : null;
            if (item.itemValue == "/residuals/rules/pension-groups") {
                if ((selectedNode && selectedNode.nodeType == "GLD") || (this.globalSettings.currentScreen.routelink != "/residuals/rules/contract")) {
                    this.globalSettings.currentScreen.routelink = item.itemValue;
                    this.navigateToParentChildPage(this.globalSettings, this.zone);
                    return false;
                }
                else {
                    this.showMessage("Please select a Guild");
                    this.selectedMenuValue = { itemData: "Contract Hierarchy", itemValue: "/residuals/rules/contract" };
                }
            }
            else if (item.itemValue == "/residuals/rules/contract-duedates" || item.itemValue == "/residuals/rules/allocation") {
                if ((selectedNode && (selectedNode.nodeType == "CONTVER" || selectedNode.contractVersionId)) || (this.globalSettings.currentScreen.routelink != "/residuals/rules/contract")) {
                    this.globalSettings.currentScreen.routelink = item.itemValue;
                    this.navigateToParentChildPage(this.globalSettings, this.zone);
                }
                else {
                    this.showMessage("Please select a Contract Version");
                    this.selectedMenuValue = { itemData: "Contract Hierarchy", itemValue: "/residuals/rules/contract" };
                    return false;
                }
            }
            else if (item.itemValue == "/residuals/rules/contract") {
                this.globalSettings.currentScreen.routelink = item.itemValue;
                this.navigateToParentChildPage(this.globalSettings, this.zone);
            }
        }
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

    private navigateToParentChildPage(globalSettings: any, zone: any) {
        let window = this.controllerurlMapper.find(i => i.itemURL == globalSettings.currentScreen.routelink);
        globalSettings.winTagId = window.winTagId;
        globalSettings.winTagDesc = window.winTagDesc;
        zone.run(() =>
            this._router.navigate([globalSettings.currentScreen.routelink]));
    }
}