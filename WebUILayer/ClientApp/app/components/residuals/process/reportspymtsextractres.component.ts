import { Component, ViewContainerRef, Router, ViewChild, NgZone } from '../../angular.component';
import { BaseComponent, ItemData } from '../../common/base.component';
import { ParisDBService, AuthenticationService, AutocompleteService, GlobalProdSearch } from '../../../../providers/providers.component';
import { GlobalSettings } from '../../../config/global-settings';
import { ToastsManager, ToastOptions } from 'ng2-toastr/ng2-toastr';
import { DialogService } from "../../kendo.component";
import { ApiActionName, UserMessages, Formats } from '../../common/constants';
import { forkJoin } from 'rxjs/observable/forkJoin';
import { StakeholderSearchComponent } from '../../flyoffsearch/stakeholdersearch.component';

@Component({
    selector: 'reports-pymtsextractres',
    templateUrl: './reportspymtsextractres.component.html',
    host: { '(window:resize)': 'onWindowResize($event)' }
})
export class ReportsPymtsExtractResComponent extends BaseComponent {
    public autoDataSource: AutoDataSource = new AutoDataSource();
    public flyOffMode: string = '';
    private tempFlyoffRow: any;
    @ViewChild(StakeholderSearchComponent) stakeholderSearch;
    public selectedMenuValue: any;
    @ViewChild("CheckNumber") CheckNumber: any;

    constructor(public _router: Router, public aservice: AuthenticationService, public _message: DialogService, public toastr: ToastsManager, public vcr: ViewContainerRef, public toastrOptions: ToastOptions, private globalSettings: GlobalSettings, public service: ParisDBService, private autoservice: AutocompleteService, private globalProdSearch: GlobalProdSearch, private ngZone: NgZone) {
        super(_router, aservice, _message, toastr, vcr, toastrOptions, service);
        this.isLoading = true;
        this.entity = new Entity();
        this.autoDataSource = new AutoDataSource();
        this.selectedMenuValue = { itemData: "Payments Extract", itemValue: "/residuals/process/reports-payments-extract" };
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
        this.CheckNumber.numericInput.nativeElement.setAttribute('maxlength', 10);
        this.fillAutoComplete();
    }

    ngOnDestroy() {
        this.globalProdSearch.singleClickRowSelected.observers = [];
        this.globalProdSearch.doubleClickRowSelected.observers = [];
    }

    ngDoCheck() {
        this.ngZone.runOutsideAngular(() => {
            this.SetSpliterHeight(window.innerHeight);
            this.config.height = this.setGridViewHeight(50);
        });
    }

