import { Component, Inject, ViewEncapsulation, NgZone, AfterViewInit, ViewContainerRef, DoCheck } from '@angular/core';
import { DatePipe } from '@angular/common';
import { Router, ActivatedRoute } from '@angular/router';
import { DialogService } from '@progress/kendo-angular-dialog';
import { GroupDescriptor, process, State } from '@progress/kendo-data-query';
import { GridComponent, GridDataResult, DataStateChangeEvent } from '@progress/kendo-angular-grid';
import { BaseComponent, ButtonPanelAccess, ItemData } from '../../common/base.component';
import { Formats, ToasterType, UserMessages, ApiActionName, ActionFlags, SystemCodeConstants } from '../../common/constants';
import { ParisDBService, AuthenticationService, AutocompleteService } from '../../../../providers/providers.component';
import { FormsModule, ControlValueAccessor } from '@angular/forms';
import { ToastsManager, ToastOptions } from 'ng2-toastr/ng2-toastr';
import { GlobalSettings } from '../../../config/global-settings';


@Component({
    selector: 'financialdblocation.',
    templateUrl: './financialdblocation.component.html',
    encapsulation: ViewEncapsulation.None,    
    host: {
        '(window:resize)': 'onWindowResize($event)'
    }
})

export class FinancialDBLocationComponent extends BaseComponent {
    private columns = GridModel;
    private localVariables: LocalVariables;
    private tableNameData: Array<ItemData>;
    private columnNameData: Array<ItemData>;
    private uomData: Array<ItemData>;
    public mode: string;
    public maskFormat: string = "AAAA";

    constructor(public service: ParisDBService, private autoservice: AutocompleteService, public aservice: AuthenticationService, public _router: Router, private zone: NgZone, private _message: DialogService, private route: ActivatedRoute, public toastr: ToastsManager, vcr: ViewContainerRef, public toastrOptions: ToastOptions, private globalSettings: GlobalSettings) {
        super(_router, aservice, _message, toastr, vcr, toastrOptions, service);
        this.localVariables = new LocalVariables();
        this.entity = new Entity();
        this.entity.recentIndicator = 1;
        this.fillAutoComplete();
        this.getFinancialDBLocation();
    }

