import { Component, NgZone, ViewContainerRef, DoCheck, Renderer } from '@angular/core';
import { Router } from '@angular/router';
import { BaseComponent, ItemData, ItemDataWithSort } from '../../common/base.component';
import { ParisDBService, AuthenticationService, AutocompleteService } from '../../../../providers/providers.component';
import { DialogService } from '@progress/kendo-angular-dialog';
import { ToastsManager, ToastOptions } from 'ng2-toastr/ng2-toastr';
import { GlobalSettings } from '../../../config/global-settings';
import { ToasterType, ApiActionName, UserMessages, TerritoryCodesConstant, Formats } from '../../common/constants';


@Component({
    selector: 'mappingtablesterritory',
    templateUrl: './mappingtablesterritory.component.html',    
    host: { '(window:resize)': 'onWindowResize($event)' }
})

export class MappingTablesTerritoryComponent extends BaseComponent {
    private localVariables: LocalVariables;
    private feederSystemCodeTypeData: Array<ItemData>;
    private madeForMarketTypeData: Array<ItemData>;
    private releaseToMarketTypeData: Array<ItemData>;
    private territoryGroupTypeData: Array<ItemData>;
    readonly childPageUrl: string = "/datastaging/datastg-map-territory-maint";

    public TreeConfigOther = {
        DisplayField: 'title', IdField: 'childId', ParentIdField: 'parentId', expandByIdField: 'childId', checkByIdField: 'childId', selectByIdField: 'childId',
        CheckboxMode: "{ mode: 'multiple' }", ExpandedMode: "{ mode: 'multiple' }"
    }

    public TreeConfigTerritory = {
        DisplayField: 'shortName', IdField: 'childId', ParentIdField: 'parentId', expandByIdField: 'childId', checkByIdField: 'childId', selectByIdField: 'childId',
        CheckboxMode: "{ mode: 'multiple' }", ExpandedMode: "{ mode: 'multiple' }"
    }

    constructor(public _router: Router, public aservice: AuthenticationService, public _message: DialogService, public toastr: ToastsManager, public vcr: ViewContainerRef, public toastrOptions: ToastOptions, private zone: NgZone, private globalSettings: GlobalSettings, public service: ParisDBService, private autoservice: AutocompleteService, private renderer: Renderer) {
        super(_router, aservice, _message, toastr, vcr, toastrOptions, service);
        this.fillAutoComplete();
        this.resetContainers();
        this.searchModel.EffectiveDate = this.entity.effectiveDate = this.ConvertToStringDateFormat(this.globalSettings.dataStagingUserSelection.territoryEffectiveDate);
        this.entity.selectedBeginDate = this.globalSettings.dataStagingUserSelection.territoryEffectiveDate;
        this.onChangeBeginDate(new Date());
    }

    ngOnInit() {
        this.setWindowAccessId(this.globalSettings);
        this.SetSpliterHeight(window.innerHeight);
    }

    ngDoCheck() {
        this.config.height = this.setGridViewHeight(50);
        this.treeViewHeight = this.setTreeViewHeight(85);
    }

    private resetContainers() {
        this.searchModel = new SearchContext();
        this.entity = new Entity();
        this.localVariables = new LocalVariables();
    }

    private fillAutoComplete() {
        this.getReleaseToMarketTypeList();
        this.getMadeToMarketTypeList();
        this.getTerritoryGroupTypeList();
        this.getfeederSystemCodeTypeList();
    }

    private getReleaseToMarketTypeList() {
        this.autoservice.GetListItemData({ ItemValue: 2 }, ApiActionName.GetMarketList).subscribe(result => {
            this.releaseToMarketTypeData = result.json();
        }, errData => { this.isLoading = false; });
    }

    private getMadeToMarketTypeList() {
        this.autoservice.GetListItemData({ ItemValue: 1 }, ApiActionName.GetMarketList).subscribe(result => {
            this.madeForMarketTypeData = result.json();
        }, errData => { this.isLoading = false; });
    }

