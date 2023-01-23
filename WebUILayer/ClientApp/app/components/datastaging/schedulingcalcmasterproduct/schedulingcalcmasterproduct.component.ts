import { Component, NgZone, ViewContainerRef, DoCheck } from '@angular/core';
import { Router } from '@angular/router';
import { BaseComponent, ItemData } from '../../common/base.component';
import { ParisDBService, AuthenticationService, AutocompleteService } from '../../../../providers/providers.component';
import { DialogService } from '@progress/kendo-angular-dialog';
import { ToastsManager, ToastOptions } from 'ng2-toastr/ng2-toastr';
import { GlobalSettings } from '../../../config/global-settings';
import { ToasterType, ApiActionName, UserMessages, DefaultSelections } from '../../common/constants';
@Component({
    selector: 'schedulingcalcmasterproduct',
    templateUrl: './schedulingcalcmasterproduct.component.html',
    host: { '(window:resize)': 'onWindowResize($event)' }
})

export class SchedulingCalcMasterProductComponent extends BaseComponent {
    private sourceCodeAutoDataList: ItemData[];
    public mySelection: Object[] = [];

    constructor(public _router: Router, public aservice: AuthenticationService, public _message: DialogService, public toastr: ToastsManager, public vcr: ViewContainerRef, public toastrOptions: ToastOptions, private zone: NgZone, private globalSettings: GlobalSettings, public service: ParisDBService, private autoservice: AutocompleteService) {
        super(_router, aservice, _message, toastr, vcr, toastrOptions, service);
        this.isLoading = true;
        this.entity = new Entity();
        this.sourceCodeAutoDataList = new Array<ItemData>();
        this.getCalcMasterProductSourceList();
        this.config.selectable.mode = 'multiple';
        this.config.selectable.checkboxOnly = true;
    }

    ngOnInit() {
        this.overrideActualAccessControl(true, true, true);
        this.setWindowAccessId(this.globalSettings);
        this.SetSpliterHeight(window.innerHeight);
    }

    ngDoCheck() {
        this.config.height = this.setGridViewHeight(75);
    }

    private gridSearch() {
        this.getGridData({ source: this.entity.source, windowName: this.entity.windowName });
    }

    public postLoadGridData() {
        this.mySelection = [];
        let j: number = 0;
        for (let i = 0; i < this.GridResult.length; i++) {
            if (this.GridResult[i].source) {
                j++;
                this.mySelection[j] = this.GridResult[i];
            }
        }
    }

    private getCalcMasterProductSourceList() {
        this.autoservice.GetListItemData({}, ApiActionName.GetCalcMasterR2MSourceList).subscribe(result => {
            this.sourceCodeAutoDataList = result.json();
            if (this.globalSettings.dataStagingUserSelection.SourceCode) {
                if ((this.sourceCodeAutoDataList ? this.sourceCodeAutoDataList.findIndex(i => i.itemValue == this.globalSettings.dataStagingUserSelection.SourceCode) : -1) >= 0)
                    this.entity.source = this.globalSettings.dataStagingUserSelection.SourceCode;
            }
            else
                this.entity.source = this.getItemDataFromContainer(this.sourceCodeAutoDataList, DefaultSelections.DataStagingSelectedSource);
            this.isLoading = false;
            this.gridSearch();
        }, errData => { this.isLoading = false; });
    }

    private onSourceCodeAutoDataChange(value) {
        this.entity = new Entity();
        if (value)
            this.entity.source = this.globalSettings.dataStagingUserSelection.SourceCode = value;
        else
            this.entity.source = null;
        this.gridSearch();
    }

    private onSaveClick() {
        this.isLoading = true;
        this.disableSaveButton = true;
        this.entity.group = '';
        this.entity.Flag = this.ActionFlags.Update;
        for (let i = this.mySelection[0] ? 0 : 1; i < this.mySelection.length; i++)
            this.entity.group += (this.mySelection[i] as Entity).groupId + this.entity.deliminator;
        this.insertUpdateData();
    }

    private insertUpdateData() {
        this.service.InsertUpdateData(this.entity, this.controllerName).subscribe(result => {
            this.isLoading = false;
            this.message = result.json();
            if (this.message.status) {
                this.showToastrMessage(this.message.lastUserMessage, '', ToasterType.Success);
                this.gridSearch();
            }
            else
                this.showMessage(this.message.lastUserMessage, UserMessages.showMessageTitle, this.message.userMessages);
            this.disableSaveButton = false
        },
            errData => { this.disableSaveButton = false; this.isLoading = false; });
    }

    private onMultiselectProduct(SelectItems) {
        this.mySelection = SelectItems;
    }

    private onSelectAllChange(selectAllState) {
        this.entity.selall = selectAllState == 'checked' ? 1 : 0;
        if (selectAllState == 'checked')
            this.showMessage('Checking this box will cause data to be calculated for all products, whether or not they are associated to a Contract Group');
    }

    private onClickPdf() {        
        var pdfData = JSON.parse(JSON.stringify(this.GridResult));
        pdfData.forEach((d) => {
            if (d.source == null)
                d.source = "0";
        });
        this.isDownloading = false;
        this.onClickPDF(this.GridModel, pdfData, "source");
    }

    GridModel = [{ field: 'contractGroupDesc', title: 'Contract Group', width: 150, filterable: true, }];
}

class Entity {
    source: string;
    windowName: string = "PROD";
    groupId: string;
    group: string;
    deliminator: string = '|';
    Flag: number;
    selall: number;
}