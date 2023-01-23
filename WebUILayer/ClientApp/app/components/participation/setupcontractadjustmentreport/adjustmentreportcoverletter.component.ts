import { Component, ViewContainerRef, NgZone, Router, Renderer2 } from '../../angular.component';
import { DialogService, GridDataResult, State, DataStateChangeEvent, process } from '../../kendo.component';
import { BaseComponent, ItemData, ItemDataComplex } from '../../common/base.component';
import { ParisDBService, AuthenticationService, AutocompleteService } from '../../../../providers/providers.component';
import { GlobalSettings } from '../../../config/global-settings';
import { ToastsManager, ToastOptions } from 'ng2-toastr/ng2-toastr';
import { ApiActionName, UserMessages, Formats } from '../../common/constants';
import { forkJoin } from "rxjs/observable/forkJoin";
import { MenuItems } from "../../common/contextmenu.component";

@Component({
    selector: 'adjustmentreport-coverletter',
    templateUrl: './adjustmentreportcoverletter.component.html',
    host: { '(window:resize)': 'onWindowResize($event)' }
})

export class AdjustmentReportCoverLetterComponent extends BaseComponent {
    private autoDataSource: AutoDataSource;
    private isOpenMergeDlg: boolean = false;
    private isOpenCopyDlg: boolean = false;
    private mergeDataList: any = [];
    public customGridData: GridDataResult;
    public customGridResult: Array<Entity>;
    private customGridState: State = { skip: this.state.skip, take: this.state.take };
    public customGridArray: Array<Entity>;

    constructor(public _router: Router, public aservice: AuthenticationService, public _message: DialogService, public toastr: ToastsManager, public vcr: ViewContainerRef, public toastrOptions: ToastOptions, private globalSettings: GlobalSettings, public service: ParisDBService, private zone: NgZone, public autoService: AutocompleteService, private renderer: Renderer2) {
        super(_router, aservice, _message, toastr, vcr, toastrOptions, service);
        this.isLoading = true;
        this.entity = new Entity();
        this.mergeDataList = [];
        this.customGridConfig = this.cloneGridConfig();
        this.autoDataSource = new AutoDataSource();
        this.customGridConfig.selectable.mode = 'multiple';
        this.customGridConfig.selectable.checkboxOnly = true;
        this.customGridData = null;
        this.customGridArray = new Array<Entity>();
        this.menuItems = [{ displayName: 'Back', index: 1, isEnable: true },
        { displayName: 'List Clauses', index: 2, isEnable: true },
        { displayName: 'Merge Values', index: 3, isEnable: true },
        { displayName: 'Copy', index: 4, isEnable: true },
        { displayName: 'Generate', index: 5, isEnable: true },
        { displayName: 'View', index: 6, isEnable: true }];
    }

    ngOnInit() {
        this.overrideActualAccessControl(true, false, true);
        this.setWindowAccessId(this.globalSettings);
        this.SetSpliterHeight(window.innerHeight);
        this.windowCurrentHeight = window.innerHeight;
        if (localStorage.getItem("adjustmentReportMetadata")) {
            this.searchModel = JSON.parse(localStorage.getItem("adjustmentReportMetadata"));
            this.fillAutoComplete();
        }
        else {
            this.showMessage('Please select Cover Letters from Adjustment Report');
            this.isLoading = false;
        }
    }

    ngDoCheck() {
        this.config.height = this.setGridViewHeight(50);
    }

    public onWindowResize(e) {
        this.resizeFlyOffSearch(30, this.renderer);
    }

    private fillAutoComplete() {
        forkJoin([this.service.SearchData({ GroupId: this.searchModel.groupId, DayId: this.searchModel.dayId, PayeeId: null }, this.controllerName),
        this.autoService.GetListItemData({}, "GetCoverLetterTemplateList"),
        this.autoService.GetListItemData({ ItemData: "LOGO" }, "GetSystemCodeListCommonCode"),
        this.autoService.GetListItemData({ ItemData: "SALUTATION", Sort: "1" }, "GetComplexSystemCodeList"),
        this.autoService.GetListItemData({ ItemData: "CLOSING", Sort: "1" }, "GetComplexSystemCodeList"),
        this.autoService.GetListItemData({}, "GetPymtSignatureList"),
        this.autoService.GetListItemData({ ItemData: "PYMT_DELIVERY", Sort: "1" }, "GetComplexSystemCodeList")]).subscribe(results => {
            this.bindGrid(results[0]);
            this.autoDataSource.letterTypeData = results[1].json();
            this.autoDataSource.logoTypeData = results[2].json();
            this.autoDataSource.salutationTypeData = results[3].json();
            this.autoDataSource.closingTypeData = results[4].json();
            this.autoDataSource.signatureTypeData = results[5].json();
            this.autoDataSource.transmittalTypeData = results[6].json();
            this.isLoading = false;
        }, errData => { this.isLoading = false });
    }

