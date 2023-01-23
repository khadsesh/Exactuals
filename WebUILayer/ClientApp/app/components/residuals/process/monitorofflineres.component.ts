import { Component, ViewContainerRef, Router, NgZone } from '../../angular.component';
import { ItemData, BaseComponent } from '../../common/base.component';
import { ParisDBService, AuthenticationService, AutocompleteService, GlobalProdSearch } from '../../../../providers/providers.component';
import { GlobalSettings } from '../../../config/global-settings';
import { ToastsManager, ToastOptions } from 'ng2-toastr/ng2-toastr';
import { DialogService } from "../../kendo.component";
import { forkJoin } from 'rxjs/observable/forkJoin';
import { UserMessages, ApiActionName, Formats } from '../../common/constants';

@Component({
    selector: 'monitorofflineres',
    templateUrl: './monitorofflineres.component.html',
    host: { '(window:resize)': 'onWindowResize($event)' }
})
export class MonitorOfflineResComponent extends BaseComponent {
    public autoDataSource: AutoDataSource;
    private tempFlyoffRow: any;

    constructor(public _router: Router, public aservice: AuthenticationService, public _message: DialogService, public toastr: ToastsManager, public vcr: ViewContainerRef, public toastrOptions: ToastOptions,
        private globalSettings: GlobalSettings, public service: ParisDBService, private autoservice: AutocompleteService, private globalProdSearch: GlobalProdSearch, private ngZone: NgZone) {
        super(_router, aservice, _message, toastr, vcr, toastrOptions, service);
        this.isLoading = true;
        this.entity = new Entity();
        this.autoDataSource = new AutoDataSource();
        this.globalProdSearch.singleClickRowSelected.subscribe(row => {
            this.tempFlyoffRow = row;
            this.onFlyOffOk();
        });
        this.globalProdSearch.doubleClickRowSelected.subscribe(row => {
            this.ondblClickflyoff(row);
        });
    }

    ngDoCheck() {
        this.ngZone.runOutsideAngular(() => {
            this.SetSpliterHeight(window.innerHeight);
            this.config.height = this.setGridViewHeight(50);
        });
    }

    ngOnInit() {
        this.setWindowAccessId(this.globalSettings);
        this.SetSpliterHeight(window.innerHeight);
        this.windowCurrentHeight = window.innerHeight;
        sessionStorage.MonitorOfflinedisablePaymtTypeItem = true;
        this.fillAutoComplete();
    }

    ngOnDestroy() {
        sessionStorage.removeItem('MonitorOfflinedisablePaymtTypeItem');   
        this.globalProdSearch.singleClickRowSelected.observers = [];
        this.globalProdSearch.doubleClickRowSelected.observers = [];
    }

    private fillAutoComplete() {
        forkJoin([this.autoservice.GetListItemData({}, ApiActionName.GetActionList),
        this.autoservice.GetListItemData({}, ApiActionName.GetTVStatusList),
        this.autoservice.GetListItemData({}, ApiActionName.GetTVGuildList),
        this.autoservice.GetListItemData({}, ApiActionName.GetTVR2MGroupList),
        this.autoservice.GetListItemData({}, ApiActionName.GetCalcTypeList),
        this.autoservice.GetListItemData({}, ApiActionName.GetTVReportGroupList),
        this.autoservice.GetListItemData({}, ApiActionName.GetPaymentTypeList),
        this.service.SearchData({}, this.controllerName),
        this.service.GetData({}, "SharedServices", "GetGuildUserDetail")]).subscribe(results => {
            let tempActionList = results[0].json();
            this.autoDataSource.obligationStatusList = results[1].json();
            this.autoDataSource.guildList = results[2].json();
            this.autoDataSource.r2mGroupList = results[3].json();
            this.autoDataSource.calcTypeList = results[4].json();
            this.autoDataSource.reportGroupList = results[5].json();
            this.autoDataSource.pymtTypeList = results[6].json();
            if (results[7].json().message.status)
                this.GridResult = results[7].json().entityList;
            else
                this.showMessage(results[7].json().message.lastUserMessage, UserMessages.showMessageTitle, results[7].json().message.userMessages);
            this.loadData();
            if (results[8].json().message.status)
                this.entity.userRole = results[8].json().entity;
            else {
                this.entity.userRole = { departmentDesc: '', jobTitle: '' };
                this.showMessage(results[8].json().message.lastUserMessage, UserMessages.showMessageTitle, results[8].json().message.userMessages);
            }
            this.autoDataSource.actionList = [];
            var departmentDesc = this.entity.userRole.departmentDesc ? this.entity.userRole.departmentDesc.toUpperCase() : null;
            var jobTitle = this.entity.userRole.jobTitle ? this.entity.userRole.jobTitle.toUpperCase() : null;
            if ((departmentDesc == 'RESIDUALS') && (jobTitle == "DIRECTOR" || jobTitle == "MANAGER" || jobTitle == "ANALYST")) {
                tempActionList.map((d) => {
                    if (d.itemData.toLowerCase() == 'reject' || d.itemData.toLowerCase() == 'validate')
                        this.autoDataSource.actionList.push(d);
                });
            }
            if (((departmentDesc == "RESIDUALS") && (jobTitle == "DIRECTOR" || jobTitle == "MANAGER"
                || jobTitle == "CONTROLLER" || jobTitle == "EXEC DIRECTOR" || jobTitle == "VICE PRESIDENT")) ||
                ((departmentDesc == "FCA") && (jobTitle == "VICE PRESIDENT"))) {
                tempActionList.map((d) => {
                    if (d.itemData.toLowerCase() == 'return to analyst' || d.itemData.toLowerCase() == 'release'
                        || d.itemData.toLowerCase() == 'batch files - immediate' || d.itemData.toLowerCase() == 'batch files - next day'
                        || d.itemData.toLowerCase() == 'unrelease')
                        this.autoDataSource.actionList.push(d);
                });
            }
            tempActionList.map((d) => {
                if (d.itemData.toLowerCase() == 'merge guild report' || d.itemData.toLowerCase() == 'merge guild totals')
                    this.autoDataSource.actionList.push(d);
            });
            this.isLoading = false;
        }, errData => { this.isLoading = false });
    }

