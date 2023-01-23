import { Component, ViewContainerRef, Router, Renderer2 } from '../../../angular.component';
import { BaseComponent } from '../../../common/base.component';
import { ParisDBService, AuthenticationService } from '../../../../../providers/providers.component';
import { DialogService } from '../../../kendo.component';
import { GlobalSettings } from '../../../../config/global-settings';
import { ToastsManager, ToastOptions } from 'ng2-toastr/ng2-toastr';
import { UserMessages } from '../../../common/constants';

@Component({
    selector: 'printestatements',
    templateUrl: './printestatements.component.html',
    host: { '(window:resize)': 'onWindowResize($event)' }
})

export class PrintStatementComponent extends BaseComponent {
    private openFlyoff: boolean = false;
    public mySelection: Object[] = [];
    private tempFlyoffSelectedRowData: any;

    constructor(public _router: Router, public aservice: AuthenticationService, public _message: DialogService, public toastr: ToastsManager, public vcr: ViewContainerRef, public toastrOptions: ToastOptions, private globalSettings: GlobalSettings, public service: ParisDBService, private renderer: Renderer2) {
        super(_router, aservice, _message, toastr, vcr, toastrOptions, service);
        this.isLoading = true;
        this.renderer.addClass(document.body, "app-full-view");
        this.entity = new Entity();
        this.config.selectable.mode = 'multiple';
        this.config.selectable.checkboxOnly = true;
    }

    ngOnInit() {
        this.globalSettings.routeWinIdMapping = [];
        this.globalSettings.routeWinIdMapping.push({ routeLink: this.currenturl, winid: 0, winidencrypted: null, buttonpanelaccess: null, pageName: "PRINT E-STATEMENTS" });
        this.setWindowAccessId(this.globalSettings);
        this.SetSpliterHeight(window.innerHeight);
        this.isLoading = false;
    }

    ngDoCheck() {
        this.config.height = this.setGridViewHeight(50);
    }

    private onPeriodEndDateChange(value) {
        value = this.setLastDayOfMonth(value);
        this.entity.periodEndDate = value;
        this.entity.periodEndDateFormatted = value ? this.ConvertToStringDateFormatFullLength(value) : null;
    }

    private onPeriodEndDateClear() {
        this.entity.periodEndDate = this.entity.periodEndDateFormatted = null;
    }

    private onClickGetStatements() {
        if (this.entity.groupId) {
            this.checkIfESDDocExists();
            this.getGridData(this.entity);
        }
        else
            this.showMessage("Kindly Select the Contract Group").subscribe(result => {
                this.setFocusAfterValidation("contractgroupSearch", "HTML");
            });
    }

    private checkIfESDDocExists() {
        this.service.SearchDataForDetail({ groupId: this.entity.groupId, dayId: this.convertDateToYYYYMMDDFormat(this.entity.periodEndDate) }, this.controllerName).subscribe(result => {
            if (result.json().message.status) {
                this.entity.esdDocCount = result.json().message.outParam[0].paramValue;
            }
            else
                this.showMessage(result.json().message.lastUserMessage, UserMessages.showMessageTitle, result.json().message.userMessages);
        }, errData => { this.isLoading = false });
    }

