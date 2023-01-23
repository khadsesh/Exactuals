import { Component, ViewContainerRef, Router, Renderer, Input, Output, EventEmitter } from '../../angular.component';
import { DialogService, } from '../../kendo.component';
import { ItemDataInteger, BaseComponent, ItemData } from '../../common/base.component';
import { ParisDBService, AuthenticationService, GlobalProdSearch } from '../../../../providers/providers.component';
import { ToastsManager, ToastOptions } from 'ng2-toastr/ng2-toastr';
import { ApiActionName, UserMessages, Formats, ToasterType, UploadAdjustmentConstant, ApplicationId, ContractConstant } from '../../common/constants';
import { AutocompleteService } from '../../../../providers/AutocompleteService';
import { forkJoin } from "rxjs/observable/forkJoin";

@Component({
    selector: 'contract',
    templateUrl: './contract.component.html',
})

export class ContractComponent extends BaseComponent {
    @Input('mode') mode;
    @Input('kpScrollHeight') kpScrollHeight;
    @Output('onSaveSuccess') onSaveSuccess = new EventEmitter<any>();
    @Output("onclickCancel") onclickCancel = new EventEmitter<any>();
    private autoDataSource: AutoDataSource;
    private isCompanyOpenSearch: boolean = false;
    private isPhotoplayOpenSearch: boolean = false;
    private isAbstractUpload: boolean = false;
    private selectedCompany: any;
    private selectedPhotoplay: any;

    constructor(public _router: Router, public aservice: AuthenticationService, public _message: DialogService, public toastr: ToastsManager, public vcr: ViewContainerRef, public toastrOptions: ToastOptions, public service: ParisDBService, private renderer: Renderer, private autoservice: AutocompleteService, private globalProdSearch: GlobalProdSearch) {
        super(_router, aservice, _message, toastr, vcr, toastrOptions, service);
        this.isLoading = true;
        this.entity = new Entity();
        this.autoDataSource = new AutoDataSource();
        this.controllerName = 'SetupContract';
        this.globalProdSearch.singleClickRowSelected.subscribe(row => {
            this.selectedPhotoplay = { dataItem: row };
            this.onFlyOffOk();
        });
        this.globalProdSearch.doubleClickRowSelected.subscribe(row => {
            this.ondblClickPhotoplay(row);
        });
    }

    ngOnInit() {
        this.setEntity();
        this.fillAutoComplete();
    }

    private setEntity() {
        let selectedContractGroup = localStorage.getItem("selectedContractGroup") ? JSON.parse(localStorage.getItem("selectedContractGroup")) : null;
        let selectedNode = localStorage.getItem("selectedNode") ? JSON.parse(localStorage.getItem("selectedNode")) : null;
        this.entity.nodeType = selectedNode.nodeType;
        this.entity.groupId = selectedContractGroup.groupId;
        this.entity.contractId = selectedContractGroup.contractId;
        this.entity.contractGroupName = selectedContractGroup.contractGroupName;
        this.entity.parDeptCode = selectedContractGroup.parDeptCode;
        this.entity.flag = this.mode == "Add" ? this.ActionFlags.Add : this.ActionFlags.Update;
    }

