import { Component, Input, Output, AfterViewInit, EventEmitter, ViewEncapsulation, NgZone, ViewContainerRef, Renderer2} from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { InputsModule } from '@progress/kendo-angular-inputs';
import { DropDownsModule } from '@progress/kendo-angular-dropdowns';
import { GroupDescriptor, process, State } from '@progress/kendo-data-query';
import { GridModule, GridComponent, GridDataResult, DataStateChangeEvent } from '@progress/kendo-angular-grid';
import { DialogModule, DialogService } from '@progress/kendo-angular-dialog';
import { ParisDBService, AuthenticationService, AutocompleteService,FlyOffSearchService } from '../../../providers/providers.component';
import { ToastsManager, ToastOptions } from 'ng2-toastr/ng2-toastr';
import { BaseComponent } from '../common/base.component';
import { UserMessages, ToasterType, ApiActionName } from '../common/constants';

@Component({
    selector: 'calendarsearch',
    template: require('./calendarsearch.component.html'),    
    host: {
        '(window:resize)': 'onWindowResize($event)'
    }
})

export class CalendarSearchComponent extends BaseComponent {


    private columns = calendarGridModel;
    private gridConfig = this.config;
    private isCalendarSource: boolean = false;
    private isSourceFrequency: boolean = false;
    private localvariables: LocalVariables;
    private searchPeriodDate: Date;

    private calendarSourceData: Array<{ itemValue: string, itemData: string }>;
    private frequencyData: Array<{ itemValue: string, itemData: string }>;

    @Input('CalendarSource') calendarSource;
    @Input('SourceFrequency') sourceFrequency;

    @Output('ondblClickCalendarRow')
    ondblClickCalendarRow = new EventEmitter<any>();

    @Output('onselCalendarRow')
    onselCalendarRow = new EventEmitter<any>();

    constructor(private fservice: FlyOffSearchService, public AutoService: AutocompleteService, public aservice: AuthenticationService, public _router: Router, private zone: NgZone, _message: DialogService, public toastr: ToastsManager, vcr: ViewContainerRef, public toastrOptions: ToastOptions, public service: ParisDBService, private render: Renderer2) {
        super(_router, aservice, _message, toastr, vcr, toastrOptions, service);
        this.entity = new Entity();
        this.GridResult = new Array<Entity>();
        this.localvariables = new LocalVariables();
    }
    ngOnInit() {
        this.fillAutoComplete();
    }

    ngAfterViewInit() {
        this.resizeFlyOffSearch(20, this.render);
    }

    ngOnChanges() {
        this.entity = new Entity();
        this.GridResult = new Array<Entity>();
        if (this.calendarSource !== null && this.calendarSource !== undefined && this.calendarSource !== "--Select--" && this.calendarSource !== '') {
            this.isCalendarSource = true;
            this.localvariables.selectedCalendarSource = this.calendarSource;
        }
        else {
            this.isCalendarSource = false;
            this.localvariables.selectedCalendarSource = '';
        }
        if (this.sourceFrequency !== null && this.sourceFrequency !== undefined && this.sourceFrequency !== "--Select--" && this.sourceFrequency !== '') {
            this.isSourceFrequency = true;
            this.localvariables.selectedFrequency = this.sourceFrequency;
        }
        else {
            this.isSourceFrequency = false;
            this.localvariables.selectedFrequency = '';
        }

    }

    onWindowResize(event) {
        this.resizeFlyOffSearch(20, this.render);
    }

    fillAutoComplete() {
        this.getCalendarSource();
        this.getSourceFrequency();
    }

    getCalendarSource(): void {
        this.searchModel = { itemValue: 5, itemData: null };
        this.AutoService.GetListItemData(this.searchModel, ApiActionName.GetSystemCalendarSourceCodes).subscribe(result => {
            this.calendarSourceData = result.json();
        }, errData => { });
    }

    getSourceFrequency(): void {
        this.searchModel = { itemValue: 3, itemData: null };
        this.AutoService.GetListItemData(this.searchModel, ApiActionName.GetSystemFrequencySourceCodes).subscribe(result => {
            this.frequencyData = result.json();
        }, errData => { });
    }

    onCalendarSourceChange(value) {
        this.localvariables.selectedCalendarSource = this.calendarSourceData.find(i => i.itemValue === value).itemData;
        this.entity.sourceCode = this.localvariables.selectedCalendarSource;
    }

    onFrequencyChange(value)
    {
        this.localvariables.selectedFrequency = this.frequencyData.find(i => i.itemValue === value).itemData;
        this.entity.frequency = this.localvariables.selectedFrequency;
    }

    onPeriodChange(value)
    {
        this.searchPeriodDate = value;
        this.entity.period = this.ConvertToStringDateFormat(value);
    }

    onClickSearch()
    {
        if (!this.localvariables.selectedCalendarSource || !this.localvariables.selectedFrequency || !this.entity.period ) {
            this.showMessage(UserMessages.MandatoryFieldsError );
            return;
        }
        this.isChildComponentRowSelected = false;
        this.gridData = null;
        this.isLoading = true;
        this.searchCalendarDetails();
    }

    searchCalendarDetails(): void {
        this.searchModel = { sourceCode: this.localvariables.selectedCalendarSource, Frequency: this.localvariables.selectedFrequency, Period: this.entity.period }
        this.fservice.SearchCalendar(this.searchModel).subscribe(result => {
            if (result.json().message.status) {
                this.GridResult = result.json().entityList;
                this.loadData();
                this.isLoading = false;
            }
            else {
                this.isLoading = false;
                this.showToastrMessage(UserMessages.MandatoryFieldsError, '', ToasterType.Info);
            }
        },
            errData => { this.isLoading = false; });
    }

    onSelectrow(e) {
        this.isChildComponentRowSelected = true;
        this.onselCalendarRow.emit(e);
    }

    ondblClickrow(e) {
        this.ondblClickCalendarRow.emit(e);
    }


}
export class Entity {
    sourceCode: string;
    frequency: string;
    period: string;
    calendarDate: Date;
    dayDescription: string;
}
export class LocalVariables {
    selectedCalendarSource: string; selectedFrequency: string;
}
export const calendarGridModel = [
    {
        field: 'sourceCode',
        title: 'Cal Src',
        width: 50,
        filterable: false
    },
    {
        field: 'frequency',
        title: 'Cal Freq',
        width: 50,
        filterable: false
    },
    {
        field: 'period',
        title: 'Cal Day',
        width: 50,
        filterable: false
    },
    {
        field: 'calendarDate',
        title: 'Cal date',
        hidden: true,
        filterable: false
    },
    {
        field: 'dayDescription',
        title: 'Cal desc',
        width: 150,
        filterable: false
    }];