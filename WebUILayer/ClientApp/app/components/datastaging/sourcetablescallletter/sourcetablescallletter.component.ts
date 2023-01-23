import { Component, ViewContainerRef, DoCheck } from '@angular/core';
import { Router } from '@angular/router';
import { BaseComponent, ItemData } from '../../common/base.component';
import { ParisDBService, AuthenticationService, AutocompleteService } from '../../../../providers/providers.component';
import { DialogService } from '@progress/kendo-angular-dialog';
import { ToastsManager, ToastOptions } from 'ng2-toastr/ng2-toastr';
import { GlobalSettings } from '../../../config/global-settings';
import { ApiActionName, UserMessages, RevenueExpenseConstants, Formats } from '../../common/constants';

@Component({
    selector: 'sourcetablescallletter',
    templateUrl: './sourcetablescallletter.component.html',
    host: { '(window:resize)': 'onWindowResize($event)' }
})

export class SourceTablesCallLetterComponent extends BaseComponent {
    private releaseToMarketTypeData: Array<ItemData>;
    private localVariables: LocalVariables;
    private selectedR2MCodeValue: string;
    private selectedR2MCodeData: string;

    constructor(public _router: Router, public aservice: AuthenticationService, public _message: DialogService, public toastr: ToastsManager, public vcr: ViewContainerRef, public toastrOptions: ToastOptions, private globalSettings: GlobalSettings, public service: ParisDBService, private autoservice: AutocompleteService) {
        super(_router, aservice, _message, toastr, vcr, toastrOptions, service);
        this.isLoading = true;
        this.resetContainers();
        this.getReleaseToMarketTypeList();
    }

    ngOnInit() {
        this.overrideActualAccessControl(false, false, true);
        this.setWindowAccessId(this.globalSettings);
        this.SetSpliterHeight(window.innerHeight);
        this.getGridData({ r2mCode: this.selectedR2MCodeValue });
    }

    ngDoCheck() {
        this.config.height = this.setGridViewHeight(50);
    }

    private resetContainers() {
        this.entity = new Entity();
        this.localVariables = new LocalVariables();
    }

    public processGridResultBeforeLoadData() {
        if (this.GridResult)
            this.GridResult.forEach((d) => {
                if (d.effectiveDate != null)
                    d.effectiveDate = new Date(this.datePipe.transform(d.effectiveDate, Formats.DateFormat));
                if (d.expireDate != null)
                    d.expireDate = new Date(this.datePipe.transform(d.expireDate, Formats.DateFormat));
            });
    }

    private getReleaseToMarketTypeList() {
        this.autoservice.GetListItemData({ ItemValue: RevenueExpenseConstants.ReleaseToMarketConstant }, ApiActionName.GetMarketList).subscribe(result => {
            this.releaseToMarketTypeData = result.json();         
        }, errData => { this.isLoading = false; });
    }

    private onReleaseToMarketTypeData(value) {
        this.entity.r2MCode = value;
    }

    public postonSelectGridRow(e) {
        this.handleGridRowSelect(e);
    }

    public postonDoubleClickGridRow(e) {
        this.handleGridRowSelect(e);
    }

    private handleGridRowSelect(e) {
        this.getGridSelectedRecord({ callLetterId: e.dataItem.callLetterId });
        this.localVariables.selectedCallLetterId = e.dataItem.callLetterId;
    }

    public postSelectedRecord() {
        this.localVariables.selectedBeginDate = this.ConvertToDateFormat(this.entity.effectiveDate);
        this.localVariables.selectedEndDate = this.ConvertToDateFormat(this.entity.expireDate);
        this.entity.callLetterId = this.localVariables.selectedCallLetterId;
        this.localVariables.activateIndicator = this.entity.expireDate ? true : false;
    }

    private onClickAdd() {
        this.resetContainers();
        this.onClickAddRecord();
    }

    private onClickUpdate() {
        if (this.selectedRow) {
            this.entity.expireDate ? this.showMessage(UserMessages.SourceTablesCallLetterExpiredItemError) : this.onClickUpdateRecord();
        }
        else
            this.showMessage(UserMessages.OnEditNoRecordSelectedError);
    }