    private fillAutoComplete() {
        this.autoDataSource = new AutoDataSource();
        this.isLoading = true;
        this.mode == 'Add' ? this.entity.contractId = null : this.entity.contractId;
        forkJoin([
            this.service.SearchDataForDetail({ contractId: this.entity.contractId, groupId: this.entity.groupId, flag: this.entity.flag, nodeType: this.entity.nodeType }, this.controllerName),
            this.autoservice.GetListItemData({ itemValue: this.entity.groupId }, ApiActionName.GetProductHeadingList),
            this.autoservice.GetListItemData({ ItemData: 'EXHIBIT_TYPE', itemValue: '1' }, ApiActionName.GetMarketSystemCodeDescriptionList),
            this.autoservice.GetListItemData({ itemData: 'PART_CONTRACT_TYPE', itemValue: '1' }, ApiActionName.GetMarketSystemCodeDescriptionList),
            this.autoservice.GetListItemData({ itemValue: this.entity.groupId, itemData: this.entity.contractId }, ApiActionName.GetContractLikeContractList),
            this.autoservice.GetListItemData({ ItemData: 'PART_GROUP_TYPE', itemValue: '1' }, ApiActionName.GetMarketSystemCodeDescriptionList),
            this.autoservice.GetListItemData({ ItemData: 'DEAL_TYPE', itemValue: '1' }, ApiActionName.GetSystemCodeListCommonCode),
            this.autoservice.GetListItemData({ itemData: this.entity.contractId, itemValue: this.entity.groupId, sortOrder: ApplicationId.Participation }, ApiActionName.GetContractTerritoryList),
            this.autoservice.GetListItemData({ ItemData: 'DIVISION', itemValue: '1' }, ApiActionName.GetMarketSystemCodeDescriptionList),
            this.autoservice.GetListItemData({ ItemData: 'BEHALF', itemValue: '1' }, ApiActionName.GetSystemCodeListCommonCode),
            this.autoservice.GetListItemData({ ItemData: 'CONTRACT_STATUS', itemValue: '1' }, ApiActionName.GetSystemCodeListCommonCode),
            this.autoservice.GetListItemData({}, ApiActionName.GetSapGlAccountList),
            this.autoservice.GetListItemData({ ItemData: 'PART_CONTRACT_BRIEF' }, ApiActionName.GetWgaFlagsList),
            this.autoservice.GetListItemData({ ItemData: 'PART_FREQ', itemValue: '1' }, ApiActionName.GetMarketSystemCodeDescriptionList),
            this.autoservice.GetListItemData({ ItemData: 'DEPT', itemValue: '1' }, ApiActionName.GetMarketSystemCodeDescriptionList),
            this.autoservice.GetListItemData({ ItemData: 'SKILL_LEVEL', itemValue: '1' }, ApiActionName.GetMarketSystemCodeDescriptionList),
            this.autoservice.GetListItemData({ ItemData: 'FINANCIAL_STATUS' }, ApiActionName.GetSystemCodeNetList),
        ]
        ).subscribe(results => {
            if (results[0].json().message.status)
                this.entity.contractEntity = results[0].json().entity.contractEntity;
            this.autoDataSource.mPMContractGroupData = results[1].json();
            this.autoDataSource.exhibitTypeData = results[2].json();
            this.autoDataSource.contractTypeData = results[3].json();
            this.autoDataSource.likeContractData = results[4].json();
            this.autoDataSource.groupTypeData = results[5].json();
            this.autoDataSource.dealTypeData = results[6].json();
            this.autoDataSource.territoryTemplateData = results[7].json();
            this.autoDataSource.divisionData = results[8].json();
            this.autoDataSource.behalfData = results[9].json();
            this.autoDataSource.statusData = results[10].json();
            this.autoDataSource.sapGlData = results[11].json();
            this.autoDataSource.validatedBriefData = results[12].json();
            this.autoDataSource.initFrequencyData = results[13].json();
            this.autoDataSource.respDeptData = results[14].json();
            this.autoDataSource.preparationSkillData = results[15].json();
            this.autoDataSource.financialStatusData = results[16].json();
            if (this.mode == "Add") {
                this.getSelectedRecordAdd();
                this.isLoading = false;
            }
            else
                this.getSelectedRecord();
        }, errData => { this.isLoading = false });
    }

