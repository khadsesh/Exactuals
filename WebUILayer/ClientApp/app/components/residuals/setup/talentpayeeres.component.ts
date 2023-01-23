import { Component, ViewContainerRef, Router, Input, Output, EventEmitter, SimpleChanges } from '../../angular.component';
import { BaseComponent, ItemData, ItemDataWithSort } from '../../common/base.component';
import { ParisDBService, AuthenticationService, AutocompleteService } from '../../../../providers/providers.component';
import { ToastsManager, ToastOptions } from 'ng2-toastr/ng2-toastr';
import { DialogService } from "../../kendo.component";
import { forkJoin } from 'rxjs/observable/forkJoin';
import { UserMessages, ApiActionName, SetupTalentConstant, Formats } from '../../common/constants';

@Component({
    selector: 'talentpayeeres',
    templateUrl: './talentpayeeres.component.html',
    host: { '(window:resize)': 'onWindowResize($event)' },
})
export class TalentPayeeResComponent extends BaseComponent {
    @Input('productId') productId;
    @Input('talentMadeForMarketId') talentMadeForMarketId;
    @Input('contractCode') contractCode;
    @Output('onSaveSuccess') onSaveSuccess = new EventEmitter<any>();
    @Output("onclickCancel") onclickCancel = new EventEmitter<any>();
    @Output("onchangeTalent") onchangeTalent = new EventEmitter<any>();
    @Input('kpScrollHeight') kpScrollHeight;
    public pageCount: number = 0;
    public currentPage: number = 1;
    public r2mList: Array<ItemData>;
    public disableNextButton: boolean = true;
    public disablePrevButton: boolean = true;
    public autoDataSource: AutoDataSource;

    constructor(public _router: Router, public aservice: AuthenticationService, public _message: DialogService, public toastr: ToastsManager, public vcr: ViewContainerRef, public toastrOptions: ToastOptions, public service: ParisDBService, private autoservice: AutocompleteService) {
        super(_router, aservice, _message, toastr, vcr, toastrOptions, service);
        this.isLoading = true;
        this.entity = new Entity();
        this.autoDataSource = new AutoDataSource();
        this.controllerName = "SetupTalent";
    }

    ngOnInit() {
        this.setEntity();
        this.getPayeeListUpdateRecord(null);
    }

    ngOnChanges(changes: SimpleChanges) {
        if (changes.talentMadeForMarketId && changes.talentMadeForMarketId.previousValue) {
            this.setEntity();
            this.currentPage = 1;
            this.disableNextButton = this.disablePrevButton = true;
            this.getPayeeListUpdateRecord(null);
        }
    }

    private setEntity() {
        this.entity.productId = this.productId;
        this.entity.setupTalentPayeeListUpdateEntity.contractCode = this.contractCode;
        this.entity.setupTalentPayeeListUpdateEntity.talentId = this.talentMadeForMarketId;
    }

