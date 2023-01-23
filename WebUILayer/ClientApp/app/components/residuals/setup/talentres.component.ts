import { Component, ViewContainerRef, Router, DecimalPipe, NgZone, ViewChild, ElementRef, ViewChildren, QueryList } from '../../angular.component';
import { BaseComponent, ItemData, ItemDataInteger, ItemDataWithSort } from '../../common/base.component';
import { ParisDBService, AuthenticationService, AutocompleteService } from '../../../../providers/providers.component';
import { GlobalSettings } from '../../../config/global-settings';
import { ToastsManager, ToastOptions } from 'ng2-toastr/ng2-toastr';
import { DialogService, GridDataResult, State, DataStateChangeEvent, process } from "../../kendo.component";
import { forkJoin } from 'rxjs/observable/forkJoin';
import { ApiActionName, UserMessages, ToasterType, SetupTalentConstant, Formats } from '../../common/constants';

@Component({
    selector: 'talentres',
    templateUrl: './talentres.component.html',
    styles: [`
     .grid-editable-popover {
position: relative;
}

.grid-editable-popover .popover {
left: 60px;
max-width: none;
}

.grid-editable-popover > span.k-icon {
cursor: pointer;
}

.grid-editable-popover > span.k-icon:hover + .popover {
display: block;
}

>>> td.td-visible {
overflow: visible;
}

>>> .overflow-y .k-grid-content 
{
overflow:auto;
}
    `],
    host: { '(window:resize)': 'onWindowResize($event)' }
})
export class TalentResComponent extends BaseComponent {
    public isOpenedSearch: boolean = false;
    public customGridResult: any[];
    public customGridData: GridDataResult;
    public customGridState: State = { skip: this.state.skip, take: this.state.take };
    public clickType: string;
    private selectedPayee: string = '';
    private autoCalcIndicator: boolean = false;
    public autoDataSource: AutoDataSource;
    public flyOffMode: any = '';
    public flyOffTitle: string = '';
    public tempFlyoffRow: any;
    public talentHeader: string = 'Talent Detail';
    private saveRecord: boolean = false;
    public kpScrollHeightSet: number;
    public customAdvanceEarnedGridConfig: any;
    public customPymtOverrideAmtFieldsIds: any = [3, 4, 5];
    @ViewChild("topFields") topFieldsElem: ElementRef;
    @ViewChildren('kendonumeric') kendonumeric: QueryList<any>;
    private pageInit: boolean = true;

    constructor(public _router: Router, public aservice: AuthenticationService, public _message: DialogService, public toastr: ToastsManager, public vcr: ViewContainerRef, public toastrOptions: ToastOptions, private globalSettings: GlobalSettings, public service: ParisDBService, private autoservice: AutocompleteService, public zone: NgZone) {
        super(_router, aservice, _message, toastr, vcr, toastrOptions, service);
        this.isLoading = true;
        this.entity = new Entity();
        this.autoDataSource = new AutoDataSource();
        this.customGridConfig = this.cloneGridConfig();
        this.customGridConfig.height = 300;
        this.customAdvanceEarnedGridConfig = this.cloneGridConfig();
        this.customAdvanceEarnedGridConfig.height = 300;
    }

    ngOnInit() {
        this.setWindowAccessId(this.globalSettings);
        this.SetSpliterHeight(window.innerHeight);
        this.windowCurrentHeight = window.innerHeight;
    }

    ngDoCheck() {
        this.zone.runOutsideAngular(() => {
            this.SetSpliterHeight(window.innerHeight - this.naturalSrce);
            this.windowCurrentHeight = window.innerHeight;
            this.config.height = this.setGridViewHeight(50);
            if (this.topFieldsElem != undefined) {
                this.customGridConfig.height = this.kpScrollHeight - (this.topFieldsElem.nativeElement.offsetHeight + 25);
                this.customAdvanceEarnedGridConfig.height = this.kpScrollHeight - (this.topFieldsElem.nativeElement.offsetHeight + 30)
            }
            this.adjstVAEPanelHeighIntHorzMode(window.innerHeight - 40);
            this.kpScrollHeightSet = this.kpScrollHeight;
        });
    }

    public onProductFlyoffSelect(e) {
        this.setSearchModel();
        this.mode = null;
        this.close();
        this.isOpenedSearch = false;
    }

    public postGetWindowAccessForUserRoleSuccess() {
        if (this.pageInit == true) {
            this.pageInit = false;
            this.setSearchModel();
        }
    }

    private setSearchModel() {
        let selectedProduct = localStorage.getItem("selectedProduct") ? JSON.parse(localStorage.getItem("selectedProduct")) : null;
        this.searchModel = [];
        this.gridData = this.GridResult = this.selectedRow = null;
        if (selectedProduct) {
            this.searchModel = selectedProduct;
            this.searchModel.setupTalentDetailFieldDisplayEntity = [];
            this.fillAutocomplete();
        }
        else {
            this.isOpenedSearch = true;
            this.isLoading = false;
        }
    }

    private fillAutocomplete() {
        this.isLoading = true;
        forkJoin([this.autoservice.GetListItemData({ ItemData: this.searchModel.productId, itemValue: "show_all_contracts" }, ApiActionName.GetTalentDetailContractList),
        this.autoservice.GetListItemData({}, ApiActionName.GetTalentMenuList)]).subscribe(results => {
            this.autoDataSource.contractList = results[0].json();
            this.autoDataSource.talentMenuList = results[1].json();
            if (this.autoDataSource.contractList.length == 0)
                this.autoDataSource.contractList.push({ itemData: 'No Contract Setup for this product yet', itemValue: 0 });
            this.searchModel.selectedContractData = this.autoDataSource.contractList[0];
            this.searchModel.selectedContractSubstringData = this.searchModel.selectedContractData.itemData.substring(0, 3);
            this.searchModel.contractCode = this.searchModel.selectedContractData.itemValue;
            this.searchModel.selectedTalentMenuData = this.autoDataSource.talentMenuList[0];
            this.searchModel.talentMenuCode = this.searchModel.selectedTalentMenuData.itemValue;
            var selectedData = JSON.parse(localStorage.getItem("setupTalentPayeeBeneficMetaData"));
            if (selectedData) {
                this.searchModel.contractCode = selectedData.selectedContract;
                this.searchModel.selectedContractData = this.getItemFromContainer(this.autoDataSource.contractList, this.searchModel.contractCode, false);
                this.searchModel.selectedContractSubstringData = this.searchModel.selectedContractData.itemData.substring(0, 3);
                this.searchModel.talentMenuCode = selectedData.selectedMenu;
                this.searchModel.selectedTalentMenuData = this.getItemFromContainer(this.autoDataSource.talentMenuList, this.searchModel.talentMenuCode);
            }
            if (this.searchModel.contractCode != 0) {
                this.changeWinTagId();
                this.getTalentData();
            }
            else {
                this.disableAllButtons();
                this.isLoading = false;
            }
        }, errData => { this.isLoading = false });
    }

    private getTalentData() {
        this.isLoading = true;
        this.searchModel.menuCode = null;
        forkJoin([this.service.SearchDataForDetail({ productId: this.searchModel.productId, contractVersionId: this.searchModel.contractCode, actionType: "CompleteDate" }, this.controllerName),
        this.service.SearchDataForDetail({ productId: this.searchModel.productId, contractVersionId: this.searchModel.contractCode, actionType: "FieldDisplay", productType: this.searchModel.tvIndicator == "0" ? "TITLE" : "TV" }, this.controllerName),
        this.service.SearchData({ productId: this.searchModel.productId, contractVersionId: this.searchModel.contractCode }, this.controllerName)]).subscribe(results => {
            if (results[0].json().message.status)
                this.searchModel.completeDate = results[0].json().entity.setupCompleteDate;
            else
                this.showMessage(results[0].json().message.lastUserMessage, UserMessages.showMessageTitle, results[0].json().message.userMessages);
            if (results[1].json().message.status)
                this.searchModel.setupTalentDetailFieldDisplayEntity = results[1].json().entity.setupTalentDetailFieldDisplayEntity;
            else
                this.showMessage(results[1].json().message.lastUserMessage, UserMessages.showMessageTitle, results[1].json().message.userMessages);
            this.resetGridState();
            this.bindGrid(results[2]);
            this.isLoading = false;
        }, errData => { this.isLoading = false });
    }

    public onChangeAutoComplete(value, source) {
        switch (source) {
            case 'searchContract':
                this.searchModel.contractCode = value.itemValue;
                this.searchModel.selectedContractData = value;
                this.searchModel.selectedContractSubstringData = this.searchModel.selectedContractData.itemData.substring(0, 3);
                if (!this.searchModel.contractCode) {
                    this.gridData = this.GridResult = this.selectedRow = null;
                    this.setTogglePanel(false, false, false);
                    this.ChangePanSizeToMax();
                }
                else {
                    this.isLoading = true;
                    this.selectedRow = null
                    this.changeWinTagId();
                    this.getTalentData();
                }
                break;
            case 'searchMenu':
                this.searchModel.talentMenuCode = value.itemValue;
                this.searchModel.selectedTalentMenuData = value;
                if (this.searchModel.contractCode) {
                    this.changeWinTagId();
                    this.isLoading = true;
                    forkJoin([this.service.SearchDataForDetail({ productId: this.searchModel.productId, contractVersionId: this.searchModel.contractCode, actionType: "CompleteDate" }, this.controllerName),
                    this.service.SearchDataForDetail({ productId: this.searchModel.productId, contractVersionId: this.searchModel.contractCode, actionType: "FieldDisplay", productType: this.searchModel.tvIndicator == "0" ? "TITLE" : "TV" }, this.controllerName),
                    this.service.SearchData({ productId: this.searchModel.productId, contractVersionId: this.searchModel.contractCode }, this.controllerName)]).subscribe(results => {
                        if (results[0].json().message.status)
                            this.searchModel.completeDate = results[0].json().entity.setupCompleteDate;
                        else
                            this.showMessage(results[0].json().message.lastUserMessage, UserMessages.showMessageTitle, results[0].json().message.userMessages);
                        if (results[1].json().message.status)
                            this.searchModel.setupTalentDetailFieldDisplayEntity = results[1].json().entity.setupTalentDetailFieldDisplayEntity;
                        else
                            this.showMessage(results[1].json().message.lastUserMessage, UserMessages.showMessageTitle, results[1].json().message.userMessages);
                        this.gridData = null;
                        this.GridResult = null;
                        this.message = results[2].json != undefined ? results[2].json().message : results[2].message;
                        if (this.message.status) {
                            this.GridResult = results[2].entityList ? results[2].entityList : results[2].json().entityList;
                            if (this.selectedRow)
                                this.onSelectGridRow(this.selectedRow);
                            this.resetGridState();
                            this.preLoadGridData();
                            this.loadData();
                            this.postLoadGridData();
                        }
                        else {
                            this.showMessage(this.message.lastUserMessage, UserMessages.showMessageTitle, this.message.userMessages);
                            this.loadData();
                        }
                        this.isLoading = false;
                    }, errData => { this.isLoading = false });
                }
                break;
            case 'versionList':
                this.entity.setupTalentDetailEntity.overrideContractVersionId = value ? value : null;
                this.entity.setupTalentDetailEntity.selectedVersionData = this.getItemData(this.autoDataSource.talentDetailVersionList, value, null);
                this.autoCalcIndicator = true;
                this.getTalentAdditionalDetail();
                break;
            case 'talentDetailPayeeList':
                this.entity.setupTalentDetailEntity.payeeStakeholderRoleId = value ? value : null;
                this.entity.setupTalentDetailEntity.selectedPayeeStakeholderRoleData = this.getItemData(this.autoDataSource.talentDetailPayeeList, value, null);
                this.selectedPayee = this.entity.setupTalentDetailEntity.selectedPayeeStakeholderRoleData;
                if (this.selectedPayee) {
                    this.entity.setupTalentDetailEntity.payeeLegacyId = this.selectedPayee.substring(0, this.selectedPayee.indexOf('-', 0));
                    this.entity.setupTalentDetailEntity.payeeType = (this.selectedPayee.indexOf("Beneficiary") > -1) ? "B" : (this.selectedPayee.indexOf("Corporation") > -1) ? "C" : "E";
                }
                else {
                    this.entity.setupTalentDetailEntity.payeeLegacyId = null;
                    this.entity.setupTalentDetailEntity.payeeType = "E";
                }
                break;
            case 'jobCategoryList':
                this.entity.setupTalentDetailEntity.jobCategoryCode = value ? value : null;
                this.entity.setupTalentDetailEntity.talentJobCategory = this.getItemData(this.autoDataSource.jobCategoryList, value, null);
                this.autoCalcIndicator = true;
                this.getTalentAdditionalDetail();
                break;
            case 'taxLocationList':
                this.entity.setupTalentDetailEntity.payTaxCode = value ? value : null;
                this.entity.setupTalentDetailEntity.taxingLocation = this.getItemData(this.autoDataSource.taxLocationList, value, null);
                break;
            case 'wgaFlagList':
                this.entity.setupTalentDetailEntity.wgaTeamFlag = value ? value : null;
                this.entity.setupTalentDetailEntity.selectedWgaTeamFlagData = this.getItemData(this.autoDataSource.wgaFlagList, value, null);
                this.autoCalcIndicator = true;
                this.getTalentAdditionalDetail();
                break;
            case 'talentCategoryList':
                this.entity.setupTalentDetailEntity.talentRoleId = value ? value : null;
                this.entity.setupTalentDetailEntity.talentRoleDescription = this.getItemData(this.autoDataSource.talentCategoryList, value, null);
                break;
            case 'menuList':
                this.searchModel.menuCode = value.itemValue;
                this.searchModel.selectedMenuData = this.getItemFromContainer(this.autoDataSource.menuList, this.searchModel.menuCode);
                if (value) {
                    if (this.searchModel.menuCode == 'Y')
                        this.clickType = '';
                    else {
                        this.clickType = 'doubleClick';
                        this.entity = this.selectedRow.dataItem;
                        if (value.itemValue == 'T') {
                            this.talentHeader = 'Talent Detail';
                            this.selectedPayee = '';
                            this.mode = UserMessages.PageModeEdit;
                            this.togglePanel.showPanelUpdate = true;
                            this.togglePanel.showPanelDetail = false;
                            this.getTalentDetail({ talentMadeForMarketId: this.entity.talentMadeForMarketId, actionType: "TalentDetail" });
                        }
                        if (value.itemValue == 'R') {
                            this.talentHeader = 'Talent Release Market';
                            this.mode = UserMessages.PageModeEdit;
                        }
                        if (value.itemValue == 'P') {
                            this.talentHeader = 'Payment Overrides';
                            this.mode = UserMessages.PageModeEdit;
                        }
                        if (value.itemValue == 'A') {
                            this.searchModel.advanceId = null;
                            this.talentHeader = 'Talent Advance';
                        }
                    }
                }
                break;
            case 'talentList':
                if (value) {
                    if (this.searchModel.menuCode == 'T') {
                        if (this.validateData()) {
                            this.isLoading = true;
                            if (this.entity.setupTalentDetailEntity.autoCalBoolIndicator)
                                this.getAutoCalcDetail('TalentAutocompleteChange');
                            else
                                this.saveTalent('TalentAutocompleteChange');
                            this.searchModel.talentId = value.itemValue;
                            this.searchModel.selectedTalentData = this.getItemFromContainer(this.autoDataSource.talentList, this.searchModel.talentId, false);
                        }
                    }
                    if (this.searchModel.menuCode == 'R' || this.searchModel.menuCode == 'P' || this.searchModel.menuCode == 'A') {
                        this.selectedRow = { dataItem: this.gridData.data.filter(d => d.talentMadeForMarketId == value.itemValue)[0] };
                        this.entity = this.selectedRow.dataItem;
                        this.changeTalentDetail();
                        this.searchModel.talentId = value.itemValue;
                        this.searchModel.selectedTalentData = this.getItemFromContainer(this.autoDataSource.talentList, this.searchModel.talentId, false);
                    }
                    if (this.searchModel.menuCode == 'Y') {
                        this.selectedRow = { dataItem: this.gridData.data.filter(d => d.talentMadeForMarketId == value.itemValue)[0] };
                        this.entity = this.selectedRow.dataItem;
                        this.highlightedRows = [];
                        this.highlightedRows.push(this.selectedRow.dataItem.myIndex);
                        this.setGridScrollPosition();
                        this.searchModel.talentId = value.itemValue;
                        this.searchModel.selectedTalentData = this.getItemFromContainer(this.autoDataSource.talentList, this.searchModel.talentId, false);
                    }
                    this.searchModel.advanceId = null;
                }
                break;
            default: break;
        }
    }

