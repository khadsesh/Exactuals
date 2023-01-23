import { Component, ViewContainerRef, Router, NgZone, ViewChild, Renderer2, ElementRef } from '../../angular.component';
import { BaseComponent, ItemData } from '../../common/base.component';
import { ParisDBService, AuthenticationService, AutocompleteService } from '../../../../providers/providers.component';
import { GlobalSettings } from '../../../config/global-settings';
import { ToastsManager, ToastOptions } from 'ng2-toastr/ng2-toastr';
import { DialogService } from "../../kendo.component";
import { forkJoin } from 'rxjs/observable/forkJoin';
import { UserMessages, ApiActionName } from '../../common/constants';
import { ContractHierResComponent } from '../common/contracthierarchy/contracthierarchy.component';

@Component({
    selector: 'pensionres',
    templateUrl: './pensionres.component.html',
    host: { '(window:resize)': 'onWindowResize($event)' }
})

export class PensionResComponent extends BaseComponent {
    public autoDataSource: AutoDataSource;
    public isOpenedSearch: boolean = false;
    private tempFlyoffSelectedRowData: any;
    public contractHeader: any = [];
    @ViewChild(ContractHierResComponent) contractHier;
    @ViewChild("cameoHeader") cameoHeader: ElementRef;
    @ViewChild("secondSplitArea") secondSplitArea: ElementRef;

    constructor(public _router: Router, public aservice: AuthenticationService, public _message: DialogService, public toastr: ToastsManager, public vcr: ViewContainerRef, public toastrOptions: ToastOptions, private globalSettings: GlobalSettings, public service: ParisDBService, private autoService: AutocompleteService, public zone: NgZone, private renderer: Renderer2) {
        super(_router, aservice, _message, toastr, vcr, toastrOptions, service);
        this.isLoading = true;
        this.entity = new Entity();
        this.autoDataSource = new AutoDataSource();
    }

    ngOnInit() {
        this.setWindowAccessId(this.globalSettings);
        this.SetSpliterHeight(window.innerHeight);
        this.windowCurrentHeight = window.innerHeight;
    }

    ngDoCheck() {
        this.SetSpliterHeight(window.innerHeight);
        this.config.height = this.setGridViewHeight(50);
        this.setTreeViewHeightFlyoff(30);
        if (this.secondSplitArea != undefined) {
            this.kpScrollHeight = this.secondSplitArea.nativeElement.offsetHeight - (this.cameoHeader.nativeElement.offsetHeight +
                (<HTMLElement>document.querySelector(".kendo-panel-footer")).offsetHeight + 80);
        }
    }

    public postGetWindowAccessForUserRoleSuccess() {
        this.setEntity();
        this.fillAutocompletesAndGrid();
    }

    public setTreeViewHeightFlyoff(extraPadding) {
        if (this.topResultDlgCtrlElem != undefined) {
            const prntH = this.renderer.parentNode(this.topResultDlgCtrlElem.nativeElement);
            this.treeViewHeight = prntH.offsetHeight - (this.topResultDlgCtrlElem.nativeElement.offsetHeight + extraPadding);
        }
    }

    private setEntity() {
        this.searchModel = localStorage.getItem("selectedGuild") ? JSON.parse(localStorage.getItem("selectedGuild")) : null;
        if (this.searchModel && this.searchModel.contractVersionId) {
            this.entity.contractVersionId = this.searchModel.contractVersionId;
            this.entity.guildStkRoleId = this.searchModel.guildStkRoleId;
        }
        else {
            this.isLoading = false;
            this.isOpenedSearch = true;
        }
    }

    private fillAutocompletesAndGrid() {
        if (this.searchModel && this.searchModel.contractVersionId) {
            this.gridData = null;
            this.GridResult = null;
            this.isLoading = true;
            forkJoin([this.service.SearchData({ ContractVersionId: this.entity.contractVersionId }, this.controllerName),
            this.autoService.GetListItemData({ ItemValue: this.entity.guildStkRoleId }, ApiActionName.GetPensionCodeList),
            this.autoService.GetListItemData({ Sort: "1" }, ApiActionName.GetGuildObligationMFMList),
            this.autoService.GetListItemData({}, ApiActionName.GetMarketListRes),
            this.autoService.GetListItemData({ ItemData: "SHOW_TYPE" }, ApiActionName.GetSystemCodeListCommonCode),
            this.service.GetData({ guildStkRoleId: this.entity.guildStkRoleId, contractVersionId: this.entity.contractVersionId, mode: 'C' }, "SharedServices", "GetResidualContractHeader")]).subscribe(results => {
                this.autoDataSource.payrollPensionList = results[1].json();
                this.autoDataSource.mfmList = results[2].json();
                this.autoDataSource.r2mList = results[3].json();
                this.autoDataSource.showTypeList = results[4].json();
                if (this.autoDataSource.showTypeList.length)
                    this.autoDataSource.showTypeList.unshift({ itemData: "All", itemValue: "99" });
                this.contractHeader = results[5].json().entity;
                this.bindGrid(results[0]);
                if (this.actualButtonPanelMatrix)
                    this.setButtonPanelAccess(!this.actualButtonPanelMatrix.AllowAdd, !this.actualButtonPanelMatrix.AllowEdit, !this.actualButtonPanelMatrix.AllowDelete);
                this.isLoading = false;
            }, errData => { this.isLoading = false });
        }
        else
            this.setButtonPanelAccess(true, true, true);
    }