    public onChangeAutoComplete(value, source) {
        switch (source) {
            case 'payeeList0':
                this.entity.setupTalentPayeeListUpdateEntity.payee[0].payeeListCode = value ? value : null;
                this.entity.setupTalentPayeeListUpdateEntity.payee[0].selectedPayeeListData = this.getItemData(this.autoDataSource.payeeList, value, null);
                this.enableDisableNextButton();
                break;
            case 'payeeListPymtMethod0':
                this.entity.setupTalentPayeeListUpdateEntity.payee[0].pymtMethodCode = value ? value : null;
                this.entity.setupTalentPayeeListUpdateEntity.payee[0].selectedPymtMethodData = this.getItemData(this.autoDataSource.payeeListPymtMethodList, value, null);
                break;
            case 'payeeListPymtDelivery0':
                this.entity.setupTalentPayeeListUpdateEntity.payee[0].pymtDeliveryCode = value ? value : null;
                this.entity.setupTalentPayeeListUpdateEntity.payee[0].selectedPymtDeliveryData = this.getItemData(this.autoDataSource.payeeListPymtDeliveryList, value, null);
                break;
            case 'payeeList1':
                this.entity.setupTalentPayeeListUpdateEntity.payee[1].payeeListCode = value ? value : null;
                this.entity.setupTalentPayeeListUpdateEntity.payee[1].selectedPayeeListData = this.getItemData(this.autoDataSource.payeeList, value, null);
                this.enableDisableNextButton();
                break;
            case 'payeeListPymtMethod1':
                this.entity.setupTalentPayeeListUpdateEntity.payee[1].pymtMethodCode = value ? value : null;
                this.entity.setupTalentPayeeListUpdateEntity.payee[1].selectedPymtMethodData = this.getItemData(this.autoDataSource.payeeListPymtMethodList, value, null);
                break;
            case 'payeeListPymtDelivery1':
                this.entity.setupTalentPayeeListUpdateEntity.payee[1].pymtDeliveryCode = value ? value : null;
                this.entity.setupTalentPayeeListUpdateEntity.payee[1].selectedPymtDeliveryData = this.getItemData(this.autoDataSource.payeeListPymtDeliveryList, value, null);
                break;
            case 'payeeList2':
                this.entity.setupTalentPayeeListUpdateEntity.payee[2].payeeListCode = value ? value : null;
                this.entity.setupTalentPayeeListUpdateEntity.payee[2].selectedPayeeListData = this.getItemData(this.autoDataSource.payeeList, value, null);
                this.enableDisableNextButton();
                break;
            case 'payeeListPymtMethod2':
                this.entity.setupTalentPayeeListUpdateEntity.payee[2].pymtMethodCode = value ? value : null;
                this.entity.setupTalentPayeeListUpdateEntity.payee[2].selectedPymtMethodData = this.getItemData(this.autoDataSource.payeeListPymtMethodList, value, null);
                break;
            case 'payeeListPymtDelivery2':
                this.entity.setupTalentPayeeListUpdateEntity.payee[2].pymtDeliveryCode = value ? value : null;
                this.entity.setupTalentPayeeListUpdateEntity.payee[2].selectedPymtDeliveryData = this.getItemData(this.autoDataSource.payeeListPymtDeliveryList, value, null);
                break;
            default: break;
        }
    }

    public onChangeDatepicker(value, source) {
        switch (source) {
            case 'effectiveDate0':
                this.entity.setupTalentPayeeListUpdateEntity.payee[0].effectiveDateSelected = value ? value : null;
                this.entity.setupTalentPayeeListUpdateEntity.payee[0].effectiveDate = value ? this.ConvertToStringDateFormatFullLength(value) : null;
                break;
            case 'effectiveDate1':
                this.entity.setupTalentPayeeListUpdateEntity.payee[1].effectiveDateSelected = value ? value : null;
                this.entity.setupTalentPayeeListUpdateEntity.payee[1].effectiveDate = value ? this.ConvertToStringDateFormatFullLength(value) : null;
                break;
            case 'effectiveDate2':
                this.entity.setupTalentPayeeListUpdateEntity.payee[2].effectiveDateSelected = value ? value : null;
                this.entity.setupTalentPayeeListUpdateEntity.payee[2].effectiveDate = value ? this.ConvertToStringDateFormatFullLength(value) : null;
                break;
            case 'expirationDate0':
                this.entity.setupTalentPayeeListUpdateEntity.payee[0].expirationDateSelected = value ? value : null;
                this.entity.setupTalentPayeeListUpdateEntity.payee[0].expirationDate = value ? this.ConvertToStringDateFormatFullLength(value) : null;
                break;
            case 'expirationDate1':
                this.entity.setupTalentPayeeListUpdateEntity.payee[1].expirationDateSelected = value ? value : null;
                this.entity.setupTalentPayeeListUpdateEntity.payee[1].expirationDate = value ? this.ConvertToStringDateFormatFullLength(value) : null;
                break;
            case 'expirationDate2':
                this.entity.setupTalentPayeeListUpdateEntity.payee[2].expirationDateSelected = value ? value : null;
                this.entity.setupTalentPayeeListUpdateEntity.payee[2].expirationDate = value ? this.ConvertToStringDateFormatFullLength(value) : null;
                break;
            default: break;
        }
    }

