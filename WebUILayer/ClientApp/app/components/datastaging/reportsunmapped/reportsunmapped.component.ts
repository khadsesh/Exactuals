import { Component, NgZone, Renderer, ViewContainerRef, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { BaseComponent, ItemData, ItemDataWithSort } from '../../common/base.component';
import { ParisDBService, AuthenticationService, AutocompleteService } from '../../../../providers/providers.component';
import { DialogService } from '@progress/kendo-angular-dialog';
import { ToastsManager, ToastOptions } from 'ng2-toastr/ng2-toastr';
import { GlobalSettings } from '../../../config/global-settings';
import { ApiActionName, UserMessages, RevenueExpenseTableIndicator, RevenueExpenseConstants, ToasterType, AppsettingsModel } from '../../common/constants';
import { MinusSignToParens } from '../../common/custompipe';

@Component({
    selector: 'reportsunmapped',
    templateUrl: './reportsunmapped.component.html',
    host: { '(window:resize)': 'onWindowResize($event)' }
})

export class ReportsUnmappedComponent extends BaseComponent {
    private glSourceCodeTypeData: Array<ItemData>;
    private sourceCodeTypeData: Array<ItemData>;
    private sortTypeData: Array<ItemData>;
    private reportData: any;
    public dynamicHeight;
    private appsettingsData = new AppsettingsModel();

    constructor(public _router: Router, public aservice: AuthenticationService, public _message: DialogService, private zone: NgZone, public toastr: ToastsManager, public vcr: ViewContainerRef, public toastrOptions: ToastOptions, private globalSettings: GlobalSettings, public service: ParisDBService, private renderer: Renderer, private autoservice: AutocompleteService) {
        super(_router, aservice, _message, toastr, vcr, toastrOptions, service);
        this.searchModel = new SearchContext();
        this.entity = new Entity();
        this.isLoading = true;
        this.fillAutoComplete();
    }

    ngOnInit() {
        this.SetSpliterHeight(window.innerHeight);
        this.windowCurrentHeight = window.innerHeight;
    }

    ngDoCheck() {
        this.SetSpliterHeight(window.innerHeight);
        this.dynamicHeight = this.setGridViewHeight(80);
    }

    private onRdClickRevExp() {
        this.searchModel.SourceIndicator = RevenueExpenseTableIndicator.Revenue;
        this.getSourceCodeTypeList();
    }

    private onRdClickProdCost() {
        this.searchModel.SourceIndicator = RevenueExpenseTableIndicator.ProdCast;
        this.getSourceCodeTypeList();
    }

    private onRdClickHomeVideo() {
        this.searchModel.SourceIndicator = RevenueExpenseTableIndicator.HomeVideo;
        this.getSourceCodeTypeList();
    }

    private fillAutoComplete() {
        this.getGlSourceCodeTypeList();
        this.getSortTypeList();
        this.getSourceCodeTypeList();
        this.service.GetDatafromJSONFile("ClientConfiguration").subscribe(result => {
            this.appsettingsData = result.json();
        }, errData => { });
    }

    private getGlSourceCodeTypeList() {
        this.autoservice.GetListItemData({ sort: 1 }, ApiActionName.GetMarketGlCodeList).subscribe(result => {
            this.glSourceCodeTypeData = result.json();
            this.searchModel.SourceCode = this.getFirstItemDataFromContainer(result.json())
            this.entity.SourceCode = this.getFirstItemValueFromContainer(result.json());
            this.isLoading = false;
        }, errData => { this.isLoading = false; });
    }

    private getSortTypeList() {
        this.isLoading = true;
        this.autoservice.GetListItemData(null, ApiActionName.GetSortTypeList).subscribe(result => {
            this.sortTypeData = result.json();
            this.searchModel.SortType = this.getFirstItemDataFromContainer(result.json())
            this.entity.SortType = this.getFirstItemValueFromContainer(result.json());
            this.isLoading = false;
        }, errData => { this.isLoading = false; });
    }

    private getSourceCodeTypeList() {
        this.searchModel.SourceCode = "";
        this.isLoading = true;
        this.autoservice.GetListItemData({ ItemValue: RevenueExpenseConstants.LimitIndicator, ItemData: this.searchModel.SourceIndicator, SortOrder: 1 }, ApiActionName.GetRevenueExpenseSourceCodeTypeList).subscribe(result => {
            this.sourceCodeTypeData = result.json();
            this.searchModel.GlSourceCode = this.getFirstItemDataFromContainer(result.json())
            this.entity.GlSourceCode = this.getFirstItemValueFromContainer(result.json());
            this.isLoading = false;
        }, errData => { this.isLoading = false; });
    }

    private onSourceCodeTypeChange(value) {
        this.entity.SourceCode = value;
        this.searchModel.SourceCode = this.getItemDataFromContainer(this.sourceCodeTypeData, value)
    }

    private onGlSourceCodeTypeChange(value) {
        this.entity.GlSourceCode = value;
        this.searchModel.GlSourceCode = this.getItemDataFromContainer(this.glSourceCodeTypeData, value)
    }

    private onSortTypeChange(value) {
        this.entity.SortType = value;
        this.searchModel.SortType = this.getItemDataFromContainer(this.sortTypeData, value)
    }

    private onPeriodEndDateChange(value) {
        this.searchModel.PeriodEndDate = value;
        this.searchModel.FormattedPeriodEndDate = this.ConvertToStringDateFormat(value);
    }

    private onPeriodEndDateClear() {
        this.searchModel.PeriodEndDate = this.searchModel.FormattedPeriodEndDate = undefined;
    }

    private onClickProduceReport() {
        if (this.searchModel.FormattedPeriodEndDate) {
            this.isLoading = true;
            let minusPipe = new MinusSignToParens();
            this.service.SearchData({
                SourceIndicator: this.searchModel.SourceIndicator, SourceCode: this.entity.SourceCode, GlSourceCode: this.entity.GlSourceCode, SortType: this.entity.SortType,
                SummaryNotDetail: this.searchModel.SortType, FormattedPeriodEndDate: this.searchModel.FormattedPeriodEndDate, ItemMappingIndicator: this.searchModel.ItemMappingIndicator
            }, this.controllerName).subscribe(result => {
                if (result.json().message.status) {
                    this.reportData = result.json().entityList;
                    this.reportData.forEach(e => {
                        e.dollarAmount = minusPipe.transform(e.dollarAmount)
                        e.unitAmount = minusPipe.transform(e.unitAmount)
                    });
                }
                if (this.reportData && this.reportData[0].productId == "PRODUCT ID") {
                    this.reportData = [];
                    this.reportData = [{ exclude: "Total 0.00" }];
                }
                else
                    this.showMessage(result.json().message.lastUserMessage, UserMessages.showMessageTitle, result.json().message.userMessages);
                this.isLoading = false;
            }, errData => { this.isLoading = false });
        }
        else
            this.showMessage(UserMessages.ReportsUnmappedPrompt);
    }

    private onClickEmailReport() {
        if (this.searchModel.FormattedPeriodEndDate) {
            this.isLoading = true;
            this.service.PostData({
                DatabaseName: this.appsettingsData.database.databaseName,
                SourceIndicator: this.searchModel.SourceIndicator, SourceCode: this.entity.SourceCode, GlSourceCode: this.entity.GlSourceCode, SortType: this.entity.SortType,
                SummaryNotDetail: this.searchModel.SortType, FormattedPeriodEndDate: this.searchModel.FormattedPeriodEndDate, ItemMappingIndicator: this.searchModel.ItemMappingIndicator
            }, this.controllerName, "ReportsUnmappedEmail").subscribe(result => {
                if (result.json().status)
                    this.showToastrMessage('Your request has been submitted and will be e-mailed to the specified recipient', '', ToasterType.Info);
                else
                    this.showMessage(result.json().lastUserMessage, UserMessages.showMessageTitle, result.json().userMessages);
                this.isLoading = false;
            }, errData => { this.isLoading = false });
        }
        else
            this.showMessage(UserMessages.ReportsUnmappedPrompt);
    }

    private onClickReset() {
        this.onClickResetSearch(this.globalSettings, this.renderer)
        this.searchModel.SourceIndicator = RevenueExpenseTableIndicator.Revenue
        this.searchModel.ItemMappingIndicator = true;
        this.getSourceCodeTypeList();
        this.onDefaultSelection();
        this.onPeriodEndDateClear();
        this.reportData = null;
    }

    private onDefaultSelection() {
        this.searchModel.SourceCode = this.getFirstItemDataFromContainer(this.sourceCodeTypeData)
        this.entity.SourceCode = this.getFirstItemValueFromContainer(this.sourceCodeTypeData);
        this.searchModel.GlSourceCode = this.getFirstItemDataFromContainer(this.glSourceCodeTypeData)
        this.entity.GlSourceCode = this.getFirstItemValueFromContainer(this.glSourceCodeTypeData);
        this.searchModel.SortType = this.getFirstItemDataFromContainer(this.sortTypeData)
        this.entity.SortType = this.getFirstItemValueFromContainer(this.sortTypeData);
    }

    GridModel = [{
        field: "productId",
        title: "PRODUCT ID",
        width: 7
    }, {
        field: "productTitle",
        title: "PRODUCT TITLE",
        width: 10
    }, {
        field: "sgenno",
        title: "SGENNO",
        width: 5
    }, {
        field: "sysnumid",
        title: "SYSNUMID",
        width: 5
    }, {
        field: "sysProd",
        title: "SYSPROD",
        width: 5
    }, {
        field: "terrCode",
        title: "TERR CD",
        width: 5
    }, {
        field: "glSourceCode",
        title: "GL SOURCE CD",
        width: 5
    }, {
        field: "glCode",
        title: "GL CD",
        width: 5
    }, {
        field: "glDescription",
        title: "GL DESC",
        width: 5
    }, {
        field: "dollarAmount",
        title: "DOLLAR AMT",
        width: 5
    }, {
        field: "unitAmount",
        title: "UNIT AMT",
        width: 5
    }, {
        field: "exclude",
        title: "EXCLUDE",
        width: 5
    }
    ]
}

class SearchContext {
    PeriodEndDate: Date;
    FormattedPeriodEndDate: string;
    ItemMappingIndicator: boolean = true;
    SourceIndicator: string = RevenueExpenseTableIndicator.Revenue;
    SortType: string;
    GlSourceCode: string;
    SourceCode: string;
}

class Entity {
    SourceCode: string;
    GlSourceCode: string;
    SortType: string;
}