    public onClickRetrieve() {
        this.getGridData({});
    }

    public openFlyoffSearch() {
        this.globalProdSearch.openGlobalProdSearch(true);
    }

    public onClickflyoff(e) {
        this.tempFlyoffRow = e;
    }

    public ondblClickflyoff(e) {
        this.entity.productId = e.productId;
        this.entity.productTitle = e.mpmNumber + ' - ' + e.productTitle;
        this.globalProdSearch.openGlobalProdSearch(false);
        this.tempFlyoffRow = null;
        setTimeout(() => { this.setFocusAfterValidation('product', 'HTML') });
    }

    public onFlyOffOk() {
        if (!this.tempFlyoffRow) {
            this.showMessage(UserMessages.okselectRecord);
            return;
        }
        this.ondblClickflyoff(this.tempFlyoffRow);
    }

    public postClearFlyOffSearch(source) {
        this.entity.episodeNumber = this.entity.productTitle = this.entity.productId = null;
    }

    public onClickClear() {
        this.entity = new Entity();
    }

    public onChangeMultiselect(value, source) {
        switch (source) {
            case "obligationStatus":
                [this.entity.selectedStatus, this.entity.status] = this.prepareMultiselectValue(value);
                break;
            case "guild":
                [this.entity.selectedGuild, this.entity.guild] = this.prepareMultiselectValue(value);
                break;
            case "r2MGroup":
                [this.entity.selectedR2MGroup, this.entity.r2MGroup] = this.prepareMultiselectValue(value);
                break;
            case "calcType":
                [this.entity.selectedCalcType, this.entity.calcType] = this.prepareMultiselectValue(value);
                break;
            case "reportGroup":
                [this.entity.selectedReportGroup, this.entity.reportGroup] = this.prepareMultiselectValue(value);
                this.entity.noOfSelectedReportGroup = value.length;
                break;
            default: break;
        }
    }

    public onChangeDatePicker(value, source) {
        switch (source) {
            case "periodEndDate":
                this.entity.selectedPeriodEndDate = value;
                this.entity.periodEndDate = value ? this.ConvertToStringDateFormatFullLength(value) : null;
                break;
            case "reportingDate":
                this.entity.selectedReportingDate = value;
                this.entity.reportingDate = value ? this.ConvertToStringDateFormatFullLength(value) : null;
                break;
            default: break;
        }
    }

    public onClearDatePicker(value, source) {
        switch (source) {
            case "periodEndDate":
                this.entity.periodEndDate = this.entity.selectedPeriodEndDate = null;
                break;
            case "reportingDate":
                this.entity.reportingDate = this.entity.selectedReportingDate = null;
                break;
            default: break;
        }
    }