    private getTerritoryGroupTypeList() {
        this.autoservice.GetListItemData({ sort: 1, ItemData: "LISTALL" }, ApiActionName.GetTerritoryGroupList).subscribe(result => {
            this.territoryGroupTypeData = result.json();
            if (this.globalSettings.dataStagingUserSelection.territoryGroupType) {
                this.entity.SelectedEraTerritoryCodeTypeData = this.getItemDataFromContainer(this.territoryGroupTypeData, this.globalSettings.dataStagingUserSelection.territoryGroupType);
                this.entity.eraTerritoryCode = this.searchModel.EraTerritoryCode = this.globalSettings.dataStagingUserSelection.territoryGroupType;
            }
            else {
                this.entity.SelectedEraTerritoryCodeTypeData = this.getFirstItemDataFromContainer(this.territoryGroupTypeData);
                this.entity.eraTerritoryCode = this.searchModel.EraTerritoryCode = this.getItemValueFromContainer(this.territoryGroupTypeData, this.entity.SelectedEraTerritoryCodeTypeData);
            }
            
        }, errData => { this.isLoading = false; });
    }

    private getfeederSystemCodeTypeList() {
        this.autoservice.GetListItemData({ sort: 1 }, ApiActionName.GetMappingTablesTerritoryTypeList).subscribe(result => {
            this.feederSystemCodeTypeData = result.json();
            if (this.globalSettings.dataStagingUserSelection.mappingtablesterritoryfeederSystem) {
                this.entity.SelectedTableIndicatorCodeTypeData = this.getItemDataFromContainer(this.feederSystemCodeTypeData, this.globalSettings.dataStagingUserSelection.mappingtablesterritoryfeederSystem);
                this.entity.tableIndicator = this.searchModel.TableIndicator = this.globalSettings.dataStagingUserSelection.mappingtablesterritoryfeederSystem;
            }
            else {
                this.entity.SelectedTableIndicatorCodeTypeData = this.getFirstItemDataFromContainer(this.feederSystemCodeTypeData);
                this.entity.tableIndicator = this.searchModel.TableIndicator = this.getItemValueFromContainer(this.feederSystemCodeTypeData, this.entity.SelectedTableIndicatorCodeTypeData);
            }
            
        }, errData => { this.isLoading = false; });
    }

    private getTerritoryCodes() {
        this.isLoading = true;
        this.service.SearchData(
            {
                tableIndicator: this.searchModel.TableIndicator,
                eraTerritoryCode: this.searchModel.EraTerritoryCode,
                effectiveDate: this.ConvertToStringDateFormat(this.searchModel.EffectiveDate)
            }
            , this.controllerName).subscribe(result => {
                if (result.json().message.status) {
                    this.entity.treeNodesFeederSystem = result.json().entityList[0].territoryFeederSystemList;
                    this.entity.treeNodesTerritory = result.json().entityList[0].territoryList;
                    this.setFirstNodesSelected();
                    this.setNodesChecked();
                    this.ChangePanSizeToHalf();
                    this.setTogglePanel(true, true, false);
                    this.isLoading = false;
                }
                else {
                    this.showToastrMessage(result.json().message.lastUserMessage, '', ToasterType.Info);
                    this.isLoading = false;
                }
            },
            errData => { this.isLoading = false; });
    }

    private getDetails() {
        this.isLoading = true;
        this.entity.territoryDetail = new TerritoryDetail();
        if (this.entity.tableIndicator == TerritoryCodesConstant.SAPCTerritory || this.entity.tableIndicator == TerritoryCodesConstant.SAPFTerritory || this.entity.tableIndicator == TerritoryCodesConstant.SAPUTerritory) {
            this.localVariables.code = this.localVariables.feederSystemTerritory + "~" + this.localVariables.businessUnit;
            this.entity.territoryDetail.alternateTerritoryCode = this.localVariables.code.substring(0, 3);
            this.entity.territoryDetail.alternateTerritoryCode2 = this.localVariables.code.substring(3, 5);
        }
        else {
            this.entity.territoryDetail.alternateTerritoryCode = this.localVariables.code = this.localVariables.feederSystemTerritory;
            this.entity.territoryDetail.alternateTerritoryCode2 = null;
        }

        this.service.PostData(this.entity, this.controllerName, ApiActionName.MappingTablesTerritory).subscribe(result => {
            this.message = result.json().message;
            this.isLoading = false;
            if (this.message.status) {
                this.entity.territoryDetail = result.json().entity.territoryDetail;
                if (this.isTerritoryMappingValid()) {
                    if (this.mode == UserMessages.PageModeAdd) {
                        this.onClickAddRecord();
                    }
                    else if (this.mode == UserMessages.PageModeEdit) {
                        this.selectedRow = "selected";
                        this.onClickUpdateRecord();
                    }
                }
            }
            else
                this.showMessage(this.message.lastUserMessage);

        }, errData => { this.isLoading = false; });
    }

