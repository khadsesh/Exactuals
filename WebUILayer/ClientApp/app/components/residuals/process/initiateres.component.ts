import { Component, ViewContainerRef, NgZone, Router } from '../../angular.component';
import { BaseComponent, ItemData } from '../../common/base.component';
import { ParisDBService, AuthenticationService, AutocompleteService, GlobalProdSearch } from '../../../../providers/providers.component';
import { GlobalSettings } from '../../../config/global-settings';
import { ToastsManager, ToastOptions } from 'ng2-toastr/ng2-toastr';
import { DialogService } from "../../kendo.component";
import { ApiActionName, UserMessages, ToasterType, Formats } from '../../common/constants';
import { forkJoin } from 'rxjs/observable/forkJoin';
import { Subscription } from "rxjs/Subscription";

@Component({
    selector: 'initiateres',
    templateUrl: './initiateres.component.html',
    host: { '(window:resize)': 'onWindowResize($event)' }
})
export class InitiateResComponent extends BaseComponent {
    private tempFlyoffRow: any;
    public autoDataSource: AutoDataSource;
    private subscriptions: Subscription[] = [];

    constructor(public _router: Router, public aservice: AuthenticationService, public _message: DialogService, public toastr: ToastsManager, public vcr: ViewContainerRef, public toastrOptions: ToastOptions, private globalSettings: GlobalSettings, public service: ParisDBService, private autoservice: AutocompleteService, public zone: NgZone, private globalProdSearch: GlobalProdSearch) {
        super(_router, aservice, _message, toastr, vcr, toastrOptions, service);
        this.isLoading = true;
        this.autoDataSource = new AutoDataSource();
        this.searchModel = new SearchModel();
        this.entity = new Entity();
    }

    ngOnInit() {
        this.setWindowAccessId(this.globalSettings);
        this.SetSpliterHeight(window.innerHeight);
        this.windowCurrentHeight = window.innerHeight;
        this.fillAutocomplete();
        if (localStorage.getItem("process-initiate-add-success")) {
            localStorage.removeItem("process-initiate-add-success");
            this.showToastrMessage('Record Created Successfully', '', ToasterType.Success);
        }
    }

    ngDoCheck() {
        this.zone.runOutsideAngular(() => {
            this.config.height = this.setGridViewHeight(50);
        });
    }

    ngOnDestroy() {
        this.globalProdSearch.singleClickRowSelected.observers = [];
        this.globalProdSearch.doubleClickRowSelected.observers = [];
    }

    public toggleAdvanceSearch() {
        this.SetSpliterHeight(this.windowCurrentHeight);
        this.searchModel.showAdvancedSearch = this.togglePanel.showAdvancedSearch;
    }

    private fillAutocomplete() {
        forkJoin([this.autoservice.GetListItemData({ Sort: 1 }, ApiActionName.GetTVReportGroupList),
        this.autoservice.GetListItemData({ ItemData: 'res_req_trigger', itemValue: 1, SortOrder: 1 }, ApiActionName.GetMarketSystemCodeDescriptionList),
        this.autoservice.GetListItemData({ Sort: 1 }, ApiActionName.GetInitiatedByList),
        this.service.GetData({ winTagId: this.buttonPanelAccess.windowTag }, "SharedServices", "CheckScreenAccess"),
        this.service.GetData({}, "SharedServices", "GetLoggedInUser")
        ]).subscribe(results => {
            this.autoDataSource.reportingGroupList = results[0].json();
            this.autoDataSource.requestTriggerList = results[1].json();
            this.autoDataSource.initiatedByList = results[2].json();
            this.entity.checkAccess = results[3].json().message.status ? results[3].json().message.outParam[0].paramValue : 'N';
            this.entity.currentUser = results[4].json().entity.userId;
            if (localStorage.getItem("ResInitBatchDetailBackButton")) {
                localStorage.removeItem("ResInitBatchDetailBackButton");
                this.searchModel = JSON.parse(localStorage.getItem('ResInitBatchDetailSearchdata'));
                localStorage.removeItem("ResInitBatchDetailSearchdata");
                if (this.searchModel.dayId) 
                    this.onChangeDate(new Date(this.searchModel.dayId), 'periodEnd');
                if (this.searchModel.reportingDate)
                    this.onChangeDate(new Date(this.searchModel.reportingDate), 'reportingDate');
                if (this.searchModel.fromDate)
                    this.onChangeDate(new Date(this.searchModel.fromDate), 'dateInitiatedFrom');
                if (this.searchModel.toDate)
                    this.onChangeDate(new Date(this.searchModel.toDate), 'dateInitiatedTo');
                if (this.searchModel.showAdvancedSearch)
                    this.togglePanel.showAdvancedSearch = this.searchModel.showAdvancedSearch;
            }
            else {
                this.setDefaultAutocomplete();
                this.onChangeAutoComplete(null, 'initiatedBy');
                this.onChangeDate(this.searchModel.fromDate, 'dateInitiatedFrom');
                this.onChangeDate(this.searchModel.toDate, 'dateInitiatedTo');
            }
            this.onClickSearch();
          //  this.isLoading = false;
        }, errData => { this.isLoading = false });
    }

