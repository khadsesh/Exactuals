import { Component, ViewContainerRef, Router, NgZone } from '../../angular.component';
import { BaseComponent } from '../../common/base.component';
import { ParisDBService, AuthenticationService } from '../../../../providers/providers.component';
import { DialogService } from '../../kendo.component';
import { GlobalSettings } from '../../../config/global-settings';
import { ToastsManager, ToastOptions } from 'ng2-toastr/ng2-toastr';
import { ToasterType, UserMessages } from '../../common/constants';

@Component({
    selector: 'setupadjustmentitemlist',
    templateUrl: './setupadjustmentitemlist.component.html',
    host: { '(window:resize)': 'onWindowResize($event)' }
})

export class SetupAdjustmentItemListComponent extends BaseComponent {
    public amtFieldsIds = [3, 4];

    constructor(public _router: Router, public aservice: AuthenticationService, public _message: DialogService, public toastr: ToastsManager, public vcr: ViewContainerRef, public toastrOptions: ToastOptions, private globalSettings: GlobalSettings, public service: ParisDBService, public zone: NgZone) {
        super(_router, aservice, _message, toastr, vcr, toastrOptions, service);
        this.isLoading = true;
        this.entity = new Entity();
    }

    ngOnInit() {
        this.setEntity();
        this.overrideActualAccessControl(false, true, true);
        this.setWindowAccessId(this.globalSettings);
        this.SetSpliterHeight(window.innerHeight);
        this.retrieveData();
    }

    private setEntity() {
        let selectedStmtNode = localStorage.getItem("selectedSetupStmtNode") ? JSON.parse(localStorage.getItem("selectedSetupStmtNode")) : null;
        let setupAdjustment = localStorage.getItem("setupAdjustment") ? JSON.parse(localStorage.getItem("setupAdjustment")) : null;
        this.entity.statementId = selectedStmtNode.rootId;
        this.entity.itemCode = setupAdjustment.itemCode;
        this.entity.dayDate = setupAdjustment.dayDate;
    }

    ngDoCheck() {
        this.config.height = this.setGridViewHeight(50);
        this.SetSpliterHeight(window.innerHeight - this.naturalSrce);
        this.windowCurrentHeight = window.innerHeight;
    }

    private getNaturalSourceHeight(e) {
        this.naturalSrce = e;
    }

    private retrieveData() {
        this.getGridData({ stmtId: this.entity.statementId, itemCode: this.entity.itemCode, dayDate: this.entity.dayDate });
    }

    public postSetButtonPanelAccess() {
        if (!this.actualButtonPanelMatrix.AllowAdd)
            this.disableAllButtons()
    }

    public postLoadGridData() {
        setTimeout(() => {
            let table: any = document.querySelectorAll('.k-grid-content table')[0];
            this.GridResult.forEach((d) => {
                if (d.indicator.length > 0) {
                    for (var i = 0; i < d.indicator.length; i++) {
                        if (d.indicator.toUpperCase() == "RED")
                            table.rows[d.myIndex].classList.add('text-danger');
                    }
                }
            });
        });
    }

    private onClickBack() {
        this.globalSettings.currentScreen.routelink = "/participation/setup-adjustments";
        this.navigateToParentChildPage(this.globalSettings, this.zone);
    }

    private onClickHistory() {
        if (this.selectedRow) {
            localStorage.setItem("setupStmtAdjustmentHistoryMetaData", JSON.stringify({
                "calledFrom": "setupAdjustmentItemList", "itemCode": this.entity.historyItemCode, "dayDate": this.entity.dayDate
            }));
            this.globalSettings.currentScreen.routelink = "/participation/setup-stmt-itemhierarchy-adjustment-history";
            this.navigateToParentChildPage(this.globalSettings, this.zone);
        }
        else
            this.showMessage('Please select an Item Code');
    }

    private onclickSaveSuccess(message) {
        if (message.status) {
            this.showToastrMessage(message.lastUserMessage, '', ToasterType.Success);
            this.retrieveData();
            this.close();
        }
        else
            this.showMessage(message.lastUserMessage, UserMessages.showMessageTitle, message.userMessages);
    }

    public closeDialog(mode) {
        if (mode == "Refresh")
            this.retrieveData();
        this.close();
    }

    public onSelectGridRow(e) {
        this.selectedRow = e;
        this.entity.historyItemCode = e.dataItem.itemCode;
        this.entity.itemCode = e.dataItem.itemCode;
    }

    public onContractGroupSelect() {
        this.globalSettings.currentScreen.routelink = "/participation/setup-adjustments";
        this.navigateToParentChildPage(this.globalSettings, this.zone);
    }

    GridModel = [{ field: 'stmtId', title: 'StmtId', width: 30, filterable: true, hidden: true },
    { field: 'itemCode', title: 'Item Code', width: 100, filterable: true },
    { field: 'stmtItemDescription', title: 'Description', width: 150, filterable: true },
    { field: 'acceptedAmount', title: 'Accepted Amount', width: 80, filterable: true, format: "#,0.00;(#,0.00)", filter: 'numeric', alignment: 'text-right' },
    { field: 'totalAmount', title: 'Actual Amount', width: 80, filterable: true, format: "#,0.00;(#,0.00)", filter: 'numeric', alignment: 'text-right' },
    { field: 'acceptedUnits', title: 'Accepted Unit', width: 80, filterable: true, format: "{0:d}", filter: 'numeric', alignment: 'text-right' },
    { field: 'totalUnits', title: 'Actual Unit', width: 80, filterable: true, format: "{0:d}", filter: 'numeric', alignment: 'text-right' },
    { field: 'adjustmentItemCode', title: 'AdjustmentItemCode', width: 30, filterable: true, hidden: true },
    { field: 'indicator', title: 'Indicator', width: 100, filterable: true, hidden: true }]
}

class Entity {
    historyItemCode: string;
}