    private onClickSearch() {
        this.getTerritoryCodes();
    }

    private onClickReset() {
        this.resetContainers();
        this.onClickResetSearch(this.globalSettings, this.renderer);
        this.onFeederSystemCodeTypeDataChange(null);
        this.onTerritoryGroupTypeDataChange(null);
        this.onClearBeginDate();
    }

    private onChangeBeginDate(value) {
        this.globalSettings.dataStagingUserSelection.territoryEffectiveDate = value;
        this.searchModel.EffectiveDate = this.entity.effectiveDate = this.ConvertToStringDateFormat(value);
        this.entity.selectedBeginDate = this.globalSettings.dataStagingUserSelection.territoryEffectiveDate;
    }

    private onClearBeginDate() {
        this.globalSettings.dataStagingUserSelection.territoryEffectiveDate = this.entity.effectiveDate = this.entity.selectedBeginDate = null;
    }

    private onChangeXrefBeginDate(value) {
        this.entity.territoryDetail.xrefEffectiveDate = this.ConvertToStringDateFormat(value);
        this.localVariables.selectedXrefbeginDate = value;
    }

    private onClearXrefBeginDate() {
        this.entity.territoryDetail.xrefEffectiveDate = this.localVariables.selectedXrefbeginDate = null;
    }

    private onChangeXrefEndDate(value) {
        this.entity.territoryDetail.xrefExpireDate = this.ConvertToStringDateFormat(value);
        this.localVariables.selectedXrefEndDate = value;
    }

    private onClearXrefEndDate() {
        this.entity.territoryDetail.xrefExpireDate = this.localVariables.selectedXrefEndDate = null;
    }

    private onMFMCodeChange(value) {
        this.entity.mfmCode = value;
        this.entity.selectedMfmCode = this.getItemDataFromContainer(this.madeForMarketTypeData, value);
    }

    private onR2MCodeChange(value) {
        this.entity.r2mCode = value;
        this.entity.selectedR2mCode = this.getItemDataFromContainer(this.releaseToMarketTypeData, value);
    }

    private onFeederSystemCodeTypeDataChange(value) {
        this.searchModel.TableIndicator = this.entity.tableIndicator = value ? value : null;
        this.globalSettings.dataStagingUserSelection.mappingtablesterritoryfeederSystem = value;
        this.entity.SelectedTableIndicatorCodeTypeData = value ? this.getItemDataFromContainer(this.feederSystemCodeTypeData, value) : null;
    }

    private onTerritoryGroupTypeDataChange(value) {
        this.globalSettings.dataStagingUserSelection.territoryGroupType = this.searchModel.EraTerritoryCode = this.entity.eraTerritoryCode = value ? value : null;
        this.entity.SelectedEraTerritoryCodeTypeData = value ? this.getItemDataFromContainer(this.territoryGroupTypeData, value) : null;
    }

    private onClickExpandFeederSystemTree(value) {
        this.entity.expandAllNodesFeederSystem = value;
        this.entity.expandedKeysFeederSystem = [];
        if (this.entity.expandAllNodesFeederSystem) {
            this.entity.treeNodesFeederSystem.forEach((d) => {
                if (!this.entity.expandedKeysFeederSystem.find(i => i == d.childId))
                    this.entity.expandedKeysFeederSystem.push(d.childId);
            });
        }
    }

    private onClickExpandTerritoryTree(value) {
        this.entity.expandAllNodesTerritory = value;
        this.entity.expandedKeysTerritory = [];
        if (this.entity.expandAllNodesTerritory) {
            this.entity.treeNodesTerritory.forEach((d) => {
                if (!this.entity.expandedKeysTerritory.find(i => i == d.childId))
                    this.entity.expandedKeysTerritory.push(d.childId);
            });
        }
    }

