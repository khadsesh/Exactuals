import { Component, ViewContainerRef, Router } from '../../angular.component';
import { BaseComponent, ItemData } from '../../common/base.component';
import { ParisDBService, AuthenticationService, AutocompleteService } from '../../../../providers/providers.component';
import { DialogService } from "../../kendo.component";
import { ToastsManager, ToastOptions } from 'ng2-toastr/ng2-toastr';
import { GlobalSettings } from '../../../config/global-settings';
import { ToasterType, UserMessages, ApiActionName } from '../../common/constants';
import { forkJoin } from 'rxjs/observable/forkJoin';

@Component({
    selector: 'setupstmtthirdpartyparticipation',
    templateUrl: './setupstmtthirdpartyparticipations.component.html',
    host: { '(window:resize)': 'onWindowResize($event)' }
})

export class SetupStmtThirdPartyParticipationsComponent extends BaseComponent {
    private flyOffMode: string = '';
    private tempFlyoffRow: any;
    private autoDataSource: AutoDataSource;
    private participantName: string;
    private obligationNumber: string;
    selectedProcessStmtId: any;
    selectedContractId: any;
    selectedStmtId: any;
    selectedPartShareStmtId: any;

    constructor(public router: Router, public aservice: AuthenticationService, public _message: DialogService, public toastr: ToastsManager, private globalSettings: GlobalSettings, public vcr: ViewContainerRef, public toastrOptions: ToastOptions, public service: ParisDBService, private autoservice: AutocompleteService) {
        super(router, aservice, _message, toastr, vcr, toastrOptions, service);
        this.isLoading = true;
        this.entity = new Entity();
        this.autoDataSource = new AutoDataSource();
        this.selectedMenuValue = '/participation/setup-stmt-3rdParty';
    }

    ngOnInit() {
        this.overrideActualAccessControl(true, false, true);
        this.setWindowAccessId(this.globalSettings);
        this.SetSpliterHeight(window.innerHeight);
        this.setEntity();
        this.fillAutoCompleteAndGrid();
    }

    ngDoCheck() {
        this.SetSpliterHeight(window.innerHeight - this.naturalSrce);
        this.windowCurrentHeight = window.innerHeight;
        this.config.height = this.setGridViewHeight(50);
    }

    private getNaturalSourceHeight(e) {
        this.naturalSrce = e;
    }

    private fillAutoCompleteAndGrid() {
        forkJoin([this.autoservice.GetListItemData({ itemData: this.entity.statementId, itemValue: this.entity.groupId }, ApiActionName.GetStmtThirdPartDetail),
        this.service.SearchData({ groupId: this.entity.groupId, StatementId: this.entity.statementId }, this.controllerName)]).subscribe(results => {
            this.autoDataSource.StatementData = results[0].json();
            let tempParticipantStatementData = [];
            results[0].json().forEach(d => {
                if (d.sortOrder === "DP")
                    tempParticipantStatementData.push(d);
            });
            this.autoDataSource.ParticipantStatementData = tempParticipantStatementData;
            this.bindGrid(results[1].json());
            this.isLoading = false;
        }, errData => { this.isLoading = false });
    }

    private setEntity() {
        let selectedNode = localStorage.getItem("selectedSetupStmtItemHierarchy") ? JSON.parse(localStorage.getItem("selectedSetupStmtItemHierarchy")) : null;
        let selectedSetupStmtNode = localStorage.getItem("selectedSetupStmtNode") ? JSON.parse(localStorage.getItem("selectedSetupStmtNode")) : null;
        let selectedContractGroup = localStorage.getItem("selectedContractGroup") ? JSON.parse(localStorage.getItem("selectedContractGroup")) : null;
        this.entity.statementId = selectedSetupStmtNode.rootId;
        this.entity.groupId = selectedContractGroup.groupId;
        this.entity.flag = this.mode == "Add" ? this.ActionFlags.Add : this.ActionFlags.Update;
    }

    private onBasedForDeemedAmountChange(value) {
        this.entity.deemedStmtId = value;
        this.entity.selectedBasedForDeemedAmount = this.getItemData(this.autoDataSource.StatementData, value, null);
    }

    private onStatementChange(value) {
        this.entity.partShareStmtId = value;
        this.entity.selectedStatement = this.getItemData(this.autoDataSource.ParticipantStatementData, value, null);
    }

