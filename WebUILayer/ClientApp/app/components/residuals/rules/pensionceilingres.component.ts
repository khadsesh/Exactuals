import { Component, ViewContainerRef, Router, NgZone, ViewChild, ElementRef } from '../../angular.component';
import { BaseComponent, ItemData } from '../../common/base.component';
import { ParisDBService, AuthenticationService, AutocompleteService } from '../../../../providers/providers.component';
import { GlobalSettings } from '../../../config/global-settings';
import { ToastsManager, ToastOptions } from 'ng2-toastr/ng2-toastr';
import { DialogService } from "../../kendo.component";
import { forkJoin } from 'rxjs/observable/forkJoin';
import { UserMessages, ApiActionName } from '../../common/constants';
import { ContractHierResComponent } from '../common/contracthierarchy/contracthierarchy.component';

@Component({
    selector: 'pensionceilingres',
    templateUrl: './pensionceilingres.component.html',
    host: { '(window:resize)': 'onWindowResize($event)' }
})

export class PensionCeilingResComponent extends BaseComponent {
    public isOpenedSearch: boolean = false;
    private tempFlyoffSelectedRowData: any;
    public contractHeader: any = [];
    public mfmList: Array<ItemData>;
    public pensionGroupList: Array<ItemData>;
    public showTypeList: Array<ItemData>;
    public productLengthList: Array<ItemData>;
    public contractTypeList: Array<ItemData>;
    @ViewChild(ContractHierResComponent) contractHier;
    public amtFieldsIds: any = [4, 5, 6, 7, 8, 9, 10];
    @ViewChild("cameoHeader") cameoHeader: ElementRef;
    @ViewChild("secondSplitArea") secondSplitArea: ElementRef;

    constructor(public _router: Router, public aservice: AuthenticationService, public _message: DialogService, public toastr: ToastsManager, public vcr: ViewContainerRef, public toastrOptions: ToastOptions, private globalSettings: GlobalSettings, public service: ParisDBService, private autoService: AutocompleteService, public zone: NgZone) {
        super(_router, aservice, _message, toastr, vcr, toastrOptions, service);
        this.isLoading = true;
        this.entity = new Entity();
    }

    ngOnInit() {
        this.setEntity();
        this.setWindowAccessId(this.globalSettings);
        this.SetSpliterHeight(window.innerHeight);
        this.fillAutocompletesAndGrid();
    }

    ngDoCheck() {
        this.SetSpliterHeight(window.innerHeight);
        this.config.height = this.setGridViewHeight(50);
        if (this.secondSplitArea != undefined) {
            this.kpScrollHeight = this.secondSplitArea.nativeElement.offsetHeight - (this.cameoHeader.nativeElement.offsetHeight +
                (<HTMLElement>document.querySelector(".kendo-panel-footer")).offsetHeight + 80);
        }
    }

    private setEntity() {
        this.searchModel = localStorage.getItem("selectedGuild") ? JSON.parse(localStorage.getItem("selectedGuild")) : null;
        if (this.searchModel) {
            this.entity.contractVersionId = this.searchModel.contractVersionId;
            this.entity.guildStkRoleId = this.searchModel.guildStkRoleId;
        }
        else {
            this.isOpenedSearch = true;
            this.isLoading = false;
        }
    }