    private getSelectedRecord(): void {
        this.isLoading = true;
        this.service.SearchDataForDetail(this.entity, this.controllerName).subscribe(result => {
            if (result.json().message.status) {
                this.entity.contractEntity = result.json().entity.contractEntity;
                this.entity.contractEntity.deemedPreBreakPct = this.entity.contractEntity.deemedPreBreakPct == 0 ? null : this.entity.contractEntity.deemedPreBreakPct;
                this.entity.contractEntity.deemedPostBreakPct = this.entity.contractEntity.deemedPostBreakPct == 0 ? null : this.entity.contractEntity.deemedPostBreakPct;
                this.onTerritoryTemplateChange(this.entity.contractEntity.territoryTemplateId);
                this.onDealTypeChange(this.entity.contractEntity.participationDealTypeCode);
                this.onContractTypeChange(this.entity.contractEntity.participationContractTypeCode);
                this.onFinancialStatusChange(this.entity.contractEntity.financialStatusCode);
                this.onExhibitTypeChange(this.entity.contractEntity.exhibitTypeCode);
                this.onEffectiveDateChange(this.ConvertToDateFormat(this.entity.contractEntity.effectiveDate));
                this.onExpirationDateChange(this.ConvertToDateFormat(this.entity.contractEntity.expireDate));
                this.onStmtDateChange(this.ConvertToDateFormat(this.entity.contractEntity.dayId));
                this.onLikeContractChange(this.entity.contractEntity.likeContractId);
                this.onValidatedBriefChange(this.entity.contractEntity.validatedBrief);
                this.onPreparationSkillChange(this.entity.contractEntity.skillLevelCode);
                this.onRespDeptChange(this.entity.contractEntity.reponsibleParticipationDeptarmentCode);
                this.onInitFrequencyChange(this.entity.contractEntity.stmtFrequencyCode);
                this.onDivisionChange(this.entity.contractEntity.divisionCode);
                this.onBehalfChange(this.entity.contractEntity.behalfCode);
                this.onSapGlChange(this.entity.contractEntity.sapGlCode);
                this.onGroupTypeChange(this.entity.contractEntity.participationGroupTypeCode);
                if (this.entity.contractEntity.mpmNumber != null) {
                    if (this.getItemData(this.autoDataSource.mPMContractGroupData, this.entity.contractEntity.mpmNumber, null)) {
                        this.onMPMContractGroupChange(this.entity.contractEntity.mpmNumber);
                        this.entity.contractEntity.mpmNumberOption = 2;                     
                    }
                    else {
                        this.entity.contractEntity.selectedmpmEntry = this.entity.contractEntity.mpmNumber;
                        this.entity.contractEntity.mpmNumberOption = 1;
                    }
                }
                else
                    this.entity.contractEntity.mpmNumberOption = 2;
                this.onStatusChange(this.entity.contractEntity.contractStatusCode);
                this.getInputfocusElem();
            }
            else
                this.showMessage(result.json().message.lastUserMessage, UserMessages.showMessageTitle, result.json().message.userMessages);
            this.isLoading = false;
        },
            function (error) { this.isLoading = false; });
    }

    private getSelectedRecordAdd() {
        if (this.entity.contractEntity.productCount == 0) {
            this.showMessage('Cannot add a contract before adding a product to the Contract Group');
            this.closeChild();
            return;
        }

        this.entity.contractEntity.selectedExhibitTypeData = this.getFirstItemDataFromContainer(this.autoDataSource.exhibitTypeData);
        this.entity.contractEntity.exhibitTypeCode = this.getFirstItemValueFromContainer(this.autoDataSource.exhibitTypeData);

        if (this.autoDataSource.territoryTemplateData.length > 0) {
            this.entity.contractEntity.selectedTerritoryTemplateData = this.autoDataSource.territoryTemplateData[1].itemData;
            this.entity.contractEntity.territoryTemplateId = this.getItemValueFromContainer(this.autoDataSource.territoryTemplateData, this.autoDataSource.territoryTemplateData[1].itemData)
        }

        this.entity.contractEntity.companystakeholderRoleId = ContractConstant.CompanyStakeholderRoleId;
        this.entity.contractEntity.sname = ContractConstant.StatementHeadingsCompany;
        this.entity.contractEntity.selectedDivisionData = this.getFirstItemDataFromContainer(this.autoDataSource.divisionData);
        this.entity.contractEntity.divisionCode = this.getFirstItemValueFromContainer(this.autoDataSource.divisionData);
        this.entity.contractEntity.photoplay = JSON.parse(localStorage.getItem("selectedContractGroup")).contractGroupName;


        if (this.autoDataSource.sapGlData.filter(x => x.itemData === ContractConstant.SAPGL)) {
            this.entity.contractEntity.sapGlCode = this.getItemValueFromContainer(this.autoDataSource.sapGlData, ContractConstant.SAPGL)
            this.entity.contractEntity.selectedSapGlData = ContractConstant.SAPGL;
        }

        if (this.autoDataSource.validatedBriefData.filter(x => x.itemData === ContractConstant.ValidatedBrief)) {
            this.entity.contractEntity.validatedBrief = this.getItemValueFromContainer(this.autoDataSource.validatedBriefData, ContractConstant.ValidatedBrief)
            this.entity.contractEntity.selectedValidatedBriefData = ContractConstant.ValidatedBrief;
        }

        this.entity.contractEntity.reponsibleParticipationDeptarmentCode = this.entity.contractEntity.participationDepartmentCode;
        this.entity.contractEntity.selectedRespDeptData = this.getItemDataFromContainer(this.autoDataSource.respDeptData, this.entity.contractEntity.participationDepartmentCode);
        this.entity.contractEntity.effectiveDate = "01/01/1971";
        this.entity.contractEntity.selectedEffectiveDate = this.ConvertToDateFormat("01/01/1971");
        this.entity.contractEntity.mpmNumberOption = 2;
        this.getInputfocusElem();       
    }