    public getGridData(entity) {
        this.isLoading = true;
        entity.dayId = this.convertDateToYYYYMMDDFormat(this.entity.periodEndDate);
        this.service.SearchData(entity, this.controllerName).subscribe(result => {
            if (result.json().message.status) {
                let tableCoverLetter: any = [];
                let tableResult: any = [];
                if (result.json().entityList[0] && result.json().entityList[0].formatDynamicData[5]) {
                    tableResult = {
                        message: result.json().message,
                        entityList: result.json().entityList[0].formatDynamicData[5]
                    }
                }
                if (result.json().entityList[0] && result.json().entityList[0].formatDynamicData[6]) {
                    tableCoverLetter = result.json().entityList[0].formatDynamicData[6];
                }
                if (tableResult.entityList.length != 0) {
                    this.entity.transmitStatus = (tableResult.entityList[0].toTransmit) == 1 ? "Yes" : "No";
                    var errorMsg = "<ul>";
                    if ((tableResult.entityList[0].toTransmit) == 1) {
                        if (tableCoverLetter.length != 0) {
                            for (let i = 0; i < tableCoverLetter.length; i++) {
                                if (tableCoverLetter[i].file_move_ind == 0 && tableCoverLetter[i].to_transmit_ind == 1 && tableCoverLetter[i].file_status.trim() != "MOVED_SUCCESSFULL") {
                                    errorMsg += "<li> Cover Letter " + tableCoverLetter[i].file_name + " has not been moved to Statement Package folder.</li>";
                                }
                            }
                        }
                    }
                    if (errorMsg.length > 4) {
                        errorMsg += "</ul>";
                        this.showMessage(errorMsg, "Error list");
                    }
                }
                this.bindGrid(tableResult);
            } else
                this.showMessage(result.json().message.lastUserMessage, UserMessages.showMessageTitle, result.json().message.userMessages);
            this.isLoading = false;
        }, errData => { this.isLoading = false });
    }

    public postLoadGridData() {
        this.mySelection = [];
        let j: number = 0;
        for (let i = 0; i < this.GridResult.length; i++) {
            if (this.GridResult[i].checked) {
                this.mySelection[j] = this.GridResult[i];
                j++;
            }
        }
    }

    private onClickPrint() {
        if (this.mySelection.length == 0) {
            this.showMessage(UserMessages.SelectRowFromGrid);
        }
        else {
            this.isLoading = true;
            this.entity.selectedStatement = [];
            for (let i = 0; i < this.mySelection.length; i++) {
                let tempGrid: any;
                tempGrid = this.mySelection[i] as Entity
                this.entity.selectedStatement.push({ statementCode: tempGrid.statement_code, contractNumber: tempGrid.contractNumber, reportName: tempGrid.reportname, coverLetter: tempGrid.coverLetter, copies: tempGrid.noOfCopies });
            }
            this.entity.actionName = "PrintStatement";
            this.onClickSaveRecord(this.entity);
        }
    }

    public postInsertUpdateGrid() {
        this.entity.msgList = this.message.userMessages;
        if (this.entity.msgList.length > 1) {
            let userMsg = "<ul>";
            this.entity.msgList.forEach((msg) => { msg != "UserInfo" ? userMsg += "<li>" + msg + "</li>" : null });
            userMsg += "</ul>";
            this.showMessage(userMsg, UserMessages.showMessageTitle).subscribe(result => {
                if (result)
                    this.getGridData(this.entity);
            });
        }
    }

    private onClickApplyChanges() {
        this.entity.selectedStatement = [];
        this.entity.actionName = "ESDDeliveryRequest";
        this.entity.selectedStatement = this.GridResult;
        for (let i = 0; i < this.entity.selectedStatement.length; i++) {
            this.entity.selectedStatement[i].groupId = this.entity.groupId;
            this.entity.selectedStatement[i].dayId = this.convertDateToYYYYMMDDFormat(this.entity.periodEndDate);
            this.entity.selectedStatement[i].reportName = this.GridResult[i].reportname;
            if (this.mySelection.indexOf(this.entity.selectedStatement[i]) >= 0)
                this.entity.selectedStatement[i].status = true;
            else
                this.entity.selectedStatement[i].status = false;
        }
        this.updateESDDeliveryDoc(this.entity);
    }

    private updateESDDeliveryDoc(entity) {
        this.isLoading = true;
        this.service.InsertUpdateData(entity, this.controllerName).subscribe(result => {
            this.message = result.json();
            if (this.message.status) {
                this.entity.msgList = this.message.userMessages;
                if (this.entity.msgList.length > 1) {
                    let userMsg = "<ul>";
                    this.entity.msgList.forEach((msg) => { msg != "UserInfo" ? userMsg += "<li>" + msg + "</li>" : null });
                    userMsg += "</ul>";
                    this.isLoading = false;
                    this.showMessage(userMsg, UserMessages.showMessageTitle).subscribe(result => {
                        if (result)
                            this.getGridData(this.entity);
                    });
                }
            }
            else {
                this.isLoading = false;
                this.showMessage(this.message.lastUserMessage, UserMessages.showMessageTitle, this.message.userMessages).subscribe(result => {
                    if (result)
                        this.getGridData(this.entity);
                });;
            }
        },
            function (error) { this.isLoading = false; });
    }