    private fillAutocompletesAndGrid() {
        if (this.searchModel) {
            this.gridData = null;
            this.GridResult = null;
            this.isLoading = true;
            if (this.currenturl == "/residuals/rules/pension-ceiling") {
                this.amtFieldsIds = [4, 5, 6, 7, 8, 9, 10];
                forkJoin([this.service.SearchData({ ContractVersionId: this.entity.contractVersionId }, this.controllerName),
                this.autoService.GetListItemData({ Sort: "1" }, ApiActionName.GetGuildObligationMFMList),
                this.autoService.GetListItemData({ ItemData: "RES_PENSION_GRP" }, ApiActionName.GetSystemCodeListCommonCode),
                this.autoService.GetListItemData({ ItemData: "SHOW_TYPE" }, ApiActionName.GetSystemCodeListCommonCode),
                this.autoService.GetListItemData({ ItemData: "PRODUCT_LENGTH" }, ApiActionName.GetSystemCodeListCommonCode),
                this.service.GetData({ guildStkRoleId: this.entity.guildStkRoleId, contractVersionId: this.entity.contractVersionId, mode: 'C' }, "SharedServices", "GetResidualContractHeader"),
                ]).subscribe(results => {
                    this.mfmList = results[1].json();
                    this.pensionGroupList = results[2].json();
                    this.showTypeList = results[3].json();
                    this.productLengthList = results[4].json();
                    let productLengthFilter = ["ALL", "30 MIN", "60 MIN", "90 MIN", "120 MIN", "150 MIN", "180 MIN", ">120 MIN"];
                    this.productLengthList = this.productLengthList.filter(obj => { if (productLengthFilter.indexOf(obj.itemData) > -1) return obj });
                    if (this.showTypeList.length)
                        this.showTypeList.unshift({ itemData: "All", itemValue: "99" });
                    this.contractHeader = results[5].json().entity;
                    this.bindGrid(results[0]);
                    this.isLoading = false;
                }, errData => { this.isLoading = false });
            }
            else {
                this.amtFieldsIds = [2, 3, 4, 5, 6, 7, 8];
                forkJoin([this.service.SearchData({ ContractVersionId: this.entity.contractVersionId }, this.controllerName),
                this.autoService.GetListItemData({ ItemData: "RES_PENSION_GRP" }, ApiActionName.GetSystemCodeListCommonCode),
                this.autoService.GetListItemData({ ItemValue: this.entity.guildStkRoleId }, ApiActionName.GetRulesMinimumsJobCategoryList),
                this.autoService.GetListItemData({ ItemData: "PRODUCT_LENGTH" }, ApiActionName.GetSystemCodeListCommonCode),
                this.service.GetData({ guildStkRoleId: this.entity.guildStkRoleId, contractVersionId: this.entity.contractVersionId, mode: 'C' }, "SharedServices", "GetResidualContractHeader")]).subscribe(results => {
                    this.pensionGroupList = results[1].json();
                    this.contractTypeList = results[2].json();
                    this.productLengthList = results[3].json();
                    let productLengthFilter = ["ALL", "30 MIN", "60 MIN", "90 MIN", "120 MIN", "150 MIN", "180 MIN", ">120 MIN"];
                    this.productLengthList = this.productLengthList.filter(obj => { if (productLengthFilter.indexOf(obj.itemData) > -1) return obj });
                    this.contractHeader = results[4].json().entity;
                    this.bindGrid(results[0]);
                    this.isLoading = false;
                }, errData => { this.isLoading = false });
            }
        }
    }

    private gridSearch() {
        this.mode = null;
        this.getGridData({ contractVersionId: this.entity.contractVersionId });
    }

    private postSelectGridRow(e) {
        this.setEntity();
        this.getGridSelectedRecord({ contractVersionId: this.entity.contractVersionId });
    }

    public postSelectedRecord() {
        this.setEntity();
        this.entity.rowCount = "1";
        if (this.currenturl == "/residuals/rules/pension-ceiling") {
            this.entity.rulesPensionCeilingDetailEntity = this.entity.rulesPensionCeilingDetailEntity.map((i) => {
                if (i.pensionCeilingId && !i.mfmCode) {
                    i.selectedMFM = this.getFirstItemDataFromContainer(this.mfmList);
                    i.mfmCode = this.getFirstItemValueFromContainer(this.mfmList);
                }
                else
                    i.selectedMFM = this.getItemData(this.mfmList, i.mfmCode);
                if (i.pensionCeilingId && !i.showTypeCode) {
                    i.selectedShowType = this.getFirstItemDataFromContainer(this.showTypeList);
                    i.showTypeCode = this.getFirstItemValueFromContainer(this.showTypeList);
                }
                else
                    i.selectedShowType = this.getItemData(this.showTypeList, i.showTypeCode);
                i.selectedPensionGroup = this.getItemData(this.pensionGroupList, i.pensionGroupCode);
                i.selectedProductLength = this.getItemData(this.productLengthList, i.productLengthCode);
                if (this.mfmList.length == 1)
                    i.selectedMFM = "No MFMs available";
                if (!this.pensionGroupList.length)
                    i.selectedPensionGroup = "No Pension Groups available";
                if (this.showTypeList.length == 1)
                    i.selectedShowType = "No Show Types available";
                return i;
            });
        }
        else {
            this.entity.rulesPensionCeilingDetailEntity = this.entity.rulesPensionCeilingDetailEntity.map((i) => {
                i.selectedPensionGroup = this.getItemData(this.pensionGroupList, i.pensionGroupCode);
                i.selectedContractType = this.getItemData(this.contractTypeList, i.talentRoleId);
                i.selectedProductLength = this.getItemData(this.productLengthList, i.productLengthCode);
                if (!this.pensionGroupList.length)
                    i.selectedPensionGroup = "No Pension Groups available";
                if (!this.contractTypeList.length)
                    i.selectedShowType = "No Contract Types available";
                return i;
            });
        }
        if (this.mode == 'Add') {
            var obj = {
                pensionCeilingId: 0, pensionGroupCode: null, mfmCode: null, showTypeCode: null,
                productLengthCode: null, ceilingAmount: null, seasonIndicator: false, talentRoleId: null,
                selectedContractType: '', selectedMFM: '', selectedPensionGroup: '', selectedShowType: '', selectedProductLength: ''
            };
            this.entity.rulesPensionCeilingDetailEntity.push(obj);
            this.setScrollToBottom(".only-vert-scroll");
        }
    }

