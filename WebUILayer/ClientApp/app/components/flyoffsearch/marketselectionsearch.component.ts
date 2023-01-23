import { Component, Input, Output, AfterViewInit, EventEmitter, ViewEncapsulation, NgZone, ViewContainerRef, Router, Renderer2 } from '../angular.component';
import { ToastsManager, ToastOptions } from 'ng2-toastr/ng2-toastr';
import { BaseComponent } from '../common/base.component';
import { UserMessages, ToasterType } from '../common/constants';
import { ParisDBService, AuthenticationService, FlyOffSearchService } from '../../../providers/providers.component';
import { DialogService } from "../kendo.component";

@Component({
    selector: 'marketselectionsearch',
    template: require('./marketselectionsearch.component.html'),
    host: {
        '(window:resize)': 'onWindowResize($event)'
    }
})

export class MarketSelectionSearchComponent extends BaseComponent {
    public gridConfig = this.config;
    @Output('ondblClickRow') ondblClickRow = new EventEmitter<any>();
    @Output('onSingleClickRow') onSingleClickRow = new EventEmitter<any>();

    constructor(public fservice: FlyOffSearchService, public aservice: AuthenticationService, public _router: Router, private zone: NgZone, _message: DialogService, public toastr: ToastsManager, vcr: ViewContainerRef, public toastrOptions: ToastOptions, service: ParisDBService, private render: Renderer2) {
        super(_router, aservice, _message, toastr, vcr, toastrOptions, service);
        this.entity = new Entity();
    }

    onWindowResize(event) {
        this.resizeFlyOffSearch(20, this.render);
    }

    ngAfterViewInit() {
        this.resizeFlyOffSearch(20, this.render);
    }

    onSelectrow(e) {
        this.onSingleClickRow.emit(e);
    }

    ondblClickrow(e) {
        this.ondblClickRow.emit(e);
    }

    public onClickReset() {
        this.entity.callLetter = this.entity.city = "";
    }

    public onClickSearch() {
        this.isLoading = true;
        this.fservice.SearchData({ callLetter: this.entity.callLetter, City: this.entity.city }, "MarketSelectionSearch").subscribe(result => {
            if (result.json().message.status) {
                this.GridResult = result.json().entityList;
                this.loadData();
            }
            else
                this.showMessage(result.json().message.lastUserMessage);
            this.isLoading = false;
        }, errData => { this.isLoading = false; });
    }

    MarketSelectionGridModel = [{ field: 'callLetter', title: 'Call Sign', width: 100, filterable: false },
    { field: 'callLetterDigitalId', title: 'Call Sign(Dig)', width: 100, filterable: false },
    { field: 'city', title: 'City', width: 100, filterable: false },
    { field: 'state', title: 'State', width: 100, filterable: false },
    { field: 'parisClassification', title: 'Paris Classification', width: 100, filterable: false },
    { field: 'territoryCode', title: 'Terr', width: 100, filterable: false },
    { field: 'effectiveDate', title: 'Effective Date', width: 100, filterable: false },
    { field: 'expirationDate', title: 'Expiration Date', width: 100, filterable: false },
    { field: 'activeIndicator', title: 'Active Ind', width: 100, filterable: false },
    { field: 'parisAffiliation', title: 'Paris Affiliation', width: 100, filterable: false },
    { field: 'parisMarket', title: 'Paris Market', width: 100, filterable: false },
    { field: 'customerNumber', title: 'Customer No', width: 100, filterable: false }
    ];
}
export class Entity { }