import { Component, Inject, ViewEncapsulation, NgZone, AfterViewInit, ViewContainerRef, DoCheck } from '@angular/core';
import { DatePipe } from '@angular/common';
import { Router, ActivatedRoute } from '@angular/router';
import { DialogService } from '@progress/kendo-angular-dialog';
import { GroupDescriptor, process, State } from '@progress/kendo-data-query';
import { GridComponent, GridDataResult, DataStateChangeEvent } from '@progress/kendo-angular-grid';
import { BaseComponent, ButtonPanelAccess, ItemData } from '../../common/base.component';
import { Formats, ToasterType, UserMessages, ApiActionName, CodesGLItemConstants, GridSelectionMode } from '../../common/constants';
import { ParisDBService, AuthenticationService, AutocompleteService } from '../../../../providers/providers.component';
import { FormsModule, ControlValueAccessor } from '@angular/forms';
import { ToastsManager, ToastOptions } from 'ng2-toastr/ng2-toastr';
import { GlobalSettings } from '../../../config/global-settings';
import { TreeModule, TREE_ACTIONS, KEYS, IActionMapping, ITreeOptions } from 'angular-tree-component';

@Component({
    selector: 'financialtblslangcodes',
    templateUrl: './financialtblslangcodes.component.html',
    encapsulation: ViewEncapsulation.None,    
    host: {
        '(window:resize)': 'onWindowResize($event)'
    }
})

export class FinancialTblsLangCodesComponent extends BaseComponent {
    public columns = GridModel;
    public GridResult: any;
    public localvariables: LocalVariables;

    public selectedValue: string = "";
    public searchApplicationDesc: string;
    public appSelectedValue: string;
    private objectsToBeDeleted: Array<number> = [];
    public chkboxesRequired: boolean = false;
    public isFocus: boolean = false;


    constructor(public service: ParisDBService, public AutoService: AutocompleteService, public aservice: AuthenticationService, public _router: Router, private zone: NgZone, private _message: DialogService, private route: ActivatedRoute, public toastr: ToastsManager, vcr: ViewContainerRef, public toastrOptions: ToastOptions, private globalSettings: GlobalSettings) {
        super(_router, aservice, _message, toastr, vcr, toastrOptions, service);
        this.entity = new Entity();
        this.GridResult = new Array<Entity>();
        this.GetFinancialLangCodes();
        this.togglePanel.ShowPanelResult = true;
        this.togglePanel.showPanelUpdate = false;
    }

