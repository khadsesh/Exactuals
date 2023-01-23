import { Component, ViewContainerRef, Router, Renderer } from '../../angular.component';
import { DialogService } from '../../kendo.component';
import { BaseComponent, ItemData } from '../../common/base.component';
import { ParisDBService, AuthenticationService, AutocompleteService } from '../../../../providers/providers.component';
import { GlobalSettings } from '../../../config/global-settings';
import { ToastsManager, ToastOptions } from 'ng2-toastr/ng2-toastr';
import { AppsettingsModel, UserMessages } from '../../common/constants';

@Component({
    selector: 'audit-dsdrilldown',
    templateUrl: './auditdsdrilldown.component.html',
    host: { '(window:resize)': 'onWindowResize($event)' }
})

export class AuditDSDrillDownComponent extends BaseComponent {
    private participantStmtList: Array<ItemData>;
    private isOpenSearch: boolean = false;
    private historicalDate: string;
    private lastObligatedDayId: string;
    private tempFlyOffRow: any;
    private appsettingsData = new AppsettingsModel();
    constructor(public _router: Router, public aservice: AuthenticationService, public _message: DialogService, public toastr: ToastsManager, public vcr: ViewContainerRef, public toastrOptions: ToastOptions, private globalSettings: GlobalSettings, public service: ParisDBService, private autoservice: AutocompleteService, private renderer: Renderer) {
        super(_router, aservice, _message, toastr, vcr, toastrOptions, service);
        this.isLoading = true;
        this.entity = new Entity();
    }

    ngOnInit() {
        this.overrideActualAccessControl(true, true, true);
        this.setWindowAccessId(this.globalSettings);
        this.SetSpliterHeight(window.innerHeight);
        this.getHistoricalDate();
        this.service.GetDatafromJSONFile("ClientConfiguration").subscribe(result => {
            this.appsettingsData = result.json();
        }, errData => { });
    }

    ngDoCheck() {
        this.config.height = this.setGridViewHeight(50);
    }

    private getHistoricalDate() {
        this.service.SearchDataForDetail({ Mode: "HistoricalDate" }, this.controllerName).subscribe(result => {
            if (result.json().message.status)
                this.historicalDate = result.json().entity ? result.json().entity.beginDayId : null;
            else
                this.showMessage(result.json().message.lastUserMessage, UserMessages.showMessageTitle, result.json().message.userMessages);
            this.entity.beginDate = this.ConvertToStringDateFormatFullLength(this.entity.selectedBeginDate);
            this.isLoading = false;
        },
            function (error) { this.isLoading = false; });
    }

    private setBeginDate(dayId) {
        dayId = dayId ? dayId.toString() : null;
        this.entity.selectedBeginDate = dayId ? new Date(parseInt(dayId.substring(0, 4)), parseInt(dayId.substring(4, 6)) - 1, parseInt(dayId.substring(6))) : null;
        this.entity.beginDate = dayId ? this.ConvertToStringDateFormatFullLength(this.entity.selectedBeginDate) : null;
    }

    private onChangeBeginDate(value) {
        this.entity.selectedBeginDate = value ? new Date(value.getFullYear(), value.getMonth() + 1, 0) : null;
        this.entity.beginDate = value ? this.ConvertToStringDateFormatFullLength(this.entity.selectedBeginDate) : null;
    }

    private onClearBeginDate() {
        this.entity.beginDate = this.entity.selectedBeginDate = this.entity.beginDayId = null;
    }

    private onChangeEndDate(value) {
        this.entity.selectedEndDate = value ? new Date(value.getFullYear(), value.getMonth() + 1, 0) : null;
        this.entity.endDate = value ? this.ConvertToStringDateFormatFullLength(this.entity.selectedEndDate) : null;
        this.entity.stmtId = null;
        this.entity.selectedParticipantStmt = null;
        this.participantStmtList = [];
        if ((!this.entity.itdIndicator && this.entity.selectedBeginDate && (this.convertDateToYYYYMMDDFormat(this.entity.selectedBeginDate) < this.historicalDate)))
            this.setBeginDate(this.historicalDate);
        else if (!this.entity.itdIndicator && !this.entity.selectedBeginDate)
            this.setBeginDate(this.historicalDate);
    }

    private onClearEndDate() {
        this.entity.endDate = this.entity.selectedEndDate = this.entity.endDayId = null;
        this.entity.stmtId = null;
        this.entity.selectedParticipantStmt = null;
        this.participantStmtList = [];
    }

