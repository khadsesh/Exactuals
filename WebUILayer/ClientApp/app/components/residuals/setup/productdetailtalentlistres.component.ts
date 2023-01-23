import { CommonModule, Component, ViewContainerRef, Router, ViewEncapsulation, ViewChild, NgZone, ViewChildren, QueryList } from '../../angular.component';
import { BaseComponent, ItemData, ItemDataWithSort } from '../../common/base.component';
import { ParisDBService, AuthenticationService, AutocompleteService } from '../../../../providers/providers.component';
import { GlobalSettings } from '../../../config/global-settings';
import { ToastsManager, ToastOptions } from 'ng2-toastr/ng2-toastr';
import { UserMessages, ApiActionName, SetupTalentConstant, Formats } from '../../common/constants';
import { forkJoin } from 'rxjs/observable/forkJoin';
import { DialogService, PageChangeEvent } from '../../kendo.component';

@Component({
    selector: 'productdetailtalentlistres',
    templateUrl: './productdetailtalentlistres.component.html',
    host: { '(window:resize)': 'onWindowResize($event)' },
    styleUrls: ['./productdetailtalentlistres.component.css'],
    encapsulation: ViewEncapsulation.None
})
export class ProductDetailTalentListResComponent extends BaseComponent {
    @ViewChild('excelexport') extractoutput;
    public numberOfRowsToAddList: Array<{ itemValue: string, itemData: string }> = [{ itemData: "1", itemValue: "1" }, { itemData: "2", itemValue: "2" }, { itemData: "5", itemValue: "5" }, { itemData: "10", itemValue: "10" }];
    public autoDataSource: AutoDataSource;
    public tempFlyoffRow: any;
    public tempDataItem: any;
    public flyoffMode: string = '';
    public mySelection: any[] = [];
    public excelData: any = [];
    public pageSize = 100; public skip = 0;
    private countForPayeeListCall: number = 0;
    private countForPayeeListResult: number = 0;
    private selectedRowIndex: number;
    public selectedMenuValue: any;
    private addNewRow: boolean = false;
    @ViewChildren("daysWorked") daysWorked: QueryList<any>;
    @ViewChildren("initialComp") initialComp: QueryList<any>;
    @ViewChildren("primeTime") primeTime: QueryList<any>;
    @ViewChildren("hbsvodMin") hbsvodMin: QueryList<any>;

    constructor(public _router: Router, public aservice: AuthenticationService, public _message: DialogService, public toastr: ToastsManager, public vcr: ViewContainerRef, public toastrOptions: ToastOptions, private globalSettings: GlobalSettings, public service: ParisDBService, public autoService: AutocompleteService, private zone: NgZone) {
        super(_router, aservice, _message, toastr, vcr, toastrOptions, service);
        this.isLoading = true;
        this.enviOptions.toggleMainMenu = true;
        this.entity = new Entity();
        this.autoDataSource = new AutoDataSource();
        this.config.selectable.mode = 'multiple';
        this.config.selectable.checkboxOnly = false;
        this.selectedMenuValue = { itemData: "Talent List", itemValue: '/residuals/setup/product-detail-talent-list' };
    }

    ngOnInit() {
        this.setWindowAccessId(this.globalSettings);
        this.windowCurrentHeight = window.innerHeight;
        this.SetSpliterHeight(window.innerHeight - 50);
        this.searchModel = JSON.parse(localStorage.getItem("selectedProduct"));
        this.searchModel.mode = UserMessages.PageModeEdit;
    }

    public postGetWindowAccessForUserRoleSuccess() {
        this.fillAutocompletesAndGrid();
    }

    ngDoCheck() {
        this.zone.runOutsideAngular(() => {
            this.config.height = this.setGridViewHeight(50);
        });
    }

    selectItem(e) {
        return e.dataItem;
    }

    public rowClass = (args) => ({
        'k-state-disabled': args.dataItem.setupCompleteDate != null,
        'k-state-selected': this.mySelection.findIndex(obj => obj == args.dataItem) > -1,
        'edit-active-row': args.dataItem.myIndex == this.selectedRowIndex
    });

    public onClickExcelExport() {
        this.excelData = [];
        this.GridResult.forEach(record => {
            this.excelData.push({
                MPMNumber: this.searchModel.mpmNumber,
                ProductTitle: this.searchModel.productTitle,
                Guild: record.selectedGuildData,
                ContractVersionId: record.contractVersionId != null ? record.contractVersionId.toString() : null,
                ContractVersion: record.contractDescription,
                LegacyId: record.payeeLegacyId,
                TalentSSN: record.talentSSN,
                TalentStkRoleId: record.talentStakeholderRoleId != null ? record.talentStakeholderRoleId.toString() : null,
                TalentName: record.talentName,
                PayeeStkRoleId: record.payeeStakeholderRoleId,
                PayeeName: record.selectedPayeeData,
                OverrideContractDate: record.contractDate,
                OverrideContractVersionId: record.overrideContractVersionId != null ? record.overrideContractVersionId.toString() : null,
                OverrideContractVersion: record.selectedOverrideContractVersionData,
                JobCategory: record.selectedJobCategoryData,
                DaysWorked: record.daysWorked,
                InitialCompensation: record.initCompAmount,
                PrimeTime: record.ptBaseAmount,
                HBSVOD: record.hbsvodMinAmount,
                TaxingLocation: record.selectedTaxLocationData,
                CityCode: record.cityCode,
                Pension: record.payPensionCheckbox,
                SuppCeiling: record.suppPenCeilingAmount,
                OtherCeiling: record.otherPenCeilingAmount,
                Participant: record.participantCheckbox,
                WGATeamFlag: record.selectedTeamData,
                RecoupAmount: record.recoupAmount,
                ApplicableMinimum: record.applicationMinAmount,
                StreamingMinimum: record.streamingMin,
                FFREMinimum: record.ffreMinAmount,
                TheatricalMinimum: null,
                ProRata: record.proRataPercentage,
                Unit123: record.units,
                THTimeSalaryUnits: record.pickupTimeSalaryUnits,
                TimeUnits: record.timeUnits,
                SalaryUnits: record.salaryUnits,
                BaseAmount: record.baseAmount,
                AmountRecouped: record.recoupedAmount
            });
        });
        setTimeout(() => { this.extractoutput.save(); });
    }