    public onClearDatepicker(value, source) {
        switch (source) {
            case 'effectiveDate0':
                this.entity.setupTalentPayeeListUpdateEntity.payee[0].effectiveDateSelected = this.entity.setupTalentPayeeListUpdateEntity.payee[0].effectiveDate = null;
                break;
            case 'effectiveDate1':
                this.entity.setupTalentPayeeListUpdateEntity.payee[1].effectiveDateSelected = this.entity.setupTalentPayeeListUpdateEntity.payee[1].effectiveDate = null;
                break;
            case 'effectiveDate2':
                this.entity.setupTalentPayeeListUpdateEntity.payee[2].effectiveDateSelected = this.entity.setupTalentPayeeListUpdateEntity.payee[2].effectiveDate = null;
                break;
            case 'expirationDate0':
                this.entity.setupTalentPayeeListUpdateEntity.payee[0].expirationDateSelected = this.entity.setupTalentPayeeListUpdateEntity.payee[0].expirationDate = null;
                break;
            case 'expirationDate1':
                this.entity.setupTalentPayeeListUpdateEntity.payee[1].expirationDateSelected = this.entity.setupTalentPayeeListUpdateEntity.payee[1].expirationDate = null;
                break;
            case 'expirationDate2':
                this.entity.setupTalentPayeeListUpdateEntity.payee[2].expirationDateSelected = this.entity.setupTalentPayeeListUpdateEntity.payee[2].expirationDate = null;
                break;
            default: break;
        }
    }

    private getPayeeListUpdateRecord(mode) {
        this.isLoading = true;
        forkJoin([this.service.SearchDataForDetail({ talentMadeForMarketId: this.entity.setupTalentPayeeListUpdateEntity.talentId, pageNumber: this.currentPage, actionType: "GetTalentPayeeList" }, this.controllerName),
        this.autoservice.GetListItemData({ ItemData: this.entity.setupTalentPayeeListUpdateEntity.talentId, itemValue: this.entity.productId }, ApiActionName.GetTalentPayeeList),
        this.autoservice.GetListItemData({ ItemData: "PYMT_METHOD_CD" }, ApiActionName.GetSystemCodeListCommonCode),
        this.autoservice.GetListItemData({ ItemData: "PYMT_DELIVERY" }, ApiActionName.GetSystemCodeListCommonCode)]).subscribe(results => {
            this.autoDataSource.payeeListPymtDeliveryList = results[3].json();
            this.autoDataSource.payeeListPymtMethodList = results[2].json();
            this.autoDataSource.payeeList = results[1].json();
            this.buildPayeeList(results[0], mode);
        }, errData => { this.isLoading = false });
    }

