import { Component, ViewContainerRef, Router, NgZone, Renderer2 } from '../../../angular.component';
import { BaseComponent, ItemData } from '../../../common/base.component';
import { ParisDBService, AuthenticationService, AutocompleteService } from '../../../../../providers/providers.component';
import { DialogService } from '../../../kendo.component';
import { GlobalSettings } from '../../../../config/global-settings';
import { ToastsManager, ToastOptions } from 'ng2-toastr/ng2-toastr';
import { ApiActionName, ToasterType, UserMessages } from '../../../common/constants';
import { forkJoin } from 'rxjs/observable/forkJoin';

@Component({
    selector: 'paymentjobs',
    templateUrl: './paymentjobs.component.html',
    host: { '(window:resize)': 'onWindowResize($event)' }
})

export class PaymentJobsComponent extends BaseComponent {
    private toggle: boolean = false;
    statusAutoList: Array<ItemData>;
    constructor(public _router: Router, public autoService: AutocompleteService, private zone: NgZone, public aservice: AuthenticationService, private renderer: Renderer2, public _message: DialogService, public toastr: ToastsManager, public vcr: ViewContainerRef, public toastrOptions: ToastOptions, private globalSettings: GlobalSettings, public service: ParisDBService) {
        super(_router, aservice, _message, toastr, vcr, toastrOptions, service);
        this.renderer.addClass(document.body, "app-full-view");
        this.isLoading = true;
        this.entity = new Entity();
    }

    ngOnInit() {
        this.globalSettings.routeWinIdMapping = [];
        this.globalSettings.routeWinIdMapping.push({ routeLink: this.currenturl, winid: 0, winidencrypted: null, buttonpanelaccess: null, pageName: "Payment Jobs" });
        this.overrideActualAccessControl(true, true, true);
        this.setWindowAccessId(this.globalSettings);
        this.SetSpliterHeight(window.innerHeight);
        this.fillAutoComplete();
    }

    private fillAutoComplete() {
        forkJoin([
            this.autoService.GetListItemData({}, ApiActionName.GetPaymentJobsStatusList),
            this.service.SearchData({}, this.controllerName)]).subscribe(results => {
                this.statusAutoList = results[0].json();
                this.bindGrid(results[1].json());
                this.isLoading = false;
            }, errData => { this.isLoading = false });
    }

    private onClickSearch() {
        this.getGridData(this.entity);
    }

    private onClickReset() {
        this.entity = new Entity();
        this.getGridData(this.entity);
    }

    private onChangeAutocomplete(value) {
        this.entity.status = value;
        this.entity.statusData = this.getItemData(this.statusAutoList, value, null);
    }

    private onChangeDate(mode, value) {
        switch (mode) {
            case 'submittedFromDate':
                this.entity.submittedDateSelected = value;
                this.entity.submittedDate = value ? this.ConvertToStringDateFormatFullLength(value) : null;
                
                break;
            case 'completedFromDate':
                this.entity.completedDateSelected = value;
                this.entity.completedDate = value ? this.ConvertToStringDateFormatFullLength(value) : null;                
                break;
            default: break;
        }
    }

    private onClearDate(mode, event) {
        switch (mode) {
            case 'submittedFromDate':
                this.entity.submittedDate  = this.entity.submittedDateSelected = null;
                break;
            case 'completedFromDate':
                this.entity.completedDate = this.entity.completedDateSelected = null;
                break;
            default: break;
        }
    }

    ngDoCheck() {
        this.config.height = this.setGridViewHeight(50);
    }

    GridModel = [{ field: 'submittedDate', title: 'Submitted', width: 150, filterable: true },
    { field: 'completedDate', title: 'Completed', width: 150, filterable: true },
    { field: 'status', title: 'Status', width: 250, filterable: true }];
}

class Entity {}