    private fillAutocompletesAndGrid() {
        this.skip = 0;
        this.gridData = null;
        this.GridResult = null;
        this.service.GetData({ productId: this.searchModel.productId }, "SharedServices", "GetProductLowestLevelDetail").subscribe(result => {
            this.isLoading = true;
            if (result.json().message.status) {
                this.searchModel.lowestLevelIndicator = result.json().entity.lowestLevelIndicator;
                if (this.searchModel.lowestLevelIndicator == "Y") {
                    forkJoin([this.service.SearchData({ Mode: this.searchModel.mode, ProductId: this.searchModel.productId }, this.controllerName),
                    this.autoService.GetListItemData({ itemData: this.searchModel.productId, itemValue: "show_all_contracts" }, ApiActionName.GetTalentContractListWithCompleteDate),
                    this.autoService.GetListItemData({ itemValue: this.searchModel.productId }, ApiActionName.GetProductPayeeList),
                    this.autoService.GetListItemData({ itemValue: this.searchModel.productId }, ApiActionName.GetTaxLocationList),
                    this.autoService.GetListItemData({ itemData: SetupTalentConstant.WGAFlag }, ApiActionName.GetWGAFlagsCommonCodeList),
                    this.service.SearchDataForDetail({ productId: this.searchModel.productId, productType: this.searchModel.tvIndicator == "0" ? "TITLE" : "TV", actionType: "FieldDisplay", }, this.controllerName),
                    this.service.SearchDataForDetail({ actionType: "ContractList", ProductId: this.searchModel.productId }, this.controllerName)]).subscribe(results => {
                        this.autoDataSource.guildList = results[1].json();
                        this.autoDataSource.payeeList = results[2].json();
                        this.autoDataSource.taxLocationList = results[3].json();
                        this.autoDataSource.teamList = results[4].json();
                        if (results[5].json().message.status)
                            this.entity.fieldDisplayList = results[5].json().entity.setupProductTalentFieldDisplay;
                        else
                            this.showMessage(results[5].json().message.lastUserMessage, UserMessages.showMessageTitle, results[5].json().message.userMessages);
                        if (results[6].json().message.status)
                            this.entity.contractList = results[6].json().entity.setupProductTalentContractList;
                        else
                            this.showMessage(results[6].json().message.lastUserMessage, UserMessages.showMessageTitle, results[6].json().message.userMessages);
                        if (results[0].json().entityList && results[0].json().entityList.length) {
                            this.isLoading = false;
                            this.bindGrid(results[0]);
                        }
                        else {
                            this.searchModel.mode = UserMessages.PageModeAdd;
                            this.service.SearchData({ Mode: this.searchModel.mode, ProductId: this.searchModel.productId }, this.controllerName).subscribe(result => {
                                this.isLoading = false;
                                this.bindGrid(result);
                                this.entity.rowCount = "1";
                            }, errData => { this.isLoading = false });
                        }
                    }, errData => { this.isLoading = false });
                }
                else {
                    this.buttonPanelAccess.AllowAdd = this.buttonPanelAccess.AllowEdit = (this.searchModel && this.searchModel.lowestLevelIndicator == "Y") ? true : false;
                    this.buttonPanelAccess.AllowDelete = (this.searchModel && this.searchModel.lowestLevelIndicator == "Y" && this.actualButtonPanelMatrix.AllowEdit) ? true : false;
                    this.loadData();
                    this.isLoading = false;
                }
            }
            else {
                this.showMessage(result.json().message.lastUserMessage, UserMessages.showMessageTitle, result.json().message.userMessages);
                this.isLoading = false;
            }
        }, errData => { this.isLoading = false });
    }