    public onClickAdd() {
        this.postSelectGridRow(null);
        this.onClickAddRecord();
    }

    public onClickUpdate() {
        this.postSelectGridRow(null);
        this.selectedRow = { dataItem: null };
        this.onClickUpdateRecord();
    }

    public onClickSave() {
        if (this.validateSave()) {
            this.getPensionRowsString();
            this.onClickSaveRecord(this.entity);
        }
    }

    private getPensionRowsString() {
        this.entity.pensionRowsString = '';
        if (this.currenturl == "/residuals/rules/pension-ceiling") {
            this.entity.WGAIndicator = 0;
            this.entity.rulesPensionCeilingDetailEntity.forEach((item) => {
                if ((!item.pensionCeilingId && item.mfmCode && item.pensionGroupCode && item.showTypeCode && item.productLengthCode && item.ceilingAmount) || (item.pensionCeilingId))
                    this.entity.pensionRowsString = this.entity.pensionRowsString + (item.pensionCeilingId ? item.pensionCeilingId : "00000") + "~" + item.pensionGroupCode + "~" + "0" + "~" + item.mfmCode + "~" + item.showTypeCode + "~" + (item.seasonIndicator ? '1' : '0') + "~" + item.productLengthCode + "~" + (item.ceilingAmount ? item.ceilingAmount.toFixed(2) : '') + "|";
            });
        }
        else {
            this.entity.WGAIndicator = 1;
            this.entity.rulesPensionCeilingDetailEntity.forEach((item) => {
                if ((!item.pensionCeilingId && item.pensionGroupCode && item.talentRoleId && item.productLengthCode && item.ceilingAmount) || (item.pensionCeilingId))
                    this.entity.pensionRowsString = this.entity.pensionRowsString + (item.pensionCeilingId ? item.pensionCeilingId : "00000") + "~" + item.pensionGroupCode + "~" + item.talentRoleId + "~~99~0~" + item.productLengthCode + "~" + (item.ceilingAmount ? item.ceilingAmount.toFixed(2) : '') + "|";
            });
        }
    }

