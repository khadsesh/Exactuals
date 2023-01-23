import { Component, Inject, ViewEncapsulation, NgZone, AfterViewInit, ViewContainerRef, DoCheck } from '@angular/core';
import { Router, ActivatedRoute } from '@angular/router';
import { GroupDescriptor, process, State } from '@progress/kendo-data-query';
import { GridComponent, GridDataResult, DataStateChangeEvent } from '@progress/kendo-angular-grid';
import { DialogService } from '@progress/kendo-angular-dialog';
import { BaseComponent, ButtonPanelAccess, ItemDataComplex, ItemData } from '../../common/base.component';
import { Formats, ToasterType, SearchSetting, SystemCodeConstants, UserMessages, ApiActionName } from '../../common/constants';
import { ParisDBService, AuthenticationService, AutocompleteService } from '../../../../providers/providers.component';
import { FormsModule, ControlValueAccessor } from '@angular/forms';
import { ToastsManager, ToastOptions } from 'ng2-toastr/ng2-toastr';
import { GlobalSettings } from '../../../config/global-settings';

@Component({
    selector: 'codesmarketlist',
    templateUrl: './codesmarketlist.component.html',
    encapsulation: ViewEncapsulation.None,    
    host: {
        '(window:resize)': 'onWindowResize($event)'
    }
})

export class CodesMarketListComponent extends BaseComponent {

    private columns = GridModel;
    private localvariables: LocalVariables;


    constructor(public service: ParisDBService, public AutoService: AutocompleteService, public aservice: AuthenticationService, public _router: Router, private zone: NgZone, private _message: DialogService, private route: ActivatedRoute, public toastr: ToastsManager, vcr: ViewContainerRef, public toastrOptions: ToastOptions, private globalSettings: GlobalSettings) {
        super(_router, aservice, _message, toastr, vcr, toastrOptions, service);
    }

    ngOnInit() {
        this.panSizeMarginForChildPage = 4;
        this.SetSpliterHeight(window.innerHeight);
        this.windowCurrentHeight = window.innerHeight;
        this.localvariables = new LocalVariables();
        this.entity = new Entity();
        this.sub = this.route.params.subscribe(params => {
            if (this.globalSettings != null && this.globalSettings.routeWinIdMapping != null) {
                var detail = this.globalSettings.routeWinIdMapping.find(i => i.routeLink == this.currenturl);
                if (detail != null) {
                    this.buttonPanelAccess.WindowId = detail.winid;
                    this.buttonPanelAccess.EncruptedWindowId = detail.winidencrypted;
                    this.setButtonPanelAccess(true, true, true);
                }
            }
        });
    }

    ngDoCheck() {
        this.config.height = this.setGridViewHeight(50);
    }

    private getMarketCodeList() {
        this.isLoading = true;
        if (this.mode != UserMessages.PageModeEdit)
            this.selectedRow = null;
        this.service.SearchData(this.entity, this.controllerName).subscribe(result => {
            this.isLoading = false;
            if (result.json().message.status) {
                this.GridResult = result.json().entityList;
                this.buttonPanelAccess.DisableAdd = false;
                this.disableEditDeletewithNoResult();
                this.loadData();
                if (this.selectedRow)
                    this.onSelectrow(this.selectedRow);
                else
                    this.onReturn();
                this.disableEditDeletewithNoResult();
            }
            else {
                this.showMessage(result.json().message.lastUserMessage);
            }
        },
            errData => { this.isLoading = false; });
    }

    private getMarketCodeListDetail() {
        this.isLoading = true;
        this.service.SearchDataForDetail(this.entity, this.controllerName).subscribe(result => {
            this.isLoading = false;
            if (result.json().message.status) {
                this.entity = result.json().entity;
                this.entity.marketIndicator = this.localvariables.MarketIndicator;
                this.setGridScrollPosition();
            }
            else
                this.showMessage(result.json().message.lastUserMessage);
        },
            errData => { this.isLoading = false; });
    }

