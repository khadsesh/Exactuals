import { Component, ViewContainerRef, Router, Output, EventEmitter } from '../../angular.component';
import { DialogService, RowClassArgs } from '../../kendo.component';
import { BaseComponent, ItemData } from '../../common/base.component';
import { ParisDBService, AuthenticationService, AutocompleteService, GlobalProdSearch } from '../../../../providers/providers.component';
import { GlobalSettings } from '../../../config/global-settings';
import { ToastsManager, ToastOptions } from 'ng2-toastr/ng2-toastr';
import { ApiActionName, UserMessages, } from '../../common/constants';

@Component({
    selector: 'pictureanalysis-productreport',
    templateUrl: './pictureanalysisproductreport.component.html',
    host: { '(window:resize)': 'onWindowResize($event)' }
})

export class PictureAnalysisProductReportComponent extends BaseComponent {
    private filterList: Array<ItemData>;
    private tempFlyoffRow: any;
    private flyOffMode: string;
    @Output('onSaveSuccess') onSaveSuccess = new EventEmitter<any>();

    constructor(public _router: Router, public aservice: AuthenticationService, public _message: DialogService, public toastr: ToastsManager, public vcr: ViewContainerRef, public toastrOptions: ToastOptions, private globalSettings: GlobalSettings, public service: ParisDBService, private autoservice: AutocompleteService, private globalProdSearch: GlobalProdSearch) {
        super(_router, aservice, _message, toastr, vcr, toastrOptions, service);
        this.isLoading = true;
        this.entity = new Entity();
        this.searchModel = new SearchContext();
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
        if (localStorage.getItem("pictureAnalysisProductReport")) {
            this.searchModel = JSON.parse(localStorage.getItem("pictureAnalysisProductReport"));
            this.searchModel.beginDate = this.ConvertToDateFormat(this.searchModel.selectedBeginDate);
            this.searchModel.endDate = this.ConvertToDateFormat(this.searchModel.selectedEndDate);
            this.gridSearch();
        }
        this.fillAutocomplete();
    }

    ngDoCheck() {
        this.config.height = this.setGridViewHeight(50);
    }

    private fillAutocomplete() {
        this.isLoading = true;
        this.autoservice.GetListItemData({}, ApiActionName.GetFilterList).subscribe
            (result => {
                this.filterList = result.json();
                this.isLoading = false;
            }, errData => { this.isLoading = false });
    }

    private closeSearch() {
        this.flyOffMode = "";
        this.tempFlyoffRow = null;
    }

    private openFlyoffSearch(mode) {
        if (mode == 'selection' && !this.entity.productId)
            this.showMessage(UserMessages.SelectionNumberError);
        else {
            this.flyOffMode = mode;
            if (this.flyOffMode == 'productSearch' || this.flyOffMode == 'product')
                this.globalProdSearch.openGlobalProdSearch(true);
        }
    }

    private onClickflyoff(e) {
        this.tempFlyoffRow = e;
    }

    private ondblClickflyoff(e) {
        switch (this.flyOffMode) {
            case 'productSearch':
                this.searchModel.productId = e.dataItem.productId;
                this.searchModel.productName = e.dataItem.productTitle;
                this.globalProdSearch.openGlobalProdSearch(false);
                break;
            case 'product':
                this.entity.productId = e.dataItem.productId;
                this.entity.productName = e.dataItem.productTitle;
                this.globalProdSearch.openGlobalProdSearch(false);
                break;
            case 'selection':
                this.entity.selectionIDs = e;
                break;
            default:
                break;
        }
        this.getInputfocusElem();
        this.closeSearch();
    }

    private onFlyOffOk() {
        if (!this.tempFlyoffRow) {
            this.showMessage(UserMessages.okselectRecord);
            return;
        }
        this.ondblClickflyoff(this.tempFlyoffRow);
    }

    public postClearFlyOffSearch(source) {
        switch (source) {
            case 'productSearch':
                this.searchModel.productId = null;
                this.searchModel.productName = null;
                break;
            case 'product':
                this.entity.productId = null;
                this.entity.productName = null;
                break;
            case 'selection':
                this.entity.selectionIDs = null;
                break;
            default:
                break;
        }

    }

