import { Component, NgZone, Renderer, ViewContainerRef, ViewChild } from '@angular/core';
import { Router } from '@angular/router';
import { BaseComponent, ItemData, ItemDataInteger } from '../../common/base.component';
import { ParisDBService, AuthenticationService, AutocompleteService } from '../../../../providers/providers.component';
import { DialogService } from '@progress/kendo-angular-dialog';
import { ToastsManager, ToastOptions } from 'ng2-toastr/ng2-toastr';
import { GlobalSettings } from '../../../config/global-settings';
import { ApiActionName, UserMessages, RevenueExpenseTableIndicator, SearchSetting, ToasterType, Formats } from '../../common/constants';
import { RevenueExpenseTitleSearchComponent } from "../../flyoffsearch/revenueexpensetitlesearch.component";

@Component({
    selector: 'reportspicturerecon',
    templateUrl: './reportspicturerecon.component.html',
    host: { '(window:resize)': 'onWindowResize($event)' }
})

export class ReportsPictureReconComponent extends BaseComponent {
    private localVariables: LocalVariables;
    private today: any;
    private titleSeriesSelectionTypeData: Array<ItemData>;
    private isOpenedSearch: boolean;
    private isOpenedSearchAdd: boolean;
    private reportData: any;
    @ViewChild(RevenueExpenseTitleSearchComponent) revenueExpenseTitleSearchComponent;

    constructor(public _router: Router, public aservice: AuthenticationService, public _message: DialogService, private zone: NgZone, public toastr: ToastsManager, public vcr: ViewContainerRef, public toastrOptions: ToastOptions, private globalSettings: GlobalSettings, public service: ParisDBService, private renderer: Renderer, private autoservice: AutocompleteService) {
        super(_router, aservice, _message, toastr, vcr, toastrOptions, service);
        this.localVariables = new LocalVariables();
        this.entity = new Entity();
    }

    ngOnInit() {
        this.overrideActualAccessControl(false, true, true);
        this.setWindowAccessId(this.globalSettings, true);
        this.SetSpliterHeight(window.innerHeight);
    }

    private onRdClickRevExp() {
        this.localVariables.selectedTableIndicatorData = RevenueExpenseTableIndicator.Revenue;
    }

    private onRdClickProdCost() {
        this.localVariables.selectedTableIndicatorData = RevenueExpenseTableIndicator.ProdCast;
    }

    private onRdClickHomeVideo() {
        this.localVariables.selectedTableIndicatorData = RevenueExpenseTableIndicator.HomeVideo;
    }

    private onPeriodEndDateChange(value) {
        this.localVariables.periodEndDate = value;
        this.localVariables.formattedPeriodEndDate = this.ConvertToStringDateFormat(value);
    }

    private onClearPeriodEndDate() {
        this.localVariables.periodEndDate = this.localVariables.formattedPeriodEndDate = undefined;
    }

    private onClickAdd() {
        this.localVariables.periodEndDateAdd = this.localVariables.periodEndDate;
        this.localVariables.formattedPeriodEndDateAdd = this.localVariables.formattedPeriodEndDate;
        this.localVariables.selectedTitleAdd = this.localVariables.selectedTitle;
        this.localVariables.selectedTitleIdAdd = this.localVariables.selectedTitleId;
        this.onClickAddRecord();
    }

    private onPeriodEndDateChangeAdd(value) {
        this.localVariables.periodEndDateAdd = value;
        this.localVariables.formattedPeriodEndDateAdd = this.ConvertToStringDateFormat(value);
    }

    private onClearPeriodEndDateAdd() {
        this.localVariables.periodEndDateAdd = this.localVariables.formattedPeriodEndDateAdd = undefined;
    }

    private openTitleFlyoffSearch() {
        if (this.localVariables.periodEndDate)
            this.isOpenedSearch = true;
        else
            this.showMessage('Please select Period End Date first');
    }

    private clearTitleFlyOffSearch() {
        this.localVariables.selectedTitle = null;
        this.localVariables.selectedTitleId = null;
    }

    private flyoffOk() {
        if (!this.localVariables.selectedTitleTemp || !this.revenueExpenseTitleSearchComponent.isChildComponentRowSelected) {
            this.showMessage(UserMessages.okselectRecord);
            return;
        }
        else {
            this.localVariables.selectedTitle = this.localVariables.selectedTitleTemp;
            this.localVariables.selectedTitleId = this.localVariables.selectedTitleIdTemp;
            this.getInputfocusElem();
        }
        this.localVariables.selectedTitleTemp = null;
        this.localVariables.selectedTitleIdTemp = null;
        this.isOpenedSearch = false;
    }

    private closeSearch() {
        this.isOpenedSearch = false;
    }

    private openTitleFlyoffSearchAdd() {
        this.isOpenedSearchAdd = true;
    }

    private clearTitleFlyOffSearchAdd() {
        this.localVariables.selectedTitleAdd = null;
        this.localVariables.selectedTitleIdAdd = null;
    }

