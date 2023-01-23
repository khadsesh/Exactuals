import { Component, ViewContainerRef, NgZone, Router } from '../../angular.component';
import { BaseComponent } from '../../common/base.component';
import { ParisDBService, AuthenticationService } from '../../../../providers/providers.component';
import { GlobalSettings } from '../../../config/global-settings';
import { ToastsManager, ToastOptions } from 'ng2-toastr/ng2-toastr';
import { DialogService, GridDataResult, RowClassArgs } from "../../kendo.component";
import { UserMessages } from '../../common/constants';

@Component({
    selector: 'batchdetailres',
    templateUrl: './batchdetailres.component.html',
    host: { '(window:resize)': 'onWindowResize($event)' }
})

export class BatchDetailResComponent extends BaseComponent {
    public customGridData: GridDataResult;
    public customGridResult: any;

    constructor(public _router: Router, public aservice: AuthenticationService, public _message: DialogService, public toastr: ToastsManager, public vcr: ViewContainerRef, public toastrOptions: ToastOptions, private globalSettings: GlobalSettings, public service: ParisDBService, public zone: NgZone) {
        super(_router, aservice, _message, toastr, vcr, toastrOptions, service);
        this.isLoading = true;
        this.searchModel = new SearchModel();
        this.customGridConfig = this.cloneGridConfig();
        this.config.rowCallback = this.changeGridRowColor;
    }

    ngOnInit() {
        this.setButtonPanelAccess(true, true, true);
        this.SetSpliterHeight(window.innerHeight);
        this.windowCurrentHeight = window.innerHeight;
        this.setEntity();
        this.getGridData({ batchId: this.searchModel.batchId, versionId: this.searchModel.versionId });
    }

    private setEntity() {
        if (localStorage.getItem("ResInitBatchDetailMetadata")) {
            this.searchModel = JSON.parse(localStorage.getItem("ResInitBatchDetailMetadata"));
            this.searchModel.periodEnding = this.ConvertToDateFormat(this.searchModel.periodEnding);
            this.searchModel.periodEnding = this.ConvertToStringDateFormatFullLength(this.searchModel.periodEnding);
        }
    }

    ngDoCheck() {
        this.config.height = this.setGridViewHeight(50);
    }

    private changeGridRowColor(context: RowClassArgs) {
        return { red: context.dataItem.colourCode == 'R' };
    }

    public onClickBack() {
        localStorage.removeItem("ResInitBatchDetailMetadata");
        localStorage.setItem('ResInitBatchDetailBackButton', JSON.stringify({}));
        this.globalSettings.currentScreen.routelink = "/residuals/process/initiate";
        this.navigateToParentChildPage(this.globalSettings, this.zone);
    }

    public postonSelectGridRow(e) {
        this.isLoading = true;
        this.service.SearchDataForDetail({ requestMarketId: e.dataItem.requestMarketId }, this.controllerName).subscribe(result => {
            if (result.json().message.status) {
                this.customGridResult = result.json().entity.processInitiateBatchErrorDetailModel;
                this.customGridData = this.loadDataCustom(this.customGridResult);
            }
            else {
                this.showMessage(result.json().message.lastUserMessage, UserMessages.showMessageTitle, result.json().message.userMessages);
                this.customGridData = this.loadDataCustom(this.customGridResult)
            }
            this.isLoading = false;
        }, errData => { this.isLoading = false; });
    }

    public postonDoubleClickGridRow(e) {
        this.postonSelectGridRow(e)
    }

    GridModel = [{ field: 'sequenceNumber', title: 'Seq', width: 50, filterable: true, },
    { field: 'mpmNumber', title: 'MPM Number', width: 120, filterable: true },
    { field: 'episodeTitle', title: 'Episode', width: 120, filterable: true },
    { field: 'seriesTitle', title: 'Series/Title', width: 150, filterable: true },
    { field: 'season', title: 'Season', width: 100, filterable: true },
    { field: 'guildName', title: 'Guild', width: 70, filterable: true },
    { field: 'mfmDescription', title: 'Made for Mkt', width: 150, filterable: true },
    { field: 'r2MGroup', title: 'Release to Mkt', width: 130, filterable: true },
    { field: 'errorCount', title: 'Err Cnt', width: 50, filterable: true },
    { field: 'processStatus', title: 'Status', width: 150, filterable: true },
    { field: 'calcCompleteDate', title: 'Completed', width: 100, filterable: true },
    { field: 'calculation', title: 'Calculation', width: 130, filterable: true },
    { field: 'processTime', title: 'Processing Time ', width: 100, filterable: true },
    { field: 'formula', title: 'Formula', width: 180, filterable: true },
    { field: 'items', title: 'Item(s)', width: 100, filterable: true }];

    CustomGridModel = [{ field: "errorNumber", title: "Error Nbr", width: 100, filterable: true },
    { field: "errorDesc", title: "Error Description", width: 300, filterable: true },
    { field: "errorCode", title: "Error Code", width: 100, filterable: true }];
}

class SearchModel { }