import { Component, ViewContainerRef, Router, Input, Output, EventEmitter, ViewChild, ElementRef, ViewChildren, QueryList } from '../../angular.component';
import { DialogService, GridDataResult, State, DataStateChangeEvent, process } from '../../kendo.component';
import { BaseComponent, ItemData } from '../../common/base.component';
import { ParisDBService, AuthenticationService, AutocompleteService } from '../../../../providers/providers.component';
import { GlobalSettings } from '../../../config/global-settings';
import { ToastsManager, ToastOptions } from 'ng2-toastr/ng2-toastr';
import { UserMessages, ApiActionName, ApplicationId, Formats, ResidualsRulesObligation, ToasterType } from '../../common/constants';
import { forkJoin } from "rxjs/observable/forkJoin";

@Component({
    selector: 'guildobligationdetail',
    templateUrl: './guildobligationdetailres.component.html',
    host: { '(window:resize)': 'onWindowResize($event)' }
})

export class GuildObligationDetailResComponent extends BaseComponent {
    @Input('mode') mode;
    @Input('mfmCode') mfmCode;
    @Input('marketMatrixId') marketMatrixId;
    @Input('guildStkRoleId') guildStkRoleId;
    @Input('contractMarketId') contractMarketId;
    @Input('contractMarketIdList') contractMarketIdList: any = [];
    @Input('contractVersionId') contractVersionId;
    @Input('mediaTypeCode') mediaTypeCode;
    @Input('showTypeCode') showTypeCode;
    @Input('contractHeader') contractHeader;
    @Input('kpScrollHeight') kpScrollHeight;
    @Output('onSaveSuccess') onSaveSuccess = new EventEmitter<any>();
    @Output('onNavigation') onNavigation = new EventEmitter<any>();
    @Output('onDeleteSuccess') onDeleteSuccess = new EventEmitter<any>();
    @Output("onclickCancel") onclickCancel = new EventEmitter<any>();
    @Output('onDoubleClick') onDoubleClick = new EventEmitter<any>();

    public autoDataSource: AutoDataSource;
    public customGridResult: any[];
    public customGridData: GridDataResult;
    public customGridState: State = { skip: this.state.skip, take: this.state.take };
    public customHighlightedRows: any[] = [];
    public customGridResultSecond: any[];
    public customGridDataSecond: GridDataResult;
    public customGridStateSecond: State = { skip: this.state.skip, take: this.state.take };
    public customHighlightedRowsSecond: any[] = [];
    public customGridConfigSecond: any;
    public customGridResultThird: any[];
    public customGridDataThird: GridDataResult;
    public customGridStateThird: State = { skip: this.state.skip, take: this.state.take };
    public customHighlightedRowsThird: any[] = [];
    public customGridConfigThird: any;
    public updateGridMode: any;
    private tempUpdateGridMode: any;
    @ViewChild('updateTableInline') updateTableInline;
    @ViewChildren('kendonumeric') kendonumeric: QueryList<any>;

    constructor(public _router: Router, public aservice: AuthenticationService, public _message: DialogService, public toastr: ToastsManager, public vcr: ViewContainerRef, public toastrOptions: ToastOptions, private globalSettings: GlobalSettings, public service: ParisDBService, private autoservice: AutocompleteService) {
        super(_router, aservice, _message, toastr, vcr, toastrOptions, service);
        this.isLoading = true;
        this.entity = new Entity();
        this.autoDataSource = new AutoDataSource();
        this.controllerName = "RulesGuildObligation";
        this.customGridConfig = this.cloneGridConfig();
        this.customGridConfigSecond = this.cloneGridConfig();
        this.customGridConfigThird = this.cloneGridConfig();
        this.customGridConfig.height = 270;
        this.customGridConfigSecond.height = 270;
        this.customGridConfigThird.height = 200;
    }

    ngDoCheck() {
        this.SetSpliterHeight(window.innerHeight);
        this.onWindowResize(event);
    }

    private loadPageForAddEdit() {
        this.isLoading = true;
        this.entity = new Entity();
        this.entity.detailSelEntity = new DetailSelEntity();
        forkJoin([this.autoservice.GetListItemData({ itemData: this.mfmCode }, ApiActionName.GetObligationReleaseMarketList),
        this.autoservice.GetListItemData({}, ApiActionName.GetObligationRevenueItemList)]).subscribe(results => {
            this.autoDataSource.releaseMarketList = results[0].json();
            this.autoDataSource.revenueItem = results[1].json();
            this.autoDataSource.calculation = [];
            if (this.mode != "Add") {
                forkJoin([this.service.SearchDataForDetail({ mode: this.mode, contractMarketId: this.contractMarketId, marketMatrixId: this.marketMatrixId }, this.controllerName),
                this.autoservice.GetListItemData({ ItemData: "PRODUCT_LENGTH" }, ApiActionName.GetSystemCodeListCommonCode),
                this.autoservice.GetListItemData({ itemData: 'N', itemValue: ApplicationId.Participation }, ApiActionName.GetTemplateTerritoryList)]).subscribe(results => {
                    if (results[0].json().message.status) {
                        this.entity = results[0].json().entity;
                        this.entity.detailSelEntity.formulaCode = this.entity.dependentDetailEntity.detailEntity.formulaCode;
                        this.contractHeader.formulaCodeData = this.entity.dependentDetailEntity.detailEntity.formulaDesc;
                        this.onChangeAutoComplete(this.entity.dependentDetailEntity.detailEntity.marketMatrixId, 'releaseMarket');
                        this.entity.dependentDetailEntity.detailEntity.productItemData = this.getItemDataFromContainer(this.autoDataSource.revenueItem, this.entity.dependentDetailEntity.detailEntity.productItemId);
                        this.postSelectedRecord();
                    }
                    else
                        this.showMessage(this.message.lastUserMessage, UserMessages.showMessageTitle, this.message.userMessages);
                    this.autoDataSource.productLength = results[1].json();
                    this.autoDataSource.terrTemplate = results[2].json();
                    if (this.entity.dependentDetailEntity.detailEntity.productLengthThreshold)
                        this.onChangeAutoComplete(this.entity.dependentDetailEntity.detailEntity.productLengthThreshold, 'productLength');
                    this.isLoading = false;
                }, errData => { this.isLoading = false });
            }
            else {
                this.isLoading = false;
                this.contractMarketId = null;
                this.autoDataSource.calculation.unshift({ itemData: "Select One " + '(' + this.autoDataSource.calculation.length + " Options(s)" + ')', itemValue: null });
                this.onChangeAutoComplete(null, 'calculation');
            }
        }, errData => { this.isLoading = false; });
    }

