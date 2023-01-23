import { Component, ViewContainerRef, Router, NgZone } from '../../angular.component';
import { DialogService } from '../../kendo.component';
import { BaseComponent } from '../../common/base.component';
import { ParisDBService, AuthenticationService } from '../../../../providers/providers.component';
import { GlobalSettings } from '../../../config/global-settings';
import { ToastsManager, ToastOptions } from 'ng2-toastr/ng2-toastr';
import { UserMessages, Formats } from '../../common/constants';

@Component({
    selector: 'setupcontracthistory',
    templateUrl: './setupcontracthistory.component.html',
    host: { '(window:resize)': 'onWindowResize($event)' }
})

export class SetupcontractHistoryComponent extends BaseComponent {
    private backURL: string = "";
    private isOpenedSearch: boolean = false;
    private reportData: any[];
    private reportHeader: any[] = [];

    constructor(public _router: Router, public aservice: AuthenticationService, public _message: DialogService, public toastr: ToastsManager, public vcr: ViewContainerRef, public toastrOptions: ToastOptions, private globalSettings: GlobalSettings, public service: ParisDBService, public zone: NgZone) {
        super(_router, aservice, _message, toastr, vcr, toastrOptions, service);
        this.isLoading = true;
        this.entity = new Entity();
    }

    ngOnInit() {
        this.overrideActualAccessControl(true, true, true);
        this.setWindowAccessId(this.globalSettings);
        this.SetSpliterHeight(window.innerHeight);
        if (localStorage.getItem("routeContractMetaData")) {
            this.searchModel = JSON.parse(localStorage.getItem("routeContractMetaData"));
            this.backURL = "/participation/route-contract";
            localStorage.removeItem("routeContractMetaData");
            this.entity.contractId = this.searchModel.contractId;
            this.entity.contractGroupName = this.searchModel.contractGroupName;
            this.entity.selectedContract = this.searchModel.participant ? this.searchModel.contractNumber + ' - ' + this.searchModel.participant : null;
            this.searchModel.periodEndDate ? this.onChangePeriodEndDate(this.ConvertToDateFormat(this.searchModel.periodEndDate)) : null;
        }
        else if (localStorage.getItem("selectedContractGroup")) {
            this.searchModel = localStorage.getItem("selectedContractGroup") ? JSON.parse(localStorage.getItem("selectedContractGroup")) : null;
            this.entity.contractId = this.searchModel.contractId;
            this.entity.contractGroupName = this.searchModel.contractGroupName;
            this.entity.selectedContract = this.searchModel.stakeHolderName ? this.searchModel.contractNumber + ' - ' + this.searchModel.stakeHolderName : JSON.parse(localStorage.getItem("selectedNode")).nodeDescription;
            this.backURL = "/participation/setup-contract";
        }
        this.onClickSearch();
    }

    ngDoCheck() {
        this.config.height = this.setGridViewHeight(50);
    }

    private clearContractFlyOffSearch(value) {
        this.entity.selectedContract = null;
    }

    private openContractFlyoffSearch() {
        this.isOpenedSearch = true;
        this.entity.flyoffSelectedContract = null;
    }

    private closeSearch() {
        this.isOpenedSearch = false;
    }

    private ondblClickContract(e) {
        this.setContractSelection(e.dataItem);
    }

    private selectContract(e) {
        this.entity.flyoffSelectedContract = e.dataItem;
    }

    private setContractSelection(contractDetail) {
        this.entity.contractId = contractDetail.contractId;
        this.entity.contractGroupName = contractDetail.contractGroupName;
        this.entity.selectedContract = contractDetail.contractNumber + ' - ' + contractDetail.stakeHolderName;
        this.entity.flyoffSelectedContract = null;
        this.isOpenedSearch = false;
        this.getInputfocusElem();
    }

    private onclickOk() {
        (this.entity.flyoffSelectedContract) ? this.setContractSelection(this.entity.flyoffSelectedContract) : this.showMessage(UserMessages.okselectRecord);
    }

    private onClickSearch() {
        if (!this.validateDate(this.entity.periodEndDate)) {
            if (this.entity.periodEndDate == Formats.DatePlaceHolder)
                this.entity.periodEndDate = null;
            else {
                this.showMessage("Invalid Period End Date").subscribe(result => {
                    this.setFocusAfterValidation("periodEndDate");
                });
                this.isLoading = false;
                return;
            }
        }
        this.getGridData({ contractId: this.entity.contractId, dayId: this.entity.periodEndDayId, descendingIndicator: this.entity.descending });
        this.produceReport();
    }

