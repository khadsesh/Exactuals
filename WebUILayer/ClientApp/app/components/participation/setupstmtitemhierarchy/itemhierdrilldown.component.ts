import { Component, ViewContainerRef, NgZone, Router, ViewChild } from '../../angular.component';
import { DialogService } from '../../kendo.component';
import { BaseComponent } from '../../common/base.component';
import { ParisDBService, AuthenticationService } from '../../../../providers/providers.component';
import { GlobalSettings } from '../../../config/global-settings';
import { ToastsManager, ToastOptions } from 'ng2-toastr/ng2-toastr';
import { forkJoin } from 'rxjs/observable/forkJoin';
import { UserMessages, ToasterType } from '../../common/constants';

@Component({
    selector: 'setupstmtItemHier-drilldown',
    templateUrl: './itemhierdrilldown.component.html',
    host: { '(window:resize)': 'onWindowResize($event)' }
})

export class ItemHierDrillDownComponent extends BaseComponent {
    @ViewChild('pdf') pdf;
    @ViewChild('extractoutput') extractoutput;
    @ViewChild('extractdetailoutput') extractdetailoutput;
    private extractIndicator: boolean = false;
    public amtFieldsIds = [2];
    public customAmtFieldsIds = [7];

    constructor(public _router: Router, public aservice: AuthenticationService, public _message: DialogService, public toastr: ToastsManager, public vcr: ViewContainerRef, public toastrOptions: ToastOptions, private zone: NgZone, private globalSettings: GlobalSettings, public service: ParisDBService) {
        super(_router, aservice, _message, toastr, vcr, toastrOptions, service);
        this.isLoading = true;
        this.entity = new Entity();
        this.selectedMenuValue = '/participation/setup-stmt-itemsnapshot';
    }

    ngOnInit() {
        this.setEntity();
        this.overrideActualAccessControl(true, true, true);
        this.setWindowAccessId(this.globalSettings);
        this.retrieveData();
    }

    ngDoCheck() {
        this.SetSpliterHeight(window.innerHeight - this.naturalSrce);
        this.windowCurrentHeight = window.innerHeight;
        this.config.height = this.setGridViewHeight(50);
    }

    private getNaturalSourceHeight(e) {
        this.naturalSrce = e;
    }

    private setEntity() {
        let selectedNode = localStorage.getItem("selectedSetupStmtItemHierarchy") ? JSON.parse(localStorage.getItem("selectedSetupStmtItemHierarchy")) : null;
        let selectedSetupStmtNode = localStorage.getItem("selectedSetupStmtNode") ? JSON.parse(localStorage.getItem("selectedSetupStmtNode")) : null;
        let selectedContractGroup = localStorage.getItem("selectedContractGroup") ? JSON.parse(localStorage.getItem("selectedContractGroup")) : null;
        this.entity.statementId = selectedSetupStmtNode.rootId;
        this.entity.nodeType = selectedNode.nodeType;
        this.entity.nodeId1 = this.entity.currentPath = this.entity.fullPath = ((selectedNode.nodeParentId == "CONTITM" || selectedNode.nodeParentId == "CONSITM") ? selectedNode.nodeId1 : selectedNode.nodeParentId);
        this.entity.contractGroupName = selectedContractGroup.contractGroupName;
        this.entity.obligationNumber = selectedContractGroup.contractNumber;
        this.entity.parJobCategoryDesc = selectedContractGroup.parJobCategoryDesc;
        this.entity.stakeHolderName = selectedContractGroup.stakeHolderName;
    }

    private retrieveData() {
        this.isLoading = true;
        forkJoin([this.service.SearchDataForDetail({ statementId: this.entity.statementId, itemCode: this.entity.nodeId1, dayId: this.entity.dayId, nodeType: "DrillDownHeader" }, this.controllerName),
        this.service.SearchDataForDetail({ statementId: this.entity.statementId, itemCode: this.entity.nodeId1, dayId: this.entity.dayId, nodeType: "DrillDownDetail" }, this.controllerName)]).subscribe(results => {
            this.bindHeaderRecord(results[0]);
            this.bindDetailRecord(results[1]);
            this.isLoading = false;
        }, errData => { this.isLoading = false });
    }

    private bindHeaderRecord(result) {
        if (result.json().message.status)
            this.entity.itemHierDrillDownHeaderEntity = result.json().entity.itemHierDrillDownHeaderEntity[0];
        else
            this.showMessage(result.json().message.lastUserMessage, UserMessages.showMessageTitle, result.json().message.userMessages);
    }