    private buildPayeeList(result, mode) {
        if (result.json().message.status) {
            this.entity.setupTalentPayeeListEntity = result.json().entity.setupTalentPayeeListEntity;
            this.entity.setupTalentPayeeListUpdateEntity.payee = [];
            let rowCount: number;
            if (this.entity.setupTalentPayeeListEntity.length > 0) {
                this.pageCount = this.entity.setupTalentPayeeListEntity[0].totalPages;
                rowCount = this.entity.setupTalentPayeeListEntity.length - 1;
            }
            else {
                this.pageCount = this.currentPage;
                rowCount = 0;
            }
            rowCount < 3 ? this.disableNextButton = true : this.disableNextButton = false;
            let dataRow: number, iRow: number, count: number = 0;
            for (iRow = 1; iRow <= 3; iRow++) {
                this.entity.setupTalentPayeeListUpdateEntity.payee.push({});
                dataRow = iRow - 1;
                let selectedRecord: string = null, selectedPayeeId: string = null;
                if (dataRow <= rowCount && this.entity.setupTalentPayeeListEntity.length > 0) {
                    selectedRecord = this.entity.setupTalentPayeeListEntity[dataRow].payeeStakeholderRoleId.toString();
                    this.autoDataSource.payeeList.forEach((d) => {
                        if (selectedRecord.length > 2 && selectedRecord != "")
                            if (d.sort.toString() == selectedRecord)
                                selectedPayeeId = d.itemValue;
                    });
                    this.entity.setupTalentPayeeListUpdateEntity.payee[count].payeeListCode = selectedPayeeId;
                    this.entity.setupTalentPayeeListUpdateEntity.payee[count].selectedPayeeListData = this.getItemData(this.autoDataSource.payeeList, selectedPayeeId, null);
                    this.entity.setupTalentPayeeListUpdateEntity.payee[count].payeeId = this.entity.setupTalentPayeeListEntity[dataRow].payeeId;
                    if (this.entity.setupTalentPayeeListEntity[dataRow].effectiveDate != "" && this.entity.setupTalentPayeeListEntity[dataRow].effectiveDate != null) {
                        this.entity.setupTalentPayeeListUpdateEntity.payee[count].effectiveDate = this.entity.setupTalentPayeeListEntity[dataRow].effectiveDate;
                        this.entity.setupTalentPayeeListUpdateEntity.payee[count].effectiveDateSelected = this.ConvertToDateFormat(this.entity.setupTalentPayeeListUpdateEntity.payee[count].effectiveDate);
                    }
                    else {
                        this.entity.setupTalentPayeeListUpdateEntity.payee[count].effectiveDateSelected = new Date();
                        this.entity.setupTalentPayeeListUpdateEntity.payee[count].effectiveDate = this.ConvertToStringDateFormatFullLength(this.entity.setupTalentPayeeListUpdateEntity.payee[count].effectiveDateSelected);
                    }
                    this.entity.setupTalentPayeeListUpdateEntity.payee[count].expirationDate = this.entity.setupTalentPayeeListEntity[dataRow].expirationDate;
                    this.entity.setupTalentPayeeListUpdateEntity.payee[count].expirationDateSelected = this.ConvertToDateFormat(this.entity.setupTalentPayeeListUpdateEntity.payee[count].expirationDate);
                    if (this.entity.setupTalentPayeeListEntity[dataRow].allocationPercentage.length > 0 && Number(this.entity.setupTalentPayeeListEntity[dataRow].allocationPercentage) > 0)
                        this.entity.setupTalentPayeeListUpdateEntity.payee[count].pymtPercent = Number(this.entity.setupTalentPayeeListEntity[dataRow].allocationPercentage);
                    else
                        this.entity.setupTalentPayeeListUpdateEntity.payee[count].pymtPercent = 0.0000;
                    selectedRecord = "";
                    this.autoDataSource.payeeListPymtMethodList.forEach((d) => {
                        if (this.entity.setupTalentPayeeListEntity[dataRow].pymtMethodCode == d.itemValue) {
                            selectedRecord = this.entity.setupTalentPayeeListEntity[dataRow].pymtMethodCode;
                        }
                        else if (this.entity.setupTalentPayeeListUpdateEntity.contractCode <= 0 && d.itemData.toUpperCase() == SetupTalentConstant.PymtMethod) {
                            selectedRecord = this.entity.setupTalentPayeeListEntity[dataRow].pymtMethodCode;
                        }
                    });
                    this.entity.setupTalentPayeeListUpdateEntity.payee[count].pymtMethodCode = selectedRecord
                    this.entity.setupTalentPayeeListUpdateEntity.payee[count].selectedPymtMethodData = this.getItemData(this.autoDataSource.payeeListPymtMethodList, selectedRecord, null);
                    selectedRecord = "";
                    this.autoDataSource.payeeListPymtDeliveryList.forEach((d) => {
                        if (this.entity.setupTalentPayeeListEntity[dataRow].pymtDeliveryCode == d.itemValue) {
                            selectedRecord = this.entity.setupTalentPayeeListEntity[dataRow].pymtDeliveryCode;
                        }
                        else if (this.entity.setupTalentPayeeListUpdateEntity.contractCode <= 0 && d.itemData.toUpperCase() == SetupTalentConstant.PymtDelivery) {
                            selectedRecord = this.entity.setupTalentPayeeListEntity[dataRow].pymtDeliveryCode;
                        }
                    });
                    this.entity.setupTalentPayeeListUpdateEntity.payee[count].pymtDeliveryCode = selectedRecord
                    this.entity.setupTalentPayeeListUpdateEntity.payee[count].selectedPymtDeliveryData = this.getItemData(this.autoDataSource.payeeListPymtDeliveryList, selectedRecord, null);
                    this.entity.setupTalentPayeeListUpdateEntity.payee[count].description = this.entity.setupTalentPayeeListEntity[dataRow].description;
                    if (this.entity.setupTalentPayeeListEntity[dataRow].holdPymt == 1)
                        this.entity.setupTalentPayeeListUpdateEntity.payee[count].holdPymtIndicator = this.entity.setupTalentPayeeListUpdateEntity.payee[count].disableHoldPymt = true;
                    else
                        this.entity.setupTalentPayeeListUpdateEntity.payee[count].holdPymtIndicator = this.entity.setupTalentPayeeListUpdateEntity.payee[count].disableHoldPymt = false;
                }
                else {
                    this.entity.setupTalentPayeeListUpdateEntity.payee[count].payeeId = "";
                    this.entity.setupTalentPayeeListUpdateEntity.payee[count].payeeListCode = null;
                    this.entity.setupTalentPayeeListUpdateEntity.payee[count].selectedPayeeListData = null;
                    this.entity.setupTalentPayeeListUpdateEntity.payee[count].effectiveDateSelected = new Date();
                    this.entity.setupTalentPayeeListUpdateEntity.payee[count].effectiveDate = this.ConvertToStringDateFormatFullLength(this.entity.setupTalentPayeeListUpdateEntity.payee[count].effectiveDateSelected);
                    this.entity.setupTalentPayeeListUpdateEntity.payee[count].expirationDate = "";
                    this.entity.setupTalentPayeeListUpdateEntity.payee[count].expirationDateSelected = "";
                    this.entity.setupTalentPayeeListUpdateEntity.payee[count].pymtPercent = 0.0000;
                    this.entity.setupTalentPayeeListUpdateEntity.payee[count].pymtMethodCode = SetupTalentConstant.PymtMethodCode;
                    this.entity.setupTalentPayeeListUpdateEntity.payee[count].selectedPymtMethodData = this.getItemData(this.autoDataSource.payeeListPymtMethodList, this.entity.setupTalentPayeeListUpdateEntity.payee[count].pymtMethodCode, null);
                    this.entity.setupTalentPayeeListUpdateEntity.payee[count].pymtDeliveryCode = SetupTalentConstant.PymtDeliveryCode;
                    this.entity.setupTalentPayeeListUpdateEntity.payee[count].selectedPymtDeliveryData = this.getItemData(this.autoDataSource.payeeListPymtDeliveryList, this.entity.setupTalentPayeeListUpdateEntity.payee[count].pymtDeliveryCode, null);
                    this.entity.setupTalentPayeeListUpdateEntity.payee[count].description = "";
                    this.entity.setupTalentPayeeListUpdateEntity.payee[count].holdPymtIndicator = this.entity.setupTalentPayeeListUpdateEntity.payee[count].disableHoldPymt = false;
                }
                count++;
            }
            if (mode)
                this.postPayeeList(mode);
        }
        else
            this.showMessage(result.json().message.lastUserMessage, UserMessages.showMessageTitle, result.json().message.userMessages);
        this.isLoading = false;
    }