    private onChangeSearchBeginDate(value) {
        this.searchModel.beginDate = value ? value : null;
        this.searchModel.selectedBeginDate = value ? this.ConvertToStringDateFormatFullLength(this.searchModel.beginDate) : null;
    }

    private onClearSearchBeginDate() {
        this.searchModel.beginDate = this.searchModel.selectedBeginDayId = this.searchModel.beginDayId = null;
    }

    private onChangeSearchEndDate(value) {
        this.searchModel.endDate = value ? value : null;
        this.searchModel.selectedEndDate = value ? this.ConvertToStringDateFormatFullLength(this.searchModel.endDate) : null;
    }

    private onClearSearchEndDate() {
        this.searchModel.endDate = this.searchModel.selectedEndDate = this.searchModel.endDayId = null;
    }

    private onChangeBeginDate(value) {
        this.entity.beginDate = value ? value : null;
        this.entity.selectedBeginDate = value ? this.ConvertToStringDateFormatFullLength(this.entity.beginDate) : null;
        this.entity.beginDayId = value ? this.convertDateToYYYYMMDDFormat(this.entity.beginDate) : null;
    }

    private onClearBeginDate() {
        this.entity.beginDate = this.entity.selectedBeginDayId = this.entity.beginDayId = null;
    }

    private onChangeEndDate(value) {
        this.entity.endDate = value ? value : null;
        this.entity.selectedEndDate = value ? this.ConvertToStringDateFormatFullLength(this.entity.endDate) : null;
        this.entity.endDayId = value ? this.convertDateToYYYYMMDDFormat(this.entity.endDate) : null;
    }

    private onClearEndDate() {
        this.entity.endDate = this.entity.selectedEndDate = this.entity.endDayId = null;
    }

    private onSearchITDClick() {
        this.onChangeSearchBeginDate(this.searchModel.endDate);
    }

    private onITDClick() {
        this.onChangeBeginDate(this.entity.endDate);
    }

    private onFilterTypeChange(value) {
        this.entity.filterId = this.ConvertToStringDateFormatFullLength(value);
        this.entity.filter = this.getItemData(this.filterList, value, null);
    }

    private gridSearch() {
        this.searchModel.beginDayId = this.searchModel.beginDate ? this.convertDateToYYYYMMDDFormat(this.searchModel.beginDate) : null;
        this.searchModel.endDayId = this.searchModel.endDate ? this.convertDateToYYYYMMDDFormat(this.searchModel.endDate) : null;
        this.getGridData({ RptCode: this.searchModel.rptCode, ProductId: this.searchModel.productId, BeginDayId: this.searchModel.beginDayId, EndDayId: this.searchModel.endDayId, CurrentPeriodIndicator: this.searchModel.currentPeriodIndicator ? 1 : 0 });
    }

    private onClickAdd() {
        this.entity = new Entity();
        this.onClickAddRecord();
    }

