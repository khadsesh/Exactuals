import { Component, ViewContainerRef, DoCheck } from '@angular/core';
import { Router } from '@angular/router';
import { BaseComponent, ItemData } from '../../common/base.component';
import { ParisDBService, AuthenticationService, AutocompleteService } from '../../../../providers/providers.component';
import { DialogService } from '@progress/kendo-angular-dialog';
import { ToastsManager, ToastOptions } from 'ng2-toastr/ng2-toastr';
import { GlobalSettings } from '../../../config/global-settings';
import { ApiActionName, UserMessages, SystemCodeConstants } from '../../common/constants';

@Component({
    selector: 'sourcetablesdataorigin',
    templateUrl: './sourcetablesdataorigin.component.html',    
    host: { '(window:resize)': 'onWindowResize($event)' }
})

export class SourceTablesDataOriginComponent extends BaseComponent {
    private dataOriginSourceCodeData: Array<ItemData>;
    private dataOriginTypeData: Array<ItemData>;

    constructor(public _router: Router, public aservice: AuthenticationService, public _message: DialogService, public toastr: ToastsManager, public vcr: ViewContainerRef, public toastrOptions: ToastOptions, private globalSettings: GlobalSettings, public service: ParisDBService, private autoservice: AutocompleteService) {
        super(_router, aservice, _message, toastr, vcr, toastrOptions, service);
        this.isLoading = true;
        this.entity = new Entity();
        this.fillAutoComplete();
    }

    ngOnInit() {
        this.setWindowAccessId(this.globalSettings);
        this.SetSpliterHeight(window.innerHeight);
        this.setButtonPanelAccess(true, true, true);
    }

    ngDoCheck() {
        this.config.height = this.setGridViewHeight(50);
    }

    private fillAutoComplete() {
        this.getDataOriginSourceCodeList();
        this.getDataOriginTypeList();
    }

    private gridSearch() {
        this.getGridData({ dataOriginSourceCode: this.entity.dataOriginSourceCode });
    }

    private onDataOriginSourceCodeChange(value) {
        value ? this.setButtonPanelAccess(false, false, false) : this.setButtonPanelAccess(true, true, true);
        this.mode = null;        
        this.entity.dataOriginSourceCode = value;
        this.gridSearch();
    }

    public postonSelectGridRow(e) {
        this.getDetail();
    }

    public postonDoubleClickGridRow(e) {
        this.getDetail();
    }

    private getDetail() {
        this.getGridSelectedRecord({
            dataOriginSourceCode: this.entity.dataOriginSourceCode,
            dataOriginCode: this.entity.dataOriginCode
        });
    }

    public postSelectedRecord() {
        this.entity.selectedDataOriginTypeCodeData = this.getItemDataFromContainer(this.dataOriginTypeData, this.entity.dataOriginTypeCode);
    }

    private onDataOriginTypeChange(value) {
        this.entity.dataOriginTypeCode = value;
        this.entity.selectedDataOriginTypeCodeData = this.getItemDataFromContainer(this.dataOriginTypeData, value);
    }

    private onClickAdd() {
        this.entity.dataOriginCode = this.entity.dataOriginTypeCode = this.entity.selectedDataOriginTypeCodeData = this.entity.description = null;
        this.onClickAddRecord();
    }

    private checkFormValid() {
        return (!this.entity.dataOriginSourceCode || !this.entity.dataOriginCode || !this.entity.description || this.disableSaveButton || (this.entity.dataOriginSourceCode == "VP-SRCE" ? !this.entity.dataOriginTypeCode : false));
    }

    private closeChild() {
        this.close();
        if (this.selectedRow)
            this.onSelectGridRow(this.selectedRow);
    }

    private onClickSave() {
        this.onClickSaveRecord(this.entity);
    }

    public postInsertUpdateGrid() {
        this.gridSearch();
    }

    public postonDeleteGridRow() {
        this.gridSearch();
    }

    private getDataOriginSourceCodeList() {
        this.autoservice.GetListItemData({ itemValue: "1" }, ApiActionName.GetDataOriginSourceTypeList).subscribe(result => {
            this.dataOriginSourceCodeData = result.json();
            this.isLoading = false;
        }, errData => { this.isLoading = false; });
    }

    private getDataOriginTypeList() {
        this.isLoading = true;
        this.autoservice.GetListItemData({ itemData: SystemCodeConstants.DATA_ORIGIN_TYPE }, ApiActionName.GetSystemCodesList).subscribe(result => {
            this.dataOriginTypeData = result.json();
            this.isLoading = false;
        }, errData => { this.isLoading = false; });
    }

    GridModel = [{ field: 'dataOriginCode', title: 'Data Origin Code', width: 100, filterable: true, },
    { field: 'commonCode', title: 'Data Origin Type', width: 100, filterable: true, },
    { field: 'description', title: 'Data Origin Description', width: 100, filterable: true }];
}

class Entity {
    dataOriginSourceCode: string;
    dataOriginTypeCode: string;
    dataOriginCode: string;
    description: string;
    selectedDataOriginTypeCodeData: string;
}