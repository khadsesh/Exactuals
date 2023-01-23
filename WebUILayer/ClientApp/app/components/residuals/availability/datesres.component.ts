import { Component, ViewContainerRef, Router, ViewChild, DatePipe, ViewEncapsulation } from '../../angular.component';
import { BaseComponent, ItemData } from '../../common/base.component';
import { ParisDBService, AuthenticationService, AutocompleteService } from '../../../../providers/providers.component';
import { GlobalSettings } from '../../../config/global-settings';
import { ToastsManager, ToastOptions } from 'ng2-toastr/ng2-toastr';
import { DialogService, PageChangeEvent } from "../../kendo.component";
import { forkJoin } from "rxjs/observable/forkJoin";
import { ApiActionName, Formats } from "../../common/constants";

@Component({
    selector: 'datesres',
    templateUrl: './datesres.component.html',
    styleUrls: ['./datesres.component.css'],
    host: { '(window:resize)': 'onWindowResize($event)' },
    encapsulation: ViewEncapsulation.None
})
export class DatesResComponent extends BaseComponent {
    @ViewChild('excelexport') extractoutput;
    public excelData: any = [];
    public autoDataSource: AutoDataSource;
    public isOpenedSearch: boolean = false;
    public mySelection: any[] = [];
    public pageSize = 25; public skip = 0;

    constructor(public _router: Router, public aservice: AuthenticationService, public _message: DialogService, public toastr: ToastsManager, public vcr: ViewContainerRef, public toastrOptions: ToastOptions, private globalSettings: GlobalSettings, public service: ParisDBService, private autoService: AutocompleteService) {
        super(_router, aservice, _message, toastr, vcr, toastrOptions, service);
        this.isLoading = true;
        this.autoDataSource = new AutoDataSource();
        this.config.selectable.mode = 'multiple';
        this.config.selectable.checkboxOnly = true;
        this.searchModel = {};
    }

    ngOnInit() {
        this.setWindowAccessId(this.globalSettings);
        this.windowCurrentHeight = window.innerHeight;
        this.SetSpliterHeight(window.innerHeight);
    }

    public postGetWindowAccessForUserRoleSuccess() {
        this.setButtonPanelAccess(true, true, true);
        this.searchModel = {};
        this.isOpenedSearch = true;
        this.isLoading = false;
    }

    ngDoCheck() {
        this.SetSpliterHeight(window.innerHeight);
        this.config.height = this.setGridViewHeight(50);
    }

    selectItem(e) {
        return e.dataItem;
    }

    private fillAutocompletesAndGrid() {
        this.isLoading = true;
        this.searchModel.mode = "View/ Edit/ Delete";
        this.searchModel.pageLoad = true;
        forkJoin([this.autoService.GetListItemData({}, ApiActionName.GetAvailabilityPlatformList),
        this.autoService.GetListItemData({}, ApiActionName.GetAvailabilityR2MList),
        this.service.GetData({ productId: this.searchModel.productId }, "SharedServices", "GetProductLowestLevelDetail"),
        this.autoService.GetListItemData({ ItemData: 'PALL' }, ApiActionName.GetTVR2MList)
        ]).subscribe(results => {
            this.autoDataSource.assignPlatformList = results[0].json();
            this.autoDataSource.filterPlatformList = results[0].json();
            this.autoDataSource.assignR2MGroupList = results[1].json();
            this.autoDataSource.filterR2MGroupList = results[1].json();
            this.searchModel.lowestLevelIndicator = results[2].json().entity.lowestLevelIndicator;
            this.autoDataSource.completeR2MList = results[3].json();
            this.autoDataSource.filterPlatformList.unshift({ itemValue: null, itemData: "All" });
            this.autoDataSource.filterR2MList.unshift({ itemValue: null, itemData: "All" });
            this.autoDataSource.filterR2MGroupList.unshift({ itemValue: null, itemData: "All" });
            this.setFilterAssignValues();
            this.skip = 0;
            this.getGridData(this.searchModel);
        }, errData => { this.isLoading = false });
    }

