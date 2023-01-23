import { Component, ViewContainerRef, NgZone, ViewChild, ElementRef, Renderer2 } from '../../angular.component';
import { Router } from '@angular/router';
import { BaseComponent, ItemData } from '../../common/base.component';
import { ParisDBService, AuthenticationService } from '../../../../providers/providers.component';
import { GlobalSettings } from '../../../config/global-settings';
import { DialogService, CheckableSettings, SelectableSettings } from "../../kendo.component";
import { ToastsManager, ToastOptions } from 'ng2-toastr/ng2-toastr';
import { ToasterType, UserMessages, AppsettingsModel, KeyCodes, } from '../../common/constants';
import { BaseTreeComponent, SelectedNode } from '../../common/basetree.component';
import { forkJoin } from "rxjs/observable/forkJoin";
import { MenuItems } from "../../common/contextmenu.component";
import { MinusSignToParens } from '../../common/custompipe';
import { HostListener } from '@angular/core';

@Component({
    selector: 'setupcontractadjustmentreport',
    templateUrl: './setupcontractadjustmentreport.component.html',
    host: { '(window:resize)': 'onWindowResizer($event)' }
})

export class SetupContractAdjustmentReportComponent extends BaseTreeComponent {
    private isContractGroupSearch: Boolean;
    private isAdjustmentReport: Boolean;
    private isDocumentSelection: Boolean;
    private selectedContractGroup: any;
    private selectedTreeNodeData: any;
    private isOpenedDrillDownDlg: boolean = false;
    private isReport: boolean = false;
    private dialogTitle: string = '';
    private reportData: any;
    private periodEnding: string = '';
    private reportCaption: string;
    private fileName: string = '';
    private numberOfAdjustments: number;
    private headerData: any;
    private displayNodeDefault: number = 12;
    @ViewChild('pdf') pdf;
    private setupAdjustmentStmtEntity: SetupAdjustmentStmtEntity;
    private setupAdjustmentReportEntity: SetupAdjustmentReportEntity;
    private appsettingsData = new AppsettingsModel();
    private DisplayData: Array<{ itemValue: number, itemData: string }> =
    [{ itemValue: 1, itemData: '1' },
    { itemValue: 3, itemData: '3' },
    { itemValue: 6, itemData: '6' },
    { itemValue: 12, itemData: '12' },
    { itemValue: 24, itemData: '24' },
    { itemValue: 0, itemData: 'All' }];

    public checkableSetting: CheckableSettings = {
        checkChildren: false,
        enabled: false,
        checkParents: false
    }
    private calledFrom: string;
    private dayDate: string;
    public dynamicHeight;
    @ViewChild('topResultCtrlDlg') topResultCtrlDlgElementView: ElementRef;

    constructor(public _router: Router, public aservice: AuthenticationService, public _message: DialogService, public toastr: ToastsManager, public vcr: ViewContainerRef, public toastrOptions: ToastOptions, private globalSettings: GlobalSettings, public service: ParisDBService, private zone: NgZone, private renderer: Renderer2) {
        super(_router, aservice, _message, toastr, vcr, toastrOptions, service);
        this.treeEntity = new TreeEntity();
        this.entity = new Entity();
        this.setupAdjustmentStmtEntity = new SetupAdjustmentStmtEntity();
        this.setupAdjustmentReportEntity = new SetupAdjustmentReportEntity();
        this.selectedMenuValue = '/participation/setup-contract-adjustment-report';
        this.controllerName = "SetupAdjustmentReport";
        this.treeconfig.screenName = "Adjustment Report";
        this.menuItems = [{ displayName: 'Recreate Excel', index: 1, isEnable: true, shortCutKey: 'Alt + E' },
        { displayName: 'Drill Down', index: 2, isEnable: true, shortCutKey: 'Alt + O' },
        { displayName: 'Comments', index: 3, isEnable: true, shortCutKey: 'Alt + M' },
        { displayName: 'Abstract', index: 4, isEnable: true },
        { displayName: 'Document Selection', index: 5, isEnable: true },
        { displayName: 'View', index: 6, isEnable: true }];
    }