    private validateSave(mode = null) {
        if (this.mode) {
            if (this.currenturl == "/residuals/rules/pension-ceiling") {
                for (var i = 0; i < this.entity.rulesPensionCeilingDetailEntity.length; i++) {
                    if ((!this.entity.rulesPensionCeilingDetailEntity[i].ceilingAmount) && (mode == 'Next') && (!this.entity.rulesPensionCeilingDetailEntity[i].pensionCeilingId)) {
                        this.showMessage("Please enter all the 10 Ceiling amounts");
                        return false;
                    }
                    if ((i != 0 && (this.entity.rulesPensionCeilingDetailEntity[i].ceilingAmount) && (!this.entity.rulesPensionCeilingDetailEntity[i - 1].ceilingAmount) && (!this.entity.rulesPensionCeilingDetailEntity[i - 1].pensionCeilingId))) {
                        this.showMessage("Ceiling Amount " + (i - 1) + " should not be blank").subscribe(result => {
                            this.setFocusAfterValidation("ceilingAmount" + (i - 1));
                        });
                        return false;
                    }
                    let currentSelection = this.entity.rulesPensionCeilingDetailEntity[i].mfmCode + "~" + this.entity.rulesPensionCeilingDetailEntity[i].pensionGroupCode + "~" + this.entity.rulesPensionCeilingDetailEntity[i].showTypeCode + "~" + this.entity.rulesPensionCeilingDetailEntity[i].productLengthCode + "~" + this.entity.rulesPensionCeilingDetailEntity[i].seasonIndicatorYesNo;
                    if (this.entity.rulesPensionCeilingDetailEntity[i].ceilingAmount) {
                        if (!this.entity.rulesPensionCeilingDetailEntity[i].mfmCode) {
                            this.showMessage("Please select an item from Made For Market").subscribe(result => {
                                this.setFocusAfterValidation("mfmList" + i);
                            });
                            return false;
                        }
                        if (!this.entity.rulesPensionCeilingDetailEntity[i].pensionGroupCode) {
                            this.showMessage("Please select an item from Pension Group").subscribe(result => {
                                this.setFocusAfterValidation("pensionGroupList" + i);
                            });
                            return false;
                        }
                        if (!this.entity.rulesPensionCeilingDetailEntity[i].showTypeCode) {
                            this.showMessage("Please select an item from Show Type").subscribe(result => {
                                this.setFocusAfterValidation("showTypeList" + i);
                            });
                            return false;
                        }
                        if (!this.entity.rulesPensionCeilingDetailEntity[i].productLengthCode) {
                            this.showMessage("Please select an item from Product Length").subscribe(result => {
                                this.setFocusAfterValidation("productLengthList" + i);
                            });
                            return false;
                        }
                        for (let j = 1; j < this.entity.rulesPensionCeilingDetailEntity.length; j++) {
                            if (i != j) {
                                let tempSelection = this.entity.rulesPensionCeilingDetailEntity[j].mfmCode + "~" + this.entity.rulesPensionCeilingDetailEntity[j].pensionGroupCode + "~" + this.entity.rulesPensionCeilingDetailEntity[j].showTypeCode + "~" + this.entity.rulesPensionCeilingDetailEntity[j].productLengthCode + "~" + this.entity.rulesPensionCeilingDetailEntity[j].seasonIndicatorYesNo;
                                if ((this.entity.rulesPensionCeilingDetailEntity[j].ceilingAmount) && (currentSelection == tempSelection)) {
                                    this.showMessage("Duplicate entries not allowed. The Made For Market, Pension Group, Show Type and Product Length have to be unique for each Ceiling Amount");
                                    return false;
                                }
                            }
                        }
                    }
                }
            }
            else {
                for (var i = 0; i < this.entity.rulesPensionCeilingDetailEntity.length; i++) {
                    if ((!this.entity.rulesPensionCeilingDetailEntity[i].ceilingAmount) && (mode == 'Next') && (!this.entity.rulesPensionCeilingDetailEntity[i].pensionCeilingId)) {
                        this.showMessage("Please enter all the 10 Ceiling amounts");
                        return false;
                    }
                    if ((i != 0 && (this.entity.rulesPensionCeilingDetailEntity[i].ceilingAmount) && (!this.entity.rulesPensionCeilingDetailEntity[i - 1].ceilingAmount) && (!this.entity.rulesPensionCeilingDetailEntity[i - 1].pensionCeilingId))) {
                        this.showMessage("Ceiling Amount " + (i - 1) + " should not be blank").subscribe(result => {
                            this.setFocusAfterValidation("ceilingAmount" + (i - 1));
                        });
                        return false;
                    }
                    let currentSelection = this.entity.rulesPensionCeilingDetailEntity[i].pensionGroupCode + "~" + this.entity.rulesPensionCeilingDetailEntity[i].talentRoleId + "~" + this.entity.rulesPensionCeilingDetailEntity[i].productLengthCode;
                    if (this.entity.rulesPensionCeilingDetailEntity[i].ceilingAmount) {
                        if (!this.entity.rulesPensionCeilingDetailEntity[i].pensionGroupCode) {
                            this.showMessage("Please select an item from Pension Group").subscribe(result => {
                                this.setFocusAfterValidation("pensionGroupList" + i);
                            });
                            return false;
                        }
                        if (!this.entity.rulesPensionCeilingDetailEntity[i].talentRoleId) {
                            this.showMessage("Please select an item from Contract Type").subscribe(result => {
                                this.setFocusAfterValidation("contractTypeList" + i);
                            });
                            return false;
                        }
                        if (!this.entity.rulesPensionCeilingDetailEntity[i].productLengthCode) {
                            this.showMessage("Please select an item from Product Length").subscribe(result => {
                                this.setFocusAfterValidation("productLengthList" + i);
                            });
                            return false;
                        }
                        for (let j = 1; j < this.entity.rulesPensionCeilingDetailEntity.length; j++) {
                            if (i != j) {
                                let tempSelection = this.entity.rulesPensionCeilingDetailEntity[j].pensionGroupCode + "~" + this.entity.rulesPensionCeilingDetailEntity[j].talentRoleId + "~" + this.entity.rulesPensionCeilingDetailEntity[j].productLengthCode;
                                if ((this.entity.rulesPensionCeilingDetailEntity[j].ceilingAmount) && (currentSelection == tempSelection)) {
                                    this.showMessage("Duplicate entries not allowed. The Pension Group, Contract Type and Product Length have to be unique for each Ceiling Amount");
                                    return false;
                                }
                            }
                        }
                    }
                }
            }
        }
        return true;
    }


