import { Component, Input, Output, EventEmitter, ViewContainerRef, NgZone, Renderer2 } from '@angular/core';
import { CommonModule } from '@angular/common';
import { GlobalSettings } from '../../config/global-settings';
import { ItemData, BaseComponent } from './base.component';
import { ParisDBService, AuthenticationService, AutocompleteService,FlyOffSearchService } from '../../../providers/providers.component';
import { Router, ActivatedRoute } from '@angular/router';
import { DialogService } from '@progress/kendo-angular-dialog';
import { ToastsManager, ToastOptions } from 'ng2-toastr/ng2-toastr';
import { ApiActionName, Formats, UserMessages, GridRecordNavDirection, SearchSetting } from "./constants";
import { DatePipe } from '@angular/common';

@Component({
    selector: 'codesglsearch',
    template: require('./codesglsearch.component.html'),
    host: {
        '(window:resize)': 'onWindowResize($event)'
    }
})
export class CodesGLSearchComponent extends BaseComponent {
    private localvariables: LocalVariables;
    private glSourceTypeData: ItemData[] = new Array<ItemData>();
    private lastPaggingDirection: string;

    @Output('onSelGlCodeItemRow')
    onSelGlCodeItemRow = new EventEmitter<any>();

    @Output('ondblClickGlCodeRow')
    ondblClickGlCodeRow = new EventEmitter<any>();

    constructor(public _router: Router, public aservice: AuthenticationService, public _message: DialogService, public toastr: ToastsManager, public vcr: ViewContainerRef, public toastrOptions: ToastOptions, private zone: NgZone, private globalSettings: GlobalSettings, public service: ParisDBService, private autoservice: AutocompleteService, private fservice: FlyOffSearchService, private render: Renderer2) {
        super(_router, aservice, _message, toastr, vcr, toastrOptions, service);
        this.isLoading = true;
        this.searchModel = new SearchModel();
        this.localvariables = new LocalVariables();
        this.fillAutoComplete();
    }

    ngAfterViewInit() {
        this.resizeFlyOffSearch(20, this.render);
    }

    onWindowResize(event) {
        this.resizeFlyOffSearch(20, this.render);
    }

    glSourceValueChange(value) {
        if (value) {
            this.searchModel.glSourceCode = value;
            this.localvariables.selectedGlSourceTypeData = this.getItemDataFromContainer(this.glSourceTypeData, value);
        }
        else
            this.searchModel.glSourceCode = this.localvariables.selectedGlSourceTypeData = null;
        this.localvariables.selectedGlSourceTypeData = this.getItemDataFromContainer(this.glSourceTypeData, value);
    }

    private fillAutoComplete() {
        this.glSourceTypeList();
    }

    private glSourceTypeList() {
        this.autoservice.GetListItemData(null, ApiActionName.GetGLSourceList).subscribe(result => {
            this.glSourceTypeData = result.json();
            this.isLoading = false;
        }, errData => { this.isLoading = false; });
    }

    private searchFinancialGLCodes() {
        this.isLoading = true;
        this.fservice.SearchData(this.searchModel, ApiActionName.GetFinancialGLSourceItem).subscribe(result => {
            if (result.json().message.status) {
                this.GridResult = result.json().entityList;
                var datePipe = new DatePipe('en-US');
                this.GridResult.forEach((d) => {
                    if (d.formattedExpirationDate != null)
                        d.formattedExpirationDate = new Date(datePipe.transform(d.formattedExpirationDate, Formats.DateFormat));
                    if (d.formattedEffectiveDate != null)
                        d.formattedEffectiveDate = new Date(datePipe.transform(d.formattedEffectiveDate, Formats.DateFormat));
                });
                this.loadData();
            }
            else
                this.showMessage(result.json().message.lastUserMessage);
            this.isLoading = false;
        }, errData => { this.isLoading = false; });
    }

    private onClickGridPagging(mode: string) {
        switch (mode) {
            case 'T':
                this.lastPaggingDirection = '';
                this.processGridReBind(GridRecordNavDirection.First);
                break;
            case 'P':
                this.lastPaggingDirection = '';
                this.processGridReBind(GridRecordNavDirection.Previous);
                break;
            case 'N':
                if (this.lastPaggingDirection == GridRecordNavDirection.Last || this.gridData.total < SearchSetting.DBPaggingSize) {
                    this.showMessage(UserMessages.NoMoreRecordError);
                }
                else {
                    this.lastPaggingDirection = '';
                    this.processGridReBind(GridRecordNavDirection.Next);
                }
                break;
            case 'L':
                this.lastPaggingDirection = GridRecordNavDirection.Last;
                this.processGridReBind(GridRecordNavDirection.Last);
                break;
            default: mode = GridRecordNavDirection.Current;
                break;
        }
    }

    private processGridReBind(direction) {
        this.searchModel.direction = direction;
        let index = this.gridData.total;
        let rowIndex = 0;
        if (this.searchModel.direction != GridRecordNavDirection.Previous) {
            rowIndex = index - 1;
        }
        this.searchModel.oldGlSourceCode = this.gridData.data[rowIndex].glSourceCode;
        this.searchModel.oldGlCode = this.gridData.data[rowIndex].glCode;
        this.searchFinancialGLCodes();
    }

    private onClickSearch() {
        if (this.searchModel.glSourceCode) {
            this.searchModel.direction = GridRecordNavDirection.Current;
            this.searchFinancialGLCodes();
        }
        else
            this.showMessage(UserMessages.GLcodeSearchError);
    }

    onSelectrow(e) {
        this.onSelGlCodeItemRow.emit(e);
    }

    ondblClickrow(grid) {
        this.ondblClickGlCodeRow.emit(grid);
    }

    private onClickReset() {
        this.searchModel = new SearchModel();
        this.gridData = null;
        this.localvariables.selectedGlSourceTypeData = null;
        this.isChildComponentRowSelected = false;
    }

    GridModel = [{
        field: 'myIndex',
        title: 'myIndex',
        width: 0,
        filterable: true,
        hidden: true
    },
    {
        field: 'glSourceCode',
        title: 'GL Source',
        width: 80,
        filterable: true,
        hidden: false
    }, {
        field: 'glCode',
        title: 'GL Code',
        width: 80,
        filterable: true,
        hidden: false
    }, {
        field: 'glDescription',
        title: 'Description',
        width: 180,
        filterable: true,
        hidden: false
    }, {
        field: 'formattedEffectiveDate',
        title: 'Effective Date',
        width: 80,
        filterable: true,
        filter: "date",
        format: "{0:d}",
        hidden: false
    }, {
        field: 'formattedExpirationDate',
        title: 'Expiration Date',
        width: 80,
        filterable: true,
        filter: "date",
        format: "{0:d}",
        hidden: false
    }];
}
class LocalVariables {
    selectedGlSourceTypeData: string;
}

class SearchModel {
    glSourceCode: string = '';
    glCode: string = '';
    glDescription: string = '';
    level1: string = '';
    level2: string = '';
    level3: string = '';
    level4: string = '';
    level5: string = '';
    level6: string = '';
    oldGlSourceCode: string = '';
    oldGlCode: string = '';
    direction: string;
}