    public onClearDatepicker(value, source) {
        this.entity.setupTalentDetailEntity.contractDate = this.entity.setupTalentDetailEntity.contractDateSelected = null;
        this.autoCalcIndicator = true;
        this.getTalentAdditionalDetail();
    }

    public onChangeDatepicker(value, source) {
        this.entity.setupTalentDetailEntity.contractDateSelected = value ? value : null;
        this.entity.setupTalentDetailEntity.contractDate = value ? this.ConvertToStringDateFormatFullLength(value) : null;
    }

    public postLoadGridData() {
        this.isLoading = true;
        this.disableButtonAccess();
        var selectedData = JSON.parse(localStorage.getItem("setupTalentPayeeBeneficMetaData"));
        if (selectedData) {
            this.selectedRow = { dataItem: this.gridData.data.filter(d => d.talentMadeForMarketId == selectedData.talentMadeForMarketId)[0] };
            this.onSelectGridRow(this.selectedRow);
            this.highlightedRows = [];
            this.highlightedRows.push(this.selectedRow.dataItem.myIndex);
            localStorage.removeItem("setupTalentPayeeBeneficMetaData");
        }
        if (!this.selectedRow && this.gridData.total > 0) {
            this.highlightedRows = [];
            this.highlightedRows.push(0);
            this.onSelectGridRow({ dataItem: this.gridData.data[0] });
        }
        if (this.gridData.total == 0)
            this.closeChild();
        this.setGridScrollPosition();
    }

    private changeWinTagId() {
        if (this.searchModel.talentMenuCode == 'T')
            this.globalSettings.winTagId = this.buttonPanelAccess.windowTag = "NPRS2301";
        if (this.searchModel.talentMenuCode == 'R')
            this.globalSettings.winTagId = this.buttonPanelAccess.windowTag = "NPRS2330";
        if (this.searchModel.talentMenuCode == 'P')
            this.globalSettings.winTagId = this.buttonPanelAccess.windowTag = "NPRS2339";
        if (this.searchModel.talentMenuCode == 'A')
            this.globalSettings.winTagId = this.buttonPanelAccess.windowTag = "NPRS2346";
        if (this.searchModel.talentMenuCode == 'E')
            this.globalSettings.winTagId = this.buttonPanelAccess.windowTag = "NPRS2348";
        this.actualButtonPanelMatrix = null;
        this.GetWindowAccessForUserRole();
    }

    private disableButtonAccess() {
        if (this.GridResult && this.GridResult.length > 0)
            if (this.searchModel.completeDate)
                this.setButtonPanelAccess(true, false, true);
            else
                this.setButtonPanelAccess(false, false, false);
        else {
            if (this.searchModel.completeDate)
                this.setButtonPanelAccess(true, true, true);
            else
                this.setButtonPanelAccess(false, true, true);
        }
    }

    public postonSelectGridRow(e) {
        this.selectedPayee = '';
        this.enviOptions.toggleMainMenu = true;
        this.reInitializeEntity();
        this.clickType = 'singleClick';
        this.talentHeader = this.searchModel.talentMenuCode == "T" ? 'Talent Detail' : (this.searchModel.talentMenuCode == 'R' ? 'Talent Release Market' :
            (this.searchModel.talentMenuCode == 'P' ? 'Payment Overrides' : (this.searchModel.talentMenuCode == 'A' ? 'Talent Advance' :
                (this.searchModel.talentMenuCode == 'E' ? 'Advance Earned' : this.talentHeader))));
        this.customGridData = null;
        this.customGridResult = [];
        this.searchModel.releaseToMarketDescription = e.dataItem.talentName + ' - ' + e.dataItem.taxId;
        this.searchModel.setupTalentPayeeBeneficMetaData = {
            guildName: e.dataItem.guildName, talentName: e.dataItem.talentName + ' - ' + e.dataItem.taxId, guildStakeholderRoleId: e.dataItem.guildStakeholderRoleId,
            talentMadeForMarketId: e.dataItem.talentMadeForMarketId, productId: this.searchModel.productId, talentStakeholderRoleId: e.dataItem.talentStakeholderRoleId, calledFrom: "SetupTalent",
            selectedContract: this.searchModel.contractCode, selectedMenu: this.searchModel.talentMenuCode
        };
        this.getGridSelectedRecord({ talentMadeForMarketId: e.dataItem.talentMadeForMarketId, actionType: "TalentDetail" });
        if (this.searchModel.talentMenuCode == 'R') {
            this.isLoading = true;
            this.service.SearchDataForDetail({ talentMadeForMarketId: e.dataItem.talentMadeForMarketId, actionType: "R2MList" }, this.controllerName).subscribe(result => {
                if (result.json().message.status) {
                    this.customGridResult = result.json().entity.setupTalentR2MGridModel;
                    this.customGridResult.forEach((d, index) => {
                        d.myIndex = index;
                        d.payIndicator = d.payIndicator == true ? "Y" : "N";
                        d.marketIncludeIndicator = d.marketIncludeIndicator == true ? "Y" : "N";
                        d.overridePercentage = d.overridePercentage ? Number(d.overridePercentage) : null;
                    });
                    this.customGridData = this.loadDataCustom(this.customGridResult);
                }
                else {
                    this.showMessage(result.json().message.lastUserMessage, UserMessages.showMessageTitle, result.json().message.userMessages);
                    this.customGridData = this.loadDataCustom(this.customGridResult)
                }
                this.isLoading = false;
            },
                function (error) { this.isLoading = false; });
        }
        if (this.searchModel.talentMenuCode == 'P') {
            this.isLoading = true;
            this.service.SearchDataForDetail({ talentMadeForMarketId: e.dataItem.talentMadeForMarketId, actionType: "PymtOverrideList" }, this.controllerName).subscribe(result => {
                if (result.json().message.status) {
                    this.customGridResult = result.json().entity.setupTalentPymtOverrideGridModel;
                    this.customGridResult.forEach((d, index) => {
                        d.myIndex = index;
                        if (!d.overridePymtAmount)
                            d.overridePymtAmount = 0.00;
                        if (!d.additionalPymtAmount)
                            d.additionalPymtAmount = 0.00;
                        d.overridePymtPercentage = d.overridePymtPercentage ? Number(d.overridePymtPercentage) : 0.00;
                    });
                    this.customGridData = this.loadDataCustom(this.customGridResult);
                }
                else {
                    this.showMessage(result.json().message.lastUserMessage, UserMessages.showMessageTitle, result.json().message.userMessages);
                    this.customGridData = this.loadDataCustom(this.customGridResult);
                }
                this.isLoading = false;
            },
                function (error) { this.isLoading = false; });
        }
        if (this.searchModel.talentMenuCode == 'E') {
            this.isLoading = true;
            this.service.SearchDataForDetail({ talentMadeForMarketId: e.dataItem.talentMadeForMarketId, actionType: "GetAdvanceList", mode: "GetAdvanceEarnedDetailsList" }, this.controllerName).subscribe(result => {
                if (result.json().message.status) {
                    this.customGridResult = result.json().entity.setupTalentAdvanceListEntity;
                    this.customGridResult.forEach((d, index) => {
                        d.myIndex = index;
                        if (d.subGridData)
                            d.subGridData.forEach((o) => {
                                if (o.date)
                                    o.date = this.ConvertToStringDateFormatFullLength(this.ConvertToDateFormat(o.date));
                            })
                    });
                    this.customGridData = this.loadDataCustom(this.customGridResult);
                }
                else {
                    this.showMessage(result.json().message.lastUserMessage, UserMessages.showMessageTitle, result.json().message.userMessages);
                    this.customGridData = this.loadDataCustom(this.customGridResult);
                }
                this.isLoading = false;
            }, function (error) { this.isLoading = false; });
        }
        if (this.searchModel.talentMenuCode == 'A') {
            this.isLoading = true;
            this.searchModel.advanceId = null;
            this.service.SearchDataForDetail({ talentMadeForMarketId: e.dataItem.talentMadeForMarketId, actionType: "GetAdvanceList", mode: "GetAdvanceDetailsList" }, this.controllerName).subscribe(result => {
                if (result.json().message.status) {
                    this.customGridResult = result.json().entity.setupTalentAdvanceListEntity;
                    this.searchModel.totalAdvanceAmount = result.json().entity.setupTalentAdvanceListEntity ? (result.json().entity.setupTalentAdvanceListEntity.length > 0 ? result.json().entity.setupTalentAdvanceListEntity[0].totalTalentAdvanceAmount : null) : null;
                    this.customGridResult = this.customGridResult.map((i, index) => {
                        i.myIndex = index;
                        i.subGridData.map((o) => {
                            o.r2mGroupCode = o.r2mGroupCode ? o.r2mGroupCode : 'ALL';
                            o.r2mCode = o.r2mCode ? o.r2mCode : 'ALL';
                            o.exclude = o.exclude ? 'Y' : 'N';
                        });
                        return i;
                    });
                    this.customGridData = this.loadDataCustom(this.customGridResult);
                }
                else {
                    this.showMessage(result.json().message.lastUserMessage, UserMessages.showMessageTitle, result.json().message.userMessages);
                    this.customGridData = this.loadDataCustom(this.customGridResult);
                }
                this.isLoading = false;
            }, function (error) { this.isLoading = false; });
        }
        this.panSize = 30;
    }

    public postonDoubleClickGridRow(e) {
        this.selectedPayee = '';
        this.reInitializeEntity();
        this.clickType = 'doubleClick';
        this.searchModel.setupTalentPayeeBeneficMetaData = {
            guildName: e.dataItem.guildName, talentName: e.dataItem.talentName + ' - ' + e.dataItem.taxId, guildStakeholderRoleId: e.dataItem.guildStakeholderRoleId,
            talentMadeForMarketId: e.dataItem.talentMadeForMarketId, productId: this.searchModel.productId, talentStakeholderRoleId: e.dataItem.talentStakeholderRoleId, calledFrom: "SetupTalent",
            selectedContract: this.searchModel.contractCode, selectedMenu: this.searchModel.talentMenuCode
        };
        this.mode = UserMessages.PageModeView;
        if (this.searchModel.talentMenuCode == 'T')
            this.getTalentDetail({ talentMadeForMarketId: e.dataItem.talentMadeForMarketId, actionType: "TalentDetail" });
        this.talentHeader = this.searchModel.talentMenuCode == "T" ? 'Talent Detail' : (this.searchModel.talentMenuCode == 'R' ? 'Talent Release Market' :
            (this.searchModel.talentMenuCode == 'P' ? 'Payment Overrides' : (this.searchModel.talentMenuCode == 'A' ? 'Talent Advance' :
                (this.searchModel.talentMenuCode == 'E' ? 'Advance Earned' : this.talentHeader))));
        this.autoDataSource.menuList = [];
        if (this.searchModel.completeDate)
            this.autoDataSource.menuList.push(this.getItemFromContainer(this.autoDataSource.talentMenuList, this.searchModel.talentMenuCode));
        else {
            this.autoDataSource.menuList.push({ itemValue: 'T', itemData: 'Talent Detail' });
            this.autoDataSource.menuList.push({ itemValue: 'R', itemData: 'Release-To-Markets' });
            this.autoDataSource.menuList.push({ itemValue: 'P', itemData: 'Payment Overrides' });
            this.autoDataSource.menuList.push({ itemValue: 'A', itemData: 'Talent Advance' });
            this.autoDataSource.menuList.push({ itemValue: 'Y', itemData: 'Payees' });
        }
        this.searchModel.menuCode = this.searchModel.talentMenuCode;
        this.searchModel.selectedMenuData = this.getItemFromContainer(this.autoDataSource.menuList, this.searchModel.menuCode);
        this.searchModel.talentId = this.selectedRow.dataItem.talentMadeForMarketId;
        this.searchModel.advanceId = null;
        this.autoservice.GetListItemData({ ItemData: this.searchModel.contractCode, itemValue: this.searchModel.productId }, ApiActionName.GetTalentList).subscribe(results => {
            this.autoDataSource.talentList = results.json();
            this.searchModel.selectedTalentData = this.getItemFromContainer(this.autoDataSource.talentList, this.searchModel.talentId, false);
        }, errData => { this.isLoading = false });
    }

