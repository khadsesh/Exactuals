import { Component, ViewContainerRef, Router, HostListener, Renderer2, NgZone } from '../../angular.component';
import { ItemData } from '../../common/base.component';
import { ParisDBService, AuthenticationService, AutocompleteService, GlobalProdSearch } from '../../../../providers/providers.component';
import { GlobalSettings } from '../../../config/global-settings';
import { ToastsManager, ToastOptions } from 'ng2-toastr/ng2-toastr';
import { DialogService, SelectableSettings, CheckableSettings } from "../../kendo.component";
import { ApiActionName, UserMessages, KeyCodes, Formats, AppsettingsModel, ActionFlags, ToasterType } from '../../common/constants';
import { forkJoin } from 'rxjs/observable/forkJoin';
import { BaseTreeComponent } from '../../common/basetree.component';

@Component({
    selector: 'monitorres',
    templateUrl: './monitorres.component.html',
    host: { '(window:resize)': 'onWindowResize($event)' }
})
export class MonitorResComponent extends BaseTreeComponent {
    private guildUserDetail: any;
    public mySelection: any = [];
    public productString: string[] = [];
    public dialogTitle: string = "Action Results List"
    public viewTypeData: Array<{ itemValue: string, itemData: string }> = [{ itemData: "Title", itemValue: "T" }, { itemData: "Title & Guild", itemValue: "G" }, { itemData: "Title, Guild & R2M", itemValue: "R" }];
    public autoDataSource: AutoDataSource = new AutoDataSource();
    public flyOffMode: string = '';
    private tempFlyoffRow: any;
    private appsettingsData = new AppsettingsModel();
    public checkableSetting: CheckableSettings = {
        checkChildren: false,
        enabled: false,
        checkParents: false
    }
    public amtFieldsIds: any = [];
    public GridModel: any;

    constructor(public _router: Router, public aservice: AuthenticationService, public _message: DialogService, public toastr: ToastsManager, public vcr: ViewContainerRef, public toastrOptions: ToastOptions,
        private globalSettings: GlobalSettings, public service: ParisDBService, private autoservice: AutocompleteService, private renderer: Renderer2, private globalProdSearch: GlobalProdSearch, private zone: NgZone) {
        super(_router, aservice, _message, toastr, vcr, toastrOptions, service);
        this.searchModel = {};
        this.treeEntity = new TreeEntity();
        this.entity = new Entity();
        this.isLoading = true;
        this.config.selectable.mode = 'multiple';
        this.config.selectable.checkboxOnly = false;
        this.globalProdSearch.singleClickRowSelected.subscribe(row => {
            this.tempFlyoffRow = { dataItem: row };
            this.onFlyOffOk();
        });
        this.globalProdSearch.doubleClickRowSelected.subscribe(row => {
            this.ondblClickflyoff(row);
        });
    }

    ngDoCheck() {
        this.zone.runOutsideAngular(() => {
            this.treeViewHeight = this.setTreeViewHeight(50);
            this.config.height = this.setGridViewHeight(50);
        });
    }

    ngOnInit() {
        this.setWindowAccessId(this.globalSettings);
        this.SetSpliterHeight(window.innerHeight);
        this.windowCurrentHeight = window.innerHeight;
        this.fillAutocomplete();
    }

    ngOnDestroy() {
        this.globalProdSearch.singleClickRowSelected.observers = [];
        this.globalProdSearch.doubleClickRowSelected.observers = [];
    }

    private fillAutocomplete() {
        forkJoin([this.autoservice.GetListItemData({}, ApiActionName.GetAnalystList),
        this.autoservice.GetListItemData({}, ApiActionName.GetTVStatusList),
        this.autoservice.GetListItemData({}, ApiActionName.GetTVGuildList),
        this.autoservice.GetListItemData({}, ApiActionName.GetTVR2MGroupList),
        this.autoservice.GetListItemData({}, ApiActionName.GetCalcTypeList),
        this.autoservice.GetListItemData({}, ApiActionName.GetTVReportGroupList),
        this.service.GetData({}, "SharedServices", "GetGuildUserDetail")]).subscribe(results => {
            this.autoDataSource.analystList = results[0].json();
            this.autoDataSource.statusList = results[1].json();
            this.autoDataSource.guildList = results[2].json();
            this.autoDataSource.r2mGroupList = results[3].json();
            this.autoDataSource.calcTypeList = results[4].json();
            this.autoDataSource.reportGroupList = results[5].json();
            this.guildUserDetail = results[6].json().entity;
            this.onChangeViewType(this.getItemFromContainer(this.viewTypeData, 'T'));
            this.isLoading = false;
        }, errData => { this.isLoading = false });
    }

    public onClickSearch() {
        if (this.validateSearch()) {
            this.selectedNode = null;
            this.treeEntity.expandedKeys = [];
            this.mySelection = [];
            this.gridData = this.GridResult = null;
            this.ChangePanSizeToMax();
            if (!this.searchModel.productTitle)
                this.searchModel.productId = null;
            this.isLoading = true;
            if (this.searchModel.statusString == "2208") {
                this.togglePanel.showPanelDetail = this.togglePanel.showPanelUpdate = true;
                this.panSize = 10;
                forkJoin([this.service.SearchData(this.searchModel, this.controllerName)]).subscribe(results => {
                    let result = results[0].json();
                    result.message = results[0].json().message;
                    if (result.message.status) {
                        result.entityList = results[0].json().entityList[0].processMonitorDetailGridModel;
                        this.bindGrid(result);
                    }
                    else {
                        this.showMessage(result.message.lastUserMessage, UserMessages.showMessageTitle, result.message.userMessages);
                        this.loadData();
                    }
                    this.isLoading = false;
                }, errData => { this.isLoading = false });
            }
            else {
                this.GetTreeData(this.searchModel);
                this.treeEntity.expandAllNodes = false;
                this.gridData = null;
                this.mode = '';
                this.togglePanel.showPanelDetail = this.togglePanel.showPanelUpdate = false;
            }
        }
    }

