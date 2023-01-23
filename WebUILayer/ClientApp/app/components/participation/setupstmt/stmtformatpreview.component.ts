import { Component, ViewContainerRef, Output, EventEmitter, Router, ViewChild } from '../../angular.component';
import { BaseComponent } from '../../common/base.component';
import { ParisDBService, AuthenticationService } from '../../../../providers/providers.component';
import { DialogService } from "../../kendo.component";
import { ToastsManager, ToastOptions } from 'ng2-toastr/ng2-toastr';
import { ToasterType, UserMessages, ApiActionName, GridColumn } from '../../common/constants';
import { forkJoin } from 'rxjs/observable/forkJoin';

@Component({
    selector: 'stmtformatpreview',
    templateUrl: './stmtformatpreview.component.html',
    host: { '(window:resize)': 'onWindowResize($event)' },
    styles: [`
        table.table > tbody > tr > td
        {
            white-space:pre;
        }
    `]
})

export class StmtFormatPreviewComponent extends BaseComponent {
    @ViewChild('pdf') pdf;
    @Output('onclickCancel') onclickCancel = new EventEmitter<any>();
    private header: any[];
    private tempGridValue: any[];
    private gridValue: any[] = [];

    constructor(public _router: Router, public aservice: AuthenticationService, public _message: DialogService, public toastr: ToastsManager, public vcr: ViewContainerRef, public toastrOptions: ToastOptions, public service: ParisDBService) {
        super(_router, aservice, _message, toastr, vcr, toastrOptions, service);
        this.isLoading = true;
        this.entity = new Entity();
        this.controllerName = "Format";
    }

    ngOnInit() {
        this.entity.rootId = JSON.parse(localStorage.getItem("selectedSetupStmtNode")) ? JSON.parse(localStorage.getItem("selectedSetupStmtNode")).rootId : null;
        forkJoin([
            this.service.SearchDataForDetail({ stmtId: this.entity.rootId, WindoFlag: 'PH' }, this.controllerName),
            this.service.SearchDataForDetail({ stmtId: this.entity.rootId, formatIndicator: 'Y', WindoFlag: 'PL' }, this.controllerName),
            this.service.SearchDataForDetail({ stmtId: this.entity.rootId, formatIndicator: 'N', WindoFlag: 'PL' }, this.controllerName)
        ]
        ).subscribe(results => {
            this.bindPreviewHeader(results[0]);
            this.bindPreviewFormat(results[1]);
            this.bindPreviewList(results[2]);
            this.isLoading = false;
        }, errData => { this.isLoading = false });
    }

    private getStyle(value) {
        let tempstyle;
        let d = this.entity.previewFormat.find(d => d.formatDescription == value);
        if (d)
            tempstyle = {
                "border-bottom": d.underlineValue == "DOUBLE" ? "black 3px double" : (d.underlineValue == "SINGLE" ? "black 1px solid" : ''),
                "font-family": d.fontValue ? d.fontValue : '',
                "font-weight": d.fontStyleValue == "BOLD" ? d.fontStyleValue : (d.fontStyleValue == "BOLD ITALIC" ? "BOLD" : ''),
                "font-style": d.fontStyleValue == "ITALIC" ? d.fontStyleValue : (d.fontStyleValue == "BOLD ITALIC" ? "ITALIC" : ''),
                "font-size": d.fontSizeValue ? d.fontSizeValue + 'pt' : '',
                "color": d.fontColorValue ? d.fontColorValue : '',
                "vertical-align": d.verticalAlignValue ? d.verticalAlignValue : '',
                "text-align": d.horizontalAlignValue ? d.horizontalAlignValue : ''
            }
        return tempstyle;
    }

    private bindPreviewHeader(result) {
        if (result.json().message.status)
            this.entity.previewHeader = result.json().entity.previewHeaderEntity;
        else
            this.showMessage(result.json().message.lastUserMessage, UserMessages.showMessageTitle, result.json().message.userMessages);
    }

    private bindPreviewFormat(result) {
        if (result.json().message.status)
            this.entity.previewFormat = result.json().entity.previewListEntity;
        else
            this.showMessage(result.json().message.lastUserMessage, UserMessages.showMessageTitle, result.json().message.userMessages);
    }

    private bindPreviewList(result) {
        if (result.json().message.status) {
            this.entity.previewList = result.json().entity.previewListEntity;
            let oldRow = '';
            let tempheader: any = [];
            this.entity.previewList.forEach((d) => {
                if (d.rowNumber == oldRow || oldRow == '') {
                    if (d.printIndicator == 1)
                        tempheader.push({ headerName: d.columnLabel, className: d.columnFormat });
                }
                else
                    return;
                oldRow = d.rowNumber;
            });
            oldRow = '';
            this.header = tempheader;
            let tempdata: any = [];
            this.entity.previewList.forEach((d) => {
                if (d.rowNumber != oldRow) {
                    if (d.rowLabel != null)
                        tempdata.push({ column: d.rowLabel, columnClassName: d.rowFormat });
                    else
                        tempdata.push({ column: '', columnClassName: d.rowFormat });
                }
                oldRow = d.rowNumber;
            });
            this.GridResult = tempdata;
            let tempValue: any = [];
            this.entity.previewList.forEach((d) => {
                if (d.printIndicator == 1) {
                    if (d.indicator == 1) {
                        if (d.commonCode == null)
                            tempValue.push({ randomValue: Math.floor(Math.random() * 1000000), valueClassName: d.cellFormat, column1: d.rowLabel, headerName1: d.columnLabel });
                        else
                            tempValue.push({ randomValue: Math.random() * (1000000 - 99999), valueClassName: d.cellFormat, column1: d.rowLabel, headerName1: d.columnLabel });
                    }
                    else
                        tempValue.push({ randomValue: '', valueClassName: d.cellFormat, column1: d.rowLabel, headerName1: d.columnLabel });
                }
            });
            this.tempGridValue = tempValue;
            this.header.forEach((d) => {
                tempValue = [];
                this.tempGridValue.forEach((i) => {
                    if (i.headerName1 == d.headerName)
                        tempValue.push(i);
                });
                this.gridValue.push(tempValue)
            });
        }
        else
            this.showMessage(result.json().message.lastUserMessage, UserMessages.showMessageTitle, result.json().message.userMessages);
    }

    private onClickClose() {
        this.onclickCancel.emit();
    }

    private onClickSave() {
        if (this.entity.previewFormat && this.entity.previewList)
            this.pdf.saveAs('Preview.pdf');
    }
}

class Entity {
    rootId: number;
    previewHeader: any[];
    previewFormat: any[];
    previewList: any[];
}