import { Component, Inject, ViewEncapsulation, NgZone, AfterViewInit, ViewContainerRef, DoCheck } from '@angular/core';
import { Router, ActivatedRoute } from '@angular/router';
import { GroupDescriptor, process, State } from '@progress/kendo-data-query';
import { GridComponent, GridDataResult, DataStateChangeEvent } from '@progress/kendo-angular-grid';
import { DialogService } from '@progress/kendo-angular-dialog';
import { BaseComponent, ItemData, ButtonPanelAccess, ItemDataComplex } from '../../common/base.component';
import { Formats, ToasterType, SearchSetting, SystemCodeConstants, UserMessages, ApiActionName, MarketFlag, ApplicationCodesChar, SpliterConfig } from '../../common/constants';
import { ParisDBService, AuthenticationService, AutocompleteService } from '../../../../providers/providers.component';
import { FormsModule, ControlValueAccessor } from '@angular/forms';
import { ToastsManager, ToastOptions } from 'ng2-toastr/ng2-toastr';
import { GlobalSettings } from '../../../config/global-settings';

@Component({
    selector: 'codesmarketgroupmatrix',
    templateUrl: './codesmarketgroupmatrix.component.html',
    encapsulation: ViewEncapsulation.None,    
    host: {
        '(window:resize)': 'onWindowResize($event)'
    }
})

export class CodesMarketGroupMatrixComponent extends BaseComponent {
    private columns = GridModel;
    private localvariables: LocalVariables;
    private gridMadeForMarketData: any[];
    private gridParticipationData: any[];
    private madeForMarketColumns = madeForMarketGridModel;
    private participationColumns = participationGridModel;
    private customMarketGridData: GridDataResult;
    private customParticipationGridData: GridDataResult;
    public stateMadeForMarket: State = { skip: 0, take: 20 };
    public stateParticipation: State = { skip: 0, take: 20 };
    constructor(public service: ParisDBService, public AutoService: AutocompleteService, public aservice: AuthenticationService, public _router: Router, private zone: NgZone, private _message: DialogService, private route: ActivatedRoute, public toastr: ToastsManager, vcr: ViewContainerRef, public toastrOptions: ToastOptions, private globalSettings: GlobalSettings) {
        super(_router, aservice, _message, toastr, vcr, toastrOptions, service);
    }

    ngOnInit() {
        this.SetSpliterHeight(window.innerHeight);
        this.windowCurrentHeight = window.innerHeight;
        this.config.height = (this.config.height / 2) - SpliterConfig.DyanmicGridHeight;
        this.localvariables = new LocalVariables();
        this.entity = new Entity();
        this.buttonPanelAccess.DisableEdit = true;
        this.buttonPanelAccess.DisableAdd = true;
        this.buttonPanelAccess.DisableDelete = true;
        this.sub = this.route.params.subscribe(params => {
            if (this.globalSettings != null && this.globalSettings.routeWinIdMapping != null) {
                var detail = this.globalSettings.routeWinIdMapping.find(i => i.routeLink == this.currenturl);
                if (detail != null) {
                    this.buttonPanelAccess.WindowId = detail.winid;
                    this.buttonPanelAccess.EncruptedWindowId = detail.winidencrypted;
                    this.GetWindowAccessForUserRole();
                }
            }
        });
    }

    ngDoCheck() {
        this.config.height = this.setGridViewHeight(50);
    }

    private getMarketMatrixParticipant() {
        this.isLoading = true;
        this.service.GetData(null, this.controllerName, ApiActionName.GetMarketMatrixParticipant).subscribe(result => {
            if (result.json().message.status) {
                this.GridResult = result.json().entityList;
                this.loadData();
                this.isLoading = false;
            }
            else {
                this.showMessage(result.json().message.lastUserMessage);
                this.isLoading = false;
            }
        },
            errData => { this.isLoading = false; });
    }

    private getMarketMatrixResidual() {
        this.isLoading = true;
        this.service.GetData(null, this.controllerName, ApiActionName.GetMarketMatrixResidual).subscribe(result => {
            if (result.json().message.status) {
                this.GridResult = result.json().entityList;
                this.loadData();
                this.isLoading = false;
            }
            else {
                this.showMessage(result.json().message.lastUserMessage);
                this.isLoading = false;
            }
        },
            errData => { this.isLoading = false; });
    }

