import { Component, ViewContainerRef, NgZone, Router } from '../../angular.component';
import { DialogService, RowClassArgs } from '../../kendo.component';
import { BaseComponent } from '../../common/base.component';
import { ParisDBService, AuthenticationService } from '../../../../providers/providers.component';
import { GlobalSettings } from '../../../config/global-settings';
import { ToastsManager, ToastOptions } from 'ng2-toastr/ng2-toastr';
import { Formats } from '../../common/constants';

@Component({
    selector: 'setup-templates-list-mgmt',
    templateUrl: './setuptemplistmgmt.component.html',
    host: { '(window:resize)': 'onWindowResize($event)' }
})

export class SetupTemplatesListMgmtComponent extends BaseComponent {
    private dialogMode: any = ""
    private mySelection: Object[] = [];
    private initialSelectedRow: any = [];

    constructor(public _router: Router, public aservice: AuthenticationService, public _message: DialogService, public toastr: ToastsManager, public vcr: ViewContainerRef, public toastrOptions: ToastOptions, private zone: NgZone, private globalSettings: GlobalSettings, public service: ParisDBService) {
        super(_router, aservice, _message, toastr, vcr, toastrOptions, service);
        this.isLoading = true;
        this.entity = new Entity();
        this.config.rowCallback = this.changeGridRowColor;
        this.config.selectable.mode = "multiple";
        this.config.pageable = true;
        this.config.pageSize = 500;
    }

    ngOnInit() {
        this.overrideActualAccessControl(true, true, true);
        this.setWindowAccessId(this.globalSettings);
        this.setEntity();
        this.getGridSelectedRecord({ templateChgMgrId: this.searchModel.templateChgMgrId });
    }

    ngDoCheck() {
        this.SetSpliterHeight(window.innerHeight);
        this.windowCurrentHeight = window.innerHeight;
        this.config.height = this.setGridViewHeight(150);
    }

    private setEntity() {
        this.searchModel = localStorage.getItem("setupTempListMgmtMetaData") ? JSON.parse(localStorage.getItem("setupTempListMgmtMetaData")) : null;
        localStorage.removeItem("setupTempListMgmtMetaData");
    }

    public postSelectedRecord() {
        if (this.searchModel.calledFrom == "statement_hierarchy") {
            this.GridModel.forEach(d => { if (d.field == "obligNbr") d.title = "Obligation Nbr" });
            this.isLoading = true;
            this.service.GetData({ cgFlag: "S", contractId: this.searchModel.statementId }, "SharedServices", "GetCotractGroupHeader").subscribe(result => {
                if (result.json().message.status) {
                    this.searchModel.contractGroupName = result.json().entity.contractGroupDescription;
                    this.searchModel.obligationNumber = result.json().entity.obligationNumber;
                    this.searchModel.statementTemplateDesc = result.json().entity.obligationNumber + "  " + result.json().entity.stmtDescription;
                    this.setHeaders();
                }
            }, errData => { this.isLoading = false });
        }
        else
            this.setHeaders();
    }

