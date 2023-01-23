import { Component, ViewContainerRef, NgZone, Router, ViewChild } from '../../angular.component';
import { DialogService, GridDataResult, State, DataStateChangeEvent, process } from '../../kendo.component';
import { BaseComponent } from '../../common/base.component';
import { ParisDBService, AuthenticationService } from '../../../../providers/providers.component';
import { GlobalSettings } from '../../../config/global-settings';
import { ToastsManager, ToastOptions } from 'ng2-toastr/ng2-toastr';
import { UserMessages, Formats, ToasterType } from '../../common/constants';
import { DecimalPipe } from '@angular/common';

@Component({
    selector: 'setupstmtitemhier-adjustmenthistory',
    templateUrl: './itemhieradjustmenthistory.component.html',
    host: { '(window:resize)': 'onWindowResize($event)' }
})

export class ItemHierAdjustmentHistoryComponent extends BaseComponent {
    private calledFrom: string;
    private customGridResult: any[];
    private customGridData: GridDataResult;
    private customGridState: State = { skip: this.state.skip, take: this.state.take };
    private mySelection: Object[] = [];
    private customMySelection: Object[] = [];
    private disableButtonAction: boolean = true;
    private isOpenedAdjustmentDlg: boolean = false;

    constructor(public _router: Router, public aservice: AuthenticationService, public _message: DialogService, public toastr: ToastsManager, public vcr: ViewContainerRef, public toastrOptions: ToastOptions, private zone: NgZone, private globalSettings: GlobalSettings, public service: ParisDBService) {
        super(_router, aservice, _message, toastr, vcr, toastrOptions, service);
        this.isLoading = true;
        this.entity = new Entity();
        this.customGridConfig = this.cloneGridConfig();
        this.config.selectable.mode = this.customGridConfig.selectable.mode = 'multiple';
        this.config.selectable.checkboxOnly = this.customGridConfig.selectable.checkboxOnly = false;        
    }

    ngOnInit() {
        this.setEntity();
        this.setWindowAccessId(this.globalSettings);
        this.SetSpliterHeight(window.innerHeight);
        this.retrieveData();
    }

    ngDoCheck() {
        this.config.height = this.setGridViewHeight(50);
        this.SetSpliterHeight(window.innerHeight - this.naturalSrce);
        this.windowCurrentHeight = window.innerHeight;
        this.customGridConfig.height = 300;
    }

    private getNaturalSourceHeight(e) {
        this.naturalSrce = e;
    }

    private setEntity() {
        let metaData = localStorage.getItem("setupStmtAdjustmentHistoryMetaData") ? JSON.parse(localStorage.getItem("setupStmtAdjustmentHistoryMetaData")) : null;
        this.calledFrom = metaData.calledFrom;
        if (this.calledFrom == "StmtItemHierarchy") {
            this.selectedMenuValue = '/participation/setup-stmt';
            let selectedSetupStmtNode = localStorage.getItem("selectedSetupStmtNode") ? JSON.parse(localStorage.getItem("selectedSetupStmtNode")) : null;
            this.entity.statementId = selectedSetupStmtNode.rootId;
            this.entity.itemCode = metaData.itemCode;
            this.entity.dayDate = 20791231;
        }
        if (this.calledFrom == "setupAdjustmentItemList") {
            let selectedSetupStmtNode = localStorage.getItem("selectedSetupStmtNode") ? JSON.parse(localStorage.getItem("selectedSetupStmtNode")) : null;
            this.entity.statementId = selectedSetupStmtNode.rootId;
            this.entity.itemCode = metaData.itemCode;
            this.entity.dayDate = metaData.dayDate;
        }
        localStorage.removeItem("setupStmtAdjustmentHistoryMetaData");
    }

    public postSetButtonPanelAccess() {
        if (this.actualButtonPanelMatrix && this.actualButtonPanelMatrix.AllowAdd)
            this.disableButtonAction = false;
        this.disableAllButtons()
    }

    private retrieveData() {
        this.mySelection = [];
        this.getGridData({ stmtId: this.entity.statementId, itemCode: this.entity.itemCode, dayDate: this.entity.dayDate });
    }

