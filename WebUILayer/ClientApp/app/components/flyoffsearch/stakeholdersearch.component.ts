import { Component, Input, Output, AfterViewInit, EventEmitter, ViewEncapsulation, NgZone, ViewContainerRef, Renderer2 } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { InputsModule } from '@progress/kendo-angular-inputs';
import { DropDownsModule } from '@progress/kendo-angular-dropdowns';
import { GroupDescriptor, process, State } from '@progress/kendo-data-query';
import { GridModule, GridComponent, GridDataResult, DataStateChangeEvent } from '@progress/kendo-angular-grid';
import { DialogModule, DialogService } from '@progress/kendo-angular-dialog';
import { ParisDBService, AuthenticationService, AutocompleteService, FlyOffSearchService } from '../../../providers/providers.component';
import { ToastsManager, ToastOptions } from 'ng2-toastr/ng2-toastr';
import { BaseComponent } from '../common/base.component';
import { SystemCodeConstants, ApiActionName, UserMessages, ToasterType, StakeHolderRole, ApplicationId } from '../common/constants';
import { GlobalSettings } from '../../config/global-settings';
import { forkJoin } from "rxjs/observable/forkJoin";

@Component({
    selector: 'stakeholdersearch',
    template: require('./stakeholdersearch.component.html'),
    host: {
        '(window:resize)': 'onWindowResize($event)'
    }
})

export class StakeholderSearchComponent extends BaseComponent {

    public columns = stakeHolderMasterModel;
    public gridConfig = this.config;
    public searchModel: any;

    private taxTypeIdData: Array<{ itemValue: number, itemData: string }>;
    private stakeholderRolesData: Array<{ itemValue: number, itemData: string }>;
    private localvariables: LocalVariables;
    private localStorageName = "flyoffStkholderInput";

    @Input('ScreenId') callingScreenId: any;
    @Input('RoleCode') RoleCode: any;
    @Input('Caller') calledFrom: any = 'A';
    @Output('ondblClickStakeholderRow')
    ondblClickStakeholderRow = new EventEmitter<any>();

    @Output('onselStakeholderRow')
    onselStakeholderRow = new EventEmitter<any>();

    constructor(public fservice: FlyOffSearchService, public AutoService: AutocompleteService,
        public aservice: AuthenticationService, public _router: Router,
        private zone: NgZone, _message: DialogService, public toastr: ToastsManager, vcr:
            ViewContainerRef, public toastrOptions: ToastOptions, private globalSettings: GlobalSettings, public service: ParisDBService, private render: Renderer2) {
        super(_router, aservice, _message, toastr, vcr, toastrOptions, service);
        this.isLoading = true;
        this.entity = new Entity();
        this.localvariables = new LocalVariables();
        this.localvariables.isHolderDisabled = true;
        this.GridResult = new Array<Entity>();
    }

    ngOnInit() {
        this.fillAutoComplete();
        this.entity.indicator = (!this.callingScreenId) ? StakeHolderRole.Master : this.callingScreenId;
        this.onMasterRadioClick({ currentTarget: { value: this.entity.indicator.toString() } });
    }

    onWindowResize(event) {
        this.resizeFlyOffSearch(20, this.render);
    }

    ngAfterViewInit() {
        this.resizeFlyOffSearch(20, this.render);
    }

    fillAutoComplete() {
        this.isLoading = true;
        forkJoin([this.AutoService.GetListItemData({ itemValue: 0, itemData: SystemCodeConstants.TAXID_TYPE, sortOrder: 1 }, ApiActionName.GetSystemCodesList),
        this.AutoService.GetListItemData({ itemValue: 0, itemData: SystemCodeConstants.STK_ROLE }, ApiActionName.GetSystemCodesList)]).subscribe(results => {
            this.getTaxTypeIdList(results[0]);
            this.getStakeholderRolesData(results[1]);
            this.getUserPreferences();
            this.isLoading = false;
        }, errData => { this.isLoading = false; });
    }

    getUserPreferences() {
        if (this.globalSettings.selectedModuleAppIdFromLandingPage == ApplicationId.RESIDUALS) {
            this.preservesearchcontext = true;
            let data = localStorage.getItem(this.localStorageName) ? JSON.parse(localStorage.getItem(this.localStorageName)) : null;
            if (data) {
                this.entity.firstName = data.firstName;
                this.entity.middleName = data.middleName;
                this.entity.lastName = data.lastName;
                this.entity.corporateName = data.corporateName;
                this.entity.taxId = data.taxId;
                this.onTaxTypeChange(data.taxIndicator);
                this.entity.emplClassId = data.emplClassId;
                this.entity.sapVendorId = data.sapVendorId;
            }
            else
                setTimeout(() => { this.setFocusAfterValidation('stkFirstName', 'HTML') });
        }
        else
            setTimeout(() => { this.setFocusAfterValidation('stkFirstName', 'HTML') });
    }

