import { Component, ViewContainerRef, Router, Input, NgZone, Output, EventEmitter, ElementRef, ViewChild, Renderer2 } from '../../../angular.component';
import { DialogService, CheckableSettings } from '../../../kendo.component';
import { BaseComponent } from '../../../common/base.component';
import { ParisDBService, AuthenticationService } from '../../../../../providers/providers.component';
import { GlobalSettings } from '../../../../config/global-settings';
import { ToastsManager, ToastOptions } from 'ng2-toastr/ng2-toastr';
import { AppsettingsModel } from '../../../common/constants';
import { BaseTreeComponent } from '../../../common/basetree.component';

@Component({
    selector: 'itemsnapshot',
    templateUrl: './itemsnapshot.component.html',
    host: { '(window:resize)': 'onWindowResize($event)' }
})

export class ItemSnapshotComponent extends BaseTreeComponent {

    private checkableSetting: CheckableSettings = {
        checkChildren: false,
        enabled: false,
        checkParents: false,
    }
    private appsettingsData = new AppsettingsModel();
    private headerData: any;
    private treeHeight: any;
    private dynamicHeight;

    @Input('stmtId') stmtId;
    @Input('itemCode') itemCode;
    @Input('versionId') versionId;
    @Input('periodEndDayId') periodEndDayId;
    @Input('periodEndDayDate') periodEndDayDate;
    @Input('backBtnUrl') backBtnUrl;
    @Input('treeViewHeightItemSS') treeViewHeightItemSS;
    @Input() templateType;

    constructor(public _router: Router, public aservice: AuthenticationService, public _message: DialogService, public toastr: ToastsManager, public vcr: ViewContainerRef, public toastrOptions: ToastOptions, private globalSettings: GlobalSettings, public service: ParisDBService, private zone: NgZone, private renderer: Renderer2) {
        super(_router, aservice, _message, toastr, vcr, toastrOptions, service);
        this.controllerName = "ItemSnapshot";
        this.entity = new Entity();
        this.treeEntity = new TreeEntity();
    }

    private ngOnInit() {
        this.periodEndDayDate = this.periodEndDayId ? this.periodEndDayId.toString().slice(4, 6) + '/' + this.periodEndDayId.toString().slice(6, 8) + '/' + this.periodEndDayId.toString().slice(0, 4) : '';
        this.entity.contractGroupName = localStorage.getItem("selectedContractGroup") ? JSON.parse(localStorage.getItem("selectedContractGroup")).contractGroupName : null;
        this.service.GetData({ "contractId": this.stmtId, "cGFlag": 'S' }, "SharedServices", "GetCotractGroupHeader").subscribe(result => {
            this.isLoading = true;
            this.headerData = result.json().entity;
        }, errData => { this.isLoading = false });
        this.service.GetDatafromJSONFile("ClientConfiguration").subscribe(result => {
            this.appsettingsData = result.json();
            let strReportServer = this.appsettingsData.ssrsReportSetting.ssrsReportServerUrl.split('/reportserver?');
            this.entity.strReportString = strReportServer[0] + '/ReportServer/Pages/ReportViewer.aspx?%2f' + this.appsettingsData.ssrsReportSetting.ssrsFolderName;
        }, errData => { });
        this.getItemSnapshotTree();
    }

    private ngDoCheck() {
        if (this.templateType == 'kendoPanel')
            this.treeHeight = this.treeViewHeightItemSS - this.topResultCtrlElementView.nativeElement.offsetHeight;
        else
            this.resizeReleaseFlyOffSearch(20, this.renderer);
    }

    private resizeReleaseFlyOffSearch(extraPadd, render) {
        setTimeout(() => {
            if (this.topResultCtrlElementView != undefined) {
                const prntH = render.parentNode(this.topResultCtrlElementView.nativeElement);
                this.treeHeight = prntH.offsetHeight - (this.topResultCtrlElementView.nativeElement.offsetHeight + extraPadd);
            }
        }, 1000);
    }

    private getItemSnapshotTree() {
        this.isLoading = true;
        this.service.SearchTreeData({
            statementId: this.stmtId,
            dayId: this.periodEndDayId
        }, this.controllerName).subscribe(result => {
            if (result.json().message.status) {
                this.treeEntity.expandedKeys = [];
                this.treeEntity.selectedKeys = [];
                this.treeEntity.expandedKeys.push(result.json().entityList[0].myIndex);
                this.treeEntity.treeNodes = result.json().entityList;
            }
            else
                this.showMessage(result.json().message.lastUserMessage, result.json().showMessageTitle, result.json().message.userMessages);
            this.isLoading = false;
        },
            errData => { this.isLoading = false; });
    }

    private onTreeNodeSelect(e) {
        this.entity.childItemCode = e.dataItem.childItemCode;
    }

    private onClickDetail() {
        var hgt = 400;
        var wdt = 980;
        var winLeft = (screen.width - wdt) / 2;
        var winTop = (screen.height - hgt) / 2;
        window.open(this.entity.strReportString + '%2fParticipations%2fParticipations+Statement+Item+Drilldown+Report&stmt_id=' + this.stmtId + '&day_id=' + this.periodEndDayId +
            '&item_cd=' + this.entity.childItemCode, "rpt", 'dependent=yes, alwaysRaised=yes, height=' + hgt + ', location=no, menubar=no, resizable=yes, scrollbars=yes, titlebar=no, toolbar=no, width=' + wdt + ', top=' + winTop + ', left=' + winLeft)
        return false;
    }

    private onClickBack() {
        this.globalSettings.currentScreen.routelink = this.backBtnUrl;
        this.navigateToParentChildPage(this.globalSettings, this.zone);
    }
}

class Entity {
    contractGroupName: string;
    strReportString: string;
    childItemCode: string = '';
}

class TreeEntity {
    expandAllNodes: boolean = false;
    expandedKeys: any[] = [];
    selectedKeys: any[] = [];
    treeNodes: any[];
}