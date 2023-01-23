import { Component, ViewChild, Input, OnInit, ViewEncapsulation, EventEmitter, Output } from '@angular/core';
import { Observable } from 'rxjs/Observable';
import { GridDataResult, GridComponent } from '@progress/kendo-angular-grid';

@Component({
    selector: 'subgrid',
    template: require('./subgrid.component.html'),
    styles: [require('./subgrid.component.css')],
    encapsulation: ViewEncapsulation.None
})

export class SubGridComponent implements OnInit {

    @Input() public detailsource: any;
    @Input('columns') columns;
    @Input('hideheader') hideheader;
    @Input('isStatic') isStatic: true;
    @Input('subgridData') subgridData: Observable<GridDataResult>;
    @Output('bindSubgrid')
    bindSubgrid = new EventEmitter<any>();
    public skip = 0;

    constructor() { }

    public ngOnInit(): void {
        if (this.isStatic)
            this.subgridData = this.detailsource.subGridData;
        else
           this.bindSubgrid.emit(this.detailsource);
    }

}