    private addMarketGroupMatrix() {
        this.isLoading = true;

        this.service.InsertUpdateData(
            {
                madeForMarketCode: this.entity.madeForMarketCode,
                releaseToMarketGroupCode: this.entity.releaseToMarketGroupCode,
                applicationCode: this.localvariables.ApplicationCode,
                Flag: this.entity.Flag
            }
            , this.controllerName).subscribe(result => {
                this.isLoading = false;
                this.message = result.json();
                if (this.message.status) {
                    this.showToastrMessage(this.message.lastUserMessage, '', ToasterType.Success);
                    if (this.localvariables.ApplicationCode == ApplicationCodesChar.Participation) {
                        this.getMarketMatrixParticipant();
                    }
                    else {
                        this.getMarketMatrixResidual();
                    }
                }
                else {
                    this.showMessage(this.message.lastUserMessage, UserMessages.showMessageTitle, this.message.userMessages);
                }
            },
            errData => { this.isLoading = false; });
    }

    private deleteMarketGroupMatrix() {
        this.isLoading = true;
        this.service.DeleteByEntity(
            {
                madeForMarketCode: this.entity.madeForMarketCode,
                releaseToMarketGroupCode: this.entity.releaseToMarketGroupCode,
                applicationCode: this.localvariables.ApplicationCode
            }, this.controllerName).subscribe(result => {
                this.message = result.json();
                this.isLoading = false;
                if (this.message.status) {
                    this.showToastrMessage(this.message.lastUserMessage, '', ToasterType.Success);
                    if (this.localvariables.ApplicationCode == ApplicationCodesChar.Participation) {
                        this.getMarketMatrixParticipant();
                    }
                    else {
                        this.getMarketMatrixResidual();
                    }
                }
                else
                    this.showMessage(this.message.lastUserMessage, UserMessages.showMessageTitle, this.message.userMessages);
            },
            errData => { this.isLoading = false; });
    }

    private getMadeForMarketTypeList() {
        this.gridMadeForMarketData = null;
        this.isLoading = true;
        this.entity.marketIndicator = 1
        this.getMarketCodeList();
    }

    private getResidualMarketGroupTypeList() {
        if (this.localvariables.ApplicationCode == ApplicationCodesChar.Participation) {
            this.entity.marketIndicator = 2;
            this.getMarketCodeList(MarketFlag.ParticipationsMarketGroup);
        }
        else {
            this.entity.selectIndicator = 1
            this.getMarketGroupList();
        }
    }

    private getMarketCodeList(marketFlag: MarketFlag = MarketFlag.MadeForMarket) {
        this.isLoading = true;
        this.service.GetData({ marketIndicator: this.entity.marketIndicator }, this.controllerName, ApiActionName.GetMarketCodeList).subscribe(result => {
            if (result.json().message.status) {
                if (marketFlag == MarketFlag.MadeForMarket) {
                    this.gridMadeForMarketData = result.json().entityList;
                    this.customLoadData(marketFlag);
                }
                if (marketFlag == MarketFlag.ParticipationsMarketGroup) {
                    this.gridParticipationData = result.json().entityList;
                    this.customLoadData(marketFlag);
                }
                this.isLoading = false;
            }
            else {
                this.showMessage(result.json().message.lastUserMessage);
                this.isLoading = false;
            }
        },
            errData => { this.isLoading = false; });
    }

    private getMarketGroupList() {
        this.isLoading = true;
        this.service.GetData({ selectIndicator: this.entity.selectIndicator }, this.controllerName, ApiActionName.GetMarketGroupList).subscribe(result => {
            if (result.json().message.status) {
                this.gridParticipationData = result.json().entityList;
                this.customLoadData(MarketFlag.ParticipationsMarketGroup)
                this.isLoading = false;
            }
            else {
                this.showMessage(result.json().message.lastUserMessage);
                this.isLoading = false;
            }
        },
            errData => { this.isLoading = false; });
    }

    private onSelectrow(e) {
        this.entity = e.dataItem;
        this.entity.Flag = this.ActionFlags.Delete;
    }

    private onGridParticipationSelectrow(e) {
        if (this.localvariables.ApplicationCode == ApplicationCodesChar.Participation) {
            this.entity.releaseToMarketGroupCode = e.dataItem.code.trim();
        }
        else {
            this.entity.releaseToMarketGroupCode = e.dataItem.r2mGroupCode.trim();
        }
        this.entity.Flag = this.ActionFlags.Add;

    }

    private onGridMadeForMarketSelectrow(e) {
        this.entity.madeForMarketCode = e.dataItem.code.trim();
        this.entity.Flag = this.ActionFlags.Add;
    }