    public onChangeAutocomplete(value, source, index) {
        switch (source) {
            case "mfmList":
                [this.entity.rulesPensionCeilingDetailEntity[index].mfmCode, this.entity.rulesPensionCeilingDetailEntity[index].selectedMFM] = [value ? value : '', this.getItemData(this.mfmList, value, '')];
                break;
            case "pensionGroupList":
                [this.entity.rulesPensionCeilingDetailEntity[index].pensionGroupCode, this.entity.rulesPensionCeilingDetailEntity[index].selectedPensionGroup] = [value ? value : '', this.getItemData(this.pensionGroupList, value, '')];
                break;
            case "showTypeList":
                [this.entity.rulesPensionCeilingDetailEntity[index].showTypeCode, this.entity.rulesPensionCeilingDetailEntity[index].selectedShowType] = [value ? value : '', this.getItemData(this.showTypeList, value, '')];
                break;
            case "productLengthList":
                [this.entity.rulesPensionCeilingDetailEntity[index].productLengthCode, this.entity.rulesPensionCeilingDetailEntity[index].selectedProductLength] = [value ? value : '', this.getItemData(this.productLengthList, value, '')];
                break;
            case "contractTypeList":
                [this.entity.rulesPensionCeilingDetailEntity[index].talentRoleId, this.entity.rulesPensionCeilingDetailEntity[index].selectedContractType] = [value ? value : '', this.getItemData(this.contractTypeList, value, '')];
                break;
            case "numberOfRowsToAdd":
                this.entity.rowCount = value;
                break;
            default: break;
        }
    }

    public onClickCeilingHistory() {
        this.globalSettings.currentScreen.routelink = this.currenturl == "/residuals/rules/pension-ceiling" ? "/residuals/rules/pension-ceiling-history" : "/residuals/rules/pension-ceiling-wga-history";
        this.navigateToParentChildPage(this.globalSettings, this.zone);
    }

    public onClickBack() {
        this.globalSettings.currentScreen.routelink = "/residuals/rules/pension";
        this.navigateToParentChildPage(this.globalSettings, this.zone);
    }

    public postInsertUpdateGrid() {
        this.selectedRow = null;
        this.gridSearch();
    }

    public onClickCancel() {
        this.mode = null;
        this.close();
    }

    public onGuildNodeSelect(e) {
        this.tempFlyoffSelectedRowData = e;
    }

    public onClickOk() {
        if (this.tempFlyoffSelectedRowData) {
            if (this.tempFlyoffSelectedRowData.dataItem.nodeType == "CONTVER") {
                this.contractHier.updateGuildLocalStorage(this.tempFlyoffSelectedRowData);
                this.isLoading = true;
                this.service.GetData({ guildStkRoleId: this.tempFlyoffSelectedRowData.dataItem.guildStkRoleId, contractVersionId: this.tempFlyoffSelectedRowData.dataItem.contractVersionId, mode: 'C' }, "SharedServices", "GetResidualContractHeader").subscribe(result => {
                    this.contractHeader = result.json().entity;
                    this.searchModel = localStorage.getItem("selectedGuild") ? JSON.parse(localStorage.getItem("selectedGuild")) : null;
                    this.closeSearch();
                    if (this.contractHeader) {
                        localStorage.setItem("selectedGuildContractHeader", JSON.stringify({
                            "guildName": this.contractHeader.guildName, "versionName": this.contractHeader.versionName, "versionEffDate": this.contractHeader.versionEffDate,
                            "versionExpDate": this.contractHeader.versionExpDate, "airReleaseEffDate": this.contractHeader.airReleaseEffDate
                        }));
                    }
                    this.isLoading = false;
                    this.onClickCancel();
                    this.setEntity();
                    this.fillAutocompletesAndGrid();
                }, errData => { this.isLoading = false });
            }
            else
                this.showMessage("Please select a Contract Version");
        }
        else
            this.showMessage(UserMessages.okselectRecord);
    }

