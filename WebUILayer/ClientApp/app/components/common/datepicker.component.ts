import { Component, Input, Output, AfterViewInit, EventEmitter, ViewEncapsulation, ViewChild, HostBinding } from '@angular/core';
import { CommonModule } from '@angular/common';
import { InputsModule } from '@progress/kendo-angular-inputs';
import { DatePickerModule } from '@progress/kendo-angular-dateinputs';

@Component({
    selector: 'datepicker',
    template: require('./datepicker.component.html'),
    styles: [require('./datepicker.component.css')]
})


export class DatepickerComponent {
    @HostBinding('class.state-focused') valid: boolean;
    @ViewChild("datepicker") public datepicker: any;
    @Input()
    public datepickerValue: Date;
    @Input()
    public isDisabled: boolean;
    @Input()
    public focusedDate: Date;
    @Input()
    public minValue: Date;
    @Input()
    public maxValue: Date;
    @Input()
    public format: string = "MM/dd/yyyy";
    @Input()
    public placeholder: string = "mm/dd/yyyy";

    @Output('onChange')
    onChange = new EventEmitter<any>();

    @Output('onBlur')
    onBlur = new EventEmitter<any>();

    @Output('onFocus')
    onFocus = new EventEmitter<any>();

    @Output('onOpen')
    onOpen = new EventEmitter<any>();

    @Output('onClose')
    onClose = new EventEmitter<any>();

    @Output('onClear')
    onClear = new EventEmitter<any>();

    public onValueChange(value: Date) {
        this.datepickerValue = value;
        this.onChange.emit(value);
    }

    public onDatepickerBlur() {
        this.valid = false;
        this.onBlur.emit();
    }
    public onDatepickerFocus() {
        this.datepicker.focus();
        this.valid = true;
        this.onFocus.emit();
    }
    public onDatepickerOpen() {
        this.onOpen.emit();
    }
    public onDatepickerClose() {
        this.onClose.emit();
    }
    public onclear(): void {
        this.datepicker.input.dateInput.nativeElement.value = 'month/day/year';
        this.datepicker.input.currentValue = 'month/day/year';
        this.datepickerValue = null;
        this.onClear.emit();
    }
}

