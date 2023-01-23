import { Component, ViewContainerRef, Router, EventEmitter, Output, Input, NgZone, ElementRef, Renderer2, ViewChild, Element } from '../../angular.component';
import { BaseComponent, } from '../../common/base.component';
import { ParisDBService, AuthenticationService, AutocompleteService } from '../../../../providers/providers.component';
import { GlobalSettings } from '../../../config/global-settings';
import { ToastsManager, ToastOptions } from 'ng2-toastr/ng2-toastr';
import { DialogService } from "../../kendo.component";
import { UserMessages, Formats, ApiActionName, SystemCodeConstants, ResidualsRulesObligation } from "../../common/constants";

@Component({
    selector: 'guildobligationtable',
    templateUrl: './guildobligationtableres.component.html',
    styles: [`
    :host ::ng-deep table{
      width:100%;
      table-layout: fixed;
    }
    :host ::ng-deep .tbl-content{
      height:230px;
      overflow-y:scroll;
      margin-top: 0px;
    }
    :host ::ng-deep th,:host ::ng-deep td{
      padding:0px 2px; 
      word-break: break-all;
      position:relative;
    }

    :host ::ng-deep .tbl-header th span
    {
    text-overflow: ellipsis;
    white-space: nowrap;
    overflow:hidden;
    display:block;
    }

    :host ::ng-deep .tbl-header table
    {
    margin-bottom:0px;
    }

    `],
    host: {
        '(window:resize)': 'onWindowResize($event)',
        '(click)': 'autoResizeDataContainers()'
    }
})
export class GuildObligationTableResComponent extends BaseComponent {
    public disableNextButton: boolean = true;
    public disablePrevButton: boolean = true;
    public tableHeader: any = 'Obligation Table Maintenance';
    public autoDataSource: AutoDataSource;
    private maxRowPerPage: number = 10;
    @Input('contractHeader') contractHeader;
    @Input('contractMarketId') contractMarketId;
    @Input('guildStkRoleId') guildStkRoleId;
    @Input('terrTemplateId') terrTemplateId;
    @Input('formulaCode') formulaCode;
    @Input('updateMode') updateMode;
    @Output('onClickClose') onClickClose = new EventEmitter<any>();
    @Output('onSaveSuccess') onSaveSuccess = new EventEmitter<any>();
    @ViewChild("cameoHeader") cameoHeaderElem: ElementRef;

    constructor(public _router: Router, public aservice: AuthenticationService, public _message: DialogService, public toastr: ToastsManager, public vcr: ViewContainerRef, public toastrOptions: ToastOptions, private globalSettings: GlobalSettings, public service: ParisDBService, private autoservice: AutocompleteService, private ngzone: NgZone, private renderer: Renderer2) {
        super(_router, aservice, _message, toastr, vcr, toastrOptions, service);
        this.isLoading = true;
        this.entity = new Entity();
        this.autoDataSource = new AutoDataSource();
        this.controllerName = "RulesGuildObligation";
    }

    ngOnInit() {
        this.getData();
    }

    onWindowResize(e) {
        this.ngzone.runOutsideAngular(() => {
            if (this.topResultDlgCtrlElem != undefined) {
                const prntH = this.renderer.parentNode(this.topResultDlgCtrlElem.nativeElement);
                this.kpScrollHeight = prntH.offsetHeight - (this.topResultDlgCtrlElem.nativeElement.offsetHeight + (this.cameoHeaderElem != undefined ? this.cameoHeaderElem.nativeElement.offsetHeight : 0) + 50);
            }
            this.fixTblHeader();
        });
    }

    private getData() {
        this.service.SearchDataForDetail({ mode: 'UpdateTable', contractMarketId: this.contractMarketId, formulaCode: this.formulaCode, pageNumber: this.entity.currentPage, UpdateTableMode: this.updateMode }, this.controllerName).subscribe(result => {
            if (result.json().message.status) {
                switch (this.formulaCode) {
                    case 'RES02':
                        if (this.updateMode == 'UpdateTable')
                            this.entity.data = result.json().entity.dependentDetailEntity.res02Entity.res02DtlEntity;
                        else if (this.updateMode == 'UpdateBase') {
                            this.entity.data = result.json().entity.dependentDetailEntity.res02Entity.res02CalculationBaseEntity;
                            this.fillAutocomplete('productLength');
                        }
                        break;
                    case 'RES03':
                        this.tableHeader = "Percent of Gross Maintenance";
                        this.entity.data = result.json().entity.dependentDetailEntity.res03DtlEntity;
                        this.entity.data.forEach((d) => {
                            if (d.fromReleaseDate)
                                d.fromReleaseDateSelected = new Date(this.datePipe.transform(d.fromReleaseDate, Formats.DateFormat));
                            if (d.toReleaseDate)
                                d.toReleaseDateSelected = new Date(this.datePipe.transform(d.toReleaseDate, Formats.DateFormat));
                        });
                        break;
                    case 'RES04':
                        this.entity.data = result.json().entity.dependentDetailEntity.res04DtlEntity;
                        this.entity.data.forEach((d) => {
                            if (d.beginReleaseDate)
                                d.beginReleaseDateSelected = new Date(this.datePipe.transform(d.beginReleaseDate, Formats.DateFormat));
                            if (d.endReleaseDate)
                                d.endReleaseDateSelected = new Date(this.datePipe.transform(d.endReleaseDate, Formats.DateFormat));
                        });
                        break;
                    case 'RES05':
                        this.entity.data = result.json().entity.dependentDetailEntity.res05DtlEntity;
                        this.entity.data.forEach((d) => { d.starIndicator = d.starIndicator == 'Yes' ? true : false; });
                        this.fillAutocomplete('showType');
                        break;
                    case 'RES06':
                        this.entity.data = result.json().entity.dependentDetailEntity.res06DtlEntity;
                        this.fillAutocomplete('productLength');
                        break;
                    case 'RES07':
                        this.entity.data = result.json().entity.dependentDetailEntity.res07DtlEntity;
                        this.entity.data.forEach((d) => { d.dramaIndicator = d.dramaIndicator == 'Yes' ? true : false; });
                        this.fillAutocomplete('productLength');
                        break;
                    case 'RES08':
                        if (this.updateMode == 'UpdateTable') {
                            this.entity.data = result.json().entity.dependentDetailEntity.res08Entity.res08DtlEntity;
                            this.fillAutocomplete('productLength');
                        }
                        else if (this.updateMode == 'UpdateCeiling') {
                            this.tableHeader = 'Obligation Ceiling Maintenance';
                            this.entity.data = result.json().entity.dependentDetailEntity.res08Entity.res08TalentCellingEntity;
                            this.fillAutocomplete('productLength');
                        }
                        break;
                    case 'RES10':
                        this.entity.data = result.json().entity.dependentDetailEntity.res10DtlEntity;
                        break;
                    case 'RES11':
                        this.entity.data = result.json().entity.dependentDetailEntity.res11DtlEntity;
                        break;
                    case 'RES12':
                        this.entity.data = result.json().entity.dependentDetailEntity.res12DtlEntity;
                        break;
                    case 'RES13':
                        this.entity.data = result.json().entity.dependentDetailEntity.res13DtlEntity;
                        break;
                    case 'RES15':
                        this.entity.data = result.json().entity.dependentDetailEntity.res15DtlEntity;
                        this.entity.data.forEach((d) => { d.dramaIndicator = d.dramaIndicator == 'True' ? true : false; });
                        this.fillAutocomplete('productLength');
                        break;
                    case 'RES16':
                        if (this.updateMode == 'UpdateTable')
                            this.entity.data = result.json().entity.dependentDetailEntity.res16Entity.res16DtlEntity;
                        else if (this.updateMode == 'UpdateRuns')
                            this.entity.data = result.json().entity.dependentDetailEntity.res16Entity.res16CalculationBaseEntity;
                        break;
                    case 'RES17':
                        if (this.updateMode == 'UpdateTable') {
                            this.entity.data = result.json().entity.dependentDetailEntity.res08Entity.res17DtlEntity;
                            this.fillAutocomplete('productLength');
                        }
                        else if (this.updateMode == 'UpdatePlateau') {
                            this.entity.data = result.json().entity.dependentDetailEntity.res17PlateauDtlEntity;
                            this.entity.data.forEach((d) => { d.highBudgetInd = d.highBudgetInd == 'Yes' ? true : false; });
                            this.fillAutocomplete('productLength');
                        }
                        break;
                    case 'RES18':
                        if (this.updateMode == 'UpdateTable')
                            this.entity.data = result.json().entity.dependentDetailEntity.res18Entity.res18DtlEntity;
                        else if (this.updateMode == 'UpdatePlateau') {
                            this.entity.data = result.json().entity.dependentDetailEntity.res18Entity.res18PlateauEntity;
                            this.fillAutocomplete('productLength');
                        }
                        break;
                    case 'RES19':
                        this.entity.data = result.json().entity.dependentDetailEntity.res19DtlEntity;
                        this.fillAutocomplete('productLength');
                        break;
                    case 'RES22':
                        this.entity.data = result.json().entity.dependentDetailEntity.res22DtlEntity;
                        this.fillAutocomplete('jobCategory');
                        this.fillAutocomplete('productLength');
                        break;
                    case 'RES23':
                        this.entity.data = result.json().entity.dependentDetailEntity.res23DtlEntity;
                        break;
                    case 'RES24':
                        this.entity.data = result.json().entity.dependentDetailEntity.res24DtlEntity;
                        this.fillAutocomplete('productLength');
                        break;
                    case 'RES25':
                        this.entity.data = result.json().entity.dependentDetailEntity.res25DtlEntity;
                        this.fillAutocomplete('productLength');
                        break;
                    case 'RES26':
                        this.entity.data = result.json().entity.dependentDetailEntity.res26DtlEntity;
                        this.fillAutocomplete('showType');
                        this.fillAutocomplete('zoneTerr');
                        break;
                    case 'RES27':
                        this.entity.data = result.json().entity.dependentDetailEntity.res27DtlEntity;
                        break;
                    case 'RES28':
                        if (this.updateMode == 'UpdateTable') {
                            this.entity.data = result.json().entity.dependentDetailEntity.res28Entity.res28DtlEntity;
                            this.entity.data.forEach((d) => {
                                d.beginUnit = (d.beginUnit && d.beginUnit != '') ? Number(d.beginUnit.replace(',', '')) : null;
                                d.endUnit = (d.endUnit && d.endUnit != '') ? Number(d.endUnit.replace(',', '')) : null;
                            });
                            if (!this.entity.data[0].beginUnit)
                                this.entity.data[0].beginUnit = 1;
                            else {
                                for (var i = 0; i < this.entity.data.length; i++) {
                                    if (this.entity.data[i].endUnit) {
                                        if (i < this.entity.data.length - 1 && !this.entity.data[i + 1].beginUnit)
                                            this.entity.data[i + 1].beginUnit = this.entity.data[i].endUnit + 1;
                                    }
                                }
                            }
                        }
                        else if (this.updateMode == 'UpdateContractType') {
                            this.tableHeader = 'Contract Type Maintenance';
                            this.entity.data = result.json().entity.dependentDetailEntity.res28Entity.res28ContractTypeEntity;
                            this.setMyIndexForRows(this.entity.data);
                            this.fillAutocomplete('contractType');
                        }
                        break;
                    case 'RES29':
                        if (this.updateMode == 'UpdateTable') {
                            this.entity.data = result.json().entity.dependentDetailEntity.res29Entity.res29DtlEntity;
                            if (this.entity.data[0])
                                this.entity.data[0].windowNo = 1;
                            this.fillAutocomplete('applyPCTTo');
                        }
                        else if (this.updateMode == 'UpdateFreeWindow') {
                            this.tableHeader = 'Free Window Maintenance';
                            this.entity.data = result.json().entity.dependentDetailEntity.res29Entity.res29DetailFreeWinEntity;
                            this.setMyIndexForRows(this.entity.data);
                            this.fillAutocomplete('freeWindowType');
                        }
                        break;
                    case 'RES30':
                        this.tableHeader = null;
                        this.entity.data = result.json().entity.dependentDetailEntity.res30DtlEntity;
                        this.fixTblHeader();
                        break;
                    case 'RES31':
                        this.tableHeader = null;
                        this.entity.data = result.json().entity.dependentDetailEntity.res31Entity.res31DtlEntity;
                        this.entity.dataSubscriberFactor = result.json().entity.dependentDetailEntity.res31Entity.res31SubscriberFactorEntity;
                        this.entity.dataTalentCeiling = result.json().entity.dependentDetailEntity.res31Entity.res31TalentCeilingEntity;
                        this.setMyIndexForRows(this.entity.data);
                        this.setMyIndexForRows(this.entity.dataSubscriberFactor);
                        this.setMyIndexForRows(this.entity.dataTalentCeiling);
                        this.fillAutocomplete('productLengthTalentCeilingRES31');
                        this.fixTblHeader();
                        break;
                    default: break;
                }
                if ((this.formulaCode != 'RES30' && this.formulaCode != 'RES31') && this.entity.data) {
                    this.entity.pageCount = this.entity.data[0].totalPages;
                    this.postNextPrevious();
                }
            }
            else
                this.showMessage(this.message.lastUserMessage, UserMessages.showMessageTitle, this.message.userMessages);
            this.isLoading = false;
            this.autoResizeDataContainers();
        }, errData => { this.isLoading = false });
    }