    public processGridResultBeforeLoadData() {
        this.GridResult.forEach((d) => {
            var decimalPipe = new DecimalPipe('en-US');
            if (d.adjustmentEffectiveDayId != null)
                d.adjustmentEffectiveDayId = new Date(this.datePipe.transform(d.adjustmentEffectiveDayId, Formats.DateFormat));
            if (d.adjustmentExpirationDayId != null)
                d.adjustmentExpirationDayId = new Date(this.datePipe.transform(d.adjustmentExpirationDayId, Formats.DateFormat));
            if (d.adjustmentAmount != null)
                d.adjustmentAmount = decimalPipe.transform(d.adjustmentAmount, this.decimalFormatingForPipe);
            if (d.adjustmentUnits != null)
                d.adjustmentUnits = decimalPipe.transform(d.adjustmentUnits, this.decimalFormatingForPipe);
        });
    }

    private onMultiselectAdjustment(SelectItems) {
        this.mySelection = SelectItems;
        if (this.mySelection.length == 1) {
            this.entity.selectedAdjustmentIdList = (this.mySelection[0] as Entity).adjustId;
            this.entity.selectedProduct = (this.mySelection[0] as Entity).productTitle;
            this.entity.selectedEffectiveDate = this.ConvertToStringDateFormatFullLength((this.mySelection[0] as Entity).adjustmentEffectiveDayId);
            this.entity.selectedTerritory = (this.mySelection[0] as Entity).shortName;
            this.entity.selectedSource = (this.mySelection[0] as Entity).sourceCode;
            this.entity.selectedAmount = (this.mySelection[0] as Entity).adjustmentAmount;
            this.entity.selectedMarket = (this.mySelection[0] as Entity).r2mDescription;
        }
        else {
            this.entity.selectedAdjustmentIdList = '';
            for (let i = this.mySelection[0] ? 0 : 1; i < this.mySelection.length; i++) {
                this.entity.selectedAdjustmentIdList += (this.mySelection[i] as Entity).adjustId + '|';
            }
            this.entity.selectedProduct = this.entity.selectedEffectiveDate = this.entity.selectedTerritory = this.entity.selectedSource = this.entity.selectedAmount = this.entity.selectedMarket = 'Multiple';
            this.entity.selectedAdjustmentIdList = this.entity.selectedAdjustmentIdList.slice(0, this.entity.selectedAdjustmentIdList.lastIndexOf('|'));
        }
    }

    private onClickBack() {
        this.globalSettings.currentScreen.routelink = "/participation/setup-adjustments-item-list";
        this.navigateToParentChildPage(this.globalSettings, this.zone);
    }

    private onClickCopyTo() {
        if (this.mySelection.length > 0) {
            this.entity.selectedDSIndicator = null;
            this.mySelection.forEach((d) => {
                if ((d as Entity).dsIndicator == 'D')
                    this.entity.selectedDSIndicator = 'D';
            });
            if (this.entity.selectedDSIndicator == 'D')
                this.showMessage("Cannot Copy Data Staging Adjustments");
            else {
                this.isLoading = true;
                this.customGridData = this.customGridResult = null;
                this.customMySelection = [];
                this.service.GetData({ stmtId: this.entity.statementId, itemCode: this.entity.itemCode, dayDate: this.entity.dayDate }, this.controllerName, 'GetCopyToList').subscribe(result => {
                    if (result.json().message.status) {
                        this.customGridResult = result.json().entityList;
                        this.customGridData = { data: this.customGridResult, total: this.customGridResult.length };
                    }
                    else {
                        this.showMessage(result.json().message.lastUserMessage, UserMessages.showMessageTitle, result.json().message.userMessages);
                        this.customGridData = { data: this.entity, total: 0 };
                    }
                    this.isLoading = false;
                }, errData => { this.isLoading = false });
            }
        }
        else
            this.showMessage("Please select an Statement Adjustment");
    }

