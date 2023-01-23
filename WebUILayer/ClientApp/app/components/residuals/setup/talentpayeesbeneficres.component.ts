import { Component, ViewContainerRef, Router, NgZone, ViewChild } from '../../angular.component';
import { BaseComponent, ItemDataInteger, } from '../../common/base.component';
import { ParisDBService, AuthenticationService, AutocompleteService } from '../../../../providers/providers.component';
import { GlobalSettings } from '../../../config/global-settings';
import { ToastsManager, ToastOptions } from 'ng2-toastr/ng2-toastr';
import { DialogService } from "../../kendo.component";
import { forkJoin } from 'rxjs/observable/forkJoin';
import { ApiActionName, UserMessages, Formats } from '../../common/constants';

@Component({
    selector: 'talentpayeesbeneficres',
    templateUrl: './talentpayeesbeneficres.component.html',
    host: { '(window:resize)': 'onWindowResize($event)' },
})

export class TalentPayeesBeneficResComponent extends BaseComponent {
    public pymtDeliveryList: Array<ItemDataInteger>;
    public pymtMethodList: Array<ItemDataInteger>;
    public payeeList: Array<ItemDataInteger>;
    public selectedProduct: any;
    public amtFieldsIds: any = [5];
    @ViewChild("allocationPercentage") allocationPercentage: any;

    constructor(public _router: Router, public aservice: AuthenticationService, public _message: DialogService, public toastr: ToastsManager, public vcr: ViewContainerRef, public zone: NgZone, public toastrOptions: ToastOptions, private globalSettings: GlobalSettings, public service: ParisDBService, private autoservice: AutocompleteService) {
        super(_router, aservice, _message, toastr, vcr, toastrOptions, service);
        this.isLoading = true;
        this.entity = new Entity();
    }

    ngOnInit() {
        this.setWindowAccessId(this.globalSettings);
        this.SetSpliterHeight(window.innerHeight);
        this.windowCurrentHeight = window.innerHeight;
        this.selectedProduct = localStorage.getItem("selectedProduct") ? JSON.parse(localStorage.getItem("selectedProduct")) : null;
        this.searchModel = localStorage.getItem("setupTalentPayeeBeneficMetaData") ? JSON.parse(localStorage.getItem("setupTalentPayeeBeneficMetaData")) : null;
        this.fillAutocomplete();
    }

    ngDoCheck() {
        this.SetSpliterHeight(window.innerHeight - this.naturalSrce);
        this.windowCurrentHeight = window.innerHeight;
        this.config.height = this.setGridViewHeight(50);
    }

    private fillAutocomplete() {
        forkJoin([this.service.SearchData({ talentMadeForMarketId: this.searchModel.talentMadeForMarketId }, this.controllerName),
        this.autoservice.GetListItemData({ ItemData: "PYMT_DELIVERY" }, ApiActionName.GetSystemCodeListCommonCode),
        this.autoservice.GetListItemData({ ItemData: "PYMT_METHOD_CD" }, ApiActionName.GetSystemCodeListCommonCode),
        this.autoservice.GetListItemData({ ItemData: this.searchModel.talentStakeholderRoleId, ItemValue: this.searchModel.productId }, ApiActionName.GetPayeeList)]
        ).subscribe(results => {
            this.bindGrid(results[0]);
            this.pymtDeliveryList = results[1].json();
            this.pymtMethodList = results[2].json();
            this.payeeList = results[3].json();
            this.isLoading = false;
        }, errData => { this.isLoading = false });
    }

    public preLoadGridData() {
        if (this.GridResult && this.maskInd === 'true') {
            this.GridResult.forEach(item => {
                item.ssnId = this.maskSSN(item.ssnId);
            });
        }
    }

    public postonSelectGridRow(e) {
        this.postSelectGridRow(e);
    }

    public postonDoubleClickGridRow(e) {
        this.postSelectGridRow(e);
    }