    private getTalentDetail(searchContext): void {
        this.isLoading = true;
        this.service.SearchDataForDetail(searchContext, this.controllerName).subscribe(result => {
            if (result.json().message.status) {
                this.entity.setupTalentDetailEntity = result.json().entity.setupTalentDetailEntity;
                if (this.entity.setupTalentDetailEntity.proRataPercentage != null)
                    this.entity.setupTalentDetailEntity.proRataPercentage = Number(this.entity.setupTalentDetailEntity.proRataPercentage);
                this.service.SearchDataForDetail({ productId: this.searchModel.productId, contractVersionId: this.entity.setupTalentDetailEntity.overrideContractVersionId ? this.entity.setupTalentDetailEntity.overrideContractVersionId : this.searchModel.contractCode, actionType: "FieldDisplay", productType: this.searchModel.tvIndicator == "0" ? "TITLE" : "TV" }, this.controllerName).subscribe(results => {
                    if (results.json().message.status) {
                        this.searchModel.setupTalentDetailFieldDisplayEntity = results.json().entity.setupTalentDetailFieldDisplayEntity;
                        this.postSelectedRecord();
                    }
                    else {
                        this.showMessage(results.json().message.lastUserMessage, UserMessages.showMessageTitle, results.json().message.userMessages);
                        this.isLoading = false;
                    }
                }, function (error) { this.isLoading = false; });
            }
            else {
                this.showMessage(result.json().message.lastUserMessage, UserMessages.showMessageTitle, result.json().message.userMessages);
                this.isLoading = false;
            }
        }, function (error) { this.isLoading = false; });
    }

    private getTalentAdditionalDetail() {
        this.isLoading = true;
        forkJoin([this.autoservice.GetListItemData({ itemData: this.entity.setupTalentDetailEntity.contractDate, itemValue: this.searchModel.contractCode }, ApiActionName.GetTalentContractVersionList),
        this.service.SearchDataForDetail({ contractVersionId: this.searchModel.contractCode, actionType: "TalentDetailGuild" }, this.controllerName),
        this.service.SearchDataForDetail({ contractVersionId: this.searchModel.contractCode, actionType: "TalentDetailOverrideStatus" }, this.controllerName),
        this.service.SearchDataForDetail({ talentStakeholderRoleId: this.entity.setupTalentDetailEntity.talentStakeholderRoleId, productId: this.searchModel.productId, actionType: "TalentDetailPayeeList", mode: this.mode }, this.controllerName),
        this.service.SearchDataForDetail({ productId: this.searchModel.productId, contractVersionId: this.entity.setupTalentDetailEntity.overrideContractVersionId ? this.entity.setupTalentDetailEntity.overrideContractVersionId : this.searchModel.contractCode, actionType: "FieldDisplay", productType: this.searchModel.tvIndicator == "0" ? "TITLE" : "TV" }, this.controllerName),]).subscribe(results => {
            this.autoDataSource.talentDetailVersionList = results[0].json();
            if (this.autoDataSource.talentDetailVersionList.length > 0) {
                if (this.entity.setupTalentDetailEntity.overrideContractVersionId)
                    this.entity.setupTalentDetailEntity.selectedVersionData = this.getItemData(this.autoDataSource.talentDetailVersionList, this.entity.setupTalentDetailEntity.overrideContractVersionId, null);
                else {
                    if (this.autoDataSource.talentDetailVersionList.length == 1) {
                        this.entity.setupTalentDetailEntity.overrideContractVersionId = this.getFirstItemValueFromContainer(this.autoDataSource.talentDetailVersionList);
                        this.entity.setupTalentDetailEntity.selectedVersionData = this.getFirstItemDataFromContainer(this.autoDataSource.talentDetailVersionList);
                    }
                }
                this.autoDataSource.talentDetailVersionList.unshift({ itemData: "NoOverride " + '(' + this.autoDataSource.talentDetailVersionList.length + " Options(s)" + ')', itemValue: null });
                if (!this.entity.setupTalentDetailEntity.overrideContractVersionId) {
                    this.entity.setupTalentDetailEntity.overrideContractVersionId = this.getFirstItemValueFromContainer(this.autoDataSource.talentDetailVersionList);
                    this.entity.setupTalentDetailEntity.selectedVersionData = this.getFirstItemDataFromContainer(this.autoDataSource.talentDetailVersionList);
                }
            }
            else {
                this.autoDataSource.talentDetailVersionList.unshift({ itemData: "NoOverride " + '(' + this.autoDataSource.talentDetailVersionList.length + " Options(s)" + ')', itemValue: null });
                this.entity.setupTalentDetailEntity.overrideContractVersionId = this.getFirstItemValueFromContainer(this.autoDataSource.talentDetailVersionList);
                this.entity.setupTalentDetailEntity.selectedVersionData = this.getFirstItemDataFromContainer(this.autoDataSource.talentDetailVersionList);
            }
            if (results[1].json().message.status)
                this.entity.setupTalentDetailGuildEntity = results[1].json().entity.setupTalentDetailGuildEntity;
            else
                this.showMessage(results[1].json().message.lastUserMessage, UserMessages.showMessageTitle, results[1].json().message.userMessages);
            if (results[2].json().message.status)
                this.entity.setupTalentDetailOverrideStatusEntity = results[2].json().entity.setupTalentDetailOverrideStatusEntity;
            else
                this.showMessage(results[2].json().message.lastUserMessage, UserMessages.showMessageTitle, results[2].json().message.userMessages);
            if (results[4].json().message.status)
                this.entity.setupTalentDetailFieldDisplayEntity = results[4].json().entity.setupTalentDetailFieldDisplayEntity;
            else
                this.showMessage(results[4].json().message.lastUserMessage, UserMessages.showMessageTitle, results[4].json().message.userMessages);
            if (this.entity.setupTalentDetailEntity.autoCalculateIndicator == 1)
                if (this.entity.setupTalentDetailEntity.daysWorked == null || this.entity.setupTalentDetailEntity.initCompAmount == null)
                    this.entity.setupTalentDetailEntity.pickupTimeSalaryUnits = null;
            this.bindTalentPayeeList(results[3]);
        }, errData => { this.isLoading = false });
    }

    public postSelectedRecord() {
        this.entity.setupTalentPayeeListUpdateEntity = new SetupTalentPayeeListEntity();
        this.entity.setupTalentDetailGuildEntity = new SetupTalentDetailGuildEntity();
        this.entity.setupTalentDetailEntity.minorWithHolding ? this.entity.setupTalentDetailEntity.minorWithHolding = this.entity.setupTalentDetailEntity.minorWithHolding * 100 : null;
        this.entity.setupTalentDetailEntity.contractDateSelected = this.ConvertToDateFormat(this.entity.setupTalentDetailEntity.contractDate);
        if (this.entity.setupTalentDetailEntity.proRataPercentage != null)
            this.entity.setupTalentDetailEntity.proRataPercentage = Number(this.entity.setupTalentDetailEntity.proRataPercentage);
        if (this.entity.setupTalentDetailEntity.autoCalculateIndicator == 1) {
            this.entity.setupTalentDetailEntity.autoCalBoolIndicator = true;
            if (this.searchModel.setupTalentDetailFieldDisplayEntity.ptBaseAmount == "S")
                if (this.entity.setupTalentDetailEntity.systemPtBaseAmount != "" && this.entity.setupTalentDetailEntity.systemPtBaseAmount != null)
                    this.entity.setupTalentDetailEntity.ptBaseAmount = this.entity.setupTalentDetailEntity.systemPtBaseAmount;
            if (this.searchModel.setupTalentDetailFieldDisplayEntity.hbsvodMinAmount == "S")
                if (this.entity.setupTalentDetailEntity.systemHBSVODMinAmount != "" && this.entity.setupTalentDetailEntity.systemHBSVODMinAmount != null)
                    this.entity.setupTalentDetailEntity.hbsvodMinAmount = this.entity.setupTalentDetailEntity.systemHBSVODMinAmount;
            if (this.searchModel.setupTalentDetailFieldDisplayEntity.applicationMinAmount == "S")
                this.entity.setupTalentDetailEntity.applicationMinAmount = this.entity.setupTalentDetailEntity.systemApplicationMinAmount;
            if (this.searchModel.setupTalentDetailFieldDisplayEntity.ffreMinAmount == "S")
                this.entity.setupTalentDetailEntity.ffreMinAmount = this.entity.setupTalentDetailEntity.systemFFREMinAmount;
            if (this.searchModel.setupTalentDetailFieldDisplayEntity.units == "S")
                this.entity.setupTalentDetailEntity.units = this.entity.setupTalentDetailEntity.systemUnits;
            if (this.searchModel.setupTalentDetailFieldDisplayEntity.pickupTimeSalaryUnits == "S")
                this.entity.setupTalentDetailEntity.pickupTimeSalaryUnits = this.entity.setupTalentDetailEntity.systemPickupTimeSalaryUnits;
            if (this.searchModel.setupTalentDetailFieldDisplayEntity.baseUnits == "S")
                this.entity.setupTalentDetailEntity.baseUnits = this.entity.setupTalentDetailEntity.systemBaseUnits;
            if (this.searchModel.setupTalentDetailFieldDisplayEntity.suppPenCeilingAmount == "S")
                this.entity.setupTalentDetailEntity.suppPenCeilingAmount = this.entity.setupTalentDetailEntity.systemSuppPenCeilingAmount;
            if (this.searchModel.setupTalentDetailFieldDisplayEntity.otherPenCeilingAmount == "S")
                this.entity.setupTalentDetailEntity.otherPenCeilingAmount = this.entity.setupTalentDetailEntity.systemOtherPenCeilingAmount;
        }
        else
            this.entity.setupTalentDetailEntity.autoCalBoolIndicator = false;
        if (this.clickType == 'doubleClick')
            this.getTalentAdditionalDetail();
        if (this.entity.setupTalentDetailEntity.talentStakeholderRoleId != null) {
            let searchModelStk = localStorage.getItem("selectedStakeholder") ? JSON.parse(localStorage.getItem("selectedStakeholder")) : null;
            if (searchModelStk) {
                localStorage.setItem("selectedStakeholder", JSON.stringify({
                    "stakeholderId": searchModelStk.stakeholderId, "stakeholderName": this.entity.setupTalentDetailEntity.talentName, "stakeholderRoleId": this.entity.setupTalentDetailEntity.talentStakeholderRoleId,
                    "productString": searchModelStk.productString, "massUpdateIndicator": searchModelStk.massUpdateIndicator, "stakeholderSSN": this.entity.setupTalentDetailEntity.talentSSN
                }));
                searchModelStk.stakeholderRoleId = this.entity.setupTalentDetailEntity.talentStakeholderRoleId
            }
            else {
                localStorage.setItem("selectedStakeholder", JSON.stringify({
                    "stakeholderName": this.entity.setupTalentDetailEntity.talentName, "stakeholderRoleId": this.entity.setupTalentDetailEntity.talentStakeholderRoleId, "stakeholderSSN": this.entity.setupTalentDetailEntity.talentSSN
                }));
            }
        }
    }

    public dataStateChangeCustom(state: DataStateChangeEvent): void {
        this.customGridState = state;
        this.customGridData = process(this.customGridResult, this.customGridState);
    }

    public resetFilterCustom(): void {
        this.customGridState.filter = undefined;
        this.customGridData = { data: this.customGridResult, total: this.customGridResult.length };
    }

    public postclickUpdateRecord() {
        this.isLoading = true;
        this.searchModel.talentId = this.selectedRow.dataItem.talentMadeForMarketId;
        this.autoservice.GetListItemData({ ItemData: this.searchModel.contractCode, itemValue: this.searchModel.productId }, ApiActionName.GetTalentList).subscribe(results => {
            this.autoDataSource.talentList = results.json();
            this.searchModel.selectedTalentData = this.getItemFromContainer(this.autoDataSource.talentList, this.searchModel.talentId, false);
        }, errData => { this.isLoading = false });
        if (this.searchModel.completeDate) {
            this.clickType = '';
            this.autoDataSource.menuList = [];
            this.autoDataSource.menuList.push({ itemValue: 'Y', itemData: 'Payees' });
            this.searchModel.menuCode = this.autoDataSource.menuList[0].itemValue;
            this.searchModel.selectedMenuData = this.autoDataSource.menuList[0];
            this.isLoading = false;
        }
        else {
            this.clickType = 'doubleClick';
            this.entity = this.selectedRow.dataItem;
            this.reInitializeEntity();
            this.autoDataSource.menuList = [];
            this.autoDataSource.menuList.push({ itemValue: 'T', itemData: 'Talent Detail' });
            this.autoDataSource.menuList.push({ itemValue: 'R', itemData: 'Release-To-Markets' });
            this.autoDataSource.menuList.push({ itemValue: 'P', itemData: 'Payment Overrides' });
            this.autoDataSource.menuList.push({ itemValue: 'A', itemData: 'Talent Advance' });
            this.autoDataSource.menuList.push({ itemValue: 'Y', itemData: 'Payees' });
            if (this.searchModel.talentMenuCode == 'T') {
                this.getTalentDetail({ talentMadeForMarketId: this.entity.talentMadeForMarketId, actionType: "TalentDetail" });
            }
            else if (this.searchModel.talentMenuCode == 'R') {
                this.talentHeader = 'Talent Release Market';
                this.isLoading = false;
            }
            else if (this.searchModel.talentMenuCode == 'P') {
                this.talentHeader = 'Payment Overrides';
                this.isLoading = false;
            }
            else if (this.searchModel.talentMenuCode == 'A') {
                this.talentHeader = 'Talent Advance';
                this.isLoading = false;
            }
            this.searchModel.menuCode = this.searchModel.talentMenuCode;
            this.searchModel.selectedMenuData = this.getItemFromContainer(this.autoDataSource.menuList, this.searchModel.menuCode);
        }
    }