    public onChangeAutoComplete(value, autoCompletemode) {
        switch (autoCompletemode) {
            case 'releaseMarket':
                this.entity.dependentDetailEntity.detailEntity.marketMatrixId = value ? value : null;
                this.entity.dependentDetailEntity.detailEntity.marketMatrixData = this.contractHeader.marketMatrixData = this.getItemDataFromContainer(this.autoDataSource.releaseMarketList, value);
                this.entity.dependentDetailEntity.detailEntity.formulaCode = this.entity.dependentDetailEntity.detailEntity.formulaCodeData = null;
                this.isLoading = true;
                this.autoservice.GetListItemData({ stkRoleId: this.guildStkRoleId, marketMatrixId: this.entity.dependentDetailEntity.detailEntity.marketMatrixId, calcTypeCode: this.entity.dependentDetailEntity.detailEntity.calcTypeCode }, ApiActionName.GetObligationCalculationList).subscribe(result => {
                    this.autoDataSource.calculation = result.json();
                    this.onChangeAutoComplete(null, 'calculation');
                    if (this.mode == 'Edit') {
                        if (this.autoDataSource.calculation) {
                            let itm = this.autoDataSource.calculation.find(i => i.itemValue.indexOf(this.entity.detailSelEntity.formulaCode) > -1);
                            if (itm) {
                                this.entity.dependentDetailEntity.detailEntity.formulaCode = itm.itemValue;
                                this.entity.dependentDetailEntity.detailEntity.formulaCodeData = itm.itemData;
                                this.addMaxLengthToNumericInputs();
                            }
                        }
                    }
                    else if (this.mode == 'Add') {
                        this.autoDataSource.calculation.unshift({ itemData: "Select One " + '(' + this.autoDataSource.calculation.length + " Options(s)" + ')', itemValue: null });
                        this.onChangeAutoComplete(null, 'calculation');
                    }
                    this.isLoading = false;
                }, errData => { this.isLoading = false });
                break;
            case 'calculation':
                if (value) {
                    this.entity.dependentDetailEntity.detailEntity.formulaCode = value ? value : null;
                    this.entity.dependentDetailEntity.detailEntity.formulaCodeData = this.getItemDataFromContainer(this.autoDataSource.calculation, value);
                    this.contractHeader.formulaCodeData = this.entity.dependentDetailEntity.detailEntity.formulaCodeData.indexOf('-') > 0 ? this.entity.dependentDetailEntity.detailEntity.formulaCodeData.split('-')[1] : this.entity.dependentDetailEntity.detailEntity.formulaCodeData;
                }
                else {
                    if (this.mode != "Edit") {
                        this.entity.dependentDetailEntity.detailEntity.formulaCodeData = this.getFirstItemDataFromContainer(this.autoDataSource.calculation);
                        this.entity.dependentDetailEntity.detailEntity.formulaCode = null;
                    }
                }
                this.addMaxLengthToNumericInputs();
                if (this.mode == "Add") {                    
                    this.entity.dependentDetailEntity.detailEntity.offCameraAnnouncerPCT = (this.entity.dependentDetailEntity.detailEntity.formulaCode != null && this.entity.dependentDetailEntity.detailEntity.formulaCode.indexOf("RES13") !=-1) ? 0.5000 : null;
                    this.showEmptyGrid();
                }
                break;
            case 'revenueFilterItem':
                this.entity.dependentDetailEntity.detailEntity.productItemId = value ? value : null;
                this.entity.dependentDetailEntity.detailEntity.productItemData = this.getItemDataFromContainer(this.autoDataSource.revenueItem, value);
                break;
            case 'contractRevenueItem':
                this.entity.dependentDetailEntity.detailEntity.revenueItemId = value ? value : null;
                this.entity.dependentDetailEntity.detailEntity.revenueItemData = this.getItemDataFromContainer(this.autoDataSource.revenueItem, value);
                break;
            case 'deductiblEBFItem':
                this.entity.dependentDetailEntity.detailEntity.deductiblEBFItemId = value ? value : null;
                this.entity.dependentDetailEntity.detailEntity.deductiblEBFItemData = this.getItemDataFromContainer(this.autoDataSource.revenueItem, value);
                break;
            case 'offCameraTalentRole':
                this.entity.dependentDetailEntity.detailEntity.offCameraTalentRoleId = value ? value : null;
                this.entity.dependentDetailEntity.detailEntity.offCameraTalentRoleData = this.getItemDataFromContainer(this.autoDataSource.jobCategory, value);
                break;
            case 'productLength':
                this.entity.dependentDetailEntity.detailEntity.productLengthThreshold = value ? value : null;
                this.entity.dependentDetailEntity.detailEntity.selectedProductLength = this.getItemDataFromContainer(this.autoDataSource.productLength, value)
                break;
            case 'terrTemplate':
                this.entity.dependentDetailEntity.detailEntity.terrTemplateId = value ? value : null;
                this.entity.dependentDetailEntity.detailEntity.terrTemplateData = this.getItemDataFromContainer(this.autoDataSource.terrTemplate, value);
                break;
            default:
                break;
        }
    }

    private addMaxLengthToNumericInputs() {
        setTimeout(() => {
            if (this.kendonumeric) {
                this.kendonumeric.map((i) => {
                    i.numericInput.nativeElement.setAttribute('maxlength', 16);
                });
            }
        }, 100);
    }

    private showEmptyGrid() {
        if (this.entity.dependentDetailEntity.detailEntity.formulaCode) {
            this.isLoading = true;
            this.service.SearchDataForDetail({ mode: this.mode, formulaCode: this.entity.dependentDetailEntity.detailEntity.formulaCode ,marketMatrixId: this.entity.dependentDetailEntity.detailEntity.marketMatrixId }, this.controllerName).subscribe(result => {
                if (result.json().message.status) {
                    let detail = result.json().entity;
                    this.entity.detailSelEntity.formulaCode = detail.detailSelEntity.formulaCode;
                    this.entity.dependentDetailEntity.gridModel = detail.dependentDetailEntity.gridModel;
                    this.entity.dependentDetailEntity.gridModelSecond = detail.dependentDetailEntity.gridModelSecond;
                    this.entity.dependentDetailEntity.gridModelThird = detail.dependentDetailEntity.gridModelThird;
                    if(this.entity.detailSelEntity.formulaCode == "RES13")
                    {                    
                        this.entity.dependentDetailEntity.detailEntity.r2MGroupCode =   detail.dependentDetailEntity.detailEntity.r2MGroupCode;
                        if(this.entity.dependentDetailEntity.detailEntity.r2MGroupCode == 'HV')
                            this.entity.dependentDetailEntity.detailEntity.deductibleUnitNumber = 100000;
                        else if(this.entity.dependentDetailEntity.detailEntity.r2MGroupCode == 'PT')
                        {
                            this.entity.dependentDetailEntity.detailEntity.runPlateau = 10;
                            this.entity.dependentDetailEntity.detailEntity.deductibleRunNumber =10;
                            this.entity.dependentDetailEntity.detailEntity.yearsAfterAirDate =1;
                        }
                    }
                    this.postSelectedRecord();
                }
                else
                    this.showMessage(this.message.lastUserMessage, UserMessages.showMessageTitle, this.message.userMessages);
                this.isLoading = false;
            }, errData => { this.isLoading = false });
        }
        else
            this.entity.detailSelEntity.formulaCode = this.customGridModel = this.customGridModel = this.customGridData = this.customGridModelSecond = this.customGridDataSecond = this.customGridModelThird = this.customGridDataThird = null;
    }

