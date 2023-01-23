import { Component, NgZone, ViewContainerRef, DoCheck } from '@angular/core';
import { Router } from '@angular/router';
import { BaseComponent, ItemData } from '../../common/base.component';
import { ParisDBService, AuthenticationService, AutocompleteService } from '../../../../providers/providers.component';
import { DialogService } from '@progress/kendo-angular-dialog';
import { ToastsManager, ToastOptions } from 'ng2-toastr/ng2-toastr';
import { GlobalSettings } from '../../../config/global-settings';
import { ToasterType, ApiActionName, UserMessages, DefaultSelections } from '../../common/constants';
@Component({
    selector: 'schedulingcalcmastersource',
    templateUrl: './schedulingcalcmastersource.component.html',
    host: { '(window:resize)': 'onWindowResize($event)' }
})

export class SchedulingCalcMasterSourceComponent extends BaseComponent {
    private sourceCodeAutoDataList: ItemData[];
    private sourcePriorPeriodList: ItemData[];
    public mySelection: Object[] = [];
    private NoSource: number;

    constructor(public _router: Router, public aservice: AuthenticationService, public _message: DialogService, public toastr: ToastsManager, public vcr: ViewContainerRef, public toastrOptions: ToastOptions, private zone: NgZone, private globalSettings: GlobalSettings, public service: ParisDBService, private autoservice: AutocompleteService) {
        super(_router, aservice, _message, toastr, vcr, toastrOptions, service);
        this.isLoading = true;
        this.entity = new Entity();
        this.sourceCodeAutoDataList = new Array<ItemData>()
        this.sourcePriorPeriodList = new Array<ItemData>();
        this.config.selectable.mode = 'multiple';
        this.config.selectable.checkboxOnly = true;
        this.getCalcMasterSourceList();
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
        if (this.GridResult && this.GridResult.length > 0)
            this.NoSource = this.GridResult[0].noSource;
        else
            this.NoSource = null;
    }

    private getCalcMasterSourceList() {
        this.autoservice.GetListItemData({}, ApiActionName.GetCalcMasterR2MSourceList).subscribe(result => {
            this.sourceCodeAutoDataList = result.json();
            this.entity.source = this.getItemDataFromContainer(this.sourceCodeAutoDataList, DefaultSelections.DataStagingSelectedSource);
            if (this.globalSettings.dataStagingUserSelection.SourceCode) {
                if ((this.sourceCodeAutoDataList ? this.sourceCodeAutoDataList.findIndex(i => i.itemValue == this.globalSettings.dataStagingUserSelection.SourceCode) : -1) >= 0)
                    this.entity.source = this.globalSettings.dataStagingUserSelection.SourceCode
            }
            this.isLoading = false;
            this.getCalcMasterSourcePriorPeriod();
        }, errData => { this.isLoading = false; });
    }

    private getCalcMasterSourcePriorPeriod() {
        this.isLoading = true;
        this.autoservice.GetListItemData({ itemValue: this.entity.source }, ApiActionName.GetCalcMasterSourcePriorPeriod).subscribe(result => {
            this.sourcePriorPeriodList = result.json();
            this.entity.priorPeriod = this.sourcePriorPeriodList.length ? this.getItemDataFromContainer(this.sourcePriorPeriodList, this.sourcePriorPeriodList[0].itemData) : "";
            this.isLoading = false;
            this.gridSearch();
        }, errData => { this.isLoading = false; });
    }

    private onSourceCodeAutoDataChange(value) {
        if (value)
            this.entity.source = this.globalSettings.dataStagingUserSelection.SourceCode = value;
        else {
            this.entity.source = null;
            this.entity.priorPeriod = '';
        }
        this.getCalcMasterSourcePriorPeriod();
        this.gridSearch();
    }

    private onSourcePriorPeriodListChange(value) {
        this.entity.priorPeriod = value;
        this.gridSearch();
    }

    private onSaveClick() {
        this.isLoading = true;
        this.disableSaveButton = true;
        this.entity.group = '';
        this.entity.Flag = this.ActionFlags.Update;
        for (let i = this.mySelection[0] ? 0 : 1; i < this.mySelection.length; i++)
            this.entity.group += (this.mySelection[i] as Entity).sourceCode + this.entity.deliminator;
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
            this.disableSaveButton = false;
        },
            errData => {
                this.disableSaveButton = false; this.isLoading = false;
            });
    }

    private onMultiselectSource(SelectItems) {
        this.mySelection = SelectItems;
    }

    private onSelectAllChange(selectAllState) {
        this.entity.selall = selectAllState == 'checked' ? 1 : 0;
    }

    GridModel = [{ field: 'sourceCode', title: 'Source', width: 150, filterable: true, hidden: false }];
}

class Entity {
    source: string;
    sourceCode: string;
    windowName: string = "SOUR";
    priorPeriod: number;
    group: string;
    deliminator: string = '|';
    Flag: number;
    selall: number;
}