    public postonSelectGridRow(e) {
        this.handleGridRowSelect(e);
    }

    public postonDoubleClickGridRow(e) {
        this.handleGridRowSelect(e);
    }

    private handleGridRowSelect(e) {
        this.searchModel.letterId = e.dataItem.letterId;
        this.searchModel.payeeId = e.dataItem.payeeId;
        this.searchModel.contractId = e.dataItem.contractId;
        this.searchModel.payee = e.dataItem.contractName + e.dataItem.payeeName;
        this.searchModel.type = e.dataItem.templateName;
        this.searchModel.templateId = e.dataItem.templateId;
        this.getGridSelectedRecord({ LetterId: e.dataItem.letterId });
    }

    public postSelectedRecord() {
        this.entity.oldLetterType = this.entity.letter = this.getItemData(this.autoDataSource.letterTypeData, this.entity.letterType, null);
        this.entity.logo = this.getItemData(this.autoDataSource.logoTypeData, this.entity.logoCode, null);
        this.entity.salutation = this.getItemData(this.autoDataSource.salutationTypeData, this.entity.salutationCode.toString());
        this.entity.closing = this.getItemData(this.autoDataSource.closingTypeData, this.entity.closingCode.toString());
        this.entity.signature = this.getItemData(this.autoDataSource.signatureTypeData, this.entity.systemUserId, null);
        this.entity.transmittal = this.getItemData(this.autoDataSource.transmittalTypeData, this.entity.deliveryMethodCode, null);
        this.entity.transmittalType = this.entity.deliveryMethodCode;
        this.entity.selectedLetterDate = this.entity.letterDate ? this.ConvertToDateFormat(this.entity.letterDate) : null;
        this.entity.selectedDeliveryDate = this.entity.letterDate ? this.ConvertToDateFormat(this.entity.deliveryDate) : null;
        this.entity.letterId = this.searchModel.letterId;
        this.entity.payeeId = this.searchModel.payeeId;
        this.entity.dayId = this.searchModel.dayId;
        this.entity.contractId = this.searchModel.contractId;
    }

    public postInserUpdateGrid() {
        this.selectedRow = null;
        this.mode = null;
        this.highlightedRows = [];
        this.isOpenCopyDlg = this.isOpenMergeDlg = false;
        this.getGridData({ GroupId: this.searchModel.groupId, DayId: this.searchModel.dayId });
    }

    private onLetterChange(value) {
        this.entity.letterType = value ? value : null;
        this.entity.letter = this.getItemData(this.autoDataSource.letterTypeData, value, null);
    }

    private onLogoChange(value) {
        this.entity.logoCode = value ? value : null;
        this.entity.logo = this.getItemData(this.autoDataSource.logoTypeData, value, null);
    }

    private onSalutationChange(value) {
        this.entity.salutationCode = value ? value : null;
        this.entity.salutation = this.getItemData(this.autoDataSource.salutationTypeData, value, null);
    }

    private onClosingChange(value) {
        this.entity.closingCode = value ? value : null;
        this.entity.closing = this.getItemData(this.autoDataSource.closingTypeData, value, null);
    }

    private onSignatureChange(value) {
        this.entity.systemUserId = value ? value : null;
        this.entity.signature = this.getItemData(this.autoDataSource.signatureTypeData, value, null);
    }

    private onTransmittalTypeChange(value) {
        this.entity.transmittalType = value ? value : null;
        this.entity.transmittal = this.getItemData(this.autoDataSource.transmittalTypeData, value, null);
    }

    private onLetterDateChange(value) {
        this.entity.selectedLetterDate = value;
        this.entity.letterDate = value ? this.ConvertToStringDateFormatFullLength(value) : null;
    }

    private onLetterDateClear() {
        this.entity.selectedLetterDate = this.entity.letterDate = null;
    }

    private onDeliveryDateChange(value) {
        this.entity.selectedDeliveryDate = value;
        this.entity.deliveryDate = value ? this.ConvertToStringDateFormatFullLength(value) : null;
    }

    private onDeliveryDateClear() {
        this.entity.selectedDeliveryDate = this.entity.deliveryDate = null;
    }

    private onClickSave() {
        this.entity.createNewIndicator = this.entity.oldLetterType != this.entity.letter ? 1 : 0;
        this.onClickSaveRecord(this.entity);
    }