    public setHeaders() {
        this.entity.showExceptionsOnly = true;
        this.entity.headerTotalCaption = this.searchModel.calledFrom == "territory_hierarchy" ? "Total Contracts" : "Total Statements";
        if (this.entity.includeExcCompareIndicator == true)
            this.entity.incExcCompare = "Compare";
        if (this.entity.includeExcUpdateIndicator == true)
            this.entity.incExcUpdate = "Update";
        if (this.entity.minMaxCompareIndicator == true)
            this.entity.minMaxCompare = "Compare";
        if (this.entity.minMaxUpdateIndicator == true)
            this.entity.minMaxUpdate = "Update"
        if (this.entity.existItemCode || this.entity.newItemCode) {
            this.entity.line1 = "Statement Nbr";
            this.entity.line1Desc = this.searchModel.statementTemplateDesc;
            this.entity.line2 = "Item";
            if (this.entity.existItemCode) {
                this.entity.changeType = "Statement Item";
                this.entity.line2Desc = this.entity.existItemCode;
            }
            else {
                this.entity.changeType = "Stmt Item - Non Existing";
                this.entity.line2Desc = this.entity.newItemCode;
            }
            if (this.entity.incExcCompare || this.entity.incExcUpdate) {
                this.entity.line3Desc = "Includes/Excludes";
                if (this.entity.incExcCompare)
                    this.entity.line3 = "Compare";
                if (this.entity.incExcUpdate)
                    if (this.entity.line3)
                        this.entity.line3 = this.entity.line3 + "/Update";
                    else
                        this.entity.line3 = "Update";
            }
            if (this.entity.minMaxCompare || this.entity.minMaxUpdate) {
                this.entity.line4Desc = "Minimums/Maximums";
                if (this.entity.minMaxCompare)
                    this.entity.line4 = "Compare";
                if (this.entity.minMaxUpdate)
                    if (this.entity.line4)
                        this.entity.line4 = this.entity.line4 + "/Update";
                    else
                        this.entity.line4 = "Update";
            }
            if (this.entity.line3 == null && this.entity.line4) {
                this.entity.line3 = this.entity.line4;
                this.entity.line3Desc = this.entity.line4Desc;
                this.entity.line4 = this.entity.line4Desc = null;
            }
        }
        if (this.entity.colIncExcCompareIndicator == true)
            this.entity.colIncExcCompare = "Compare";

        if (this.entity.colIncExcUpdateIndicator == true)
            this.entity.colIncExcUpdate = "Update";

        if (this.entity.matchesAreExcepIndicator == true)
            this.entity.matchesRExceptions = "(Matches are Exceptions)";

        if (this.entity.cellItemCode != "" || this.entity.cellRowNumber || this.entity.columnSequenceNumber) {
            this.entity.changeType = "Statement Layout";
            this.entity.line1 = "Statement Nbr";
            this.entity.line1Desc = this.searchModel.statementTemplateDesc;

            if (this.entity.cellRowLabel != "") {
                this.entity.line2 = "Row";
                this.entity.line2Desc = this.entity.cellRowLabel;
            }

            if (this.entity.cellColumnLabel != "") {
                this.entity.line3 = "Column";
                this.entity.line3Desc = this.entity.cellColumnLabel;
            }
            if (this.entity.line2 == null && this.entity.line3) {
                this.entity.line2 = this.entity.line3;
                this.entity.line2Desc = this.entity.line3Desc;
                this.entity.line3 = this.entity.line3Desc = null;
            }
            if (this.entity.colIncExcCompare || this.entity.colIncExcUpdate) {
                this.entity.line4Desc = "Includes/Excludes";
                if (this.entity.colIncExcCompare)
                    this.entity.line4 = "Compare";
                if (this.entity.colIncExcUpdate)
                    if (this.entity.line4)
                        this.entity.line4 = this.entity.line4 + "/Update";
                    else
                        this.entity.line4 = "Update";
            }
            if (this.entity.line3 == null && this.entity.line4) {
                this.entity.line3 = this.entity.line4;
                this.entity.line3Desc = this.entity.line4Desc;
                this.entity.line4 = this.entity.line4Desc = null;
            }
            if (this.entity.cellItemCode) {
                this.entity.line4 = "Item";
                this.entity.line4Desc = this.entity.cellItemCode;
            }

            if (this.entity.matchesRExceptions)
                this.entity.changeType = this.entity.changeType + " " + this.entity.matchesRexceptions;
        }

        if (this.entity.existingTerritoryCode || this.entity.newTerritoryCode) {
            if (this.entity.existingTerritoryCode && this.entity.existingTerritoryCode != "") {
                this.entity.changeType = "Territory - Existing";
                this.entity.line1 = "Territory";
                this.entity.line1Desc = this.entity.existingTerritoryCode;
            }
            if (this.entity.newTerritoryCode && this.entity.newTerritoryCode != "") {
                this.entity.changeType = "Territory - Non-Existing";
                this.entity.line1 = "Territory";
                this.entity.line1Desc = this.entity.newTerritoryCode;
            }
        }
        this.getGridData({ templateChgMgrId: this.searchModel.templateChgMgrId, showExceptionsOnly: this.entity.showExceptionsOnly });
    }

    public postLoadGridData() {
        this.mySelection = [];
        this.initialSelectedRow = [];
        this.entity.noOfExceptions = 0;
        let j: number = 0;
        this.GridResult.forEach(d => {
            d.changesAppliedIndicator = this.entity.changesAppliedIndicator;
            if (d.selectedIndicator) {
                this.mySelection[j] = d;
                this.initialSelectedRow.push(d.myIndex);
                j++;
            }
            if (d.exceptionInd)
                this.entity.noOfExceptions++;
        });
    }