    private onTreeNodeFeederSystemSelect(e) {
        e.dataItem.levelNumber > 1 ? this.setButtonPanelAccess(false, false, true) : this.setButtonPanelAccess(true, true, true);
        this.setTerritoryDetails(e);
        if (e.dataItem.mappedIndicator) {
            this.entity.selectedKeysTerritory = this.entity.expandedKeysTerritory = [];
            this.entity.selectedKeysTerritory.push(e.dataItem.territoryCode);
            this.entity.expandedKeysTerritory = this.getNodeFullPath(e.dataItem.territoryCode, this.entity.treeNodesTerritory);
            let territory = this.entity.treeNodesTerritory.find(f => f.childId == e.dataItem.territoryCode);
            this.onTreeNodeTerritorySelect({ dataItem: { childId: e.dataItem.territoryCode, shortName: e.dataItem.shortName, territoryTypeCode: territory != null ? territory.territoryTypeCode : null } });
            //this.setTreeScrollPosition();
        }
    }

    private onTreeNodeTerritorySelect(e) {
        this.localVariables.territory = e.dataItem.childId;
        this.localVariables.territoryName = e.dataItem.shortName;
        this.localVariables.territoryType = e.dataItem.territoryTypeCode;
        //this.setTreeScrollPosition();
    }

    private onClickAdd() {
        this.mode = UserMessages.PageModeAdd;
        this.getDetails();
    }

    private onClickUpdate() {
        this.mode = UserMessages.PageModeEdit;
        this.getDetails();
    }

    private onClickSave() {
        if (this.localVariables.selectedXrefbeginDate && !this.isValidDateRange("Begin Date", this.localVariables.selectedXrefbeginDate))
            return;
        if (this.localVariables.selectedXrefEndDate && !this.isValidDateRange("End Date", this.localVariables.selectedXrefEndDate))
            return;
        if (this.localVariables.selectedXrefbeginDate && this.localVariables.selectedXrefEndDate && this.localVariables.selectedXrefbeginDate > this.localVariables.selectedXrefEndDate) {
            this.showMessage(UserMessages.EndDateError);
            return false;
        }
        this.setSaveUpdateDetails();
        this.onClickSaveRecord(this.entity);
    }

    public postclickAddRecord() {
        this.localVariables.selectedXrefbeginDate = new Date();
        this.entity.territoryDetail.xrefEffectiveDate = this.ConvertToStringDateFormat(this.localVariables.selectedXrefbeginDate);
        this.setTerritoryMappingDetail();
    }

    public postclickUpdateRecord() {
        this.localVariables.selectedXrefbeginDate = this.ConvertToDateFormat(this.entity.territoryDetail.xrefEffectiveDate);
        this.setTerritoryMappingDetail();
    }

    public postInsertUpdateGrid() {
        this.entity.checkedNodesFeederSystem = this.entity.checkedNodesTerritory = this.entity.expandedKeysFeederSystem = this.entity.expandedKeysTerritory = this.entity.selectedKeysFeederSystem = this.entity.selectedKeysTerritory = [];
        this.getTerritoryCodes();
    }

    private setSaveUpdateDetails() {
        this.entity.eraTerritoryCode = this.localVariables.territory;
        switch (this.entity.tableIndicator) {
            case TerritoryCodesConstant.RCTerritory:
                this.entity.territoryDetail.alternateTerritoryCode = this.localVariables.code.substring(0, 3);
                this.entity.territoryDetail.alternateTerritoryCode2 = this.entity.subBranch;
                break;
            case TerritoryCodesConstant.TVTerritory:
                this.entity.territoryDetail.alternateTerritoryCode = this.localVariables.code;
                this.entity.territoryDetail.alternateTerritoryCode2 = null;
                break;
            case TerritoryCodesConstant.VPTerritory:
                this.entity.territoryDetail.alternateTerritoryCode = this.localVariables.code;
                this.entity.territoryDetail.alternateTerritoryCode2 = null;
                break;
            default:
                if (this.entity.tableIndicator == TerritoryCodesConstant.SAPCTerritory ||
                    this.entity.tableIndicator == TerritoryCodesConstant.SAPFTerritory ||
                    this.entity.tableIndicator == TerritoryCodesConstant.SAPUTerritory) {
                    this.entity.territoryDetail.alternateTerritoryCode = this.localVariables.code.substring(0, 3);
                    this.entity.territoryDetail.alternateTerritoryCode2 = this.localVariables.code.substring(4, 5);
                }
                break;
        }
    }