    ngOnInit() {
        this.overrideActualAccessControl(false, true, true);
        this.setWindowAccessId(this.globalSettings);
        this.onDisplayChange(this.displayNodeDefault);
        if (this.currenturl == "/participation/stmt-view-print") {
            if (localStorage.getItem("selectedContractGroup")) {
                this.searchModel = JSON.parse(localStorage.getItem("selectedContractGroup"));
                this.searchModel.contractGroupHeader = this.searchModel.contractGroupName;
                this.searchModel.myIndex = null;
                this.searchModel.groupId ? this.retrieve() : this.isAdjustmentReport = true;
            }
            else {
                this.searchModel = [];
                this.searchModel.contractGroupName = null;
                this.isAdjustmentReport = true;
            }
        }
        else if (localStorage.getItem("batchReqListQueueAdjRptMetadata")) {
            this.searchModel = JSON.parse(localStorage.getItem("batchReqListQueueAdjRptMetadata"));
            this.searchModel.contractGroupHeader = this.searchModel.contractGroupName;
            localStorage.removeItem("batchReqListQueueAdjRptMetadata");
            localStorage.removeItem("adjustmentReportMetadata");
            localStorage.removeItem("setupAdjustmentReportCalledFromMetaData");
            this.searchModel.myIndex = null;
            this.retrieve();
        }
        else if (localStorage.getItem("setupAdjustmentReportCalledFromMetaData")) {
            let metaData = JSON.parse(localStorage.getItem("setupAdjustmentReportCalledFromMetaData"));
            this.calledFrom = metaData.calledFrom;
            this.dayDate = metaData.dayDate;
            localStorage.removeItem("setupAdjustmentReportCalledFromMetaData");
            this.searchModel = JSON.parse(localStorage.getItem("selectedContractGroup"));
            this.searchModel.contractGroupHeader = this.searchModel.contractGroupName;
        }
        else if (localStorage.getItem("adjustmentReportMetadata")) {
            this.searchModel = JSON.parse(localStorage.getItem("adjustmentReportMetadata"));
            this.searchModel.contractGroupHeader = this.searchModel.contractGroupName;
            this.searchModel.myIndex = null;
            this.retrieve();
        }
        else if (localStorage.getItem("selectedContractGroup")) {
            this.searchModel = JSON.parse(localStorage.getItem("selectedContractGroup"));
            this.searchModel.myIndex = null;
            this.searchModel.contractGroupHeader = this.searchModel.contractGroupName;
        }
        else {
            this.isLoading = false;
            this.globalSettings.currentScreen.routelink = "/participation/setup-contract";
            this.navigateToParentChildPage(this.globalSettings, this.zone);
        }
        if (localStorage.getItem("setupStmtToAdjustmentReportMetadata")) {
            this.calledFrom = JSON.parse(localStorage.getItem("setupStmtToAdjustmentReportMetadata")).calledFrom;
            localStorage.removeItem("setupStmtToAdjustmentReportMetadata");
        }
        this.service.GetDatafromJSONFile("ClientConfiguration").subscribe(result => {
            this.appsettingsData = result.json();
        }, errData => { });
    }

    ngDoCheck() {
        this.zone.runOutsideAngular(() => {
            this.SetSpliterHeight(window.innerHeight - 10);
            this.windowCurrentHeight = window.innerHeight;
            this.treeViewHeight = this.setTreeViewHeight(70);
            this.resizeReleaseFlyOffSearch(155, this.renderer);
        });
    }
    ngOnDestroy() {
        this.globalSettings.isSearchReset = false;
        this.selectedMenuItem.menuItem.displayName = "";
    }

    ngAfterViewInit() {
        this.resizeReleaseFlyOffSearch(155, this.renderer);
    }

    private onWindowResizer(e) {
        this.resizeReleaseFlyOffSearch(155, this.renderer);
    }

    private resizeReleaseFlyOffSearch(extraPadd, render) {
        setTimeout(() => {
            if (this.topResultCtrlDlgElementView != undefined) {
                const prntH = render.parentNode(this.topResultCtrlDlgElementView.nativeElement);
                this.dynamicHeight = prntH.offsetHeight - (this.topResultCtrlDlgElementView.nativeElement.offsetHeight + extraPadd);
            }
        }, 1000);
    }

    private onClickBack() {
        if (this.calledFrom == 'setupAdjustment') {
            this.globalSettings.currentScreen.routelink = "/participation/setup-adjustments";
            this.navigateToParentChildPage(this.globalSettings, this.zone);
        }
        else {
            if (this.calledFrom == '/participation/setup-stmt') {
                this.globalSettings.currentScreen.routelink = "/participation/setup-stmt";
                this.navigateToParentChildPage(this.globalSettings, this.zone);
            }
            else {
                this.globalSettings.currentScreen.routelink = "/participation/setup-contract";
                this.navigateToParentChildPage(this.globalSettings, this.zone);
            }
        }
    }

    private onClicKOkAdjustmentReport(e) {
        this.setupAdjustmentStmtEntity.groupId = this.searchModel.groupId;
        this.setupAdjustmentStmtEntity.contractId = e.contractValue;
        this.setupAdjustmentStmtEntity.stmtId = e.obligationValue;
        this.setupAdjustmentStmtEntity.periodEndDate = e.periodEnding;
        this.setupAdjustmentStmtEntity.currentAdjustmentIndicator = e.currentAdjustments;
        this.setupAdjustmentStmtEntity.calcStmtId = e.viewImmediate;
        this.setupAdjustmentStmtEntity.excludeExpired = e.excludeExpired;
        this.setupAdjustmentStmtEntity.fromCalc = null;
        this.setupAdjustmentStmtEntity.calcReasonCode = null;
        this.updateAdjustmentReport();
    }