    private uploadAbstract() {
        this.isAbstractUpload = true;
    }

    private onFileSelect(e) {
        var me = this;
        this.onFileRemove(e);
        if (e.files[0].name.length > UploadAdjustmentConstant.AdjustmentMaxFileLength) {
            this.showMessage(UserMessages.DSAdjusmentsFileLengthError);
            return false;
        }
        else if (e.files[0].extension.toUpperCase() != ".PDF") {
            this.showMessage('Please select a PDF File to Upload');
            return false;
        }
        else if (!e.files[0].rawFile) {
            this.showMessage('Please select a Data File to Upload');
            return false;
        }
        else if (e.files[0].name.length > 255) {
            this.showMessage("Data filename (including it's path) exceeds 255 characters maximum limit. Please make it <= 255 characters long and try again!");
            return false;
        }
        else if (e.files[0].name.indexOf(',') == -1) {
            this.entity.abstractEntity.fileName = e.files[0].name
            var reader = new FileReader();
            reader.readAsDataURL(e.files[0].rawFile);
            reader.onload = function () {
                me.entity.abstractEntity.fileContent = reader.result;
            };
        }
        else
            this.showMessage(UserMessages.DSAdjusmentsFileNameError);
    }

    private onFileRemove(e) {
        this.entity.contractEntity.fileName = null;
        this.entity.abstractEntity.fileContent = null;
    }

    private onAbstractUploadOk() {
        if (!this.entity.abstractEntity.fileName || !this.entity.abstractEntity.fileContent) {
            this.showMessage('Please select a Valid File to Upload');
            return false;
        }
        this.isLoading = true;
        this.disableSaveButton = true;
        this.entity.nodeType = 'Abstract';
        this.entity.flag = "Add";
        this.entity.abstractEntity.contractId = this.entity.contractId;
        this.service.InsertUpdateData(this.entity.abstractEntity, "SetupContractAbstract").subscribe(result => {
            this.message = result.json();
            this.disableSaveButton = false;
            if (this.message.status) {
                this.isAbstractUpload = false;
                this.showToastrMessage("File Upload Successfully", '', ToasterType.Success);
            }
            else
                this.showMessage(this.message.lastUserMessage, UserMessages.showMessageTitle, this.message.userMessages);
            this.entity.flag = this.mode == "Add" ? this.ActionFlags.Add : this.ActionFlags.Update;
            this.isLoading = false;
        }, errData => { this.isLoading = false; });
    }