    private setFirstNodesSelected() {
        this.entity.selectedKeysFeederSystem = this.entity.selectedKeysTerritory = [];
        this.entity.selectedKeysFeederSystem.push(this.entity.treeNodesFeederSystem[0].childId);
        this.entity.selectedKeysTerritory.push(this.entity.treeNodesTerritory[0].childId);
        this.onTreeNodeFeederSystemSelect({ dataItem: this.entity.treeNodesFeederSystem[0] });
        this.onTreeNodeTerritorySelect({ dataItem: this.entity.treeNodesTerritory[0] });
    }

    private setNodesChecked() {
        this.entity.checkedNodesFeederSystem = [];
        this.entity.checkedNodesTerritory = [];
        this.entity.treeNodesFeederSystem.forEach((d) => {
            if (d.mappedIndicator == 1)
                this.entity.checkedNodesFeederSystem.push(d.childId);
        });

        this.entity.treeNodesTerritory.forEach((d) => {
            if (d.mappedIndicator == 1)
                this.entity.checkedNodesTerritory.push(d.childId);
        });
    }

    private getNodeFullPath(nodeId, container): any {
        this.isLoading = true;
        let nodepath: any = [];
        let tempNodeId = nodeId;
        for (let i = container.length - 1; i--; i >= 0) {
            if (container[i].childId == tempNodeId) {
                nodepath.push(tempNodeId);
                if (container[i].levelNumber > 1)
                    tempNodeId = container[i].parentId;
                else
                    break;
            }
        }
        this.isLoading = false;
        return nodepath;
    }

    private setTerritoryMappingDetail() {
        this.localVariables.detailTerritoryCode = this.localVariables.detailTerritoryDescription = '';
        switch (this.entity.tableIndicator) {
            case TerritoryCodesConstant.RCTerritory:
                this.localVariables.detailTerritoryCode = this.entity.territoryDetail.countryCode;
                this.localVariables.detailTerritoryDescription = this.entity.territoryDetail.countryTitle;
                break;
            case TerritoryCodesConstant.VPTerritory:
                this.localVariables.detailTerritoryCode = this.entity.territoryDetail.vpTerritoryCode;
                this.localVariables.detailTerritoryDescription = this.entity.territoryDetail.vpTerritoryName;
                break;
            case TerritoryCodesConstant.TVTerritory:
                this.localVariables.detailTerritoryCode = this.entity.territoryDetail.tvglTerritoryCode;
                this.localVariables.detailTerritoryDescription = this.entity.territoryDetail.tvglTerritoryName;
                break;
            default:
                if (this.entity.tableIndicator == TerritoryCodesConstant.SAPCTerritory || this.entity.tableIndicator == TerritoryCodesConstant.SAPFTerritory || this.entity.tableIndicator == TerritoryCodesConstant.SAPUTerritory) {
                    this.localVariables.detailTerritoryCode = this.entity.territoryDetail.sapTerritoryCode;
                    this.localVariables.detailTerritoryDescription = this.entity.territoryDetail.sapTerritoryDescription;
                }
                break;
        }

        this.localVariables.selectedEffectiveDate = this.ConvertToDateFormat(this.entity.territoryDetail.effectiveDate);
        this.localVariables.selectedXrefEndDate = this.ConvertToDateFormat(this.entity.territoryDetail.xrefExpireDate);
        this.entity.subBranch = this.entity.territoryDetail.subBranch;
        this.entity.branchTitle = this.entity.territoryDetail.branchTitle;
    }

