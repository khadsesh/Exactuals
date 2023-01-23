import { Component, ViewContainerRef, Router, NgZone } from '../../angular.component';
import { DialogService, GridDataResult, State, DataStateChangeEvent, process } from '../../kendo.component';
import { BaseComponent, ItemDataComplex, ItemData } from '../../common/base.component';
import { ParisDBService, AuthenticationService, AutocompleteService } from '../../../../providers/providers.component';
import { GlobalSettings } from '../../../config/global-settings';
import { ToastsManager, ToastOptions } from 'ng2-toastr/ng2-toastr';
import { UserMessages, Formats } from '../../common/constants';
import { forkJoin } from 'rxjs/observable/forkJoin';

@Component({
    selector: 'setupfootnotes',
    templateUrl: './setupfootnotes.component.html',
    host: { '(window:resize)': 'onWindowResize($event)' }
})

export class SetupFootnotesComponent extends BaseComponent {
    private customGridResultRowDesc: any[];
    private customGridDataRowDesc: GridDataResult;
    private customGridStateRowDesc: State = { skip: this.state.skip, take: this.state.take };
    private customGridConfigRowDesc: any = this.cloneGridConfig();
    private customMySelectionRowDesc: Object[] = [];
    private customGridResultProdHeading: any[];
    private customGridDataProdHeading: GridDataResult;
    private customGridStateProdHeading: State = { skip: this.state.skip, take: this.state.take };
    private customGridConfigProdHeading: any = this.cloneGridConfig();
    private customMySelectionProdHeading: Object[] = [];
    private autoDataSource: AutoDataSource;
    private detailEntityList: any[];

    constructor(public _router: Router, public autoService: AutocompleteService, public aservice: AuthenticationService, public _message: DialogService, public toastr: ToastsManager, public vcr: ViewContainerRef, public toastrOptions: ToastOptions, private globalSettings: GlobalSettings, public service: ParisDBService, private zone: NgZone) {
        super(_router, aservice, _message, toastr, vcr, toastrOptions, service);
        this.isLoading = true;
        this.entity = new Entity();
        this.autoDataSource = new AutoDataSource();
        this.searchModel = new SearchModel();
        this.detailEntityList = [];

        this.customGridConfigRowDesc.selectable.mode = this.customGridConfigProdHeading.selectable.mode = 'multiple';
        this.customGridConfigRowDesc.selectable.checkboxOnly = this.customGridConfigProdHeading.selectable.checkboxOnly = true;
    }

    ngOnInit() {
        this.setWindowAccessId(this.globalSettings);
        this.SetSpliterHeight(window.innerHeight);
        if (localStorage.getItem("selectedSetupStmtNode")) {
            this.setEntity();
            this.getPeriodEndingList();
        }
        else {
            this.isLoading = false;
            this.showMessage('Please select a Statement').subscribe(result => {
                this.globalSettings.currentScreen.routelink = "/participation/setup-stmt";
                this.navigateToParentChildPage(this.globalSettings, this.zone);
            });
        }
    }

    ngDoCheck() {
        this.config.height = this.setGridViewHeight(50);
        this.SetSpliterHeight(window.innerHeight - this.naturalSrce);
        this.windowCurrentHeight = window.innerHeight;
        this.customGridConfigRowDesc.height = 200;
        this.customGridConfigProdHeading.height = 200;
    }

    private getNaturalSourceHeight(e) {
        this.naturalSrce = e;
    }

    private setEntity() {
        let selectedStmtNode = localStorage.getItem("selectedSetupStmtNode") ? JSON.parse(localStorage.getItem("selectedSetupStmtNode")) : null;
        this.searchModel.statementId = this.entity.statementId = selectedStmtNode.rootId;
        this.searchModel.obligationNumber = selectedStmtNode.nodeDescription;
    }

    private getPeriodEndingList() {
        this.autoService.GetListItemData({ itemValue: this.entity.statementId, sortOrder: "1" }, "GetSetupAdjustmentsDayDateList").subscribe(result => {
            this.autoDataSource.periodEndingData = result.json();
            this.searchModel.dayIdData = this.getFirstItemDataFromContainer(this.autoDataSource.periodEndingData);
            this.searchModel.dayIdValue = this.getFirstItemValueFromContainer(this.autoDataSource.periodEndingData);
            this.isLoading = false;
            this.gridSearch();
        }, errData => { this.isLoading = false; });
    }

