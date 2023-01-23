import { Component, ViewContainerRef } from '@angular/core';
import { Router } from '@angular/router';
import { BaseComponent } from '../../common/base.component';
import { ParisDBService, AuthenticationService } from '../../../../providers/providers.component';
import { DialogService } from '@progress/kendo-angular-dialog';
import { ToastsManager, ToastOptions } from 'ng2-toastr/ng2-toastr';
import { GlobalSettings } from '../../../config/global-settings';
import { ToasterType, UserMessages, Formats } from '../../common/constants';
import { GridDataResult, DataStateChangeEvent } from '@progress/kendo-angular-grid';
import { process, State } from '@progress/kendo-data-query';

@Component({
    selector: 'mappingtableslicensor',
    templateUrl: './mappingtableslicensor.component.html',
    host: { '(window:resize)': 'onWindowResize($event)' }
})

export class MappingTablesLicensorComponent extends BaseComponent {
    private localVariables: LocalVariables;
    private customGridResult: any[];
    private customGridData: GridDataResult;
    private customGridState: State = { skip: this.state.skip, take: this.state.take };
    public highlightedRowsFeeder: any[] = [];

    constructor(public service: ParisDBService, public aservice: AuthenticationService, public _router: Router, public _message: DialogService, public toastr: ToastsManager, public vcr: ViewContainerRef, public toastrOptions: ToastOptions, private globalSettings: GlobalSettings) {
        super(_router, aservice, _message, toastr, vcr, toastrOptions, service);
        this.reInitializeContainers();
        this.customGridConfig = this.cloneGridConfig();
    }

    ngOnInit() {
        this.setWindowAccessId(this.globalSettings, true);
        this.SetSpliterHeight(window.innerHeight);
    }

    ngDoCheck() {
        this.config.height = this.setGridViewHeight(70);
        this.customGridConfig.height = this.setGridViewHeight(70);
    }

    private reInitializeContainers() {
        this.localVariables = new LocalVariables();
        this.entity = new Entity();
    }

    private onClickSearch() {
        this.setButtonPanelAccess(true, true, true);
        this.gridData = this.customGridData = this.GridResult = this.customGridResult = this.selectedRow = null;
        this.ChangePanSizeToMax();
        this.gridSearch();
    }

    private gridSearch() {
        this.getGridData({ indicator: "f", inputDate: this.ConvertToStringDateFormat(this.localVariables.formattedInputDate) });
        this.getGridDataCustom();
    }

    public postLoadGridData() {
        this.setButtonPanelAccess(true, true, true);
        this.setTogglePanel(true, false, false);
        this.ChangePanSizeToMax();
        this.highlightedRows = [];
    }

    private getGridDataCustom() {
        this.isLoading = true;
        this.service.SearchData({
            indicator: "p", inputDate: this.ConvertToStringDateFormat(this.localVariables.formattedInputDate)
        }, this.controllerName).subscribe(result => {
            if (result.json().message.status) {
                this.customGridResult = result.json().entityList;
                this.customGridData = { data: this.customGridResult, total: this.customGridResult.length };
            }
            else {
                this.showMessage(result.json().message.lastUserMessage, UserMessages.showMessageTitle, result.json().message.userMessages);
                this.customGridData = { data: this.entity, total: 0 };
            }
            this.isLoading = false;
        },
            errData => { this.isLoading = false; });
    }

    private dataStateChangeCustom(state: DataStateChangeEvent): void {
        this.customGridState = state;
        this.customGridData = process(this.customGridResult, this.customGridState);
    }

    private resetFilterCustom(): void {
        this.customGridState.filter = undefined;
        this.customGridData = { data: this.customGridResult, total: this.customGridResult.length };
    }

    private onClickReset() {
        this.reInitializeContainers();
        this.gridData = this.customGridData = null;
        this.setTogglePanel(true, false, false);
        this.setButtonPanelAccess(true, true, true);
    }

    private onInputDateChange(value) {
        this.localVariables.formattedInputDate = value;
        this.entity.inputDate = this.ConvertToStringDateFormat(this.localVariables.formattedInputDate);
    }

    private onInputDateClear() {
        this.localVariables.formattedInputDate = this.entity.inputDate = null;
    }

    public postonSelectGridRow(e) {
        this.postGridRowClick(e);
    }

    public postonDoubleClickGridRow(e) {
        this.postGridRowClick(e);
    }