    private setTerritoryDetails(e) {
        this.setFeederSystemTerritoryDetail(e);
        this.localVariables.businessUnit = e.dataItem.businessUnit;
        this.localVariables.feederSystemName = e.dataItem.title;
        this.entity.mfmCode = e.dataItem.mfmCode;
        this.entity.selectedMfmCode = this.getItemDataFromContainer(this.madeForMarketTypeData, this.entity.mfmCode);
        this.entity.r2mCode = e.dataItem.r2MCode;
        this.entity.selectedR2mCode = this.getItemDataFromContainer(this.releaseToMarketTypeData, this.entity.r2mCode);
        this.localVariables.languageCode = e.dataItem.languageCode;
        this.localVariables.subBranch = e.dataItem.subBranch;
    }

    private setFeederSystemTerritoryDetail(e) {
        switch (this.entity.tableIndicator) {
            case TerritoryCodesConstant.RCTerritory:
                this.localVariables.feederSystemTerritory = e.dataItem.childId.substring(0, 3);
                break;
            case TerritoryCodesConstant.VPTerritory:
                this.localVariables.feederSystemTerritory = e.dataItem.childId;
                break;
            case TerritoryCodesConstant.TVTerritory:
                this.localVariables.feederSystemTerritory = e.dataItem.childId;
                break;
            default:
                this.localVariables.feederSystemTerritory = e.dataItem.territory;
                break;
        }
    }

    private isTerritoryMappingValid() {
        if (this.mode == UserMessages.PageModeAdd && this.entity.territoryDetail.xrefEffectiveDate) {
            this.mode = undefined;
            this.showMessage("This territory is already mapped to " + " " + this.entity.territoryDetail.territoryName);
            return false;
        }
        else if (this.mode == UserMessages.PageModeEdit && !this.entity.territoryDetail.xrefEffectiveDate) {
            this.mode = undefined;
            this.showMessage("This territory doesn't have any active mappings");
        }

        return true;
    }

    private closeChild() {
        this.close();
    }

    private onClickTerrMaint() {
        this.globalSettings.dataStagingUserSelection.mappingtablesterritoryfeederSystem = this.searchModel.TableIndicator;
        this.globalSettings.currentScreen.routelink = this.childPageUrl;
        this.navigateToParentChildPage(this.globalSettings, this.zone);
        this.isLoading = false;
    }
}

class LocalVariables {
    code: string;
    feederSystemIndicator: string;
    businessUnit: string;
    languageCode: string;
    subBranch: string;
    feederSystemSubranch: string;
    feederSystemTerritory: string;
    feederSystemName: string;
    territory: string;
    territoryName: string;
    territoryType: string;
    territoryLang: string;
    selectedXrefbeginDate: Date;
    selectedXrefEndDate: Date;
    selectedEffectiveDate: Date;
    detailTerritoryCode: string;
    detailTerritoryDescription: string;
}

class SearchContext {
    TableIndicator: string; EraTerritoryCode: string; EffectiveDate: string;
}

class Entity {
    territoryDetail: TerritoryDetail;
    tableIndicator: string;
    eraTerritoryCode: string;
    r2MCode: string;
    mFMCode: string;
    effectiveDate: string;
    subBranch: string;
    branchTitle: string;
    selectedBeginDate: Date;
    checkedNodesFeederSystem: any[] = [];
    checkedNodesTerritory: any[] = [];
    expandedKeysFeederSystem: any[] = [];
    expandedKeysTerritory: any[] = [];
    selectedKeysFeederSystem: any[] = [];
    selectedKeysTerritory: any[] = [];
    treeNodesFeederSystem: any[];
    treeNodesTerritory: any[];
    expandAllNodesFeederSystem: boolean = true;
    expandAllNodesTerritory: boolean = true;
    SelectedTableIndicatorCodeTypeData: string;
    SelectedEraTerritoryCodeTypeData: string;
}

class TerritoryDetail {
    alternateTerritoryCode: string;
    alternateTerritoryCode2: string;
    xrefEffectiveDate: string;
    xrefExpireDate: string;
    countryCode: string;
    countryTitle: string;
    tvglTerritoryCode: string;
    tvglTerritoryName: string;
    sapTerritoryCode: string;
    sapTerritoryDescription: string;
    vpTerritoryCode: string;
    vpTerritoryName: string;
    territoryName: string;
}