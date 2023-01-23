import { Component, ViewContainerRef, Router } from '../../angular.component';
import { DialogService } from "../../kendo.component";
import { BaseComponent } from '../../common/base.component';
import { ParisDBService, AuthenticationService } from '../../../../providers/providers.component';
import { GlobalSettings } from '../../../config/global-settings';
import { ToastsManager, ToastOptions } from 'ng2-toastr/ng2-toastr';
import { Formats } from '../../common/constants';
import { forkJoin } from "rxjs/observable/forkJoin";

@Component({
    selector: 'setup-product-detail-streaming-dates',
    templateUrl: './setupproductdetailstreamingdates.component.html',
    host: { '(window:resize)': 'onWindowResize($event)' }
})

export class SetupProductDetailStreamingDatesComponent extends BaseComponent {
    public isOpenedSearch: boolean = false;
    public selectedMenuValue: any;

    constructor(public _router: Router, public aservice: AuthenticationService, public _message: DialogService, public toastr: ToastsManager, public vcr: ViewContainerRef, public toastrOptions: ToastOptions, private globalSettings: GlobalSettings, public service: ParisDBService) {
        super(_router, aservice, _message, toastr, vcr, toastrOptions, service);
        this.isLoading = true;
        this.selectedMenuValue = { itemData: "Streaming Date", itemValue: "/residuals/setup/product-detail-streaming-dates" };
        this.entity = new Entity();
    }

    ngOnInit() {
        this.overrideActualAccessControl(true, true, true);
        this.setWindowAccessId(this.globalSettings);
        this.SetSpliterHeight(window.innerHeight);
        this.windowCurrentHeight = window.innerHeight;
        this.searchModel = localStorage.getItem("selectedProduct") ? JSON.parse(localStorage.getItem("selectedProduct")) : null;
        if (this.searchModel)
            this.getGridAndDetail();
        else {
            this.isOpenedSearch = true;
            this.isLoading = false;
        }
    }

    ngDoCheck() {
        this.SetSpliterHeight(window.innerHeight)
        this.config.height = this.setGridViewHeight(50);
    }

    private getGridAndDetail() {
        forkJoin([this.service.SearchDataForDetail({ productId: this.searchModel.productId, seriesIndicator: 1 }, "ProcessInitiate"),
        this.service.GetData({ productId: this.searchModel.productId }, "SharedServices", "GetProductLowestLevelDetail"),
        this.service.SearchData({ productId: this.searchModel.productId }, this.controllerName)
        ]).subscribe(results => {
            this.entity.seriesTitle = results[0].json().entity.seriesTitle;
            this.entity.seasonTitle = results[0].json().entity.seasonTitle;
            this.entity.episodeTitle = results[0].json().entity.episodeTitle;
            this.entity.lowestLevelIndicator = results[1].json().entity.lowestLevelIndicator;
            this.bindGrid(results[2]);
            this.isLoading = false;
        }, error => { this.isLoading = false; });
    }

    public processGridResultBeforeLoadData() {
        this.GridResult.forEach((d) => {
            if (d.initialBroadcastDate != null)
                d.initialBroadcastDate = new Date(this.datePipe.transform(d.initialBroadcastDate, Formats.DateFormat));
            if (d.earliestStreamingDateForIssue != null)
                d.earliestStreamingDateForIssue = new Date(this.datePipe.transform(d.earliestStreamingDateForIssue, Formats.DateFormat));
            if (d.streamingWindowDateFrom != null)
                d.streamingWindowDateFrom = new Date(this.datePipe.transform(d.streamingWindowDateFrom, Formats.DateFormat));
            if (d.streamingWindowDateTo != null)
                d.streamingWindowDateTo = new Date(this.datePipe.transform(d.streamingWindowDateTo, Formats.DateFormat));
            if (d.dueDate != null)
                d.dueDate = new Date(this.datePipe.transform(d.dueDate, Formats.DateFormat));
            if (d.earliestPossibleFreeStreamingWindowStart != null)
                d.earliestPossibleFreeStreamingWindowStart = new Date(this.datePipe.transform(d.earliestPossibleFreeStreamingWindowStart, Formats.DateFormat));
            if (d.latestPossibleFreeStreamingWindowEnd != null)
                d.latestPossibleFreeStreamingWindowEnd = new Date(this.datePipe.transform(d.latestPossibleFreeStreamingWindowEnd, Formats.DateFormat));
            if (d.freeStreamingWindowFrom != null)
                d.freeStreamingWindowFrom = new Date(this.datePipe.transform(d.freeStreamingWindowFrom, Formats.DateFormat));
            if (d.freeStreamingWindowTo != null)
                d.freeStreamingWindowTo = new Date(this.datePipe.transform(d.freeStreamingWindowTo, Formats.DateFormat));
            if (d.firstAvailablePaidStreamingWindowDate != null)
                d.firstAvailablePaidStreamingWindowDate = new Date(this.datePipe.transform(d.firstAvailablePaidStreamingWindowDate, Formats.DateFormat));
            if (d.lastAvailablePaidStreamingWindowDate != null)
                d.lastAvailablePaidStreamingWindowDate = new Date(this.datePipe.transform(d.lastAvailablePaidStreamingWindowDate, Formats.DateFormat));
            if (d.firstNonFreeStreamingDate != null)
                d.firstNonFreeStreamingDate = new Date(this.datePipe.transform(d.firstNonFreeStreamingDate, Formats.DateFormat));
        });
    }