    public preLoadGridData() {
        this.selectedRowIndex = null;
        this.countForPayeeListCall = this.countForPayeeListResult = 0;
        this.buttonPanelAccess.AllowAdd = this.buttonPanelAccess.AllowEdit = (this.searchModel && this.searchModel.lowestLevelIndicator == "Y") ? true : false;
        this.buttonPanelAccess.AllowDelete = (this.searchModel && this.searchModel.lowestLevelIndicator == "Y" && this.actualButtonPanelMatrix.AllowEdit) ? true : false;
        this.mySelection = [];
        if (this.GridResult.length > 0) {
            this.GridResult.forEach((item, index) => {
                if (this.maskInd === 'true') {
                    item.talentSSN = this.maskSSN(item.talentSSN);
                }
                item.enableEdit = false;
                item.myIndex = index;
                if (this.searchModel.mode == UserMessages.PageModeAdd)
                    item.payPensionCheckbox = true;
                let guildList = [];
                item.errorList = null;
                if (item.error)
                    item.errorList = item.error.trim().split(". ");
                guildList = this.searchModel.mode == UserMessages.PageModeEdit ? this.autoDataSource.guildList.filter(values => { return values.itemValue == item.guildStakeholderRoleId }) : this.autoDataSource.guildList.filter(values => { return values.sort == null });
                item.guildList = guildList.length ? guildList : [{ itemData: "No Contract Setup for this product yet", itemValue: null }];
                item.selectedGuildData = guildList.length ? this.getItemData(item.guildList, item.guildStakeholderRoleId) : this.getFirstItemDataFromContainer(item.guildList);
                this.entity.guildColumnWidth = item.selectedGuildData == "No Contract Setup for this product yet" ? 220 : 75;
                if (item.talentStakeholderRoleId) {
                    let payeeList = this.autoDataSource.payeeList.filter(values => { return values.sort == item.talentStakeholderRoleId });
                    if (payeeList.length) {
                        item.payeeList = payeeList;
                        let selectedPayee = item.payeeList.filter(values => { return values.itemValue == item.payeeStakeholderRoleId });
                        if (selectedPayee.length > 0) {
                            item.selectedPayeeData = this.maskPayeePartially(selectedPayee[0].itemData);//.replace(new RegExp("[0-9]", "g"), "X");
                            item.payeeStakeholderRoleId = selectedPayee[0].itemValue;
                            item.payeeType = (item.selectedPayeeData.indexOf("Beneficiary") > -1) ? "B" : (item.selectedPayeeData.indexOf("Corporation") > -1) ? "C" : "E";
                        }
                    }
                    else
                        this.getPayeeList(item, "preLoadGridData");
                }
                else {
                    item.payeeList = [{ itemValue: null, itemData: "No Payee Setup" }];
                    item.selectedPayeeData = this.maskPayeePartially(this.getFirstItemDataFromContainer(item.payeeList));//.replace(new RegExp("[0-9]", "g"), "X");
                    item.payeeStakeholderRoleId = this.getFirstItemValueFromContainer(item.payeeList);
                    item.payeeType = null;
                }
                item.taxLocationList = this.autoDataSource.taxLocationList;
                if (item.payTaxCode) {
                    item.selectedTaxLocationData = this.getItemData(item.taxLocationList, item.payTaxCode);
                }
                else {
                    let defaultTaxLocation = item.taxLocationList.filter(values => { return values.sort == "1" });
                    if (defaultTaxLocation.length > 0) {
                        item.selectedTaxLocationData = this.getFirstItemDataFromContainer(defaultTaxLocation);
                        item.payTaxCode = this.getFirstItemValueFromContainer(defaultTaxLocation);
                    }
                    else
                        item.selectedTaxLocationData = item.payTaxCode = null;
                }

                item.teamList = this.autoDataSource.teamList;
                item.selectedTeamData = this.getItemData(item.teamList, item.wgaTeamFlag);

                let fieldDisplay = this.entity.fieldDisplayList.filter(x => { return x.contractVersionId == item.contractVersionId });
                item.fieldDisplay = fieldDisplay.length > 0 ? fieldDisplay[0] : null;

            });
            this.GridResult.filter(item => { return item.contractDate != null }).map(item => { item.selectedContractDate = this.ConvertToDateFormat(item.contractDate); item.contractDate = this.ConvertToStringDateFormatFullLength(item.selectedContractDate); return item });
        }
    }

    public postLoadGridData() {
        this.enviOptions.toggleMainMenu = true;
        if (this.addNewRow == true) {
            this.addNewRow = false;
            if (document.querySelector(".k-grid-content") != undefined)
                document.querySelector(".k-grid-content").scrollTo(0, document.querySelector(".k-grid-content").scrollHeight);
        }
        else
            if (document.querySelector(".k-grid-content") != undefined)
                document.querySelector(".k-grid-content").scrollTo(0, 0);
    }

    public onChangeAutocomplete(value, dataItem, source) {
        switch (source) {
            case "guild":
                [dataItem.guildStakeholderRoleId, dataItem.selectedGuildData] = [value, this.getItemData(dataItem.guildList, value)];
                let contract = this.entity.contractList.filter(item => { return item.guildStakeholderRoleId == value });
                [dataItem.contractVersionId, dataItem.contractDescription] = contract.length > 0 ? [contract[0].contractVersionId, contract[0].contractVersionName] : [null, null];
                this.getOverrideVersion(dataItem, "guildChange");
                setTimeout(() => { this.setFocusAfterValidation("employeeId" + dataItem.myIndex, "HTML") });
                break;
            case "payee":
                [dataItem.payeeStakeholderRoleId, dataItem.selectedPayeeData] = [value, this.maskPayeePartially(this.getItemData(dataItem.payeeList, value))];
                dataItem.payeeLegacyId = dataItem.selectedPayeeData ? dataItem.selectedPayeeData.substring(0, dataItem.selectedPayeeData.indexOf('-')) : null;
                dataItem.payeeType = dataItem.selectedPayeeData ? (dataItem.selectedPayeeData.indexOf("Beneficiary") > -1) ? "B" : (dataItem.selectedPayeeData.indexOf("Corporation") > -1) ? "C" : "E" : null;
                break;
            case "overrideContractVersion":
                [dataItem.overrideContractVersionId, dataItem.selectedOverrideContractVersionData] = [value, this.getItemData(dataItem.overrideContractVersionList, value)];
                this.getJobCategory(dataItem, "overrideContractVersion");
                break;
            case "jobCategory":
                [dataItem.jobCategoryCode, dataItem.selectedJobCategoryData] = [value, this.getItemData(dataItem.jobCategoryList, value)];
                break;
            case "taxLocation":
                [dataItem.payTaxCode, dataItem.selectedTaxLocationData] = [value, this.getItemData(dataItem.taxLocationList, value)];
                break;
            case "team":
                [dataItem.wgaTeamFlag, dataItem.selectedTeamData] = [value, this.getItemData(dataItem.teamList, value)];
                break;
            case "numberOfRowsToAdd":
                this.entity.rowCount = value;
                break;
            default: break;
        }
    }
    maskPayeePartially(str: any): any {
        if (this.maskInd === 'true' && str) {
            var pos1 = str.indexOf("-");
            var pos2 = str.indexOf("-", pos1 + 1);
            if (pos1 !== -1 && pos2 !== -1) {
                return str.substring(0, pos1 + 1) + this.maskSSN(str.substring(pos1 + 1, pos2)) + str.substring(pos2 - 1 + 1)
            }
            else
                return str;
        }
        else
            return str;
    }