    public GetTreeData(searchModel) {
        this.isLoading = true;
        this.treeEntity.treeNodes = null;
        this.service.SearchTreeData(searchModel, this.controllerName).subscribe(result => {
            if (result.json().message.status) {
                if (result.json().entityList.length > 0) {
                    this.entity.expandedKeys = [];
                    this.getTreeNodeFullPath({ childNodes: result.json().entityList });
                    this.treeEntity.selectedKeys = [];
                    this.treeEntity.selectedKeys.push(this.searchModel.myIndex);
                    this.treeEntity.treeNodes = result.json().entityList;
                    this.postGetTreeData();
                }
                else
                    this.showToastrMessage('No data found', '', ToasterType.Info);
            }
            else
                this.showToastrMessage(result.json().message.lastUserMessage, '', ToasterType.Info);
            this.isLoading = false;
        }, errData => { this.isLoading = false; });
    }

    private validateSearch(): boolean {
        if (this.searchModel.selectedPeriodEndDate && !this.isValidDateRange("Period End", this.searchModel.selectedPeriodEndDate, 1900, 2079))
            return false;
        if (!this.validateDate(this.searchModel.periodEndDate)) {
            if (this.searchModel.periodEndDate == Formats.DatePlaceHolder)
                this.searchModel.periodEndDate = null;
            else {
                this.showMessage("Invalid Period End Date ").subscribe(result => {
                    this.setFocusAfterValidation("periodEndDate");
                });
                return false;
            }
        }
        if (this.searchModel.selectedReportingDate && !this.isValidDateRange("Reporting Date", this.searchModel.selectedReportingDate, 1900, 2079))
            return false;
        if (!this.validateDate(this.searchModel.reportingDate)) {
            if (this.searchModel.reportingDate == Formats.DatePlaceHolder)
                this.searchModel.reportingDate = null;
            else {
                this.showMessage("Invalid Reporting Date ").subscribe(result => {
                    this.setFocusAfterValidation("reportingDate");
                });
                return false;
            }
        }
        if (this.searchModel.selectedPeriodEndDate && !this.validateLastDayOfMonth(this.searchModel.selectedPeriodEndDate, "periodEndDate"))
            return false;
        if ((this.searchModel.selectedCalcType && this.searchModel.selectedCalcType.filter((item) => { if (item.itemData == "Usage Based") return item }).length > 0) && this.searchModel.selectedPeriodEndDate) {
            this.showMessage("Period end is not applicable for usage calcs.").subscribe(result => {
                this.setFocusAfterValidation("periodEndDate");
            });
            return false;
        }
        if (!this.numberRangeValidationWithFocus(this.searchModel.versionId, 1, 999999999, 'Version should range only between 1 and 999999999', "versionId"))
            return false;
        return true;
    }

    public onClickReset() {
        this.onClickResetSearch(this.globalSettings, this.renderer);
        this.searchModel = [];
        this.mySelection = [];
        this.onChangeViewType(this.getItemFromContainer(this.viewTypeData, 'T'));
        this.treeEntity.treeNodes = null;
        this.gridData = this.GridResult = null;
        this.postClearFlyOffSearch("Product");
    }

    public onTreeNodeSelect(e) {
        this.mySelection = [];
        this.gridData = this.GridResult = null;
        this.selectedNode = e.dataItem;
        this.mode = UserMessages.PageModeView;
        this.treeEntity.expandedKeys = [];
        e.dataItem.nodeFullPath.forEach(d => { this.treeEntity.expandedKeys.push(d) });
        this.expandNodeAndChild(this.selectedNode);
        this.setTogglePanel(true, true, true);
        this.ChangePanSizeToMin();
        this.searchModel.callMode = 'G';
        this.searchModel.productId = !this.searchModel.productTitle ? e.dataItem.nodeId1 : this.searchModel.productId;
        this.GridModel = this.searchModel.ViewType == 'T' ? this.GridModelT : this.searchModel.ViewType == 'R' ? this.GridModelR : this.GridModelG
        this.getGridSelectedRecord(this.searchModel);
        this.prepareMenus();
    }

    public postGetTreeData() {
        if (this.treeEntity.treeNodes && !this.treeEntity.treeNodes[0].childNodes)
            this.treeEntity.treeNodes[0].nodeDescription = "No data found";
    }

    public postSelectedRecord() {
        this.GridResult = this.entity.processMonitorDetailGridModel;
        this.addRemoveGridModelField('sagStatus', 'SAG (Status)', 'Remove');
        this.addRemoveGridModelField('dgaStatus', 'DGA (Status)', 'Remove');
        this.addRemoveGridModelField('wgaStatus', 'WGA (Status)', 'Remove');
        this.addRemoveGridModelField('afmStatus', 'AFM (Status)', 'Remove');
        this.addRemoveGridModelField('iatseStatus', 'IATSE (Status)', 'Remove');
        if (this.GridResult && this.GridResult.length > 0 && this.GridResult[0]) {
            if (this.GridResult[0].sagStatus)
                this.addRemoveGridModelField('sagStatus', 'SAG (Status)', 'Add');
            if (this.GridResult[0].dgaStatus)
                this.addRemoveGridModelField('dgaStatus', 'DGA (Status)', 'Add');
            if (this.GridResult[0].wgaStatus)
                this.addRemoveGridModelField('wgaStatus', 'WGA (Status)', 'Add');
            if (this.GridResult[0].afmStatus)
                this.addRemoveGridModelField('afmStatus', 'AFM (Status)', 'Add');
            if (this.GridResult[0].iatseStatus)
                this.addRemoveGridModelField('iatseStatus', 'IATSE (Status)', 'Add');
        }
        this.loadData();
    }

