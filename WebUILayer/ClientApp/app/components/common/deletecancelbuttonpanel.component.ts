import { Component, Input, Output, AfterViewInit, EventEmitter, ViewEncapsulation } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ButtonsModule } from '@progress/kendo-angular-buttons';

@Component({
    selector: 'deletecancelbuttonpanel',
    template: require('./deletecancelbuttonpanel.component.html')
})
export class DeleteCancelButtonPanelComponent {
    @Output('onOkClick')
    onOkClick = new EventEmitter<any>();

    @Output('onCancelClick')
    onCancelClick = new EventEmitter<any>();
    
    public onOkClicked() {
        this.onOkClick.emit();        
    }

    public onCancelClicked() {
        this.onCancelClick.emit();       
    }    
}

