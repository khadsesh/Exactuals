import { Component, ViewContainerRef, Router, NgZone } from '../../angular.component';
import { BaseComponent } from '../../common/base.component';
import { ParisDBService, AuthenticationService } from '../../../../providers/providers.component';
import { GlobalSettings } from '../../../config/global-settings';
import { ToastsManager, ToastOptions } from 'ng2-toastr/ng2-toastr';
import { DialogService, GridDataResult, State, DataStateChangeEvent, process } from "../../kendo.component";
import { UserMessages } from '../../common/constants';
import { forkJoin } from 'rxjs/observable/forkJoin';

@Component({
    selector: 'tablesres',
    templateUrl: './tablesres.component.html',
    host: { '(window:resize)': 'onWindowResize($event)' }
})
export class TablesResComponent extends BaseComponent {
    public selectedMenuValue: any;
    private dynamicGridColumns: any = [];
    private fixedGridColumns: any = [];
    public GridModel: any = [];
    public customGridConfigGuild: any;
    public customGridResultGuild: any[];
    public customGridDataGuild: GridDataResult;
    public customGridConfigMarket: any;
    public customGridResultMarket: any[];
    public customGridDataMarket: GridDataResult;
    public customGridStateGuild: State = { skip: this.state.skip, take: this.state.take };
    public customGridStateMarket: State = { skip: this.state.skip, take: this.state.take };
    public customMySelectionGuild: Object[] = [];
    public customMySelectionMarket: Object[] = [];

    constructor(public _router: Router, public aservice: AuthenticationService, public _message: DialogService, public toastr: ToastsManager, public vcr: ViewContainerRef, public toastrOptions: ToastOptions, private globalSettings: GlobalSettings, public service: ParisDBService, public zone: NgZone) {
        super(_router, aservice, _message, toastr, vcr, toastrOptions, service);
        this.isLoading = true;
        this.selectedMenuValue = { itemData: "Calculation Formulas", itemValue: "/residuals/rules/tables" };
        this.customGridConfigGuild = this.cloneGridConfig();
        this.customGridConfigMarket = this.cloneGridConfig();
        this.customGridConfigGuild.height = this.customGridConfigMarket.height = 300;     
        this.customGridConfigGuild.selectable.mode = this.customGridConfigMarket.selectable.mode = 'multiple';
        this.customGridConfigGuild.selectable.checkboxOnly = this.customGridConfigMarket.selectable.checkboxOnly = true;
        this.entity = new Entity();
    }

    ngOnInit() {
        this.setWindowAccessId(this.globalSettings);
        this.windowCurrentHeight = window.innerHeight;
        this.SetSpliterHeight(window.innerHeight);
        this.gridSearch();
    }

    ngDoCheck() {
        this.SetSpliterHeight(window.innerHeight);
        this.config.height = this.setGridViewHeight(50);
    }

    private gridSearch() {
        this.isLoading = true;
        this.dynamicGridColumns = [];
        this.fixedGridColumns = [];
        this.service.SearchData({}, this.controllerName).subscribe(results => {
            if (results.json().message.status) {
                let gridResult = results.json().entityList ? results.json().entityList[0].formatDynamicData[1] : null;
                gridResult.message = results.json().message;
                gridResult.entityList = results.json().entityList ? results.json().entityList[0].formatDynamicData[1] : null;
                Object.keys(results.json().entityList[0].formatDynamicData[1][0]).forEach(item => this.fixedGridColumns.push(item));
                results.json().entityList[0].formatDynamicData[0].forEach(item => { this.dynamicGridColumns.push(item.guild_nm) });
                this.bindGrid(gridResult);
            }
            else
                this.bindGrid(results);
            this.isLoading = false;
        }, errData => { this.isLoading = false });
    }

    public preLoadGridData() {
        this.GridModel = [];
        this.GridModel.push({ field: this.fixedGridColumns[0], title: "Code", width: 55, filterable: true });
        this.GridModel.push({ field: this.fixedGridColumns[1], title: "Type", width: 40, filterable: true });
        this.GridModel.push({ field: this.fixedGridColumns[2], title: "Description", width: 250, filterable: true });
        this.GridModel.push({ field: this.fixedGridColumns[3], title: "Usage Based", width: 70, filterable: true });
        this.GridModel.push({ field: this.fixedGridColumns[4], title: "Revenue Based", width: 70, filterable: true });
        this.GridModel.push({ field: this.fixedGridColumns[5], title: "Calc Type", width: 70, filterable: true });
        this.GridModel.push({ field: this.fixedGridColumns[6], title: "Agg Markets", width: 70, filterable: true });
        if (this.dynamicGridColumns.length > 0)
            this.dynamicGridColumns.forEach((item, index) => { this.GridModel.push({ field: this.fixedGridColumns[index + 7], title: this.dynamicGridColumns[index], width: 50, filterable: true }) });
        this.GridResult = this.GridResult.map((i, index) => { i.myIndex = index + 1; return i; });
    }

    public postonSelectGridRow(e) {
        this.isLoading = true;
        this.customGridDataGuild = this.customGridDataMarket = null;
        this.customGridResultGuild = this.customMySelectionGuild = this.customGridResultMarket = this.customMySelectionMarket = [];
        this.service.SearchDataForDetail({ formulaCode: e.dataItem.formula_cd, mode: "CalcFormulasDetail" }, this.controllerName).subscribe(results => {
            if (results.json().message.status) {
                this.entity = results.json().entity;
                this.bindCustomGrid(results, 'GuildList');
                this.bindCustomGrid(results, 'MarketList');
            }
            else
                this.showMessage(results.json().message.lastUserMessage, UserMessages.showMessageTitle, results.json().message.userMessages);
            this.isLoading = false;
        }, errData => { this.isLoading = false });
    }