    private onClickSave() {
        if (this.localVariables.selectedBeginDate && !this.isValidDateRange("Begin Date", this.localVariables.selectedBeginDate))
            return false;
        if (this.localVariables.selectedEndDate && !this.isValidDateRange("End Date", this.localVariables.selectedEndDate))
            return false;
        if (this.localVariables.selectedBeginDate && this.localVariables.selectedEndDate && this.localVariables.selectedEndDate < this.localVariables.selectedBeginDate) {
            this.showMessage(UserMessages.EndDateError);
            return false;
        }
        if (!this.validateDate(this.entity.expireDate)) {
            if (this.entity.expireDate == Formats.DatePlaceHolder)
                this.entity.expireDate = null;
            else {
                this.showMessage("Invalid End Date ");
                return;
            }
        }
        this.onClickSaveRecord(this.entity);
    }

    public postInsertUpdateGrid() {
        this.getGridData({ r2mCode: this.selectedR2MCodeValue });
    }

    private onClickActivate() {
        if (this.selectedRow) {
            if (!this.entity.expireDate)
                this.showMessage("Selected Call Letter is already active");
            else {
                this.mode = UserMessages.PageModeEdit;
                this.togglePanel.showPanelUpdate = true;
                this.localVariables.selectedBeginDate = this.localVariables.selectedEndDate = null;
                this.entity.effectiveDate = this.entity.expireDate = null;
                this.entity.Flag = this.ActionFlags.Add;
                this.getInputfocusElem();
            }
        }
        else
            this.showMessage("Please select a Call Letter");
    }

    public postOnReturn() {
        if (this.localVariables.activateIndicator) {
            this.setTogglePanel(true, false, false);
            this.ChangePanSizeToMax();
            this.selectedRow = null
            this.highlightedRows = [];
        }
        this.localVariables.activateIndicator = false;
    }

    private closeChild() {
        this.close();
        if (this.selectedRow)
            this.onSelectGridRow(this.selectedRow);
    }

    private onChangeBeginDate(value) {
        this.localVariables.selectedBeginDate = value;
        this.entity.effectiveDate = this.ConvertToStringDateFormatFullLength(value);
    }

    private onChangeEndDate(value) {
        this.localVariables.selectedEndDate = value;
        this.entity.expireDate = this.ConvertToStringDateFormatFullLength(value);
    }

    private onClearBeginDate(value) {
        this.entity.effectiveDate = this.localVariables.selectedBeginDate = null;
    }

    private onClearEndDate(value) {
        this.entity.expireDate = this.localVariables.selectedEndDate = null;
    }

    private onSearchR2MTypeDataChange(value) {
        this.selectedR2MCodeValue = value ? value : null;
        this.selectedR2MCodeData = value ? this.getItemDataFromContainer(this.releaseToMarketTypeData, value) : null;
        this.getGridData({ r2mCode: this.selectedR2MCodeValue });
    }

    private onClickPdf() {
        var pdfData = JSON.parse(JSON.stringify(this.GridResult));
        this.isDownloading = false;
        this.onClickPDF(this.GridModel, pdfData, null);
    }

    GridModel = [
        {
            field: 'callLetterCode',
            title: 'Call Letter Code',
            width: 20,
            filterable: true,
        },
        {
            field: 'callLetterDescription',
            title: 'Call Letter Description',
            width: 50,
            filterable: true
        },
        {
            field: 'r2MCode',
            title: 'R2M',
            width: 20,
            filterable: true
        },
        {
            field: 'effectiveDate',
            title: 'Effective Date',
            width: 20,
            filterable: true,
            filter: "date",
            format: "{0:d}"
        },
        {
            field: 'expireDate',
            title: 'Expiration Date',
            width: 20,
            filterable: true,
            filter: "date",
            format: "{0:d}"
        }];
}

class LocalVariables {
    selectedBeginDate: Date;
    selectedEndDate: Date;
    selectedCallLetterId: number;
    activateIndicator: boolean = false;
    minValue: Date = new Date(1900, 0, 1);
    maxValue: Date = new Date(2078, 11, 31);
}

class Entity {
    callLetterId: number;
    callLetterCode: string;
    callLetterDescription: string;
    r2MCode: string;
    effectiveDate: string;
    expireDate: string;
} 