    private fillAutoComplete() {
        forkJoin([this.autoservice.GetListItemData({}, ApiActionName.GetAnalystList),
        this.autoservice.GetListItemData({}, ApiActionName.GetPaymentStatusList),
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
            this.onChangeDateType(this.getItemFromContainer(this.autoDataSource.dateTypeList, 'A'));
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

    public onChangeDateType(value) {
        this.entity.dateType = value.itemValue;
        this.entity.selectedDateType = value;
    }

    public onSelectGridRow(e) {
        this.selectedRow = e;
    }

    public processGridResultBeforeLoadData() {
        this.GridResult.forEach((d) => {
            if (d.dateFrom)
                d.dateFrom = new Date(this.datePipe.transform(d.dateFrom, Formats.DateFormat));
            if (d.dateTo)
                d.dateTo = new Date(this.datePipe.transform(d.dateTo, Formats.DateFormat));
            if (d.requestDate)
                d.requestDate = new Date(this.datePipe.transform(d.requestDate, Formats.DateFormat));
        });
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
            var filename = this.selectedRow.dataItem.fileName;
            filename = filename.substr(filename.indexOf(':') + 1);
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
            case "fromDate":
                this.entity.selectedFromDate = value;
                this.entity.fromDate = value ? this.ConvertToStringDateFormatFullLength(value) : null;
                break;
            case "toDate":
                this.entity.selectedToDate = value;
                this.entity.toDate = value ? this.ConvertToStringDateFormatFullLength(value) : null;
                break;
            default: break;
        }
    }

    public onClearDate(source) {
        switch (source) {
            case "fromDate":
                this.entity.fromDate = this.entity.selectedFromDate = null;
                break;
            case "toDate":
                this.entity.toDate = this.entity.selectedToDate = null;
                break;
            default: break;
        }
    }

    public openFlyoffSearch(mode) {
        this.flyOffMode = mode;
        if (mode == "product")
            this.globalProdSearch.openGlobalProdSearch(true);

    }

    public closeDialog() {
        if (this.flyOffMode == "stakeholder")
            setTimeout(() => { this.setFocusAfterValidation('Stakeholder', 'HTML') });
        this.flyOffMode = "";
        this.tempFlyoffRow = null;
        this.entity.calledFrom = this.selectedMenuItem.menuItem.displayName = "";
    }

    public onClickflyoff(e) {
        this.tempFlyoffRow = e;
    }

    public ondblClickflyoff(e) {
        switch (this.flyOffMode) {
            case "stakeholder":
                this.entity.stakeHolderName = e.dataItem.name;
                this.entity.stakeHolderId = e.dataItem.stakeHolderId;
                this.entity.stakeHolderRoleId = this.stakeholderSearch.entity.indicator == "1" ? null : e.dataItem.stakeHolderRoleCode;
                break;
            case "product":
                this.entity.productId = e.dataItem.productId;
                this.entity.productTitle = e.dataItem.mpmNumber + ' - ' + e.dataItem.productTitle;
                this.updateProductLocalStorage(e);
                this.globalProdSearch.openGlobalProdSearch(false);
                break;
            default: break;
        }
        this.closeDialog();
    }

    public onFlyOffOk() {
        if (!this.tempFlyoffRow) {
            this.showMessage(UserMessages.okselectRecord);
            return;
        }
        this.ondblClickflyoff(this.tempFlyoffRow);
    }

    public postClearFlyOffSearch(source) {
        switch (source) {
            case "stakeholder":
                this.entity.stakeholderRoleId = this.entity.stakeHolderId = this.entity.stakeholderName = null;
                break;
            case "product":
                this.entity.episodeNumber = this.entity.productTitle = this.entity.productId = null;
                break;
            default: break;
        }
    }

    public onClickClear() {
        this.entity = new Entity();
        this.onChangeDateType(this.getItemFromContainer(this.autoDataSource.dateTypeList, 'A'));
    }

    private validateSearch() {
        if (!this.numberRangeValidationWithFocus(this.entity.checkNumber, 1, 999999999, 'Check number should range only between 1 and 999999999', "CheckNumber"))
            return false;
        if (!this.numberRangeValidationWithFocus(this.entity.version, 1, 999999999, 'Version should range only between 1 and 999999999', "Version"))
            return false;
        if (!this.validateDate(this.entity.fromDate)) {
            if (this.entity.fromDate == Formats.DatePlaceHolder)
                this.entity.fromDate = null;
            else {
                this.showMessage("Invalid From Date").subscribe(result => {
                    this.setFocusAfterValidation("fromDate");
                });
                return false;
            }
        }
        if (!this.validateDate(this.entity.toDate)) {
            if (this.entity.toDate == Formats.DatePlaceHolder)
                this.entity.toDate = null;
            else {
                this.showMessage("Invalid To Date").subscribe(result => {
                    this.setFocusAfterValidation("toDate");
                });
                return false;
            }
        }
        if (this.entity.selectedFromDate && !this.isValidDateRange("From Date", this.entity.selectedFromDate))
            return false;
        if (this.entity.selectedToDate && !this.isValidDateRange("To Date", this.entity.selectedToDate))
            return false;
        if (this.entity.selectedFromDate && this.entity.selectedToDate && this.entity.selectedToDate < this.entity.selectedFromDate) {
            this.showMessage(UserMessages.FromToDateValidation).subscribe(result => {
                this.setFocusAfterValidation("toDate");
            });
            return false;
        }
        return true;
    }

    public onClickSubmit() {
        if (this.validateSearch()) {
            this.isLoading = true;
            if (this.entity.episodeNumber) {
                this.service.GetData({ pictureNumber: this.entity.episodeNumber }, "SharedServices", "GetProductInfo").subscribe(result => {
                    if (result.json().message.status)
                        this.entity.productIdDetail = result.json().entity.productId;
                    else
                        this.showMessage(result.json().message.lastUserMessage, UserMessages.showMessageTitle, result.json().message.userMessages);
                }, function (error) { this.isLoading = false; });
            }
            this.entity.reportParam = "G" + "|" + (this.entity.analyst ? '~' + this.entity.analyst : '') + "|" + (this.entity.status ? '~' + this.entity.status : '') + "|" + (this.entity.guild ? '~' + this.entity.guild : '')
                + "|" + (this.entity.r2MGroup ? '~' + this.entity.r2MGroup : '') + "|" + (this.entity.dateType ? (this.entity.dateType == 'A' ? '' : this.entity.dateType) : '') + "|" + (this.entity.calcType ? this.entity.calcType : '')
                + "|" + (this.entity.reportGroup ? this.entity.reportGroup : '') + "|" + (this.entity.fromDate ? this.entity.fromDate : '')
                + "|" + (this.entity.toDate ? this.entity.toDate : '') + "|" + "" + "|" + (this.entity.episodeNumber ? this.entity.episodeNumber : '')
                + "|" + (this.entity.productId ? this.entity.productId : '') + "|" + (this.entity.stakeHolderId ? this.entity.stakeHolderId : '')
                + "|" + (this.entity.stakeHolderRoleId ? this.entity.stakeHolderRoleId : '') + "|" + (this.entity.checkNumber ? this.entity.checkNumber : '') + "|" + (this.entity.adjustmentsOnly == true ? 1 : 0)
                + "|" + "" + "|" + (this.entity.version ? this.entity.version : '');
            this.service.InsertUpdateData({ processMode: 1, dateTo: this.entity.fromDate, reportParam: this.entity.reportParam, }, this.controllerName).subscribe(result => {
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

    GridModel = [{ field: "dateFrom", title: "Date From", width: 80, filterable: true, filter: 'date', format: "{0:MM/dd/yyyy}" },
    { field: "dateTo", title: "Date To", width: 80, filterable: true, filter: 'date', format: "{0:MM/dd/yyyy}" },
    { field: "dateType", title: "Date Type", width: 120, filterable: true },
    { field: "guilds", title: "Guilds", width: 150, filterable: true },
    { field: "marketGroups", title: "Market Groups", width: 150, filterable: true },
    { field: "searchProduct", title: "Search Product", width: 250, filterable: true },
    { field: "statuses", title: "Statuses", width: 200, filterable: true },
    { field: "reportingGroup", title: "Reporting Group", width: 150, filterable: true },
    { field: "calcType", title: "Calc Type", width: 120, filterable: true },
    { field: "stakeholder", title: "Stakeholder", width: 130, filterable: true },
    { field: "checkNumber", title: "Check Number", width: 100, filterable: true },
    { field: "analysts", title: "Analysts", width: 100, filterable: true },
    { field: "fileName", title: "Filename", width: 300, filterable: true },
    { field: "adjustmentsOnly", title: "AdjustmentsOnly", width: 100, filterable: true },
    { field: "requestId", title: "Request Id", width: 80, filterable: true },
    { field: "requestDate", title: "Request Date", width: 80, filterable: true, filter: 'date', format: "{0:MM/dd/yyyy}" },
    { field: "versionId", title: "Version", width: 100, filterable: true }];
}

class Entity { }

class AutoDataSource {
    analystList: Array<ItemData>;
    statusList: Array<ItemData>;
    guildList: Array<ItemData>;
    r2mGroupList: Array<ItemData>;
    calcTypeList: Array<ItemData>;
    reportGroupList: Array<ItemData>;
    dateTypeList: Array<{ itemValue: string, itemData: string }> =
    [{ itemValue: 'A', itemData: 'All' },
    { itemValue: 'R', itemData: 'Release Date' },
    { itemValue: 'C', itemData: 'Check Date' },
    { itemValue: 'P', itemData: 'Period End Date' },
    { itemValue: 'T', itemData: 'Reporting Date' }];
}