import { Component, ViewContainerRef, Router, NgZone } from '../../angular.component';
import { DialogService, RowClassArgs } from "../../kendo.component";
import { BaseComponent, ItemData } from '../../common/base.component';
import { ParisDBService, AuthenticationService } from '../../../../providers/providers.component';
import { GlobalSettings } from '../../../config/global-settings';
import { ToastsManager, ToastOptions } from 'ng2-toastr/ng2-toastr';
import { ToasterType, ApiActionName, UserMessages, KeyCodes } from '../../common/constants';
import { AutocompleteService } from '../../../../providers/AutocompleteService';
import { MenuItems } from "../../common/contextmenu.component";
import { forkJoin } from "rxjs/observable/forkJoin";
import { HostListener } from '@angular/core';

@Component({
    selector: 'stmtconversion',
    templateUrl: './stmtconversion.component.html',
    host: { '(window:resize)': 'onWindowResize($event)' }
})

export class StmtConversionComponent extends BaseComponent {
    private productTypeData: Array<ItemData>;
    private isOpenedReportDlg: boolean = false;
    private converted: boolean;
    private isOpenInterestDlg: Boolean = false;
    private isOpenConvDateDlg: Boolean = false;
    private isOpenNPBEDlg: Boolean = false;
    private itdCtrlAmtDisabled: boolean = false;
    private conversionPeriodEnding: string;
    private selectedContractGroup: any;
    private rowNbr: any;
    private parisConversionDate: string;

    constructor(public _router: Router, public aservice: AuthenticationService, public _message: DialogService, public toastr: ToastsManager, public vcr: ViewContainerRef, public toastrOptions: ToastOptions, private globalSettings: GlobalSettings, public service: ParisDBService, public zone: NgZone, private autoservice: AutocompleteService) {
        super(_router, aservice, _message, toastr, vcr, toastrOptions, service);
        this.isLoading = true;
        this.entity = new Entity();
        this.selectedMenuValue = '/participation/setup-stmt-conversion';
        this.statementSetupMenuData.splice(6, 1);
        this.config.rowCallback = this.changeGridRowColor;
        this.config.screenName = "Statement Conversion";
        this.menuItems = [{ displayName: 'Back', index: 1, isEnable: true, shortCutKey: 'Alt + B' },
        { displayName: 'Source Update', index: 2, isEnable: true },
        { displayName: 'Report', index: 3, isEnable: true, shortCutKey: 'Alt + R' },
        { displayName: 'Conversion Dates', index: 4, isEnable: true, shortCutKey: 'Alt + D' },
        { displayName: 'Interest', index: 5, isEnable: true, shortCutKey: 'Alt + T' },
        { displayName: 'N / P Breakeven', index: 6, isEnable: true }];
        this.searchModel = [];
    }

    ngOnInit() {
        this.setWindowAccessId(this.globalSettings);
        this.SetSpliterHeight(window.innerHeight);
        this.windowCurrentHeight = window.innerHeight;
        this.getData();
    }

    ngDoCheck() {
        this.SetSpliterHeight(window.innerHeight - this.naturalSrce);
        this.windowCurrentHeight = window.innerHeight;
        this.config.height = this.setGridViewHeight(50);
    }

    ngOnDestroy() {
        this.selectedMenuItem.menuItem.displayName = "";
    }

    private getNaturalSourceHeight(e) {
        this.naturalSrce = e;
    }

    public getData() {
        this.selectedMenuItem.menuItem.displayName = "";
        this.isLoading = true;
        if (localStorage.getItem("selectedSetupStmtNode")) {
            this.entity.stmtId = JSON.parse(localStorage.getItem("selectedSetupStmtNode")).rootId;
            forkJoin([this.autoservice.GetListItemData({ itemValue: this.entity.stmtId }, "GetStmtConversionProductList"),
            this.service.GetData({ "contractId": this.entity.stmtId, "cGFlag": 'S' }, "SharedServices", "GetCotractGroupHeader")
            ]).subscribe(results => {
                this.bindProductData(results[0]);
                this.entity.conversionPeriodEnding = results[1].json().entity.conversionPeriodEnding;
                this.conversionPeriodEnding = this.entity.conversionPeriodEnding;
                this.parisConversionDate = this.entity.parisConversionDate = results[1].json().entity.parisConversionDate;
                if (this.entity.conversionPeriodEnding || this.entity.parisConversionDate)
                    this.converted = true;
                else
                    this.converted = false;
                this.isLoading = false;
            }, errData => { this.isLoading = false });
        }
        else {
            this.showMessage('Please select a Contract Group');
            this.isLoading = false;
        }
    }