    ngOnInit() {
        this.panSizeMarginForChildPage = -4;
        this.setTogglePanel(true, false, false);
        this.windowCurrentHeight = window.innerHeight;
        this.SetSpliterHeight(window.innerHeight);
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

    ngDoCheck() {
        this.config.height = this.setGridViewHeight(50);
    }


    fillAutoComplete() {
        this.getTableName();
        this.getUom();
    }

    getTableName(): void {
        this.searchModel = { itemValue: null, itemData: SystemCodeConstants.DB_LOCATION_TBLS };
        this.autoservice.GetListItemData(this.searchModel, ApiActionName.GetSystemCodesList).subscribe(result => {
            this.tableNameData = result.json();
        }, errData => { this.isLoading = false; });
    }

    getUom(): void {
        this.searchModel = { itemValue: null, itemData: SystemCodeConstants.UOM };
        this.autoservice.GetListItemData(this.searchModel, ApiActionName.GetSystemCodesList).subscribe(result => {
            this.uomData = result.json();
        }, errData => { });
    }

    getColumnName(): void {
        this.searchModel = { itemValue: null, itemData: this.entity.tableName };
        this.autoservice.GetListItemData(this.searchModel, ApiActionName.GetTableColumnNames).subscribe(result => {
            this.columnNameData = result.json();
            if (this.entity.flag == this.ActionFlags.Update && this.entity.columnName)
                this.localVariables.selectedColumnName = (this.columnNameData.length > 0) ? this.columnNameData.find(i => i.itemValue.toLowerCase() === this.entity.columnName.toLowerCase()).itemData.trim() : null;
            this.isLoading = false;
        }, errData => { this.isLoading = false; });
    }

    onTableNameChange(value) {
        this.entity.tableName = (value && this.tableNameData.length > 0) ? this.tableNameData.find(i => i.itemValue === value).itemData.trim() : '';
        this.localVariables.selectedTableName = (value !== '' && this.tableNameData.length > 0) ? this.tableNameData.find(i => i.itemValue === value).itemData : '';
        if (this.entity.tableName !== null && this.entity.tableName !== undefined && this.entity.tableName !== '') {
            this.isLoading = true;
            this.getColumnName();
        }
    }

    onColumnNameChange(value) {
        this.entity.columnName = value;
        this.localVariables.selectedColumnName = (value !== '' && this.columnNameData.length > 0) ? this.columnNameData.find(i => i.itemValue === value).itemData.trim() : null;
    }

    onUomChange(value) {
        this.entity.uomCode = value;
        this.localVariables.selectedUom = (value !== '' && this.uomData.length > 0) ? this.uomData.find(i => i.itemValue === value).itemData : '';
    }

    getFinancialDBLocation() {
        this.gridData = null;
        this.isLoading = true;
        this.service.SearchData(this.entity, this.controllerName).subscribe(result => {
            if (result.json().message.status) {
                this.GridResult = result.json().entityList;
                this.loadData();
                this.isLoading = false;
                this.entity = new Entity();
                if (this.selectedRow)
                    this.onSelectrow(this.selectedRow);
                else
                    this.onReturn();
                this.disableEditDeletewithNoResult();
            }
            else {
                this.showMessage(result.json().message.lastUserMessage);
                this.isLoading = false;
            }
        },
            errData => { this.isLoading = false; });
    }

    getFinancialDBLocationDetail(): void {
        this.service.SearchDataForDetail(this.entity, this.controllerName).subscribe(result => {
            if (result.json().message.status) {
                this.entity = result.json().entity;
                var uomCode: any = parseInt(this.entity.uomCode);
                this.localVariables.selectedUom = uomCode ? this.uomData.length > 0 ? this.uomData.find(i => i.itemValue === uomCode).itemData : '' : '';
                this.isLoading = false;
                this.setGridScrollPosition();
                this.buttonPanelAccess.AllowDelete = this.entity.valueIndex;
            }
            else {
                this.showMessage(result.json().message.lastUserMessage);
                this.isLoading = false;
            }
        },
            errData => { this.isLoading = false });
    }

    onSelectrow(e) {
        this.setEventParams(e);
        this.ChangePanSizeToHalf();
    }

    onDoubleClick(e) {
        this.setEventParams(e);
        this.ChangePanSizeToMin();
    }

    setEventParams(e) {
        this.selectedRow = e;
        this.entity = e.dataItem;
        this.isLoading = true;
        this.getFinancialDBLocationDetail();
        this.setTogglePanel(true, true, false);
    }

    onDbLocationCodeChange(value) {
        this.entity.dbLocationCode = value;
    }

    public onClickAdd() {
        this.isLoading = true;
        this.entity.tableName = SystemCodeConstants.TC_PRODUCT;
        this.mode = UserMessages.PageModeAdd;        
        this.fillAutoComplete();
        this.getColumnName();
        this.entity = new Entity();
        this.entity.flag = this.ActionFlags.Add;
        this.localVariables.selectedColumnName = null;
        this.localVariables.selectedUom = '';
        this.localVariables.selectedTableName = '';
        this.isLoading = false;
        this.setTogglePanel(false, true, true);
        this.ChangePanSizeToMin();
        this.disableAllButtons();
        this.selectedRow = null;
        this.highlightedRows = [];
    }

    public onClickUpdate() {
        if (this.selectedRow) {
            this.isLoading = true;
            this.mode = UserMessages.PageModeEdit;
            this.entity.flag = this.ActionFlags.Update;
            this.setTogglePanel(true, true, true);
            this.ChangePanSizeToMin();
            var uomCode: any = parseInt(this.entity.uomCode);
            this.fillAutoComplete();
            this.localVariables.selectedTableName = this.entity.tableName ? this.tableNameData.length > 0 ? this.tableNameData.find(i => i.itemData.trim() === this.entity.tableName).itemData : '' : '';
            this.localVariables.selectedUom = uomCode ? this.uomData.length > 0 ? this.uomData.find(i => i.itemValue === uomCode).itemData : '' : '';
            this.getColumnName();
            this.disableAllButtons();
            this.setGridScrollPosition();
        }
        else {
            this.entity = new Entity();
            this.showMessage(UserMessages.OnEditNoRecordSelectedError);
        }
    }

    public checkFormValid() {
        if (this.entity.dbLocationCode == undefined || this.entity.dbLocationCode == null || this.entity.dbLocationCode.trim() == '' || this.entity.dbLocationCode.toString().length > 4 ||
            this.entity.dbLocationDescription == undefined || this.entity.dbLocationDescription == null || this.entity.dbLocationDescription.trim() == '' ||
            this.entity.tableName == undefined || this.entity.tableName == null || this.entity.tableName.trim() == '' ||
            this.entity.columnName == undefined || this.entity.columnName == null || this.entity.columnName.trim() == '' ||
            this.entity.uomCode == undefined || this.entity.uomCode == null || this.entity.uomCode == '' ||
            this.localVariables.selectedTableName == '' || this.localVariables.selectedColumnName == null || this.localVariables.selectedUom == '')
            return true;
        else
            return false;
    }

    public onClickSave() {
        this.isLoading = true;
        this.insertUpdateFinancialDBLocation();
    }

    public onClickCancel() {
        this.entity = new Entity();
        this.close();
    }

    insertUpdateFinancialDBLocation(): void {
        this.service.InsertUpdateData(this.entity, this.controllerName).subscribe(result => {
            this.message = result.json();
            if (this.message.status) {
                this.close();
                this.getFinancialDBLocation();
                this.GetWindowAccessForUserRole();
                this.showToastrMessage(this.message.lastUserMessage, '', ToasterType.Success);
                this.setTogglePanel(true, false, false);
                this.ChangePanSizeToMax();
                this.setButtonAccessFromActualPageMatrix();
                this.isLoading = false;
            }
            else {
                this.showMessage(this.message.lastUserMessage, UserMessages.showMessageTitle, this.message.userMessages);
                this.isLoading = false;
            }
        },
            function (error) {
                this.isLoading = false;
            });
    }

    public onClickDelete() {
        if (this.selectedRow && this.entity.dbLocationCode !== null && this.entity.dbLocationCode !== undefined && this.entity.dbLocationCode !== '') {
            this.showConfirmation().subscribe(result => {
                this.confirmResult = result;
                if (this.confirmResult.value)
                    this.deleteDbLocation();
            });
        }
        else
            this.showMessage(UserMessages.OnDeleteNoRecordSelectedError);
    }

    deleteDbLocation(): void {
        this.isLoading = true;
        this.disableAllButtons();
        this.service.DeleteByEntity(this.entity, this.controllerName).subscribe(result => {
            this.message = result.json();
            if (this.message.status) {
                this.selectedRow = null;
                this.highlightedRows = [];
                this.showToastrMessage(this.message.lastUserMessage, '', ToasterType.Success);
                this.getFinancialDBLocation();
                this.GetWindowAccessForUserRole();
              
            }
            else {
                this.isLoading = false;
                this.showMessage(this.message.lastUserMessage, UserMessages.showMessageTitle, this.message.userMessages);
            }
            this.setButtonAccessFromActualPageMatrix();
        },
            errData => {
                this.setButtonAccessFromActualPageMatrix();
                this.isLoading = false
            });
    }

    closeChild() {
        this.close();
        if (this.selectedRow)
            this.onSelectrow(this.selectedRow);
    }

    public postOnReturn() {
        this.buttonPanelAccess.AllowDelete = this.entity.valueIndex;
    }
}

export class Entity {
    dbLocationCode: string;
    dbLocationDescription: string;
    tableName: string;
    columnName: string;
    uomCode: string;
    valueIndex: boolean;
    flag: number;
}

export const GridModel = [{
    field: 'dbLocationCode',
    title: 'DB Location Cd',
    width: 150,
    filterable: true,
    hidden: false
}, {
    field: 'dbLocationDescription',
    title: 'DB Location Description',
    width: 150,
    filterable: true,
    hidden: false
}, {
    field: 'valueIndex',
    title: 'Get value',
    width: 50,
    filterable: true,
    hidden: false,
    template: '<input type="checkbox"[checked] = "dataItem.valueIndex" disabled />'
}, {
    field: 'tableName',
    title: 'Table Name',
    width: 150,
    filterable: true,
    hidden: false
}, {
    field: 'columnName',
    title: 'Column Name',
    width: 150,
    filterable: true,
    hidden: false
}, {
    field: 'uomCode',
    title: 'UOM',
    width: 150,
    filterable: true,
    hidden: false
}];

export class LocalVariables {
    selectedUom: string;
    selectedColumnName: string;
    selectedTableName: string;

}