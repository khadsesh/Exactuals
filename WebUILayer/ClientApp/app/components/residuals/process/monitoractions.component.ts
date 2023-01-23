import { Component, ViewContainerRef, Router, Input, EventEmitter, Output, Renderer2 } from '../../angular.component';
import { BaseComponent, ItemData, ButtonPanelAccess } from '../../common/base.component';
import { ParisDBService, AuthenticationService, AutocompleteService } from '../../../../providers/providers.component';
import { GlobalSettings } from '../../../config/global-settings';
import { ToastsManager, ToastOptions } from 'ng2-toastr/ng2-toastr';
import { DialogService } from "../../kendo.component";
import { UserMessages, Formats, ActionFlags, AppsettingsModel, ApiActionName } from '../../common/constants';
import { RowClassArgs } from '@progress/kendo-angular-grid';
import '../../common/extensions';

@Component({
    selector: 'monitoractions',
    templateUrl: './monitoractions.component.html',
    host: {
        '(window:resize)': 'onWindowResize($event)',
        '(click)': 'autoResizeDataContainers()'
    }
})

export class MonitorActionsComponent extends BaseComponent {
    @Input('calledFrom') calledFrom: string;
    @Input('viewType') viewType: string;
    @Input('mySelection') mySelection: any = [];
    @Output('onClickClose') onClickClose = new EventEmitter<any>();
    public messageIndicator: boolean;
    public printQueueData: Array<{ itemValue: string, itemData: string }> = [{ itemData: "None", itemValue: "1" }, { itemData: "Overnight", itemValue: "2" }, { itemData: "Weekend", itemValue: "3" }];
    public collectionTypeData: Array<{ itemValue: string, itemData: string }> = [{ itemData: "By Product", itemValue: "0" }, { itemData: "By Guild", itemValue: "1" }];
    private appsettingsData = new AppsettingsModel();
    public guildList: Array<ItemData>;
    public releaseSubmitted: boolean;

    constructor(public _router: Router, public aservice: AuthenticationService, public _message: DialogService, public toastr: ToastsManager,
        public vcr: ViewContainerRef, public toastrOptions: ToastOptions, private globalSettings: GlobalSettings,
        public service: ParisDBService, private render: Renderer2, private autoservice: AutocompleteService) {
        super(_router, aservice, _message, toastr, vcr, toastrOptions, service);
        this.controllerName = 'ProcessMonitorActions';
        this.config.rowCallback = this.changeGridRowColor;
        this.entity = new Entity();
        this.searchModel = {};
        this.isLoading = true;
    }

    onWindowResize(event) {
        this.resizeFlyOffSearch(20, this.render);
    }

    ngOnInit() {
        this.actualButtonPanelMatrix = new ButtonPanelAccess();
        this.setEntity();
        for (var i = 0; i < this.mySelection.length; i++) {
            let currProduct = this.prepareProductString(this.mySelection[i]);
            this.entity.productStr += currProduct;
        }
        if (this.calledFrom == 'Validate' || this.calledFrom == 'Batch Files - Next Day' || this.calledFrom == 'Batch Files - Immediate') {
            let bindresult: any;
            bindresult = new Object;
            bindresult.message = new Object;
            bindresult.message.status = true;
            bindresult.entityList = [{ "message": "Ready to Validate" }];
            this.bindGrid(bindresult);
            this.service.GetDatafromJSONFile("ClientConfiguration").subscribe(result => {
                this.appsettingsData = result.json();
                let strReportServer = this.appsettingsData.ssrsReportSetting.ssrsReportServerUrl.split('/reportserver?');
                this.entity.reportURL = strReportServer[0] + '/Reports/Pages/Report.aspx?ItemPath=%2f' + this.appsettingsData.ssrsReportSetting.ssrsFolderName + '%2fResiduals%2fPayment+Request+Validation+Log';
                this.isLoading = false;
            }, function (error) { this.isLoading = false; });
            this.isLoading = false;
        }
        else if (this.calledFrom == 'Guild Report') {
            this.autoservice.GetListItemData({}, ApiActionName.GetGuildList).subscribe(result => {
                this.guildList = result.json();
                this.guildList = this.guildList.filter(item => item.itemData !== 'All');
                this.onChangeCollectionType('0');
                this.processMonitorActions();
            }, errData => { this.isLoading = false });
        }
        else
            this.processMonitorActions();
    }

    setEntity() {
        this.entity.calledFrom = this.calledFrom;
        this.entity.viewType = this.viewType;
        this.entity.seqNo = this.getSeqNo();
        if (this.calledFrom == 'Validate' || this.calledFrom == 'Batch Files - Next Day' || this.calledFrom == 'Batch Files - Immediate')
            this.GridModel = this.GridModelV;
    }