    private gridSearch() {
        this.mode = null;
        this.getGridData({ contractVersionId: this.entity.contractVersionId });
    }

    private postSelectGridRow(e) {
        this.setEntity();
        this.getGridSelectedRecord({ Mode: this.entity.mode, contractVersionId: this.entity.contractVersionId });
    }

    public postSelectedRecord() {
        this.entity.rowCount = "1";
        this.setEntity();
        this.entity.rulesPensionPercentDetailEntity = this.entity.rulesPensionPercentDetailEntity.map((i) => {
            if (i.pensionPercentId && !i.mfmCode) {
                i.selectedMFM = this.getFirstItemDataFromContainer(this.autoDataSource.mfmList);
                i.mfmCode = this.getFirstItemValueFromContainer(this.autoDataSource.mfmList);
            }
            else
                i.selectedMFM = this.getItemData(this.autoDataSource.mfmList, i.mfmCode);
            if (i.pensionPercentId && !i.showTypeCode) {
                i.selectedShowType = this.getFirstItemDataFromContainer(this.autoDataSource.showTypeList);
                i.showTypeCode = this.getFirstItemValueFromContainer(this.autoDataSource.showTypeList);
            }
            else
                i.selectedShowType = this.getItemData(this.autoDataSource.showTypeList, i.showTypeCode);
            i.selectedR2M = this.getItemData(this.autoDataSource.r2mList, i.r2MGroupCode);
            i.selectedPayrollPension = this.getItemData(this.autoDataSource.payrollPensionList, i.payrollPensionCode);
            if (this.autoDataSource.mfmList.length == 1)
                i.selectedMFM = "No MFMs available";
            if (!this.autoDataSource.r2mList.length)
                i.selectedR2M = "No R2M Groups available";
            if (this.autoDataSource.showTypeList.length == 1)
                i.selectedShowType = "No Show Types available";
            return i;
        });
        if (this.mode == 'Add') {
            var obj = {
                pensionPercentId: null, r2MGroupCode: null, mfmCode: null, showTypeCode: null,
                pensionPercent: null, healthAndWelfarePercent: null, iacfPercent: null, payrollPensionCode: null,
                totalPercent: null, selectedMFM: '', selectedR2M: '', selectedShowType: '', selectedPayrollPension: '',
            };
            this.entity.rulesPensionPercentDetailEntity.push(obj);
            this.setScrollToBottom(".only-vert-scroll");
        }
    }

    public onClickAdd() {
        this.postSelectGridRow(null);
        this.onClickAddRecord();
    }

    public onClickUpdate() {
        this.entity.mode = "Edit";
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
        this.entity.rulesPensionPercentDetailEntity.forEach((item) => {
            if ((!item.pensionPercentId && item.mfmCode) || item.pensionPercentId)
                this.entity.pensionRowsString = this.entity.pensionRowsString + (item.pensionPercentId ? item.pensionPercentId : "00000") + "~" + (item.r2MGroupCode ? item.r2MGroupCode : '') + "~" + (item.mfmCode ? item.mfmCode : '') + "~" + (item.showTypeCode ? item.showTypeCode : '') + "~" + (item.pensionPercent ? item.pensionPercent.toFixed(6) : '0') + "~" + (item.healthAndWelfarePercent ? item.healthAndWelfarePercent.toFixed(2) : '') + "~" + (item.iacfPercent ? item.iacfPercent.toFixed(6) : '') + '~' + (item.payrollPensionCode ? item.payrollPensionCode : '') + "|";
        });
    }

