import { Component, ViewContainerRef, Router, Renderer2, ViewChild } from '../../angular.component';
import { BaseComponent, ItemData } from '../../common/base.component';
import { ParisDBService, AuthenticationService, AutocompleteService, GlobalProdSearch } from '../../../../providers/providers.component';
import { GlobalSettings } from '../../../config/global-settings';
import { ToastsManager, ToastOptions } from 'ng2-toastr/ng2-toastr';
import { DialogService } from "../../kendo.component";
import { UserMessages, Formats, ApiActionName, ResidualProcessPymt } from '../../common/constants';
import { forkJoin } from 'rxjs/observable/forkJoin';
import { MinusSignToParens } from '../../common/custompipe';

@Component({
    selector: 'advancesearned',
    templateUrl: './advancesearned.component.html',
    host: { '(window:resize)': 'onWindowResize($event)' }
})

export class AdvancesEarnedComponent extends BaseComponent {
    public autoDataSource: AutoDataSource;
    public flyOffMode: string = '';
    private tempFlyoffRow: any;
    public amtFieldsIds = [8, 9];
    @ViewChild("CheckNumber") CheckNumber: any;

    constructor(public _router: Router, public aservice: AuthenticationService, public _message: DialogService, public toastr: ToastsManager, public vcr: ViewContainerRef, public toastrOptions: ToastOptions, private globalSettings: GlobalSettings, public service: ParisDBService, private autoservice: AutocompleteService, private renderer: Renderer2, private globalProdSearch: GlobalProdSearch) {
        super(_router, aservice, _message, toastr, vcr, toastrOptions, service);
        this.isLoading = true;
        this.entity = new Entity();
        this.autoDataSource = new AutoDataSource();
        this.searchModel = {};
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
        this.fillAutocomplete();
    }

    ngDoCheck() {
        this.config.height = this.setGridViewHeight(50);
    }

    ngOnDestroy() {
        this.globalProdSearch.singleClickRowSelected.observers = [];
        this.globalProdSearch.doubleClickRowSelected.observers = [];
    }

    public toggleAdvanceSearch() {
        this.SetSpliterHeight(this.windowCurrentHeight);
        if (this.togglePanel.showAdvancedSearch)
            this.CheckNumber.numericInput.nativeElement.setAttribute('maxlength', 10);
    }

    private fillAutocomplete() {
        forkJoin([this.autoservice.GetListItemData({}, ApiActionName.GetAnalystList),
        this.autoservice.GetListItemData({}, ApiActionName.GetTVGuildList),
        this.autoservice.GetListItemData({}, ApiActionName.GetTVR2MGroupList),
        this.autoservice.GetListItemData({}, ApiActionName.GetCalcTypeList),
        this.autoservice.GetListItemData({}, ApiActionName.GetTVReportGroupList),
        this.autoservice.GetListItemData({ ItemValue: 1 }, ApiActionName.GetMFMList)
        ]).subscribe(results => {
            this.autoDataSource.analystList = results[0].json();
            this.autoDataSource.guildList = results[1].json();
            this.autoDataSource.r2mGroupList = results[2].json();
            this.autoDataSource.calcTypeList = results[3].json();
            this.autoDataSource.reportGroupList = results[4].json();
            this.autoDataSource.mfmList = results[5].json();
            this.onChangeDateType(this.getItemFromContainer(this.autoDataSource.dateTypeList, 'A'));
            this.isLoading = false;
        }, errData => { this.isLoading = false });
    }

    public onClickSearch() {
        if (this.validateSearch()) {
            if (this.searchModel.episodeNumber) {
                forkJoin([this.service.SearchData(this.searchModel, this.controllerName),
                this.service.GetData({ PictureNumber: this.searchModel.episodeNumber }, "SharedServices", "GetProductInfo")]).subscribe(results => {
                    this.bindGrid(results[0]);
                    if (results[1].json().entity)
                        this.searchModel.hiddenEpisodeNumber = results[1].json().entity.productId;
                }, error => { this.isLoading = false; });
            }
            else
                this.getGridData(this.searchModel);
        }
    }

