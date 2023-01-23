import { Component, NgZone, ViewContainerRef, DoCheck } from '@angular/core';
import { Router } from '@angular/router';
import { BaseComponent } from '../../common/base.component';
import { ParisDBService, AuthenticationService } from '../../../../providers/providers.component';
import { DialogService } from '@progress/kendo-angular-dialog';
import { ToastsManager, ToastOptions } from 'ng2-toastr/ng2-toastr';
import { GlobalSettings } from '../../../config/global-settings';
import { UserMessages, Formats } from '../../common/constants';

@Component({
    selector: 'sourcetablescalendar',
    templateUrl: './sourcetablescalendar.component.html',
    host: { '(window:resize)': 'onWindowResize($event)' }
})

export class SourceTablesCalendarComponent extends BaseComponent {
    private localVariables: LocalVariables;
    constructor(public _router: Router, public aservice: AuthenticationService, public _message: DialogService, public toastr: ToastsManager, public vcr: ViewContainerRef, public toastrOptions: ToastOptions, private zone: NgZone, private globalSettings: GlobalSettings, public service: ParisDBService) {
        super(_router, aservice, _message, toastr, vcr, toastrOptions, service);
        this.isLoading = true;
        this.resetContainers();
        this.globalSettings.dataStagingUserSelection.calendarSourceCode = "";
        this.getGridData({ CalendarSourceCode: this.entity.calendarSourceCode });
    }

    ngOnInit() {
        this.overrideActualAccessControl(false, false, true);
        this.setWindowAccessId(this.globalSettings);
        this.SetSpliterHeight(window.innerHeight);
    }

    ngDoCheck() {
        this.config.height = this.setGridViewHeight(50);
    }

    public postLoadGridData() {
        this.GridResult.forEach((d) => {
            if (d.effectiveDate != null)
                d.effectiveDate = new Date(this.datePipe.transform(d.effectiveDate, Formats.DateFormat));
            if (d.expireDate != null)
                d.expireDate = new Date(this.datePipe.transform(d.expireDate, Formats.DateFormat));
            d.parisMappingIndicator = d.parisMappingIndicator ? 1 : 0;
        });
    }

    public postonSelectGridRow(e) {
        this.postGridRowClick(e);
    }

    public postonDoubleClickGridRow(e) {
        this.postGridRowClick(e);
    }

    private postGridRowClick(e) {
        [this.globalSettings.dataStagingUserSelection.calendarSourceCode, this.globalSettings.dataStagingUserSelection.calendarSourceDescription] = [e.dataItem.calendarSourceCode, e.dataItem.calendarSourceDescription];
        this.getGridSelectedRecord({ calendarSourceCode: e.dataItem.calendarSourceCode });
    }

    public postSelectedRecord() {
        this.localVariables.selectedBeginDate = this.ConvertToDateFormat(this.entity.effectiveDate);
        this.localVariables.selectedEndDate = this.ConvertToDateFormat(this.entity.expireDate);
        this.entity.parisMappingIndicator = this.entity.parisMappingIndicator ? this.entity.parisMappingIndicator : false;
    }

    public postInserUpdateGrid() {
        this.getGridData({ CalendarSourceCode: this.entity.calendarSourceCode });
    }

    private resetContainers() {
        this.entity = new Entity();
        this.localVariables = new LocalVariables();
    }

    private onClickAdd() {
        this.resetContainers();
        this.onClickAddRecord();
    }

    private onClickSave() {
        if (this.localVariables.selectedBeginDate && !this.isValidDateRange("Begin Date", this.localVariables.selectedBeginDate))
            return false;
        if (this.localVariables.selectedEndDate && !this.isValidDateRange("End Date", this.localVariables.selectedEndDate))
            return false;
        if (this.localVariables.selectedBeginDate != null && this.localVariables.selectedEndDate != null && this.localVariables.selectedEndDate < this.localVariables.selectedBeginDate) {
            this.showMessage(UserMessages.EndDateError);
            return false;
        }
        if (!this.validateDate(this.entity.expireDate)) {
            if (this.entity.expireDate == Formats.DatePlaceHolder)
                this.entity.expireDate = null;
            else {
                this.showMessage("Invalid End Date ");
                return;
            }
        }
        this.onClickSaveRecord(this.entity);
    }

    private closeChild() {
        this.close();
        if (this.selectedRow)
            this.onSelectGridRow(this.selectedRow);
    }

    private onClickDay() {
        if (this.globalSettings.dataStagingUserSelection.calendarSourceCode) {
            this.globalSettings.currentScreen.routelink = "/datastaging/datastg-src-calendar-day";
            this.navigateToParentChildPage(this.globalSettings, this.zone);
        }
        else {
            this.showMessage(UserMessages.SourceTablesCalendarPrompt);
            this.isLoading = false;
        }
    }

    private onChangeBeginDate(value) {
        this.localVariables.selectedBeginDate = value;
        this.entity.effectiveDate = value ? this.ConvertToStringDateFormat(value) : null;
    }

    private onChangeEndDate(value) {
        this.localVariables.selectedEndDate = value;
        this.entity.expireDate = value ? this.ConvertToStringDateFormat(value) : null;
    }

    private onClearBeginDate(value) {
        this.entity.effectiveDate = this.localVariables.selectedBeginDate = null;
    }

    private onClearEndDate(value) {
        this.entity.expireDate = this.localVariables.selectedEndDate = null;
    }

    GridModel = [
        {
            field: 'calendarSourceCode',
            title: 'Calendar Code',
            width: 20,
            filterable: true,
        },
        {
            field: 'calendarSourceDescription',
            title: 'Calendar Description',
            width: 50,
            filterable: true
        },
        {
            field: 'effectiveDate',
            title: 'Begin Date',
            width: 20,
            filterable: true,
            filter: "date",
            format: "{0:d}"
        },
        {
            field: 'expireDate',
            title: 'End Date',
            width: 20,
            filterable: true,
            filter: "date",
            format: "{0:d}"
        }];
}

class LocalVariables {
    selectedBeginDate: Date;
    selectedEndDate: Date;
    minValue: Date = new Date(1900, 0, 1);
    maxValue: Date = new Date(2078, 11, 31);
}

class Entity {
    calendarSourceCode: string;
    calendarSourceDescription: string;
    effectiveDate: string;
    expireDate: string;
    parisMappingIndicator: boolean = false;
}