    private setMyIndexForRows(data) {
        let i = 0;
        data = data.map((i, index) => { i.myIndex = index; return i; });
    }

    private fillAutocomplete(mode) {
        switch (mode) {
            case 'productLength':
                this.isLoading = true;
                this.autoservice.GetListItemData({ ItemData: "PRODUCT_LENGTH" }, ApiActionName.GetSystemCodeListCommonCode).subscribe(result => {
                    this.autoDataSource.productLength = result.json();
                    this.entity.data.forEach((d) => {
                        if (d.productLength)
                            d.productLengthCode = this.getItemValueFromContainer(this.autoDataSource.productLength, d.productLength);
                        if (d.productLengthCode)
                            this.onChangeAutocomplete(d.productLengthCode, d, 'productLength');
                    });
                    this.isLoading = false;
                }, errData => { this.isLoading = false });
                break;
            case 'productLengthTalentCeilingRES31':
                this.isLoading = true;
                this.autoservice.GetListItemData({ ItemData: "PRODUCT_LENGTH" }, ApiActionName.GetSystemCodeListCommonCode).subscribe(result => {
                    this.autoDataSource.productLength = result.json();
                    this.entity.dataTalentCeiling.forEach((d) => {
                        this.onChangeAutocomplete(d.productLengthCode, d, 'productLengthTalentCeilingRES31');
                    });
                    this.isLoading = false;
                }, errData => { this.isLoading = false });
                break;
            case 'showType':
                this.isLoading = true;
                this.autoservice.GetListItemData({ ItemData: 'SHOW_TYPE', itemValue: 1 }, ApiActionName.GetMarketSystemCodeDescriptionList).subscribe(result => {
                    this.autoDataSource.showType = result.json();
                    if (this.formulaCode == "RES05")
                        this.autoDataSource.showType.unshift({ itemValue: null, itemData: "All" });
                    this.entity.data.forEach((d) => {
                        this.onChangeAutocomplete(d.showTypeCode, d, 'showType');
                    });
                }, errData => { this.isLoading = false });
                break;
            case 'jobCategory':
                this.isLoading = true;
                this.autoservice.GetListItemData({ itemValue: this.guildStkRoleId }, ApiActionName.GetObligationJobCategoryList).subscribe(result => {
                    this.autoDataSource.jobCategory = result.json();
                    this.entity.data.forEach((d) => {
                        this.onChangeAutocomplete(this.formulaCode == "RES22" ? d.talentRoleId : d.jobCategoryDesc, d, 'jobCategory');
                    });
                }, errData => { this.isLoading = false });
                break;
            case 'contractType':
                this.isLoading = true;
                this.autoservice.GetListItemData({ itemValue: this.guildStkRoleId }, ApiActionName.GetObligationJobCategoryList).subscribe(result => {
                    this.autoDataSource.contractTypeList = result.json();
                    this.autoDataSource.contractTypeList.unshift({ itemValue: '', itemData: 'ALL', sortOrder: null });
                    this.entity.data.forEach((d) => {
                        if (d.talentRoleId)
                            this.onChangeAutocomplete(d.talentRoleId, d, 'contractType');
                        else {
                            d.contractTypeData = this.getFirstItemDataFromContainer(this.autoDataSource.contractTypeList);
                            d.contractType = this.getFirstItemValueFromContainer(this.autoDataSource.contractTypeList);
                        }
                    });
                }, errData => { this.isLoading = false });
                break;
            case 'applyPCTTo':
                this.isLoading = true;
                this.autoservice.GetListItemData({ itemValue: 1, itemData: SystemCodeConstants.APPLYPCTTO }, ApiActionName.GetMktSystemCodeList).subscribe(result => {
                    this.autoDataSource.applyPCTTo = result.json();
                    let grossOptionIndex = this.autoDataSource.applyPCTTo.findIndex(i => i.itemValue == ResidualsRulesObligation.RES29ApplyToGross);
                    if (!(grossOptionIndex < 0))
                        this.autoDataSource.applyPCTTo.splice(grossOptionIndex, 1);
                    this.entity.data.forEach((d) => {
                        this.onChangeAutocomplete(d.applyPctTo, d, 'applyPCTTo');
                    });
                }, errData => { this.isLoading = false });
                break;
            case 'freeWindowType':
                this.isLoading = true;
                this.autoservice.GetListItemData({ itemValue: 1, itemData: SystemCodeConstants.FREEWINDOWTYPE }, ApiActionName.GetMktSystemCodeList).subscribe(result => {
                    this.autoDataSource.freeWindowType = result.json();
                    this.entity.data.forEach((d) => {
                        this.onChangeAutocomplete(d.systemCodeDesc, d, 'freeWindowType');
                    });
                }, errData => { this.isLoading = false });
                break;
            case 'zoneTerr':
                this.isLoading = true;
                this.autoservice.GetListItemData({ itemValue: this.terrTemplateId }, ApiActionName.GetObligationTemplateZoneList).subscribe(result => {
                    this.autoDataSource.zoneTerr = result.json();
                    this.entity.data.forEach((d) => {
                        this.onChangeAutocomplete(d.zoneTerrCode, d, 'zoneTerr');
                    });
                }, errData => { this.isLoading = false });
                break;
            default: break;
        }
    }

    public onClickSave() {
        if (this.validateSave()) {
            let finalInput = {};
            switch (this.formulaCode) {
                case 'RES30':
                    finalInput = {
                        mode: this.formulaCode, UpdateTableMode: this.updateMode, contractMarketId: this.contractMarketId, contractVersionId: this.entity.contractVersionId, formulaCode: this.formulaCode,
                        dependentDetailEntity: { res30DtlEntity: this.entity.dataDeleted ? this.entity.data.concat(this.entity.dataDeleted) : this.entity.data }
                    };
                    break;
                case "RES31":
                    finalInput = {
                        mode: this.formulaCode, UpdateTableMode: this.updateMode, contractMarketId: this.contractMarketId, contractVersionId: this.entity.contractVersionId, formulaCode: this.formulaCode,
                        dependentDetailEntity: { res31Entity: { res31DtlEntity: this.entity.dataDeleted ? this.entity.data.concat(this.entity.dataDeleted) : this.entity.data, res31SubscriberFactorEntity: this.entity.dataDeletedSubscriberFactor ? this.entity.dataSubscriberFactor.concat(this.entity.dataDeletedSubscriberFactor) : this.entity.dataSubscriberFactor, res31TalentCeilingEntity: this.entity.dataDeletedTalentCeiling ? this.entity.dataTalentCeiling.concat(this.entity.dataDeletedTalentCeiling) : this.entity.dataTalentCeiling } }
                    };
                    break;
                default:
                    finalInput = { mode: this.formulaCode, UpdateTableMode: this.updateMode, contractMarketId: this.contractMarketId, contractVersionId: this.entity.contractVersionId, rowString: this.entity.rowString, formulaCode: this.formulaCode };
                    break;
            }
            this.onClickSaveRecord(finalInput);
        }
    }

    public onClickSaveRecord(newUpdatedEntity) {
        this.disableSaveButton = true;
        this.isLoading = true;
        this.service.InsertUpdateData(newUpdatedEntity, this.controllerName).subscribe(result => {
            this.message = result.json();
            this.disableSaveButton = false;
            if (this.message.status) {
                this.close();
                this.onSaveSuccess.emit(this.message)
            }
            else {
                this.showMessage(this.message.lastUserMessage, UserMessages.showMessageTitle, this.message.userMessages).subscribe(result => {
                    this.postInsertUpdateFailGrid();
                });
            }
            this.isLoading = false;
            this.setButtonAccessFromActualPageMatrix();
        },
            function (error) { this.isLoading = false; this.setButtonAccessFromActualPageMatrix(); });
    }
    
    public postInsertUpdateFailGrid() {
        if (this.formulaCode == 'RES30' || this.formulaCode == 'RES31') {
            this.GridModel = this.message.outParam.gridModel;
            this.GridResult = this.message.outParam.data;
            this.loadData();
        }
    }

    closeChild() {
        this.onClickClose.emit();
    }

