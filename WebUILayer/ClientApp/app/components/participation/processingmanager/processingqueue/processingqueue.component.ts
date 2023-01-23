import { Component, ViewContainerRef, Router, NgZone, Renderer2 } from '../../../angular.component';
import { BaseComponent, ItemData } from '../../../common/base.component';
import { ParisDBService, AuthenticationService, AutocompleteService } from '../../../../../providers/providers.component';
import { DialogService, RowClassArgs } from '../../../kendo.component';
import { GlobalSettings } from '../../../../config/global-settings';
import { ToastsManager, ToastOptions } from 'ng2-toastr/ng2-toastr';
import { ApiActionName, ToasterType, UserMessages, Formats } from '../../../common/constants';
import { forkJoin } from 'rxjs/observable/forkJoin';

@Component({
    selector: 'processingqueue',
    templateUrl: './processingqueue.component.html',
    host: { '(window:resize)': 'onWindowResize($event)' }
})

export class ProcessingQueueComponent extends BaseComponent {
    private autoDataSource: AutoDataSource;
    private enableButtonAccess: boolean = false;
    private openDailog: boolean = false;
    private clearFilter: boolean = false;

    constructor(public _router: Router, public autoService: AutocompleteService, private zone: NgZone, public aservice: AuthenticationService, private renderer: Renderer2, public _message: DialogService, public toastr: ToastsManager, public vcr: ViewContainerRef, public toastrOptions: ToastOptions, private globalSettings: GlobalSettings, public service: ParisDBService) {
        super(_router, aservice, _message, toastr, vcr, toastrOptions, service);
        this.isLoading = true;
        this.renderer.addClass(document.body, 'app-full-view');
        this.enviOptions.toggleMainMenu = false;
        this.entity = new Entity();
        this.config.rowCallback = this.changeGridRowColor;
        this.autoDataSource = new AutoDataSource();
        this.menuItems = [{ displayName: 'Move Up', index: 1, isEnable: false },
        { displayName: 'Move Down', index: 2, isEnable: false },
        { displayName: 'Move To Position', index: 3, isEnable: false },
        { displayName: 'Move To Top', index: 4, isEnable: false },
        { displayName: 'Move To Bottom', index: 5, isEnable: false },
        { displayName: 'Hold', index: 6, isEnable: false },
        { displayName: 'Unhold', index: 7, isEnable: false }];
    }

    ngOnInit() {
        this.globalSettings.routeWinIdMapping = [];
        this.globalSettings.routeWinIdMapping.push({ routeLink: this.currenturl, winid: 0, winidencrypted: null, buttonpanelaccess: null, pageName: "Processing Queue" });
        this.setWindowAccessId(this.globalSettings);
        this.SetSpliterHeight(window.innerHeight);
        this.fillAutoComplete();
    }

    private fillAutoComplete() {
        forkJoin([this.autoService.GetListItemData({}, ApiActionName.GetProMgrQueuePeriod),
        this.autoService.GetListItemData({}, ApiActionName.GetProMgrQueueStatus),]).subscribe(results => {
            this.autoDataSource.period = results[0].json();
            this.entity.period = this.autoDataSource.period[0].itemValue;
            this.autoDataSource.status = results[1].json();
            this.autoDataSource.status.push({ itemData: 'All', itemValue: null });
            this.getGridData({});
            this.getBatchData();
        }, errData => { this.isLoading = false });
    }

    ngDoCheck() {
        this.config.height = this.setGridViewHeight(50);
    }

    public postSetButtonPanelAccess() {
        if (this.actualButtonPanelMatrix.AllowAdd || this.actualButtonPanelMatrix.AllowEdit) {
            this.enableButtonAccess = true;
            this.menuItems.forEach(d => { d.isEnable = true; });
        }
    }

    private changeGridRowColor(context: RowClassArgs) {
        return context.dataItem.submitDate != null ? "grey" : "";
    }

    private getBatchData() {
        this.isLoading = true;
        this.service.SearchDataForDetail({ status: this.entity.batchstatus, actionType: "StartStop" }, this.controllerName).subscribe(result => {
            if (result.json().message.status) {
                this.entity.currentStatus = result.json().message.outParam[0].paramValue;
                if (this.entity.currentStatus == 'ON')
                    this.entity.onOffIndicator = true;
                else
                    this.entity.onOffIndicator = false;
            }
            else
                this.showMessage(result.json().message.lastUserMessage, UserMessages.showMessageTitle, result.json().message.userMessages);
            this.isLoading = false;
        }, errData => { this.isLoading = false });
    }

    private onPeriodTypeChange(value) {
        this.entity.period = value ? value : null;
    }

    private onStatusTypeChange(value) {
        this.entity.status = value ? value : null;
    }

    private onClickSearch() {
        this.clearFilter = true;
        this.entity.holdIndicator = undefined;
        this.getGridData({ contractGroup: this.entity.contractGroup, period: this.entity.period, status: this.entity.status, manager: this.entity.manager, gridFlag: this.entity.gridFlag });
    }

    private onClickStartStop(value) {
        this.entity.batchstatus = value ? value : null;
        this.getBatchData();
    }