    private postSelectGridRow(e) {
        this.searchModel.payeeStakeholderRoleId = this.entity.payeeStakeholderRoleId;
        this.getGridSelectedRecord({ payeeId: this.entity.payeeId, actionType: "PayeeBeneficDetail" });
    }

    public postSelectedRecord() {
        this.searchModel.allocationPercentage = this.entity.allocationPercentage;
        this.entity.productId = this.searchModel.productId;
        this.entity.talentMadeForMarketId = this.searchModel.talentMadeForMarketId;
        this.entity.guildStakeholderRoleId = this.searchModel.guildStakeholderRoleId;
        this.entity.payeeStakeholderRoleId = this.searchModel.payeeStakeholderRoleId;
        this.entity.selectedPayeeData = this.getItemData(this.payeeList, this.entity.payeeId, null);
        this.entity.selectedPymtDeliveryData = this.getItemData(this.pymtDeliveryList, this.entity.pymtDeliveryCode, null);
        this.entity.selectedPymtMethodData = this.getItemData(this.pymtMethodList, this.entity.pymtMethodCode, null);
        this.entity.payeeEffectiveDate = this.ConvertToDateFormat(this.entity.payeeEffectiveDate);
        this.entity.payeeExpirationDate = this.ConvertToDateFormat(this.entity.payeeExpirationDate);
        this.entity.payeeEffectiveDateFormatted = this.entity.payeeEffectiveDate ? this.ConvertToStringDateFormatFullLength(this.entity.payeeEffectiveDate) : null;
        this.entity.payeeExpirationDateFormatted = this.entity.payeeExpirationDate ? this.ConvertToStringDateFormatFullLength(this.entity.payeeExpirationDate) : null;
    }

    public onChangeAutoComplete(value, source) {
        switch (source) {
            case 'payeeList':
                this.entity.payeeId = value ? value : null;
                this.entity.selectedPayeeData = this.getItemData(this.payeeList, value, null);
                break;
            case 'pymtMethodList':
                this.entity.pymtMethodCode = value ? value : null;
                this.entity.selectedPymtMethodData = this.getItemData(this.pymtMethodList, value, null);
                break;
            case 'pymtDeliveryList':
                this.entity.pymtDeliveryCode = value ? value : null;
                this.entity.selectedPymtDeliveryData = this.getItemData(this.pymtDeliveryList, value, null);
                break;
            default: break;
        }
    }

    public onClearDatepicker(value, source) {
        switch (source) {
            case 'payeeEffectiveDate':
                this.entity.payeeEffectiveDate = this.entity.payeeEffectiveDateFormatted = null;
                break;
            case 'payeeExpirationDate':
                this.entity.payeeExpirationDate = this.entity.payeeExpirationDateFormatted = null;
                break;
            default: break;
        }
    }

    public onChangeDatepicker(value, source) {
        switch (source) {
            case 'payeeEffectiveDate':
                this.entity.payeeEffectiveDate = value ? value : null;
                this.entity.payeeEffectiveDateFormatted = value ? this.ConvertToStringDateFormatFullLength(value) : null;
                break;
            case 'payeeExpirationDate':
                this.entity.payeeExpirationDate = value ? value : null;
                this.entity.payeeExpirationDateFormatted = value ? this.ConvertToStringDateFormatFullLength(value) : null;
                break;
            default: break;
        }
    }

    public onClickBack() {
        this.globalSettings.currentScreen.routelink = "/residuals/setup/talent";
        this.navigateToParentChildPage(this.globalSettings, this.zone);
    }

