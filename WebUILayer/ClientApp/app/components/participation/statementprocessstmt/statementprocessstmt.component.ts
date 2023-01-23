import { Component, ViewContainerRef, NgZone, Router } from '../../angular.component';
import { DialogService, GridDataResult, DataStateChangeEvent, process, State } from '../../kendo.component';
import { BaseComponent, ItemData, ItemDataComplex } from '../../common/base.component';
import { ParisDBService, AuthenticationService, AutocompleteService, GlobalProdSearch } from '../../../../providers/providers.component';
import { GlobalSettings } from '../../../config/global-settings';
import { ToastsManager, ToastOptions } from 'ng2-toastr/ng2-toastr';
import { ApplicationId, Formats, UserMessages, SystemCodeConstants, ApiActionName } from '../../common/constants';

@Component({
    selector: 'statement-process-stmt',
    templateUrl: './statementprocessstmt.component.html',
    host: { '(window:resize)': 'onWindowResize($event)' }
})

export class StmtProcessStmtsComponent extends BaseComponent {
    private flyOffMode: string = '';
    private tempFlyoffRow: any;
    private autoDatasource: any;
    private mySelection: Object[] = [];
    private customGridResult: any[];
    private customGridData: GridDataResult;
    private customGridState: State = { skip: this.state.skip, take: this.state.take };

    constructor(public _router: Router, public aservice: AuthenticationService, public _message: DialogService, public toastr: ToastsManager, public vcr: ViewContainerRef, public toastrOptions: ToastOptions, private zone: NgZone, private globalSettings: GlobalSettings, public service: ParisDBService, private autoservice: AutocompleteService, private globalProdSearch: GlobalProdSearch) {
        super(_router, aservice, _message, toastr, vcr, toastrOptions, service);
        this.isLoading = true;
        this.entity = new Entity();
        this.autoDatasource = new AutoDataSource();
        this.config.selectable.mode = 'multiple';
        this.config.selectable.checkboxOnly = true;
        this.globalProdSearch.singleClickRowSelected.subscribe(row => {
            this.tempFlyoffRow = { dataItem: row };
            this.onFlyOffOk();
        });
        this.globalProdSearch.doubleClickRowSelected.subscribe(row => {
            this.ondblClickflyoff(row);
        });
        this.customGridConfig = this.cloneGridConfig();
    }

    ngOnInit() {
        this.overrideActualAccessControl(true, true, true);
        this.setWindowAccessId(this.globalSettings);
        this.SetSpliterHeight(window.innerHeight);
        this.windowCurrentHeight = window.innerHeight;
        this.customGridConfig.height = 170;
        this.setEntity();
        this.fillAutocomplete();
    }

    ngDoCheck() {
        this.config.height = this.setGridViewHeight(70);
    }

    private setEntity() {
        let searchModelContract = JSON.parse(localStorage.getItem("selectedContractGroup"));
        if (searchModelContract) {
            this.entity.groupId = searchModelContract.groupId;
            this.entity.contractGroupName = searchModelContract.contractGroupName;
        }
        this.isLoading = false;

    }

    private fillAutocomplete() {
        this.autoservice.GetListItemData({ itemData: 'CALC_REASON', }, "GetSystemCodeListCommonCode").subscribe(result => {
            let tempItemCatData = [];
            result.json().forEach(d => {
                if (d.itemData.toUpperCase() != "SUPPORTING") {
                    tempItemCatData.push(d);
                }
            });
            this.autoDatasource.calculationType = tempItemCatData;
            this.entity.calculationTypeData = this.getItemData(this.autoDatasource.calculationType, this.entity.calculationType, null);
            this.isLoading = false;
        }, errData => { this.isLoading = false });
    }

    private onClickRetrieve() {
        this.customGridData = this.customGridResult = null;
        this.clearContractTestVariable();
        this.getGridData({ GroupId: this.entity.groupId, FromDay: this.entity.dayId, ToDay: this.entity.dayId, CalculationTypeData: 'NA' });
    }