    processMonitorActions() {
        if (this.calledFrom == 'Release') {
            if (!this.releaseSubmitted) {
                this.entity.calledMode = "alert_user_mode";
                this.entity.releaseDate = "12/31/2069";
            }
            else {
                this.entity.calledMode = "release_mode";
                this.entity.releaseDate = this.entity.selectedReleaseDate ? this.convertDateToYYYYMMDDFormat(this.entity.selectedReleaseDate) : null;
            }
        }
        this.isLoading = true;
        if (this.calledFrom == 'Validate' && this.entity.calledMode == 'online') {
            var dt = new Date();
            this.searchModel.startTime = dt.toLocaleDateString('en-US').replace(/\u200E/g, '') + ' ' + dt.toLocaleTimeString('en-US', { hour12: true });
        }
        this.service.InsertUpdateData(this.entity, this.controllerName).subscribe(result => {
            let bindresult = result.json();
            bindresult.message = result.json();
            if (bindresult.message.status && ((this.calledFrom == 'Validate' || this.calledFrom == 'Batch Files - Next Day' || this.calledFrom == 'Batch Files - Immediate') && this.entity.calledMode == 'offline')) {
                this.showMessage(bindresult.message.lastUserMessage, "Monitor Action Result").subscribe(result => { this.closeChild(); });
            }
            else if (!bindresult.message.status && ((this.calledFrom == 'Validate' || this.calledFrom == 'Batch Files - Next Day' || this.calledFrom == 'Batch Files - Immediate'))) {
                this.showMessage(bindresult.message.lastUserMessage, "Monitor Action Result").subscribe(result => { this.closeChild(); });
            }
            else if (bindresult.message.status && ((this.calledFrom == 'Release') && (bindresult.message.outParam[0] && bindresult.message.outParam[0].alertUserIndicator == 'Y'))) {
                this.messageIndicator = true;
            }
            else if (bindresult.message.status) {
                if ((this.calledFrom == 'Validate' || this.calledFrom == 'Batch Files - Next Day' || this.calledFrom == 'Batch Files - Immediate') && this.entity.calledMode == 'online') {
                    this.GridModel = this.GridModelV1;
                    if (this.calledFrom == 'Validate' && this.entity.calledMode == 'online') {
                        var dt = new Date();
                        this.searchModel.endTime = dt.toLocaleDateString('en-US').replace(/\u200E/g, '') + ' ' + dt.toLocaleTimeString('en-US', { hour12: true });
                    }
                }
                else if (this.calledFrom == 'Guild Report') {
                    this.GridModel = this.GridModelG;
                    this.entity.guildString = bindresult.message.primaryKey;
                    this.getSelectedGuilds(this.entity.guildString);
                }
                if (this.calledFrom == 'Release' && !this.releaseSubmitted)
                    bindresult.entityList = null;
                else {
                    bindresult.entityList = bindresult.message.outParam;
                    this.bindGrid(bindresult);
                }
            }
            else {
                this.showMessage(bindresult.message.lastUserMessage, UserMessages.showMessageTitle, bindresult.message.userMessages);
                this.loadData();
                this.resizeFlyOffSearch(20, this.render);
            }
            this.isLoading = false;
        }, function (error) { this.isLoading = false; });
    }

    getSelectedGuilds(selectedGuild: any) {
        let selectedGuildIds = selectedGuild.split('~');
        if (selectedGuildIds.length > 0) {
            this.entity.selectedGuild = new Array<ItemData>();
            for (var i = 0; i < this.guildList.length; i++) {
                for (var j = 0; j < selectedGuildIds.length; j++) {
                    if (this.guildList[i].itemValue == selectedGuildIds[j])
                        this.entity.selectedGuild.push(this.guildList[i])
                }
            }
        }
    }

    prepareProductString(item: any) {
        return item.productId + '~' + item.guildStkRoleId.substring(0, item.guildStkRoleId.length - 1) + '~' + this.replaceNull(item.dayId) + '~' + this.replaceNull(item.runId) + '~' + this.replaceNull(item.runNbr) + '~' + item.versionId + '~' + this.replaceNull(this.ConvertToStringDateFormat(item.reportingDate)) + '~' + item.mpmNumber + '~' + item.r2MGroupCds + '|';
    }

    replaceNull(val: any) {
        return val ? val : '';
    }

    public onClickValidate() {
        if (this.calledFrom == 'Batch Files - Next Day' || this.calledFrom == 'Batch Files - Immediate')
            this.entity.calledMode = 'offline';
        this.processMonitorActions();
    }

    public closeChild() {
        this.onClickClose.emit({ calledFrom: this.calledFrom, releaseSubmitted: this.releaseSubmitted });
    }