    private validateSearch() {
        if (!this.validateDate(this.searchModel.fromDateFormatted)) {
            if (this.searchModel.fromDateFormatted == Formats.DatePlaceHolder)
                this.onChangeDate(null, "fromDate");
            else {
                this.showMessage("Invalid From Date").subscribe(result => {
                    this.setFocusAfterValidation("fromDate");
                });
                return false;
            }
        }
        if (!this.validateDate(this.searchModel.toDateFormatted)) {
            if (this.searchModel.toDateFormatted == Formats.DatePlaceHolder)
                this.onChangeDate(null, "toDate");
            else {
                this.showMessage("Invalid To Date").subscribe(result => {
                    this.setFocusAfterValidation("toDate");
                });
                return false;
            }
        }
        if (this.searchModel.selectedDateType != null && this.searchModel.selectedDateType == "Period End Date") {
            if (this.searchModel.fromDate != null)
                if (!this.validateLastDayOfMonth(this.searchModel.fromDate, "fromDate"))
                    return false;
            if (this.searchModel.toDate != null)
                if (!this.validateLastDayOfMonth(this.searchModel.toDate, "toDate"))
                    return false;
        }
        if (!this.numberRangeValidationWithFocus(this.searchModel.checkNumber, 1, 999999999, 'Check number should range only between 1 and 999999999', "CheckNumber"))
            return false;
        if (!this.numberRangeValidationWithFocus(this.searchModel.versionId, 1, 999999999, 'Version should range only between 1 and 999999999', "version"))
            return false;
        return true;
    }

    public postLoadGridData() {
        let minusPipe = new MinusSignToParens();
        this.GridResult.forEach((d) => {
            if (d.reportingDate)
                d.reportingDate = new Date(this.datePipe.transform(d.reportingDate, Formats.DateFormat));
            if (d.periodEndDate)
                d.periodEndDate = new Date(this.datePipe.transform(d.periodEndDate, Formats.DateFormat));
            if (d.advanceType == "Advance Earned")
                d.balance = null;
        });
        if (this.GridResult.length >= ResidualProcessPymt.GridRowLimit)
            this.showMessage("Result Grid: The entire list cannot be displayed.Please use Talent Advance Extract using Reports tab");
    }

    public onChangeDateType(value) {
        this.searchModel.dateTypeValue = value.itemValue;
        this.searchModel.selectedDateType = value;
    }

    public onChangeMultiselect(value, source) {
        switch (source) {
            case "Analyst":
                [this.searchModel.selectedAnalyst, this.searchModel.preparerString] = this.prepareMultiselectValue(value);
                break;
            case "AdvanceType":
                [this.searchModel.selectedAdvanceType, this.searchModel.advanceTypeString] = this.prepareMultiselectValue(value);
                break;
            case "Guild":
                [this.searchModel.selectedGuild, this.searchModel.guildString] = this.prepareMultiselectValue(value);
                break;
            case "R2MGroup":
                [this.searchModel.selectedR2MGroup, this.searchModel.r2MGroupCodeString] = this.prepareMultiselectValue(value);
                break;
            case "CalcType":
                [this.searchModel.selectedCalcType, this.searchModel.calculateTypeString] = this.prepareMultiselectValue(value);
                break;
            case "ReportGroup":
                [this.searchModel.selectedReportGroup, this.searchModel.ReportGroupString] = this.prepareMultiselectValue(value);
                break;
            case "MFM":
                [this.searchModel.selectedMFM, this.searchModel.MFMCodeString] = this.prepareMultiselectValue(value);
                break;
            default: break;
        }
    }

    public onChangeDate(value, source) {
        switch (source) {
            case "fromDate":
                this.searchModel.fromDate = value;
                this.searchModel.fromDateFormatted = value ? this.ConvertToStringDateFormatFullLength(value) : null;
                break;
            case "toDate":
                this.searchModel.toDate = value;
                this.searchModel.toDateFormatted = value ? this.ConvertToStringDateFormatFullLength(value) : null;
                break;
            default: break;
        }
    }

    public onClearDate(source) {
        switch (source) {
            case "fromDate":
                this.searchModel.fromDate = this.searchModel.fromDateFormatted = null;
                break;
            case "toDate":
                this.searchModel.toDate = this.searchModel.toDateFormatted = null;
                break;
            default: break;
        }
    }

    public onClickReset() {
        this.onClickResetSearch(this.globalSettings, this.renderer);
        this.searchModel = {};
        this.onChangeDateType(this.getItemFromContainer(this.autoDataSource.dateTypeList, 'A'));
    }

    public openFlyoffSearch(mode) {
        this.flyOffMode = mode;
        if (mode == "product")
            this.globalProdSearch.openGlobalProdSearch(true);
    }

    public closeSearch(mode) {
        this.flyOffMode == "Stakeholder" ? setTimeout(() => { this.setFocusAfterValidation('stakeHolder', 'HTML') }) :setTimeout(() => { this.setFocusAfterValidation('product', 'HTML') });
        this.flyOffMode = "";
        this.tempFlyoffRow = null;
    }

