import { Component, ViewContainerRef, Router, NgZone, ViewChild, ElementRef } from '../../angular.component';
import { BaseComponent } from '../../common/base.component';
import { ParisDBService, AuthenticationService } from '../../../../providers/providers.component';
import { GlobalSettings } from '../../../config/global-settings';
import { ToastsManager, ToastOptions } from 'ng2-toastr/ng2-toastr';
import { DialogService } from "../../kendo.component";
import { UserMessages } from "../../common/constants";

@Component({
    selector: 'templates-territory-percentage-list',
    templateUrl: './templatesterritorypercentagelist.component.html',
    host: { '(window:resize)': 'onWindowResize($event)' }
})
export class TemplatesTerritoryPercentageListComponent extends BaseComponent {
    @ViewChild("cameoHeader") cameoHeader: ElementRef;
    private myIndex: any;
    constructor(public _router: Router, public aservice: AuthenticationService, public _message: DialogService, public toastr: ToastsManager, public vcr: ViewContainerRef, public toastrOptions: ToastOptions, private globalSettings: GlobalSettings, public service: ParisDBService, public zone: NgZone) {
        super(_router, aservice, _message, toastr, vcr, toastrOptions, service);
        this.isLoading = true;
        this.entity = new Entity();
        this.searchModel = {};
    }

    ngOnInit() {
        this.setWindowAccessId(this.globalSettings);
        this.SetSpliterHeight(window.innerHeight);
        this.setEntity();
        this.getGridData(this.entity);
    }

    ngDoCheck() {
        this.zone.runOutsideAngular(() => {
            this.SetSpliterHeight(window.innerHeight);
            this.config.height = this.setGridViewHeight(50);
            this.adjstVAEPanelHeighIntHorzMode(window.innerHeight - (105 + (this.cameoHeader != undefined ? this.cameoHeader.nativeElement.offsetHeight : null)));
        });
    }

    private setEntity() {
        this.searchModel = localStorage.getItem("selectedTerritory") ? JSON.parse(localStorage.getItem("selectedTerritory")) : null;
        this.entity.territoryPercentTemplateId = this.searchModel.territoryPercentageTemplateId;
    }

    private postSelectGridRow(e) {
        this.isLoading = true;
        this.setEntity();
        this.service.SearchDataForDetail({ territoryPercentTemplateId: this.entity.territoryPercentTemplateId, currentPage: this.entity.currentPage }, this.controllerName).subscribe(result => {
            if (result.json().message.status) {
                this.entity = result.json().entity;
                if (this.myIndex)
                    this.setScrollPosition("myRowIndex" + this.myIndex);
            }
            else
                this.showMessage(result.json().message.lastUserMessage, UserMessages.showMessageTitle, result.json().message.userMessages);
            this.isLoading = false;
        }, function (error) { this.isLoading = false; });
    }

    public closeChild() {
        this.mode = this.myIndex = null;
        this.close();
    }

    public onClickBack() {
        this.globalSettings.currentScreen.routelink = "/residuals/rules/templates-territory-percentage-templates";
        this.navigateToParentChildPage(this.globalSettings, this.zone);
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

    private getTerritoryString() {
        this.entity.territoryString = "";
        for (var i = 0; i < this.entity.rulesTemplatesTerritoryPercentageDetailEntity.length; i++) {
            if (!this.numberRangeValidationWithFocus(this.entity.rulesTemplatesTerritoryPercentageDetailEntity[i].percentage, 0, 100, 'Percent should range only between 0 and 100', "percentage" + i))
                return false;
            else
                this.entity.territoryString += ((this.entity.rulesTemplatesTerritoryPercentageDetailEntity[i].territoryPercentId) ? this.entity.rulesTemplatesTerritoryPercentageDetailEntity[i].territoryPercentId : "") + "~" + this.entity.rulesTemplatesTerritoryPercentageDetailEntity[i].territoryCode + "~" + ((this.entity.rulesTemplatesTerritoryPercentageDetailEntity[i].percentage) ? this.entity.rulesTemplatesTerritoryPercentageDetailEntity[i].percentage / 100 : 0) + "|";
        }
        return true;
    }

    public postInsertUpdateGrid() {
        this.entity.territoryString = "";
        this.onReturn();
        this.selectedRow = this.myIndex = null;
        this.getGridData(this.entity);
    }

    public onClickSave() {
        this.setEntity();
        if (this.getTerritoryString()) {
            this.entity.flag = this.mode == "Add" ? this.ActionFlags.Add : this.ActionFlags.Update;
            this.onClickSaveRecord({ territoryPercentTemplateId: this.entity.territoryPercentTemplateId, territoryString: this.entity.territoryString, flag: this.entity.flag });
        }
    }

    public onSelectGridRow(e) {
        this.myIndex = e.dataItem.myIndex;
    }

    public postSetButtonPanelAccess() {
        if (this.actualButtonPanelMatrix) 
            this.buttonPanelAccess.AllowEdit = this.actualButtonPanelMatrix.AllowEdit;
    }

    GridModel = [{ field: 'territoryName', title: 'Territory', width: 570, filterable: true },
    { field: 'percentage', title: 'Percentage', width: 340, filterable: true }]
}

class Entity {
    rulesTemplatesTerritoryPercentageDetailEntity: any = [];
}