import { Component, ViewContainerRef, Router, NgZone, Renderer2, ViewChild } from '../../angular.component';
import { BaseComponent, ItemData } from '../../common/base.component';
import { ParisDBService, AuthenticationService, AutocompleteService } from '../../../../providers/providers.component';
import { GlobalSettings } from '../../../config/global-settings';
import { ToastsManager, ToastOptions } from 'ng2-toastr/ng2-toastr';
import { DialogService, GridDataResult } from "../../kendo.component";
import { UserMessages, Formats, ApiActionName, ResidualsSetupTalentlookup } from "../../common/constants";
import { forkJoin } from "rxjs/observable/forkJoin";

@Component({
    selector: 'setup-talentlookup-productlist-payeeupdate',
    templateUrl: './talentlookupproductlistpayeeupdate.component.html',
    host: { '(window:resize)': 'onWindowResize($event)' }
})
export class SetupTalentLookupProductListPayeeUpdateComponent extends BaseComponent {
    public payeeList: Array<ItemData>;
    public pymtMethodList: Array<ItemData>;
    public pymtDeliveryList: Array<ItemData>;
    public customGridResult: any[];
    public customGridData: GridDataResult;
    @ViewChild("pymtpct") pymtpct: any;

    constructor(public _router: Router, public aservice: AuthenticationService, public _message: DialogService, public toastr: ToastsManager, public vcr: ViewContainerRef, public toastrOptions: ToastOptions, private globalSettings: GlobalSettings, public service: ParisDBService, public zone: NgZone, private autoservice: AutocompleteService, private renderer: Renderer2) {
        super(_router, aservice, _message, toastr, vcr, toastrOptions, service);
        this.entity = new Entity();
        this.isLoading = true;
        this.searchModel = {};
        this.customGridConfig = this.cloneGridConfig();
        this.customGridConfig.height = 300;
    }

    ngOnInit() {
        this.setWindowAccessId(this.globalSettings);
        this.SetSpliterHeight(window.innerHeight);
        this.windowCurrentHeight = window.innerHeight;
        this.searchModel = localStorage.getItem("selectedStakeholder") ? JSON.parse(localStorage.getItem("selectedStakeholder")) : null;
        forkJoin([this.autoservice.GetListItemData({ ItemData: this.searchModel.stakeholderId, ItemValue: this.searchModel.stakeholderRoleId }, ApiActionName.GetPayeeLookupList),
        this.autoservice.GetListItemData({ ItemData: "PYMT_METHOD_CD" }, ApiActionName.GetSystemCodeListCommonCode),
        this.autoservice.GetListItemData({ ItemData: "PYMT_DELIVERY" }, ApiActionName.GetSystemCodeListCommonCode),
        ]).subscribe(results => {
            this.payeeList = results[0].json();
            this.pymtMethodList = results[1].json();
            this.pymtDeliveryList = results[2].json();
            this.getGridData(this.searchModel);
        }, errData => { this.isLoading = false });
    }

    ngDoCheck() {
        this.zone.runOutsideAngular(() => {
            this.SetSpliterHeight(window.innerHeight);
            this.config.height = this.setGridViewHeight(50);
            if (this.searchModel.showErrorGrid)
                this.resizeFlyOffSearch(70, this.renderer);
        });
    }

    public onClickBack() {
        this.globalSettings.currentScreen.routelink = "/residuals/setup/talentlookup-product-list";
        this.navigateToParentChildPage(this.globalSettings, this.zone);
    }

    public onClickSave() {
        if (!this.validateDate(this.entity.effectiveDateFormatted)) {
            if (this.entity.effectiveDateFormatted == Formats.DatePlaceHolder)
                this.entity.effectiveDateFormatted = null;
            else {
                this.showMessage("Invalid Effective Date").subscribe(result => {
                    this.setFocusAfterValidation("effectiveDate");
                });
                return;
            }
        }
        if (!this.validateDate(this.entity.expirationDateFormatted)) {
            if (this.entity.expirationDateFormatted == Formats.DatePlaceHolder)
                this.entity.expirationDateFormatted = null;
            else {
                this.showMessage("Invalid Expiration Date").subscribe(result => {
                    this.setFocusAfterValidation("expirationDate");
                });
                return;
            }
        }
        if (this.entity.effectiveDate && this.entity.expirationDate && this.entity.effectiveDate > this.entity.expirationDate) {
            this.showMessage("Expiration Date should be greater than or equal to Effective Date").subscribe(result => {
                this.setFocusAfterValidation("expirationDate");
            });
            return;
        }
        if (!this.numberRangeValidationWithFocus(this.entity.allocationPercent, 0.00, 100.00, 'Percent should range only between 0 and 100', "pymtpct"))
            return false;
        this.insertUpdateDetails();
    }