    public postLoadGridData() {
        this.mySelection = [];
        if (this.entity.calculationTypeData == "CONTRACT TEST") {
            this.isLoading = true;
            this.service.SearchData({ GroupId: this.entity.groupId, CalculationTypeData: 'CONTRACT TEST' }, this.controllerName).subscribe(result => {
                if (result.json().message.status) {
                    if (result.json().entityList[0])
                        this.customGridResult = result.json().entityList[0].statementProcessStmtProductList;
                    if (this.customGridResult)
                        this.customGridResult.forEach((d) => {
                            if (d.dataFrom != null)
                                d.dataFromDate = new Date(this.datePipe.transform(d.dataFrom, Formats.DateFormat));
                            if (d.forPeriod != null)
                                d.forPeriod = new Date(this.datePipe.transform(d.forPeriod, Formats.DateTimeFormat));
                            if (d.lastCalc != null)
                                d.lastCalc = new Date(this.datePipe.transform(d.lastCalc, Formats.DateTimeFormat));
                        });
                    this.customGridData = { data: this.customGridResult, total: this.customGridResult.length };
                }
                else {
                    this.showMessage(result.json().message.lastUserMessage, UserMessages.showMessageTitle, result.json().message.userMessages);
                    this.customGridData = { data: [], total: 0 };
                }
                this.isLoading = false;
            }, errData => { this.isLoading = false; });
        }
        else
            this.customGridData = { data: [], total: 0 };
        let j: number = 0;
        this.GridResult.forEach(d => {
            if (d.calculate == 1) {
                this.mySelection[j] = d;
                j++;
            }
        });
    }

    public onChangeContractGroup(value) {
        this.entity.groupId = value ? value : null;
        this.entity.contractGroupName = this.getItemData(this.autoDatasource.contractGroupList, value, null);
    }

    public onFilterContractGroup(value) {
        if (value.trim().length >= 2) {
            this.entity.contractGroupName = value.trim();
            this.autoservice.GetListItemData({ itemData: this.entity.contractGroupName }, ApiActionName.GetPrintStmtContractGroupList).subscribe(result => {
                this.autoDatasource.contractGroupList = result.json();
            }, errData => { });
        }
    }

    private onClickCalc() {
        if (this.mySelection.length <= 0) {
            this.showMessage("Please select at least one statement to calculate.");
            return;
        }

        this.isLoading = true;
        this.service.GetData({ IsValidDate: this.convertDateToYYYYMMDDFormat(this.entity.periodEndDate) }, "SharedServices", "GetDateValidationResult").subscribe(result => {
            if (result.json().entity) {
                if (this.entity.calculationTypeData == "CONTRACT TEST") {
                    if (!this.entity.productId && !this.entity.customGridSelectedRow) {
                        this.showMessage("Please select a product.");
                        this.isLoading = false;
                        return;
                    }
                    if (!this.entity.dataFromDayId && !this.entity.customGridSelectedRow) {
                        this.showMessage("Please enter Use Data From.");
                        this.isLoading = false;
                        return;
                    }
                    if (!this.entity.productId)
                        this.entity.productId = this.entity.customGridSelectedRow.productId;
                    if (!this.entity.dataFromDayId)
                        this.entity.dataFromDayId = this.entity.customGridSelectedRow.dataFrom;
                }
                else
                    this.clearContractTestVariable();
                this.setSelectionString();
                this.onClickSaveRecord(this.entity);
            }
            else {
                this.showMessage("Please enter a valid date").subscribe(result => {
                    this.setFocusAfterValidation("periodEndDate");
                });
                this.isLoading = false;
            }
        }, errData => { this.isLoading = false; });
    }

    private clearContractTestVariable() {
        this.entity.productId = this.entity.customGridSelectedRow = this.entity.productTitle = null;
        this.onUseDataFromChange(null);
    }

    private setSelectionString() {
        if (this.mySelection && this.mySelection.length > 0) {
            this.entity.statementString = "";
            this.mySelection.forEach((value, index) => {
                let detail = value as Entity;
                if (index < this.mySelection.length - 1) {
                    this.entity.statementString += detail.processStatementId + "|";
                }
                else {
                    this.entity.statementString += detail.processStatementId;
                }
            });
        }
        this.entity.statementString = this.entity.statementString == "" ? null : this.entity.statementString;
    }

    private onContractGroupChange(value) {
        this.entity.contractGroupName = value === '' ? null : value;
    }