    private updateAdjustmentReport() {
        this.isLoading = true;
        this.service.PostData(this.setupAdjustmentStmtEntity, this.controllerName, "UpdateStmtAdjutmentReport").subscribe(result => {
            this.message = result.json();
            if (this.message.status) {
                this.searchModel.myIndex = null;
                this.retrieve();
            }
            else {
                this.isLoading = false;
                this.showMessage(this.message.lastUserMessage, UserMessages.showMessageTitle, this.message.userMessages);
            }
        }, errData => { this.isLoading = false });
    }

    private retrieve() {
        localStorage.setItem("adjustmentReportMetadata", JSON.stringify({ "contractGroupName": this.searchModel.contractGroupName, "groupId": this.searchModel.groupId, "dayId": this.searchModel.dayId }));
        this.isAdjustmentReport = true;
        this.GetTreeData({ "groupId": this.searchModel.groupId, "dayId": this.searchModel.dayId, "printIndicator": this.entity.print, "runDate": this.entity.runDate, "period": this.entity.displayValue });
    }

    public postGetTreeData() {
        if (this.treeEntity.treeNodes && !this.treeEntity.treeNodes[0].childNodes)
            this.treeEntity.treeNodes[0].nodeDescription = "No Period End Dates found";
        this.onTreeNodeExpand(true);
    }

    private getAdjustmentReport() {
        this.reportCaption = this.setupAdjustmentReportEntity.adjustmentType.substring(this.setupAdjustmentReportEntity.adjustmentType.length - 1) == "D" ? "Data Staging Adjustments (excluding Home Video) Report" : "Statement Level Adjustments (excluding Home Video) Report";
        this.isLoading = true;
        this.service.GetData({
            stmtId: this.setupAdjustmentReportEntity.stmtId, itemCode: this.setupAdjustmentReportEntity.itemCode, dayId: this.setupAdjustmentReportEntity.dayId,
            runDate: this.setupAdjustmentReportEntity.runDate, adjustmentType: this.setupAdjustmentReportEntity.adjustmentType
        },
            this.controllerName, "GetAdjustmentReport").subscribe(result => {
                if (result.json().message.status) {
                    if (result.json().entityList.length > 0) {
                        this.service.GetData({ "contractId": this.setupAdjustmentReportEntity.stmtId, "cGFlag": this.selectedTreeNodeData.flagDescription.indexOf('C') < 0 ? 'S' : 'C' }, "SharedServices", "GetCotractGroupHeader").subscribe(result => {
                            this.isLoading = true;
                            this.headerData = result.json().entity;
                            this.isReport = true;
                            this.isLoading = false;
                        }, errData => { this.isLoading = false });
                        this.numberOfAdjustments = result.json().message.outParam;
                        let minusPipe = new MinusSignToParens();
                        this.reportData = result.json().entityList;
                        this.reportData.forEach(e => {
                            e.no_column_name1 = minusPipe.transform(e.no_column_name1);
                        });
                    }
                    else {
                        this.isLoading = false;
                        this.showMessage("No adjustment results of the type selected.");
                    }
                }
                this.resizeReleaseFlyOffSearch(155, this.renderer);
            }, errData => { this.isLoading = false; });
    }

    private onExportToPdfClick() {
        this.pdf.saveAs(this.fileName + '.pdf');
    }

