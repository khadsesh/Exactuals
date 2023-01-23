import { Injectable, Output, EventEmitter } from '../app/components/angular.component';

@Injectable()
export class GlobalProdSearch {
    public selectedRecord: any;
    @Output() toggleProdSearch: EventEmitter<boolean> = new EventEmitter();
    @Output() singleClickRowSelected: EventEmitter<any> = new EventEmitter();
    @Output() doubleClickRowSelected: EventEmitter<any> = new EventEmitter();
    @Output() emitCalledFrom: EventEmitter<any> = new EventEmitter();
    @Output() closeSearch: EventEmitter<any> = new EventEmitter();    

    constructor() { }
    openGlobalProdSearch(value) {
        this.toggleProdSearch.emit(value);
    }

    singleClick(newRow: any) {
        this.selectedRecord = newRow;
    }

    dblClick(value: any) {
        this.doubleClickRowSelected.emit(value);        
    }

    flyOffOk() {
        this.singleClickRowSelected.emit(this.selectedRecord);
    }

    closeDialog()
    {
        this.closeSearch.emit();
    }
}