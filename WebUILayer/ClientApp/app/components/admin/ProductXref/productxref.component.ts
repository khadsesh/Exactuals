import { Component, Inject, ViewEncapsulation, NgZone, AfterViewInit, ViewContainerRef, DoCheck } from '@angular/core';
import { Router, ActivatedRoute } from '@angular/router';
import { DialogService } from '@progress/kendo-angular-dialog';
import { BaseComponent, ButtonPanelAccess } from '../../common/base.component';
import { Formats, ToasterType, UserMessages, ActionFlags } from '../../common/constants';
import { ParisDBService, AuthenticationService, AutocompleteService } from '../../../../providers/providers.component';
import { FormsModule, ControlValueAccessor } from '@angular/forms';
import { ToastsManager, ToastOptions } from 'ng2-toastr/ng2-toastr';
import { GlobalSettings } from '../../../config/global-settings';
import { GridComponent, GridDataResult, DataStateChangeEvent } from '@progress/kendo-angular-grid';
import { GroupDescriptor, process, State } from '@progress/kendo-data-query';
import { DatePipe } from '@angular/common';

@Component({
    selector: 'productxref',
    templateUrl: './productxref.component.html',
    styleUrls: ['./productxref.component.css'],
    encapsulation: ViewEncapsulation.None,
    host: {
        '(window:resize)': 'onWindowResize($event)'
    }
})

export class ProductXrefComponent extends BaseComponent {
    public columns = gridModel;
    public isFocus: boolean = false;
    public mode: string = "";
    public editXrefDetailsEntity: EditDetail = new EditDetail();
    constructor(public service: ParisDBService, public AutoService: AutocompleteService, public aservice: AuthenticationService, public _router: Router, private zone: NgZone, private _message: DialogService, private route: ActivatedRoute, public toastr: ToastsManager, vcr: ViewContainerRef, public toastrOptions: ToastOptions, private globalSettings: GlobalSettings) {
        super(_router, aservice, _message, toastr, vcr, toastrOptions, service);
        this.config.selectable.enabled = false;
    }


    ngOnInit() {
        this.panSizeMarginForChildPage = 6;
        this.SetSpliterHeight(window.innerHeight);
        this.windowCurrentHeight = window.innerHeight;
        if (this.globalSettings.mySelections.ProductId != undefined) {
            this.togglePanel.ShowPanelResult = false;
            this.entity = new Entity();
            this.GridResult = new Array<Entity>();
            this.getProductXref();
            this.setTogglePanel(true, false, false);
            this.sub = this.route.params.subscribe(params => {
                if (this.globalSettings != null && this.globalSettings.routeWinIdMapping != null) {
                    var detail = this.globalSettings.routeWinIdMapping.find(i => i.routeLink == this.currenturl);
                    if (detail != null) {
                        this.buttonPanelAccess.WindowId = detail.winid;
                        this.buttonPanelAccess.EncruptedWindowId = detail.winidencrypted;
                        this.GetWindowAccessForUserRole();
                    }
                }
            });
        }
        else {
            this.showToastrMessage(UserMessages.ProductSelectionError, '', ToasterType.Info);
        }
    }

    ngDoCheck() {
        this.config.height = this.setGridViewHeight(50);
    }

    public getProductXref(): void {
        this.service.SearchData({ productId: this.globalSettings.mySelections.ProductId }, this.controllerName).subscribe(result => {
            if (result.json().message.status) {
                this.GridResult = result.json().entityList[0].productXrefDetails;
                this.GridResult.forEach((d) => {
                    if (d.effectiveDate != null) {
                        d.effectiveDate = new Date(this.datePipe.transform(d.effectiveDate, Formats.DateFormat));
                        d.formattedEffectiveDate = this.ConvertToStringDateFormat(d.effectiveDate);
                    }
                    else
                        d.formattedEffectiveDate = null;

                    if (d.expiryDate != null) {
                        d.expiryDate = new Date(this.datePipe.transform(d.expiryDate, Formats.DateFormat));
                        d.formattedExpiryDate = this.ConvertToStringDateFormat(d.expiryDate);
                    }
                    else
                        d.formattedExpiryDate = null;
                });
                this.editXrefDetailsEntity.ProductXrefDetails = this.GridResult;
                this.editXrefDetailsEntity.ProductDetail = new Entity();
                this.editXrefDetailsEntity.ProductDetail.productId = this.globalSettings.mySelections.ProductId;
                this.editXrefDetailsEntity.ProductDetail.sGenNo = this.editXrefDetailsEntity.ProductXrefDetails[0].sGenNo;
                this.loadData();
            }
            else {
                this.showMessage(result.json().message.lastUserMessage);
                this.isLoading = false;
            }
        },
            errData => { this.isLoading = false; });
    }

