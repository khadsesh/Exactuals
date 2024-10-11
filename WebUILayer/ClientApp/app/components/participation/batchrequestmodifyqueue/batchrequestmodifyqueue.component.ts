import { Component, ViewContainerRef, Router, ViewChild } from '../../angular.component';
import { DialogService } from '../../kendo.component';
import { BaseComponent, ItemData, ItemDataInteger } from '../../common/base.component';
import { ParisDBService, AuthenticationService, AutocompleteService, FlyOffSearchService, GlobalProdSearch } from '../../../../providers/providers.component';
import { GlobalSettings } from '../../../config/global-settings';
import { ToastsManager, ToastOptions } from 'ng2-toastr/ng2-toastr';
import { ApiActionName, UserMessages, Formats, ActionFlags, ToasterType } from '../../common/constants';
import { forkJoin } from 'rxjs/observable/forkJoin';

@Component({
    selector: 'batchrequestmodifyqueue',
    templateUrl: './batchrequestmodifyqueue.component.html',
    host: { '(window:resize)': 'onWindowResize($event)' }
})

export class BatchRequestModifyQueueComponent extends BaseComponent {
    private flyOffMode: string = '';
    private tempFlyoffRow: any;
    private autoDataSource: AutoDataSource;
    private mySelection: Object[] = [];
    private isOpenedAssignUserPriorityDlg: any = false;

    constructor(public _router: Router, public aservice: AuthenticationService, public _message: DialogService, public toastr: ToastsManager, public vcr: ViewContainerRef, public toastrOptions: ToastOptions, private globalSettings: GlobalSettings, public service: ParisDBService, private autoservice: AutocompleteService, public fservice: FlyOffSearchService, private globalProdSearch: GlobalProdSearch) {
        super(_router, aservice, _message, toastr, vcr, toastrOptions, service);
        this.isLoading = true;
        this.autoDataSource = new AutoDataSource();
        this.entity = new Entity();
        this.searchModel = new SearchModel();
        this.globalProdSearch.singleClickRowSelected.subscribe(row => {
            this.tempFlyoffRow = { dataItem: row };
            this.onFlyOffOk();
        });
        this.globalProdSearch.doubleClickRowSelected.subscribe(row => {
            this.ondblClickflyoff(row);
        });
    }

    ngOnInit() {
        this.overrideActualAccessControl(true, true, true);
        this.setWindowAccessId(this.globalSettings);
        this.SetSpliterHeight(window.innerHeight);
        this.config.selectable.mode = 'multiple';
        this.fillAutoComplete();
    }

    ngDoCheck() {
        this.config.height = this.setGridViewHeight(50);
    }

    private fillAutoComplete() {
        this.autoDataSource = new AutoDataSource();
        this.isLoading = true;
        forkJoin([
            this.autoservice.GetListItemData({ ItemData: 'DEPT', ItemValue: 1 }, ApiActionName.GetSystemCodeListCommonCode),
            this.autoservice.GetListItemData({ itemData: 'PART_BATCH_STATUS', ItemValue: 1 }, ApiActionName.GetSystemCodeListCommonCode),
            this.fservice.SearchSupervisor({ FirstName: '%', DepartmentId: 0 })
        ]
        ).subscribe(results => {
            this.autoDataSource.department.push({ itemValue: null, itemData: 'All' });
            this.autoDataSource.processingStatus.push({ itemValue: null, itemData: 'All' });
            this.autoDataSource.user.push({ itemValue: null, itemData: 'All' });
            this.autoDataSource.processMode.push({ itemValue: null, itemData: 'All' });

            let depData = results[0].json();
            depData.forEach(d => {
                if (d.itemData.indexOf("PARTICIPATIONS") > -1)
                    this.autoDataSource.department.push(d);
            });
            let processingStatusData = results[1].json();
            processingStatusData.forEach(d => {
                if (d.itemData.indexOf("ON_HOLD") > -1 || d.itemData.indexOf("READY_TO_PROCESS") > -1 || d.itemData.indexOf("PENDING") == 0)
                    this.autoDataSource.processingStatus.push(d);
            });
            let userData = results[2].json().entityList;
            userData.forEach(d => this.autoDataSource.user.push({ itemValue: d.userId, itemData: d.userId }));
            this.autoDataSource.processMode.push({ itemValue: 0, itemData: 'Immediate' });
            this.autoDataSource.processMode.push({ itemValue: 1, itemData: 'Overnight' });
            this.autoDataSource.processMode.push({ itemValue: 2, itemData: 'Weekend' });
            this.searchModel.deptartmentCode = this.getItemValue(this.autoDataSource.department, this.searchModel.departmentData, null);
            this.searchModel.userId = this.entity.userIdUpdPriority = this.getItemValue(this.autoDataSource.user, this.searchModel.userData, null);
            this.searchModel.processStatus = this.getItemValue(this.autoDataSource.processingStatus, this.searchModel.processingStatusData, null);
            this.searchModel.processMode = this.getItemValue(this.autoDataSource.processMode, this.searchModel.processModeData, null);
            this.getGridData(this.searchModel);
        }, errData => { this.isLoading = false });
    }

