import { Component, ViewContainerRef, NgZone, Router } from '../../angular.component';
import { DialogService } from '../../kendo.component';
import { BaseComponent } from '../../common/base.component';
import { ParisDBService, AuthenticationService } from '../../../../providers/providers.component';
import { GlobalSettings } from '../../../config/global-settings';
import { ToastsManager, ToastOptions } from 'ng2-toastr/ng2-toastr';

@Component({
    selector: 'setup-templates-stmt-wizard-order',
    templateUrl: './setuptemplatesstmtwizardorder.component.html',
    host: { '(window:resize)': 'onWindowResize($event)' }
})

export class SetupTemplatesStmtWizardOrderComponent extends BaseComponent {
    constructor(public _router: Router, public aservice: AuthenticationService, public _message: DialogService, public toastr: ToastsManager, public vcr: ViewContainerRef, public toastrOptions: ToastOptions, private zone: NgZone, private globalSettings: GlobalSettings, public service: ParisDBService) {
        super(_router, aservice, _message, toastr, vcr, toastrOptions, service);
        this.isLoading = true;
        this.entity = new Entity();
    }

    ngOnInit() {
        this.setEntity();
        this.overrideActualAccessControl(true, true, true);
        this.setWindowAccessId(this.globalSettings);
        this.SetSpliterHeight(window.innerHeight);
        this.service.GetData({ "contractId": this.entity.stmtId, "cGFlag": 'S' }, "SharedServices", "GetCotractGroupHeader").subscribe(result => {
            this.isLoading = true;
            this.entity.headerData = result.json().entity;
        }, errData => { this.isLoading = false });
        this.gridSearch();
    }

    ngDoCheck() {
        this.config.height = this.setGridViewHeight(50);
    }

    private setEntity() {
        this.entity.stmtId = JSON.parse(localStorage.getItem("selectedSetupStmtNode")) ? JSON.parse(localStorage.getItem("selectedSetupStmtNode")).rootId : null;
    }

    private gridSearch() {
        this.getGridData({ stmtId: this.entity.stmtId });
    }

    private onClickBack() {
        this.globalSettings.currentScreen.routelink = "/participation/setup-stmt";
        this.navigateToParentChildPage(this.globalSettings, this.zone);
    }


    private onClickResequence() {
        if (this.gridData.total > 1) {
            this.entity.stringSequence = "";
            var datasourcedata = this.gridData.data;
            let RowNumber: number = 0;
            for (var i = 0; i < this.gridData.data.length; i++)
                if (i == datasourcedata.length - 1)
                    this.entity.stringSequence = this.entity.stringSequence + (i + 1) + '=' + datasourcedata[i].versionId;
                else
                    this.entity.stringSequence = this.entity.stringSequence + (i + 1) + '=' + datasourcedata[i].versionId + '|';
            this.onClickSaveRecord(this.entity);
        }
    }

    public postInsertUpdateGrid() {
        this.gridSearch();
    }

    GridModel = [
        {
            field: 'versionId',
            title: 'versionId',
            width: 20,
            filterable: true,
            hidden: true,
        },
        {
            field: 'stmtItemDescription',
            title: 'Wizard Item',
            width: 300,
            filterable: true,
        },
        {
            field: 'wizardSequenceNumber',
            title: 'wizardSequenceNumber',
            width: 60,
            hidden: true,
        }];
}

class Entity {
    stmtId: number;
    stringSequence: string;
    headerData: string;
}