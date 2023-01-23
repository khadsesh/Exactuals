import { Component, Input, Router, NgZone, EventEmitter, ViewChild, ElementRef, Output } from '../../angular.component';
import { DialogModule, DialogService, DialogRef, DialogResult } from '../../kendo.component';
import { ControllerURLMapperComponent } from "../../common/controllerurlmapper.component";
import { GlobalSettings } from "../../../config/global-settings";
import { UserMessages } from "../../common/constants";
import { MessageComponent } from "../../common/message.component";
import { Observable } from "rxjs/Observable";

@Component({
    selector: 'rules-templates-menu',
    templateUrl: './templatesmenures.component.html',
})

export class TemplatesMenuResComponent extends ControllerURLMapperComponent {
    public menuData: Array<{ itemValue: string, itemData: string }> = [{ itemData: "Territory Percentage Templates", itemValue: "/residuals/rules/templates-territory-percentage-templates" }, { itemData: "Territory Template", itemValue: "/residuals/rules/templates-territory-template" }];
    @Input('selectedMenuValue') selectedMenuValue;
    @Input('isDisabled') isDisabled = false;

    constructor(public _router: Router, private zone: NgZone, public dialogService: DialogService, private globalSettings: GlobalSettings) {
        super();
    }

    public onChangeMenuType(item) {
        this.globalSettings.currentScreen.routelink = item.itemValue;
        this.navigateToParentChildPage(this.globalSettings, this.zone);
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