    private onMultiselect(selectedItems) {
        this.mySelection = selectedItems;
    }

    private onClickSearch() {
        if (this.searchModel.requestDate && !this.isValidDateRange("Request Date", this.searchModel.requestDate))
            return;
        if (this.searchModel.periodEndDate) {
            this.isLoading = true;
            this.service.GetData({ IsValidDate: this.searchModel.periodEndDate }, "SharedServices", "GetDateValidationResult").subscribe(result => {
                if (result.json().entity) {
                    this.mySelection = [];
                    this.getGridData(this.searchModel);
                }
                else {
                    this.isLoading = false;
                    this.showMessage("Please enter a valid Period").subscribe(result => {
                        this.setFocusAfterValidation("periodEndDate");
                    });
                    return;
                }
            }, errData => { this.isLoading = false; });
        }
        else {
            this.mySelection = [];
            this.getGridData(this.searchModel);
        }
    }

    private onClickReset() {
        this.postClearFlyOffSearch('contractgroup');
        this.postClearFlyOffSearch('product');
    }

    public postClearFlyOffSearch(source) {
        switch (source) {
            case "contractgroup":
                this.searchModel.groupId = this.searchModel.contractGroupName = null;
                break;
            case "product":
                this.searchModel.productId = this.searchModel.productTitle = null;
                break;
            default: break;
        }
    }

    private onDepartmentChange(value) {
        this.searchModel.departmentData = this.getItemData(this.autoDataSource.department, value, null);
        this.searchModel.deptartmentCode = value;
    }

    private onProcessingStatusChange(value) {
        this.searchModel.processingStatusData = this.getItemData(this.autoDataSource.processingStatus, value, null);
        this.searchModel.processStatus = value;
        this.searchModel.displayAll = this.searchModel.processStatus == null ? 2 : 0;
    }

    private onUserChange(value) {
        this.searchModel.userData = this.getItemData(this.autoDataSource.user, value, null);
        this.searchModel.userId = value;
    }

    private onProcessModeChange(value) {
        this.searchModel.processModeData = this.getItemData(this.autoDataSource.processMode, value, null);
        this.searchModel.processMode = value;
    }

    private openFlyoffSearch(mode) {
        this.flyOffMode = mode;
        if (mode == 'product')
            this.globalProdSearch.openGlobalProdSearch(true);
    }

    private closeSearch() {
        this.flyOffMode = "";
        this.tempFlyoffRow = null;
    }

    private onClickFlyoffRow(e) {
        this.tempFlyoffRow = e;
    }

    private ondblClickflyoff(e) {
        switch (this.flyOffMode) {
            case "contractgroup":
                this.searchModel.groupId = e.dataItem.contractGroupId;
                this.searchModel.contractGroupName = e.dataItem.contractGroupName;
                break;
            case "product":
                this.searchModel.productId = e.dataItem.productId;
                this.searchModel.productTitle = e.dataItem.productTitle;
                this.globalProdSearch.openGlobalProdSearch(false);
                break;
            default: break;
        }
        this.getInputfocusElem();
        this.closeSearch();
    }

    private onFlyOffOk() {
        if (!this.tempFlyoffRow) {
            this.showMessage(UserMessages.okselectRecord);
            return;
        }
        this.ondblClickflyoff(this.tempFlyoffRow);
    }
       

    private onRequestDateChange(value) {
        this.searchModel.requestDate = value;
        this.searchModel.requestDateId = value ? this.ConvertToStringDateFormatFullLength(value) : null;
    }

    private onRequestDateClear() {
        this.searchModel.requestDate = this.searchModel.requestDateId = null;
    }

    private onPeriodDateChange(value) {
        this.searchModel.periodEndDate = value;
        this.searchModel.dayId = value ? this.ConvertToStringDateFormatFullLength(value) : null;
    }

    private onPeriodDateClear() {
        this.searchModel.periodEndDate = this.searchModel.dayId = null;
    }

    public processGridResultBeforeLoadData() {
        if (this.GridResult)
            this.GridResult.forEach((d) => {
                if (d.dayDt != null)
                    d.dayDt = new Date(this.datePipe.transform(d.dayDt, Formats.DateFormat));
                if (d.createdDate != null)
                    d.createdDate = new Date(this.datePipe.transform(d.createdDate, Formats.DateTimeFormat));
            });
    }

    private onClickButtonAction(mode) {
        if (mode == "User Priority") {
            this.entity = new Entity();
            this.isOpenedAssignUserPriorityDlg = true;
        }
        else {
            if (!this.mySelection || this.mySelection.length == 0) {
                this.showMessage(mode == "Delete Batch" ? 'Please select a batch to delete.' : (mode == "Hold Release" ? 'Please select atleast one batch.' : 'Please select a batch request'));
                return;
            }
            switch (mode) {
                case "Delete Batch":
                    this.searchModel.holdIndicator = 2;
                    this.onClickSave(mode);
                    break;
                case "Hold Release":
                    this.searchModel.holdIndicator = 1;
                    this.onClickSave(mode);
                    break;
                case "Resequence":
                    this.onClickSave(mode);
                    break;
                default: break;
            }
        }
    }

