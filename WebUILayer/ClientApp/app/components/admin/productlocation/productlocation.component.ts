import { Component, Inject, ViewEncapsulation, NgZone, AfterViewInit, ViewContainerRef, DoCheck } from '@angular/core';
import { Router, ActivatedRoute } from '@angular/router';
import { DialogService } from '@progress/kendo-angular-dialog';
import { GroupDescriptor, process, State } from '@progress/kendo-data-query';
import { GridComponent, GridDataResult, DataStateChangeEvent } from '@progress/kendo-angular-grid';
import { BaseComponent, ButtonPanelAccess, ItemDataComplex } from '../../common/base.component';
import { Formats, ToasterType, UserMessages, ApiActionName } from '../../common/constants';
import { ParisDBService, AuthenticationService, AutocompleteService } from '../../../../providers/providers.component';
import { FormsModule, ControlValueAccessor } from '@angular/forms';
import { ToastsManager, ToastOptions } from 'ng2-toastr/ng2-toastr';
import { GlobalSettings } from '../../../config/global-settings';
import { DecimalPipe } from '@angular/common';

@Component({
    selector: 'productlocation',
    templateUrl: './productlocation.component.html',
    encapsulation: ViewEncapsulation.None,    
    host: {
        '(window:resize)': 'onWindowResize($event)'
    }
})

export class ProductLocationComponent extends BaseComponent {
    private columns = GridModel;
    private locationTypeData: ItemDataComplex[];
    private localVariables: LocalVariables;

    constructor(public service: ParisDBService, private AutoService: AutocompleteService, public aservice: AuthenticationService, public _router: Router, private zone: NgZone, private _message: DialogService, private route: ActivatedRoute, public toastr: ToastsManager, vcr: ViewContainerRef, public toastrOptions: ToastOptions, private globalSettings: GlobalSettings) {
        super(_router, aservice, _message, toastr, vcr, toastrOptions, service);
        this.entity = new Entity();
        this.localVariables = new LocalVariables();
        this.locationTypeData = new Array<ItemDataComplex>();
    }

    ngOnInit() {
        this.panSizeMarginForChildPage = 4;
        this.setTogglePanel(true, false, false);
        this.windowCurrentHeight = window.innerHeight;
        this.SetSpliterHeight(window.innerHeight);
        if (this.globalSettings.mySelections.ProductId != undefined) {
            this.sub = this.route.params.subscribe(params => {
                if (this.globalSettings != null && this.globalSettings.routeWinIdMapping != null) {
                    var detail = this.globalSettings.routeWinIdMapping.find(i => i.routeLink == this.currenturl);
                    if (detail != null) {
                        this.buttonPanelAccess.WindowId = detail.winid;
                        this.buttonPanelAccess.EncruptedWindowId = detail.winidencrypted;
                        this.setButtonPanelAccess(false, true, true);
                    }
                }
            });
            this.getProductLocation();
            this.getLocationTypeList();
        }
        else {
            this.showToastrMessage(UserMessages.ProductLocSelectionError, '', ToasterType.Info);
        }
    }

    ngDoCheck() {
        this.config.height = this.setGridViewHeight(50);
    }

    private getProductLocation() {
        this.isLoading = true;
        this.service.SearchData({ productId: this.globalSettings.mySelections.ProductId }, this.controllerName).subscribe(result => {
            if (result.json().message.status) {
                this.GridResult = result.json().entityList;
                var format = new DecimalPipe('en-US');
                this.GridResult.forEach((d) => {
                    if (d.daysAtLocation != null)
                        d.daysAtLocation = format.transform(d.daysAtLocation, "1.0-0");
                });
                this.loadData();
                if (this.selectedRow)
                    this.onSelectrow(this.selectedRow);
                else
                    this.onReturn();
                this.disableEditDeletewithNoResult();
                this.isLoading = false;
            }
            else {
                this.isLoading = false;
                this.showToastrMessage(result.json().message.lastUserMessage, '', ToasterType.Info);
            }
        }, errData => { this.isLoading = false; });
    }

    private getLocationTypeList() {
        this.AutoService.GetListItemData({ itemValue: 1, itemData: "" }, ApiActionName.GetProductLocationTaxList).subscribe(result => {
            this.locationTypeData = result.json();
        }, errData => { this.isLoading = false; });
    }

    private getProductLocationDetail() {
        this.isLoading = true;
        this.service.SearchDataForDetail({ productId: this.globalSettings.mySelections.ProductId, PayTaxCode: this.entity.payTaxCode }, this.controllerName).subscribe(result => {
            if (result.json().message.status) {
                this.entity = result.json().entity;
                this.localVariables.selectedlocationTypeData = this.entity.payTaxCode ? this.locationTypeData.length > 0 ? this.locationTypeData.find(i => i.itemValue == this.entity.payTaxCode).itemData : '' : '';
                this.setGridScrollPosition();
             }
            else
                this.showMessage(result.json().message.lastUserMessage);
            this.isLoading = false;
        }, errData => { this.isLoading = false; });
    }

    private onSelectrow(e) {
        this.setEventParams(e);
        this.ChangePanSizeToHalf();
    }