    public onChangeDropdown(item, source) {
        switch (source) {
            case "actionList":
                this.entity.actionCode = item.itemValue;
                this.entity.selectedActionData = item;
                this.entity.pymt = this.entity.selectedPymtTypeData = null;
                if (item.itemData)
                    sessionStorage.MonitorOfflinedisablePaymtTypeItem = (item.itemData.toLowerCase() != 'validate' && item.itemData.toLowerCase() != 'batch files - immediate' && item.itemData.toLowerCase() != 'batch files - next day');
                break;
            case "pymtTypeList":
                this.entity.pymt = item.itemValue;
                this.entity.selectedPymtTypeData = item;
                break;
            default: break;
        }
    }

    public onClickSubmit() {
        if (!this.entity.actionCode) {
            this.showMessage("Action is required while submitting a request.");
            return false;

        } else {
            var selectedAction = this.entity.selectedActionData.itemData.trim().toLowerCase();
            if (!this.entity.status && !this.entity.reportGroup && !this.entity.guild && !this.entity.calcType && !this.entity.r2MGroup &&
                !this.entity.productId && !this.entity.versionId && !this.entity.reportingDate && !this.entity.periodEndDate) {
                this.showMessage("Please select at least one request criteria.");
                return false;
            }
            if (this.entity.reportingDate && this.entity.periodEndDate) {
                this.showMessage("Period End and Reporting Date both can not be entered for " + this.entity.selectedActionData.itemData + ".");
                return false;
            }
            if (!this.entity.reportingDate && !this.entity.periodEndDate) {
                this.showMessage("Period End or Reporting Date is required for " + this.entity.selectedActionData.itemData + ".");
                return false;
            }
            if (selectedAction == "Validate".trim().toLowerCase() || selectedAction == "Batch Files - Immediate".trim().toLowerCase() || selectedAction == "Batch Files - Next Day".trim().toLowerCase()) {
                if (!this.entity.pymt) {
                    this.showMessage("Payment Type is required for " + this.entity.selectedActionData.itemData + ".");
                    return false;
                }
            }
            if (selectedAction == "Merge Guild Report".trim().toLowerCase() || selectedAction == "Merge Guild Totals".trim().toLowerCase()) {
                if (!this.entity.reportGroup && !this.entity.productId) {
                    this.showMessage("Reporting Group or Product is required for " + this.entity.selectedActionData.itemData + ".");
                    return false;
                }
                if (this.entity.noOfSelectedReportGroup > 1) {
                    this.showMessage("Only one Reporting Group is allowed for " + this.entity.selectedActionData.itemData + ".");
                    return false;
                }
            }
            if (!this.numberRangeValidationWithFocus(this.entity.versionId, 1, 999999999, 'Version should range only between 1 and 999999999', "version"))
                return false;
            if (!this.validateDate(this.entity.periodEndDate)) {
                if (this.entity.periodEndDate == Formats.DatePlaceHolder)
                    this.entity.periodEndDate = null;
                else {
                    this.showMessage("Invalid Period End Date").subscribe(result => {
                        this.setFocusAfterValidation("periodEndDate");
                    });
                    return;
                }
            }
            if (!this.validateDate(this.entity.reportingDate)) {
                if (this.entity.reportingDate == Formats.DatePlaceHolder)
                    this.entity.reportingDate = null;
                else {
                    this.showMessage("Invalid Reporting Date").subscribe(result => {
                        this.setFocusAfterValidation("reportingDate");
                    });
                    return;
                }
            }
            if (this.entity.selectedPeriodEndDate && !this.isValidDateRange("Period End Date", this.entity.selectedPeriodEndDate, 1900, 2079))
                return;
            if (this.entity.selectedReportingDate && !this.isValidDateRange("Reporting Date", this.entity.selectedReportingDate, 1900, 2079))
                return;
            if (this.entity.selectedPeriodEndDate != null)
                if (!this.validateLastDayOfMonth(this.entity.selectedPeriodEndDate, "periodEndDate"))
                    return false;
        }
        this.isLoading = true;
        if (this.entity.episodeNumber) {
            this.service.GetData({ pictureNumber: this.entity.episodeNumber }, "SharedServices", "GetProductInfo").subscribe(result => {
                if (result.json().message.status)
                    this.entity.productIdDetail = result.json().entity.productId;
                else
                    this.showMessage(result.json().message.lastUserMessage, UserMessages.showMessageTitle, result.json().message.userMessages);
            }, function (error) { this.isLoading = false; });
        }
        this.entity.reportParam = "G" + "|" + this.entity.actionCode + "|" + (this.entity.status ? this.entity.status : '') + "|" + (this.entity.reportGroup ? this.entity.reportGroup : '')
            + "|" + (this.entity.guild ? this.entity.guild : '') + "|" + (this.entity.calcType ? this.entity.calcType : '')
            + "|" + (this.entity.r2MGroup ? this.entity.r2MGroup : '') + "|" + (this.entity.pymt ? this.entity.pymt : '')
            + "|" + (this.entity.versionId ? this.entity.versionId : '') + "|" + (this.entity.productId ? this.entity.productId : '') + "|" + (this.entity.periodEndDate ? this.entity.periodEndDate : '')
            + "|" + (this.entity.reportingDate ? this.entity.reportingDate : '');
        this.service.InsertUpdateData({ actionCode: this.entity.actionCode, reportParam: this.entity.reportParam, }, this.controllerName).subscribe(result => {
            this.message = result.json();
            if (this.message.status) {
                this.close();
                this.onClickRetrieve();
                if (this.message.userMessages.length == 1)
                    this.showMessage(this.message.lastUserMessage, UserMessages.showMessageTitle);
            }
            else {
                this.showMessage(this.message.lastUserMessage, UserMessages.showMessageTitle, this.message.userMessages);
                this.isLoading = false;
            }
        }, function (error) { this.isLoading = false; });
    }

