import { Component, ViewContainerRef, NgZone, Router } from '../../angular.component';
import { State, process, GridDataResult, DataStateChangeEvent, DialogService } from '../../kendo.component';
import { BaseComponent } from '../../common/base.component';
import { ParisDBService, AuthenticationService } from '../../../../providers/providers.component';
import { GlobalSettings } from '../../../config/global-settings';
import { ToastsManager, ToastOptions } from 'ng2-toastr/ng2-toastr';
import { UserMessages } from '../../common/constants';

@Component({
    selector: 'payment-listclauses',
    templateUrl: './listclauses.component.html',
    host: { '(window:resize)': 'onWindowResize($event)' }
})

export class PaymentListClausesComponent extends BaseComponent {
    private customGridResult: any[];
    private customGridData: GridDataResult;
    private customGridState: State = { skip: this.state.skip, take: this.state.take };
    private customHighlightedRows: any[] = [];
    private localVariables: LocalVariables;

    constructor(public _router: Router, public aservice: AuthenticationService, public _message: DialogService, public toastr: ToastsManager, public vcr: ViewContainerRef, public toastrOptions: ToastOptions, private globalSettings: GlobalSettings, public service: ParisDBService, private zone: NgZone) {
        super(_router, aservice, _message, toastr, vcr, toastrOptions, service);
        this.entity = new Entity();
        this.localVariables = new LocalVariables();
        this.localVariables = JSON.parse(localStorage.getItem('SelectedPaymentData'));
        this.gridSearch();
    }

    ngOnInit() {
        this.overrideActualAccessControl(false, true, false);
        this.setWindowAccessId(this.globalSettings);
        this.SetSpliterHeight(window.innerHeight);
        this.windowCurrentHeight = window.innerHeight;
        this.customGridConfig = this.cloneGridConfig();
        this.customGridConfig.height = 300;
    }

    ngDoCheck() {
        this.config.height = this.setGridViewHeight(50);
    }

    ngOnDestroy() {
        localStorage.removeItem('SelectedPaymentData');
    }

    private gridSearch() {
        if (this.localVariables.templateId)
            this.getGridData({ templateId: this.localVariables.templateId });
        else
            this.onClickBack();
    }

    public postonSelectGridRow(e) {
        this.handleGridRowSelect(e);
    }

    public postonDoubleClickGridRow(e) {
        this.handleGridRowSelect(e);
    }

    private handleGridRowSelect(e) {
        this.entity.gridClauseId = e.dataItem.clauseId;
        this.ChangePanSizeToMax();
        this.setTogglePanel(true, false, false);
    }

    private onClickAdd() {
        this.customGridData = this.customGridResult = this.entity.clauseId = null;
        this.onClickAddRecord();
    }

    public postclickAddRecord() {
        this.getGridDataCustom();
    }

    private getGridDataCustom() {
        this.isLoading = true;
        this.service.GetData({
            templateId: this.localVariables.templateId, clauseId: this.entity.gridClauseId
        }, this.controllerName, "GetClausesRecordList").subscribe(result => {
            if (result.json().message.status) {
                this.customGridResult = result.json().entityList;
                this.customGridData = { data: this.customGridResult, total: this.customGridResult.length };
            }
            else {
                this.showMessage(result.json().message.lastUserMessage, UserMessages.showMessageTitle, result.json().message.userMessages);
                this.customGridData = { data: this.entity, total: 0 };
            }
            this.isLoading = false;
        }, errData => { this.isLoading = false; });
    }

    private onSelectGridRowCustom(e) {
        this.entity.clauseId = e.dataItem.clauseId;
    }

    private dataStateChangeCustom(state: DataStateChangeEvent): void {
        this.customGridState = state;
        this.customGridData = process(this.customGridResult, this.customGridState);
    }

    private resetFilterCustom(): void {
        this.customGridState.filter = undefined;
        this.customGridData = { data: this.customGridResult, total: this.customGridResult.length };
    }

    private onClickBack() {
        this.globalSettings.currentScreen.routelink = "/participation/payment-lettertemplates";
        this.navigateToParentChildPage(this.globalSettings, this.zone);
    }

    private onClickSave() {
        this.entity.templateId = this.localVariables.templateId;
        this.onClickSaveRecord(this.entity);
    }

    public postInsertUpdateGrid() {
        this.gridSearch();
    }

    public postonDeleteGridRow() {
        this.gridSearch();
    }

    private closeChild() {
        this.close();
        if (this.selectedRow)
            this.onSelectGridRow(this.selectedRow);
    }

    private onClickResequence() {
        if (this.gridData.total > 1) {
            this.entity.templateId = this.localVariables.templateId;
            this.entity.stringSequence = "";
            var datasourcedata = this.gridData.data;
            let RowNumber: number = 0;
            for (var i = 0; i < this.gridData.data.length; i++)
                if (i == datasourcedata.length - 1)
                    this.entity.stringSequence = this.entity.stringSequence + (i + 1) + '=' + datasourcedata[i].clauseId;
                else
                    this.entity.stringSequence = this.entity.stringSequence + (i + 1) + '=' + datasourcedata[i].clauseId + '|';
            this.updateListClausesReSequence();
        }
    }

    private updateListClausesReSequence() {
        this.isLoading = true;
        this.service.PostData(this.entity, this.controllerName, "Resequence").subscribe(result => {
            this.message = result.json();
            if (this.message.status)
                this.gridSearch();
            else
                this.showMessage(this.message.lastUserMessage, UserMessages.showMessageTitle, this.message.userMessages);
            this.isLoading = false;
        }, errData => { this.isLoading = false });
    }

    GridModel = [
        {
            field: 'templateId',
            title: 'Template Id',
            width: 20,
            filterable: true,
            hidden: true,
        },
        {
            field: 'clauseId',
            title: 'Clause Id',
            width: 20,
            filterable: true,
            hidden: true,
        },
        {
            field: 'sequenceNumber',
            title: 'Sequence Number',
            width: 60,
            filterable: true,
            format: '{0:d}',
            filter: 'numeric',
            alignment: 'text-center',
        },
        {
            field: 'clauseName',
            title: 'Clause Name',
            width: 100,
            filterable: true,
        },
        {
            field: 'clauseText',
            title: 'Clause Text',
            width: 500,
            filterable: true,
        }];

    CustomGridModel = [
        {
            field: 'clauseId',
            title: 'Clause Id',
            width: 20,
            filterable: true,
            hidden: true,
        },
        {
            field: 'clauseName',
            title: 'Name',
            width: 100,
            filterable: true,
        }, {
            field: 'clauseText',
            title: 'Text',
            width: 500,
            filterable: true,
        }];
}

class Entity {
    templateId: number;
    clauseId: number;
    gridClauseId: number;
    stringSequence: string;
}

class LocalVariables {
    templateId: number;
    signature: string;
    salutation: string;
    closing: string;
    logo: string;
    template: string;
}