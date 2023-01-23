import { Injectable } from '@angular/core';
import { Subject } from 'rxjs/Subject';


@Injectable()
export class NgGridService {

    constructor() { }

    private columnSortedSource = new Subject<ColumnSortedEvent>();
    private columnFilteredSource = new Subject<ColumnFilterdEvent>();

    public columnSorted$ = this.columnSortedSource.asObservable();
    public columnFiltered$ = this.columnFilteredSource.asObservable();

    columnSorted(event: ColumnSortedEvent) {
        this.columnSortedSource.next(event);
    }

    columnFiltered(event: ColumnFilterdEvent) {
        this.columnFilteredSource.next(event);
    }

}

export interface ColumnSortedEvent {
    sortColumn: string;
    sortDirection: string;
}

export interface ColumnFilterdEvent {
    filterColumn: string;
    columnValue: string;
    columnType: string;
}