    private getParticipantStmtList() {
        if (this.entity.groupId && this.entity.selectedEndDate) {
            this.autoservice.GetListItemData({ ItemData: this.entity.groupId, ItemValue: this.entity.selectedEndDate ? this.convertDateToYYYYMMDDFormat(this.entity.selectedEndDate) : "0" }, "GetParticipantStmtList").subscribe(result => {
                this.participantStmtList = result.json();
            }, errData => { this.isLoading = false; });
        }
    }

    private onITDClick() {
        if (!this.entity.itdIndicator) {
            this.entity.selectedBeginDate = new Date(1920, 0, 31);
            this.entity.beginDate = this.ConvertToStringDateFormatFullLength(this.entity.selectedBeginDate);
        }
        else if (this.entity.selectedParticipantStmt)
            this.setBeginDate(this.lastObligatedDayId);
        else
            this.entity.beginDate = this.entity.selectedBeginDate = this.entity.beginDayId = null;
    }

    private onClickRequestReport() {
        if (!this.entity.groupId && this.entity.mpmNumber == null) {
            this.showMessage("Please select a Contract Group or Enter MPM number").subscribe(result => {
                this.setFocusAfterValidation("contractGroup", "HTML");
            });
            return;
        }
        if (this.entity.mpmNumber) {
            this.isLoading = true;
            this.service.SearchDataForDetail({ Mode: "ValidateMPMNumber", mpmNumber: this.entity.mpmNumber }, this.controllerName).subscribe(result => {
                if (result.json().message.status) {
                    if (result.json().entity.validMPMNumber) {
                        if (this.checkdates()) {
                            if ((!this.entity.itdIndicator && this.convertDateToYYYYMMDDFormat(this.entity.selectedBeginDate) < this.historicalDate))
                                this.setBeginDate(this.historicalDate);
                            this.entity.beginDayId = this.convertDateToYYYYMMDDFormat(this.entity.selectedBeginDate);
                            this.entity.endDayId = this.convertDateToYYYYMMDDFormat(this.entity.selectedEndDate);
                            this.requestDrillDown();
                        }
                    }
                    else {
                        this.isLoading = false;
                        this.showMessage("The MPM number '" + this.entity.mpmNumber + "' is not valid. Correct MPM or clear MPM field.").subscribe(result => {
                            this.setFocusAfterValidation("mpmNumber");
                            return;
                        });
                    }
                }
                else {
                    this.showMessage(result.json().message.lastUserMessage, UserMessages.showMessageTitle, result.json().message.userMessages);
                    this.isLoading = false;
                }
            },
                function (error) { this.isLoading = false; });
        }
        else {
            if (this.checkdates()) {
                if ((!this.entity.itdIndicator && this.convertDateToYYYYMMDDFormat(this.entity.selectedBeginDate) < this.historicalDate))
                    this.setBeginDate(this.historicalDate);
                this.entity.beginDayId = this.convertDateToYYYYMMDDFormat(this.entity.selectedBeginDate);
                this.entity.endDayId = this.convertDateToYYYYMMDDFormat(this.entity.selectedEndDate);
                this.requestDrillDown();
            }
        }
    }

    private requestDrillDown() {
        this.isLoading = true;
        this.entity.flag = this.ActionFlags.Add;
        this.service.InsertUpdateData(this.entity, this.controllerName).subscribe(result => {
            this.message = result.json();
            if (this.message.status)
                this.showMessage("Successfully submitted Drill Down Request for " + (this.entity.selectedContractGroup ? "contract group: " + this.entity.selectedContractGroup : "MPM Number " + this.entity.mpmNumber) + "<br/>Beginning Day: " + this.entity.beginDayId + "<br/>End Day:" + this.entity.endDayId, "User Info").subscribe(result => {
                    if (this.gridData)
                        this.getGridData({ GroupId: this.entity.groupId });
                });
            else
                this.showMessage(this.message.lastUserMessage, UserMessages.showMessageTitle, this.message.userMessages);
            this.isLoading = false;
        },
            function (error) { this.isLoading = false; });
    }

    private onClickShowReports() {
        if (!this.entity.groupId) {
            this.showConfirmation('Since Contract Group is not selected, Show drill down report for MPM Only Runs ?').subscribe(result => {
                this.confirmResult = result;
                if (this.confirmResult.value) {
                    this.getGridData({ GroupId: this.entity.groupId });
                }
                else {
                    this.showMessage("Please select a Contract Group").subscribe(result => {
                        this.setFocusAfterValidation("contractGroup", "HTML");
                    });
                    return;
                }
            });
        }
        else
            this.getGridData({ GroupId: this.entity.groupId });
    }

