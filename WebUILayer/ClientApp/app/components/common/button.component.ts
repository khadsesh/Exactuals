import { Component, Input, Output, AfterViewInit, EventEmitter, ViewEncapsulation } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ButtonsModule } from '@progress/kendo-angular-buttons';

@Component({
    selector: 'custombutton',
    template: require('./button.component.html')
})
export class ButtonComponent {

    @Input()
    public text: string;

    @Input()
    public isPrimary: boolean;

    @Input()
    public isDisabled: boolean;

    @Input()
    public btnClass: string = "k-button";

    @Input()
    imageUrl: string;
       

    @Output('onClick')
    onClick = new EventEmitter<any>();

    @Output('onFocus')
    onFocus = new EventEmitter<any>();

    @Output('onBlur')
    onBlur = new EventEmitter<any>();
    
    public onClicked() {
        this.onClick.emit();        
    }

    public onFocused(): void {
        this.onFocus.emit();
    }

    public onBlured(): void {
        this.onBlur.emit();
    }
}