    public postInsertUpdateGrid() {
        if (this.mode == 'Edit') {
            this.searchModel.talentMenuCode = this.searchModel.menuCode ? this.searchModel.menuCode : null;
            this.searchModel.selectedTalentMenuData = this.getItemFromContainer(this.autoDataSource.talentMenuList, this.searchModel.menuCode);
            this.changeWinTagId();
        }
        if (this.entity.actionType == "TalentDetail") {
            if (this.entity.setupTalentDetailGuildEntity.guildStakeholderRoleId == SetupTalentConstant.GuildStakeholderRoleId) {
                this.isLoading = true;
                this.service.SearchDataForDetail({ productId: this.searchModel.productId, actionType: "WGACount" }, this.controllerName).subscribe(result => {
                    if (!result.json().message.status)
                        this.showMessage(result.json().message.lastUserMessage, UserMessages.showMessageTitle, result.json().message.userMessages);
                    this.getTalentData();
                }, function (error) { this.isLoading = false; });
            }
            else
                this.getTalentData();
        }
    }

    public postonDeleteGridRow() {
        if (this.entity.setupTalentDetailGuildEntity.guildStakeholderRoleId == SetupTalentConstant.GuildStakeholderRoleId) {
            this.isLoading = true;
            this.service.SearchDataForDetail({ productId: this.searchModel.productId, actionType: "WGACount" }, this.controllerName).subscribe(result => {
                if (!result.json().message.status)
                    this.showMessage(result.json().message.lastUserMessage, UserMessages.showMessageTitle, result.json().message.userMessages);
                this.getTalentData();
            }, function (error) { this.isLoading = false; });
        }
        else
            this.getTalentData();
    }

    public onClickRecalc() {
        if ((this.searchModel.setupTalentDetailFieldDisplayEntity.streamingMin == 'M' || this.searchModel.selectedContractSubstringData == 'WGA') && (this.entity.setupTalentDetailEntity.selectedWgaTeamFlagData == null)) {
            this.showMessage("WGA Team Flag not selected").subscribe(result => {
                this.setFocusAfterValidation("WGATeamFlag");
            });
            return false;
        }
        if (this.entity.setupTalentDetailEntity.showDays == "N")
            this.entity.setupTalentDetailEntity.daysWorked = 1;
        if (this.entity.setupTalentDetailEntity.jobCategoryCode != "" && this.entity.setupTalentDetailEntity.jobCategoryCode != null &&
            (this.entity.setupTalentDetailEntity.daysWorked != "" && this.entity.setupTalentDetailEntity.daysWorked != null) && this.entity.setupTalentDetailEntity.autoCalculateIndicator) {
            if (this.entity.setupTalentDetailEntity.showDays == "N")
                this.entity.setupTalentDetailEntity.daysWorked = null;
            this.autoCalcIndicator = true;
        }
        this.getTalentAdditionalDetail();
    }

    private bindTalentPayeeList(result) {
        if (result.json().message.status) {
            this.autoDataSource.talentDetailPayeeList = [];
            this.entity.setupTalentDetailPayeeListEntity = result.json().entity.setupTalentDetailPayeeListEntity;
            if (this.entity.setupTalentDetailPayeeListEntity.length > 0) {
                this.entity.setupTalentDetailPayeeListEntity.forEach((d) => {
                    this.autoDataSource.talentDetailPayeeList.push({ itemValue: d.stakeholderRoleId, itemData: d.completeString });
                });
                if (this.selectedPayee != "" && this.selectedPayee != null) {
                    this.entity.setupTalentDetailEntity.selectedPayeeStakeholderRoleData = this.selectedPayee;
                    this.entity.setupTalentDetailEntity.payeeStakeholderRoleId = this.getItemValue(this.autoDataSource.talentDetailPayeeList, this.selectedPayee, null);
                    this.entity.setupTalentDetailEntity.payeeLegacyId = this.selectedPayee.substring(0, this.selectedPayee.indexOf('-', 0));
                    this.entity.setupTalentDetailEntity.payeeType = (this.selectedPayee.indexOf("Beneficiary") > -1) ? "B" : (this.selectedPayee.indexOf("Corporation") > -1) ? "C" : "E";
                    this.entity.setupTalentDetailEntity.selectedPayeeName = this.selectedPayee;
                }
                else {
                    let obj = this.entity.setupTalentDetailPayeeListEntity.find(i => i.legacyId == this.entity.setupTalentDetailEntity.payeeLegacyId);
                    this.entity.setupTalentDetailEntity.payeeLegacyId = obj ? obj.legacyId : null;
                    this.entity.setupTalentDetailEntity.payeeStakeholderRoleId = obj ? obj.stakeholderRoleId : null;
                    this.entity.setupTalentDetailEntity.payeeType = obj ? obj.type : null;
                    this.selectedPayee = obj ? obj.completeString : '';
                    this.entity.setupTalentDetailEntity.selectedPayeeStakeholderRoleData = this.selectedPayee;
                    this.entity.setupTalentDetailEntity.payeeStakeholderRoleId = this.getItemValue(this.autoDataSource.talentDetailPayeeList, this.selectedPayee, null);
                    this.entity.setupTalentDetailEntity.selectedPayeeName = this.entity.setupTalentDetailEntity.payeeName;
                }
            }
            else {
                this.autoDataSource.talentDetailPayeeList.push({ itemValue: 0, itemData: "No Payee Setup" });
                this.entity.setupTalentDetailEntity.payeeStakeholderRoleId = this.getFirstItemValueFromContainer(this.autoDataSource.talentDetailPayeeList);
                this.entity.setupTalentDetailEntity.selectedPayeeStakeholderRoleData = this.getFirstItemDataFromContainer(this.autoDataSource.talentDetailPayeeList);
            }
        }
        else {
            this.showMessage(result.json().message.lastUserMessage, UserMessages.showMessageTitle, result.json().message.userMessages);
            this.autoDataSource.talentDetailPayeeList = [];
            this.autoDataSource.talentDetailPayeeList.push({ itemValue: 0, itemData: "No Payee Setup" });
            this.entity.setupTalentDetailEntity.payeeStakeholderRoleId = this.getFirstItemValueFromContainer(this.autoDataSource.talentDetailPayeeList);
            this.entity.setupTalentDetailEntity.selectedPayeeStakeholderRoleData = this.getFirstItemDataFromContainer(this.autoDataSource.talentDetailPayeeList);
        }
        if (this.autoCalcIndicator)
            this.getAutoCalcDetail(null);
        else
            this.postAdditionalDetail();
    }

    public checkFormValid() {
        return (!this.entity.talentName || (this.searchModel.setupTalentDetailFieldDisplayEntity.talentRoleId == 'M' ? !this.entity.setupTalentDetailEntity.talentRoleDescription : false)
            || (this.searchModel.setupTalentDetailFieldDisplayEntity.jobCategoryCode == 'M' ? !this.entity.setupTalentDetailEntity.talentJobCategory : false) ||
            (this.searchModel.setupTalentDetailFieldDisplayEntity.daysWorked == 'M' ? (this.entity.setupTalentDetailEntity.daysWorked != null ? false : true) : false) ||
            (this.searchModel.setupTalentDetailFieldDisplayEntity.initCompAmount == 'M' ? (this.entity.setupTalentDetailEntity.initCompAmount != null ? false : true) : false) ||
            (this.searchModel.setupTalentDetailFieldDisplayEntity.ptBaseAmount == 'M' ? (this.entity.setupTalentDetailEntity.ptBaseAmount != null ? false : true) : false) ||
            (this.searchModel.setupTalentDetailFieldDisplayEntity.hbsvodMinAmount == 'M' ? (this.entity.setupTalentDetailEntity.hbsvodMinAmount != null ? false : true) : false) ||
            (this.searchModel.setupTalentDetailFieldDisplayEntity.applicationMinAmount == 'M' ? (this.entity.setupTalentDetailEntity.applicationMinAmount != null ? false : true) : false) ||
            (this.searchModel.setupTalentDetailFieldDisplayEntity.streamingMin == 'M' ? (this.entity.setupTalentDetailEntity.streamingMin != null ? false : true) : false) ||
            (this.searchModel.setupTalentDetailFieldDisplayEntity.ffreMinAmount == 'M' ? (this.entity.setupTalentDetailEntity.ffreMinAmount != null ? false : true) : false) ||
            (this.searchModel.setupTalentDetailFieldDisplayEntity.additionalFeesAmount == 'M' ? (this.entity.setupTalentDetailEntity.additionalFeesAmount != null ? false : true) : false) ||
            (this.searchModel.setupTalentDetailFieldDisplayEntity.starIndicator == 'M' ? (this.entity.setupTalentDetailEntity.starIndicator != null ? false : true) : false) ||
            (this.searchModel.setupTalentDetailFieldDisplayEntity.proRataPercentage == 'M' ? (this.entity.setupTalentDetailEntity.proRataPercentage != null ? false : true) : false) ||
            (this.searchModel.setupTalentDetailFieldDisplayEntity.numberOfLikeTalentRoles == 'M' ? !this.entity.setupTalentDetailEntity.numberOfLikeTalentRoles : false) ||
            (this.searchModel.setupTalentDetailFieldDisplayEntity.payTaxCode == 'M' ? !this.entity.setupTalentDetailEntity.payTaxCode : false) ||
            (this.searchModel.setupTalentDetailFieldDisplayEntity.cityCode == 'M' ? !this.entity.setupTalentDetailEntity.cityCode : false) ||
            (this.searchModel.setupTalentDetailFieldDisplayEntity.payPensionIndicator == 'M' ? (this.entity.setupTalentDetailEntity.payPensionIndicator != null ? false : true) : false) ||
            (this.searchModel.setupTalentDetailFieldDisplayEntity.units == 'M' ? (this.entity.setupTalentDetailEntity.units != null ? false : true) : false) ||
            (this.searchModel.setupTalentDetailFieldDisplayEntity.pickupTimeSalaryUnits == 'M' ? (this.entity.setupTalentDetailEntity.pickupTimeSalaryUnits != null ? false : true) : false) ||
            (this.searchModel.setupTalentDetailFieldDisplayEntity.pickupBaseAmount == 'M' ? (this.entity.setupTalentDetailEntity.baseAmount != null ? false : true) : false) ||
            (this.searchModel.setupTalentDetailFieldDisplayEntity.baseAmount == 'M' ? (this.entity.setupTalentDetailEntity.baseAmount != null ? false : true) : false) ||
            (this.searchModel.setupTalentDetailFieldDisplayEntity.baseUnits == 'M' ? (this.entity.setupTalentDetailEntity.baseUnits != null ? false : true) : false) ||
            (this.searchModel.setupTalentDetailFieldDisplayEntity.suppPenCeilingAmount == 'M' ? (this.entity.setupTalentDetailEntity.suppPenCeilingAmount != null ? false : true) : false) ||
            (this.searchModel.setupTalentDetailFieldDisplayEntity.otherPenCeilingAmount == 'M' ? (this.entity.setupTalentDetailEntity.otherPenCeilingAmount != null ? false : true) : false) ||
            (this.searchModel.setupTalentDetailFieldDisplayEntity.participantIndicator == 'M' ? (this.entity.setupTalentDetailEntity.participantIndicator != null ? false : true) : false) ||
            (this.searchModel.setupTalentDetailFieldDisplayEntity.recoupAmount == 'M' ? (this.entity.setupTalentDetailEntity.recoupAmount != null ? false : true) : false) ||
            (this.searchModel.setupTalentDetailFieldDisplayEntity.pensionBfAmount == 'M' ? (this.entity.setupTalentDetailEntity.pensionBfAmount != null ? false : true) : false) ||
            (this.searchModel.setupTalentDetailFieldDisplayEntity.minorWithHold == 'M' ? (this.entity.setupTalentDetailEntity.minorWithHolding != null ? false : true) : false) ||
            (this.entity.setupTalentDetailEntity.contractDateSelected ? !this.entity.setupTalentDetailEntity.overrideContractVersionId : false) || this.disableSaveButton);
    }