    private getMergeValues() {
        this.isLoading = true;
        this.mergeDataList = [];
        this.service.SearchData({ CalledFrom: "MergeValues", LetterId: this.entity.letterId }, this.controllerName).subscribe(result => {
            if (result.json().message.status) {
                this.mergeDataList = result.json().entityList;
                this.mergeDataList.filter(d => { return (d.mergeField == '<Period Ending>' || d.mergeField == '<Payment Date>') }).map(d => { return d.selectedDate = d.mergeValue ? this.ConvertToDateFormat(d.mergeValue) : null; });
                this.isOpenMergeDlg = true;
            }
            else
                this.showMessage("No Mergefields to edit");
            this.isLoading = false;
        }, errData => { this.isLoading = false });
    }

    private onClickOkMerge() {
        this.entity.valueString = "";
        for (let i = 0; i < this.mergeDataList.length; i++) {
            if (this.mergeDataList[i].mergeField == "<Period Ending>") {
                if (!this.mergeDataList[i].mergeValue) {
                    this.showMessage("Period Ending should not be blank").subscribe(result => {
                        this.setFocusAfterValidation("field" + i);
                    });
                    return;
                }
                if (this.mergeDataList[i].selectedDate && !this.isValidDateRange("Period Ending Date", this.mergeDataList[i].selectedDate))
                    return false;
                this.entity.selectedPeriodEndingDate = this.mergeDataList[i].selectedDate;
                this.searchModel.fieldId = i;
            }
            if (this.mergeDataList[i].mergeField == "<Payment Date>") {
                if (!this.mergeDataList[i].mergeValue) {
                    this.showMessage("Payment date should not be blank").subscribe(result => {
                        this.setFocusAfterValidation("field" + i);
                    });
                    return;
                }
                if (this.mergeDataList[i].selectedDate && !this.isValidDateRange("Payment Date", this.mergeDataList[i].selectedDate))
                    return false;
            }
        }
        this.mergeDataList.forEach(d => { (d.mergeValue != null) ? this.entity.valueString += d.mergeValue + '|' : this.entity.valueString += "" + '|' })
        this.isLoading = true;
        this.service.GetData({ IsValidDate: this.convertDateToYYYYMMDDFormat(this.entity.selectedPeriodEndingDate) }, "SharedServices", "GetDateValidationResult").subscribe(result => {
            if (result.json().entity) {
                this.onClickSaveRecord({ CalledFrom: "MergeValues", LetterId: this.entity.letterId, ValueString: this.entity.valueString });
            }
            else {
                this.showMessage("Please enter a valid Period Ending Date").subscribe(result => {
                    this.setFocusAfterValidation("field" + this.searchModel.fieldId);
                });
                this.isLoading = false;
            }
        }, errData => { this.isLoading = false; });
    }

    private getCoverLetterCopyList(searchContext: any) {
        this.isLoading = true;
        this.customGridData = null;
        this.customGridResult = null;
        this.customGridArray = new Array<Entity>();
        this.service.SearchData(searchContext, this.controllerName).subscribe(result => {
            if (result.json().message.status) {
                this.customGridResult = result.json().entityList;
            }
            else
                this.showMessage(result.json().message.lastUserMessage, UserMessages.showMessageTitle, result.json().message.userMessages);
            if (this.customGridResult)
                this.customGridData = { data: this.customGridResult, total: this.customGridResult.length };
            else
                this.customGridData = { data: this.entity, total: 0 };
            this.isLoading = false;
        }, errData => { this.isLoading = false });
    }

    private onMultiselectCustom(itemCollection) {
        this.customGridArray = itemCollection;
    }

    private onClickCopyDlg() {
        let toPayee = "";
        let toContract = "";
        this.customGridArray.forEach(d => { let detail = d as Entity; toPayee = toPayee + detail.payeeId + "|"; toContract = toContract + detail.contractId + "|"; });
        this.onClickSaveRecord({ CalledFrom: "Copy", LetterId: this.entity.letterId, DayId: this.searchModel.dayId, ToPayee: toPayee.substring(0, toPayee.lastIndexOf('|')), ToContract: toContract.substring(0, toContract.lastIndexOf('|')) });
    }

    private dataStateChangeCustom(state: DataStateChangeEvent): void {
        this.customGridState = state;
        this.customGridData = process(this.customGridResult, this.customGridState);
    }

    private resetFilterCustom(): void {
        this.customGridState.filter = undefined;
        this.customGridData = { data: this.customGridResult, total: this.customGridResult.length };
    }