    private onMultiselectCopyTo(SelectItems) {
        this.customMySelection = SelectItems;
        if (this.customMySelection.length == 1) {
            this.entity.selectedStmtIdList = (this.customMySelection[0] as Entity).stmtId;
        }
        else {
            this.entity.selectedStmtIdList = '';
            for (let i = this.customMySelection[0] ? 0 : 1; i < this.customMySelection.length; i++) {
                this.entity.selectedStmtIdList += (this.customMySelection[i] as Entity).stmtId + '|';
            }
            this.entity.selectedStmtIdList = this.entity.selectedStmtIdList.slice(0, this.entity.selectedStmtIdList.lastIndexOf('|'));
        }
    }

    private dataStateChangeCustom(state: DataStateChangeEvent): void {
        this.customGridState = state;
        this.customGridData = process(this.customGridResult, this.customGridState);
    }

    private resetFilterCustom(): void {
        this.customGridState.filter = undefined;
        this.customGridData = { data: this.customGridResult, total: this.customGridResult.length };
    }

    private closeDlg() {
        this.customGridData = this.customGridResult = null;
        this.customMySelection = [];
        this.isOpenedAdjustmentDlg = false;
    }

    private onCopyToOk() {
        if (this.customMySelection.length > 0) {
            this.isLoading = true;
            this.service.InsertUpdateData({ adjustmentIdList: this.entity.selectedAdjustmentIdList, stmtIdList: this.entity.selectedStmtIdList, dayDate: this.entity.dayDate, actionType: 'CopyToUpdate' }, this.controllerName).subscribe(result => {
                if (result.json().status)
                    this.showToastrMessage(result.json().lastUserMessage, '', ToasterType.Success);
                else
                    this.showMessage(result.json().lastUserMessage, UserMessages.showMessageTitle, result.json().userMessages);
                this.isLoading = false;
                this.closeDlg();
            }, function (error) { this.isLoading = false });
        }
        else
            this.showMessage("Please select Statement");
    }

    private onClickPermanent() {
        if (this.mySelection.length > 0) {
            let index = this.mySelection.length - 1;
            if ((this.mySelection[index] as Entity).dsIndicator != 'S') {
                this.showMessage("Please select an Adjustment entered through PARIS");
                return;
            }
            if ((this.mySelection[index] as Entity).tempIndicator == 'P') {
                this.showMessage("Only Temporary Adjustments can be made Permanent");
                return;
            }
            this.isLoading = true;
            this.entity.selectedAdjustmentIdList = (this.mySelection[index] as Entity).adjustId;
            this.service.InsertUpdateData({ adjustId: this.entity.selectedAdjustmentIdList, actionType: 'Permanent' }, this.controllerName).subscribe(result => {
                if (result.json().status) {
                    this.showToastrMessage(result.json().lastUserMessage, '', ToasterType.Success);
                    this.retrieveData();
                }
                else
                    this.showMessage(result.json().lastUserMessage, UserMessages.showMessageTitle, result.json().userMessages);
                this.isLoading = false;
            }, function (error) { this.isLoading = false });
        }
        else
            this.showMessage("Please select an Item Code");
    }

    private onClickReverse() {
        if (this.mySelection.length > 0) {
            let index = this.mySelection.length - 1;
            if ((this.mySelection[index] as Entity).dsIndicator != 'S')
                this.showMessage("Please select an Adjustment entered through PARIS");
            else {
                this.entity.selectedAdjustmentIdList = (this.mySelection[index] as Entity).adjustId;
                this.mode = UserMessages.PageModeEdit;
                this.isOpenedAdjustmentDlg = true;
            }
        }
        else
            this.showMessage("Please select an Adjustment");
    }

    private onclickSaveSuccess(message) {
        if (message.status) {
            this.showToastrMessage(message.lastUserMessage, '', ToasterType.Success);
            this.retrieveData();
            this.closeDlg();
        }
        else
            this.showMessage(message.lastUserMessage, UserMessages.showMessageTitle, message.userMessages);
    }

    public onContractGroupSelect() {
        if (this.calledFrom == "StmtItemHierarchy") {
            this.globalSettings.currentScreen.routelink = "/participation/setup-stmt";
            this.navigateToParentChildPage(this.globalSettings, this.zone);
        }
        if (this.calledFrom == "setupAdjustmentItemList") {
            this.globalSettings.currentScreen.routelink = "/participation/setup-adjustments";
            this.navigateToParentChildPage(this.globalSettings, this.zone);
        }
    }

