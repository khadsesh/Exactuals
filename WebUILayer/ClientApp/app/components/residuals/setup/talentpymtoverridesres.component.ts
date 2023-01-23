import { Component, ViewContainerRef, Router, Input, Output, EventEmitter, SimpleChanges } from '../../angular.component';
import { BaseComponent, ItemData, ItemDataInteger } from '../../common/base.component';
import { ParisDBService, AuthenticationService, AutocompleteService } from '../../../../providers/providers.component';
import { GlobalSettings } from '../../../config/global-settings';
import { ToastsManager, ToastOptions } from 'ng2-toastr/ng2-toastr';
import { DialogService } from "../../kendo.component";
import { forkJoin } from 'rxjs/observable/forkJoin';
import { ApiActionName, UserMessages } from '../../common/constants';

@Component({
    selector: 'talentpymtOverridesres',
    templateUrl: './talentpymtOverridesres.component.html',
    host: { '(window:resize)': 'onWindowResize($event)' },
})
export class TalentPymtOverridesResComponent extends BaseComponent {
    @Input('mode') mode;
    @Input('talentMadeForMarketId') talentMadeForMarketId;
    @Input('contractVersionId') contractVersionId;
    @Output('onSaveSuccess') onSaveSuccess = new EventEmitter<any>();
    @Output("onclickCancel") onclickCancel = new EventEmitter<any>();
    @Output("onchangeTalent") onchangeTalent = new EventEmitter<any>();
    @Input('kpScrollHeight') kpScrollHeight;
    public releaseMarketList: Array<ItemData>;
    public ruleTypeList: Array<ItemData>;
    public levelList: Array<ItemDataInteger>;
    public pageCount: number = 0;
    public currentPage: number = 1;
    public disableNextButton: boolean = true;
    public disablePrevButton: boolean = true;
    public headerName: string;

    constructor(public _router: Router, public aservice: AuthenticationService, public _message: DialogService, public toastr: ToastsManager, public vcr: ViewContainerRef, public toastrOptions: ToastOptions, private globalSettings: GlobalSettings, public service: ParisDBService, private autoservice: AutocompleteService) {
        super(_router, aservice, _message, toastr, vcr, toastrOptions, service);
        this.isLoading = true;
        this.entity = new Entity();
        this.controllerName = "SetupTalent";
    }

    ngOnInit() {
        this.entity.talentMadeForMarketId = this.talentMadeForMarketId
        this.getPymtOverrideDetail();
    }

    ngOnChanges(changes: SimpleChanges) {
        if (changes.talentMadeForMarketId && changes.talentMadeForMarketId.previousValue) {
            this.entity.talentMadeForMarketId = this.talentMadeForMarketId
            this.currentPage = 1;
            this.disableNextButton = this.disablePrevButton = true;
            this.autoservice.GetListItemData({ itemValue: this.contractVersionId }, ApiActionName.GetRuleTypeList).subscribe(result => {
                this.isLoading = true;
                this.ruleTypeList = result.json();
                this.entity.ruleTypeCode = this.getFirstItemValueFromContainer(this.ruleTypeList);
                this.entity.ruleTypeDescription = this.getFirstItemDataFromContainer(this.ruleTypeList);
                this.ReloadDetails(null);
            }, errData => { this.isLoading = false });
        }
    }

    private getPymtOverrideDetail() {
        this.isLoading = true;
        forkJoin([this.autoservice.GetListItemData({ itemValue: this.talentMadeForMarketId }, ApiActionName.GetPymtOverrideR2MList),
        this.autoservice.GetListItemData({ itemValue: this.contractVersionId }, ApiActionName.GetRuleTypeList)]).subscribe(results => {
            this.releaseMarketList = results[0].json();
            this.ruleTypeList = results[1].json();
            this.entity.r2MGroupCode = this.getFirstItemValueFromContainer(this.releaseMarketList);
            this.entity.r2mGroupDescription = this.getFirstItemDataFromContainer(this.releaseMarketList);
            this.entity.ruleTypeCode = this.getFirstItemValueFromContainer(this.ruleTypeList);
            this.entity.ruleTypeDescription = this.getFirstItemDataFromContainer(this.ruleTypeList);
            this.ReloadDetails(null);
        }, errData => { this.isLoading = false });
    }