    private onChangePeriodEndDate(value) {
        value = this.setLastDayOfMonth(value);
        this.entity.periodEndDayDate = value;
        this.entity.periodEndDate = value ? this.ConvertToStringDateFormatFullLength(value) : null;
        this.entity.periodEndDayId = value ? this.convertDateToYYYYMMDDFormat(this.entity.periodEndDayDate) : null;
    }

    private onClearPeriodEndDate() {
        this.entity.periodEndDayDate = this.entity.periodEndDayId = this.entity.periodEndDate = null;
    }

    private produceReport() {
        this.reportData = null;
        this.reportHeader = [];
        if (this.entity.contractId) {
            this.isLoading = true;
            this.service.GetData({ contractId: this.entity.contractId, dayId: this.entity.periodEndDayId }, this.controllerName, "GetReport").subscribe(result => {
                if (result.json().message.status) {
                    this.reportData = result.json().entityList[0].setupContractHistoryReportDetail.length != 0 ? result.json().entityList[0].setupContractHistoryReportDetail : [{ contractNumber: "Not Approved yet" }];
                    this.reportHeader.push({ name: "", value: "Approval History", alignment: "center" });
                    this.reportHeader.push({ name: "Contract Group: ", value: result.json().entityList[0].setupContractHistoryReportHeader[0].contractGroupDesc, alignment: "left" });//Report Heading Detail
                    this.reportHeader.push({ name: "Picture Title: ", value: result.json().entityList[0].setupContractHistoryReportHeader[0].productTitle, alignment: "left" }); //Report Heading Detail
                    this.reportHeader.push({ name: "Release Date: ", value: result.json().entityList[0].setupContractHistoryReportHeader[0].releaseDate, alignment: "left" }); //Report Heading Detail
                }
                else
                    this.showMessage(result.json().message.lastUserMessage, UserMessages.showMessageTitle, result.json().message.userMessages);
                this.isLoading = false;
            }, errData => { this.isLoading = false });
            this.getInputfocusElem();
        }
        else
            this.showMessage("No Activities Yet");
    }

    private onClickBack() {
        this.globalSettings.currentScreen.routelink = this.backURL;
        this.navigateToParentChildPage(this.globalSettings, this.zone);
    }

    private onClickReport() {
        this.isDownloading = false;
        this.onClickPDF(this.ReportGridModel, this.reportData, false, this.reportHeader);
    }

    public processGridResultBeforeLoadData() {
        this.GridResult.forEach((d) => {
            if (d.executedDate != null)
                d.executedDate = new Date(this.datePipe.transform(d.executedDate, Formats.DateTimeFormat));
            if (d.periodEndDate != null)
                d.periodEndDate = new Date(this.datePipe.transform(d.periodEndDate, Formats.DateFormat));
        });
    }

    GridModel = [
        {
            field: 'executedDate',
            title: 'Date',
            width: 140,
            filter: 'date',
            format: "{0:MM/dd/yyyy HH:mm:ss}",
            filterable: true,
        },
        {
            field: 'activityExecutedBy',
            title: 'Executed By',
            width: 140,
            filterable: true,
        },
        {
            field: 'toUser',
            title: 'Assigned To',
            width: 140,
            filterable: true,
        },
        {
            field: 'periodEndDate',
            title: 'Period End',
            width: 90,
            filter: 'date',
            format: "{0:MM/dd/yyyy}",
            filterable: true,
        },
        {
            field: 'status',
            title: 'Status',
            width: 140,
            filterable: true,
        },
        {
            field: 'routingHistoryDesc',
            title: 'Comment',
            width: 400,
            filterable: true,
        },
        {
            field: 'contractId',
            title: 'Contract Id',
            width: 10,
            filterable: true,
            hidden: true,
        }];

    ReportGridModel = [{
        field: "contractNumber",
        title: "Contract",
        width: 110,
    }, {
        field: "participant",
        title: "Participant",
        width: 60,
        hidden: true,
    }, {
        field: "period",
        title: "Period End Date",
        width: 40,
    }, {
        field: "executedDate1",
        title: "Approval Date",
        width: 50,
    }, {
        field: "assigneeUser",
        title: "Approver",
        width: 50,
    }, {
        field: "actionDescription",
        title: "Action",
        width: 60,
    }, {
        field: "activityExecutedByUserid",
        title: "ActivityExecutedByUserid",
        width: 90,
        hidden: true,
    }, {
        field: "executedDate2",
        title: "ExecutedDate2",
        width: 40,
        hidden: true,
    }]
}

class Entity {
    contractId: number;
    contractGroupName: string;
    descending: boolean = true;
    selectedContract: string;
    periodEndDayDate: Date;
    periodEndDayId: number;
    flyoffSelectedContract: any;
}