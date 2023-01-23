import { Component, ViewContainerRef, Router, Renderer2, ViewChild } from '../../angular.component';
import { BaseComponent, ItemData, } from '../../common/base.component';
import { ParisDBService, AuthenticationService, AutocompleteService } from '../../../../providers/providers.component';
import { GlobalSettings } from '../../../config/global-settings';
import { ToastsManager, ToastOptions } from 'ng2-toastr/ng2-toastr';
import { DialogService, } from "../../kendo.component";
import { ApiActionName, UserMessages, ToasterType, Formats } from '../../common/constants';
import { forkJoin } from 'rxjs/observable/forkJoin';

@Component({
    selector: 'reportsforecastingextractres',
    templateUrl: './reportsforecastingextractres.component.html',
    host: { '(window:resize)': 'onWindowResize($event)' }
})
export class ReportsForecastingExtractResComponent extends BaseComponent {
    public autoDataSource: AutoDataSource;
    public selectedMenuValue: any;
    @ViewChild("taxRate") taxRate: any;

    constructor(public _router: Router, public aservice: AuthenticationService, public _message: DialogService, public toastr: ToastsManager, public vcr: ViewContainerRef, public toastrOptions: ToastOptions, private globalSettings: GlobalSettings, public service: ParisDBService, private autoservice: AutocompleteService, private renderer: Renderer2) {
        super(_router, aservice, _message, toastr, vcr, toastrOptions, service);
        this.isLoading = true;
        this.searchModel = new SearchModel();
        this.autoDataSource = new AutoDataSource();
        this.selectedMenuValue = { itemData: "Forecasting Extract", itemValue: "/residuals/process/reports-forecasting-extract" };
    }

    ngOnInit() {
        this.setWindowAccessId(this.globalSettings);
        this.SetSpliterHeight(window.innerHeight);
        this.windowCurrentHeight = window.innerHeight;
        this.taxRate.numericInput.nativeElement.setAttribute('maxlength', 8);
        this.fillAutocomplete();
    }

    private fillAutocomplete() {
        forkJoin([this.autoservice.GetListItemData({}, ApiActionName.GetTVReportGroupList),
        this.autoservice.GetListItemData({}, ApiActionName.GetTVStatusList),
        this.autoservice.GetListItemData({}, ApiActionName.GetTVGuildList),
        this.autoservice.GetListItemData({}, ApiActionName.GetTVR2MGroupList),
        this.autoservice.GetListItemData({}, ApiActionName.GetRecipientList),
        this.service.GetData({}, "SharedServices", "GetLoggedInUser")]).subscribe(results => {
            this.autoDataSource.reportGroupList = results[0].json();
            this.autoDataSource.statusList = results[1].json();
            this.autoDataSource.guildList = results[2].json();
            this.autoDataSource.r2mGroupList = results[3].json();
            this.autoDataSource.recipientList = results[4].json();
            this.searchModel.currentUser = results[5].json().entity.userId;
            this.onChangeAutoComplete('EP', 'levelList');
            this.onChangeAutoComplete(this.searchModel.currentUser, 'recipientList');
            this.onChangeAutoComplete(this.getItemFromContainer(this.autoDataSource.dateTypeList, 'RL'), 'dateTypeList');
            this.isLoading = false;
        }, errData => { this.isLoading = false });
    }

    public onChangeMultiselect(value, source) {
        switch (source) {
            case "ReportGroup":
                [this.searchModel.selectedReportGroup, this.searchModel.reportGroupString] = this.prepareMultiselectValue(value);
                break;
            case "Status":
                [this.searchModel.selectedStatus, this.searchModel.statusString] = this.prepareMultiselectValue(value);
                break;
            case "Guild":
                [this.searchModel.selectedGuild, this.searchModel.guildString] = this.prepareMultiselectValue(value);
                break;
            case "R2MGroup":
                [this.searchModel.selectedR2MGroup, this.searchModel.r2MGroupString] = this.prepareMultiselectValue(value);
                break;
            default: break;
        }
    }

    public onChangeDate(value, mode) {
        switch (mode) {
            case 'dateFrom':
                this.searchModel.dateFrom = value;
                this.searchModel.dateFromFormatted = value ? this.ConvertToStringDateFormatFullLength(value) : null;
                break;
            case 'dateTo':
                this.searchModel.dateTo = value;
                this.searchModel.dateToFormatted = value ? this.ConvertToStringDateFormatFullLength(value) : null;
                break;
            default:
                break;
        }
    }

    public onClearDate(mode) {
        switch (mode) {
            case 'dateFrom':
                this.searchModel.dateFrom = this.searchModel.dateFromFormatted = null;
                break;
            case 'dateTo':
                this.searchModel.dateTo = this.searchModel.dateToFormatted = null;
                break;
            default:
                break;
        }
    }