    private onContractGroupSearchChange(value) {
        this.entity.contractGroupSearch = value === '' ? null : value;
    }

    private closeSearch() {
        this.openFlyoff = false;
        this.tempFlyoffSelectedRowData = null;
    }

    private openFlyoffSearch(mode) {
        this.openFlyoff = true;
    }

    private onClickFlyoffRow(e) {
        this.tempFlyoffSelectedRowData = e;
    }

    private ondblClickFlyoffRow(e) {
        this.entity.groupId = e.dataItem.contractGroupId;
        this.entity.contractGroupSearch = e.dataItem.contractGroupName;
        this.closeSearch();
    }

    private onFlyOffOk() {
        if (!this.tempFlyoffSelectedRowData) {
            this.showMessage(UserMessages.okselectRecord);
            return;
        }
        this.ondblClickFlyoffRow(this.tempFlyoffSelectedRowData);
    }

    public postClearFlyOffSearch(source) {
        this.entity.groupId = null;
        this.entity.contractGroupSearch = null;
    }

    private onClickReset() {
        this.entity = new Entity();
        this.onClickResetSearch(this.globalSettings, this.renderer);
    }

    private onMultiselectContract(selectItems) {
        this.mySelection = selectItems;
    }

    private onSelectAllChange(selectAllState) { }

    GridModel = [{ field: 'statement_code', title: 'Contract Name', width: 100, filterable: true },
    { field: 'stmt_name', title: 'Statement', width: 100, filterable: true },
    { field: 'stmt_Package', title: 'Statement Package Selection', width: 80, filterable: true },
    { field: 'copies', title: 'Number Of Copies', width: 90, filterable: true, alignment: 'text-center', format: '{0:d}', filter: 'numeric' },
    { field: 'stmt', title: 'Statement', width: 55, filterable: false, template: '<input type="checkbox"[checked] = "dataItem.stmt" disabled />', alignment: 'text-center' },
    { field: 'schaITD', title: 'Schedule A-Inception To Date', width: 80, filterable: false, template: '<input type="checkbox"[checked] = "dataItem.schaITD" disabled />', alignment: 'text-center' },
    { field: 'schaColl', title: 'Schedule A-Collapsed', width: 80, filterable: false, template: '<input type="checkbox"[checked] = "dataItem.schaColl" disabled />', alignment: 'text-center' },
    { field: 'schaP', title: 'Schedule A-Current Period', width: 80, filterable: false, template: '<input type="checkbox"[checked] = "dataItem.schaP" disabled />', alignment: 'text-center' },
    { field: 'homevideo', title: 'Home Video Royalty', width: 75, filterable: false, template: '<input type="checkbox"[checked] = "dataItem.homevideo" disabled />', alignment: 'text-center' },
    { field: 'Gross', title: 'Gross Participation', width: 80, filterable: false, template: '<input type="checkbox"[checked] = "dataItem.Gross" disabled />', alignment: 'text-center' },
    { field: 'Residual', title: 'Residuals', width: 50, filterable: false, template: '<input type="checkbox"[checked] = "dataItem.Residual" disabled />', alignment: 'text-center' },
    { field: 'prodcost', title: 'Production Cost Interest', width: 80, filterable: false, template: '<input type="checkbox"[checked] = "dataItem.prodcost" disabled />', alignment: 'text-center' },
    { field: 'direct', title: 'Direct Cost', width: 60, filterable: false, template: '<input type="checkbox"[checked] = "dataItem.direct" disabled />', alignment: 'text-center' }]
}

class Entity {
    groupId: number;
    periodEndDate: Date;
    periodEndDateFormatted: string;
    dayId: string;
    esdDocCount: number = 0;
    selectedStatement: object;
    transmitStatus: string;
    noOfCopies: number;
    reportname: number;
    coverLetter: string;
    contractNumber: string;
    statement_code: string;
    actionName: string;
    msgList: string[];
}