    private onPeriodEndingChange(value) {
        this.searchModel.dayIdValue = value ? Number(value) : null;
        this.searchModel.dayIdData = this.getItemData(this.autoDataSource.periodEndingData, value, null);
        this.selectedRow = null;
        this.gridSearch();
    }

    private gridSearch() {
        this.getGridData({ StatementId: this.entity.statementId, DayId: this.searchModel.dayIdValue, Indicator: "List" });
    }

    public postonDoubleClickGridRow() {
        this.customGridConfigRowDesc.selectable.enabled = this.customGridConfigProdHeading.selectable.enabled = true;
        this.getDetail();
    }

    public postonSelectGridRow() {
        this.customGridConfigRowDesc.selectable.enabled = this.customGridConfigProdHeading.selectable.enabled = true;
        this.getDetail();
    }

    private getDetail() {
        this.searchModel.footnoteId = this.entity.footnoteId;
        this.isLoading = true;
        forkJoin([this.service.GetData({ ContractId: this.searchModel.statementId, CGFlag: "S" }, "SharedServices", "GetCotractGroupHeader"),
        this.service.SearchData({ FootnoteId: this.searchModel.footnoteId, Indicator: "Detail" }, this.controllerName),
        this.service.SearchData({ StatementId: this.searchModel.statementId, Indicator: "ROW_HEADING", FootnoteId: this.entity.footnoteId }, this.controllerName),
        this.service.SearchData({ StatementId: this.searchModel.statementId, Indicator: "COLUMN_HEADING", FootnoteId: this.entity.footnoteId }, this.controllerName),
        this.service.SearchData({ StatementId: this.searchModel.statementId, Indicator: "PRODUCT", FootnoteId: this.entity.footnoteId }, this.controllerName)]).subscribe(results => {
            this.bindHeaderResult(results[0]);
            if (this.mode != UserMessages.PageModeAdd)
                this.bindDetails(results[1]);
            this.bindCustomGridRowDesc(results[2]);
            this.bindAutocomplete(results[3]);
            this.bindCustomGridProdHeading(results[4]);
            this.entity.footnoteId = this.searchModel.footnoteId;
            this.isLoading = false;
        },
            error => {
                this.isLoading = false;
            });
    }

    private bindHeaderResult(result) {
        if (result.json().message.status) {
            this.entity.multiProductIndicator = result.json().entity.multiProductIndicator;
            if (this.entity.multiProductIndicator == 'N')
                this.customGridConfigProdHeading.rowCallback = this.disableCustomGridProdHeading;
            else
                this.customGridConfigProdHeading.rowCallback = this.gridrowCallback;
        }
    }

    private bindDetails(result) {
        this.message = result.json != undefined ? result.json().message : result.message;
        if (this.message.status) {
            this.detailEntityList = result.entityList ? result.entityList : result.json().entityList;
            this.postBindDetail();
        }
        else
            this.showMessage(result.json().message.lastUserMessage, UserMessages.showMessageTitle, result.json().message.userMessages);
    }

    private postBindDetail() {
        this.isLoading = true;
        this.entity.fromDayDate = this.detailEntityList[0].fromDayDate;
        this.entity.toDayDate = this.detailEntityList[0].toDayDate;
        this.entity.footnoteDesc = this.detailEntityList[0].footnoteDesc;
        this.entity.createdBy = this.detailEntityList[0].createdBy;
        this.entity.createdDate = this.detailEntityList[0].createdDate;
        this.entity.revisedBy = this.detailEntityList[0].revisedBy;
        this.entity.revisedDate = this.detailEntityList[0].revisedDate;
        this.entity.obligationExists = this.detailEntityList[0].obligationExists;
        this.entity.columnNumber = this.detailEntityList[0].columnNumber;
        this.entity.selectedFromDayDate = this.ConvertToDateFormat(this.detailEntityList[0].fromDayDate);
        this.entity.selectedToDayDate = this.ConvertToDateFormat(this.detailEntityList[0].toDayDate);
        this.entity.columnLabel = this.getItemData(this.autoDataSource.columnHeadingData, this.detailEntityList[0].columnNumber, null);
        this.isLoading = false;
    }