    private validateSave(mode = null) {
        if (this.mode) {
            for (var i = 0; i < this.entity.rulesPensionPercentDetailEntity.length; i++) {
                if ((!this.entity.rulesPensionPercentDetailEntity[i].pensionPercent) && (mode == 'Next') && (!this.entity.rulesPensionPercentDetailEntity[i].pensionPercentId)) {
                    this.showMessage("Please enter all the 10 Pension Percent amounts");
                    return false;
                }
                if ((i != 0 && (this.entity.rulesPensionPercentDetailEntity[i].pensionPercent) && (!this.entity.rulesPensionPercentDetailEntity[i - 1].pensionPercent) && (!this.entity.rulesPensionPercentDetailEntity[i - 1].pensionPercentId))) {
                    this.showMessage("Pension Percent " + (i - 1) + " should not be blank").subscribe(result => {
                        this.setFocusAfterValidation("pensionPercent" + (i - 1));
                    });
                    return false;
                }
                if (this.entity.rulesPensionPercentDetailEntity[i].r2MGroupCode && this.entity.rulesPensionPercentDetailEntity[i].showTypeCode && !this.entity.rulesPensionPercentDetailEntity[i].payrollPensionCode) {
                    this.showMessage("Please select an item from Payroll Pension Code").subscribe(result => {
                        this.setFocusAfterValidation("payrollPensionList" + i);
                    });
                    return false;
                }
                if (!this.entity.rulesPensionPercentDetailEntity[i].mfmCode && this.entity.rulesPensionPercentDetailEntity[i].r2MGroupCode && this.entity.rulesPensionPercentDetailEntity[i].showTypeCode) {
                    this.showMessage("Please select a value for Made for Market").subscribe(result => {
                        this.setFocusAfterValidation("mfmList" + i);
                    });
                    return false;
                }
                if (!this.entity.rulesPensionPercentDetailEntity[i].r2MGroupCode && (this.entity.rulesPensionPercentDetailEntity[i].showTypeCode || this.entity.rulesPensionPercentDetailEntity[i].mfmCode)) {
                    this.showMessage("Please select a Release To Market").subscribe(result => {
                        this.setFocusAfterValidation("r2mList" + i);
                    });
                    return false;
                }
                if (!this.entity.rulesPensionPercentDetailEntity[i].showTypeCode && (this.entity.rulesPensionPercentDetailEntity[i].r2MGroupCode || this.entity.rulesPensionPercentDetailEntity[i].mfmCode)) {
                    this.showMessage("Please select a value for Show Type").subscribe(result => {
                        this.setFocusAfterValidation("showTypeList" + i);
                    });
                    return false;
                }
                let currentSelection = this.entity.rulesPensionPercentDetailEntity[i].r2MGroupCode + "~" + this.entity.rulesPensionPercentDetailEntity[i].mfmCode + "~" + this.entity.rulesPensionPercentDetailEntity[i].showTypeCode;
                for (let j = 1; j < this.entity.rulesPensionPercentDetailEntity.length; j++) {
                    if (i != j) {
                        let tempSelection = this.entity.rulesPensionPercentDetailEntity[j].r2MGroupCode + "~" + this.entity.rulesPensionPercentDetailEntity[j].mfmCode + "~" + this.entity.rulesPensionPercentDetailEntity[j].showTypeCode;
                        if ((this.entity.rulesPensionPercentDetailEntity[j].pensionPercentId) && (currentSelection == tempSelection)) {
                            this.showMessage("Duplicate entries not allowed. The Release To Market should be unique for each Pension Percent");
                            return false;
                        }
                    }
                }
                this.entity.rulesPensionPercentDetailEntity[i].totalPercent = (this.entity.rulesPensionPercentDetailEntity[i].pensionPercent ? this.entity.rulesPensionPercentDetailEntity[i].pensionPercent : 0) + (this.entity.rulesPensionPercentDetailEntity[i].healthAndWelfarePercent ? this.entity.rulesPensionPercentDetailEntity[i].healthAndWelfarePercent : 0) + (this.entity.rulesPensionPercentDetailEntity[i].iacfPercent ? this.entity.rulesPensionPercentDetailEntity[i].iacfPercent : 0);
                if ((this.entity.rulesPensionPercentDetailEntity[i].pensionPercent) && (this.entity.rulesPensionPercentDetailEntity[i].totalPercent != this.entity.rulesPensionPercentDetailEntity[i].selectedPayrollPension.substring(this.entity.rulesPensionPercentDetailEntity[i].selectedPayrollPension.indexOf("-") + 1, this.entity.rulesPensionPercentDetailEntity[i].selectedPayrollPension.length))) {
                    if (this.entity.rulesPensionPercentDetailEntity[i].pensionPercent) {
                        this.showMessage("Total Pension Percent does not equal Payroll Pension Percent for " + this.entity.rulesPensionPercentDetailEntity[i].selectedR2M + "," + this.entity.rulesPensionPercentDetailEntity[i].selectedMFM + "," + this.entity.rulesPensionPercentDetailEntity[i].selectedShowType + " combination.").subscribe(result => {
                            this.setFocusAfterValidation("pensionPercent" + i);
                        });
                        return false;
                    }
                }
            }
        }
        return true;
    }

