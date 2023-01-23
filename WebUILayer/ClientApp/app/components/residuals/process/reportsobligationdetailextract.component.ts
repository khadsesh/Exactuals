import { Component, ViewContainerRef, Router } from '../../angular.component';
import { BaseComponent, ItemData } from '../../common/base.component';
import { ParisDBService, AuthenticationService, AutocompleteService, GlobalProdSearch } from '../../../../providers/providers.component';
import { GlobalSettings } from '../../../config/global-settings';
import { ToastsManager, ToastOptions } from 'ng2-toastr/ng2-toastr';
import { DialogService } from "../../kendo.component";
import { ApiActionName, UserMessages, Formats, ResidualsProcessReports } from '../../common/constants';
import { forkJoin } from 'rxjs/observable/forkJoin';

@Component({
    selector: 'reportsobligationdetailextract',
    templateUrl: './reportsobligationdetailextract.component.html',
    host: { '(window:resize)': 'onWindowResize($event)' }
})
export class ReportsObligationDetailExtractResComponent extends BaseComponent {
    public tempFlyoffRow: any;
    public autoDataSource: AutoDataSource = new AutoDataSource();
    public selectedMenuValue: any;

    constructor(public _router: Router, public aservice: AuthenticationService, public _message: DialogService, public toastr: ToastsManager, public vcr: ViewContainerRef, public toastrOptions: ToastOptions, private globalSettings: GlobalSettings, public service: ParisDBService, private autoservice: AutocompleteService, private globalProdSearch: GlobalProdSearch) {
        super(_router, aservice, _message, toastr, vcr, toastrOptions, service);
        this.isLoading = true;
        this.entity = new Entity();
        this.autoDataSource = new AutoDataSource();
        this.selectedMenuValue = { itemData: "Obligation Detail Extract", itemValue: "/residuals/process/reports-obligation-detail-extract" };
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
        forkJoin([this.autoservice.GetListItemData({}, ApiActionName.GetAnalystList),
        this.autoservice.GetListItemData({}, ApiActionName.GetTVStatusList),
        this.autoservice.GetListItemData({}, ApiActionName.GetTVGuildList),
        this.autoservice.GetListItemData({}, ApiActionName.GetTVR2MGroupList),
        this.autoservice.GetListItemData({}, ApiActionName.GetCalcTypeList),
        this.autoservice.GetListItemData({}, ApiActionName.GetTVReportGroupList),
        this.service.SearchData({}, this.controllerName)]).subscribe(results => {
            this.autoDataSource.analystList = results[0].json();
            this.autoDataSource.statusList = results[1].json();
            this.autoDataSource.guildList = results[2].json();
            this.autoDataSource.r2mGroupList = results[3].json();
            this.autoDataSource.calcTypeList = results[4].json();
            this.autoDataSource.reportGroupList = results[5].json();
            if (results[6].json().message.status) {
                this.GridResult = results[6].json().entityList;
                this.loadData();
            }
            else {
                this.showMessage(results[6].json().message.lastUserMessage, UserMessages.showMessageTitle, results[6].json().message.userMessages);
                this.loadData();
            }
            this.isLoading = false;
        }, errData => { this.isLoading = false });
    }

    public onSelectGridRow(e) {
        this.selectedRow = e;
    }

    public processGridResultBeforeLoadData() {
        this.GridResult.forEach((d) => {
            d.dateFrom = d.dateFrom ? new Date(this.datePipe.transform(d.dateFrom, Formats.DateFormat)) : d.dateFrom;
            d.dateTo = d.dateTo ? new Date(this.datePipe.transform(d.dateTo, Formats.DateFormat)) : d.dateTo;
            d.periodEnd = d.periodEnd ? new Date(this.datePipe.transform(d.periodEnd, Formats.DateFormat)) : d.periodEnd;
            d.reportingDate = d.reportingDate ? new Date(this.datePipe.transform(d.reportingDate, Formats.DateFormat)) : d.reportingDate;
            d.requestDate = d.requestDate ? new Date(this.datePipe.transform(d.requestDate, Formats.DateFormat)) : d.requestDate;
        });
    }

    public openFlyoffSearch() {
        this.globalProdSearch.openGlobalProdSearch(true);
    }

    public postClearFlyOffSearch() {
        this.entity.productId = this.entity.productTitle = null;
    }

    public onClickflyoff(e) {
        this.tempFlyoffRow = e;
    }

