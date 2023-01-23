import { Input, isDevMode } from "@angular/core";
import { DatePipe } from "@angular/common";
import { Formats } from './constants';
import { MinusSignToParens } from "./custompipe";
import * as jsPDF from 'jspdf';
import 'jspdf-autotable';

export class GridViewBaseComponent {
    @Input('columns') columns;
    @Input('data') data;
    @Input('checkboxRefColumn') checkboxRefColumn;
    public isDownloading: boolean = false;

    constructor() {
    }

    protected onClickPDF() {
        if (this.isDownloading)
            return false;
        this.isDownloading = true;
        let columnForReports = [];
        var rows = [];

        if (this.checkboxRefColumn)
            columnForReports.push({ title: "Selected", dataKey: this.checkboxRefColumn, format: 'bool' })

        this.columns.forEach((d) => {
            if (!d.hidden && d.width > 0) {
                if (d.template)
                    columnForReports.push({ title: d.title, dataKey: d.field, format: 'bool' })
                else if (d.format == '{0:d}')
                    columnForReports.push({ title: d.title, dataKey: d.field, format: 'date' })
                else if (d.format == '{0:MM/dd/yyyy HH:mm:ss}')
                    columnForReports.push({ title: d.title, dataKey: d.field, format: 'dateTime' })
                else if (d.filter == 'numeric')
                    columnForReports.push({ title: d.title, dataKey: d.field, format: 'numeric', type: d.format });
                else
                    columnForReports.push({ title: d.title, dataKey: d.field, format: '' })
            }
        });

        var pdfData = JSON.parse(JSON.stringify(this.data));

        for (var i = 0; i < pdfData.length; i++) {
            columnForReports.forEach((d) => {
                if (pdfData[i][d.dataKey] == null)
                    pdfData[i][d.dataKey] = '';
                else
                    switch (d.format) {
                        case 'bool':
                            pdfData[i][d.dataKey] = (pdfData[i][d.dataKey] == 'true' || pdfData[i][d.dataKey] == '1') ? 'Yes' : 'No';
                            break;
                        case 'date':
                            var datePipe = new DatePipe('en-US');
                            pdfData[i][d.dataKey] = this.ConvertToStringDateFormat(new Date(datePipe.transform(pdfData[i][d.dataKey], Formats.DateFormat)));
                            break;
                        case 'dateTime':
                            var datePipe = new DatePipe('en-US');
                            pdfData[i][d.dataKey] = this.ConvertToStringDateTimeFormat(new Date(datePipe.transform(pdfData[i][d.dataKey], Formats.DateTimeFormat)));
                            break;
                        case 'numeric':
                            let minusPipe = new MinusSignToParens();
                            if (d.type == '{0:n}')
                                pdfData[i][d.dataKey] = pdfData[i][d.dataKey] > 0 ? 0 : minusPipe.numberWithCommas(pdfData[i][d.dataKey]);
                            else if (d.type == '{0:n2}') {
                                let minusPipe = new MinusSignToParens();
                                pdfData[i][d.dataKey] = minusPipe.transform(pdfData[i][d.dataKey]);
                            }
                            else if (d.type == '{0:d}')
                                pdfData[i][d.dataKey] = this.currencyFormat(pdfData[i][d.dataKey]);
                            break;
                        default:
                            pdfData[i][d.dataKey] = pdfData[i][d.dataKey].toString().replace("’", "'");
                            break;
                    }
            });
        }

        var vfontSize = 8;
        if (columnForReports.length > 11) { vfontSize = 7; }
        var doc = new jsPDF('l', 'pt');
        doc.autoTable(columnForReports, pdfData, {
            styles: {
                overflow: 'linebreak',
                fontSize: vfontSize,
            },
            theme: 'grid',
            tableWidth: 'auto',
            columnWidth: 'auto',
            margin: { top: 10, bottom: 10, left: 10, right: 10 },
            pageBreak: 'auto',
            headerStyles: { fillColor: isDevMode ? [191, 87, 0] : [0, 113, 181] },
        });
        doc.save('GridPDFData.pdf');
        columnForReports = rows = pdfData = null;
        this.isDownloading = false;
    }

    protected ConvertToStringDateFormat(dt: Date): string {
        if (dt == null || dt == undefined)
            return '';
        if (dt instanceof Date)
            return dt.toLocaleDateString('en-US').replace(/\u200E/g, '');
        else
            return dt;
    }

    private ConvertToStringDateTimeFormat(dt: Date): string {
        if (dt == null || dt == undefined)
            return '';
        if (dt instanceof Date)
            return dt.toLocaleDateString('en-US').replace(/\u200E/g, '') + dt.toLocaleTimeString('en-US', { hour12: false });
        else
            return dt;
    }

    private currencyFormat(num) {
        return num.toFixed(2).replace(/(\d)(?=(\d{3})+(?!\d))/g, "1,")
    }
}