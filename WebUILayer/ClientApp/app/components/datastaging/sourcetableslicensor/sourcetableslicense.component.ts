import { Component, NgZone, ViewContainerRef, DoCheck, Renderer } from '@angular/core';
import { Router } from '@angular/router';
import { BaseComponent, ItemData } from '../../common/base.component';
import { ParisDBService, AuthenticationService, AutocompleteService } from '../../../../providers/providers.component';
import { DialogService } from '@progress/kendo-angular-dialog';
import { ToastsManager, ToastOptions } from 'ng2-toastr/ng2-toastr';
import { GlobalSettings } from '../../../config/global-settings';
import { UserMessages, ApiActionName, ActionFlags, Formats, GridRecordNavDirection, SearchSetting } from '../../common/constants';
import { DatePipe } from "@angular/common";

@Component({
    selector: 'sourcetableslicense',
    templateUrl: './sourcetableslicense.component.html',    
    host: { '(window:resize)': 'onWindowResize($event)' }
})

export class SourceTablesLicenseComponent extends BaseComponent {
    private localvariables: LocalVariables;
    private sortTypeData: Array<ItemData>;
    private readonly parentPageUrl: string = "/datastaging/datastg-src-licensee-sor";
    private lastPaggingDirection: string;

    constructor(public _router: Router, public aservice: AuthenticationService, public _message: DialogService, public toastr: ToastsManager, public vcr: ViewContainerRef, public toastrOptions: ToastOptions, private globalSettings: GlobalSettings, private zone: NgZone, public service: ParisDBService, private autoservice: AutocompleteService, private renderer: Renderer) {
        super(_router, aservice, _message, toastr, vcr, toastrOptions, service);
        this.isLoading = true;
        this.globalSettings.isSearchReset = false;
        this.windowCurrentHeight = window.innerHeight;
        this.resetContainer();
        this.getSortTypeList();
    }

    ngOnInit() {
        this.overrideActualAccessControl(false, false, true);
        this.setWindowAccessId(this.globalSettings);
        this.SetSpliterHeight(window.innerHeight);
    }

    ngDoCheck() {
        this.config.height = this.setGridViewHeight(80);
    }

    ngOnDestroy() {
        this.globalSettings.isSearchReset = false;
    }

    private getSortTypeList() {
        this.autoservice.GetListItemData({}, ApiActionName.GetLicenseSortTypeList).subscribe(result => {
            this.isLoading = false;
            this.sortTypeData = result.json();
            this.setSortTypeDefault();
        }, errData => { this.isLoading = false; });
    }

    private processGridReBind(direction) {
        this.searchModel.Direction = direction;
        let index = this.gridData.total;
        if (index > SearchSetting.DBPaggingSize || (direction == GridRecordNavDirection.Previous || direction == GridRecordNavDirection.First || direction == GridRecordNavDirection.Last)) {
            let rowIndex = 0;
            if (this.searchModel.Direction != GridRecordNavDirection.Previous) {
                rowIndex = index - 1;
            }
            this.searchModel.OldLicenseSourceCode = this.gridData.data[rowIndex].licenseSourceCode;
            this.searchModel.OldLicenseId = this.gridData.data[rowIndex].licenseId;
            this.searchModel.OldStartLicenseSourceCode = this.gridData.data[rowIndex].licenseCode;
            this.getGridData(this.searchModel);
        }
        else
            this.showMessage(UserMessages.NoMoreRecordError);
    }
  

    private resetContainer() {
        this.searchModel = new SearchContext();
        this.entity = new Entity();
        this.localvariables = new LocalVariables();
        this.searchModel.LicenseSourceCode = this.globalSettings.dataStagingUserSelection.licenseSourceCode;
    }

    private setSortTypeDefault() {
        this.localvariables.selectedSortTypeData = this.getFirstItemDataFromContainer(this.sortTypeData);
        this.searchModel.SortType = this.getFirstItemValueFromContainer(this.sortTypeData);
    }

    private onClickSearch() {
        this.mode = null;
        this.getGridData(this.searchModel);
    }

    private onClickReset() {
        this.onClickResetSearch(this.globalSettings, this.renderer);
        this.resetContainer();
        this.setSortTypeDefault();
    }

    private onSortTypeChange(value) {
        this.searchModel.SortType = value;
        this.localvariables.selectedSortTypeData = this.getItemDataFromContainer(this.sortTypeData, value);
    }

    private onEffectiveDateChange(value) {
        this.entity.effectiveDate = value;
        this.entity.formatedEffectiveDate = this.ConvertToStringDateFormat(value);
    }

    private onEffectiveDateClear() {
        this.entity.effectiveDate = this.entity.formatedEffectiveDate = undefined;
    }

    private onExpireDateChange(value) {
        this.entity.expireDate = value;
        this.entity.formatedExpireDate = this.ConvertToStringDateFormat(value);
    }

    private onExpireDateClear() {
        this.entity.expireDate = this.entity.formatedExpireeDate = undefined;
    }

    private onClickAdd() {
        this.globalSettings.isSearchReset = false;
        this.entity = new Entity();
        this.onClickAddRecord();
    }

    public postclickAddRecord() {
        this.entity.licenseSourceCode = this.globalSettings.dataStagingUserSelection.licenseSourceCode;
    }