    public closeSearch() {
        this.isOpenedSearch = false;
    }

    public onClickAddNewRows() {
        var fieldName = this.currenturl == '/residuals/rules/pension-ceiling' ? 'mfmList' + this.entity.rulesPensionCeilingDetailEntity.length : 'pensionGroupList' + this.entity.rulesPensionCeilingDetailEntity.length;
        for (let i = 0; i < this.entity.rowCount; i++) {
            var obj = {
                pensionCeilingId: 0, pensionGroupCode: null, mfmCode: null, showTypeCode: null,
                productLengthCode: null, ceilingAmount: null, seasonIndicator: false, talentRoleId: null,
                selectedContractType: '', selectedMFM: '', selectedPensionGroup: '', selectedShowType: '', selectedProductLength: ''
            };
            this.entity.rulesPensionCeilingDetailEntity.push(obj);
        }
        this.setScrollToCenterOfView(fieldName);
    }

    GridModel = [{ field: 'mfmDescription', title: 'Made For Market', width: 160, filterable: true },
    { field: 'pensionGroup', title: 'Pension Group', width: 110, filterable: true },
    { field: 'showType', title: 'Show Type', width: 100, filterable: true },
    { field: 'seasonIndicatorYesNo', title: 'Season', width: 50, filterable: true },
    { field: 'ceilingAmountFor30', title: '30 Min', width: 90, filterable: true, format: "#,0.00;(#,0.00)", filter: 'numeric', alignment: 'text-right' },
    { field: 'ceilingAmountFor60', title: '60 Min', width: 90, filterable: true, format: "#,0.00;(#,0.00)", filter: 'numeric', alignment: 'text-right' },
    { field: 'ceilingAmountFor90', title: '90 Min', width: 90, filterable: true, format: "#,0.00;(#,0.00)", filter: 'numeric', alignment: 'text-right' },
    { field: 'ceilingAmountFor120', title: '120 Min', width: 90, filterable: true, format: "#,0.00;(#,0.00)", filter: 'numeric', alignment: 'text-right' },
    { field: 'ceilingAmountFor150', title: '150 Min', width: 90, filterable: true, format: "#,0.00;(#,0.00)", filter: 'numeric', alignment: 'text-right' },
    { field: 'ceilingAmountFor180', title: '180 Min', width: 90, filterable: true, format: "#,0.00;(#,0.00)", filter: 'numeric', alignment: 'text-right' },
    { field: 'ceilingAmountForGreaterThan120', title: '>120 Min', width: 90, filterable: true, format: "#,0.00;(#,0.00)", filter: 'numeric', alignment: 'text-right' }];

    GridModelWGA = [{ field: 'contractTypeDescription', title: 'Contract Type', width: 160, filterable: true },
    { field: 'pensionGroup', title: 'Pension Group', width: 110, filterable: true },
    { field: 'ceilingAmountFor30', title: '30 Min', width: 90, filterable: true, format: "#,0.00;(#,0.00)", filter: 'numeric', alignment: 'text-right' },
    { field: 'ceilingAmountFor60', title: '60 Min', width: 90, filterable: true, format: "#,0.00;(#,0.00)", filter: 'numeric', alignment: 'text-right' },
    { field: 'ceilingAmountFor90', title: '90 Min', width: 90, filterable: true, format: "#,0.00;(#,0.00)", filter: 'numeric', alignment: 'text-right' },
    { field: 'ceilingAmountFor120', title: '120 Min', width: 90, filterable: true, format: "#,0.00;(#,0.00)", filter: 'numeric', alignment: 'text-right' },
    { field: 'ceilingAmountFor150', title: '150 Min', width: 90, filterable: true, format: "#,0.00;(#,0.00)", filter: 'numeric', alignment: 'text-right' },
    { field: 'ceilingAmountFor180', title: '180 Min', width: 90, filterable: true, format: "#,0.00;(#,0.00)", filter: 'numeric', alignment: 'text-right' },
    { field: 'ceilingAmountForGreaterThan120', title: '>120 Min', width: 90, filterable: true, format: "#,0.00;(#,0.00)", filter: 'numeric', alignment: 'text-right' }];
}

class Entity { }