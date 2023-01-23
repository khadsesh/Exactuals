import { Component, Input, Output, AfterViewInit, EventEmitter, ViewEncapsulation } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ButtonsModule } from '@progress/kendo-angular-buttons';

@Component({
    selector: 'searchresetbuttonpanel',
    template: require('./searchresetbuttonpanel.component.html')
})
export class SearchResetButtonPanelComponent {
    @Input("AllowSearch")
    public AllowSearch: boolean = false;

    @Input("AllowReset")
    public AllowReset: boolean = false;

    @Output('onSearchClick')
    onSearchClick = new EventEmitter<any>();

    @Output('onResetClick')
    onResetClick = new EventEmitter<any>();

    public onSearchClicked() {
        this.onSearchClick.emit();        
    }

    public onResetClicked() {
        this.onResetClick.emit();       
    }    
}