    public onClickSave(buttonSource) {
        let formulaDtl = this.entity.dependentDetailEntity.detailEntity.formulaCode.split('~');
        if (formulaDtl && formulaDtl[0] != "RES31" && formulaDtl[formulaDtl.length - 1] == "1" && !this.entity.dependentDetailEntity.detailEntity.productItemId) {            
            this.showMessage("Please select an item from Revenue Filter Item, when the selected formula is Revenue based").subscribe(result => {
                        this.setFocusAfterValidation("revenueFilterItem");
                    });
            return false;
        }        
        if (this.entity.detailSelEntity.formulaCode == 'RES07') {
            if (this.entity.dependentDetailEntity.detailEntity.pctApplToOverage == null) {
                this.showMessage("Please enter Applicable % over Threshold").subscribe(result => {
                    this.setFocusAfterValidation("appPercentOverThres");
                });
                return false;
            }
            if (!this.numberRangeValidationWithFocus(this.entity.dependentDetailEntity.detailEntity.pctApplToOverage, 0.0001, 100.00, 'Applicable % over Threshold should range only between 0.0001 and 100.0000', "appPercentOverThres"))
                return false;

        }
        else if (this.entity.detailSelEntity.formulaCode == 'RES10') {
            if (this.entity.dependentDetailEntity.detailEntity.oneHourCeilingPCT == null) {
                this.showMessage("Please enter Ceiling %").subscribe(result => {
                    this.setFocusAfterValidation("oneHourCeilingPCT");
                });
                return false;
            }
            if (!this.numberRangeValidationWithFocus(this.entity.dependentDetailEntity.detailEntity.oneHourCeilingPCT, 0.0001, 999.9999, 'Ceiling % should range only between 0.0001 and 999.9999', "oneHourCeilingPCT"))
                return false;
            if (this.entity.dependentDetailEntity.detailEntity.oneHourFloorPCT == null) {
                this.showMessage("Please enter Floor %").subscribe(result => {
                    this.setFocusAfterValidation("oneHourFloorPCT");
                });
                return false;
            }
            if (!this.numberRangeValidationWithFocus(this.entity.dependentDetailEntity.detailEntity.oneHourFloorPCT, 0.0001, 999.9999, 'Floor % should range only between 0.0001 and 999.9999', "oneHourFloorPCT"))
                return false;
            if (this.entity.dependentDetailEntity.detailEntity.oneHourDenominatorAmt == null) {
                this.showMessage("Please enter Divided By").subscribe(result => {
                    this.setFocusAfterValidation("oneHourDenominatorAmt");
                });
                return false;
            }
            if (!this.numberRangeValidationWithFocus(this.entity.dependentDetailEntity.detailEntity.oneHourDenominatorAmt, 0.01, 999999999999.99, 'Divided By should range only between 0.01 and 999, 999, 999, 999.99', "oneHourDenominatorAmt"))
                return false;
            if (!this.entity.dependentDetailEntity.detailEntity.revenueItemId) {
                this.showMessage("Please select an item from Contract Revenue Item").subscribe(result => {
                    this.setFocusAfterValidation("contractRevenueItem");
                });
                return false;
            }
            if (this.entity.dependentDetailEntity.detailEntity.revenueItemId == this.entity.dependentDetailEntity.detailEntity.productItemId) {
                this.showMessage("Revenue Item and Contract Revenue Item cannot be the same").subscribe(result => {
                    this.setFocusAfterValidation("contractRevenueItem");
                });
                return false;
            }
        }
        else if (this.entity.detailSelEntity.formulaCode == 'RES11') {
            if (this.entity.dependentDetailEntity.detailEntity.longformCeilingPCT == null) {
                this.showMessage("Please enter Ceiling %").subscribe(result => {
                    this.setFocusAfterValidation("longformCeilingPCT");
                });
                return false;
            }
            if (!this.numberRangeValidationWithFocus(this.entity.dependentDetailEntity.detailEntity.longformCeilingPCT, 0.0001, 999.9999, 'Ceiling % should range only between 0.0001 and 999.9999', "longformCeilingPCT"))
                return false;
            if (this.entity.dependentDetailEntity.detailEntity.longformFloorPCT == null) {
                this.showMessage("Please enter Floor %").subscribe(result => {
                    this.setFocusAfterValidation("longformFloorPCT");
                });
                return false;
            }
            if (!this.numberRangeValidationWithFocus(this.entity.dependentDetailEntity.detailEntity.longformFloorPCT, 0.0001, 999.9999, 'Floor % should range only between 0.0001 and 999.9999', "longformFloorPCT"))
                return false;
            if (this.entity.dependentDetailEntity.detailEntity.longformDenominatorAmt == null) {
                this.showMessage("Please enter Denominator").subscribe(result => {
                    this.setFocusAfterValidation("longformDenominatorAmt");
                });
                return false;
            }
            if (!this.numberRangeValidationWithFocus(this.entity.dependentDetailEntity.detailEntity.Denominator, 0.01, 999999999999.99, 'Denominator should range only between 0.01 and 999, 999, 999, 999.99', "longformDenominatorAmt"))
                return false;
            if (!this.entity.dependentDetailEntity.detailEntity.revenueItemId) {
                this.showMessage("Please select an item from Contract Revenue Item").subscribe(result => {
                    this.setFocusAfterValidation("contractRevenueItem");
                });
                return false;
            }
            if (this.entity.dependentDetailEntity.detailEntity.revenueItemId == this.entity.dependentDetailEntity.detailEntity.productItemId) {
                this.showMessage("Revenue Item and Contract Revenue Item cannot be the same").subscribe(result => {
                    this.setFocusAfterValidation("contractRevenueItem");
                });
                return false;
            }
        }
        else if (this.entity.detailSelEntity.formulaCode == 'RES12') {
            if (this.entity.dependentDetailEntity.detailEntity.le30Denominator == null) {
                this.showMessage("Please enter <=30 Denominator").subscribe(result => {
                    this.setFocusAfterValidation("le30Denominator");
                });
                return false;
            }
            if (!this.numberRangeValidationWithFocus(this.entity.dependentDetailEntity.detailEntity.le30Denominator, 0.01, 999999999999.99, '<=30 Denominator should range only between 0.01 and 999, 999, 999, 999.99', "le30Denominator"))
                return false;
            if (this.entity.dependentDetailEntity.detailEntity.gt30Denominator == null) {
                this.showMessage("Please enter >30 Denominator").subscribe(result => {
                    this.setFocusAfterValidation("gt30Denominator");
                });
                return false;
            }
            if (!this.numberRangeValidationWithFocus(this.entity.dependentDetailEntity.detailEntity.gt30Denominator, 0.01, 999999999999.99, '>30 Denominator should range only between 0.01 and 999, 999, 999, 999.99', "gt30Denominator"))
                return false;
            if (this.entity.dependentDetailEntity.detailEntity.runPlateau == null) {
                this.showMessage("Please enter Run Plateau").subscribe(result => {
                    this.setFocusAfterValidation("runPlateau");
                });
                return false;
            }
            if (!this.numberRangeValidationWithFocus(this.entity.dependentDetailEntity.detailEntity.runPlateau, 1, 999999999, 'Run Plateau should range only between 1 and 999999999', "runPlateau"))
                return false;
            if (this.entity.dependentDetailEntity.detailEntity.yearsAfterAirDate == null) {
                this.showMessage("Please enter Year Since air/Date").subscribe(result => {
                    this.setFocusAfterValidation("yearsAfterAirDate");
                });
                return false;
            }
            if (!this.numberRangeValidationWithFocus(this.entity.dependentDetailEntity.detailEntity.yearsAfterAirDate, 1, 999999999, 'Year Since air/Date should range only between 1 and 999999999', "yearsAfterAirDate"))
                return false;
        }
        else if (this.entity.detailSelEntity.formulaCode == 'RES13') {
            if (this.entity.dependentDetailEntity.detailEntity.r2MGroupCode != 'PT') {
                if (this.entity.dependentDetailEntity.detailEntity.offCameraAnnouncerPCT == null) {
                    this.showMessage("Please enter Off Camera Anncr %").subscribe(result => {
                        this.setFocusAfterValidation("offCameraAnnouncerPCT");
                    });
                    return false;
                }
                if (!this.numberRangeValidationWithFocus(this.entity.dependentDetailEntity.detailEntity.offCameraAnnouncerPCT, 0.0001, 100.0000, 'Off Camera Announcer % should range only between 0.0001 and 100.0000', "offCameraAnnouncerPCT"))
                    return false;
                if (!this.entity.dependentDetailEntity.detailEntity.offCameraTalentRoleId) {
                    this.showMessage("Please select an item from Off Camera Job Category").subscribe(result => {
                        this.setFocusAfterValidation("offCameraTalentRole");
                    });
                    return false;
                }
            }
            if (this.entity.dependentDetailEntity.detailEntity.r2MGroupCode == 'HV') {
                if (this.entity.dependentDetailEntity.detailEntity.deductibleUnitNumber == null) {
                    this.showMessage("Please enter Deductible Units").subscribe(result => {
                        this.setFocusAfterValidation("deductibleUnitNumber");
                    });
                    return false;
                }
                if (!this.numberRangeValidationWithFocus(this.entity.dependentDetailEntity.detailEntity.deductibleUnitNumber, 1, 999999999, 'Deductible Units should range only between 1 and 999999999', "deductibleUnitNumber"))
                    return false;
                if (!this.entity.dependentDetailEntity.detailEntity.revenueItemId) {
                    this.showMessage("Please select an item from Units Filter Item").subscribe(result => {
                        this.setFocusAfterValidation("revenueItem");
                    });
                    return false;
                }
                if (!this.entity.dependentDetailEntity.detailEntity.deductiblEBFItemId) {
                    this.showMessage("Please select an item from Deductible Unit Price Item").subscribe(result => {
                        this.setFocusAfterValidation("deductiblEBFItem");
                    });
                    return false;
                }
            }
            else if (this.entity.dependentDetailEntity.detailEntity.r2MGroupCode == 'PT') {
                if (!this.entity.dependentDetailEntity.detailEntity.revenueItemId) {
                    this.showMessage("Please select an item from Revenue Base").subscribe(result => {
                        this.setFocusAfterValidation("revenueItem");
                    });
                    return false;
                }
                if (this.entity.dependentDetailEntity.detailEntity.runPlateau == null) {
                    this.showMessage("Please enter Run Plateau").subscribe(result => {
                        this.setFocusAfterValidation("runPlateau");
                    });
                    return false;
                }
                if (!this.numberRangeValidationWithFocus(this.entity.dependentDetailEntity.detailEntity.runPlateau, 1, 999999999, 'Run Plateau should range only between 1 and 999999999', "runPlateau"))
                    return false;
                if (this.entity.dependentDetailEntity.detailEntity.deductibleRunNumber == null) {
                    this.showMessage("Please enter Deductible Runs").subscribe(result => {
                        this.setFocusAfterValidation("deductibleRunNumber");
                    });
                    return false;
                }
                if (!this.numberRangeValidationWithFocus(this.entity.dependentDetailEntity.detailEntity.deductibleRunNumber, 1, 999999999, 'Deductible Runs should range only between 1 and 999999999', "deductibleRunNumber"))
                    return false;
                if (this.entity.dependentDetailEntity.detailEntity.yearsAfterAirDate == null) {
                    this.showMessage("Please enter Years Since Air Date").subscribe(result => {
                        this.setFocusAfterValidation("yearsAfterAirDate");
                    });
                    return false;
                }
                if (!this.numberRangeValidationWithFocus(this.entity.dependentDetailEntity.detailEntity.yearsAfterAirDate, 1, 999999999, 'Years Since Air Date should range only between 1 and 999999999', "yearsAfterAirDate"))
                    return false;
            }
        }
        else if (this.entity.detailSelEntity.formulaCode == 'RES16') {
            if (this.entity.dependentDetailEntity.detailEntity.oneHourCeilingPCT == null) {
                this.showMessage("Please enter Ceiling %").subscribe(result => {
                    this.setFocusAfterValidation("oneHourCeilingPCT");
                });
                return false;
            }
            if (!this.numberRangeValidationWithFocus(this.entity.dependentDetailEntity.detailEntity.oneHourCeilingPCT, 0.0001, 999.9999, 'Ceiling % should range only between 0.0001 and 999.9999', "oneHourCeilingPCT"))
                return false;
            if (this.entity.dependentDetailEntity.detailEntity.oneHourFloorPCT == null) {
                this.showMessage("Please enter Floor %").subscribe(result => {
                    this.setFocusAfterValidation("oneHourFloorPCT");
                });
                return false;
            }
            if (!this.numberRangeValidationWithFocus(this.entity.dependentDetailEntity.detailEntity.oneHourFloorPCT, 0.0001, 999.9999, 'Ceiling % should range only between 0.0001 and 999.9999', "oneHourFloorPCT"))
                return false;
        }
        else if (this.entity.detailSelEntity.formulaCode == 'RES17') {
            if (this.entity.dependentDetailEntity.detailEntity.subscriberCount == null) {
                this.showMessage("Please enter Subscriber Count").subscribe(result => {
                    this.setFocusAfterValidation("subscriberCount");
                });
                return false;
            }
            if (!this.numberRangeValidationWithFocus(this.entity.dependentDetailEntity.detailEntity.subscriberCount, 1, 999999999, 'Subscriber Count should range only between 1 and 999999999', "subscriberCount"))
                return false;
            if (this.entity.dependentDetailEntity.detailEntity.discountOverSubcnt == null) {
                this.showMessage("Please enter Discount > Subs Count").subscribe(result => {
                    this.setFocusAfterValidation("discountOverSubcnt");
                });
                return false;
            }
            if (!this.numberRangeValidationWithFocus(this.entity.dependentDetailEntity.detailEntity.discountOverSubcnt, 0.0001, 100.00, 'Discount > Subs Count should range only between 0.0001 and 100.0000', "discountOverSubcnt"))
                return false;
            if (this.entity.dependentDetailEntity.detailEntity.discountUnderSubcnt == null) {
                this.showMessage("Please enter Discount < Subs Count").subscribe(result => {
                    this.setFocusAfterValidation("discountundersubcnt");
                });
                return false;
            }
            if (!this.numberRangeValidationWithFocus(this.entity.dependentDetailEntity.detailEntity.discountUnderSubcnt, 0.0001, 100.00, 'Discount < Subs Count should range only between 0.0001 and 100.0000', "discountundersubcnt"))
                return false;
            if (this.entity.dependentDetailEntity.detailEntity.revenuePCT == null) {
                this.showMessage("Please enter Revenue Percent").subscribe(result => {
                    this.setFocusAfterValidation("revenuePCT");
                });
                return false;
            }
            if (!this.numberRangeValidationWithFocus(this.entity.dependentDetailEntity.detailEntity.revenuePCT, 0.0001, 100.00, 'Revenue Percent should range only between 0.0001 and 100.0000', "revenuePCT"))
                return false;
            if (this.entity.dependentDetailEntity.detailEntity.highBudgetAmt == null) {
                this.showMessage("Please enter High Budg Threshold").subscribe(result => {
                    this.setFocusAfterValidation("highBudgetAmt");
                });
                return false;
            }
            if (!this.numberRangeValidationWithFocus(this.entity.dependentDetailEntity.detailEntity.highBudgetAmt, 0.01, 999999999999.99, 'High Budget Threshold should range only between 0.01 and 999, 999, 999, 999.99', "highBudgetAmt"))
                return false;
            if (!this.entity.dependentDetailEntity.detailEntity.productLengthThreshold) {
                this.showMessage("Please select an item from Revenue Base").subscribe(result => {
                    this.setFocusAfterValidation("productLengthThreshold");
                });
                return false;
            }
        }
        else if (this.entity.detailSelEntity.formulaCode == 'RES18') {
            if (this.entity.dependentDetailEntity.detailEntity.subscriberCount == null) {
                this.showMessage("Please enter Subscriber Count").subscribe(result => {
                    this.setFocusAfterValidation("subscriberCount");
                });
                return false;
            }
            if (!this.numberRangeValidationWithFocus(this.entity.dependentDetailEntity.detailEntity.subscriberCount, 1, 999999999, 'Subscriber Count should range only between 1 and 999999999', "subscriberCount"))
                return false;
            if (this.entity.dependentDetailEntity.detailEntity.highBudgetAmt == null) {
                this.showMessage("Please enter High Budg Threshold").subscribe(result => {
                    this.setFocusAfterValidation("highBudgetAmt");
                });
                return false;
            }
            if (!this.numberRangeValidationWithFocus(this.entity.dependentDetailEntity.detailEntity.highBudgetAmt, 0.01, 999999999999.99, 'High Budget Threshold should range only between 0.01 and 999, 999, 999, 999.99', "highBudgetAmt"))
                return false;
            if (this.entity.dependentDetailEntity.detailEntity.revenuePCT == null) {
                this.showMessage("Please enter Revenue Percent").subscribe(result => {
                    this.setFocusAfterValidation("revenuePCT");
                });
                return false;
            }
            if (!this.numberRangeValidationWithFocus(this.entity.dependentDetailEntity.detailEntity.revenuePCT, 0.0001, 100.00, 'Revenue Percent should range only between 0.0001 and 100.0000', "revenuePCT"))
                return false;
            if (!this.entity.dependentDetailEntity.detailEntity.productLengthThreshold) {
                this.showMessage("Please select an item from Revenue Base").subscribe(result => {
                    this.setFocusAfterValidation("productLengthThreshold");
                });
                return false;
            }
        }
        else if (this.entity.detailSelEntity.formulaCode == 'RES19') {
            if (!this.entity.dependentDetailEntity.detailEntity.revenueItemId) {
                this.showMessage("Please select an item from Unit Item").subscribe(result => {
                    this.setFocusAfterValidation("contractRevenueItem");
                });
                return false;
            }
            if (this.entity.dependentDetailEntity.detailEntity.unitPlateau == null) {
                this.showMessage("Please enter Unit Plateau").subscribe(result => {
                    this.setFocusAfterValidation("unitPlateau");
                });
                return false;
            }
            if (!this.numberRangeValidationWithFocus(this.entity.dependentDetailEntity.detailEntity.unitPlateau, 1, 999999999, ' Unit Plateau should range only between 1 and 999999999', "unitPlateau"))
                return false;
            if (this.entity.dependentDetailEntity.detailEntity.obligationPCT == null) {
                this.showMessage("Please enter Revenue % (Unit)").subscribe(result => {
                    this.setFocusAfterValidation("obligationPCT");
                });
                return false;
            }
            if (!this.numberRangeValidationWithFocus(this.entity.dependentDetailEntity.detailEntity.obligationPCT, 0.0001, 100.00, 'Revenue % (Unit) should range only between 0.0001 and 100.0000', "obligationPCT"))
                return false;
            if (this.guildStkRoleId == ResidualsRulesObligation.RES19GuildStkRoleId) {
                if (this.entity.dependentDetailEntity.detailEntity.revenuePCT == null) {
                    this.showMessage("Please enter Revenue % (Plateau)").subscribe(result => {
                        this.setFocusAfterValidation("revenuePCT");
                    });
                    return false;
                }
                if (!this.numberRangeValidationWithFocus(this.entity.dependentDetailEntity.detailEntity.revenuePCT, 0.0001, 100.00, 'Revenue % (Plateau) should range only between 0.0001 and 100.0000', "revenuePCT"))
                    return false;
                if (this.entity.dependentDetailEntity.detailEntity.highBudgetAmt == null) {
                    this.showMessage("Please enter High Budget Amount").subscribe(result => {
                        this.setFocusAfterValidation("highBudgetAmt");
                    });
                    return false;
                }
                if (!this.numberRangeValidationWithFocus(this.entity.dependentDetailEntity.detailEntity.highBudgetAmt, 0.01, 999999999999.99, 'High Budget Amount should range only between 0.01 and 999, 999, 999, 999.99', "highBudgetAmt"))
                    return false;
            }
        }
        else if (this.entity.detailSelEntity.formulaCode == 'RES22') {
            if (this.entity.dependentDetailEntity.detailEntity.dramaticPCT == null) {
                this.showMessage("Please enter Dramatic Percent").subscribe(result => {
                    this.setFocusAfterValidation("dramaticPCT");
                });
                return false;
            }
            if (!this.numberRangeValidationWithFocus(this.entity.dependentDetailEntity.detailEntity.dramaticPCT, 0.0001, 100.00, ' Dramatic Percent should range only between 0.0001 and 100.0000', "dramaticPCT"))
                return false;
            if (this.entity.dependentDetailEntity.detailEntity.nondramaticPCT == null) {
                this.showMessage("Please enter Non-Dramatic Percent").subscribe(result => {
                    this.setFocusAfterValidation("nondramaticPCT");
                });
                return false;
            }
            if (!this.numberRangeValidationWithFocus(this.entity.dependentDetailEntity.detailEntity.nondramaticPCT, 0.0001, 100.00, 'Non-Dramatic Percent should range only between 0.0001 and 100.0000', "nondramaticPCT"))
                return false;
            if (this.entity.dependentDetailEntity.detailEntity.thresholdRunNumber == null) {
                this.showMessage("Please enter Run Threshold").subscribe(result => {
                    this.setFocusAfterValidation("thresholdRunNumber");
                });
                return false;
            }
            if (!this.numberRangeValidationWithFocus(this.entity.dependentDetailEntity.detailEntity.thresholdRunNumber, 0, 999999999, 'Run Threshold should range only between 0 and 999999999', "thresholdRunNumber"))
                return false;
            if (this.entity.dependentDetailEntity.detailEntity.hitchcockPCTOfApplMin == null) {
                this.showMessage("Please enter % of Revenue Over Threshold").subscribe(result => {
                    this.setFocusAfterValidation("hitchcockPCTOfApplMin");
                });
                return false;
            }
            if (!this.numberRangeValidationWithFocus(this.entity.dependentDetailEntity.detailEntity.hitchcockPCTOfApplMin, 0.0001, 100.00, 'Revenue Over Threshold should range only between 0.0001 and 100.0000', "hitchcockPCTOfApplMin"))
                return false;
        }
        else if (this.entity.detailSelEntity.formulaCode == 'RES23') {
            if (this.entity.dependentDetailEntity.detailEntity.thresholdRunNumber == null) {
                this.showMessage("Please enter Run Threshold").subscribe(result => {
                    this.setFocusAfterValidation("thresholdRunNumber");
                });
                return false;
            }
            if (!this.numberRangeValidationWithFocus(this.entity.dependentDetailEntity.detailEntity.thresholdRunNumber, 0, 999999999, 'Run Threshold should range only between 0 and 999999999', "thresholdRunNumber"))
                return false;
            if (this.entity.dependentDetailEntity.detailEntity.thresholdEpisodeNumber == null) {
                this.showMessage("Please enter Episode Threshold").subscribe(result => {
                    this.setFocusAfterValidation("thresholdEpisodeNumber");
                });
                return false;
            }
            if (!this.numberRangeValidationWithFocus(this.entity.dependentDetailEntity.detailEntity.thresholdEpisodeNumber, 0, 999999999, 'Episode Threshold should range only between 0 and 999999999', "thresholdEpisodeNumber"))
                return false;
            if (this.entity.dependentDetailEntity.detailEntity.hitchcockPCTOfApplMin == null) {
                this.showMessage("Please enter % of Revenue Over Threshold").subscribe(result => {
                    this.setFocusAfterValidation("hitchcockPCTOfApplMin");
                });
                return false;
            }
            if (!this.numberRangeValidationWithFocus(this.entity.dependentDetailEntity.detailEntity.hitchcockPCTOfApplMin, 0.0001, 100.00, 'Revenue Over Threshold should range only between 0.0001 and 100.0000', "hitchcockPCTOfApplMin"))
                return false;
        }
        else if (this.entity.detailSelEntity.formulaCode == 'RES24') {
            if (this.entity.dependentDetailEntity.detailEntity.pctApplToOverage == null) {
                this.showMessage("Please enter Percent Applied to Overage").subscribe(result => {
                    this.setFocusAfterValidation("pctApplToOverage");
                });
                return false;
            }
            if (!this.numberRangeValidationWithFocus(this.entity.dependentDetailEntity.detailEntity.pctApplToOverage, 0.0001, 100.00, 'Percent Applied to Overage should range only between 0.0001 and 100.0000', "pctApplToOverage"))
                return false;
        }
        else if (this.entity.detailSelEntity.formulaCode == 'RES26') {
            if (!this.entity.dependentDetailEntity.detailEntity.terrTemplateId) {
                this.showMessage("Please select an item from Territory Template").subscribe(result => {
                    this.setFocusAfterValidation("terrTemplate");
                });
                return false;
            }
        }
        else if (this.entity.detailSelEntity.formulaCode == 'RES28') {
            if (!this.entity.dependentDetailEntity.detailEntity.revenueItemId) {
                this.showMessage("Please select an item from Download Unit Item").subscribe(result => {
                    this.setFocusAfterValidation("contractRevenueItem");
                });
                return false;
            }
        }
        this.saveDetail(buttonSource);
    }