    getTaxTypeIdList(result) {
        this.taxTypeIdData = result.json();
        this.localvariables.selectedTaxIndicator = "ALL";
        this.entity.taxIndicator = this.getItemValueFromContainer(this.taxTypeIdData, this.localvariables.selectedTaxIndicator);
    }

    getStakeholderRolesData(result) {
        if (this.RoleCode != null && this.RoleCode == "")
            this.localvariables.isHolderDisabled = false;
        if (this.RoleCode) {
            let tempData = [];
            result.json().forEach(d => {
                if (this.RoleCode == "PAYEE" && (d.itemData.toUpperCase() == "BENEFICIARY" || d.itemData.toUpperCase() == "PRIMARY PAYEE" || d.itemData.toUpperCase() == "SECONDARY PAYEE")) {
                    tempData.push(d);
                }
                else if (this.RoleCode == "DESTINATION" && (d.itemData.toUpperCase() == "DESTINATION" || d.itemData.toUpperCase() == "PRIMARY PAYEE" || d.itemData.toUpperCase() == "SECONDARY PAYEE" || d.itemData.toUpperCase() == "BENEFICIARY")) {
                    tempData.push(d);
                }
                else if (this.RoleCode == d.itemData) {
                    tempData.push(d);
                }
            });
            this.stakeholderRolesData = tempData;
            this.entity.stakeHolderRoleId = this.getItemValueFromContainer(this.stakeholderRolesData, this.RoleCode == "PAYEE" ? "PRIMARY PAYEE" : this.RoleCode);
            this.localvariables.selectedStakeHolderRole = this.RoleCode == "PAYEE" ? "PRIMARY PAYEE" : this.RoleCode;
        }
        else
            this.stakeholderRolesData = result.json();
    }

    onTaxTypeChange(value) {
        this.entity.taxIndicator = value;
        this.localvariables.selectedTaxIndicator = (value !== '' && this.taxTypeIdData !== null && this.taxTypeIdData.length > 0) ? this.taxTypeIdData.find(i => i.itemValue === value).itemData : '';
    }

    onStakeholderRoleChange(value) {
        this.entity.stakeHolderRoleId = value;
        this.localvariables.selectedStakeHolderRole = (value !== '' && this.stakeholderRolesData !== null && this.stakeholderRolesData.length > 0) ? this.stakeholderRolesData.find(i => i.itemValue === value).itemData : '';
    }

    searchStakeHolder(searchModel): void {
        this.isLoading = true;
        if (this.preservesearchcontext == true)
            localStorage.setItem(this.localStorageName, JSON.stringify(searchModel));
        this.fservice.SearchStakeHolder(searchModel).subscribe(result => {
            if (result.json().message.status) {
                this.GridResult = result.json().entityList;
                this.preLoadGridData();
                this.loadData();
                if (this.searchModel.indicator == 1)
                    this.columns = stakeHolderMasterModel;
                else
                    this.columns = stakeHolderRoleModel;
                this.isLoading = false;
            }
            else
                this.isLoading = false;
        },
            errData => { this.isLoading = false; });
    }


    public preLoadGridData() {
        if (this.GridResult && this.maskInd === 'true') {
            this.GridResult.forEach(item => {
                item.taxId = this.maskTaxId(item.taxId);
                item.ssn = this.maskTaxId(item.ssn);
            });
        }
    }

    onSelectrow(e) {
        if (this.checkValid(e)) {
            this.isChildComponentRowSelected = true;
            this.onselStakeholderRow.emit(e);
        }
        else
            this.showMessage(UserMessages.StakeHolderPrimaryPayeeSelectionError);
    }
    ondblClickrow(e) {
        if (this.checkValid(e)) {
            this.ondblClickStakeholderRow.emit(e);
        } else
            this.showMessage(UserMessages.StakeHolderPrimaryPayeeSelectionError);
    }

    checkValid(e) {
        if (e.dataItem.role === SystemCodeConstants.PRIMARY_PAYEE && e.dataItem.emplRecord === "99")
            return false;
        else
            return true;
    }

    public onClickSearch() {
        this.searchModel = {
            firstName: this.entity.firstName ? this.entity.firstName.trim() : null,
            middleName: this.entity.middleName ? this.entity.middleName.trim() : null,
            lastName: this.entity.lastName ? this.entity.lastName.trim() : null,
            corporateName: this.entity.corporateName ? this.entity.corporateName.trim() : null,
            type: this.entity.stakeHolderRoleId,
            taxId: this.entity.taxId,
            taxIndicator: this.entity.taxIndicator,
            emplClassId: this.entity.emplClassId,
            sapVendorId: this.entity.sapVendorId,
            indicator: this.entity.indicator,
            caller: this.calledFrom
        };

        if (!this.entity.firstName && !this.entity.middleName && !this.entity.lastName
            && !this.entity.corporateName && !this.entity.taxId && !this.entity.emplClassId
            && !this.entity.sapVendorId) {
            this.showToastrMessage(UserMessages.StakeholderSearchError, '', ToasterType.Info);
            return;
        }
        else {
            this.isChildComponentRowSelected = false;
            this.searchStakeHolder(this.searchModel);
        }
    }