    public postLoadGridData() {
        var datePipe = new DatePipe('en-US');
        this.GridResult.forEach((dataItem, index) => {
            dataItem.myIndex = index;
            dataItem.errorList = null;
            if (dataItem.fromDate != null)
                dataItem.fromDate = new Date(datePipe.transform(dataItem.fromDate, Formats.DateTimeFormat));
            if (dataItem.toDate != null)
                dataItem.toDate = new Date(datePipe.transform(dataItem.toDate, Formats.DateTimeFormat));
            dataItem.assignR2MGroupList = this.autoDataSource.assignR2MGroupList;
            dataItem.r2MList = [];
            this.onChangeAutoComplete(dataItem.platformId, dataItem, "platform");
            dataItem.selectedR2MGroup = this.getItemData(dataItem.assignR2MGroupList, dataItem.r2MGroupCode);
            dataItem.r2MList = this.autoDataSource.completeR2MList.filter(item => item.sort == dataItem.r2MGroupCode);
            this.onChangeAutoComplete(dataItem.r2MCode, dataItem, "r2mList");
            if (dataItem.error)
                dataItem.errorList = dataItem.error.trim().split(". ");
        });
        this.mySelection = [];
        for (let a = 0; a < this.GridResult.length; a++) {
            this.mySelection.push(this.GridResult[a]);
        }
        this.buttonPanelAccess.AllowAdd = this.actualButtonPanelMatrix.AllowAdd;
        this.buttonPanelAccess.AllowEdit = this.actualButtonPanelMatrix.AllowEdit;
        this.buttonPanelAccess.AllowDelete = false;
        if (this.searchModel.pageLoad == true && this.searchModel.mode == "View/ Edit/ Delete" && (this.GridResult == null || this.GridResult == [] || this.GridResult.length == 0))
            this.onClickAdd();
        if (document.querySelector(".k-grid-content") != undefined)
            document.querySelector(".k-grid-content").scrollTo(0, 0);
        this.searchModel.pageLoad = false;
    }

    public pageChange(event: PageChangeEvent): void {
        this.skip = event.skip;
        this.loadData();
    }

    public loadData(): void {
        if (this.GridResult)
            this.gridData = { data: this.GridResult.slice(this.skip, this.skip + this.pageSize), total: this.GridResult.length };
        else
            this.gridData = { data: [], total: 0 };
    }

    private setFilterAssignValues() {
        this.onChangeAutoComplete(null, null, "filterPlatform");
        this.onChangeAutoComplete(null, null, "filterR2MGroup");
        this.onChangeAutoComplete(null, null, "filterR2M");
        this.onChangeAutoComplete(null, null, "assignPlatform");
        this.onChangeAutoComplete(null, null, "assignR2MGroup");
        this.onChangeAutoComplete(null, null, "assignR2MList");
        this.onChangeDate(null, null, "filterFromDate");
        this.onChangeDate(null, null, "assignFromDate");
        this.onChangeDate(null, null, "assignToDate");
    }

