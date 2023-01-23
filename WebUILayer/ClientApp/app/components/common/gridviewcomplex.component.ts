import { Component, Input, Output, AfterViewInit, EventEmitter, ViewEncapsulation, Renderer2, NgZone, ChangeDetectionStrategy, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { aggregateBy, process, State } from '@progress/kendo-data-query';
import { GridModule, GridComponent, GridDataResult, DataStateChangeEvent, SelectableSettings, SelectAllCheckboxState } from '@progress/kendo-angular-grid';
import { ExcelExportData } from '@progress/kendo-angular-excel-export';
import { PopupModule } from '@progress/kendo-angular-popup';
import { MenuItems } from "./contextmenu.component";
import { Subscription } from "rxjs/Subscription";
import { Observable } from "rxjs/Observable";
const hasClass = (el, className) => new RegExp(className).test(el.className)

const isChildOf = (el, className) => {
    while (el && el.parentElement) {
        if (hasClass(el.parentElement, className)) {
            return true;
        }
        el = el.parentElement;
    }
    return false;
};
@Component({
    selector: 'gridviewcomplex',
    template: require('./gridviewcomplex.component.html'),
    styles: [require('./gridview.component.css'), `>>> .k-grid .k-grid-content tr td {
    height: 19px;
}`],
    encapsulation: ViewEncapsulation.None
})

export class GridViewComplexComponent {    
    @Input('name') name: string = 'selectAllCheckboxId';
    @Input('data') data;
    @Input('excelExportData') excelExportData;
    @Input('config') config;
    @Input('columns') columns;
    @Input('subGridModel') subGridModel;
    @Input('state') state;
    @Input('tooltipRequired') tooltipRequired;
    @Input('firstCol') firstCol;
    @Input('selectAll') selectAll;
    @Input('group') group;
    @Input('isGroupable') isGroupable: boolean = false;
    @Input('isContextMenu') isContextMenu: boolean = false;
    @Input('disableSelectAll') disableSelectAll: boolean = false;
    @Input('isSubgrid') isSubgrid: boolean = false;
    @Input('subgridData') subgridData: Observable<GridDataResult>;
    @Input('expandAllChildRows') expandAllChildRows;
    @Input('amtFieldsIds') amtFieldsIds: any;
    public selectAllState: SelectAllCheckboxState = 'unchecked';
    private dataItem;
    public clicks = 0;
    private show: boolean = false;
    public popupText = "";
    public popupAnchor;
    public pageSize = 75;

    private currentSubscription: Subscription = null;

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

    @Output('onselectAllChange')
    onselectAllChange = new EventEmitter<any>();

    @Input('mySelection') mySelection: any = [];

    @Output('onClickContextMenu')
    onClickContextMenu = new EventEmitter<any>();

    @Output('onRightClick')
    onRightClick = new EventEmitter<any>();

    @Input('menuItems') menuItems: Array<MenuItems>;

    @Output('onLinkClick')
    onLinkClick = new EventEmitter<any>();

    @ViewChild("grid") public grid: any;

    selectItem(e) {
        return e.dataItem
    }

    select(e) {
        const len = this.mySelection.length;
        if (len === 0) {
            this.selectAllState = 'unchecked';
        } else if (len > 0 && len < this.data.data.length) {
            this.selectAllState = 'indeterminate';
        } else {
            this.selectAllState = 'checked';
        }
        this.onMultiSelect.emit(this.mySelection);
    }

    constructor(private renderer: Renderer2, private zone: NgZone) {
        this.allData = this.allData.bind(this);
    }

    public allData(): ExcelExportData {
        const result: ExcelExportData = {
            data: process(this.data.data, { group: this.group, sort: this.grid._sort }).data,
            group: this.group
        };
        return result;
    }   

    public onSelectAllChange(checkedState: SelectAllCheckboxState) {
        if (checkedState === 'checked') {
            this.selectAllState = 'checked';
            this.mySelection = this.data.data.map((item) => item);
        } else {
            this.mySelection = [];
            this.selectAllState = 'unchecked';
        }
        this.onselectAllChange.emit(this.selectAllState)
    }

    public onSelectedrow(e) {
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
                }, 300);
            }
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
                (<HTMLElement>e.target.closest("gridviewcomplex").querySelector(".popover-wrapper")).setAttribute("style", "left: " + e.clientX + "px; top: " + (e.target.getBoundingClientRect().top - 30) + 'px');                
                this.popupText = e.target.innerText;
                if (!this.popupText)
                    this.show = false;
                else
                    this.show = true;
            } else
                this.show = false;
        }
    }

    public onClickedContextMenu(e) {
        this.onClickContextMenu.emit({ menuItem: e.menuItem, dataItem: this.mySelection });
    }

    public onLinkItemClicked(dataItem) {
        this.onLinkClick.emit(dataItem);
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

    public onCellRightClick(e) {
        this.onRightClick.emit(e);
    }

    public ngAfterViewInit(): void {
        if (this.expandAllChildRows == true) {
            this.data.data.forEach((item, index) => {
                this.grid.expandRow(index);
            })
        }
    }

    public onExcelExport(e: any): void {
        const columns = e.workbook.sheets[0].columns;
        if (this.grid._sort.length == 0 || (this.grid._sort.length == 1 && this.grid._sort[0].dir == null))
            columns.unshift({ width: 50, autoWidth: false });
        const rows = e.workbook.sheets[0].rows;
        let rowIndex = 0;
        rows.forEach((row) => {
            if (row.type === 'header' && (this.grid._sort.length == 0 || (this.grid._sort.length == 1 && this.grid._sort[0].dir == null))) {
                row.cells.unshift({ background: "#7a7a7a", color: "#fff", value: "Select", colSpan: 1, rowSpan: 1 })
            }
            if (row.type === 'data') {
                if (this.grid._sort.length == 0 || (this.grid._sort.length == 1 && this.grid._sort[0].dir == null))
                    row.cells.unshift({ value: this.mySelection.filter(i => i.myIndex == rowIndex).length > 0 ? 'Yes' : 'No', colSpan: 1, rowSpan: 1 })                
                row.cells.forEach((cell, idx) => {
                    if (this.amtFieldsIds && this.amtFieldsIds.find(i => i == idx)) {
                        cell.format = "#,0.00;(#,0.00)";
                        if (cell.value < 0) {
                            cell.color = '#FF0000';
                        }
                    }
                });
                rowIndex++;
            }
        });
    }
}