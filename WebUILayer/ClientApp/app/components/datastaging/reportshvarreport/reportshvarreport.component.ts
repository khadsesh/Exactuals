import { Component, NgZone, Renderer, ViewContainerRef } from '@angular/core';
import { Router } from '@angular/router';
import { BaseComponent } from '../../common/base.component';
import { ParisDBService, AuthenticationService, GlobalProdSearch } from '../../../../providers/providers.component';
import { DialogService } from '@progress/kendo-angular-dialog';
import { ToastsManager, ToastOptions } from 'ng2-toastr/ng2-toastr';
import { GlobalSettings } from '../../../config/global-settings';
import { ApiActionName, UserMessages, ReportMode, AppsettingsModel } from '../../common/constants';
import { ProductSearchFlyoffComponent } from "../../flyoffsearch/productsearchflyoff.component";


@Component({
    selector: 'reportshvarreport',
    templateUrl: './reportshvarreport.component.html',
    host: { '(window:resize)': 'onWindowResize($event)' }
})

export class ReportsHvarReportComponent extends BaseComponent {
    private radioselection: any;
    private isOpenedSearch: boolean;
    private appsettingsData = new AppsettingsModel();

    constructor(public _router: Router, public aservice: AuthenticationService, public _message: DialogService, private zone: NgZone, public toastr: ToastsManager, public vcr: ViewContainerRef, public toastrOptions: ToastOptions, private globalSettings: GlobalSettings, public service: ParisDBService, private renderer: Renderer, private globalProdSearch: GlobalProdSearch) {
        super(_router, aservice, _message, toastr, vcr, toastrOptions, service);
        this.searchModel = new SearchContext();
        this.radioselection = ReportMode;
        this.globalProdSearch.singleClickRowSelected.subscribe(row => {     
            this.onSelProductSearchRow({ dataItem: row });
            this.flyoffOk();
        });
        this.globalProdSearch.doubleClickRowSelected.subscribe(row => {
            this.ondblClickProductSearchRow(row);
        });
    }

    ngOnInit() {
        this.service.GetDatafromJSONFile("ClientConfiguration").subscribe(result => {
            this.appsettingsData = result.json();
        }, errData => { });
    }

    private onRdClickSummary() {
        this.searchModel.SourceIndicator = ReportMode.Summary;
    }

    private onRdClickDetail() {
        this.searchModel.SourceIndicator = ReportMode.Detail;
    }

    private onPeriodEndDateChange(value) {
        this.searchModel.PeriodEndDate = value;
    }

    private onPeriodEndDateClear() {
        this.searchModel.PeriodEndDate = this.searchModel.FormattedPeriodEndDate = undefined;
    }

    private onProduceReportClick() {
        this.searchModel.StrReportString = this.appsettingsData.ssrsReportSetting.ssrsReportServerUrl + this.appsettingsData.database.databaseName;
        if (this.searchModel.PeriodEndDate) {
            if (this.searchModel.SourceIndicator == ReportMode.Detail) {
                if (this.searchModel.ProductName) {
                    var pos = this.searchModel.ProductName.search('-');
                    this.searchModel.StrReportString = this.searchModel.StrReportString + '%2fData+Staging%2fHVAR+Report+Detail&P_Day_id=';
                    this.searchModel.StrReportString = this.searchModel.StrReportString + this.convertDateToYYYYMMDDFormat(this.searchModel.PeriodEndDate);
                    this.searchModel.StrReportString = this.searchModel.StrReportString + '&Product=';
                    this.searchModel.StrReportString = this.searchModel.StrReportString + this.searchModel.ProductId;
                    this.searchModel.StrReportString = this.searchModel.StrReportString + '&ProdName=';
                    this.searchModel.StrReportString = this.searchModel.StrReportString + this.searchModel.ProductName.slice(pos + 2).replace('&', '%26') + ' - ' + this.searchModel.ProductName.slice(0, pos);
                }
                else {
                    this.showMessage(UserMessages.ProductSelectionError);
                    return;
                }
            }
            else {
                this.searchModel.StrReportString = this.searchModel.StrReportString + '%2fData+Staging%2fHVAR+Report&P_Day_id=';
                this.searchModel.StrReportString = this.searchModel.StrReportString + this.convertDateToYYYYMMDDFormat(this.searchModel.PeriodEndDate);
            }
            var hgt = 400;
            var wdt = 980;
            var winLeft = (screen.width - wdt) / 2;
            var winTop = (screen.height - hgt) / 2;
            window.open(this.searchModel.StrReportString, "rpt", 'dependent=yes, alwaysRaised=yes, height=' + hgt + ', location=no, menubar=no, resizable=yes, scrollbars=yes, titlebar=no, toolbar=no, width=' + wdt + ', top=' + winTop + ', left=' + winLeft)
            return false;
        }
        else
            this.showMessage(UserMessages.ReportsUnmappedPrompt);
    }

    private onClickReset() {
        this.searchModel.PeriodEndDate = undefined;
    }

    private openProductFlyoffSearch() {
        this.isOpenedSearch = true;
        this.globalProdSearch.openGlobalProdSearch(true);
    }

    private clearProductFlyOffSearch(value) {
        this.searchModel.ProductName = this.searchModel.ProductId = null;
    }

    private closeSearch() {
        this.isOpenedSearch = false;
    }

    private flyoffOk() {
        (this.searchModel.flyoffSelectedProduct) ? this.setProductSelection(this.searchModel.flyoffSelectedProduct) : this.showMessage(UserMessages.okselectRecord);
        this.getInputfocusElem();
    }

    private setProductSelection(productDetail) {
        this.searchModel.ProductName = productDetail.productTitle;
        this.searchModel.ProductId = productDetail.productId;
        this.searchModel.flyoffSelectedProduct = null;
        this.isOpenedSearch = false;
    }

    onSelProductSearchRow(e) {
        this.searchModel.flyoffSelectedProduct = e.dataItem;
    }

    ondblClickProductSearchRow(e) {
        this.setProductSelection(e.dataItem);
        this.getInputfocusElem();
        this.globalProdSearch.openGlobalProdSearch(false);
    }

    private checkFormValid() {
        if (!this.searchModel.PeriodEndDate)
            return true;
        if (this.searchModel.SourceIndicator == 'D' && !this.searchModel.ProductName)
            return true;
        else
            return false;
    }
}

class SearchContext {
    PeriodEndDate: Date;
    SourceIndicator: string = ReportMode.Summary;
    ProductId: string;
    ProductName: string;
    flyoffSelectedProduct: any;
    StrReportString: string;
}
