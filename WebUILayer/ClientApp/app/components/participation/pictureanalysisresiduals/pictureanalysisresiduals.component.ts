import { Component, ViewContainerRef, Router, ViewChild } from '../../angular.component';
import { DialogService } from '../../kendo.component';
import { BaseComponent, ItemData } from '../../common/base.component';
import { ParisDBService, AuthenticationService, AutocompleteService, GlobalProdSearch } from '../../../../providers/providers.component';
import { GlobalSettings } from '../../../config/global-settings';
import { ToastsManager, ToastOptions } from 'ng2-toastr/ng2-toastr';
import { ApiActionName, UserMessages } from '../../common/constants';

@Component({
    selector: 'pictureanalysisresiduals',
    templateUrl: './pictureanalysisresiduals.component.html',
    host: { '(window:resize)': 'onWindowResize($event)' }
})

export class PictureAnalysisResidualsComponent extends BaseComponent {
    @ViewChild('pdf') pdf;
    private flyOffMode: string = '';
    private tempFlyoffRow: any;
    private guildList: ItemData[];
    private dialogTitle: string = '';
    public amtFieldsIds = [3, 4, 6, 7, 8];

    constructor(public _router: Router, public aservice: AuthenticationService, public _message: DialogService, public toastr: ToastsManager, public vcr: ViewContainerRef, public toastrOptions: ToastOptions, private globalSettings: GlobalSettings, public service: ParisDBService, public autoService: AutocompleteService, private globalProdSearch: GlobalProdSearch) {
        super(_router, aservice, _message, toastr, vcr, toastrOptions, service);
        this.entity = new Entity();
        this.isLoading = true;
        this.globalProdSearch.singleClickRowSelected.subscribe(row => {
            this.tempFlyoffRow = { dataItem: row };
            this.onFlyOffOk();
        });
        this.globalProdSearch.doubleClickRowSelected.subscribe(row => {
            this.ondblClickflyoff(row);
        });
    }

    ngOnInit() {
        this.overrideActualAccessControl(true, true, true);
        this.setWindowAccessId(this.globalSettings);
        this.SetSpliterHeight(window.innerHeight);
        this.windowCurrentHeight = window.innerHeight;
        this.getGuildList();
    }

    ngDoCheck() {
        this.config.height = this.setGridViewHeight(50);
    }

    private getGuildList() {
        this.autoService.GetListItemData({}, ApiActionName.GetGuildList).subscribe(result => {
            this.guildList = result.json();
            this.entity.guildCode = this.getFirstItemValueFromContainer(this.guildList);
            this.entity.guildData = this.getFirstItemDataFromContainer(this.guildList);
            this.isLoading = false;
        }, errData => { this.isLoading = false; });
    }

    public postClearFlyOffSearch(source) {
        switch (source) {
            case 'contractgroup':
                this.entity.groupId = null;
                this.entity.contractGroupName = null;
                break;
            case 'product':
                this.entity.productId = null;
                this.entity.productName = null;
                break;
        }
    }

    private openFlyoffSearch(mode) {
        if (mode == 'contractgroup' && (this.entity.contractGroupName == undefined || this.entity.contractGroupName == null)) {
            this.showMessage(UserMessages.contractGroupSelectionError);
            return;
        }
        this.flyOffMode = mode;
        switch (mode) {
            case 'contractgroup':
                this.dialogTitle = 'Select Contract Group';
                break;
            case 'product':
                this.dialogTitle = 'Product Search';
                this.globalProdSearch.openGlobalProdSearch(true);
                break;
        }
    }

    private onContractGroupChange(value) {
        this.entity.contractGroupName = value === '' ? null : value;
    }

    private closeSearch() {
        this.flyOffMode = "";
        this.dialogTitle = "";
        this.tempFlyoffRow = null;
    }

    private onClickflyoff(e) {
        this.tempFlyoffRow = e;
    }