    public onClickSave() {
        if (this.entity.payeeEffectiveDate && this.entity.payeeExpirationDate && this.entity.payeeExpirationDate < this.entity.payeeEffectiveDate) {
            this.showMessage(UserMessages.ExpirationDateError).subscribe(result => {
                this.setFocusAfterValidation("ExpirationDate");
            });
            return;
        }
        if (this.entity.payeeEffectiveDate && !this.isValidDateRange("Effective Date", this.entity.payeeEffectiveDate))
            return;
        if (this.entity.payeeExpirationDate && !this.isValidDateRange("Expiration Date", this.entity.payeeExpirationDate))
            return;
        if (!this.validateDate(this.entity.payeeExpirationDateFormatted)) {
            if (this.entity.payeeExpirationDateFormatted == Formats.DatePlaceHolder)
                this.entity.payeeExpirationDateFormatted = null;
            else {
                this.showMessage("Invalid Expiration Date").subscribe(result => {
                    this.setFocusAfterValidation("payeeExpirationDate");
                });
                return;
            }
        }
        if (!this.numberRangeValidationWithFocus(this.entity.allocationPercentage, 0.00, 100.00, 'Percent should range only between 0 and 100', "allocationPercentage"))
            return false;
        if (this.searchModel.calledFrom == 'SetupTalent') {
            if (this.mode == "Edit" && this.entity.totalPercentageEntity) {
                var totalPercentage = this.entity.totalPercentageEntity.allocationPercentage ? this.entity.totalPercentageEntity.allocationPercentage * 100 : null;
                if (totalPercentage == null)
                    totalPercentage = 0;
                var existingPercentage = this.searchModel.allocationPercentage;
                if (existingPercentage == null)
                    existingPercentage = 0;
                var allowablePct = 100 - (totalPercentage - existingPercentage);
                if (this.entity.allocationPercentage > allowablePct) {
                    this.showMessage("Maximum of " + allowablePct.toFixed(2) + "% is allowed for this talent not to exceed 100%.").subscribe(result => {
                        this.setFocusAfterValidation("allocationPercentage");
                    });
                    return;
                }
            }
        }
        this.onClickSaveRecord(this.entity);
    }

    public postclickUpdateRecord() {
        this.isLoading = true;
        this.service.SearchDataForDetail({ talentMadeForMarketId: this.searchModel.talentMadeForMarketId, guildStakeholderRoleId: this.searchModel.guildStakeholderRoleId, actionType: "PayeeBeneficTotalPercentage" }, this.controllerName).subscribe(results => {
            if (results.json().message.status)
                this.entity.totalPercentageEntity = results.json().entity;
            else
                this.showMessage(results.json().message.lastUserMessage, UserMessages.showMessageTitle, results.json().message.userMessages);
            this.isLoading = false;
        }, function (error) { this.isLoading = false; });
        setTimeout(() => {
            if (this.allocationPercentage)
                this.allocationPercentage.numericInput.nativeElement.setAttribute('maxlength', 6);
        });
    }

    public closeChild() {
        this.close();
        if (this.selectedRow)
            this.onSelectGridRow(this.selectedRow);
    }

    public postInsertUpdateGrid() {
        this.fillAutocomplete();
    }

    public postonDeleteGridRow() {
        this.fillAutocomplete();
    }

    GridModel = [
        { field: 'loanOut', title: 'Loan Out / Beneficiary Name', width: 150, filterable: true },
        { field: 'commonCode', title: 'Role', width: 100, filterable: true, },
        { field: 'legacyId1', title: 'Payment System Id', width: 100, filterable: true, },
        { field: 'type', title: 'Type', width: 80, filterable: true, },
        { field: 'ssnId', title: 'SSN / TaxId', width: 90, filterable: true, },
        { field: 'allocationPercentage', title: 'Pct of Payment', width: 90, filterable: true, format: "#,0.00;(#,0.00)", filter: 'numeric' },
        { field: 'holdPymt', title: 'Hold Payment', width: 50, filterable: true, },
        { field: 'description', title: 'Description', width: 120, filterable: true, },
        { field: 'vendorId', title: 'Vendor Id', width: 70, filterable: true, },
        { field: 'employeeId', title: 'Empl Id', width: 70, filterable: true, },
        { field: 'employeeClass', title: 'Empl Class', width: 70, filterable: true, },
        { field: 'employeeRecord', title: 'Empl Rcd', width: 70, filterable: true, }]
}

class Entity { }