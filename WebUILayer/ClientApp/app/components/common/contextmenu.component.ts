import { Component, ContentChild, EventEmitter, Input, Output, OnDestroy, Renderer2, TemplateRef, ViewEncapsulation } from '@angular/core';
import { Subscription } from 'rxjs/Subscription';

@Component({
    selector: 'context-menu',
    template: require('./contextmenu.component.html'),
    styles: [require('./contextmenu.component.css')],
    encapsulation: ViewEncapsulation.None
})

export class ContextMenuComponent implements OnDestroy {

    @ContentChild(TemplateRef)
    public menuItemTemplate: TemplateRef<any>;
    @Input()
    public menuItems: Array<MenuItems> = [];

    @Input("screenName")
    public screenName: string;

    @Output()
    public onClickContextMenu: EventEmitter<any> = new EventEmitter<any>();

    @Output()
    public onRightClick: EventEmitter<any> = new EventEmitter<any>();

    @Input() public set for(grid: any) {
        this.unsubscribe();
        this.cellClickSubscription = grid.cellClick.subscribe(this.onCellClick);
    }
    @Input("showHeaderMenu")
    public showHeaderMenu: boolean = false;
    public show: boolean;
    public dataItem: any;
    public offset: any;

    private cellClickSubscription: Subscription;
    private documentClickSubscription: any;
    private column: any;

    constructor(private renderer: Renderer2) {

        this.onCellClick = this.onCellClick.bind(this);
        this.documentClickSubscription = this.renderer.listen('document', 'click', () => {
            this.show = false;
        });
    }

    public ngOnDestroy(): void {
        this.unsubscribe();
        this.documentClickSubscription();
    }

    public menuItemSelected(item: any): void {
        let e: any = {};
        e["menuItem"] = item;
        e["column"] = this.column;
        e["dataItem"] = this.dataItem;
        this.onClickContextMenu.emit(e);
    }

    private onCellClick({ column, dataItem, type, originalEvent }): void {
        if (type === 'contextmenu') {
            originalEvent.preventDefault();
            this.dataItem = dataItem;
            this.column = column.field;
            this.onRightClick.emit(originalEvent);
            this.show = true;
            this.offset = { left: originalEvent.pageX, top: originalEvent.pageY };
        }
    }

    private unsubscribe(): void {
        if (this.cellClickSubscription) {
            this.cellClickSubscription.unsubscribe();
            this.cellClickSubscription = null;
        }
    }

}

export class MenuItems {
    displayName: string;
    index: any;
    isEnable: boolean = true;
    shortCutKey?: string;
}
