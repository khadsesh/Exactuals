import { Component, ViewContainerRef, Router, ViewChild, NgZone, Renderer2 } from '../../angular.component';
import { DialogService, GridDataResult, DataStateChangeEvent, process, State } from '../../kendo.component';
import { BaseComponent, ItemData, ItemDataInteger } from '../../common/base.component';
import { ParisDBService, AuthenticationService, AutocompleteService, FlyOffSearchService, GlobalProdSearch } from '../../../../providers/providers.component';
import { GlobalSettings } from '../../../config/global-settings';
import { ToastsManager, ToastOptions } from 'ng2-toastr/ng2-toastr';
import { ActionFlags, ToasterType, ApiActionName, UserMessages, Formats, AppsettingsModel } from '../../common/constants';
import { MinusSignToParens } from '../../common/custompipe';
import { forkJoin } from 'rxjs/observable/forkJoin';

@Component({
    selector: 'asr-list-queue',
    templateUrl: './asrlistqueue.component.html',
    host: { '(window:resize)': 'onWindowResize($event)' }
})

export class ASRListQueueComponent extends BaseComponent {
    private autoDataSource: AutoDataSource;
    private appsettingsData = new AppsettingsModel();
    constructor(public _router: Router
        , public aservice: AuthenticationService
        , public _message: DialogService
        , public toastr: ToastsManager
        , public vcr: ViewContainerRef
        , public toastrOptions: ToastOptions
        , public service: ParisDBService
        , private globalSettings: GlobalSettings
        , private zone: NgZone
        , private autoservice: AutocompleteService
        , public renderer: Renderer2
        , public fservice: FlyOffSearchService) {
        super(_router, aservice, _message, toastr, vcr, toastrOptions, service);
        this.isLoading = true;

        this.autoDataSource = new AutoDataSource();
        this.searchModel = new SearchModel();
        this.entity = new Entity();
    }

    ngOnInit() {
        this.overrideActualAccessControl(true, true, true);
        this.setWindowAccessId(this.globalSettings);
        this.SetSpliterHeight(window.innerHeight);
        this.fillAutoComplete();
        this.isLoading = false;
    }

    ngDoCheck() {
        this.zone.runOutsideAngular(() => {
            this.config.height = this.setGridViewHeight(50);
        });
    }

    private fillAutoComplete() {
        this.autoDataSource = new AutoDataSource();
        this.isLoading = true;

        this.autoservice.GetListItemData({}, ApiActionName.GetASRJobStatusList).subscribe(results => {
            this.autoDataSource.processingStatusList.push({ itemValue: null, itemData: 'ALL' });

            results.json().forEach(d => {
                this.autoDataSource.processingStatusList.push(d);
            });

            this.searchModel.processStatus = this.getItemValue(this.autoDataSource.processingStatusList, this.searchModel.processingStatusData, null);

            this.onChangeFlaggedForASRType(this.getItemFromContainer(this.autoDataSource.flaggedForASRList, '2'));

            //this.getGridData(this.searchModel); //Don't Show Grid data on load
        }, errData => {
            this.isLoading = false
        });
    }

    private onClickSearch() {
        /*
        if (!this.searchModel.groupId && !this.searchModel.periodEndDate) {
            this.showMessage("Please enter Contract Group or valid Period in search criteria.").subscribe(result => {
                this.setFocusAfterValidation("contractgroup");
            });

            return false;
        }


        if (this.searchModel.periodEndDate) {
            this.isLoading = true;

            this.service.GetData({ IsValidDate: this.convertDateToYYYYMMDDFormat(this.searchModel.periodEndDate) }, "SharedServices", "GetDateValidationResult").subscribe(result => {
                this.isLoading = false;

                if (result.json().entity) {
                    this.getGridData(this.searchModel);
                }
                else {
                    this.showMessage("Please enter a valid Period").subscribe(result => {
                        this.setFocusAfterValidation("periodEndDate");
                    });
                    return;
                }
            }, errData => {
                this.isLoading = false;
            });
        }
        else {
            this.getGridData(this.searchModel);
        }
        */

        //console.log(this.searchModel);

        this.getGridData(this.searchModel);
    }