    private insertUpdateDetails() {
        this.entity.stakeholderId = this.searchModel.stakeholderId;
        this.entity.stakeholderRoleId = this.searchModel.stakeholderRoleId;
        this.entity.productString = this.searchModel.productString;
        this.entity.payeeString = this.mode == UserMessages.PageModeEdit ? this.selectedRow.dataItem.payeeString : "";
        this.disableSaveButton = true;
        this.isLoading = true;
        this.service.InsertUpdateData(this.entity, this.controllerName).subscribe(result => {
            this.message = result.json();
            this.disableSaveButton = false;
            if (this.message.status) {
                this.customGridResult = this.message.outParam;
                this.customGridResult = this.customGridResult.map((i, index) => { i.myIndex = index + 1; return i; });
                this.customGridData = this.loadDataCustom(this.customGridResult);
                this.searchModel.showErrorGrid = true;
            }
            else
                this.showMessage(this.message.lastUserMessage, UserMessages.showMessageTitle, this.message.userMessages);
            this.isLoading = false;
        }, function (error) { this.isLoading = false });
    }

    public closeDialog() {
        this.searchModel.showErrorGrid = false;
        this.close();
        this.getGridData(this.searchModel);
    }

    public closeChild() {
        this.close();
        if (this.selectedRow)
            this.onSelectGridRow(this.selectedRow);
    }

    public onChangeDate(value, source) {
        switch (source) {
            case "effectiveDate":
                this.entity.effectiveDate = value;
                this.entity.effectiveDateFormatted = value ? this.ConvertToStringDateFormatFullLength(value) : null;
                break;
            case "expirationDate":
                this.entity.expirationDate = value;
                this.entity.expirationDateFormatted = value ? this.ConvertToStringDateFormatFullLength(value) : null;
                break;
            default: break;
        }
    }

    public onClearDate(source) {
        switch (source) {
            case "effectiveDate":
                this.entity.effectiveDate = this.entity.effectiveDateFormatted = null;
                break;
            case "expirationDate":
                this.entity.expirationDate = this.entity.expirationDateFormatted = null;
                break;
            default: break;
        }
    }

    public onChangeAutoComplete(value, source) {
        switch (source) {
            case "payee":
                this.entity.selectedPayee = this.getItemData(this.payeeList, value, null);
                this.entity.payeeCode = value;
                break;
            case "pymtMethod":
                this.entity.selectedPymtMethod = this.getItemData(this.pymtMethodList, value, null);
                this.entity.pymtMethodCode = value;
                break;
            case "pymtDelivery":
                this.entity.selectedPymtDelivery = this.getItemData(this.pymtDeliveryList, value, null);
                this.entity.pymtDeliveryCode = value;
                break;
            default: break;
        }
    }

    public postonSelectGridRow(e) {
        this.getGridSelectedRecord({ ProductString: this.searchModel.productString, PayeeId: e.dataItem.payeeId });
    }

    public postSelectedRecord() {
        this.entity.talentName = "Primary Payee - " + this.entity.talentName;
        this.entity.disableAllocation = this.entity.percentIndicator == "1" ? true : false;
        if (this.entity.percentIndicator == "1")
            this.showMessage("Current Payee percentages are not equal");
    }

    public onClickAdd() {
        this.entity = new Entity();
        this.entity.effectiveDateFormatted = this.ConvertToStringDateFormatFullLength(this.entity.effectiveDate);
        this.onChangeAutoComplete(this.entity.pymtMethodCode, "pymtMethod");
        this.onChangeAutoComplete(this.entity.pymtDeliveryCode, "pymtDelivery");
        this.onClickAddRecord();
    }

    public postclickAddRecord() {
        setTimeout(() => {
            if (this.pymtpct)
                this.pymtpct.numericInput.nativeElement.setAttribute('maxlength', 6);
        });
    }

    public postclickUpdateRecord() {
        setTimeout(() => {
            if (this.pymtpct)
                this.pymtpct.numericInput.nativeElement.setAttribute('maxlength', 6);
        });
    }

    public preLoadGridData() {
        if (this.GridResult && this.maskInd === 'true') {
            this.GridResult.forEach(item => {
                item.taxId = this.maskTaxId(item.taxId);
            });
        }
    }

    GridModel = [{ field: 'fullName', title: 'Payee', width: 500, filterable: true },
    { field: 'taxId', title: 'SSN / Tax Id', width: 420, filterable: true, filter: "numeric", format: "{0:d}" }];

    CustomGridModelEdit = [{ field: 'productTitle', title: 'Product', width: 300, filterable: true },
    { field: 'errorStatus', title: 'Update Status', width: 300, filterable: true }];

    CustomGridModelAdd = [{ field: 'productTitle', title: 'Product', width: 300, filterable: true },
    { field: 'guildName', title: 'Guild', width: 300, filterable: true },
    { field: 'errorStatus', title: 'Update Status', width: 300, filterable: true }];
}

class Entity {
    effectiveDate: Date = new Date();
    pymtMethodCode: number = ResidualsSetupTalentlookup.pymtMethodCode;
    pymtDeliveryCode: number = ResidualsSetupTalentlookup.pymtDeliveryCode;
    allocationPercent: number = ResidualsSetupTalentlookup.allocationPercent;
}