    private onClickHold(value) {
        this.isLoading = true;
        this.entity.updateAction = value ? value : null;
        this.entity.actionType = "HoldStatus";
        this.service.InsertUpdateData(this.entity, this.controllerName).subscribe(result => {
            this.disableSaveButton = true;
            this.message = result.json();
            if (this.message.status) {
                setTimeout(() => {
                    this.showToastrMessage(this.message.lastUserMessage, '', ToasterType.Success);
                }, 1000);
                if (this.entity.contractGroup != null || this.entity.period != null || this.entity.status || this.entity.manager)
                    this.getGridData({ contractGroup: this.entity.contractGroup, period: this.entity.period, status: this.entity.status, manager: this.entity.manager, gridFlag: this.entity.gridFlag });
                else { this.getGridData({}); }
            }
            else {
                this.showMessage(this.message.lastUserMessage, UserMessages.showMessageTitle, this.message.userMessages);
                this.isLoading = false;
            }
        }, errData => { this.disableSaveButton = true; this.isLoading = false });
    }

    private onClickAction(value) {
        this.isLoading = true;
        this.entity.updateAction = value ? value : null;
        this.service.SearchDataForDetail({ queueId: this.entity.queueId, actionType: "MaxOrder" }, this.controllerName).subscribe(result => {
            if (result.json().message.status) {
                let msg = "";
                this.entity.maxProcessingOrder = result.json().entity.maxOrderEntity.maxProcessingOrder;
                if (this.entity.updateAction == 'Move Up') {
                    if (this.entity.queueOrder == 1)
                        msg = "CANNOT MOVE UP. Contract Group already at the First Position.";
                    else
                        this.getActionData();
                }
                else if (this.entity.updateAction == 'Move Down') {
                    if (this.entity.queueOrder == this.entity.maxProcessingOrder)
                        msg = "CANNOT MOVE DOWN. Contract Group already at the Last position.";
                    else
                        this.getActionData();
                }
                else if (this.entity.updateAction == 'Move To Position') {
                    this.entity.queueOrder = this.entity.position;
                    this.getActionData();
                }
                else if (this.entity.updateAction == 'Move To Top') {
                    if (this.entity.queueOrder == 1)
                        msg = "CANNOT MOVE UP. Contract Group already at the First Position.";
                    else
                        this.getActionData();
                }
                else if (this.entity.updateAction == 'Move To Bottom') {
                    if (this.entity.queueOrder == this.entity.maxProcessingOrder)
                        msg = "CANNOT MOVE DOWN. Contract Group already at the Last position.";
                    else
                        this.getActionData();
                }
                if (msg != "") {
                    this.showMessage(msg);
                    this.isLoading = false;
                }
            }
            else {
                this.showMessage(result.json().message.lastUserMessage, UserMessages.showMessageTitle, result.json().message.userMessages);
                this.isLoading = false;
            }
        }, errData => { this.isLoading = false });
    }

    public onMenuItemClicked(e) {
        switch (e.menuItem.displayName) {
            case "Move Up":
            case "Move Down":
            case "Move To Top":
            case "Move To Bottom":
                this.onClickAction(e.menuItem.displayName);
                break;
            case "Move To Position":
                this.openDailog = true;
                break;
            case "Hold":
            case "Unhold":
                this.onClickHold(e.menuItem.displayName);
                break;
            default:
                break;
        }
    }

    private getActionData() {
        this.service.SearchDataForDetail({ actionType: "Action", queueId: this.entity.queueId, queueOrder: (this.entity.updateAction == 'Move Up' || this.entity.updateAction == 'Move Down' || this.entity.updateAction == 'Move To Position') ? this.entity.queueOrder : null, updateAction: this.entity.updateAction }, this.controllerName).subscribe(result => {
            if (result.json().message.status) {
                this.entity.dependant = result.json().message.outParam[0].paramValue;
                this.entity.paraentConGroup = result.json().message.outParam[1].paramValue;
                this.entity.parentProcessingOrder = result.json().message.outParam[2].paramValue;
                if (!this.entity.parentProcessingOrder)
                    this.entity.parentProcessingOrder = 0;
                if (this.entity.dependant == 'no')
                    this.updateActionData();
                else {
                    this.isLoading = false
                    this.showMessage("Contract Group Cannot be moved. Contract Group Dependant on " + this.entity.paraentConGroup + " (Processing Order : " + this.entity.parentProcessingOrder + " )");
                }
            }
            else {
                this.isLoading = false
                this.showMessage(result.json().message.lastUserMessage, UserMessages.showMessageTitle, result.json().message.userMessages);
            }
        }, errData => { this.isLoading = false });
    }