    private onViewClick() {
        this.checkReportSelection();
        this.setupAdjustmentReportEntity.stmtId = this.selectedTreeNodeData.nodeData;
        this.setupAdjustmentReportEntity.itemCode = this.selectedTreeNodeData.itemCode;
        this.setupAdjustmentReportEntity.dayId = this.selectedTreeNodeData.dayId;
        this.setupAdjustmentReportEntity.runDate = this.selectedTreeNodeData.dateType;
        if (this.selectedTreeNodeData.flagDescription == "FHVAR")
            return;
        else if (this.selectedTreeNodeData.flagDescription == "ADJS" || this.selectedTreeNodeData.flagDescription == "ADJD" || this.selectedTreeNodeData.flagDescription == "ADJHS" || this.selectedTreeNodeData.flagDescription == "ADJHD" || this.selectedTreeNodeData.flagDescription == "D" || this.selectedTreeNodeData.flagDescription == "HVACT")
            this.selectReport();
        else if (this.selectedTreeNodeData.flagDescription == "NADJ")
            this.viewFile(this.selectedTreeNodeData.nodeData, "PARStmtRepPath");
        else if ((this.selectedTreeNodeData.flagDescription == "REP" && this.selectedTreeNodeData.nodeDescription == "Excel Report") ||
            (this.selectedTreeNodeData.flagDescription == "REP" && this.selectedTreeNodeData.nodeDescription == "Recon Flat") ||
            (this.selectedTreeNodeData.flagDescription == "REP" && this.selectedTreeNodeData.nodeDescription == "New Recon RPT-PER") ||
            (this.selectedTreeNodeData.flagDescription == "REP" && this.selectedTreeNodeData.nodeDescription == "Statement Report") ||
            (this.selectedTreeNodeData.flagDescription == "REP" && this.selectedTreeNodeData.nodeDescription == "Participant Excel") ||
            (this.selectedTreeNodeData.flagDescription == "PAYMENTREP") ||
            (this.selectedTreeNodeData.flagDescription == "MLPYMNTREP") ||
            (this.selectedTreeNodeData.flagDescription == "DOCUMENTRE") ||
            (this.selectedTreeNodeData.flagDescription.toUpperCase() == "PR") ||
            (this.selectedTreeNodeData.flagDescription == "PAYLTR") ||
            (this.selectedTreeNodeData.flagDescription == "PDFLTR") ||
            (this.selectedTreeNodeData.flagDescription == "PARPKG") ||
            (this.selectedTreeNodeData.flagDescription == "REP" && this.selectedTreeNodeData.nodeDescription == "Participant PDF")) {
            if (this.selectedTreeNodeData.flagDescription == "PAYMENTREP" || this.selectedTreeNodeData.flagDescription == "DOCUMENTRE" || this.selectedTreeNodeData.flagDescription == "MLPYMNTREP")
                this.viewFile(this.selectedTreeNodeData.nodeData, "PARStmtRepPath");
            else if (this.selectedTreeNodeData.nodeDescription == "Recon Flat")
                this.viewFile(this.selectedTreeNodeData.nodeData + "_a_flat_recon.xlsx", "PARStmtRepPath");
            else if (this.selectedTreeNodeData.flagDescription.toUpperCase() == "PR") {
                if (this.selectedTreeNodeData.contractId != null)
                    this.viewFile(this.selectedTreeNodeData.nodeData, "PARStmtRepPath");
                else {
                    this.showMessage("No Data to view");
                    return;
                }
            }
            else if (this.selectedTreeNodeData.nodeDescription == "Excel Report") {
                if (this.selectedTreeNodeData.newFileFormat == 1)
                    this.viewFile(this.selectedTreeNodeData.nodeData + "_a.xlsx", "PARStmtRepPath");
                else
                    this.viewFile(this.selectedTreeNodeData.nodeData + ".xls", "PARStmtRepPath");
            }
            else if (this.selectedTreeNodeData.nodeDescription == "Statement Report")
                this.viewFile(this.selectedTreeNodeData.nodeData + ".xlsx", "WBPathName");
            else if (this.selectedTreeNodeData.nodeDescription == "Participant Excel")
                this.viewFile(this.selectedTreeNodeData.nodeData + ".xlsx", "WBPtcpntPathName");
            else if (this.selectedTreeNodeData.nodeDescription == "Participant PDF")
                this.viewFile(this.selectedTreeNodeData.nodeData + ".pdf", "WBPtcpntPDFPathName");
            else if (this.selectedTreeNodeData.flagDescription == "PAYLTR")
                this.viewFile(this.selectedTreeNodeData.nodeDescription, "WBPathName");
            else if (this.selectedTreeNodeData.flagDescription == "PDFLTR")
                this.viewFile(this.selectedTreeNodeData.nodeDescription, "AdjustmentreportCLPDF");
            else if (this.selectedTreeNodeData.flagDescription == "PARPKG")
                this.viewFile(this.selectedTreeNodeData.nodeDescription, "ContractPackagePath");
            else if (this.selectedTreeNodeData.flagDescription == "PAYEES" || this.selectedTreeNodeData.flagDescription == "PAYEE") {
                this.selectReport();
            }
        }
        else
            this.selectReport();
    }

    private selectReport() {
        switch (this.selectedTreeNodeData.flagDescription.toUpperCase()) {
            case "ADJS":
            case "ADJD":
                this.fileName = this.selectedTreeNodeData.flagDescription == "ADJD" ? "AdjustmentReport-Staging" : "AdjustmentReport-Statement";
                this.assignTitle("NPPR3160 - Adjustments (excluding Home Video) Report", "../par/parStmtViewAdjRptSel.asp");
                this.setupAdjustmentReportEntity.adjustmentType = this.selectedTreeNodeData.flagDescription.slice(this.selectedTreeNodeData.flagDescription.length - 1, this.selectedTreeNodeData.flagDescription.length);
                this.getAdjustmentReport();
                break;
            case "ADJCS":
            case "ADJCD":
                this.fileName = this.selectedTreeNodeData.flagDescription == "ADJCD" ? "AdjustmentReport-Staging" : "AdjustmentReport-Statement";
                this.assignTitle("NPPR3160 - Adjustments (excluding Home Video) Report", "../par/parStmtViewAdjRptSel.asp");
                this.setupAdjustmentReportEntity.adjustmentType = this.selectedTreeNodeData.flagDescription.slice(this.selectedTreeNodeData.flagDescription.length - 1, this.selectedTreeNodeData.flagDescription.length);
                this.setupAdjustmentReportEntity.itemCode = "XXUSECONTRACTXX";
                this.getAdjustmentReport();
                break;
            case "PAYEES":
                this.createCoverLetter();
                break;
            case "PAYEE":
                this.createCoverLetter();
                break;
        }
    }

