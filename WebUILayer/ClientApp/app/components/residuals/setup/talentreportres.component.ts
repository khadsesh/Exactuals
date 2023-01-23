import { Component, ViewContainerRef, Router, Input, Renderer2, Output, EventEmitter } from '../../angular.component';
import { BaseComponent } from '../../common/base.component';
import { ParisDBService, AuthenticationService } from '../../../../providers/providers.component';
import { GlobalSettings } from '../../../config/global-settings';
import { ToastsManager, ToastOptions } from 'ng2-toastr/ng2-toastr';
import { DialogService, DataStateChangeEvent, process, GridDataResult, State } from "../../kendo.component";
import { forkJoin } from 'rxjs/observable/forkJoin';
import { UserMessages, AppsettingsModel } from '../../common/constants';

@Component({
    selector: 'talentreportres',
    templateUrl: './talentreportres.component.html',
    host: { '(window:resize)': 'onWindowResize($event)' },
})

export class TalentReportResComponent extends BaseComponent {
    @Input('productId') productId;
    @Input('contractVersionId') contractVersionId;
    @Output("onclickCancel") onclickCancel = new EventEmitter<any>();

    public customGridResult: any[];
    public customGridData: GridDataResult;
    public customGridState: State = { skip: this.state.skip, take: this.state.take };
    public mySelection: Object[] = [];
    public customMySelection: Object[] = [];
    private appsettingsData = new AppsettingsModel();

    constructor(public _router: Router, public aservice: AuthenticationService, public _message: DialogService, public toastr: ToastsManager, public vcr: ViewContainerRef, public toastrOptions: ToastOptions, private globalSettings: GlobalSettings, public service: ParisDBService, private render: Renderer2) {
        super(_router, aservice, _message, toastr, vcr, toastrOptions, service);
        this.isLoading = true;
        this.searchModel = [];
        this.customGridConfig = this.cloneGridConfig();
        this.config.selectable.mode = this.customGridConfig.selectable.mode = 'multiple';
        this.config.selectable.checkboxOnly = this.customGridConfig.selectable.checkboxOnly = true;
        this.controllerName = "SetupTalentReport";
    }

    ngOnInit() {
        this.searchModel = localStorage.getItem("selectedProduct") ? JSON.parse(localStorage.getItem("selectedProduct")) : null;
        this.getData();
    }

    onWindowResize(event) {
        this.resizeFlyOffSearch(55, this.render);
    }

    ngAfterViewInit() {
        this.resizeFlyOffSearch(55, this.render);
    }

    public resizeFlyOffSearch(extraPadd, render) {
        setTimeout(() => {
            if (this.topResultDlgCtrlElem != undefined) {
                const prntH = render.parentNode(this.topResultDlgCtrlElem.nativeElement);
                this.customGridConfig.height = this.config.height = prntH.offsetHeight - (this.topResultDlgCtrlElem.nativeElement.offsetHeight + extraPadd);
            }
        }, 100);
    }

    private getData() {
        this.isLoading = true;
        this.customGridData = null;
        this.customGridResult = [];
        this.customMySelection = [];
        forkJoin([this.service.SearchDataForDetail({ productId: this.productId, mode: "show_all_contracts" }, this.controllerName),
        this.service.SearchData({ productId: this.productId }, this.controllerName),
        this.service.GetDatafromJSONFile("ClientConfiguration")]).subscribe(results => {
            if (results[0].json().message.status) {
                this.customGridResult = results[0].json().entity.setupTalentReportGuildGridModel;
                this.customGridResult = this.customGridResult.map((i, index) => { i.myIndex = index; return i; });
                this.customGridData = this.loadDataCustom(this.customGridResult);
                this.customMySelection = this.customGridResult.filter(o => o.contractVersionId == this.contractVersionId);
            }
            else {
                this.showMessage(results[0].json().message.lastUserMessage, UserMessages.showMessageTitle, results[0].json().message.userMessages);
                this.customGridData = this.loadDataCustom(this.customGridResult)
            }
            this.bindGrid(results[1]);
            this.appsettingsData = results[2].json();
            this.isLoading = false;
        }, errData => { this.isLoading = false });
    }

    public postLoadGridData() {
        this.mySelection = [];
        var j: number = 0;
        this.mySelection = this.GridResult.filter(o => o.selectedIndicator == true);
    }

    public dataStateChangeCustom(state: DataStateChangeEvent): void {
        this.customGridState = state;
        this.customGridData = process(this.customGridResult, this.customGridState);
    }

    public resetFilterCustom(): void {
        this.customGridState.filter = undefined;
        this.customGridData = { data: this.customGridResult, total: this.customGridResult.length };
    }

    public onClickOk() {
        if (this.mySelection.length == 0) {
            this.showMessage('Please select at least one Product');
            return;
        }
        if (this.customMySelection.length == 0) {
            this.showMessage('Please select at least one Guild');
            return;
        }
        var hgt = 800; var wdt = 1000;
        var winLeft = (screen.width - wdt) / 2;
        var winTop = (screen.height - hgt) / 2;
        window.open(this.getReportURL(), "rpt", 'dependent=yes, alwaysRaised=yes, height=' + hgt + ', location=no, menubar=no, resizable=yes, scrollbars=yes, titlebar=no, toolbar=no, width=' + wdt + ', top=' + winTop + ', left=' + winLeft);
    }

    public onMultiselectGuild(selectedGuild) {
        this.customMySelection = selectedGuild;
    }

    public onMultiselectProduct(selectedProduct) {
        this.mySelection = selectedProduct;
    }

    private getReportURL() {
        let reportURL = '';
        reportURL = this.appsettingsData.ssrsReportSetting.ssrsReportServerUrl + this.appsettingsData.ssrsReportSetting.ssrsFolderName + "%2fResiduals%2fTalent%20Setup%20Report&product_title=";
        let productString = '';
        this.mySelection.forEach((d) => {
            productString = productString + d['productId'] + '|' + d['reportGroupCode']
        });
        let productReportGroup = productString.split("|");
        let productId = productReportGroup[0];
        let reportGroupCode = productReportGroup[1];
        reportURL = reportURL + productId + "&rpt_group_cd=" + reportGroupCode;
        this.customMySelection.forEach((d) => {
            reportURL = reportURL + "&RP_Guild=" + d["guildStakeholderRoleId"];
        });
        return reportURL;
    }

    public onClickCancel() {
        this.onclickCancel.emit();
    }

    SeriesGridModel = [{ field: 'episodeNumber', title: 'Episode #', width: 100, filterable: true },
    { field: 'seasonTitle', title: 'Season', width: 100, filterable: true },
    { field: 'episodeTitle', title: 'Title', width: 200, filterable: true }]

    TitleGridModel = [{ field: 'episodeTitle', title: 'Title', width: 100, filterable: true }];

    CustomGridModel = [{ field: 'contractDescription', title: 'Guild', width: 100, filterable: true }];
}