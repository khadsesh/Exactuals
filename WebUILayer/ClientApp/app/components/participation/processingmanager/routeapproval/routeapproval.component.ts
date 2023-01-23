import { Component, ViewContainerRef, Router, NgZone, Renderer2 } from '../../../angular.component';
import { BaseComponent, ItemData } from '../../../common/base.component';
import { ParisDBService, AuthenticationService, AutocompleteService } from '../../../../../providers/providers.component';
import { State, DialogService, GridDataResult, DataStateChangeEvent, process, RowClassArgs } from '../../../kendo.component';
import { GlobalSettings } from '../../../../config/global-settings';
import { ToastsManager, ToastOptions } from 'ng2-toastr/ng2-toastr';
import { ToasterType, UserMessages, Formats, AppsettingsModel, ApiActionName } from '../../../common/constants';
import { MinusSignToParens } from "../../../common/custompipe";

@Component({
    selector: 'promgr-routeapproval',
    templateUrl: './routeapproval.component.html',
    host: { '(window:resize)': 'onWindowResize($event)' }
})

export class ProMgrRouteApprovalComponent extends BaseComponent {
    private mySelection: Object[] = [];
    private openRejectPanel: Boolean = false;
    private openApprovePanel: Boolean = false;
    private openCommentsPanel: Boolean = false;
    private customGridResult: any[];
    private pdfResult: any[];
    private customGridData: GridDataResult;
    private payeeGridData: GridDataResult;
    private payeeGridConfig: any;
    private appsettingsData = new AppsettingsModel();
    private reasonList: Array<ItemData>;
    private openMultiplePayees: boolean;
    private participantName: string;
    constructor(public _router: Router, private zone: NgZone, public aservice: AuthenticationService, private renderer: Renderer2, public _message: DialogService, public toastr: ToastsManager, public vcr: ViewContainerRef, public toastrOptions: ToastOptions, private globalSettings: GlobalSettings, public service: ParisDBService, private autoservice: AutocompleteService) {
        super(_router, aservice, _message, toastr, vcr, toastrOptions, service);
        this.renderer.addClass(document.body, "app-full-view");
        this.entity = new Entity();
        this.isLoading = true;
        this.customGridConfig = this.cloneGridConfig();

        this.payeeGridConfig = this.cloneGridConfig();
        this.config.rowCallback = this.changeGridRowColor;
        this.config.resizable = false;
    }

    ngOnInit() {
        this.setWindowAccessId(this.globalSettings);
        this.SetSpliterHeight(window.innerHeight);
        this.windowCurrentHeight = window.innerHeight;
        this.payeeGridConfig.height = 380;
        this.isLoading = true;
        this.config.selectable.mode = "multiple";
        this.config.subGrid.hideHeader = true;
        this.config.subGrid.isSubgrid = true;
        this.config.subGrid.subGridModel = this.SubGridModel;
        this.entity.mode = "SummaryList";

        try {
            this.getGridData(this.entity);
        }
        catch (e) {
            var my_result = (e as Error).message;

            console.log(my_result);

        }

        this.service.GetDatafromJSONFile("ClientConfiguration").subscribe(result => {
            this.appsettingsData = result.json();
        }, errData => { });
    }

    ngDoCheck() {
        this.config.height = this.setGridViewHeight(50);
    }

    public onWindowResize() {
        this.resizeFlyOffSearch(30, this.renderer);
    }

    public preLoadGridData() {
        this.GridResult.forEach((value, index) => {
            let detail = value as Entity;
            let minusPipe = new MinusSignToParens();
            detail.history = "History";
            detail.view = "View";
            detail.currentPayment = minusPipe.transformWithDollor(detail.currentPayment);
            if (detail.currentPayment == "$0.00")
                detail.currentPayment = "N/A";
            detail.participations = minusPipe.transformWithDollor(detail.participations);
            if (detail.participations == "$0.00")
                detail.participations = "N/A";
            detail.ultimates = minusPipe.transformWithDollor(detail.ultimates);
            if (detail.ultimates == "$0.00")
                detail.ultimates = "N/A";
            if (detail.boldInd == "0" && (detail.approvalStatus == "TO_APPROVE" || detail.approvalStatus == "APPROVAL_IN_PROGRESS"))
                detail.checkIndicator = true;
            for (var i = 0; i < detail.subGridData.length; i++) {
                detail.subGridData[i].currentParticipation = minusPipe.transformWithDollor(detail.subGridData[i].currentParticipation);
                if (detail.subGridData[i].currentParticipation == "$0.00")
                    detail.subGridData[i].currentParticipation = "N/A";
                detail.subGridData[i].itdParticipation = minusPipe.transformWithDollor(detail.subGridData[i].itdParticipation);
                if (detail.subGridData[i].itdParticipation == "$0.00")
                    detail.subGridData[i].itdParticipation = "N/A";
                detail.subGridData[i].amount = minusPipe.transformWithDollor(detail.subGridData[i].amount);
                if (detail.subGridData[i].amount == "$0.00")
                    detail.subGridData[i].amount = "N/A";
            }
        });
    }