    public onClickflyoff(e) {
        this.tempFlyoffRow = e;
    }

    public ondblClickflyoff(e) {
        switch (this.flyOffMode) {
            case "Stakeholder":
                this.searchModel.stakeholderName = e.dataItem.name;
                this.searchModel.stakeHolderId = e.dataItem.stakeHolderId;
                this.searchModel.stakeholderRoleId = e.dataItem.stakeHolderRoleId;
                break;
            case "product":
                this.searchModel.productId = e.dataItem.productId;
                this.searchModel.productTitle = e.dataItem.mpmNumber + ' - ' + e.dataItem.productTitle;
                this.updateProductLocalStorage(e);
                this.globalProdSearch.openGlobalProdSearch(false);
                break;
            default: break;
        }
        this.closeSearch(this.flyOffMode);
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
            case "Stakeholder":
                this.searchModel.stakeholderName = null;
                this.searchModel.stakeHolderId = null;
                this.searchModel.stakeholderRoleId = null;
                break;
            case "product":
                this.searchModel.productId = null;
                this.searchModel.productTitle = null;
                this.searchModel.episodeNumber = null;
                this.searchModel.hiddenEpisodeNumber = null;
                break;
            default: break;
        }
    }
    GridModel = [{ field: 'familyTitle', title: 'Family', width: 120, filterable: true },
    { field: 'productTitle', title: 'Product', width: 150, filterable: true },
    { field: 'issue', title: 'Issue', width: 150, filterable: true },
    { field: 'mpmNumber', title: 'MPM Number', width: 120, filterable: true },
    { field: 'guild', title: 'Guild', width: 70, filterable: true },
    { field: 'talent', title: 'Talent', width: 120, filterable: true },
    { field: 'advanceType', title: 'Advance Type', width: 100, filterable: true },
    { field: 'paymentStatus', title: 'Payment Status', width: 120, filterable: true },
    { field: 'amount', title: 'Amount', width: 90, filterable: true, alignment: 'text-right', filter: 'numeric', format: "#,0.00;(#,0.00)" },
    { field: 'balance', title: 'Balance', width: 90, filterable: true, alignment: 'text-right', filter: 'numeric', format: "#,0.00;(#,0.00)" },
    { field: 'r2MGroup', title: 'R2M Group', width: 70, filterable: true },
    { field: 'r2M', title: 'R2M', width: 70, filterable: true },
    { field: 'versionId', title: 'Version', width: 100, filterable: true },
    { field: 'periodEndDate', title: 'Period End', width: 120, filterable: true, filter: "date", format: "{0:MM/dd/yyyy}" },
    { field: 'reportingDate', title: 'Reporting Date', width: 120, filterable: true, filter: "date", format: "{0:MM/dd/yyyy}" },
    { field: 'runNumber', title: 'Run #', width: 120, filterable: true },
    { field: 'exhibitionYear', title: 'Exhibiton Year', width: 120, filterable: true },
    { field: 'windowNumber', title: 'Window #', width: 120, filterable: true },
    { field: 'levelNumber', title: 'Level #', width: 120, filterable: true },
    { field: 'advnaceSetup', title: 'Setup', width: 150, filterable: true },
    { field: 'jobCategory', title: 'Job Category', width: 100, filterable: true },
    { field: 'payeeName', title: 'Payee', width: 150, filterable: true },
    { field: 'payeeType', title: 'Payee Type', width: 100, filterable: true },
    { field: 'mfmDescription', title: 'Made For Market', width: 100, filterable: true },
    { field: 'advanceDescription', title: 'Advance Description', width: 150, filterable: true }];
}

class Entity { }

class AutoDataSource {
    analystList: Array<ItemData>;
    guildList: Array<ItemData>;
    r2mGroupList: Array<ItemData>;
    calcTypeList: Array<ItemData>;
    mfmList: Array<ItemData>;
    reportGroupList: Array<ItemData>;
    dateTypeList: Array<{ itemValue: string, itemData: string }> =
    [{ itemValue: 'A', itemData: 'All' },
    { itemValue: 'R', itemData: 'Release Date' },
    { itemValue: 'C', itemData: 'Check Date' },
    { itemValue: 'P', itemData: 'Period End Date' },
    { itemValue: 'T', itemData: 'Reporting Date' }];
    advanceTypeList: Array<{ itemValue: string, itemData: string }> =
    [{ itemValue: 'advance', itemData: 'Advance' },
    { itemValue: 'advance_earned', itemData: 'Advance Earned' }];
}