    public postLoadGridData() {
        this.setButtonPanelAccess(true, true, true);
    }

    private bindProductData(result) {
        this.productTypeData = result.json();
        if (localStorage.getItem("setupStmtConversionProductMetaData")) {
            this.entity.productId = JSON.parse(localStorage.getItem("setupStmtConversionProductMetaData")).productId;
            this.entity.selectedProductData = this.getItemData(this.productTypeData, this.entity.productId, null);
            localStorage.removeItem("setupStmtConversionProductMetaData");
        }
        else {
            this.entity.productId = this.getFirstItemValueFromContainer(this.productTypeData);
            this.entity.selectedProductData = this.getFirstItemDataFromContainer(this.productTypeData);
        }
        this.searchModel.productId = this.entity.productId;
        this.searchModel.selectedProductData = this.entity.selectedProductData;
        this.getGridData({ "StmtId": this.entity.stmtId, productId: this.entity.productId });
    }

    private onProductChange(value) {
        this.entity.productId = value ? value : null;
        this.entity.selectedProductData = this.getItemData(this.productTypeData, value, null);
        this.searchModel.productId = this.entity.productId;
        this.searchModel.selectedProductData = this.entity.selectedProductData;
        this.setTogglePanel(true, false, false);
        this.ChangePanSizeToMax();
        this.mode = null;
        this.getGridData({ "StmtId": this.entity.stmtId, productId: this.entity.productId });
    }

    private changeGridRowColor(context: RowClassArgs) {
        return { red: context.dataItem.stmtItemCode == null };
    }

    private closeDlg() {
        this.selectedMenuItem.menuItem.displayName = "";
        this.isOpenedReportDlg = false;
        this.isOpenInterestDlg = false;
        this.isOpenConvDateDlg = false;
        this.isOpenNPBEDlg = false;
    }

    private checkFormValid() {
        return true;
    }

    public onMenuItemClicked(e) {
        if (!this.selectedRow && e.menuItem.displayName != "Back") {
            this.selectedMenuItem.menuItem.displayName = "";
            this.showMessage("Please select a cell to perform an action");
            return;
        }
        this.selectedMenuItem.menuItem.displayName = e.menuItem.displayName;
        this.selectedMenuItem.menuItem.isEnable = this.menuItems.length > 0 ? this.menuItems.find(i => i.displayName == this.selectedMenuItem.menuItem.displayName) ? this.menuItems.find(i => i.displayName == this.selectedMenuItem.menuItem.displayName).isEnable : false : false;
        if (this.selectedMenuItem.menuItem.isEnable)
            switch (e.menuItem.displayName) {
                case "Back":
                    {
                        this.zone.run(() =>
                            this._router.navigate(['/participation/setup-stmt']))
                        break;
                    }
                case "Source Update":
                    {
                        if (this.converted)
                            if (this.selectedRow) {
                                if (this.selectedRow.dataItem.stmtItemCode) {
                                    this.globalSettings.currentScreen.routelink = "/participation/setup-stmt-conversion-source-update";
                                    this.navigateToParentChildPage(this.globalSettings, this.zone);
                                }
                                else {
                                    this.selectedMenuItem.menuItem.displayName = "";
                                    this.showMessage('Please select a row which has an item associated with it');
                                }
                            }
                            else {
                                this.selectedMenuItem.menuItem.displayName = "";
                                this.showMessage('Please select a row');
                            }
                        else {
                            this.selectedMenuItem.menuItem.displayName = "";
                            this.showMessage("Please enter Conversion dates")
                        }
                        break;
                    }
                case "Report":
                    {
                        this.isOpenedReportDlg = true;
                        break;
                    }
                case "Conversion Dates":
                    {
                        this.isOpenConvDateDlg = true;
                        break;
                    }
                case "Interest":
                    {
                        if (this.converted)
                            this.isOpenInterestDlg = true;
                        else {
                            this.selectedMenuItem.menuItem.displayName = "";
                            this.showMessage("Please enter Conversion dates")
                        }
                        break;
                    }
                case "N / P Breakeven":
                    {
                        if (this.converted)
                            this.isOpenNPBEDlg = true;
                        else {
                            this.selectedMenuItem.menuItem.displayName = "";
                            this.showMessage("Please enter Conversion dates");
                        }
                        break;
                    }
                default:
            }
        else
            this.selectedMenuItem.menuItem.displayName = "";
    }