    public postLoadGridData() {
        this.mySelection = [];
        let j: number = 0;
        this.GridResult.forEach(d => {
            if (d.checkIndicator == true) {
                this.mySelection[j] = d;
                j++;
            }
        });
    }

    private changeGridRowColor(context: RowClassArgs) {

        //console.log(context.dataItem);
        //console.log(this.entity);
        return {
            red: (context.dataItem.amtExeedInd == '1' || context.dataItem.asrpassfail.search("Fail") != -1),
            textBold: (context.dataItem.boldInd == '0' && (context.dataItem.approvalStatus == 'TO_APPROVE' || context.dataItem.approvalStatus == 'APPROVAL_IN_PROGRESS'))
        };
    }

    private fillAutocomplete() {
        this.isLoading = true;
        this.autoservice.GetListItemData({ ItemData: this.entity.autoCompleteItemData, ItemValue: 1 }, ApiActionName.GetMarketSystemCodeDescriptionList).subscribe(result => {
            this.reasonList = result.json();
            this.isLoading = false;
        }, errData => { this.isLoading = false; });
    }

    private onMultiselect(selectedItems) {
        this.mySelection = selectedItems;
    }

    private onReasonTypeDataChange(value) {
        this.entity.selectedReason = this.getItemData(this.reasonList, value, null);
        this.entity.reasonCode = value;
    }

    private onClickReject() {
        if (this.validateRejectConditions()) {
            this.entity.autoCompleteItemData = "REJECT_REASON";
            this.fillAutocomplete();
            this.openRejectPanel = true;
        }
    }

    private validateRejectConditions() {
        let uniqueGroupIds = [];
        if (this.mySelection && this.mySelection.length > 0) {
            this.mySelection.forEach((value, index) => {
                var detail = value as Entity;
                if (index < this.mySelection.length && (uniqueGroupIds.length == 0 || !uniqueGroupIds.find(i => i == detail.groupId))) {
                    uniqueGroupIds.push(detail.groupId);
                }
            });
        }
        if (uniqueGroupIds.length > 1) {
            this.showMessage("Please select only one contract group for rejection.");
            return false;
        }
        else {
            let participantName = "";
            let groupIdLst: Array<string> = new Array();
            let contractIds = "";
            this.mySelection.forEach((value, index) => {
                let detail = value as Entity;
                if (detail.boldInd == "1" && participantName == "") {
                    participantName = detail.participant + ":";
                }
            });
            this.entity.reworkDescription = participantName;
            this.mySelection.forEach((value, index) => {
                var detail = value as Entity;
                if (index < this.mySelection.length) {
                    if (groupIdLst.indexOf(detail.groupId) == -1 && (detail.boldInd == "1" || detail.approvalStatus == "TO REVIEW" || detail.approvalStatus == "IN_REVIEW")) {
                        contractIds = contractIds + detail.routeControlId + "~";
                        groupIdLst.push(detail.groupId);
                    }
                }
            });
            if (contractIds != "") {
                contractIds.substring(0, contractIds.lastIndexOf("~"));
                this.entity.rejectRouteIds = contractIds.substring(0, contractIds.lastIndexOf("~"));
            }
            else this.entity.rejectRouteIds = contractIds;
        }
        return true;
    }

    private onClickRejectOk() {
        this.isLoading = true;
        this.entity.reworkDescription = this.entity.reworkDescription + " " + this.entity.rejectComments;
        this.entity.mode = "Rework";
        this.service.InsertUpdateData(this.entity, this.controllerName).subscribe(result => {
            this.message = result.json();
            this.disableSaveButton = false;
            if (this.message.status) {
                this.showToastrMessage(this.message.lastUserMessage, '', ToasterType.Success);
            }
            else {
                this.showMessage(this.message.lastUserMessage, UserMessages.showMessageTitle, this.message.userMessages).subscribe(result => {
                    if (result)
                        this.postInsertUpdateGrid();
                });

            }
            this.closeSearch();
            this.postInsertUpdateGrid();
            this.isLoading = false;
        },
            function (error) { this.isLoading = false; });
    }