    private postGridRowClick(e) {
        if (e.dataItem.mapIndicator == 'Y' && this.customGridResult.length != 0) {
            var result = this.customGridResult.find(i => i.licensorId == this.entity.licensorId);
            if (result != null) {
                this.highlightedRows = [];
                this.highlightedRows.push(result.myIndex);
                this.entity.licenseName = result.licenseName;
                this.entity.licenseSourceCode = result.licenseSourceCode;
            }
            this.setButtonPanelAccess(true, false, true);
            this.getGridSelectedRecord({ ProfitCenterCode: this.entity.profitCenterCode, LicenseSourceCode: this.entity.licenseSourceCode, LicensorId: this.entity.licensorId });
        }
        else {
            this.highlightedRows = [];
            this.setButtonPanelAccess(true, true, true);
        }
    }

    public postOnReturn() {
        this.setButtonPanelAccess(true, true, true);
        this.highlightedRowsFeeder = [];
    }

    private onSelectGridRowCustom(e) {
        if (this.selectedRow && this.selectedRow.dataItem.mapIndicator == null) {
            this.entity.licensorId = e.dataItem.licensorId;
            this.entity.licenseName = e.dataItem.licenseName;
            this.entity.licenseSourceCode = e.dataItem.licenseSourceCode;
            this.setButtonPanelAccess(false, true, true);
        }
    }

    public postSelectedRecord() {
        this.localVariables.selectedBeginDate = this.ConvertToDateFormat(this.entity.effectiveDate);
        this.localVariables.selectedEndDate = this.ConvertToDateFormat(this.entity.expirationDate);
        this.setGridScrollPosition();
    }

    private onChangeBeginDate(value) {
        this.localVariables.selectedBeginDate = value;
        this.entity.effectiveDate = this.ConvertToStringDateFormatFullLength(value);
    }

    private onClearBeginDate(value) {
        this.entity.effectiveDate = this.localVariables.selectedBeginDate = null;
    }

    private onChangeEndDate(value) {
        this.localVariables.selectedEndDate = value;
        this.entity.expirationDate = this.ConvertToStringDateFormatFullLength(value);
    }

    private onClearEndDate(value) {
        this.entity.expirationDate = this.localVariables.selectedEndDate = null;
    }

    private onClickSave() {
        if (this.localVariables.selectedBeginDate && !this.isValidDateRange("Begin Date", this.localVariables.selectedBeginDate))
            return;
        if (this.localVariables.selectedEndDate && !this.isValidDateRange("End Date", this.localVariables.selectedEndDate))
            return;
        if (this.localVariables.selectedBeginDate != null && this.localVariables.selectedEndDate != null && this.localVariables.selectedEndDate < this.localVariables.selectedBeginDate) {
            this.showMessage(UserMessages.EndDateError);
            return false;
        }
        if (!this.validateDate(this.entity.expirationDate)) {
            if (this.entity.expirationDate == Formats.DatePlaceHolder)
                this.entity.expirationDate = null;
            else {
                this.showMessage("Invalid End Date");
                return;
            }
        }
        this.showConfirmation(UserMessages.SaveConfirmMsg).subscribe(result => {
            this.confirmResult = result;
            if (this.confirmResult.value) {
                this.onClickSaveRecord(this.entity);
            }
        })
    }

    private onClickAdd() {
        this.localVariables.selectedBeginDate = this.localVariables.selectedEndDate = this.entity.effectiveDate = this.entity.expirationDate = null;
        this.onClickAddRecord();
    }

    public postInsertUpdateGrid() {
        this.gridSearch();
    }

    GridModel = [
        {
            field: 'mapIndicator',
            title: 'Map',
            width: 25,
            filterable: true,
        }, {
            field: 'profitCenterCode',
            title: 'SAP Profit Center',
            width: 50,
            filterable: true,
        }, {
            field: 'profitCenterDescription',
            title: 'SAP Profit Center Name',
            width: 50,
            filterable: true,
        }, {
            field: 'licensorId',
            title: 'licensor Id',
            width: 25,
            filterable: true,
        }];

    CustomGridModel = [
        {
            field: 'mapIndicator',
            title: 'Map',
            width: 25,
            filterable: true,
        }, {
            field: 'licenseName',
            title: 'Licensor Name',
            width: 50,
            filterable: true,
        }, {
            field: 'licensorId',
            title: 'Licensor Id',
            width: 25,
            filterable: true,
            format: '{0:d}',
            filter: 'numeric',
        }, {
            field: 'licenseSourceCode',
            title: 'Licensor Source Code"',
            width: 25,
            filterable: true,
        }];
}

class Entity {
    inputDate: string;
    effectiveDate: string;
    expirationDate: string;
    mapIndicator: string;
    profitCenterCode: string;
    profitCenterDescription: string;
    licensorId: number;
    licenseName: string;
    licenseSourceCode: string;
}

class LocalVariables {
    formattedInputDate: Date;
    indicator: string = "SAP";
    selectedBeginDate: Date;
    selectedEndDate: Date;
}