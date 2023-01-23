import { Component, NgZone, Renderer, ViewContainerRef } from '@angular/core';
import { Router } from '@angular/router';
import { BaseComponent } from '../../common/base.component';
import { ParisDBService, AuthenticationService } from '../../../../providers/providers.component';
import { DialogService } from '@progress/kendo-angular-dialog';
import { ToastsManager, ToastOptions } from 'ng2-toastr/ng2-toastr';
import { PDFExportModule } from '@progress/kendo-angular-pdf-export';
import { GlobalSettings } from '../../../config/global-settings';
import { UserMessages, ToasterType } from '../../common/constants';
import { NumberFormatStyle, DecimalPipe, DatePipe } from '@angular/common';
import { MinusSignToParens } from '../../common/custompipe';
import { exportPDF, PDFOptions } from '@progress/kendo-drawing/pdf';
import *  as $ from 'jquery';

@Component({
    selector: 'reportsfeedstatus',
    templateUrl: './reportsfeedstatus.component.html',
    host: { '(window:resize)': 'onWindowResizer($event)' }
})

export class ReportsFeedStatusComponent extends BaseComponent {
    private reportData: any[];
    private today: any;
    public cellsNumeric: any = { format: '#,##0_);(#,##0)' };
    public dynamicHeight;
    private reportDataToExcel: any[];
    

    constructor(public _router: Router, public aservice: AuthenticationService, public _message: DialogService, private zone: NgZone, public toastr: ToastsManager, public vcr: ViewContainerRef, public toastrOptions: ToastOptions, private globalSettings: GlobalSettings, public service: ParisDBService, private renderer: Renderer) {
        super(_router, aservice, _message, toastr, vcr, toastrOptions, service);
        this.resetContainer();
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

    private onWindowResizer(e) {

    }

    private onPeriodEndDateChange(value) {
        this.searchModel.PeriodEndDate = value;
        this.searchModel.FormattedPeriodEndDate = this.ConvertToStringDateFormat(value);
    }

    private onPeriodEndDateClear() {
        this.searchModel.PeriodEndDate = this.searchModel.FormattedPeriodEndDate = undefined;
    }

    private onClickReset() {
        this.resetContainer();
        this.onPeriodEndDateClear();
        this.globalSettings.isSearchReset = true;
        Array.from(document.querySelectorAll('.mask-text')).forEach(item => {
            this.renderer.setElementClass(item, 'focused', false);
            this.renderer.setElementAttribute(item.children[0], 'value', "");
        });
    }

    private onClickProduceReport() {
        let minusPipe = new MinusSignToParens();
        if (this.searchModel.FormattedPeriodEndDate) {
            this.isLoading = true;
            this.service.SearchData({ FormatedPeriodEndDate: this.searchModel.FormattedPeriodEndDate }, this.controllerName).subscribe(result => {
                if (result.json().message.status) {
                    this.today = Date.now();
                    let tempReportData = result.json().entityList;
                    this.reportDataToExcel = result.json().entityList;
                    tempReportData.forEach(e => {
                        e.tdsRecCount = minusPipe.thousandSeparator(e.tdsRecCount);
                        e.tdsDollarAmount = minusPipe.transform(e.tdsDollarAmount);
                        e.errorDollarAmount = minusPipe.transform(e.errorDollarAmount);
                        e.rowClass = e.sourceType == 'SUBTOTALS' ? 'export-pdf-wrapper-gray' : '';
                    });
                    this.reportData = tempReportData;
                }
                else
                    this.showMessage(result.json().message.lastUserMessage, UserMessages.showMessageTitle, result.json().message.userMessages);
                this.isLoading = false;
            }, errData => { this.isLoading = false });
        }
        else
            this.showMessage(UserMessages.ReportsUnmappedPrompt);
    }

    private resetContainer() {
        this.searchModel = new SearchContext();
        this.reportData = null;
        this.reportDataToExcel = null;
    }

    GridModel = [{
        field: "sourceCode",
        title: "Source",
        excelwidth: 150,
        width:10
    }, {
        field: "sourceType",
        title: "Source Type",
        sortable: false,
        excelwidth: 90,
        width: 5
    }, {
        field: "calenderSourceCode",
        title: "Calendar",
        excelwidth: 65,
        width: 5
    }, {
        field: "periodEndDayId",
        title: "Period End",
        options: {
            format: 'mm/dd/yyyy'
        },
        excelwidth: 80,
        width: 7
    }, {
        field: "scheduleId",
        title: "Schedule ID",
        options: {
            format: '0'
        },
        excelwidth: 80,
        width: 5
    }, {
        field: "sourceScheduleId",
        title: "SRC SCH ID",
        options: {
            format: '0'
        },
        excelwidth: 80,
        width: 5
    }, {
        field: "loadDate",
        title: "Load Date",
        options: {
            format: 'mm/dd/yyyy hh:mm:ss'
        },
        excelwidth: 130,
        width: 10
    }, {
        field: "tdsRecCount",
        title: "Rec Count",
        align: 'right',
        options: {
            format: '#,##0'
        },
        excelwidth: 80,
        width: 5
    }, {
        field: "tdsDollarAmount",
        title: "Temp DS Amt",
        align: 'right',
        options: {
            format: "#,0.00;(#,0.00)"
        },
        excelwidth: 150,
        width: 10
    }, {
        field: "errorDollarAmount",
        title: "Error Amt",
        align: 'right',
        options: {
            format: "#,0.00;(#,0.00)"
        },
        excelwidth: 80,
        width: 5
    }, {
        field: "summedDate",
        title: "Summed Date",
        options: {
            format: 'mm/dd/yyyy hh:mm:ss'
        },
        excelwidth: 130,
        width: 10
    }, {
        field: "currentStatus",
        title: "Current Status",
        excelwidth: 120,
        width: 7
    }, {
        field: "finalizeIndicator",
        title: "Finalized",
        excelwidth: 60,
        width: 5
    }, {
        field: "noSourceIndicator",
        title: "No Source",
        excelwidth: 60,
        width: 5
    }]
}

class SearchContext {
    PeriodEndDate: Date;
    FormattedPeriodEndDate: string;
}