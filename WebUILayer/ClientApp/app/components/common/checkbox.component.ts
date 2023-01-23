import { Component, Input, Output, AfterViewInit, EventEmitter, ViewEncapsulation } from '@angular/core';
import { CommonModule } from '@angular/common';
import { InputsModule } from '@progress/kendo-angular-inputs';

@Component({
    selector: 'checkbox',
    template: require('./checkbox.component.html')
})
export class CheckboxComponent {
    @Input()
    public checked: boolean = false;
}

