import { Component, ViewContainerRef, Router, ViewChild, NgZone, Renderer2 } from '../../angular.component';
import { DialogService, GridDataResult, DataStateChangeEvent, process, State } from '../../kendo.component';
import { BaseComponent, ItemData, ItemDataInteger } from '../../common/base.component';
import { ParisDBService, AuthenticationService, AutocompleteService, FlyOffSearchService, GlobalProdSearch } from '../../../../providers/providers.component';
import { GlobalSettings } from '../../../config/global-settings';
import { ToastsManager, ToastOptions } from 'ng2-toastr/ng2-toastr';
import { ActionFlags, ToasterType, ApiActionName, UserMessages } from '../../common/constants';
import { MinusSignToParens } from '../../common/custompipe';
import { forkJoin } from 'rxjs/observable/forkJoin';


@Component({
    selector: 'asr-exceptions',
    templateUrl: './asrexceptions.component.html',
    host: { '(window:resize)': 'onWindowResize($event)' }
})

export class ASRExceptionsComponent extends BaseComponent {
    private autoDataSource: AutoDataSource;
    private isOpenedSearch: boolean = false;
    private isStakeHolderOpenSearch: boolean = false;

    constructor(public _router: Router
        , public aservice: AuthenticationService
        , public _message: DialogService
        , public toastr: ToastsManager
        , public vcr: ViewContainerRef
        , public toastrOptions: ToastOptions
        , public service: ParisDBService
        , private globalSettings: GlobalSettings
        , private zone: NgZone
        , private autoservice: AutocompleteService
        , public renderer: Renderer2) {
        super(_router, aservice, _message, toastr, vcr, toastrOptions, service);
        this.isLoading = true;
        this.autoDataSource = new AutoDataSource();
        this.searchModel = new SearchModel();
        this.entity = new Entity();
    }

    ngOnInit() {
        this.setWindowAccessId(this.globalSettings);
        this.SetSpliterHeight(window.innerHeight);
        this.setSearchModel();
        this.fillAutoComplete();
        this.getGridData({});
    }

    ngDoCheck() {
        this.zone.runOutsideAngular(() => {
            this.config.height = this.setGridViewHeight(50);
        });
    }

    private setSearchModel() {

    }

    private fillAutoComplete() {
        this.autoDataSource = new AutoDataSource();
        this.isLoading = true;

        this.autoservice.GetListItemData({}, ApiActionName.GetASRRulesList).subscribe(result => {
            this.autoDataSource.asrRulesList = result.json();
        }, errData => {
            this.isLoading = false;
            this.setButtonPanelAccess(true, true, true);
        });
    }

    public onFilterContractGroup(value) {
        if (value.trim().length >= 2) {
            this.searchModel.contractGroupName = value.trim();

            this.autoservice.GetListItemData({ itemData: this.searchModel.contractGroupName }, ApiActionName.GetASRContractGroupList).subscribe(result => {
                this.autoDataSource.contractGroupList = result.json();
            }, errData => {
                this.isLoading = false;
            });
        }
    }

    public onChangeContractGroup(value) {
        this.autoDataSource.participantList = null;
        this.autoDataSource.participantList = [];
        this.searchModel.participantId = null;
        this.searchModel.participantName = null;

        this.searchModel.groupId = value ? value : null;
        this.searchModel.contractGroupName = this.getItemData(this.autoDataSource.contractGroupList, value, null);

        this.autoservice.GetListItemData({ itemData: this.searchModel.groupId }, ApiActionName.GetASRContractGroupParticipantList).subscribe(result => {
            this.autoDataSource.participantList.push({ itemValue: null, itemData: 'All' });

            let participantData = result.json();

            participantData.forEach((participant) => {
                this.autoDataSource.participantList.push(participant);
            });

        }, errData => {
            this.isLoading = false;
        });
    }

    public onFilterContractGroupCRUD(value) {
        if (value.trim().length >= 2) {

            this.autoservice.GetListItemData({ itemData: value.trim() }, ApiActionName.GetASRContractGroupList).subscribe(result => {
                this.autoDataSource.contractGroupListCRUD = result.json();
            }, errData => {
                this.isLoading = false;
            });
        }
    }

