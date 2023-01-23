import { Component, Input, Output, AfterViewInit, EventEmitter, ViewEncapsulation } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ButtonsModule } from '@progress/kendo-angular-buttons';

@Component({
    selector: 'savecancelbuttonpanel',
    template: require('./savecancelbuttonpanel.component.html')
})
export class SaveCancelButtonPanelComponent {    
    @Input("saveButtonDisplayValue")
    public saveButtonDisplayValue: string = "Save";
    @Input("disableSaveButton")
    public disableSaveButton: boolean = true;
       
    @Output('onSaveClick')
    onSaveClick = new EventEmitter<any>();

    @Output('onCancelClick')
    onCancelClick = new EventEmitter<any>();
    
    public onSaveClicked() {
        this.onSaveClick.emit();        
    }

    public onCancelClicked() {
        this.onCancelClick.emit();       
    }    
}