    public postLoadGridData() {
        this.GridResult.forEach((d) => {
            if (d.periodEnd != null) {
                d.periodEnd = new Date(this.datePipe.transform(d.periodEnd, Formats.DateFormat));
            }

            if (d.dueDate != null) {
                d.dueDate = new Date(this.datePipe.transform(d.dueDate, Formats.DateFormat));
            }
        });
    }

    private onClickReset() {
        this.onClickResetSearch(this.globalSettings, this.renderer);
        this.entity = new Entity();
        this.searchModel = new SearchModel();
    }

    public postonSelectGridRow(e) {
        //localStorage.setItem("asrListQueueMetaData", JSON.stringify({ contractGroupDesc: this.selectedRow.dataItem.contractGroupDesc, jobId: this.selectedRow.dataItem.jobId, periodEnd: this.selectedRow.dataItem.periodEnd }));
    }

    public onFilterContractGroup(value) {
        this.autoDataSource.contractGroupList = [];

        if (value.trim().length >= 2) {
            this.searchModel.contractGroupName = value.trim();

            //GetASRContractGroupList - Function that returns contract groups with asr flag checked
            //GetPrintStmtContractGroupList - Function that returns all contract groups
            this.autoservice.GetListItemData({ itemData: this.searchModel.contractGroupName }, ApiActionName.GetPrintStmtContractGroupList).subscribe(result => {
                this.autoDataSource.contractGroupList = result.json();
            }, errData => {
                this.isLoading = false;
            });
        }
    }
    public processGridResultBeforeLoadData() {

        let minusPipe = new MinusSignToParens();
        if (this.GridResult)
            this.GridResult.forEach((d) => {
                if (d.autoPymtAmount != null)
                    d.autoPymtAmount = minusPipe.transformWithDollor(d.autoPymtAmount);
                if (d.autoPymtAmount == "$0.00")
                    d.autoPymtAmount = "N/A";
                if (d.stmtCalculatedAmount != null)
                    d.stmtCalculatedAmount = minusPipe.transformWithDollor(d.stmtCalculatedAmount);
                if (d.stmtCalculatedAmount == "$0.00")
                    d.stmtCalculatedAmount = "N/A";
            });
    }


    public onChangeContractGroup(value) {
        this.searchModel.groupId = value ? value : null;
        this.searchModel.contractGroupName = this.getItemData(this.autoDataSource.contractGroupList, value, null);
    }


    private onPeriodStartDateClear() {
        this.searchModel.periodStartDate = null;
        this.searchModel.periodStartDateFormatted = null;
    }

    private onPeriodStartDateChange(value) {
        this.searchModel.periodStartDate = value;
        this.searchModel.periodStartDateFormatted = value ? this.ConvertToStringDateFormatFullLength(value) : null;
    }


    private onPeriodEndDateClear() {
        this.searchModel.periodEndDate = null;
        this.searchModel.periodEndDateFormatted = null;
    }

    private onPeriodEndDateChange(value) {
        this.searchModel.periodEndDate = value;
        this.searchModel.periodEndDateFormatted = value ? this.ConvertToStringDateFormatFullLength(value) : null;
    }


    private onProcessingStatusChange(value) {
        this.searchModel.processStatus = value;
        this.searchModel.processingStatusData = this.getItemData(this.autoDataSource.processingStatusList, value, null);
    }

    private onDueDateClear() {
        this.searchModel.dueDate = null;
        this.searchModel.dueDateFormatted = null;
    }

    private onDueDateChange(value) {
        this.searchModel.dueDate = value;
        this.searchModel.dueDateFormatted = value ? this.ConvertToStringDateFormatFullLength(value) : null;
    }

    private onChangeFlaggedForASRType(value) {
        this.searchModel.selectedFlaggedForASRValue = value.itemValue;
        this.searchModel.selectedFlaggedForASRType = value;
    }

