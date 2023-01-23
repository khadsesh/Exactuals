import { Component, ViewContainerRef, Router, ViewChild } from '../../angular.component';
import { DialogService } from '../../kendo.component';
import { BaseComponent, ItemData } from '../../common/base.component';
import { ParisDBService, AuthenticationService, AutocompleteService } from '../../../../providers/providers.component';
import { GlobalSettings } from '../../../config/global-settings';
import { ToastsManager, ToastOptions } from 'ng2-toastr/ng2-toastr';
import { ApiActionName } from '../../common/constants';
import { forkJoin } from "rxjs/observable/forkJoin";
import { MinimumsMenuResComponent } from './minimumsmenures.component';

@Component({
    selector: 'minimums-contracttypelist',
    templateUrl: './minimumscontracttypelist.component.html',
    host: { '(window:resize)': 'onWindowResize($event)' }
})

export class MinimumsContractTypeListComponent extends BaseComponent {
    public jobCategoryList: Array<ItemData>;
    public contractTypeList: Array<ItemData>;
    public guildList: Array<ItemData>;
    @ViewChild(MinimumsMenuResComponent) minimumsMenuComponent;
    public selectedMenuValue: any;

    constructor(public _router: Router, public aservice: AuthenticationService, public _message: DialogService, public toastr: ToastsManager, public vcr: ViewContainerRef, public toastrOptions: ToastOptions, private globalSettings: GlobalSettings, public service: ParisDBService, public autoService: AutocompleteService) {
        super(_router, aservice, _message, toastr, vcr, toastrOptions, service);
        this.isLoading = true;
        this.entity = new Entity();
        this.selectedMenuValue = { itemData: "Contract Type List", itemValue: "/residuals/rules/minimums-contract-type-list" };
    }

    ngOnInit() {
        this.setWindowAccessId(this.globalSettings);
        this.SetSpliterHeight(window.innerHeight);
        this.fillAutoCompleteAndGrid();
    }

    ngDoCheck() {
        this.config.height = this.setGridViewHeight(50);
    }

    private fillAutoCompleteAndGrid() {
        this.searchModel = localStorage.getItem("selectedGuild") ? JSON.parse(localStorage.getItem("selectedGuild")) : null;
        forkJoin([this.autoService.GetListItemData({ ItemData: this.searchModel.contractVersionId }, ApiActionName.GetRulesMinimumsMenuList),
        this.autoService.GetListItemData({}, ApiActionName.GetGuildList),
        this.autoService.GetListItemData({ ItemData: "RES_JOB_CATEGORY" }, ApiActionName.GetSystemCodeListCommonCode),
        this.autoService.GetListItemData({ ItemData: "SAG_CONTRACT_TYPE" }, ApiActionName.GetSystemCodeListCommonCode)]).subscribe(results => {
            if (results[0].json()) {
                this.minimumsMenuComponent.menuData.splice(6);
                results[0].json().forEach(obj => {
                    if (obj.sort != "All" && obj.sort != "")
                        this.minimumsMenuComponent.menuData.push({ itemData: obj.itemData, itemValue: "/residuals/rules/minimums-" + obj.itemData.replace(/ /gi, '-').toLowerCase() });
                });
            }
            this.guildList = results[1].json();
            if (this.guildList) {
                let index = this.guildList.findIndex(i => i.itemData == "All");
                if (index > -1)
                    this.guildList.splice(index, 1);
            }
            this.jobCategoryList = results[2].json();
            this.contractTypeList = results[3].json();
            if (this.guildList)
                this.onChangeAutocomplete(this.guildList[0], 'guild');            
        }, errData => { this.isLoading = false });
    }

    public postonSelectGridRow(e) {
        this.getGridSelectedRecord({ TalentRoleId: e.dataItem.talentRoleId });
    }

    public postonDoubleClickGridRow(e) {
        this.getGridSelectedRecord({ TalentRoleId: e.dataItem.talentRoleId });
    }

    public postSelectedRecord() {
        this.entity.selectedJobCategoryData = this.getItemData(this.jobCategoryList, this.entity.jobCategoryCode);
        this.entity.selectedContractTypeData = this.getItemData(this.contractTypeList, this.entity.contractTypeCode);
        this.entity.guildStakeholderRoleId = this.searchModel.guildStkRoleId;
    }

    public onClickAdd() {
        this.entity = new Entity();
        this.onClickAddRecord();
    }

    public onClickSave() {
        this.entity.guildStakeholderRoleId = this.searchModel.guildStkRoleId;
        this.onClickSaveRecord(this.entity);
    }

    public postInsertUpdateGrid() {
        this.getGridData({ GuildStakeholderRoleId: this.searchModel.guildStkRoleId });
    }

    public postonDeleteGridRow() {
        this.getGridData({ GuildStakeholderRoleId: this.searchModel.guildStkRoleId });
    }

    public onChangeAutocomplete(value, source) {
        switch (source) {
            case "jobCategory":
                this.entity.jobCategoryCode = value ? value : null;
                this.entity.selectedJobCategoryData = this.getItemData(this.jobCategoryList, value);
                break;
            case "contractType":
                this.entity.contractTypeCode = value ? value : null;
                this.entity.selectedContractTypeData = this.getItemData(this.contractTypeList, value);
                break;
            case "guild":
                this.searchModel.guildStkRoleId = value.itemValue;
                this.searchModel.selectedGuildData = value;
                this.onReturn();
                this.getGridData({ GuildStakeholderRoleId: this.searchModel.guildStkRoleId });
                break;
            default: break;
        }
    }

    public closeChild() {
        this.close();
        if (this.selectedRow)
            this.onSelectGridRow(this.selectedRow);
    }

    GridModel = [{ field: 'newContractTypeCode', title: 'Contract Type Code', width: 130, filterable: true },
    { field: 'newContractTypeDescription', title: 'Contract Type Description', width: 200, filterable: true },
    { field: 'jobCategoryDescription', title: 'Theatrical Job Category', width: 160, filterable: true },
    { field: 'contractTypeDescription', title: 'Theatrical Contract Type', width: 160, filterable: true }];
}

class Entity { }