    private postAdditionalDetail() {
        this.isLoading = true;
        if (this.searchModel.setupTalentDetailFieldDisplayEntity.talentRoleId != 'N') {
            if (this.entity.setupTalentDetailGuildEntity.guildName == "SAG") {
                this.autoservice.GetListItemData({ ItemData: this.searchModel.productId, itemValue: this.entity.setupTalentDetailGuildEntity.guildStakeholderRoleId }, ApiActionName.GetTalentApplicationRoleList).subscribe(result => {
                    this.autoDataSource.talentCategoryList = result.json();
                    this.entity.setupTalentDetailEntity.talentRoleDescription = this.entity.setupTalentDetailEntity.talentRoleDescription ? this.getItemData(this.autoDataSource.talentCategoryList, this.entity.setupTalentDetailEntity.talentRoleId, null) : null;
                }, errData => { this.isLoading = false });
            }
            else {
                this.autoservice.GetListItemData({ ItemData: this.searchModel.productId, itemValue: this.entity.setupTalentDetailGuildEntity.guildStakeholderRoleId }, ApiActionName.GetTalentRoleList).subscribe(result => {
                    this.autoDataSource.talentCategoryList = result.json();
                    this.entity.setupTalentDetailEntity.talentRoleDescription = this.entity.setupTalentDetailEntity.talentRoleDescription ? this.getItemData(this.autoDataSource.talentCategoryList, this.entity.setupTalentDetailEntity.talentRoleId, null) : null;
                }, errData => { this.isLoading = false });
            }
        }
        if (this.searchModel.setupTalentDetailFieldDisplayEntity.jobCategoryCode != 'N') {
            this.autoservice.GetListItemData({ itemValue: this.entity.setupTalentDetailEntity.overrideContractVersionId ? this.entity.setupTalentDetailEntity.overrideContractVersionId : this.searchModel.contractCode }, ApiActionName.GetTalentJobCategoryList).subscribe(result => {
                this.autoDataSource.jobCategoryList = result.json();
                this.entity.setupTalentDetailEntity.talentJobCategory = this.getItemData(this.autoDataSource.jobCategoryList, this.entity.setupTalentDetailEntity.jobCategoryCode, null);
            }, errData => { this.isLoading = false });
        }
        if (this.searchModel.setupTalentDetailFieldDisplayEntity.daysWorked != 'N')
            this.entity.setupTalentDetailEntity.showDays = "Y";
        else this.entity.setupTalentDetailEntity.showDays = "N";
        this.service.SearchDataForDetail({
            productId: this.searchModel.productId,
            guildStakeholderRoleId: this.entity.setupTalentDetailGuildEntity.guildStakeholderRoleId,
            contractVersionId: this.searchModel.contractCode,
            talentMadeForMarketId: this.entity.talentMadeForMarketId,
            talentStakeholderRoleId: this.entity.setupTalentDetailEntity.talentStakeholderRoleId,
            contractDate: this.entity.setupTalentDetailEntity.contractDate,
            overrideContractVersionId: this.entity.setupTalentDetailEntity.overrideContractVersionId,
            initCompAmount: this.entity.setupTalentDetailEntity.initCompAmount,
            jobCategoryCode: this.entity.setupTalentDetailEntity.jobCategoryCode,
            daysWorked: this.entity.setupTalentDetailEntity.daysWorked,
            wgaTeamFlag: this.entity.setupTalentDetailEntity.wgaTeamFlag,
            suppPenCeilingAmount: this.entity.setupTalentDetailEntity.suppPenCeilingAmount,
            otherPenCeilingAmount: this.entity.setupTalentDetailEntity.otherPenCeilingAmount,
            hbsvodMinAmount: this.entity.setupTalentDetailEntity.hbsvodMinAmount, actionType: "TalentDetailAutoCalc"
        }, this.controllerName).subscribe(result => {
            if (result.json().message.status) {
                this.entity.setupTalentDetailAutoCalcEntity = result.json().entity.setupTalentDetailAutoCalcEntity;
                if (this.entity.setupTalentDetailAutoCalcEntity && this.entity.setupTalentDetailEntity.autoCalBoolIndicator) {
                    if (this.entity.setupTalentDetailAutoCalcEntity.suppPenCeilingAmount != null)
                        this.entity.setupTalentDetailEntity.suppPenCeilingAmount = this.entity.setupTalentDetailAutoCalcEntity.suppPenCeilingAmount
                    if (this.entity.setupTalentDetailAutoCalcEntity.otherPenCeilingAmount != null)
                        this.entity.setupTalentDetailEntity.otherPenCeilingAmount = this.entity.setupTalentDetailAutoCalcEntity.otherPenCeilingAmount;
                    if (this.entity.setupTalentDetailEntity.jobCategoryCode && this.entity.setupTalentDetailAutoCalcEntity.units != null)
                        this.entity.setupTalentDetailEntity.units = this.entity.setupTalentDetailAutoCalcEntity.units;
                }
            }
            else
                this.showMessage(result.json().message.lastUserMessage, UserMessages.showMessageTitle, result.json().message.userMessages);
        }, function (error) { this.isLoading = false; });
        if (this.searchModel.setupTalentDetailFieldDisplayEntity.payTaxCode != 'N') {
            this.autoservice.GetListItemData({ itemValue: this.searchModel.productId }, ApiActionName.GetTaxLocationList).subscribe(result => {
                this.autoDataSource.taxLocationList = result.json();
                if (this.mode == UserMessages.PageModeAdd && this.autoDataSource.taxLocationList) {
                    var selectedKey: string;
                    for (let i = 0; i < this.autoDataSource.taxLocationList.length; i++) {
                        if (this.autoDataSource.taxLocationList[i].sort == 1) {
                            selectedKey = this.autoDataSource.taxLocationList[i].itemValue;
                            break;
                        }
                        selectedKey = this.autoDataSource.taxLocationList[i].itemValue;
                    }
                    this.entity.setupTalentDetailEntity.payTaxCode = selectedKey;
                }
                this.entity.setupTalentDetailEntity.taxingLocation = this.getItemData(this.autoDataSource.taxLocationList, this.entity.setupTalentDetailEntity.payTaxCode, null);
            }, errData => { this.isLoading = false });
        }
        if (this.searchModel.selectedContractSubstringData == 'WGA' && this.searchModel.setupTalentDetailFieldDisplayEntity.streamingMin != 'N') {
            this.autoservice.GetListItemData({ itemData: SetupTalentConstant.WGAFlag }, ApiActionName.GetWGAFlagsCommonCodeList).subscribe(result => {
                this.autoDataSource.wgaFlagList = result.json();
                this.entity.setupTalentDetailEntity.selectedWgaTeamFlagData = this.getItemData(this.autoDataSource.wgaFlagList, this.entity.setupTalentDetailEntity.wgaTeamFlag, null);
            }, errData => { this.isLoading = false });
        }
        if (this.mode == 'Add') {
            this.searchModel.setupTalentDetailFieldDisplayEntity.starIndicator != 'N' ? (this.entity.setupTalentDetailEntity.starIndicator = this.entity.setupTalentDetailEntity.starIndicator ? true : false) : null;
            this.searchModel.setupTalentDetailFieldDisplayEntity.payPensionIndicator != 'N' ? (this.entity.setupTalentDetailEntity.payPensionIndicator = this.entity.setupTalentDetailEntity.payPensionIndicator ? true : false) : null;
            this.searchModel.setupTalentDetailFieldDisplayEntity.participantIndicator != 'N' ? (this.entity.setupTalentDetailEntity.participantIndicator = this.entity.setupTalentDetailEntity.participantIndicator ? true : false) : null;
        }
        if (this.saveRecord) {
            this.saveRecord = false;
            this.saveTalent('save');
        }
        if (this.kendonumeric) {
            this.kendonumeric.map((i) => {
                var name = i.hostElement.nativeElement.getAttribute("name");
                if (name == 'initCompAmount' || name == 'ptBaseAmount' || name == 'hbsvodMinAmount' || name == 'applicationMinAmount' ||
                    name == 'streamingMin' || name == 'ffreMinAmount' || name == 'additionalFeesAmount' || name == 'overrideBaseAmount' ||
                    name == 'baseAmount' || name == 'suppPenCeilingAmount' || name == 'otherPenCeilingAmount' || name == 'recoupAmount' ||
                    name == 'recoupedAmount' || name == 'pensionBfAmount')
                    i.numericInput.nativeElement.setAttribute('maxlength', 18);
                if (name == 'daysWorked' || name == 'units' || name == 'pickupTimeSalaryUnits')
                    i.numericInput.nativeElement.setAttribute('maxlength', 6);
                if (name == 'baseUnits')
                    i.numericInput.nativeElement.setAttribute('maxlength', 4);
                if (name == 'proRataPercentage')
                    i.numericInput.nativeElement.setAttribute('maxlength', 8);
                if (name == 'numberOfLikeTalentRoles')
                    i.numericInput.nativeElement.setAttribute('maxlength', 12);
            });
        }
        this.isLoading = false;
    }

    private getAutoCalcDetail(mode) {
        this.autoCalcIndicator = false;
        if (this.searchModel.setupTalentDetailFieldDisplayEntity.ptBaseAmount == "S")
            this.entity.setupTalentDetailEntity.ptBaseAmount = null;
        if (this.searchModel.setupTalentDetailFieldDisplayEntity.hbsvodMinAmount == "S")
            this.entity.setupTalentDetailEntity.hbsvodMinAmount = null;
        this.entity.setupTalentDetailEntity.applicationMinAmount = null;
        this.entity.setupTalentDetailEntity.ffreMinAmount = null;
        this.entity.setupTalentDetailEntity.units = null;
        this.entity.setupTalentDetailEntity.pickupTimeSalaryUnits = null;
        this.entity.setupTalentDetailEntity.baseUnits = null;
        this.entity.setupTalentDetailEntity.streamingMin = null;
        this.service.SearchDataForDetail({
            productId: this.searchModel.productId,
            guildStakeholderRoleId: this.entity.setupTalentDetailGuildEntity.guildStakeholderRoleId,
            contractVersionId: this.searchModel.contractCode,
            talentMadeForMarketId: this.entity.talentMadeForMarketId,
            talentStakeholderRoleId: this.entity.setupTalentDetailEntity.talentStakeholderRoleId,
            contractDate: this.entity.setupTalentDetailEntity.contractDate,
            overrideContractVersionId: this.entity.setupTalentDetailEntity.overrideContractVersionId,
            initCompAmount: this.entity.setupTalentDetailEntity.initCompAmount,
            jobCategoryCode: this.entity.setupTalentDetailEntity.jobCategoryCode,
            daysWorked: this.entity.setupTalentDetailEntity.daysWorked,
            wgaTeamFlag: this.entity.setupTalentDetailEntity.wgaTeamFlag,
            suppPenCeilingAmount: this.entity.setupTalentDetailEntity.suppPenCeilingAmount,
            otherPenCeilingAmount: this.entity.setupTalentDetailEntity.otherPenCeilingAmount,
            hbsvodMinAmount: this.entity.setupTalentDetailEntity.hbsvodMinAmount, actionType: "TalentDetailAutoCalc"
        }, this.controllerName).subscribe(result => {
            if (result.json().message.status) {
                this.entity.setupTalentDetailAutoCalcEntity = result.json().entity.setupTalentDetailAutoCalcEntity;
                if (this.entity.setupTalentDetailAutoCalcEntity) {
                    if (this.entity.setupTalentDetailAutoCalcEntity.ptBaseAmount != null)
                        if (this.searchModel.setupTalentDetailFieldDisplayEntity.ptBaseAmount == "S")
                            this.entity.setupTalentDetailEntity.ptBaseAmount = this.entity.setupTalentDetailAutoCalcEntity.ptBaseAmount
                    if (this.entity.setupTalentDetailAutoCalcEntity.applicationMinAmount != null)
                        this.entity.setupTalentDetailEntity.applicationMinAmount = this.entity.setupTalentDetailAutoCalcEntity.applicationMinAmount
                    if (this.entity.setupTalentDetailAutoCalcEntity.units != null)
                        this.entity.setupTalentDetailEntity.units = this.entity.setupTalentDetailAutoCalcEntity.units
                    if (this.entity.setupTalentDetailAutoCalcEntity.pickupTimeSalaryUnits != null)
                        this.entity.setupTalentDetailEntity.pickupTimeSalaryUnits = this.entity.setupTalentDetailAutoCalcEntity.pickupTimeSalaryUnits
                    if (this.entity.setupTalentDetailAutoCalcEntity.baseUnits)
                        this.entity.setupTalentDetailEntity.baseUnits = this.entity.setupTalentDetailAutoCalcEntity.baseUnits
                    if (this.entity.setupTalentDetailAutoCalcEntity.suppPenCeilingAmount != null)
                        this.entity.setupTalentDetailEntity.suppPenCeilingAmount = this.entity.setupTalentDetailAutoCalcEntity.suppPenCeilingAmount
                    if (this.entity.setupTalentDetailAutoCalcEntity.otherPenCeilingAmount != null)
                        this.entity.setupTalentDetailEntity.otherPenCeilingAmount = this.entity.setupTalentDetailAutoCalcEntity.otherPenCeilingAmount
                    if (this.entity.setupTalentDetailEntity.autoCalBoolIndicator)
                        if (this.entity.setupTalentDetailAutoCalcEntity.streamingMin != null)
                            this.entity.setupTalentDetailEntity.streamingMin = this.entity.setupTalentDetailAutoCalcEntity.streamingMin
                    if (this.entity.setupTalentDetailAutoCalcEntity.hbsvodMinAmount != null)
                        if (this.searchModel.setupTalentDetailFieldDisplayEntity.hbsvodMinAmount == "S")
                            this.entity.setupTalentDetailEntity.hbsvodMinAmount = this.entity.setupTalentDetailAutoCalcEntity.hbsvodMinAmount
                    if (this.entity.setupTalentDetailAutoCalcEntity.ffreMinAmount != null)
                        this.entity.setupTalentDetailEntity.ffreMinAmount = this.entity.setupTalentDetailAutoCalcEntity.ffreMinAmount
                }
                else {
                    this.entity.setupTalentDetailEntity.units = "";
                    this.entity.setupTalentDetailEntity.pickupTimeSalaryUnits = "";
                    this.entity.setupTalentDetailEntity.baseUnits = "";
                    if (this.searchModel.setupTalentDetailFieldDisplayEntity.ptBaseAmount == "S")
                        this.entity.setupTalentDetailEntity.ptBaseAmount = "";
                    if (this.searchModel.setupTalentDetailFieldDisplayEntity.hbsvodMinAmount == "S")
                        this.entity.setupTalentDetailEntity.hbsvodMinAmount = "";
                    this.entity.setupTalentDetailEntity.applicationMinAmount = "";
                    this.entity.setupTalentDetailEntity.ffreMinAmount = "";
                    this.entity.setupTalentDetailEntity.suppPenCeilingAmount = "";
                    this.entity.setupTalentDetailEntity.otherPenCeilingAmount = "";
                    this.entity.setupTalentDetailEntity.streamingMin = "";
                }
            }
            else
                this.showMessage(result.json().message.lastUserMessage, UserMessages.showMessageTitle, result.json().message.userMessages);
            if (mode == null)
                this.postAdditionalDetail()
            if (mode == 'update' || mode == 'NextTalent' || mode == 'PreviousTalent' || mode == 'TalentAutocompleteChange' || mode == 'AddNextTalent')
                this.saveTalent(mode)
        }, function (error) { this.isLoading = false; });
    }

    private openFlyoffSearch(mode) {
        this.flyOffMode = mode;
        switch (this.flyOffMode) {
            case "stakeholderSearch":
                this.flyOffTitle = "Stakeholder Search";
                break;
            case "setupReport":
                this.flyOffTitle = "NPRS2344 - Talent Setup Report Request";
                break;
            default: break;
        }
    }

    public postClearFlyOffSearch(source) {
        this.entity.talentName = null;
        this.entity.setupTalentDetailEntity.talentStakeholderRoleId = null;
        this.reInitializeEntity();
    }

    private closeSearch() {
        if (this.flyOffMode == "stakeholderSearch")
            setTimeout(() => { this.setFocusAfterValidation('talentName', 'HTML') });
        this.flyOffMode = "";
        this.flyOffTitle = "";
        this.tempFlyoffRow = null;
    }

    private onClickflyoff(e) {
        this.tempFlyoffRow = e;
    }

    private ondblClickflyoff(e) {
        this.entity.talentName = e.dataItem.name;
        this.entity.setupTalentDetailEntity.talentStakeholderRoleId = e.dataItem.stakeHolderRoleId;
        this.entity.setupTalentDetailEntity.autoCalBoolIndicator = true;
        this.entity.setupTalentDetailEntity.autoCalculateIndicator = 1;
        this.selectedPayee = '';
        this.getTalentAdditionalDetail();
        this.getInputfocusElem();
        this.closeSearch();
    }