    private LevelBuild(mode) {
        this.isLoading = true;
        this.headerName = "Payment Override - Levels";
        forkJoin([this.autoservice.GetListItemData({ itemValue: this.contractVersionId }, ApiActionName.GetLevelList),
        this.service.SearchDataForDetail({
            talentMadeForMarketId: this.talentMadeForMarketId, r2MGroupCode: this.entity.r2MGroupCode, ruleTypeCode: this.entity.ruleTypeCode,
            pageNumber: this.currentPage, actionType: "TalentPymtOverrideLevelDetailList"
        }, this.controllerName)
        ]).subscribe(results => {
            this.levelList = results[0].json();
            if (results[1].json().message.status) {
                this.entity.setupTalentPymtOverrideDetailListEntity = results[1].json().entity.setupTalentPymtOverrideDetailListEntity;
                this.buildDetail(mode);
            }
            else
                this.showMessage(results[1].json().message.lastUserMessage, UserMessages.showMessageTitle, results[1].json().message.userMessages);
            this.isLoading = false;
        }, errData => { this.isLoading = false });
    }

    private ZoneBuild(mode) {
        this.isLoading = true;
        this.headerName = "Payment Override - Area/Zone";
        forkJoin([this.service.SearchDataForDetail({
            talentMadeForMarketId: this.talentMadeForMarketId, r2MGroupCode: this.entity.r2MGroupCode, ruleTypeCode: this.entity.ruleTypeCode,
            pageNumber: this.currentPage, actionType: "TalentPymtOverrideZoneDetailList"
        }, this.controllerName)
        ]).subscribe(results => {
            this.levelList = [];
            if (results[0].json().message.status) {
                this.entity.setupTalentPymtOverrideDetailListEntity = results[0].json().entity.setupTalentPymtOverrideDetailListEntity;
                this.buildDetail(mode);
            }
            else
                this.showMessage(results[0].json().message.lastUserMessage, UserMessages.showMessageTitle, results[0].json().message.userMessages);
            this.isLoading = false;
        }, errData => { this.isLoading = false });
    }

    private RunsYearBuild(mode) {
        this.isLoading = true;
        this.entity.ruleTypeCode == 'R' ? this.headerName = "Payment Override - Run" : this.headerName = "Payment Override - Year";
        this.service.SearchDataForDetail({
            talentMadeForMarketId: this.talentMadeForMarketId, r2MGroupCode: this.entity.r2MGroupCode, ruleTypeCode: this.entity.ruleTypeCode,
            pageNumber: this.currentPage, actionType: "TalentPymtOverrideDetailList"
        }, this.controllerName).subscribe(result => {
            if (result.json().message.status) {
                this.entity.setupTalentPymtOverrideDetailListEntity = result.json().entity.setupTalentPymtOverrideDetailListEntity;
                this.buildDetail(mode);
            }
            else
                this.showMessage(result.json().message.lastUserMessage, UserMessages.showMessageTitle, result.json().message.userMessages);
            this.isLoading = false;
        }, function (error) { this.isLoading = false; });
    }