    private bindDetailRecord(result) {
        this.GridResult = null;
        this.gridData = null;
        this.selectedRow = null;
        this.highlightedRows = [];
        if (result.json().message.status) {
            this.GridResult = this.extractIndicator ? result.json().entity.itemHierDrillDownExtractEntity : result.json().entity.itemHierDrillDownDetailEntity;
            this.loadData();
        }
        else {
            this.showMessage(result.json().message.lastUserMessage, UserMessages.showMessageTitle, result.json().message.userMessages);
            this.loadData();
        }
    }

    public onSelectGridRow(e) {
        this.selectedRow = e.dataItem;
        this.entity.itemHierDrillDownDetailEntity.itemType = e.dataItem.itemType;
        this.entity.itemHierDrillDownDetailEntity.itemCode = e.dataItem.itemCode;
    }

    public onDoubleClickGridRow(e) {
        this.selectedRow = e.dataItem;
        this.entity.itemHierDrillDownDetailEntity.itemType = e.dataItem.itemType;
        this.entity.itemHierDrillDownDetailEntity.itemCode = e.dataItem.itemCode;
    }

    private onClickDrillDown() {
        if (this.selectedRow != null) {
            if (this.entity.itemHierDrillDownDetailEntity.itemType && (this.entity.itemHierDrillDownDetailEntity.itemType == "CONTRACT" || this.entity.itemHierDrillDownDetailEntity.itemType.indexOf("CONSTANT") > -1)) {
                this.entity.itemPath.push(this.entity.nodeId1);
                this.entity.currentPath = this.entity.nodeId1 = this.entity.itemHierDrillDownDetailEntity.itemCode;
                this.entity.fullPath = '';
                this.entity.itemPath.forEach((d) => { this.entity.fullPath = this.entity.fullPath + d + '-->' });
                this.entity.fullPath = this.entity.fullPath + this.entity.currentPath;
                this.retrieveData();
            }
            else {
                if (this.entity.itemHierDrillDownDetailEntity.itemType == "GLMAPPING" || this.entity.itemHierDrillDownDetailEntity.itemType == "HVROYALTY") {
                    this.entity.nodeId1 = this.entity.itemHierDrillDownDetailEntity.itemCode;
                    this.entity.fullPath = '';
                    this.entity.itemPath.forEach((d) => { this.entity.fullPath = this.entity.fullPath + d + '|' });
                    this.entity.fullPath = this.entity.fullPath + this.entity.currentPath + '|'
                    if (this.entity.dayId > 0) {
                        this.extractIndicator = true;
                        this.isLoading = true;
                        forkJoin([this.service.SearchDataForDetail({ statementId: this.entity.statementId, itemCode: this.entity.nodeId1, dayId: this.entity.dayId, nodeType: "DrillDownHeader" }, this.controllerName),
                        this.service.SearchDataForDetail({ statementId: this.entity.statementId, itemPath: this.entity.fullPath, itemCode: this.entity.nodeId1, dayId: this.entity.dayId, extractIndicator: 'D', nodeType: "DrillDownExtract" }, this.controllerName)]).subscribe(results => {
                            this.bindHeaderRecord(results[0]);
                            this.bindDetailRecord(results[1]);
                            this.isLoading = false;
                        }, errData => { this.isLoading = false });
                    }
                    else
                        this.showMessage("Cannot see 'Sum Table Detail' when there is no period end date available. Please try from NPPS3500 - Report Hierarchy window");
                }
                else
                    this.showMessage("Please select one among Contract/Constant/GL/Homevideo Royalty item to Drilldown");
            }
        }
        else
            this.showMessage("Please select one among Contract/Constant/GL/Homevideo Royalty item to Drilldown");
    }

    private onClickBack() {
        if (this.extractIndicator) {
            this.entity.nodeId1 = this.entity.currentPath;
            this.entity.fullPath = '';
            this.entity.itemPath.forEach((d) => { this.entity.fullPath = this.entity.fullPath + d + '-->' });
            this.entity.fullPath = this.entity.fullPath + this.entity.currentPath;
            this.retrieveData();
            this.extractIndicator = false;
        }
        else {
            this.globalSettings.currentScreen.routelink = "/participation/setup-stmt-itemhierarchy";
            this.navigateToParentChildPage(this.globalSettings, this.zone);
        }
    }