    private onClickButtonAction(mode) {
        switch (mode) {
            case "Back":
                this.globalSettings.currentScreen.routelink = "/participation/setup-templates-terr-template-mgmt";
                this.navigateToParentChildPage(this.globalSettings, this.zone);
                break;
            case "Clear":
                this.mySelection = [];
                break;
            case "Save Changes":
                this.onClickSave("save_changes");
                break;
            case "Refresh List":
                this.postInsertUpdateGrid();
                break;
            case "Apply Changes":
                if (this.mySelection.length > 0) {
                    this.entity.changesAppliedIndicator = 'Yes';
                    this.onClickSave("apply_changes");
                }
                else
                    this.showMessage("Nothing to apply. Please select at least one " + this.searchModel.calledFrom == "territory_hierarchy" ? "Contract" : "Statement");
                break;
            case "Exception Report":
                this.dialogMode = "Exception Report";
                break;
            case "ShowExceptionsOnly":
                this.postInsertUpdateGrid();
                break
            default: break;
        }
    }

    private onClickSave(saveMode) {
        this.isLoading = true;
        this.disableSaveButton = true;
        this.entity.Flag = this.ActionFlags.Update;
        this.entity.procMode = saveMode;
        this.entity.contractStmtInd = this.searchModel.calledFrom == "territory_hierarchy" ? "contract" : "statement";
        this.entity.templateChgMgrId = this.searchModel.templateChgMgrId;
        this.entity.newItemCode = "";

        let currentSelectedRow = [];
        this.mySelection.forEach(d => { currentSelectedRow.push(d["myIndex"]); });
        let str = "";
        this.initialSelectedRow.forEach(d => {
            if (currentSelectedRow.indexOf(d) == -1) {
                let i = this.GridResult.find(g => g.myIndex == d);
                str = str + (this.searchModel.calledFrom == "territory_hierarchy" ? i.contractId : i.stmtId) + "^0" + "|";
            }
        });
        currentSelectedRow.forEach(d => {
            if (this.initialSelectedRow.indexOf(d) == -1) {
                let i = this.GridResult.find(g => g.myIndex == d);
                str = str + (this.searchModel.calledFrom == "territory_hierarchy" ? i.contractId : i.stmtId) + "^1" + "|";
            }
        });
        this.entity.newItemCode = str;
        this.onClickSaveRecord(this.entity);
    }

    public postInsertUpdateGrid() {
        this.getGridData({ templateChgMgrId: this.searchModel.templateChgMgrId, showExceptionsOnly: this.entity.showExceptionsOnly });
    }

    private closeDialog() {
        this.dialogMode = "";
    }

    private onMultiSelect(selectedItems) {
        this.mySelection = selectedItems;
    }

    private changeGridRowColor(context: RowClassArgs) {
        return {
            "bg-non-selectable-exceptions row-disabled": context.dataItem.changesAppliedIndicator == "Yes" && context.dataItem.exceptionInd == true && context.dataItem.disableSelectionInd != "N",
            "bg-non-selectable-exceptions": context.dataItem.exceptionInd == true && context.dataItem.disableSelectionInd != "N",
            "bg-selectable-exceptions row-disabled": context.dataItem.changesAppliedIndicator == "Yes" && context.dataItem.exceptionInd == true && context.dataItem.disableSelectionInd == "N",
            "bg-selectable-exceptions": context.dataItem.exceptionInd == true && context.dataItem.disableSelectionInd == "N",
        };
    }

    public processGridResultBeforeLoadData() {
        this.GridResult.forEach((d) => {
            if (d.addedOn != null)
                d.addedOn = new Date(this.datePipe.transform(d.addedOn, Formats.DateFormat));
        });
    }

    GridModel = [{ field: 'contractGroupDesc', title: 'Contract Group', width: 150, filterable: true },
    { field: 'obligNbr', title: 'Contract Number', width: 100, filterable: true },
    { field: 'participantName', title: 'Participant', width: 200, filterable: true },
    { field: 'stmtDesc', title: 'Statement Desc', width: 110, filterable: true },
    { field: 'addedOn', title: 'Added On', width: 80, filterable: true, format: "{0:MM/dd/yyyy}", filter: 'date', }]
}

class Entity {
    statementId: number;
    showExceptionsOnly: boolean = true;
    contractGroupName: string;
    statementTemplateDesc: string;
    templateChgMgrId: number;
    line1: string;
    line1Desc: string;
    line2: string;
    line2Desc: string;
    line3: string;
    line3Desc: string;
    line4: string;
    line4Desc: string;
    changeType: string;
    colIncExcCompare: string;
    colIncExcUpdate: string;
    matchesRExceptions: string;
    headerTotalCaption: string
}