    private bindCustomGridRowDesc(result) {
        this.customGridDataRowDesc = null;
        this.customGridResultRowDesc = null;
        this.message = result.json != undefined ? result.json().message : result.message;
        if (this.message.status) {
            this.customGridResultRowDesc = result.entityList ? result.entityList : result.json().entityList;
            this.customMySelectionRowDesc = [];
            let j: number = 0;
            for (let i = 0; i < this.customGridResultRowDesc.length; i++) {
                if (this.customGridResultRowDesc[i].selectedIndicator) {
                    this.customMySelectionRowDesc[j] = this.customGridResultRowDesc[i];
                    j++;
                }
            }
        }
        this.customGridDataRowDesc = this.loadDataCustom(this.customGridResultRowDesc);
    }

    private bindCustomGridProdHeading(result) {
        this.customGridDataProdHeading = null;
        this.customGridResultProdHeading = null;
        this.message = result.json != undefined ? result.json().message : result.message;
        if (this.message.status) {
            this.customGridResultProdHeading = result.entityList ? result.entityList : result.json().entityList;
            this.customMySelectionProdHeading = [];
            let j: number = 0;
            for (let i = 0; i < this.customGridResultProdHeading.length; i++) {
                if (this.customGridResultProdHeading[i].selectedIndicator) {
                    this.customMySelectionProdHeading[j] = this.customGridResultProdHeading[i];
                    j++;
                }
            }
        }
        this.customGridDataProdHeading = this.loadDataCustom(this.customGridResultProdHeading);
    }

    private bindAutocomplete(result) {
        this.message = result.json != undefined ? result.json().message : result.message;
        if (this.message.status) {
            let columnHeadings = result.entityList ? result.entityList : result.json().entityList;
            this.autoDataSource.columnHeadingData = [];
            columnHeadings.forEach(d => { this.autoDataSource.columnHeadingData.push({ itemData: d.columnLabel, itemValue: d.columnNumber }) });
        }
    }

    private onMultiSelectRowDesc(SelectItems) {
        this.customMySelectionRowDesc = SelectItems;
    }

    private onMultiSelectProdHeading(SelectItems) {
        this.customMySelectionProdHeading = SelectItems;
    }

    private onClickReseq() {
        if (this.gridData.total > 1) {
            this.entity.stringSeq = "";
            var datasourcedata = this.gridData.data;
            for (var i = 0; i < this.gridData.data.length; i++) {
                let sequenceNumber = datasourcedata.findIndex(d => d.sequenceNumber == i + 1);
                if (i == datasourcedata.length - 1)
                    this.entity.stringSeq = this.entity.stringSeq + (i + 1) + '=' + (sequenceNumber + 1);
                else
                    this.entity.stringSeq = this.entity.stringSeq + (i + 1) + '=' + (sequenceNumber + 1) + '|';
            }
            this.resequence();
        }
    }

    private resequence() {
        this.isLoading = true;
        this.service.PostData({ StatementId: this.entity.statementId, DayId: this.searchModel.dayIdValue, StringSeq: this.entity.stringSeq }, this.controllerName, "Resequence").subscribe(result => {
            this.disableSaveButton = true;
            this.message = result.json();
            if (this.message.status) {
                this.mode = null;
                this.onReturn();
                this.gridSearch();
            }
            else
                this.showMessage(this.message.lastUserMessage, UserMessages.showMessageTitle, this.message.userMessages);
            this.isLoading = false;
            this.disableSaveButton = false;
        }, errData => { this.disableSaveButton = true; this.isLoading = false });
    }

    private onClickAdd() {
        this.customMySelectionRowDesc = [];
        this.customMySelectionProdHeading = [];
        this.entity = new Entity();
        this.getDetail();
        this.customGridConfigRowDesc.selectable.enabled = this.customGridConfigProdHeading.selectable.enabled = true;
        this.onClickAddRecord();
    }

    public postclickUpdateRecord() {
        this.customGridConfigRowDesc.selectable.enabled = this.customGridConfigProdHeading.selectable.enabled = true;
        this.entity.footnoteDesc = this.entity.footnoteDesc.replace(/<br>/gi, '\n');
    }

