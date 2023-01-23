import { Component, ViewContainerRef, NgZone, Router } from '../../angular.component';
import { DialogService } from '../../kendo.component';
import { BaseComponent } from '../../common/base.component';
import { ParisDBService, AuthenticationService } from '../../../../providers/providers.component';
import { GlobalSettings } from '../../../config/global-settings';
import { ToastsManager, ToastOptions } from 'ng2-toastr/ng2-toastr';
import { UserMessages, Formats } from '../../common/constants';

@Component({
    selector: 'setup-templates-terr-template-mgmt',
    templateUrl: './setuptempterrtemplatemgmt.component.html',
    host: { '(window:resize)': 'onWindowResize($event)' }
})

export class SetupTemplatesTerrTemplateMgmtComponent extends BaseComponent {
    private tempFlyoffRow: any;
    private statementId: number;
    private contractGroupName: string;
    private statementTemplateDesc: string;
    private flyOffMode: string = '';
    private calledFrom: string = 'territory_hierarchy';
    private disableStmtCtrl: boolean = true;
    private disableTerrCtrl: boolean = true;
    private templateChgMgrId: number;

    constructor(public _router: Router, public aservice: AuthenticationService, public _message: DialogService, public toastr: ToastsManager, public vcr: ViewContainerRef, public toastrOptions: ToastOptions, private zone: NgZone, private globalSettings: GlobalSettings, public service: ParisDBService) {
        super(_router, aservice, _message, toastr, vcr, toastrOptions, service);
        this.isLoading = true;
        this.entity = new Entity();
    }

    ngOnInit() {
        this.setWindowAccessId(this.globalSettings);
        let pageSource = localStorage.getItem("setupStmtTempMgmtMetaData") ? JSON.parse(localStorage.getItem("setupStmtTempMgmtMetaData")) : null;
        if (pageSource) {
            this.calledFrom = "statement_hierarchy";
            this.statementId = JSON.parse(localStorage.getItem("selectedSetupStmtNode")).rootId;
            this.statementTemplateDesc = JSON.parse(localStorage.getItem("selectedSetupStmtNode")).nodeDescription;
            this.contractGroupName = JSON.parse(localStorage.getItem("selectedContractGroup")).contractGroupName;
        }
        else {
            this.searchModel = localStorage.getItem("setupTempTerrTempMetaData") ? JSON.parse(localStorage.getItem("setupTempTerrTempMetaData")) : null;

        }
        this.disableStmtCtrl = (this.calledFrom != "statement_hierarchy");
        this.disableTerrCtrl = (this.calledFrom != "territory_hierarchy");
        this.postInsertUpdateGrid();
    }

    ngDoCheck() {
        this.SetSpliterHeight(window.innerHeight);
        this.windowCurrentHeight = window.innerHeight;
        this.config.height = this.setGridViewHeight(50);
    }

    private onClickButtonAction(mode) {
        if (mode == "List Management") {
            if (!this.selectedRow) {
                this.showMessage('Please select a row from the grid.');
                return;
            }
            localStorage.setItem("setupTempListMgmtMetaData", JSON.stringify({
                "territoryTemplateId": this.searchModel ? this.searchModel.territoryTemplateId : null, "territoryTemplateDescription": this.searchModel ? this.searchModel.territoryTemplateDescription : null
                , "templateChgMgrId": this.selectedRow.dataItem.templateChgMgrId, "item": this.selectedRow.dataItem.changeDesc, "calledFrom": this.calledFrom
                , "statementId": this.statementId, "statementTemplateDesc": this.statementTemplateDesc, "contractGroupName": this.contractGroupName
            }));
            this.globalSettings.currentScreen.routelink = "/participation/setup-templates-list-mgmt";
            this.navigateToParentChildPage(this.globalSettings, this.zone);
        }
        else {
            if (this.calledFrom == "statement_hierarchy")
                this.globalSettings.currentScreen.routelink = "/participation/setup-stmt";
            else
                this.globalSettings.currentScreen.routelink = "/participation/setup-templates-terr-template";
            this.navigateToParentChildPage(this.globalSettings, this.zone);
        }
    }

    public postonSelectGridRow(e) {
        this.templateChgMgrId = this.entity.templateChgMgrId;
        this.getGridSelectedRecord({ templateChgMgrId: this.entity.templateChgMgrId });
    }