    private saveDetail(buttonSource) {        
        this.isLoading = true;
        this.disableSaveButton = true;
        this.entity.flag = this.mode == "Add" ? this.ActionFlags.Add : this.ActionFlags.Update;
        this.entity.mode = "Detail";
        this.entity.contractVersionId = this.contractVersionId;
        this.entity.ContractMarketId = this.contractMarketId;
        this.entity.mediaTypeCode = this.mediaTypeCode;
        this.entity.showTypeCode = this.showTypeCode;
        this.service.InsertUpdateData(this.entity, this.controllerName).subscribe(result => {
            this.message = result.json();
            if (this.message.status) {
                if (buttonSource == "Save") {
                    if (this.entity.detailSelEntity.formulaCode == "RES30" || this.entity.detailSelEntity.formulaCode == "RES31") {
                        this.isLoading = false;
                        this.updateTableInline.onClickSave();
                    }
                    else {
                        this.disableSaveButton = false;
                        this.isLoading = false;
                        if (!this.tempUpdateGridMode)
                            this.onSaveSuccess.emit(this.message);
                        else {
                            if (this.mode == "Add" && this.message.primaryKey) {
                                this.contractMarketId = this.message.primaryKey;
                                this.mode = "Edit";    
                                this.contractMarketIdList.push(this.message.primaryKey);                                
                            }
                            this.contractHeader.calcTypeCode = this.entity.dependentDetailEntity.detailEntity.calcTypeCode == "S" ? 'Standard' : (this.entity.dependentDetailEntity.detailEntity.calcTypeCode == "O" ? 'One Hour' : 'Long Form');
                            this.updateGridMode = this.tempUpdateGridMode;
                            this.tempUpdateGridMode = null;
                        }
                    }
                }
                else {
                    if (this.mode == "Edit") {
                        let nextRecIndex = this.contractMarketIdList.indexOf(this.contractMarketId) + (buttonSource == "Next" ? 1 : -1);
                        if (nextRecIndex < 0)
                            nextRecIndex = this.contractMarketIdList.length - 1;
                        else if (nextRecIndex >= this.contractMarketIdList.length)
                            nextRecIndex = 0;
                        this.contractMarketId = this.contractMarketIdList[nextRecIndex];                      
                        this.refreshView();
                        this.onNavigation.emit(nextRecIndex);
                    }
                    else {
                        this.contractMarketId = null;
                        this.onChangeAutoComplete(null, 'releaseMarket');
                        this.onChangeAutoComplete(null, 'revenueFilterItem');
                        this.refreshView();
                    }
                }
            }
            else {
                this.showMessage(this.message.lastUserMessage, UserMessages.showMessageTitle, this.message.userMessages);
                this.isLoading = false;
            }
            this.disableSaveButton = false;
        }, function (error) { this.isLoading = false; this.disableSaveButton = false; });
    }