    private validateData() {
        if (this.entity.ruleTypeCode == "R" || this.entity.ruleTypeCode == "Y") {
            for (let i = 0; i < 10; i++) {
                if (this.entity.pymtOverride[i].runTo != null || this.entity.pymtOverride[i].overridePymtAmount != null ||
                    this.entity.pymtOverride[i].overridePymtPercentage != null || this.entity.pymtOverride[i].additionalPymtAmount != null) {
                    if (this.entity.ruleTypeCode == "R" && this.entity.pymtOverride[i].runFrom == null) {
                        this.showMessage("Please Enter Run From").subscribe(result => {
                            this.setFocusAfterValidation("runFrom" + i);
                        });
                        return false;
                    }
                    if (this.entity.ruleTypeCode == "Y" && this.entity.pymtOverride[i].runFrom == null) {
                        this.showMessage("Please Enter Year From").subscribe(result => {
                            this.setFocusAfterValidation("runFrom" + i);
                        });
                        return false;
                    }
                }
                if (this.entity.pymtOverride[i].runFrom != null) {
                    if (this.entity.pymtOverride[i].overridePymtAmount == null &&
                        this.entity.pymtOverride[i].overridePymtPercentage == null && this.entity.pymtOverride[i].additionalPymtAmount == null) {
                        this.showMessage("Please enter either an Amount or Percentage or Additional Amount, when a Area/Zone is selected").subscribe(result => {
                            this.setFocusAfterValidation("overridePymtAmount" + i);
                        });
                        return false;
                    }
                    if (this.entity.ruleTypeCode == "R") {
                        if (!this.numberRangeValidationWithFocus(this.entity.pymtOverride[i].runFrom, 0, 999999999, 'Run From should range only between 0 and 999999999', "runFrom" + i))
                            return false;
                        if (!this.numberRangeValidationWithFocus(this.entity.pymtOverride[i].runTo, 0, 999999999, 'Run To should range only between 0 and 999999999', "runTo" + i))
                            return false;
                    }
                    if (this.entity.ruleTypeCode == "Y") {
                        if (!this.numberRangeValidationWithFocus(this.entity.pymtOverride[i].runFrom, 0, 999999999, 'Year From should range only between 0 and 999999999', "runFrom" + i))
                            return false;
                        if (!this.numberRangeValidationWithFocus(this.entity.pymtOverride[i].runTo, 0, 999999999, 'Year To should range only between 0 and 999999999', "runTo" + i))
                            return false;
                    }
                    if (this.entity.pymtOverride[i].runTo != null &&
                        this.entity.pymtOverride[i].runTo < this.entity.pymtOverride[i].runFrom) {
                        if (this.entity.ruleTypeCode == "R") {
                            this.showMessage("Run From must be less than or equal to Run To").subscribe(result => {
                                this.setFocusAfterValidation("runFrom" + i);
                            });
                            return false;
                        }
                        if (this.entity.ruleTypeCode == "Y") {
                            this.showMessage("Year From must be less than or equal to Year To").subscribe(result => {
                                this.setFocusAfterValidation("runFrom" + i);
                            });
                            return false;
                        }
                    }
                    if ((this.entity.pymtOverride[i].overridePymtAmount != null) && (this.entity.pymtOverride[i].overridePymtPercentage != null || this.entity.pymtOverride[i].additionalPymtAmount != null)) {
                        this.showMessage("Cannot have both Amount and (Percentage and/or Additional Amount)").subscribe(result => {
                            this.setFocusAfterValidation("overridePymtAmount" + i);
                        });
                        return false;
                    }
                }

                if (!this.numberRangeValidationWithFocus(this.entity.pymtOverride[i].overridePymtAmount, -999999999999.99, 999999999999.99, 'Amount should range only between -999,999,999,999.99 and 999,999,999,999.99', "overridePymtAmount" + i))
                    return false;
                if (!this.numberRangeValidationWithFocus(this.entity.pymtOverride[i].overridePymtPercentage, 0.0000, 100.0000, 'Percentage should range only between 0 and 100.0000', "overridePymtPercentage" + i))
                    return false;
                if (!this.numberRangeValidationWithFocus(this.entity.pymtOverride[i].additionalPymtAmount, -999999999999.99, 999999999999.99, 'Amount should range only between -999,999,999,999.99 and 999,999,999,999.99', "additionalPymtAmount" + i))
                    return false;
            }
        }
        if (this.entity.ruleTypeCode == "L" || this.entity.ruleTypeCode == "A") {
            for (let i = 0; i < 10; i++) {
                if (this.entity.pymtOverride[i].overridePymtAmount != null ||
                    this.entity.pymtOverride[i].overridePymtPercentage != null || this.entity.pymtOverride[i].additionalPymtAmount != null) {
                    if (this.entity.ruleTypeCode == "L" && (this.entity.pymtOverride[i].levelNumber == '' || this.entity.pymtOverride[i].levelNumber == null)) {
                        this.showMessage("Please select an item from Level").subscribe(result => {
                            this.setFocusAfterValidation("level" + i);
                        });
                        return false;
                    }
                    if (this.entity.ruleTypeCode == "A" && (this.entity.pymtOverride[i].levelNumber == '' || this.entity.pymtOverride[i].levelNumber == null)) {
                        this.showMessage("Please select an item from Area/Zone").subscribe(result => {
                            this.setFocusAfterValidation("level" + i);
                        });
                        return false;
                    }
                }
                if (this.entity.pymtOverride[i].levelNumber != null && this.entity.pymtOverride[i].levelNumber != '') {
                    if (this.entity.pymtOverride[i].overridePymtAmount == null &&
                        this.entity.pymtOverride[i].overridePymtPercentage == null && this.entity.pymtOverride[i].additionalPymtAmount == null) {
                        if (this.entity.ruleTypeCode == "L") {
                            this.showMessage("Please enter either an Amount or Percentage or Additional Amount, when a level is selected").subscribe(result => {
                                this.setFocusAfterValidation("overridePymtAmount" + i);
                            });
                            return false;
                        }
                        if (this.entity.ruleTypeCode == "A") {
                            this.showMessage("Please enter either an Amount or Percentage or Additional Amount, when a Area/Zone is selected").subscribe(result => {
                                this.setFocusAfterValidation("overridePymtAmount" + i);
                            });
                            return false;
                        }
                    }
                    if ((this.entity.pymtOverride[i].overridePymtAmount != null) && (this.entity.pymtOverride[i].overridePymtPercentage != null || this.entity.pymtOverride[i].additionalPymtAmount != null)) {
                        this.showMessage("Cannot have both Amount and (Percentage and/or Additional Amount").subscribe(result => {
                            this.setFocusAfterValidation("overridePymtAmount" + i);
                        });
                        return false;
                    }
                }
                if (!this.numberRangeValidationWithFocus(this.entity.pymtOverride[i].overridePymtAmount, -999999999999.99, 999999999999.99, 'Amount should range only between -999,999,999,999.99 and 999,999,999,999.99', "overridePymtAmount" + i))
                    return false;
                if (!this.numberRangeValidationWithFocus(this.entity.pymtOverride[i].overridePymtPercentage, 0.0000, 100.0000, 'Percentage should range only between 0 and 100.0000', "overridePymtPercentage" + i))
                    return false;
                if (!this.numberRangeValidationWithFocus(this.entity.pymtOverride[i].additionalPymtAmount, -999999999999.99, 999999999999.99, 'Amount should range only between -999,999,999,999.99 and 999,999,999,999.99', "additionalPymtAmount" + i))
                    return false;
            }
        }
        return true;
    }