    private validateSave(mode = null) {
        var retVal = true;
        this.entity.rowString = "";
        if (mode != "Previous")
            switch (this.formulaCode) {
                case 'RES02':
                    if (this.updateMode == 'UpdateTable') {
                        for (var i = 0; i < this.entity.data.length; i++) {
                            let item = this.entity.data[i];
                            if ((item.applMinPCT || item.endAmount || item.incrementalAmount) && item.beginAmount == null)
                                return this.showMessageAndSetFocus("Please enter Beginning Amount", "beginAmount" + i);
                            if (!this.numberRangeValidationWithFocus(item.beginAmount, 0.01, 999999999999.99, 'Beginning Amount should range only between 0.01 and 999,999,999,999.99', "beginAmount" + i))
                                return false;
                            if (item.beginAmount && item.endAmount == null && item.incrementalAmount == null)
                                return this.showMessageAndSetFocus("Please enter Ending Amount or Incremental Amount, or else clear Beginning Amount", "endAmount" + i);
                            if (!this.numberRangeValidationWithFocus(item.endAmount, 0.01, 999999999999.99, 'Ending Amount should range only between 0.01 and 999,999,999,999.99', "endAmount" + i))
                                return false;
                            if (item.endAmount && item.incrementalAmount)
                                return this.showMessageAndSetFocus("Cannot have Incremental Amount when there is an end amount", "incrementalAmount" + i);
                            if (item.endAmount && item.beginAmount >= item.endAmount)
                                return this.showMessageAndSetFocus("Beginning amount must be less than Ending amount", "beginAmount" + i);
                            if (!this.numberRangeValidationWithFocus(item.incrementalAmount, 0.01, 999999999999.99, 'Incremental Amount should range only between 0.01 and 999,999,999,999.99', "incrementalAmount" + i))
                                return false;
                            if ((item.beginAmount || item.endAmount || item.incrementalAmount) && item.applMinPCT == null)
                                return this.showMessageAndSetFocus("Please enter Percent", "applMinPCT" + i);
                            if (!this.numberRangeValidationWithFocus(item.applMinPCT, 0.0000, 100.00, 'Percent should range only between 0.0000 and 100.0000', "applMinPCT" + i))
                                return false;
                            if (item.primarykeyId || item.beginAmount || item.endAmount || item.incrementalAmount || item.applMinPCT)
                                this.entity.rowString = this.entity.rowString + (item.primarykeyId ? item.primarykeyId : "") + "~" + (item.beginAmount ? item.beginAmount : "") + "~" + (item.endAmount ? item.endAmount : "") + "~" + (item.incrementalAmount ? item.incrementalAmount : "") + "~" + (item.applMinPCT ? item.applMinPCT.toFixed(4) : "") + "|";
                        }
                    }
                    else if (this.updateMode == 'UpdateBase') {
                        for (var i = 0; i < this.entity.data.length; i++) {
                            let item = this.entity.data[i];
                            if ((item.beginDay || item.endDay || item.baseAmount != null) && !item.productLengthCode)
                                return this.showMessageAndSetFocus("Please select an item from Product Length", "productLengthCode" + i);
                            if (item.endDay && item.beginDay == null)
                                return this.showMessageAndSetFocus("Please enter Beginning Day", "beginDay" + i);
                            if (!this.numberRangeValidationWithFocus(item.beginDay, 1, 999999999, 'Beginning Day should range only between 1 and 999999999', "beginDay" + i))
                                return false;
                            if (!this.numberRangeValidationWithFocus(item.endDay, 1, 999999999, 'Ending Day should range only between 1 and 999999999', "endDay" + i))
                                return false;
                            if (item.endDay && (item.beginDay > item.endDay))
                                return this.showMessageAndSetFocus("Beginning Day must be less than or equal to Ending Day", "beginDay" + i);
                            if ((item.beginDay || item.endDay) && item.baseAmount == null)
                                return this.showMessageAndSetFocus("Please enter Base Amount", "baseAmount" + i);
                            if (!this.numberRangeValidationWithFocus(item.baseAmount, 0.00, 999999999999.99, 'Base Amount should range only between 0.00 and 999,999,999,999.99', "baseAmount" + i))
                                return false;
                            if (item.primarykeyId || item.beginDay || item.endDay || item.baseAmount != null)
                                this.entity.rowString = this.entity.rowString + (item.primarykeyId ? item.primarykeyId : "") + "~" + (item.productLengthCode ? item.productLengthCode : "") + "~" + (item.beginDay ? item.beginDay : "") + "~" + (item.endDay ? item.endDay : "") + "~" + (item.baseAmount != null ? item.baseAmount : "") + "|";
                        }
                    }
                    break;
                case 'RES03':
                    for (var i = 0; i < this.entity.data.length; i++) {
                        let item = this.entity.data[i];
                        if ((item.fromReleaseDateSelected || item.toReleaseDateSelected || item.inclusiveIndicator == true) && item.grossReceiptsOutrightPCT == null)
                            return this.showMessageAndSetFocus("Please enter Percent ", "pensionPercent" + i);
                        if (item.fromReleaseDate && !this.validateDate(item.fromReleaseDate)) {
                            if (item.fromReleaseDateSelected == Formats.DatePlaceHolder)
                                this.onClearDatepicker(null, 'releasedFromDate', i);
                            else {
                                this.showMessage("Please Enter Valid Released From Date").subscribe(result => {
                                    this.setFocusAfterValidation("releasedFromDate" + i);
                                });
                                return false;
                            }
                        }
                        if (item.fromReleaseDateSelected && !this.isValidDateRange("Released From Date", item.fromReleaseDateSelected)) {
                            this.setFocusAfterValidation("releasedFromDate" + i);
                            return false;
                        }
                        if (item.toReleaseDate && !this.validateDate(item.toReleaseDate)) {
                            if (item.toReleaseDateSelected == Formats.DatePlaceHolder)
                                this.onClearDatepicker(null, 'releasedToDate', i);
                            else {
                                this.showMessage("Please Enter Valid Released To Date").subscribe(result => {
                                    this.setFocusAfterValidation("releasedToDate" + i);
                                });
                                return false;
                            }
                            if (item.toReleaseDateSelected && !this.isValidDateRange("Released To Date", item.toReleaseDateSelected)) {
                                this.setFocusAfterValidation("releasedToDate" + i);
                                return false;
                            }
                        }
                        if (item.fromReleaseDateSelected && item.toReleaseDateSelected && item.toReleaseDateSelected < item.fromReleaseDateSelected)
                            return this.showMessageAndSetFocus("Released To Date should be greater than or equal to Released From Date", "releasedFromDate" + i);
                        if (!this.numberRangeValidationWithFocus(item.grossReceiptsOutrightPCT, 0.0000, 100.00, 'Percent should range only between 0.0000 and 100.0000', "pensionPercent" + i))
                            return false;
                        this.entity.rowString = this.entity.rowString + (item.primarykeyId ? item.primarykeyId : "") + "~" + (item.fromReleaseDateSelected ? this.convertDateToYYYYMMDDFormatWithSeprator(item.fromReleaseDateSelected) : "") + "~" + (item.toReleaseDateSelected ? this.convertDateToYYYYMMDDFormatWithSeprator(item.toReleaseDateSelected) : "") + "~" + (item.grossReceiptsOutrightPCT ? item.grossReceiptsOutrightPCT.toFixed(4) : "") + "~" + (item.inclusiveIndicator == true ? "1" : "0") + "|";
                    }
                    break;
                case 'RES04':
                    for (var i = 0; i < this.entity.data.length; i++) {
                        let item = this.entity.data[i];
                        if (item.beginReleaseDate && !this.validateDate(item.beginReleaseDate)) {
                            if (item.beginReleaseDateSelected == Formats.DatePlaceHolder)
                                this.onClearDatepicker(null, 'beginReleaseDate', i);
                            else {
                                this.showMessage("Please Enter Valid Beginning Date").subscribe(result => {
                                    this.setFocusAfterValidation("beginReleaseDate" + i);
                                });
                                return false;
                            }
                        }
                        if (item.endReleaseDate && !this.validateDate(item.endReleaseDate)) {
                            if (item.endReleaseDateSelected == Formats.DatePlaceHolder)
                                this.onClearDatepicker(null, 'endReleaseDate', i);
                            else {
                                this.showMessage("Please Enter Valid Ending Date").subscribe(result => {
                                    this.setFocusAfterValidation("endReleaseDate" + i);
                                });
                                return false;
                            }
                        }
                        if ((item.beginReleaseDateSelected || item.endReleaseDateSelected || item.applMinPCT || item.endAmount || item.inclusiveIndicator == true) && item.beginAmount == null)
                            return this.showMessageAndSetFocus("Please enter Beginning Amount", "beginAmount" + i);
                        if (!this.numberRangeValidationWithFocus(item.beginAmount, 0.01, 999999999999.99, 'Beginning Amount should range only between 0.01 and 999, 999, 999, 999.99', "beginAmount" + i))
                            return false;
                        if (item.beginReleaseDateSelected && item.endReleaseDateSelected && item.endReleaseDateSelected < item.beginReleaseDateSelected)
                            return this.showMessageAndSetFocus("Released To Date should be greater than or equal to Released From Date", "beginReleaseDate" + i);
                        if (item.endAmount && item.beginAmount >= item.endAmount)
                            return this.showMessageAndSetFocus("Beginning amount must be less than Ending amount", "beginAmount" + i);
                        if (!this.numberRangeValidationWithFocus(item.endAmount, 0.01, 999999999999.99, 'Ending Amount should range only between 0.01 and 999, 999, 999, 999.99', "endAmount" + i))
                            return false;
                        if ((item.beginAmount || item.endAmount) && item.applMinPCT == null)
                            return this.showMessageAndSetFocus("Please enter Percent", "pensionPercent" + i);
                        if (!this.numberRangeValidationWithFocus(item.applMinPCT, 0.0000, 100.00, 'Percent should range only between 0.0000 and 100.0000', "pensionPercent" + i))
                            return false;
                        if (item.primarykeyId || item.beginReleaseDateSelected || item.endReleaseDateSelected || item.beginAmount || item.endAmount || item.applMinPCT || item.inclusiveIndicator == true)
                            this.entity.rowString = this.entity.rowString + (item.primarykeyId ? item.primarykeyId : "") + "~" + (item.beginReleaseDateSelected ? this.convertDateToYYYYMMDDFormatWithSeprator(item.beginReleaseDateSelected) : "") + "~" + (item.endReleaseDateSelected ? this.convertDateToYYYYMMDDFormatWithSeprator(item.endReleaseDateSelected) : "") + "~" + (item.beginAmount ? item.beginAmount : "") + "~" + (item.endAmount ? item.endAmount : "") + "~" + (item.applMinPCT ? item.applMinPCT.toFixed(4) : "") + "~" + (item.inclusiveIndicator == true ? "1" : "") + "|";
                    }
                    break;
                case 'RES05':
                    for (var i = 0; i < this.entity.data.length; i++) {
                        let item = this.entity.data[i];
                        if (item.fromRunNumber == null && (item.starIndicator == true || item.applMinPCT != null || item.toRunNumber || item.additionalFeesPCT != null))
                            return this.showMessageAndSetFocus("Please enter Run From", "fromRunNumber" + i);
                        if (!this.numberRangeValidationWithFocus(item.fromRunNumber, 1, 999999999, 'Run From should range only between 1 and 999999999', "fromRunNumber" + i))
                            return false;
                        if (!this.numberRangeValidationWithFocus(item.toRunNumber, 1, 999999999, 'Run To should range only between 1 and 999999999', "toRunNumber" + i))
                            return false;
                        if (item.fromRunNumber && item.toRunNumber && item.fromRunNumber > item.toRunNumber)
                            return this.showMessageAndSetFocus("Run From must be less than or equal to Run To", "fromRunNumber" + i);
                        if ((item.fromRunNumber || item.toRunNumber) && item.applMinPCT == null)
                            return this.showMessageAndSetFocus("Please enter Percent", "applMinPCT" + i);
                        if (!this.numberRangeValidationWithFocus(item.applMinPCT, 0.0000, 100.00, 'Percent should range only between 0.0000 and 100.0000', "applMinPCT" + i))
                            return false;
                        if (!this.numberRangeValidationWithFocus(item.additionalFeesPCT, 0.0000, 100.00, 'Additional Fees % should range only between 0.0000 and 100.0000', "additionalFeesPCT" + i))
                            return false;
                        if (item.primarykeyId || item.fromRunNumber || item.toRunNumber || item.applMinPCT != null)
                            this.entity.rowString = this.entity.rowString + (item.primarykeyId ? item.primarykeyId : "") + "~" + (item.starIndicator == true ? "1" : "") + "~" + (item.showTypeCode ? item.showTypeCode : "") + "~" + (item.fromRunNumber ? item.fromRunNumber : "") + "~" + (item.toRunNumber ? item.toRunNumber : "") + "~" + (item.applMinPCT != null ? item.applMinPCT.toFixed(4) : "") + "~" + (item.additionalFeesPCT != null ? item.additionalFeesPCT : "") + "|";
                    }
                    break;
                case 'RES06':
                    for (var i = 0; i < this.entity.data.length; i++) {
                        let item = this.entity.data[i];
                        if ((item.levelNbr || item.beginAmount || item.applMinPCT != null) && !item.productLengthCode)
                            return this.showMessageAndSetFocus("Please select an item from Product Length", "productLengthCode" + i);
                        if (item.productLengthCode && item.levelNbr == null)
                            return this.showMessageAndSetFocus("Please enter Level", "levelNbr" + i);
                        if (!this.numberRangeValidationWithFocus(item.levelNbr, 1, 999999999, 'Level should range only between 1 and 999999999', "levelNbr" + i))
                            return false;
                        if (item.productLengthCode && item.beginAmount == null)
                            return this.showMessageAndSetFocus("Please enter Threshold Amount", "beginAmount" + i);
                        if (!this.numberRangeValidationWithFocus(item.beginAmount, 0.01, 999999999999.99, 'Treshold Amount should range only between 0.01 and 999,999,999,999.99', "beginAmount" + i))
                            return false;
                        if (item.productLengthCode && item.applMinPCT == null)
                            return this.showMessageAndSetFocus("Please enter Percent", "applMinPCT" + i);
                        if (!this.numberRangeValidationWithFocus(item.applMinPCT, 0.0000, 100.00, 'Percent should range only between 0.0000 and 100.0000', "applMinPCT" + i))
                            return false;
                        if (item.primarykeyId || item.productLengthCode || item.beginAmount || item.applMinPCT || item.levelNbr)
                            this.entity.rowString = this.entity.rowString + (item.primarykeyId ? item.primarykeyId : "") + "~" + (item.productLengthCode ? item.productLengthCode : "") + "~" + (item.levelNbr ? item.levelNbr : "") + "~" + (item.beginAmount ? item.beginAmount.toFixed(2) : "") + "~" + (item.applMinPCT ? item.applMinPCT.toFixed(4) : "") + "|";
                    }
                    break;
                case 'RES07':
                    for (var i = 0; i < this.entity.data.length; i++) {
                        let item = this.entity.data[i];
                        if ((item.dramaIndicator == true || item.beginAmount != null) && !item.productLengthCode) {
                            return this.showMessageAndSetFocus("Please select an item from Product Length", "productLengthCode" + i);
                        }
                        if (item.productLengthCode && item.beginAmount == null) {
                            return this.showMessageAndSetFocus("Please enter Threshold Amount", "beginAmount" + i);
                        }
                        if (!this.numberRangeValidationWithFocus(item.beginAmount, 0.00, 999999999999.99, 'Treshold Amount should range only between 0.00 and 999,999,999,999.99', "beginAmount" + i))
                            return false;
                        if (item.primarykeyId || item.productLengthCode || item.beginAmount != null)
                            this.entity.rowString = this.entity.rowString + (item.primarykeyId ? item.primarykeyId : "") + "~" + (item.dramaIndicator == true ? "1" : "") + "~" + (item.productLengthCode ? item.productLengthCode : "") + "~" + (item.beginAmount != null ? item.beginAmount : "") + "|";
                    }
                    break;
                case 'RES08':
                    if (this.updateMode == 'UpdateTable') {
                        for (var i = 0; i < this.entity.data.length; i++) {
                            let item = this.entity.data[i];
                            if ((item.fromRunNumber || item.toRunNumber || item.applMinPCT) && !item.productLengthCode)
                                return this.showMessageAndSetFocus("Please select an item from Product Length", "productLengthCode" + i);
                            if (item.productLengthCode && item.fromRunNumber == null)
                                return this.showMessageAndSetFocus("Please enter Run From", "fromRunNumber" + i);
                            if (!this.numberRangeValidationWithFocus(item.fromRunNumber, 1, 999999999, 'Run From should range only between 1 and 999999999', "fromRunNumber" + i))
                                return false;
                            if (!this.numberRangeValidationWithFocus(item.toRunNumber, 1, 999999999, 'Run To should range only between 1 and 999999999', "toRunNumber" + i))
                                return false;
                            if (item.fromRunNumber && item.toRunNumber && item.fromRunNumber > item.toRunNumber)
                                return this.showMessageAndSetFocus("Run From must be less than or equal to Run To", "fromRunNumber" + i);
                            if ((item.fromRunNumber || item.toRunNumber || item.productLengthCode) && item.applMinPCT == null)
                                return this.showMessageAndSetFocus("Please enter Percent", "applMinPCT" + i);
                            if (!this.numberRangeValidationWithFocus(item.applMinPCT, 0.0000, 100.00, 'Percent should range only between 0.0000 and 100.0000', "applMinPCT" + i))
                                return false;
                            if (item.primarykeyId || item.productLengthCode || item.fromRunNumber || item.toRunNumber || item.applMinPCT)
                                this.entity.rowString = this.entity.rowString + (item.primarykeyId ? item.primarykeyId : "") + "~" + (item.productLengthCode ? item.productLengthCode : "") + "~" + (item.fromRunNumber ? item.fromRunNumber : "") + "~" + (item.toRunNumber ? item.toRunNumber : "") + "~" + (item.applMinPCT ? item.applMinPCT.toFixed(4) : "") + "|";
                        }
                    }
                    else if (this.updateMode == 'UpdateCeiling') {
                        for (var i = 0; i < this.entity.data.length; i++) {
                            let item = this.entity.data[i];
                            if (!item.productLengthCode && item.ceilingAmount != null)
                                return this.showMessageAndSetFocus("Please select an item from Product Length", "productLengthCode" + i);
                            if (item.productLengthCode && item.ceilingAmount == null)
                                return this.showMessageAndSetFocus("Please enter Ceiling Amount", "ceilingAmount" + i);
                            if (!this.numberRangeValidationWithFocus(item.ceilingAmount, 0.00, 999999999999.99, 'Ceiling Amount should range only between 0.00 and 999,999,999,999.99', "ceilingAmount" + i))
                                return false;
                            if (item.primarykeyId || item.productLengthCode || item.ceilingAmount != null)
                                this.entity.rowString = this.entity.rowString + (item.primarykeyId ? item.primarykeyId : "") + "~" + (item.productLengthCode ? item.productLengthCode : "") + "~" + (item.ceilingAmount != null ? item.ceilingAmount.toFixed(2) : "") + "|";
                        }
                    }
                    break;
                case 'RES10':
                    for (var i = 0; i < this.entity.data.length; i++) {
                        let item = this.entity.data[i];
                        if ((item.toRunNumber || item.applMinPCT != null) && item.fromRunNumber == null)
                            return this.showMessageAndSetFocus("Please enter Run From", "fromRunNumber" + i);
                        if (!this.numberRangeValidationWithFocus(item.fromRunNumber, 1, 999999999, 'Run From should range only between 1 and 999999999', "fromRunNumber" + i))
                            return false;
                        if (!this.numberRangeValidationWithFocus(item.toRunNumber, 1, 999999999, 'Run To should range only between 1 and 999999999', "toRunNumber" + i))
                            return false;
                        if (item.fromRunNumber && item.toRunNumber && item.fromRunNumber > item.toRunNumber)
                            return this.showMessageAndSetFocus("Run From must be less than or equal to Run To", "fromRunNumber" + i);
                        if ((item.fromRunNumber || item.toRunNumber || item.productLengthCode) && item.applMinPCT == null)
                            return this.showMessageAndSetFocus("Please enter Percent", "applMinPCT" + i);
                        if (!this.numberRangeValidationWithFocus(item.applMinPCT, 0.0000, 100.00, 'Percent should range only between 0.0000 and 100.0000', "applMinPCT" + i))
                            return false;
                        if (item.primarykeyId || item.fromRunNumber || item.toRunNumber || item.applMinPCT != null)
                            this.entity.rowString = this.entity.rowString + (item.primarykeyId ? item.primarykeyId : "") + "~" + (item.fromRunNumber ? item.fromRunNumber : "") + "~" + (item.toRunNumber ? item.toRunNumber : "") + "~" + (item.applMinPCT != null ? item.applMinPCT.toFixed(4) : "") + "|";
                    }
                    break;
                case 'RES11':
                    for (var i = 0; i < this.entity.data.length; i++) {
                        let item = this.entity.data[i];
                        if ((item.toRunNumber || item.applMinPCT != null) && item.fromRunNumber == null)
                            return this.showMessageAndSetFocus("Please enter Run From", "fromRunNumber" + i);
                        if (!this.numberRangeValidationWithFocus(item.fromRunNumber, 1, 999999999, 'Run From should range only between 1 and 999999999', "fromRunNumber" + i))
                            return false;
                        if (!this.numberRangeValidationWithFocus(item.toRunNumber, 1, 999999999, 'Run To should range only between 1 and 999999999', "toRunNumber" + i))
                            return false;
                        if (item.fromRunNumber && item.toRunNumber && item.fromRunNumber > item.toRunNumber)
                            return this.showMessageAndSetFocus("Run From must be less than or equal to Run To", "fromRunNumber" + i);
                        if ((item.fromRunNumber || item.toRunNumber || item.productLengthCode) && item.applMinPCT == null)
                            return this.showMessageAndSetFocus("Please enter Percent", "applMinPCT" + i);
                        if (!this.numberRangeValidationWithFocus(item.applMinPCT, 0.0000, 100.00, 'Percent should range only between 0.0000 and 100.0000', "applMinPCT" + i))
                            return false;
                        if (item.primarykeyId || item.fromRunNumber || item.toRunNumber || item.applMinPCT != null)
                            this.entity.rowString = this.entity.rowString + (item.primarykeyId ? item.primarykeyId : "") + "~" + (item.fromRunNumber ? item.fromRunNumber : "") + "~" + (item.toRunNumber ? item.toRunNumber : "") + "~" + (item.applMinPCT != null ? item.applMinPCT.toFixed(4) : "") + "|";
                    }
                    break;
                case 'RES12':
                    for (var i = 0; i < this.entity.data.length; i++) {
                        let item = this.entity.data[i];
                        if ((item.toRunNumber || item.applMinPCT != null) && item.fromRunNumber == null)
                            return this.showMessageAndSetFocus("Please enter Run From", "fromRunNumber" + i);
                        if (!this.numberRangeValidationWithFocus(item.fromRunNumber, 1, 999999999, 'Run From should range only between 1 and 999999999', "fromRunNumber" + i))
                            return false;
                        if (!this.numberRangeValidationWithFocus(item.toRunNumber, 1, 999999999, 'Run To should range only between 1 and 999999999', "toRunNumber" + i))
                            return false;
                        if (item.fromRunNumber && item.toRunNumber && item.fromRunNumber > item.toRunNumber)
                            return this.showMessageAndSetFocus("Run From must be less than or equal to Run To", "fromRunNumber" + i);
                        if ((item.fromRunNumber || item.toRunNumber || item.productLengthCode) && item.applMinPCT == null)
                            return this.showMessageAndSetFocus("Please enter Percent", "applMinPCT" + i);
                        if (!this.numberRangeValidationWithFocus(item.applMinPCT, 0.0000, 100.00, 'Percent should range only between 0.0000 and 100.0000', "applMinPCT" + i))
                            return false;
                        if (item.primarykeyId || item.fromRunNumber || item.toRunNumber || item.applMinPCT != null)
                            this.entity.rowString = this.entity.rowString + (item.primarykeyId ? item.primarykeyId : "") + "~" + (item.fromRunNumber ? item.fromRunNumber : "") + "~" + (item.toRunNumber ? item.toRunNumber : "") + "~" + (item.applMinPCT != null ? item.applMinPCT.toFixed(4) : "") + "|";
                    }
                    break;
                case 'RES13':
                    for (var i = 0; i < this.entity.data.length; i++) {
                        let item = this.entity.data[i];
                        if (item.distGrossPCT && item.talentCount == null)
                            return this.showMessageAndSetFocus("Please enter Talent Count", "talentCount" + i);
                        if (!this.numberRangeValidationWithFocus(item.talentCount, 1, 999999999, 'Talent Count should range only between 1 and 999999999', "talentCount" + i))
                            return false;
                        if (item.talentCount && item.distGrossPCT == null)
                            return this.showMessageAndSetFocus("Please enter Percent", "distGrossPCT" + i);
                        if (!this.numberRangeValidationWithFocus(item.distGrossPCT, 0.0000, 100.00, 'Percent should range only between 0.0000 and 100.0000', "distGrossPCT" + i))
                            return false;
                        if (item.primarykeyId || item.talentCount || item.distGrossPCT)
                            this.entity.rowString = this.entity.rowString + (item.primarykeyId ? item.primarykeyId : "") + "~" + (item.talentCount ? item.talentCount : "") + "~" + (item.distGrossPCT ? item.distGrossPCT.toFixed(4) : "") + "|";
                    }
                    break;
                case 'RES15':
                    for (var i = 0; i < this.entity.data.length; i++) {
                        let item = this.entity.data[i];
                        if (!item.productLengthCode && item.baseAmount)
                            return this.showMessageAndSetFocus("Please select an item from Product Length", "productLengthCode" + i);
                        if (item.baseAmount == null && item.productLengthCode)
                            return this.showMessageAndSetFocus("Please enter Base Amount", "baseAmount" + i);
                        if (!this.numberRangeValidationWithFocus(item.baseAmount, 0.00, 999999999999.99, 'Base Amount should range only between 0.00 and 999,999,999,999.99', "baseAmount" + i))
                            return false;
                        if (item.primarykeyId || item.productLengthCode || item.baseAmount)
                            this.entity.rowString = this.entity.rowString + (item.primarykeyId ? item.primarykeyId : "") + "~" + (item.productLengthCode ? item.productLengthCode : "") + "~" + (item.dramaIndicator == true ? "1" : "") + "~" + (item.baseAmount != null ? item.baseAmount.toFixed(2) : "") + "|";
                    }
                    break;
                case 'RES16':
                    if (this.updateMode == 'UpdateTable') {
                        for (var i = 0; i < this.entity.data.length; i++) {
                            let item = this.entity.data[i];
                            if ((item.applMinPCT || item.endAmount) && item.beginAmount == null)
                                return this.showMessageAndSetFocus("Please enter Beginning Amount", "beginAmount" + i);
                            if (!this.numberRangeValidationWithFocus(item.beginAmount, 0.01, 999999999999.99, 'Beginning Amount should range only between 0.01 and 999,999,999,999.99', "beginAmount" + i))
                                return false;
                            if (!this.numberRangeValidationWithFocus(item.endAmount, 0.01, 999999999999.99, 'Ending Amount should range only between 0.01 and 999,999,999,999.99', "endAmount" + i))
                                return false;
                            if (item.endAmount && item.beginAmount >= item.endAmount)
                                return this.showMessageAndSetFocus("Beginning amount must be less than Ending amount", "beginAmount" + i);
                            if ((item.beginAmount || item.endAmount) && item.applMinPCT == null)
                                return this.showMessageAndSetFocus("Please enter Percent", "applMinPCT" + i);
                            if (!this.numberRangeValidationWithFocus(item.applMinPCT, 0.0000, 100.00, 'Percent should range only between 0.0000 and 100.0000', "applMinPCT" + i))
                                return false;
                            if (item.primarykeyId || item.beginAmount || item.endAmount || item.applMinPCT)
                                this.entity.rowString = this.entity.rowString + (item.primarykeyId ? item.primarykeyId : "") + "~" + (item.beginAmount ? item.beginAmount : "") + "~" + (item.endAmount ? item.endAmount : "") + "~" + (item.applMinPCT ? item.applMinPCT.toFixed(4) : "") + "|";
                        }
                    }
                    else if (this.updateMode == 'UpdateRuns') {
                        for (var i = 0; i < this.entity.data.length; i++) {
                            let item = this.entity.data[i];
                            if ((item.toRunNumber || item.applMinPCT) && item.fromRunNumber == null)
                                return this.showMessageAndSetFocus("Please enter Run From", "fromRunNumber" + i);
                            if (!this.numberRangeValidationWithFocus(item.fromRunNumber, 0.01, 999999999999.99, 'Run From should range only between 0.01 and 999,999,999,999.99', "fromRunNumber" + i))
                                return false;
                            if (!this.numberRangeValidationWithFocus(item.toRunNumber, 0.01, 999999999999.99, 'Run To should range only between 0.01 and 999,999,999,999.99', "toRunNumber" + i))
                                return false;
                            if (item.fromRunNumber && item.toRunNumber && item.fromRunNumber > item.toRunNumber)
                                return this.showMessageAndSetFocus("Run From must be less than or equal to Run To", "fromRunNumber" + i);
                            if ((item.fromRunNumber || item.toRunNumber || item.productLengthCode) && item.applMinPCT == null)
                                return this.showMessageAndSetFocus("Please enter Percent", "applMinPCT" + i);
                            if (!this.numberRangeValidationWithFocus(item.applMinPCT, 0.0000, 100.00, 'Percent should range only between 0.0000 and 100.0000', "applMinPCT" + i))
                                return false;
                            if (item.primarykeyId || item.fromRunNumber || item.toRunNumber || item.applMinPCT)
                                this.entity.rowString = this.entity.rowString + (item.primarykeyId ? item.primarykeyId : "") + "~" + (item.fromRunNumber ? item.fromRunNumber : "") + "~" + (item.toRunNumber ? item.toRunNumber : "") + "~" + (item.applMinPCT ? item.applMinPCT.toFixed(4) : "") + "|";
                        }
                    }
                    break;
                case 'RES17':
                    if (this.updateMode == 'UpdateTable') {
                        for (var i = 0; i < this.entity.data.length; i++) {
                            let item = this.entity.data[i];
                            if ((item.fromRunNumber || item.toRunNumber || item.applMinPCT) && !item.productLengthCode)
                                return this.showMessageAndSetFocus("Please select an item from Product Length", "productLengthCode" + i);
                            if (item.productLengthCode && item.fromRunNumber == null)
                                return this.showMessageAndSetFocus("Please enter Run From", "fromRunNumber" + i);
                            if (!this.numberRangeValidationWithFocus(item.fromRunNumber, 1, 999999999, 'Run From should range only between 1 and 999999999', "fromRunNumber" + i))
                                return false;
                            if (!this.numberRangeValidationWithFocus(item.toRunNumber, 1, 999999999, 'Run To should range only between 1 and 999999999', "toRunNumber" + i))
                                return false;
                            if (item.fromRunNumber && item.toRunNumber && item.fromRunNumber > item.toRunNumber)
                                return this.showMessageAndSetFocus("Run From must be less than or equal to Run To", "fromRunNumber" + i);
                            if ((item.fromRunNumber || item.toRunNumber || item.productLengthCode) && item.applMinPCT == null)
                                return this.showMessageAndSetFocus("Please enter Percent", "applMinPCT" + i);
                            if (!this.numberRangeValidationWithFocus(item.applMinPCT, 0.0000, 100.0000, 'Percent should range only between 0.0000 and 100.0000', "applMinPCT" + i))
                                return false;
                            if (item.primarykeyId || item.productLengthCode || item.fromRunNumber || item.toRunNumber || item.applMinPCT)
                                this.entity.rowString = this.entity.rowString + (item.primarykeyId ? item.primarykeyId : "") + "~" + (item.productLengthCode ? item.productLengthCode : "") + "~" + (item.fromRunNumber ? item.fromRunNumber : "") + "~" + (item.toRunNumber ? item.toRunNumber : "") + "~" + (item.applMinPCT ? item.applMinPCT.toFixed(4) : "") + "|";
                        }
                    }
                    else if (this.updateMode == 'UpdatePlateau') {
                        for (var i = 0; i < this.entity.data.length; i++) {
                            let item = this.entity.data[i];
                            if ((item.highBudgetInd == true || item.plateauAmount != null || item.additionalFeesAmount != null) && !item.productLengthCode)
                                return this.showMessageAndSetFocus("Please select an item from Product Length", "productLengthCode" + i);
                            if (item.productLengthCode && item.plateauAmount == null)
                                return this.showMessageAndSetFocus("Please enter Plateau Amount", "plateauAmount" + i);
                            if (!this.numberRangeValidationWithFocus(item.plateauAmount, 0.00, 999999999999.99, 'Plateau Amount should range only between 0.00 and 999,999,999,999.99', "plateauAmount" + i))
                                return false;
                            if (!this.numberRangeValidationWithFocus(item.additionalFeesAmount, 0.00, 999999999999.99, 'Additional Amount should range only between 0.00 and 999,999,999,999.99', "additionalFeesAmount" + i))
                                return false;
                            if (item.primarykeyId || item.plateauAmount != null || item.additionalFeesAmount != null)
                                this.entity.rowString = this.entity.rowString + (item.primarykeyId ? item.primarykeyId : "") + "~" + (item.highBudgetInd == true ? "1" : "") + "~" + (item.productLengthCode ? item.productLengthCode : "") + "~" + (item.plateauAmount != null ? item.plateauAmount.toFixed(2) : "") + "~" + (item.additionalFeesAmount != null ? item.additionalFeesAmount.toFixed(2) : "") + "|";
                        }
                    }
                    break;
                case 'RES18':
                    if (this.updateMode == 'UpdatePlateau') {
                        for (var i = 0; i < this.entity.data.length; i++) {
                            let item = this.entity.data[i];
                            if ((item.highBudgetInd == true || item.plateauAmount != null || item.additionalFeesAmount != null) && !item.productLengthCode)
                                return this.showMessageAndSetFocus("Please select an item from Product Length", "productLengthCode" + i);
                            if (item.productLengthCode && item.plateauAmount == null)
                                return this.showMessageAndSetFocus("Please enter Plateau Amount", "plateauAmount" + i);
                            if (!this.numberRangeValidationWithFocus(item.plateauAmount, 0.00, 999999999999.99, 'Plateau Amount should range only between 0.00 and 999,999,999,999.99', "plateauAmount" + i))
                                return false;
                            if (!this.numberRangeValidationWithFocus(item.additionalFeesAmount, 0.00, 999999999999.99, 'Additional Amount should range only between 0.00 and 999,999,999,999.99', "additionalFeesAmount" + i))
                                return false;
                            if (item.primarykeyId || item.plateauAmount != null || item.additionalFeesAmount != null)
                                this.entity.rowString = this.entity.rowString + (item.primarykeyId ? item.primarykeyId : "") + "~" + (item.highBudgetInd == true ? "1" : "") + "~" + (item.productLengthCode ? item.productLengthCode : "") + "~" + (item.plateauAmount != null ? item.plateauAmount : "") + "~" + (item.additionalFeesAmount != null ? item.additionalFeesAmount : "") + "|";
                        }
                    }
                    break;
                case 'RES19':
                    for (var i = 0; i < this.entity.data.length; i++) {
                        let item = this.entity.data[i];
                        if ((item.highBudgetInd == true || item.plateauAmount || item.additionalFeesAmount) && !item.productLengthCode)
                            return this.showMessageAndSetFocus("Please select an item from Product Length", "productLengthCode" + i);
                        if (item.productLengthCode && item.plateauAmount == null)
                            return this.showMessageAndSetFocus("Please enter Plateau Amount", "plateauAmount" + i);
                        if (!this.numberRangeValidationWithFocus(item.plateauAmount, 0.00, 999999999999.99, 'Plateau Amount should range only between 0.00 and 999,999,999,999.99', "plateauAmount" + i))
                            return false;
                        if (!this.numberRangeValidationWithFocus(item.additionalFeesAmount, 0.00, 999999999999.99, 'Additional Amount should range only between 0.00 and 999,999,999,999.99', "additionalFeesAmount" + i))
                            return false;
                        if (item.primarykeyId || item.plateauAmount || item.additionalFeesAmount)
                            this.entity.rowString = this.entity.rowString + (item.primarykeyId ? item.primarykeyId : "") + "~" + (item.highBudgetInd == true ? "1" : "") + "~" + (item.productLengthCode ? item.productLengthCode : "") + "~" + (item.plateauAmount ? item.plateauAmount : "") + "~" + (item.additionalFeesAmount ? item.additionalFeesAmount : "") + "|";
                    }
                    break;
                case 'RES22':
                    for (var i = 0; i < this.entity.data.length; i++) {
                        let item = this.entity.data[i];
                        if ((item.baseAmount || item.productLengthCode) && !item.jobCategoryDesc)
                            return this.showMessageAndSetFocus("Please select an item from Job Category", "jobCategory" + i);
                        if ((item.baseAmount || item.jobCategoryDesc) && !item.productLengthCode)
                            return this.showMessageAndSetFocus("Please select an item from Product Length", "productLengthCode" + i);
                        if (item.productLengthCode && item.baseAmount == null)
                            return this.showMessageAndSetFocus("Please enter Base Amount", "baseAmount" + i);
                        if (!this.numberRangeValidationWithFocus(item.baseAmount, 0.00, 999999999999.99, 'Base Amount should range only between 0.00 and 999,999,999,999.99', "baseAmount" + i))
                            return false;
                        if (item.primarykeyId || item.baseAmount != null || item.productLengthCode || item.jobCategoryDesc)
                            this.entity.rowString = this.entity.rowString + (item.primarykeyId ? item.primarykeyId : "") + "~" + (item.jobCategoryDesc ? item.jobCategoryDesc : "") + "~" + (item.productLengthCode ? item.productLengthCode : "") + "~" + (item.baseAmount != null ? item.baseAmount : "") + "|";
                    }
                    break;
                case 'RES23':
                    for (var i = 0; i < this.entity.data.length; i++) {
                        let item = this.entity.data[i];
                        if ((item.toRunNumber || item.applMinPCT != null || item.applMinPCT == 0) && item.fromRunNumber == null)
                            return this.showMessageAndSetFocus("Please enter Run From", "fromRunNumber" + i);
                        if (!this.numberRangeValidationWithFocus(item.fromRunNumber, 1, 999999999, 'Run From should range only between 1 and 999999999', "fromRunNumber" + i))
                            return false;
                        if (!this.numberRangeValidationWithFocus(item.toRunNumber, 1, 999999999, 'Run To should range only between 1 and 999999999', "toRunNumber" + i))
                            return false;
                        if (item.fromRunNumber && item.toRunNumber && (item.fromRunNumber > item.toRunNumber))
                            return this.showMessageAndSetFocus("Run From must be less than or equal to Run To", "fromRunNumber" + i);
                        if ((item.fromRunNumber || item.toRunNumber) && item.applMinPCT == null)
                            return this.showMessageAndSetFocus("Please enter Percent", "applMinPCT" + i);
                        if (!this.numberRangeValidationWithFocus(item.applMinPCT, 0.0000, 100.00, 'Percent should range only between 0.0000 and 100.0000', "applMinPCT" + i))
                            return false;
                        if (item.primarykeyId || item.fromRunNumber || item.toRunNumber || item.applMinPCT != null)
                            this.entity.rowString = this.entity.rowString + (item.primarykeyId ? item.primarykeyId : "") + "~" + (item.fromRunNumber ? item.fromRunNumber : "") + "~" + (item.toRunNumber ? item.toRunNumber : "") + "~" + (item.applMinPCT != null ? item.applMinPCT.toFixed(4) : "") + "|";
                    }
                    break;
                case 'RES24':
                    for (var i = 0; i < this.entity.data.length; i++) {
                        let item = this.entity.data[i];
                        if (item.baseAmount != null && !item.productLengthCode)
                            return this.showMessageAndSetFocus("Please select an item from Product Length", "productLengthCode" + i);
                        if (item.productLengthCode && item.baseAmount == null)
                            return this.showMessageAndSetFocus("Please enter Break Amount", "baseAmount" + i);
                        if (!this.numberRangeValidationWithFocus(item.baseAmount, 0.00, 999999999999.99, 'Break amount should range only between 0.00 and 999,999,999,999.99', "baseAmount" + i))
                            return false;
                        if (item.primarykeyId || item.productLengthCode || item.baseAmount != null)
                            this.entity.rowString = this.entity.rowString + (item.primarykeyId ? item.primarykeyId : "") + "~" + (item.productLengthCode ? item.productLengthCode : "") + "~" + (item.baseAmount != null ? item.baseAmount : "") + "|";
                    }
                    break;
                case 'RES25':
                    for (var i = 0; i < this.entity.data.length; i++) {
                        let item = this.entity.data[i];
                        if ((item.fromRunNumber || item.toRunNumber || item.baseAmount != null || item.baseAmount == 0) && !item.productLengthCode)
                            return this.showMessageAndSetFocus("Please select an item from Product Length", "productLengthCode" + i);
                        if (item.productLengthCode && item.fromRunNumber == null)
                            return this.showMessageAndSetFocus("Please enter Year From", "fromRunNumber" + i);
                        if (!this.numberRangeValidationWithFocus(item.fromRunNumber, 1, 999999999, 'Year From should range only between 1 and 999999999', "fromRunNumber" + i))
                            return false;
                        if (!this.numberRangeValidationWithFocus(item.toRunNumber, 1, 999999999, 'Year To should range only between 1 and 999999999', "toRunNumber" + i))
                            return false;
                        if (item.fromRunNumber && item.toRunNumber && (item.fromRunNumber > item.toRunNumber))
                            return this.showMessageAndSetFocus("Year From must be less than or equal to Year To", "fromRunNumber" + i);
                        if ((item.fromRunNumber || item.toRunNumber || item.productLengthCode) && item.baseAmount == null)
                            return this.showMessageAndSetFocus("Please enter Amount", "baseAmount" + i);
                        if (!this.numberRangeValidationWithFocus(item.baseAmount, 0.00, 999999999999.99, 'Amount should range only between 0.00 and 999,999,999,999.99', "baseAmount" + i))
                            return false;
                        if (item.primarykeyId || item.productLengthCode || item.fromRunNumber || item.toRunNumber || item.baseAmount != null)
                            this.entity.rowString = this.entity.rowString + (item.primarykeyId ? item.primarykeyId : "") + "~" + (item.productLengthCode ? item.productLengthCode : "") + "~" + (item.fromRunNumber ? item.fromRunNumber : "") + "~" + (item.toRunNumber ? item.toRunNumber : "") + "~" + (item.baseAmount != null ? item.baseAmount : "") + "|";
                    }
                    break;
                case 'RES26':
                    for (var i = 0; i < this.entity.data.length; i++) {
                        let item = this.entity.data[i];
                        if ((item.showTypeCode || item.zonePCT) && !item.zoneTerrCode)
                            return this.showMessageAndSetFocus("Please select an item from AFTRA Zone", "zoneTerrCode" + i);
                        if (item.zoneTerrCode && item.zonePCT == null)
                            return this.showMessageAndSetFocus("Please enter Percent", "zonePCT" + i);
                        if (!this.numberRangeValidationWithFocus(item.zonePCT, 0.0000, 100.00, 'Percent should range only between 0.0000 and 100.0000', "zonePCT" + i))
                            return false;
                        if (item.primarykeyId || item.zoneTerrCode || item.zonePCT)
                            this.entity.rowString = this.entity.rowString + (item.primarykeyId ? item.primarykeyId : "") + "~" + (item.showTypeCode ? item.showTypeCode : "") + "~" + (item.zoneTerrCode ? item.zoneTerrCode : "") + "~" + (item.zonePCT ? item.zonePCT : "") + "|";
                    }
                    this.entity.terrTemplateId = this.terrTemplateId;
                    break;
                case 'RES27':
                    for (var i = 0; i < this.entity.data.length; i++) {
                        let item = this.entity.data[i];
                        if ((item.applMinPCT || item.endAmount || item.incrementalAmount) && item.beginAmount == null)
                            return this.showMessageAndSetFocus("Please enter Beginning Amount", "beginAmount" + i);
                        if (!this.numberRangeValidationWithFocus(item.beginAmount, 0.01, 999999999999.99, 'Begining Amount should range only between 0.01 and 999,999,999,999.99', "beginAmount" + i))
                            return false;
                        if (item.beginAmount && item.endAmount == null && item.incrementalAmount == null)
                            return this.showMessageAndSetFocus("Please enter Ending Amount or Incremental Amount, or else clear Beginning Amount", "endAmount" + i);
                        if (!this.numberRangeValidationWithFocus(item.endAmount, 0.01, 999999999999.99, 'Ending Amount should range only between 0.01 and 999,999,999,999.99', "endAmount" + i))
                            return false;
                        if (item.endAmount && item.incrementalAmount)
                            return this.showMessageAndSetFocus("Cannot have Incremental Amount when there is an end amount", "incrementalAmount" + i);
                        if (item.endAmount && item.beginAmount >= item.endAmount)
                            return this.showMessageAndSetFocus("Beginning amount must be less than Ending amount", "beginAmount" + i);
                        if (!this.numberRangeValidationWithFocus(item.incrementalAmount, 0.01, 999999999999.99, 'Incremental Amount should range only between 0.01 and 999,999,999,999.99', "incrementalAmount" + i))
                            return false;
                        if ((item.beginAmount || item.endAmount || item.incrementalAmount) && item.applMinPCT == null)
                            return this.showMessageAndSetFocus("Please enter Percent", "applMinPCT" + i);
                        if (!this.numberRangeValidationWithFocus(item.applMinPCT, 0.0000, 100.0000, 'Percent should range only between 0.0000 and 100.0000', "applMinPCT" + i))
                            return false;
                        if (item.primarykeyId || item.beginAmount || item.endAmount || item.incrementalAmount || item.applMinPCT)
                            this.entity.rowString = this.entity.rowString + (item.primarykeyId ? item.primarykeyId : "") + "~" + (item.beginAmount ? item.beginAmount : "") + "~" + (item.endAmount ? item.endAmount : "") + "~" + (item.incrementalAmount ? item.incrementalAmount : "") + "~" + (item.applMinPCT ? item.applMinPCT.toFixed(4) : "") + "|";
                    }
                    break;
                case 'RES28':
                    if (this.updateMode == 'UpdateTable') {
                        for (var i = 0; i < this.entity.data.length; i++) {
                            let item = this.entity.data[i];
                            if (item.applMinPCT || item.endUnit || item.inclusiveIndicator) {
                                if (item.beginUnit == null)
                                    return this.showMessageAndSetFocus("Beginning Unit should not be blank", "beginUnit" + i);
                                if (!this.numberRangeValidationWithFocus(item.beginUnit, 1, 999999999999, 'Percent should range only between 1 and 999,999,999,999', "beginUnit" + i))
                                    return false;
                                if (!this.numberRangeValidationWithFocus(item.endUnit, 1, 999999999999, 'Percent should range only between 1 and 999,999,999,999', "endUnit" + i))
                                    return false;
                                if (item.endUnit && (item.endUnit < item.beginUnit))
                                    return this.showMessageAndSetFocus("Ending Unit should be greater than Begining Unit", "beginUnit" + i);
                                if (item.applMinPCT == null)
                                    return this.showMessageAndSetFocus("Please enter Percent", "pensionPercent" + i);
                                if (!this.numberRangeValidationWithFocus(item.applMinPCT, 0.0000, 100.0000, 'Percent should range only between 0.0000 and 100.0000', "pensionPercent" + i))
                                    return false;
                            }
                            if (item.primarykeyId || item.endAmount || item.applMinPCT)
                                this.entity.rowString = this.entity.rowString + (item.primarykeyId ? item.primarykeyId : "") + "~" + (item.beginUnit ? item.beginUnit : "") + "~" + (item.endUnit ? item.endUnit : "") + "~" + (item.applMinPCT ? item.applMinPCT.toFixed(4) : "") + "~" + (item.inclusiveIndicator == true ? "1" : "0") + "|";
                        }
                    }
                    else if (this.updateMode == 'UpdateContractType') {
                        for (var i = 0; i < this.entity.data.length; i++) {
                            let item = this.entity.data[i];
                            if (item.contractType || (item.capPCT != null)) {
                                if (this.entity.data.filter(d => (d.myIndex < item.myIndex && (d.contractType == item.contractType))).length > 0)
                                    return this.showMessageAndSetFocus("Contract Type should not be duplicate. For all Contract Type there should be only one percentage value", "contractType" + i);
                                if (item.capPCT == null)
                                    return this.showMessageAndSetFocus("Please enter Percent", "percent" + i);
                                if (!this.numberRangeValidationWithFocus(item.capPCT, 0.0000, 100.0000, 'Percent should range only between 0.0000 and 100.0000', "percent" + i))
                                    return false;
                            }
                            if (item.primarykeyId || item.capPCT != null)
                                this.entity.rowString = this.entity.rowString + (item.primarykeyId ? item.primarykeyId : "") + "~" + (item.contractType ? item.contractType : "") + "~" + (item.capPCT != null ? item.capPCT.toFixed(4) : "") + "|";
                        }
                    }
                    break;
                case 'RES29':
                    if (this.updateMode == 'UpdateTable') {
                        for (var i = 0; i < this.entity.data.length; i++) {
                            let item = this.entity.data[i];
                            if (item.numberOfMonths != null && (item.numberOfMonths < 1 || item.numberOfMonths > 999999999))
                                return this.showMessageAndSetFocus("Months should range only between 1 and 999999999", "numberOfMonths" + i);
                            if (item.numberOfWeeks != null && (item.numberOfWeeks < 1 || item.numberOfWeeks > 999999999))
                                return this.showMessageAndSetFocus("Weeks should range only between 1 and 999999999", "numberOfWeeks" + i);
                            if (item.systemCodeDescData && item.windowPCT == null)
                                return this.showMessageAndSetFocus("Please enter Percent", "windowPCT" + i);
                            if (!this.numberRangeValidationWithFocus(item.windowPCT, 0.0000, 100.0000, 'Percent should range only between 0.0000 and 100.0000', "windowPCT" + i))
                                return false;
                            if (this.entity.data.filter(d => (d.systemCodeDescData == 'Streaming Min')).length >= 3)
                                return this.showMessageAndSetFocus("3rd window for streaming minimum is not allowed", "windowPCT" + i);
                            if (item.primarykeyId || item.windowPCT)
                                this.entity.rowString = this.entity.rowString + (item.primarykeyId ? item.primarykeyId : "") + "~" + (item.windowNo ? item.windowNo : "") + "~" + (item.numberOfMonths ? item.numberOfMonths : "") + "~" + (item.numberOfWeeks ? item.numberOfWeeks : "") + "~" + (item.systemCodeDesc ? item.systemCodeDesc : "") + "~" + (item.windowPCT ? item.windowPCT : "") + "|";
                        }
                    }
                    else if (this.updateMode == 'UpdateFreeWindow') {
                        for (var i = 0; i < this.entity.data.length; i++) {
                            let item = this.entity.data[i];
                            if (item.systemCodeDesc && item.days == null)
                                return this.showMessageAndSetFocus("Please enter Days", "days" + i);
                            if (!this.numberRangeValidationWithFocus(item.days, 1, 999999999, 'Days should range only between 1 and 999999999', "days" + i))
                                return false;
                            if (!item.systemCodeDesc && item.days)
                                return this.showMessageAndSetFocus("Please select an item from Free Window Type", "freeWindowType" + i);
                            if (this.entity.data.filter(d => (d.myIndex != item.myIndex && item.systemCodeDesc && d.systemCodeDesc == item.systemCodeDesc)).length > 0)
                                return this.showMessageAndSetFocus("Each selected Free Window Type should be different", "freeWindowType" + i);
                            if (item.primarykeyId || item.days)
                                this.entity.rowString = this.entity.rowString + (item.primarykeyId ? item.primarykeyId : "") + "~" + (item.systemCodeDesc ? item.systemCodeDesc : "") + "~" + (item.days ? item.days : "") + "|";
                        }
                    }
                    break;
                case 'RES30':
                    for (var i = 0; i < this.entity.data.length; i++) {
                        let item = this.entity.data[i];
                        if ((!item.deleteInd || item.deleteInd == false) && item.exhibitionMinPCT == null)
                            return this.showMessageAndSetFocus("Percentage can not be blank", "exhibitionMinPCT" + i);
                        if (item.exhibitionMinPCT != null && item.exhibitionMinPCT < 0)
                            return this.showMessageAndSetFocus("Percentage can not be negative", "exhibitionMinPCT" + i);
                    }
                    break;
                case 'RES31':
                    for (var i = 0; i < this.entity.data.length; i++) {
                        let item = this.entity.data[i];
                        if (item.exhibitionYearFrom == null || item.exhibitionMinPCT == null || item.addlDaysDue == null)
                            return this.showMessageAndSetFocus("Year from, Percent and Grace Period fields are required", "exhibitionYearFrom" + i);
                        if (item.exhibitionYearTo && item.exhibitionYearTo == 0)
                            return this.showMessageAndSetFocus("Year To cannot be Zero", "exhibitionYearTo" + i);
                        if (item.exhibitionYearTo == null || item.exhibitionYearTo == '') {
                            if (this.entity.data.filter(d => (d.myIndex > item.myIndex && (d.exhibitionYearTo == null || d.exhibitionYearTo == ''))).length > 1)
                                return this.showMessageAndSetFocus("Only one entry with infinite range allowed", "exhibitionYearTo" + i);
                        }
                    }
                    let isError = false;
                    let isNullValue = false;
                    for (var i = 0; i < this.entity.data.length; i++) {
                        let item = this.entity.data[i];
                        if (this.IsNullOrEmpty(item.exhibitionYearTo) && i == 1)
                            break;
                        else {
                            if (!this.IsNullOrEmpty(item.exhibitionYearTo)) {
                                if (item.exhibitionYearFrom > item.exhibitionYearTo)
                                    isError = true;
                            }
                            else if (i != (this.entity.data.length - 1))
                                isNullValue = true;
                            for (var j = (i + 1); j < this.entity.data.length; j++) {
                                let itemJ = this.entity.data[j];
                                if (this.IsNullOrEmpty(itemJ.exhibitionYearTo)) {
                                    if (!this.IsNullOrEmpty(item.exhibitionYearTo)) {
                                        if (itemJ.exhibitionYearFrom <= item.exhibitionYearTo)
                                            isError = true;
                                    }
                                }
                                else {
                                    if (j > 1 && this.IsNullOrEmpty(item.exhibitionYearTo))
                                        isError = true;
                                    if (!this.IsNullOrEmpty(itemJ.exhibitionYearTo)) {
                                        if (itemJ.exhibitionYearFrom > itemJ.exhibitionYearTo)
                                            isError = true;
                                    }
                                    if (!this.IsNullOrEmpty(item.exhibitionYearTo)) {
                                        if (itemJ.exhibitionYearFrom <= item.exhibitionYearTo)
                                            isError = true;
                                    }
                                }
                                break;
                            }
                        }
                    }
                    if (isNullValue) {
                        this.showMessage('Exhibition Year From and Exhibition Year To values cannot overlap.');
                        return false;
                    }
                    if (isError) {
                        this.showMessage('Exhibition Year From and Exhibition Year To values overlap.');
                        return false;
                    }
                    for (var i = 0; i < this.entity.dataSubscriberFactor.length; i++) {
                        let item = this.entity.dataSubscriberFactor[i];
                        if (!item.domSubscribersFrom || !item.factor)
                            return this.showMessageAndSetFocus("Subscriber From and Factor fields are required", "domSubscribersFrom" + i);
                        if (item.domSubscribersFrom == 0 || (item.factor / 100) == 0 || (!item.domSubscribersTo && item.domSubscribersTo == 0))
                            return this.showMessageAndSetFocus("Subscriber From, Subscriber To and Factor cannot be Zero", "domSubscribersFrom" + i);
                        if (item.domSubscribersTo == null || item.domSubscribersTo == '') {
                            if (this.entity.dataSubscriberFactor.filter(d => (d.myIndex > item.myIndex && (d.domSubscribersTo == null || d.domSubscribersTo == ''))).length > 1)
                                return this.showMessageAndSetFocus("Only one entry with infinite range allowed", "domSubscribersTo" + i);
                        }
                    }
                    isError = false;
                    isNullValue = false;
                    for (var i = 0; i < this.entity.dataSubscriberFactor.length; i++) {
                        let item = this.entity.dataSubscriberFactor[i];
                        if (this.IsNullOrEmpty(item.domSubscribersTo) && i == 1)
                            break;
                        else {
                            if (!this.IsNullOrEmpty(item.domSubscribersTo)) {
                                if (item.domSubscribersFrom > item.domSubscribersTo)
                                    isError = true;
                            }
                            else if (i != (this.entity.dataSubscriberFactor.length - 1))
                                isNullValue = true;
                            for (var j = (i + 1); j < this.entity.dataSubscriberFactor.length; j++) {
                                let itemJ = this.entity.dataSubscriberFactor[j];
                                if (this.IsNullOrEmpty(itemJ.domSubscribersTo)) {
                                    if (!this.IsNullOrEmpty(item.domSubscribersTo)) {
                                        if (itemJ.domSubscribersFrom <= item.domSubscribersTo)
                                            isError = true;
                                    }
                                }
                                else {
                                    if (j > 1 && this.IsNullOrEmpty(item.domSubscribersTo))
                                        isError = true;
                                    if (!this.IsNullOrEmpty(itemJ.domSubscribersTo)) {
                                        if (itemJ.domSubscribersFrom > itemJ.domSubscribersTo)
                                            isError = true;
                                    }
                                    if (!this.IsNullOrEmpty(item.domSubscribersTo)) {
                                        if (itemJ.domSubscribersFrom <= item.domSubscribersTo)
                                            isError = true;
                                    }
                                }
                                break;
                            }
                        }
                    }
                    if (isNullValue == true) {
                        this.showMessage('Subscriber from and Subscriber To values cannot overlap.');
                        return false;
                    }
                    if (isError == true) {
                        this.showMessage('Subscriber from and Subscriber To values overlap.');
                        return false;
                    }
                    for (var i = 0; i < this.entity.dataTalentCeiling.length; i++) {
                        let item = this.entity.dataTalentCeiling[i];
                        if (!item.productLengthCode || item.ceilingAmount == null)
                            return this.showMessageAndSetFocus("Length and Ceiling Amount field are required", "ceilingAmount" + i);
                    }
                    break;
                default: break;
            }
        return retVal;
    }

