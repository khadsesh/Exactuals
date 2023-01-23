import { Component, Input, EventEmitter, Output, IterableDiffers } from '@angular/core';
import { CommonModule } from '@angular/common';
import { GroupDescriptor, process, State } from '@progress/kendo-data-query';
import { ItemData } from '../common/base.component';
import { DualListComponent } from 'angular-dual-listbox';

@Component({
    selector: 'duallistview',
    template: require('./duallistview.component.html'),
    styleUrls: ['./duallistview.component.css']
})

export class DualListViewComponent {
    @Input() public keepSorted: boolean = true;
    @Input() public selectedDataSource: Array<ItemData>;
    @Input() public dataSource: Array<ItemData>;
    @Input() public filter: boolean = false;
    @Input() selectedValues = new Array<ItemData>();
    @Output("onDestinationchange") public onDestinationchange = new EventEmitter();
    public availableDataSource: Array<ItemData>;
    public rightDataSource: Array<ItemData>;
    public leftDataSource: Array<ItemData>;

    handleDestinationChange(value: any) {
        this.onDestinationchange.emit(value);
    }
}