    private flyoffOkAdd() {
        if (!this.localVariables.selectedTitleTempAdd || !this.revenueExpenseTitleSearchComponent.isChildComponentRowSelected) {
            this.showMessage(UserMessages.okselectRecord);
            return;
        }
        else {
            this.localVariables.selectedTitleAdd = this.localVariables.selectedTitleTempAdd;
            this.localVariables.selectedTitleIdAdd = this.localVariables.selectedTitleIdTempAdd;
            this.getInputfocusElem();
        }
        this.localVariables.selectedTitleTempAdd = null;
        this.localVariables.selectedTitleIdTempAdd = null;
        this.isOpenedSearchAdd = false;
    }

    private closeSearchAdd() {
        this.isOpenedSearchAdd = false;
    }

    private onselTitleSearchRowAdd(e) {
        this.localVariables.selectedTitleTempAdd = e.dataItem.productTitle;
        this.localVariables.selectedTitleIdTempAdd = e.dataItem.productId;
    }

    private ondblClickTitleSearchAdd(e) {
        this.localVariables.selectedTitleAdd = e.dataItem.productTitle;
        this.localVariables.selectedTitleIdAdd = e.dataItem.productId;
        this.localVariables.selectedTitleTempAdd = null;
        this.localVariables.selectedTitleIdTempAdd = null;
        this.getInputfocusElem();
        this.isOpenedSearchAdd = false;
    }

    private onselTitleSearchRow(e) {
        this.localVariables.selectedTitleTemp = e.dataItem.productTitle;
        this.localVariables.selectedTitleIdTemp = e.dataItem.productId;
    }

    private ondblClickTitleSearch(e) {
        this.localVariables.selectedTitle = e.dataItem.productTitle;
        this.localVariables.selectedTitleId = e.dataItem.productId;
        this.localVariables.selectedTitleTemp = null;
        this.localVariables.selectedTitleIdTemp = null;
        this.getInputfocusElem();
        this.isOpenedSearch = false;
    }

    private onClickProduceReport() {
        if (!this.validateDate(this.localVariables.formattedPeriodEndDate)) {
            if (this.localVariables.formattedPeriodEndDate == Formats.DatePlaceHolder)
                this.localVariables.formattedPeriodEndDate = null;
            else {
                this.showMessage("Invalid Period End Date");
                return;
            }
        }
        this.isLoading = true;
        this.service.SearchDataForDetail({
            Mode: this.localVariables.selectedTableIndicatorData,
            ProductId: this.localVariables.selectedTitleId,
            MPMNumber: this.localVariables.mPMNumber,
            DayId: this.convertDateToYYYYMMDDFormat(this.localVariables.periodEndDate)
        }, this.controllerName).subscribe(result => {
            if (result.json().message.status)
            {
                this.today = Date.now();
                this.reportData = result.json().entity.reportsPictureReconRetrieveEntity;
            }
            else
                this.showMessage(result.json().message.lastUserMessage);
            this.setButtonPanelAccess(false, true, true);
            this.isLoading = false;
        },
            errData => { this.isLoading = false; });
    }

    private onClickSave() {
        if (!this.validateDate(this.localVariables.formattedPeriodEndDateAdd)) {
            if (this.localVariables.formattedPeriodEndDateAdd == Formats.DatePlaceHolder)
                this.localVariables.formattedPeriodEndDateAdd = null;
            else {
                this.showMessage("Invalid Period End Date");
                return;
            }
        }
        this.entity.ProductId = this.localVariables.selectedTitleId;
        this.entity.DayId = this.convertDateToYYYYMMDDFormat(this.localVariables.periodEndDateAdd);
        this.onClickSaveRecord(this.entity);
    }

    private onClickReset() {
        this.localVariables = new LocalVariables();
        this.reportData = null;
    }

    private onClickResetAdd() {
        this.localVariables.selectedTitleAdd = this.localVariables.selectedTitleTempAdd = this.localVariables.selectedTitleIdAdd = this.localVariables.selectedTitleIdTempAdd = this.localVariables.formattedPeriodEndDateAdd = null;
        this.localVariables.periodEndDateAdd = null;
    }

    private validateSearch() {
        return !(this.localVariables.periodEndDate);
    }

    GridModel = [{
        field: "periodEnd",
        title: "Period Ending",
        width: "100",
    }, {
        field: "productTitle",
        title: "Product",
        width: "70"
    }, {
        field: "createdby",
        title: "Created By",
        width: "30",
    }, {
        field: "createdDate",
        title: "Date Created",
        width: "75",
    }]
}

class LocalVariables {
    selectedTableIndicatorData: string = RevenueExpenseTableIndicator.Revenue;
    selectedTableIndicatorValue: string;
    selectedTitleSeriesSelectionData: string;
    selectedTitleSeriesSelectionValue: string;
    formattedPeriodEndDate: string;
    formattedPeriodEndDateAdd: string;
    periodEndDate: Date;
    periodEndDateAdd: Date;
    selectedTitle: string;
    selectedTitleTemp: string;
    selectedTitleId: string;
    selectedTitleIdTemp: string;
    selectedTitleAdd: string;
    selectedTitleTempAdd: string;
    selectedTitleIdAdd: string;
    selectedTitleIdTempAdd: string;
    productTitle: string = '';
    mPMNumber: string;
}

const ReportsPictureReconMode = {
    RetrieveMode: "R",
    SaveMode: "S",
}

class Entity { }