    public onChangeContractGroupCRUD(value) {
        this.autoDataSource.participantListCRUD = null;
        this.autoDataSource.participantListCRUD = [];
        this.entity.participantId = null;
        this.entity.participantName = null;

        this.entity.groupId = value ? value : null;
        this.entity.contractGroupDesc = this.getItemData(this.autoDataSource.contractGroupListCRUD, value, null);

        this.autoservice.GetListItemData({ itemData: this.entity.groupId }, ApiActionName.GetASRContractGroupParticipantList).subscribe(result => {
            this.autoDataSource.participantListCRUD.push({ itemValue: null, itemData: 'All' });

            let participantData = result.json();

            participantData.forEach((participant) => {
                this.autoDataSource.participantListCRUD.push(participant);
            });
        }, errData => {
            this.isLoading = false;
        });
    }

    public onChangeParticipant(value) {
        this.searchModel.participantId = value ? value : null;
        this.searchModel.participantName = this.getItemData(this.autoDataSource.participantList, value, null);
    }

    public onChangeParticipantCRUD(value) {
        this.entity.participantId = value ? value : null;
        this.entity.participantName = this.getItemData(this.autoDataSource.participantListCRUD, value, null);
    }

    public onChangeASRRule(value) {
        this.searchModel.ruleId = value ? value : null;
        this.searchModel.ruleNumberDescription = this.getItemData(this.autoDataSource.asrRulesList, value, null);
        console.log(this.searchModel);
    }

    public onChangeASRRuleCRUD(value) {
        this.entity.ruleId = value ? value : null;
        this.entity.ruleNumberDescription = this.getItemData(this.autoDataSource.asrRulesList, value, null);
    }

    public openStakeholderFlyoffSearch() {
        this.isOpenedSearch = true;
        this.isStakeHolderOpenSearch = true;
    }

    public onStakeHolderChange(value) {
        this.searchModel.stakeHolderId = value === '' ? null : value;
        this.searchModel.stakeHolderRoleId = value === '' ? null : value;
        this.searchModel.stakeHolderName = value === '' ? null : value;
    }

    public postClearFlyOffSearch(source) {
        this.searchModel.stakeHolderId = null;
        this.searchModel.stakeHolderRoleId = null;
        this.searchModel.stakeHolderName = null;
    }

    public closeSearch() {
        this.isOpenedSearch = false;
        this.isStakeHolderOpenSearch = false;
    }

    public ondblClickStakeHolder(e) {
        this.assignStakeHolderEntity(e);
        this.getInputfocusElem();
        this.closeSearch();
    }

    public selectStakeHolder(e) {
        this.assignStakeHolderEntity(e);
    }

    public assignStakeHolderEntity(e) {
        this.searchModel.stakeHolderId = e.dataItem.stakeHolderId;
        this.searchModel.stakeHolderRoleId = e.dataItem.stakeHolderRoleId;
        this.searchModel.stakeHolderName = e.dataItem.name;
    }

    public selectSearchStakeHolder() {
        this.getInputfocusElem();
        this.closeSearch();
    }

    public onClickSearch() {
        if (this.validateSearch()) {
            this.getGridData(this.searchModel);
        }
    }

    private validateSearch() {
        return true;
    }

    public processGridResultBeforeLoadData() {
        if (this.GridResult) {
            this.GridResult.forEach((d) => {
                if (d.participantId == null) {
                    d.participantName = 'All';
                }
            });
        }
    }

    public getParticipantValue(entity: Entity): string {
        let pName: string = null;

        if (entity && this.mode == 'Edit') {
            if (entity.participantId) {
                pName = entity.participantName;
            }
            else {
                pName = 'All';
            }
        }

        return pName;
    }

    public postonSelectGridRow(e) {
        this.getGridSelectedRecord({ ruleExceptionId: e.dataItem.ruleExceptionId });
    }

    private onClickReset() {
        this.onClickResetSearch(this.globalSettings, this.renderer);
        this.entity = new Entity();
        this.searchModel = new SearchModel();
        localStorage.removeItem("");
    }

    private resetContainers() {
        this.entity = new Entity();
        this.searchModel = new SearchModel();
    }

