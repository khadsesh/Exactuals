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
import { ApiActionName, UserMessages, ToasterType, SystemCodeConstants } from '../common/constants';
import { GlobalSettings } from '../../config/global-settings';


@Component({
    selector: 'contractsearch',
    template: require('./contractsearch.component.html'),
    host: {
        '(window:resize)': 'onWindowResize($event)'
    }

})

export class ContractSearchComponent extends BaseComponent {

    public columns = contractSearchGridModel;
    public gridConfig = this.config;
    public searchModel: any;
    public selectedRoles: any;
    private isOpenedSearch: boolean = false;
    private isStakeHolderOpenSearch: boolean = false;
    private screenId: number = 1;
    private localvariables: LocalVariables;

    private participationDeptData: Array<{ itemValue: number, itemData: string }>;
    private groupTypeData: Array<{ itemValue: number, itemData: string }>;
    private jobCategoryData: Array<{ itemValue: number, itemData: string }>;
    private rolesData: Array<{ itemValue: number, itemData: string }> =
        [{ itemValue: 0, itemData: 'Participant' },
        { itemValue: 1, itemData: 'FSO' },
        { itemValue: 2, itemData: 'Payee' },
        { itemValue: 3, itemData: 'CC' },
        { itemValue: 4, itemData: 'Company' },
        { itemValue: 5, itemData: 'Destination' },
        { itemValue: 6, itemData: 'Beneficiary' },
        { itemValue: 7, itemData: 'Secondary Payee' }
        ];
    public contractGroupList: Array<{ itemValue: number, itemData: string }>;

    @Output('ondblClickContractRow')
    ondblClickContractRow = new EventEmitter<any>();

    @Output('onselContractRow')
    onselContractRow = new EventEmitter<any>();

    constructor(public fservice: FlyOffSearchService, public AutoService: AutocompleteService,
        public aservice: AuthenticationService, public _router: Router,
        private zone: NgZone, _message: DialogService, public toastr: ToastsManager, vcr:
            ViewContainerRef, public toastrOptions: ToastOptions, private globalSettings: GlobalSettings, public service: ParisDBService, private render: Renderer2) {
        super(_router, aservice, _message, toastr, vcr, toastrOptions, service);
        this.entity = new Entity();
        this.GridResult = new Array<Entity>();
        this.localvariables = new LocalVariables();
        this.fillAutoComplete();
    }

    onWindowResize(event) {
        this.resizeFlyOffSearch(20, this.render);
    }


    ngOnInit() {
        this.entity.stakeHolderId = this.globalSettings.mySelections.StakeHolderId;
        this.entity.stakeHolderRoleId = this.globalSettings.mySelections.StakeHolderRoleId;
    }

    ngAfterViewInit() {
        this.resizeFlyOffSearch(20, this.render);
    }

    fillAutoComplete() {
        this.getParticipationDeptData();
        this.getGroupTypeData();
        this.getJobCategoryData();
    }

    onParticipationDeptChange(value) {
        this.entity.participantDeptId = value;
        this.localvariables.selectedParticipantName = (value !== '' && this.participationDeptData !== null && this.participationDeptData.length > 0) ? this.participationDeptData.find(i => i.itemValue === value).itemData : '';

    }

    onGroupTypeChange(value) {
        this.entity.groupTypeId = value;
        this.localvariables.selectedGroupName = (value !== '' && this.groupTypeData !== null && this.groupTypeData.length > 0) ? this.groupTypeData.find(i => i.itemValue === value).itemData : '';
    }

    onJobCategoryChange(value) {
        this.entity.jobCategoryId = value;
        this.localvariables.selectedJobCategoryName = (value !== '' && this.jobCategoryData !== null && this.jobCategoryData.length > 0) ? this.jobCategoryData.find(i => i.itemValue === value).itemData : '';
    }

    searchContract(searchModel): void {
        this.isLoading = true;
        this.fservice.SearchContract(searchModel).subscribe(result => {
            if (result.json().message.status) {
                this.GridResult = result.json().entityList;
                this.loadData();
                this.isLoading = false;
            }
            else
                this.isLoading = false;
        },
            errData => { this.isLoading = false; });
    }

    getParticipationDeptData(): void {
        this.searchModel = { itemValue: 1, itemData: SystemCodeConstants.DEPT };
        this.AutoService.GetListItemData(this.searchModel, ApiActionName.GetMktSystemCodeList).subscribe(result => {
            this.participationDeptData = result.json();
        }, errData => { });
    }

    getGroupTypeData(): void {
        this.searchModel = {
            itemValue: 1, itemData: SystemCodeConstants.PART_GROUP_TYPE
        };
        this.AutoService.GetListItemData(this.searchModel, ApiActionName.GetMktSystemCodeList).subscribe(result => {
            this.groupTypeData = result.json();
        }, errData => { });
    }

