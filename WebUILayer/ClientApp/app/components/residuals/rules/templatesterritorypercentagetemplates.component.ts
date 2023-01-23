import { Component, ViewContainerRef, Router, NgZone } from '../../angular.component';
import { BaseComponent, ItemData } from '../../common/base.component';
import { ParisDBService, AuthenticationService, AutocompleteService } from '../../../../providers/providers.component';
import { GlobalSettings } from '../../../config/global-settings';
import { ToastsManager, ToastOptions } from 'ng2-toastr/ng2-toastr';
import { DialogService } from "../../kendo.component";
import { ApiActionName } from "../../common/constants";

@Component({
    selector: 'templates-territory-percentage-templates',
    templateUrl: './templatesterritorypercentagetemplates.component.html',
    host: { '(window:resize)': 'onWindowResize($event)' }
})
export class TemplatesTerritoryPercentageTemplatesComponent extends BaseComponent {
    public territoryList: Array<ItemData>;
    public selectedMenuValue: any;

    constructor(public _router: Router, public aservice: AuthenticationService, public _message: DialogService, public toastr: ToastsManager, public vcr: ViewContainerRef, public toastrOptions: ToastOptions, private globalSettings: GlobalSettings, public service: ParisDBService, private autoservice: AutocompleteService, public zone: NgZone) {
        super(_router, aservice, _message, toastr, vcr, toastrOptions, service);
        this.entity = new Entity();
        this.isLoading = true;
        this.selectedMenuValue = { itemData: "Territory Percentage Templates", itemValue: "/residuals/rules/templates-territory-percentage-templates" };
        this.searchModel = {};
    }

    ngOnInit() {
        this.setWindowAccessId(this.globalSettings);
        this.windowCurrentHeight = window.innerHeight;
        this.service.GetData({ winTagId: "NPRS2780" }, "SharedServices", "CheckScreenAccess").subscribe(result => {
            this.searchModel.checkAccess = result.json().message.status ? result.json().message.outParam[0].paramValue : 'N';
        }, error => { this.isLoading = false; });
        this.getGridData({});
    }

    ngDoCheck() {
        this.SetSpliterHeight(window.innerHeight);
        this.windowCurrentHeight = window.innerHeight;
        this.config.height = this.setGridViewHeight(50);
    }

    public postonSelectGridRow(e) {
        this.getGridSelectedRecord({ TerritoryPercentageTemplateId: e.dataItem.territoryPercentageTemplateId });
    }

    public postonDoubleClickGridRow(e) {
        this.getGridSelectedRecord({ TerritoryPercentageTemplateId: e.dataItem.territoryPercentageTemplateId });
    }

    public onClickAdd() {
        this.entity = new Entity();
        this.onClickAddRecord();
    }

    public onClickSave() {
        this.onClickSaveRecord(this.entity);
    }

    public postInsertUpdateGrid() {
        this.entity.copyFlag = false;
        this.getGridData({});
    }

    public closeChild() {
        this.close();
        this.entity.copyFlag = false;
        if (this.selectedRow)
            this.onSelectGridRow(this.selectedRow);
    }

    public onClickDelete() {
        this.onClickDeleteRecord();
    }

    public postonDeleteGridRow() {
        this.getGridData({});
    }

    public onClickCopy() {
        this.isLoading = true;
        if (this.selectedRow) {
            this.searchModel.territoryPercentageTemplateId = this.entity.territoryPercentageTemplateId;
            this.onReturn();
        }
        else this.searchModel.territoryPercentageTemplateId = null;
        this.entity = new Entity();
        this.autoservice.GetListItemData({}, ApiActionName.GetAnimationTerritoryList).subscribe(result => {
            this.territoryList = result.json();
            if (this.searchModel.territoryPercentageTemplateId != null)
                this.onChangeAutoComplete(this.searchModel.territoryPercentageTemplateId);
            this.entity.copyFlag = true;
            this.isLoading = false;
        }, errData => { this.isLoading = false });
    }

    public onChangeAutoComplete(value) {
        this.entity.territoryPercentageTemplateId = value;
        this.entity.selectedTerritory = this.getItemData(this.territoryList, value, null);
    }

    public onClickTerritory() {
        if (!this.selectedRow)
            this.showMessage("Please select a Territory Template");
        else {
            localStorage.setItem("selectedTerritory", JSON.stringify({ "territoryPercentageTemplateId": this.selectedRow.dataItem.territoryPercentageTemplateId, "territoryPercentageTemplateDesc": this.selectedRow.dataItem.territoryPercentageTemplateDesc }));
            this.globalSettings.currentScreen.routelink = "/residuals/rules/templates-territory-percentage-list";
            this.navigateToParentChildPage(this.globalSettings, this.zone);
        }
    }

    GridModel = [{ field: 'territoryPercentageTemplateDesc', title: 'Animation Territory Distribution Percentage Templates', width: 900, filterable: true }]
}

class Entity {
    copyFlag: Boolean = false;
}