    private createCoverLetter() {
        localStorage.setItem("adjustmentReportMetadata", JSON.stringify({ "contractGroupName": this.searchModel.contractGroupName, "groupId": this.searchModel.groupId, "dayId": this.searchModel.dayId, "periodEnding": this.periodEnding }));
        this.isLoading = true;
        this.service.InsertUpdateData({ CalledFrom: "CoverLetterCreate", GroupId: this.searchModel.groupId, DayId: this.searchModel.dayId }, "AdjustmentReportCoverLetter").subscribe(result => {
            this.message = result.json();
            if (this.message.status) {
                this.isLoading = false;
                this.globalSettings.currentScreen.routelink = "/participation/setup-adjustmentsreport-coverletter";
                this.navigateToParentChildPage(this.globalSettings, this.zone);
            }
            else
                this.showMessage(this.message.lastUserMessage, UserMessages.showMessageTitle, this.message.userMessages);
            this.isLoading = false;
        },
            function (error) { this.isLoading = false; });
    }

    private checkReportSelection() {
        if ((this.selectedTreeNodeData.flagDescription != "ADJS") && (this.selectedTreeNodeData.flagDescription != "ADJD") && (this.selectedTreeNodeData.flagDescription != "ADJHS") && (this.selectedTreeNodeData.flagDescription != "ADJHD") && (this.selectedTreeNodeData.flagDescription != "REP")) {
            if (this.selectedTreeNodeData.flagDescription == "") {
                this.showMessage('Please select a report');
                return false;
            }
        }
    }

    public onRecreateExcelDocumentClick() {
        this.isLoading = true;
        this.service.PostData({ groupId: this.searchModel.groupId, dayId: this.selectedTreeNodeData.dayId }, this.controllerName, "RecreateExcelDocumentUpdate").subscribe(result => {
            if (result.json().status) {
                this.showToastrMessage(result.json().lastUserMessage, '', ToasterType.Success);
                this.retrieve();
            }
            else
                this.showMessage(result.json().lastUserMessage, UserMessages.showMessageTitle, result.json().userMessages);
            this.isLoading = false;
        }, errData => { this.isLoading = false });
    }

    public onRecreateExcelStmtClick() {
        this.isLoading = true;
        this.service.GetData({ stmtId: this.selectedTreeNodeData.nodeData, dayId: this.selectedTreeNodeData.dayId }, this.controllerName, "RecreateExcelStmtUpdate").subscribe(result => {
            if (result.json().message.status)
                this.showToastrMessage(result.json().message.lastUserMessage, '', ToasterType.Success);
            else
                this.showMessage(result.json().message.lastUserMessage, UserMessages.showMessageTitle, result.json().message.userMessages);
            this.isLoading = false;
        }, errData => { this.isLoading = false });
    }

    private onclickSaveSuccess(message) {
        if (message.status) {
            this.showToastrMessage(message.lastUserMessage, '', ToasterType.Success);
            this.closeDlg();
        }
        else
            this.showMessage(message.lastUserMessage, UserMessages.showMessageTitle, message.userMessages);
    }

    private onClickReset() {
        this.searchModel.contractGroupHeader = null;
        this.searchModel.contractGroupName = null;
        this.searchModel.groupId = null;
        this.treeEntity = new TreeEntity();
        this.selectedMenuItem.menuItem.displayName == "";
        this.clearNodeSelection();
        this.onDisplayChange(this.displayNodeDefault);
    }

    private onClickSearch() {
        if (this.searchModel.groupId)
            this.retrieve();
        else
            this.showMessage("Please select a Contract Group");
    }

    private openContractGroupFlyoffSearch() {
        this.isContractGroupSearch = true;
        this.dialogTitle = "Select Contract Group";
    }

    private onContractGroupChange(value) {
        this.searchModel.contractGroupName = value === '' ? null : value;
    }

    private onClickContractGroup(e) {
        this.selectedContractGroup = e;
    }

    private ondblClickContractGroup(e) {
        this.searchModel.groupId = e.dataItem.contractGroupId;
        this.searchModel.contractGroupHeader = this.searchModel.contractGroupName = e.dataItem.contractGroupName;
        this.closeDlg();
        this.clearNodeSelection();
        this.onClickSearch();
    }