    private onClickApprove() {
        if (this.validateApproveConditions()) {
            let contractGroupStatusList: Array<string> = new Array();
            let contractGroupApprovalList: Array<string> = new Array();
            let contractGroupUltList: Array<string> = new Array();
            let contractGroupApprovalUltList: Array<string> = new Array();
            this.entity.statusRouteIds = "";
            this.entity.approvalRouteIds = "";
            this.entity.approveUltExcRouteIds = "";
            this.entity.approveUltRouteIds = "";
            this.mySelection.forEach((value, index) => {
                var detail = value as Entity;
                if (index < this.mySelection.length) {
                    if (contractGroupStatusList.indexOf(detail.groupId + "~" + detail.dayId) == -1 && (detail.boldInd == "1" || detail.approvalStatus == "TO REVIEW" || detail.approvalStatus == "IN_REVIEW")) {
                        contractGroupStatusList.push(detail.groupId + "~" + detail.dayId);
                        this.entity.statusRouteIds += detail.routeControlId + "~~";
                    }
                    if (contractGroupApprovalList.indexOf(detail.groupId) == -1 && (detail.boldInd == "1" || (detail.approvalStatus == "TO REVIEW" || detail.approvalStatus == "IN_REVIEW"))) {
                        contractGroupApprovalList.push(detail.groupId);
                        this.entity.approvalRouteIds += detail.routeControlId + "~";
                    }
                    if (contractGroupUltList.indexOf(detail.groupId + "~" + detail.dayId) == -1 && (detail.boldInd == "1" || (detail.approvalStatus == "TO REVIEW" || detail.approvalStatus == "IN_REVIEW"))) {
                        if (detail.amtExeedInd == "1") {
                            contractGroupUltList.push(detail.groupId + "~" + detail.dayId + "~" + "TRUE");
                            if (contractGroupApprovalUltList.indexOf(detail.groupId) == -1 && (detail.boldInd == "1" || (detail.approvalStatus == "TO REVIEW" || detail.approvalStatus == "IN_REVIEW"))) {
                                contractGroupApprovalUltList.push(detail.groupId);
                                this.entity.approveUltExcRouteIds += detail.routeControlId + "~";
                            }
                        }
                    }
                    if (contractGroupUltList.indexOf(detail.groupId + "~" + detail.dayId) == -1 && (detail.boldInd == "1" || (detail.approvalStatus == "TO REVIEW" || detail.approvalStatus == "IN_REVIEW"))) {
                        if (detail.amtExeedInd == "0") {
                            contractGroupUltList.push(detail.groupId + "~" + detail.dayId + "~" + "FALSE");
                            if (!contractGroupApprovalUltList.push(detail.groupId) && (detail.boldInd == "1" || (detail.approvalStatus == "TO REVIEW" || detail.approvalStatus == "IN_REVIEW"))) {
                                contractGroupApprovalUltList.push(detail.groupId);
                                this.entity.approveUltRouteIds += detail.routeControlId + "~";
                            }
                        }
                    }
                }
            });
            this.entity.approvalRouteIds = this.entity.approvalRouteIds.substring(0, this.entity.approvalRouteIds.lastIndexOf("~"));

            contractGroupStatusList.forEach((value, index) => {
                if (index < contractGroupStatusList.length) {
                    if (contractGroupUltList.indexOf(value + "~" + "TRUE") != -1)
                        this.entity.panelIndicator = true;
                }
            });
            if (this.entity.panelIndicator) {
                this.entity.autoCompleteItemData = "ULT_EXCEED_RSN";
                this.fillAutocomplete();
                this.openApprovePanel = true;
            }
            else {
                this.entity.mode = "Approve";
                this.isLoading = true;
                this.service.InsertUpdateData(this.entity, this.controllerName).subscribe(result => {
                    this.message = result.json();
                    this.disableSaveButton = false;
                    if (this.message.status) {
                        this.showToastrMessage(this.message.lastUserMessage, '', ToasterType.Success);
                        this.postInsertUpdateGrid();
                    }
                    else
                        this.showMessage(this.message.lastUserMessage, UserMessages.showMessageTitle, this.message.userMessages).subscribe(result => {
                            if (result)
                                this.postInsertUpdateGrid();
                        });
                    this.isLoading = false;
                },
                    function (error) { this.isLoading = false; });
            }
        }
    }