    onMasterRadioClick(event) {
        this.entity.indicator = event.currentTarget.value;
        if (this.entity.indicator === StakeHolderRole.Master) {
            this.localvariables.isHolderDisabled = true;
            this.entity.stakeHolderRoleId = null;
            this.localvariables.selectedStakeHolderRole = 'ALL'
        }
        else
            this.localvariables.isHolderDisabled = false;
    }

    public onClickClear() {
        this.entity.firstName = null;
        this.entity.middleName = null;
        this.entity.lastName = null;
        this.entity.corporateName = null;
        this.entity.taxId = null;
        this.entity.emplClassId = null;
        this.entity.sapVendorId = null;
        this.localvariables.selectedTaxIndicator = this.getFirstItemDataFromContainer(this.taxTypeIdData);
        this.entity.taxIndicator = this.getFirstItemValueFromContainer(this.taxTypeIdData);
        this.entity.stakeHolderRoleId = this.getFirstItemValueFromContainer(this.stakeholderRolesData);;
        this.localvariables.selectedStakeHolderRole = this.getFirstItemDataFromContainer(this.stakeholderRolesData);
        this.gridData = null;
        this.GridResult = null;
        if (this.globalSettings.selectedModuleAppIdFromLandingPage == ApplicationId.RESIDUALS)
            localStorage.removeItem(this.localStorageName);
        setTimeout(() => { this.setFocusAfterValidation('stkFirstName', 'HTML') });
    }
}
export class Entity {
    stakeHolderId: number;
    stakeHolderRoleId: number;
    stakeHolderRoleCode: string
    firstName: string;
    middleName: string;
    lastName: string;
    corporateName: string;
    type: string;
    taxId: string;
    taxIndicator: number;
    productId: string;
    emplClassId: string;
    sapVendorId: string;
    indicator: number;
    caller: string;
}
export class LocalVariables {
    selectedTaxIndicator: string; selectedStakeHolderRole: string = "ALL"; isHolderDisabled: boolean;
}
export const stakeHolderMasterModel = [
    {
        field: 'stakeHolderId',
        title: 'StakeHolder Id',
        hidden: true,
        filterable: false
    },
    {
        field: 'stakeHolderRoleCode',
        title: 'StakeHolder role Id',
        hidden: true,
        filterable: false
    },
    {
        field: 'name',
        title: 'Name',
        width: 100,
        filterable: true
    },
    {
        field: 'role',
        title: 'Role',
        width: 100,
        filterable: true
    },
    {
        field: 'taxId',
        title: 'Tax',
        width: 80,
        filterable: true
    },
    {
        field: 'emplClass',
        title: 'Empl Class',
        width: 50,
        filterable: true
    }, {
        field: 'emplClassId',
        title: 'Empl Id',
        width: 70,
        filterable: true
    }, {
        field: 'ssn',
        title: 'SSN',
        width: 80,
        filterable: true
    },
    {
        field: 'vendorId',
        title: 'GEAC VendorID',
        width: 80,
        filterable: true
    }, {
        field: 'emplRecord',
        title: 'Empl Rec',
        width: 80,
        filterable: true
    }, {
        field: 'sapVendorId',
        title: 'SAP VendorID',
        width: 80,
        filterable: true
    }
];
export const stakeHolderRoleModel = [
    {
        field: 'stakeHolderId',
        title: 'StakeHolder Id',
        hidden: true,
        filterable: false
    },
    {
        field: 'stakeHolderRoleCode',
        title: 'StakeHolder role Id',
        hidden: true,
        filterable: false
    },
    {
        field: 'name',
        title: 'Name',
        width: 100,
        filterable: true
    },
    {
        field: 'commonCode',
        title: 'Role',
        width: 100,
        filterable: true
    },
    {
        field: 'taxId',
        title: 'Tax',
        width: 80,
        filterable: true
    },
    {
        field: 'emplClass',
        title: 'Empl Class',
        width: 50,
        filterable: true
    }, {
        field: 'emplClassId',
        title: 'Empl Id',
        width: 70,
        filterable: true
    }, {
        field: 'ssn',
        title: 'SSN',
        width: 80,
        filterable: true
    },
    {
        field: 'vendorId',
        title: 'GEAC VendorID',
        width: 80,
        filterable: true
    }, {
        field: 'emplRecord',
        title: 'Empl Rec',
        width: 80,
        filterable: true
    }, {
        field: 'sapVendorId',
        title: 'SAP VendorID',
        width: 80,
        filterable: true
    }
];