    public onClickSave() {
        if (this.entity.pymtOverride.length > 0)
            if (this.validateData()) {
                this.isLoading = true;
                this.getMinRowsString();
                this.service.InsertUpdateData(this.entity, this.controllerName).subscribe(result => {
                    this.message = result.json();
                    if (this.message.status) {
                        this.message.primaryKey = "TalentPymtOverride";
                        this.message.outParam = { talentMadeForMarketId: this.entity.talentMadeForMarketId };
                        this.onSaveSuccess.emit(this.message);
                    }
                    else
                        this.showMessage(this.message.lastUserMessage, UserMessages.showMessageTitle, this.message.userMessages);
                    this.isLoading = false;
                }, function (error) { this.isLoading = false; });
            }
    }

    private getMinRowsString() {
        this.entity.minRowsString = "";
        if (this.entity.ruleTypeCode == "R" || this.entity.ruleTypeCode == "Y") {
            this.entity.actionType = "TalentPymtOverride";
            for (let i = 0; i < 10; i++) {
                var talentPymtOverrideId = this.entity.pymtOverride[i].talentPymtOverrideId.toString();
                var runFrom = this.entity.pymtOverride[i].runFrom != null ? this.entity.pymtOverride[i].runFrom.toFixed(0) : '';
                var runTo = this.entity.pymtOverride[i].runTo != null ? this.entity.pymtOverride[i].runTo.toFixed(0) : '';
                var overridePymtAmount = this.entity.pymtOverride[i].overridePymtAmount != null ? this.entity.pymtOverride[i].overridePymtAmount.toFixed(2) : '';
                var overridePymtPercentage = this.entity.pymtOverride[i].overridePymtPercentage != null ? this.entity.pymtOverride[i].overridePymtPercentage.toFixed(4) : '';
                var additionalPymtAmount = this.entity.pymtOverride[i].additionalPymtAmount != null ? this.entity.pymtOverride[i].additionalPymtAmount.toFixed(2) : '';
                if (talentPymtOverrideId.length > 0 || runFrom.length > 0 || runTo.length > 0 || overridePymtAmount.length > 0
                    || overridePymtPercentage.length > 0 || additionalPymtAmount.length > 0) {
                    this.entity.minRowsString = this.entity.minRowsString + talentPymtOverrideId + '~' + runFrom + '~' + runTo + '~' + overridePymtAmount + '~' + overridePymtPercentage + '~' + additionalPymtAmount + "|";
                }
            }
        }
        if (this.entity.ruleTypeCode == "L" || this.entity.ruleTypeCode == "A") {
            this.entity.ruleTypeCode == "L" ? this.entity.actionType = "TalentPymtOverrideLevel" : this.entity.actionType = "TalentPymtOverrideZone";
            for (let i = 0; i < 10; i++) {
                var talentPymtOverrideId = this.entity.pymtOverride[i].talentPymtOverrideId.toString();
                var levelNumber = (this.entity.pymtOverride[i].levelNumber != null && this.entity.pymtOverride[i].levelNumber != '') ? this.entity.pymtOverride[i].levelNumber : '';
                var overridePymtAmount = this.entity.pymtOverride[i].overridePymtAmount != null ? this.entity.pymtOverride[i].overridePymtAmount.toFixed(2) : '';
                var overridePymtPercentage = this.entity.pymtOverride[i].overridePymtPercentage != null ? this.entity.pymtOverride[i].overridePymtPercentage.toFixed(4) : '';
                var additionalPymtAmount = this.entity.pymtOverride[i].additionalPymtAmount != null ? this.entity.pymtOverride[i].additionalPymtAmount.toFixed(2) : '';
                if (talentPymtOverrideId.length > 0 || levelNumber.length > 0 || overridePymtAmount.length > 0 || overridePymtPercentage.length > 0 || additionalPymtAmount.length > 0) {
                    this.entity.minRowsString = this.entity.minRowsString + talentPymtOverrideId + '~' + levelNumber + '~' + overridePymtAmount + '~' + overridePymtPercentage + '~' + additionalPymtAmount + "|";
                }
            }
        }
        if (this.entity.minRowsString == "")
            this.entity.minRowsString = null;
    }