    public onClickBack() {
        this.zone.run(() =>
            this._router.navigate(['/participation/setup-stmt']))
    }

    public onClickSourceUpdate() {
        if (this.converted)
            if (this.selectedRow) {
                if (this.selectedRow.dataItem.stmtItemCode) {
                    this.globalSettings.currentScreen.routelink = "/participation/setup-stmt-conversion-source-update";
                    this.navigateToParentChildPage(this.globalSettings, this.zone);
                }
                else {
                    this.showMessage('Please select a row which has an item associated with it');
                }
            }
            else {
                this.showMessage('Please select a row');
            }
        else {
            this.showMessage("Please enter Conversion dates")
        }
    }

    public onClickReport() {
        this.isOpenedReportDlg = true;
    }

    public onClickConversionDates() {
        this.isOpenConvDateDlg = true;
    }

    public onClickInterest() {
        if (this.converted)
            this.isOpenInterestDlg = true;
        else {
            this.showMessage("Please enter Conversion dates")
        }
    }

    public onClickNPBreakeven() {
        if (this.converted)
            this.isOpenNPBEDlg = true;
        else {
            this.showMessage("Please enter Conversion dates");
        }
    }

    public postonSelectGridRow(e) {
        this.postGridRowClick(e);
    }

    public postonDoubleClickGridRow(e) {
        this.postGridRowClick(e)
    }

    private postGridRowClick(e) {
        this.searchModel.sourceCode = e.dataItem.sourceCode;
        this.entity.productId = this.searchModel.productId;
        this.entity.selectedProductData = this.searchModel.selectedProductData;
        if (this.converted && e.dataItem.stmtItemCode)
            this.buttonPanelAccess.AllowEdit = true;
        if (e.dataItem.sourceCode)
            this.itdCtrlAmtDisabled = true;
        else
            this.itdCtrlAmtDisabled = false;
        this.getGridSelectedRecord(this.entity);
        this.rowNbr = e.dataItem.rowNumber ? e.dataItem.rowNumber : this.selectedRow.rowIndex + 1;
        localStorage.setItem("setupStmtConversionMetaData", JSON.stringify({ "rowNumber": this.rowNbr, "itemCode": e.dataItem.stmtItemCode, "productId": this.searchModel.productId }));
    }

    public postSelectedRecord() {
        this.entity.productId = this.searchModel.productId;
        this.entity.selectedProductData = this.searchModel.selectedProductData;
        this.entity.conversionPeriodEnding = this.convertDateToYYYYMMDDFormat(new Date(this.conversionPeriodEnding));
        if (!this.entity.rowNumber)
            this.entity.rowNumber = this.rowNbr;
    }

    private onclickSaveSuccess(message) {
        if (message.status) {
            this.showToastrMessage(message.lastUserMessage, '', ToasterType.Success);
            this.getData();
            this.closeDlg();
        }
        else
            this.showMessage(message.lastUserMessage, UserMessages.showMessageTitle, message.userMessages);
    }

    private onClickSave() {
        this.entity.sourceCode = this.searchModel.sourceCode;
        this.onClickSaveRecord(this.entity);
    }