    private onClickSave() {
        this.mode == 'Add' ? this.entity.contractId = null : this.entity.contractId;
        if (this.entity.contractEntity.deemedParticipationIndicator && (this.entity.contractEntity.deemedRoleCode != 1 && this.entity.contractEntity.deemedRoleCode != 2)) {
            this.showMessage("Please select Deemed Participation Role");
            return false;
        }
        if (this.entity.contractEntity.deemedParticipationIndicator && (this.entity.contractEntity.deemedPreBreakPct < 0.01 || this.entity.contractEntity.deemedPreBreakPct > 100)) {
            this.showMessage("PreBreak percentage should range only between 0.01 and 100.00").subscribe(result => {
                this.setFocusAfterValidation("deemedPreBreakPct");
            });
            return false;
        }
        if (this.entity.contractEntity.deemedParticipationIndicator && (this.entity.contractEntity.deemedPostBreakPct < 0.01 || this.entity.contractEntity.deemedPostBreakPct > 100)) {
            this.showMessage("PostBreak percentage should range only between 0.01 and 100.00").subscribe(result => {
                this.setFocusAfterValidation("deemedPostBreakPct");
            });
            return false;
        }
        if (this.entity.contractEntity.deemedParticipationIndicator && (this.entity.contractEntity.deemedInitialComp < 0 || this.entity.contractEntity.deemedInitialComp > 999999999999.99)) {
            this.showMessage("Initial Compensation Percent should range only between 0 and 999999999999.99").subscribe(result => {
                this.setFocusAfterValidation("deemedInitialComp");
            });
            return false;
        }

        if (this.entity.contractEntity.deemedParticipationIndicator && !this.entity.contractEntity.deemedPostBreakPct) {
            this.showMessage("Please enter PostBreak percentage").subscribe(result => {
                this.setFocusAfterValidation("deemedPostBreakPct");
            });
            return false;
        }
        if (this.entity.contractEntity.selectedEffectiveDate && this.entity.contractEntity.selectedExpirationDate && this.entity.contractEntity.selectedExpirationDate < this.entity.contractEntity.selectedEffectiveDate) {
            this.showMessage(UserMessages.EndDateError).subscribe(result => {
                this.setFocusAfterValidation("searchExpirationDate");
            });
            return;
        }
        if (this.entity.contractEntity.selectedEffectiveDate && !this.isValidDateRange("Effective Date", this.entity.contractEntity.selectedEffectiveDate))
            return;
        if (this.entity.contractEntity.selectedExpirationDate && !this.isValidDateRange("Expiration Date", this.entity.contractEntity.selectedExpirationDate))
            return;
        if (this.entity.contractEntity.selectedStmtDate && !this.isValidDateRange("1st Stmt Date", this.entity.contractEntity.selectedStmtDate))
            return;
        if (!this.validateDate(this.entity.contractEntity.expireDate)) {
            if (this.entity.contractEntity.expireDate == Formats.DatePlaceHolder)
                this.entity.contractEntity.expireDate = null;
            else {
                this.showMessage("Invalid Expiration Date").subscribe(result => {
                    this.setFocusAfterValidation("searchExpirationDate");
                });
                return;
            }
        }
        if (this.entity.contractEntity.selectedFinancialStatusData && this.entity.contractEntity.selectedInitFrequencyData && this.entity.contractEntity.selectedFinancialStatusData.toUpperCase() == "PAY" && this.entity.contractEntity.selectedInitFrequencyData.toUpperCase() == "ON-REQUEST") {
            this.showMessage("Cannot have ON-REQUEST as Initial Frequency when Financial Status is Pay").subscribe(result => {
                this.setFocusAfterValidation("initialFrequency");
            });
            return false;
        }
        this.stmtDateDateValidation();
    }

    private stmtDateDateValidation() {
        this.isLoading = true;
        this.service.GetData({ IsValidDate: this.convertDateToYYYYMMDDFormat(this.entity.contractEntity.selectedStmtDate) }, "SharedServices", "GetDateValidationResult").subscribe(result => {
            if (result.json().entity)
                this.insertUpdateData();
            else {
                this.showMessage("Please enter a valid 1st Stmt Date").subscribe(result => {
                    this.setFocusAfterValidation("stmtDate");
                });
                this.isLoading = false;
            }
        }, errData => { this.isLoading = false; });
    }

    private insertUpdateData() {
        this.isLoading = true;
        if (this.mode == 'Add' && !this.entity.contractEntity.companystakeholderRoleId)
            this.entity.contractEntity.companystakeholderRoleId = ContractConstant.CompanyStakeholderRoleId;
        if (this.entity.contractEntity.mpmNumberOption == "1")
            this.entity.contractEntity.mpmNumber = this.entity.contractEntity.selectedmpmEntry;
        this.disableSaveButton = true;
        this.service.InsertUpdateData(this.entity, this.controllerName).subscribe(result => {
            this.message = result.json();
            this.disableSaveButton = false;
            if (this.message.status) {
                this.onSaveSuccess.emit(this.message);
            }
            else {
                this.showMessage(this.message.lastUserMessage, UserMessages.showMessageTitle, this.message.userMessages);
                this.isLoading = false;
            }
        }, errData => { this.isLoading = false; });
    }