    private IsNullOrEmpty(val) {
        return (val == null || val == '');
    }

    private showMessageAndSetFocus(msg, ctrlId) {
        this.showMessage(msg).subscribe(result => {
            this.setFocusAfterValidation(ctrlId);
        });
        return false;
    }

    public convertDateToYYYYMMDDFormatWithSeprator(date: Date) {
        return (date.getFullYear().toString() + "-" + ("0" + (date.getMonth() + 1).toString()).slice(-2) + "-" + ("0" + date.getDate().toString()).slice(-2))
    }

    public onClickPreviousNext(mode) {
        if (this.validateSave(mode)) {
            this.isLoading = true;
            this.service.InsertUpdateData({ mode: this.formulaCode, UpdateTableMode: this.updateMode, contractMarketId: this.contractMarketId, contractVersionId: this.entity.contractVersionId, rowString: this.entity.rowString, formulaCode: this.formulaCode }, this.controllerName).subscribe(result => {
                this.message = result.json();
                if (this.message.status) {
                    mode == 'Previous' ? this.entity.currentPage-- : this.entity.currentPage++;
                    this.postNextPrevious();
                    this.getData();
                }
                else {
                    this.showMessage(this.message.lastUserMessage, UserMessages.showMessageTitle, this.message.userMessages);
                    this.isLoading = false;
                }
            }, function (error) { this.isLoading = false; });
        }
    }

