import { Component, Input, HostListener } from '@angular/core';
import { NgGridService } from "../../../providers/providers.component";
import { GridColumn } from '../common/constants';

@Component({
    selector: 'ngfilter',
    templateUrl: './ngfilter.component.html',
})

export class NgFilterComponent {
    @Input('column') column: GridColumn

    constructor(private service: NgGridService) {
    }

    private onValueChange(value) {
        this.service.columnFiltered({ filterColumn: this.column.field, columnValue: value, columnType: this.column.filter });
    }

}