    public postonDoubleClickGridRow(e) {
        this.templateChgMgrId = this.entity.templateChgMgrId;
        this.getGridSelectedRecord({ templateChgMgrId: this.entity.templateChgMgrId });
    }

    public postSelectedRecord() {
        this.entity.templateChgMgrId = this.templateChgMgrId;
        this.templateChgMgrId = null;
        if (this.entity.changesAppliedIndicator == "Yes")
            this.disableStmtCtrl = this.disableTerrCtrl = true;
    }

    public postInsertUpdateGrid() {
        this.getGridData({ TerritoryTemplateId: this.calledFrom == "territory_hierarchy" ? this.searchModel.territoryTemplateId : null, StatementId: this.calledFrom == "statement_hierarchy" ? this.statementId : null });
    }

    public postonDeleteGridRow() {
        this.postInsertUpdateGrid();
    }

    private onClickSave() {
        if (this.entity.changeDesc.indexOf('"') > -1) {
            this.showMessage('Please Remove Double Quotes (") from Change Description').subscribe(result => {
                this.setFocusAfterValidation("description", "HTML");
            });
            return;
        }
        if (this.calledFrom == "statement_hierarchy") {
            if (this.entity.newItemCode && !this.IsAlphaNumeric(this.entity.newItemCode)) {
                this.showMessage("New Item Code accepts only AlphaNumeric").subscribe(result => {
                    this.setFocusAfterValidation("newItemCode", "HTML");
                });
                return false;
            }
            if (!this.entity.newItemCode && !this.entity.existItemCode && !this.entity.cellItemCode && !this.entity.cellRowLabel && !this.entity.cellColumnLabel) {
                this.showMessage("Please select one among Statement Item/ New Item/ Statement Layout for Comparison/ Update").subscribe(result => {
                    this.setFocusAfterValidation("existItemCode", "HTML");
                });
                return;
            }
            if ((this.entity.newItemCode || this.entity.existItemCode) && (this.entity.cellItemCode && this.entity.cellRowLabel && this.entity.cellColumnLabel)) {
                this.showMessage("Cannot have anything selected in Statement Layout area when a Statement Item/New Item is selected for comparison/Update. Please clear the Statement Layout area and try again.").subscribe(result => {
                    this.setFocusAfterValidation("cellRowLabel", "HTML");
                });
                return;
            }
            if ((this.entity.cellItemCode || this.entity.cellRowLabel || this.entity.cellColumnLabel) && (this.entity.newItemCode || this.entity.existItemCode || this.entity.incExcCompareIndicator == true || this.entity.incExcUpdateIndicator == true || this.entity.minMaxCompareIndicator == true || this.entity.minMaxUpdateIndicator == true)) {
                this.showMessage("Cannot have anything selected in Statement Item area when a Cell Item is selected for comparison/Update. Please clear the Statement Item area and try again.");
                return;
            }
            if (this.entity.newItemCode && this.entity.existItemCode) {
                this.showMessage("Cannot have both Statement Item and New Item for Comparison/Update. Please select only one.").subscribe(result => {
                    this.setFocusAfterValidation("existItemCode", "HTML");
                });
                return;
            }
            if (this.entity.incExcUpdateIndicator == true && this.entity.incExcCompareIndicator == false) {
                this.showMessage('Cannot update Includes/Excludes without comparing them. Please check the Compare checkbox, when you want to update');
                return false;
            }
            if (this.entity.minMaxUpdateIndicator == true && this.entity.minMaxCompareIndicator == false) {
                this.showMessage('Cannot update Min/Max without comparing them. Please check the Compare checkbox, when you want to update');
                return false;
            }
        }
        else if (this.calledFrom == "territory_hierarchy") {
            if (!this.entity.newTerrCode && !this.entity.existTerrCode) {
                this.showMessage("Please select either an existing territory or enter a new territory for Comparison/ Update").subscribe(result => {
                    this.setFocusAfterValidation("newTerrCode", "HTML");
                });
                return;
            }
            if (this.entity.newTerrCode && this.entity.terrName) {
                this.showMessage("Cannot select an existing territory and also enter a new territory. Please select only one and try again.").subscribe(result => {
                    this.setFocusAfterValidation("newTerrCode", "HTML");
                });
                return;
            }
        }
        this.isLoading = true;
        this.disableSaveButton = true;
        this.entity.territoryTemplateId = this.calledFrom == "territory_hierarchy" ? this.searchModel.territoryTemplateId : null;
        this.entity.calledFrom = this.calledFrom;
        this.entity.cellItemCode = this.entity.cellItemCode == "" ? null : this.entity.cellItemCode;
        this.entity.cellRowLabel = this.entity.cellRowLabel == "" ? null : this.entity.cellRowLabel;
        this.entity.cellRowNumber = this.entity.cellRowNumber == 0 ? null : this.entity.cellRowNumber;

        this.entity.statementId = this.calledFrom == "statement_hierarchy" ? this.statementId : null;
        this.onClickSaveRecord(this.entity);
    }

