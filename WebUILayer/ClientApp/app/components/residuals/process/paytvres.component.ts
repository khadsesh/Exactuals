import { Component, ViewContainerRef, Router, NgZone, DatePipe } from '../../angular.component';
import { BaseComponent, } from '../../common/base.component';
import { ParisDBService, AuthenticationService } from '../../../../providers/providers.component';
import { GlobalSettings } from '../../../config/global-settings';
import { ToastsManager, ToastOptions } from 'ng2-toastr/ng2-toastr';
import { DialogService } from "../../kendo.component";
import { Formats } from '../../common/constants';

@Component({
    selector: 'paytvres',
    templateUrl: './paytvres.component.html',
    host: { '(window:resize)': 'onWindowResize($event)' }
})
export class PayTVResComponent extends BaseComponent {
    public menuList: Array<{ itemValue: string, itemData: string }> =
    [{ itemValue: '/residuals/process/pay-tv', itemData: 'Pay TV Maintenance' },
    { itemValue: '/residuals/process/pay-tv-subscriber', itemData: 'Subscriber Maintenance' }];

    constructor(public _router: Router, public aservice: AuthenticationService, public _message: DialogService, public toastr: ToastsManager, public vcr: ViewContainerRef, public toastrOptions: ToastOptions, private globalSettings: GlobalSettings, public service: ParisDBService, private zone: NgZone) {
        super(_router, aservice, _message, toastr, vcr, toastrOptions, service);
        this.isLoading = true;
        this.entity = new Entity();
        this.searchModel = { displayOption: 'show_pending', selectedMenu: 'Pay TV Maintenance' };
    }

    ngOnInit() {
        this.setWindowAccessId(this.globalSettings);
        this.SetSpliterHeight(window.innerHeight);
        this.getGridData({ displayOption: this.searchModel.displayOption });
    }

    public onClickDisplayOption(displayOption) {
        this.refreshPage(displayOption);
    }

    public postonSelectGridRow(e) {
        this.getGridSelectedRecord({ exhibitionPayTVId: e.dataItem.exhibitionPayTVId });
    }

    public postonDoubleClickGridRow(e) {
        this.getGridSelectedRecord({ exhibitionPayTVId: e.dataItem.exhibitionPayTVId });
    }

    public onClickSave() {
        this.entity.exhibitionPtvId = this.selectedRow.dataItem.exhibitionPtvId;
        this.onClickSaveRecord(this.entity);
    }

    public postInsertUpdateGrid() {
        this.refreshPage(this.searchModel.displayOption);
    }

    private refreshPage(displayOption) {
        this.mode = null;
        this.onReturn();
        this.getGridData({ displayOption: displayOption });
    }

    public closeChild() {
        this.close();
        if (this.selectedRow)
            this.onSelectGridRow(this.selectedRow);
    }

    public postLoadGridData() {
        this.GridResult.forEach((d) => {
            if (d.telecastDate != null)
                d.telecastDate = new Date(this.datePipe.transform(d.telecastDate, Formats.DateFormat));
            if (d.exhibitionDate != null)
                d.exhibitionDate = new Date(this.datePipe.transform(d.exhibitionDate, Formats.DateFormat));
            if (d.wgaDueDate != null)
                d.wgaDueDate = new Date(this.datePipe.transform(d.wgaDueDate, Formats.DateFormat));
            if (d.dgaDueDate != null)
                d.dgaDueDate = new Date(this.datePipe.transform(d.dgaDueDate, Formats.DateFormat));
        });
    }

    public onChangeMenu(value) {
        if (value == '/residuals/process/pay-tv-subscriber') {
            this.globalSettings.currentScreen.routelink = value;
            this.navigateToParentChildPage(this.globalSettings, this.zone);
        }
    }

    GridModel = [{ field: "productTitle", title: "Product", width: 400, filterable: true },
    { field: "telecastDate", title: "Initial Exhibition Date", width: 150, filterable: true, filter: "date", format: "{0:MM/dd/yyyy}" },
    { field: "exhibitionDate", title: "Exhibition Year", width: 107, filterable: true, filter: "date", format: "{0:MM/dd/yyyy}" },
    { field: "wgaDueDate", title: "WGA Due Date", width: 100, filterable: true, filter: "date", format: "{0:MM/dd/yyyy}" },
    { field: "wgaComplete", title: "WGA Completed", width: 120, filterable: true },
    { field: "dgaDueDate", title: "DGA Due Date", width: 100, filterable: true, filter: "date", format: "{0:MM/dd/yyyy}" },
    { field: "dgaComplete", title: "DGA Completed", width: 110, filterable: true }];
}

class Entity { }