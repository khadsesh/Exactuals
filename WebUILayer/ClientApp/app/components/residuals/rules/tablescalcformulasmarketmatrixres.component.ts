import { Component, ViewContainerRef, Router, NgZone } from '../../angular.component';
import { BaseComponent } from '../../common/base.component';
import { ParisDBService, AuthenticationService } from '../../../../providers/providers.component';
import { GlobalSettings } from '../../../config/global-settings';
import { ToastsManager, ToastOptions } from 'ng2-toastr/ng2-toastr';
import { DialogService } from "../../kendo.component";

@Component({
    selector: 'tables-calcformulas-market-matrixres',
    templateUrl: './tablescalcformulasmarketmatrixres.component.html',
    host: { '(window:resize)': 'onWindowResize($event)' }
})

export class TablesCalcFormulasMarketMatrix extends BaseComponent {
    public selectedMenuValue: any;

    constructor(public _router: Router, public aservice: AuthenticationService, public _message: DialogService, public toastr: ToastsManager, public vcr: ViewContainerRef, public toastrOptions: ToastOptions, private globalSettings: GlobalSettings, public service: ParisDBService, public zone: NgZone) {
        super(_router, aservice, _message, toastr, vcr, toastrOptions, service);
        this.isLoading = true;
        this.selectedMenuValue = { itemData: "Calculation Formulas", itemValue: "/residuals/rules/tables" };
        this.searchModel = [];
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
        this.searchModel = localStorage.getItem("RulesTablesCalcFormulasMarketMatrix") ? JSON.parse(localStorage.getItem("RulesTablesCalcFormulasMarketMatrix")) : null;
        localStorage.removeItem("RulesTablesCalcFormulasMarketMatrix");
        if (this.searchModel)
            this.getGridData({ formulaCode: this.searchModel.formulaCode });
    }

    public onClickBack() {
        this.globalSettings.currentScreen.routelink = "/residuals/rules/tables";
        this.navigateToParentChildPage(this.globalSettings, this.zone);
    }

    GridModel = [{ field: 'matrix', title: 'Matrix', width: 300, filterable: true }]
}