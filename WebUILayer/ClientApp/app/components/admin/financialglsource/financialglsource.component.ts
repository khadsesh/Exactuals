import { Component, Inject, ViewEncapsulation, NgZone, AfterViewInit, ViewContainerRef, DoCheck } from '@angular/core';
import { Router, ActivatedRoute } from '@angular/router';
import { DialogService } from '@progress/kendo-angular-dialog';
import { GroupDescriptor, process, State } from '@progress/kendo-data-query';
import { GridComponent, GridDataResult, DataStateChangeEvent } from '@progress/kendo-angular-grid';
import { BaseComponent, ButtonPanelAccess } from '../../common/base.component';
import { ToasterType, UserMessages, ApiActionName, ActionFlags, Formats } from '../../common/constants';
import { ParisDBService, AuthenticationService, AutocompleteService } from '../../../../providers/providers.component';
import { FormsModule, ControlValueAccessor } from '@angular/forms';
import { ToastsManager, ToastOptions } from 'ng2-toastr/ng2-toastr';
import { GlobalSettings } from '../../../config/global-settings';

@Component({
    selector: 'financialglsource',
    templateUrl: './financialglsource.component.html',
    encapsulation: ViewEncapsulation.None,
    host: {
        '(window:resize)': 'onWindowResize($event)'
    }
})

export class FinancialGLSourceComponent extends BaseComponent {
    private columns = GridModel;
    private localVariables: LocalVariables;

    constructor(public service: ParisDBService, private autoservice: AutocompleteService, public aservice: AuthenticationService, public _router: Router, private zone: NgZone, private _message: DialogService, private route: ActivatedRoute, public toastr: ToastsManager, vcr: ViewContainerRef, public toastrOptions: ToastOptions, private globalSettings: GlobalSettings) {
        super(_router, aservice, _message, toastr, vcr, toastrOptions, service);
        this.localVariables = new LocalVariables();
        this.entity = new Entity();
        this.entity.recentIndicator = 1;
        this.GetFinancialGLSource();
    }

    ngOnInit() {
        this.setTogglePanel(true, false, false);
        this.SetSpliterHeight(window.innerHeight);
        this.windowCurrentHeight = window.innerHeight;
        this.sub = this.route.params.subscribe(params => {
            if (this.globalSettings != null && this.globalSettings.routeWinIdMapping != null) {
                var detail = this.globalSettings.routeWinIdMapping.find(i => i.routeLink == this.currenturl);
                if (detail != null) {
                    this.buttonPanelAccess.WindowId = detail.winid;
                    this.buttonPanelAccess.EncruptedWindowId = detail.winidencrypted;
                    this.overrideActualAccessControl(false, false, true);
                    this.GetWindowAccessForUserRole();
                }
            }
        });
    }

    ngDoCheck() {
        this.config.height = this.setGridViewHeight(50);
    }

    private onRecentChange(e) {
        this.onReturn();
        this.GetFinancialGLSource();
    }

    private GetFinancialGLSource() {
        this.gridData = null;
        this.isLoading = true;
        this.service.SearchData({ recentIndicator: this.localVariables.formattedrecentIndicator ? 1 : 0 }, this.controllerName).subscribe(result => {
            if (result.json().message.status) {
                this.GridResult = result.json().entityList;
                this.loadData();
                if (this.selectedRow)
                    this.onSelectrow(this.selectedRow);
                else
                    this.onReturn();
            }
            else
                this.showMessage(result.json().message.lastUserMessage);
            this.isLoading = false;
        }, errData => { this.isLoading = false; });
    }

    private getFinancialGLSourceDetail() {
        this.service.SearchDataForDetail(this.entity, this.controllerName).subscribe(result => {
            if (result.json().message.status) {
                this.entity = result.json().entity;
                this.localVariables.effectiveDate = this.entity.formattedEffectiveDate == null ? null : this.ConvertToDateFormat(this.entity.formattedEffectiveDate);
                this.localVariables.expirationDate = this.entity.formattedExpirationDate == null ? null : this.ConvertToDateFormat(this.entity.formattedExpirationDate);
                this.entity.effectiveDate = this.localVariables.effectiveDate;
                this.entity.expirationDate = this.localVariables.expirationDate;
                this.localVariables.disableReActivate = false;
                this.disableEditDeletewithNoResult();
            }
            else
                this.showMessage(result.json().message.lastUserMessage);
            this.isLoading = false;
        }, errData => { this.isLoading = false; });
    }

    private onSelectrow(e) {
        this.setEventParams(e);
        this.ChangePanSizeToHalf();
    }

    private onDoubleClick(e) {
        this.setEventParams(e);
        this.ChangePanSizeToMin();
    }

    private setEventParams(e) {
        this.selectedRow = e;
        this.isLoading = true;
        this.entity = e.dataItem;
        this.localVariables.disableReActivate = true;
        this.getFinancialGLSourceDetail();
        this.setTogglePanel(true, true, false);
        this.setGridScrollPosition();
    }

    private onEffectiveDateChange(value) {
        this.entity.effectiveDate = value;
        this.entity.formattedEffectiveDate = value ? this.ConvertToStringDateFormat(value) : null;
    }

    private onExpirationChange(value) {
        this.entity.expirationDate = value;
        this.entity.formattedExpirationDate = value ? this.ConvertToStringDateFormat(value) : null;
    }

    private onEffectiveDateClear() {
        this.localVariables.effectiveDate = null;
        this.entity.effectiveDate = this.entity.formattedEffectiveDate = null;
    }

