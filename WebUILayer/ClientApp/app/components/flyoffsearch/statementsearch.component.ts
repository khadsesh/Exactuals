import { Component, Input, Output, AfterViewInit, EventEmitter, ViewEncapsulation, NgZone, ViewContainerRef, Router, Renderer2 } from '../angular.component';
import { ToastsManager, ToastOptions } from 'ng2-toastr/ng2-toastr';
import { BaseComponent, ItemData } from '../common/base.component';
import { UserMessages, ToasterType, ApiActionName } from '../common/constants';
import { ParisDBService, AuthenticationService, AutocompleteService, FlyOffSearchService } from '../../../providers/providers.component';
import { DialogService } from "../kendo.component";
import { forkJoin } from "rxjs/observable/forkJoin";

@Component({
    selector: 'statementsearch',
    template: require('./statementsearch.component.html'),
    host: {
        '(window:resize)': 'onWindowResize($event)'
    }
})

export class StatementSearchComponent extends BaseComponent {
    private tempFlyoffRow: any;
    private flyOffMode: string = '';
    private autoDataSource: AutoDataSource;
    public columns = searchGridModel;
    public gridConfig = this.config;
    @Output('ondblClickRow')
    ondblClickRow = new EventEmitter<any>();
    @Output('onselRow')
    onselRow = new EventEmitter<any>();

    constructor(public fservice: FlyOffSearchService, public autoservice: AutocompleteService, public aservice: AuthenticationService, public _router: Router, private zone: NgZone, _message: DialogService, public toastr: ToastsManager, vcr: ViewContainerRef, public toastrOptions: ToastOptions, service: ParisDBService, private render: Renderer2) {
        super(_router, aservice, _message, toastr, vcr, toastrOptions, service);
        this.isLoading = true;
        this.entity = new Entity();
        this.autoDataSource = new AutoDataSource();
        this.GridResult = new Array<Entity>();
    }

    ngOnInit() {
        this.fillAutocomplete();
    }

    private fillAutocomplete() {
        forkJoin([
            this.autoservice.GetListItemData({ ItemData: 'DEPT', ItemValue: 1 }, ApiActionName.GetSystemCodeListCommonCode),
            this.autoservice.GetListItemData({ ItemData: 'PART_JOB_CATEGORY', ItemValue: 1 }, ApiActionName.GetMarketSystemCodeDescriptionList),
            this.autoservice.GetListItemData({ ItemData: 'DEAL_TYPE', ItemValue: 1 }, ApiActionName.GetMarketSystemCodeDescriptionList)
        ]
        ).subscribe(results => {
            this.autoDataSource.participationDepartment = results[0].json();
            this.autoDataSource.jobCategory = results[1].json();
            this.autoDataSource.dealType = results[2].json();
            this.autoDataSource.statementType = results[2].json();
            let selectedContractGroup = localStorage.getItem("selectedContractGroup") ? JSON.parse(localStorage.getItem("selectedContractGroup")) : null;
            this.entity.contractGroupDescription = selectedContractGroup ? selectedContractGroup.contractGroupName : null;
            this.getInputfocusElem();
            this.isLoading = false;
        }, errData => { this.isLoading = false });
    }

    onWindowResize(event) {
        this.resizeFlyOffSearch(20, this.render);
    }

    ngAfterViewInit() {
        this.resizeFlyOffSearch(20, this.render);
    }


    private openFlyoffSearch(mode) {
        this.flyOffMode = mode;
    }

    public postClearFlyOffSearch(source) {
        this.entity.stakeholderRoleId = null;
        this.entity.stakeholderName = null;
    }

    private onClickflyoff(e) {
        this.tempFlyoffRow = e;
    }

    private ondblClickflyoff(e) {
        this.entity.stakeholderRoleId = e.dataItem.stakeHolderRoleId;
        this.entity.stakeholderName = e.dataItem.name;
        this.getInputfocusElem();
        this.closeSearch();
    }

    private closeSearch() {
        this.flyOffMode = "";
        this.tempFlyoffRow = null;
    }

    private onFlyOffOk() {
        if (!this.tempFlyoffRow) {
            this.showMessage(UserMessages.okselectRecord);
            return;
        }
        this.ondblClickflyoff(this.tempFlyoffRow);
    }

    onSelectrow(e) {
        this.onselRow.emit(e);
    }

    ondblClickrow(e) {
        this.ondblClickRow.emit(e);
    }

    private onParticipationDepartmentChange(value) {
        this.entity.participantDepartmentCode = value ? value : null;
        this.entity.participantDepartmentCodeData = this.getItemDataFromContainer(this.autoDataSource.participationDepartment, value);
    }

    private onJobCategoryChange(value) {
        this.entity.jobCategoryCode = value ? value : null;
        this.entity.jobCategoryCodeData = this.getItemDataFromContainer(this.autoDataSource.jobCategory, value);
    }

    private onDealTypeChange(value) {
        this.entity.dealTypeCode = value ? value : null;
        this.entity.dealTypeCodeData = this.getItemDataFromContainer(this.autoDataSource.dealType, value);
    }

    private onStatementTypeChange(value) {
        this.entity.statementTypeCode = value ? value : null;
        this.entity.statementTypeCodeData = this.getItemDataFromContainer(this.autoDataSource.statementType, value);
    }

    public searchStmt(): void {
        this.isLoading = true;
        this.fservice.SearchData(this.entity, "SearchStatement").subscribe(result => {
            if (result.json().message.status) {
                this.GridResult = result.json().entityList;
                this.loadData();
            }
            else
                this.showToastrMessage(UserMessages.StakeholderAddressSelectionError, '', ToasterType.Info);
            this.isLoading = false;
        },
            errData => { this.isLoading = false; });
    }

    public onClickSearch() {
        this.isChildComponentRowSelected = false;
        this.searchStmt();
    }

    public onChangeContractGroup(value) {
        this.entity.contractGroupDescription = value;
    }

    public onFilterContractGroup(value) {
        if (value.trim().length >= 2) {
            this.entity.contractGroupDescription = value.trim();
            this.getContractGroupList();
        }
    }

    private getContractGroupList() {
        this.autoservice.GetListItemData({ itemData: this.entity.contractGroupDescription }, ApiActionName.GetPrintStmtContractGroupList).subscribe(result => {
            this.autoDataSource.contractGroupList = result.json();
        }, errData => { this.isLoading = false; });
    }
}

class Entity {
    stakeholderName: string;
    stakeholderRoleId: number;
    jobCategoryCode: number;
    dealTypeCode: number;
    statementTypeCode: number;
    participantDepartmentCode: number;
    contractGroupDescription: string;
    contractNumberDescription: string;

    jobCategoryCodeData: string;
    dealTypeCodeData: string;
    statementmtTypeCodeData: string;
    participantDepartmentCodeData: string;
}

const searchGridModel = [
    { field: 'obligationNumber', title: 'Obligation Number', width: 100, filterable: true },
    { field: 'contractGroupDescription', title: 'Group', width: 100, filterable: true },
    { field: 'stakeholderName', title: 'Participant', width: 100, filterable: true },
];

class AutoDataSource {
    participationDepartment: Array<ItemData>;
    jobCategory: Array<ItemData>;
    dealType: Array<ItemData>;
    statementType: Array<ItemData>;
    contractGroupList: Array<ItemData>;
}