    public onChangeMultiselect(value, source) {
        switch (source) {
            case "Analyst":
                [this.searchModel.selectedAnalyst, this.searchModel.preparerString] = this.prepareMultiselectValue(value);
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
            case "CalcType":
                [this.searchModel.selectedCalcType, this.searchModel.calcTypeString] = this.prepareMultiselectValue(value);
                break;
            case "ReportGroup":
                [this.searchModel.selectedReportGroup, this.searchModel.reportGroupString] = this.prepareMultiselectValue(value);
                break;
            default: break;
        }
    }

    public openFlyoffSearch(mode) {
        this.globalProdSearch.openGlobalProdSearch(true);
        this.tempFlyoffRow = null;
    }

    public closeDlg(childPageInfo) {
        if (childPageInfo && childPageInfo.calledFrom != 'Validate' && childPageInfo.calledFrom != 'Guild Report' && childPageInfo.calledFrom != 'Batch Files - Next Day' && childPageInfo.calledFrom != 'Batch Files - Immediate') {
            if (childPageInfo.calledFrom == 'Release' && childPageInfo.releaseSubmitted)
                this.onRefresh();
            else if (childPageInfo.calledFrom != 'Release')
                this.onRefresh();
        }
        this.entity.calledFrom = '';
        this.selectedMenuItem.menuItem.displayName = "";
    }

    public onClickflyoff(e) {
        this.tempFlyoffRow = e;
    }

    public ondblClickflyoff(e) {
        this.searchModel.productId = e.dataItem.productId;
        this.searchModel.productTitle = e.dataItem.mpmNumber + ' - ' + e.dataItem.productTitle;
        this.updateProductLocalStorage(e);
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
        switch (source) {
            case "Product":
                this.searchModel.productId = null;
                this.searchModel.productTitle = null;
                this.searchModel.episodeNumber = null;
                break;
            default: break;
        }
    }

    public onChangePeriodEndDate(value) {
        this.searchModel.selectedPeriodEndDate = value;
        this.searchModel.periodEndDate = this.ConvertToStringDateFormatFullLength(value);
    }

    public onClearPeriodEndDate() {
        this.searchModel.periodEndDate = this.searchModel.selectedPeriodEndDate = this.entity.dayId = null;
    }

    public onChangeReportingDate(value) {
        this.searchModel.selectedReportingDate = value;
        this.searchModel.reportingDate = this.ConvertToStringDateFormatFullLength(value);
    }

    public onClearReportingDate() {
        this.searchModel.reportingDate = this.searchModel.selectedReportingDate = this.entity.dayId = null;
    }

    public onChangeViewType(value) {
        this.searchModel.ViewType = value.itemValue;
        this.searchModel.selectedViewTypeData = value;
    }

    public toggleAdvanceSearch() {
        this.SetSpliterHeight(this.windowCurrentHeight);
    }

    private prepareMenus() {
        this.menuItems = [];
        if (this.searchModel.ViewType == "T") {
            if ((this.guildUserDetail.departmentDesc == "RESIDUALS") && (this.guildUserDetail.jobTitle == "DIRECTOR" || this.guildUserDetail.jobTitle == "MANAGER" || this.guildUserDetail.jobTitle == "ANALYST")) {
                this.menuItems = [{ displayName: 'Reject', index: 1, isEnable: true, shortCutKey: 'Alt + R' },
                { displayName: 'Defer', index: 2, isEnable: true, shortCutKey: 'Alt + D' },
                { displayName: 'Un-Defer', index: 3, isEnable: true, shortCutKey: 'Alt + U' },
                { displayName: 'Validate', index: 4, isEnable: true }]
            }
            //  if (this.guildUserDetail.jobTitle != "DIRECTOR" && this.guildUserDetail.jobTitle != "MANAGER" && this.guildUserDetail.jobTitle != "CONTROLLER" && this.guildUserDetail.jobTitle != "EXEC DIRECTOR" && this.guildUserDetail.jobTitle != "VICE PRESIDENT" && this.guildUserDetail.jobTitle != "") {
            if (this.guildUserDetail.departmentDesc == "RESIDUALS" && this.guildUserDetail.jobTitle == "ANALYST") {
                this.menuItems.push({ displayName: 'Approve', index: 5, isEnable: true, shortCutKey: 'Alt + A' });
            }
            this.menuItems.push({ displayName: 'Guild Report', index: 6, isEnable: true, shortCutKey: 'Alt + G' });

            if (((this.guildUserDetail.departmentDesc == "RESIDUALS") && (this.guildUserDetail.jobTitle == "DIRECTOR" || this.guildUserDetail.jobTitle == "MANAGER" || this.guildUserDetail.jobTitle == "CONTROLLER" || this.guildUserDetail.jobTitle == "EXEC DIRECTOR" || this.guildUserDetail.jobTitle == "VICE PRESIDENT")) || ((this.guildUserDetail.departmentDesc == "FCA") && (this.guildUserDetail.jobTitle == "VICE PRESIDENT"))) {
                this.menuItems.push({ displayName: 'Return to Analyst', index: 7, isEnable: true });
                this.menuItems.push({ displayName: 'Release', index: 8, isEnable: true, shortCutKey: 'Alt + E' });
                this.menuItems.push({ displayName: 'Certify', index: 9, isEnable: true, shortCutKey: 'Alt + C' });
                this.menuItems.push({ displayName: 'Batch Files - Next Day', index: 10, isEnable: true, shortCutKey: 'Alt + B' });
                this.menuItems.push({ displayName: 'Batch Files - Immediate', index: 10, isEnable: true, shortCutKey: 'Alt + I' });
                this.menuItems.push({ displayName: 'Obligation Detail Report', index: 11, isEnable: true, shortCutKey: 'Alt + V' });
            }
            this.menuItems.push({ displayName: 'Merge Guild Report', index: 12, isEnable: true });
            this.menuItems.push({ displayName: 'Merge Guild Totals', index: 13, isEnable: true });
        }
        else
            this.menuItems = [{ displayName: 'Obligation Detail Report', index: 1, isEnable: true, shortCutKey: 'Alt + V' }];
    }