    private insertUpdateMarketList(): void {
        this.isLoading = true;
        this.entity.marketIndicator = this.localvariables.MarketIndicator;
        this.service.InsertUpdateData(this.entity, this.controllerName).subscribe(result => {
            this.disableSaveButton = false;
            this.isLoading = false;
            this.message = result.json();
            if (this.message.status) {
                this.close();
                this.getMarketCodeList();
                this.showToastrMessage(this.message.lastUserMessage, '', ToasterType.Success);
                this.setButtonAccessFromActualPageMatrix();
                this.setGridScrollPosition();
            }
            else
                this.showMessage(this.message.lastUserMessage, UserMessages.showMessageTitle, this.message.userMessages);
        },
            function (error) { this.isLoading = false; });
    }

    private deleteMarketList(): void {
        this.isLoading = true;
        this.disableAllButtons();
        this.service.DeleteByEntity(this.entity, this.controllerName).subscribe(result => {
            this.isLoading = false;
            this.message = result.json();
            if (this.message.status) {
                this.selectedRow = null;
                this.highlightedRows = [];
                this.getMarketCodeList();
                this.setTogglePanel(true, false, false);
                this.ChangePanSizeToMax();
                this.showToastrMessage(this.message.lastUserMessage, '', ToasterType.Success);
            }
            else {
                this.showMessage(this.message.lastUserMessage, UserMessages.showMessageTitle, this.message.userMessages);
                this.setButtonAccessFromActualPageMatrix();
            }
        },
            function (error) {
                this.setButtonAccessFromActualPageMatrix();
                this.isLoading = false;
            });
    }

    private onClickAdd() {
        this.mode = UserMessages.PageModeAdd;
        this.entity = new Entity();
        this.entity.Flag = this.ActionFlags.Add;
        this.setTogglePanel(true, true, true);
        this.ChangePanSizeToMin();
        this.disableAllButtons();
        this.selectedRow = null;
        this.highlightedRows = [];
    }

    private onClickUpdate() {
        if (this.selectedRow) {
            this.setTogglePanel(true, true, true);
            this.ChangePanSizeToMin();
            this.entity.Flag = this.ActionFlags.Update;
            this.mode = UserMessages.PageModeEdit;
            this.disableAllButtons();
        }
        else {
            this.entity = new Entity();
            this.showMessage(UserMessages.OnEditNoRecordSelectedError);
        }
    }

    private onClickDelete() {
        if ((this.selectedRow) && (this.entity.marketIndicator != null || (this.entity.marketIndicator <= 2 && this.entity.marketIndicator > 0))) {
            this.showConfirmation().subscribe(result => {
                this.confirmResult = result;
                if (this.confirmResult.value)
                    this.deleteMarketList();
            });
        }
        else
            this.showMessage(UserMessages.MarketGroupCodeDeleteError);
    }

    private onSelectrow(e) {
        this.setEventPreAction(e);
        this.ChangePanSizeToHalf();
    }

    private onDoubleClick(e) {
        this.setEventPreAction(e);
        this.ChangePanSizeToMin();
    }

    private setEventPreAction(e: any) {
        this.selectedRow = e;
        this.ChangePanSizeToMin();
        this.entity = e.dataItem;
        this.entity.marketIndicator = this.localvariables.MarketIndicator;
        this.getMarketCodeListDetail();
        this.setTogglePanel(true, true, false);
    }

    private onClickSave() {
        this.disableSaveButton = true;
        this.insertUpdateMarketList();
    }

    private onRdMadeForMarketClick() {
        this.mode = null;
        this.entity = new Entity();
        this.onReturn();
        this.localvariables.MarketIndicator = this.entity.marketIndicator = 1
        this.getMarketCodeList();
    }

    private onRdReleaseToMarketClick() {
        this.mode = null;
        this.entity = new Entity();
        this.onReturn();
        this.localvariables.MarketIndicator = this.entity.marketIndicator = 2
        this.getMarketCodeList();
    }

    private closeChild() {
        this.close();
        if (this.selectedRow)
            this.onSelectrow(this.selectedRow);
    }
}
const GridModel = [{
    field: 'code',
    title: 'Code',
    width: 0,
    filterable: true,
    hidden: true
},
{
    field: 'code',
    title: 'Code',
    width: 200,
    filterable: true,
}
    , {
    field: 'description',
    title: 'Description',
    width: 200,
    filterable: true,
}]


class Entity {
    code: string;
    description: string;
    marketDefault: boolean;
    marketIndicator: number;
};

class LocalVariables {
    MarketIndicator: number;
}