    private getOverrideVersion(dataItem, calledFrom) {
        if ((dataItem.selectedContractDateOnFocus != dataItem.selectedContractDate) || calledFrom == "guildChange") {
            if (dataItem.selectedContractDate) {
                this.isLoading = true;
                this.autoService.GetListItemData({ itemData: dataItem.contractDate, itemValue: dataItem.contractVersionId }, ApiActionName.GetTalentContractVersionList).subscribe(result => {
                    if (result.json().length > 0) {
                        dataItem.overrideContractVersionList = result.json();
                        dataItem.overrideContractVersionList.unshift({ itemData: "No Override " + '(' + dataItem.overrideContractVersionList.length + " Options(s)" + ')', itemValue: null });
                        if (result.json().length == 1) {
                            dataItem.selectedOverrideContractVersionData = result.json()[0].itemData;
                            dataItem.overrideContractVersionId = result.json()[0].itemValue;
                        }
                        else {
                            dataItem.selectedOverrideContractVersionData = this.getFirstItemDataFromContainer(dataItem.overrideContractVersionList);
                            dataItem.overrideContractVersionId = this.getFirstItemValueFromContainer(dataItem.overrideContractVersionList);
                        }
                        if (calledFrom == "contractDateChange")
                            setTimeout(() => { this.setFocusAfterValidation("overrideContractVersion" + dataItem.myIndex) });
                    }
                    else {
                        dataItem.overrideContractVersionList = [{ itemData: "No Override (0 Options(s))", itemValue: null }];
                        dataItem.selectedOverrideContractVersionData = this.getFirstItemDataFromContainer(dataItem.overrideContractVersionList);
                        dataItem.overrideContractVersionId = this.getFirstItemValueFromContainer(dataItem.overrideContractVersionList);
                    }
                    this.getJobCategory(dataItem, calledFrom);
                    if (calledFrom == "guildChange")
                        this.getFieldDisplay(dataItem, calledFrom);
                }, errData => { this.isLoading = false });
            }
            else {
                dataItem.overrideContractVersionList = [{ itemData: "No Override (0 Options(s))", itemValue: null }];
                dataItem.selectedOverrideContractVersionData = this.getFirstItemDataFromContainer(dataItem.overrideContractVersionList);
                dataItem.overrideContractVersionId = this.getFirstItemValueFromContainer(dataItem.overrideContractVersionList);
                this.getJobCategory(dataItem, calledFrom);
                if (calledFrom == "guildChange")
                    this.getFieldDisplay(dataItem, calledFrom);
            }
        }
    }

    private getJobCategory(dataItem, calledFrom) {
        this.isLoading = true;
        this.autoService.GetListItemData({ itemValue: dataItem.overrideContractVersionId ? dataItem.overrideContractVersionId : dataItem.contractVersionId }, ApiActionName.GetTalentJobCategoryList).subscribe(result => {
            if (result.json().length > 0) {
                dataItem.jobCategoryList = result.json();
                dataItem.selectedJobCategoryData = dataItem.jobCategoryCode ? this.getItemData(dataItem.jobCategoryList, dataItem.jobCategoryCode) : null;
                if (calledFrom == "overrideContractVersion")
                    setTimeout(() => { this.setFocusAfterValidation("jobCategory" + dataItem.myIndex) });
            }
            else {
                dataItem.jobCategoryList = [{ itemData: "Job Category Not Found", itemValue: null }];
                dataItem.selectedJobCategoryData = this.getFirstItemDataFromContainer(dataItem.jobCategoryList);
                dataItem.jobCategoryCode = this.getFirstItemValueFromContainer(dataItem.jobCategoryList);
            }
            if (calledFrom == "contractDateChange" || calledFrom == "overrideContractVersion")
                this.getAutoCalcDetail(dataItem);
            else
                this.isLoading = false;
        }, errData => { this.isLoading = false });
    }