    private onClickReport() {
        this.pdf.saveAs('DrillDown.pdf');
    }

    private onClickPathLink(value) {
        this.entity.currentPath = this.entity.nodeId1 = value;
        this.entity.itemPath.length = this.entity.itemPath.indexOf(value);
        this.entity.fullPath = '';
        this.entity.itemPath.forEach((d) => { this.entity.fullPath = this.entity.fullPath + d + '-->' });
        this.entity.fullPath = this.entity.fullPath + this.entity.currentPath;
        this.retrieveData();
    }

    private onClickExtract() {
        this.isLoading = true;
        this.service.SearchDataForDetail({ statementId: this.entity.statementId, itemPath: this.entity.fullPath, itemCode: this.entity.nodeId1, dayId: this.entity.dayId, extractIndicator: 'E', nodeType: "DrillDownExtract" }, this.controllerName).subscribe(result => {
            if (result.json().message.status) {
                this.entity.itemHierDrillDownExtractEntity = result.json().entity.itemHierDrillDownExtractEntity;
                this.showToastrMessage("Record Updated Successfully", '', ToasterType.Success);
                setTimeout(() => { this.extractoutput.save(); });
            }
            else
                this.showMessage(result.json().message.lastUserMessage, UserMessages.showMessageTitle, result.json().message.userMessages);
            this.isLoading = false;
        }, function (error) { this.isLoading = false; });
    }

    private onClickExtractDetail() {
        this.isLoading = true;
        this.service.SearchDataForDetail({ statementId: this.entity.statementId, itemPath: this.entity.fullPath, itemCode: this.entity.nodeId1, dayId: this.entity.dayId, extractIndicator: 'E', nodeType: "DrillDownExtract" }, this.controllerName).subscribe(result => {
            if (result.json().message.status) {
                this.entity.itemHierDrillDownExtractEntity = result.json().entity.itemHierDrillDownExtractEntity;
                this.showToastrMessage("Record Updated Successfully", '', ToasterType.Success);
                this.service.SearchDataForDetail({ statementId: this.entity.statementId, itemPath: this.entity.fullPath, itemCode: this.entity.nodeId1, dayId: this.entity.dayId, nodeType: "DrillDownExtractDetail" }, this.controllerName).subscribe(resultDetail => {
                    if (resultDetail.json().message.status) {
                        this.entity.itemHierDrillDownExtractDetailEntity = resultDetail.json().entity.itemHierDrillDownExtractDetailEntity;
                        setTimeout(() => { this.extractdetailoutput.save(); });
                    }
                    else
                        this.showMessage(resultDetail.json().message.lastUserMessage, UserMessages.showMessageTitle, resultDetail.json().message.userMessages);
                }, function (error) { this.isLoading = false; });
            }
            else
                this.showMessage(result.json().message.lastUserMessage, UserMessages.showMessageTitle, result.json().message.userMessages);
            this.isLoading = false;
        }, function (error) { this.isLoading = false; });
    }

    GridModel = [{ field: 'itemType', title: 'Item Type', width: 80, filterable: true },
    { field: 'itemCode', title: 'Item', width: 140, filterable: true },
    { field: 'itemValue', title: 'Value', width: 50, filterable: true, format: "#,0.00;(#,0.00)", filter: 'numeric', alignment: 'text-right' },
    { field: 'itemDescription', title: 'Description', width: 300, filterable: true },
    { field: 'sort', title: 'sort', width: 100, filterable: true, hidden: true }]

    ExtractGridModel = [{ field: 'productTitle_1', title: 'Product Title', width: 50, filterable: true, hidden: true },
    { field: 'itemType', title: 'Item Type', width: 50, filterable: true, hidden: true },
    { field: 'itemCode', title: 'Item', width: 20, filterable: true },
    { field: 'sourceCode', title: 'Source', width: 60, filterable: true },
    { field: 'glCode', title: 'glCode', width: 100, filterable: true, hidden: true },
    { field: 'territoryDescription', title: 'Territory', width: 50, filterable: true },
    { field: 'r2mCode', title: 'R2M', width: 50, filterable: true },
    { field: 'dollarAmount', title: 'Amount', width: 50, filterable: true, format: "#,0.00;(#,0.00)", filter: 'numeric', alignment: 'text-right' },
    { field: 'selection', title: 'Selection Label', width: 30, filterable: true },
    { field: 'distChannelCode', title: 'Dist Channel', width: 30, filterable: true },
    { field: 'license', title: 'License', width: 30, filterable: true },
    { field: 'collectionType', title: 'Collection Type', width: 30, filterable: true },
    { field: 'revenueType', title: 'Revenue Type', width: 30, filterable: true },
    { field: 'dataOrigin', title: 'dataOrigin', width: 20, filterable: true, hidden: true },
    { field: 'productTitle_2', title: 'Product Title', width: 60, filterable: true }]