    private onFlyOffOk() {
        if (!this.tempFlyoffRow) {
            this.showMessage(UserMessages.okselectRecord);
            return;
        }
        this.ondblClickflyoff(this.tempFlyoffRow);
    }

    public onClickAdd() {
        this.entity = new Entity();
        this.reInitializeEntity();
        this.onClickAddRecord();
    }

    public onChangeAutoCalc(value) {
        value ? this.entity.setupTalentDetailEntity.autoCalculateIndicator = 1 : this.entity.setupTalentDetailEntity.autoCalculateIndicator = 0;
    }

    public onBlurDaysWorked(e) {
        if (!this.numberRangeValidationWithFocus(this.entity.setupTalentDetailEntity.daysWorked, this.entity.setupTalentDetailGuildEntity.guildName == 'AFTRA' ? 0.00 : 0.01, 999.99, 'Days Worked should range only between ' + (this.entity.setupTalentDetailGuildEntity.guildName == 'AFTRA' ? 0.00 : 0.01) + ' and 999.99', "daysWorked"))
            return false;
        else {
            this.autoCalcIndicator = true;
            this.getTalentAdditionalDetail();
        }
    }

    public onBlurInitCompAmount() {
        if (!this.numberRangeValidationWithFocus(this.entity.setupTalentDetailEntity.initCompAmount, -999999999999.99, 999999999999.99, 'Init. Comp should range only between -999,999,999,999.99 and 999,999,999,999.99', "initCompAmount"))
            return false;
        else {
            this.autoCalcIndicator = true;
            this.getTalentAdditionalDetail();
        }
    }

    public TalentDetailSubmitData(mode) {
        if (this.validateData()) {
            if (mode == 'save') {
                this.isLoading = true;
                this.saveRecord = true;
                this.onClickRecalc();
            }
            if (mode == 'update') {
                this.isLoading = true;
                if (this.entity.setupTalentDetailEntity.autoCalBoolIndicator)
                    this.getAutoCalcDetail(mode);
                else
                    this.saveTalent(mode)
            }
            if (mode == 'delete') {
                this.searchModel.menuCode = null;
                this.saveTalent(mode);
            }
        }
    }

    private reInitializeEntity() {
        this.entity.setupTalentDetailEntity = new SetupTalentDetailEntity();
        this.entity.setupTalentDetailGuildEntity = new SetupTalentDetailGuildEntity();
        this.entity.setupTalentPayeeListUpdateEntity = new SetupTalentPayeeListEntity();
    }

    public onClickDelete() {
        if (this.selectedRow) {
            this.disableAllButtons();
            this.mode = UserMessages.PageModeDelete;
            this.setTogglePanel(true, true, false);
            this.ChangePanSizeToMin();
            this.clickType = 'doubleClick';
            if (this.searchModel.talentMenuCode == 'T') {
                this.autoDataSource.menuList = [];
                this.autoDataSource.menuList.push({ itemValue: 'T', itemData: 'Talent Detail' });
                this.autoDataSource.menuList.push({ itemValue: 'R', itemData: 'Release-To-Markets' });
                this.autoDataSource.menuList.push({ itemValue: 'P', itemData: 'Payment Overrides' });
                this.autoDataSource.menuList.push({ itemValue: 'Y', itemData: 'Payees' });
                this.searchModel.menuCode = this.searchModel.talentMenuCode;
                this.searchModel.selectedMenuData = this.getItemFromContainer(this.autoDataSource.menuList, this.searchModel.menuCode);
                this.searchModel.talentId = this.selectedRow.dataItem.talentMadeForMarketId;
                this.autoservice.GetListItemData({ ItemData: this.searchModel.contractCode, itemValue: this.searchModel.productId }, ApiActionName.GetTalentList).subscribe(results => {
                    this.autoDataSource.talentList = results.json();
                    this.searchModel.selectedTalentData = this.getItemFromContainer(this.autoDataSource.talentList, this.searchModel.talentId, false);
                }, errData => { this.isLoading = false });
                this.entity = this.selectedRow.dataItem;
                this.reInitializeEntity();
                this.getTalentDetail({ talentMadeForMarketId: this.entity.talentMadeForMarketId, actionType: "TalentDetail" });
            }
        }
        else
            this.showMessage(UserMessages.SelectRowFromGrid, UserMessages.showMessageTitle);
    }

    public RefreshTalent(e) {
        this.entity.taxId = null;
        this.entity.talentName = null;
        this.entity.setupTalentDetailEntity.talentStakeholderRoleId = null;
        this.reInitializeEntity();
    }

    public onBlurTalent() {
        if (this.entity.taxId) {
            this.isLoading = true;
            this.service.SearchDataForDetail({ taxId: this.entity.taxId, actionType: "SSNDetail" }, this.controllerName).subscribe(result => {
                if (result.json().message.status) {
                    this.entity.setupTalentDetailSSNDetailEntity = result.json().entity.setupTalentDetailSSNDetailEntity;
                    if (this.entity.setupTalentDetailSSNDetailEntity) {
                        this.entity.talentName = this.entity.setupTalentDetailSSNDetailEntity.talentName;
                        this.entity.setupTalentDetailEntity.talentStakeholderRoleId = this.entity.setupTalentDetailSSNDetailEntity.stakeholderRoleId;
                        this.entity.setupTalentDetailEntity.autoCalBoolIndicator = true;
                        this.entity.setupTalentDetailEntity.autoCalculateIndicator = 1;
                        this.selectedPayee = '';
                        this.getTalentAdditionalDetail();
                    }
                    else {
                        this.entity.talentName = "No Record found";
                        this.isLoading = false;
                    }
                }
                else {
                    this.showMessage(result.json().message.lastUserMessage, UserMessages.showMessageTitle, result.json().message.userMessages);
                    this.isLoading = false;
                }
            }, function (error) { this.isLoading = false; });
        }
    }

    public postOnReturn() {
        if (this.selectedRow)
            this.postonSelectGridRow(this.selectedRow);
        this.searchModel.menuCode = null;
    }

    public closeChild() {
        this.close();
        if (this.selectedRow)
            this.onSelectGridRow(this.selectedRow);
        this.searchModel.menuCode = null;
    }

    public onclickSaveSuccess(message) {
        if (message.status) {
            this.showToastrMessage(message.lastUserMessage, '', ToasterType.Success);
            if (this.searchModel.menuCode == 'T' || this.searchModel.menuCode == 'R' || this.searchModel.menuCode == 'P')
                this.onChangeAutoComplete(this.getItemFromContainer(this.autoDataSource.talentMenuList, this.searchModel.menuCode), 'searchMenu');
            if (message.primaryKey == "TalentR2M" || message.primaryKey == "TalentPymtOverride") {
                if (message.outParam.talentMadeForMarketId != this.selectedRow.dataItem.talentMadeForMarketId)
                    this.selectedRow = { dataItem: this.gridData.data.filter(d => d.talentMadeForMarketId == message.outParam.talentMadeForMarketId)[0] };
                this.getTalentData();
            }
            if (message.primaryKey == "UpdatePayeeList") {
                this.searchModel.menuCode = 'Y';
                this.searchModel.talentMenuCode = 'T';
                this.searchModel.selectedTalentMenuData = this.getItemFromContainer(this.autoDataSource.talentMenuList, this.searchModel.talentMenuCode);
                if (message.outParam.talentMadeForMarketId != this.selectedRow.dataItem.talentMadeForMarketId) {
                    this.selectedRow = { dataItem: this.gridData.data.filter(d => d.talentMadeForMarketId == message.outParam.talentMadeForMarketId)[0] };
                    this.entity = this.selectedRow.dataItem;
                    this.highlightedRows = [];
                    this.highlightedRows.push(this.selectedRow.dataItem.myIndex);
                }
                this.isLoading = true;
                forkJoin([this.service.SearchDataForDetail({ productId: this.searchModel.productId, contractVersionId: this.searchModel.contractCode, actionType: "CompleteDate" }, this.controllerName),
                this.service.SearchDataForDetail({ productId: this.searchModel.productId, contractVersionId: this.searchModel.contractCode, actionType: "FieldDisplay", productType: this.searchModel.tvIndicator == "0" ? "TITLE" : "TV" }, this.controllerName),
                this.service.SearchData({ productId: this.searchModel.productId, contractVersionId: this.searchModel.contractCode }, this.controllerName)]).subscribe(results => {
                    if (results[0].json().message.status)
                        this.searchModel.completeDate = results[0].json().entity.setupCompleteDate;
                    else
                        this.showMessage(results[0].json().message.lastUserMessage, UserMessages.showMessageTitle, results[0].json().message.userMessages);
                    if (results[1].json().message.status)
                        this.searchModel.setupTalentDetailFieldDisplayEntity = results[1].json().entity.setupTalentDetailFieldDisplayEntity;
                    else
                        this.showMessage(results[1].json().message.lastUserMessage, UserMessages.showMessageTitle, results[1].json().message.userMessages);
                    this.gridData = null;
                    this.GridResult = null;
                    this.message = results[2].json != undefined ? results[2].json().message : results[2].message;
                    if (this.message.status) {
                        this.GridResult = results[2].entityList ? results[2].entityList : results[2].json().entityList;
                        this.getGridSelectedRecord({ talentMadeForMarketId: this.selectedRow.dataItem.talentMadeForMarketId, actionType: "TalentDetail" });
                        this.loadData();
                    }
                    else {
                        this.showMessage(this.message.lastUserMessage, UserMessages.showMessageTitle, this.message.userMessages);
                        this.loadData();
                    }
                    this.isLoading = false;
                }, errData => { this.isLoading = false });
            }
            if (message.primaryKey == "TalentAdvanceAUD") {
                this.searchModel.talentMenuCode = this.searchModel.menuCode ? this.searchModel.menuCode : null;
                this.searchModel.selectedTalentMenuData = this.getItemFromContainer(this.autoDataSource.talentMenuList, this.searchModel.menuCode);
                this.changeWinTagId();
                this.getTalentData();
            }
            if (message.primaryKey != "UpdatePayeeList")
                this.close();
        }
        else
            this.showMessage(message.lastUserMessage, UserMessages.showMessageTitle, message.userMessages);
    }

    public onClickPayeesBenefic() {
        localStorage.setItem("setupTalentPayeeBeneficMetaData", JSON.stringify(this.searchModel.setupTalentPayeeBeneficMetaData));
        this.globalSettings.currentScreen.routelink = "/residuals/setup/talent-payees-benefic";
        this.navigateToParentChildPage(this.globalSettings, this.zone);
    }

    public onBlurContractDate() {
        if (!this.validateDate(this.entity.setupTalentDetailEntity.contractDate)) {
            if (this.entity.setupTalentDetailEntity.contractDate == Formats.DatePlaceHolder)
                this.entity.setupTalentDetailEntity.contractDate = null;
            else {
                this.showMessage("Invalid Contract Date").subscribe(result => {
                    this.setFocusAfterValidation("ContractDate");
                });
                return;
            }
        }
        if (this.entity.setupTalentDetailEntity.contractDateSelected && !this.isValidDateRange("Contract Date", this.entity.setupTalentDetailEntity.contractDateSelected))
            return;
        this.autoCalcIndicator = true;
        this.getTalentAdditionalDetail();
    }