    public closeChild() {
        this.onclickCancel.emit();
    }

    public onClickPreviousNextPymt(mode) {
        if (this.validateData()) {
            this.isLoading = true;
            this.getMinRowsString();
            this.service.InsertUpdateData(this.entity, this.controllerName).subscribe(result => {
                this.message = result.json();
                if (this.message.status)
                    this.onClickPreviousNextPymtDetail(mode);
                else
                    this.showMessage(this.message.lastUserMessage, UserMessages.showMessageTitle, this.message.userMessages);
                this.isLoading = false;
            },
                function (error) { this.isLoading = false; });
        }
    }

    public onClickPreviousNextPymtDetail(mode) {
        mode == 'Previous' ? this.currentPage-- : this.currentPage++;
        this.ReloadDetails(mode);
    }

    public onFocusRunFrom(index) {
        if (index > 0 && this.entity.pymtOverride[index].runFrom == null) {
            var priorIndex = index - 1;
            var priorRunTo = this.entity.pymtOverride[priorIndex].runTo;
            if (this.entity.pymtOverride[priorIndex].overridePymtPercentage == null &&
                this.entity.pymtOverride[priorIndex].overridePymtAmount == null &&
                this.entity.pymtOverride[priorIndex].additionalPymtAmount == null)
                this.entity.pymtOverride[priorIndex].runFrom = null;
            else
                if (priorRunTo != null)
                    this.entity.pymtOverride[index].runFrom = priorRunTo + 1;
            this.enableDisableNextButton();
        }
    }

    public enableDisableNextButton() {
        for (let i = 0; i < 10; i++) {
            var blankRowIndicator = "no";
            if (!this.entity.pymtOverride[i].runFrom && this.entity.pymtOverride[i].talentPymtOverrideId.length == 0) {
                blankRowIndicator = "yes";
                this.disableNextButton = true;
                break;
            }
        }
        if (blankRowIndicator == "no")
            this.disableNextButton = false;
    }

    private postPymtDetail(mode) {
        if (this.currentPage < this.pageCount && this.currentPage > 1) {
            this.disableNextButton = false;
            this.disablePrevButton = false;
        }
        else if (mode == 'Previous' && this.currentPage == 1) {
            this.disableNextButton = false;
            this.disablePrevButton = true;
        }
        else if (mode == 'Next' && this.currentPage == this.pageCount) {
            this.disableNextButton = true;
            this.disablePrevButton = false;
        }
    }