    public onClickDelete() {
        if (this.mode == "Delete")
            this.showConfirmation('Do you Want to delete the selected record?').subscribe(result => {
                this.confirmResult = result;
                if (this.confirmResult.value) {
                    this.isLoading = true;
                    this.service.DeleteByEntity(this.entity, this.controllerName).subscribe(result => {
                        this.message = result.json();
                        this.onDeleteSuccess.emit(this.message);
                        this.isLoading = false;
                    },
                        function (error) { this.isLoading = false; });
                }
            });
        else
            this.closeChild();
        this.isLoading = false;
    }

    closeChild() {
        this.onclickCancel.emit();
    }

    public onDoubleClickGridRow() {
        if (this.mode == "View")
            this.onDoubleClick.emit();
    }

    private reInitializeEntity() {
        this.entity.detailSelEntity = [];
        this.entity.dependentDetailEntity = [];
    }

    public postSelectedRecord() {
        if (this.entity.dependentDetailEntity) {
            switch (this.entity.detailSelEntity.formulaCode) {
                case "RES02":
                    this.entity.customGridSecondHeader = 'Calculation Base';
                    this.initializeAndLoadCustomGrid(this.entity.detailSelEntity.formulaCode, this.entity.dependentDetailEntity.gridModel, this.entity.dependentDetailEntity.res02Entity ? this.entity.dependentDetailEntity.res02Entity.res02DtlEntity : null, 1);
                    this.initializeAndLoadCustomGrid(this.entity.detailSelEntity.formulaCode, this.entity.dependentDetailEntity.gridModelSecond, this.entity.dependentDetailEntity.res02Entity ? this.entity.dependentDetailEntity.res02Entity.res02CalculationBaseEntity : null, 2);
                    this.entity.showUpdateOtherMode = 'UpdateBase';
                    this.entity.showUpdateOtherTitle = 'Update Base';
                    this.entity.AdditionalUIControls = true;
                    break;
                case "RES03":
                    this.initializeAndLoadCustomGrid(this.entity.detailSelEntity.formulaCode, this.entity.dependentDetailEntity.gridModel, this.entity.dependentDetailEntity.res03DtlEntity, 1);
                    break;
                case "RES04":
                    this.initializeAndLoadCustomGrid(this.entity.detailSelEntity.formulaCode, this.entity.dependentDetailEntity.gridModel, this.entity.dependentDetailEntity.res04DtlEntity, 1);
                    break;
                case "RES05":
                    this.initializeAndLoadCustomGrid(this.entity.detailSelEntity.formulaCode, this.entity.dependentDetailEntity.gridModel, this.entity.dependentDetailEntity.res05DtlEntity, 1);
                    break;
                case "RES06":
                    this.initializeAndLoadCustomGrid(this.entity.detailSelEntity.formulaCode, this.entity.dependentDetailEntity.gridModel, this.entity.dependentDetailEntity.res06DtlEntity, 1);
                    break;
                case "RES07":
                    this.initializeAndLoadCustomGrid(this.entity.detailSelEntity.formulaCode, this.entity.dependentDetailEntity.gridModel, this.entity.dependentDetailEntity.res07DtlEntity, 1);
                    this.entity.AdditionalUIControls = true;
                    this.entity.fullHeader = true;
                    break;
                case "RES08":
                    this.entity.customGridSecondHeader = 'Talent Ceiling';
                    this.initializeAndLoadCustomGrid(this.entity.detailSelEntity.formulaCode, this.entity.dependentDetailEntity.gridModel, this.entity.dependentDetailEntity.res08Entity ? this.entity.dependentDetailEntity.res08Entity.res08DtlEntity : null, 1);
                    if (this.entity.dependentDetailEntity.detailEntity.r2MGroupCode != 'FXPT' && this.entity.dependentDetailEntity.detailEntity.mFMCode != 'FXPT')
                        this.entity.dependentDetailEntity.gridModelSecond.splice(this.entity.dependentDetailEntity.gridModelSecond.findIndex(item => item.field.toString() === "work3Weeks"), 1)
                    this.initializeAndLoadCustomGrid(this.entity.detailSelEntity.formulaCode, this.entity.dependentDetailEntity.gridModelSecond, this.entity.dependentDetailEntity.res08Entity ? this.entity.dependentDetailEntity.res08Entity.res08TalentCellingEntity : null, 2);
                    this.entity.showUpdateOtherMode = 'UpdateCeiling';
                    this.entity.showUpdateOtherTitle = 'Update Ceiling';
                    this.entity.AdditionalUIControls = true;
                    break;
                case "RES10":
                    this.initializeAndLoadCustomGrid(this.entity.detailSelEntity.formulaCode, this.entity.dependentDetailEntity.gridModel, this.entity.dependentDetailEntity.res10DtlEntity, 1);
                    this.getRevenueItemDetail();
                    this.entity.AdditionalUIControls = true;
                    this.entity.fullHeader = true;
                    break;
                case "RES11":
                    this.initializeAndLoadCustomGrid(this.entity.detailSelEntity.formulaCode, this.entity.dependentDetailEntity.gridModel, this.entity.dependentDetailEntity.res11DtlEntity, 1);
                    this.getRevenueItemDetail();
                    this.entity.AdditionalUIControls = true;
                    this.entity.fullHeader = true;
                    break;
                case "RES12":
                    this.initializeAndLoadCustomGrid(this.entity.detailSelEntity.formulaCode, this.entity.dependentDetailEntity.gridModel, this.entity.dependentDetailEntity.res12DtlEntity, 1);
                    this.entity.AdditionalUIControls = true;
                    this.entity.fullHeader = true;
                    break;
                case "RES13":
                    this.initializeAndLoadCustomGrid(this.entity.detailSelEntity.formulaCode, this.entity.dependentDetailEntity.gridModel, this.entity.dependentDetailEntity.res13DtlEntity, 1);
                    this.getGetJobCategoryDetail();
                    this.getRevenueItemDetail();
                    if (this.entity.dependentDetailEntity.detailEntity.r2MGroupCode == 'HV')
                        this.getDeductibleBFDetail();
                    this.entity.AdditionalUIControls = true;
                    this.entity.fullHeader = true;
                    break;
                case "RES15":
                    this.initializeAndLoadCustomGrid(this.entity.detailSelEntity.formulaCode, this.entity.dependentDetailEntity.gridModel, this.entity.dependentDetailEntity.res15DtlEntity, 1);
                    break;
                case "RES16":
                    this.entity.customGridSecondHeader = 'Runs';
                    this.initializeAndLoadCustomGrid(this.entity.detailSelEntity.formulaCode, this.entity.dependentDetailEntity.gridModel, this.entity.dependentDetailEntity.res16Entity ? this.entity.dependentDetailEntity.res16Entity.res16DtlEntity : null, 1);
                    this.initializeAndLoadCustomGrid(this.entity.detailSelEntity.formulaCode, this.entity.dependentDetailEntity.gridModelSecond, this.entity.dependentDetailEntity.res16Entity ? this.entity.dependentDetailEntity.res16Entity.res16CalculationBaseEntity : null, 2);
                    this.entity.showUpdateOtherMode = 'UpdateRuns';
                    this.entity.showUpdateOtherTitle = 'Update Runs';
                    this.entity.AdditionalUIControls = true;
                    break;
                case "RES17":
                    this.entity.customGridSecondHeader = 'Plateau';
                    this.initializeAndLoadCustomGrid(this.entity.detailSelEntity.formulaCode, this.entity.dependentDetailEntity.gridModel, this.entity.dependentDetailEntity.res17Entity ? this.entity.dependentDetailEntity.res17Entity.res17DtlEntity : null, 1);
                    this.initializeAndLoadCustomGrid(this.entity.detailSelEntity.formulaCode, this.entity.dependentDetailEntity.gridModelSecond, this.entity.dependentDetailEntity.res17Entity ? this.entity.dependentDetailEntity.res17Entity.res17PlateauEntity : null, 2);
                    this.entity.showUpdateOtherMode = 'UpdatePlateau';
                    this.entity.showUpdateOtherTitle = 'Update Plateau';
                    this.entity.AdditionalUIControls = true;
                    break;
                case "RES18":
                    this.entity.customGridSecondHeader = 'Plateau';
                    this.initializeAndLoadCustomGrid(this.entity.detailSelEntity.formulaCode, this.entity.dependentDetailEntity.gridModel, this.entity.dependentDetailEntity.res18Entity ? this.entity.dependentDetailEntity.res18Entity.res18DtlEntity : null, 1);
                    this.initializeAndLoadCustomGrid(this.entity.detailSelEntity.formulaCode, this.entity.dependentDetailEntity.gridModelSecond, this.entity.dependentDetailEntity.res18Entity ? this.entity.dependentDetailEntity.res18Entity.res18PlateauEntity : null, 2);
                    this.entity.showUpdateOtherMode = 'UpdatePlateau';
                    this.entity.showUpdateOtherTitle = 'Update Plateau';
                    this.entity.AdditionalUIControls = true;
                    break;
                case "RES19":
                    this.initializeAndLoadCustomGrid(this.entity.detailSelEntity.formulaCode, this.entity.dependentDetailEntity.gridModel, this.entity.dependentDetailEntity.res19DtlEntity, 1);
                    this.getRevenueItemDetail();
                    this.entity.AdditionalUIControls = true;
                    break;
                case "RES22":
                    this.initializeAndLoadCustomGrid(this.entity.detailSelEntity.formulaCode, this.entity.dependentDetailEntity.gridModel, this.entity.dependentDetailEntity.res22DtlEntity, 1);
                    this.entity.AdditionalUIControls = true;
                    this.entity.fullHeader = true;
                    break;
                case "RES23":
                    this.initializeAndLoadCustomGrid(this.entity.detailSelEntity.formulaCode, this.entity.dependentDetailEntity.gridModel, this.entity.dependentDetailEntity.res23DtlEntity, 1);
                    this.entity.AdditionalUIControls = true;
                    this.entity.fullHeader = true;
                    break;
                case "RES24":
                    this.initializeAndLoadCustomGrid(this.entity.detailSelEntity.formulaCode, this.entity.dependentDetailEntity.gridModel, this.entity.dependentDetailEntity.res24DtlEntity, 1);
                    this.entity.AdditionalUIControls = true;
                    this.entity.fullHeader = true;
                    break;
                case "RES25":
                    this.initializeAndLoadCustomGrid(this.entity.detailSelEntity.formulaCode, this.entity.dependentDetailEntity.gridModel, this.entity.dependentDetailEntity.res25DtlEntity, 1);
                    break;
                case "RES26":
                    this.initializeAndLoadCustomGrid(this.entity.detailSelEntity.formulaCode, this.entity.dependentDetailEntity.gridModel, this.entity.dependentDetailEntity.res26DtlEntity, 1);
                    this.getTerritoryTemplate();
                    break;
                case "RES27":
                    this.initializeAndLoadCustomGrid(this.entity.detailSelEntity.formulaCode, this.entity.dependentDetailEntity.gridModel, this.entity.dependentDetailEntity.res27DtlEntity, 1);
                    break;
                case "RES28":
                    this.entity.customGridSecondHeader = 'Contract Type';
                    this.initializeAndLoadCustomGrid(this.entity.detailSelEntity.formulaCode, this.entity.dependentDetailEntity.gridModel, this.entity.dependentDetailEntity.res28Entity ? this.entity.dependentDetailEntity.res28Entity.res28DtlEntity : null, 1);
                    this.initializeAndLoadCustomGrid(this.entity.detailSelEntity.formulaCode, this.entity.dependentDetailEntity.gridModelSecond, this.entity.dependentDetailEntity.res28Entity ? this.entity.dependentDetailEntity.res28Entity.res28ContractTypeEntity : null, 2);
                    this.getRevenueItemDetail();
                    this.entity.showUpdateOtherMode = 'UpdateContractType';
                    this.entity.showUpdateOtherTitle = 'Update Contract Type';
                    this.entity.AdditionalUIControls = true;
                    this.entity.fullHeader = true;
                    break;
                case "RES29":
                    this.entity.customGridSecondHeader = 'Free Window Detail';
                    this.initializeAndLoadCustomGrid(this.entity.detailSelEntity.formulaCode, this.entity.dependentDetailEntity.gridModel, this.entity.dependentDetailEntity.res29Entity ? this.entity.dependentDetailEntity.res29Entity.res29DtlEntity : null, 1);
                    this.initializeAndLoadCustomGrid(this.entity.detailSelEntity.formulaCode, this.entity.dependentDetailEntity.gridModelSecond, this.entity.dependentDetailEntity.res29Entity ? this.entity.dependentDetailEntity.res29Entity.res29DetailFreeWinEntity : null, 2);
                    this.entity.showUpdateOtherMode = 'UpdateFreeWindow';
                    this.entity.showUpdateOtherTitle = 'Update Free Window';
                    this.entity.AdditionalUIControls = true;
                    break;
                case "RES30":
                    this.initializeAndLoadCustomGrid(this.entity.detailSelEntity.formulaCode, this.entity.dependentDetailEntity.gridModel, this.entity.dependentDetailEntity.res30DtlEntity, 1);
                    break;
                case "RES31":
                    if (this.mode == 'View' || this.mode == 'Delete') {
                        this.entity.customGridSecondHeader = 'Subscriber Factor';
                        this.entity.customGridThirdHeader = 'Talent Ceiling';
                        this.initializeAndLoadCustomGrid(this.entity.detailSelEntity.formulaCode, this.entity.dependentDetailEntity.gridModel, this.entity.dependentDetailEntity.res31Entity ? this.entity.dependentDetailEntity.res31Entity.res31DtlEntity : null, 1);
                        this.initializeAndLoadCustomGrid(this.entity.detailSelEntity.formulaCode, this.entity.dependentDetailEntity.gridModelSecond, this.entity.dependentDetailEntity.res31Entity ? this.entity.dependentDetailEntity.res31Entity.res31SubscriberFactorEntity : null, 2);
                        this.initializeAndLoadCustomGrid(this.entity.detailSelEntity.formulaCode, this.entity.dependentDetailEntity.gridModelThird, this.entity.dependentDetailEntity.res31Entity ? this.entity.dependentDetailEntity.res31Entity.res31TalentCeilingEntity : null, 3);
                        this.entity.showUpdateOtherMode = 'UpdateSubscriberFactor';
                        this.entity.showUpdateOtherTitle = 'Update Subscriber Factor';
                        this.entity.showUpdateOtherMode1 = 'UpdateTalentCeiling';
                        this.entity.showUpdateOtherTitle1 = 'Update Talent Ceiling';
                        this.entity.AdditionalUIControls = true;
                    }
                    break;
                default: break
            }
        }
    }