    public ondblClickflyoff(e) {
        this.entity.productId = e.dataItem.productId;
        this.entity.productTitle = e.dataItem.mpmNumber + ' - ' + e.dataItem.productTitle;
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

    public onClickRetrieve() {
        this.selectedRow = null;
        if (this.validateSearch())
            this.getGridData({});
    }

    public onClickView() {
        if (this.selectedRow) {
            var goLeft = (screen.width - 800) / 2;
            var goTop = (screen.height - 650) / 2;
            var filename = this.selectedRow.dataItem.filename;
            filename = filename.substr(filename.indexOf(':') + 1)
            let displayFileName = filename.substring(filename.lastIndexOf("/") + 1, filename.length);
            this.downLoadFile(filename, null, displayFileName);
        }
        else
            this.showMessage(UserMessages.okselectRecord);
    }

    public onChangeMultiselect(value, source) {
        switch (source) {
            case "analyst":
                [this.entity.selectedAnalyst, this.entity.analyst] = this.prepareMultiselectValue(value);
                break;
            case "status":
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
                break;
            default: break;
        }
    }

    public onChangeDate(value, source) {
        switch (source) {
            case "dueDateFrom":
                this.entity.dueDateFrom = value;
                this.entity.dueDateFromFormatted = value ? this.ConvertToStringDateFormatFullLength(value) : null;
                break;
            case "dueDateTo":
                this.entity.dueDateTo = value;
                this.entity.dueDateToFormatted = value ? this.ConvertToStringDateFormatFullLength(value) : null;
                break;
            case "reportingDate":
                this.entity.reportingDate = value;
                this.entity.reportingDateFormatted = value ? this.ConvertToStringDateFormatFullLength(value) : null;
                break;
            case "periodEnd":
                this.entity.periodEnd = value;
                this.entity.periodEndFormatted = value ? this.ConvertToStringDateFormatFullLength(value) : null;
                break;
            default: break;
        }
    }

    public onClearDate(source) {
        switch (source) {
            case "dueDateFrom":
                this.entity.dueDateFrom = this.entity.dueDateFromFormatted = null;
                break;
            case "dueDateTo":
                this.entity.dueDateTo = this.entity.dueDateToFormatted = null;
                break;
            case "reportingDate":
                this.entity.reportingDate = this.entity.reportingDateFormatted = null;
                break;
            case "periodEnd":
                this.entity.periodEnd = this.entity.periodEndFormatted = null;
                break;
            default: break;
        }
    }

    public onClickClear() {
        this.entity = new Entity();
        this.GridResult = null;
        this.gridData = null;
    }

    public onClickSubmit() {
        if (this.validateSearch()) {
            this.entity.groupEpisodes = true;
            if (this.entity.status == ResidualsProcessReports.StatusReadyForExecCertification) {
                this.entity.groupEpisodes = false;
                this.onClickRetrieve();
            }
            else {
                this.entity.reportParam = "G" + "|" + (this.entity.analyst ? this.entity.analyst : '') + "|" + (this.entity.status ? this.entity.status : '') + "|" + (this.entity.guild ? this.entity.guild : '')
                    + "|" + (this.entity.r2MGroup ? this.entity.r2MGroup : '') + "|" + (this.entity.reportGroup ? this.entity.reportGroup : '') + "|" + (this.entity.dueDateFromFormatted ? this.entity.dueDateFromFormatted : '')
                    + "|" + (this.entity.dueDateToFormatted ? this.entity.dueDateToFormatted : '') + "|" + "" + "|" + (this.entity.periodEndFormatted ? this.entity.periodEndFormatted : '')
                    + "|" + (this.entity.calcType ? this.entity.calcType : '') + "|" + (this.entity.episodeNumber ? this.entity.episodeNumber : '')
                    + "|" + (this.entity.productId ? this.entity.productId : '') + "|" + (this.entity.reportingDateFormatted ? this.entity.reportingDateFormatted : '')
                    + "|" + (this.entity.version ? this.entity.version : '');
                this.isLoading = true;
                this.service.InsertUpdateData({ processMode: 1, dateTo: this.entity.dueDateFromFormatted, reportParam: this.entity.reportParam, }, this.controllerName).subscribe(result => {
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
        }
    }

    private validateSearch() {
        if (!this.numberRangeValidationWithFocus(this.entity.version, 1, 999999999, 'Version should range only between 1 and 999999999', "Version"))
            return false;
        if (!this.validateDate(this.entity.dueDateFromFormatted)) {
            if (this.entity.dueDateFromFormatted == Formats.DatePlaceHolder)
                this.onChangeDate(null, "dueDateFrom");
            else {
                this.showMessage("Invalid Due Date From").subscribe(result => {
                    this.setFocusAfterValidation("dueDateFrom");
                });
                return false;
            }
        }
        if (!this.validateDate(this.entity.dueDateToFormatted)) {
            if (this.entity.dueDateToFormatted == Formats.DatePlaceHolder)
                this.onChangeDate(null, "dueDateTo");
            else {
                this.showMessage("Invalid Due Date To").subscribe(result => {
                    this.setFocusAfterValidation("dueDateTo");
                });
                return false;
            }
        }
        if (!this.validateDate(this.entity.reportingDateFormatted)) {
            if (this.entity.reportingDateFormatted == Formats.DatePlaceHolder)
                this.onChangeDate(null, "reportingDate");
            else {
                this.showMessage("Invalid Reporting Date").subscribe(result => {
                    this.setFocusAfterValidation("reportingDate");
                });
                return false;
            }
        }
        if (!this.validateDate(this.entity.periodEndFormatted)) {
            if (this.entity.periodEndFormatted == Formats.DatePlaceHolder)
                this.onChangeDate(null, "periodEnd");
            else {
                this.showMessage("Invalid Period End").subscribe(result => {
                    this.setFocusAfterValidation("periodEnd");
                });
                return false;
            }
        }
        if (this.entity.dueDateFrom && !this.isValidDateRange("Due Date From", this.entity.dueDateFrom))
            return false;
        if (this.entity.dueDateTo && !this.isValidDateRange("Due Date To", this.entity.dueDateTo))
            return false;
        if (this.entity.dueDateFrom && this.entity.dueDateTo && this.entity.dueDateTo < this.entity.dueDateFrom) {
            this.showMessage('Due Date To should be greater or equal to Due Date From').subscribe(result => {
                this.setFocusAfterValidation("dueDateTo");
            });
            return false;
        }
        if (this.entity.periodEnd && !this.isValidDateRange("Period End", this.entity.periodEnd))
            return false;
        if (this.entity.calcType && (this.entity.calcType.indexOf('U') > -1) && this.entity.periodEnd) {
            this.showMessage("Period end is not applicable for usage calculations.").subscribe(result => {
                this.setFocusAfterValidation("periodEnd");
            });
            return false;
        }
        if (this.entity.periodEnd && !this.validateLastDayOfMonth(this.entity.periodEnd, "periodEnd"))
            return false;
        return true;
    }

    GridModel = [{ field: "dateFrom", title: "Date From", width: 80, filterable: true, filter: 'date', format: "{0:MM/dd/yyyy}" },
    { field: "dateTo", title: "Date To", width: 80, filterable: true, filter: 'date', format: "{0:MM/dd/yyyy}" },
    { field: "periodEnd", title: "Period End", width: 80, filterable: true, filter: 'date', format: "{0:MM/dd/yyyy}" },
    { field: "reportingDate", title: "Reporting Date", width: 80, filterable: true, filter: 'date', format: "{0:MM/dd/yyyy}" },
    { field: "guilds", title: "Guilds", width: 150, filterable: true },
    { field: "reportingGroup", title: "Reporting Groups", width: 150, filterable: true },
    { field: "calcType", title: "Calc Type", width: 150, filterable: true },
    { field: "marketGroups", title: "Market Groups", width: 150, filterable: true },
    { field: "searchProduct", title: "Search Product", width: 250, filterable: true },
    { field: "statuses", title: "Statuses", width: 350, filterable: true },
    { field: "analysts", title: "Analysts", width: 350, filterable: true },
    { field: "filename", title: "Filename", width: 400, filterable: true },
    { field: "requestId", title: "Request Id", width: 80, filterable: true },
    { field: "requestDate", title: "Request Date", width: 80, filterable: true, filter: 'date', format: "{0:MM/dd/yyyy}" },
    { field: "versionId", title: "Version", width: 120, filterable: true }];
}

class Entity {
    groupEpisodes: boolean = true;
}

class AutoDataSource {
    analystList: Array<ItemData>;
    statusList: Array<ItemData>;
    guildList: Array<ItemData>;
    r2mGroupList: Array<ItemData>;
    calcTypeList: Array<ItemData>;
    reportGroupList: Array<ItemData>;
}