    private validateApproveConditions(): boolean {
        let uniqueGroupIds = [];
        if (this.mySelection && this.mySelection.length > 0) {
            this.mySelection.forEach((value, index) => {
                var detail = value as Entity;
                if (index < this.mySelection.length && (uniqueGroupIds.length == 0 || !uniqueGroupIds.find(i => i == detail.groupId))) {
                    uniqueGroupIds.push(detail.groupId);
                }
            });
        }
        var selectionResult: any = this.mySelection;
        for (let i = 0; i < uniqueGroupIds.length; i++) {
            let totalGridRecords = (this.GridResult.filter((item) => (item.groupId == uniqueGroupIds[i]))).length;
            let selectedRecords = (selectionResult.filter((item) => (item.groupId == uniqueGroupIds[i]))).length;
            if (totalGridRecords != selectedRecords) {
                this.showMessage("Please select all the contracts within the contract group for approval to proceed");
                return false;
            }
        }
        return true;
    }

    private onClickApproveOk() {
        this.isLoading = true;
        this.entity.mode = "ApproveUltimates";
        this.service.InsertUpdateData(this.entity, this.controllerName).subscribe(result => {
            this.message = result.json();
            this.disableSaveButton = false;
            if (this.message.status) {
                this.showToastrMessage(this.message.lastUserMessage, '', ToasterType.Success);
            }
            else {
                this.showMessage(this.message.lastUserMessage, UserMessages.showMessageTitle, this.message.userMessages).subscribe(result => {
                    if (result)
                        this.postInsertUpdateGrid();
                });

            }
            this.closeSearch();
            this.postInsertUpdateGrid();
            this.isLoading = false;
        },
            function (error) { this.isLoading = false; });
    }

    private onLinkItemClicked(e) {
        var hgt = 400;
        var wdt = 980;
        if (e.column == "participant") {
            this.isLoading = true;
            this.participantName = e.dataItem.participant;
            this.service.GetData({ payeeId: e.dataItem.payeeId, groupId: e.dataItem.groupId, dayId: e.dataItem.dayId }, "SharedServices", "GetParticipantPDFList").subscribe(result => {
                if (result.json().message.status) {
                    this.pdfResult = result.json().entityList;
                    if (this.pdfResult)
                        if (this.pdfResult.length > 1) {
                            this.openMultiplePayees = true;
                            this.payeeGridData = { data: this.pdfResult, total: this.pdfResult.length };
                        }
                        else
                            this.downLoadFile(this.pdfResult[0].finalPackageFileName, "ContractPackagePath");
                    else
                        this.showMessage("The PDF statement package is not available!");
                }
                else
                    this.showMessage(result.json().message.lastUserMessage, UserMessages.showMessageTitle, result.json().message.userMessages);
                this.isLoading = false;
            }, errData => { this.isLoading = false; });
        }
        if (e.column == "history") {
            this.isLoading = true;
            var winLeft = (screen.width - wdt) / 2;
            var winTop = (screen.height - hgt) / 2;
            window.open(this.appsettingsData.ssrsReportSetting.ssrsReportServerUrl + this.appsettingsData.database.databaseName + "%2fParticipations% 2fApproval+ History+Report&Pgroupid=" + e.dataItem.groupId + "&Pdayid=" + e.dataItem.dayId, "rpt", 'dependent=yes, alwaysRaised=yes, height=' + hgt + ', location=no, menubar=no, resizable=yes, scrollbars=yes, titlebar=no, toolbar=no, width=' + wdt + ', top=' + winTop + ', left=' + winLeft)
            this.isLoading = false;
        }
        if (e.column == "view") {
            this.isLoading = true;
            this.openCommentsPanel = true;
            this.service.SearchData({ groupId: e.dataItem.groupId, dayId: e.dataItem.dayId, mode: "Comments" }, this.controllerName).subscribe(result => {
                if (result.json().message.status) {
                    this.openCommentsPanel = true;
                    this.customGridResult = result.json().entityList;
                    this.customGridData = { data: this.customGridResult, total: this.customGridResult.length };
                }
                else {
                    this.showMessage(result.json().message.lastUserMessage, UserMessages.showMessageTitle, result.json().message.userMessages);
                    this.customGridData = { data: this.entity, total: 0 };
                }
                this.resizeFlyOffSearch(30, this.renderer);
                this.isLoading = false;
            }, errData => { this.isLoading = false; });
        }
        if (e.column == "asrpassfail") {
            if (e.column == "asrpassfail" && e.dataItem.asrpassfail != 'N/A') {
                this.isLoading = true;
                this.downloadS3File(e.dataItem.asrEmailFileName, "asr_mail_save_location");
                this.isLoading = false;
            }
        }
    }

    private onFileClicked(e) {
        this.downLoadFile(e.dataItem.finalPackageFileName, "ContractPackagePath");
    }

