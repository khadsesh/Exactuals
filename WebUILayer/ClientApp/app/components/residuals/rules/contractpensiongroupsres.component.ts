import { Component, ViewContainerRef, Router, NgZone, ViewChild, ElementRef } from '../../angular.component';
import { BaseComponent, ItemDataInteger } from '../../common/base.component';
import { ParisDBService, AuthenticationService, AutocompleteService } from '../../../../providers/providers.component';
import { GlobalSettings } from '../../../config/global-settings';
import { ToastsManager, ToastOptions } from 'ng2-toastr/ng2-toastr';
import { DialogService } from "../../kendo.component";
import { forkJoin } from 'rxjs/observable/forkJoin';
import { UserMessages, ApiActionName } from '../../common/constants';

@Component({
    selector: 'contract-pensiongroupsres',
    templateUrl: './contractpensiongroupsres.component.html',
    host: { '(window:resize)': 'onWindowResize($event)' }
})
export class ContractPensionGroupsResComponent extends BaseComponent {
    public selectedMenuValue: any;
    public pensionGroupList: Array<ItemDataInteger>;
    @ViewChild("cameoHeader") cameoHeader: ElementRef;

    constructor(public _router: Router, public aservice: AuthenticationService, public _message: DialogService, public toastr: ToastsManager, public vcr: ViewContainerRef, public toastrOptions: ToastOptions, private globalSettings: GlobalSettings, public service: ParisDBService, private autoservice: AutocompleteService, public zone: NgZone) {
        super(_router, aservice, _message, toastr, vcr, toastrOptions, service);
        this.isLoading = true;
        this.selectedMenuValue = { itemData: "Pension Groups", itemValue: "/residuals/rules/pension-groups" };
        this.entity = new Entity();
        this.searchModel = [];
    }

    ngOnInit() {
        this.setEntity();
        this.setWindowAccessId(this.globalSettings);
        this.SetSpliterHeight(window.innerHeight);
        this.windowCurrentHeight = window.innerHeight;
        this.getData();
    }

    ngDoCheck() {
        this.zone.runOutsideAngular(() => {
            this.SetSpliterHeight(window.innerHeight);
            this.config.height = this.setGridViewHeight(50);
            this.adjstVAEPanelHeighIntHorzMode(window.innerHeight - (105 + (this.cameoHeader != undefined ? this.cameoHeader.nativeElement.offsetHeight : null)));
        });
    }

    private setEntity() {
        let selectedNode = localStorage.getItem("selectedGuild") ? JSON.parse(localStorage.getItem("selectedGuild")) : null;
        if (selectedNode)
            this.entity.guildStkRoleId = selectedNode.guildStkRoleId;
    }

    private getData() {
        forkJoin([this.autoservice.GetListItemData({ ItemData: "RES_PENSION_GRP", ItemValue: 1 }, ApiActionName.GetMarketSystemCodeDescriptionList),
        this.service.GetData({ guildStkRoleId: this.entity.guildStkRoleId, mode: 'G' }, "SharedServices", "GetResidualContractHeader"),
        this.service.SearchData({ guildStkRoleId: this.entity.guildStkRoleId }, this.controllerName)]).subscribe(results => {
            this.pensionGroupList = results[0].json();
            if (results[1].json().message.status)
                this.searchModel = results[1].json().entity;
            else
                this.showMessage(results[1].json().message.lastUserMessage, UserMessages.showMessageTitle, results[1].json().message.userMessages);
            this.bindGrid(results[2]);
            this.isLoading = false;
        }, errData => { this.isLoading = false });
    }

    private gridSearch() {
        this.mode = null;
        this.getGridData({ guildStkRoleId: this.entity.guildStkRoleId });
    }

    public onClickBack() {
        this.globalSettings.currentScreen.routelink = "/residuals/rules/contract";
        this.navigateToParentChildPage(this.globalSettings, this.zone);
    }

    private postSelectGridRow(e) {
        this.setEntity();
        this.getGridSelectedRecord({ guildStkRoleId: this.entity.guildStkRoleId });
    }

    public postSelectedRecord() {
        this.setEntity();
        this.entity.rulesContractPensionGroupsDetailEntity = this.entity.rulesContractPensionGroupsDetailEntity.map((i) => {
            i.pensionGroupDescription = this.getItemData(this.pensionGroupList, i.pensionGroupCode, '');
            return i;
        });
    }

    public onClickAdd() {
        this.postSelectGridRow(null);
        this.onClickAddRecord();
    }

    public onClickUpdate() {
        this.postSelectGridRow(null);
        this.selectedRow = { dataItem: null };
        this.onClickUpdateRecord();
    }

    public onClickDelete() {
        this.onClickAdd();
        this.mode = UserMessages.PageModeDelete;
    }

    public onClickSave() {
        this.getPensionGroupRowString();
        this.onClickSaveRecord(this.entity);
    }

    private getPensionGroupRowString() {
        this.entity.pensionGroupRowString = '';
        this.entity.rulesContractPensionGroupsDetailEntity.forEach((d) => {
            var pensionGroupId = d.pensionGroupId;
            if (!pensionGroupId)
                pensionGroupId = "00000";
            if ((pensionGroupId == "00000" && d.pensionGroupCode) || (pensionGroupId != "00000"))
                this.entity.pensionGroupRowString = this.entity.pensionGroupRowString + pensionGroupId + "~" + (d.marketMatrixId ? d.marketMatrixId : '') + "~" + (d.pensionGroupCode ? d.pensionGroupCode : '') + "|";
        });
    }

    public postInsertUpdateGrid() {
        this.gridSearch();
    }

    public postonDeleteGridRow() {
        this.gridSearch();
    }

    public closeChild() {
        this.mode = null;
        this.close();
    }

    public onChangeAutocomplete(value, source, index) {
        this.entity.rulesContractPensionGroupsDetailEntity[index].pensionGroupCode = value ? value : '';
        this.entity.rulesContractPensionGroupsDetailEntity[index].pensionGroupDescription = this.getItemData(this.pensionGroupList, value, '');
    }

    GridModel = [{ field: 'madeForMarketR2m', title: 'Made For Market - Release To Market', width: 300, filterable: true },
    { field: 'pensionGroup', title: 'Pension Group', width: 120, filterable: true }]
}

class Entity { }