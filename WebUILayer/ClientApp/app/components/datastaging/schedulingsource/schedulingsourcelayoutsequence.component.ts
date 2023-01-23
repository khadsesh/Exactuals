import { Component, NgZone, ViewContainerRef, DoCheck } from '@angular/core';
import { Router } from '@angular/router';
import { BaseComponent, ItemData } from '../../common/base.component';
import { ParisDBService, AuthenticationService } from '../../../../providers/providers.component';
import { DialogService } from '@progress/kendo-angular-dialog';
import { ToastsManager, ToastOptions } from 'ng2-toastr/ng2-toastr';
import { GlobalSettings } from '../../../config/global-settings';
import { ToasterType, ApiActionName, UserMessages } from "../../common/constants";

@Component({
    selector: 'schedulingsourcelayoutsequence',
    templateUrl: './schedulingsourcelayoutsequence.component.html',
    host: { '(window:resize)': 'onWindowResize($event)' }
})

export class SchedulingSourceLayoutSequenceComponent extends BaseComponent {
    private localVariables: LocalVariables;
    private sequenceNbrTypeData: Array<ItemData>;

    constructor(public _router: Router, public aservice: AuthenticationService, public _message: DialogService, public toastr: ToastsManager, public vcr: ViewContainerRef, public toastrOptions: ToastOptions, private zone: NgZone, private globalSettings: GlobalSettings, public service: ParisDBService) {
        super(_router, aservice, _message, toastr, vcr, toastrOptions, service);
        this.isLoading = true;
        this.entity = new Entity();
        this.localVariables = new LocalVariables();
        this.sequenceNbrTypeData = [{ itemData: "String", itemValue: 'S' }, { itemData: "Number", itemValue: 'N' }];
    }

    private ngOnInit() {
        this.setWindowAccessId(this.globalSettings);
        this.SetSpliterHeight(window.innerHeight);
        this.gridSearch();
        this.disableSaveButton = false;
    }

    private ngDoCheck() {
        this.config.height = this.setGridViewHeight(50);
    }

    private gridSearch() {
        if (this.globalSettings.dataStagingUserSelection.sourceCode && this.globalSettings.dataStagingUserSelection.sourceEffectiveDate)
            this.getGridData({ SourceCode: this.globalSettings.dataStagingUserSelection.sourceCode, effectiveDate: this.globalSettings.dataStagingUserSelection.sourceEffectiveDate });
        else
            this.onBack();
    }

    private UpdateSchedulingSourceLayoutReSequence() {
        this.isLoading = true;
        this.service.PostData(this.entity, this.controllerName, ApiActionName.UpdateSchedulingSourceLayoutReSequence).subscribe(result => {
            this.disableSaveButton = true;
            this.message = result.json();
            if (this.message.status) {
                this.gridSearch();
            }
            else
                this.showMessage(this.message.lastUserMessage, UserMessages.showMessageTitle, this.message.userMessages);
            this.isLoading = false;
        }, errData => { this.disableSaveButton = true; this.isLoading = false });
    }

    public postonSelectGridRow(e) {
        this.getSourceLayoutSequenceDetail(e);
    }

    public postonDoubleClickGridRow(e) {
        this.getSourceLayoutSequenceDetail(e);
    }

    private getSourceLayoutSequenceDetail(e) {
        if (e.dataItem.sequenceNumber) {
            this.getGridSelectedRecord({ sourceCode: this.globalSettings.dataStagingUserSelection.sourceCode, effectiveDate: this.globalSettings.dataStagingUserSelection.sourceEffectiveDate, sequenceNumber: this.entity.sequenceNumber });
        }
    }

    public postSelectedRecord() {
        this.localVariables.selectedFielddataTypeData = this.entity.fielddatatype ? this.entity.fielddatatype == "S" ? "String" : "Number" : "";
        this.setDefaultField();
    }