    ExtractOutputModel = [{ field: 'productTitle', title: 'Product Title', width: 330, filterable: true },
    { field: 'dayDate', title: 'Period End Date', width: 80, filterable: true },
    { field: 'itemCode', title: 'Item Code', width: 150, filterable: true },
    { field: 'sourceCode', title: 'Source Code', width: 150, filterable: true },
    { field: 'territoryDescription', title: 'Territory Description', width: 180, filterable: true },
    { field: 'r2mCode', title: 'Release To Market', width: 80, filterable: true },
    { field: 'r2mDescription', title: 'Release To Market Description', width: 180, filterable: true },
    { field: 'dollarAmount', title: 'Dollar Amount', width: 80, filterable: true }]

    ExtractDetailOutputModel = [{ field: 'dayId', title: 'Period Ending', width: 180, filterable: true },
    { field: 'productTitle', title: 'Title', width: 330, filterable: true },
    { field: 'episodeNumber', title: 'Product Number', width: 180, filterable: true },
    { field: 'productId', title: 'Paris Product Id', width: 180, filterable: true },
    { field: 'sysprod', title: 'Xref Product Number', width: 180, filterable: true },
    { field: 'pit1800Id', title: 'Paris Xref Product Id', width: 180, filterable: true },
    { field: 'opProductNumber', title: 'Source Product Number', width: 180, filterable: true },
    { field: 'r2mCode', title: 'Paris Market Code', width: 180, filterable: true },
    { field: 'r2mDescription', title: 'Paris Market Description', width: 180, filterable: true },
    { field: 'opMarket', title: 'Source Market Code', width: 180, filterable: true },
    { field: 'sapMarketDescription', title: 'Source Market Description', width: 180, filterable: true },
    { field: 'territoryCode', title: 'Paris Territory Code', width: 180, filterable: true },
    { field: 'territoryName', title: 'Paris Territory Title', width: 180, filterable: true },
    { field: 'opCountry', title: 'Source Territory Code', width: 180, filterable: true },
    { field: 'sapTerritoryDescription', title: 'Source Territory Description', width: 180, filterable: true },
    { field: 'blockedIndiator', title: 'Blocked Indicator', width: 100, filterable: true },
    { field: 'itemCode', title: 'Item Code', width: 100, filterable: true },
    { field: 'dollarAmount', title: 'Dollar Amount', width: 100, filterable: true },
    { field: 'adjustmentDollarAmount', title: 'Adjustment Dollar Amount', width: 180, filterable: true },
    { field: 'glSourceCode', title: 'Paris Source code', width: 150, filterable: true },
    { field: 'glCode', title: 'GL Code', width: 80, filterable: true },
    { field: 'glDescription', title: 'Source GL Description', width: 300, filterable: true },
    { field: 'sourceScheduleId', title: 'Data Staging Schedule Id', width: 180, filterable: true },
    { field: 'effectiveDayId', title: 'Adjustment Effective Date', width: 180, filterable: true },
    { field: 'expirationDayId', title: 'Adjustment Expiration Date', width: 180, filterable: true },
    { field: 'adjustmentNoteText', title: 'Adjustment Text', width: 180, filterable: true },
    { field: 'opLoadDayId', title: 'Source Adj Load Date', width: 180, filterable: true },
    { field: 'opAdjustmentTrxDt', title: 'Source Trans Date', width: 150, filterable: true },
    { field: 'createdby', title: 'Date Adj. Created', width: 80, filterable: true },
    { field: 'createdDt', title: 'Adjustment Created By', width: 100, filterable: true }]
}

class Entity {
    statementId: string;
    nodeType: string;
    nodeId1: string;
    dayId: number;
    itemPath: any[] = [];
    currentPath: string;
    fullPath: string;
    itemHierDrillDownHeaderEntity: any;
    itemHierDrillDownDetailEntity: ItemHierDrillDownDetailEntity = new ItemHierDrillDownDetailEntity();
}

class ItemHierDrillDownDetailEntity {
    itemType: string;
    itemCode: string;
    itemValue: string;
    itemDescription: string;
}