    public onMenuItemClicked(e) {
        this.entity.calledFrom = '';
        if (this.mySelection.length == 0) {
            this.showMessage("Please select one or more rows to perform an action");
            this.selectedMenuItem.menuItem.displayName = "";
            return;
        }
        this.selectedMenuItem.menuItem.displayName = e.menuItem.displayName;
        this.selectedMenuItem.menuItem.isEnable = this.menuItems.length > 0 ? this.menuItems.find(i => i.displayName == this.selectedMenuItem.menuItem.displayName) ? this.menuItems.find(i => i.displayName == this.selectedMenuItem.menuItem.displayName).isEnable : false : false;
        let selrow = this.selectedRow ? this.selectedRow.rowIndex : e.dataItem.rowIndex;
        let selcol = this.selectedRow ? this.selectedRow.columnIndex : e.dataItem.columnIndex;
        let cell_text = this.selectedRow ? this.selectedRow.dataItem[this.selectedRow.column.field] : e.dataItem.columnName;
        if (this.selectedMenuItem.menuItem.isEnable) {
            switch (e.menuItem.displayName) {
                case "Reject":
                    this.showConfirmation('Are you sure you want to proceed with the rejection of the selected calculations?').subscribe(result => {
                        this.confirmResult = result;
                        if (this.confirmResult.value) {
                            this.entity.calledFrom = "Reject";
                            this.dialogTitle = "Reject - Action Results List";
                        }
                        else
                            this.selectedMenuItem.menuItem.displayName = "";
                    });
                    break;
                case "Defer":
                    this.entity.calledFrom = "Defer";
                    this.dialogTitle = "Defer - Action Results List";
                    break;
                case "Un-Defer":
                    this.entity.calledFrom = "Un-Defer";
                    this.dialogTitle = "Un-Defer - Action Results List";
                    break;
                case "Validate":
                    this.entity.calledFrom = "Validate";
                    this.dialogTitle = "Validate - Action Results List";
                    break;
                case "Approve":
                    this.entity.calledFrom = "Approve";
                    this.dialogTitle = "Approve - Action Results List";
                    break;
                case "Guild Report":
                    if (this.mySelection.length == 1) {
                        this.entity.calledFrom = "Guild Report";
                        this.dialogTitle = "Guild Report - Action Results List";
                    }
                    else
                        this.showMessage("Please select only one row to perform this action");
                    break;
                case "Return to Analyst":
                    this.entity.calledFrom = "Return to Analyst";
                    this.dialogTitle = "Return to Analyst - Action Results List";
                    break;
                case "Release":
                    this.entity.calledFrom = "Release";
                    this.dialogTitle = "Release - Action Results List";
                    break;
                case "Certify":
                    this.entity.calledFrom = "Certify";
                    this.dialogTitle = "Certify - Action Results List";
                    break;
                case "Batch Files - Next Day":
                    this.entity.calledFrom = "Batch Files - Next Day";
                    this.dialogTitle = "Batch Files - Next Day : Action Results List";
                    break;
                case "Batch Files - Immediate":
                    this.entity.calledFrom = "Batch Files - Immediate";
                    this.dialogTitle = "Batch Files - Immediate : Action Results List";
                    break;
                case "Merge Guild Report":
                    this.entity.calledFrom = "MERGE_GUILD_REPORT";
                    this.mergeGuildReport();
                    break;
                case "Merge Guild Totals":
                    this.entity.calledFrom = "MERGE_GUILD_TOTALS";
                    this.mergeGuildReport();
                    break;
                case "Obligation Detail Report":
                    this.entity.calledFrom = 'V';
                    this.openGuildObligationReport();
                    break;
                default:
                    break;
            }
        }
        else
            this.selectedMenuItem.menuItem.displayName = "";
    }

    public onMultiselect(selectedItems) {
        this.mySelection = selectedItems;
    }

    public processGridResultBeforeLoadData() {
        if (this.GridResult)
            this.GridResult.forEach((d) => {
                if (d.reportingDate != null)
                    d.reportingDate = new Date(this.datePipe.transform(d.reportingDate, Formats.DateFormat));
                if (d.telecastDate != null)
                    d.telecastDate = new Date(this.datePipe.transform(d.telecastDate, Formats.DateFormat));
                if (d.periodEnding != null)
                    d.periodEnding = new Date(this.datePipe.transform(d.periodEnding, Formats.DateFormat));
                if (d.dueDate != null)
                    d.dueDate = new Date(this.datePipe.transform(d.dueDate, Formats.DateFormat));
                if (d.windowNumber)
                    d.windowNumber = Number(d.windowNumber);
                if (d.levelNbr)
                    d.levelNbr = Number(d.levelNbr);
            });
    }

