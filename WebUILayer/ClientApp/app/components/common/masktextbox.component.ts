import { Component, Input, Output, AfterViewInit, EventEmitter, ViewEncapsulation, OnInit, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { InputsModule } from '@progress/kendo-angular-inputs';
import { ItemData } from '../common/base.component';

@Component({
    selector: 'masktextbox',
    template: require('./masktextbox.component.html'),
    styles: [require('./masktextbox.component.css')]
    
})
export class MasktextboxComponent{         

    @Input()
    public includeLiterals: string;

    @Input()
    public value: string;

    @Input()
    public maskFormat: string;   

    @Input()
    public disabled: string;   

    @Output('onValueChange')
    onValueChange = new EventEmitter<any>();

    public rules: { [key: string]: RegExp } = {
        "9": /[0-9]/,
        "L": /[a-zA-Z]/,
        "A": /[a-zA-Z0-9]/,

    };
    handleValueChange(value) {
        this.onValueChange.emit(value);
    }
}


