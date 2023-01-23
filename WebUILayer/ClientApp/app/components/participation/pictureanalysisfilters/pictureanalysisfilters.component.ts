import { Component, ViewContainerRef, Router, ViewChild, NgZone } from '../../angular.component';
import { DialogService } from '../../kendo.component';
import { BaseComponent, ItemData } from '../../common/base.component';
import { ParisDBService, AuthenticationService } from '../../../../providers/providers.component';
import { GlobalSettings } from '../../../config/global-settings';
import { ToastsManager, ToastOptions } from 'ng2-toastr/ng2-toastr';
import { ApiActionName, UserMessages, Formats } from '../../common/constants';

@Component({
    selector: 'pictureanalysisfilters',
    templateUrl: './pictureanalysisfilters.component.html',
    host: { '(window:resize)': 'onWindowResize($event)' }
})

export class PictureAnalysisFiltersComponent extends BaseComponent {
    private filterId: number;

    constructor(public _router: Router, public aservice: AuthenticationService, public _message: DialogService, public toastr: ToastsManager, public vcr: ViewContainerRef, public toastrOptions: ToastOptions, private globalSettings: GlobalSettings, public service: ParisDBService, public zone: NgZone) {
        super(_router, aservice, _message, toastr, vcr, toastrOptions, service);
        this.isLoading = true;
        this.entity = new Entity();
    }

    ngOnInit() {
        this.setWindowAccessId(this.globalSettings);
        this.SetSpliterHeight(window.innerHeight);
        this.gridSearch();
    }

    ngDoCheck() {
        this.config.height = this.setGridViewHeight(50);
    }

    private gridSearch() {
        this.getGridData({});
    }

    public processGridResultBeforeLoadData() {
        this.GridResult.forEach((d) => {
            if (d.revisedDate != null)
                d.revisedDate = new Date(this.datePipe.transform(d.revisedDate, Formats.DateFormat));
            if (d.createdDate != null)
                d.createdDate = new Date(this.datePipe.transform(d.createdDate, Formats.DateFormat));
        });
    }

    private onClickAdd() {
        this.entity = new Entity();
        this.onClickAddRecord();
    }

    public postonSelectGridRow(e) {
        this.postSelectGridRow(e);
    }

    public postonDoubleClickGridRow(e) {
        this.postSelectGridRow(e);
    }

    private postSelectGridRow(e) {
        this.filterId = this.entity.filterId;
        this.getGridSelectedRecord({ filterId: this.entity.filterId });
    }

    public postSelectedRecord() {
        this.entity.filterId = this.filterId;
    }

    private onClickSave() {
        this.onClickSaveRecord(this.entity);
    }

    public postInsertUpdateGrid() {
        this.gridSearch();
    }

    public postonDeleteGridRow() {
        this.gridSearch();
    }

    private closeChild() {
        this.close();
        if (this.selectedRow)
            this.onSelectGridRow(this.selectedRow);
    }

    private onClickIncludeExclude() {
        if (this.selectedRow) {
            localStorage.setItem("pictureAnalysisFiltersMetaData", JSON.stringify({
                "filterId": this.entity.filterId, "filterDescription": this.entity.filterDescription
            }));
            this.globalSettings.currentScreen.routelink = "/participation/pict-analysis-filters-include-exclude";
            this.navigateToParentChildPage(this.globalSettings, this.zone);
        }
        else
            this.showMessage("Please select a Filter");
    }

    GridModel = [
        { field: 'filterDescription', title: 'Filter Name', width: 100, filterable: true },
        { field: 'revisedBy', title: 'Revised By', width: 80, filterable: true, },
        { field: 'revisedDate', title: 'Revised On', width: 80, filterable: true, filter: "date", format: "{0:MM/dd/yyyy}" },
        { field: 'createdby', title: 'Created By', width: 80, filterable: true },
        { field: 'createdDate', title: 'Created On', width: 80, filterable: true, filter: "date", format: "{0:MM/dd/yyyy}" }];
}

class Entity {
    filterId: number;
    filterDescription: string;
}