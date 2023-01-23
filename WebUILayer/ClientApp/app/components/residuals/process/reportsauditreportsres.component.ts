import { Component, ViewContainerRef, NgZone, Router } from '../../angular.component';
import { BaseComponent, ItemData } from '../../common/base.component';
import { ParisDBService, AuthenticationService, AutocompleteService, GlobalProdSearch } from '../../../../providers/providers.component';
import { GlobalSettings } from '../../../config/global-settings';
import { ToastsManager, ToastOptions } from 'ng2-toastr/ng2-toastr';
import { DialogService } from "../../kendo.component";
import { ApiActionName, UserMessages, Formats, AppsettingsModel } from '../../common/constants';
import { forkJoin } from 'rxjs/observable/forkJoin';

@Component({
    selector: 'reportsauditreportsres',
    templateUrl: './reportsauditreportsres.component.html',
    host: { '(window:resize)': 'onWindowResize($event)' }
})
export class ReportsAuditReportsResComponent extends BaseComponent {
    public tempFlyoffRow: any;
    public mySelection: any = [];
    public adjustmentReportIndicator: boolean = false;
    public revenueReportIndicator: boolean = false;
    public calcReportIndicator: boolean = false;
    public generate: boolean = false;
    public recipientTypeList: Array<ItemData>;
    public reportsList: Array<{ itemValue: string, itemData: string }> = [{ itemValue: '0', itemData: 'All' }, { itemValue: 'ADJ', itemData: 'Adjustments' },
    { itemValue: 'REV', itemData: 'Revenue and Expense' }, { itemValue: 'CIV', itemData: 'Calculation Item Code Value' }];
    public productTypeList: Array<{ itemValue: string, itemData: string }> = [{ itemValue: 'FF', itemData: 'Theatrical' },
    { itemValue: 'TVMOW', itemData: 'TV-Non Episodic' }, { itemValue: 'TVSER', itemData: 'TV-Episodic' }];
    public selectedMenuValue: any;
    private appsettingsData = new AppsettingsModel();

    constructor(public _router: Router, public aservice: AuthenticationService, public _message: DialogService, public toastr: ToastsManager, public vcr: ViewContainerRef, public toastrOptions: ToastOptions, private globalSettings: GlobalSettings, public service: ParisDBService, private autoservice: AutocompleteService, public zone: NgZone, private globalProdSearch: GlobalProdSearch) {
        super(_router, aservice, _message, toastr, vcr, toastrOptions, service);
        this.isLoading = true;
        this.searchModel = new SearchModel();
        this.entity = new Entity();
        this.selectedMenuValue = { itemData: "Audit Reports", itemValue: "/residuals/process/reports-audit-reports" };
        this.globalProdSearch.singleClickRowSelected.subscribe(row => {
            this.tempFlyoffRow = { dataItem: row };
            this.onFlyOffOk();
        });
        this.globalProdSearch.doubleClickRowSelected.subscribe(row => {
            this.ondblClickflyoff(row);
        });
    }

    ngOnInit() {
        this.setWindowAccessId(this.globalSettings);
        this.SetSpliterHeight(window.innerHeight);
        this.windowCurrentHeight = window.innerHeight;
        this.fillAutoComplete();
    }

    ngOnDestroy() {
        this.globalProdSearch.singleClickRowSelected.observers = [];
        this.globalProdSearch.doubleClickRowSelected.observers = [];
    }

    ngDoCheck() {
        this.config.height = this.setGridViewHeight(50);
    }

    private fillAutoComplete() {
        forkJoin([this.autoservice.GetListItemData({}, ApiActionName.GetRecipientList),
            this.service.GetData({}, "SharedServices", "GetLoggedInUser"),
            this.service.GetDatafromJSONFile("ClientConfiguration")
        ]).subscribe(results => {
            this.recipientTypeList = results[0].json();
            this.searchModel.currentUser = results[1].json().entity.userId;
            this.onChangeAutoComplete(this.searchModel.currentUser, 'recipientTypeList');
            this.onChangeAutoComplete('0', 'reportsList');
            this.appsettingsData = results[2].json();
            this.isLoading = false;
        }, errData => { this.isLoading = false });
    }