    public postInsertUpdateGrid() {
        this.getGridData({ "StmtId": this.entity.stmtId, productId: this.entity.productId });
    }

    public onContractGroupSelect() {
        this.globalSettings.currentScreen.routelink = "/participation/setup-stmt-conversion";
        this.navigateToParentChildPage(this.globalSettings, this.zone);
    }

    private closeChild() {
        this.selectedMenuItem.menuItem.displayName = "";
        this.close();
        if (this.selectedRow)
            this.onSelectGridRow(this.selectedRow);
    }

    GridModel = [{ field: 'rowLabel', title: 'Description', width: 150, filterable: true, template: "rowLabel" },
    { field: 'sourceCode', title: 'Source Description', width: 150, filterable: true },
    { field: 'sourceAmount', title: 'Source Amount', width: 150, filterable: true, format: "{0:n2}", filter: 'numeric' },
    { field: 'itdAmount', title: 'Itd Amount', width: 150, filterable: true, format: "{0:n2}", filter: 'numeric' },
    { field: 'controlAmount', title: 'Control Amount', width: 150, filterable: true, format: "{0:n2}", filter: 'numeric' },
    { field: 'difference', title: 'Difference', width: 150, filterable: true, format: "{0:n2}", filter: 'numeric' },
    ]

    @HostListener('window:keydown', ['$event']) handleShortcutKey(evt) {
        if (evt.altKey) {
            if (!evt) evt = event;
            evt.preventDefault();
            if (this.selectedMenuItem.menuItem.displayName == "") {
                switch (evt.keyCode) {
                    case KeyCodes.B:
                        this.selectedMenuItem.menuItem.displayName = "Back";
                        this.selectedMenuItem.menuItem.isEnable = this.menuItems.length > 0 ? this.menuItems.find(i => i.displayName == this.selectedMenuItem.menuItem.displayName) ? this.menuItems.find(i => i.displayName == this.selectedMenuItem.menuItem.displayName).isEnable : false : false;
                        this.onMenuItemClicked(this.selectedMenuItem);
                        break;
                    case KeyCodes.R:
                        this.selectedMenuItem.menuItem.displayName = "Report";
                        this.selectedMenuItem.menuItem.isEnable = this.menuItems.length > 0 ? this.menuItems.find(i => i.displayName == this.selectedMenuItem.menuItem.displayName) ? this.menuItems.find(i => i.displayName == this.selectedMenuItem.menuItem.displayName).isEnable : false : false;
                        this.selectedMenuItem.dataItem = this.selectedRow ? this.selectedRow.dataItem : "";
                        this.onMenuItemClicked(this.selectedMenuItem);
                        break;
                    case KeyCodes.D:
                        this.selectedMenuItem.menuItem.displayName = "Conversion Dates";
                        this.selectedMenuItem.menuItem.isEnable = this.menuItems.length > 0 ? this.menuItems.find(i => i.displayName == this.selectedMenuItem.menuItem.displayName) ? this.menuItems.find(i => i.displayName == this.selectedMenuItem.menuItem.displayName).isEnable : false : false;
                        this.onMenuItemClicked(this.selectedMenuItem);
                        break;
                    case KeyCodes.T:
                        this.selectedMenuItem.menuItem.displayName = "Interest";
                        this.selectedMenuItem.menuItem.isEnable = this.menuItems.length > 0 ? this.menuItems.find(i => i.displayName == this.selectedMenuItem.menuItem.displayName) ? this.menuItems.find(i => i.displayName == this.selectedMenuItem.menuItem.displayName).isEnable : false : false;
                        this.onMenuItemClicked(this.selectedMenuItem);
                        break;
                    default:
                }
            }
        }

    }
}

class Entity {
    stmtId: any;
    stmtItemCode: any;
    productId: any = null;
    selectedProductData: string = 'ALL';
    conversionPeriodEnding: any;
    parisConversionDate: any;
    sourceAmount: number = null;
    itdAmount: number = null;
    controlAmount: number = null;
    rowNumber: any;
    flag: any;
}