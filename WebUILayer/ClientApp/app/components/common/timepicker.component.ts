import { Component, Input, Output, AfterViewInit, EventEmitter, ViewEncapsulation, ViewChild } from '@angular/core';
import { CommonModule, Time } from '@angular/common';
import { InputsModule } from '@progress/kendo-angular-inputs';
import { TimePickerModule } from '@progress/kendo-angular-dateinputs';

@Component({
    selector: 'timepicker',
    template: require('./timepicker.component.html'),
    styles: [require('./timepicker.component.css')]
})


export class TimePickerComponent {

    @ViewChild("timepicker") public timepicker: any;

    @Input()
    public timepickerValue: Time;

    @Input()
    public isDisabled: boolean;

    @Input()
    public minValue: Time;

    @Input()
    public maxValue: Time;

    @Input()
    public format: string = "hh:mm:ss a";

    @Input()
    public placeholder: string = "hh:mm:ss a";

    @Input()
    public formatPlaceHolder: string;
    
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

    public onValueChange(value: Time) {
        this.timepickerValue = value;
        this.onChange.emit(value);
    }

    public onTimepickerBlur() {
        this.onBlur.emit();
    }

    public onTimepickerFocus() {
        this.onFocus.emit();
    }

    public onTimepickerOpen() {
        this.onOpen.emit();
    }

    public onTimepickerClose() {
        this.onClose.emit();
    }

    public onclear(): void {        
        this.onClear.emit();
    }
}