    private onClickSearch() {
        if (!this.searchModel.currentPeriodIndicator)
            this.onChangeBeginDate(this.searchModel.endDate);
        if (this.searchModel.beginDate != null && this.searchModel.endDate != null && this.searchModel.endDate < this.searchModel.beginDate) {
            this.showMessage("End Date should be greater than or equal to Begin Date").subscribe(result => {
                this.setFocusAfterValidation("endDate");
            });
            return false;
        }
        this.isLoading = true;
        this.service.GetData({ IsValidDate: this.convertDateToYYYYMMDDFormat(this.searchModel.endDate) }, "SharedServices", "GetDateValidationResult").subscribe(result => {
            if (result.json().entity) {
                if (this.searchModel.beginDate) {
                    this.isLoading = true;
                    this.service.GetData({ IsValidDate: this.convertDateToYYYYMMDDFormat(this.searchModel.beginDate) }, "SharedServices", "GetDateValidationResult").subscribe(result => {
                        if (result.json().entity) {
                            this.gridSearch();
                            localStorage.setItem("pictureAnalysisProductReport", JSON.stringify({ "rptCode": this.searchModel.rptCode, "productName": this.searchModel.productName, "productId": this.searchModel.productId, "selectedBeginDate": this.searchModel.selectedBeginDate, "selectedEndDate": this.searchModel.selectedEndDate, "currentPeriodIndicator": this.searchModel.currentPeriodIndicator }));
                        }
                        else {
                            this.showMessage("Please enter a valid Begin Date").subscribe(result => {
                                this.setFocusAfterValidation("beginDate");
                            });
                            this.isLoading = false;
                        }
                    }, errData => { this.isLoading = false; });
                }
                else {
                    this.gridSearch();
                    localStorage.setItem("pictureAnalysisProductReport", JSON.stringify({ "rptCode": this.searchModel.rptCode, "productName": this.searchModel.productName, "productId": this.searchModel.productId, "selectedBeginDate": this.searchModel.selectedBeginDate, "selectedEndDate": this.searchModel.selectedEndDate, "currentPeriodIndicator": this.searchModel.currentPeriodIndicator }));
                }
            }
            else {
                this.showMessage("Please enter a valid End Date").subscribe(result => {
                    this.setFocusAfterValidation("endDate");
                });
                this.isLoading = false;
            }
        }, errData => { this.isLoading = false; });
    }

    private onClickReset() {
        this.searchModel = new SearchContext();
    }

    private onClickReturn() {
        this.onReturn();
    }

    private onClickSave() {
        if (this.entity.currentPeriodIndicator == 1) {
            if (!this.entity.beginDate) {
                this.showMessage('Please select a Begin date');
                return;
            }
        }
        else {
            this.entity.beginDate = this.entity.endDate;
            this.entity.beginDayId = this.entity.endDayId;
        }
        if (this.entity.beginDate != null && this.entity.endDate != null && this.entity.endDate < this.entity.beginDate) {
            this.showMessage("End Date should be greater than or equal to Begin Date").subscribe(result => {
                this.setFocusAfterValidation("endDate");
            });
            return false;
        }
        this.isLoading = true;
        this.disableSaveButton = true;
        this.service.InsertUpdateData(this.entity, this.controllerName).subscribe(result => {
            this.message = result.json();
            if (this.message.status) {
                this.onSaveSuccess.emit(this.message);
            }
            else {
                this.showMessage(this.message.lastUserMessage, UserMessages.showMessageTitle, this.message.userMessages);
            }
            this.disableSaveButton = false;
            this.isLoading = false;
        }, function (error) { this.isLoading = false; this.disableSaveButton = false; });
    }

    closeChild() {
        this.close();
        if (this.selectedRow)
            this.onSelectGridRow(this.selectedRow);
    }

    private onMultiselectGridRecord(e) {
        this.tempFlyoffRow = e;
    }

    private onGridRowDoubleClick(e) {
        if (e.dataItem.rptFilename)
            this.downLoadFile(e.dataItem.rptFilename, "PARStmtRepPath");
        else
            this.showMessage("No data to view");
    }

    private changeGridRowColor(context: RowClassArgs) {
        return {
            red: context.dataItem.createdby == 'Yes',
        };
    }

    GridModel = [{ field: 'beginPeriodEndDate', title: 'Begin Period End Date', width: 100, filterable: true },
    { field: 'endPeriodEndDate', title: 'End Period End Date', width: 100, filterable: true },
    { field: 'calculation', title: 'Calculation', width: 130, filterable: true },
    { field: 'detail', title: 'Detail', width: 80, filterable: true },
    { field: 'workIndicator', title: 'Final', width: 50, filterable: true },
    { field: 'createdby', title: 'Created By', width: 80, filterable: true },
    { field: 'createdDate', title: 'Created Date', width: 80, filterable: true },
    { field: 'selectionIDs', title: 'Selection IDs', width: 150, filterable: true },
    { field: 'filter', title: 'Filter', width: 150, filterable: true }];
}

class Entity {
    currentPeriodIndicator: number = 0;
    rptCode: string = "ALL";
    filter: string = "None";
    sourceIndicator: boolean = false;
}

class SearchContext {
    currentPeriodIndicator: number = 0;
    rptCode: string = "ALL";
}