    prepareProductString(item: any) {
        return item.productId + '~' + item.guildStkRoleId.substring(0, item.guildStkRoleId.length - 1) + '~' + this.replaceNull(item.dayId) + '~' + this.replaceNull(item.runId) + '~' + this.replaceNull(item.runNbr) + '~' + item.versionId + '~' + this.replaceNull(this.ConvertToStringDateFormat(item.reportingDate)) + '~' + item.mpmNumber + '~' + item.r2MGroupCds + '|';
    }

    setProductString() {
        this.entity.productStr = '';
        for (var i = 0; i < this.mySelection.length; i++) {
            let currProduct = this.prepareProductString(this.mySelection[i]);
            this.entity.productStr += currProduct;
        }
    }

    replaceNull(val: any) {
        return val ? val : '';
    }

    public openGuildObligationReport() {
        this.entity.reportURL = '';
        this.setProductString();
        let mainArr = this.entity.productStr.split("|");
        var productId = "";
        var dayId = "";
        var guildString = "";
        var runId = "";
        var runNbr = "";
        var versionId = "";
        var reportingDate = "";
        if (mainArr.length <= 100) {
            for (var i = 0; i < mainArr.length - 1; i++) {
                var currRowArr = mainArr[i].split('~');
                if (productId == "")
                    productId = currRowArr[0] + ",";
                else
                    productId = productId + currRowArr[0] + ",";
                if (guildString == "")
                    guildString = currRowArr[1] + "@";
                else
                    guildString = guildString + currRowArr[1] + "@";
                if (currRowArr[2] != "" && currRowArr[2] != null) {
                    if (dayId == "")
                        dayId = currRowArr[2] + ",";
                    else
                        dayId = dayId + currRowArr[2] + ",";
                }
                if (currRowArr[3] != "") {
                    if (runId == "")
                        runId = currRowArr[3] + ",";
                    else
                        runId = runId + currRowArr[3] + ",";
                }
                if (currRowArr[4] != "") {
                    if (runNbr == "")
                        runNbr = currRowArr[4] + ",";
                    else
                        runNbr = runNbr + currRowArr[4] + ",";
                }
                if (currRowArr[5] != "") {
                    if (versionId == "")
                        versionId = currRowArr[5] + ",";
                    else
                        versionId = versionId + currRowArr[5] + ",";
                }
                if (currRowArr[6] != "") {
                    if (reportingDate == "")
                        reportingDate = currRowArr[6] + ",";
                    else
                        reportingDate = reportingDate + currRowArr[6] + ",";
                }
            }
        }
        else {
            productId = "All";
            var currRowArr = mainArr[1].split('~');
            dayId = currRowArr[2];
            guildString = currRowArr[1];
            runId = currRowArr[3];
            runNbr = currRowArr[4];
            versionId = currRowArr[5];
            reportingDate = currRowArr[6];
        }
        this.service.GetDatafromJSONFile("ClientConfiguration").subscribe(result => {
            this.appsettingsData = result.json();
            let strReportServer = this.appsettingsData.ssrsReportSetting.ssrsReportServerUrl.split('/reportserver?');
            this.entity.reportURL += strReportServer[0] + '/reportserver?%2f' + this.appsettingsData.ssrsReportSetting.ssrsFolderName + '%2fResiduals';
            this.entity.reportURL += "%2fObligation Detail Report&rc:Parameters=Collapsed";
            if (productId != null && productId != "") {
                this.entity.reportURL += "&RP_ProductID=";
                this.entity.reportURL += productId;
            }
            if (dayId) {
                this.entity.reportURL += "&RP_DayID=";
                this.entity.reportURL += dayId;
            }
            if (guildString) {
                this.entity.reportURL += "&RP_Guildstr=";
                this.entity.reportURL += guildString;
            }
            if (runId) {
                this.entity.reportURL += "&RP_Runid=";
                this.entity.reportURL += runId;
            }
            if (runNbr) {
                this.entity.reportURL += "&RP_runnbr=";
                this.entity.reportURL += runNbr;
            }
            if (versionId) {
                this.entity.reportURL += "&RP_Version_id=";
                this.entity.reportURL += versionId;
            }
            if (reportingDate) {
                this.entity.reportURL += "&RP_ReportingDate=";
                this.entity.reportURL += reportingDate;
            }
            if (this.searchModel.preparerString) {
                this.entity.reportURL += "&RP_Analyst=";
                this.entity.reportURL += this.searchModel.preparerString;
            }
            if (this.searchModel.statusString) {
                this.entity.reportURL += "&RP_Status=";
                this.entity.reportURL += this.searchModel.statusString;
            }
            if (this.searchModel.r2MGroupString) {
                this.entity.reportURL += "&RP_R2MGrp=";
                this.entity.reportURL += this.searchModel.r2MGroupString;
            }
            if (this.searchModel.reportGroupString) {
                this.entity.reportURL += "&RP_RptGrp=";
                this.entity.reportURL += this.searchModel.reportGroupString;
            }
            var winLeft = (screen.width - 400) / 2;
            var winTop = (screen.height - 980) / 2;
            window.open(this.entity.reportURL, "rpt", 'dependent=yes, alwaysRaised=yes, height=' + 980 + ', location=no, menubar=no, resizable=yes, scrollbars=yes, titlebar=no, toolbar=no, width=' + 700 + ', top=' + winTop + ', left=' + winLeft);
            this.selectedMenuItem.menuItem.displayName = "";
        });
    }

