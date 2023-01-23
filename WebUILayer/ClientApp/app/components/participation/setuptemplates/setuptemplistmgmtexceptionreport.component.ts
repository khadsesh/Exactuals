import { Component, ViewContainerRef, NgZone, Router, ViewChild, Input, Output, EventEmitter } from '../../angular.component';
import { DialogService } from '../../kendo.component';
import { BaseComponent } from '../../common/base.component';
import { ParisDBService, AuthenticationService } from '../../../../providers/providers.component';
import { GlobalSettings } from '../../../config/global-settings';
import { ToastsManager, ToastOptions } from 'ng2-toastr/ng2-toastr';
import { forkJoin } from 'rxjs/observable/forkJoin';
import { UserMessages, ToasterType, Formats } from '../../common/constants';

@Component({
    selector: 'setup-temp-listmgmt-exceptionreport',
    templateUrl: './setuptemplistmgmtexceptionreport.component.html',
    host: { '(window:resize)': 'onWindowResize($event)' }
})

export class SetupTempListMgmtExceptionReport extends BaseComponent {
    private today: any = Date.now();
    private template: string;
    public style: any;
    @Input('calledFrom') calledFrom ;
    @Input('statementId') statementId;
    @Input('territoryTemplateDescription') territoryTemplateDescription;
    @Input('TemplateChgMgrDetailId') TemplateChgMgrDetailId;
    @Input('TemplateChgMgrId') TemplateChgMgrId;
    @ViewChild('pdf') pdf;
    @Output('onclickCancel') onclickCancel = new EventEmitter<any>();

    constructor(public _router: Router, public aservice: AuthenticationService, public _message: DialogService, public toastr: ToastsManager, public vcr: ViewContainerRef, public toastrOptions: ToastOptions, private zone: NgZone, private globalSettings: GlobalSettings, public service: ParisDBService) {
        super(_router, aservice, _message, toastr, vcr, toastrOptions, service);
        this.isLoading = true;
        this.entity = new Entity();
        this.style = new Style();
    }

    ngOnInit() {
        this.setEntity();
        this.retrieveData();
    }

    private setEntity() {
        this.entity.templateChgMgrDetailId = this.entity.templateChgMgrId = this.TemplateChgMgrId;
        if (this.calledFrom == 'territory_hierarchy') {
            this.template = this.territoryTemplateDescription;
        }
        else if (this.calledFrom == 'statement_hierarchy') {
            this.service.GetData({ "contractId": this.statementId, "cGFlag": 'S' }, "SharedServices", "GetCotractGroupHeader").subscribe(result => {
                this.isLoading = true;
                this.entity.statementNumber = result.json().entity.obligationNumber + " " + result.json().entity.stmtDescription;
                if (this.entity.statementNumber.length > 0)
                    this.template = result.json().entity.stmtDescription;
            }, errData => { this.isLoading = false });
        }
    }

    private retrieveData() {
        this.isLoading = true;
        forkJoin([this.service.SearchDataForDetail({ TemplateChgMgrDetailId: this.entity.templateChgMgrDetailId }, "SetupTempListMgmtExceptionReport"),
            this.service.SearchData({ TemplateChgMgrId: this.entity.templateChgMgrId }, "SetupTempListMgmtExceptionReport")]).subscribe(results => {
                this.bindHeaderRecord(results[0]);
                this.bindDetailRecord(results[1]);
                this.isLoading = false;
            }, errData => { this.isLoading = false });
    }

    private bindHeaderRecord(result) {
        if (result.json().message.status) {
            this.entity = result.json().entity;
            if (this.entity.existItemCode || this.entity.newItemCode) {
                this.entity.itemCaptionVariable = "Item Code";
                if (this.entity.existItemCode) {
                    this.entity.itemValueVariable = this.entity.existItemCode;
                    this.entity.comparisonType = "Item";
                }
                else {
                    this.entity.itemValueVariable = this.entity.newItemCode;
                    this.entity.comparisonType = "New Item";
                }
            }
            if (this.entity.cellItemCode || this.entity.cellRowNumber || this.entity.columnSequenceNumber) {
                if (this.entity.cellItemCode || this.entity.cellRowNumber) {
                    this.entity.itemCaptionVariable = "Cell Item";
                    this.entity.itemValueVariable = this.entity.cellItemCode;
                    this.entity.comparisonType = "Cell";
                }
                else if (this.entity.cellRowNumber) {
                    this.entity.itemCaptionVariable = "Row";
                    this.entity.itemValueVariable = this.entity.cellRowLabel;
                    this.entity.comparisonType = "Row";
                }
                else if (this.entity.columnSequenceNumber) {
                    this.entity.itemCaptionVariable = "Column";
                    this.entity.itemValueVariable = this.entity.cellColumnLabel;
                    this.entity.comparisonType = "Column";
                }
            }
            if (this.entity.existingTerritoryCode || this.entity.newTerritoryCode) {
                this.entity.itemCaptionVariable = "Territory";
                this.entity.comparisonType = "Terr";
                if (this.entity.existingTerritoryCode)
                    this.entity.itemValueVariable = this.entity.existingTerritoryCode;
                else
                    this.entity.itemValueVariable = this.entity.newTerritoryCode;
            }
        }
        else
            this.showMessage(result.json().message.lastUserMessage, UserMessages.showMessageTitle, result.json().message.userMessages);
    }

    private bindDetailRecord(result) {
        this.GridResult = null;
        this.gridData = null;
        this.selectedRow = null;
        this.highlightedRows = [];
        if (result.json().message.status)
        {
            this.GridResult = result.json().entityList;
            this.GridResult.forEach((d) => {
                if (d.createdDate != null)
                    d.createdDate = this.ConvertToStringDateFormat(new Date(this.datePipe.transform(d.createdDate, Formats.DateFormat)));                
            });            
        }
        else
            this.showMessage(result.json().message.lastUserMessage, UserMessages.showMessageTitle, result.json().message.userMessages);
    }

    private onClickClose() {
        this.onclickCancel.emit();
    }

    private onClickSave() {
        if (this.GridResult) {
            this.pdf.saveAs('List Management Exception Report.pdf');
        }
    }
}

class Style {
    lineType = { 'font-size': '9pt', 'color': 'black', 'font-family': 'arial', }
    headType = { 'font-size': '9pt', 'color': 'black', 'font-family': 'arial', 'border-top': 'black 1px solid', 'border-bottom': 'black 1px solid' }
    ulineType = { 'font-size': '9pt', 'color': 'black', 'font-family': 'arial', 'border-bottom': 'black 1px solid', 'font-weight': 'bold' }
    head0type = { 'font-size': '11pt', 'color': 'black', 'font-family': 'arial', 'border-top': 'black 1px solid', 'border-bottom': 'black 1px solid', 'font-weight': 'bold' }
    head1type = { 'font-size': '11pt', 'color': 'black', 'font-family': 'arial', 'border-bottom': 'black 1px solid', 'font-weight': 'bold' }
    head2type = { 'font-size': '9pt', 'color': 'black', 'font-family': 'arial', 'font-weight': 'bold' }
    head0btype = { 'font-size': '10pt', 'color': 'black', 'font-family': 'arial', 'border-top': 'black 1px solid', 'border-bottom': 'black 1px solid', 'font-weight': 'bold' }
}
class Entity { 
}
