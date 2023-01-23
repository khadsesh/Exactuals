import { Component, Input, Output, AfterViewInit, EventEmitter, ViewEncapsulation, Renderer2, NgZone, ChangeDetectionStrategy } from '@angular/core';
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
    selector: 'gridviewcomplexdraggable',
    template: require('./gridviewcomplexdraggable.component.html'),
    styles: [require('./gridview.component.css'), `>>> .k-grid .k-grid-content tr td {
    height: 19px;
}`],
    encapsulation: ViewEncapsulation.None
})

export class GridViewComplexDraggableComponent {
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
    public selectAllState: SelectAllCheckboxState = 'unchecked';
    private dataItem;
    public clicks = 0;
    private show: boolean = false;
    public popupText = "";
    public popupAnchor;

    private currentSubscription: Subscription = null;
    @Input('IsDraggable') IsDraggable: boolean = false;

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

    @Input('mySelection') mySelection: Object[] = [];

    @Output('onClickContextMenu')
    onClickContextMenu = new EventEmitter<any>();

    @Output('onRightClick')
    onRightClick = new EventEmitter<any>();

    @Input('menuItems') menuItems: Array<MenuItems>;

    @Output('onLinkClick')
    onLinkClick = new EventEmitter<any>();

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
                (<HTMLElement>e.target.closest("gridviewcomplexdraggable").querySelector(".popover-wrapper")).setAttribute("style", "left: " + e.clientX + "px; top: " + (e.target.getBoundingClientRect().top - 30) + 'px');                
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

    public ngOnDestroy(): void {
        if (this.IsDraggable && this.currentSubscription) {
            this.currentSubscription.unsubscribe();
            this.currentSubscription = null;
        }
    }

    public ngAfterViewChecked() {
        if (this.IsDraggable && !this.currentSubscription) {
            this.currentSubscription = this.handleDragAndDrop();
        }
    }

    public onCellRightClick(e) {
        this.onRightClick.emit(e);
    }
}