    GridModel = [{ field: 'adjustId', title: 'AdjustId', width: 30, filterable: true, hidden: true },
    { field: 'stmtId', title: 'StmtId', width: 30, filterable: true, hidden: true },
    { field: 'adjustmentItemCode', title: 'AdjustmentItemCode', width: 20, filterable: true, hidden: true },
    { field: 'calSourceCode', title: 'CalSourceCode', width: 30, filterable: true, hidden: true },
    { field: 'adjustmentEffectiveDayId', title: 'From Period End', width: 80, filterable: true, filter: "date", format: "{0:MM/dd/yyyy}" },
    { field: 'adjustmentExpirationDayId', title: 'To Period End', width: 80, filterable: true, filter: "date", format: "{0:MM/dd/yyyy}" },
    { field: 'processEffDayId', title: '"Process Effective Day Id', width: 50, filterable: true, hidden: true },
    { field: 'productId', title: 'ProductId', width: 20, filterable: true, hidden: true },
    { field: 'productTitle', title: 'Product', width: 150, filterable: true },
    { field: 'territoryCode', title: 'TerritoryCode', width: 100, filterable: true, hidden: true },
    { field: 'shortName', title: 'Territory', width: 60, filterable: true },
    { field: 'r2mCode', title: 'R2mCode', width: 30, filterable: true, hidden: true },
    { field: 'r2mDescription', title: 'Market / Source', width: 100, filterable: true },
    { field: 'sourceCode', title: 'SourceCode', width: 300, filterable: true, hidden: true },
    { field: 'tempIndicator', title: 'Perm / Temp', width: 50, filterable: true, alignment: 'text-center' },
    { field: 'adjustmentAmount', title: 'Amount', width: 80, filterable: true, format: '{0:n}', filter: 'numeric', alignment: 'text-right' },
    { field: 'adjustmentUnits', title: 'Units', width: 80, filterable: true, format: '{0:n}', filter: 'numeric', alignment: 'text-right' },
    { field: 'videoIndicator', title: 'Video', width: 100, filterable: true, alignment: 'text-center' },
    { field: 'adjustmentComment', title: 'Comments', width: 200, filterable: true },
    { field: 'dsIndicator', title: 'D / S', width: 50, filterable: true, alignment: 'text-center' },
    { field: 'adjustmentReason', title: 'Reason', width: 100, filterable: true },
    { field: 'revenueType', title: 'Revenue Type', width: 100, filterable: true },
    { field: 'collectionType', title: 'Collection Type', width: 100, filterable: true },
    { field: 'licenseSource', title: 'License Source', width: 100, filterable: true },
    { field: 'distChannel', title: 'Distribution Channel', width: 100, filterable: true },
    { field: 'hrpIndicator', title: 'HRPIndicator', width: 100, filterable: true, hidden: true }]

    CustomGridModel = [{ field: 'stmtId', title: 'StmtId', width: 30, filterable: true, hidden: true },
    { field: 'itemCode', title: 'ItemCode', width: 30, filterable: true, hidden: true },
    { field: 'fullStmtNumber', title: 'Obligation Number', width: 300, filterable: true },
    { field: 'stmtCategoryDescription', title: 'Statement Category', width: 180, filterable: true },
    { field: 'participantDescription', title: 'Participant', width: 180, filterable: true },
    { field: 'stmtCategoryCode', title: 'StmtCategoryCode', width: 20, filterable: true, hidden: true },
    { field: 'adjustmentIndicator', title: 'AdjustmentIndicator', width: 30, filterable: true, hidden: true }];
}

class Entity {
    stmtId: number;
    dayDate: number;
    itemCode: string;
    dsIndicator: string;
    tempIndicator: string;
    adjustId: number;
    productTitle: string;
    adjustmentEffectiveDayId: Date;
    shortName: string;
    sourceCode: string;
    adjustmentAmount: number;
    r2mDescription: string;
    selectedDSIndicator: string;
    selectedAdjustmentIdList: string;
    selectedProduct: string;
    selectedEffectiveDate: string;
    selectedTerritory: string;
    selectedSource: string;
    selectedAmount: string;
    selectedMarket: string;
    selectedStmtIdList: string;
}