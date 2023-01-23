import { Component, ViewContainerRef, Renderer} from '@angular/core';
import { Router } from '@angular/router';
import { BaseComponent, ItemData } from '../../common/base.component';
import { ParisDBService, AuthenticationService, AutocompleteService } from '../../../../providers/providers.component';
import { DialogService } from '@progress/kendo-angular-dialog';
import { GlobalSettings } from '../../../config/global-settings';
import { UserMessages, ApiActionName, GridRecordNavDirection, SearchSetting } from '../../common/constants';
import { ToastsManager, ToastOptions } from 'ng2-toastr/ng2-toastr';

@Component({
    selector: 'sourcetableslicenseecontract',
    templateUrl: './sourcetableslicenseecontract.component.html',    
    host: { '(window:resize)': 'onWindowResize($event)' }
})

export class SourceTablesLicenseeContractComponent extends BaseComponent {
    private localvariables: LocalVariables;
    private sortTypeData: Array<ItemData>;
    private licenseeSourceCodeTypeData: Array<ItemData>;
    private lastPaggingDirection: string;

    constructor(public _router: Router, public aservice: AuthenticationService, public _message: DialogService, public vcr: ViewContainerRef, private globalSettings: GlobalSettings, public service: ParisDBService, private autoservice: AutocompleteService, public toastr: ToastsManager, public toastrOptions: ToastOptions, private renderer: Renderer) {
        super(_router, aservice, _message, toastr, vcr, toastrOptions, service);
        this.isLoading = true;
        this.reInitialiseContainers();
        this.fillAutocomplete();
    }

    ngOnInit() {
        this.overrideActualAccessControl(true, true, true);
        this.setWindowAccessId(this.globalSettings);
        this.SetSpliterHeight(window.innerHeight);
        this.windowCurrentHeight = window.innerHeight;
    }

    ngDoCheck() {
        this.config.height = this.setGridViewHeight(50);
    }

    ngOnDestroy() {
        this.globalSettings.isSearchReset = false;
    }

    private processGridReBind(direction) {
        this.searchModel.Direction = direction;
        let index = this.gridData.total;
        if (index > SearchSetting.DBPaggingSize || (direction == GridRecordNavDirection.Previous || direction == GridRecordNavDirection.First || direction == GridRecordNavDirection.Last)) {
            let rowIndex = 0;
            if (this.searchModel.Direction != GridRecordNavDirection.Previous) {
                rowIndex = index - 1;
            }
            this.searchModel.OldLicenceSourceCode = this.gridData.data[rowIndex].LicenseeSourceCode;
            this.searchModel.OldLicenseCode = this.gridData.data[rowIndex].LicenseeCode;
            this.searchModel.OldLicenseContractId = this.gridData.data[rowIndex].LicenseeContractId;
            this.getGridData(this.searchModel);
        }
        else
            this.showMessage(UserMessages.NoMoreRecordError);
    }

    private reInitialiseContainers() {
        this.localvariables = new LocalVariables();
        this.searchModel = new SearchContext();
        this.searchModel.AsOfDate = new Date();
        this.searchModel.FormatedAsOfDate = this.ConvertToStringDateFormat(this.searchModel.AsOfDate);
    }

    private setDefaultSortType() {
        this.localvariables.selectedSortTypeData = this.getFirstItemDataFromContainer(this.sortTypeData);
        this.searchModel.SortType = this.getFirstItemValueFromContainer(this.sortTypeData);
    }

    private fillAutocomplete() {
        this.getSortTypeList();
        this.getLicenseeSourceCodeTypeList();
    }

    private getLicenseeSourceCodeTypeList() {
        this.autoservice.GetListItemData({}, ApiActionName.GetLicenseSourceList).subscribe(result => {
            this.isLoading = false;
            this.licenseeSourceCodeTypeData = result.json();
        }, errData => { this.isLoading = false; });
    }

    private getSortTypeList() {
        this.autoservice.GetListItemData({}, ApiActionName.GetSortTableLicenceContractSortTypeList).subscribe(result => {
            this.sortTypeData = result.json();
            this.setDefaultSortType();
        }, errData => { this.isLoading = false; });
    }

    private validateSearch() {
        return (!this.searchModel.SortType || !this.searchModel.AsOfDate || !this.searchModel.LicenseeSourceCode);
    }

    private onLicenseSourceCodeTypeChange(value) {
        this.searchModel.LicenseeSourceCode = value;
    }

    private onSortTypeChange(value) {
        this.searchModel.SortType = value ? value : null;
        this.localvariables.selectedSortTypeData = value ? this.getItemDataFromContainer(this.sortTypeData, value) : null;
    }

    private onClickSearch() {
        this.mode = null;        
        this.searchModel.Direction = GridRecordNavDirection.Current;
        this.getGridData(this.searchModel);
    }

    private onClickReset() {
        this.onClickResetSearch(this.globalSettings, this.renderer);
        this.reInitialiseContainers();
        this.setDefaultSortType();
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
            default: mode = GridRecordNavDirection.Current;
                break;
        }
    }

    private onAsOfDateChange(value) {
        this.searchModel.AsOfDate = value;
        this.searchModel.FormatedAsOfDate = this.ConvertToStringDateFormat(value);
    }

    private onAsOfDateClear() {
        this.searchModel.AsOfDate = this.searchModel.FormatedAsOfDate = undefined;
    }

    private toggleAdvanceSearch() {
        this.SetSpliterHeight(this.windowCurrentHeight);
        this.globalSettings.isSearchReset = false;
    }

    GridModel = [
        {
            field: 'licenseeSourceCode',
            title: 'Licensee Source Code',
            width: 0,
            filterable: true,
        },
        {
            field: 'licenseeCode',
            title: 'Licensee Id',
            width: 0,
            filterable: true,
        },
        {
            field: 'licenseeName',
            title: 'Licensee Name',
            width: 0,
            filterable: true,
        },
        {
            field: 'ContractSourceCode',
            title: 'Contract Source Code',
            width: 0,
            filterable: true,
        },
        {
            field: 'contractCode',
            title: 'Contract Id',
            width: 0,
            filterable: true,
        },
        {
            field: 'contractDesc',
            title: 'Contract Name',
            width: 0,
            filterable: true,
        }
    ];
}

class SearchContext {
    AsOFDate: Date;
    FormatedAsOfDate: string;
    LicenseeSourceCode: string;
    LicenseeCode: string;
    LicenseeDesc: string;
    ContractSourceCode: string;
    ContractCode: string;
    ContractDesc: string;
    SortType: string;
    ShowAllIndicator: number;
    Direction: string;
    OldLicenceSourceCode: string;
    OldLicenseCode: string;
    OldLicenseContractId: number;
}

class LocalVariables {
    selectedSortTypeData: string;
}