    private onClickGenerate() {
        this.isLoading = true;
        this.service.SearchDataForDetail({ CalledFrom: "Generate", GroupId: this.searchModel.groupId, DayId: this.searchModel.dayId }, this.controllerName).subscribe(result => {
            if (result.json().message.status)
                this.showMessage(result.json().message.outParam[0].paramValue, UserMessages.showMessageTitle);
            else
                this.showMessage(result.json().message.lastUserMessage, UserMessages.showMessageTitle, result.json().message.userMessages);
            this.isLoading = false;
        }, function (error) { this.isLoading = false; });
    }

    private closeChild() {
        this.close();
        if (this.selectedRow)
            this.onSelectGridRow(this.selectedRow);
    }

    private closeDlg() {
        this.isOpenCopyDlg = this.isOpenMergeDlg = false;
    }

    private onDateChange(value, rowIndex) {
        this.mergeDataList[rowIndex].selectedDate = value;
        this.mergeDataList[rowIndex].mergeValue = this.ConvertToStringDateFormatFullLength(value);
    }

    private onDateClear(value, rowIndex) {
        this.mergeDataList[rowIndex].selectedDate = this.mergeDataList[rowIndex].mergeValue = null;
    }

    public onMenuItemClicked(e) {
        switch (e.menuItem.displayName) {
            case "Back":
                this.globalSettings.currentScreen.routelink = "/participation/setup-contract-adjustment-report";
                this.navigateToParentChildPage(this.globalSettings, this.zone);
                break;
            case "List Clauses":
                if (this.selectedRow) {
                    localStorage.setItem("adjustmentReportMetadata", JSON.stringify({ "contractGroupName": this.searchModel.contractGroupName, "groupId": this.searchModel.groupId, "dayId": this.searchModel.dayId, "periodEnding": this.searchModel.periodEnding, "letterId": this.searchModel.letterId, "payee": this.searchModel.payee, "type": this.searchModel.type, "templateId": this.searchModel.templateId }));
                    this.globalSettings.currentScreen.routelink = "/participation/setup-adjustmentsreport-coverletter-listclause";
                    this.navigateToParentChildPage(this.globalSettings, this.zone);
                    this.isLoading = false;
                }
                else
                    this.showMessage(UserMessages.okselectRecord);
                break;
            case "Merge Values":
                if (this.selectedRow)
                    this.getMergeValues();
                else
                    this.showMessage(UserMessages.okselectRecord);
                break;
            case "Copy":
                if (this.selectedRow) {
                    this.isOpenCopyDlg = true;
                    this.getCoverLetterCopyList({ CalledFrom: "Copy", GroupId: this.searchModel.groupId, DayId: this.searchModel.dayId, PayeeId: this.entity.payeeId });
                    this.resizeFlyOffSearch(30, this.renderer);
                }
                else
                    this.showMessage(UserMessages.okselectRecord);
                break;
            case "Generate":
                this.onClickGenerate();
                break;
            case "View":
                this.downLoadFile("CL_" + this.searchModel.groupId + "_" + this.searchModel.dayId + ".xls", "PARStmtRepPath");
                break;
            default:
                break;
        }
    }

    public processGridResultBeforeLoadData() {
        this.GridResult.forEach((d) => {
            if (d.letterDate != null)
                d.letterDate = new Date(this.datePipe.transform(d.letterDate, Formats.DateTimeFormat));
        });
    }

    GridModel = [{ field: 'contractName', title: 'Contract', width: 80, filterable: true },
    { field: 'payeeName', title: 'Payee Name', width: 100, filterable: true },
    { field: 'templateName', title: 'Type', width: 50, filterable: true },
    { field: 'payeeType', title: 'Payee Type', width: 80, filterable: true },
    { field: 'deliveryNumber', title: 'Transmittal Number', width: 80, filterable: true },
    { field: 'letterDate', title: 'Letter Date', width: 80, filterable: true, filter: 'date', format: "{0:MM/dd/yyyy}", },
    { field: 'comment', title: 'Comments', width: 80, filterable: true }];

    CustomGridModel = [{ field: 'payeeName', title: 'Payee', width: 200, filterable: true },
    { field: 'templateName', title: 'Type', width: 100, filterable: true }];
}

class Entity {
    payeeId: number;
    contractId: number;
}

class AutoDataSource {
    letterTypeData: Array<ItemData>;
    logoTypeData: Array<ItemData>;
    salutationTypeData: Array<ItemDataComplex>;
    closingTypeData: Array<ItemDataComplex>;
    signatureTypeData: Array<ItemData>;
    transmittalTypeData: Array<ItemData>;
}