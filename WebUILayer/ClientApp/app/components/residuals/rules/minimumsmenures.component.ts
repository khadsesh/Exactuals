import { Component, Input, Router, NgZone, ViewChild, Output, EventEmitter, ElementRef } from '../../angular.component';
import { DialogService, DialogRef, DialogResult } from '../../kendo.component';
import { ControllerURLMapperComponent } from "../../common/controllerurlmapper.component";
import { GlobalSettings } from "../../../config/global-settings";
import { ContractHierResComponent } from '../common/contracthierarchy/contracthierarchy.component';
import { ParisDBService } from '../../../../providers/ParisDBService';
import { UserMessages } from '../../common/constants';
import { Observable } from 'rxjs/Observable';
import { MessageComponent } from '../../common/message.component';

@Component({
    selector: 'minimums-menu',
    templateUrl: './minimumsmenures.component.html',
})

export class MinimumsMenuResComponent extends ControllerURLMapperComponent {
    public isOpenedSearch: boolean = false;
    public isLoading: boolean = false;
    private tempFlyoffSelectedRowData: any;
    public contractHeader: any = [];
    private selectedGuild: any = [];
    public menuData: Array<{ itemValue: string, itemData: string }> =
    [{ itemData: "Minimums", itemValue: "/residuals/rules/minimums" },
    { itemData: "Minimums By Made For Market", itemValue: "/residuals/rules/minimums-by-made-for-market" },
    { itemData: "Contract Type List", itemValue: "/residuals/rules/minimums-contract-type-list" },
    { itemData: "Initial Compensation", itemValue: "/residuals/rules/minimums-initial-compensation" },
    { itemData: "Initial Compensation by Job Category", itemValue: "/residuals/rules/minimums-initial-compensation-by-job-category" },
    { itemData: "Prime Time Base", itemValue: "/residuals/rules/minimums-prime-time-base" }];
    @Input('selectedMenuValue') selectedMenuValue;
    @Input('enableSearch') enableSearch;
    @Input('showHeader') showHeader = true;
    @Input('showMenu') showMenu = true;
    @Output('onContractSelect') onContractSelect = new EventEmitter<any>();
    @Input('isDisabled') isDisabled = false;

    @ViewChild(ContractHierResComponent) contractHier;

    constructor(public _router: Router, private zone: NgZone, public dialogService: DialogService, private globalSettings: GlobalSettings, public service: ParisDBService) {
        super();
    }

    ngOnInit() {
        this.selectedGuild = localStorage.getItem("selectedGuild") ? JSON.parse(localStorage.getItem("selectedGuild")) : null;
        if (!this.selectedGuild)
            this.isOpenedSearch = true;
        else {
            if (localStorage.getItem("selectedGuildContractHeader"))
                this.contractHeader = JSON.parse(localStorage.getItem("selectedGuildContractHeader"));
            else
                this.getContractHeader(false, this.selectedGuild.guildStkRoleId, this.selectedGuild.contractVersionId);
        }
    }

    public onChangeMenuType(item) {
        if (localStorage.getItem("selectedGuild")) {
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

    public openFlyoffSearch() {
        this.isOpenedSearch = true;
        this.tempFlyoffSelectedRowData = localStorage.getItem("selectedGuild") ? { dataItem: JSON.parse(localStorage.getItem("selectedGuild")) } : null;
    }

    public onGuildNodeSelect(e) {
        this.tempFlyoffSelectedRowData = e;
    }

    public onClickOk() {
        if (this.tempFlyoffSelectedRowData) {
            if (this.tempFlyoffSelectedRowData.dataItem.nodeType == "CONTVER") {
                this.contractHier.updateGuildLocalStorage(this.tempFlyoffSelectedRowData);
                this.getContractHeader(true, this.tempFlyoffSelectedRowData.dataItem.guildStkRoleId, this.tempFlyoffSelectedRowData.dataItem.contractVersionId);
            }
            else
                this.showMessage("Please select a Contract Version");
        }
        else
            this.showMessage(UserMessages.okselectRecord);
    }

    private getContractHeader(emitEvent = false, guildStkRoleId, contractVersionId) {
        this.isLoading = true;
        this.service.GetData({ guildStkRoleId: guildStkRoleId, contractVersionId: contractVersionId, mode: 'C' }, "SharedServices", "GetResidualContractHeader").subscribe(result => {
            this.contractHeader = result.json().entity;
            this.selectedGuild = localStorage.getItem("selectedGuild") ? JSON.parse(localStorage.getItem("selectedGuild")) : null;
            this.closeSearch();
            if (this.contractHeader) {
                localStorage.setItem("selectedGuildContractHeader", JSON.stringify({
                    "guildName": this.contractHeader.guildName, "versionName": this.contractHeader.versionName, "versionEffDate": this.contractHeader.versionEffDate,
                    "versionExpDate": this.contractHeader.versionExpDate, "airReleaseEffDate": this.contractHeader.airReleaseEffDate
                }));
            }
            this.isLoading = false;
            if (emitEvent)
                this.onContractSelect.emit();
        }, errData => { this.isLoading = false });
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