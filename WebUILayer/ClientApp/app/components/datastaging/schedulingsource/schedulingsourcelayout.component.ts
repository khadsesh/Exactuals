import { Component, NgZone, ViewContainerRef, DoCheck } from '@angular/core';
import { Router } from '@angular/router';
import { BaseComponent, ItemData } from '../../common/base.component';
import { ParisDBService, AuthenticationService ,AutocompleteService} from '../../../../providers/providers.component';
import { DialogService } from '@progress/kendo-angular-dialog';
import { ToastsManager, ToastOptions } from 'ng2-toastr/ng2-toastr';
import { GlobalSettings } from '../../../config/global-settings';
import { UserMessages, SchedulingSourceConstants, Formats } from '../../common/constants';

@Component({
    selector: 'schedulingsourcelayout',
    templateUrl: './schedulingsourcelayout.component.html',
    host: { '(window:resize)': 'onWindowResize($event)' }
})

export class SchedulingSourceLayoutComponent extends BaseComponent {
    private localVariables: LocalVariables;
    private isSaveAs: boolean;


    constructor(public _router: Router, public aservice: AuthenticationService, public _message: DialogService, public toastr: ToastsManager, public vcr: ViewContainerRef, public toastrOptions: ToastOptions, private zone: NgZone, private globalSettings: GlobalSettings, public service: ParisDBService, private autoservice: AutocompleteService) {
        super(_router, aservice, _message, toastr, vcr, toastrOptions, service);
        this.entity = new Entity();
        this.localVariables = new LocalVariables();
        this.isLoading = true;
    }

    private ngOnInit() {
        this.overrideActualAccessControl(false, false, true);
        this.setWindowAccessId(this.globalSettings);
        this.SetSpliterHeight(window.innerHeight);
        if (this.globalSettings.dataStagingUserSelection.sourceCode)
            this.getGridData({ sourceCode: this.globalSettings.dataStagingUserSelection.sourceCode });
        else {
            this.isLoading = false;
            this.showMessage(UserMessages.SelectRowFromGrid);
            this.onBack();
        }
    }

    private ngDoCheck() {
        this.config.height = this.setGridViewHeight(50);
    }

    public postLoadGridData() {
        this.GridResult.forEach((d) => {
            if (d.effectiveDate != null)
                d.effectiveDate = new Date(this.datePipe.transform(d.effectiveDate, Formats.DateFormat));
            if (d.expiryDate != null)
                d.expiryDate = new Date(this.datePipe.transform(d.expiryDate, Formats.DateFormat));
        });
    }

    public postonSelectGridRow(e) {
        this.getSourceLayoutDetail(e);
    }

    public postonDoubleClickGridRow(e) {
        this.getSourceLayoutDetail(e);
    }

    private getSourceLayoutDetail(e) {
        if (e.dataItem.effectiveDate) {
            this.getGridSelectedRecord({ sourceCode: this.globalSettings.dataStagingUserSelection.sourceCode, effectiveDate: this.ConvertToStringDateFormat(this.entity.effectiveDate), PMode: SchedulingSourceConstants.Edit });
            this.isSaveAs = false;
        }
    }

    public postSelectedRecord() {
        this.globalSettings.dataStagingUserSelection.sourceEffectiveDate = this.entity.effectiveDate;
        this.globalSettings.dataStagingUserSelection.sourceLayoutSequence = this.globalSettings.dataStagingUserSelection.sourceLayoutHeader + ", " + this.entity.sourceLayoutDescription + ", " + this.entity.effectiveDate + "";
        this.entity.sourceCode = this.globalSettings.dataStagingUserSelection.sourceCode;
        this.entity.oldEffectiveDate = this.globalSettings.dataStagingUserSelection.sourceEffectiveDate;
        this.setDates();
        if (this.isSaveAs) {
            this.mode = SchedulingSourceConstants.SaveAs;
            this.entity.Flag = this.ActionFlags.Update;
            this.entity.pMode = SchedulingSourceConstants.Save;
        }
        else
            this.entity.pMode = SchedulingSourceConstants.Edit;
    }

    private onClickAdd() {
        this.entity = new Entity();
        this.localVariables = new LocalVariables();
        this.onClickAddRecord();
    }

    public postclickAddRecord() {
        this.entity.pMode = SchedulingSourceConstants.Add;
        this.entity.sourceCode = this.globalSettings.dataStagingUserSelection.sourceCode;
        this.entity.oldEffectiveDate = this.globalSettings.dataStagingUserSelection.sourceEffectiveDate;
    }

