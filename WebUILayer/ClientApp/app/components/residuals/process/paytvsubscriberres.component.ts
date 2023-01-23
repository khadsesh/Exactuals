import { Component, ViewContainerRef, Router, NgZone, DatePipe } from '../../angular.component';
import { BaseComponent, } from '../../common/base.component';
import { ParisDBService, AuthenticationService } from '../../../../providers/providers.component';
import { GlobalSettings } from '../../../config/global-settings';
import { ToastsManager, ToastOptions } from 'ng2-toastr/ng2-toastr';
import { DialogService } from "../../kendo.component";
import { Formats, UserMessages } from '../../common/constants';
import { forkJoin } from 'rxjs/observable/forkJoin';

@Component({
    selector: 'paytvsubscriberres',
    templateUrl: './paytvsubscriberres.component.html',
    host: { '(window:resize)': 'onWindowResize($event)' }
})
export class PayTVSubscriberResComponent extends BaseComponent {
    public GridModel: any = [];
    public menuList: Array<{ itemValue: string, itemData: string }> =
    [{ itemValue: '/residuals/process/pay-tv', itemData: 'Pay TV Maintenance' },
    { itemValue: '/residuals/process/pay-tv-subscriber', itemData: 'Subscriber Maintenance' }];

    constructor(public _router: Router, public aservice: AuthenticationService, public _message: DialogService, public toastr: ToastsManager, public vcr: ViewContainerRef, public toastrOptions: ToastOptions, private globalSettings: GlobalSettings, public service: ParisDBService, private zone: NgZone) {
        super(_router, aservice, _message, toastr, vcr, toastrOptions, service);
        this.isLoading = true;
        this.entity = new Entity();
        this.searchModel = { selectedMenu: 'Subscriber Maintenance', showDetail: false };
    }

    ngOnInit() {     
        this.setWindowAccessId(this.globalSettings);
        this.SetSpliterHeight(window.innerHeight);
        this.getGridData();
    }

    public getGridData() {
        this.isLoading = true;
        forkJoin([this.service.SearchData({ Mode: "C" }, this.controllerName), this.service.SearchData({ Mode: "R" }, this.controllerName)]).subscribe(results => {
            let gridResult = results[1].json().entityList[0].formatDynamicData ? results[1].json().entityList[0].formatDynamicData : {};
            gridResult.message = results[1].json().message;
            gridResult.entityList = results[1].json().entityList[0].formatDynamicData;
            this.bindGrid(gridResult.entityList ? gridResult.splice(gridResult.entityList.length - 1) : gridResult);
            if (results[0].json().message.status && results[1].json().message.status) {
                let gridFields: any;
                let gridColumns: any;
                Object.keys(results[0].json().entityList[0].formatDynamicData).forEach(item => { gridColumns.push(item) });
                Object.keys(gridResult.entityList[gridResult.entityList.length]).forEach(item => { gridFields.push(item) });
                this.GridModel = [];
                this.GridModel.push({ field: gridFields[0], title: "Period End", width: 70, filterable: true });
                if (gridColumns.length > 0)
                    gridColumns.forEach((item, index) => { this.GridModel.push({ field: gridFields[index + 1], title: gridColumns[index], width: 80, filterable: true }) });
            }
            else
                this.GridModel.push({ title: "Period End", width: 70, filterable: true });
            this.isLoading = false;
        }, errData => { this.isLoading = false });
    }

    public preLoadGridData() {
        this.GridResult = this.GridResult.map((item, index) => { item.myIndex = index + 1; return item; });
    }

    public postonSelectGridRow(e) {
        this.searchModel.dayId = e.dataItem.dayId;
        this.getGridSelectedRecord({ dayId: e.dataItem.dayId });
    }

    public postonDoubleClickGridRow(e) {
        this.postonSelectGridRow(e);
    }

    public postSelectedRecord() {
        this.entity.dayId = this.searchModel.dayId;
        if (this.entity.dayId) {
            this.searchModel.periodEndDate = this.convertDayIdTommddyyyy(this.entity.dayId.toString());
            this.searchModel.selectedPeriodEndDate = this.ConvertToDateFormat(this.searchModel.periodEndDate);
        }
        if (this.entity.processPayTVSubscriberDetail) {
            this.searchModel.showDetail = true;
            this.entity.detailLength = this.entity.processPayTVSubscriberDetail ? this.entity.processPayTVSubscriberDetail.length : 0;
            this.entity.processPayTVSubscriberDetail.forEach((item) => { item.subscriberCount = parseFloat(item.subscriberCount.toFixed(2)); });
        }
    }

    public onClickSave() {
        for (let index = 0; index < this.entity.detailLength; index++) {
            if (this.entity.processHVAllocationDetail[index].subscriberCount && !this.numberRangeValidation(this.entity.processHVAllocationDetail[index].subscriberCount, 0, 999999999, "Subscriber Count"))
                return false;
        }
        this.entity.subscriberDetail = "";
        this.entity.processHVAllocationDetail.forEach((item) => { this.entity.subscriberDetail += (item.subscriberCountId + "~" + item.serviceTypeCode + "~" + (item.subscriberCount ? item.subscriberCount.toFixed(6) : "0") + "|") });
        if (this.entity.subscriberDetail) {
            this.entity.dayId = this.searchModel.dayId;
            this.onClickSaveRecord(this.entity);
        }
    }

    public postInsertUpdateGrid() {
        this.getGridData();
    }

    public onClickExtract() {
        this.onClickSaveRecord({ Mode: "Extract" });
    }

    public onChangePeriodEnding(value) {
        this.searchModel.selectedPeriodEndDate = value;
        this.searchModel.periodEndDate = value ? this.ConvertToStringDateFormatFullLength(value) : null;
        this.searchModel.dayId = value ? this.convertDateToYYYYMMDDFormat(value) : null;
    }

    public onClearPeriodEnding(value) {
        this.searchModel.dayId = this.searchModel.selectedPeriodEndDate = this.searchModel.periodEndDate = null;
    }

    public onClickSearch() {
        if (this.searchModel.selectedPeriodEndDate) {
            if (!this.validateLastDayOfMonth(this.searchModel.selectedPeriodEndDate, "periodEnding"))
                return;
        }
        this.getGridSelectedRecord({ dayId: this.entity.dayId });
    }

    public onClickReset() {
        this.onClearPeriodEnding(null);
        this.searchModel.showDetail = false;
    }

    public onClickAdd() {
        this.entity = new Entity();
        this.onClickAddRecord();
    }

    public closeChild() {
        this.close();
        if (this.selectedRow)
            this.onSelectGridRow(this.selectedRow);
    }

    public onChangeMenu(value) {
        if (value == '/residuals/process/pay-tv') {
            this.globalSettings.currentScreen.routelink = value;
            this.navigateToParentChildPage(this.globalSettings, this.zone);
        }
    }
}

class Entity { }