    private onFlyOffOk() {
        if (!this.selectedContractGroup)
            this.showMessage(UserMessages.okselectRecord);
        else
            this.ondblClickContractGroup(this.selectedContractGroup);
    }

    private closeDlg() {
        this.isContractGroupSearch = false;
        this.dialogTitle = '';
        this.isOpenedDrillDownDlg = false;
        this.isDocumentSelection = false;
        this.isReport = false;
        this.selectedMenuItem.menuItem.displayName == "";
    }

    public postClearFlyOffSearch(source) {
        this.searchModel.contractGroupName = null;
    }

    private onDisplayChange(value) {
        this.clearNodeSelection();
        this.entity.displayValue = value !== "" ? value : null;
        this.entity.selectedDisplayData = value !== "" ? this.getItemData(this.DisplayData, value) : null;
    }

    private onTreeNodeSelect(e) {
        this.periodEnding = e.dataItem.dayId ? e.dataItem.dayId.toString() : null;
        this.periodEnding = this.periodEnding ? this.periodEnding.substring(4, 6) + "/" + this.periodEnding.substring(6, 8) + "/" + this.periodEnding.substring(0, 4) : null;
        if (e.dataItem.nodeParentId == 'RDAT' && e.dataItem.nodeId != 'RDAT' && e.dataItem.nodeId != this.searchModel.contractNumber) {
            this.searchModel.dayId = e.dataItem.dayId;
            this.searchModel.contractNumber = e.dataItem.nodeId;
            this.searchModel.myIndex = e.dataItem.myIndex;
            this.entity.runDate = e.dataItem.dateType;
            this.retrieve();
        }
        this.selectedTreeNodeData = {
            flagDescription: e.dataItem.flagDescription, nodeDescription: e.dataItem.nodeDescription, dayId: e.dataItem.dayId,
            nodeParentId: e.dataItem.nodeParentId, nodeData: e.dataItem.nodeData, contractId: e.dataItem.contractId, nodeFullPath: e.dataItem.nodeFullPath,
            dateType: e.dataItem.dateType, newFileFormat: e.dataItem.newFileFormat
        };
        this.selectedNode = new SelectedNode();
        this.selectedNode.nodeId = e.dataItem.nodeId;
        this.selectedNode.nodeId1 = e.dataItem.nodeId1;
        this.selectedNode.nodeParentId = e.dataItem.nodeParentId;
        this.selectedNode.nodeParentId1 = e.dataItem.nodeParentId1;
        this.selectedNode.nodeType = e.dataItem.nodeType;
        this.selectedNode.nodeDescription = e.dataItem.nodeDescription;
        this.selectedNode.contractNumber = e.dataItem.nodeId;
        this.selectedNode.rootId = e.dataItem.nodeParentId1;
    }

    public onMenuItemClicked(e) {
        this.selectedMenuItem.menuItem.displayName = e.menuItem.displayName;
        this.selectedMenuItem.menuItem.isEnable = this.menuItems.length > 0 ? this.menuItems.find(i => i.displayName == this.selectedMenuItem.menuItem.displayName) ? this.menuItems.find(i => i.displayName == this.selectedMenuItem.menuItem.displayName).isEnable : false : false;
        if (this.selectedMenuItem.menuItem.isEnable)
            switch (e.menuItem.displayName) {
                case "Recreate Excel":
                    if (this.selectedTreeNodeData && (((this.selectedTreeNodeData.flagDescription == 'STMT' && this.selectedTreeNodeData.nodeDescription != 'Statements' && (this.selectedTreeNodeData.nodeParentId.toLowerCase().indexOf("information") > -1 || this.selectedTreeNodeData.nodeParentId.toLowerCase().indexOf("contract test") > -1)) || this.selectedTreeNodeData.flagDescription == "DOCUMENT" || this.selectedTreeNodeData.flagDescription == "DOCUMENTRE")))
                        if (this.selectedTreeNodeData.flagDescription == "DOCUMENT" || this.selectedTreeNodeData.flagDescription == "DOCUMENTRE")
                            this.onRecreateExcelDocumentClick();
                        else
                            this.onRecreateExcelStmtClick();
                    else {
                        this.selectedMenuItem.menuItem.displayName = "";
                        this.showMessage("Please select a  non-obligation statement node for Excel report recreation or Document Selection Version node for Document Selection Worksheet recreation.");
                    }
                    break;
                case "Drill Down":
                    if (this.selectedTreeNodeData && ((this.selectedTreeNodeData.flagDescription == 'STMT' && this.selectedTreeNodeData.nodeData.length > 0))) {
                        this.isOpenedDrillDownDlg = true;
                        this.dialogTitle = e.menuItem.displayName;
                    }
                    else {
                        this.selectedMenuItem.menuItem.displayName = "";
                        this.showMessage("Please select a statement");
                    }
                    break;
                case "Comments":
                    this.globalSettings.currentScreen.routelink = "/participation/setup-contract-comments";
                    this.navigateToParentChildPage(this.globalSettings, this.zone);
                    break;
                case "Abstract":
                    if (this.selectedTreeNodeData && ((this.selectedTreeNodeData.flagDescription == 'CONT' && this.selectedTreeNodeData.contractId > 0)))
                        this.onClickAbstract();
                    else {
                        this.selectedMenuItem.menuItem.displayName = "";
                        this.showMessage("Please select a Contract");
                    }
                    break;
                case "Document Selection":
                    if (this.selectedTreeNodeData && ((this.selectedTreeNodeData.flagDescription == "STMT" && this.selectedTreeNodeData.nodeData))) {
                        this.isDocumentSelection = true;
                        this.dialogTitle = e.menuItem.displayName;
                    }
                    else {
                        this.selectedMenuItem.menuItem.displayName = "";
                        this.showMessage("Please select a statement.");
                        return false;
                    }
                    break;
                case "View":
                    this.selectedMenuItem.menuItem.displayName = "";
                    this.onViewClick();
                    break;
                default: break;
            }
        else
            this.selectedMenuItem.menuItem.displayName = "";
    }