    private onClickDelete() {
        this.showConfirmation('Deleting a contract will also delete all the related Statements and Items (if any). Want to proceed ?').subscribe(result => {
            this.confirmResult = result;
            if (this.confirmResult.value) {
                this.isLoading = true;
                this.service.DeleteByEntity(this.entity, this.controllerName).subscribe(result => {
                    this.message = result.json();
                    this.message.primaryKey = this.entity.groupId;
                    this.message.parDeptCode = this.entity.parDeptCode;
                    this.message.contractGroupDescription = this.entity.contractGroupName;
                    this.isLoading = false;
                    this.onSaveSuccess.emit(this.message);
                },
                    function (error) { this.isLoading = false; });
            }
        });
    }

    closeChild() {
        this.onclickCancel.emit();
    }

    private onDeemedParticipationsClick() {
        this.entity.contractEntity.deemedPreBreakPct = null;
        this.entity.contractEntity.deemedPostBreakPct = null;
        this.entity.contractEntity.deemedRoleCode = null;
    }

    private onProducerClick(value) {
        this.entity.contractEntity.deemedPreBreakPct = 5;
        this.entity.contractEntity.deemedPostBreakPct = 15;
    }

    private onDirectorClick(value) {
        this.entity.contractEntity.deemedPreBreakPct = 15;
        this.entity.contractEntity.deemedPostBreakPct = 25;
    }

    public postClearFlyOffSearch(source) {
        switch (source) {
            case 'Company':
                this.entity.contractEntity.companystakeholderRoleId = null;
                this.entity.contractEntity.sname = null;
                break;
            case 'photoplay':
                this.entity.contractEntity.photoplay = null;
                break;
        }
    }

    private openPhotoPlayFlyoffSearch() {
        this.isPhotoplayOpenSearch = true;
        this.entity.contractEntity.selectedFlyoffHeader = "Product Search";
        this.globalProdSearch.openGlobalProdSearch(true);
    }

    private openCompanyFlyoffSearch() {
        this.isCompanyOpenSearch = true;
        this.entity.contractEntity.selectedFlyoffHeader = "Stackholder Search";
    }

    private closeSearch() {
        this.isCompanyOpenSearch = false;
        this.isPhotoplayOpenSearch = false;
        this.isAbstractUpload = false;
    }

    private onClickCompany(e) {
        this.selectedCompany = e;
    }

    private ondblClickCompany(e) {
        this.entity.contractEntity.companystakeholderRoleId = e.dataItem.stakeHolderRoleId;
        this.entity.contractEntity.sname = e.dataItem.name;
        this.getInputfocusElem();
        this.closeSearch();
    }

    private onClickPhotoplay(e) {
        this.selectedPhotoplay = e;
    }

    private ondblClickPhotoplay(e) {
        this.entity.contractEntity.photoplay = e.dataItem.productTitle; //productId
        this.getInputfocusElem();
        this.closeSearch();
        this.globalProdSearch.openGlobalProdSearch(false);
    }

    private onFlyOffOk() {
        if (!this.selectedCompany && !this.selectedPhotoplay) {
            this.showMessage(UserMessages.okselectRecord);
            return;
        }
        if (this.isCompanyOpenSearch)
            this.ondblClickCompany(this.selectedCompany);
        else if (this.isPhotoplayOpenSearch)
            this.ondblClickPhotoplay(this.selectedPhotoplay);
    }

    private onEffectiveDateChange(value) {
        this.entity.contractEntity.effectiveDate = value ? this.ConvertToStringDateFormat(value) : null;
        this.entity.contractEntity.selectedEffectiveDate = value;
    }

    private onClearEffectiveDate() {
        this.entity.contractEntity.effectiveDate = this.entity.contractEntity.selectedEffectiveDate = null;
    }

    private onExpirationDateChange(value) {
        this.entity.contractEntity.expireDate = value ? this.ConvertToStringDateFormat(value) : null;
        this.entity.contractEntity.selectedExpirationDate = value;
    }

    private onClearExpirationDate() {
        this.entity.contractEntity.expireDate = this.entity.contractEntity.selectedExpirationDate = null;
    }

    private onStmtDateChange(value) {
        this.entity.contractEntity.dayId = value ? this.ConvertToStringDateFormatFullLength(value) : null;
        this.entity.contractEntity.selectedStmtDate = value;
    }

