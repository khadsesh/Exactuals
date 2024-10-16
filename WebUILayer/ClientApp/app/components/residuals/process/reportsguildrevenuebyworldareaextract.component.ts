import { Component, ViewContainerRef, Router } from '../../angular.component';
import { BaseComponent, ItemData } from '../../common/base.component';
import { ParisDBService, AuthenticationService, AutocompleteService, GlobalProdSearch } from '../../../../providers/providers.component';
import { GlobalSettings } from '../../../config/global-settings';
import { ToastsManager, ToastOptions } from 'ng2-toastr/ng2-toastr';
import { DialogService } from "../../kendo.component";
import { ApiActionName, UserMessages, Formats, ResidualsProcessReports } from '../../common/constants';
import { forkJoin } from 'rxjs/observable/forkJoin';

@Component({
    selector: 'reportsguildrevenuebyworldareaextract',
    templateUrl: './reportsguildrevenuebyworldareaextract.component.html',
    host: { '(window:resize)': 'onWindowResize($event)' }
})
export class ReportsGuildRevenueExtractResComponent extends BaseComponent {
    public tempFlyoffRow: any;
    public autoDataSource: AutoDataSource = new AutoDataSource();
    public selectedMenuValue: any;

    constructor(public _router: Router, public aservice: AuthenticationService, public _message: DialogService, public toastr: ToastsManager, public vcr: ViewContainerRef, public toastrOptions: ToastOptions, private globalSettings: GlobalSettings, public service: ParisDBService, private autoservice: AutocompleteService, private globalProdSearch: GlobalProdSearch) {
        super(_router, aservice, _message, toastr, vcr, toastrOptions, service);
        this.isLoading = true;
        this.entity = new Entity();
        this.autoDataSource = new AutoDataSource();
        this.selectedMenuValue = { itemData: "Guild Revenue By WorldArea Extract", itemValue: "/residuals/process/reports-guild-revenue-by-worldarea-extract" };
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
        forkJoin([this.autoservice.GetListItemData({}, ApiActionName.GetTVGuildList),
        this.autoservice.GetListItemData({}, ApiActionName.GetTVR2MGroupList),
        this.autoservice.GetListItemData({}, ApiActionName.GetTVReportGroupList),
        this.service.SearchData({}, this.controllerName)]).subscribe(results => {
            this.autoDataSource.guildList = results[0].json();
            this.autoDataSource.r2mGroupList = results[1].json();
            this.autoDataSource.reportGroupList = results[2].json();
            if (results[3].json().message.status) {
                this.GridResult = results[3].json().entityList;
                this.loadData();
            }
            else {
                this.showMessage(results[3].json().message.lastUserMessage, UserMessages.showMessageTitle, results[3].json().message.userMessages);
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
            d.periodEndFrom = d.periodEndFrom ? new Date(this.datePipe.transform(d.periodEndFrom, Formats.DateFormat)) : d.periodEndFrom;
            d.periodEndTo = d.periodEndTo ? new Date(this.datePipe.transform(d.periodEndTo, Formats.DateFormat)) : d.periodEndTo;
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
            case "guild":
                [this.entity.selectedGuild, this.entity.guild] = this.prepareMultiselectValue(value);
                break;
            case "r2MGroup":
                [this.entity.selectedR2MGroup, this.entity.r2MGroup] = this.prepareMultiselectValue(value);
                break;
            case "reportGroup":
                [this.entity.selectedReportGroup, this.entity.reportGroup] = this.prepareMultiselectValue(value);
                break;
            default: break;
        }
    }

    public onChangeDate(value, source) {
        switch (source) {
            case "periodEndFrom":
                this.entity.periodEndFrom = value;
                this.entity.periodEndFromFormatted = value ? this.ConvertToStringDateFormatFullLength(value) : null;
                break;
            case "periodEndTo":
                this.entity.periodEndTo = value;
                this.entity.periodEndToFormatted = value ? this.ConvertToStringDateFormatFullLength(value) : null;
                break;
            default: break;
        }
    }

    public onClearDate(source) {
        switch (source) {
            case "periodEndFrom":
                this.entity.periodEndFrom = this.entity.periodEndFromFormatted = null;
                break;
            case "periodEndTo":
                this.entity.periodEndTo = this.entity.periodEndToFormatted = null;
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
            this.entity.reportParam = "G" + "|" + (this.entity.reportGroup ? this.entity.reportGroup : '') + "|" + (this.entity.periodEndFromFormatted ? this.entity.periodEndFromFormatted : '') + "|" + (this.entity.periodEndToFormatted ? this.entity.periodEndToFormatted : '') + "|" + (this.entity.guild ? this.entity.guild : '') + "|" + (this.entity.r2MGroup ? this.entity.r2MGroup : '') + "|" + (this.entity.episodeNumber ? this.entity.episodeNumber : '')
                + "|" + (this.entity.productId ? this.entity.productId : '');
            this.isLoading = true;
            this.service.InsertUpdateData({ processMode: 1, dateTo: this.entity.periodEndToFormatted, reportParam: this.entity.reportParam, }, this.controllerName).subscribe(result => {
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

    private validateSearch() {
        if (!this.entity.reportGroup) {
            this.showMessage('Please select one Reporting Group');
            return false;
        }
        if (!this.entity.periodEndFrom || !this.entity.periodEndTo) {
            this.showMessage('Please select Period End range');
            return false;
        }
        if (!this.validateDate(this.entity.periodEndFromFormatted)) {
            if (this.entity.periodEndFromFormatted == Formats.DatePlaceHolder)
                this.onChangeDate(null, "periodEndFrom");
            else {
                this.showMessage("Invalid Period End From").subscribe(result => {
                    this.setFocusAfterValidation("periodEndFrom");
                });
                return false;
            }
        }
        if (!this.validateDate(this.entity.periodEndToFormatted)) {
            if (this.entity.periodEndToFormatted == Formats.DatePlaceHolder)
                this.onChangeDate(null, "periodEndTo");
            else {
                this.showMessage("Invalid Period End To").subscribe(result => {
                    this.setFocusAfterValidation("periodEndTo");
                });
                return false;
            }
        }
        if (this.entity.periodEndFrom && !this.isValidDateRange("Period End From", this.entity.periodEndFrom))
            return false;
        if (this.entity.periodEndTo && !this.isValidDateRange("Period End To", this.entity.periodEndTo))
            return false;
        if (this.entity.periodEndFrom && this.entity.periodEndTo && this.entity.periodEndTo < this.entity.periodEndFrom) {
            this.showMessage('Period End should be greater than Prior Period').subscribe(result => {
                this.setFocusAfterValidation("periodEndTo");
            });
            return false;
        }
        if (this.entity.periodEnd && !this.isValidDateRange("Period End", this.entity.periodEnd))
            return false;
        if (this.entity.periodEndFrom && !this.validateLastDayOfMonth(this.entity.periodEndFrom, "periodEndFrom"))
            return false;
        if (this.entity.periodEndTo && !this.validateLastDayOfMonth(this.entity.periodEndTo, "periodEndTo"))
            return false;
        return true;
    }

    GridModel = [{ field: "periodEndFrom", title: "Prior Period End", width: 80, filterable: true, filter: 'date', format: "{0:MM/dd/yyyy}" },
    { field: "periodEndTo", title: "Period End", width: 80, filterable: true, filter: 'date', format: "{0:MM/dd/yyyy}" },
    { field: "reportingGroup", title: "Reporting Groups", width: 150, filterable: true },
    { field: "requestDate", title: "Request Date", width: 80, filterable: true, filter: 'date', format: "{0:MM/dd/yyyy}" },
    { field: "searchProduct", title: "Search Product", width: 250, filterable: true },
    { field: "guilds", title: "Guilds", width: 150, filterable: true },
    { field: "marketGroups", title: "Market Groups", width: 150, filterable: true },
    { field: "requestId", title: "Request Id", width: 80, filterable: true },
    { field: "filename", title: "Filename", width: 400, filterable: true }];
}

class Entity {

}

class AutoDataSource {
    guildList: Array<ItemData>;
    r2mGroupList: Array<ItemData>;
    reportGroupList: Array<ItemData>;
}