    public onChangeAutocomplete(value, source, index) {
        switch (source) {
            case "mfmList":
                [this.entity.rulesPensionPercentDetailEntity[index].mfmCode, this.entity.rulesPensionPercentDetailEntity[index].selectedMFM] = [value ? value : '', this.getItemData(this.autoDataSource.mfmList, value, '')];
                break;
            case "r2mList":
                [this.entity.rulesPensionPercentDetailEntity[index].r2MGroupCode, this.entity.rulesPensionPercentDetailEntity[index].selectedR2M] = [value ? value : '', this.getItemData(this.autoDataSource.r2mList, value, '')];
                break;
            case "showTypeList":
                [this.entity.rulesPensionPercentDetailEntity[index].showTypeCode, this.entity.rulesPensionPercentDetailEntity[index].selectedShowType] = [value ? value : '', this.getItemData(this.autoDataSource.showTypeList, value, '')];
                break;
            case "payrollPensionList":
                [this.entity.rulesPensionPercentDetailEntity[index].payrollPensionCode, this.entity.rulesPensionPercentDetailEntity[index].selectedPayrollPension] = [value ? value : '', this.getItemData(this.autoDataSource.payrollPensionList, value, '')];
                break;
            case "numberOfRowsToAdd":
                this.entity.rowCount = value;
                break;
            default: break;
        }
    }

    public onClickPercentHistory() {
        this.globalSettings.currentScreen.routelink = "/residuals/rules/pension-percent-history";
        this.navigateToParentChildPage(this.globalSettings, this.zone);
    }

    public onClickPensionCeiling() {
        this.globalSettings.currentScreen.routelink = this.contractHeader.guildName == "WGA" ? "/residuals/rules/pension-ceiling-wga" : "/residuals/rules/pension-ceiling";
        this.navigateToParentChildPage(this.globalSettings, this.zone);
    }

    public onClickPensionCodes() {
        this.globalSettings.currentScreen.routelink = "/residuals/rules/pension-codes";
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

    public openFlyoffSearch() {
        this.isOpenedSearch = true;
        this.tempFlyoffSelectedRowData = localStorage.getItem("selectedGuild") ? { dataItem: JSON.parse(localStorage.getItem("selectedGuild")) } : null;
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

    public calculateTotalPercent(rowIndex) {
        this.entity.rulesPensionPercentDetailEntity[rowIndex].totalPercent = (this.entity.rulesPensionPercentDetailEntity[rowIndex].pensionPercent ? this.entity.rulesPensionPercentDetailEntity[rowIndex].pensionPercent : 0) + (this.entity.rulesPensionPercentDetailEntity[rowIndex].healthAndWelfarePercent ? this.entity.rulesPensionPercentDetailEntity[rowIndex].healthAndWelfarePercent : 0) + (this.entity.rulesPensionPercentDetailEntity[rowIndex].iacfPercent ? this.entity.rulesPensionPercentDetailEntity[rowIndex].iacfPercent : 0);
    }

    public onClickAddNewRows() {
        var fieldName = 'mfmList' + this.entity.rulesPensionPercentDetailEntity.length;
        for (let i = 0; i < this.entity.rowCount; i++) {
            var obj = {
                pensionPercentId: null, r2MGroupCode: null, mfmCode: null, showTypeCode: null,
                pensionPercent: null, healthAndWelfarePercent: null, iacfPercent: null, payrollPensionCode: null,
                totalPercent: null, selectedMFM: '', selectedR2M: '', selectedShowType: '', selectedPayrollPension: '',
            };
            this.entity.rulesPensionPercentDetailEntity.push(obj);
        }
        this.setScrollToCenterOfView(fieldName);
    }

    GridModel = [{ field: 'mfmDescription', title: 'Made For Market', width: 170, filterable: true },
    { field: 'r2MGroupDescription', title: 'Release To Market', width: 170, filterable: true },
    { field: 'showType', title: 'Show Type', width: 100, filterable: true },
    { field: 'pensionPercent', title: 'Pension %', width: 100, filterable: true, format: '{0:n6}', filter: 'numeric' },
    { field: 'healthAndWelfarePercent', title: 'H and W %', width: 100, filterable: true, format: '{0:n6}', filter: 'numeric' },
    { field: 'iacfPercent', title: 'IACF %', width: 100, filterable: true, format: '{0:n6}', filter: 'numeric' },
    { field: 'totalPercent', title: 'Total %', width: 100, filterable: true, format: '{0:n6}', filter: 'numeric' },
    { field: 'payrollPensionCode', title: 'Payroll Pension Code', width: 100, filterable: true }];
}

class Entity { }

class AutoDataSource {
    mfmList: Array<ItemData>;
    r2mList: Array<ItemData>;
    showTypeList: Array<ItemData>;
    payrollPensionList: Array<ItemData>;
}