import { Component, ViewContainerRef, NgZone, Router } from '../../angular.component';
import { DialogService } from '../../kendo.component';
import { BaseComponent, ItemData } from '../../common/base.component';
import { ParisDBService, AuthenticationService, AutocompleteService } from '../../../../providers/providers.component';
import { GlobalSettings } from '../../../config/global-settings';
import { ToastsManager, ToastOptions } from 'ng2-toastr/ng2-toastr';
import { forkJoin } from "rxjs/observable/forkJoin";

@Component({
    selector: 'pensioncodesres',
    templateUrl: './pensioncodesres.component.html',
    host: { '(window:resize)': 'onWindowResize($event)' }
})

export class PensionCodesResComponent extends BaseComponent {
    public guildList: Array<ItemData>;
    constructor(public _router: Router, public aservice: AuthenticationService, public _message: DialogService, public toastr: ToastsManager, public vcr: ViewContainerRef, public toastrOptions: ToastOptions, private globalSettings: GlobalSettings, public service: ParisDBService, private zone: NgZone, public autoService: AutocompleteService) {
        super(_router, aservice, _message, toastr, vcr, toastrOptions, service);
        this.isLoading = true;
        this.entity = new Entity();
    }

    ngOnInit() {
        this.setWindowAccessId(this.globalSettings);
        this.SetSpliterHeight(window.innerHeight);
        this.windowCurrentHeight = window.innerHeight;
        this.fillAutoCompleteAndGrid();
    }

    ngDoCheck() {
        this.SetSpliterHeight(window.innerHeight);
        this.config.height = this.setGridViewHeight(50);
    }

    private fillAutoCompleteAndGrid() {
        this.searchModel = [];
        this.searchModel.guildStakeholderRoleId = localStorage.getItem("selectedGuild") ? JSON.parse(localStorage.getItem("selectedGuild")).guildStkRoleId : null;
        forkJoin([this.service.SearchData({ GuildStakeholderRoleId: this.searchModel.guildStakeholderRoleId }, this.controllerName),
        this.autoService.GetListItemData({}, "GetGuildList")]).subscribe(results => {
            this.guildList = results[1].json();
            this.guildList.splice(this.guildList.findIndex(i => i.itemData == "All"), 1);
            this.searchModel.selectedGuild = this.getItemData(this.guildList, this.searchModel.guildStakeholderRoleId, null);
            this.bindGrid(results[0]);
            this.isLoading = false;
        }, errData => { this.isLoading = false });
    }

    public postonSelectGridRow(e) {
        this.getGridSelectedRecord({ GuildStakeholderRoleId: this.searchModel.guildStakeholderRoleId, PensionCode: this.entity.pensionCode });
    }

    public postonDoubleClickGridRow(e) {
        this.getGridSelectedRecord({ GuildStakeholderRoleId: this.searchModel.guildStakeholderRoleId, PensionCode: this.entity.pensionCode });
    }

    public onChangeGuild(value) {
        this.searchModel.guildStakeholderRoleId = value;
        this.searchModel.selectedGuild = this.getItemData(this.guildList, value, null);
        if (value)
            this.getGridData({ GuildStakeholderRoleId: this.searchModel.guildStakeholderRoleId });
    }

    public onClickAdd() {
        this.entity = new Entity();
        this.onClickAddRecord();
    }

    public onClickSave() {
        this.entity.guildStakeholderRoleId = this.searchModel.guildStakeholderRoleId;
        this.onClickSaveRecord(this.entity);
    }

    public postInsertUpdateGrid() {
        this.getGridData({ GuildStakeholderRoleId: this.searchModel.guildStakeholderRoleId });
    }

    public postonDeleteGridRow() {
        this.getGridData({ GuildStakeholderRoleId: this.searchModel.guildStakeholderRoleId });
    }

    public onClickBack() {
        this.globalSettings.currentScreen.routelink = "/residuals/rules/pension";
        this.navigateToParentChildPage(this.globalSettings, this.zone);
    }

    public closeChild() {
        this.close();
        if (this.selectedRow)
            this.onSelectGridRow(this.selectedRow);
    }

    GridModel = [{ field: 'guildName', title: 'Guild', width: 200, filterable: true, },
    { field: 'pensionCode', title: 'Pension Code', width: 100, filterable: true, },
    { field: 'occupationCode', title: 'Occupation Code', width: 130, filterable: true, },
    { field: 'pensionPercent', title: 'Pension Percent', width: 130, filterable: true, format: '{0:n6}', filter: 'numeric' }];
}

class Entity { }