import { Component, ViewContainerRef, NgZone, Router, ViewChild } from '../../angular.component';
import { DialogService, RowClassArgs } from '../../kendo.component';
import { BaseComponent } from '../../common/base.component';
import { ParisDBService, AuthenticationService } from '../../../../providers/providers.component';
import { GlobalSettings } from '../../../config/global-settings';
import { ToastsManager, ToastOptions } from 'ng2-toastr/ng2-toastr';
import { forkJoin } from 'rxjs/observable/forkJoin';
import { UserMessages, Formats } from '../../common/constants';

@Component({
    selector: 'view-status',
    templateUrl: './batchrequestviewstatus.component.html',
    host: { '(window:resize)': 'onWindowResize($event)' }
})

export class BatchRequestViewStatusComponent extends BaseComponent {
    @ViewChild('pdf') pdf;
    constructor(public _router: Router, public aservice: AuthenticationService, public _message: DialogService, public toastr: ToastsManager, public vcr: ViewContainerRef, public toastrOptions: ToastOptions, private zone: NgZone, private globalSettings: GlobalSettings, public service: ParisDBService) {
        super(_router, aservice, _message, toastr, vcr, toastrOptions, service);
        this.isLoading = true;
        this.entity = new Entity();
    }

    ngOnInit() {
        this.overrideActualAccessControl(true, true, true);
        this.setWindowAccessId(this.globalSettings);
        this.SetSpliterHeight(window.innerHeight);
        this.searchModel = localStorage.getItem("batchReqListQueueMetaData") ? JSON.parse(localStorage.getItem("batchReqListQueueMetaData")) : null;
        if (!this.searchModel) {
            this.showMessage("Please select Batch");
            this.isLoading = false;
        }
        else
            this.getListAndDetail();
    }

    ngDoCheck() {
        this.config.height = this.setGridViewHeight(50);
    }

    private getListAndDetail() {
        this.searchModel.dayId = this.ConvertToStringDateFormatFullLength(new Date(this.searchModel.dayDt));
        forkJoin([
            this.service.SearchData({ requestId: this.searchModel.requestId, type: 1 }, this.controllerName),
            this.service.SearchDataForDetail({ requestId: this.searchModel.requestId, type: 0 }, this.controllerName)]).subscribe(results => {
                this.bindGrid(results[0]);
                if (results[1].json().message.status)
                    this.bindDetail(results[1]);
                else {
                    this.showMessage(results[1].json().message.lastUserMessage, UserMessages.showMessageTitle, results[1].json().message.userMessages);
                    this.loadData();
                }
                this.isLoading = false;
            }, errData => { this.isLoading = false });
    }

    private bindDetail(result) {
        if (result.json().message.status) {
            this.entity.statementDescription = result.json().entity.statementDescription;
            this.entity.lastEntryDate = result.json().entity.lastEntryDate;
            this.entity.firstEntryDate = result.json().entity.firstEntryDate;
            this.entity.previousEntrydate = result.json().entity.previousEntrydate;
            this.entity.currentItemCode = result.json().entity.currentItemCode;
            this.entity.displayDate = result.json().entity.displayDate;
            this.entity.actualSubmitDate = this.GridResult[0].actualSubmitDate;
            this.entity.processingTime = this.getDateDifferenceInHHHMMSS(new Date(this.datePipe.transform(this.GridResult[0].actualSubmitDate, Formats.DateTimeFormatMS)), new Date(this.datePipe.transform(this.GridResult[0].completedDate == null ? this.GridResult[this.GridResult.length - 1].createdDate2 : this.GridResult[0].completedDate, Formats.DateTimeFormatMS)), "hrsminssecs");
            this.entity.stmtProcessingTime = this.getDateDifferenceInHHHMMSS(this.entity.firstEntryDate ? new Date(this.datePipe.transform(this.entity.firstEntryDate, Formats.DateTimeFormatMS)) : null, new Date(this.datePipe.transform(this.entity.lastEntryDate, Formats.DateTimeFormatMS)), "hrsminssecs");
            this.entity.itemProcessingTime = this.getDateDifferenceInHHHMMSS(this.entity.previousEntrydate ? new Date(this.datePipe.transform(this.entity.previousEntrydate, Formats.DateTimeFormatMS)) : null, new Date(this.datePipe.transform(this.entity.lastEntryDate, Formats.DateTimeFormatMS)), "hrsminssecs");
        }
        else
            this.showMessage(result.json().message.lastUserMessage, UserMessages.showMessageTitle, result.json().message.userMessages);
    }

    public processGridResultBeforeLoadData() {
        if (this.GridResult)
            this.GridResult.forEach((d) => {
                let hours = d.hours;
                let minutes = d.minutes;
                let seconds = d.seconds;
                d.processTime = ((hours.toString().length == 1 ? "00" : (hours.toString().length == 2 ? "0" : "") + hours.toString()) + ":" + ((minutes.toString().length == 1 ? "0" : "") + minutes.toString()) + ":" + ((((seconds && seconds.toString().length) == 1 ? "0" : "") + (seconds ? seconds.toString() : "00"))));
            });
    }

    private onClickButtonAction(mode) {
        let routeURL = "";
        switch (mode) {
            case "Back":
                routeURL = "/participation/bat-req-list-queue";
                break;
            case "View Log":
                routeURL = "/participation/bat-req-list-queue-view-log";
                break;
            case "Report":
                this.pdf.saveAs('ListQueueViewStatus.pdf');
                break;
            case "Refresh":
                this.isLoading = true;
                this.service.SearchData({ requestId: this.searchModel.requestId, type: 1 }, this.controllerName).subscribe(result => {
                    this.bindGrid(result);
                    this.isLoading = false;
                }, errData => { this.isLoading = false });
                break;
            default: break;
        }
        if (routeURL != "") {
            this.globalSettings.currentScreen.routelink = routeURL;
            this.navigateToParentChildPage(this.globalSettings, this.zone);
        }
    }

    GridModel = [
        { field: 'contractDescription', title: 'Contract', width: 130, filterable: true },
        { field: 'statementDescription', title: 'Statement', width: 200, filterable: true, },
        { field: 'iterationCount', title: 'Iteration', width: 80, filterable: true },
        { field: 'currentStatus', title: 'Status', width: 80, filterable: true },
        { field: 'processTime', title: 'Process Time', width: 80, filterable: true }];
}

class Entity {
    statementDescription: string;
    lastEntryDate: string;
    firstEntryDate: string;
    previousEntrydate: string;
    currentItemCode: string;
    displayDate: string;
}