    private onRdParticipationsClick() {
        this.localvariables.ApplicationCode = ApplicationCodesChar.Participation;
        this.participationColumns = participationGridModel;
        GridModel.find(f => f.field == "releaseToMarketGroupDescription").title = "Participations Market Group";
        this.getMarketMatrixParticipant();
        this.getCommonData();
    }

    private onRdResidualsClick() {
        this.localvariables.ApplicationCode = ApplicationCodesChar.Residual;
        this.participationColumns = participationResidualGridModel;
        GridModel.find(f => f.field == "releaseToMarketGroupDescription").title = "Residuals Market Group";
        this.getMarketMatrixResidual();
        this.getCommonData();
    }

    private getCommonData() {

        this.getMadeForMarketTypeList();
        this.getResidualMarketGroupTypeList();
    }

    private onClickApply() {
        if (this.entity != null && this.entity.madeForMarketCode != null && this.entity.releaseToMarketGroupCode != null && this.entity.Flag == this.ActionFlags.Add) {
            this.entity.Flag = this.ActionFlags.Add;
            this.addMarketGroupMatrix();
        }
        else {
            this.showMessage(UserMessages.MarketGroupMatrixApplyError);
        }

    }

    private onClickRemove() {
        if (this.entity.madeForMarketCode != null && this.entity.madeForMarketCode != "" && this.entity.releaseToMarketGroupCode != null && this.entity.releaseToMarketGroupCode != "" && this.entity.Flag == this.ActionFlags.Delete) {
            this.deleteMarketGroupMatrix();
        }
        else {
            this.showMessage(UserMessages.MarketGroupMatrixDeleteError);
        }
    }

    private customLoadData(marketFlag: MarketFlag) {
        if (marketFlag == MarketFlag.MadeForMarket) {
            this.customMarketGridData = { data: this.gridMadeForMarketData, total: this.gridMadeForMarketData.length };
        }
        else {
            this.customParticipationGridData = { data: this.gridParticipationData, total: this.gridParticipationData.length };
        }
    }

    public dataStateChangeMadeForMarket(state: DataStateChangeEvent): void {
        this.stateMadeForMarket = state;
        this.customMarketGridData = process(this.gridMadeForMarketData, this.stateMadeForMarket);
    }

    public dataStateChangeParticipation(state: DataStateChangeEvent): void {
        this.stateParticipation = state;
        this.customParticipationGridData = process(this.gridParticipationData, this.stateParticipation);
    }


    resetFilterMadeForMarket(): void {
        this.stateMadeForMarket.filter = undefined;
        this.customMarketGridData = { data: this.gridMadeForMarketData, total: this.gridMadeForMarketData.length };
    }

    resetFilterParticipation(): void {
        this.stateParticipation.filter = undefined;
        this.customParticipationGridData = { data: this.gridParticipationData, total: this.gridParticipationData.length };
    }
}
const GridModel = [{
    field: 'madeForMarketCode',
    title: 'madeForMarketCode',
    width: 0,
    filterable: true,
    hidden: true
},
{
    field: 'madeForMarketDescription',
    title: 'Made For Market',
    width: 200,
    filterable: true,
}
    , {
    field: 'releaseToMarketGroupCode',
    title: 'releaseToMarketGroupCode',
    filterable: true,
    hidden: true
},
{
    field: 'releaseToMarketGroupDescription',
    title: 'Participations Market Group',
    width: 200,
    filterable: true,
}]


const madeForMarketGridModel = [{
    field: 'code',
    title: 'code',
    width: 0,
    filterable: true,
    hidden: true
},
{
    field: 'description',
    title: 'Made For Market',
    width: 200,
    filterable: true,
}];

const participationGridModel = [{
    field: 'code',
    title: 'code',
    width: 0,
    filterable: true,
    hidden: true
},
{
    field: 'description',
    title: 'Participation Market Groups ',
    width: 200,
    filterable: true,
}];

const participationResidualGridModel = [{
    field: 'r2mGroupCode',
    title: 'r2mGroupCode',
    width: 0,
    filterable: true,
    hidden: true
},
{
    field: 'r2mGroupDescription',
    title: 'Residuals Market Group',
    width: 200,
    filterable: true,
}]


class Entity {
    selectIndicator: number;
    marketIndicator: number;
    madeForMarketCode: string;
    madeForMarketDescription: string;
    releaseToMarketGroupCode: string;
    releaseToMarketGroupDescription: string;
    code: string;
    description: string;
    applicationCode: string;
};

class LocalVariables {
    ApplicationCode: string;
}