    getSeqNo(): number {
        switch (this.calledFrom) {
            case "Reject": return 8;
            case "Defer": return 10;
            case "Un-Defer": return 11;
            case "Validate": return 20;
            case "Approve": return 12;
            case "Guild Report": return 18;
            case "Pension Report": return 8;
            case "Return to Analyst": return 13;
            case "Release": return 14;
            case "Certify": return 16;
            case "Batch Files - Next Day": return 30;
            case "Batch Files - Immediate": return 30;
            default: return 0;
        }
    }

    public postLoadGridData() {
        this.autoResizeDataContainers();
    }

    private changeGridRowColor(context: RowClassArgs) {
        let cssName = '';
        switch (context.dataItem.errorIndicator) {
            case "Y":
                cssName = "red";
                break;
            default:
                break;
        }
        return cssName;
    }

    public onChangePrintQueue(value) {
        this.entity.printQueue = value.itemValue;
        this.entity.selectedPrintQueueData = value;
    }

    public onChangeCollectionType(value) {
        this.entity.collectionType = value ? value : null;
        this.entity.selectedCollectionTypeData = this.getItemData(this.collectionTypeData, value);
    }

    public onChangeReleaseDate(value) {
        this.entity.selectedReleaseDate = value;
        this.entity.releaseDate = this.ConvertToStringDateFormatFullLength(value);
    }

    public onClearReleaseDate() {
        this.entity.releaseDate = this.searchModel.selectedReleaseDate = this.entity.dayId = null;
    }

    public onClickSubmit() {
        if (this.entity.selectedReleaseDate && !this.isValidDateRange("Release Date", this.entity.selectedReleaseDate, 1900, 2079))
            return false;
        if (!this.validateDate(this.entity.releaseDate)) {
            if (this.entity.releaseDate == Formats.DatePlaceHolder)
                this.entity.releaseDate = null;
            else {
                this.showMessage("Invalid Release Date ").subscribe(result => {
                    this.setFocusAfterValidation("releaseDate");
                });
                return false;
            }
        }
        if (this.entity.copies != null && this.entity.copies < 0) {
            this.showMessage("Copies accepts only numbers").subscribe(result => {
                this.setFocusAfterValidation("copies");
            });
            return false;
        }
        this.releaseSubmitted = true;
        this.processMonitorActions();
    }

    public onChangeMultiselect(value, source) {
        switch (source) {
            case "Guild":
                [this.entity.selectedGuild, this.entity.guildString] = this.prepareMultiselectValue(value);
                break;
            default: break;
        }
    }

    public processGridResultBeforeLoadData() {
        if (this.GridResult && this.calledFrom == 'Guild Report')
            this.GridResult.forEach((d) => {
                this.highlightedRows.push(d.myIndex);
            });
    }

    public onClickView() {
        let runNbrs = '', selectedGuild = '', versionIds = '';
        if (this.GridResult && this.highlightedRows.length > 0) {
            this.selectedRow = this.GridResult[this.highlightedRows.length - 1]
            if ((this.selectedRow.runString != null)) {
                let arrRunNbr = this.selectedRow.runString.toString().split(',').sort();
                runNbrs = '&run_nbrs=' + arrRunNbr[arrRunNbr.length - 1];
            }
            else
                runNbrs = '&run_nbrs='
            if (this.selectedRow.versionId != null) {
                let arrVersionId = this.selectedRow.versionId.toString().split(',').sort();
                versionIds = '&version_id=' + arrVersionId[arrVersionId.length - 1];
            }
            else
                versionIds = '&version_id=';
        }
        else {
            this.showMessage("Please select a row.");
            return;
        }
        if (!this.entity.guildString) {
            this.showMessage("Please select one or more guilds.");
            return;
        }
        else {
            for (var i = 0; i < this.entity.selectedGuild.length; i++) {
                if (selectedGuild == "")
                    selectedGuild = "&guild_stk_role_id1=" + this.entity.selectedGuild[i].itemValue;
                else
                    selectedGuild = selectedGuild + "&guild_stk_role_id1=" + this.entity.selectedGuild[i].itemValue;
            }
        }
        this.isLoading = true;
        this.service.GetDatafromJSONFile("ClientConfiguration").subscribe(result => {
            this.appsettingsData = result.json();
            let strReportServer = this.appsettingsData.ssrsReportSetting.ssrsReportServerUrl.split('/reportserver?');
            this.entity.reportURL = strReportServer[0] + '/reportserver?%2f' + this.appsettingsData.ssrsReportSetting.ssrsFolderName + '%2fResiduals';
            if (this.selectedRow.dayId != null && this.selectedRow.runString == null) {
                this.entity.reportURL += "%2fGuild%20Payment%20Report&product_id1=" + this.selectedRow.productId;
                this.entity.reportURL += selectedGuild;
                this.entity.reportURL += "&quarter_ending=" + this.convertDateToYYYYMMDDFormat(this.ConvertToDateFormat(this.selectedRow.dayId)) + versionIds;
            }
            else if (this.selectedRow.dayId != null && this.selectedRow.runString != null) {
                this.entity.reportURL += "%2fGuild%20Payment%20Report%20TV%20Revenue%20Based&product_id1=" + this.selectedRow.productId;
                this.entity.reportURL += selectedGuild;
                this.entity.reportURL += "&quarter_ending=" + this.convertDateToYYYYMMDDFormat(this.ConvertToDateFormat(this.selectedRow.dayId)) + versionIds + runNbrs;
            }
            else if (this.selectedRow.dayId == null && this.selectedRow.runString != null) {
                this.entity.reportURL += "%2fGuild%20Payment%20Report%20TV%20Run%20Based&product_id1=" + this.selectedRow.productId;
                this.entity.reportURL += selectedGuild;
                this.entity.reportURL += runNbrs + versionIds;
                this.entity.reportURL += "&reporting_date=" + this.selectedRow.periodEnding;
            }
            var winLeft = (screen.width - 400) / 2;
            var winTop = (screen.height - 980) / 2;
            window.open(this.entity.reportURL, "rpt", 'dependent=yes, alwaysRaised=yes, height=' + 980 + ', location=no, menubar=no, resizable=yes, scrollbars=yes, titlebar=no, toolbar=no, width=' + 700 + ', top=' + winTop + ', left=' + winLeft)
            this.isLoading = false;
        }, function (error) { this.isLoading = false; });
    }

