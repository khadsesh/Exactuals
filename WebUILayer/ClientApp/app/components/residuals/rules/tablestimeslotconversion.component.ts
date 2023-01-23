import { Component, ViewContainerRef, Router, ViewChild } from '../../angular.component';
import { BaseComponent, ItemDataInteger, } from '../../common/base.component';
import { ParisDBService, AuthenticationService, AutocompleteService } from '../../../../providers/providers.component';
import { GlobalSettings } from '../../../config/global-settings';
import { ToastsManager, ToastOptions } from 'ng2-toastr/ng2-toastr';
import { DialogService } from "../../kendo.component";
import { forkJoin } from 'rxjs/observable/forkJoin';
import { ApiActionName } from '../../common/constants';

@Component({
    selector: 'tablestimeslotconversion',
    templateUrl: './tablestimeslotconversion.component.html',
    host: { '(window:resize)': 'onWindowResize($event)' }
})
export class TablesTimeSlotConversion extends BaseComponent {
    public selectedMenuValue: any;
    public timeSlotList: Array<ItemDataInteger>;
    @ViewChild("timeSlotOverride") timeSlotOverride: any;

    constructor(public _router: Router, public aservice: AuthenticationService, public _message: DialogService, public toastr: ToastsManager, public vcr: ViewContainerRef, public toastrOptions: ToastOptions, private globalSettings: GlobalSettings, public service: ParisDBService, private autoservice: AutocompleteService) {
        super(_router, aservice, _message, toastr, vcr, toastrOptions, service);
        this.isLoading = true;
        this.selectedMenuValue = { itemData: "Time Slot Conversion", itemValue: "/residuals/rules/tables-time-slot-conversion" };
        this.entity = new Entity();
    }

    ngOnInit() {
        this.setWindowAccessId(this.globalSettings);
        this.SetSpliterHeight(window.innerHeight);
        this.getData();
    }

    ngDoCheck() {
        this.SetSpliterHeight(window.innerHeight - this.naturalSrce);
        this.config.height = this.setGridViewHeight(50);
    }

    private getData() {
        forkJoin([this.service.SearchData({}, this.controllerName),
        this.autoservice.GetListItemData({ ItemData: "PRODUCT_LENGTH", ItemValue: 1 }, ApiActionName.GetMarketSystemCodeDescriptionList)]).subscribe(results => {
            this.bindGrid(results[0]);
            this.timeSlotList = results[1].json();
            this.isLoading = false;
        }, errData => { this.isLoading = false });
    }

    private gridSearch() {
        this.getGridData({});
    }

    public onChangeTimeSlot(value) {
        this.entity.productLengthCode = value ? value : null;
        this.entity.productLengthDescription = this.getItemData(this.timeSlotList, value, null);
    }

    public postonSelectGridRow(e) {
        this.postSelectGridRow(e);
    }

    public postonDoubleClickGridRow(e) {
        this.postSelectGridRow(e);
    }

    private postSelectGridRow(e) {
        this.getGridSelectedRecord({ productLengthCode: this.entity.productLengthCode });
    }

    public postSelectedRecord() {
        this.entity.productLengthDescription = this.getItemData(this.timeSlotList, this.entity.productLengthCode, null);
    }

    public onClickAdd() {
        this.entity = new Entity();
        this.onClickAddRecord();
    }

    public postclickAddRecord() {
        setTimeout(() => { this.timeSlotOverride.numericInput.nativeElement.setAttribute('maxlength', 6); }, 100);
    }

    public postclickUpdateRecord() {
        setTimeout(() => { this.timeSlotOverride.numericInput.nativeElement.setAttribute('maxlength', 6); }, 100);
    }

    public onClickSave() {
        this.onClickSaveRecord(this.entity);
    }

    public postInsertUpdateGrid() {
        this.gridSearch();
    }

    public postonDeleteGridRow() {
        this.gridSearch();
    }

    public closeChild() {
        this.close();
        if (this.selectedRow)
            this.onSelectGridRow(this.selectedRow);
    }

    GridModel = [
        { field: 'systemCodeDescription', title: 'Time Slot', width: 200, filterable: true },
        { field: 'runTime', title: 'Time Slot Override', width: 100, filterable: true, filter: 'numeric' }]
}

class Entity { }