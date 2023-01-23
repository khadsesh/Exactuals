import { Component, ViewContainerRef, Router, ViewChild, Output, EventEmitter } from '../../angular.component';
import { DialogService } from "../../kendo.component";
import { BaseComponent } from '../../common/base.component';
import { ParisDBService, AuthenticationService } from '../../../../providers/providers.component';
import { GlobalSettings } from '../../../config/global-settings';
import { ToastsManager, ToastOptions } from 'ng2-toastr/ng2-toastr';
import { ToasterType, ApiActionName, UserMessages } from '../../common/constants';
import { forkJoin } from 'rxjs/observable/forkJoin';

@Component({
    selector: 'stmtconversionreport',
    templateUrl: './stmtconversionreport.component.html',
    host: { '(window:resize)': 'onWindowResize($event)' },
    styles: [`
        table.table > tbody > tr > td
        {
            white-space:pre;
        }
    `]
})

export class StmtConversionReportComponent extends BaseComponent {
    @ViewChild('pdf') pdf;
    @Output('onclickCancel') onclickCancel = new EventEmitter<any>();

    constructor(public _router: Router, public aservice: AuthenticationService, public _message: DialogService, public toastr: ToastsManager, public vcr: ViewContainerRef, public toastrOptions: ToastOptions, private globalSettings: GlobalSettings, public service: ParisDBService) {
        super(_router, aservice, _message, toastr, vcr, toastrOptions, service);
        this.isLoading = true;
        this.entity = new Entity();
        this.controllerName = 'StmtConversion';
    }

    ngOnInit() {   
        this.SetSpliterHeight(window.innerHeight);
        this.gridData = null;
        this.GridResult = null;
        let selectedSetupStmtNode = localStorage.getItem("selectedSetupStmtNode") ? JSON.parse(localStorage.getItem("selectedSetupStmtNode")) : null;    
        forkJoin([
            this.service.GetData({ "contractId": selectedSetupStmtNode.nodeId1, "cGFlag": 'S' }, "SharedServices", "GetCotractGroupHeader"),
            this.service.SearchData({ "stmtId": selectedSetupStmtNode.nodeId1, "conversionPeriodEnding": this.entity.dayId, "productId": this.entity.productId }, this.controllerName)
        ]
        ).subscribe(results => {
            this.bindHeaderRecord(results[0]);
            this.bindGridRecord(results[1]);
            this.isLoading = false;
        }, errData => { this.isLoading = false });
    }

    private bindHeaderRecord(result) {
        if (result.json().message.status) {
            this.entity.headerData = result.json().entity;
        }
        else
            this.showMessage(result.json().message.lastUserMessage, UserMessages.showMessageTitle, result.json().message.userMessages);
    }

    private bindGridRecord(result) {
        if (result.json().message.status) {
            this.GridResult = result.json().entityList;
            this.GridResult.forEach((d) => {
                d.sourceAmount = d.sourceAmount == null ? d.sourceAmount : Math.round(d.sourceAmount);
                d.itdAmount = d.itdAmount == null ? d.itdAmount : Math.round(d.itdAmount);
                d.controlAmount = d.controlAmount == null ? d.controlAmount : Math.round(d.controlAmount);
                d.difference = d.difference == null ? d.difference : Math.round(d.difference);
            });
        }
        else {
            this.showMessage(result.json().message.lastUserMessage, UserMessages.showMessageTitle, result.json().message.userMessages);
        }
    }

    private onClickClose() {
        this.onclickCancel.emit();
    }

    private onClickSave() {
        if (this.GridResult) {
            this.pdf.saveAs('Conversion Report.pdf');
        }
    }
}

class Entity {
    headerData: any;
    statementId: number;
}