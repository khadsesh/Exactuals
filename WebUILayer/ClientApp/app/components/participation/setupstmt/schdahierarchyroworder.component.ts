import { Component, ViewContainerRef, DoCheck, NgZone } from '@angular/core';
import { Router } from '@angular/router';
import { BaseComponent, ItemData } from '../../common/base.component';
import { ParisDBService, AuthenticationService, AutocompleteService } from '../../../../providers/providers.component';
import { DialogService } from '@progress/kendo-angular-dialog';
import { ToastsManager, ToastOptions } from 'ng2-toastr/ng2-toastr';
import { GlobalSettings } from '../../../config/global-settings';
import { ApiActionName, UserMessages, ToasterType } from '../../common/constants';

@Component({
    selector: 'schdahierarchyroworder',
    templateUrl: './schdahierarchyroworder.component.html',
    host: { '(window:resize)': 'onWindowResize($event)' }
})

export class SetupStmtSchdAHierarchyRowOrderComponent extends BaseComponent {
    private autoDataSource: AutoDataSource;
    private disableResequence: boolean = false;
    private statementId: number;
    private resequenceList: any[] = new Array();

    constructor(public _router: Router, public aservice: AuthenticationService, public _message: DialogService, public toastr: ToastsManager, public vcr: ViewContainerRef, public toastrOptions: ToastOptions, private globalSettings: GlobalSettings, public service: ParisDBService, private autoservice: AutocompleteService, public zone: NgZone) {
        super(_router, aservice, _message, toastr, vcr, toastrOptions, service);
        this.isLoading = true;
        this.entity = new Entity();
        this.autoDataSource = new AutoDataSource();
        this.selectedMenuValue = '/participation/setup-stmt-schdahierarchy';
        this.statementSetupMenuData.splice(6, 1);
    }

    ngOnInit() {
        this.setWindowAccessId(this.globalSettings);
        this.SetSpliterHeight(window.innerHeight);
        this.getStatementId();
        this.fillAutoCompletes();
        this.getGridData({ statementId: this.entity.statementId });
    }

    ngDoCheck() {
        this.SetSpliterHeight(window.innerHeight - this.naturalSrce);
        this.windowCurrentHeight = window.innerHeight;
        this.config.height = this.setGridViewHeight(50);
    }

    private getNaturalSourceHeight(e) {
        this.naturalSrce = e;
    }

    private getStatementId() {
        if (this.statementId) {
            this.entity.statementId = this.statementId;
        }
        else if (localStorage.getItem("selectedSetupStmtNode")) {
            this.entity.statementId = this.statementId = JSON.parse(localStorage.getItem("selectedSetupStmtNode")).rootId;
        }
        else {
            this.showMessage("Please select a Statement");
            this.globalSettings.currentScreen.routelink = "/participation/setup-stmt";
            this.navigateToParentChildPage(this.globalSettings, this.zone);
        }
    }

    public postLoadGridData() {
        this.GridResult.length ? this.disableResequence = false : this.disableResequence = true;
    }

    private fillAutoCompletes() {
        this.getMarketGroupList();
        this.getTerrRegionList();
    }
    private getMarketGroupList() {
        this.isLoading = true;
        this.autoservice.GetListItemData({ ItemValue: 2 }, ApiActionName.GetMarketGroupList).subscribe(result => {
            this.autoDataSource.marketgroupTypeData = result.json();
        }, errData => { this.isLoading = false; });
        this.isLoading = false;
    }

    private getTerrRegionList() {
        this.isLoading = true;
        this.autoservice.GetListItemData({ ItemValue: this.entity.statementId, ItemData: 'LISTALL' }, "GetTerrRegionList").subscribe(result => {
            this.autoDataSource.regionTypeData = result.json();
        }, errData => { this.isLoading = false; });
        this.isLoading = false;
    }

    public postonSelectGridRow(e) {
        this.handleGridRowSelect(e);
    }

    public postonDoubleClickGridRow(e) {
        this.handleGridRowSelect(e);
    }

    private handleGridRowSelect(e) {
        this.getGridSelectedRecord({ rowId: e.dataItem.rowId });
    }

    public postSelectedRecord() {
        this.onMarketGroupChange(this.entity.level1R2MGroupCode);
        this.onLevel2MarketChange(this.entity.level2R2MGroupCode);
        this.onLevel3MarketChange(this.entity.level3R2MGroupCode);
        this.onLevel2RegionChange(this.entity.level1TerrCode);
        this.onLevel3RegionChange(this.entity.level2TerrCode);
        this.getStatementId();
    }

    private onClickAdd() {
        this.entity = new Entity();
        this.onClickAddRecord();
    }

    private onClickSave() {
        if (this.validateFields()) {
            this.getStatementId();
            this.onClickSaveRecord(this.entity);
        }
    }

    public postInsertUpdateGrid() {
        this.getStatementId();
        this.getGridData({ statementId: this.entity.statementId });
    }