    private onClickAbstract() {
        let abstractResult;
        this.isLoading = true;
        this.service.SearchDataForDetail({ nodeId1: this.selectedTreeNodeData.contractId, nodeType: 'Abstract' }, 'SetupContract').subscribe(result => {
            if (result.json().message.status) {
                abstractResult = result.json().entity;
                if (abstractResult.abstractEntity) {
                    let arrFilePart = abstractResult.abstractEntity.abstractURL.split('/');
                    this.viewFile(arrFilePart[arrFilePart.length - 1], "PARAbstractPdfPath");
                }
                else
                    this.showMessage("An Abstract has not been uploaded for this contract.");
            }
            else
                this.showMessage(result.json().message.lastUserMessage, UserMessages.showMessageTitle, result.json().message.userMessages);
            this.isLoading = false;
        }, errData => { this.isLoading = false; });
    }

    private ondblClickTreeNode(e) {
        this.onTreeNodeSelect(e);
        this.onViewClick();
    }

    private onPrintClick() {
        this.checkReportSelection();
        this.selectReport();
    }

    private onEmailClick() {
        if (this.selectedTreeNodeData.flagDescription == "HVACT") {
            this.checkReportSelection();
            this.selectReport();
        }
    }

    private setNodeColor(e) {
        return e.nodeForeColor = e.dateType == 2 ? 'rgb(0, 0, 255)' : e.dateType == 3 ? 'rgb(58, 124, 175)' : '';
    }

    private onExpandNode(expandedNodes) {
        this.treeEntity.treeNodes.forEach(d => { this.removeChildFromExpand(d, expandedNodes) });
    }

    private removeChildFromExpand(item, expandedNodes) {
        if (item.childNodes && item.childNodes.length > 0) {
            if (expandedNodes.filter(d => d == item.myIndex).length == 0) {
                this.treeEntity.expandedNotReqKeys = [];
                this.getChildNodeId(item);
                this.treeEntity.expandedKeys = this.treeEntity.expandedKeys.filter(x => !this.treeEntity.expandedNotReqKeys.includes(x));
                this.treeEntity.expandedNotReqKeys = [];
            }
            else
                for (var i = 0; i < item.childNodes.length; i++)
                    this.removeChildFromExpand(item.childNodes[i], expandedNodes);
        }
    }

    private getChildNodeId(item) {
        this.treeEntity.expandedNotReqKeys.push(item.myIndex);
        if (item.childNodes && item.childNodes.length > 0)
            item.childNodes.forEach(d => { this.getChildNodeId(d) });
        return;
    }

    private assignTitle(pagetitle, pageSrc) {
    }

    GridModel = [{ field: "stmtItem", title: "Statement Item", width: 7 },
    { field: "detailItem", title: "Detail Item", width: 4 },
    { field: "currentIndicator", title: "Prior / Current", width: 4 },
    { field: "periodFrom", title: "Period From", width: 4 },
    { field: "periodTo", title: "Period To", width: 4 },
    { field: "productTitle", title: "Title", width: 7 },
    { field: "adjustmentComment", title: "Comments", width: 10 },
    { field: "sgenNo", title: "Sgenno", width: 4 },
    { field: "r2mDescription", title: "Market", width: 5 },
    { field: "shortName", title: "Territory", width: 5 },
    { field: "sourceCode", title: "Source", width: 4 },
    { field: "glCode", title: "G/L Account", width: 5 },
    { field: "no_column_name1", title: "Amount", width: 5, align: 'right', },
    { field: "permTemp", title: "T / P", width: 2 },
    { field: "star", title: "*", width: 2 },
    { field: "adjustmentOriginCode", title: "S / D", width: 2 },
    { field: "commonCode", title: "Adjustment Reason", width: 7 },
    { field: "createdby", title: "Created By", width: 4 },
    { field: "createdDate", title: "Created Date", width: 4 }]

