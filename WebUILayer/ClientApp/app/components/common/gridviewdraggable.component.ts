import { Component, Input, Output, AfterViewInit, EventEmitter, ViewEncapsulation, Renderer2, NgZone, AfterViewChecked, ChangeDetectionStrategy } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { aggregateBy, process, State } from '@progress/kendo-data-query';
import { GridModule, GridComponent, GridDataResult, DataStateChangeEvent, RowArgs } from '@progress/kendo-angular-grid';
import { ExcelExportData } from '@progress/kendo-angular-excel-export';
import { PopupModule } from '@progress/kendo-angular-popup';
import { Observable } from 'rxjs/Observable';
import 'rxjs/add/observable/fromEvent';
import { Subscription } from 'rxjs/Subscription';
import { MenuItems } from "./contextmenu.component";

const hasClass = (el, className) => new RegExp(className).test(el.className)
const isChildOf = (el, className) => {
    while (el && el.parentElement) {
        if (hasClass(el.parentElement, className))
            return true;
        el = el.parentElement;
    }
    return false;
};
@Component({
    selector: 'gridviewdraggable',
    template: require('./gridviewdraggable.component.html'),
    styles: [require('./gridview.component.css'), `>>> .k-grid .k-grid-content tr td { height: 19px;} 
     >>> .content {
        padding: 10px;
      }
     
     >>> .content li {
        padding: 5px;
      } `],
    encapsulation: ViewEncapsulation.None
})

export class GridViewDraggableComponent {
    private showHeaderMenu: boolean = false;
    private bodyClickListener = false;
    private headerAnchor;
    private columnIndex: number;
    private columnName: string;
    private currentSubscription: Subscription = null;
    @Input('IsDraggable') IsDraggable: boolean = false
    @Input('data') data;
    @Input('excelExportData') excelExportData;
    @Input('config') config;
    @Input('columns') columns;
    @Input('state') state;
    @Input('tooltipRequired') tooltipRequired;
    @Input('group') group;
    @Input('isGroupable') isGroupable: boolean = false;
    @Input('selectOnlyCell') selectOnlyCell: boolean = false;
    private dataItem;
    public clicks = 0;
    private show: boolean = false;
    private popupText = "";
    private popupAnchor;
    private helpContent: any = {
        title: "Toggle Column Filter",
        content: ["This filters the grid result on the search criteria's by the business user.", "Accessible way to filter result."],
        videoUrl: "/dist/gridFilter.mp4"
    }

    @Input('highlightedRow') public highlightedRow: any[] = [];
    public isRowSelected = (e: RowArgs) => this.highlightedRow.indexOf(e.dataItem.myIndex) >= 0;
    @Input('menuItems') menuItems: Array<MenuItems> = [];

    @Input('isContextMenu') isContextMenu: boolean = false;

    @Output('onClickContextMenu')
    onClickContextMenu = new EventEmitter<any>();

    @Output('onSelectrow')
    onSelectrow = new EventEmitter<any>();

    @Output('ondblClickrow')
    ondblClickrow = new EventEmitter<any>();

    @Output('dataStateChange')
    dataStateChange = new EventEmitter<any>();

    @Output('onCheckBoxClick')
    onCheckBoxClick = new EventEmitter<any>();

    @Output('resetFilter')
    resetFilter = new EventEmitter<any>();

    @Output('onMultiSelect')
    onMultiSelect = new EventEmitter<any>();

    @Output('onColumnReorder')
    onColumnReorder = new EventEmitter<any>();

    @Output('onColumnHeaderClick')
    onColumnHeaderClick = new EventEmitter<any>();

    @Output('onColumnHeaderDblClick')
    onColumnHeaderDblClick = new EventEmitter<any>();
    @Input('calledFrom') calledFrom: string = null;

    @Output('onMultiselectCellData')
    onMultiselectCellData = new EventEmitter<any>();
    constructor(public _router: Router, private renderer: Renderer2, private zone: NgZone) { }

    public onSelectedrow(e) {
        this.dataItem = e.dataItem;
        if (e.type === 'contextmenu' && !this.menuItems) {
            e.originalEvent.preventDefault();
            return;
        }
        if (e.rowIndex >= 0) {

            this.clicks++;
            if (this.clicks == 1) {
                setTimeout(() => {
                    if (this.clicks == 1) {
                        this.highlightedRow = [];
                        if (this.selectOnlyCell)
                            this.highlightCell(e)
                        else
                            this.highlightedRow.push(e.dataItem.myIndex);
                        this.onSelectrow.emit(e);
                    } else {
                        this.highlightedRow = [];
                        if (this.selectOnlyCell)
                            this.highlightCell(e)
                        else
                            this.highlightedRow.push(e.dataItem.myIndex);
                        this.ondblClickrow.emit(e);
                    }
                    this.clicks = 0;
                }, 300);
            }
        }
    }

    public dataStateChanged(state: DataStateChangeEvent) {
        this.dataStateChange.emit(state);
        if (this.IsDraggable && this.currentSubscription) {
            this.currentSubscription.unsubscribe();
            this.zone.onStable
                .take(1)
                .subscribe(() => this.currentSubscription = this.handleDragAndDrop());
        }
    }