    public postonSelectGridRow(e) {
        this.setEntity();
        this.selectedContractId = this.entity.contractId;
        this.selectedProcessStmtId = this.entity.processStmtId;
        this.selectedPartShareStmtId = this.entity.statementId;
        this.getGridSelectedRecord({ statementId: this.entity.statementId, contractId: this.entity.contractId, ProcessStmtId: this.entity.processStmtId });
        this.participantName = this.entity.partName;
        this.obligationNumber = this.entity.obligationNumber;
    }

    public postSelectedRecord() {
        this.entity.selectedBasedForDeemedAmount = this.getItemData(this.autoDataSource.StatementData, this.entity.deemedStmtId, null);
        this.entity.selectedStatement = this.getItemData(this.autoDataSource.ParticipantStatementData, this.entity.partShareStmtId, null);
        this.entity.partName = this.participantName;
        this.entity.obligationNumber = this.obligationNumber;
    }

    public postInsertUpdateGrid() {
        this.setEntity();
        this.getGridData(this.entity);
    }

    private validateFields() {
        if (this.entity.excludeIndicator == true || this.entity.bonusOnlyIndicator == true) {
            this.entity.deemedIndicator = false;
            this.entity.deemedPreBreakPct = null;
            this.entity.deemedPostBreakPct = null;
            this.onBasedForDeemedAmountChange(null);
            this.entity.deemedItemCode = null;
            this.entity.deemedInitialComp = null;
            this.onStatementChange(null);
            this.entity.partShareItemCode = null;
            this.entity.partSharePct = null;
        }
        if (this.entity.deemedIndicator && !this.entity.deemedPostBreakPct) {
            this.showMessage("Please Enter Post Break Percent").subscribe(result => {
                this.setFocusAfterValidation("deemedPostBreakPct");
            });
            return false;
        }
        if (this.entity.deemedIndicator && !this.entity.deemedPreBreakPct) {
            this.showMessage("Please Enter Pre Break Percent").subscribe(result => {
                this.setFocusAfterValidation("deemedPreBreakPct");
            });
            return false;
        }
        if (this.entity.deemedIndicator && !this.entity.selectedBasedForDeemedAmount) {
            this.showMessage("Please Select any Deemed Statement").subscribe(result => {
                this.setFocusAfterValidation("basedForDeemedAmount");
            });
            return false;
        }
        if (this.entity.deemedIndicator && !this.entity.deemedItemCode) {
            this.showMessage("Please Select an Item Code").subscribe(result => {
                this.setFocusAfterValidation("deemedAmountFlyoff", "HTML");
            });
            return false;
        }
        if (this.entity.deemedInitialComp && !this.numberRangeValidation(this.entity.deemedInitialComp, 0.01, 999999999999.99, "Deemed Initial Compensation"))
            return false;

        if (!this.entity.selectedStatement && this.entity.partShareItemCode) {
            this.showMessage("Please select a Part share Statement").subscribe(result => {
                this.setFocusAfterValidation("statement");
            });
            return false;
        }
        if (this.entity.selectedStatement && !this.entity.partShareItemCode) {
            this.showMessage("Please select a Part share Item code").subscribe(result => {
                this.setFocusAfterValidation("PartShareItemflyoff", "HTML");
            });
            return false;
        }
        return true;
    }

    private onClickSave() {
        if (this.validateFields())
            this.onSaveUpdatethirdparty();
        else
            return false;
    }

    public onSaveUpdatethirdparty() {
        this.isLoading = true;
        if (this.entity.thirdPartyContractId == 0)
            this.entity.thirdPartyContractId = this.selectedContractId;
        if (this.entity.thirdpartyStmtId == 0)
            this.entity.thirdpartyStmtId = this.selectedProcessStmtId;
        if (this.entity.partShareStmtId == 0)
            this.entity.partShareStmtId = this.selectedPartShareStmtId;
        this.service.InsertUpdateData(this.entity, this.controllerName).subscribe(result => {
            this.message = result.json();
            if (this.message.status) {
                this.close();
                this.postInsertUpdateGrid();
                this.showToastrMessage(this.message.lastUserMessage, '', ToasterType.Success);
            }
            else {
                this.showMessage(this.message.lastUserMessage, UserMessages.showMessageTitle, this.message.userMessages);
                this.isLoading = false;
                this.setButtonAccessFromActualPageMatrix();
            }
            this.isLoading = false;
        },
            function (error) { this.isLoading = false; this.setButtonAccessFromActualPageMatrix(); });
    }

    private openFlyoffSearch(mode) {
        this.flyOffMode = mode;
    }

    private closeSearch() {
        this.flyOffMode = "";
        this.tempFlyoffRow = null;
    }