    private onReSequenceClick() {
        if (this.gridData.total > 1) {
            this.disableSaveButton = true;
            this.entity.sourceCode = this.globalSettings.dataStagingUserSelection.sourceCode;
            this.entity.effectiveDate = this.globalSettings.dataStagingUserSelection.sourceEffectiveDate;
            this.entity.stringSequence = "";
            var datasourcedata = this.gridData.data;
            let RowNumber: number = 0;
            for (var i = 0; i < this.gridData.data.length; i++) {
                var dataitem = datasourcedata[i].sequenceNumber;
                RowNumber = i + 1;
                if (i == datasourcedata.length - 1) {
                    this.entity.stringSequence = this.entity.stringSequence + dataitem + '=' + RowNumber;
                }
                else {
                    this.entity.stringSequence = this.entity.stringSequence + dataitem + '=' + RowNumber + '|';
                }
            }
            this.UpdateSchedulingSourceLayoutReSequence();
        }
    }

    private onSequenceNbrTypeChange(value) {
        this.entity.fielddatatype = value ? value : null;
    }

    private onResequence() {
        this.isLoading = true;
        this.service.PostData({}, this.controllerName, ApiActionName.SchedulingSourceLayoutReSequence).subscribe(result => {
            this.message = result.json();
            if (this.message.status) {
                this.showMessage(this.message.lastUserMessage);
                this.isLoading = false;
            }
            else {
                this.isLoading = false;
                this.showToastrMessage(result.json().message.lastUserMessage, '', ToasterType.Info);
            }
        },
            errData => { this.isLoading = false; });
    }

    private setDefaultField() {
        this.entity.sourceCode = this.globalSettings.dataStagingUserSelection.sourceCode;
        this.entity.effectiveDate = this.globalSettings.dataStagingUserSelection.sourceEffectiveDate;
    }

    private onClickAdd() {
        this.entity = new Entity();
        this.onClickAddRecord();
        this.setDefaultField();
    }

    public postclickAddRecord() {
        this.localVariables.selectedFielddataTypeData = this.getFirstItemDataFromContainer(this.sequenceNbrTypeData);
        this.entity.fielddatatype = this.getFirstItemValueFromContainer(this.sequenceNbrTypeData);
        this.entity.sequenceNumber = this.GridResult.length + 1;
    }

    public postInsertUpdateGrid() {
        this.gridSearch();
    }

    private onClickUpdate() {
            this.onClickUpdateRecord();
            this.localVariables.selectedFielddataTypeData = this.getItemDataFromContainer(this.sequenceNbrTypeData, this.entity.fielddatatype);
        }

    private checkFormValid() {
        return (!this.entity.sequenceNumber || !this.entity.columnHeader || !this.entity.fielddatatype || !this.entity.fieldlength || this.disableSaveButton);
    }

    private onClickSave() {
        this.onClickSaveRecord(this.entity);
    }

    private onClickDelete() {
        this.onClickDeleteRecord();
    }

    public postonDeleteGridRow() {
        this.gridSearch();
    }

    private onBack() {
        this.globalSettings.currentScreen.routelink = "/datastaging/datastg-scd-source-layout";
        this.navigateToParentChildPage(this.globalSettings, this.zone)
    }

    private closeChild() {
        this.close();
        if (this.selectedRow)
            this.onSelectGridRow(this.selectedRow);
    }

    GridModel = [
        {
            field: 'sequenceNumber',
            title: 'Sequence Number',
            width: 100,
            filterable: true,
            hidden: false
        },
        {
            field: 'columnHeader',
            title: 'Column Heading',
            width: 80,
            filterable: true,
            hidden: false
        }];
}

class LocalVariables {
    selectedFielddataTypeData: string;
}

class Entity {
    sourceCode: string;
    effectiveDate: string;
    sequenceNumber: string;
    columnHeader: string;
    stringSequence: string;
    fielddatatype: number;
    fieldlength: number;
    fieldDecimals: number;

}