    private onClickUpdate() {
        if (this.selectedRow) {
            if (this.entity.expireDate) {
                this.showMessage(UserMessages.SourceTablesLicenseUpdateError);
                return;
            }
            this.globalSettings.isSearchReset = false;
            this.onClickUpdateRecord();
        }
        else
            this.showMessage(UserMessages.OnEditNoRecordSelectedError);
    }

    public postSelectedRecord() {
        this.entity.effectiveDate = this.ConvertToDateFormat(this.entity.formatedEffectiveDate);
        this.entity.expireDate = this.ConvertToDateFormat(this.entity.formatedExpireDate);
    }

    public postonSelectGridRow(e) {
        this.handleGridRowSelection();
    }

    public postonDoubleClickGridRow(e) {
        this.handleGridRowSelection();
    }

    private handleGridRowSelection() {
        this.globalSettings.dataStagingUserSelection.licenseSourceCode = this.entity.licenseSourceCode;
        this.getGridSelectedRecord(this.entity);
    }

    private onClickBack() {
        this.globalSettings.dataStagingUserSelection.licenseSourceCode = '';
        this.globalSettings.currentScreen.routelink = this.parentPageUrl;
        this.navigateToParentChildPage(this.globalSettings, this.zone);
    }

    private onClickActivate() {
        if (!this.selectedRow) {
            this.showMessage(UserMessages.SourceTablesLicenseSelectExpiredLicenseError);
            return;
        }
        else if (!this.entity.expireDate || !this.entity.maxEffectiveDate) {
            this.showMessage(UserMessages.SourceTablesLicenseSelectOnlyExpiredLicenseError)
            return;
        }
        else if (this.entity.effectiveDate.getTime() != new Date(this.entity.maxEffectiveDate).getTime()) {
            this.showMessage(UserMessages.SourceTablesLicenseSelectMostRecentExpiredLicenseError);
            return;
        }
        else {
            this.entity.effectiveDate.setDate(this.entity.effectiveDate.getDate() + 1);
            this.entity.formatedEffectiveDate = this.ConvertToStringDateFormat(this.entity.effectiveDate);
            this.entity.expireDate = this.entity.formatedExpireDate = undefined;
            this.entity.flag = ActionFlags.Add;
            this.onClickUpdateRecord();
        }
    }

    private onClickGridPagging(mode: string) {
        switch (mode) {
            case 'T':
                this.lastPaggingDirection = '';
                this.processGridReBind(GridRecordNavDirection.First);
                break;
            case 'P':
                this.lastPaggingDirection = '';
                this.processGridReBind(GridRecordNavDirection.Previous);
                break;
            case 'N':
                if (this.lastPaggingDirection == GridRecordNavDirection.Last) {
                    this.showMessage(UserMessages.PaggingRevertingMsg).subscribe(result => {
                        this.lastPaggingDirection = '';
                        this.searchModel.Direction = GridRecordNavDirection.Current;
                        this.getGridData(this.searchModel);
                    });
                }
                else {
                    this.lastPaggingDirection = '';
                    this.processGridReBind(GridRecordNavDirection.Next);
                }
                break;
            case 'L':
                this.lastPaggingDirection = GridRecordNavDirection.Last;
                this.processGridReBind(GridRecordNavDirection.Last);
                break;
            default: this.processGridReBind(GridRecordNavDirection.Current);
                break;
        }
    }

    private onClickSave() {
        if (this.entity.effectiveDate && !this.isValidDateRange("Effective Date", this.entity.effectiveDate))
            return;
        if (this.entity.expireDate && !this.isValidDateRange("Expiration Date", this.entity.expireDate))
            return;
        if (this.entity.expireDate && this.entity.effectiveDate && this.entity.expireDate.getTime() < this.entity.effectiveDate.getTime()) {
            this.showMessage(UserMessages.ExpirationDateError);
            return false;
        }
        if (!this.validateDate(this.entity.formatedExpireDate)) {
            if (this.entity.formatedExpireDate == Formats.DatePlaceHolder)
                this.entity.formatedExpireDate = null;
            else {
                this.showMessage("Invalid Expiration Date");
                return;
            }
        }
        this.onClickSaveRecord(this.entity);
    }

    public postInsertUpdateGrid() {
        this.getGridData(this.searchModel);
    }

    private closeChild() {
        this.close();
        if (this.selectedRow)
            this.onSelectGridRow(this.selectedRow);
    }

    GridModel = [
        {
            field: 'licenseCode',
            title: 'Licensee / Licensor Code',
            width: 150,
            filterable: true,
        }, {
            field: 'licenseName',
            title: 'Licensee / Licensor Description',
            width: 150,
            filterable: true,
        },
        {
            field: 'formatedEffectiveDate',
            title: 'Effective Date',
            width: 150,
            filterable: true,
            filter: "date",
            format: "{0:d}",
        },
        {
            field: 'formatedExpireDate',
            title: 'Expiration Date',
            width: 150,
            filterable: true,
            filter: "date",
            format: "{0:d}",
        }
    ];
}

class LocalVariables {
    selectedSortTypeData: string;
}

class SearchContext {
    LicenseSourceCode: string;
    SortType: string;
    StartLicenseCode: string;
    Direction: string = "X";
    //OldStartLicenseSourceCode: string;
    OldLicenseId: string;
}

class Entity {
    //licenseId: string;
    licenseSourceCode: string;
    licenseCode: string;
    licenseName: string;
    effectiveDate: Date;
    expireDate: Date;
    maxEffectiveDate: string;
    startLicenseCode: string;
    sortType: string;
    formatedEffectiveDate: string;
    formatedExpireDate: string;
}