    private updateActionData() {
        this.isLoading = true;
        this.entity.actionType = "ProcessingOrder";
        switch (this.entity.updateAction) {
            case "Move Up":
                this.entity.processingOrder = this.entity.queueOrder - 1;
                break;
            case "Move Down":
                this.entity.processingOrder = this.entity.queueOrder + 1;
                break;
            case "Move To Top":
                this.entity.processingOrder = 1;
                break;
            case "Move To Bottom":
                this.entity.processingOrder = this.entity.maxProcessingOrder;
                break;
            case "Move To Position":
                this.entity.queueOrder = this.entity.queueOrderUpdate;
                this.entity.processingOrder = this.entity.position;
                this.entity.updateAction = 'ChangeProcOrder';
                break;
            default:
                break;
        }
        this.service.InsertUpdateData(this.entity, this.controllerName).subscribe(result => {
            this.disableSaveButton = true;
            this.message = result.json();
            if (this.message.status) {
                setTimeout(() => {
                    this.showToastrMessage('Processing Order has been changed Successfully', '', ToasterType.Success);
                }, 1000);
                if (this.entity.contractGroup != null || this.entity.period != null || this.entity.status || this.entity.manager) {
                    this.getGridData({ contractGroup: this.entity.contractGroup, period: this.entity.period, status: this.entity.status, manager: this.entity.manager, gridFlag: this.entity.gridFlag });
                }
                else { this.getGridData({}); }
                this.closeDlg();
            }
            else {
                this.showMessage(this.message.lastUserMessage, UserMessages.showMessageTitle, this.message.userMessages);
                this.isLoading = false;
            }
        }, errData => { this.disableSaveButton = true; this.isLoading = false });
    }

    public onSelectGridRow(e) {
        this.entity.queueId = e.dataItem.queueId;
        this.entity.queueOrder = this.entity.position = this.entity.queueOrderUpdate = e.dataItem.processingOrder;
        this.entity.holdIndicator = e.dataItem.holdIndicator;
        this.entity.submitDate = e.dataItem.submitDate;
        if (this.actualButtonPanelMatrix.AllowEdit) {
            this.entity.holdIndicator ? this.menuItems.forEach(d => { if (d.displayName == "Hold") d.isEnable = false; }) : this.menuItems.forEach(d => {
                if (d.displayName == "Unhold") d.isEnable = false;
            });
            if ((!this.entity.submitDate && !this.clearFilter) || (!this.entity.contractGroup && !this.entity.status && !this.entity.manager && !this.entity.submitDate && this.clearFilter))
                this.menuItems.forEach(d => {
                    if (d.displayName == "Move Up" || d.displayName == "Move Down" || d.displayName == "Move To Position" || d.displayName == "Move To Top" || d.displayName == "Move To Bottom")
                        d.isEnable = true;
                });
            else if (!this.entity.submitDate && this.clearFilter) {
                this.menuItems.forEach(d => {
                    if (d.displayName == "Move Up" || d.displayName == "Move Down")
                        d.isEnable = false;
                    else if (d.displayName == "Move To Position" || d.displayName == "Move To Top" || d.displayName == "Move To Bottom")
                        d.isEnable = true;
                });
            }
            else
                this.menuItems.forEach(d => {
                    if (d.displayName == "Move Up" || d.displayName == "Move Down" || d.displayName == "Move To Position" || d.displayName == "Move To Top" || d.displayName == "Move To Bottom")
                        d.isEnable = true;
                });
        }
    }

    private onClickReset() {
        this.entity = new Entity();
        this.entity.period = this.autoDataSource.period[0].itemValue;
        this.getGridData({});
    }

    private closeDlg() {
        this.openDailog = false;
    }

    public processGridResultBeforeLoadData() {
        if (this.GridResult)
            this.GridResult.forEach((d) => {
                if (d.completedDate != null)
                    d.completedDate = new Date(this.datePipe.transform(d.completedDate, Formats.DateTimeFormat));
                if (d.submitDate != null)
                    d.submitDate = new Date(this.datePipe.transform(d.submitDate, Formats.DateTimeFormat));
                if (d.processingPeriod != null)
                    d.processingPeriod = new Date(this.datePipe.transform(d.processingPeriod, Formats.DateFormat));
            });
    }

    GridModel = [{ field: 'processingOrder', title: 'Order', width: 100, filterable: true, format: "{0:d}", filter: 'numeric' },
    { field: 'priority', title: 'Priority', width: 100, filterable: true },
    { field: 'groupName', title: 'Name', width: 200, filterable: true },
    {
        field: 'holdIndicator', title: 'Hold Indicator', width: 100, filterable: true,
        template: '<input type="checkbox"[checked] = "dataItem.holdIndicator" disabled />'
    },
    { field: 'jobStatus', title: 'Batch Status', width: 200, filterable: true },
    { field: 'processingPeriod', title: 'Period', width: 200, filterable: true, filter: 'date', format: "{0:MM/dd/yyyy}", },
    { field: 'assignedUser', title: 'Manager', width: 200, filterable: true },
    { field: 'submitDate', title: 'Submitted', width: 200, filter: 'date', format: "{0:MM/dd/yyyy HH:mm:ss}", filterable: true },
    { field: 'completedDate', title: 'Completed', width: 200, filter: 'date', format: "{0:MM/dd/yyyy HH:mm:ss}", filterable: true }];
}

class Entity {
    onOffIndicator: boolean;
    batchstatus: string = null;
    holdIndicator: boolean;
}

class AutoDataSource {
    period: Array<ItemData>;
    status: Array<ItemData>;
}