    private onClickAdd() {
        this.resetContainers();
        this.onClickAddRecord();
    }

    private onClickUpdate() {
        this.onClickUpdateRecord();
    }

    public postclickUpdateRecord() {
        this.autoservice.GetListItemData({ itemData: this.entity.contractGroupDesc }, ApiActionName.GetASRContractGroupList).subscribe(result => {
            this.autoDataSource.contractGroupListCRUD = result.json();
        }, errData => {
            this.isLoading = false;
        });

        this.autoservice.GetListItemData({ itemData: this.entity.groupId }, ApiActionName.GetASRContractGroupParticipantList).subscribe(result => {
            this.autoDataSource.participantListCRUD.push({ itemValue: null, itemData: 'All' });

            let participantData = result.json();

            participantData.forEach((participant) => {
                this.autoDataSource.participantListCRUD.push(participant);
            });
        }, errData => {
            this.isLoading = false;
        });
    }

    private onClickDelete() {
        this.onClickDeleteRecord("Are you sure you want to delete the selected record(s)?");
    }

    public postonDeleteGridRow() {
        this.getGridData({});
    }

    validateExceptions() {
        if (!this.entity.groupId || !this.entity.ruleId) {
            return false;
        }

        return true;
    }

    onClickSave() {
        this.onClickSaveRecord(this.entity);
    }

    public postInsertUpdateGrid() {
        this.getGridData({});
    }

    public postInsertUpdateFailGrid() {
        this.getGridData({});
    }

    closeChild() {
        this.close();

        if (this.selectedRow) {
            this.onSelectGridRow(this.selectedRow);
        }
    }

    onClickHistoricalException() {
        this.isLoading = true;

        this.service.GetData(this.searchModel, this.controllerName, "GetHistoricalASRExceptions").subscribe((result) => {
            if (result.json().message.status) {
                this.GridResult = result.json().entityList;
                this.downLoadFile("asr_exception_historical_data.xlsx", "PARISDownloads");
                this.loadData();
            }
            else {
                this.showMessage(result.json().message.lastUserMessage, UserMessages.showMessageTitle, result.json().message.errorSource ? result.json().message.userMessages : null, result.json().message.errorSource ? true : false);
                this.loadData();
            }

            this.isLoading = false;
        }, errData => {
            this.isLoading = false
        });
    }

    GridModel = [
        { field: 'ruleExceptionId', title: 'ruleExceptionId', width: 10, filterable: true, hidden: true },
        { field: 'groupId', title: 'groupId', width: 10, filterable: false, hidden: true },
        { field: 'contractGroup', title: 'Contract Group', width: 100, filterable: true },
        { field: 'contractGroupDesc', title: 'Contract Group Desc', width: 200, filterable: true },
        { field: 'participantId', title: 'ParticipantId', width: 10, filterable: false, hidden: true },
        { field: 'participantName', title: 'Participant', width: 200, filterable: true },
        { field: 'ruleId', title: 'ruleId', width: 10, filterable: false, hidden: true },
        { field: 'ruleNumber', title: 'Rule', width: 50, filterable: true },
        { field: 'ruleDescription', title: 'Exception Description', width: 300, filterable: true, template: '<div [innerHtml]="dataItem.ruleDescription"></div>' },
    ]
}

class SearchModel {
    groupId: number;
    contractGroupName: string;
    participantId: number;
    participantName: string;
    ruleId: number;
    ruleNumber: string;
    ruleNumberDescription: string;
    stakeHolderId: number;
    stakeHolderRoleId: number;
    stakeHolderName: string;
}

class Entity {
    ruleExceptionId: number;
    groupId: number;
    contractGroup: string;
    contractGroupDesc: string;
    participantId: number;
    participantName: string;
    ruleId: number;
    ruleNumber: string;
    ruleDescription: string;
    ruleNumberDescription: string;
}

class AutoDataSource {
    contractGroupList: Array<ItemData> = [];
    participantList: Array<ItemData> = [];
    asrRulesList: Array<ItemData> = [];

    contractGroupListCRUD: Array<ItemData> = [];
    participantListCRUD: Array<ItemData> = [];
}