    public mergeGuildReport() {
        this.entity.reportURL = '';
        this.setProductString();
        var val_key = '';
        let mainArr = this.entity.productStr.split("|");
        for (var i = 0; i < mainArr.length - 1; i++) {
            var currRowArr = mainArr[i].split('~');
            var product_id = currRowArr[0];
            var guild_str = currRowArr[1];
            var day_id = currRowArr[2];
            var run_id = currRowArr[3];
            var run_nbr = currRowArr[4];
            var version_id = currRowArr[5];
            var reporting_date = currRowArr[6];
            var mpm_number = currRowArr[7];
            var guildArr = currRowArr[1].split("@");
            for (var j = 0; j < guildArr.length; j++) {
                val_key += product_id + '~' + guildArr[j] + '~' + day_id + '~' + run_id + '~' + run_nbr + '~' + version_id + '~' + reporting_date + '|';
            }
        }
        this.entity.productStr = val_key;
        this.entity.Flag = ActionFlags.Update;
        let parentNode = this.getNodesBySearchCriteria({ childNodes: this.treeEntity.treeNodes }, JSON.parse(JSON.stringify(this.selectedNode)).nodeFullPath[0]);
        this.entity.reportingGroup = parentNode ? parentNode.nodeDescription : this.treeEntity.treeNodes[0].nodeDescription;
        this.isLoading = true;
        this.service.InsertUpdateData(this.entity, "ProcessMonitorActions").subscribe(result => {
            if (result.json().status)
                this.showToastrMessage(result.json().lastUserMessage, '', ToasterType.Success);
            else
                this.showMessage(result.json().lastUserMessage, UserMessages.showMessageTitle, result.json().userMessages);
            this.isLoading = false;
        }, function (error) { this.isLoading = false; });
    }

    public addRemoveGridModelField(fieldval: any, titleval: any, flag: any) {
        let index = this.GridModelT.findIndex(d => d.field === fieldval);
        if (flag == 'Remove' && index != -1)
            this.GridModelT.splice(index, 1);
        else if (flag == 'Add' && index == -1)
            this.GridModelT.push({ field: fieldval, title: titleval, width: 100, filterable: true });
    }

    @HostListener('window:keydown', ['$event']) handleShortcutKey(evt) {
        if (evt.altKey) {
            if (!evt) evt = event;
            evt.preventDefault();
            if (this.selectedMenuItem.menuItem.displayName == "") {
                switch (evt.keyCode) {
                    case KeyCodes.R:
                        this.selectedMenuItem.menuItem.displayName = "Reject";
                        this.selectedMenuItem.menuItem.isEnable = this.menuItems.length > 0 ? this.menuItems.find(i => i.displayName == this.selectedMenuItem.menuItem.displayName) ? this.menuItems.find(i => i.displayName == this.selectedMenuItem.menuItem.displayName).isEnable : false : false;
                        this.onMenuItemClicked(this.selectedMenuItem);
                        break;
                    case KeyCodes.D:
                        this.selectedMenuItem.menuItem.displayName = "Defer";
                        this.selectedMenuItem.menuItem.isEnable = this.menuItems.length > 0 ? this.menuItems.find(i => i.displayName == this.selectedMenuItem.menuItem.displayName) ? this.menuItems.find(i => i.displayName == this.selectedMenuItem.menuItem.displayName).isEnable : false : false;
                        this.onMenuItemClicked(this.selectedMenuItem);
                        break;
                    case KeyCodes.U:
                        this.selectedMenuItem.menuItem.displayName = "Un-Defer";
                        this.selectedMenuItem.menuItem.isEnable = this.menuItems.length > 0 ? this.menuItems.find(i => i.displayName == this.selectedMenuItem.menuItem.displayName) ? this.menuItems.find(i => i.displayName == this.selectedMenuItem.menuItem.displayName).isEnable : false : false;
                        this.selectedMenuItem.dataItem = this.selectedRow ? this.selectedRow.dataItem : "";
                        this.onMenuItemClicked(this.selectedMenuItem);
                        break;
                    case KeyCodes.A:
                        this.selectedMenuItem.menuItem.displayName = "Approve";
                        this.selectedMenuItem.menuItem.isEnable = this.menuItems.length > 0 ? this.menuItems.find(i => i.displayName == this.selectedMenuItem.menuItem.displayName) ? this.menuItems.find(i => i.displayName == this.selectedMenuItem.menuItem.displayName).isEnable : false : false;
                        this.onMenuItemClicked(this.selectedMenuItem);
                        break;
                    case KeyCodes.G:
                        this.selectedMenuItem.menuItem.displayName = "Guild Report";
                        this.selectedMenuItem.menuItem.isEnable = this.menuItems.length > 0 ? this.menuItems.find(i => i.displayName == this.selectedMenuItem.menuItem.displayName) ? this.menuItems.find(i => i.displayName == this.selectedMenuItem.menuItem.displayName).isEnable : false : false;
                        this.onMenuItemClicked(this.selectedMenuItem);
                        break;
                    case KeyCodes.E:
                        this.selectedMenuItem.menuItem.displayName = "Release";
                        this.selectedMenuItem.menuItem.isEnable = this.menuItems.length > 0 ? this.menuItems.find(i => i.displayName == this.selectedMenuItem.menuItem.displayName) ? this.menuItems.find(i => i.displayName == this.selectedMenuItem.menuItem.displayName).isEnable : false : false;
                        this.selectedMenuItem.dataItem = this.selectedRow ? this.selectedRow.dataItem : "";
                        this.onMenuItemClicked(this.selectedMenuItem);
                        break;
                    case KeyCodes.C:
                        this.selectedMenuItem.menuItem.displayName = "Certify";
                        this.selectedMenuItem.menuItem.isEnable = this.menuItems.length > 0 ? this.menuItems.find(i => i.displayName == this.selectedMenuItem.menuItem.displayName) ? this.menuItems.find(i => i.displayName == this.selectedMenuItem.menuItem.displayName).isEnable : false : false;
                        this.onMenuItemClicked(this.selectedMenuItem);
                        break;
                    case KeyCodes.B:
                        this.selectedMenuItem.menuItem.displayName = "Batch Files - Next Day";
                        this.selectedMenuItem.menuItem.isEnable = this.menuItems.length > 0 ? this.menuItems.find(i => i.displayName == this.selectedMenuItem.menuItem.displayName) ? this.menuItems.find(i => i.displayName == this.selectedMenuItem.menuItem.displayName).isEnable : false : false;
                        this.onMenuItemClicked(this.selectedMenuItem);
                        break;
                    case KeyCodes.I:
                        this.selectedMenuItem.menuItem.displayName = "Batch Files - Immediate";
                        this.selectedMenuItem.menuItem.isEnable = this.menuItems.length > 0 ? this.menuItems.find(i => i.displayName == this.selectedMenuItem.menuItem.displayName) ? this.menuItems.find(i => i.displayName == this.selectedMenuItem.menuItem.displayName).isEnable : false : false;
                        this.onMenuItemClicked(this.selectedMenuItem);
                        break;
                    case KeyCodes.V:
                        this.selectedMenuItem.menuItem.displayName = "Obligation Detail Report";
                        this.selectedMenuItem.menuItem.isEnable = this.menuItems.length > 0 ? this.menuItems.find(i => i.displayName == this.selectedMenuItem.menuItem.displayName) ? this.menuItems.find(i => i.displayName == this.selectedMenuItem.menuItem.displayName).isEnable : false : false;
                        this.onMenuItemClicked(this.selectedMenuItem);
                        break;
                    default:
                        break;
                }
            }
        }
    }

