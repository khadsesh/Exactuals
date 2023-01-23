import { Component, ViewContainerRef, Renderer2, Output, EventEmitter, Input } from '@angular/core';
import { Router } from '@angular/router';
import { BaseComponent } from "../common/base.component";
import { GlobalProdSearch } from '../../../providers/providers.component';

@Component({
    selector: 'productsearchflyoff',
    template: require('./productsearchflyoff.component.html'),
})

export class ProductSearchFlyoffComponent extends BaseComponent {
    @Output('onSingleClickRow')
    onSingleClickRow = new EventEmitter<any>();

    @Output('ondblClickRow')
    ondblClickRow = new EventEmitter<any>();
    @Input('calledFrom') calledFrom;

    constructor(public _router: Router, private globalProdSearch: GlobalProdSearch) {
        super(_router, null, null, null, null, null, null);
        this.globalProdSearch.emitCalledFrom.subscribe(residual => { this.calledFrom = residual; });
    }

    onSingleClick(e) {
        this.onSingleClickRow.emit(e);
        if (this.globalProdSearch.singleClick.length > 0)
            this.globalProdSearch.singleClick(e ? e.dataItem : null);
    }

    ondblClick(grid) {
        this.ondblClickRow.emit(grid);
        if (this.globalProdSearch.dblClick.length > 0)
            this.globalProdSearch.dblClick(grid);
    }
}