    private setDefaultAutocomplete() {
        this.onChangeAutoComplete(this.getItemFromContainer(this.autoDataSource.reportingGroupList, null, false), 'reportingGroup');
        this.onChangeAutoComplete(null, 'requestTrigger');
        this.onChangeAutoComplete('X', 'processMode');
        this.onChangeAutoComplete('X', 'revenue');
    }

    public onChangeAutoComplete(value, mode: string) {
        switch (mode) {
            case "reportingGroup":
                this.searchModel.reportGroupCode = value.itemValue;
                this.searchModel.reportGroupDesc = value;
                break;
            case "requestTrigger":
                this.searchModel.requestTriggerCode = value ? value : null;
                this.searchModel.requestTriggerDesc = this.getItemData(this.autoDataSource.requestTriggerList, value, null);
                break;
            case "processMode":
                this.searchModel.processCode = value ? value : 'X';
                this.searchModel.processDesc = this.getItemData(this.autoDataSource.processModeList, value, null);
                break;
            case "initiatedBy":
                this.searchModel.createdby = value ? value : null;
                this.searchModel.createdbyDesc = this.getItemData(this.autoDataSource.initiatedByList, value, null) ? this.getItemData(this.autoDataSource.initiatedByList, value, null) : 'All';
                this.searchModel.createdby = this.searchModel.createdbyDesc == 'All' ? null : value;
                break;
            case "revenue":
                this.searchModel.revenueUsageCode = value ? value : 'X';
                this.searchModel.revenueUsageDesc = this.getItemData(this.autoDataSource.revenueUsageList, value, null);
                break;
            default:
                break;
        }
    }

    public openFlyoffSearch() {
        this.subscriptions = [];
        this.subscriptions.push(this.globalProdSearch.singleClickRowSelected.subscribe(row => {
            this.tempFlyoffRow = { dataItem: row };
            this.onFlyOffOk();
        }));
        this.subscriptions.push(this.globalProdSearch.doubleClickRowSelected.subscribe(row => {
            this.ondblClickflyoff(row);
        }));
        this.subscriptions.push(this.globalProdSearch.closeSearch.subscribe(row => {
            this.subscriptions.forEach(subscription => subscription.unsubscribe());
        }));
        this.globalProdSearch.openGlobalProdSearch(true);
    }

    public postClearFlyOffSearch(source) {
        this.searchModel.productId = this.searchModel.productTitle = null;
    }

    public onClickflyoff(e) {
        this.tempFlyoffRow = e;
    }

    public ondblClickflyoff(e) {
        this.searchModel.productId = e.dataItem.productId;
        this.searchModel.productTitle = e.dataItem.mpmNumber + ' - ' + e.dataItem.productTitle;
        this.updateProductLocalStorage(e);
        this.closeSearch();
    }

    public closeSearch() {
        this.globalProdSearch.openGlobalProdSearch(false);
        setTimeout(() => { this.setFocusAfterValidation('product', 'HTML') });
        this.subscriptions.forEach(subscription => subscription.unsubscribe());
        this.tempFlyoffRow = null;
    }

    public onFlyOffOk() {
        if (!this.tempFlyoffRow) {
            this.showMessage(UserMessages.okselectRecord);
            return;
        }
        this.ondblClickflyoff(this.tempFlyoffRow);
    }