    private postPayeeList(mode) {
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

    public onClickSavePayeeList(mode) {
        for (let i = 0; i < 3; i++) {
            if (this.entity.setupTalentPayeeListUpdateEntity.payee[i].expirationDate || this.entity.setupTalentPayeeListUpdateEntity.payee[i].description) {
                if (!this.entity.setupTalentPayeeListUpdateEntity.payee[i].payeeListCode) {
                    this.showMessage("Please select an item from Payee").subscribe(result => {
                        this.setFocusAfterValidation("Payee" + i);
                    });
                    return;
                }
            }
            if (this.entity.setupTalentPayeeListUpdateEntity.payee[i].effectiveDateSelected && this.entity.setupTalentPayeeListUpdateEntity.payee[i].expirationDateSelected && this.entity.setupTalentPayeeListUpdateEntity.payee[i].expirationDateSelected < this.entity.setupTalentPayeeListUpdateEntity.payee[i].effectiveDateSelected) {
                this.showMessage(UserMessages.ExpirationDateError).subscribe(result => {
                    this.setFocusAfterValidation("ExpirationDate" + i);
                });
                return;
            }
            if (this.entity.setupTalentPayeeListUpdateEntity.payee[i].effectiveDateSelected && !this.isValidDateRange("Effective Date", this.entity.setupTalentPayeeListUpdateEntity.payee[i].effectiveDateSelected))
                return;
            if (this.entity.setupTalentPayeeListUpdateEntity.payee[i].expirationDateSelected && !this.isValidDateRange("Expiration Date", this.entity.setupTalentPayeeListUpdateEntity.payee[i].expirationDateSelected))
                return;
            if (!this.validateDate(this.entity.setupTalentPayeeListUpdateEntity.payee[i].expirationDate)) {
                if (this.entity.setupTalentPayeeListUpdateEntity.payee[i].expirationDate == Formats.DatePlaceHolder)
                    this.entity.setupTalentPayeeListUpdateEntity.payee[i].expirationDate = null;
                else {
                    this.showMessage("Invalid Expiration Date").subscribe(result => {
                        this.setFocusAfterValidation("ExpirationDate" + i);
                    });
                    return;
                }
            }
            if (!this.numberRangeValidationWithFocus(this.entity.setupTalentPayeeListUpdateEntity.payee[i].pymtPercent, 0.0000, 100.0000, 'Payment Percent should range only between 0.00 and 100.00', "pymtPercent" + i))
                return false;
        }
        this.isLoading = true;
        this.getMinRowsString();
        this.entity.actionType = "UpdatePayeeList";
        this.entity.setupTalentPayeeListUpdateEntity.contractVersionId = this.entity.setupTalentPayeeListUpdateEntity.contractCode;
        this.entity.setupTalentPayeeListUpdateEntity.talentMadeForMarketId = this.entity.setupTalentPayeeListUpdateEntity.talentId;
        if (mode == 'Save') {
            this.service.InsertUpdateData(this.entity, this.controllerName).subscribe(result => {
                this.message = result.json();
                if (this.message.status) {
                    this.message.primaryKey = "UpdatePayeeList";
                    this.message.outParam = { talentMadeForMarketId: this.entity.setupTalentPayeeListUpdateEntity.talentId };
                    this.onSaveSuccess.emit(this.message);
                }
                else
                    this.showMessage(this.message.lastUserMessage, UserMessages.showMessageTitle, this.message.userMessages);
                this.isLoading = false;
            },
                function (error) { this.isLoading = false; });
        }
        else
            return true;
    }

    private getMinRowsString() {
        this.entity.setupTalentPayeeListUpdateEntity.minRowsString = "";
        for (let i = 0; i < 3; i++) {
            var payeeId = this.entity.setupTalentPayeeListUpdateEntity.payee[i].payeeId ? this.entity.setupTalentPayeeListUpdateEntity.payee[i].payeeId.toString() : '';
            var payeeStakeholderRoleId = this.entity.setupTalentPayeeListUpdateEntity.payee[i].payeeListCode;
            var effectiveDate = ((this.entity.setupTalentPayeeListUpdateEntity.payee[i].effectiveDate == null || this.entity.setupTalentPayeeListUpdateEntity.payee[i].effectiveDate == '') ? "" : this.convertDateToYYYYMMDDFormat(this.entity.setupTalentPayeeListUpdateEntity.payee[i].effectiveDateSelected, '-'));
            var expirationDate = ((this.entity.setupTalentPayeeListUpdateEntity.payee[i].expirationDate == null || this.entity.setupTalentPayeeListUpdateEntity.payee[i].expirationDate == '') ? "" : this.convertDateToYYYYMMDDFormat(this.entity.setupTalentPayeeListUpdateEntity.payee[i].expirationDateSelected, '-'));
            var allocationPercentage = this.entity.setupTalentPayeeListUpdateEntity.payee[i].pymtPercent.toFixed(4);
            var pymtMethodCode = this.entity.setupTalentPayeeListUpdateEntity.payee[i].pymtMethodCode;
            var pymtDeliveryCode = this.entity.setupTalentPayeeListUpdateEntity.payee[i].pymtDeliveryCode;
            var description = this.entity.setupTalentPayeeListUpdateEntity.payee[i].description == null ? "" : this.entity.setupTalentPayeeListUpdateEntity.payee[i].description;
            var rowString, pymtHeldIndicator;
            if (allocationPercentage == null || allocationPercentage == "")
                allocationPercentage = "0.0000";
            (payeeStakeholderRoleId != null && payeeStakeholderRoleId != "") ? rowString = payeeStakeholderRoleId : rowString = "";
            if (rowString.length > 0 && rowString != "") {
                var tildePosition = rowString.indexOf('~');
                var questionmarkPosition = rowString.indexOf('?');
                var dollarPosition = rowString.indexOf('$');
                var legacyId = rowString.slice(0, questionmarkPosition);
                var payeeTypeCode = rowString.slice(questionmarkPosition + 1, tildePosition);
                var payeeStakeholderRoleId = rowString.slice(tildePosition + 1, dollarPosition);
                var pymtHeldStatus = rowString.slice(0, dollarPosition + 1);
            }
            else {
                legacyId = ""
                payeeTypeCode = ""
                payeeStakeholderRoleId = ""
                pymtHeldStatus = ""
            }
            this.entity.setupTalentPayeeListUpdateEntity.payee[i].holdPymtIndicator == true ? pymtHeldIndicator = "1" : pymtHeldIndicator = "0";
            if (payeeId.length > 0 || (payeeStakeholderRoleId != null && payeeStakeholderRoleId != ""))
                this.entity.setupTalentPayeeListUpdateEntity.minRowsString = this.entity.setupTalentPayeeListUpdateEntity.minRowsString + payeeId + "~" + payeeStakeholderRoleId + "~" + legacyId + "~" + payeeTypeCode + "~" + effectiveDate + "~" + expirationDate + "~" + allocationPercentage + "~" + pymtMethodCode + "~" + pymtDeliveryCode + "~" + pymtHeldIndicator + "~" + description + "|";
        }
    }

    public checkFormValidPayeeList() {
        if (this.entity.setupTalentPayeeListUpdateEntity.payee.length > 0)
            for (let i = 0; i < 3; i++) {
                if (this.entity.setupTalentPayeeListUpdateEntity.payee[i].payeeListCode)
                    var result = (!this.entity.setupTalentPayeeListUpdateEntity.payee[i].effectiveDateSelected || (this.entity.setupTalentPayeeListUpdateEntity.payee[i].pymtPercent != null ? !this.entity.setupTalentPayeeListUpdateEntity.payee[i].pymtPercent.toString() : true)
                        || !this.entity.setupTalentPayeeListUpdateEntity.payee[i].pymtMethodCode || !this.entity.setupTalentPayeeListUpdateEntity.payee[i].pymtDeliveryCode || this.disableSaveButton);
                if (result == true)
                    return true;
            }
        return false;
    }

    public onClickPreviousNextPayee(mode) {
        this.isLoading = true;
        mode == 'Previous' ? this.currentPage-- : this.currentPage++;
        this.getPayeeListUpdateRecord(mode);
    }

    private enableDisableNextButton() {
        for (let i = 0; i < 3; i++) {
            var blankRowIndicator = "no";
            if (!this.entity.setupTalentPayeeListUpdateEntity.payee[i].payeeListCode && this.entity.setupTalentPayeeListUpdateEntity.payee[i].payeeId.length == 0) {
                blankRowIndicator = "yes";
                this.disableNextButton = true;
                break;
            }
        }
        if (blankRowIndicator == "no")
            this.disableNextButton = false;
    }

    public onClickPayeeUpdate() {
        if (this.onClickSavePayeeList('Update')) {
            this.service.InsertUpdateData(this.entity, this.controllerName).subscribe(result => {
                this.message = result.json();
                if (this.message.status)
                    this.getPayeeListUpdateRecord(null);
                else
                    this.showMessage(this.message.lastUserMessage, UserMessages.showMessageTitle, this.message.userMessages);
                this.isLoading = false;
            },
                function (error) { this.isLoading = false; });
        }
    }

    public onClickPreviousNextTalent(mode, event) {
        if (this.onClickSavePayeeList('Update')) {
            this.service.InsertUpdateData(this.entity, this.controllerName).subscribe(result => {
                this.message = result.json();
                if (this.message.status)
                    this.onchangeTalent.emit(mode);
                else
                    this.showMessage(this.message.lastUserMessage, UserMessages.showMessageTitle, this.message.userMessages);
                this.isLoading = false;
            },
                function (error) { this.isLoading = false; });
        }
        event.currentTarget.closest(".kendo-panel").querySelector(".kendo-panel-body").scrollTop = 0;
    }

    public closeChild() {
        this.onclickCancel.emit();
    }
}

class Entity {
    setupTalentPayeeListUpdateEntity: SetupTalentPayeeListEntity = new SetupTalentPayeeListEntity();
}

class SetupTalentPayeeListEntity {
    payee: any[] = [];
}

class AutoDataSource {
    payeeListPymtMethodList: Array<ItemData>;
    payeeListPymtDeliveryList: Array<ItemData>;
    payeeList: Array<ItemDataWithSort>;
}