    private fillStringSeq() {
        if (this.customMySelectionRowDesc.length == 1) {
            this.entity.rowStringSeq = (this.customMySelectionRowDesc[0] as Entity).rowNumber;
        }
        else {
            this.entity.rowStringSeq = '';
            for (let i = this.customMySelectionRowDesc[0] ? 0 : 1; i < this.customMySelectionRowDesc.length; i++) {
                this.entity.rowStringSeq += (this.customMySelectionRowDesc[i] as Entity).rowNumber + '|';
            }
            this.entity.rowStringSeq = this.entity.rowStringSeq.slice(0, this.entity.rowStringSeq.lastIndexOf('|'));
        }
        if (this.customMySelectionProdHeading.length == 1) {
            this.entity.productStringSeq = (this.customMySelectionProdHeading[0] as Entity).productId;
        }
        else {
            this.entity.productStringSeq = '';
            for (let i = this.customMySelectionProdHeading[0] ? 0 : 1; i < this.customMySelectionProdHeading.length; i++) {
                this.entity.productStringSeq += (this.customMySelectionProdHeading[i] as Entity).productId + '|';
            }
            this.entity.productStringSeq = this.entity.productStringSeq.slice(0, this.entity.productStringSeq.lastIndexOf('|'));
        }
    }

    private onClickSave() {
        this.fillStringSeq();
        if (!this.entity.rowStringSeq && !this.entity.productStringSeq && !this.entity.columnNumber) {
            this.showMessage('Please select an item from Place Footnote indicator ( Row(s)/Column Heading/Product(s) )');
            return false;
        }
        if ((this.entity.rowStringSeq && this.entity.columnNumber) || (this.entity.productStringSeq && this.entity.rowStringSeq) || (this.entity.productStringSeq && this.entity.columnNumber)) {
            this.showMessage('Please select only one among ( Row(s)/Column/Product(s) )');
            return false;
        }
        if (this.entity.footnoteDesc.length > 1000) {
            this.showMessage('Note Description can be only up to 1000 characters. Please fix it and try again').subscribe(result => {
                this.setFocusAfterValidation("footNoteDesc", "HTML");
            });
            return false;
        }
        this.checkDateFields();
    }

    private checkDateFields() {
        if (this.entity.selectedFromDayDate != null && this.entity.selectedToDayDate != null && this.entity.selectedToDayDate < this.entity.selectedFromDayDate) {
            this.showMessage("Period Ending To should be greater than or equal to Period Ending From").subscribe(result => {
                this.setFocusAfterValidation("toDayDate");
            });
            return false;
        }
        if (!this.validateDate(this.entity.toDayDate)) {
            if (this.entity.toDayDate == Formats.DatePlaceHolder)
                this.entity.toDayDate = null;
            else {
                this.showMessage("Invalid Period Ending To").subscribe(result => {
                    this.setFocusAfterValidation("toDayDate");
                });
                return false;
            }
        }
        this.isLoading = true;
        this.service.GetData({ IsValidDate: this.convertDateToYYYYMMDDFormat(this.entity.selectedFromDayDate) }, "SharedServices", "GetDateValidationResult").subscribe(result => {
            if (result.json().entity) {
                if (this.entity.selectedToDayDate) {
                    this.isLoading = true;
                    this.service.GetData({ IsValidDate: this.convertDateToYYYYMMDDFormat(this.entity.selectedToDayDate) }, "SharedServices", "GetDateValidationResult").subscribe(result => {
                        if (result.json().entity) {
                            this.isLoading = false;
                            this.saveRecord();
                        }
                        else {
                            this.showMessage("Please enter a valid Period Ending To").subscribe(result => {
                                this.setFocusAfterValidation("toDayDate");
                            });
                            this.isLoading = false;
                        }
                    }, errData => { this.isLoading = false; });
                }
                else {
                    this.isLoading = false;
                    this.saveRecord();
                }
            }
            else {
                this.showMessage("Please enter a valid Period Ending From").subscribe(result => {
                    this.setFocusAfterValidation("fromDayDate");
                });
                this.isLoading = false;
            }
            this.isLoading = false;
        }, errData => { this.isLoading = false; });
    }

    private saveRecord() {
        this.entity.indicator = this.entity.rowStringSeq ? "R" : this.entity.productStringSeq ? "P" : null;
        this.entity.stringSeq = this.entity.rowStringSeq ? this.entity.rowStringSeq : this.entity.productStringSeq ? this.entity.productStringSeq : null;
        this.entity.statementId = this.searchModel.statementId;
        this.onClickSaveRecord(this.entity);
    }

    private onClickDelete() {
        this.entity.statementId = this.searchModel.statementId;
        this.onClickDeleteRecord();
    }

    public postInsertUpdateGrid() {
        this.gridSearch();
    }

    public postonDeleteGridRow() {
        this.gridSearch();
    }