    public onChangeAutoComplete(value, mode: string) {
        switch (mode) {
            case "reportsList":
                this.searchModel.reportsType = value ? value : null;
                this.searchModel.reportsDesc = this.getItemData(this.reportsList, value, null);
                break;
            case "productTypeList":
                this.searchModel.productTypeCode = value ? value : null;
                this.searchModel.productTypeDesc = this.getItemData(this.productTypeList, value, null);
                break;
            case "recipientTypeList":
                this.searchModel.recipientCode = value ? value : null;
                this.searchModel.recipientDesc = this.getItemData(this.recipientTypeList, value, null);
                break;
            default:
                break;
        }
    }

    public onChangeDate(value, source) {
        switch (source) {
            case "periodEnding":
                this.searchModel.periodEnding = value;
                this.searchModel.periodEndingFormatted = value ? this.ConvertToStringDateFormatFullLength(value) : null;
                break;
            case "runDate":
                this.searchModel.runDate = value;
                this.searchModel.runDateFormatted = value ? this.ConvertToStringDateFormatFullLength(value) : null;
                break;
            default: break;
        }
    }

    public onClearDate(source) {
        switch (source) {
            case "periodEnding":
                this.searchModel.periodEnding = this.searchModel.periodEndingFormatted = null;
                break;
            case "runDate":
                this.searchModel.runDate = this.searchModel.runDateFormatted = null;
                break;
            default: break;
        }
    }


    public openFlyoffSearch() {
        this.globalProdSearch.openGlobalProdSearch(true);
    }

    public postClearFlyOffSearch() {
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
        this.tempFlyoffRow = null;
    }

    public onFlyOffOk() {
        if (!this.tempFlyoffRow) {
            this.showMessage(UserMessages.okselectRecord);
            return;
        }
        this.ondblClickflyoff(this.tempFlyoffRow);
    }

    public onClickSearch() {
        if (!this.validateDate(this.searchModel.runDateFormatted)) {
            if (this.searchModel.runDateFormatted == Formats.DatePlaceHolder)
                this.onChangeDate(null, "runDate");
            else {
                this.showMessage("Invalid Run Date").subscribe(result => {
                    this.setFocusAfterValidation("runDate");
                });
                return false;
            }
        }
        if (!this.validateLastDayOfMonth(this.searchModel.periodEnding, "periodEnding"))
            return;
        if (this.searchModel.runDate && !this.isValidDateRange("Run Date", this.searchModel.runDate))
            return;
        if (this.searchModel.periodEnding && !this.isValidDateRange("Period  Ending", this.searchModel.periodEnding))
            return;
        else
            this.getGridData(this.searchModel);
    }

    public onMultiselect(selectedItems) {
        this.mySelection = selectedItems;
    }

    public onClickExtract() {
        if (this.validateExtract(1)) {
            if (this.GridResult.length == 0) {
                this.showMessage('No Products to Extract');
                return false;
            }
            else if (this.mySelection.length == 0) {
                this.showMessage('Please select a product');
                return false;
            }
            else {
                this.isLoading = true;
                this.searchModel.emailIndicator = 1;
                this.searchModel.dBName = this.appsettingsData.database.databaseName;
                this.searchModel.calledValue = (this.adjustmentReportIndicator == true ? "Adjustments" : (this.revenueReportIndicator == true ? "RevenueAndExpense" : "CalculationItemCodeValue"));
                this.service.InsertUpdateData(this.searchModel, this.controllerName).subscribe(result => {
                    this.message = result.json();
                    if (this.message.status)
                        this.showMessage(this.message.lastUserMessage, UserMessages.showMessageTitle);
                    else {
                        this.showMessage(this.message.lastUserMessage, UserMessages.showMessageTitle, this.message.userMessages);
                        this.disableSaveButton = false;
                    }
                    this.isLoading = false;
                },
                    function (error) { this.isLoading = false; });
            }
        }
    }