    public onChangeAutoComplete(value, dataItem, source) {
        switch (source) {
            case "assignPlatform":
                this.searchModel.selectedAssignPlatform = this.getItemData(this.autoDataSource.assignPlatformList, value, null);
                this.searchModel.assignPlatformCode = value;
                break;
            case "assignR2MGroup":
                this.searchModel.selectedAssignR2MGroup = this.getItemData(this.autoDataSource.assignR2MGroupList, value, null);
                this.searchModel.assignR2MGroupCode = value;
                this.autoDataSource.assignR2MList = this.autoDataSource.completeR2MList.filter(item => item.sort == this.searchModel.assignR2MGroupCode);
                this.onChangeAutoComplete(null, null, "assignR2MList");
                break;
            case "assignR2MList":
                this.searchModel.selectedAssignR2M = this.getItemData(this.autoDataSource.assignR2MList, value, null);
                this.searchModel.assignR2MCode = value;
                break;
            case "filterPlatform":
                this.searchModel.selectedFilterPlatform = this.getItemData(this.autoDataSource.filterPlatformList, value, null);
                this.searchModel.filterPlatformCode = value;
                break;
            case "filterR2MGroup":
                this.searchModel.selectedFilterR2MGroup = this.getItemData(this.autoDataSource.filterR2MGroupList, value, null);
                this.searchModel.filterR2MGroupCode = value;
                this.autoDataSource.filterR2MList = this.autoDataSource.completeR2MList.filter(item => item.sort == this.searchModel.filterR2MGroupCode);
                this.autoDataSource.filterR2MList.unshift({ itemValue: null, itemData: "All" });
                this.onChangeAutoComplete(null, null, "filterR2M");
                break;
            case "filterR2M":
                this.searchModel.selectedFilterR2M = this.getItemData(this.autoDataSource.filterR2MList, value, null);
                this.searchModel.filterR2MCode = value;
                break;
            case "platform":
                [dataItem.platformId, dataItem.selectedPlatform] = [value, this.getItemData(this.autoDataSource.assignPlatformList, value)];
                break;
            case "r2mGroupList":
                [dataItem.r2MGroupCode, dataItem.selectedR2MGroup] = [value, this.getItemData(dataItem.assignR2MGroupList, value)];
                dataItem.r2MList = this.autoDataSource.completeR2MList.filter(item => item.sort == dataItem.r2MGroupCode);
                this.onChangeAutoComplete(null, dataItem, "r2mList");
                break;
            case "r2mList":
                [dataItem.r2MCode, dataItem.selectedR2M] = [value, this.getItemData(dataItem.r2MList, value)];
                break;
            default: break;
        }
    }

    public onChangeDate(value, dataItem, source) {
        switch (source) {
            case "filterFromDate":
                this.searchModel.selectedFilterFromDate = value;
                this.searchModel.filterFromDate = this.ConvertToStringDateFormatFullLength(value);
                break;
            case "assignFromDate":
                this.searchModel.assignFromDate = value;
                this.searchModel.assignFromDateFormatted = this.ConvertToStringDateFormatFullLength(value);
                break;
            case "assignToDate":
                this.searchModel.assignToDate = value;
                this.searchModel.assignToDateFormatted = this.ConvertToStringDateFormatFullLength(value);
                break;
            case "fromDate":
                dataItem.fromDate = value;
                dataItem.fromDateFormatted = this.ConvertToStringDateFormatFullLength(value);
                break;
            case "toDate":
                dataItem.toDate = value;
                dataItem.toDateFormatted = this.ConvertToStringDateFormatFullLength(value);
                break;
            default: break;
        }
    }

    public onClearDate(dataItem, source) {
        switch (source) {
            case "filterFromDate":
                this.searchModel.selectedFilterFromDate = this.searchModel.filterFromDate = null;
                break;
            case "assignFromDate":
                this.searchModel.assignFromDate = this.searchModel.assignFromDateFormatted = null;
                break;
            case "assignToDate":
                this.searchModel.assignToDate = this.searchModel.assignToDateFormatted = null;
                break;
            case "fromDate":
                dataItem.fromDate = dataItem.fromDateFormatted = null;
                break;
            case "toDate":
                dataItem.toDate = dataItem.toDateFormatted = null;
                break;
            default: break;
        }
    }

    public onClickRetrieve() {
        this.skip = 0;
        if (!this.validateDate(this.searchModel.filterfromDateFormatted)) {
            if (this.searchModel.filterFromDate == Formats.DatePlaceHolder)
                this.searchModel.filterFromDate = null;
            else {
                this.showMessage("Invalid Availability  Date").subscribe(result => {
                    this.setFocusAfterValidation("filterFromDate");
                });
                return;
            }
        }
        this.getGridData(this.searchModel);
    }