    public onClearDate(mode: string) {
        switch (mode) {
            case "periodEnd":
                this.searchModel.dayIdFormatted = this.searchModel.dayId = this.searchModel.periodEndingFormatted = null;
                break;
            case "dateInitiatedFrom":
                this.searchModel.fromDate = this.searchModel.fromDateFormatted = null;
                break;
            case "dateInitiatedTo":
                this.searchModel.toDate = this.searchModel.toDateFormatted = null;
                break;
            case "reportingDate":
                this.searchModel.reportingDate = this.searchModel.reportingDateFormatted = null;
                break;
            default:
                break;
        }
    }

    public onChangeDate(value, mode: string) {
        switch (mode) {
            case "periodEnd":
                this.searchModel.dayId = value;
                this.searchModel.periodEndingFormatted = value ? this.ConvertToStringDateFormatFullLength(value) : null;
                this.searchModel.dayIdFormatted = value ? this.convertDateToYYYYMMDDFormat(value) : null;
                break;
            case "dateInitiatedFrom":
                this.searchModel.fromDate = value;
                this.searchModel.fromDateFormatted = value ? this.ConvertToStringDateFormatFullLength(value) : null;
                break;
            case "dateInitiatedTo":
                this.searchModel.toDate = value;
                this.searchModel.toDateFormatted = value ? this.ConvertToStringDateFormatFullLength(value) : null;
                break;
            case "reportingDate":
                this.searchModel.reportingDate = value;
                this.searchModel.reportingDateFormatted = value ? this.ConvertToStringDateFormatFullLength(value) : null;
                break;
            default:
                break;
        }
    }

    public preLoadGridData() {
        this.GridResult.forEach((d) => {
            if (d.initiatedDate != null)
                d.initiatedDateFormatted = new Date(this.datePipe.transform(d.initiatedDate, Formats.DateFormat));
            if (d.periodEnding != null)
                d.periodEndingFormatted = new Date(this.datePipe.transform(d.periodEnding, Formats.DateFormat));
            if (d.reportingDate != null)
                d.reportingDateFormatted = new Date(this.datePipe.transform(d.reportingDate, Formats.DateFormat));
            if (d.completedDate != null)
                d.completedDateFormatted = new Date(this.datePipe.transform(d.completedDate, Formats.DateFormat));
            d.historicalIndicator = d.historicalIndicator == 1 ? 'Yes' : 'No';
            d.oneThirdHouseholdIndicator = d.oneThirdHouseholdIndicator == 1 ? 'Yes' : 'No';
        });
    }

    public onChangeAllDates(allDatesChecked) {
        this.onChangeDate(allDatesChecked ? null : new Date(), 'dateInitiatedFrom');
        this.onChangeDate(allDatesChecked ? null : new Date(), 'dateInitiatedTo');
    }

    private validateSearch() {
        if (!this.validateDate(this.searchModel.periodEndingFormatted)) {
            if (this.searchModel.periodEndingFormatted == Formats.DatePlaceHolder)
                this.onChangeDate(null, "periodEnd");
            else {
                this.showMessage("Invalid Period End").subscribe(result => {
                    this.setFocusAfterValidation("periodEnd");
                });
                return false;
            }
        }
        if (!this.validateDate(this.searchModel.fromDateFormatted)) {
            if (this.searchModel.fromDateFormatted == Formats.DatePlaceHolder)
                this.onChangeDate(null, "dateInitiatedFrom");
            else {
                this.showMessage("Invalid Date Initiated From").subscribe(result => {
                    this.setFocusAfterValidation("dateInitiatedFrom");
                });
                return false;
            }
        }
        if (!this.validateDate(this.searchModel.toDateFormatted)) {
            if (this.searchModel.toDateFormatted == Formats.DatePlaceHolder)
                this.onChangeDate(null, "dateInitiatedTo");
            else {
                this.showMessage("Invalid Date Initiated To").subscribe(result => {
                    this.setFocusAfterValidation("dateInitiatedTo");
                });
                return false;
            }
        }
        if (!this.validateDate(this.searchModel.reportingDateFormatted)) {
            if (this.searchModel.reportingDateFormatted == Formats.DatePlaceHolder)
                this.onChangeDate(null, "reportingDate");
            else {
                this.showMessage("Invalid Reporting Date").subscribe(result => {
                    this.setFocusAfterValidation("reportingDate");
                });
                return false;
            }
        }
        if (this.searchModel.fromDateFormatted && !this.isValidDateRange("Date Initiated From", this.searchModel.fromDate))
            return false;
        if (this.searchModel.toDateFormatted && !this.isValidDateRange("Date Initiated To", this.searchModel.toDate))
            return false;
        if (this.searchModel.fromDate && this.searchModel.toDate && this.searchModel.toDate < this.searchModel.fromDate) {
            this.showMessage("Received To should be greater than or equal to Received From").subscribe(result => {
                this.setFocusAfterValidation("dateInitiatedTo");
            });
            return false;
        }
        if (this.searchModel.dayId && !this.isValidDateRange("Period End", this.searchModel.dayId))
            return false;
        if (this.searchModel.dayId && !this.validateLastDayOfMonth(this.searchModel.dayId, "periodEnd"))
            return false;
        if (this.searchModel.reportingDateFormatted && !this.isValidDateRange("Reporting Date", this.searchModel.reportingDate))
            return false;
        return true;
    }