    public insertUpdateXrefDetails(): void {
        this.isLoading = true;
        this.service.InsertUpdateData(this.editXrefDetailsEntity, this.controllerName).subscribe(result => {
            this.disableSaveButton = false;
            this.isLoading = false;
            this.message = result.json();
            if (this.message.status) {
                this.getProductXref();
                this.showToastrMessage(this.message.lastUserMessage, '', ToasterType.Success);
                this.setTogglePanel(true, true, false);
                this.ChangePanSizeToMax();
                this.setButtonAccessFromActualPageMatrix();
            }
            else
                this.showMessage(this.message.lastUserMessage, UserMessages.showMessageTitle, this.message.userMessages);
        },
            function (error) {
                this.isLoading = false;
                this.disableSaveButton = false;
            });
    }

    private onClickUpdate() {
        this.disableSaveButton = false;
        this.editXrefDetailsEntity.ProductDetail.productEffDate = new Date(this.datePipe.transform(this.editXrefDetailsEntity.ProductXrefDetails[0].productEffDate, Formats.DateFormat));
        this.editXrefDetailsEntity.ProductDetail.productExpDate = this.editXrefDetailsEntity.ProductXrefDetails[0].productExpDate ? new Date(this.datePipe.transform(this.editXrefDetailsEntity.ProductXrefDetails[0].productExpDate, Formats.DateFormat)) : null;
        this.editXrefDetailsEntity.ProductDetail.formattedProductEffDate = this.ConvertToStringDateFormat(this.editXrefDetailsEntity.ProductDetail.productEffDate);
        this.editXrefDetailsEntity.ProductDetail.formattedProductExpDate = this.editXrefDetailsEntity.ProductDetail.productExpDate ? this.ConvertToStringDateFormat(this.editXrefDetailsEntity.ProductDetail.productExpDate) : null;
        this.entity.Flag = this.ActionFlags.Update;
        this.setTogglePanel(true, true, true);
        this.ChangePanSizeToMin();
        this.mode = UserMessages.PageModeEdit;
        this.disableAllButtons();
        this.selectedRow = { dataItem: null };
    }

    private onClickSave() {
        var isDataValid: boolean = true;
        if (this.editXrefDetailsEntity.ProductDetail.formattedProductEffDate != null && !this.validateDate(this.editXrefDetailsEntity.ProductDetail.formattedProductEffDate)) {
            this.showMessage("Effective Date of Product is invalid");
            isDataValid = false;
        }
        else if (this.editXrefDetailsEntity.ProductDetail.productEffDate == null) {
            this.showMessage("Please enter Effective Date for each product");
            isDataValid = false;
        }
        if (!this.validateDate(this.editXrefDetailsEntity.ProductDetail.formattedProductExpDate)) {
            if (this.editXrefDetailsEntity.ProductDetail.formattedProductExpDate == Formats.DatePlaceHolder)
                this.editXrefDetailsEntity.ProductDetail.formattedProductExpDate = null;
            else {
                this.showMessage("Expiration Date of Product is invalid ");
                isDataValid = false;
            }
        }
        if (isDataValid) {
            for (var i = 0; i < this.editXrefDetailsEntity.ProductXrefDetails.length; i++) {
                let d = this.editXrefDetailsEntity.ProductXrefDetails[i];
                if (d.formattedEffectiveDate != null && !this.validateDate(d.formattedEffectiveDate)) {
                    this.showMessage("Invalid Effective Date in Product Cross Reference");
                    return;
                }
                else if (d.effectiveDate == null) {
                    this.showMessage("Please enter Effective Date for each product");
                    return;
                }
            }
            for (var i = 0; i < this.editXrefDetailsEntity.ProductXrefDetails.length; i++) {
                let d = this.editXrefDetailsEntity.ProductXrefDetails[i];
                if (!this.validateDate(d.formattedExpiryDate)) {
                    if (d.formattedExpiryDate == Formats.DatePlaceHolder)
                        d.formattedExpiryDate = null;
                    else {
                        this.showMessage("Invalid Expiration Date in Product Cross Reference");
                        return;
                    }
                }
            }
            this.editXrefDetailsEntity.Flag = this.ActionFlags.Update;
            this.disableSaveButton = true;
            this.insertUpdateXrefDetails();
        }
    }