    private getFieldDisplay(dataItem, calledFrom) {
        let contractVersionId = dataItem.overrideContractVersionId ? dataItem.overrideContractVersionId : dataItem.contractVersionId;
        if (contractVersionId) {
            this.isLoading = true;
            this.service.SearchDataForDetail({ productId: this.searchModel.productId, contractVersionId: contractVersionId, actionType: "FieldDisplay", productType: this.searchModel.tvIndicator == "0" ? "TITLE" : "TV" }, "SetupTalent").subscribe(result => {
                if (result.json().message.status) {
                    dataItem.fieldDisplay = result.json().entity.setupTalentDetailFieldDisplayEntity;
                    if (dataItem.fieldDisplay.cityCode != "N") {
                        if (dataItem.fieldDisplay.cityCode == "S")
                            dataItem.cityCode = "";
                    }
                    else
                        dataItem.cityCode = "";
                    if (dataItem.fieldDisplay.daysWorked != "N") {
                        if (dataItem.fieldDisplay.daysWorked == "S")
                            dataItem.daysWorked = null;
                    }
                    else
                        dataItem.daysWorked = null;
                    if (dataItem.fieldDisplay.initCompAmount != "N") {
                        if (dataItem.fieldDisplay.initCompAmount == "S")
                            dataItem.initCompAmount = null;
                    }
                    else
                        dataItem.initCompAmount = null;
                    if (dataItem.fieldDisplay.ptBaseAmount != "N") {
                        if (dataItem.fieldDisplay.ptBaseAmount == "S")
                            dataItem.ptBaseAmount = null;
                    }
                    else
                        dataItem.ptBaseAmount = null;
                    if (dataItem.fieldDisplay.hbsvodMinAmount != "N") {
                        if (dataItem.fieldDisplay.hbsvodMinAmount == "S")
                            dataItem.hbsvodMinAmount = null;
                    }
                    else
                        dataItem.hbsvodMinAmount = null;
                    if (dataItem.fieldDisplay.suppPenCeilingAmount != "N") {
                        if (dataItem.fieldDisplay.suppPenCeilingAmount != "S")
                            dataItem.suppPenCeilingAmount = null;
                    }
                    else
                        dataItem.suppPenCeilingAmount = null;
                    if (dataItem.fieldDisplay.otherPenCeilingAmount != "N") {
                        if (dataItem.fieldDisplay.otherPenCeilingAmount != "S")
                            dataItem.otherPenCeilingAmount = null;
                    }
                    else
                        dataItem.otherPenCeilingAmount = null;
                    if (dataItem.fieldDisplay.recoupAmount != "N") {
                        if (dataItem.fieldDisplay.recoupAmount == "S")
                            dataItem.recoupAmount = null;
                    }
                    else
                        dataItem.recoupAmount = null;
                    if (calledFrom == "guildChange")
                        this.getAutoCalcDetail(dataItem);
                }
                else {
                    this.showMessage(result.json().message.lastUserMessage, UserMessages.showMessageTitle, result.json().message.userMessages);
                    this.isLoading = false;
                }
            }, function (error) { this.isLoading = false; });
        }
        else
            dataItem.fieldDisplay = null;
    }

    public onChangeOverrideContractDate(value, dataItem) {
        dataItem.selectedContractDate = value;
        dataItem.contractDate = this.ConvertToStringDateFormatFullLength(value);
    }

    public onClearOverRideContractDate(dataItem) {
        this.onFocusOverRideContractDate(dataItem);
        dataItem.selectedContractDate = null; dataItem.contractDate = null;
        setTimeout(() => { this.setFocusAfterValidation("overRideContractDate" + dataItem.myIndex) });
        this.getOverrideVersion(dataItem, "contractDateChange");
    }

    public onChangeTextbox(dataItem, source) {
        switch (source) {
            case "employeeId":
                this.isLoading = true;
                this.service.SearchDataForDetail({ EmployeeId: dataItem.payeeLegacyId, actionType: "PayeeDetail" }, this.controllerName).subscribe(result => {
                    if (result.json().message.status) {
                        let payeeDetail = result.json().entity.setupProductTalentPayeeDetail;
                        if (payeeDetail) {
                            dataItem.talentSSN = payeeDetail.talentSSNTaxId;
                            dataItem.talentStakeholderRoleId = payeeDetail.talentStakeholderRoleId;
                            dataItem.talentStakeholderId = payeeDetail.talentStakeholderId;
                            dataItem.talentName = payeeDetail.talentName;
                            dataItem.payeeStakeholderRoleId = payeeDetail.payeeStakeholderRoleId;
                        }
                        else
                            dataItem.talentSSN = dataItem.talentStakeholderRoleId = dataItem.talentStakeholderId = dataItem.talentName = dataItem.payeeStakeholderRoleId = null;
                        this.getPayeeList(dataItem, "employeeId");
                    }
                    else {
                        this.showMessage(result.json().message.lastUserMessage, UserMessages.showMessageTitle, result.json().message.userMessages);
                        this.isLoading = false;
                    }
                }, function (error) { this.isLoading = false; });
                setTimeout(() => { this.setFocusAfterValidation("talentSSN" + dataItem.myIndex, "HTML") });
                break;
            case "talentSSN":
                this.getSSNAndPayeeList(dataItem);
                setTimeout(() => { this.setFocusAfterValidation("talentName" + dataItem.myIndex, "HTML") });
                break;
            default: break;
        }
    }

    private getSSNAndPayeeList(dataItem) {
        this.isLoading = true;
        this.service.SearchDataForDetail({ taxId: dataItem.talentSSN, actionType: "SSNDetail" }, "SetupTalent").subscribe(result => {
            if (result.json().message.status) {
                let talentSSN = result.json().entity.setupTalentDetailSSNDetailEntity;
                if (talentSSN) {
                    dataItem.talentStakeholderRoleId = talentSSN.stakeholderRoleId;
                    dataItem.talentStakeholderId = talentSSN.stakeholderId;
                    dataItem.talentName = talentSSN.talentName;
                    this.getPayeeList(dataItem, "talent");
                }
                else
                    this.isLoading = false;
            }
            else {
                dataItem.talentStakeholderRoleId = dataItem.talentStakeholderId = dataItem.talentName = null;
                this.showMessage(result.json().message.lastUserMessage, UserMessages.showMessageTitle, result.json().message.userMessages);
                this.isLoading = false;
            }
        }, function (error) { this.isLoading = false; });
    }

