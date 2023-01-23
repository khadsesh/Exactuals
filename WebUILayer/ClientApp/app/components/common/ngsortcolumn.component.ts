import { Input, EventEmitter, HostListener, Component, Output } from "@angular/core";
import { Subscription } from "rxjs/Subscription";
import { NgGridService, ColumnSortedEvent } from "../../../providers/providers.component";

@Component({
    selector: '[sort-column]',
    templateUrl: './ngsortcolumn.component.html',

})
export class NgSortColumnComponent {

    constructor(private service: NgGridService) { }

    @Input('sort-column')
    columnName: string;

    @Input('sort-direction')
    sortDirection: string = '';

    @Output('sorted')
    sorted: EventEmitter<ColumnSortedEvent>;


    @HostListener('click')
    sort() {
        if (this.columnName) {
            this.sortDirection = this.sortDirection === 'asc' ? 'desc' : 'asc';
            this.service.columnSorted({ sortColumn: this.columnName, sortDirection: this.sortDirection });
        }
    }

}