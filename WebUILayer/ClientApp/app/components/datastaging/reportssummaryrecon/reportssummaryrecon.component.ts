import { Component, NgZone, Renderer, ViewContainerRef } from '@angular/core';
import { Router } from '@angular/router';
import { BaseComponent, ItemData, ItemDataWithSort } from '../../common/base.component';
import { ParisDBService, AuthenticationService, AutocompleteService } from '../../../../providers/providers.component';
import { DialogService } from '@progress/kendo-angular-dialog';
import { ToastsManager, ToastOptions } from 'ng2-toastr/ng2-toastr';
import { GlobalSettings } from '../../../config/global-settings';
import { ApiActionName, UserMessages, SystemSourceCodes, ToasterType } from '../../common/constants';
import { exportPDF, PDFOptions } from '@progress/kendo-drawing/pdf';
import { MinusSignToParens } from "../../common/custompipe";


@Component({
    selector: 'reportssummaryrecon',
    templateUrl: './reportssummaryrecon.component.html',
    host: { '(window:resize)': 'onWindowResize($event)' }
})

export class ReportsSummaryReconComponent extends BaseComponent {
    private sourceCodeTypeData: Array<ItemData>;
    private reportData: any[];
    private today: any;
    private reportDataToExcel: any[];
    public dynamicHeight;

    constructor(public _router: Router, public aservice: AuthenticationService, public _message: DialogService, private zone: NgZone, public toastr: ToastsManager, public vcr: ViewContainerRef, public toastrOptions: ToastOptions, private globalSettings: GlobalSettings, public service: ParisDBService, private renderer: Renderer, private autoservice: AutocompleteService) {
        super(_router, aservice, _message, toastr, vcr, toastrOptions, service);
        this.isLoading = true;
        this.resetContainer();
        this.getSourceCodeTypeList();
        this.globalSettings.isSearchReset = false;
    }

    ngOnInit() {
        this.SetSpliterHeight(window.innerHeight);
        this.windowCurrentHeight = window.innerHeight;
    }

    ngDoCheck() {
        this.SetSpliterHeight(window.innerHeight);
        this.dynamicHeight = this.setGridViewHeight(80);
    }

    ngOnDestroy() {
        this.globalSettings.isSearchReset = false;
    }

    private getSourceCodeTypeList() {
        this.autoservice.GetListItemData({ itemValue: SystemSourceCodes.SourceCode, sort: 1 }, ApiActionName.GetSystemSourceCodesDescription).subscribe(result => {
            this.sourceCodeTypeData = result.json();
            this.searchModel.SelectedSourceCodeTypeData = this.getFirstItemDataFromContainer(this.sourceCodeTypeData);
            this.isLoading = false;
        }, errData => { this.isLoading = false; });
    }

    private onPeriodEndDateChange(value) {
        this.searchModel.PeriodEndDate = value;
        this.searchModel.FormattedPeriodEndDate = this.ConvertToStringDateFormat(value);
    }

    private onPeriodEndDateClear() {
        this.searchModel.FormattedPeriodEndDate = this.searchModel.PeriodEndDate = undefined;
    }

    private onClickReset() {
        this.resetContainer();
        this.searchModel.SelectedSourceCodeTypeData = this.getFirstItemDataFromContainer(this.sourceCodeTypeData);
        this.globalSettings.isSearchReset = true;
        Array.from(document.querySelectorAll('.mask-text')).forEach(item => {
            this.renderer.setElementClass(item, 'focused', false);
            this.renderer.setElementAttribute(item.children[0], 'value', "");
        });
    }

    private onClickProduceReport() {
        this.isLoading = true;
        let minusPipe = new MinusSignToParens();
        this.service.SearchData({ FormatedPeriodEndDate: this.searchModel.FormattedPeriodEndDate, SourceCode: this.searchModel.SelectedSourceCodeTypeData }, this.controllerName).subscribe(result => {
            if (result.json().message.status) {
                this.reportData = result.json().entityList;
                this.reportDataToExcel = result.json().entityList;
                this.reportData.forEach(e => {
                    e.prevPeriodPermDollarAmount = minusPipe.transform(e.prevPeriodPermDollarAmount)
                    e.tempDollarAmount = minusPipe.transform(e.tempDollarAmount)
                    e.errorDollarAmount = minusPipe.transform(e.errorDollarAmount)
                    e.permDollarAmount = minusPipe.transform(e.permDollarAmount)
                    e.mappedDollarAmount = minusPipe.transform(e.mappedDollarAmount)
                    e.unmappedUnflaggedDollarAmount = minusPipe.transform(e.unmappedUnflaggedDollarAmount)
                    e.unmappedFlaggedDollarAmount = minusPipe.transform(e.unmappedFlaggedDollarAmount)
                    e.parisAdjPriorPerDollarAmount = minusPipe.transform(e.parisAdjPriorPerDollarAmount)
                    e.parisAdjCurrDollarAmount = minusPipe.transform(e.parisAdjCurrDollarAmount)
                    e.parisAdjItdDollarAmount = minusPipe.transform(e.parisAdjItdDollarAmount)
                    e.popsAdjItdDollarAmount = minusPipe.transform(e.popsAdjItdDollarAmount)
                    e.sumCheckDollarAmount = minusPipe.transform(e.sumCheckDollarAmount)
                });
                this.today = Date.now();
            }
            else {
                this.reportData = [{ sourceCode: "No Sources" }];
            }
            this.isLoading = false;
        }, errData => { this.isLoading = false });
    }