    postonClose() {
        this.selectedMenuItem.menuItem.displayName = "";
    }

    @HostListener('window:keydown', ['$event']) handleShortcutKey(evt) {
        if (evt.altKey) {
            if (!evt) evt = event;
            evt.preventDefault();
            if (this.selectedMenuItem.menuItem.displayName == "") {
                switch (evt.keyCode) {
                    case KeyCodes.E:
                        this.selectedMenuItem.menuItem.displayName = "Recreate Excel";
                        this.selectedMenuItem.menuItem.isEnable = this.menuItems.length > 0 ? this.menuItems.find(i => i.displayName == this.selectedMenuItem.menuItem.displayName) ? this.menuItems.find(i => i.displayName == this.selectedMenuItem.menuItem.displayName).isEnable : false : false;
                        this.onMenuItemClicked(this.selectedMenuItem);
                        break;
                    case KeyCodes.O:
                        this.selectedMenuItem.menuItem.displayName = "Drill Down";
                        this.selectedMenuItem.menuItem.isEnable = this.menuItems.length > 0 ? this.menuItems.find(i => i.displayName == this.selectedMenuItem.menuItem.displayName) ? this.menuItems.find(i => i.displayName == this.selectedMenuItem.menuItem.displayName).isEnable : false : false;
                        this.onMenuItemClicked(this.selectedMenuItem);
                        break;
                    case KeyCodes.M:
                        this.selectedMenuItem.menuItem.displayName = "Comments";
                        this.selectedMenuItem.menuItem.isEnable = this.menuItems.length > 0 ? this.menuItems.find(i => i.displayName == this.selectedMenuItem.menuItem.displayName) ? this.menuItems.find(i => i.displayName == this.selectedMenuItem.menuItem.displayName).isEnable : false : false;
                        this.onMenuItemClicked(this.selectedMenuItem);
                        break;
                    default:
                }
            }
        }

    }

    private clearNodeSelection() {
        if (this.searchModel) {
            this.searchModel.dayId = null;
            this.searchModel.contractNumber = null;
            this.searchModel.myIndex = null;
            this.entity.runDate = null;
        }
    }

    private viewFile(fileName, keyName) {
        if (this.appsettingsData.database && this.appsettingsData.viewDocument.documentPath && fileName) {
            let fileFolderPath = '';
            switch (keyName) {
                case "PARStmtRepPath": fileFolderPath = "/par/stmtrep/";
                    break;
                case "WBPathName": fileFolderPath = "/DocsRep/StmtPackage/";
                    break;
                case "WBPtcpntPathName": fileFolderPath = "/DocsRep/StmtPackage_Ptcpnt/";
                    break;
                case "WBPtcpntPDFPathName": fileFolderPath = "/DocsRep/StmtPackage_Ptcpnt/PDF/";
                    break;
                case "AdjustmentreportCLPDF": fileFolderPath = "/DocsRep/StmtPackage/PDF/";
                    break;
                case "ContractPackagePath": fileFolderPath = "/DocsRep/DeliveryPackage/";
                    break;
                case "PARAbstractPdfPath": fileFolderPath = "/par/abstract/";
                    break;
                default: break;
            }
            this.openFile(this.appsettingsData.viewDocument.documentPath + fileFolderPath + fileName);
        }
    }

    openFile(url) {
        var dt = new Date().toString();
        var URLToOpen = url + '?TimeStamp=' + dt;
        window.open(URLToOpen, 'New Window at:' + dt);
    }
}

class Entity {
    selectedDisplayData: string;
    displayValue: number;
    print: boolean = true;
    runDate: string;
}

class TreeEntity {
    expandAllNodes: boolean = true;
    expandedKeys: any[] = [];
    selectedKeys: any[] = [];
    treeNodes: any[];
    selection: SelectableSettings = { mode: 'multiple' };
    expandedNotReqKeys: any[] = [];
}

class SetupAdjustmentReportBase {
    groupId: number;
    contractId: number;
    stmtId: number;
    dayId: number;
}

class SetupAdjustmentStmtEntity extends SetupAdjustmentReportBase {
    periodEndDate: string;
    currentAdjustmentIndicator: boolean;
    calcStmtId: string;
    firstStmtDetail: string;
    excludeExpired: string;
    fromCalc: string;
    calcReasonCode: number;
}

class SetupAdjustmentReportTreeModel {
    period: number;
    child: string;
    parent: string;
    rowDescription: string;
    flagDescription: string;
    dateType: number;
    nodeData: string;
    no_column_name1: number;
    level: string;
    no_column_name2: string;
}

class SetupAdjustmentReportEntity extends SetupAdjustmentReportBase {
    itemCode: string;
    runDate: string;
    adjustmentType: string;
    contract: string;
    obligation: string;
}