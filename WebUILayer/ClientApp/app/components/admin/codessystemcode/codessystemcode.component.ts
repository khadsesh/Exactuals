import { Component, Inject, ViewEncapsulation, NgZone, AfterViewInit, ViewContainerRef, DoCheck } from '@angular/core';
import { Router, ActivatedRoute } from '@angular/router';
import { DatePipe } from '@angular/common';
import { GroupDescriptor, process, State } from '@progress/kendo-data-query';
import { GridComponent, GridDataResult, DataStateChangeEvent } from '@progress/kendo-angular-grid';
import { TreeModule, TREE_ACTIONS, KEYS, IActionMapping, ITreeOptions } from 'angular-tree-component';
import { DialogService } from '@progress/kendo-angular-dialog';
import { BaseComponent, ItemData, ButtonPanelAccess, ItemDataComplex } from '../../common/base.component';
import { Formats, ToasterType, SearchSetting, SystemCodeConstants, UserMessages, ApiActionName } from '../../common/constants';
import { ParisDBService, AuthenticationService, AutocompleteService } from '../../../../providers/providers.component';
import { FormsModule, ControlValueAccessor } from '@angular/forms';
import { ToastsManager, ToastOptions } from 'ng2-toastr/ng2-toastr';
import { GlobalSettings } from '../../../config/global-settings';

@Component({
    selector: 'codessystemcode',
    templateUrl: './codessystemcode.component.html',
    encapsulation: ViewEncapsulation.None,    
    host: {
        '(window:resize)': 'onWindowResize($event)'
    }
})

export class CodesSystemCodeComponent extends BaseComponent {

    private columns = GridModel;
    private localvariables: LocalVariables;
    private codeTypeData: Array<ItemData>;
    private effectiveDate: Date;
    private expireDate: Date;


    constructor(public service: ParisDBService, public AutoService: AutocompleteService, public aservice: AuthenticationService, public _router: Router, private zone: NgZone, private _message: DialogService, private route: ActivatedRoute, public toastr: ToastsManager, vcr: ViewContainerRef, public toastrOptions: ToastOptions, private globalSettings: GlobalSettings) {
        super(_router, aservice, _message, toastr, vcr, toastrOptions, service);
    }

