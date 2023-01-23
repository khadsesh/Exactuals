import { Component, Input, Output, AfterViewInit, EventEmitter, ViewEncapsulation, NgZone, ViewContainerRef, Renderer2 } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { InputsModule } from '@progress/kendo-angular-inputs';
import { DropDownsModule } from '@progress/kendo-angular-dropdowns';
import { GroupDescriptor, process, State } from '@progress/kendo-data-query';
import { GridModule, GridComponent, GridDataResult, DataStateChangeEvent } from '@progress/kendo-angular-grid';
import { DialogModule, DialogService } from '@progress/kendo-angular-dialog';
import { ParisDBService, AuthenticationService, AutocompleteService,FlyOffSearchService } from '../../../providers/providers.component';
import { ToastsManager, ToastOptions } from 'ng2-toastr/ng2-toastr';
import { BaseComponent, ItemData } from '../common/base.component';
import { ApiActionName } from '../common/constants';

@Component({
    selector: 'supervisorsearch',
    template: require('./supervisorsearch.component.html'),    
    host: {
        '(window:resize)': 'onWindowResize($event)'
    }
})

export class SupervisorSearchComponent extends BaseComponent {

    public deptData: any;
    public jobData: any;
    public selectedDepartmentData: ItemData;
    public selectedJobData: ItemData;
    public searchFirstName: string;
    public searchLastName: string;
    public searchActiveUser: boolean;
    public deptValue: number;
    public jobValue: number;
    public columns = securityUserSupervisorGridModel;
    public gridConfig = this.config;
    public departmentPlaceHolder = "Department Name:";
    public jobPlaceHolder = "Job Name:"
    @Output('selectedSupervisor') selectedSupervisor: { userId: string, userName: string };

    constructor(public fservice: FlyOffSearchService, public AutoService: AutocompleteService, public aservice: AuthenticationService, public _router: Router, private zone: NgZone, _message: DialogService, public toastr: ToastsManager, vcr: ViewContainerRef, public toastrOptions: ToastOptions, public service: ParisDBService, private render: Renderer2) {
        super(_router, aservice, _message, toastr, vcr, toastrOptions, service);
        this.GridResult = new Array<Entity>();
        this.selectedDepartmentData = new ItemData();
        this.selectedJobData = new ItemData();
        this.SearchSupervisor();
        this.searchDepartmentData();
        this.searchJobData();
    }

    @Output('onSelSupervisorItemRow')
    onSelSupervisorItemRow = new EventEmitter<any>();

    @Output('ondblClickSupervisorRow')
    ondblClickSupervisorRow = new EventEmitter<any>();

    ngAfterViewInit() {
        this.resizeFlyOffSearch(20, this.render);
    }

    onWindowResize(event) {
        this.resizeFlyOffSearch(20, this.render);
    }

    handleSelectionDept(value) {
        this.selectedDepartmentData.itemValue = value;
        this.deptValue = <number>value;
        this.selectedDepartmentData.itemData = this.getItemDataFromContainer(this.deptData, value);
    }

    handleSelectionJob(value) {
        this.selectedJobData.itemValue = value;
        this.jobValue = <number>value;
        this.selectedJobData.itemData = this.getItemDataFromContainer(this.jobData, value);
    }

    public SearchSupervisor(): void {
        this.isLoading = true;
        this.fservice.SearchSupervisor({ FirstName: this.searchFirstName, LastName: this.searchLastName, DepartmentId: this.selectedDepartmentData.itemValue, Active: this.searchActiveUser, JobTitleCode: this.selectedJobData.itemValue }).subscribe(result => {
            if (result.json().message.status) {
                this.GridResult = result.json().entityList;
                this.loadData();
                this.isLoading = false;
            }
        },
            errData => { this.isLoading = false; });
    }

    public processGridResultBeforeLoadData() {
        this.GridResult.forEach((d) => {
            if (d.active != 'Y')
                d.active = 'N';
        });
    }

    public searchDepartmentData(): void {
        this.AutoService.GetListItemData({ itemValue: 0, itemData: "DEPT" }, ApiActionName.GetSystemCodeList).subscribe(result => {
            this.deptData = result.json();
        }, errData => { });
    }

    public searchJobData(): void {
        this.AutoService.GetListItemData({ itemValue: 0, itemData: "JOB_TITLE" }, ApiActionName.GetSystemCodeList).subscribe(result => {
            this.jobData = result.json();
        }, errData => { });
    }

    onSelectrow(e) {
        this.isChildComponentRowSelected = true;
        this.onSelSupervisorItemRow.emit(e);
    }

    ondblClickrow(grid) {
        this.ondblClickSupervisorRow.emit(grid);
    }

    onClickSearch() {
        this.isChildComponentRowSelected = false;
        this.SearchSupervisor();
    }

}
export class Entity {
    UserName: string;
    UserId: string;
    Active: string;
    Department: string;
    CommonCode: string
    ApplicationId: number;
    RoleId: number;
    UnAssignedIndex: number;
    FirstName: string;
    LastName: string;
    MiddleName: string;
    DepartmentId: number;
    TermDate: string;
    PhonNo: string;
    emailId: string;
    SessionId: boolean;
    UserBill: number;
    MinDailyHours: number;
    JobTitleCode: number;
    ApprovalLimitAmount: number;
    BackupUser: string;
    SupervisorUserId: string;
    SkillLevelCode: number;
    SSOId: string;
    AuthorizedSigneeIndex: boolean;
    LetterTitle1: string;
    LetterTitle2: string;
    SignatureFileName: string;
    DefaultSigneeIndex: boolean;
    Flag: number;
}

export const securityUserSupervisorGridModel = [
    {
        field: 'userId',
        title: 'User Id',
        width: 100,
        filterable: true
    },
    {
        field: 'userName',
        title: 'User Name',
        width: 80,
        filterable: true
    }, {
        field: 'active',
        title: 'Active',
        width: 70,
        filterable: true
    }, {
        field: 'commonCode',
        title: 'Department',
        width: 80,
        filterable: true
    }];