    private saveTalent(e) {
        this.entity.actionType = "TalentDetail";
        this.entity.productId = this.searchModel.productId
        this.entity.contractVersionId = this.searchModel.contractCode;
        if (!(this.searchModel.setupTalentDetailFieldDisplayEntity.talentRoleId != 'N')) {
            this.entity.setupTalentDetailEntity.talentRoleId = null;
            this.entity.setupTalentDetailEntity.talentRoleDescription = null;
        }
        if (!(this.searchModel.setupTalentDetailFieldDisplayEntity.jobCategoryCode != 'N')) {
            this.entity.setupTalentDetailEntity.jobCategoryCode = null;
            this.entity.setupTalentDetailEntity.talentJobCategory = null;
        }
        if (!(this.searchModel.setupTalentDetailFieldDisplayEntity.daysWorked != 'N'))
            this.entity.setupTalentDetailEntity.daysWorked = null;
        if (!(this.searchModel.setupTalentDetailFieldDisplayEntity.initCompAmount != 'N'))
            this.entity.setupTalentDetailEntity.initCompAmount = null;
        if (!(this.searchModel.setupTalentDetailFieldDisplayEntity.ptBaseAmount != 'N'))
            this.entity.setupTalentDetailEntity.ptBaseAmount = null;
        if (!(this.searchModel.setupTalentDetailFieldDisplayEntity.hbsvodMinAmount != 'N'))
            this.entity.setupTalentDetailEntity.hbsvodMinAmount = null;
        if (!(this.searchModel.setupTalentDetailFieldDisplayEntity.applicationMinAmount != 'N'))
            this.entity.setupTalentDetailEntity.applicationMinAmount = null;
        if (!(this.searchModel.setupTalentDetailFieldDisplayEntity.ffreMinAmount != 'N'))
            this.entity.setupTalentDetailEntity.ffreMinAmount = null;
        if (!(this.searchModel.setupTalentDetailFieldDisplayEntity.additionalFeesAmount != 'N'))
            this.entity.setupTalentDetailEntity.additionalFeesAmount = null;
        if (!(this.searchModel.setupTalentDetailFieldDisplayEntity.starIndicator != 'N'))
            this.entity.setupTalentDetailEntity.starIndicator = null;
        if (!(this.searchModel.setupTalentDetailFieldDisplayEntity.proRataPercentage != 'N'))
            this.entity.setupTalentDetailEntity.proRataPercentage = null;
        if (!(this.searchModel.setupTalentDetailFieldDisplayEntity.payTaxCode != 'N')) {
            this.entity.setupTalentDetailEntity.payTaxCode = null;
            this.entity.setupTalentDetailEntity.taxingLocation = null;
        }
        if (!(this.searchModel.setupTalentDetailFieldDisplayEntity.cityCode != 'N'))
            this.entity.setupTalentDetailEntity.cityCode = null;
        if (!(this.searchModel.setupTalentDetailFieldDisplayEntity.payPensionIndicator != 'N'))
            this.entity.setupTalentDetailEntity.payPensionIndicator = false;
        if (!(this.searchModel.setupTalentDetailFieldDisplayEntity.units != 'N'))
            this.entity.setupTalentDetailEntity.units = null;
        if (!(this.searchModel.setupTalentDetailFieldDisplayEntity.pickupTimeSalaryUnits != 'N'))
            this.entity.setupTalentDetailEntity.pickupTimeSalaryUnits = null;
        if (!(this.searchModel.setupTalentDetailFieldDisplayEntity.baseAmount != 'N'))
            this.entity.setupTalentDetailEntity.baseAmount = null;
        if (!(this.searchModel.setupTalentDetailFieldDisplayEntity.baseUnits != 'N'))
            this.entity.setupTalentDetailEntity.baseUnits = null;
        if (!(this.searchModel.setupTalentDetailFieldDisplayEntity.suppPenCeilingAmount != 'N'))
            this.entity.setupTalentDetailEntity.suppPenCeilingAmount = null;
        if (!(this.searchModel.setupTalentDetailFieldDisplayEntity.otherPenCeilingAmount != 'N'))
            this.entity.setupTalentDetailEntity.otherPenCeilingAmount = null;
        if (!(this.searchModel.setupTalentDetailFieldDisplayEntity.participantIndicator != 'N'))
            this.entity.setupTalentDetailEntity.participantIndicator = null;
        if (!(this.searchModel.setupTalentDetailFieldDisplayEntity.recoupAmount != 'N'))
            this.entity.setupTalentDetailEntity.recoupAmount = null;
        if (!(this.searchModel.setupTalentDetailFieldDisplayEntity.recoupedAmount != 'N'))
            this.entity.setupTalentDetailEntity.recoupedAmount = null;
        if (!(this.searchModel.setupTalentDetailFieldDisplayEntity.pensionBfAmount != 'N'))
            this.entity.setupTalentDetailEntity.pensionBfAmount = null;
        if (!(this.searchModel.setupTalentDetailFieldDisplayEntity.minorWithHolding != 'N'))
            this.entity.setupTalentDetailEntity.minorWithHolding = null;
        else
            if (this.entity.setupTalentDetailEntity.minorWithHolding != null)
                this.entity.setupTalentDetailEntity.minorWithHolding = this.entity.setupTalentDetailEntity.minorWithHolding / 100;
        if (!(this.searchModel.setupTalentDetailFieldDisplayEntity.streamingMin != 'N'))
            this.entity.setupTalentDetailEntity.streamingMin = null;
        if (!(this.searchModel.selectedContractSubstringData == 'WGA' && this.searchModel.setupTalentDetailFieldDisplayEntity.streamingMin != 'N')) {
            this.entity.setupTalentDetailEntity.wgaTeamFlag = null;
            this.entity.setupTalentDetailEntity.selectedWgaTeamFlagData = null;
        }
        if (this.entity.setupTalentDetailEntity.autoCalculateIndicator) {
            this.entity.setupTalentDetailEntity.systemPtBaseAmount = this.entity.setupTalentDetailEntity.ptBaseAmount;
            this.entity.setupTalentDetailEntity.systemHBSVODMinAmount = this.entity.setupTalentDetailEntity.hbsvodMinAmount;
            this.entity.setupTalentDetailEntity.systemApplicationMinAmount = this.entity.setupTalentDetailEntity.applicationMinAmount;
            this.entity.setupTalentDetailEntity.systemFFREMinAmount = this.entity.setupTalentDetailEntity.ffreMinAmount;
            this.entity.setupTalentDetailEntity.systemUnits = this.entity.setupTalentDetailEntity.units;
            this.entity.setupTalentDetailEntity.systemPickupTimeSalaryUnits = this.entity.setupTalentDetailEntity.pickupTimeSalaryUnits;
            this.entity.setupTalentDetailEntity.systemSuppPenCeilingAmount = this.entity.setupTalentDetailEntity.suppPenCeilingAmount;
            this.entity.setupTalentDetailEntity.systemOtherPenCeilingAmount = this.entity.setupTalentDetailEntity.otherPenCeilingAmount;
        }
        else {
            this.entity.setupTalentDetailEntity.systemPtBaseAmount = null;
            this.entity.setupTalentDetailEntity.systemHBSVODMinAmount = null;
            this.entity.setupTalentDetailEntity.systemApplicationMinAmount = null;
            this.entity.setupTalentDetailEntity.systemUnits = null;
            this.entity.setupTalentDetailEntity.systemPickupTimeSalaryUnits = null;
            this.entity.setupTalentDetailEntity.hdnSystemBaseUnits = null;
            this.entity.setupTalentDetailEntity.systemSuppPenCeilingAmount = null;
            this.entity.setupTalentDetailEntity.systemOtherPenCeilingAmount = null;
        }
        if (this.mode == 'Delete')
            this.onClickDeleteRecord();
        else
            if (e == 'update') {
                this.disableSaveButton = true;
                this.isLoading = true;
                this.service.InsertUpdateData(this.entity, this.controllerName).subscribe(result => {
                    this.message = result.json();
                    this.disableSaveButton = false;
                    if (!this.message.status) {
                        this.showMessage(this.message.lastUserMessage, UserMessages.showMessageTitle, this.message.userMessages);
                        this.isLoading = false;
                    }
                    else {
                        if (this.entity.setupTalentDetailGuildEntity.guildStakeholderRoleId == SetupTalentConstant.GuildStakeholderRoleId) {
                            this.isLoading = true;
                            this.service.SearchDataForDetail({ productId: this.searchModel.productId, actionType: "WGACount" }, this.controllerName).subscribe(result => {
                                if (!result.json().message.status)
                                    this.showMessage(result.json().message.lastUserMessage, UserMessages.showMessageTitle, result.json().message.userMessages);
                            }, function (error) { this.isLoading = false; });
                        }
                        this.autoCalcIndicator = true;
                        this.getTalentDetail({ talentMadeForMarketId: this.entity.talentMadeForMarketId, actionType: "TalentDetail" });
                    }
                    if (this.entity.setupTalentDetailEntity.minorWithHolding != null)
                        this.entity.setupTalentDetailEntity.minorWithHolding = this.entity.setupTalentDetailEntity.minorWithHolding * 100;
                }, function (error) { this.isLoading = false; });
            }
            else
                if (e == 'PreviousTalent' || e == 'NextTalent' || e == 'TalentAutocompleteChange' || e == 'AddNextTalent') {
                    this.disableSaveButton = true;
                    this.isLoading = true;
                    this.service.InsertUpdateData(this.entity, this.controllerName).subscribe(result => {
                        this.message = result.json();
                        this.disableSaveButton = false;
                        if (this.message.status) {
                            if (this.entity.setupTalentDetailGuildEntity.guildStakeholderRoleId == SetupTalentConstant.GuildStakeholderRoleId) {
                                this.isLoading = true;
                                this.service.SearchDataForDetail({ productId: this.searchModel.productId, actionType: "WGACount" }, this.controllerName).subscribe(result => {
                                    if (!result.json().message.status)
                                        this.showMessage(result.json().message.lastUserMessage, UserMessages.showMessageTitle, result.json().message.userMessages);
                                }, function (error) { this.isLoading = false; });
                            }
                            if (e == 'PreviousTalent' || e == 'NextTalent')
                                this.onchangeTalent(e);
                            if (e == 'TalentAutocompleteChange') {
                                this.selectedRow = { dataItem: this.gridData.data.filter(d => d.talentMadeForMarketId == this.searchModel.talentId)[0] };
                                this.entity = this.selectedRow.dataItem;

                                this.changeTalentDetail();
                            }
                            if (e == 'AddNextTalent') {
                                this.isLoading = true;
                                forkJoin([this.service.SearchDataForDetail({ productId: this.searchModel.productId, contractVersionId: this.searchModel.contractCode, actionType: "CompleteDate" }, this.controllerName),
                                this.service.SearchDataForDetail({ productId: this.searchModel.productId, contractVersionId: this.searchModel.contractCode, actionType: "FieldDisplay", productType: this.searchModel.tvIndicator == "0" ? "TITLE" : "TV" }, this.controllerName),
                                this.service.SearchData({ productId: this.searchModel.productId, contractVersionId: this.searchModel.contractCode }, this.controllerName)]).subscribe(results => {
                                    if (results[0].json().message.status)
                                        this.searchModel.completeDate = results[0].json().entity.setupCompleteDate;
                                    else
                                        this.showMessage(results[0].json().message.lastUserMessage, UserMessages.showMessageTitle, results[0].json().message.userMessages);
                                    if (results[1].json().message.status)
                                        this.searchModel.setupTalentDetailFieldDisplayEntity = results[1].json().entity.setupTalentDetailFieldDisplayEntity;
                                    else
                                        this.showMessage(results[1].json().message.lastUserMessage, UserMessages.showMessageTitle, results[1].json().message.userMessages);
                                    this.gridData = null;
                                    this.GridResult = null;
                                    this.selectedRow = null;
                                    this.message = results[2].json != undefined ? results[2].json().message : results[2].message;
                                    if (this.message.status) {
                                        this.GridResult = results[2].entityList ? results[2].entityList : results[2].json().entityList;
                                        this.loadData();
                                    }
                                    else {
                                        this.showMessage(this.message.lastUserMessage, UserMessages.showMessageTitle, this.message.userMessages);
                                        this.loadData();
                                    }
                                    this.isLoading = false;
                                }, errData => { this.isLoading = false });
                                this.entity = new Entity();
                                this.reInitializeEntity();
                                this.entity.Flag = this.ActionFlags.Add;
                            }
                        }
                        else {
                            this.showMessage(this.message.lastUserMessage, UserMessages.showMessageTitle, this.message.userMessages);
                            this.isLoading = false;
                        }
                        if (this.entity.setupTalentDetailEntity.minorWithHolding != null)
                            this.entity.setupTalentDetailEntity.minorWithHolding = this.entity.setupTalentDetailEntity.minorWithHolding * 100;
                    }, function (error) { this.isLoading = false; });
                }
                else
                    this.onClickSaveRecord(this.entity);
    }

    public onchangeTalent(e) {
        var selectedTalentIndex = this.autoDataSource.talentList.findIndex(d => d.itemValue == this.searchModel.talentId);
        var totalTalentCount = this.autoDataSource.talentList.length;
        var changedTalentIndex;
        if (e == 'NextTalent') {
            if (totalTalentCount == selectedTalentIndex + 1)
                changedTalentIndex = 0;
            else
                changedTalentIndex = selectedTalentIndex + 1;
        }
        else {
            if (selectedTalentIndex == 0)
                changedTalentIndex = totalTalentCount - 1;
            else
                changedTalentIndex = selectedTalentIndex - 1;
        }
        this.selectedRow = { dataItem: this.gridData.data.filter(d => d.talentMadeForMarketId == this.autoDataSource.talentList[changedTalentIndex].itemValue)[0] };
        this.entity = this.selectedRow.dataItem;
        if (this.searchModel.menuCode != 'Y')
            this.changeTalentDetail();
        else {
            this.highlightedRows = [];
            this.highlightedRows.push(this.selectedRow.dataItem.myIndex);
            this.setGridScrollPosition();
        }
        this.searchModel.talentId = this.autoDataSource.talentList[changedTalentIndex].itemValue;
        this.searchModel.selectedTalentData = this.autoDataSource.talentList[changedTalentIndex];
    }

    private changeTalentDetail() {
        this.reInitializeEntity();
        this.talentHeader = this.searchModel.menuCode == "T" ? 'Talent Detail' : (this.searchModel.menuCode == 'R' ? 'Talent Release Market' :
            (this.searchModel.menuCode == 'P' ? 'Payment Overrides' : (this.searchModel.menuCode == 'A' ? 'Talent Advance' :
                (this.searchModel.menuCode == 'E' ? 'Advance Earned' : this.talentHeader))));
        this.customGridData = null;
        this.customGridResult = [];
        this.searchModel.releaseToMarketDescription = this.selectedRow.dataItem.talentName + ' - ' + this.selectedRow.dataItem.taxId;
        this.searchModel.setupTalentPayeeBeneficMetaData = {
            guildName: this.selectedRow.dataItem.guildName, talentName: this.selectedRow.dataItem.talentName + ' - ' + this.selectedRow.dataItem.taxId, guildStakeholderRoleId: this.selectedRow.dataItem.guildStakeholderRoleId,
            talentMadeForMarketId: this.selectedRow.dataItem.talentMadeForMarketId, productId: this.searchModel.productId, talentStakeholderRoleId: this.selectedRow.dataItem.talentStakeholderRoleId, calledFrom: "SetupTalent",
            selectedContract: this.searchModel.contractCode, selectedMenu: this.searchModel.talentMenuCode
        };
        if (this.searchModel.menuCode == 'T') {
            this.selectedPayee = '';
            this.getTalentDetail({ talentMadeForMarketId: this.selectedRow.dataItem.talentMadeForMarketId, actionType: "TalentDetail" });
        }
        if (this.searchModel.menuCode == 'R') {
            this.isLoading = true;
            this.service.SearchDataForDetail({ talentMadeForMarketId: this.selectedRow.dataItem.talentMadeForMarketId, actionType: "R2MList" }, this.controllerName).subscribe(result => {
                if (result.json().message.status) {
                    this.customGridResult = result.json().entity.setupTalentR2MGridModel;
                    this.customGridResult.forEach((d, index) => {
                        d.taxId = this.maskInd === 'true' ? this.maskTaxId(d.taxId) : d.taxid;
                        d.myIndex = index;
                        d.payIndicator = d.payIndicator == true ? "Yes" : "No";
                        d.marketIncludeIndicator = d.marketIncludeIndicator == true ? "Yes" : "No";
                        d.overridePercentage = d.overridePercentage ? Number(d.overridePercentage) : null;
                    });
                    this.customGridData = this.loadDataCustom(this.customGridResult);
                }
                else {
                    this.showMessage(result.json().message.lastUserMessage, UserMessages.showMessageTitle, result.json().message.userMessages);
                    this.customGridData = this.loadDataCustom(this.customGridResult)
                }
                this.isLoading = false;
            },
                function (error) { this.isLoading = false; });
        }
        if (this.searchModel.menuCode == 'P') {
            this.isLoading = true;
            this.service.SearchDataForDetail({ talentMadeForMarketId: this.selectedRow.dataItem.talentMadeForMarketId, actionType: "PymtOverrideList" }, this.controllerName).subscribe(result => {
                if (result.json().message.status) {
                    this.customGridResult = result.json().entity.setupTalentPymtOverrideGridModel;
                    let decimalPipe = new DecimalPipe('en-US');
                    this.customGridResult.forEach((d, index) => {
                        d.myIndex = index;
                        if (!d.overridePymtAmount)
                            d.overridePymtAmount = 0.00;
                        if (!d.additionalPymtAmount)
                            d.additionalPymtAmount = 0.00;
                        d.overridePymtPercentage = d.overridePymtPercentage ? Number(d.overridePymtPercentage) : 0.00;
                    });
                    this.customGridData = this.loadDataCustom(this.customGridResult);
                }
                else {
                    this.showMessage(result.json().message.lastUserMessage, UserMessages.showMessageTitle, result.json().message.userMessages);
                    this.customGridData = this.loadDataCustom(this.customGridResult);
                }
                this.isLoading = false;
            },
                function (error) { this.isLoading = false; });
        }
        this.highlightedRows = [];
        this.highlightedRows.push(this.selectedRow.dataItem.myIndex);
        this.setGridScrollPosition();
    }