    public onProductFlyoffSelect(e) {
        this.searchModel = localStorage.getItem("selectedProduct") ? JSON.parse(localStorage.getItem("selectedProduct")) : null;
        this.getGridAndDetail();
        this.isOpenedSearch = false;
    }

    GridModel = [{ field: 'seriesTitle', title: 'Family Title', width: 120, filterable: true },
    { field: 'seasonTitle', title: 'Product Title', width: 200, filterable: true },
    { field: 'episodeTitle', title: 'Issue Title', width: 200, filterable: true },
    { field: 'mpmNumber', title: 'MPM Number', width: 100, filterable: true, format: "{0:d}", filter: 'numeric' },
    { field: 'initialBroadcastDate', title: 'Initial Broadcast Date', width: 120, filterable: true, filter: "date", format: "{0:MM/dd/yyyy}" },
    { field: 'earliestStreamingDateForIssue', title: 'Earliest Streaming Date For Issue', width: 180, filterable: true, filter: "date", format: "{0:MM/dd/yyyy}" },
    { field: 'guildName', title: 'Guild', width: 50, filterable: true },
    { field: 'r2mGroupCode', title: 'R2M Group', width: 70, filterable: true },
    { field: 'r2mCode', title: 'R2M Code', width: 70, filterable: true },
    { field: 'freeWindowDays', title: 'Free Window Days', width: 110, filterable: true, format: "{0:d}", filter: 'numeric' },
    { field: 'dueDate', title: 'Due Date', width: 80, filterable: true, filter: "date", format: "{0:MM/dd/yyyy}" },
    { field: 'windowNumber', title: 'Window Number', width: 100, filterable: true, format: "{0:d}", filter: 'numeric' },
    { field: 'streamingWindowDateFrom', title: 'Streaming Window Date From', width: 160, filterable: true, filter: "date", format: "{0:MM/dd/yyyy}" },
    { field: 'streamingWindowDateTo', title: 'Streaming Window Date To', width: 150, filterable: true, filter: "date", format: "{0:MM/dd/yyyy}" },
    { field: 'numberOfMonths', title: 'Number of Months', width: 110, filterable: true, format: "{0:d}", filter: 'numeric' },
    { field: 'numberOfWeeks', title: 'Number of Weeks', width: 100, filterable: true, format: "{0:d}", filter: 'numeric' },
    { field: 'numberOfWeeksActual', title: 'Number of Weeks Actual', width: 150, filterable: true, format: "{0:d}", filter: 'numeric' },
    { field: 'windowProrationPercent', title: 'Window Proration Percent', width: 140, filterable: true, format: "{0:n6}", filter: 'numeric' },
    { field: 'earliestPossibleFreeStreamingWindowStart', title: 'Earliest Possible Free Streaming Window Start', width: 240, filterable: true, filter: "date", format: "{0:MM/dd/yyyy}" },
    { field: 'latestPossibleFreeStreamingWindowEnd', title: 'Latest Possible Free Streaming Window End', width: 240, filterable: true, filter: "date", format: "{0:MM/dd/yyyy}" },
    { field: 'freeStreamingWindowFrom', title: 'Free Streaming Window From', width: 180, filterable: true, filter: "date", format: "{0:MM/dd/yyyy}" },
    { field: 'freeStreamingWindowTo', title: 'Free Streaming Window To', width: 180, filterable: true, filter: "date", format: "{0:MM/dd/yyyy}" },
    { field: 'firstAvailablePaidStreamingWindowDate', title: 'First Available Paid Streaming Window Date', width: 240, filterable: true, filter: "date", format: "{0:MM/dd/yyyy}" },
    { field: 'lastAvailablePaidStreamingWindowDate', title: 'Last Available Paid Streaming Window Date', width: 240, filterable: true, filter: "date", format: "{0:MM/dd/yyyy}" },
    { field: 'firstNonFreeStreamingDate', title: 'First Non Free Streaming Date', width: 180, filterable: true, filter: "date", format: "{0:MM/dd/yyyy}" }
    ];
}

class Entity { }