    private onColumnHeadingChange(value) {
        this.entity.columnLabel = this.getItemData(this.autoDataSource.columnHeadingData, value, null);
        this.entity.columnNumber = value;
    }

    private onChangeFromDate(value) {
        this.entity.selectedFromDayDate = value;
        this.entity.fromDayDate = this.ConvertToStringDateFormatFullLength(value);
    }

    private onClearFromDate(value) {
        this.entity.fromDayDate = this.entity.selectedFromDayDate = null;
    }

    private onChangeToDate(value) {
        this.entity.selectedToDayDate = value;
        this.entity.toDayDate = this.ConvertToStringDateFormatFullLength(value);
    }

    private onClearToDate(value) {
        this.entity.toDayDate = this.entity.selectedToDayDate = null;
    }

    private dataStateChangeCustomRowDesc(state: DataStateChangeEvent): void {
        this.customGridStateRowDesc = state;
        this.customGridDataRowDesc = process(this.customGridResultRowDesc, this.customGridStateRowDesc);
    }

    private resetFilterCustomRowDesc(): void {
        this.customGridStateRowDesc.filter = undefined;
        this.customGridDataRowDesc = { data: this.customGridResultRowDesc, total: this.customGridResultRowDesc.length };
    }

    private dataStateChangeCustomProdHeading(state: DataStateChangeEvent): void {
        this.customGridStateProdHeading = state;
        this.customGridDataProdHeading = process(this.customGridResultProdHeading, this.customGridStateProdHeading);
    }

    private resetFilterCustomProdHeading(): void {
        this.customGridStateProdHeading.filter = undefined;
        this.customGridDataProdHeading = { data: this.customGridResultProdHeading, total: this.customGridResultProdHeading.length };
    }

    private closeChild() {
        this.close();
        if (this.selectedRow) {
            this.entity.footnoteDesc = this.entity.footnoteDesc.replace(/\n/gi, '<br>');
            this.onSelectGridRow(this.selectedRow);
        }
    }

    public postOnReturn() {
        this.entity.footnoteDesc = this.entity.footnoteDesc ? this.entity.footnoteDesc.replace(/\n/gi, '<br>') : null;
    }

    private disableCustomGridProdHeading() {
        return "row-disabled";
    }

    public processGridResultBeforeLoadData() {
        if (this.GridResult)
            this.GridResult.forEach((d) => {
                if (d.periodFrom != null)
                    d.periodFrom = new Date(this.datePipe.transform(d.periodFrom, Formats.DateFormat));
                if (d.periodTo != null)
                    d.periodTo = new Date(this.datePipe.transform(d.periodTo, Formats.DateFormat));
            });
    }

    GridModel = [{ field: 'sequenceNumber', title: 'Footnote Order', width: 50, filterable: true, alignment: 'text-center', format: "{0:d}", filter: 'numeric' },
    { field: 'periodFrom', title: 'Period From', width: 80, filterable: true, filter: "date", format: "{0:MM/dd/yyyy}" },
    { field: 'periodTo', title: 'Period To', filterable: true, width: 80, filter: "date", format: "{0:MM/dd/yyyy}" },
    { field: 'placementType', title: 'Placement Type', filterable: true, width: 80 },
    { field: 'notePlacement', title: 'Note Placement', width: 80, filterable: true },
    { field: 'footnoteDesc', title: 'Footnote', width: 150, filterable: true, template: '<input type="text" />' }]

    CustomGridModelRowDesc = [{ field: 'rowLabel', title: 'Row Description', width: 200, filterable: true }];

    CustomGridModelProdHeading = [{ field: 'productTitle', title: 'Product', width: 200, filterable: true }];
}

class Entity {
    footnoteId: number;
    statementId: number;
    sequenceNumber: number;
    footnoteDesc: string;
    fromDayDate: string;
    toDayDate: string;
    columnNumber: number;
    rowNumber: number;
    productId: number;
    selectedIndicator: boolean
    columnLabel: string;
    obligationExists: string;
    indicator: string;
    stringSeq: string;
    multiProductIndicator: string;
    selectedFromDayDate: Date;
    selectedToDayDate: Date;
}

class AutoDataSource {
    periodEndingData: Array<ItemDataComplex>
    columnHeadingData: Array<ItemData>
}

class SearchModel {
    footnoteId: number;
    statementId: number;
    dayIdValue: number;
    dayIdData: string;
}