    public onClickSearch() {
        if (this.validateSearch()) {
            this.searchModel.gridIndicator = 'ProcessInitiate';
            this.getGridData(this.searchModel);
        }
    }

    public onClickBatchDetail() {
        if (!this.selectedRow) {
            this.showMessage("Please select a Batch");
            return;
        }
        localStorage.setItem('ResInitBatchDetailMetadata', JSON.stringify({
            batchId: this.selectedRow.dataItem.batchId, requestId: this.selectedRow.dataItem.requestId, initiatedBy: this.selectedRow.dataItem.initiatedBy, periodEnding: this.selectedRow.dataItem.periodEnding, initiatedDate: this.selectedRow.dataItem.initiatedDate, runNumber: this.selectedRow.dataItem.runNumber, versionId: this.selectedRow.dataItem.versionId
        }));
        localStorage.setItem('ResInitBatchDetailSearchdata', JSON.stringify(this.searchModel));
        this.globalSettings.currentScreen.routelink = "/residuals/process/intiate-batchdetail";
        this.navigateToParentChildPage(this.globalSettings, this.zone);
    }

    public onClickPriority() {
        if (!this.selectedRow) {
            this.showMessage("Please select a Batch");
            return;
        }
        if (this.selectedRow.dataItem.processStatus != "PENDING")
            this.showMessage('Please select batch that is in "PENDING" status only.');
        else {
            this.isLoading = true;
            this.service.InsertUpdateData({ batchId: this.entity.batchId }, this.controllerName).subscribe(result => {
                this.message = result.json();
                if (this.message.status) {
                    this.showToastrMessage(this.message.lastUserMessage, '', ToasterType.Success);
                    this.searchModel.gridIndicator = 'ProcessInitiate';
                    this.getGridData(this.searchModel);
                }
                else {
                    this.isLoading = false;
                    this.showMessage(this.message.lastUserMessage, UserMessages.showMessageTitle, this.message.userMessages);
                }
            }, errData => { this.isLoading = false });
        }
    }

    public onClickReset() {
        this.searchModel = {};
        this.setDefaultAutocomplete();
        this.onChangeAutoComplete(null, 'initiatedBy');
        this.onChangeAllDates(false);
        this.gridData = null;
        this.GridResult = null;
        this.selectedRow = null;
    }

    public onSelectGridRow(e) {
        this.selectedRow = e;
    }

    public onDoubleClickGridRow(e) {
        this.onSelectGridRow(e);
    }

    public onClickDelete() {
        this.mode = UserMessages.PageModeDelete;
        if (!this.selectedRow) {
            this.showMessage("Please select a batch to delete");
            return;
        }
        if (this.selectedRow.dataItem.processStatus != "PENDING")
            this.showMessage('Cannot delete the Batch unless the batch Status is \"Pending\"');
        else {
            this.showConfirmation('Are you sure you want to delete the Batch').subscribe(result => {
                this.confirmResult = result;
                if (this.confirmResult.value) {
                    this.isLoading = true;
                    this.service.DeleteByEntity({ batchId: this.entity.batchId }, this.controllerName).subscribe(result => {
                        this.message = result.json();
                        if (this.message.status)
                            this.showToastrMessage(this.message.lastUserMessage, '', ToasterType.Success);
                        else
                            this.showMessage(this.message.lastUserMessage, UserMessages.showMessageTitle, this.message.userMessages);
                        this.isLoading = false;
                    }, function (error) { this.isLoading = false; });
                }
            });
        }
    }