    GridModel = [{ field: "seriesTitle", title: "Series", width: 120, filterable: true },
    { field: "productTitle", title: "Product", width: 160, filterable: true },
    { field: "guildName", title: "Guild", width: 40, filterable: true },
    { field: "r2MGroupCode", title: "R2M Group", width: 70, filterable: true },
    { field: "periodEnding", title: "Period End", width: 100, filterable: true },
    { field: "runNumber", title: "Run #", width: 50, filterable: true },
    { field: "reArrangedRunNbr", title: "Rearranged", width: 100, filterable: true },
    { field: "r2MCode", title: "R2M", width: 50, filterable: true },
    { field: "result", title: "Status", width: 460, filterable: true }];

    GridModelV = [{ field: "message", title: "Message", width: 250, filterable: true }]

    GridModelV1 = [{ field: "sapCompCode", title: "SAP Comp Code", width: 100, filterable: true },
    { field: "sapFormat", title: "SAP Format", width: 100, filterable: true },
    { field: "sapglAcct", title: "SAP GL Acct", width: 100, filterable: true },
    { field: "sapMarket", title: "SAP Market", width: 100, filterable: true },
    { field: "sapmpm", title: "SAP MPM", width: 100, filterable: true },
    { field: "sapTerritory", title: "SAP Territory", width: 100, filterable: true },
    { field: "sapInternalOrder", title: "SAP Internal Order", width: 150, filterable: true },
    { field: "vendorId", title: "Vendor Id", width: 100, filterable: true },
    { field: "errorMessage", title: "Error Message", width: 230, filterable: true }];

    GridModelG = [{ field: "seriesTitle", title: "Series / Title", width: 100, filterable: true },
    { field: "sapmpm", title: "MPM Number", width: 100, filterable: true },
    { field: "productTitle", title: "Episode", width: 100, filterable: true },
    { field: "dayId", title: "Period Ending", width: 100, filterable: true },
    { field: "runString", title: "Run(s)", width: 100, filterable: true },
    { field: "r2MGroupCode", title: "Run R2M", width: 100, filterable: true },
    { field: "versionId", title: "Version", width: 150, filterable: true },
    { field: "periodEnding", title: "Reporting Date", width: 80, filterable: true, filter: 'date', format: "{0:MM/dd/yyyy}" },
    { field: "rptGroup", title: "Reporting Group Code", width: 130, filterable: true }];
}

class Entity {
    calledMode: string = 'online';
    processMode: string = '3';
    Flag: ActionFlags = ActionFlags.Update;
    productStr: string = '';
    calledFrom: string = '';
    viewType: string = 'T';
    seqNo: string = '';
    reportURL: string = '';
    printQueue: string = '1';
    selectedPrintQueueData: any = { itemData: "None", itemValue: "1" };
    collectionType: string = '';
    selectedCollectionTypeData: string = '';
    selectedReleaseDate: Date = null;
    releaseDate: string = '';
    selectedGuild: string = '';
    guildString: string = '';
}