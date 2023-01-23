import { Component, NgZone, ViewContainerRef, DoCheck } from '@angular/core';
import { Router } from '@angular/router';
import { BaseComponent } from '../../common/base.component';
import { ParisDBService, AuthenticationService } from '../../../../providers/providers.component';
import { DialogService } from '@progress/kendo-angular-dialog';
import { ToastsManager, ToastOptions } from 'ng2-toastr/ng2-toastr';
import { GlobalSettings } from '../../../config/global-settings';
import { UserMessages, Formats } from '../../common/constants';

@Component({
    selector: 'sourcetablescalendarday',
    templateUrl: './sourcetablescalendarday.component.html',    
    host: { '(window:resize)': 'onWindowResize($event)' }
})

export class SourceTablesCalendarDayComponent extends BaseComponent {
    private localVariables: LocalVariables;
    private selectedEffectiveYear: number;

    constructor(public _router: Router, public aservice: AuthenticationService, public _message: DialogService, public toastr: ToastsManager, public vcr: ViewContainerRef, public toastrOptions: ToastOptions, private zone: NgZone, private globalSettings: GlobalSettings, public service: ParisDBService) {
        super(_router, aservice, _message, toastr, vcr, toastrOptions, service);
        this.resetContainers();
    }

    ngOnInit() {
        this.setWindowAccessId(this.globalSettings);
        this.SetSpliterHeight(window.innerHeight);
    }

    ngDoCheck() {
        this.config.height = this.setGridViewHeight(50);
    }

    private resetContainers() {
        this.entity = new Entity();
        this.localVariables = new LocalVariables();
    }

    private onChangeCalendarDate(value) {
        this.localVariables.selectedCalenderDate = value;
        this.entity.dayId = value ? this.ConvertToStringDateFormatFullLength(value): null;
    }

    private onChangeParisDate(value) {
        this.localVariables.selectedParisDescriptionDate = value;
        this.entity.parisDescription = value ? this.ConvertToStringDateFormatFullLength(value): null;
    }

    private onClearCalendarDate(value) {
        this.entity.dayId = this.localVariables.selectedCalenderDate = undefined;
    }

    private onClearParisDate(value) {
        this.entity.parisDescription = this.localVariables.selectedParisDescriptionDate = undefined;
    }

    private gridSearch() {
        if (this.globalSettings.dataStagingUserSelection.calendarSourceCode) {
            this.getGridData({ calendarSourceCode: this.globalSettings.dataStagingUserSelection.calendarSourceCode, effectiveYear: this.selectedEffectiveYear  });
        }
        else
            this.onClickBack();
    }

    public postLoadGridData() {
        this.GridResult.forEach((d) => {
            if (d.dayId != null)
                d.dayId = new Date(this.datePipe.transform(d.dayId, Formats.DateFormat));
            if (d.parisDescription != null)
                d.parisDescription = new Date(this.datePipe.transform(d.parisDescription, Formats.DateFormat));
        });
    }

    public postonSelectGridRow(e) {
        this.postGridRowClick(e);
    }

    public postonDoubleClickGridRow(e) {
        this.postGridRowClick(e);
    }

    private postGridRowClick(e) {
        if (e.dataItem.dayId)
            this.getGridSelectedRecord({ calendarSourceCode: this.globalSettings.dataStagingUserSelection.calendarSourceCode, dayIdInt: this.convertDateToYYYYMMDDFormat(this.entity.dayId) });
    }

    public postSelectedRecord() {
        this.entity.calendarSourceCode = this.globalSettings.dataStagingUserSelection.calendarSourceCode;
        this.localVariables.selectedCalenderDate = this.ConvertToDateFormat(this.entity.dayId);
        this.localVariables.selectedParisDescriptionDate = this.ConvertToDateFormat(this.entity.parisDescription);
        this.entity.dayId = this.ConvertToStringDate(this.entity.dayId);
        this.entity.parisDescription = this.ConvertToStringDate(this.entity.parisDescription);
    }

    private onClickAdd() {
        this.resetContainers();
        this.onClickAddRecord();
    }

    public postonDeleteGridRow() {
        this.gridSearch();
    }

    private onClickSave() {
        if (this.localVariables.selectedCalenderDate && !this.isValidDateRange("Calender Date", this.localVariables.selectedCalenderDate))
            return false;
        if (this.localVariables.selectedParisDescriptionDate && !this.isValidDateRange("Paris Date", this.localVariables.selectedParisDescriptionDate))
            return false;
        if (!this.validateDate(this.entity.parisDescription)) {
            if (this.entity.parisDescription == Formats.DatePlaceHolder)
                this.entity.parisDescription = null;
            else {
                this.showMessage("Invalid Paris Date ");
                return;
            }
        }
        this.entity.calendarSourceCode = this.globalSettings.dataStagingUserSelection.calendarSourceCode;
        this.onClickSaveRecord(this.entity);
    }

    private onClickDelete() {
        this.onClickDeleteRecord();
    }

    public postInsertUpdateGrid() {
        this.gridSearch();
    }

    private onClickBack() {
        this.isLoading = false;
        this.globalSettings.currentScreen.routelink = "/datastaging/datastg-src-calendar";
        this.navigateToParentChildPage(this.globalSettings, this.zone);
    }

    private closeChild() {
        this.close();
        if (this.selectedRow)
            this.onSelectGridRow(this.selectedRow);
    }

    private onClickSearch() {
        if (this.selectedEffectiveYear < 1900 || this.selectedEffectiveYear > 2078)
            this.showMessage(UserMessages.ValidDateRange);
        else
            this.gridSearch();
    }

    GridModel = [

        {
            field: 'dayId',
            title: 'Calendar Day',
            width: 40,
            filterable: true,
            filter: "date",
            format: "{0:d}"
        },
        {
            field: 'dayDescription',
            title: 'Calendar Day Description',
            width: 50,
            filterable: true
        },
        {
            field: 'parisDescription',
            title: 'Paris Day',
            width: 40,
            filterable: true,
            filter: "date",
            format: "{0:d}"
        },
    ];
}

class LocalVariables {
    selectedCalenderDate: Date;
    selectedParisDescriptionDate: Date;
    minValue: Date = new Date(1900, 0, 1);
    maxValue: Date = new Date(2078, 11, 31);
}

class Entity {
    dayIdInt: number;
    dayId: string;
    dayDescription: string;
    parisDescription: string;
    calendarSourceCode: string;
    yearEndIndicator: boolean;
    yearEndCloseIndicator: boolean;
    holidayFlagIndicator: boolean;
    qtrEndIndicator: boolean;
    qtrEndCloseIndicator: boolean;
    monthEndIndicator: boolean;
    weekEndIndicator: boolean;
    weekEndCloseIndicator: boolean;
}