    ngOnInit() {
        this.panSizeMarginForChildPage = 5;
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
                    this.FillAutocomplete();

                }
            }
        });
    }

    ngDoCheck() {
        this.config.height = this.setGridViewHeight(50);
    }

    private FillAutocomplete() {
        this.getMarketCodeTypeAll();
    }

    private getMarketCodeTypeAll() {
        this.codeTypeData = new Array<ItemData>();
        this.isLoading = true;
        this.service.GetData(this.entity, this.controllerName, ApiActionName.GetMarketCodeTypeAll).subscribe(result => {
            this.isLoading = false;
            if (result.json().message.status) {
                let entityList = result.json().entityList;
                for (let i = 0; i < entityList.length; i++) {
                    this.codeTypeData.push({ itemData: entityList[i].codeTypeCode, itemValue: entityList[i].codeTypeCode })
                }
                if (this.mode == "Add") {
                    this.localvariables.selectedCodeTypeData = this.localvariables.newlyAddedCode;
                    this.localvariables.selectedCodeTypeValue = this.localvariables.newlyAddedCode;
                    this.getMarketSystemCode();
                }
            }
            else {
                this.showMessage(this.message.lastUserMessage);
            }
        },
            function (error) { this.isLoading = false; });
    }

    private getMarketSystemCode() {
        this.isLoading = true;
        this.entity.codeTypeCode = this.localvariables.selectedCodeTypeData;
        this.service.GetData(this.entity, this.controllerName, ApiActionName.GetMarketSystemCode).subscribe(result => {
            this.isLoading = false;
            if (result.json().message.status) {
                this.GridResult = result.json().entityList;
                this.setButtonPanelAccess(false, false, true);
                this.loadData();
                if (this.selectedRow)
                    this.onSelectrow(this.selectedRow);
                else
                    this.onReturn();
                this.disableEditDeletewithNoResult();
                this.setButtonPanelAccess(false, false, true);
            }
            else {
                this.showMessage(result.json().message.lastUserMessage);
            }
        },
            errData => { this.isLoading = false; });
    }

    private getMarketSystemCodeDetail() {
        this.isLoading = true;
        this.service.GetData(this.entity, this.controllerName, ApiActionName.GetMarketSystemCodeDetail).subscribe(result => {
            this.isLoading = false;
            if (result.json().message.status) {
                this.entity = result.json().entity;
                this.entity.codeTypeCode = this.localvariables.selectedCodeTypeData;
                this.effectiveDate = this.ConvertToDateFormat(this.entity.effectiveDate);
                this.expireDate = this.ConvertToDateFormat(this.entity.expireDate);
                this.entity.active = this.localvariables.active;
                this.setGridScrollPosition();
            }
            else {
                this.showMessage(result.json().message.lastUserMessage);

            }
        },
            errData => { this.isLoading = false; });
    }

    private insertUpdateSystemCodes() {
        this.isLoading = true;
        this.service.InsertUpdateData(this.entity, this.controllerName).subscribe(result => {
            this.disableSaveButton = false;
            this.isLoading = false;
            this.message = result.json();
            if (this.message.status) {
                this.setTogglePanel(true, false, false);
                this.ChangePanSizeToMax();
                this.localvariables.newlyAddedCode = this.entity.codeTypeCode;
                this.FillAutocomplete();
                if (this.entity.Flag == this.ActionFlags.Update) {
                    this.getMarketSystemCode();
                    this.getMarketSystemCodeDetail();
                    this.close();
                }
                this.showToastrMessage(this.message.lastUserMessage, '', ToasterType.Success);
                this.setButtonAccessFromActualPageMatrix();
            }
            else {
                this.isLoading = false;
                this.showMessage(this.message.lastUserMessage, UserMessages.showMessageTitle, this.message.userMessages);
            }

        },
            function (error) {
                this.isLoading = false;
            });
    }

    private onClickActivate() {
        if (this.entity.systemCode == null || this.entity.systemCode == 0) {
            this.showMessage(UserMessages.SystemCodeRowSelectActiveError);
            return
        }
        if (this.entity.expireDate == null) {
            this.showMessage(UserMessages.SystemCodeAlreadyActiveError);
            return
        }
        this.entity.actionIndicator = 1;
        this.entity.effectiveDate = this.convertDate(new Date(this.expireDate.setDate(this.expireDate.getDate() + 1)));
        this.effectiveDate = this.ConvertToDateFormat(this.entity.effectiveDate)
        this.expireDate = null;
        this.entity.expireDate = null;
        this.onClickUpdate();
    }

    private onClickAdd() {
        if (!this.localvariables.selectedCodeTypeData) {
            this.showMessage(UserMessages.CodesSystemCodeTypeError);
            return;
        }
        this.mode = UserMessages.PageModeAdd;
        this.entity = new Entity();
        this.effectiveDate = null;
        this.expireDate = null;
        this.entity.codeTypeCode = this.localvariables.selectedCodeTypeData;
        this.entity.Flag = this.ActionFlags.Add;
        this.setTogglePanel(true, false, true);
        this.ChangePanSizeToMin();
        this.disableAllButtons();
        this.selectedRow = null;
        this.highlightedRows = [];
    }

    private onClickSave() {
        if (this.expireDate != null && this.expireDate < this.effectiveDate) {
            this.showMessage(UserMessages.ExpirationDateError);
            return false;
        }
        if (this.expireDate != null && this.entity.expireComment == null) {
            this.showMessage(UserMessages.ExpirationMessageError);
            return false;
        }
        if (this.effectiveDate && !this.isValidDateRange("Effective Date", this.effectiveDate))
            return;
        if (this.expireDate && !this.isValidDateRange("Expiration Date", this.expireDate))
            return;
        if (!this.validateDate(this.entity.expireDate)) {
            if (this.entity.expireDate == Formats.DatePlaceHolder)
                this.entity.expireDate = null;
            else {
                this.showMessage("Invalid Expiration Date ");
                return;
            }
        }
        this.disableSaveButton = true;
        this.isLoading = true;
        this.insertUpdateSystemCodes()
    }

    private onClickUpdate() {
        if (this.selectedRow) {
            if (this.entity.expireDate) {
                this.showMessage(UserMessages.OnEditExpirationDateCheck);
                return;
            }
            this.setTogglePanel(true, true, true);
            this.entity.Flag = this.ActionFlags.Update;
            this.mode = UserMessages.PageModeEdit;
            this.ChangePanSizeToMin();
            this.setGridScrollPosition();
            this.disableAllButtons();
        }
        else {
            this.entity = new Entity();
            this.showMessage(UserMessages.OnEditNoRecordSelectedError);
        }
    }

    private onCodeTypeChange(value: any) {
        if (value == undefined) {
            this.ChangePanSizeToMax();
            this.entity = new Entity();
        }
        else {
            this.mode = null;
            this.localvariables.selectedCodeTypeData = value;
            this.getMarketSystemCode();
        }
        this.localvariables.selectedCodeTypeValue = this.getItemDataFromContainer(this.codeTypeData, value);
    }

    private onEffectiveDateChange(value) {
        this.effectiveDate = value;
        this.entity.effectiveDate = this.ConvertToStringDateFormat(value);
    }

    private onClearEffectiveDate(value) {
        this.effectiveDate = null;
        this.entity.effectiveDate = null;
    }

    private onClearExpirationDate(value) {
        this.expireDate = null;
        this.entity.expireDate = null;
    }
    
    private onExpireDateChange(value) {
        this.expireDate = value;
        this.entity.expireDate = this.ConvertToStringDateFormat(value);
    }

    private onSelectrow(e) {
        this.selectedRow = e;
        this.localvariables.active = this.entity.active;
        this.entity = e.dataItem;
        this.getMarketSystemCodeDetail();
        this.setTogglePanel(true, true, false);
        this.ChangePanSizeToHalf();
    }

    private onDoubleClick(e) {
        this.selectedRow = e;
        this.localvariables.active = this.entity.active;
        this.entity = e.dataItem;
        this.getMarketSystemCodeDetail();
        this.setTogglePanel(true, true, false);
        this.ChangePanSizeToMin();
    }

    private convertDate(inputFormat) {
        function pad(s) { return (s < 10) ? '0' + s : s; }
        var d = new Date(inputFormat);
        return [pad(d.getMonth() + 1), pad(d.getDate()), d.getFullYear()].join('/');
    }

    private onClickactiveSystemCode(e) {
        this.getMarketSystemCode();
    }

    closeChild() {
        this.close();
        if (this.selectedRow)
            this.onSelectrow(this.selectedRow);
    }
}

const GridModel = [
    {
        field: 'systemCode',
        title: 'systemCode',
        width: 0,
        filterable: true,
        hidden: true
    }
    , {
        field: 'commonCode',
        title: 'Code',
        width: 200,
        filterable: true,
    }, {
        field: 'effectiveDate',
        title: 'Effective Date',
        width: 200,
        filterable: true,
    }, {
        field: 'expireDate',
        title: 'Expiration Date',
        width: 200,
        filterable: true,
    },
    {
        field: 'systemCodeDescription',
        title: 'Code Description',
        width: 200,
        filterable: true,
    }


]


class Entity {
    codeTypeCode: string;
    systemCode: number;
    commonCode: string;
    codeLength: number;
    systemCodeDescription: string;
    effectiveDate: string;
    expireDate: string;
    sort1: number;
    sort2: number;
    expireComment: string
    active: boolean = true;
    actionIndicator: number;
};

class LocalVariables {
    selectedCodeTypeValue: string;
    selectedCodeTypeData: string;
    active: boolean;
    newlyAddedCode: string;
}