    public resetFilters() {
        this.resetFilter.emit();
    }

    public toggleFilter(event) {
        event.target.parentNode.parentNode.parentNode.parentNode.classList.toggle('filter-active');
        event.target.classList.toggle('icon-disble-filter');
    }

    public onCheckBoxItemClicked(dataItem) {
        this.onCheckBoxClick.emit(dataItem);
    }

    public mouseOver(e, grid) {
        e.preventDefault();
        if (this.tooltipRequired && (this.data && this.data.total > 0)) {
            if (isChildOf(e.target, "k-grid-content")) {
                (<HTMLElement>e.target.closest("gridviewdraggable").querySelector(".popover-wrapper")).setAttribute("style", "left: " + e.clientX + "px; top: " + (e.target.getBoundingClientRect().top - 30) + 'px');                
                this.popupText = e.target.innerText;
                if (!this.popupText)
                    this.show = false;
                else
                    this.show = true;
            } else
                this.show = false;
        }
    }

    public ngOnDestroy(): void {
        if (this.IsDraggable && this.currentSubscription) {
            this.currentSubscription.unsubscribe();
            this.currentSubscription = null;
        }
    }

    private handleDragAndDrop(): Subscription {
        const sub = new Subscription(() => { });
        let draggedItemIndex;
        Array.from(document.querySelectorAll('.k-grid-content table tr')).forEach(item => {
            this.renderer.setAttribute(item, 'draggable', "true");
            const dragStart = Observable.fromEvent(item, 'dragstart');
            const dragOver = Observable.fromEvent(item, 'dragover');
            const drop = Observable.fromEvent(item, 'drop');
            sub.add(dragStart.subscribe(({ target }) => {
                draggedItemIndex = target.rowIndex;
            }));
            sub.add(dragOver.subscribe((e: any) => e.preventDefault()));
            sub.add(drop.subscribe((e: any) => {
                e.preventDefault();
                const dataItem = this.data.data.splice(draggedItemIndex, 1)[0];
                const dropIndex = e.target.closest('tr').rowIndex;
                this.zone.run(() =>
                    this.data.data.splice(dropIndex, 0, dataItem)
                );
            }));
        });
        return sub;
    }

    public ngAfterViewChecked() {
        if (this.IsDraggable && !this.currentSubscription) {
            this.currentSubscription = this.handleDragAndDrop();
        }
    }

    public onClickedContextMenu(e) {
        this.onClickContextMenu.emit({ menuItem: e.menuItem, dataItem: this.dataItem });
    }

    public highlightCell(e: any) {
        const table = e.sender.wrapper.nativeElement.querySelector('.k-grid-content table');
        let row = table.querySelector('tr:nth-child(' + (e.rowIndex + 1) + ')');
        let cell = row.querySelector('td:nth-child(' + (e.columnIndex + 1) + ')');
        for (let i = 0; i < table.rows.length; i++) {
            for (let j = 0; j < table.rows[i].cells.length; j++) {
                table.rows[i].cells[j].classList.remove('cell-selected');
            }
        }
        cell.classList.add('cell-selected');
    }

    public onReorder(e) {
        if (e.newIndex === 0)
            e.preventDefault();
        else
            this.onColumnReorder.emit(e);
    }

    public onHeaderClick(e, i) {
        this.onColumnHeaderClick.emit({ e, i });
    }

    public onHeaderDblClick(e, i) {
        this.onColumnHeaderDblClick.emit({ e, i });
    }

    public onContextMenu(e) {
        e.preventDefault();
        if (e.target.closest('.k-grid-header')) {
            this.headerAnchor = e.target;
            this.columnIndex = e.target.parentElement.getAttribute("aria-colindex");
            this.columnName = e.target.innerText;
            this.showHeaderMenu = true;
            if (!this.bodyClickListener) {
                this.bodyClickListener = true;
                document.body.addEventListener('click', (ev: any) => {
                    if (!ev.target.closest('.popup.content')) {
                        this.showHeaderMenu = false;
                    }
                });
            }
        }
        else
            this.showHeaderMenu = false;
    }

    public onHeaderClickedContextMenu(e) {
        if (e.target.tagName === 'LI') {
            let items = Array.from(e.target.parentNode.children);
            let index = items.indexOf(e.target);
            this.showHeaderMenu = false;
            this.onClickContextMenu.emit({
                menuItem: { displayName: e.target.childNodes[3].data.trim(), index: index, isEnable: true },
                dataItem: { rowIndex: -1, columnIndex: this.columnIndex - 1, columnName: this.columnName, row_nbr: null },
                isHeaderClicked: true
            });
        }
    }
    public onStmtFormatSelectedrow(e) {
        this.dataItem = e.dataItem;
        if (e.type === 'contextmenu' && !this.menuItems) {
            e.originalEvent.preventDefault();
            return;
        }
        if (e.rowIndex >= 0) {
            this.clicks++;
            if (this.clicks == 1) {
                setTimeout(() => {
                    if (this.clicks == 1) {
                        this.onSelectrow.emit(e);
                    } else {
                        this.ondblClickrow.emit(e);
                    }
                    this.clicks = 0;
                    this.onMultiselectCellData.emit(e);
                }, 300);
            }
        }
    }
}