    public onChangeAutoComplete(value, mode) {
        switch (mode) {
            case 'dateTypeList':
                this.searchModel.dateTypeCode = value.itemValue;
                this.searchModel.dateTypeDesc = value;
                break;
            case 'productTypeList':
                this.searchModel.productTypeCode = value ? value : null;
                this.searchModel.productTypeDesc = this.getItemData(this.autoDataSource.productTypeList, value, null);
                break;
            case 'levelList':
                this.searchModel.levelCode = value ? value : null;
                this.searchModel.levelDesc = this.getItemData(this.autoDataSource.levelList, value, null);
                break;
            case 'recipientList':
                this.searchModel.recipientCode = value ? value : null;
                this.searchModel.recipientDesc = this.getItemData(this.autoDataSource.recipientList, value, null);
                break;
            default:
                break;
        }
    }

    public onClickExtract() {
        if (!this.numberRangeValidationWithFocus(this.searchModel.taxRate, 0.0000, 999.9999, 'Payroll Tax Rate should range only between 0.0000 and 999.9999', "taxRate"))
            return false;
        if (!this.validateDate(this.searchModel.dateFromFormatted)) {
            if (this.searchModel.dateFromFormatted == Formats.DatePlaceHolder)
                this.onChangeDate(null, "dateFrom");
            else {
                this.showMessage("Invalid From Date").subscribe(result => {
                    this.setFocusAfterValidation("dateFrom");
                });
                return false;
            }
        }
        if (!this.validateDate(this.searchModel.dateToFormatted)) {
            if (this.searchModel.dateToFormatted == Formats.DatePlaceHolder)
                this.onChangeDate(null, "dateTo");
            else {
                this.showMessage("Invalid To Date").subscribe(result => {
                    this.setFocusAfterValidation("dateTo");
                });
                return false;
            }
        }
        if (this.searchModel.dateFrom && !this.isValidDateRange("Date From", this.searchModel.dateFrom))
            return;
        if (this.searchModel.dateTo && !this.isValidDateRange("Date To", this.searchModel.dateTo))
            return;
        else {
            this.isLoading = true;
            this.searchModel.reportType = 'forecast';
            this.service.InsertUpdateData(this.searchModel, this.controllerName).subscribe(result => {
                this.message = result.json();
                if (this.message.status) {
                    this.showToastrMessage(this.message.lastUserMessage, '', ToasterType.Success);
                    this.showMessage("Your request has been submitted and will be e-mailed to the specified recipient");
                }
                else
                    this.showMessage(this.message.lastUserMessage, UserMessages.showMessageTitle, this.message.userMessages);
                this.isLoading = false;
            }, errData => { this.isLoading = false });
        }
    }

    public onClickClear() {
        this.onClearDate('dateFrom');
        this.onClearDate('dateTo');
        this.onChangeMultiselect(null, 'ReportGroup');
        this.onChangeMultiselect(null, 'Status');
        this.onChangeMultiselect(null, 'Guild');
        this.onChangeMultiselect(null, 'R2MGroup');
        this.onChangeAutoComplete(this.getItemFromContainer(this.autoDataSource.dateTypeList, 'RL'), 'dateTypeList');
        this.onChangeAutoComplete(null, 'productTypeList');
        this.onChangeAutoComplete('EP', 'levelList');
        this.onChangeAutoComplete(this.searchModel.currentUser, 'recipientList');
        this.searchModel.breakoutByR2MGroupIndicator = false;
        this.searchModel.taxRate = null;
        this.onClickResetSearch(this.globalSettings, this.renderer);
    }
}


class AutoDataSource {
    reportGroupList: Array<ItemData>;
    statusList: Array<ItemData>;
    guildList: Array<ItemData>;
    r2mGroupList: Array<ItemData>;
    dateTypeList: Array<{ itemValue: string, itemData: string }> = [{ itemValue: 'RL', itemData: 'Release Date' },
    { itemValue: 'DU', itemData: 'Due Date' },
    { itemValue: 'CR', itemData: 'Calc Creation Date' },
    { itemValue: 'CH', itemData: 'Check Date' },
    { itemValue: 'CO', itemData: 'Completion Date' },
    { itemValue: 'PE', itemData: 'Period End' }];
    productTypeList: Array<{ itemValue: string, itemData: string }> = [{ itemValue: 'FF', itemData: 'Theatrical' },
    { itemValue: 'TVMOW', itemData: 'TV-Non Episodic' },
    { itemValue: 'TVSER', itemData: 'TV-Episodic' }];
    levelList: Array<{ itemValue: string, itemData: string }> = [{ itemValue: 'SE', itemData: 'Series' },
    { itemValue: 'SA', itemData: 'Season' },
    { itemValue: 'EP', itemData: 'Episode/Title' }];
    recipientList: Array<ItemData>;
}

class SearchModel { }