    private onClickUpdate() {
        if (this.selectedRow) {
            this.onClickUpdateRecord();
            this.isSaveAs = false;
        }
        else
            this.showMessage(UserMessages.OnEditNoRecordSelectedError);
    }

    public postclickUpdateRecord() {
        if (this.isSaveAs)
            this.getGridSelectedRecord({ sourceCode: this.globalSettings.dataStagingUserSelection.sourceCode, effectiveDate: this.entity.effectiveDate, PMode: SchedulingSourceConstants.Save });
    }

    private setDates() {
        this.localVariables.selectedEffectiveDate = this.entity.effectiveDate ? this.ConvertToDateFormat(this.entity.effectiveDate) : null;
        this.localVariables.selectedEndDate = this.entity.expiryDate ? this.ConvertToDateFormat(this.entity.expiryDate) : null;
    }

    private onClickSave() {
        if (this.localVariables.selectedEffectiveDate && !this.isValidDateRange("Begin Date", this.localVariables.selectedEffectiveDate))
            return;
        if (this.localVariables.selectedEndDate && !this.isValidDateRange("End Date", this.localVariables.selectedEndDate))
            return;
        if (this.localVariables.selectedEffectiveDate && this.localVariables.selectedEndDate && this.localVariables.selectedEndDate.getTime() < this.localVariables.selectedEffectiveDate.getTime()) {
            this.showMessage(UserMessages.EndDateError);
            return;
        }
        if (!this.validateDate(this.entity.expiryDate)) {
            if (this.entity.expiryDate == Formats.DatePlaceHolder)
                this.entity.expiryDate = null;
            else {
                this.showMessage("Invalid End Date ");
                return;
            }
        }
        this.onClickSaveRecord(this.entity);
    }

    public postInsertUpdateGrid() {
        this.getGridData({ sourceCode: this.globalSettings.dataStagingUserSelection.sourceCode });
    }

    private onBack() {
        this.navigateTopage('/datastaging/datastg-scd-source');
    }

    private onSaveAs() {
        if (this.selectedRow) {
            if (this.entity.expiryDate) {
                this.isSaveAs = true;
                this.onClickUpdateRecord();
            }
            else
                this.showMessage("Expiry date has to be entered");
        }
        else
            this.showMessage(UserMessages.OnEditNoRecordSelectedError);
    }

    private onSequence() {
        if (this.globalSettings.dataStagingUserSelection.sourceEffectiveDate)
            this.navigateTopage('/datastaging/datastg-scd-source-sequence');
        else
            this.showMessage(UserMessages.SelectRowFromGrid);
    }

    private navigateTopage(childUrl) {
        this.globalSettings.currentScreen.routelink = childUrl;
        this.navigateToParentChildPage(this.globalSettings, this.zone);
    }

    private checkFormValid() {
        return (!this.localVariables.selectedEffectiveDate || !this.entity.sourceLayoutDescription || this.disableSaveButton || !this.validateDate(this.entity.effectiveDate));
    }

    private onChangeEffectiveDate(value) {
        this.localVariables.selectedEffectiveDate = value;
        this.entity.effectiveDate = this.ConvertToStringDateFormat(value);
    }

    private onChangeEndDate(value) {
        this.localVariables.selectedEndDate = value;
        this.entity.expiryDate = this.ConvertToStringDateFormat(value);
    }

    private onClearBeginDate(value) {
        this.entity.effectiveDate = this.localVariables.selectedEffectiveDate = null;;
    }

    private onClearEndDate(value) {
        this.entity.expiryDate = this.localVariables.selectedEndDate = null;
    }

    private closeChild() {
        this.close();
        this.isSaveAs = false;
        if (this.selectedRow)
            this.onSelectGridRow(this.selectedRow);
    }

    public onClickReturn() {
        this.isSaveAs = false;
        this.onReturn();
    }

    GridModel = [
        {
            field: 'sourceLayoutDescription',
            title: 'Source Layout Description',
            width: 100,
            filterable: true,
        },
        {
            field: 'effectiveDate',
            title: 'Begin Date',
            width: 100,
            filterable: true,
            filter: "date",
            format: "{0:d}"
        },
        {
            field: 'expiryDate',
            title: 'End Date',
            width: 100,
            filterable: true,
            filter: "date",
            format: "{0:d}"
        }];
}

class LocalVariables {
    selectedEffectiveDate: Date;
    selectedEndDate: Date;
    minValue: Date = new Date(1900, 0, 1);
    maxValue: Date = new Date(2078, 11, 31);
}

class Entity {
    sourceCode: string;
    effectiveDate: string;
    expiryDate: string;
    sourceLayoutDescription: string;
    pMode: string;
    oldEffectiveDate: number;
}