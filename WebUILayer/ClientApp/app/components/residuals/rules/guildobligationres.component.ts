import { Component, ViewContainerRef, Router, ViewChild, NgZone } from '../../angular.component';
import { BaseComponent, ItemData } from '../../common/base.component';
import { ParisDBService, AuthenticationService, AutocompleteService } from '../../../../providers/providers.component';
import { GlobalSettings } from '../../../config/global-settings';
import { ToastsManager, ToastOptions } from 'ng2-toastr/ng2-toastr';
import { DialogService } from "../../kendo.component";
import { UserMessages, ApiActionName, ResidualsRulesObligation, ToasterType } from "../../common/constants";
import { forkJoin } from "rxjs/observable/forkJoin";
import { ContractHierResComponent } from "../common/contracthierarchy/contracthierarchy.component";
import { GuildObligationDetailResComponent } from "./guildobligationdetailres.component";

@Component({
    selector: 'guildobligationres',
    templateUrl: './guildobligationres.component.html',
    host: { '(window:resize)': 'onWindowResize($event)' }
})
export class GuildObligationResComponent extends BaseComponent {
    @ViewChild(GuildObligationDetailResComponent) guildobligationdetail;
    private tempFlyoffSelectedRowData: any;
    public copyEntity: any;
    public isOpenedSearch: boolean = false;
    public isOpenCopyObligation: boolean = false;
    public contractHeader: any = [];
    public contractMarketIdList: any = [];
    public autoDataSource: AutoDataSource;
    public screenAccess: any = "";
    @ViewChild(ContractHierResComponent) contractHier;
    public kpScrollHeightSet: number;

    constructor(public _router: Router, public aservice: AuthenticationService, public _message: DialogService, public toastr: ToastsManager, public vcr: ViewContainerRef, public toastrOptions: ToastOptions, private globalSettings: GlobalSettings, public service: ParisDBService, private autoservice: AutocompleteService, private zone: NgZone) {
        super(_router, aservice, _message, toastr, vcr, toastrOptions, service);
        this.isLoading = true;
        this.entity = new Entity();
        this.autoDataSource = new AutoDataSource();
        this.searchModel = {};
    }

    ngOnInit() {
        this.setWindowAccessId(this.globalSettings);
        this.SetSpliterHeight(window.innerHeight);
        this.windowCurrentHeight = window.innerHeight;
        this.setSearchModel();
    }

    ngDoCheck() {
        this.zone.runOutsideAngular(() => {
            this.SetSpliterHeight(window.innerHeight);
            this.windowCurrentHeight = window.innerHeight;
            this.config.height = this.setGridViewHeight(50);
            this.adjstVAEPanelHeighIntHorzMode(window.innerHeight - 40);
            this.kpScrollHeightSet = this.kpScrollHeight;
        });
    }

    private setSearchModel() {
        this.searchModel = localStorage.getItem("selectedGuild") ? JSON.parse(localStorage.getItem("selectedGuild")) : null;
        if (this.searchModel)
            this.setGuildContractDetail();
        else {
            this.isLoading = false;
            this.contractHeader = [];
            this.isOpenedSearch = true;
            this.searchModel = { selectedMFMData: null, selectedMediaTypeData: null, selectedShowTypeData: null };
        }
    }

    private setGuildContractDetail() {
        this.isLoading = true;
        forkJoin([this.autoservice.GetListItemData({}, ApiActionName.GetGuildObligationMFMList),
        this.autoservice.GetListItemData({ ItemData: 'MEDIA', itemValue: 1 }, ApiActionName.GetMarketSystemCodeDescriptionList),
        this.autoservice.GetListItemData({ ItemData: 'SHOW_TYPE', itemValue: 1, sortOrder: 1 }, ApiActionName.GetMarketSystemCodeDescriptionList),
        this.autoservice.GetListItemData({}, ApiActionName.GetMarketListRes),
        this.service.GetData({ winTagId: "NPRS2600" }, "SharedServices", "CheckScreenAccess")
        ]).subscribe(results => {
            this.autoDataSource.madeForList = results[0].json();
            this.autoDataSource.mediaList = results[1].json();
            this.autoDataSource.showTypeList = results[2].json();
            this.autoDataSource.marketGroupList = results[3].json();
            this.screenAccess = results[4].json().message.status ? results[4].json().message.outParam[0].paramValue : '';
            this.onChangeAutoComplete(this.getItemFromContainer(this.autoDataSource.madeForList, ResidualsRulesObligation.DefaultMFMTheatrical), "madeFor");
            this.onChangeAutoComplete(this.getItemFromContainer(this.autoDataSource.mediaList, ResidualsRulesObligation.DefaultMediaForSearch.toString(), false), "media");
            this.onChangeAutoComplete(this.getItemFromContainer(this.autoDataSource.showTypeList, null, false), "showType");
            if (this.searchModel.contractVersionId)
                this.getObligationCalcMatrix();
            else {
                this.contractHeader = [];
                this.isLoading = false;
                this.loadData();
            }
        }, error => { this.isLoading = false; });
    }

