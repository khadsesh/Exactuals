import { Component, Input, Output, AfterViewInit, EventEmitter, ViewEncapsulation } from '@angular/core';
import { CommonModule } from '@angular/common';
@Component({
    selector: 'itemtemplate-html-component',
    template: require('./itemtemplate.component.html')
})

export class ItemTemplateComponent {
    @Input() public column: string;
    @Input() public dataItem;

    @Output('onCheckBoxClicked')
    onCheckBoxClicked = new EventEmitter<any>();
    @Output('onLinkClicked')
    onLinkClicked = new EventEmitter<any>();

    public onCheckBoxesClicked(rowdata) {
        this.dataItem.reverseSignAdd = !rowdata.reverseSignAdd;
        this.onCheckBoxClicked.emit(this.dataItem);
    }

    public onLinksClicked(rowdata) {
        this.onLinkClicked.emit({ dataItem: this.dataItem, column:this.column });
    }
}