    private postNextPrevious() {
        if (this.entity.currentPage != 1 && this.entity.pageCount > 1 && this.entity.currentPage != this.entity.pageCount) {
            this.disableNextButton = this.disablePrevButton = false;
        }
        else if (this.entity.currentPage == 1 && this.entity.pageCount > 1) {
            this.disableNextButton = false; this.disablePrevButton = true;
        }
        else if (this.entity.currentPage == this.entity.pageCount && this.entity.pageCount != 1) {
            this.disableNextButton = true; this.disablePrevButton = false;
        }
        else if (this.entity.pageCount == 1)
            this.disableNextButton = this.disablePrevButton = true;

        this.disableNextButton = this.disablePrevButton = true;
    }

    public onChangeDatepicker(value, source, rowIndex) {
        switch (source) {
            case 'releasedFromDate':
                this.entity.data[rowIndex].fromReleaseDateSelected = value ? value : null;
                this.entity.data[rowIndex].fromReleaseDate = value ? this.ConvertToStringDateFormatFullLength(value) : null;
                break;
            case 'releasedToDate':
                this.entity.data[rowIndex].toReleaseDateSelected = value ? value : null;
                this.entity.data[rowIndex].toReleaseDate = value ? this.ConvertToStringDateFormatFullLength(value) : null;
                break;
            case 'beginReleaseDate':
                this.entity.data[rowIndex].beginReleaseDateSelected = value ? value : null;
                this.entity.data[rowIndex].beginReleaseDate = value ? this.ConvertToStringDateFormatFullLength(value) : null;
                break;
            case 'endReleaseDate':
                this.entity.data[rowIndex].endReleaseDateSelected = value ? value : null;
                this.entity.data[rowIndex].endReleaseDate = value ? this.ConvertToStringDateFormatFullLength(value) : null;
                break;
            default: break;
        }
    }