    getJobCategoryData(): void {
        this.searchModel = { itemValue: 1, itemData: SystemCodeConstants.PART_JOB_CATEGORY };
        this.AutoService.GetListItemData(this.searchModel, ApiActionName.GetMktSystemCodeList).subscribe(result => {
            this.jobCategoryData = result.json();
        }, errData => { });
    }

    onSelectrow(e) {
        this.isChildComponentRowSelected = true;
        this.onselContractRow.emit(e);
    }

    ondblClickrow(e) {
        this.ondblClickContractRow.emit(e);
    }

    public onClickSearch() {
        this.searchModel = {
            participantDeptId: this.entity.participantDeptId,
            contractGroupName: this.entity.contractGroupName,
            stakeHolderRoleId: this.entity.stakeHolderRoleId,
            selectedRoles: this.selectedRoles,
            jobCategoryId: this.entity.jobCategoryId,
            groupTypeId: this.entity.groupTypeId
        }
        if ((this.entity.contractGroupName === null || this.entity.contractGroupName === undefined) &&
            (this.entity.stakeHolderName === null || this.entity.stakeHolderName === undefined)) {
            this.showMessage(UserMessages.ContractSearchError);
            return;
        }
        if ((this.selectedRoles !== null && this.selectedRoles !== '' && this.selectedRoles !== undefined) &&
            (this.entity.stakeHolderName === null || this.entity.stakeHolderName === undefined)) {
            this.showMessage(UserMessages.ContractSearchStakeHolderError);
            return;
        }
        this.isChildComponentRowSelected = false;
        this.searchContract(this.searchModel);
    }

    onRoleChange(value) {
        this.selectedRoles = "";
        for (let role of value)
            this.selectedRoles = this.selectedRoles + <string>role.itemValue + ",";
        this.selectedRoles = this.selectedRoles.replace(/,\s*$/, "");
    }

    public openStakeholderFlyoffSearch() {
        this.isOpenedSearch = true;
        this.isStakeHolderOpenSearch = true;
    }

    public closeSearch() {
        this.isOpenedSearch = false;
        this.isStakeHolderOpenSearch = false;
    }

    ondblClickStakeHolder(e) {
        this.assignStakeHolderEntity(e);
        this.getInputfocusElem();
        this.closeSearch();
    }

    selectStakeHolder(e) {
        this.assignStakeHolderEntity(e);
    }

    assignStakeHolderEntity(e) {
        this.entity.stakeHolderId = e.dataItem.stakeHolderId;
        this.entity.stakeHolderRoleId = e.dataItem.stakeHolderRoleId;
        this.entity.stakeHolderName = e.dataItem.name;
    }

    selectSearchStakeHolder() {
        this.getInputfocusElem();
        this.closeSearch();
    }

    onStakeHolderChange(value) {
        this.entity.stakeHolderId = value === '' ? null : value;
        this.entity.stakeHolderRoleId = value === '' ? null : value;
        this.entity.stakeHolderName = value === '' ? null : value;
    }

    public postClearFlyOffSearch(source) {
        this.entity.stakeHolderId = null;
        this.entity.stakeHolderRoleId = null;
        this.entity.stakeHolderName = null;
    }

    public onChangeContractGroup(value) {
        this.entity.contractGroupName = value;
    }

    public onFilterContractGroup(value) {
        if (value.trim().length >= 2) {
            this.entity.contractGroupName = value.trim();
            this.getContractGroupList();
        }
    }

    private getContractGroupList() {
        this.AutoService.GetListItemData({ itemData: this.entity.contractGroupName }, ApiActionName.GetPrintStmtContractGroupList).subscribe(result => {
            this.contractGroupList = result.json();
        }, errData => { this.isLoading = false; });
    }
}
export class Entity {
    participantDeptId: number;
    contractGroupId: number;
    contractGroupName: string;
    stakeHolderRoleId: number;
    jobCategoryId: number;
    jobCategoryName: string;
    stakeHolderId: number;
    stakeHolderName: string;
    groupTypeId: number;
    groupTypeName: string;
    contractId: number;
    contractName: string;

}
export class LocalVariables {

    selectedParticipantName: string; selectedJobCategoryName: string;
    selectedGroupName: string;
}
export const contractSearchGridModel = [
    {
        field: 'contractGroupId',
        title: 'Group Id',
        hidden: true,
        filterable: false
    },
    {
        field: 'contractId',
        title: 'Contract Id',
        hidden: true,
        filterable: false
    },
    {
        field: 'participantDeptId',
        title: 'Part dept cd',
        hidden: true,
        filterable: false
    },
    {
        field: 'contractNumber',
        title: 'Contract Nbr',
        width: 100,
        filterable: true
    },
    {
        field: 'contractGroupName',
        title: 'Group',
        width: 80,
        filterable: true
    }, {
        field: 'stakeHolderName',
        title: 'Stakeholder',
        width: 70,
        filterable: true
    }, {
        field: 'roleType',
        title: 'Role',
        width: 80,
        filterable: true
    }
];