    private ondblClickflyoff(e) {
        switch (this.flyOffMode) {
            case "contractgroup":
                this.entity.groupId = e.dataItem.contractGroupId;
                this.entity.contractGroupName = e.dataItem.contractGroupName;
                break;
            case "product":
                this.entity.productId = e.dataItem.productId;
                this.entity.productName = e.dataItem.productTitle;
                this.globalProdSearch.openGlobalProdSearch(false);
                break;
            default: break;
        }
        this.getInputfocusElem();
        this.closeSearch();
    }

    private onFlyOffOk() {
        if (!this.tempFlyoffRow) {
            this.showMessage(UserMessages.okselectRecord);
            return;
        }
        this.ondblClickflyoff(this.tempFlyoffRow);
    }

    private onChangePeriod(value) {
        this.entity.periodEndingDate = value ? value : null;
        this.entity.periodEnding = value ? this.ConvertToStringDateFormatFullLength(this.entity.periodEndingDate) : null;
    }

    private onClearPeriod() {
        this.entity.periodEnding = this.entity.periodEndingDate = null;
    }

    private onGuildChange(value) {
        this.entity.guildCode = value;
        this.entity.guildData = this.getItemData(this.guildList, this.entity.guildCode, null);
    }

    private onClickSearch() {
        if ((!this.entity.groupId) && (!this.entity.productId)) {
            this.showMessage("Please select a Contract group or a product").subscribe(result => {
                this.setFocusAfterValidation("contractgroup", "HTML");
            });;
            return false;
        }
        if (this.entity.groupId && this.entity.productId) {
            this.showMessage("Contract group and a product cannot be selected at the same time").subscribe(result => {
                this.setFocusAfterValidation("product");
            });;
            return false;
        }
        if (this.entity.periodEndingDate && !this.isValidDateRange("Period", this.entity.periodEndingDate))
            return;
        this.getGridData({ groupId: this.entity.groupId, productId: this.entity.productId, periodEnding: this.entity.periodEnding, guildCode: this.entity.guildCode, allProductIndicator: this.entity.allProductIndicator ? 1 : 0, summarizeByProduct: this.entity.summarizeByProduct ? 1 : 0 });
    }

    private onClickReset() {
        this.entity = new Entity();
    }

    private onClickReport() {
        this.pdf.saveAs('ResidualsReport.pdf');
    }

    GridModel = [
        { field: 'productTitle', title: 'Product Title', width: 200, filterable: true },
        { field: 'sName', title: 'Guild', width: 50, filterable: true, alignment: 'text-center' },
        { field: 'noColumnName1', title: 'Residuals Calculation Period', width: 80, filterable: true, alignment: 'text-center' },
        { field: 'residualsObligation', title: 'Residuals Obligation Amount', width: 80, filterable: true, alignment: 'text-right', filter: 'numeric', format: "#,0.00;(#,0.00)" },
        { field: 'residualsPension', title: 'Residuals Pension Amount', width: 80, alignment: 'text-right', filterable: true, filter: 'numeric', format: "#,0.00;(#,0.00)" },
        { field: 'residualsStatus', title: 'Residuals Status', width: 80, filterable: true, alignment: 'text-center' },
        { field: 'participationObligation', title: 'Participation Obligation Amount', width: 100, filterable: true, alignment: 'text-right', filter: 'numeric', format: "#,0.00;(#,0.00)" },
        { field: 'participationPension', title: 'Participation Pension Amount', width: 150, filterable: true, alignment: 'text-right', filter: 'numeric', format: "#,0.00;(#,0.00)" },
        { field: 'difference', title: 'Participation Residuals', width: 150, filterable: true, alignment: 'text-right', filter: 'numeric', format: "#,0.00;(#,0.00)" }];
}

class Entity {
    groupId: number;
    contractGroupName: string;
    productId: number;
    productName: string;
    periodEnding: string;
    periodEndingDate: Date;
    guildCode: number;
    guildData: string;
    allProductIndicator: boolean;
    summarizeByProduct: boolean;
}