    private onDoubleClick(e) {
        this.setEventParams(e);
        this.ChangePanSizeToMin();
    }

    private setEventParams(e) {
        this.selectedRow = e;
        this.entity = e.dataItem;
        this.getProductLocationDetail();
        this.setTogglePanel(true, true, false);
    }

    private onClickAdd() {
        this.entity = new Entity();
        this.entity.productId = this.globalSettings.mySelections.ProductId;
        this.localVariables.selectedlocationTypeData = "";
        this.mode = UserMessages.PageModeAdd;
        this.entity.flag = this.ActionFlags.Add;
        this.setTogglePanel(true, false, true);
        this.ChangePanSizeToMin();
        this.disableAllButtons();
        this.selectedRow = null;
        this.highlightedRows = [];
    }

    private onClickUpdate() {
        if (this.selectedRow) {
            this.mode = UserMessages.PageModeEdit
            this.entity.flag = this.ActionFlags.Update;
            this.setTogglePanel(true, true, true);
            this.ChangePanSizeToMin();
            this.disableAllButtons();
            this.setGridScrollPosition();
        }
        else
            this.showMessage(UserMessages.OnEditNoRecordSelectedError);
    }

    private onClickDelete() {
        if (this.selectedRow && this.entity.productId != null && this.entity.productId != 0) {
            this.showConfirmation().subscribe(result => {
                this.confirmResult = result;
                if (this.confirmResult.value) {
                    this.entity.flag = this.ActionFlags.Delete;
                    this.deleteProductLocation();
                }
            });
        }
        else
            this.showMessage(UserMessages.OnDeleteNoRecordSelectedError);
    }

    private onlocationTypeChange(value) {
        if (value) {
            this.entity.payTaxCode = value;
            this.entity.payTaxAbbreviation = this.locationTypeData.length > 0 ? this.locationTypeData.find(i => i.itemValue == value).itemAbbreviation : '';
        }
        else {
            this.entity.payTaxCode = '';
            this.entity.payTaxAbbreviation = '';
        }
        this.getInputfocusElem();
        this.localVariables.selectedlocationTypeData = this.getItemDataFromContainer(this.locationTypeData, value);
    }

    private insertUpdateProductLocation() {
        this.service.InsertUpdateData(this.entity, this.controllerName).subscribe(result => {
            this.isLoading = false;
            this.disableSaveButton = false;
            this.message = result.json();
            if (this.message.status) {
                this.getProductLocation();
                if (this.entity.flag == this.ActionFlags.Update) {
                    this.getProductLocationDetail();
                    this.setTogglePanel(true, true, false);
                    this.ChangePanSizeToHalf();
                }
                else
                    this.onReturn();
                this.showToastrMessage(this.message.lastUserMessage, '', ToasterType.Success);
                this.setButtonAccessFromActualPageMatrix();
            }
            else
                this.showMessage(this.message.lastUserMessage, UserMessages.showMessageTitle, this.message.userMessages);

        }, errData => {
            this.isLoading = false;
        });
    }

    private deleteProductLocation() {
        this.isLoading = true;
        this.disableAllButtons();
        this.service.DeleteByEntity(this.entity, this.controllerName).subscribe(result => {
            this.message = result.json();
            if (this.message.status) {
                this.selectedRow = null;
                this.highlightedRows = [];
                this.getProductLocation();
                this.showToastrMessage(this.message.lastUserMessage, '', ToasterType.Success);
            }
            else {
                this.showMessage(this.message.lastUserMessage, UserMessages.showMessageTitle, this.message.userMessages);
                this.setButtonAccessFromActualPageMatrix();
                this.isLoading = false;
            }
        }, errData => {
            this.setButtonAccessFromActualPageMatrix();
            this.isLoading = false;
        });
    }

    private onClickSave() {
        if (this.entity.daysAtLocation <= 0) {
            this.showMessage(UserMessages.ProductLocSaveDaysWorkError);
            return;
        }
        this.disableSaveButton = true;
        this.isLoading = true;
        this.insertUpdateProductLocation();
    }

    closeChild() {
        this.close();
        if (this.selectedRow)
            this.onSelectrow(this.selectedRow);
    }
}

export const GridModel = [{
    field: 'payTaxDescription',
    title: 'Location',
    width: 150,
    filterable: true,
    hidden: false
}, {
    field: 'daysAtLocation',
    title: 'Days',
    width: 150,
    filterable: true,
    hidden: false
}, {
    field: 'payTaxAbbreviation',
    title: 'Tax Area',
    width: 150,
    filterable: true,
    hidden: false
}, {
    field: 'defaultStIndex',
    title: 'Default St.',
    width: 150,
    filterable: true,
    hidden: false,
    template: '<input type="checkbox" [checked]="dataItem.defaultStIndex" disabled />'
}];

class Entity {
    payTaxDescription: string;
    daysAtLocation: number;
    payTaxAbbreviation: string;
    payTaxCode: string;
    defaultStIndex: boolean;
    productId: number;
    flag: number;
}

class LocalVariables {
    selectedlocationTypeData: string = "";
}