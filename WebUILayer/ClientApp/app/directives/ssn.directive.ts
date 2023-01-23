import { Directive, Output, EventEmitter } from '@angular/core';
import { NgControl } from '@angular/forms';
@Directive({
    selector: '[ngModel][ssn]',
    host: {
        '(ngModelChange)': 'onInputChange($event)',
        '(keydown.backspace)': 'onInputChange($event.target.value,true)'
    }
})

export class SsnMaskDirective {
    constructor(public model: NgControl) { }

    @Output() rawChange: EventEmitter<string> = new EventEmitter<string>();
    onInputChange(event, backspace) {
        var newVal = event.replace(/\D/g, '');
        var rawValue = newVal;

        if (backspace) {
            newVal = newVal.substring(0, newVal.length);
        }

        if (newVal.length == 0) {
            newVal = '';
        }
        else if (newVal.length <= 3) {
            newVal = newVal.replace(/^(\d{0,3})/, '$1');
        }
        else if (newVal.length <= 6) {
            newVal = newVal.replace(/^(\d{0,3})(\d{0,2})/, '$1-$2');
        }
        else if (newVal.length <= 9) {
            newVal = newVal.replace(/^(\d{0,3})(\d{0,2})(\d{0,4})/, '$1-$2-$3')
        }
        this.model.valueAccessor.writeValue(newVal);
        this.rawChange.emit(rawValue);

    }
}