    private resetContainer() {
        this.searchModel = new SearchContext();
        this.reportData = null;
        this.reportDataToExcel = null;
    }

    private onSourceCodeTypeChange(value) {
        this.searchModel.SelectedSourceCodeTypeData = this.getItemDataFromContainer(this.sourceCodeTypeData, value);
    }

    GridModel = [{
        field: "sourceCode",
        title: "Source",
        filterable: false,
        hidden: false,
        width: 10,
        filter: 'text',
        sortable: false,
        excelwidth: 150
    }, {
        field: "sourceType",
        title: "Source Type",
        filterable: false,
        hidden: false,
        width: 5,
        filter: 'text',
        sortable: false,
        excelwidth: 80
    }, {
        field: "summedDate",
        title: "Summed Date",
        filterable: false,
        hidden: false,
        width: 8,
        filter: 'text',
        sortable: false,
        options: {
            format: 'mm/dd/yyyy hh:mm:ss'
        },
        excelwidth: 120
    }, {
        field: "prevPeriodPermDollarAmount",
        title: "Prev Period Amt",
        filterable: false,
        hidden: false,
        width: 8,
        filter: 'number',
        sortable: false,
        align: 'right',
        options: {
            format: "#,0.00;(#,0.00)"
        },
        excelwidth: 150
    }, {
        field: "tempDollarAmount",
        title: "Loaded DS Amt",
        filterable: false,
        hidden: false,
        width: 8,
        filter: 'number',
        sortable: false,
        align: 'right',
        options: {
            format: "#,0.00;(#,0.00)"
        },
        excelwidth: 150
    }, {
        field: "errorDollarAmount",
        title: "Error Amt",
        filterable: false,
        hidden: false,
        width: 5,
        filter: 'number',
        sortable: false,
        align: 'right',
        options: {
            format: "#,0.00;(#,0.00)"
        },
        excelwidth: 60
    }, {
        field: "permDollarAmount",
        title: "Pem DS Amt",
        filterable: false,
        hidden: false,
        width: 8,
        filter: 'number',
        sortable: false,
        align: 'right',
        options: {
            format: "#,0.00;(#,0.00)"
        },
        excelwidth: 150
    }, {
        field: "parisAdjPriorPerDollarAmount",
        title: "PARIS Prior Per Adj Amt",
        filterable: false,
        hidden: false,
        width: 9,
        filter: 'number',
        sortable: false,
        align: 'right',
        options: {
            format: "#,0.00;(#,0.00)"
        },
        excelwidth: 150
    }, {
        field: "parisAdjCurrDollarAmount",
        title: "PARIS Curr Adj Amt",
        filterable: false,
        hidden: false,
        width: 8,
        filter: 'number',
        sortable: false,
        align: 'right',
        options: {
            format: "#,0.00;(#,0.00)"
        },
        excelwidth: 150
    }, {
        field: "parisAdjItdDollarAmount",
        title: "PARIS ITD Adj Amt",
        filterable: false,
        hidden: false,
        width: 8,
        filter: 'number',
        sortable: false,
        align: 'right',
        options: {
            format: "#,0.00;(#,0.00)"
        },
        excelwidth: 150
    }, {
        field: "popsAdjItdDollarAmount",
        title: "POPS ITS Adj Amt",
        filterable: false,
        hidden: false,
        width: 8,
        filter: 'number',
        sortable: false,
        align: 'right',
        options: {
            format: "#,0.00;(#,0.00)"
        },
        excelwidth: 150
    },
    {
        field: "sumCheckDollarAmount",
        title: "Difference",
        filterable: false,
        hidden: false,
        width: 5,
        filter: 'number',
        sortable: false,
        align: 'right',
        options: {
            format: "#,0.00;(#,0.00)"
        },
        excelwidth: 80
    }, {
        field: "mappedDollarAmount",
        title: "Mapped Amt",
        filterable: false,
        hidden: false,
        width: 8,
        filter: 'number',
        sortable: false,
        align: 'right',
        options: {
            format: "#,0.00;(#,0.00)"
        },
        excelwidth: 150
    }]
}

class SearchContext {
    FormattedPeriodEndDate: string;
    SelectedSourceCodeTypeData: string;
    PeriodEndDate: Date;
}