    public onChangeAutoComplete(value, source, index) {
        switch (source) {
            case 'releaseMarketList':
                this.entity.r2MGroupCode = value ? value : null;
                this.entity.r2mGroupDescription = this.getItemData(this.releaseMarketList, value, null);
                if (value) {
                    this.currentPage = 1;
                    this.ReloadDetails(null);
                }
                break;
            case 'ruleTypeList':
                this.entity.ruleTypeCode = value ? value : null;
                this.entity.ruleTypeDescription = this.getItemData(this.ruleTypeList, value, null);
                if (value) {
                    this.currentPage = 1;
                    this.ReloadDetails(null);
                }
                break;
            case 'levelList':
                this.entity.pymtOverride[index].levelNumber = value ? value : null;
                this.entity.pymtOverride[index].selectedLevelNumber = this.getItemData(this.levelList, value, "");
                for (let i = 0; i < 10; i++) {
                    var blankRowIndicator = "no";
                    if (!this.entity.pymtOverride[i].levelNumber && this.entity.pymtOverride[i].talentPymtOverrideId.length == 0) {
                        blankRowIndicator = "yes";
                        this.disableNextButton = true;
                        break;
                    }
                }
                if (blankRowIndicator == "no")
                    this.disableNextButton = false;
                break;
            default: break;
        }
    }

    private ReloadDetails(mode) {
        if (this.entity.r2MGroupCode != "XXXX" && this.entity.ruleTypeCode != "XXXX") {
            if (this.entity.ruleTypeCode == "L")
                this.LevelBuild(mode);
            if (this.entity.ruleTypeCode == "A")
                this.ZoneBuild(mode);
            else if (this.entity.ruleTypeCode == "R" || this.entity.ruleTypeCode == "Y")
                this.RunsYearBuild(mode);
        }
    }

