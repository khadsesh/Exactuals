import { Component, ViewContainerRef, NgZone, Router, ViewChild } from '../../angular.component';
import { DialogService } from '../../kendo.component';
import { BaseComponent, ItemData, ItemDataComplex } from '../../common/base.component';
import { ParisDBService, AuthenticationService, AutocompleteService } from '../../../../providers/providers.component';
import { GlobalSettings } from '../../../config/global-settings';
import { ToastsManager, ToastOptions } from 'ng2-toastr/ng2-toastr';
import { ApiActionName } from '../../common/constants';
import { forkJoin } from "rxjs/observable/forkJoin";

@Component({
    selector: 'payment-lettertemplates',
    templateUrl: './lettertemplates.component.html',
    host: { '(window:resize)': 'onWindowResize($event)' }
})

export class PaymentLetterTemplatesComponent extends BaseComponent {
    private autoDataSource: AutoDataSource;

    readonly maintainClausesUrl: string = "/participation/payment-lettertemplates-maintainclauses";
    private paymentPreviewEntityList: Array<PymtPreviewEntity>;
    private paymentPreviewEntity: PymtPreviewEntity;
    @ViewChild('pdf') pdf;

    constructor(public _router: Router, public aservice: AuthenticationService, public _message: DialogService, public toastr: ToastsManager, public vcr: ViewContainerRef, public toastrOptions: ToastOptions, private globalSettings: GlobalSettings, public service: ParisDBService, private zone: NgZone, public autoService: AutocompleteService) {
        super(_router, aservice, _message, toastr, vcr, toastrOptions, service);
        this.entity = new Entity();
        this.autoDataSource = new AutoDataSource();
        this.isLoading = true;
    }

    ngOnInit() {
        this.setWindowAccessId(this.globalSettings);
        this.SetSpliterHeight(window.innerHeight);
        this.fillAutoComplete();       
    }

    ngDoCheck() {
        this.config.height = this.setGridViewHeight(50);
    }

    private fillAutoComplete() {
        forkJoin([this.service.SearchData({}, this.controllerName),
        this.autoService.GetListItemData({ ItemData: "LOGO" }, "GetSystemCodeListCommonCode"),
        this.autoService.GetListItemData({ ItemData: "SALUTATION", Sort: "1" }, "GetComplexSystemCodeList"),
        this.autoService.GetListItemData({ ItemData: "CLOSING", Sort: "1" }, "GetComplexSystemCodeList"),
        this.autoService.GetListItemData({ ItemData: "financial_status" }, "GetSystemCodeListCommonCode"),
        this.autoService.GetListItemData({ ItemData: "pymt_method_cd" }, "GetSystemCodeListCommonCode"),
        this.autoService.GetListItemData({ ItemData: "DEAL_TYPE" }, "GetSystemCodeListCommonCode"),
        this.autoService.GetListItemData({}, "GetPymtSignatureList"),]).subscribe(results => {
            this.bindGrid(results[0]);
            this.autoDataSource.logoTypeData = results[1].json();
            this.autoDataSource.salutationTypeData = results[2].json();
            this.autoDataSource.closingTypeData = results[3].json();
            this.autoDataSource.financialPayTypeData = results[4].json();
            this.autoDataSource.paymentMethodTypeData = results[5].json();
            this.autoDataSource.dealTypeData = results[6].json();
            this.autoDataSource.signatureTypeData = results[7].json();
            this.isLoading = false;
        }, errData => { this.isLoading = false });        
    }

    public postonSelectGridRow(e) {
        this.handleGridRowSelect(e);
    }

    public postonDoubleClickGridRow(e) {
        this.handleGridRowSelect(e);
    }

    private handleGridRowSelect(e) {
        let paymentData = ({
            templateId: e.dataItem.id, logo: e.dataItem.logo, salutation: e.dataItem.salutation, closing: e.dataItem.closing, signature: e.dataItem.signature, template: e.dataItem.template
        })
        localStorage.setItem('SelectedPaymentData', JSON.stringify(paymentData));
        this.getGridSelectedRecord({ Id: e.dataItem.id });
    }

    public postSelectedRecord() {
        this.entity.logo = this.getItemData(this.autoDataSource.logoTypeData, this.entity.logoCode, null);
        this.entity.salutation = this.getItemData(this.autoDataSource.salutationTypeData, this.entity.salutationCode.toString());
        this.entity.closing = this.getItemData(this.autoDataSource.closingTypeData, this.entity.closingCode.toString());
        this.entity.signature = this.getItemData(this.autoDataSource.signatureTypeData, this.entity.userId, null);
        this.entity.financialPay = this.getItemData(this.autoDataSource.financialPayTypeData, this.entity.financialPayCode, null);
        this.entity.paymentMethod = this.getItemData(this.autoDataSource.paymentMethodTypeData, this.entity.paymentMethodCode, null);
        this.entity.dealType = this.getItemData(this.autoDataSource.dealTypeData, this.entity.dealTypeCode, null);
        this.getLetterPreview();
    }

