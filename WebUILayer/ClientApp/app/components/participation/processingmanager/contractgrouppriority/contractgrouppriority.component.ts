import { Component, ViewContainerRef, Router, NgZone, Renderer2 } from '../../../angular.component';
import { BaseComponent, ItemData } from '../../../common/base.component';
import { ParisDBService, AuthenticationService, AutocompleteService } from '../../../../../providers/providers.component';
import { DialogService } from '../../../kendo.component';
import { GlobalSettings } from '../../../../config/global-settings';
import { ToastsManager, ToastOptions } from 'ng2-toastr/ng2-toastr';
import { ApiActionName, ToasterType, UserMessages } from '../../../common/constants';
import { forkJoin } from 'rxjs/observable/forkJoin';

@Component({
    selector: 'contractgrouppriority',
    templateUrl: './contractgrouppriority.component.html',
    host: { '(window:resize)': 'onWindowResize($event)' }
})

export class ContractGroupPriorityComponent extends BaseComponent {
    private toggle: boolean = false;
    priorityAutoList: Array<ItemData>;
    priorityAutoUpdateList: Array<ItemData>;
    constructor(public _router: Router, public autoService: AutocompleteService, private zone: NgZone, public aservice: AuthenticationService, private renderer: Renderer2, public _message: DialogService, public toastr: ToastsManager, public vcr: ViewContainerRef, public toastrOptions: ToastOptions, private globalSettings: GlobalSettings, public service: ParisDBService) {
        super(_router, aservice, _message, toastr, vcr, toastrOptions, service);
        this.renderer.addClass(document.body, "app-full-view");
        this.isLoading = true;
        this.entity = new Entity();
    }

    ngOnInit() {
        this.globalSettings.routeWinIdMapping = [];
        this.globalSettings.routeWinIdMapping.push({ routeLink: this.currenturl, winid: 0, winidencrypted: null, buttonpanelaccess: null, pageName: "Contract Group Priority" });
        this.overrideActualAccessControl(true, false, true);
        this.setWindowAccessId(this.globalSettings);
        this.SetSpliterHeight(window.innerHeight);
        this.fillAutoComplete();
    }

    private fillAutoComplete() {
        forkJoin([
            this.autoService.GetListItemData({}, ApiActionName.GetPriorityStatustList),
            this.service.SearchData({}, this.controllerName)]).subscribe(results => {
                this.priorityAutoList = results[0].json();
                this.priorityAutoUpdateList = results[0].json();
                this.bindGrid(results[1].json());
                this.isLoading = false;
            }, errData => { this.isLoading = false });
    }

    public postonSelectGridRow(e) {
        this.buttonPanelAccess.AllowEdit = true;
    }

    private onClickSearch() {
        this.entity.isfiltered = true;
        this.getGridData(this.entity);
    }

    private onClickReset() {
        this.entity = new Entity();
        this.onClickResetSearch(this.globalSettings, this.renderer);
        this.getGridData(this.entity);
    }

    private onPriorityStatusChange(value) {
        this.entity.priorityCodeSearch = value ? value : null;
    }

    private onClickUpdate() {
        this.onClickUpdateRecord();
    }

    private onPriorityUpdateStatusChange(value) {
        this.entity.priorityCode = value ? value : null;
    }

    ngDoCheck() {
        this.config.height = this.setGridViewHeight(50);
    }

    private onClickSave() {
        this.onClickSaveRecord(this.entity);
    }

    private closeChild() {
        this.close();
        if (this.selectedRow)
            this.onSelectGridRow(this.selectedRow);
    }

    GridModel = [
        { field: 'contractGroup', title: 'Contract Group', width: 200, filterable: true },
        { field: 'priorityCode', title: 'Priority', width: 100, filterable: true, alignment: 'text-center' },
        { field: 'frequency', title: 'Frequency', width: 100, filterable: true, alignment: 'text-center' },
        { field: 'daysDue', title: 'Days Due', width: 100, filterable: true, alignment: 'text-center', format: "{0:d}", filter: 'numeric' },
        { field: 'reviewManager', title: 'Review Manager', width: 130, filterable: true, alignment: 'text-center' },
        { field: 'processingTime', title: 'Processing Time (Seconds)', width: 100, filterable: true, alignment: 'text-center', format: "{0:d}", filter: 'numeric' }];
}

class Entity {
    processingTime: string = null;
    isfiltered: boolean = false;
}
