import { Component, Input, Output, EventEmitter, NgZone, ViewContainerRef, Renderer2 } from '@angular/core';
import { Router } from '@angular/router';
import { DialogService } from '@progress/kendo-angular-dialog';
import { ParisDBService, AuthenticationService, AutocompleteService, FlyOffSearchService } from '../../../providers/providers.component';
import { ToastsManager, ToastOptions } from 'ng2-toastr/ng2-toastr';
import { BaseComponent } from '../common/base.component';
import { ApiActionName, UserMessages, ToasterType } from '../common/constants';
import { GlobalSettings } from '../../config/global-settings';


@Component({
    selector: 'selectionnumberssearch',
    template: require('./selectionnumberssearch.component.html'),
    host: {
        '(window:resize)': 'onWindowResize($event)'
    }
})

export class SelectionNumbersSearchComponent extends BaseComponent {
    private labelListData: Array<{ itemValue: number, itemData: string }>;
    public selectedLabels: any;
    public mySelection: Object[] = [];
    @Input('productId') productId;
    @Output('onMultiselectGridRecord') onMultiselectGridRecord = new EventEmitter<any>();

    constructor(public fservice: FlyOffSearchService, public AutoService: AutocompleteService, public aservice: AuthenticationService, public _router: Router, private zone: NgZone, _message: DialogService, public toastr: ToastsManager, vcr: ViewContainerRef, public toastrOptions: ToastOptions, private globalSettings: GlobalSettings,
        public service: ParisDBService, private render: Renderer2) {
        super(_router, aservice, _message, toastr, vcr, toastrOptions, service);
        this.isLoading = true;
        this.config.selectable.mode = 'multiple';
        this.entity = new Entity();
    }

    ngOnInit() {
        this.GridResult = new Array<Entity>();
        if (this.productId)
            this.fillAutoComplete();
        else
            this.showToastrMessage(UserMessages.SelectionNumberError, '', ToasterType.Info);
    }

    fillAutoComplete() {
        this.AutoService.GetListItemData({}, ApiActionName.GetLabelList).subscribe(result => {
            this.labelListData = result.json();
            this.isLoading = false;
        }, errData => { this.isLoading = false; });
    }

    onLabelListChange(value) {
        this.entity.label = "";
        for (let role of value)
            this.entity.label = this.entity.label + <string>role.itemValue + ",";
        this.entity.label = this.entity.label.replace(/,\s*$/, "");
        if (this.entity.label != "") {
            this.isLoading = true;
            this.fservice.SearchData({ productId: this.productId, label: this.entity.label, date: this.entity.date }, "SelectionNumberSearch").subscribe(result => {
                if (result.json().message.status) {
                    this.GridResult = result.json().entityList;
                    this.loadData();
                }
                else
                    this.showMessage(result.json().message.lastUserMessage);
                this.isLoading = false;
            }, errData => { this.isLoading = false; });
        }
    }

    onMultiselectRecord(e) {
        this.mySelection = e;
        this.entity.selectedRecordList = '';
        for (let i = 0; i < this.mySelection.length; i++) {
            this.entity.selectedRecordList += (this.mySelection[i] as Entity).selection + ',';
        }
        this.entity.selectedRecordList = this.entity.selectedRecordList.slice(0, this.entity.selectedRecordList.lastIndexOf(','));
        this.onMultiselectGridRecord.emit(this.entity.selectedRecordList);
    }

    SelectionNumbersSearchGridModel = [{ field: 'selection', title: 'Selection', width: 100, filterable: false },
    { field: 'label', title: 'Label', width: 100, filterable: false },
    { field: 'selectionTitle', title: 'Selection Title', width: 100, filterable: false },
    { field: 'prodLn', title: 'Prod Ln', width: 100, filterable: false },
    { field: 'package', title: 'Package', width: 300, filterable: false }];
}

export class Entity {
    date: string = null;
    selection: string;
}

