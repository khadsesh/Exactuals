import { Component, NgZone, ViewContainerRef, DoCheck, Renderer2, Output, EventEmitter } from '@angular/core';
import { Router } from '@angular/router';
import { DialogService } from "@progress/kendo-angular-dialog/dist/es/dialog/dialog.service";
import { ToastsManager, ToastOptions } from "ng2-toastr";
import { ParisDBService, AuthenticationService, AutocompleteService, FlyOffSearchService } from '../../../providers/providers.component';
import { BaseComponent, ItemData } from "../common/base.component";
import { ApiActionName, ToasterType, Formats } from "../common/constants";
import { DatePipe } from '@angular/common';

@Component({
    selector: 'revenueexpenselicensesearch',
    template: require('./revenueexpenselicensesearch.component.html'),    
    host: { '(window:resize)': 'onWindowResize($event)' }
})

export class RevenueExpenseLicenseSearchComponent extends BaseComponent {
    private localvariables: LocalVariables;
    private licenseSortTypeData: Array<ItemData>;
    private licenseSourceTypeData: Array<ItemData>;
    @Output('onselLicenseSearchRow')
    onselLicenseSearchRow = new EventEmitter<any>();
    @Output('ondblClickLicenseSearchSearch')
    ondblClickLicenseSearchSearch = new EventEmitter<any>();

    constructor(public fservice: FlyOffSearchService, public AutoService: AutocompleteService, public aservice: AuthenticationService, public _router: Router, private zone: NgZone, _message: DialogService, public toastr: ToastsManager, vcr: ViewContainerRef, public toastrOptions: ToastOptions, public service: ParisDBService, private render: Renderer2) {
        super(_router, aservice, _message, toastr, vcr, toastrOptions, service);
        this.isLoading = true;
        this.localvariables = new LocalVariables();
        this.searchModel = new RevenueExpenseLicenseSearchEntity();
        this.fillAutocomplete();
    }

    ngAfterViewInit() {
        this.resizeFlyOffSearch(20, this.render);
    }

    onWindowResize(event) {
        this.resizeFlyOffSearch(20, this.render);
    }

    private fillAutocomplete() {
        this.getLicenseSortTypeList();
        this.getLicenseSourceTypeList();
    }

    private getLicenseSourceTypeList(): void {
        this.AutoService.GetListItemData({}, ApiActionName.GetLicenseSourceList).subscribe(result => {
            this.licenseSourceTypeData = result.json();
            this.isLoading = false;
        }, errData => { this.isLoading = false; });
    }

    private getLicenseSortTypeList(): void {
        this.AutoService.GetListItemData({}, ApiActionName.GetLicenseSortTypeList).subscribe(result => {
            this.licenseSortTypeData = result.json();
            this.setLicensorSortDefaultValue();
            this.isLoading = false;
        }, errData => { this.isLoading = false; });
    }

    private gridSearch() {
        this.isLoading = true;
        this.fservice.SearchRevenueExpenseProductType({}, ApiActionName.SearchRevenueExpenseLicenseDetails).subscribe(result => {
            this.isLoading = false;
            if (result.json().message.status) {
                this.GridResult = result.json().entityList;
                var datePipe = new DatePipe('en-US');
                this.GridResult.forEach((d) => {
                    if (d.effectiveDate != null)
                        d.effectiveDate = new Date(datePipe.transform(d.effectiveDate, Formats.DateFormat));
                    if (d.expireDate != null)
                        d.expireDate = new Date(datePipe.transform(d.expireDate, Formats.DateFormat));
                });
                this.loadData();
            }
            else
                this.showToastrMessage(result.json().message.lastUserMessage, '', ToasterType.Info);
        }, errData => { this.isLoading = false });
    }

    private onLicenseSourceTypeChange(value: any) {
        this.searchModel.licenseSourceCode = value;
        this.localvariables.selectedLicenseSourceData = this.getItemDataFromContainer(this.licenseSourceTypeData, value);
    }

    private onLicenseSortType(value: any) {
        this.searchModel.sortType = value;
        this.localvariables.selectedLicenseSortData = this.getItemDataFromContainer(this.licenseSortTypeData, value);
    }

    private setLicensorSortDefaultValue() {
        if (this.licenseSortTypeData && this.licenseSortTypeData.length > 0) {
            this.localvariables.selectedLicenseSortData = this.licenseSortTypeData[0].itemData;
            this.searchModel.sortType = this.licenseSortTypeData[0].itemValue;
        }
    }

    private setDefaulValues() {
        this.searchModel = new RevenueExpenseLicenseSearchEntity();
        this.gridData = null;
        this.localvariables.selectedLicenseSourceData = "";
        this.setLicensorSortDefaultValue();

    }

    public onSelectrow(e) {
        this.isChildComponentRowSelected = true;
        this.onselLicenseSearchRow.emit(e);
    }

    public ondblClickrow(grid) {
        this.ondblClickLicenseSearchSearch.emit(grid);
    }

    private onClickSearch() {
        this.isChildComponentRowSelected = false;
        this.gridSearch();
    }

    private onClickReset() {
        this.setDefaulValues();
        this.GridResult = null;
        this.localvariables = new LocalVariables();
        this.isChildComponentRowSelected = false;
    }

    private validateSearch(): boolean {
        if (this.searchModel.sortType)
            return false;
        return true;
    }

    GridModel = [{
        field: 'myIndex',
        title: 'myIndex',
        width: 80,
        filterable: true,
        hidden: true
    },
    {
        title: 'Licensee/Licensor',
        field: 'licenseSourceCode',
        width: 120,
        filterable: true,
    },
    {
        title: 'Licensee/Licensor Description',
        field: 'licenseDescription',
        width: 120,
        filterable: true,
    },
    {
        title: 'Effective Date',
        field: 'effectiveDate',
        width: 120,
        filterable: true,
        filter: "date",
        format: "{0:d}"
    },
    {
        title: 'Expire Date',
        field: 'expireDate',
        width: 120,
        filterable: true,
        filter: "date",
        format: "{0:d}"
    }
    ];
}

class LocalVariables {
    selectedLicenseSourceData: string;
    selectedLicenseSortData: string;
}

class RevenueExpenseLicenseSearchEntity {
    licenseSourceCode: string;
    startLicenseCode: string;
    sortType: string;
    licenseDescription: string;
    effectiveDate: string;
    expireDate: string;
}