    public onClearDatepicker(value, source, rowIndex) {
        switch (source) {
            case 'releasedFromDate':
                this.entity.data[rowIndex].fromReleaseDateSelected = this.entity.data[rowIndex].fromReleaseDate = null;
                break;
            case 'releasedToDate':
                this.entity.data[rowIndex].toReleaseDateSelected = this.entity.data[rowIndex].toReleaseDate = null;
                break;
            case 'beginReleaseDate':
                this.entity.data[rowIndex].beginReleaseDateSelected = this.entity.data[rowIndex].beginReleaseDate = null;
                break;
            case 'endReleaseDate':
                this.entity.data[rowIndex].endReleaseDateSelected = this.entity.data[rowIndex].endReleaseDate = null;
                break;
            default: break;
        }
    }

    public onChangeCheckBox(value, source, index) {
        switch (source) {
            case 'inclusiveIndicator':
                if (value)
                    this.entity.data[index].inclusiveIndicator = true;
                break;
            case 'starIndicator':
                if (value)
                    this.entity.data[index].starIndicator = true;
                break;
            case 'dramaIndicator':
                if (value)
                    this.entity.data[index].dramaIndicator = true;
                break;
            case 'highBudgetInd':
                if (value)
                    this.entity.data[index].highBudgetInd = true;
                break;
            case 'deleteRES30':
                if (value)
                    this.entity.data[index].deleteInd = true;
                break;
            case 'deleteExhibitionYearRES31':
                if (value)
                    this.entity.data[index].deleteInd = true;
                break;
            case 'deleteSubscriberFactorRES31':
                if (value)
                    this.entity.dataSubscriberFactor[index].deleteInd = true;
                break;
            case 'deleteTalentCeilingRES31':
                if (value)
                    this.entity.dataTalentCeiling[index].deleteInd = true;
                break;
            default: break;
        }
    }