    public onClickApply() {
        if (!this.mySelection) {
            this.showMessage("Please Select the records to which the filter has to be applied");
            return;
        }
        if (!this.validateDate(this.searchModel.assignFromDateFormatted)) {
            if (this.searchModel.assignFromDateFormatted == Formats.DatePlaceHolder)
                this.searchModel.assignFromDateFormatted = null;
            else {
                this.showMessage("Invalid Availability From Date").subscribe(result => {
                    this.setFocusAfterValidation("assignFromDate");
                });
                return;
            }
        }
        if (!this.validateDate(this.searchModel.assignToDateFormatted)) {
            if (this.searchModel.assignToDateFormatted == Formats.DatePlaceHolder)
                this.searchModel.assignToDateFormatted = null;
            else {
                this.showMessage("Invalid Availability To Date").subscribe(result => {
                    this.setFocusAfterValidation("assignToDate");
                });
                return;
            }
        }
        if (this.searchModel.mode == "View/ Edit/ Delete") {
            if (!this.searchModel.assignFromDateFormatted) {
                this.showMessage("Please Select Availability From Date to apply").subscribe(result => {
                    this.setFocusAfterValidation("assignFromDate");
                });
                return;
            }

            this.clearError();
            this.mySelection.forEach((dataItem, index) => {
                if (this.searchModel.assignFromDate)
                    this.onChangeDate(this.searchModel.assignFromDate, dataItem, "fromDate");
                if (this.searchModel.assignToDate)
                    this.onChangeDate(this.searchModel.assignToDate, dataItem, "toDate");
            });
        }
        else {
            let messsage = "Please select";
            let error = false;
            if (!this.searchModel.selectedAssignR2MGroup) {
                messsage = messsage + " R2M Group,";
                error = true;
            }
            if (!this.searchModel.selectedAssignR2M) {
                messsage = messsage + " R2M Code,";
                error = true;
            }
            if (!this.searchModel.selectedAssignPlatform) {
                messsage = messsage + " Platform,";
                error = true;
            }
            if (!this.searchModel.assignFromDate) {
                messsage = messsage + " Availability From Date,";
                error = true;
            }
            if (error == true) {
                messsage = messsage.substring(0, messsage.length - 1);
                messsage = messsage + " to apply";
                this.showMessage(messsage);
                return;
            }
            this.clearError();
            this.mySelection.forEach((dataItem, index) => {
                if (this.searchModel.assignFromDate)
                    this.onChangeDate(this.searchModel.assignFromDate, dataItem, "fromDate");
                if (this.searchModel.assignToDate)
                    this.onChangeDate(this.searchModel.assignToDate, dataItem, "toDate");
                if (this.searchModel.selectedAssignR2MGroup)
                    this.onChangeAutoComplete(this.searchModel.assignR2MGroupCode, dataItem, "r2mGroupList");
                if (this.searchModel.selectedAssignR2M)
                    this.onChangeAutoComplete(this.searchModel.assignR2MCode, dataItem, "r2mList");
                if (this.searchModel.selectedAssignPlatform)
                    this.onChangeAutoComplete(this.searchModel.assignPlatformCode, dataItem, "platform");
            });
            if (document.querySelector(".k-grid-content") != undefined)
                document.querySelector(".k-grid-content").scrollTo(0, 0);
        }
    }

    private clearError() {
        if (this.GridResult.length > 0)
            this.GridResult.forEach((dataItem, index) => { dataItem.errorList = null; });
    }