    private onCalculationTypeChange(value) {
        this.entity.calculationTypeData = this.getItemData(this.autoDatasource.calculationType, value, null);
        this.entity.calculationType = value;
        if (this.entity.calculationTypeData != "CONTRACT TEST") 
            this.clearContractTestVariable();
    }

    private onSearchPeriodEndChange(value) {
        value = this.setLastDayOfMonth(value);
        this.entity.periodEndDate = value;
        this.entity.dayId = value ? this.ConvertToStringDateFormatFullLength(value) : null;
    }

    private onSearchPeriodEndClear() {
        this.entity.periodEndDate = this.entity.dayId = null;
    }

    private onUseDataFromChange(value) {
        this.entity.dataFromDay = value;
        this.entity.dataFromDayId = value ? this.ConvertToStringDateFormatFullLength(value) : null;
    }

    private onUseDataFromClear() {
        this.entity.dataFromDay = this.entity.dataFromDayId = null;
    }

    private onMultiselect(selectedItems) {
        this.mySelection = selectedItems;
    }

    private checkFormValid() {
        return (!this.entity.periodEndDate || !this.entity.groupId);
    }

    public postInsertUpdateGrid() {
        this.gridData = null;
        this.GridResult = null;
        this.mySelection = [];
    }

    private openFlyoffSearch(mode) {
        this.flyOffMode = mode;
        this.globalProdSearch.openGlobalProdSearch(true);
    }

    private onFlyOffOk() {
        if (!this.tempFlyoffRow) {
            this.showMessage(UserMessages.okselectRecord);
            return;
        }
        this.ondblClickflyoff(this.tempFlyoffRow);
    }

    private ondblClickflyoff(e) {
        this.entity.productId = e.dataItem.productId;
        this.entity.productTitle = e.dataItem.productTitle;
        this.globalProdSearch.openGlobalProdSearch(false);
        this.closeSearch();
    }

    private closeSearch() {
        this.flyOffMode = "";
        this.tempFlyoffRow = null;
    }

    private onSelectGridRowCustom(e) {
        this.entity.customGridSelectedRow = e.dataItem;
    }

    private dataStateChangeCustom(state: DataStateChangeEvent): void {
        this.customGridState = state;
        this.customGridData = process(this.customGridResult, this.customGridState);
    }

    private resetFilterCustom(): void {
        this.customGridState.filter = undefined;
        this.customGridData = { data: this.customGridResult, total: this.customGridResult.length };
    }

    public postClearFlyOffSearch(source) {
        this.entity.productId = null;
        this.entity.productTitle = null;
    }

GridModel = [{ field: 'processSequenceNumber', title: 'Sequence', width: 80, filterable: true },
{ field: 'statement', title: 'Statement', width: 400, filterable: true },
{ field: 'netGrossIndicator', title: 'Net / Gross', width: 80, filterable: true, alignment: 'text-center' },
{ field: 'participantDescription', title: 'Participant', width: 320, filterable: true },
{ field: 'previousCalculation', title: 'Previous Calc', width: 120, filterable: true }]

CustomGridModel = [
    { field: 'productTitle', title: 'Product', width: 100, filterable: true },
    { field: 'dataFromDate', title: 'Data From', width: 100, filterable: true, filter: "date", format: "{0:MM/dd/yyyy}" },
    { field: 'forPeriod', title: 'For Period', width: 100, filterable: true, filter: "date", format: "{0:MM/dd/yyyy}" },
    { field: 'lastCalc', title: 'Last Calc', width: 100, filterable: true, filter: "date", format: "{0:MM/dd/yyyy  HH:mm:ss}" }];
}

class Entity {
    groupId: number;
    contractGroupName: string;
    calculationType: number = parseInt(SystemCodeConstants.CALC_REASON_INFORMATION_CODE);
    calculationTypeData: string;
    dayId: string;
    periodEndDate: Date;
    processStatementId: string;
    templateAnalysisIndicator: boolean = false;
    forceRecalculateIndicator: boolean = true;
    residualsCalculateIndicator: boolean = false;
    costReconReportIndicator: boolean = true;
    drilldownReportIndicator: boolean = false;
    preloadReportDataIndicator: boolean = false;
}
class AutoDataSource {
    calculationType: Array<ItemData>;
    contractGroupList: Array<ItemData> = [];
}