    public processGridResultBeforeLoadData() {
        this.GridResult.forEach((d) => {
            if (d.requestDate)
                d.requestDate = new Date(this.datePipe.transform(d.requestDate, Formats.DateFormat));
            if (d.reportingDate)
                d.reportingDate = new Date(this.datePipe.transform(d.reportingDate, Formats.DateFormat));
            if (d.releaseDate)
                d.releaseDate = new Date(this.datePipe.transform(d.releaseDate, Formats.DateFormat));
            if (d.periodEnd)
                d.periodEnd = new Date(this.datePipe.transform(d.periodEnd, Formats.DateFormat));
        });
    }

    public callbackDisablePymtTypeItem(itemArgs: { dataItem: string, index: number }) {
        return (sessionStorage.MonitorOfflinedisablePaymtTypeItem == 'false' ? false : true);
    }

    GridModel = [{ field: "action", title: "Action", width: 135, filterable: true },
    { field: "batchStatus", title: "Batch Status", width: 140, filterable: true },
    { field: "periodEnd", title: "Period End", width: 70, filterable: true, filter: 'date', format: "{0:MM/dd/yyyy}" },
    { field: "reportingDate", title: "Reporting Date", width: 80, filterable: true, filter: 'date', format: "{0:MM/dd/yyyy}" },
    { field: "releaseDate", title: "Release Date", width: 80, filterable: true, filter: 'date', format: "{0:MM/dd/yyyy}" },
    { field: "reportingGroup", title: "Reporting Group", width: 90, filterable: true },
    { field: "paymentType", title: "Payment Type", width: 90, filterable: true },
    { field: "obligationStatus", title: "Obligation Status", width: 110, filterable: true },
    { field: "calcType", title: "Calc Type", width: 90, filterable: true },
    { field: "guilds", title: "Guilds", width: 80, filterable: true },
    { field: "mpmNumber", title: "MPM Number", width: 95, filterable: true },
    { field: "seriesTitle", title: "Series / Title", width: 110, filterable: true },
    { field: "season", title: "Season", width: 110, filterable: true },
    { field: "episode", title: "Episode", width: 100, filterable: true },
    { field: "version", title: "Version", width: 55, filterable: true, format: '{0:d}', filter: 'numeric' },
    { field: "marketGroups", title: "Market Groups", width: 80, filterable: true },
    { field: "submittedCount", title: "Submitted Count", width: 90, filterable: true, format: '{0:d}', filter: 'numeric' },
    { field: "completedCount", title: "Completed Count", width: 80, filterable: true, format: '{0:d}', filter: 'numeric' },
    { field: "startTime", title: "Start Time", width: 100, filterable: true },
    { field: "endTime", title: "End Time", width: 100, filterable: true },
    { field: "requestedBy", title: "Requested By", width: 100, filterable: true },
    { field: "requestDate", title: "Request Date", width: 80, filterable: true, filter: 'date', format: "{0:MM/dd/yyyy}" },
    { field: "requestId", title: "Request Id", width: 60, filterable: true, format: '{0:d}', filter: 'numeric' }];
}

class AutoDataSource {
    actionList: Array<ItemData>;
    obligationStatusList: Array<ItemData>;
    guildList: Array<ItemData>;
    r2mGroupList: Array<ItemData>;
    calcTypeList: Array<ItemData>;
    reportGroupList: Array<ItemData>;
    pymtTypeList: Array<ItemData>;
}

class Entity { }