    private onRefresh() {
        this.mySelection = [];
        this.gridData = this.GridResult = null;
        this.isLoading = true;
        if (this.searchModel.statusString == "2208") {
            this.togglePanel.showPanelDetail = this.togglePanel.showPanelUpdate = true;
            this.panSize = 10;
            this.service.SearchData(this.searchModel, this.controllerName).subscribe(result => {
                if (result.json().message.status) {
                    result.entityList = result.json().entityList[0].processMonitorDetailGridModel;
                    this.bindGrid(result);
                }
                else {
                    this.showMessage(result.message.lastUserMessage, UserMessages.showMessageTitle, result.message.userMessages);
                    this.loadData();
                }
                this.isLoading = false;
            }, errData => { this.isLoading = false });
        }
        else {
            this.treeEntity.treeNodes = null;
            this.searchModel.productId = !this.searchModel.productTitle ? null : this.searchModel.productId;
            this.service.SearchTreeData(this.searchModel, this.controllerName).subscribe(result => {
                if (result.json().message.status && result.json().entityList.length > 0) {
                    this.getTreeNodeFullPath({ childNodes: result.json().entityList });
                    this.treeEntity.treeNodes = result.json().entityList;
                    this.treeEntity.selectedKeys = [];
                    this.mode = UserMessages.PageModeView;
                    let node = this.getNodesBySearchCriteria({ childNodes: this.treeEntity.treeNodes }, this.selectedNode.nodeId1, "nodeId1");
                    if (node) {
                        this.selectedNode = node;
                        this.treeEntity.selectedKeys.push(this.selectedNode.myIndex);
                        this.searchModel.callMode = 'G';
                        this.searchModel.productId = !this.searchModel.productTitle ? this.selectedNode.nodeId1 : this.searchModel.productId;
                        this.getGridSelectedRecord(this.searchModel);
                    }
                    else {
                        this.isLoading = false;
                        // this.close();
                    }
                }
                else {
                    this.showToastrMessage(result.json().message.lastUserMessage, '', ToasterType.Info);
                    this.isLoading = false;
                }
            }, errData => { this.isLoading = false; });
        }
    }

    public onRightClick(e) {
        this.setGridScrollPositionRightClick({ originalEvent: e });
    }

    GridModelR = [{ field: 'periodEnding', title: 'Period End', width: 80, filterable: true, filter: 'date', format: "{0:MM/dd/yyyy}" },
    { field: 'reportingDate', title: 'Reporting Date', width: 80, filterable: true, filter: 'date', format: "{0:MM/dd/yyyy}" },
    { field: 'mpmNumber', title: 'MPM Number', width: 70, filterable: true },
    { field: 'seriesTitle', title: 'Series / Title', width: 100, filterable: true },
    { field: 'seasonTitle', title: 'Season', width: 100, filterable: true },
    { field: 'productTitle', title: 'Episode', width: 100, filterable: true },
    { field: 'versionId', title: 'Version', width: 50, filterable: true, format: '{0:d}', filter: 'numeric' },
    { field: 'runNbr', title: 'Run#', width: 50, filterable: true, format: '{0:d}', filter: 'numeric' },
    { field: 'dueDate', title: 'Due Date', width: 80, filterable: true, filter: 'date', format: "{0:MM/dd/yyyy}" },
    { field: 'telecastDate', title: 'Telecast Date', width: 80, filterable: true, filter: 'date', format: "{0:MM/dd/yyyy}" },
    { field: 'exhibitionYr', title: 'Exhibition Year', width: 100, filterable: true },
    { field: 'windowNumber', title: 'Window#', width: 70, filterable: true, format: '{0:d}', filter: 'numeric' },
    { field: 'levelNbr', title: 'Level#', width: 65, filterable: true, format: '{0:d}', filter: 'numeric' },
    { field: 'referenceDayId', title: 'Ref. Day Id#', width: 75, filterable: true },
    { field: 'platformName', title: 'Platform', width: 75, filterable: true },
    { field: 'preparer', title: 'Analyst', width: 100, filterable: true },
    { field: 'guild', title: 'Guild', width: 60, filterable: true },
    { field: 'mfmCode', title: 'MFM', width: 50, filterable: true },
    { field: 'r2MGroupCd', title: 'R2M Groups', width: 75, filterable: true },
    { field: 'rearrangedRunNbr', title: 'Rearranged', width: 80, filterable: true },
    { field: 'historicalInd', title: 'Historical', width: 70, filterable: true },
    { field: 'calcStatus', title: 'Status', width: 80, filterable: true }]