    public onChangeAutocomplete(value, dataItem, source) {
        switch (source) {
            case 'productLength':
                [dataItem.productLengthCode, dataItem.productLengthCodeData] = [value, this.getItemData(this.autoDataSource.productLength, value)];
                break;
            case 'showType':
                [dataItem.showTypeCode, dataItem.showTypeCodeData] = [value, this.getItemData(this.autoDataSource.showType, value)];
                break;
            case 'jobCategory':
                [dataItem.jobCategoryDesc, dataItem.jobCategoryDescData] = [value, this.getItemData(this.autoDataSource.jobCategory, value)];
                break;
            case 'contractType':
                [dataItem.contractType, dataItem.contractTypeData] = [value, this.getItemData(this.autoDataSource.contractTypeList, value)];
                break;
            case 'applyPCTTo':
                [dataItem.systemCodeDesc, dataItem.systemCodeDescData] = [value, this.getItemData(this.autoDataSource.applyPCTTo, value)];
                break;
            case 'freeWindowType':
                [dataItem.systemCodeDesc, dataItem.systemCodeDescData] = [value, this.getItemData(this.autoDataSource.freeWindowType, value)];
                break;
            case 'zoneTerr':
                [dataItem.zoneTerrCode, dataItem.zoneTerrCodeData] = [value, this.getItemData(this.autoDataSource.zoneTerr, value)];
                break;
            case 'productLengthTalentCeilingRES31':
                [dataItem.productLengthCode, dataItem.productLengthCodeData] = [value, this.getItemData(this.autoDataSource.productLength, value)];
                break;
            default: break;
        }
    }