    private getPayeeList(dataItem, calledFrom) {
        if (calledFrom == "preLoadGridData")
            this.countForPayeeListCall = this.countForPayeeListCall + 1;
        this.isLoading = true;
        let payeeList = [];
        this.service.SearchDataForDetail({ talentStakeholderRoleId: dataItem.talentStakeholderRoleId, productId: this.searchModel.productId, actionType: "TalentDetailPayeeList", mode: "Add" }, "SetupTalent").subscribe(result => {
            if (calledFrom == "preLoadGridData")
                this.countForPayeeListResult = this.countForPayeeListResult + 1;
            if (result.json().message.status) {
                let payeeDetail = result.json().entity.setupTalentDetailPayeeListEntity;
                if (payeeDetail.length > 0) {
                    payeeDetail.forEach((d) => {
                        payeeList.push({ itemValue: d.stakeholderRoleId, itemData: d.completeString });
                    });
                }
            }
            else
                payeeList.push({ itemValue: null, itemData: "No Payee Setup" });
            dataItem.payeeList = payeeList;
            if (dataItem.payeeList.length > 0 && (dataItem.payeeList.findIndex(obj => obj.itemValue == dataItem.payeeStakeholderRoleId) > -1))
                dataItem.selectedPayeeData = this.maskPayeePartially(this.getItemData(dataItem.payeeList, dataItem.payeeStakeholderRoleId));
            else {
                dataItem.selectedPayeeData = this.maskPayeePartially(this.getFirstItemDataFromContainer(dataItem.payeeList));
                dataItem.payeeStakeholderRoleId = this.getFirstItemValueFromContainer(dataItem.payeeList);
            }
            dataItem.payeeType = dataItem.selectedPayeeData ? (dataItem.selectedPayeeData.indexOf("Beneficiary") > -1) ? "B" : (dataItem.selectedPayeeData.indexOf("Corporation") > -1) ? "C" : "E" : null;
            if (calledFrom != "preLoadGridData" && dataItem.selectedPayeeData != "No Payee Setup") {
                setTimeout(() => { this.setFocusAfterValidation("payee" + dataItem.myIndex) });
                dataItem.payeeLegacyId = dataItem.selectedPayeeData.substring(0, dataItem.selectedPayeeData.indexOf('-'));
            }
            if (calledFrom != "preLoadGridData" || (this.countForPayeeListCall == this.countForPayeeListResult))
                this.isLoading = false;
        });
    }

    private getAutoCalcDetail(dataItem) {
        if (dataItem.fieldDisplay && dataItem.fieldDisplay.ptBaseAmount == "S")
            dataItem.ptBaseAmount = null;
        if (dataItem.fieldDisplay && dataItem.fieldDisplay.hbsvodMinAmount == "S")
            dataItem.hbsvodMinAmount = null;
        dataItem.applicationMinAmount = null; dataItem.ffreMinAmount = null; dataItem.units = null; dataItem.pickupTimeSalaryUnits = null;
        dataItem.baseUnits = null; dataItem.suppPenCeilingAmount = null; dataItem.otherPenCeilingAmount = null; dataItem.streamingMin = null;
        this.isLoading = true;
        this.service.SearchDataForDetail({
            productId: this.searchModel.productId, guildStakeholderRoleId: dataItem.guildStakeholderRoleId, contractVersionId: dataItem.contractVersionId,
            talentMadeForMarketId: dataItem.talentMadeForMarketId, talentStakeholderRoleId: dataItem.talentStakeholderRoleId, contractDate: dataItem.contractDate,
            overrideContractVersionId: dataItem.overrideContractVersionId, initCompAmount: dataItem.initCompAmount, jobCategoryCode: dataItem.jobCategoryCode,
            daysWorked: dataItem.daysWorked, wgaTeamFlag: dataItem.wgaTeamFlag, suppPenCeilingAmount: dataItem.suppPenCeilingAmount, otherPenCeilingAmount: dataItem.otherPenCeilingAmount, actionType: "TalentDetailAutoCalc"
        }, "SetupTalent").subscribe(result => {
            if (result.json().message.status) {
                this.entity.autoCalcEntity = result.json().entity.setupTalentDetailAutoCalcEntity;
                if (this.entity.autoCalcEntity) {
                    if (this.entity.autoCalcEntity.ptBaseAmount && (dataItem.fieldDisplay && dataItem.fieldDisplay.ptBaseAmount == "S"))
                        dataItem.ptBaseAmount = this.entity.autoCalcEntity.ptBaseAmount;
                    if (this.entity.autoCalcEntity.applicationMinAmount)
                        dataItem.applicationMinAmount = this.entity.autoCalcEntity.applicationMinAmount;
                    if (this.entity.autoCalcEntity.ffreMinAmount)
                        dataItem.ffreMinAmount = this.entity.autoCalcEntity.ffreMinAmount;
                    if (this.entity.autoCalcEntity.units)
                        dataItem.units = this.entity.autoCalcEntity.units
                    if (this.entity.autoCalcEntity.pickupTimeSalaryUnits)
                        dataItem.pickupTimeSalaryUnits = this.entity.autoCalcEntity.pickupTimeSalaryUnits;
                    if (this.entity.autoCalcEntity.baseUnits)
                        dataItem.baseUnits = this.entity.autoCalcEntity.baseUnits
                    if (this.entity.autoCalcEntity.suppPenCeilingAmount)
                        dataItem.suppPenCeilingAmount = this.entity.autoCalcEntity.suppPenCeilingAmount;
                    if (this.entity.autoCalcEntity.otherPenCeilingAmount)
                        dataItem.otherPenCeilingAmount = this.entity.autoCalcEntity.otherPenCeilingAmount;
                    if (dataItem.autoCalBoolIndicator && this.entity.autoCalcEntity.streamingMin)
                        dataItem.streamingMin = this.entity.autoCalcEntity.streamingMin;
                    if (this.entity.autoCalcEntity.hbsvodMinAmount && (dataItem.fieldDisplay && dataItem.fieldDisplay.hbsvodMinAmount == "S"))
                        dataItem.hbsvodMinAmount = this.entity.autoCalcEntity.hbsvodMinAmount;
                }
                else {
                    dataItem.units = null; dataItem.pickupTimeSalaryUnits = null; dataItem.baseUnits = null;
                    if (dataItem.fieldDisplay && dataItem.fieldDisplay.ptBaseAmount == "S")
                        dataItem.ptBaseAmount = null;
                    if (dataItem.fieldDisplay && dataItem.fieldDisplay.hbsvodMinAmount == "S")
                        dataItem.hbsvodMinAmount = null;
                    dataItem.applicationMinAmount = null; dataItem.ffreMinAmount = null; dataItem.suppPenCeilingAmount = null; dataItem.otherPenCeilingAmount = null; dataItem.streamingMin = null;
                }
                if (dataItem.daysWorked && dataItem.initCompAmount)
                    dataItem.pickupTimeSalaryUnits = dataItem.pickupTimeSalaryUnits ? dataItem.pickupTimeSalaryUnits : null;
                else
                    dataItem.pickupTimeSalaryUnits = null;
                this.isLoading = false;
            }
            else {
                this.showMessage(result.json().message.lastUserMessage, UserMessages.showMessageTitle, result.json().message.userMessages);
                this.isLoading = false;
            }
        }, function (error) { this.isLoading = false; });
    }