    public onChangeAutoComplete(value, source, mode = "") {
        switch (source) {
            case 'madeFor':
                this.searchModel.mfmCode = value.itemValue;
                this.searchModel.selectedMFMData = value;
                break;
            case 'media':
                this.searchModel.mediaTypeCode = value.itemValue;
                this.searchModel.selectedMediaTypeData = value;
                break;
            case 'showType':
                this.searchModel.showTypeCode = value.itemValue;
                this.searchModel.selectedShowTypeData = value;
                break;
            case 'madeForCopyFrom':
                this.copyEntity.mfmCodeFrom = value ? value : null;
                this.copyEntity.mfmCodeDataFrom = this.getItemData(this.autoDataSource.madeForList, value, null);
                break;
            case 'mediaCopyFrom':
                this.copyEntity.mediaTypeCodeFrom = value ? value : null;
                this.copyEntity.mediaTypeCodeDataFrom = this.getItemData(this.autoDataSource.mediaList, value, null);
                break;
            case 'r2mCopyFrom':
                this.copyEntity.r2mGroupCodeFrom = value ? value : null;
                this.copyEntity.r2mGroupCodeDataFrom = this.getItemData(this.autoDataSource.marketGroupList, value, null);
                break;
            case 'madeForCopyTo':
                this.copyEntity.mfmCodeTo = value ? value : null;
                this.copyEntity.mfmCodeDataTo = this.getItemData(this.autoDataSource.madeForList, value, null);
                break;
            case 'mediaCopyTo':
                this.copyEntity.mediaTypeCodeTo = value ? value : null;
                this.copyEntity.mediaTypeCodeDataTo = this.getItemData(this.autoDataSource.mediaList, value, null);
                break;
            case 'r2mCopyTo':
                this.copyEntity.r2mGroupCodeTo = value ? value : null;
                this.copyEntity.r2mGroupCodeDataTo = this.getItemData(this.autoDataSource.marketGroupList, value, null);
                break;
            default: break;
        }
        if (mode == "page")
            this.getObligationCalcMatrix();
    }

    private getObligationCalcMatrix() {
        this.isLoading = true;
        forkJoin([this.service.SearchData({ contractVersionId: this.searchModel.contractVersionId, mFMCode: this.searchModel.mfmCode, mediaTypeCode: this.searchModel.mediaTypeCode, showTypeCode: this.searchModel.showTypeCode }, this.controllerName),
        this.service.GetData({ guildStkRoleId: this.searchModel.guildStkRoleId, contractVersionId: this.searchModel.contractVersionId, mode: 'C' }, "SharedServices", "GetResidualContractHeader")]).subscribe(results => {
            if (results[0].json().message.status) {
                this.resetGridState();
                this.bindGrid(results[0]);
            }
            else
                this.showMessage(results[0].json().message.lastUserMessage, UserMessages.showMessageTitle, results[0].json().message.userMessages);
            this.contractHeader = results[1].json().entity;
            this.isLoading = false;
        }, function (error) { this.isLoading = false; });
    }

    public postLoadGridData() {
        this.isLoading = true;
        this.contractMarketIdList = [];
        if (this.gridData.total > 0) {
            if (this.highlightedRows.length == 0)
                this.highlightedRows.push(0);
            this.mode = UserMessages.PageModeView;
            this.gridData.data.forEach(d => { this.contractMarketIdList.push(d.contractMarketId) });
            this.onSelectGridRow({ dataItem: this.gridData.data[this.highlightedRows[0]] });
        }
    }

    public postonSelectGridRow() {
        this.mode = UserMessages.PageModeView;
        this.enviOptions.toggleMainMenu = true;
        this.panSize = 30;
        setTimeout(() => { this.guildobligationdetail.refreshView(); });
    }

    public onGuildNodeSelect(e) {
        this.tempFlyoffSelectedRowData = e;
    }

    public openFlyoffSearch(mode) {
        this.isOpenedSearch = true;
        this.tempFlyoffSelectedRowData = localStorage.getItem("selectedGuild") ? { dataItem: JSON.parse(localStorage.getItem("selectedGuild")) } : null;
    }

    public onclickOk() {
        if (this.tempFlyoffSelectedRowData) {
            this.contractHier.updateGuildLocalStorage(this.tempFlyoffSelectedRowData);
            this.searchModel = JSON.parse(localStorage.getItem("selectedGuild"));
            this.closeSearch();
            this.onReturn();
            this.autoDataSource = new AutoDataSource();
            this.searchModel.selectedMFMData = this.searchModel.mfmCode = null;
            this.searchModel.mediaTypeCode = this.searchModel.selectedMediaTypeData = null;
            this.searchModel.showTypeCode = this.searchModel.selectedShowTypeData = null;
            this.setGuildContractDetail();
        }
        else
            this.showMessage(UserMessages.okselectRecord);
    }

    public closeSearch() {
        this.tempFlyoffSelectedRowData = null;
        this.isOpenedSearch = false;
    }

    public onClickAdd() {
        this.updateHeaderForChildTitle();
        this.onClickAddRecord();
    }

