import { Component, ViewContainerRef, DoCheck } from '@angular/core';
import { Router } from '@angular/router';
import { BaseComponent, ItemData } from '../../common/base.component';
import { ParisDBService, AuthenticationService, AutocompleteService } from '../../../../providers/providers.component';
import { DialogService } from '@progress/kendo-angular-dialog';
import { ToastsManager, ToastOptions } from 'ng2-toastr/ng2-toastr';
import { GlobalSettings } from '../../../config/global-settings';
import { ToasterType, ApiActionName, DefaultSelections } from '../../common/constants';

@Component({
    selector: 'schedulingcalcmasterr2m',
    templateUrl: './schedulingcalcmasterr2m.component.html',
    host: { '(window:resize)': 'onWindowResize($event)' }
})

export class SchedulingCalcMasterR2MComponent extends BaseComponent {
    private sourceCodeAutoDataList: ItemData[];
    public mySelection: Object[] = [];

    constructor(public _router: Router, public aservice: AuthenticationService, public _message: DialogService, public toastr: ToastsManager, public vcr: ViewContainerRef, public toastrOptions: ToastOptions, private globalSettings: GlobalSettings, public service: ParisDBService, private autoservice: AutocompleteService) {
        super(_router, aservice, _message, toastr, vcr, toastrOptions, service);
        this.isLoading = true;
        this.entity = new Entity();
        this.sourceCodeAutoDataList = new Array<ItemData>();
        this.config.selectable.mode = 'multiple';
        this.config.selectable.checkboxOnly = true;
        this.getCalcMasterR2MSourceList();
    }

    ngOnInit() {
        this.overrideActualAccessControl(true, true, true);
        this.setWindowAccessId(this.globalSettings, true);
        this.SetSpliterHeight(window.innerHeight);
    }

    ngDoCheck() {
        this.config.height = this.setGridViewHeight(70);
    }

    public postLoadGridData() {
        this.mySelection = [];
        let j: number = 0;
        for (var i = 1; i <= this.GridResult.length; i++) {
            if (this.GridResult[i - 1].checked == true) {
                j++;
                this.mySelection[j] = this.GridResult[i - 1];
            }
        }
    }

    private getCalcMasterR2MSourceList() {
        this.isLoading = true;
        this.autoservice.GetListItemData({}, ApiActionName.GetCalcMasterR2MSourceList).subscribe(result => {
            this.sourceCodeAutoDataList = result.json();
            if (this.globalSettings.dataStagingUserSelection.SourceCode) {
                if ((this.sourceCodeAutoDataList ? this.sourceCodeAutoDataList.findIndex(i => i.itemValue == this.globalSettings.dataStagingUserSelection.SourceCode) : -1) >= 0)
                    this.entity.source = this.globalSettings.dataStagingUserSelection.SourceCode
            }
            else
                this.entity.source = this.getItemDataFromContainer(this.sourceCodeAutoDataList, DefaultSelections.DataStagingSelectedSource);
            this.getGridData({ source: this.entity.source, deliminator: this.entity.deliminator });
            this.isLoading = false;
        }, errData => { this.isLoading = false; });
    }

    private onsourceCodeAutoDataChange(value) {
        if (value) 
            this.entity.source = this.globalSettings.dataStagingUserSelection.SourceCode = value;
        else 
            this.entity.source = null;
        this.getGridData({ source: this.entity.source, deliminator: this.entity.deliminator });
    }

    private onSaveClick() {
        this.entity.r2MCode = '';
        this.entity.Flag = this.ActionFlags.Update;
        if (this.mySelection.length > 0) {
            this.isLoading = this.disableSaveButton = true;
            for (var i = this.mySelection[0] ? 0 : 1; i < this.mySelection.length; i++)
                this.entity.r2MCode += (this.mySelection[i] as Entity).r2MCode + '|';
            this.entity.r2MCode = this.entity.r2MCode.substring(0, this.entity.r2MCode.length - 1);
            this.onClickSaveRecord(this.entity);
        }
        else
            this.showMessage('Please select at least one market.');
    }

    public postInsertUpdateGrid() {
        this.getGridData({ source: this.entity.source, deliminator: this.entity.deliminator });
    }

    private onMultiselectR2M(e) {
        this.mySelection = e;
    }

    private onselectAllChange(e) {
        this.entity.selectAll = e == 'checked' ? 1 : 0;
    }

    GridModel = [
        {
            field: 'r2MDescription',
            title: 'Market Description',
            width: 150,
            filterable: true,
        },
        {
            field: 'r2MCode',
            title: 'Release To Market Code',
            width: 150,
            filterable: false,
            hidden: true
        }];
}

class Entity {
    source: string;
    r2MCode: string;
    deliminator: string = '|';
    Flag: number;
    selectAll: number;
}