    private onClearStmtDate() {
        this.entity.contractEntity.dayId = this.entity.contractEntity.selectedStmtDate = null;
    }

    private checkFormValid() {
        if (!this.entity.contractEntity.selectedExhibitTypeData || !this.entity.contractEntity.selectedContractTypeData || !this.entity.contractEntity.selectedDealTypeData
            || !this.entity.contractEntity.selectedTerritoryTemplateData || !this.entity.contractEntity.sname || !this.entity.contractEntity.photoplay
            || !this.entity.contractEntity.selectedEffectiveDate || !this.entity.contractEntity.selectedSapGlData || !this.entity.contractEntity.selectedValidatedBriefData
            || !this.entity.contractEntity.selectedInitFrequencyData || !this.entity.contractEntity.selectedFinancialStatusData || !this.entity.contractEntity.selectedStmtDate || this.disableSaveButton)
            return true;
        else
            return false;
    }

    private onMPMContractGroupChange(value) {
        this.entity.contractEntity.mpmNumber = value ? value : null;
        this.entity.contractEntity.selectedMPMContractGroupData = this.getItemDataFromContainer(this.autoDataSource.mPMContractGroupData, value);
    }

    private onExhibitTypeChange(value) {
        this.entity.contractEntity.exhibitTypeCode = value ? value : null;
        this.entity.contractEntity.selectedExhibitTypeData = this.getItemDataFromContainer(this.autoDataSource.exhibitTypeData, value);
    }

    private onContractTypeChange(value) {
        this.entity.contractEntity.participationContractTypeCode = value ? value : null;
        this.entity.contractEntity.selectedContractTypeData = this.getItemDataFromContainer(this.autoDataSource.contractTypeData, value);
    }

    private onLikeContractChange(value) {
        this.entity.contractEntity.likeContractId = value ? value : null;
        this.entity.contractEntity.selectedLikeContractData = this.getItemDataFromContainer(this.autoDataSource.likeContractData, value);
    }

    private onGroupTypeChange(value) {
        this.entity.contractEntity.participationGroupTypeCode = value ? value : null;
        this.entity.contractEntity.selectedGroupTypeData = this.getItemDataFromContainer(this.autoDataSource.groupTypeData, value);
    }

    private onDealTypeChange(value) {
        this.entity.contractEntity.participationDealTypeCode = value ? value : null;
        this.entity.contractEntity.selectedDealTypeData = this.getItemDataFromContainer(this.autoDataSource.dealTypeData, value);
    }

    private onTerritoryTemplateChange(value) {
        this.entity.contractEntity.territoryTemplateId = value ? value : null
        this.entity.contractEntity.selectedTerritoryTemplateData = this.getItemDataFromContainer(this.autoDataSource.territoryTemplateData, value);
    }

    private onDivisionChange(value) {
        this.entity.contractEntity.divisionCode = value ? value : null;
        this.entity.contractEntity.selectedDivisionData = this.getItemDataFromContainer(this.autoDataSource.divisionData, value);
    }

    private onBehalfChange(value) {
        this.entity.contractEntity.behalfCode = value ? value : null;
        this.entity.contractEntity.selectedBehalfData = this.getItemDataFromContainer(this.autoDataSource.behalfData, value);
    }

    private onStatusChange(value) {
        this.entity.contractEntity.contractStatusCode = value ? value : null;
        this.entity.contractEntity.selectedStatusData = this.getItemDataFromContainer(this.autoDataSource.statusData, value);
    }

    private onSapGlChange(value) {
        this.entity.contractEntity.sapGlCode = value ? value : null;
        this.entity.contractEntity.selectedSapGlData = this.getItemDataFromContainer(this.autoDataSource.sapGlData, value);
    }

    private onValidatedBriefChange(value) {
        this.entity.contractEntity.validatedBrief = value ? value : null;
        this.entity.contractEntity.selectedValidatedBriefData = this.getItemDataFromContainer(this.autoDataSource.validatedBriefData, value);
    }

    private onInitFrequencyChange(value) {
        this.entity.contractEntity.stmtFrequencyCode = value ? value : null;
        this.entity.contractEntity.selectedInitFrequencyData = this.getItemDataFromContainer(this.autoDataSource.initFrequencyData, value);
        this.entity.contractEntity.daysBeforePenalty = this.getDaysDue(value);
        this.getInputfocusElem();
    }