    public postclickAddRecord() {
        setTimeout(() => { this.guildobligationdetail.refreshView(); });
    }

    public onClickUpdate() {
        this.updateHeaderForChildTitle();
        this.onClickUpdateRecord();
    }

    public postclickUpdateRecord() {
        setTimeout(() => { this.guildobligationdetail.refreshView(); });
    }

    private updateHeaderForChildTitle() {
        this.contractHeader.selectedMFMData = this.searchModel.selectedMFMData;
        this.contractHeader.selectedMediaTypeData = this.searchModel.selectedMediaTypeData;
    }

    public onClickDelete() {
        if (this.guildobligationdetail && this.guildobligationdetail.entity && this.guildobligationdetail.entity.detailSelEntity)
            this.entity.dependentDetailEntity = { detailEntity: { formulaCode: this.guildobligationdetail.entity.detailSelEntity.formulaCode } };
        this.onClickDeleteRecord();
    }

    public postonDeleteGridRow() {
        this.getObligationCalcMatrix();
    }

    public onclickSaveSuccess(message) {
        if (message.status) {
            this.showToastrMessage(message.lastUserMessage, '', ToasterType.Success);
            this.getObligationCalcMatrix();
            this.close();
        }
        else
            this.showMessage(message.lastUserMessage, UserMessages.showMessageTitle, message.userMessages);
    }

    public closeChild() {
        this.close();
        if (this.selectedRow)
            this.onSelectGridRow(this.selectedRow);
        else 
        {
            this.isLoading = true;
            this.service.SearchData({ contractVersionId: this.searchModel.contractVersionId, mFMCode: this.searchModel.mfmCode, mediaTypeCode: this.searchModel.mediaTypeCode, showTypeCode: this.searchModel.showTypeCode }, this.controllerName).subscribe(result => {
                if (result.json().message.status) {
                    this.resetGridState();
                    this.bindGrid(result);
                }
                else
                    this.showMessage(result.json().message.lastUserMessage, UserMessages.showMessageTitle, result.json().message.userMessages);            
                this.isLoading = false;
            }, function (error) { this.isLoading = false; });
       }        
    }

    public postOnReturn() {
        if (this.selectedRow)
            this.onSelectGridRow(this.selectedRow);
    }

    public onClickCopyObligation() {
        this.copyEntity = new CopyEntity();
        this.isOpenCopyObligation = true;
    }

    public onClickOkCopy(mode) {
        if (this.copyEntity.r2mGroupCodeFrom && !this.copyEntity.r2mGroupCodeTo) {
            this.showMessage("Please choose a Copy To Release to Market");
            return false;
        }
        if (this.copyEntity.mfmCodeFrom == this.copyEntity.mfmCodeTo && this.copyEntity.mediaTypeCodeFrom == this.copyEntity.mediaTypeCodeTo && this.copyEntity.r2mGroupCodeFrom == this.copyEntity.r2mGroupCodeTo) {
            this.showMessage("The 'Copy From' and 'Copy To' cannot be the same Made For Market, Media Type and Release To Market combination");
            return false;
        }
        this.isLoading = true;
        this.service.InsertUpdateData({ mode: 'Copy', contractVersionId: this.searchModel.contractVersionId, copyEntity: this.copyEntity }, this.controllerName).subscribe(result => {
            this.message = result.json();
            if (this.message.status) {
                if (mode != 'Next')
                    this.isOpenCopyObligation = false;

                if (this.message.userMessages.length == 1)
                    this.showToastrMessage(this.message.lastUserMessage, '', ToasterType.Success);
            }
            else
                this.showMessage(this.message.lastUserMessage, UserMessages.showMessageTitle, this.message.userMessages);
            this.isLoading = false;
        }, function (error) { this.isLoading = false; });
    }

    public onClickCancelCopy() {
        this.copyEntity = null;
        this.isOpenCopyObligation = false;
    }

    public checkFormValid() {
        return (!this.copyEntity.mfmCodeFrom || !this.copyEntity.mediaTypeCodeFrom || !this.copyEntity.mfmCodeTo || !this.copyEntity.mediaTypeCodeTo || this.gridData.data.length == 0);
    }

    public highlightRow(rowIndex) {
        this.highlightedRows = [];
        this.highlightedRows.push(rowIndex);
        let dataItem = this.gridData.data[rowIndex];;
        this.selectedRow = { dataItem: dataItem };
        this.entity = dataItem;
        this.setGridScrollPosition();
    }

    GridModel = [{ field: 'r2MGroupDesc', title: 'Release To Mkt', width: 180, filterable: true },
    { field: 'formulaDesc', title: 'Calculation', width: 210, filterable: true, },
    { field: 'defaultIndicatorFormatted', title: 'Default', width: 53, filterable: true, },
    { field: 'lengthFormula', title: 'Length', width: 70, filterable: true, }]
}

class Entity { }

class CopyEntity { }

class AutoDataSource {
    madeForList: Array<ItemData> = [];
    mediaList: Array<ItemData> = [];
    showTypeList: Array<ItemData> = [];
    marketGroupList: Array<ItemData> = [];
}