    private onClickCancel() {
        this.close();
        if (this.selectedRow)
            this.onSelectGridRow(this.selectedRow);
    }

    public onClickAdd() {
        this.entity = new Entity();
        this.onClickAddRecord()
    }

    private openFlyoffSearch(mode) {
        this.flyOffMode = mode;
    }

    public postClearFlyOffSearch(source) {
        switch (source) {
            case "item":
                this.entity.existItemCode = null;
                break;
            case "layoutitem":
                this.entity.cellRowLabel = this.entity.cellColumnLabel = this.entity.cellItemCode = null;
                break;
            case "terrName":
                this.entity.existTerrCode = this.entity.terrName = null;
                break;
        }
    }

    private onClickflyoff(e) {
        this.tempFlyoffRow = e;
    }

    private ondblClickflyoff(e) {
        switch (this.flyOffMode) {
            case "item":
                this.entity.existItemCode = e.dataItem.statementItemCode;
                break;
            case "layoutitem":
                this.entity.cellRowLabel = e.dataItem.description;
                this.entity.cellColumnLabel = e.column.title;
                this.entity.cellItemCode = e.dataItem[e.column.field];
                break;
            case "terrName":
                this.entity.existTerrCode = e.dataItem.terrCode;
                this.entity.terrName = e.dataItem.terrCode + " " + e.dataItem.shortName;
                break;
        }
        this.closeSearch();
    }

    private closeSearch() {
        this.flyOffMode = "";
        this.tempFlyoffRow = null;
    }

    private onFlyOffOk() {
        if (!this.tempFlyoffRow) {
            this.showMessage(UserMessages.okselectRecord);
            return;
        }
        this.ondblClickflyoff(this.tempFlyoffRow);
    }

    public processGridResultBeforeLoadData() {
        this.GridResult.forEach((d) => {
            if (d.createdDate != null)
                d.createdDate = new Date(this.datePipe.transform(d.createdDate, Formats.DateFormat));
            if (d.refreshedDate != null)
                d.refreshedDate = new Date(this.datePipe.transform(d.refreshedDate, Formats.DateFormat));
            if (d.revisedDate != null)
                d.revisedDate = new Date(this.datePipe.transform(d.revisedDate, Formats.DateFormat));
        });
    }

    GridModel = [{ field: 'changeDesc', title: 'Description', width: 300, filterable: true },
    { field: 'exceptionCount', title: '# of Exceptions', width: 100, filterable: true, format: '{0:d}', filter: 'numeric', alignment: 'text-right' },
    { field: 'createdDate', title: 'Created', width: 100, filterable: true, filter: "date", format: "{0:MM/dd/yyyy}" },
    { field: 'refreshedDate', title: 'Refreshed', width: 100, filterable: true, filter: "date", format: "{0:MM/dd/yyyy}" },
    { field: 'revisedDate', title: 'Revised', width: 100, filterable: true, filter: "date", format: "{0:MM/dd/yyyy}" }]
}

class Entity {
    templateChgMgrId: number;
    statementId: number;
    changeDesc: string;
    exceptionCount: number;
    refreshedDate: string;
    existItemCode: string;
    newItemCode: string;
    incExcCompareIndicator: boolean;
    incExcUpdateIndicator: boolean;
    minMaxCompareIndicator: boolean;
    minMaxUpdateIndicator: boolean;
    cellRowLabel: string;
    cellColumnLabel: string;
    cellItemCode: string;
    cellRowNumber: number;
    columnSeqNumber: string;
    colIncExcCompareIndicator: boolean;
    colIncExcUpdateIndicator: boolean;
    matchesAreExcepIndicator: boolean;
    terrName: string;
    existTerrCode: string;
    newTerrCode: string;
    refreshedBy: string;
    changesAppliedIndicator: string = "";
}