    private getRevenueItemDetail() {
        if (this.entity.dependentDetailEntity.detailEntity.revenueItemId) {
            this.isLoading = true;
            this.autoservice.GetListItemData({}, ApiActionName.GetObligationRevenueItemList).subscribe(result => {
                this.entity.dependentDetailEntity.detailEntity.revenueItemData = this.getItemData(result.json(), this.entity.dependentDetailEntity.detailEntity.revenueItemId);
                this.isLoading = false;
            }, errData => { this.isLoading = false });
        }
    }

    private getDeductibleBFDetail() {
        if (this.entity.dependentDetailEntity.detailEntity.deductiblEBFItemId) {
            this.isLoading = true;
            this.autoservice.GetListItemData({}, ApiActionName.GetObligationRevenueItemList).subscribe(result => {
                this.entity.dependentDetailEntity.detailEntity.deductiblEBFItemData = this.getItemData(result.json(), this.entity.dependentDetailEntity.detailEntity.deductiblEBFItemId);
                this.isLoading = false;
            }, errData => { this.isLoading = false });
        }
    }

    private getGetJobCategoryDetail() {
        this.isLoading = true;
        this.autoservice.GetListItemData({ itemValue: this.guildStkRoleId }, ApiActionName.GetObligationJobCategoryList).subscribe(result => {
            this.autoDataSource.jobCategory = result.json();
            this.entity.dependentDetailEntity.detailEntity.offCameraTalentRoleData = this.getItemData(this.autoDataSource.jobCategory, this.entity.dependentDetailEntity.detailEntity.offCameraTalentRoleId);
            this.isLoading = false;
        }, errData => { this.isLoading = false });
    }