    private closeDlg() {
        this.isOpenedAssignUserPriorityDlg = false;
    }

    private onClickSave(mode) {
        if (mode == "User Priority") {
            this.onClickSaveRecord({ Flag: ActionFlags.Update, mode: 'UserPriority', userId: this.entity.userIdUpdPriority, priority: this.entity.updPriority });
        }
        else if (mode == "Resequence") {
            let positionStr = "";
            let requestListStr = "";
            if (this.gridData.data.length > 1) {
                var datasourcedata = this.gridData.data;
                let RowNumber: number = 0;
                for (var i = 0; i < this.gridData.data.length; i++) {
                    RowNumber = i + 1;
                    if (i == datasourcedata.length - 1) {
                        positionStr = positionStr + RowNumber + '=' + (datasourcedata[i].myIndex + 1);
                        requestListStr = requestListStr + datasourcedata.find(d => d.myIndex == i).requestId + '=' + datasourcedata[i].requestId
                    }
                    else {
                        positionStr = positionStr + RowNumber + '=' + (datasourcedata[i].myIndex + 1) + '|';
                        requestListStr = requestListStr + datasourcedata.find(d => d.myIndex == i).requestId + '=' + datasourcedata[i].requestId + "|";
                    }
                }
            }
            this.onClickSaveRecord({ Flag: ActionFlags.Update, mode: 'Resequence', positionStr: positionStr, requestListStr: requestListStr });
        }
        else {
            let reqStr = "";
            this.mySelection.forEach(d => { let detail = d as SearchModel; reqStr = reqStr + detail.requestId + "|"; });
            this.onClickSaveRecord({ Flag: ActionFlags.Update, requestListStr: reqStr, processMode: 0, holdIndicator: this.searchModel.holdIndicator, residualsCalcIndicator: 0, hVactivityCalcIndicator: 0, childProdIndicator: 0, costReconRptIndicator: 0, drilldownRptIndicator: 0 });
        }
    }

    public postInsertUpdateGrid() {
        this.isOpenedAssignUserPriorityDlg = false;
        this.onClickSearch();
    }

    private onUserChangeUpdPriority(value) {
        this.entity.userDataUpdPriority = this.getItemData(this.autoDataSource.user, value, null);
        this.entity.userIdUpdPriority = value;
    }

    public onClickSaveRecord(updateEntity) {
        this.service.InsertUpdateData(updateEntity, this.controllerName).subscribe(result => {
            this.message = result.json();
            this.disableSaveButton = false;
            if (this.message.status)
            {
                this.showToastrMessage(this.message.lastUserMessage, '', ToasterType.Success);
                this.closeDlg();
            }
            else
                this.showMessage(this.message.lastUserMessage, UserMessages.showMessageTitle, this.message.userMessages);
            this.isLoading = false;
        },
            function (error) { this.isLoading = false; });
    }

    public onChangeContractGroup(value) {
        this.searchModel.groupId = value ? value : null;
        this.searchModel.contractGroupName = this.getItemData(this.autoDataSource.contractGroupList, value, null);
    }

    public onFilterContractGroup(value) {
        if (value.trim().length >= 2) {
            this.searchModel.contractGroupName = value.trim();
            this.autoservice.GetListItemData({ itemData: this.searchModel.contractGroupName }, ApiActionName.GetPrintStmtContractGroupList).subscribe(result => {
                this.autoDataSource.contractGroupList = result.json();
            }, errData => { this.isLoading = false; });
        }
    }   

    GridModel = [
        { field: 'requestPriority', title: 'Priority', width: 50, filterable: true },
        { field: 'position', title: 'Pos', width: 30, filterable: true },
        { field: 'requestIdFormat', title: 'Request', width: 55, filterable: true },
        { field: 'processMode', title: 'Mode', width: 40, filterable: true },
        { field: 'title', title: 'Contract group or Product', width: 160, filterable: true },
        { field: 'dayDt', title: 'Period', width: 85, filterable: true, filter: "date", format: "{0:MM/dd/yyyy}" },
        { field: 'createdDate', title: 'Request Date / Time', width: 160, filterable: true, filter: "date", format: "{0:MM/dd/yyyy HH:mm:ss}" },
        { field: 'createdby', title: 'User', width: 65, filterable: true },
        { field: 'statusDesc', title: 'Processing Status', width: 120, filterable: true }]
}

class SearchModel {
    requestId: number;
    departmentData = "TH PARTICIPATIONS";
    processingStatusData = "All";
    userData = "All";
    processModeData = "All";
    displayAll: number = 2;
    Flag: any = ActionFlags.Update;
}

class Entity {
    updPriority: number = 10;
    userDataUpdPriority = "All";
}

class AutoDataSource {
    department: Array<ItemDataInteger> = [];
    processingStatus: Array<ItemDataInteger> = [];
    user: Array<ItemDataInteger> = [];
    processMode: Array<ItemDataInteger> = [];
    contractGroupList: Array<ItemData> = [];
}