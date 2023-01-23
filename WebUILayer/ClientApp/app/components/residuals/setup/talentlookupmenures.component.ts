import { Component, Input, Router, NgZone, EventEmitter, ViewChild, ElementRef, Output } from '../../angular.component';
import { DialogModule, DialogService, DialogRef, DialogResult } from '../../kendo.component';
import { ControllerURLMapperComponent } from "../../common/controllerurlmapper.component";
import { GlobalSettings } from "../../../config/global-settings";
import { UserMessages } from "../../common/constants";
import { MessageComponent } from "../../common/message.component";
import { Observable } from "rxjs/Observable";

@Component({
    selector: 'talentlookup-menu',
    templateUrl: './talentlookupmenures.component.html',
})

export class TalentLookupMenuResComponent extends ControllerURLMapperComponent {
    public menuData: Array<{ itemValue: string, itemData: string }> = [{ itemData: "Product List", itemValue: "/residuals/setup/talentlookup-product-list" }, { itemData: "Payment Holds", itemValue: "/residuals/setup/talentlookup-pymt-holds" }];
    public selectedStakeholder: any;
    private tempFlyoffSelectedRowData: any;
    @Input('isOpenedSearch') isOpenedSearch: boolean = false;
    @Input('selectedMenuValue') selectedMenuValue;
    @Output('ondblClick') ondblClick = new EventEmitter<any>();

    constructor(public _router: Router, private zone: NgZone, public dialogService: DialogService, private globalSettings: GlobalSettings) {
        super();
    }

    ngOnInit() {
        this.selectedStakeholder = localStorage.getItem("selectedStakeholder") ? JSON.parse(localStorage.getItem("selectedStakeholder")) : null;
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

    public openStakeholderSearch() {
        this.tempFlyoffSelectedRowData = null;
        this.isOpenedSearch = true;
    }

    public ondblClickflyoff(e) {
        this.selectedStakeholder = e.dataItem;
        this.setLocalStorage();
        this.ondblClick.emit(this.selectedStakeholder);
    }

    public onClickflyoff(e) {
        this.tempFlyoffSelectedRowData = e.dataItem;
    }

    public onFlyOffOk() {
        if (this.tempFlyoffSelectedRowData) {
            this.selectedStakeholder = this.tempFlyoffSelectedRowData;
            this.setLocalStorage();
            this.ondblClick.emit(this.selectedStakeholder);
        }
        else
            this.showMessage(UserMessages.okselectRecord);
    }

    private setLocalStorage() {
        localStorage.setItem("selectedStakeholder", JSON.stringify({ "stakeholderId": this.selectedStakeholder.stakeHolderId, "stakeholderRoleId": this.selectedStakeholder.stakeHolderRoleId, "stakeholderName": this.selectedStakeholder.name, "stakeholderSSN": this.selectedStakeholder.ssn }));
        this.isOpenedSearch = false;
    }

    public closeSearch() {
        this.isOpenedSearch = false;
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