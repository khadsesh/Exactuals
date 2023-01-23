import { Component, ViewContainerRef, Router, NgZone } from '../../angular.component';
import { BaseComponent } from '../../common/base.component';
import { ParisDBService, AuthenticationService } from '../../../../providers/providers.component';
import { DialogService } from '../../kendo.component';
import { GlobalSettings } from '../../../config/global-settings';
import { ToastsManager, ToastOptions } from 'ng2-toastr/ng2-toastr';
import { ToasterType, UserMessages } from '../../common/constants';

@Component({
    selector: 'schdahierarchycolumnorder',
    templateUrl: './schdahierarchycolumnorder.component.html',
    host: { '(window:resize)': 'onWindowResize($event)' }
})

export class SetupStmtSchdAHierarchyColumnOrderComponent extends BaseComponent {
    private disableResequence: boolean = false;
    private statementId: number;
    private resequenceList: any[] = new Array();

    constructor(public _router: Router, public aservice: AuthenticationService, public _message: DialogService, public toastr: ToastsManager, public vcr: ViewContainerRef, public toastrOptions: ToastOptions, private globalSettings: GlobalSettings, public service: ParisDBService, public zone: NgZone) {
        super(_router, aservice, _message, toastr, vcr, toastrOptions, service);
        this.entity = new Entity();
        this.selectedMenuValue = '/participation/setup-stmt-schdahierarchy';
        this.statementSetupMenuData.splice(6, 1);
    }

    ngOnInit() {
        this.setWindowAccessId(this.globalSettings);
        this.SetSpliterHeight(window.innerHeight);
        this.getStatementId();
        this.gridSearch();
    }

    ngDoCheck() {
        this.SetSpliterHeight(window.innerHeight - this.naturalSrce);
        this.windowCurrentHeight = window.innerHeight;
        this.config.height = this.setGridViewHeight(50);
    }

    private getNaturalSourceHeight(e) {
        this.naturalSrce = e;
    }

    private getStatementId() {
        if (this.statementId) {
            this.entity.statementId = this.statementId;
        }
        else if (localStorage.getItem("selectedSetupStmtNode")) {
            this.entity.statementId = this.statementId = JSON.parse(localStorage.getItem("selectedSetupStmtNode")).rootId;
        }
        else {
            this.showMessage("Please select a Statement");
            this.globalSettings.currentScreen.routelink = "/participation/setup-stmt";
            this.navigateToParentChildPage(this.globalSettings, this.zone);
        }
    }

    private onClickResequence() {
        this.resequenceList = [];
        for (var i = 1; i <= this.gridData.data.length; i++) {
            this.resequenceList.push({ "key": this.gridData.data[i-1].columnSeqNumber, "value": i });
        }
        if (this.gridData.total > 1) {
            this.disableResequence = true;
            this.getStatementId();
            this.entity.resequenceEntity.stringSequence = "";
            for (var i = 1; i <= this.gridData.data.length; i++) {
                if (i == this.gridData.data.length)
                    this.entity.resequenceEntity.stringSequence = this.entity.resequenceEntity.stringSequence + i + '=' + this.resequenceList.find(d => d.key == i).value;
                else
                    this.entity.resequenceEntity.stringSequence = this.entity.resequenceEntity.stringSequence + i + '=' + this.resequenceList.find(d => d.key == i).value + '|';
            }
            this.resequence();
        }
    }

    private resequence() {
        this.isLoading = true;
        this.entity.flag = this.ActionFlags.Add;
        this.service.PostData(this.entity, "SetupStmtSchdAHierarchyColumnOrder", "InsertUpdateDetails").subscribe(result => {
            this.disableResequence = true;
            this.message = result.json();
            if (this.message.status) {
                this.showToastrMessage('Resequencing Successful', '', ToasterType.Success);
                this.gridSearch();
            }
            else
                this.showMessage(this.message.lastUserMessage, UserMessages.showMessageTitle, this.message.userMessages);
            this.isLoading = false;
        }, errData => { this.disableResequence = true; this.isLoading = false });
    }

    private gridSearch() {
        this.isLoading = true;
        this.gridData = null;
        this.GridResult = null;
        if (this.mode != UserMessages.PageModeEdit)
            this.selectedRow = null;
        this.service.SearchData({ statementId: this.entity.statementId }, "SetupStmtSchdAHierarchyColumnOrder").subscribe(result => {
            if (result.json().message.status) {
                this.GridResult = result.json().entityList;
                if (this.selectedRow)
                    this.onSelectGridRow(this.selectedRow);
                else
                    this.onReturn();
                this.loadData();
                this.postLoadGridData();
            }
            else {
                this.showMessage(result.json().message.lastUserMessage, UserMessages.showMessageTitle, result.json().message.userMessages);
                this.loadData();
            }
            this.isLoading = false;
        }, errData => { this.isLoading = false });
    }

    public postLoadGridData() {
        this.GridResult.length ? this.disableResequence = false : this.disableResequence = true;
        this.setButtonPanelAccess(true, true, true);
    }

    private onClickBack() {
        this.globalSettings.currentScreen.routelink = "/participation/setup-stmt-schdahierarchy";
        this.navigateToParentChildPage(this.globalSettings, this.zone);
    }

    GridModel = [{ field: 'columnCode', title: 'Schedule A Column', width: 100, filterable: true }]
}

class Entity {
    statementId: number;
    columnId: number;
    resequenceEntity: ResequenceEntity = new ResequenceEntity();
}

class ResequenceEntity {
    indicator: string = "C";
    stringSequence: string;
}