    public onClickPreviousNextTalent(mode, event) {
        if (this.validateData()) {
            this.isLoading = true;
            if (this.entity.setupTalentDetailEntity.autoCalBoolIndicator)
                this.getAutoCalcDetail(mode);
            else
                this.saveTalent(mode)
            if (event)
                event.currentTarget.closest(".kendo-panel").querySelector(".kendo-panel-body").scrollTop = 0;
        }
    }

    public onClickExcelExport(e) {
        this.isLoading = true;
        this.service.SearchDataForDetail({ talentMadeForMarketId: this.selectedRow.dataItem.talentMadeForMarketId, actionType: e }, this.controllerName).subscribe(result => {
            if (result.json().message.status)
                this.downLoadFile(result.json().message.primaryKey, "TalentAdvanceExtractFolderPath", e == "GetAdvanceEarnedExcelExportList" ? 'TalentAdvanceEarned.xlsx' : 'TalentAdvance.xlsx');
            else
                this.showMessage(result.json().message.lastUserMessage, UserMessages.showMessageTitle, result.json().message.userMessages);
            this.isLoading = false;
        }, function (error) { this.isLoading = false; });
    }

    public postDownloadFile(fileName) {
        this.isLoading = true;
        this.service.InsertUpdateData({ fileName: fileName, mode: 'deleteFile', cutOffRowsValue: 0, pageNumber: 0 }, this.controllerName).subscribe(result => { this.isLoading = false; }, function (error) { this.isLoading = false; });
    }

    public onSelecteAdvanceRow(e) {
        this.searchModel.advanceId = (e.dataItem.subGridData && e.dataItem.subGridData.length > 0) ? e.dataItem.subGridData[0].advanceId : null;
    }

    public onBlurHBSVODMinAmount() {
        if (this.entity.setupTalentDetailGuildEntity.guildStakeholderRoleId == SetupTalentConstant.SAGGuildStakeholderRoleId) {
            if (!this.numberRangeValidationWithFocus(this.entity.setupTalentDetailEntity.hbsvodMinAmount, -999999999999.99, 999999999999.99, 'HBSVOD Min should range only between -999,999,999,999.99 and 999,999,999,999.99', "hbsvodMinAmount"))
                return false;
            else {
                this.autoCalcIndicator = true;
                this.getTalentAdditionalDetail();
            }
        }
    }

    public onClickProductPage() {
        this.globalSettings.currentScreen.routelink = "/residuals/setup/product-detail";
        this.navigateToParentChildPage(this.globalSettings, this.zone);
    }

    public validateData() {
        if (this.searchModel.setupTalentDetailFieldDisplayEntity.daysWorked != 'N')
            if (!this.numberRangeValidationWithFocus(this.entity.setupTalentDetailEntity.daysWorked, this.entity.setupTalentDetailGuildEntity.guildName == 'AFTRA' ? 0.00 : 0.01, 999.99, 'Days Worked should range only between ' + (this.entity.setupTalentDetailGuildEntity.guildName == 'AFTRA' ? 0.00 : 0.01) + ' and 999.99', "daysWorked"))
                return false;
        if (this.searchModel.setupTalentDetailFieldDisplayEntity.initCompAmount != 'N')
            if (!this.numberRangeValidationWithFocus(this.entity.setupTalentDetailEntity.initCompAmount, -999999999999.99, 999999999999.99, 'Init. Comp should range only between -999,999,999,999.99 and 999,999,999,999.99', "initCompAmount"))
                return false;
        if (this.searchModel.setupTalentDetailFieldDisplayEntity.ptBaseAmount != 'N')
            if (!this.numberRangeValidationWithFocus(this.entity.setupTalentDetailEntity.ptBaseAmount, -999999999999.99, 999999999999.99, 'Prime Time should range only between -999,999,999,999.99 and 999,999,999,999.99', "ptBaseAmount"))
                return false;
        if (this.searchModel.setupTalentDetailFieldDisplayEntity.hbsvodMinAmount != 'N')
            if (!this.numberRangeValidationWithFocus(this.entity.setupTalentDetailEntity.hbsvodMinAmount, -999999999999.99, 999999999999.99, 'HBSVOD Min should range only between -999,999,999,999.99 and 999,999,999,999.99', "hbsvodMinAmount"))
                return false;
        if (this.searchModel.setupTalentDetailFieldDisplayEntity.applicationMinAmount != 'N')
            if (!this.numberRangeValidationWithFocus(this.entity.setupTalentDetailEntity.applicationMinAmount, -999999999999.99, 999999999999.99, 'App. Minimum should range only between -999,999,999,999.99 and 999,999,999,999.99', "applicationMinAmount"))
                return false;
        if (this.searchModel.setupTalentDetailFieldDisplayEntity.ffreMinAmount != 'N')
            if (!this.numberRangeValidationWithFocus(this.entity.setupTalentDetailEntity.ffreMinAmount, -999999999999.99, 999999999999.99, 'FFRE Min should range only between -999,999,999,999.99 and 999,999,999,999.99', "ffreMinAmount"))
                return false;
        if (this.searchModel.setupTalentDetailFieldDisplayEntity.additionalFeesAmount != 'N')
            if (!this.numberRangeValidationWithFocus(this.entity.setupTalentDetailEntity.additionalFeesAmount, -999999999999.99, 999999999999.99, 'Additional Fees should range only between -999,999,999,999.99 and 999,999,999,999.99', "additionalFeesAmount"))
                return false;
        if (this.searchModel.setupTalentDetailFieldDisplayEntity.proRataPercentage != 'N')
            if (this.entity.setupTalentDetailEntity.proRataPercentage != null) {
                if (this.entity.setupTalentDetailEntity.proRataPercentage < 0.0000) {
                    this.showMessage('Pro Rata should be greater than 0.0000').subscribe(result => {
                        this.setFocusAfterValidation("proRataPercentage");
                    });
                    return false;
                }
                if (this.entity.setupTalentDetailEntity.proRataPercentage > 100.0000) {
                    this.showMessage('Please note that the Pro Rata is greater than 100.00%').subscribe(result => {
                        this.setFocusAfterValidation("proRataPercentage");
                    });
                    return false;
                }
            }
        if (this.searchModel.setupTalentDetailFieldDisplayEntity.numberOfLikeTalentRoles != 'N')
            if (!this.numberRangeValidationWithFocus(this.entity.setupTalentDetailEntity.numberOfLikeTalentRoles, 1, 999999999, 'Team of should range only between 1 and 999999999', "numberOfLikeTalentRoles"))
                return false;
        if (this.searchModel.setupTalentDetailFieldDisplayEntity.units != 'N')
            if (!this.numberRangeValidationWithFocus(this.entity.setupTalentDetailEntity.units, 0.00, 999.99, '1-2-3 Units should range only between 0.00 and 999.99', "units"))
                return false;
        if (this.searchModel.setupTalentDetailFieldDisplayEntity.pickupTimeSalaryUnits != 'N')
            if (!this.numberRangeValidationWithFocus(this.entity.setupTalentDetailEntity.pickupTimeSalaryUnits, 0.00, 999.99, 'Time/Salary Units should range only between 0.00 and 999.99', "pickupTimeSalaryUnits"))
                return false;
        if (this.searchModel.setupTalentDetailFieldDisplayEntity.pickupBaseAmount != 'N')
            if (!this.numberRangeValidationWithFocus(this.entity.setupTalentDetailEntity.baseAmount, -999999999999.99, 999999999999.99, 'Override Base should range only between -999,999,999,999.99 and 999,999,999,999.99', "overrideBaseAmount"))
                return false;
        if (this.searchModel.setupTalentDetailFieldDisplayEntity.baseAmount != 'N')
            if (!this.numberRangeValidationWithFocus(this.entity.setupTalentDetailEntity.baseAmount, -999999999999.99, 999999999999.99, 'Base Amount should range only between -999,999,999,999.99 and 999,999,999,999.99', "baseAmount"))
                return false;
        if (this.searchModel.setupTalentDetailFieldDisplayEntity.baseUnits != 'N')
            if (!this.numberRangeValidationWithFocus(this.entity.setupTalentDetailEntity.baseUnits, 1, 999999999, 'Base Units should range only between 1 and 999999999', "baseUnits"))
                return false;
        if (this.searchModel.setupTalentDetailFieldDisplayEntity.suppPenCeilingAmount != 'N')
            if (!this.numberRangeValidationWithFocus(this.entity.setupTalentDetailEntity.suppPenCeilingAmount, 0.00, 999999999999.99, 'Supplemental should range only between 0.00 and 999,999,999,999.99', "suppPenCeilingAmount"))
                return false;
        if (this.searchModel.setupTalentDetailFieldDisplayEntity.otherPenCeilingAmount != 'N')
            if (!this.numberRangeValidationWithFocus(this.entity.setupTalentDetailEntity.otherPenCeilingAmount, 0.00, 999999999999.99, 'Other Markets should range only between 0.00 and 999,999,999,999.99', "otherPenCeilingAmount"))
                return false;
        if (this.searchModel.setupTalentDetailFieldDisplayEntity.recoupAmount != 'N')
            if (!this.numberRangeValidationWithFocus(this.entity.setupTalentDetailEntity.recoupAmount, -999999999999.99, 999999999999.99, 'Recoup Amount should range only between -999,999,999,999.99 and 999,999,999,999.99', "recoupAmount"))
                return false;
        if (this.searchModel.setupTalentDetailFieldDisplayEntity.pensionBfAmount != 'N')
            if (!this.numberRangeValidationWithFocus(this.entity.setupTalentDetailEntity.pensionBfAmount, -999999999999.99, 999999999999.99, 'Pensionable B/F should range only between -999,999,999,999.99 and 999,999,999,999.99', "pensionBfAmount"))
                return false;
        if ((this.searchModel.setupTalentDetailFieldDisplayEntity.streamingMin == 'M' || this.searchModel.selectedContractSubstringData == 'WGA') && (this.entity.setupTalentDetailEntity.selectedWgaTeamFlagData == null)) {
            this.showMessage("WGA Team Flag not selected").subscribe(result => {
                this.setFocusAfterValidation("WGATeamFlag");
            });
            return false;
        }
        return true;
    }

    public preLoadGridData() {
        if (this.GridResult && this.maskInd === 'true') {
            this.GridResult.forEach(item => {
                item.taxId = this.maskTaxId(item.taxId);
            });
        }
    }

    GridModel = [{ field: 'talentName', title: 'Name', width: 200, filterable: true },
    { field: 'taxId', title: 'Tax Id', width: 100, filterable: true, }]

    customR2MGridModel = [{ field: 'r2mGroupDescription', title: 'Release Market', width: 100, filterable: true },
    { field: 'overridePercentage', title: 'Allocation %', width: 100, filterable: true, format: "#,0.0000;(#,0.0000)", filter: 'numeric' },
    { field: 'payIndicator', title: 'Pay', width: 60, filterable: true },
    { field: 'marketIncludeIndicator', title: 'Allocate', width: 60, filterable: true },];

    customPymtOverrideGridModel = [{ field: 'r2MGroupDescription', title: 'Release', width: 150, filterable: true },
    { field: 'ruleTypeDescription', title: 'Type', width: 60, filterable: true },
    { field: 'pymtOverrideDescription', title: 'Description', width: 80, filterable: true },
    { field: 'overridePymtAmount', title: 'Amount', width: 80, filterable: true, format: "#,0.00;(#,0.00)", filter: 'numeric', alignment: 'text-right' },
    { field: 'overridePymtPercentage', title: 'Additional %', width: 80, filterable: true, format: "#,0.00;(#,0.00)", filter: 'numeric', alignment: 'text-right' },
    { field: 'additionalPymtAmount', title: 'Additional Amount', width: 80, filterable: true, format: "#,0.00;(#,0.00)", filter: 'numeric', alignment: 'text-right' },];
}

class Entity {
    setupTalentDetailEntity: SetupTalentDetailEntity = new SetupTalentDetailEntity();
    setupTalentPayeeListUpdateEntity: SetupTalentPayeeListEntity = new SetupTalentPayeeListEntity();
}

class SetupTalentDetailEntity {
    contractDateSelected: Date = null;
    contractDate: string = null;
}

class SetupTalentPayeeListEntity {
    payee: any[] = [];
}

class SetupTalentDetailGuildEntity {
    guildName: string;
}

class AutoDataSource {
    talentMenuList: Array<ItemData>;
    contractList: Array<ItemDataInteger>;
    payeeListPymtMethodList: Array<ItemData>;
    payeeListPymtDeliveryList: Array<ItemData>;
    payeeList: Array<ItemDataWithSort>;
    talentDetailVersionList: Array<ItemDataInteger>;
    talentDetailPayeeList: Array<ItemDataInteger> = [];
    talentCategoryList: Array<ItemDataInteger>;
    jobCategoryList: Array<ItemDataInteger>;
    wgaFlagList: Array<ItemDataInteger>;
    taxLocationList: Array<ItemDataWithSort>;
    menuList: Array<ItemData>;
    talentList: Array<ItemDataInteger>;
}