    public onClickAdd() {
        this.searchModel.mode = UserMessages.PageModeAdd;
        this.entity.rowCount = "1";
        this.getGridData({ Mode: this.searchModel.mode, ProductId: this.searchModel.productId });
    }

    public onClickUpdate() {
        this.searchModel.mode = UserMessages.PageModeEdit;
        this.getGridData({ Mode: this.searchModel.mode, ProductId: this.searchModel.productId });
    }

    public getGridData(searchContext: any) {
        this.skip = 0;
        this.isLoading = true;
        this.gridData = null;
        this.GridResult = null;
        this.service.SearchData(searchContext, this.controllerName).subscribe(result => {
            if (result.json().message.status) {
                this.isLoading = false;
                this.GridResult = result.json().entityList;
                this.preLoadGridData();
                this.loadData();
                this.postLoadGridData();
            }
            else {
                this.showMessage(result.json().message.lastUserMessage, UserMessages.showMessageTitle, result.json().message.errorSource ? result.json().message.userMessages : null, result.json().message.errorSource ? true : false);
                this.loadData();
                this.isLoading = false;
            }
        }, errData => { this.isLoading = false });
    }

    public onClickAddNewRows() {
        this.entity.setupProductTalentList = this.GridResult;
        this.addUpdateDelete("AddNewRow");
    }

    public onClickSave() {
        this.entity.setupProductTalentList = this.GridResult;
        this.addUpdateDelete("SaveRecords");
    }

    public onClickDelete() {
        if (this.mySelection.length == 0)
            this.showMessage(UserMessages.SelectRowFromGrid);
        else {
            this.entity.setupProductTalentList = this.mySelection;
            this.addUpdateDelete("DeleteRecords");
        }
    }

    private addUpdateDelete(actionType: string) {
        this.isLoading = true;
        this.service.InsertUpdateData({ rowCount: actionType == "AddNewRow" ? this.entity.rowCount : null, actionType: actionType, mode: this.searchModel.mode, productId: this.searchModel.productId, setupProductTalentList: this.entity.setupProductTalentList }, this.controllerName).subscribe(result => {
            let bindresult = result.json();
            bindresult.message = result.json();
            if (actionType == "DeleteRecords" || actionType == "SaveRecords") {
                bindresult.entityList = bindresult.message.outParam.result;
                this.searchModel.mode = bindresult.message.outParam.mode;
            }
            else
                bindresult.entityList = bindresult.message.outParam;
            this.isLoading = false;
            this.addNewRow = actionType == "AddNewRow" ? true : false;
            this.bindGrid(bindresult);
        }, errData => { this.isLoading = false });
    }

    public openFlyoffSearch(dataItem) {
        this.flyoffMode = 'Stakeholder Search';
        this.tempDataItem = dataItem;
    }

    public onClickflyoff(e) {
        this.tempFlyoffRow = e;
    }

    public onFlyOffOk() {
        if (!this.tempFlyoffRow) {
            this.showMessage(UserMessages.okselectRecord);
            return;
        }
        this.ondblClickflyoff(this.tempFlyoffRow);
    }

    public ondblClickflyoff(e) {
        this.tempDataItem.talentName = e.dataItem.name;
        this.tempDataItem.talentStakeholderRoleId = e.dataItem.stakeHolderRoleId;
        this.tempDataItem.talentSSN = e.dataItem.taxId.replace(/-/gi, '');
        this.closeSearch();
        this.getSSNAndPayeeList(this.tempDataItem);
    }

    public closeSearch() {
        this.flyoffMode = '';
    }

    public onProductFlyoffSelect(e) {
        this.isLoading = true;
        this.searchModel = JSON.parse(localStorage.getItem("selectedProduct"));
        this.searchModel.mode = UserMessages.PageModeEdit;
        this.fillAutocompletesAndGrid();
        this.flyoffMode = '';
    }

    public pageChange(event: PageChangeEvent): void {
        this.skip = event.skip;
        this.loadData();
    }

    public loadData(): void {
        if (this.GridResult)
            this.gridData = { data: this.GridResult.slice(this.skip, this.skip + this.pageSize), total: this.GridResult.length };
        else
            this.gridData = { data: [], total: 0 };
    }