    private onClickFlyoff(e) {
        this.tempFlyoffRow = e;
    }

    private ondblClickflyoff(e) {
        switch (this.flyOffMode) {
            case "deemedAmountFlyoff":
                this.entity.deemedStmtId = e.dataItem.statementItemCode;
                break;
            case "PartShareItem":
                this.entity.partShareStmtId = e.dataItem.statementItemCode;
                break;
            case "StmtEpisodeItem":
                this.entity.stmtEpisodesItemCode = e.dataItem.statementItemCode;
                break;
            case "3rdPartyEpisodeItem":
                this.entity.thirdPartyEpisodesItemCode = e.dataItem.statementItemCode;
                break;
            default: break;
        }
        this.getInputfocusElem();
        this.closeSearch();
    }

    public postClearFlyOffSearch(source) {
        switch (source) {
            case "deemedAmountFlyoff":
                this.entity.deemedStmtId = null;
                break;
            case "PartShareItem":
                this.entity.partShareStmtId = null;
                break;
            case "StmtEpisodeItem":
                this.entity.stmtEpisodesItemCode = null;
                break;
            case "3rdPartyEpisodeItem":
                this.entity.thirdPartyEpisodesItemCode = null;
                break;
            default: break;
        }
    }

    private onFlyOffOk() {
        if (!this.tempFlyoffRow) {
            this.showMessage(UserMessages.okselectRecord);
            return;
        }
        this.ondblClickflyoff(this.tempFlyoffRow);
    }

    private closeChild() {
        this.close();
        if (this.selectedRow)
            this.onSelectGridRow(this.selectedRow);
    }

    GridModel = [{ field: 'excludeIndicator', title: 'Exclude', width: 50, filterable: true, template: '<input type="checkbox"[checked] = "dataItem.excludeIndicator" disabled />' },
    { field: 'partName', title: 'Participant', width: 150, filterable: true, },
    { field: 'obligationNumber', title: 'Statement', width: 150, filterable: true, },
    { field: 'deemedIndicator', title: 'Deemed', width: 50, filterable: true, template: '<input type= "checkbox" [checked]= "dataItem.deemedIndicator" disabled />' },
    { field: 'deemedParticipantName', title: 'Deemed Statement', width: 50, filterable: true, },
    { field: 'deemedItemCode', title: 'Deemed Based Item', width: 50, filterable: true, },
    { field: 'deemedPreBreakPct', title: 'Pre Break Deemed %', width: 50, filterable: true, },
    { field: 'deemedPostBreakPct', title: 'Post Break Deemed %', width: 50, filterable: true, },
    { field: 'deemedInitialComp', title: 'Initial Compensation', width: 50, filterable: true, },
    { field: 'partShareParticipantName', title: 'Participation Share Statement', width: 100, filterable: true, },
    { field: 'partShareItemCode', title: 'Part Share Item', width: 100, filterable: true, },
    { field: 'partSharePct', title: '% Applied', width: 50, filterable: true, },
    { field: 'stmtEpisodesCount', title: 'Stmt Episode Cnt', width: 50, filterable: true, },
    { field: 'thirdPartyEpisodesCount', title: '3rd Party Episode Cnt', width: 50, filterable: true, },
    { field: 'stmtEpisodesItemCode', title: 'Stmt Episode Item', width: 50, filterable: true, },
    { field: 'thirdPartyEpisodesItemCode', title: '3rd Party Episode Item', width: 50, filterable: true, }];
}

class Entity {
    statementId: number;
    groupId: number;
    excludeIndicator: Boolean;
    ProcessStmtId: number;
    partName: string;
    obligationNumber: string;
    deemedIndicator: Boolean;
    deemedStmtId: number;
    deemedParticipantName: string;
    deemedItemCode: string;
    deemedPreBreakPct: number;
    deemedPostBreakPct: number;
    deemedInitialComp: number;
    partShareStmtId: number;
    partShareParticipantName: string;
    partShareItemCode: string;
    partSharePct: number;
    stmtEpisodesCount: number;
    thirdPartyEpisodesCount: number;
    stmtEpisodesItemCode: string;
    thirdPartyEpisodesItemCode: string;
    contractId: number;
    thirdPartyContractId: number;
    thirdpartyStmtId: number;
    bonusOnlyIndicator: Boolean;
    selectedStatement: string;
    selectedBasedForDeemedAmount: string;
}

class AutoDataSource {
    StatementData: Array<ItemData>;
    ParticipantStatementData: Array<ItemData> = [];
}