    private onClickAdd() {
        this.entity = new Entity();
        this.onClickAddRecord();
    }

    private onClickSave() {
        this.onClickSaveRecord(this.entity);
    }

    public postInsertUpdateGrid() {
        this.getGridData({});
    }

    public postonDeleteGridRow() {
        this.getGridData({});
    }

    private onLogoChange(value) {
        this.entity.logoCode = value ? value : null;
        this.entity.logo = this.getItemData(this.autoDataSource.logoTypeData, value, null);
    }

    private onSalutationChange(value) {
        this.entity.salutationCode = value ? value : null;
        this.entity.salutation = this.getItemData(this.autoDataSource.salutationTypeData, value, null);
    }

    private onClosingChange(value) {
        this.entity.closingCode = value ? value : null;
        this.entity.closing = this.getItemData(this.autoDataSource.closingTypeData, value, null);
    }

    private onSignatureChange(value) {
        this.entity.userId = value ? value : null;
        this.entity.signature = this.getItemData(this.autoDataSource.signatureTypeData, value, null);
    }

    private onFinancialPayChange(value) {
        this.entity.financialPayCode = value ? value : null;
        this.entity.financialPay = this.getItemData(this.autoDataSource.financialPayTypeData, value, null);
    }

    private onPaymentMethodChange(value) {
        this.entity.paymentMethodCode = value ? value : null;
        this.entity.paymentMethod = this.getItemData(this.autoDataSource.paymentMethodTypeData, value, null);
    }

    private onDealTypeChange(value) {
        this.entity.dealTypeCode = value ? value : null;
        this.entity.dealType = this.getItemData(this.autoDataSource.dealTypeData, value, null);
    }


    private onClickListClauses() {
        if (this.selectedRow) {
            this.globalSettings.currentScreen.routelink = "/participation/payment-lettertemplates-listclauses";
            this.navigateToParentChildPage(this.globalSettings, this.zone);
            this.isLoading = false;
        }
        else {
            this.showMessage("Please select a Letter Template");
        }
    }

    private onClickMaintainClauses() {
        this.globalSettings.currentScreen.routelink = this.maintainClausesUrl;
        this.navigateToParentChildPage(this.globalSettings, this.zone);
        this.isLoading = false;
    }

    private onClickPreview() {
        if (this.selectedRow)
            this.pdf.saveAs('Letter Preview.pdf');
        else
            this.showMessage("Please select a template to preview");
    }

    private getLetterPreview() {
        this.service.GetData({ templateId: this.entity.id }, this.controllerName, "GetLetterPreview").subscribe(result => {
            if (result.json().message.status) {
                this.paymentPreviewEntityList = result.json().entityList;
                this.paymentPreviewEntity = new PymtPreviewEntity();
                if (this.paymentPreviewEntityList && this.paymentPreviewEntityList.length > 0) {
                    this.paymentPreviewEntity = JSON.parse(JSON.stringify(this.paymentPreviewEntityList[0]));
                    this.paymentPreviewEntity.clauseText = "";
                    this.paymentPreviewEntityList.forEach(payment => {
                        if (payment.boldIndicator)
                            this.paymentPreviewEntity.clauseText += "<b>" + payment.clauseText + "</b>";
                        else
                            this.paymentPreviewEntity.clauseText += payment.clauseText;
                    });
                }
            }
            else
                this.showMessage(result.json().message.lastUserMessage);
            this.isLoading = false;
        }, errData => {
            this.isLoading = false;
        });
    }

    private closeChild() {
        this.close();
        if (this.selectedRow)
            this.onSelectGridRow(this.selectedRow);
    }

    GridModel = [{ field: 'template', title: 'Template', width: 100, filterable: true, },
    { field: 'description', title: 'Description', width: 100, filterable: true, }];
}

class Entity {
    id: number;
    template: string;
    description: string
    logo: string;
    salutation: string;
    closing: string;
    financialPay: string;
    paymentMethod: string;
    dealType: string;
    logoCode: number;
    salutationCode: number;
    closingCode: number;
}

class PymtComonEntity {
    logo: string
    salutation: string
    closing: string
    signature: string
}

class PymtPreviewEntity extends PymtComonEntity {
    templateId: number;
    clauseText: string;
    currentDate: string;
    boldIndicator: boolean;
    signee: string;
    letterTitle1: string;
    letterTitle2: string;
}

class AutoDataSource {
    logoTypeData: Array<ItemData>;
    salutationTypeData: Array<ItemDataComplex>;
    closingTypeData: Array<ItemDataComplex>;
    financialPayTypeData: Array<ItemData>;
    paymentMethodTypeData: Array<ItemData>;
    dealTypeData: Array<ItemData>;
    signatureTypeData: Array<ItemData>;
}