    public onClickAdd() {
        this.globalSettings.currentScreen.routelink = "/residuals/process/initiate-add";
        this.navigateToParentChildPage(this.globalSettings, this.zone);
    }

    GridModel = [{ field: 'initiatedDateFormatted', title: 'Initiated On', width: 100, filterable: true, filter: "date", format: "{0:MM/dd/yyyy}" },
    { field: 'series', title: 'Series / Title', width: 100, filterable: true },
    { field: 'season', title: 'Season', width: 100, filterable: true },
    { field: 'pictureNumber', title: 'MPM Number', width: 120, filterable: true },
    { field: 'productTitle', title: 'Title', width: 100, filterable: true },
    { field: 'periodEndingFormatted', title: 'Period', width: 100, filterable: true, filter: "date", format: "{0:MM/dd/yyyy}" },
    { field: 'reportingDateFormatted', title: 'Reporting Date', width: 100, filterable: true, filter: "date", format: "{0:MM/dd/yyyy}" },
    { field: 'versionId', title: 'Version', width: 50, filterable: true },
    { field: 'runNumber', title: 'Run', width: 50, filterable: true },
    { field: 'exhibitionYear', title: 'Exhibition Year', width: 50, filterable: true },
    { field: 'windowNumber', title: 'Window #', width: 70, filterable: true },
    { field: 'levelNumber', title: 'Level #', width: 70, filterable: true },
    { field: 'referenceDayId', title: 'Ref. Day Id', width: 80, filterable: true },
    { field: 'historicalIndicator', title: 'Hist', width: 50, filterable: true },
    { field: 'priorityIndicator', title: 'Priority', width: 60, filterable: true },
    { field: 'processStatus', title: 'Status', width: 150, filterable: true },
    { field: 'errorCount', title: 'Err Cnt', width: 70, filterable: true },
    { field: 'completedDateFormatted', title: 'Completed', width: 100, filterable: true, filter: "date", format: "{0:MM/dd/yyyy}" },
    { field: 'r2MGroup', title: 'R2M Group', width: 100, filterable: true },
    { field: 'initiatedBy', title: 'Initiated By', width: 120, filterable: true },
    { field: 'requestId', title: 'Request', width: 70, filterable: true },
    { field: 'batchId', title: 'Batch', width: 70, filterable: true },
    { field: 'requestTrigger', title: 'Trigger', width: 100, filterable: true },
    { field: 'preparer', title: 'Analyst', width: 130, filterable: true },
    { field: 'processingMode', title: 'Processing Mode', width: 80, filterable: true },
    { field: 'processTime', title: 'Processing Time', width: 120, filterable: true },
    { field: 'oneThirdHouseholdIndicator', title: '1/3 HH', width: 50, filterable: true },
    { field: 'calculationType', title: 'Calc Type', width: 100, filterable: true }];
}

class SearchModel {
    fromDate: Date = new Date();
    toDate: Date = new Date();
}

class AutoDataSource {
    reportingGroupList: Array<ItemData> = [];
    requestTriggerList: Array<ItemData> = [];
    initiatedByList: Array<ItemData> = [];
    processModeList: Array<{ itemValue: string, itemData: string }> = [{ itemValue: 'X', itemData: 'All' },
    { itemValue: '1', itemData: 'Immediate' },
    { itemValue: '2', itemData: 'Overnight' },
    { itemValue: '3', itemData: 'Weekend' }];
    revenueUsageList: Array<{ itemValue: string, itemData: string }> = [{ itemValue: 'X', itemData: 'All' },
    { itemValue: 'R', itemData: 'Revenue Based' },
    { itemValue: 'U', itemData: 'Usage Based' }];
}

class Entity {
    batchReqMode: number = 0;
    checkAccess: string = 'N';
}