    GridModelG = [{ field: 'periodEnding', title: 'Period End', width: 80, filterable: true, filter: 'date', format: "{0:MM/dd/yyyy}" },
    { field: 'reportingDate', title: 'Reporting Date', width: 80, filterable: true, filter: 'date', format: "{0:MM/dd/yyyy}" },
    { field: 'mpmNumber', title: 'MPM Number', width: 100, filterable: true },
    { field: 'seriesTitle', title: 'Series / Title', width: 100, filterable: true },
    { field: 'seasonTitle', title: 'Season', width: 100, filterable: true },
    { field: 'productTitle', title: 'Episode', width: 100, filterable: true },
    { field: 'versionId', title: 'Version', width: 50, filterable: true, format: '{0:d}', filter: 'numeric' },
    { field: 'runNbr', title: 'Run#', width: 50, filterable: true, format: '{0:d}', filter: 'numeric' },
    { field: 'dueDate', title: 'Due Date', width: 80, filterable: true, filter: 'date', format: "{0:MM/dd/yyyy}" },
    { field: 'telecastDate', title: 'Telecast Date', width: 80, filterable: true, filter: 'date', format: "{0:MM/dd/yyyy}" },
    { field: 'exhibitionYr', title: 'Exhibition Year', width: 90, filterable: true },
    { field: 'windowNumber', title: 'Window#', width: 65, filterable: true, format: '{0:d}', filter: 'numeric' },
    { field: 'levelNbr', title: 'Level#', width: 65, filterable: true, format: '{0:d}', filter: 'numeric' },
    { field: 'referenceDayId', title: 'Ref. Day Id#', width: 75, filterable: true },
    { field: 'platformName', title: 'Platform', width: 75, filterable: true },
    { field: 'preparer', title: 'Analyst', width: 100, filterable: true },
    { field: 'guild', title: 'Guild', width: 50, filterable: true },
    { field: 'mfmCode', title: 'MFM', width: 50, filterable: true },
    { field: 'rearrangedRunNbr', title: 'Rearranged', width: 90, filterable: true },
    { field: 'statusDesc', title: 'Status', width: 80, filterable: true },
    { field: 'historicalInd', title: 'Historical', width: 60, filterable: true }];

    GridModelT = [{ field: 'periodEnding', title: 'Period End', width: 80, filterable: true, filter: 'date', format: "{0:MM/dd/yyyy}" },
    { field: 'reportingDate', title: 'Reporting Date', width: 80, filterable: true, filter: 'date', format: "{0:MM/dd/yyyy}" },
    { field: 'mpmNumber', title: 'MPM Number', width: 100, filterable: true },
    { field: 'seriesTitle', title: 'Series / Title', width: 100, filterable: true },
    { field: 'seasonTitle', title: 'Season', width: 100, filterable: true },
    { field: 'productTitle', title: 'Episode', width: 100, filterable: true },
    { field: 'versionId', title: 'Version', width: 50, filterable: true, format: '{0:d}', filter: 'numeric' },
    { field: 'runNbr', title: 'Run#', width: 50, filterable: true, format: '{0:d}', filter: 'numeric' },
    { field: 'dueDate', title: 'Due Date', width: 80, filterable: true, filter: 'date', format: "{0:MM/dd/yyyy}" },
    { field: 'telecastDate', title: 'Telecast Date', width: 80, filterable: true, filter: 'date', format: "{0:MM/dd/yyyy}" },
    { field: 'exhibitionYr', title: 'Exhibition Year', width: 100, filterable: true },
    { field: 'windowNumber', title: 'Window#', width: 65, filterable: true, format: '{0:d}', filter: 'numeric' },
    { field: 'levelNbr', title: 'Level#', width: 65, filterable: true, format: '{0:d}', filter: 'numeric' },
    { field: 'referenceDayId', title: 'Ref. Day Id#', width: 75, filterable: true },
    { field: 'platformName', title: 'Platform', width: 75, filterable: true },
    { field: 'preparer', title: 'Analyst', width: 100, filterable: true },
    { field: 'mfmCode', title: 'MFM', width: 50, filterable: true },
    { field: 'rearrangedRunNbr', title: 'Rearranged', width: 100, filterable: true },
    { field: 'historicalInd', title: 'Historical', width: 60, filterable: true },
    { field: 'r2MGroupCds', title: 'R2M Groups', width: 75, filterable: true }];
}

class AutoDataSource {
    analystList: Array<ItemData>;
    statusList: Array<ItemData>;
    guildList: Array<ItemData>;
    r2mGroupList: Array<ItemData>;
    calcTypeList: Array<ItemData>;
    reportGroupList: Array<ItemData>;
}

class TreeEntity {
    expandAllNodes: boolean = false;
    expandedKeys: any[] = [];
    selectedKeys: any[] = [];
    treeNodes: any[];
    selection: SelectableSettings = { mode: 'multiple' };
}

class Entity { }