    private onRespDeptChange(value) {
        this.entity.contractEntity.reponsibleParticipationDeptarmentCode = value ? value : null;
        this.entity.contractEntity.selectedRespDeptData = this.getItemDataFromContainer(this.autoDataSource.respDeptData, value);
    }

    private onPreparationSkillChange(value) {
        this.entity.contractEntity.skillLevelCode = value ? value : null;
        this.entity.contractEntity.selectedPreparationSkillData = this.getItemDataFromContainer(this.autoDataSource.preparationSkillData, value);
    }

    private onFinancialStatusChange(value) {
        this.entity.contractEntity.financialStatusCode = value ? value : null;;
        this.entity.contractEntity.selectedFinancialStatusData = this.getItemDataFromContainer(this.autoDataSource.financialStatusData, value);
    }
}

class Entity {
    nodeType: string;
    groupId: number;
    contractId: number;
    contractEntity: ContractEntity = new ContractEntity();
    abstractEntity: AbstractEntity = new AbstractEntity();
}

class ContractEntity {
    participationDepartmentCode: number;
    productCount: number;

    territoryTemplateId: number;
    participationDealTypeCode: number;
    participationContractTypeCode: number;
    financialStatusCode: number;
    exhibitIndicator: boolean;
    priorityIndicator: boolean
    auditIndicator: boolean
    litigationIndicator: boolean
    effectiveDate: string;
    expireDate: string;
    dayId: string;
    daysBeforePenalty: number;
    calculationSourceCode: string;
    stmtFrequencyCode: number;
    reponsibleParticipationDeptarmentCode: number;
    skillLevelCode: number;
    executedIndicator: boolean
    crcyCode: number;
    companystakeholderRoleId: number;
    divisionCode: number;
    behalfCode: number;
    sname: string;
    deemedParticipationIndicator: boolean
    deemedRoleCode: number;
    deemedPreBreakPct: number = null;
    deemedPostBreakPct: number = null;
    deemedInitialComp: number = null;
    exhibitTypeCode: number;
    assigneeUserId: string;
    photoplay: string;
    numberOfBeakevens: number;
    contractStatusCode: number;
    likeContractId: number;
    disableIndicator: string;
    abstractUrl: string;
    participationGroupTypeCode: number = null;
    contractName: string;
    sapGlCode: number;
    mpmNumber: string;
    validatedBrief: number;
    mpmNumberOption: number;
    selectedMPMContractGroupData: string;
    selectedExhibitTypeData: string;
    selectedContractTypeData: string;
    selectedLikeContractData: string;
    selectedGroupTypeData: string;
    selectedDealTypeData: string;
    selectedTerritoryTemplateData: string;
    selectedDivisionData: string;
    selectedBehalfData: string;
    selectedStatusData: string;
    selectedSapGlData: string;
    selectedValidatedBriefData: string;
    selectedInitFrequencyData: string;
    selectedRespDeptData: string;
    selectedPreparationSkillData: string;
    selectedFinancialStatusData: string;
    selectedEffectiveDate: Date;
    selectedExpirationDate: Date;
    selectedStmtDate: Date;
    selectedmpmEntry: string;
    selectedFlyoffHeader: string;
}

class AbstractEntity {
    filePath: string;
    fileName: string;
    fileContent: string;
    contractId: number;
}

class AutoDataSource {
    mPMContractGroupData: Array<ItemData>;
    exhibitTypeData: Array<ItemData>;
    contractTypeData: Array<ItemData>;
    likeContractData: Array<ItemData>;
    groupTypeData: Array<ItemData>;
    dealTypeData: Array<ItemData>;
    territoryTemplateData: Array<ItemData>;
    divisionData: Array<ItemData>;
    behalfData: Array<ItemData>;
    statusData: Array<ItemData>;
    sapGlData: Array<ItemData>;
    validatedBriefData: Array<ItemData>;
    initFrequencyData: Array<ItemData>;
    respDeptData: Array<ItemData>;
    preparationSkillData: Array<ItemData>;
    financialStatusData: Array<ItemData>;
}