    private buildDetail(mode) {
        this.entity.pymtOverride = [];
        let rowCount: number;
        if (this.entity.setupTalentPymtOverrideDetailListEntity && this.entity.setupTalentPymtOverrideDetailListEntity.length > 0) {
            this.pageCount = this.entity.setupTalentPymtOverrideDetailListEntity[0].totalPages;
            rowCount = this.entity.setupTalentPymtOverrideDetailListEntity.length - 1;
        }
        else {
            this.pageCount = this.currentPage;
            rowCount = 0;
        }
        rowCount < 9 ? this.disableNextButton = true : this.disableNextButton = false;
        let dataRow: number, iRow: number, count: number = 0;
        for (iRow = 1; iRow <= 10; iRow++) {
            this.entity.pymtOverride.push({});
            dataRow = iRow - 1;
            if (dataRow <= rowCount && this.entity.setupTalentPymtOverrideDetailListEntity && this.entity.setupTalentPymtOverrideDetailListEntity.length > 0) {
                this.entity.pymtOverride[count].talentPymtOverrideId = this.entity.setupTalentPymtOverrideDetailListEntity[dataRow].talentPymtOverrideId;
                if (this.entity.setupTalentPymtOverrideDetailListEntity[dataRow].runFrom && Number(this.entity.setupTalentPymtOverrideDetailListEntity[dataRow].runFrom) > 0)
                    this.entity.pymtOverride[count].runFrom = Number(this.entity.setupTalentPymtOverrideDetailListEntity[dataRow].runFrom);
                else
                    this.entity.pymtOverride[count].runFrom = null;
                if (this.entity.setupTalentPymtOverrideDetailListEntity[dataRow].runTo && Number(this.entity.setupTalentPymtOverrideDetailListEntity[dataRow].runTo) > 0)
                    this.entity.pymtOverride[count].runTo = Number(this.entity.setupTalentPymtOverrideDetailListEntity[dataRow].runTo);
                else
                    this.entity.pymtOverride[count].runTo = null;
                if (this.entity.setupTalentPymtOverrideDetailListEntity[dataRow].overridePymtAmount && Number(this.entity.setupTalentPymtOverrideDetailListEntity[dataRow].overridePymtAmount) > 0)
                    this.entity.pymtOverride[count].overridePymtAmount = Number(this.entity.setupTalentPymtOverrideDetailListEntity[dataRow].overridePymtAmount);
                else
                    this.entity.pymtOverride[count].overridePymtAmount = 0.00;
                if (this.entity.setupTalentPymtOverrideDetailListEntity[dataRow].overridePymtPercentage && Number(this.entity.setupTalentPymtOverrideDetailListEntity[dataRow].overridePymtPercentage) > 0)
                    this.entity.pymtOverride[count].overridePymtPercentage = Number(this.entity.setupTalentPymtOverrideDetailListEntity[dataRow].overridePymtPercentage);
                else
                    this.entity.pymtOverride[count].overridePymtPercentage = null;
                if (this.entity.setupTalentPymtOverrideDetailListEntity[dataRow].additionalPymtAmount && Number(this.entity.setupTalentPymtOverrideDetailListEntity[dataRow].additionalPymtAmount) > 0)
                    this.entity.pymtOverride[count].additionalPymtAmount = Number(this.entity.setupTalentPymtOverrideDetailListEntity[dataRow].additionalPymtAmount);
                else
                    this.entity.pymtOverride[count].additionalPymtAmount = null;
                if (this.entity.setupTalentPymtOverrideDetailListEntity[dataRow].levelNumber)
                    this.entity.pymtOverride[count].levelNumber = this.entity.pymtOverride[count].selectedLevelNumber = this.entity.setupTalentPymtOverrideDetailListEntity[dataRow].levelNumber;
                if (this.entity.setupTalentPymtOverrideDetailListEntity[dataRow].territoryTemplateId) {
                    this.entity.pymtOverride[count].levelNumber = this.entity.setupTalentPymtOverrideDetailListEntity[dataRow].territoryTemplateId;
                    this.entity.pymtOverride[count].selectedLevelNumber = this.getItemData(this.levelList, this.entity.pymtOverride[count].levelNumber, "");
                }
            }
            else {
                this.entity.pymtOverride[count].talentPymtOverrideId = '';
                this.entity.pymtOverride[count].runFrom = null;
                this.entity.pymtOverride[count].runTo = null;
                this.entity.pymtOverride[count].overridePymtAmount = null;
                this.entity.pymtOverride[count].overridePymtPercentage = null;
                this.entity.pymtOverride[count].additionalPymtAmount = null;
                this.entity.pymtOverride[count].levelNumber = '';
                this.entity.pymtOverride[count].selectedLevelNumber = '';
            }
            count++;
        }
        if (mode)
            this.postPymtDetail(mode);
    }

    public onClickPymtUpdate() {
        if (this.validateData()) {
            this.isLoading = true;
            this.getMinRowsString();
            this.service.InsertUpdateData(this.entity, this.controllerName).subscribe(result => {
                this.message = result.json();
                if (this.message.status)
                    this.ReloadDetails(null);
                else
                    this.showMessage(this.message.lastUserMessage, UserMessages.showMessageTitle, this.message.userMessages);
                this.isLoading = false;
            },
                function (error) { this.isLoading = false; });
        }
    }

    public onClickPreviousNextTalent(mode, event) {
        if (this.validateData()) {
            this.isLoading = true;
            this.getMinRowsString();
            this.service.InsertUpdateData(this.entity, this.controllerName).subscribe(result => {
                this.message = result.json();
                if (this.message.status) {
                    this.onchangeTalent.emit(mode);
                }
                else {
                    this.showMessage(this.message.lastUserMessage, UserMessages.showMessageTitle, this.message.userMessages);
                }
                this.isLoading = false;
            },
                function (error) { this.isLoading = false; });
            event.currentTarget.closest(".kendo-panel").querySelector(".kendo-panel-body").scrollTop = 0;
        }
    }

    public onClickClearAll() {
        for (let i = 0; i < 10; i++) {
            this.entity.pymtOverride[i].runFrom = null;
            this.entity.pymtOverride[i].runTo = null;
            this.entity.pymtOverride[i].overridePymtAmount = null;
            this.entity.pymtOverride[i].overridePymtPercentage = null;
            this.entity.pymtOverride[i].additionalPymtAmount = null;
            this.entity.pymtOverride[i].levelNumber = '';
            this.entity.pymtOverride[i].selectedLevelNumber = '';
        }
    }
}

class Entity {
    pymtOverride: any[] = [];
}