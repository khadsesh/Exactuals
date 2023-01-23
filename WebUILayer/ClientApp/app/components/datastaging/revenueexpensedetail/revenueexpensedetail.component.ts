import { Component, Input, Output, AfterViewInit, EventEmitter, ViewEncapsulation } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
    selector: 'revenueexpensedetail',
    template: require('./revenueexpensedetail.component.html')
})
export class RevenueExpenseDetailComponent {

    @Input('tableHeading')
    tableHeading: string;

    @Input("data") data: any;

    constructor() {
    }

    ngOnInit() {        
    }
}