    ngOnInit() {
        this.panSizeMarginForChildPage = -4;
        this.SetSpliterHeight(window.innerHeight);
        this.windowCurrentHeight = window.innerHeight;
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

    onRecentChange(e) {
        if (this.entity.formattedrecentIndicator)
            this.entity.recentIndicator = 1;
        else
            this.entity.recentIndicator = 0;
        this.GetFinancialLangCodes();
    }

    private GetFinancialLangCodes(): void {
        this.gridData = null;
        this.isLoading = true;
        if (this.mode != UserMessages.PageModeEdit)
            this.selectedRow = null;
        this.service.SearchData(this.entity, this.controllerName).subscribe(result => {
            if (result.json().message.status) {
                this.GridResult = result.json().entityList;
                this.loadData();
                if (this.selectedRow)
                    this.onSelectrow(this.selectedRow);
                else
                    this.onReturn();
                this.disableEditDeletewithNoResult();
            }
            else
                this.showMessage(result.json().message.lastUserMessage);
            this.isLoading = false;

        },
            errData => { this.isLoading = false; });
    }

    private insertUpdateLangCodes(): void {
        this.service.InsertUpdateData(this.entity, this.controllerName).subscribe(result => {
            this.message = result.json();
            this.disableSaveButton = false;
            if (this.message.status) {
                this.close();
                this.GetFinancialLangCodes();
                this.showToastrMessage(this.message.lastUserMessage, '', ToasterType.Success);
                this.setButtonAccessFromActualPageMatrix();
            }
            else
                this.showMessage(this.message.lastUserMessage, UserMessages.showMessageTitle, this.message.userMessages);
            this.isLoading = false;
        },
            function (error) {
                this.isLoading = false;
            });
    }

    private deleteLangCodes(): void {
        this.isLoading = true;
        this.disableAllButtons();
        this.service.DeleteByEntity(this.entity, this.controllerName).subscribe(result => {
            this.message = result.json();
            if (this.message.status) {
                this.selectedRow = null;
                this.highlightedRows = [];
                this.GetFinancialLangCodes();
                this.setTogglePanel(true, false, false);
                this.ChangePanSizeToMax();
                this.showToastrMessage(this.message.lastUserMessage, '', ToasterType.Success);
            }
            else
                this.showMessage(this.message.lastUserMessage, UserMessages.showMessageTitle, this.message.userMessages);
            this.setButtonAccessFromActualPageMatrix();
            this.isLoading = false;
        },
            function (error) {
                this.setButtonAccessFromActualPageMatrix();
                this.isLoading = false;
            });
    }

    private getDetailsOfLangCodes(): void {
        this.isLoading = true;
        this.service.SearchDataForDetail(this.entity, this.controllerName).subscribe(result => {
            if (result.json().message.status) {
                this.entity = result.json().entity;
                this.setGridScrollPosition();
            }
            else
                this.showMessage(result.json().message.lastUserMessage);
            this.isLoading = false;
        },
            function (error) { });
    }

    onClickAdd() {
        this.mode = UserMessages.PageModeAdd;
        this.entity = new Entity();
        this.entity.Flag = this.ActionFlags.Add;
        this.setTogglePanel(true, false, true);
        this.ChangePanSizeToMin();
        this.disableAllButtons();
        this.selectedRow = null;
        this.highlightedRows = [];
    }

    onClickUpdate() {
        if (this.selectedRow) {
            this.entity.Flag = this.ActionFlags.Update;
            this.mode = UserMessages.PageModeEdit;
            this.isLoading = false;
            this.setTogglePanel(true, true, true);
            this.ChangePanSizeToMin();
            this.disableAllButtons();
            this.setGridScrollPosition();
        }
        else
            this.showMessage(UserMessages.OnEditNoRecordSelectedError, 'Validation Error');
    }

    onClickDelete() {
        if (this.selectedRow && this.entity.langCd != null && this.entity.langCd != "" && this.entity.langNm != null && this.entity.langNm != "") {
            this.showConfirmation().subscribe(result => {
                this.confirmResult = result;
                if (this.confirmResult.value) {
                    this.deleteLangCodes();
                }
            });
        }
        else
            this.showMessage(UserMessages.OnDeleteNoRecordSelectedError);
    }

    onClickSave() {
        this.disableSaveButton = true;
        this.isLoading = true;
        this.insertUpdateLangCodes();
    }

    onItemChange(value) {

        this.appSelectedValue = value;
    }

    onCheckBoxClick(itemSelected) {
        let index: number = this.objectsToBeDeleted.indexOf(itemSelected.langCd);
        if (index !== -1)
            this.objectsToBeDeleted.splice(index, 1);
        else
            this.objectsToBeDeleted.push(itemSelected.langCd);
    }

    onSelectrow(e) {
        this.setEventPreAction(e);
        this.ChangePanSizeToHalf();
    }

    onDoubleClick(e) {
        this.setEventPreAction(e);
        this.ChangePanSizeToHalf();
    }

    onClickCancel() {
        this.close();
    }

    private setEventPreAction(e) {
        this.selectedRow = e;
        this.entity = e.dataItem;
        this.getDetailsOfLangCodes();
        this.setTogglePanel(true, true, false);
    }

    closeChild() {
        this.close();
        if (this.selectedRow)
            this.onSelectrow(this.selectedRow);
    }

}

export class Entity {
    LangCd: string;
    LangNm: string;
}

export const GridModel = [{
    field: 'langCd',
    title: 'Language Code',
    width: 120,
    filterable: true,

}, {
    field: 'langNm',
    title: 'Language Description',
    width: 220,
    filterable: true,

}];

export class LocalVariables {
    langCd: string;
    langNm: string;
    action: CharacterData;

}
