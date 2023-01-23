import { Component, ViewContainerRef, Router, NgZone, ViewChild } from '../../angular.component';
import { DialogService } from "../../kendo.component";
import { BaseComponent, ItemData } from '../../common/base.component';
import { ParisDBService, AuthenticationService, AutocompleteService } from '../../../../providers/providers.component';
import { GlobalSettings } from '../../../config/global-settings';
import { ToastsManager, ToastOptions } from 'ng2-toastr/ng2-toastr';
import { ToasterType, ApiActionName, UserMessages, Formats } from '../../common/constants';

@Component({
    selector: 'batchrequestviewlog',
    templateUrl: './batchrequestviewlog.component.html',
    host: { '(window:resize)': 'onWindowResize($event)' }
})

export class BatchRequestListQueueViewLogComponent extends BaseComponent {
    private autoDataSource: AutoDataSource;
    @ViewChild('pdf') pdf;

    constructor(public _router: Router, public aservice: AuthenticationService, public _message: DialogService, public toastr: ToastsManager, public vcr: ViewContainerRef, public toastrOptions: ToastOptions, private globalSettings: GlobalSettings, public service: ParisDBService, private autoservice: AutocompleteService, public zone: NgZone) {
        super(_router, aservice, _message, toastr, vcr, toastrOptions, service);
        this.isLoading = true;
        this.entity = new Entity();
        this.autoDataSource = new AutoDataSource();
    }

    ngOnInit() {
        this.overrideActualAccessControl(true, true, true);
        this.setWindowAccessId(this.globalSettings);
        this.SetSpliterHeight(window.innerHeight);
        this.windowCurrentHeight = window.innerHeight;
        this.setEntity();
        this.fillAutoComplete();
        this.getGridData({ requestId: this.entity.requestId, lastFiftyIndicator: this.entity.lastFiftyIndicator, statementCode: this.entity.statementCode, showValidationIndicator: this.entity.showValidationIndicator });
    }

    ngDoCheck() {
        this.config.height = this.setGridViewHeight(50);
    }

    private setEntity() {
        this.searchModel = localStorage.getItem("batchReqListQueueMetaData") ? JSON.parse(localStorage.getItem("batchReqListQueueMetaData")) : null;
        if (!this.searchModel) {
            this.showMessage("Please select Batch");
            this.isLoading = false;
        }
        else {
            this.searchModel.dayDt = this.ConvertToStringDateFormatFullLength(new Date(this.searchModel.dayDt));
            this.entity.requestId = this.searchModel.requestId;
        }
    }

    private fillAutoComplete() {
        this.isLoading = true;
        this.autoservice.GetListItemData({ ItemData: 's', itemValue: this.entity.requestId, sortOrder: 1 }, ApiActionName.GetStatementList).subscribe(result => {
            this.autoDataSource.statementList = result.json();
            this.entity.selectedStatement = this.getFirstItemDataFromContainer(this.autoDataSource.statementList);
            this.entity.statementCode = this.getFirstItemValueFromContainer(this.autoDataSource.statementList);
            this.isLoading = false;
        }, errData => { this.isLoading = false; });
    }

    private onStatementChange(value) {
        this.entity.statementCode = value;
        this.entity.selectedStatement = this.getItemData(this.autoDataSource.statementList, value, null);
    }

    private onClickRetrieve() {
        this.setEntity();
        this.getGridData({ requestId: this.entity.requestId, lastFiftyIndicator: this.entity.lastFiftyIndicator, statementCode: this.entity.statementCode, showValidationIndicator: this.entity.showValidationIndicator });
    }

    postLoadGridData() {
        this.onClickBottom();
    }

    private onClickTop() {
        this.highlightedRows = [];
        this.highlightedRows.push(0);
        this.setGridScrollPosition();
    }

    private onClickBottom() {
        this.highlightedRows = [];
        this.highlightedRows.push(this.GridResult[this.GridResult.length - 1].myIndex);
        this.setGridScrollPosition();
    }

    private onClickBack() {
        this.globalSettings.currentScreen.routelink = "/participation/bat-req-list-queue";
        this.navigateToParentChildPage(this.globalSettings, this.zone);
    }

    private onClickViewStatus() {
        this.globalSettings.currentScreen.routelink = "/participation/bat-req-list-queue-view-status";
        this.navigateToParentChildPage(this.globalSettings, this.zone);
    }

    private onClickRefresh() {
        this.onClickRetrieve();
    }

    private onClickClear() {
        this.entity.lastFiftyIndicator = false;
        this.onStatementChange(null);
        this.onClickRetrieve();
    }

    private onClickReport() {
        this.pdf.saveAs('ListQueueViewLog.pdf');
    }

    public processGridResultBeforeLoadData() {
        if (this.GridResult)
            for (var i = 0; i < this.GridResult.length; i++) {
                this.GridResult[i]["processTimeFmt"] = this.getDateDifferenceInHHHMMSS(new Date(this.datePipe.transform(this.GridResult[i]["processTime"], Formats.DateTimeFormatMS)), (i < (this.GridResult.length - 1) ? new Date(this.datePipe.transform(this.GridResult[i + 1]["processTime"], Formats.DateTimeFormatMS)) : null));
            }
    }

    GridModel =
        [{ field: 'partName', title: 'Contract', width: 150, filterable: true, },
        { field: 'statementDesc', title: 'Statement', width: 300, filterable: true, },
        { field: 'iterationNumber', title: 'Iteration', width: 80, filterable: true, },
        { field: 'taskDesc', title: 'Task Decsription', width: 300, filterable: true, },
        { field: 'itemCode', title: 'Item', width: 80, filterable: true, },
        { field: 'processTimeFmt', title: 'Process Time', width: 80, filterable: true, },
        { field: 'createdTime', title: 'Created Time', width: 80, filterable: true, }];
}

class Entity {
    partName: string;
    statementDesc: string;
    stmtId: string;
    iterationNumber: number;
    taskDesc: string;
    itemCode: number;
    processTime: string;
    createdTime: string;
    displayTime: string;
    requestId: number;
    index: string;
    initializeIndex: Number;
    showAll: number;
    selectedStatement: string;
    lastFiftyIndicator: Boolean = true;
    showValidationIndicator: Boolean = false;
    statementCode: number;
}

class AutoDataSource {
    statementList: Array<ItemData>;
}