    public onRowSelect(e) {
        let selectedRow = this.GridResult.find((item) => item.enableEdit);
        if (selectedRow)
            selectedRow.enableEdit = false;
        e.dataItem.enableEdit = true;
        this.mySelection = [];
        this.selectedRowIndex = e.dataItem.myIndex;
        setTimeout(() => {
            if (this.daysWorked && this.daysWorked.length > 0)
                this.daysWorked.map((d) => {
                    d.numericInput.nativeElement.setAttribute('maxlength', 6);
                });
            if (this.initialComp && this.initialComp.length > 0)
                this.initialComp.map((d) => {
                    d.numericInput.nativeElement.setAttribute('maxlength', 18);
                });
            if (this.primeTime && this.primeTime.length > 0)
                this.primeTime.map((d) => {
                    d.numericInput.nativeElement.setAttribute('maxlength', 18);
                });
            if (this.hbsvodMin && this.hbsvodMin.length > 0)
                this.hbsvodMin.map((d) => {
                    d.numericInput.nativeElement.setAttribute('maxlength', 18);
                });
        });
    }

    public onBlurOverRideContractDate(dataItem) {
        if (dataItem.selectedContractDate && !this.isValidDateRange("Override Contract Date", dataItem.selectedContractDate, 1900, 2099)) {
            dataItem.contractDate = null;
            return;
        }
        else if (!this.validateDate(dataItem.contractDate)) {
            if (dataItem.contractDate == Formats.DatePlaceHolder) {
                dataItem.contractDate = null;
                this.getOverrideVersion(dataItem, "contractDateChange");
            }
            else {
                this.showMessage("Invalid Override Contract Date ").subscribe(result => {
                    this.setFocusAfterValidation("overRideContractDate" + dataItem.myIndex);
                    dataItem.contractDate = null;
                });
                return false;
            }
        }
        else
            this.getOverrideVersion(dataItem, "contractDateChange");
    }

    public onFocusOverRideContractDate(dataItem) {
        dataItem.selectedContractDateOnFocus = dataItem.selectedContractDate;
    }

    showError(event) {
        setTimeout(() => {
            if (event.type == "mouseenter") {
                const currentPopoverTop = event.target.nextElementSibling.offsetHeight + event.target.nextElementSibling.getBoundingClientRect().top;
                const parentTop = event.target.closest(".k-grid-content").offsetHeight + event.target.closest(".k-grid-content").getBoundingClientRect().top;
                if (currentPopoverTop >= parentTop) {
                    event.target.nextElementSibling.style.top = "auto";
                    event.target.nextElementSibling.style.bottom = "7px";
                }
            }
            else {
                event.target.nextElementSibling.style.top = "0px";
                event.target.nextElementSibling.style.bottom = "auto";
            }
        });
    }

    ExcelExportModel = [{ field: 'MPMNumber' },
    { field: 'ProductTitle' },
    { field: 'Guild' },
    { field: 'ContractVersionId' },
    { field: 'ContractVersion' },
    { field: 'LegacyId' },
    { field: 'TalentSSN' },
    { field: 'TalentStkRoleId' },
    { field: 'TalentName' },
    { field: 'PayeeStkRoleId' },
    { field: 'PayeeName' },
    { field: 'OverrideContractDate' },
    { field: 'OverrideContractVersionId' },
    { field: 'OverrideContractVersion' },
    { field: 'JobCategory' },
    { field: 'DaysWorked', options: { format: "#,0.00;(#,0.00)" } },
    { field: 'InitialCompensation', options: { format: "#,0.00;(#,0.00)" } },
    { field: 'PrimeTime', options: { format: "#,0.00;(#,0.00)" } },
    { field: 'HBSVOD', options: { format: "#,0.00;(#,0.00)" } },
    { field: 'TaxingLocation' },
    { field: 'CityCode' },
    { field: 'Pension' },
    { field: 'SuppCeiling', options: { format: "#,0.00;(#,0.00)" } },
    { field: 'OtherCeiling', options: { format: "#,0.00;(#,0.00)" } },
    { field: 'Participant' },
    { field: 'WGATeamFlag' },
    { field: 'RecoupAmount', options: { format: "#,0.00;(#,0.00)" } },
    { field: 'ApplicableMinimum', options: { format: "#,0.00;(#,0.00)" } },
    { field: 'StreamingMinimum', options: { format: "#,0.00;(#,0.00)" } },
    { field: 'FFREMinimum', options: { format: "#,0.00;(#,0.00)" } },
    { field: 'TheatricalMinimum', options: { format: "#,0.00;(#,0.00)" } },
    { field: 'ProRata', options: { format: "#,0.00;(#,0.00)" } },
    { field: 'Unit123', options: { format: "#,0.00;(#,0.00)" } },
    { field: 'THTimeSalaryUnits', options: { format: "#,0.00;(#,0.00)" } },
    { field: 'TimeUnits', options: { format: "#,0.00;(#,0.00)" } },
    { field: 'SalaryUnits', options: { format: "#,0.00;(#,0.00)" } },
    { field: 'BaseAmount', options: { format: "#,0.00;(#,0.00)" } },
    { field: 'AmountRecouped', options: { format: "#,0.00;(#,0.00)" } }]
}

class Entity {
    guildColumnWidth: number = 75;
}

class AutoDataSource {
    guildList: Array<ItemDataWithSort>;
    payeeList: Array<ItemDataWithSort>;
    taxLocationList: Array<ItemDataWithSort>;
    teamList: Array<ItemData>;
}