    private onClickResequence() {
        this.resequenceList = [];
        for (var i = 1; i <= this.gridData.data.length; i++) {
            this.resequenceList.push({ "key": this.gridData.data[i - 1].rowSeqNumber, "value": i });
        }
        if (this.gridData.total > 1) {
            this.disableResequence = true;
            this.getStatementId();
            this.entity.resequenceEntity.stringSequence = "";
            for (var i = 1; i <= this.gridData.data.length; i++) {
                if (i == this.gridData.data.length)
                    this.entity.resequenceEntity.stringSequence = this.entity.resequenceEntity.stringSequence + i + '=' + this.resequenceList.find(d => d.key == i).value;
                else
                    this.entity.resequenceEntity.stringSequence = this.entity.resequenceEntity.stringSequence + i + '=' + this.resequenceList.find(d => d.key == i).value + '|';
            }
            this.resequence();
        }
    }

    private resequence() {
        this.isLoading = true;
        this.entity.flag = this.ActionFlags.Add;
        this.service.PostData(this.entity, "SetupStmtSchdAHierarchyColumnOrder", "InsertUpdateDetails").subscribe(result => {
            this.disableResequence = true;
            this.message = result.json();
            if (this.message.status) {
                this.showToastrMessage('Resequencing Successful', '', ToasterType.Success);
                this.getGridData({ statementId: this.entity.statementId });
            }
            else
                this.showMessage(this.message.lastUserMessage, UserMessages.showMessageTitle, this.message.userMessages);
            this.isLoading = false;
        }, errData => { this.disableResequence = true; this.isLoading = false });
    }

    private onMarketGroupChange(value) {
        this.entity.level1R2MGroupCode = value ? value : null;
        this.entity.selectedMarketGroup = this.getItemData(this.autoDataSource.marketgroupTypeData, value, null);
    }

    private onLevel2MarketChange(value) {
        this.entity.level2R2MGroupCode = value ? value : null;
        this.entity.selectedLevel2Market = this.getItemData(this.autoDataSource.marketgroupTypeData, value, null);
    }

    private onLevel3MarketChange(value) {
        this.entity.level3R2MGroupCode = value ? value : null;
        this.entity.selectedLevel3Market = this.getItemData(this.autoDataSource.marketgroupTypeData, value, null);
    }

    private onLevel2RegionChange(value) {
        this.entity.level1TerrCode = value ? value : null;
        this.entity.selectedLevel2Region = this.getItemData(this.autoDataSource.regionTypeData, value, null);
    }

    private onLevel3RegionChange(value) {
        this.entity.level2TerrCode = value ? value : null;
        this.entity.selectedLevel3Region = this.getItemData(this.autoDataSource.regionTypeData, value, null);
    }

    private validateFields() {
        if (this.entity.selectedLevel2Market && this.entity.selectedLevel2Region) {
            this.showMessage('Can select either Level2 Region or Level2 Market').subscribe(result => {
                this.setFocusAfterValidation("level2Region");
            });
            return false;
        }

        if (this.entity.selectedLevel3Market && this.entity.selectedLevel3Region) {
            this.showMessage('Can select either Level3 Region or Level3 Market').subscribe(result => {
                this.setFocusAfterValidation("level3Region");
            });
            return false;
        }

        if ((this.entity.selectedLevel3Market || this.entity.selectedLevel3Region) && (!this.entity.selectedLevel2Market && !this.entity.selectedLevel2Region)) {
            this.showMessage('Please select Level2 Region/Market').subscribe(result => {
                this.setFocusAfterValidation("level2Region");
            });
            return false;
        }
        return true;
    }

    private closeChild() {
        this.close();
        if (this.selectedRow)
            this.onSelectGridRow(this.selectedRow);
    }

    private onClickBack() {
        this.globalSettings.currentScreen.routelink = "/participation/setup-stmt-schdahierarchy";
        this.navigateToParentChildPage(this.globalSettings, this.zone);
    }

    public postonDeleteGridRow() {
        this.getGridData({ statementId: this.entity.statementId });
    }

    GridModel = [{ field: 'level1R2MGroupDesc', title: 'Market Group', width: 120, filterable: true, },
    { field: 'level2TerrName', title: 'Level2 Region', width: 120, filterable: true },
    { field: 'level2R2MGroupDesc', title: 'Level2 Market', width: 120, filterable: true },
    { field: 'level3TerrName', title: 'Level3 Region', width: 120, filterable: true, },
    { field: 'level3R2MGroupDesc', title: 'Level3 Market', width: 120, filterable: true },
    { field: 'defaultLevel', title: 'Detail Level', width: 120, filterable: true }]
}

class Entity {
    level1R2MGroupCode: string;
    level2R2MGroupCode: string;
    level3R2MGroupCode: string;
    level1TerrCode: string;
    level2TerrCode: string;
    terrDetailIndicator: boolean;
    selectedMarketGroup: string;
    selectedLevel2Market: string;
    selectedLevel3Market: string;
    selectedLevel2Region: string;
    selectedLevel3Region: string;
    statementId: number;
    rowId: number;
    resequenceEntity: ResequenceEntity = new ResequenceEntity();
}

class AutoDataSource {
    regionTypeData: Array<ItemData>;
    marketgroupTypeData: Array<ItemData>;
}

class ResequenceEntity {
    indicator: string = "R";
    stringSequence: string;
}