    private onExpirationDateClear() {
        this.localVariables.expirationDate = null;
        this.entity.expirationDate = this.entity.formattedExpirationDate = null;
    }

    private onClickAdd() {
        this.entity = new Entity();
        this.entity.recentIndicator = 1;
        this.localVariables = new LocalVariables();
        this.mode = UserMessages.PageModeAdd;
        this.entity.flag = this.ActionFlags.Add;
        this.setTogglePanel(true, false, true);
        this.ChangePanSizeToMin();
        this.selectedRow = null;
        this.highlightedRows = [];
    }

    private onClickUpdate() {
        if (this.selectedRow) {
            if (this.entity.formattedExpirationDate != null)
                this.showMessage(UserMessages.FinancialExpiredGLSourceCodeError);
            else {
                this.mode = UserMessages.PageModeEdit;
                this.entity.flag = this.ActionFlags.Update;
                this.setTogglePanel(true, true, true);
                this.ChangePanSizeToMin();
                this.disableSaveButton = false;
                this.setGridScrollPosition();
            }
        }
        else
            this.showMessage(UserMessages.OnEditNoRecordSelectedError);
    }

    private insertUpdateFinancialGLSource() {
        this.service.InsertUpdateData(this.entity, this.controllerName).subscribe(result => {
            this.isLoading = false;
            this.disableSaveButton = false;
            this.message = result.json();
            if (this.message.status) {
                this.close();
                this.GetFinancialGLSource();
                if (this.entity.flag == this.ActionFlags.Update) {
                    this.entity.recentIndicator = this.localVariables.formattedrecentIndicator ? 1 : 0;
                }
                this.showToastrMessage(this.message.lastUserMessage, '', ToasterType.Success);
            }
            else
                this.showMessage(this.message.lastUserMessage, UserMessages.showMessageTitle, this.message.userMessages);
        }, errData => { this.isLoading = false; });
    }

    private onClickSave() {
        if (!this.entity.glSourceCode)
            this.showMessage(UserMessages.FinancialGLSourceCodeError);
        else {
            if (this.entity.effectiveDate && !this.isValidDateRange("Effective Date", this.entity.effectiveDate))
                return;
            if (this.entity.expirationDate && !this.isValidDateRange("Expiration Date", this.entity.expirationDate))
                return;
            if (this.entity.effectiveDate) {
                if (this.entity.expirationDate != null && (this.ConvertToDateFormat(this.entity.effectiveDate) > this.ConvertToDateFormat(this.entity.expirationDate)))
                    this.showMessage(UserMessages.FinancialGLSourceCodeExpiredDateError);
                else {
                    if (!this.validateDate(this.entity.formattedExpirationDate)) {
                        if (this.entity.formattedExpirationDate == Formats.DatePlaceHolder)
                            this.entity.formattedExpirationDate = null;
                        else {
                            this.showMessage("Invalid Expiration Date ");
                            return;
                        }
                    }
                    this.disableSaveButton = true;
                    this.isLoading = true;
                    this.insertUpdateFinancialGLSource();
                }
            }
            else
                this.showMessage(UserMessages.ExpirationDateRequiredError);
        }
    }

    private onReactivateClick() {
        if (this.entity.glSourceCode != undefined && this.entity.glSourceCode != null) {
            if (this.entity.formattedExpirationDate == null)
                this.showMessage(UserMessages.FinancialGLSourceCodeReActivateError);
            else {
                this.localVariables.effectiveDate = this.localVariables.expirationDate;
                this.localVariables.effectiveDate.setUTCDate(this.localVariables.expirationDate.getUTCDate() + 1);                
                this.localVariables.expirationDate = this.entity.formattedExpirationDate = null;
                this.entity.formattedEffectiveDate = this.localVariables.effectiveDate ? this.ConvertToStringDateFormat(this.localVariables.effectiveDate) : null;
                this.localVariables.disableReActivate = true;
                this.entity.effectiveDate = this.localVariables.effectiveDate;
                this.entity.expirationDate = this.localVariables.expirationDate;
                this.mode = UserMessages.PageModeReActivate;
                this.entity.flag = this.ActionFlags.ReActivate;
                this.setTogglePanel(true, true, true);
                this.ChangePanSizeToMin();
                this.disableSaveButton = false;
            }
        }
        else
            this.showMessage(UserMessages.OnEditNoRecordSelectedError);
    }

    closeChild() {
        this.close();
        if (this.selectedRow)
            this.onSelectrow(this.selectedRow);
    }
}

class Entity {
    glSourceCode: string;
    glSourceDescription: string;
    tableColumn: string;
    formattedEffectiveDate: string;
    formattedExpirationDate: string;
    effectiveDate: Date;
    expirationDate: Date;
    recentIndicator: number;
    flag: number;
}

export const GridModel = [{
    field: 'glSourceCode',
    title: 'GL Source Code',
    width: 150,
    filterable: true,
    hidden: false
}, {
    field: 'glSourceDescription',
    title: 'Description',
    width: 150,
    filterable: true,
    hidden: false
}, {
    field: 'formattedEffectiveDate',
    title: 'Effective Date',
    width: 150,
    filterable: true,
    hidden: false
}, {
    field: 'formattedExpirationDate',
    title: 'Expiration Date',
    width: 150,
    filterable: true,
    hidden: false
}];

class LocalVariables {
    formattedrecentIndicator: boolean = true;
    expirationDate: Date;
    effectiveDate: Date;
    disableReActivate: boolean;
}