    public postonDoubleClickGridRow(e) {
        this.postonSelectGridRow(e);
    }

    public dataStateChangeCustomGuild(state: DataStateChangeEvent): void {
        this.customGridStateGuild = state;
        this.customGridDataGuild = process(this.customGridResultGuild, this.customGridStateGuild);
    }

    public resetFilterCustomGuild(): void {
        this.customGridStateGuild.filter = undefined;
        this.customGridDataGuild = { data: this.customGridResultGuild, total: this.customGridResultGuild.length };
    }

    public dataStateChangeCustomMarket(state: DataStateChangeEvent): void {
        this.customGridStateMarket = state;
        this.customGridDataMarket = process(this.customGridResultMarket, this.customGridStateMarket);
    }

    public resetFilterCustomMarket(): void {
        this.customGridStateMarket.filter = undefined;
        this.customGridDataMarket = { data: this.customGridResultMarket, total: this.customGridResultMarket.length };
    }

    public closeChild() {
        this.close();
        if (this.selectedRow)
            this.onSelectGridRow(this.selectedRow);
    }

    public onMultiSelectGuild(selectedGuild) {
        this.customMySelectionGuild = selectedGuild;
    }

    public onMultiSelectMarket(selectedMarket) {
        this.customMySelectionMarket = selectedMarket;
    }

    public onClickAdd() {
        this.isLoading = true;
        this.setCustomConfig(true);
        forkJoin([this.service.SearchDataForDetail({ mode: "GuildList" }, this.controllerName),
        this.service.SearchDataForDetail({ mode: "MarketList" }, this.controllerName)]).subscribe(results => {
            this.customGridDataGuild = this.customGridDataMarket = null;
            this.customGridResultGuild = this.customMySelectionGuild = this.customGridResultMarket = this.customMySelectionMarket = [];
            this.bindCustomGrid(results[0], 'GuildList');
            this.bindCustomGrid(results[1], 'MarketList');
            this.isLoading = false;
        }, errData => { this.isLoading = false });
        this.entity = new Entity();
        this.onClickAddRecord();
    }

    private bindCustomGrid(result, mode) {
        if (mode == 'GuildList') {
            if (result.json().message.status) {
                this.customGridResultGuild = result.json().entity.rulesTablesCalcFormulasGuildListEntity;
                this.customGridDataGuild = this.loadDataCustom(this.customGridResultGuild);
                this.customGridResultGuild.forEach((item, index) => { item.myIndex = index; });
                this.customMySelectionGuild = this.customGridResultGuild.filter(o => o.checkGuild == 1);                
            }
            else {
                this.showMessage(result.json().message.lastUserMessage, UserMessages.showMessageTitle, result.json().message.userMessages);
                this.customGridDataGuild = this.loadDataCustom(this.customGridResultGuild)
            }
        }
        if (mode == 'MarketList') {
            if (result.json().message.status) {
                this.customGridResultMarket = result.json().entity.rulesTablesCalcFormulasMarketListEntity;
                this.customGridDataMarket = this.loadDataCustom(this.customGridResultMarket);
                this.customGridResultMarket.forEach((item, index) => { item.myIndex = index; });
                this.customMySelectionMarket = this.customGridResultMarket.filter(o => o.checkMatrix == 1);
            }
            else {
                this.showMessage(result.json().message.lastUserMessage, UserMessages.showMessageTitle, result.json().message.userMessages);
                this.customGridDataMarket = this.loadDataCustom(this.customGridResultMarket)
            }
        }
    }

    public onClickSave() {
        this.entity.guildString = this.mergeMySelections(this.customMySelectionGuild, "stakeholderRoleId");
        this.entity.matrixString = this.mergeMySelections(this.customMySelectionMarket, "marketMatrixId");
        this.onClickSaveRecord(this.entity);
    }

    private mergeMySelections(mySelection, columnName) {
        let str = null;
        if (mySelection.length > 0) {
            str = '';
            mySelection.forEach((d) => { str = str + d[columnName] + '|' });
            str = str.slice(0, str.length - 1);
        }
        return str;
    }

    public postInsertUpdateGrid() {
        this.gridSearch();
    }

    public postonDeleteGridRow() {
        this.gridSearch();
    }

    public onClickMarketMatrix() {
        if (this.selectedRow) {
            localStorage.setItem("RulesTablesCalcFormulasMarketMatrix", JSON.stringify({ formulaCode: this.entity.formulaCode, formulaDescription: this.entity.formulaDescription }));
            this.globalSettings.currentScreen.routelink = "/residuals/rules/tables-calcformulas-market-matrix";
            this.navigateToParentChildPage(this.globalSettings, this.zone);
        }
        else
            this.showMessage('Please select a Formula Code');
    }

    public setCustomConfig(selectable) {
        this.customGridConfigGuild.selectable.enabled = this.customGridConfigMarket.selectable.enabled = selectable;
    }

    public postclickUpdateRecord() {
        this.setCustomConfig(true);
    }

    CustomGridModelGuild = [{ field: 'corporateName', title: 'Guild', width: 300, filterable: true, }]

    CustomGridModelMarket = [{ field: 'matrix', title: 'Matrix', width: 300, filterable: true, }]
}

class Entity {
    formulaTypeCode: string = 'R';
    calcType: string = 'S';
    aggregateMarketIndicator: boolean = false;
    usageBasedIndicator: boolean = false;
    revenueBasedIndicator: boolean = false;
}