    private onLinkClicked(e) {
        let fileFolderPath = '';
        if (e.dataItem.charmSharepointURL) {
            window.open(e.dataItem.charmSharepointURL);
        }
        else {
            if (e.dataItem.fileName) {
                fileFolderPath = "/par/stmtrep/"; 
                this.openFile(this.appsettingsData.viewDocument.documentPath + fileFolderPath + e.dataItem.fileName);
            }
                
            else
                this.showMessage("No data to view");
        }
    }

    openFile(url) {
        var dt = new Date().toString();
        var URLToOpen = url + '?TimeStamp=' + dt;
        window.open(URLToOpen, 'New Window at:' + dt);
    }

    private onParticipantStmtChange(value) {
        this.entity.stmtId = value ? value : null;
        this.entity.selectedParticipantStmt = this.getItemData(this.participantStmtList, value);
        if (this.entity.stmtId && this.entity.selectedEndDate) {
            this.getObligatedStmtDate();
        }
    }

    private checkdates() {
        if (!this.entity.beginDate) {
            this.showMessage("Please select a beginning date").subscribe(result => {
                this.setFocusAfterValidation("beginDate");
            });
            this.isLoading = false;
            return false;
        }
        if (!this.entity.endDate) {
            this.showMessage("Please select an end date").subscribe(result => {
                this.setFocusAfterValidation("endDate");
            });
            this.isLoading = false;
            return false;
        }
        if (this.entity.endDate <= this.entity.beginDate) {
            this.showMessage("The end date must be greater than the begin date.").subscribe(result => {
                this.setFocusAfterValidation("endDate");
            });
            this.isLoading = false;
            return false;
        }
        return true;
    }

    private openFlyoffSearch() {
        if (this.entity.selectedContractGroup) {
            this.isOpenSearch = true;
        }
        else {
            this.showMessage(UserMessages.contractGroupSelectionError).subscribe(result => {
                this.setFocusAfterValidation("contractGroup", "HTML");
            });
        }
    }

    private onClickContractGroup(e) {
        this.tempFlyOffRow = e;
    }

    private ondblClickContractGroup(e) {
        this.entity.groupId = e.dataItem.contractGroupId;
        this.entity.selectedContractGroup = e.dataItem.contractGroupName;
        this.closeSearch();
        this.getParticipantStmtList();
    }

    private onFlyOffOk() {
        if (!this.tempFlyOffRow) {
            this.showMessage(UserMessages.okselectRecord);
            return;
        }
        else
            this.ondblClickContractGroup(this.tempFlyOffRow);
    }

    private closeSearch() {
        this.isOpenSearch = false;
    }

    public postClearFlyOffSearch(source) {
        this.entity.groupId = this.entity.selectedContractGroup = null;
        this.entity.stmtId = null;
        this.entity.selectedParticipantStmt = null;
        this.participantStmtList = [];
    }

    private onClickReset() {
        this.entity = new Entity();
        this.entity.beginDate = this.ConvertToStringDateFormatFullLength(this.entity.selectedBeginDate);
        this.participantStmtList = [];
        this.onClickResetSearch(this.globalSettings, this.renderer);
    }

    private getObligatedStmtDate() {
        this.isLoading = true;
        this.service.SearchDataForDetail({ StmtId: this.entity.stmtId, EndDayId: this.convertDateToYYYYMMDDFormat(this.entity.selectedEndDate) }, this.controllerName).subscribe(result => {
            if (result.json().message.status)
                this.lastObligatedDayId = result.json().entity ? result.json().entity.lastObligatedDayId : null;
            else
                this.showMessage(result.json().message.lastUserMessage, UserMessages.showMessageTitle, result.json().message.userMessages);
            this.isLoading = false;
        },
            function (error) { this.isLoading = false; });
    }

    GridModel = [{ field: 'requestId', title: 'Request Id', width: 70, filterable: true, format: '{0:d}', filter: 'numeric', alignment: 'text-center' },
    { field: 'completedIndicator', title: 'Completed', width: 60, filterable: true, alignment: 'text-center' },
    { field: 'userName', title: 'User Name', width: 100, filterable: true },
    { field: 'submitDate', title: 'Submit Date', width: 70, filterable: true },
    { field: 'obligation', title: 'Obligation', width: 110, filterable: true },
    { field: 'statement', title: 'Statement', width: 110, filterable: true },
    { field: 'fileName', title: 'File Name', width: 160, filterable: true, template: '<a href="javascript:void(0)" (click)="onLinkClicked(dataItem)">{{dataItem.fileName}}</a>' },
    { field: 'charmSharepointURL', title: 'Charm Url', width: 160, filterable: true, template: '<a href="javascript:void(0)" (click)="onLinkClicked(dataItem)">{{dataItem.charmSharepointURL}}</a>' }];
}

class Entity {
    itdIndicator: boolean = true;
    selectedBeginDate: Date = new Date(1920, 0, 31);
}