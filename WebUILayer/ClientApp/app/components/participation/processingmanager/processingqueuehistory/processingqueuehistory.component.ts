import { Component, ViewContainerRef, Router, NgZone, Renderer2 } from '../../../angular.component';
import { BaseComponent, ItemData } from '../../../common/base.component';
import { ParisDBService, AuthenticationService, AutocompleteService } from '../../../../../providers/providers.component';
import { DialogService } from '../../../kendo.component';
import { GlobalSettings } from '../../../../config/global-settings';
import { ToastsManager, ToastOptions } from 'ng2-toastr/ng2-toastr';
import { ApiActionName, Formats } from '../../../common/constants';
import { forkJoin } from 'rxjs/observable/forkJoin';

@Component({
    selector: 'processingqueuehistory',
    templateUrl: './processingqueuehistory.component.html',
    host: { '(window:resize)': 'onWindowResize($event)' }
})

export class ProcessingQueueHistoryComponent extends BaseComponent {
    private period: Array<ItemData>;
    private status: Array<ItemData>;

    constructor(public _router: Router, public AutoService: AutocompleteService, private zone: NgZone, public aservice: AuthenticationService, private renderer: Renderer2, public _message: DialogService, public toastr: ToastsManager, public vcr: ViewContainerRef, public toastrOptions: ToastOptions, private globalSettings: GlobalSettings, public service: ParisDBService) {
        super(_router, aservice, _message, toastr, vcr, toastrOptions, service);
        this.renderer.addClass(document.body, "app-full-view");
        this.isLoading = true;
        this.entity = new Entity();
    }

    ngOnInit() {
        this.setWindowAccessId(this.globalSettings);
        this.SetSpliterHeight(window.innerHeight);
        this.fillAutoComplete();
    }

    ngDoCheck() {
        this.config.height = this.setGridViewHeight(50);
    }

    private fillAutoComplete() {
        forkJoin([
            this.AutoService.GetListItemData({}, ApiActionName.GetProMgrQueuePeriod),
            this.AutoService.GetListItemData({}, ApiActionName.GetProMgrQueueHistStatus),
        ]
        ).subscribe(results => {
            this.period = results[0].json();
            this.entity.period = this.period[0].itemValue;
            this.status = results[1].json();
            this.status.push({ itemData: 'All', itemValue: null });
            this.getGridData({});
        }, errData => { this.isLoading = false });
    }

    private onPeriodTypeChange(value) {
        this.entity.period = value ? value : null;
    }

    private onStatusTypeChange(value) {
        this.entity.status = value ? value : null;
    }

    private onClickSearch() {
        this.getGridData({ contractGroup: this.entity.contractGroup, period: this.entity.period, status: this.entity.status, });
    }

    private onClickReset() {
        this.entity = new Entity();
        this.getGridData({});
    }

    public processGridResultBeforeLoadData() {
        if (this.GridResult)
            this.GridResult.forEach((d) => {
                if (d.completedDate != null)
                    d.completedDate = new Date(this.datePipe.transform(d.completedDate, Formats.DateTimeFormat));
                if (d.actualSubmitDate != null)
                    d.actualSubmitDate = new Date(this.datePipe.transform(d.actualSubmitDate, Formats.DateTimeFormat));
                if (d.dayID != null)
                    d.dayID = new Date(this.datePipe.transform(d.dayID, Formats.DateFormat));
            });
    }

    GridModel = [
        { field: 'groupName', title: 'Group Name', width: 150, filterable: true },
        { field: 'dayID', title: 'Period', width: 100, filterable: true, format: "{0:MM/dd/yyyy}", filter: 'date' },
        { field: 'changeDate', title: 'Change Date', width: 100, filterable: true, format: "{0:MM/dd/yyyy}", filter: 'date' },
        { field: 'comments', title: 'Comments', width: 200, filterable: true },
        { field: 'jobStatus', title: 'Status', width: 110, filterable: true },
        { field: 'actualSubmitDate', title: 'Actual Submit Date', width: 130, filterable: true, format: "{0:MM/dd/yyyy HH:mm:ss}", filter: 'date' },
        { field: 'completedDate', title: 'Completed Date', width: 130, filterable: true, format: "{0:MM/dd/yyyy HH:mm:ss}", filter: 'date' }];
}

class Entity {
    contractGroup: string;
    period: string;
    status: string;
}