    public onClickSave() {
        for (let j = 0; j < this.GridResult.length; j++) {
            if (!this.validateDate(this.GridResult[j].fromDateFormatted)) {
                if (this.GridResult[j].fromDateFormatted == Formats.DatePlaceHolder)
                    this.GridResult[j].fromDateFormatted = null;
                else {
                    this.showMessage("Invalid Availability From Date ").subscribe(result => {
                        this.setFocusAfterValidation("fromDate" + j);
                    });
                    return;
                }
            }
            if (!this.validateDate(this.GridResult[j].toDateFormatted)) {
                if (this.GridResult[j].toDateFormatted == Formats.DatePlaceHolder)
                    this.GridResult[j].toDateFormatted = null;
                else {
                    this.showMessage("Invalid Availability To Date ").subscribe(result => {
                        this.setFocusAfterValidation("toDate" + j);
                    });
                    return;
                }
            }
        }
        this.isLoading = true;
        this.searchModel.AvailabilityDatesEntityList = this.GridResult;
        this.service.InsertUpdateData(this.searchModel, this.controllerName).subscribe(result => {
            let bindresult = result.json();
            bindresult.message = result.json();
            bindresult.entityList = bindresult.message.outParam;
            this.skip = 0;
            this.bindGrid(bindresult);
            this.isLoading = false;
        }, errData => { this.isLoading = false });
    }

    public onClickAdd() {
        this.searchModel.mode = "Add";
        this.setFilterAssignValues();
        this.skip = 0;
        this.getGridData(this.searchModel);
    }

    public onClickUpdate() {
        this.searchModel.mode = "View/ Edit/ Delete";
        this.setFilterAssignValues();
        this.skip = 0;
        this.getGridData(this.searchModel);
    }

    public onClickExcelExport() {
        this.excelData = [];
        this.GridResult.forEach(record => {
            this.excelData.push({
                productId: record.productId,
                familyTitle: record.familyTitle,
                productTitle: record.productTitle,
                issueTitle: record.issueTitle,
                mpmNumber: record.mpmNumber,
                platformName: record.selectedPlatform,
                fromDate: record.fromDate,
                toDate: record.toDate,
                r2MGroupCode: record.r2MGroupCode,
                r2MGroupDesc: record.selectedR2MGroup,
                r2MCode: record.r2MCode,
                r2MDesc: record.selectedR2M,
            });
        });
        setTimeout(() => { this.extractoutput.save(); });
    }

    public onProductFlyoffSelect(e) {
        this.searchModel = localStorage.getItem("selectedProduct") ? JSON.parse(localStorage.getItem("selectedProduct")) : null;
        this.fillAutocompletesAndGrid();
        this.isOpenedSearch = false;
    }

    public showError(event) {
        setTimeout(() => {
            if (event.type == "mouseenter") {
                const currentPopoverTop = event.target.nextElementSibling.offsetHeight + event.target.nextElementSibling.getBoundingClientRect().top;
                const parentTop = event.target.closest(".k-grid-content").offsetHeight + event.target.closest(".k-grid-content").getBoundingClientRect().top;
                if (currentPopoverTop >= parentTop) {
                    event.target.nextElementSibling.style.top = "auto";
                    event.target.nextElementSibling.style.bottom = "7px";
                }
            }
            else {
                event.target.nextElementSibling.style.top = "0px";
                event.target.nextElementSibling.style.bottom = "auto";
            }
        });
    }

    ExcelExportModel = [{ field: 'productId', title: 'Product Id' },
    { field: 'familyTitle', title: 'Family Title' },
    { field: 'productTitle', title: 'Product Title' },
    { field: 'issueTitle', title: 'Issue Title' },
    { field: 'mpmNumber', title: 'MPM Number' },
    { field: 'platformName', title: 'Platform Name' },
    { field: 'fromDate', title: 'Availability From' },
    { field: 'toDate', title: 'Availability To' },
    { field: 'r2MGroupCode', title: 'R2M Group Code' },
    { field: 'r2MGroupDesc', title: 'R2M Group Desc' },
    { field: 'r2MCode', title: 'R2M Code' },
    { field: 'r2MDesc', title: 'R2M Desc' }]
}

class AutoDataSource {
    assignR2MGroupList: Array<ItemData> = [];
    assignR2MList: Array<ItemData> = [];
    assignPlatformList: Array<ItemData> = [];
    filterR2MGroupList: Array<ItemData> = [];
    filterR2MList: Array<ItemData> = [];
    filterPlatformList: Array<ItemData> = [];
    completeR2MList: any = [];
}