    public onClickAddDelete(source, mode) {
        switch (source + mode) {
            case 'RES30Add':
                this.entity.data.push({ deleteInd: false, exhibitionMinPCT: null });
                break;
            case 'RES30Delete':
                if (!this.entity.dataDeleted)
                    this.entity.dataDeleted = [];
                this.entity.data.filter(function (value, index, arr) { return value.deleteInd == true }).forEach(d => { this.entity.dataDeleted.push(d); });
                this.entity.data = this.entity.data.filter(function (value, index, arr) { return value.deleteInd == null || value.deleteInd == false; });
                break;
            case 'ExhibitionYearRES31Add':
                if (this.entity.data.filter(d => (d.exhibitionYearTo == null)).length > 0) {
                    this.showMessage("a blank To implies infinity so you can't have 2 infinities");
                    return;
                }
                this.entity.data.push({ exhibitiOnYearId: 0, deleteInd: false, exhibitionYearFrom: this.entity.data.map(function (item) { return item.exhibitionYearTo; }).length > 0 ? (Math.max.apply(null, this.entity.data.map(function (item) { return item.exhibitionYearTo; })) + 1) : 1, exhibitionYearTo: null, exhibitionMinPCT: null, addlDaysDue: null });
                break;
            case 'ExhibitionYearRES31Delete':
                if (!this.entity.dataDeleted)
                    this.entity.dataDeleted = [];
                this.entity.data.filter(function (value, index, arr) { return value.deleteInd == true }).forEach(d => { this.entity.dataDeleted.push(d); });
                this.entity.data = this.entity.data.filter(function (value, index, arr) { return value.deleteInd == null || value.deleteInd == false; });
                break;
            case 'SubscriberFactorRES31Add':
                if (this.entity.dataSubscriberFactor.filter(d => (d.domSubscribersTo == null)).length > 0) {
                    this.showMessage("a blank To implies infinity so you can't have 2 infinities");
                    return;
                }
                this.entity.dataSubscriberFactor.push({ subscriberFactorId: 0, deleteInd: false, domSubscribersFrom: null, domSubscribersTo: null, factor: null });
                break;
            case 'SubscriberFactorRES31Delete':
                if (!this.entity.dataDeletedSubscriberFactor)
                    this.entity.dataDeletedSubscriberFactor = [];
                this.entity.dataSubscriberFactor.filter(function (value, index, arr) { return value.deleteInd == true }).forEach(d => { this.entity.dataDeletedSubscriberFactor.push(d); });
                this.entity.dataSubscriberFactor = this.entity.dataSubscriberFactor.filter(function (value, index, arr) { return value.deleteInd == null || value.deleteInd == false; });
                break;
            case 'TalentCeilingRES31Add':
                this.entity.dataTalentCeiling.push({ contractTalentCeilingId: 0, deleteInd: false, productLengthCode: null, productLengthCodeData: null });
                break;
            case 'TalentCeilingRES31Delete':
                if (!this.entity.dataDeletedTalentCeiling)
                    this.entity.dataDeletedTalentCeiling = [];
                this.entity.dataTalentCeiling.filter(function (value, index, arr) { return value.deleteInd == true }).forEach(d => { this.entity.dataDeletedTalentCeiling.push(d); });
                this.entity.dataTalentCeiling = this.entity.dataTalentCeiling.filter(function (value, index, arr) { return value.deleteInd == null || value.deleteInd == false; });
                break;
            default: break;
        }
    }

    public closeDialog() {
        this.gridData = this.GridResult = null;
    }

    public onBlurNumericField(dataItem, rowIndex) {
        if (rowIndex < this.entity.data.length - 1) {
            switch (this.formulaCode) {
                case 'RES28':
                    this.entity.data[rowIndex + 1].beginUnit = dataItem.endUnit ? dataItem.endUnit + 1 : null;
                    break;
                case 'RES29':
                    this.entity.data[rowIndex + 1].windowNo = dataItem.windowPCT && this.entity.data[rowIndex].windowNo ? this.entity.data[rowIndex].windowNo + 1 : null;
                    break;
                default: break;
            }
        }
    }

    public fixTblHeader() {
        setTimeout(() => {
            if (document.querySelector(".tbl-header") != undefined) {
                const tblContent = <HTMLScriptElement[]><any>document.querySelectorAll(".tbl-content");
                const tblMain = <HTMLScriptElement[]><any>document.querySelectorAll(".tbl-main");
                const tblHeader = <HTMLScriptElement[]><any>document.querySelectorAll(".tbl-header");
                const tblfooter = <HTMLScriptElement[]><any>document.querySelectorAll(".tbl-footer");
                for (let i = 0; i < tblContent.length; i++) {
                    let scrollWidth = tblContent[i].offsetWidth - tblMain[i].offsetWidth;
                    tblHeader[i].style.paddingRight = tblfooter[i].style.paddingRight = scrollWidth + "px";
                }
            }
        });
    }

    public onFocusNumericField(rowIndex) {
        switch (this.formulaCode) {
            case 'RES02':
                if (rowIndex > 0 && this.entity.data[rowIndex].beginAmount == null)
                    if (this.entity.data[rowIndex - 1].applMinPCT == null)
                        this.entity.data[rowIndex - 1].beginAmount = null;
                    else this.entity.data[rowIndex].beginAmount = this.entity.data[rowIndex - 1].endAmount != null ? this.entity.data[rowIndex - 1].endAmount + 1 : null;
                break;
            case 'RES10':
            case 'RES11':
            case 'RES12':
            case 'RES23':
                if (rowIndex > 0 && this.entity.data[rowIndex].fromRunNumber == null)
                    if (this.entity.data[rowIndex - 1].applMinPCT == null)
                        this.entity.data[rowIndex - 1].fromRunNumber = null;
                    else this.entity.data[rowIndex].fromRunNumber = this.entity.data[rowIndex - 1].toRunNumber != null ? this.entity.data[rowIndex - 1].toRunNumber + 1 : null;
                break;
            default: break;
        }
    }
    GridModel = [];
}

class Entity {
    currentPage: number = 1;
    pageCount: number;
}

class AutoDataSource {
    productLength: any = [];
    showType: any = [];
    jobCategory: any = [];
    contractTypeList: any = [];
    applyPCTTo: any = [];
    freeWindowType: any = [];
    zoneTerr: any = [];
}