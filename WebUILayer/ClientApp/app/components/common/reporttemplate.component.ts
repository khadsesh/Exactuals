import { Component, OnInit, Input, EventEmitter, OnDestroy, HostListener, ViewChild, ElementRef, Renderer2 } from '@angular/core';
import { Subscription } from "rxjs/Subscription";
import { NgGridService } from '../../../providers/providers.component';
import { GridColumn } from '../common/constants';

@Component({
    selector: 'reporttemplate',
    templateUrl: './reporttemplate.component.html',
    styles: [`
:host ::ng-deep table,:host ::ng-deep table td
{
font-size:9px;
}
:host ::ng-deep table{
  width:100%;
  table-layout: fixed;
}
:host ::ng-deep .tbl-content{
  height:300px;
  overflow-x:auto;
  margin-top: 0px;
}
:host ::ng-deep th,:host ::ng-deep td{
  padding:0px 2px; 
  word-break: break-all;
}
`],
    host: { '(window:resize)': 'onWindowResize()' }
})

export class ReportTemplateComponent {
    @Input('data') data: Array<any>;
    @Input('columns') columns: Array<GridColumn>;
    @Input('isLastRowHighlight') isLastRowHighlight: boolean = false;
    @Input('dynamicHeight') dynamicHeight: number;
    @Input('newDynamicHeight') newDynamicHeight: number;
    @ViewChild('tblHeader') tblHeaderElem: ElementRef;
    @ViewChild('tblContent') tblContentElem: ElementRef;
    @ViewChild('tblMain') tblMainElem: ElementRef;

    private recordCopy: Array<any>;
    private sortSubscriber: Subscription;
    private filterSubscriber: Subscription;
    private isRowfilterable: boolean = false;

    constructor(private service: NgGridService, private renderer: Renderer2, private el: ElementRef)
    { }

    ngOnInit() {
        this.recordCopy = this.data;
        this.sortSubscriber = this.service.columnSorted$.subscribe(event => {
            if (event) {
                this.data.sort((a, b) => {
                    if (a[event.sortColumn] == b[event.sortColumn]) {
                        return 0
                    }
                    else if (a[event.sortColumn] > b[event.sortColumn]) {
                        return event.sortDirection == "asc" ? 1 : -1
                    }
                    return event.sortDirection == "asc" ? -1 : 1;
                });
            }
        });
        this.filterSubscriber = this.service.columnFiltered$.subscribe(event => {
            if (event) {
                this.data = this.recordCopy;
                if (event.columnType.toLowerCase() == 'text') {
                    if (!event.columnValue) {
                        this.data = this.recordCopy;
                        return;
                    }
                    this.data = this.data.filter(f => f[event.filterColumn].toLowerCase().includes(event.columnValue.toLowerCase()));
                    console.log(this.data)
                }
                else if (event.columnType.toLowerCase() == 'number') {
                    if (!event.columnValue) {
                        this.data = this.recordCopy;
                        return;
                    }
                    this.data = this.data.filter(f => f[event.filterColumn] == event.columnValue);
                }
            }
        });
    }

    ngAfterViewInit() {
        this.handelTblScroll();
        this.resizeTable();
    }

    ngDoCheck() {
        this.handelTblScroll();
        this.resizeTable();
    }

    public resizeTable() {
        setTimeout(() => {
            let scrollWidth = this.tblContentElem.nativeElement.offsetWidth - this.tblMainElem.nativeElement.offsetWidth;
            this.renderer.setStyle(this.tblHeaderElem.nativeElement, "padding-right", scrollWidth + "px");
        });
    }

    ngOnDestroy() {
        this.sortSubscriber.unsubscribe();
        this.filterSubscriber.unsubscribe();
    }

    public handelTblScroll() {
        this.newDynamicHeight = this.dynamicHeight - this.tblHeaderElem.nativeElement.offsetHeight;
    }

    public onWindowResize() {
        this.handelTblScroll();
        this.resizeTable();
    }
}