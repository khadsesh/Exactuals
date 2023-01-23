import { Component, NgZone, ViewContainerRef, DoCheck, Renderer2, Output, EventEmitter } from '@angular/core';
import { Router } from '@angular/router';
import { DialogService } from "@progress/kendo-angular-dialog/dist/es/dialog/dialog.service";
import { ToastsManager, ToastOptions } from "ng2-toastr";
import { ParisDBService, AuthenticationService, AutocompleteService,FlyOffSearchService } from '../../../providers/providers.component';
import { BaseComponent, ItemData, ItemDataComplex } from "../common/base.component";
import { ApiActionName, UserMessages, CriteriaTypeConstants, ToasterType, Formats } from "../common/constants";
import { GlobalSettings } from "../../config/global-settings";
import { DatePipe } from '@angular/common';

@Component({
    selector: 'glsearch',
    template: require('./glsearch.component.html'),  
    host: {   '(window:resize)': 'onWindowResize($event)'  }
})

export class GLSearchComponent extends BaseComponent {
    private localvariables: LocalVariables;
    private glSourceTypeData: ItemData[] = new Array<ItemData>();

    @Output('onSelGlCodeFlyOffItemRow')
    onSelGlCodeFlyOffItemRow = new EventEmitter<any>();

    @Output('ondblClickGlCodeFlyOffRow')
    ondblClickGlCodeFlyOffRow = new EventEmitter<any>();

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
        this.searchModel.glSourceCode = value;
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
            else {
                this.showMessage(result.json().message.lastUserMessage);
                this.isLoading = false;
            }
        }, errData => { this.isLoading = false; });
    }

    private onClickSearch() {        
        this.searchFinancialGLCodes();
    }

    onSelGlCodeItemRow(e) {
        this.isChildComponentRowSelected = true;
        this.onSelGlCodeFlyOffItemRow.emit(e);
    }

    ondblClickGlCodeRow(grid) {
        this.ondblClickGlCodeFlyOffRow.emit(grid);
    }

    private onClickReset() {
        this.searchModel = new SearchModel;
        this.localvariables = new LocalVariables();
        this.gridData = null;
    }

    GridModel = [{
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
}