    public onClickPrint() {
        if (this.validateExtract(0)) {
            this.service.SearchDataForDetail(this.searchModel, this.controllerName).subscribe(result => {
                if (result.json().message.status)
                    this.entity.processReportsAuditReportsRevenueExpenseEntity = result.json().entity.processReportsAuditReportsRevenueExpenseEntity;
                else {
                    this.showMessage(result.json().message.lastUserMessage, UserMessages.showMessageTitle, result.json().message.userMessages);
                    this.isLoading = false;
                }
            }, function (error) { this.isLoading = false; });
        }
    }

    public onClickReset() {
        this.searchModel = new SearchModel();
        this.GridResult = null;
        this.gridData = null;
    }

    private validateExtract(indicator) {
        for (let i = 0; i < this.mySelection.length; i++) {
            if (this.searchModel.reportsType[i] != "CIV" && indicator == 0) {
                this.showMessage("Please select single episode, single report type to view");
                return;
            }
            for (let j = 1; j < this.mySelection.length; j++) {
                if (i != j) {
                    if (this.searchModel.reportsType[i] == this.searchModel.reportsType[j] && indicator == 0) {
                        this.showMessage("Please select single episode, single report type to view");
                        return false;
                    }
                    if (i != 0 && this.searchModel.reportsType[i] == this.searchModel.reportsType[j] && indicator == 1) {
                        this.showMessage("Please select single report type to extract (Multiple products allowed)");
                        return false;
                    }
                }
            }
            if (this.searchModel.reportsType[i] == "ADJ") {
                this.multiSelectString(this.mySelection);
                this.adjustmentReportIndicator = true;
            }
            else if (this.searchModel.reportsType[i] == "ADJC" && indicator == 0) {
                this.multiSelectString(this.mySelection);
            }
            else if (this.searchModel.reportsType[i] == "REV") {
                this.multiSelectString(this.mySelection);
                this.revenueReportIndicator = true;
            }
            else if (this.searchModel.reportsType[i] == "CIV") {
                this.multiSelectString(this.mySelection);
                this.calcReportIndicator = true;
            }
        }
    }

    private multiSelectString(selectedItems) {
        this.mySelection = selectedItems;
        let multiProductValue: string = '';
        let multiProductData: any = [];
        let multiReqValue: string = '';
        let multiReqData: any = [];
        let multiAuditReqIdValue: string = '';
        let multiAuditReqIdData: any = [];
        if (selectedItems.length > 0) {
            selectedItems.forEach(d => {
                multiProductData.push({ productStr: d.productId });
                multiProductValue = multiProductValue + <string>d.productStr + "~|";
            });
            multiProductValue == '' ? null : multiProductValue;
            selectedItems.forEach(d => {
                multiReqData.push({ requestIdStr: d.requestId });
                multiReqValue = multiReqValue + <string>d.productStr + "~|";
            });
            multiProductValue == '' ? null : multiProductValue;
            selectedItems.forEach(d => {
                multiAuditReqIdData.push({ auditReqIdStr: d.auditReqId });
                multiAuditReqIdValue = multiAuditReqIdValue + <string>d.auditReqIdStr + "~|";
            });
            multiAuditReqIdValue == '' ? null : multiAuditReqIdValue;
        }
        this.searchModel.productStr = multiProductValue;
        this.searchModel.requestIdStr = multiReqValue;
        this.searchModel.auditReqIdStr = multiAuditReqIdValue;
    }

    GridModel = [{ field: "productId", title: "Product", width: 200, filterable: true },
    { field: "beginDayId", title: "Begin Date", width: 100, filterable: true, filter: 'date', format: "{0:MM/dd/yyyy}" },
    { field: "endDayId", title: "End Date", width: 100, filterable: true, filter: 'date', format: "{0:MM/dd/yyyy}" },
    { field: "reportDesc", title: "Report Description", width: 200, filterable: true },
    { field: "runDateAndTime", title: "Run Date/Time", width: 130, filterable: true },
    { field: "auditReqId", title: "Product #", width: 200, filterable: true },
    { field: "seasonYear", title: "Season Yr", width: 250, filterable: true },
    { field: "seriesTitle", title: "Series", width: 200, filterable: true },
    { field: "seasonTitle", title: "Season", width: 200, filterable: true },];
}

class SearchModel { }

class Entity { }