    private onLinkClicked(e) {
        if (e.column == "emailFileName") {
            this.isLoading = true;
            this.downloadS3File(e.dataItem.emailFileName, "asr_mail_save_location");
            this.isLoading = false;
        }
        if (e.column == "presentationStmt") {
            console.log(this.appsettingsData)
            this.isLoading = true;
            this.downLoadFile(e.dataItem.stmtExcelFileName, "PARStmtRepPath");
            this.isLoading = false;
        }

    }


    openFile(url) {
        var dt = new Date().toString();
        var URLToOpen = url + '?TimeStamp=' + dt;
        window.open(URLToOpen, 'New Window at:' + dt);
    }



    GridModel = [
        { field: 'jobId', title: 'Request', width: 50, filterable: false, hidden: true },
        { field: 'emailFileName', title: 'Email', width: 35, filterable: false, template: '<a href="javascript:void(0)" (click) = "onLinkClicked(dataItem)">{{dataItem.emailFileName}}</a>' },
        { field: 'flaggedForASR', title: 'Flagged For ASR', width: 85, filterable: false, template: '<input type="checkbox" [checked] = "dataItem.flaggedForASR" />' },
        /*{ field: 'contractGroup', title: 'Group Number', width: 80, filterable: true },*/
        { field: 'contractGroupDesc', title: 'Contract Group Desc', width: 125, filterable: true },
        { field: 'contractNumber', title: 'Contract Number', width: 80, filterable: true },
        { field: 'participantName', title: 'Participant', width: 120, filterable: true },
        { field: 'payeeName', title: 'Payee', width: 175, filterable: true },
        { field: 'periodEnd', title: 'Period', width: 75, filterable: true, filter: "date", format: "{0:MM/dd/yyyy}" },
        { field: 'dueDate', title: 'Due Date', width: 75, filterable: true, filter: "date", format: "{0:MM/dd/yyyy}" },
        { field: 'processingStatus', title: 'ASR Processing Status', width: 110, filterable: true },
        { field: 'failedRules', title: 'Failed Rules', width: 90, filterable: true },
        { field: 'paymentMethod', title: 'Payment Method', width: 100, filterable: true },
        { field: 'stmtCalculatedAmount', title: 'Stmt Amount', width: 100, filterable: true },
        { field: 'presentationStmt', title: 'Pres Stmt', width: 120, filterable: false, template: '<a href="javascript:void(0)" (click) = "onLinkClicked(dataItem)">{{dataItem.presentationStmt}}</a>' },
        { field: 'contractGroupStatus', title: 'Contract Group Status', width: 120, filterable: true },
        { field: 'assignedTo', title: 'Assigned To', width: 100, filterable: true }
    ]
}

class Entity {

    jobId: number;
    emailFilePath: string;
    emailFileLocation: string;
    emailFileName: string;
    flaggedForASR: boolean;
    groupId: number;
    contractGroup: string;
    contractGroupDesc: string;
    contractNumber: string;
    participantName: string;
    dayId: number;
    periodEnd: string;
    dueDate: string;
    processingStatusCd: number;
    processingStatus: string;
    failedRules: string;
    contractGroupStatus: string;
    assignedTo: string;
    paymentMethod: string;
    autoPymtAmount: number;
    stmtCalculatedAmount: number;
    presentationStmt: string;
    stmtExcelFileName: string;
}

class SearchModel {
    groupId: number;
    contractGroupName: string;

    periodStartDate: Date;
    periodStartDateFormatted: string;

    periodEndDate: Date = new Date();
    periodEndDateFormatted: string;

    processStatus: number;
    processingStatusData: string = "ALL";

    dueDate: Date;
    dueDateFormatted: string;

    selectedFlaggedForASRValue: string;
    selectedFlaggedForASRType: string;
}

class AutoDataSource {
    contractGroupList: Array<ItemData> = [];
    processingStatusList: Array<ItemDataInteger> = [];
    flaggedForASRList: Array<{ itemValue: string, itemData: string }> =
        [
            { itemValue: '2', itemData: 'All' }
            , { itemValue: '1', itemData: 'Flagged for ASR' }
            , { itemValue: '0', itemData: 'Not Flagged for ASR' }
        ];
}