    private onProductEffDateChange(value) {
        this.editXrefDetailsEntity.ProductDetail.productEffDate = value;
        this.editXrefDetailsEntity.ProductDetail.formattedProductEffDate = value ? this.ConvertToStringDateFormat(value) : null;
    }

    private onProductExpDateChange(value) {
        this.editXrefDetailsEntity.ProductDetail.productExpDate = value;
        this.editXrefDetailsEntity.ProductDetail.formattedProductExpDate = value ? this.ConvertToStringDateFormat(value) : null;
    }

    private onXrefEffDateChange(rowIndex, value) {
        this.editXrefDetailsEntity.ProductXrefDetails[rowIndex].effectiveDate = value;
        this.editXrefDetailsEntity.ProductXrefDetails[rowIndex].formattedEffectiveDate = value ? this.ConvertToStringDateFormat(value) : null;
    }

    private onXrefExpDateChange(rowIndex, value) {
        this.editXrefDetailsEntity.ProductXrefDetails[rowIndex].expiryDate = value;
        this.editXrefDetailsEntity.ProductXrefDetails[rowIndex].formattedExpiryDate = value ? this.ConvertToStringDateFormat(value) : null;
    }

    private onProductEffDateClear() {
        this.editXrefDetailsEntity.ProductDetail.productEffDate = this.editXrefDetailsEntity.ProductDetail.formattedProductEffDate = null;
    }

    private onProductExpDateClear() {
        this.editXrefDetailsEntity.ProductDetail.productExpDate = this.editXrefDetailsEntity.ProductDetail.formattedProductExpDate = null;
    }

    private onXrefEffDateClear(rowIndex, value) {
        this.editXrefDetailsEntity.ProductXrefDetails[rowIndex].effectiveDate = this.editXrefDetailsEntity.ProductXrefDetails[rowIndex].formattedEffectiveDate = null;
    }

    private onXrefExpDateClear(rowIndex, value) {
        this.editXrefDetailsEntity.ProductXrefDetails[rowIndex].expiryDate = this.editXrefDetailsEntity.ProductXrefDetails[rowIndex].formattedExpiryDate = null;
    }

    public postOnReturn() {
        this.ChangePanSizeToMax();
    }

    private closeChild() {
        this.close();
        this.ChangePanSizeToMax();
    }
}

export class Entity {
    sGenNo: number;
    systemNumberId: string;
    systemProduct: string;
    updNumber: string;
    picNumber: string;
    productId: number;
    versionId: number;
    productEffDate: Date;
    productExpDate: Date;
    column1: number;
    effectiveDate: Date;
    expiryDate: Date;
    selectionFormatCode: string;
    selectionLabelCode: string;
    crossRefrenceNumber: string;
    pit1800Id: number;
    applyXrefIndicator: boolean = false;
    formattedProductEffDate: string;
    formattedProductExpDate: string;
    formattedEffectiveDate: string;
    formattedExpiryDate: string;
}

export class EditDetail {
    Flag: ActionFlags;
    productId: number;
    ProductDetail: Entity;
    ProductXrefDetails: Entity[] = new Array<Entity>();
}

export const gridModel = [
    {
        field: 'productId',
        title: 'productId',
        width: 0,
        filterable: true,
        hidden: true
    },
    {
        field: 'systemNumberId',
        title: 'SysNum',
        width: 120,
        filterable: true,
    },
    {
        field: 'systemProduct',
        title: 'SysProd',
        width: 150,
        filterable: true
    }

    , {
        field: 'updNumber',
        title: 'UpdNum',
        width: 200,
        filterable: true
    }, {
        field: 'versionId',
        title: 'Version',
        width: 70,
        filterable: true,
        filter: "numeric"
    }, {
        field: 'picNumber',
        title: 'MPM Number',
        width: 200,
        filterable: true
    }, {
        field: 'effectiveDate',
        title: 'EffDate',
        width: 100,
        filterable: true,
        filter: "date",
        format: "{0:d}"
    }, {
        field: 'expiryDate',
        title: 'ExpDate',
        width: 100,
        filterable: true,
        filter: "date",
        format: "{0:d}"
    }, {
        field: 'selectionFormatCode',
        title: 'Format',
        width: 200,
        filterable: true
    }, {
        field: 'selectionLabelCode',
        title: 'Label',
        width: 200,
        filterable: true
    }, {
        field: 'crossRefrenceNumber',
        title: 'Xref Number',
        width: 200,
        filterable: true
    }

];