    private getTerritoryTemplate() {
        this.isLoading = true;
        this.autoservice.GetListItemData({ itemData: 'N', itemValue: ApplicationId.Participation }, ApiActionName.GetTemplateTerritoryList).subscribe(result => {
            this.autoDataSource.terrTemplate = result.json();
            this.entity.dependentDetailEntity.detailEntity.terrTemplateData = this.getItemData(result.json(), this.entity.dependentDetailEntity.detailEntity.terrTemplateId, null);
            if (!this.entity.dependentDetailEntity.detailEntity.terrTemplateData) {
                this.entity.dependentDetailEntity.detailEntity.terrTemplateData = this.getFirstItemDataFromContainer(result.json());
                this.entity.dependentDetailEntity.detailEntity.terrTemplateId = this.getFirstItemValueFromContainer(result.json());
            }
            this.isLoading = false;
        }, errData => { this.isLoading = false });
    }

    private initializeAndLoadCustomGrid(formulaCode, gridModel, gridData, gridLevel) {
        let i = 0;
        if (gridData)
            gridData.forEach(d => { d.myIndex = i++ });
        switch (gridLevel) {
            case 1:
                this.customGridModel = [];
                this.customGridModel = gridModel;
                this.customGridResult = gridData;
                this.customGridData = this.loadDataCustom(gridData);
                this.entity.showUpdateTable = true;
                break;
            case 2:
                this.customGridModelSecond = [];
                this.customGridModelSecond = gridModel;
                this.customGridResultSecond = gridData;
                this.customGridDataSecond = this.loadDataCustom(gridData);
                break;
            case 3:
                this.customGridModelThird = [];
                this.customGridModelThird = gridModel;
                this.customGridResultThird = gridData;
                this.customGridDataThird = this.loadDataCustom(gridData);
                break;
            default: break;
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

    public dataStateChangeCustomSecond(state: DataStateChangeEvent): void {
        this.customGridStateSecond = state;
        this.customGridDataSecond = process(this.customGridResultSecond, this.customGridStateSecond);
    }

    public resetFilterCustomSecond(): void {
        this.customGridStateSecond.filter = undefined;
        this.customGridDataSecond = { data: this.customGridResultSecond, total: this.customGridResultSecond.length };
    }

    public dataStateChangeCustomThird(state: DataStateChangeEvent): void {
        this.customGridStateThird = state;
        this.customGridDataThird = process(this.customGridResultThird, this.customGridStateThird);
    }

    public resetFilterCustomThird(): void {
        this.customGridStateThird.filter = undefined;
        this.customGridDataThird = { data: this.customGridResult, total: this.customGridResultThird.length };
    }

    public onClickUpdateGrid(mode) {
        this.tempUpdateGridMode = mode;
        this.onClickSave('Save');
    }

    public closeUpdateTable() {
        this.updateGridMode = this.tempUpdateGridMode = null;
    }

    public onSaveSuccessUpdateTable(message) {
        if (message.status) {
            if (this.entity.detailSelEntity.formulaCode == "RES30" || this.entity.detailSelEntity.formulaCode == "RES31")
            {
                this.showToastrMessage(message.lastUserMessage, '', ToasterType.Success);
                this.closeChild();
            }
            else {  
                this.showToastrMessage(message.lastUserMessage, '', ToasterType.Success);
                this.closeUpdateTable();
                this.refreshView();
            }
        }
        else
            this.showMessage(message.lastUserMessage, UserMessages.showMessageTitle, message.userMessages);
    }

    public refreshView() {
        this.disableSaveButton = false;
        this.entity.customGridSecondHeader = null; this.entity.customGridThirdHeader = null;
        this.customGridData = this.customGridDataSecond = this.customGridDataThird = null;
        if (this.mode == UserMessages.PageModeView || this.mode == UserMessages.PageModeDelete)
            this.getGridSelectedRecord({ mode: "View", marketMatrixId: this.marketMatrixId, contractMarketId: this.contractMarketId });
        else
            this.loadPageForAddEdit();
    }

    public processGridResultBeforeLoadData() {
        this.GridResult.forEach((d) => {
            if (d.fromReleaseDate)
                d.fromReleaseDate = new Date(this.datePipe.transform(d.fromReleaseDate, Formats.DateFormat));
            if (d.toReleaseDate)
                d.dateTo = new Date(this.datePipe.transform(d.toReleaseDate, Formats.DateFormat));
            if (d.beginReleaseDate)
                d.beginReleaseDate = new Date(this.datePipe.transform(d.beginReleaseDate, Formats.DateFormat));
            if (!d.endReleaseDate)
                d.endReleaseDate = new Date(this.datePipe.transform(d.endReleaseDate, Formats.DateFormat));
            if (!d.incrementalAmount)
                d.incrementalAmount = 0.00;
        });
    }

    customGridModel = [];

    customGridModelSecond = [];

    customGridModelThird = [];
}

class Entity {
    mode: string = "Detail";
    rulesGuildObligationDetailSelEntity: any = [];
    dependentDetailEntity: DependentDetailEntity = new DependentDetailEntity();
    detailSelEntity: DetailSelEntity;
}

class DetailSelEntity { }

class DependentDetailEntity {
    detailEntity: DetailEntity = new DetailEntity()
}

class DetailEntity {
    calcTypeCode: string = "S";
    defaultIndicator: any = true;
}

class AutoDataSource {
    releaseMarketList: any = [];
    calculation: any = [{ itemData: "Select One " + '(0 Options(s))', itemValue: null }];
    revenueItem: any = [];
    jobCategory: any = [];
    productLength: any = [];
    terrTemplate: any = [];
}