    public postInsertUpdateGrid() {
        this.entity.mode = "SummaryList";
        this.getGridData(this.entity);
    }

    private closeSearch() {
        this.openRejectPanel = false;
        this.openApprovePanel = false;
        this.openCommentsPanel = false;
        this.openMultiplePayees = false;
        this.entity.selectedReason = null;
        this.entity.reasonCode = null;
        this.entity.rejectComments = null;
        this.entity.approveComments = null;
        this.customGridData = null;
        this.reasonList = null;
        this.entity.autoCompleteItemData = null;
    }

    GridModel = [
        { field: 'contractGroupDesc', title: 'Contract Group', width: 250, filterable: true },
        { field: 'participant', title: 'Participant', width: 200, filterable: true, template: '<a href="javascript:void(0)" (click)="onLinkClicked(dataItem)">{{dataItem.participant}}</a>' },
        { field: 'dayIdFormtted', title: 'Period End', width: 70, filterable: true },
        { field: 'dueDate', title: 'Due Date', width: 70, filterable: true },
        { field: 'currentPayment', title: 'Current Participation', width: 100, filterable: true, alignment: 'text-right' },
        { field: 'participations', title: 'ITD Participation', width: 90, filterable: true, alignment: 'text-right' },
        { field: 'ultimates', title: 'Ultimates', width: 100, filterable: true, alignment: 'text-right' },
        { field: 'asrRule9PassFail', title: 'Historic Payment Check', width: 120, filterable: true },
        // { field: 'asrpassfail', title: 'ASR Status', width: 100, filterable: false, template: '<a href="javascript:void(0)" (click)="onLinkClicked(dataItem)">{{dataItem.asrpassfail}}</a>' },
        //{ field: 'asrpassfail', title: 'ASR Status', width: 100, filterable: false },  // template: '<a href="javascript:void(0)" (click)="onLinkClicked(dataItem)">{{dataItem.asrpassfail}}</a>' },
        { field: 'asrpassfail', title: 'ASR Status', width: 100, filterable: false, template: '<a href="javascript:void(0)" (click) = "onLinkClicked(dataItem)">{{dataItem.asrpassfail}}</a>' },
        { field: 'view', title: 'Comments', width: 100, filterable: true, template: '<a href="javascript:void(0)" (click)="onLinkClicked(dataItem)">{{dataItem.view}}</a>' }];

    SubGridModel = [
        { field: 'stmtDesc', title: 'Summary', width: 55, filterable: true },
        { field: 'productTitle', title: 'Product Title', width: 260, filterable: true },
        { field: 'currentParticipation', title: 'Current Participation', width: 60, filterable: true, alignment: 'text-right' },
        { field: 'itdParticipation', title: 'ITD Participation', width: 55, filterable: true, alignment: 'text-right' },
        { field: 'amount', title: 'Amount', width: 175, filterable: true, alignment: 'text-right' }];

    CustomGridModel = [
        { field: 'createdDate', title: 'Created Date', width: 100, filterable: true },
        { field: 'createdby', title: 'Created By', width: 100, filterable: true },
        { field: 'status', title: 'Reason', width: 100, filterable: true },
        { field: 'commentDescription', title: 'Comments', width: 100, filterable: true }];

    payeeGridModel = [
        { field: 'payeeName', title: 'Payee Name', width: 150, filterable: true },
        { field: 'finalPackageFileName', title: 'File Name', width: 150, filterable: true, template: '<a href="javascript:void(0)" (click)="onLinkClicked(dataItem)">{{dataItem.finalPackageFileName}}</a>' },
    ];
}

class Entity {
    selectedReason: string;
    reasonCode: number;
    boldInd: string;
    approvalStatus: string;
    groupId: string;
    rejectComments: string;
    approveComments: string;
    dayId: number;
    commentDescription: string;
    ultimates: any;
    asrRule9CyclePercentageMax: any;
    asrRule9PassFail: any;
    asrEmailFileName: string;
    asrpassfail: string;
    status: string;
    stmtDesc: string;
    createdby: string;
    createdDate: string;
    mode: string;
    history: string;
    view: string;
    subGridData: any;
    currentPayment: any;
    participations: any;
    amount: any;
    routeControlId: number;
    reworkDescription: string;
    participant: string;
    amtExeedInd: string;
    checkIndicator: Boolean = false;
    autoCompleteItemData: string;
    approveUltExcRouteIds: string;
    approveUltRouteIds: string;
    statusRouteIds: string;
    approvalRouteIds: string;
    panelIndicator: Boolean = false;
    rejectRouteIds: string;
}
