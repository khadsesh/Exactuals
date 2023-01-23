import { Component, ViewContainerRef, Router, NgZone } from '../../angular.component';
import { BaseComponent } from '../../common/base.component';
import { ParisDBService, AuthenticationService } from '../../../../providers/providers.component';
import { GlobalSettings } from '../../../config/global-settings';
import { DialogService } from "../../kendo.component";
import { ToastsManager, ToastOptions } from 'ng2-toastr/ng2-toastr';
import { ToasterType, UserMessages, ApiActionName, KeyCodes } from '../../common/constants';
import { MenuItems } from "../../common/contextmenu.component";
import { forkJoin } from "rxjs/observable/forkJoin";
import { HostListener } from '@angular/core';


@Component({
    selector: 'stmtformat',
    templateUrl: './stmtformat.component.html',
    host: { '(window:resize)': 'onWindowResize($event)' }
})

export class StmtFormatComponent extends BaseComponent {

    windoFlag: string = "";
    columnSeqNbr: number = 0;
    rowNumber: number = 0;
    levelIndicator: number = 0;
    rowSeqNbr: number = 0;
    isOpenedAddRowDlg: boolean;
    isOpenedAddColDlg: boolean;
    isOpenedAddFormatDlg: boolean;
    isOpenedAssignItemDlg: boolean;
    itemCode: string = "";
    isOpenedItemRefDlg: boolean;
    toRowNumber: number = null;
    toColumnSeqNbr: number = null;
    private isOpenedPreviewDlg: boolean;
    private selectedContractGroup: any;
    private isSearchRequired: boolean = true;
    public multipleSelectedCell: any[] = [];

    constructor(public _router: Router, public aservice: AuthenticationService, public _message: DialogService, public toastr: ToastsManager, public vcr: ViewContainerRef, public toastrOptions: ToastOptions, private globalSettings: GlobalSettings, public service: ParisDBService, public zone: NgZone) {
        super(_router, aservice, _message, toastr, vcr, toastrOptions, service);
        this.isLoading = true;
        this.entity = new Entity();
        this.selectedMenuValue = '/participation/setup-stmt-format';
        this.config.sortable = false;
        this.config.dynamicHeader = true;
        this.config.screenName = "Statement Format";
        this.config.headerContextMenu = true;
        this.config.selectable.mode = 'multiple';
        this.config.selectable.checkboxOnly = false;
        this.menuItems = [{ displayName: 'Add Row', index: 1, isEnable: false, shortCutKey: 'Alt + R' },
        { displayName: 'Add Column', index: 2, isEnable: false, shortCutKey: 'Alt + M' },
        { displayName: 'Format', index: 3, isEnable: true, shortCutKey: 'Alt + F' },
        { displayName: 'Assign Item', index: 4, isEnable: false },
        { displayName: 'UnAssign Item', index: 5, isEnable: false },
        { displayName: 'Item Hierarchy', index: 7, isEnable: true, shortCutKey: 'Alt + I' },
        { displayName: 'Item Ref', index: 8, isEnable: false },
        { displayName: 'Fees', index: 9, isEnable: true },
        { displayName: 'Preview', index: 10, isEnable: true },
        { displayName: 'Exclude', index: 11, isEnable: true },
        { displayName: 'View', index: 12, isEnable: false, shortCutKey: 'Alt + V' }];
    }

    ngOnInit() {
        this.setWindowAccessId(this.globalSettings);
        this.SetSpliterHeight(window.innerHeight);
        this.windowCurrentHeight = window.innerHeight;
        this.setEntity();
        this.getGridData();
    }

    ngDoCheck() {
        this.SetSpliterHeight(window.innerHeight - this.naturalSrce);
        this.windowCurrentHeight = window.innerHeight;
        this.config.height = this.setGridViewHeight(50);
    }

    ngOnDestroy() {
        this.selectedMenuItem.menuItem.displayName = "";
    }

    private setEntity() {
        if (localStorage.getItem("selectedSetupStmtNode")) {
            this.entity.stmtId = JSON.parse(localStorage.getItem("selectedSetupStmtNode")).rootId;
            let searchModelContract = JSON.parse(localStorage.getItem("selectedContractGroup"));
            if (searchModelContract && searchModelContract.groupId == 0) {
                this.isSearchRequired = false;
                let menuData = [];
                this.statementSetupMenuData.forEach(d => { if (d.itemData == "Statement Hierarchy" || d.itemData == "Statement Format" || d.itemData == "Item Hierarchy" || d.itemData == "Schedule A Hierarchy") menuData.push(d); });
                this.statementSetupMenuData = menuData;
            }
        }
        else {
            this.showMessage('Please select a Contract Group');
            this.isLoading = false;
        }
    }

    public getGridData() {
        this.isLoading = true;
        this.multipleSelectedCell = [];
        this.setEntity();
        forkJoin([this.service.SearchData({ "StmtId": this.entity.stmtId }, this.controllerName)]).subscribe(results => {
            let result = results[0].json().entityList[0].formatDynamicData;
            result.message = results[0].json().message;
            result.entityList = results[0].json().entityList[0].formatDynamicData;
            this.bindGrid(result);
            this.isLoading = false;
        }, errData => { this.isLoading = false });


    }

    public postSetButtonPanelAccess() {
        if (this.actualButtonPanelMatrix.AllowAdd)
            this.menuItems.forEach(d => { if (d.displayName == "Add Row" || d.displayName == "Add Column" || d.displayName == "Assign Item" || d.displayName == "UnAssign Item" || d.displayName == "Item Ref") d.isEnable = true; });
        this.disableAllButtons()
    }

    private getNaturalSourceHeight(e) {
        this.naturalSrce = e;
    }

    public onMenuItemClicked(e) {
        if (e.isHeaderClicked) {
            this.selectedRow = null; this.highlightedRows = [];
            this.multipleSelectedCell = [];
        }
        if (!this.selectedRow && !e.isHeaderClicked) {
            this.showMessage("Please select a cell to perform an action");
            this.selectedMenuItem.menuItem.displayName = "";
            return;
        }
        this.selectedMenuItem.menuItem.displayName = e.menuItem.displayName;
        this.selectedMenuItem.menuItem.isEnable = this.menuItems.length > 0 ? this.menuItems.find(i => i.displayName == this.selectedMenuItem.menuItem.displayName) ? this.menuItems.find(i => i.displayName == this.selectedMenuItem.menuItem.displayName).isEnable : false : false;
        let selrow = this.selectedRow ? this.selectedRow.rowIndex : e.dataItem.rowIndex;
        let selcol = this.selectedRow ? this.selectedRow.columnIndex : e.dataItem.columnIndex;
        let cell_text = this.selectedRow ? this.selectedRow.dataItem[this.selectedRow.column.field] : e.dataItem.columnName;
        if (this.selectedMenuItem.menuItem.isEnable) {
            switch (e.menuItem.displayName) {
                case "Add Row":
                    {
                        if (selrow < 0) {
                            this.showMessage('Please select a row heading before adding');
                            return false;
                        }
                        else {
                            this.windoFlag = 'R';
                            this.rowNumber = selrow + 1;
                            this.isOpenedAddRowDlg = true;
                            this.mode = UserMessages.PageModeAdd;
                        }
                        break;
                    }
                case "Add Column":
                    {
                        if (selcol < 0) {
                            this.selectedMenuItem.menuItem.displayName = "";
                            this.showMessage('Please select a column heading before adding');
                            return false;
                        }
                        else {
                            this.windoFlag = 'C';
                            this.columnSeqNbr = selcol == 0 ? 1 : selcol;
                            this.mode = UserMessages.PageModeAdd;
                            this.isOpenedAddColDlg = true;
                        }
                        break;
                    }
                case "Format":
                    {
                        if ((this.GridResult.length == 1 && this.GridResult[0].descr == "" && this.GridResult[0].row_nbr == 0) || (selcol < 1 && selrow < 0)) {
                            this.selectedMenuItem.menuItem.displayName = "";
                            this.showMessage('You have not selected anything');
                            return false;
                        }
                        else {
                            this.windoFlag = 'FO';
                            var minRowNumber = e.isHeaderClicked ? -1 : this.multipleSelectedCell.reduce((min, p) => p.rowIndex < min ? p.rowIndex : min, this.multipleSelectedCell[0].rowIndex);
                            var minColNumber = e.isHeaderClicked ? selcol : this.multipleSelectedCell.reduce((min, p) => p.columnIndex < min ? p.columnIndex : min, this.multipleSelectedCell[0].columnIndex);
                            this.columnSeqNbr = minColNumber == 0 ? null : minColNumber;
                            this.rowNumber = e.isHeaderClicked ? e.dataItem.row_nbr : this.multipleSelectedCell.filter(x => x.rowIndex == minRowNumber && x.columnIndex == minColNumber)[0].dataItem.row_nbr;
                            this.rowSeqNbr = minRowNumber < 0 ? null : minRowNumber + 1;
                            if (this.multipleSelectedCell && this.multipleSelectedCell.length > 0) {
                                var maxRowNumber = this.multipleSelectedCell.reduce((max, p) => p.rowIndex > max ? p.rowIndex : max, this.multipleSelectedCell[0].rowIndex);
                                var maxColNumber = this.multipleSelectedCell.reduce((max, p) => p.columnIndex > max ? p.columnIndex : max, this.multipleSelectedCell[0].columnIndex);
                                this.toRowNumber = this.columnSeqNbr == null ? null : maxRowNumber + 1;
                                this.toColumnSeqNbr = this.columnSeqNbr == null ? null : maxColNumber;
                            }
                            this.isOpenedAddFormatDlg = true;
                        }
                        break;
                    }
                case "Assign Item":
                    {
                        if (selcol < 0 || selrow < 0) {
                            this.selectedMenuItem.menuItem.displayName = "";
                            this.showMessage('Please select a valid cell');
                            return false;
                        }

                        if (selcol + 1 != 1) {
                            if (cell_text.length > 0) {
                                let valid = "y";
                                let i = 0;
                                for (i = 0; i < cell_text.length; i++) {
                                    if (cell_text.charAt(i) == ".") {
                                        valid = "n";
                                    }
                                }
                                if (valid == "n") {
                                    this.showMessage("Cannot assign / Unassign an item when it has an external item reference");
                                    return false;
                                }
                            }
                        }
                        this.windoFlag = 'AI';
                        this.columnSeqNbr = selcol == 0 ? 1 : selcol;
                        this.levelIndicator = selcol == 0 ? 0 : 1;
                        this.isOpenedAssignItemDlg = true;
                        break;
                    }
                case "UnAssign Item":
                    {
                        if ((selcol + 1 != 1) && (cell_text.trim().length == 0)) {
                            this.showMessage('Please select a row or cell which has an item associated with it');
                            return false;
                        }
                        if (selcol < 0 || selrow < 0) {
                            this.selectedMenuItem.menuItem.displayName = "";
                            this.showMessage('Please select a valid cell');
                            return false;
                        }

                        if (selcol + 1 != 1) {
                            if (cell_text.length > 0) {
                                let valid = "y";
                                let i = 0;
                                for (i = 0; i < cell_text.length; i++) {
                                    if (cell_text.charAt(i) == ".") {
                                        valid = "n";
                                    }
                                }
                                if (valid == "n") {
                                    this.selectedMenuItem.menuItem.displayName = "";
                                    this.showMessage("Cannot assign / Unassign an item when it has an external item reference");
                                    return false;
                                }
                            }
                        }
                        this.windoFlag = 'DI';
                        this.columnSeqNbr = selcol == 0 ? 1 : selcol;
                        this.levelIndicator = selcol == 0 ? 0 : 1;
                        this.onClickUnAssignItems();
                        break;
                    }
                case "Item Hierarchy":
                    {
                        if (cell_text && cell_text.trim().length != 0 && selcol > 0 && selrow >= 0) {
                            localStorage.setItem("selectedSetupStmtItemHierarchy", JSON.stringify({
                                "nodeId": cell_text.trim(), "nodeId1": cell_text.trim(), "nodeParentId": cell_text.trim(), "nodeParentId1": '', "nodeType": '', "nodeDescription": cell_text.trim(),
                                "contractNumber": cell_text, "rootId": "StmtFormat", "myIndex": 0, "rowHeading": e.dataItem.descr.trim(), "columnHeading": this.selectedRow.column.title
                            }));
                            this.globalSettings.currentScreen.routelink = "/participation/setup-stmt-itemhierarchy";
                            this.navigateToParentChildPage(this.globalSettings, this.zone);
                        }
                        else {
                            this.selectedMenuItem.menuItem.displayName = "";
                            this.showMessage("Please select a cell which has an item associated with it.");
                        }
                        break;
                    }
                case "Item Ref":
                    {
                        if (selcol < 1 || selrow < 0) {
                            this.selectedMenuItem.menuItem.displayName = "";
                            this.showMessage('Please select a valid cell');
                            return false;
                        }
                        let valid = "n";
                        if (cell_text != " " && cell_text.length > 0) {
                            let i = 0;
                            for (i = 0; i < cell_text.length; i++) {
                                if (cell_text.charAt(i) == ".") {
                                    valid = "y";
                                }
                            }
                            if (valid == "n") {
                                this.selectedMenuItem.menuItem.displayName = "";
                                this.showMessage("Cannot make an external reference when an item is already associated");
                                return false;
                            }
                        }
                        this.itemCode = valid;
                        this.windoFlag = 'ItemRef';
                        this.columnSeqNbr = selcol == 0 ? 1 : selcol;
                        this.isOpenedItemRefDlg = true;
                        break;
                    }
                case "Fees":
                    {
                        if (selcol < 1 || selrow < 0 || cell_text.trim().length == 0) {
                            this.showMessage("Please select a cell which has an item associated with it.");
                            return false;
                        }
                        if (cell_text.indexOf('~') < 0) {
                            this.selectedMenuItem.menuItem.displayName = "";
                            this.showMessage("Please select a fee item.");
                            return false;
                        }
                        if (cell_text.length > 0) {
                            let valid = "y";
                            let i = 0;
                            for (i = 0; i < cell_text.length; i++) {
                                if (cell_text.charAt(i) == ".") {
                                    valid = "n";
                                }
                            }
                            if (valid == "n") {
                                this.selectedMenuItem.menuItem.displayName = "";
                                this.showMessage("Cannot assign fees to an external item.");
                                return false;
                            }
                        }
                        let backUrl = "/participation/setup-stmt-format";
                        localStorage.setItem("setupStmtFeeMetaData", JSON.stringify({
                            "rowIndex": e.dataItem.row_nbr, "columnIndex": selcol, "backUrl": backUrl, "calledFrom": "StmtFormat"
                        }));
                        this.globalSettings.currentScreen.routelink = "/participation/setup-stmt-itemhierarchy-fees";
                        this.navigateToParentChildPage(this.globalSettings, this.zone);
                        break;
                    }
                case "Preview":
                    {
                        if (this.GridModel.length > 2) {
                            this.isOpenedPreviewDlg = true;
                        }
                        else {
                            this.selectedMenuItem.menuItem.displayName = "";
                            this.showMessage('Should have at least one formatted cell to see the preview');
                        }
                        break;
                    }
                case "Exclude":
                    {
                        if (selcol < 1) {
                            this.showMessage("Please select a column");
                            return false;
                        }
                        localStorage.setItem("setupStmtFormatExcludesMetaData", JSON.stringify({ "rowIndex": e.dataItem.row_nbr, "columnIndex": selcol, "columnHeading": this.selectedRow.column.title }));
                        this.globalSettings.currentScreen.routelink = "/participation/setup-stmt-format-excludes";
                        this.navigateToParentChildPage(this.globalSettings, this.zone);
                        break;
                    }
                case "View":
                    {
                        this.mode = UserMessages.PageModeView;
                        this.windoFlag = 'R';
                        this.isOpenedAddRowDlg = true;
                        break;
                    }
                default:
            }
        }
        else
            this.selectedMenuItem.menuItem.displayName = "";
    }

    private closeDlg() {
        this.isOpenedAddRowDlg = false;
        this.isOpenedAddColDlg = false;
        this.isOpenedAddFormatDlg = false;
        this.isOpenedAssignItemDlg = false;
        this.isOpenedPreviewDlg = false;
        this.isOpenedItemRefDlg = false;
        this.selectedMenuItem.menuItem.displayName = "";
    }

    private onclickSaveSuccess(message) {
        if (message.status && (message.userMessages.indexOf("ItemRef-Apply") >= 0 || message.userMessages.indexOf("ItemRef-Remove") >= 0)) {
            if (message.userMessages.indexOf("ItemRef-Apply") >= 0) {
                this.isOpenedItemRefDlg = false;
                setTimeout(() => {
                    this.showToastrMessage(message.lastUserMessage, '', ToasterType.Success);
                }, 1000);
                this.getGridData();
            }
            else
                this.getGridData();
            return;
        }
        if (message.status) {
            this.isOpenedAddRowDlg = false;
            this.isOpenedAddColDlg = false;
            this.isOpenedAddFormatDlg = false;
            this.isOpenedAssignItemDlg = false;

            setTimeout(() => {
                this.showToastrMessage(message.lastUserMessage, '', ToasterType.Success);
            }, 1000);
            this.getGridData();
        }
    }

    public preLoadGridData() {
        this.GridModel = [];
        for (let colName of Object.keys(this.GridResult[0]))
            if (colName == "row_nbr")
                this.GridModel.push({ field: colName, title: this.GridResult[0][colName], width: 20, filterable: false, hidden: true });
            else if (colName == "descr")
                this.GridModel.push({ field: colName, title: this.GridResult[0][colName], width: 180, filterable: true, template: "descr", reorderable: "false", stickyPosition: 0 });
            else
                this.GridModel.push({ field: colName, title: this.GridResult[0][colName], width: 150, filterable: true });

        this.GridResult = this.GridResult.filter((i, index) => (index > 1))
            .map((i, index) => {
                i.myIndex = index + 1;
                return i;
            });
        if (this.GridResult.length == 0)
            this.GridResult.push({ descr: "", row_nbr: 0 })
    }

    public postLoadGridData() {
        this.selectedMenuItem.menuItem.displayName = "";
        setTimeout(() => {
            let table: any = document.querySelectorAll('.k-grid-content table')[0];
            for (let i = 0; i < table.rows.length; i++) {
                if (table.rows[i].classList.contains('bg-stmt-format'))
                    table.rows[i].classList.remove('bg-stmt-format');
            }
            for (let i = 0; i < table.rows.length; i++) {
                for (let j = 0; j < table.rows[i].cells.length; j++) {
                    if (table.rows[i].cells[j].innerText.indexOf('~') > -1) {
                        table.rows[i].cells[j].innerText = table.rows[i].cells[j].innerText.substring(0, table.rows[i].cells[j].innerText.indexOf('~') - 1);
                        table.rows[i].cells[j].classList.add('tildCellColor');
                    }
                }
                if (table.rows[i].cells[0].innerHTML.indexOf('|Tan') > -1) {
                    table.rows[i].cells[0].innerHTML = table.rows[i].cells[0].innerHTML.replace('|Tan', '');
                    table.rows[i].classList.add('bg-stmt-format');
                }
            }
        }, 1000);
    }

    private onClickUnAssignItems() {
        this.isLoading = true;
        this.setEntity();
        this.entity.windoFlag = this.windoFlag;
        this.entity.rowNumber = this.entity.row_nbr;
        this.entity.flag = this.ActionFlags.Delete;
        this.entity.columnSeqNbr = this.columnSeqNbr;
        this.entity.assignItemEntity = new UnAssignItemEntity();
        this.entity.assignItemEntity.stmtItemCd = null;
        this.entity.assignItemEntity.levelInd = this.levelIndicator;
        this.service.InsertUpdateData(this.entity, this.controllerName).subscribe(result => {
            this.message = result.json();
            if (this.message.status) {
                this.entity.assignItemEntity = null;
                this.onclickSaveSuccess(this.message);
            }
            else {
                this.showMessage(this.message.lastUserMessage, UserMessages.showMessageTitle, this.message.userMessages);
                this.disableSaveButton = false;
            }
            this.isLoading = false;
        },
            function (error) { this.isLoading = false; });

    }

    public onContractGroupSelect() {
        this.globalSettings.currentScreen.routelink = "/participation/setup-stmt";
        this.navigateToParentChildPage(this.globalSettings, this.zone);
    }

    private onRowReOrder() {
        this.entity.stringSequence = '';
        if (this.gridData.data.length > 1) {
            this.entity.stringSequence = "";
            var datasourcedata = this.gridData.data;
            let RowNumber: number = 0;
            for (var i = 0; i < this.gridData.data.length; i++) {
                let sequenceNumber = (datasourcedata.findIndex(d => d.myIndex == i + 1) + 1);
                RowNumber = i + 1;
                if (i == datasourcedata.length - 1) {
                    this.entity.stringSequence = this.entity.stringSequence + RowNumber + '=' + sequenceNumber;
                }
                else {
                    this.entity.stringSequence = this.entity.stringSequence + RowNumber + '=' + sequenceNumber + '|';
                }
            }
            this.entity.typeIndex = 'R';
            this.saveReSequence();
        }
    }

    private onColumnReOrder(e) {
        let ColNumber = 0;
        this.entity.stringSequence = '';
        this.entity.typeIndex = 'C';
        let totalColumns = Object.keys(this.GridResult[0]).length;
        for (var i = 0; i < totalColumns - 3; ++i) {
            ColNumber = i + 1;
            if (ColNumber == e.oldIndex) {
                this.entity.stringSequence = this.entity.stringSequence + ColNumber + '=' + e.newIndex + '|';
            }
            else if (ColNumber == e.newIndex) {
                this.entity.stringSequence = this.entity.stringSequence + ColNumber + '=' + e.oldIndex + '|';
            }
            else {
                this.entity.stringSequence = this.entity.stringSequence + ColNumber.toString() + '=' + ColNumber + '|';
            }
        }
        this.entity.stringSequence = this.entity.stringSequence.slice(0, -1);
    }

    private onColumnReSequence() {
        this.saveReSequence();
    }

    private saveReSequence() {
        this.isLoading = true;
        this.entity.windoFlag = 'ReSeq';
        this.setEntity();
        this.service.InsertUpdateData(this.entity, this.controllerName).subscribe(result => {
            this.message = result.json();
            if (this.message.status) {
                this.entity = new Entity();
                this.onclickSaveSuccess(this.message);
            }
            else {
                this.showMessage(this.message.lastUserMessage, UserMessages.showMessageTitle, this.message.userMessages);
                this.disableSaveButton = false;
            }
            this.entity.stringSequence = '';
            this.isLoading = false;
        },
            function (error) { this.isLoading = false; });
    }

    public GridModel: any = []

    public postonSelectGridRow(e) {
        let selcol = this.selectedRow.columnIndex;
        if (selcol == 0) {
            this.buttonPanelAccess.AllowDelete = this.actualButtonPanelMatrix.AllowDelete;
            this.buttonPanelAccess.AllowEdit = this.actualButtonPanelMatrix.AllowEdit;
            this.windoFlag = 'R';
            this.menuItems.forEach(d => { if (d.displayName == "View") d.isEnable = true; });
        }
        else {
            this.menuItems.forEach(d => { if (d.displayName == "View") d.isEnable = false; });
            this.disableAllButtons();
        }
    }

    public postonDoubleClickGridRow(e) {
        let selcol = this.selectedRow.columnIndex;
        if (selcol == 0) {
            this.buttonPanelAccess.AllowDelete = this.actualButtonPanelMatrix.AllowDelete;
            this.buttonPanelAccess.AllowEdit = this.actualButtonPanelMatrix.AllowEdit;
            this.windoFlag = 'R';
        }
        else
            this.disableAllButtons();
    }

    private onClickUpdate() {
        this.mode = UserMessages.PageModeEdit;
        if (this.windoFlag == 'R')
            this.isOpenedAddRowDlg = true;
        if (this.windoFlag == 'C')
            this.isOpenedAddColDlg = true;
    }

    private onClickDelete() {
        this.mode = UserMessages.PageModeDelete;
        if (this.windoFlag == 'R')
            this.isOpenedAddRowDlg = true;
        if (this.windoFlag == 'C')
            this.isOpenedAddColDlg = true;
    }

    private onColumnHeaderClick(e) {
        if (e.e.title != "Description") {
            this.buttonPanelAccess.AllowDelete = this.actualButtonPanelMatrix.AllowDelete;
            this.buttonPanelAccess.AllowEdit = this.actualButtonPanelMatrix.AllowEdit;
            this.windoFlag = 'C';
            this.columnSeqNbr = (e.i == 0 ? 1 : e.i);
        }
        else
            this.disableAllButtons();
    }

    private onColumnHeaderDblClick(e) {
        if (e.e.title != "Description") {
            this.windoFlag = 'C';
            this.mode = UserMessages.PageModeView;
            this.columnSeqNbr = (e.i == 0 ? 1 : e.i);
            this.isOpenedAddColDlg = true;
        }
    }

    @HostListener('window:keydown', ['$event']) handleShortcutKey(evt) {
        if (evt.altKey) {
            if (!evt) evt = event;
            evt.preventDefault();
            if (this.selectedMenuItem.menuItem.displayName == "") {
                switch (evt.keyCode) {
                    case KeyCodes.R:
                        this.selectedMenuItem.menuItem.displayName = "Add Row";
                        this.selectedMenuItem.menuItem.isEnable = this.menuItems.length > 0 ? this.menuItems.find(i => i.displayName == this.selectedMenuItem.menuItem.displayName) ? this.menuItems.find(i => i.displayName == this.selectedMenuItem.menuItem.displayName).isEnable : false : false;
                        this.onMenuItemClicked(this.selectedMenuItem);
                        break;
                    case KeyCodes.M:
                        this.selectedMenuItem.menuItem.displayName = "Add Column";
                        this.selectedMenuItem.menuItem.isEnable = this.menuItems.length > 0 ? this.menuItems.find(i => i.displayName == this.selectedMenuItem.menuItem.displayName) ? this.menuItems.find(i => i.displayName == this.selectedMenuItem.menuItem.displayName).isEnable : false : false;
                        this.onMenuItemClicked(this.selectedMenuItem);
                        break;
                    case KeyCodes.F:
                        this.selectedMenuItem.menuItem.displayName = "Format";
                        this.selectedMenuItem.menuItem.isEnable = this.menuItems.length > 0 ? this.menuItems.find(i => i.displayName == this.selectedMenuItem.menuItem.displayName) ? this.menuItems.find(i => i.displayName == this.selectedMenuItem.menuItem.displayName).isEnable : false : false;
                        this.selectedMenuItem.dataItem = this.selectedRow ? this.selectedRow.dataItem : "";
                        this.onMenuItemClicked(this.selectedMenuItem);
                        break;
                    case KeyCodes.I:
                        this.selectedMenuItem.menuItem.displayName = "Item Hierarchy";
                        this.selectedMenuItem.menuItem.isEnable = this.menuItems.length > 0 ? this.menuItems.find(i => i.displayName == this.selectedMenuItem.menuItem.displayName) ? this.menuItems.find(i => i.displayName == this.selectedMenuItem.menuItem.displayName).isEnable : false : false;
                        this.onMenuItemClicked(this.selectedMenuItem);
                        break;
                    case KeyCodes.V:
                        this.selectedMenuItem.menuItem.displayName = "View";
                        this.selectedMenuItem.menuItem.isEnable = this.menuItems.length > 0 ? this.menuItems.find(i => i.displayName == this.selectedMenuItem.menuItem.displayName) ? this.menuItems.find(i => i.displayName == this.selectedMenuItem.menuItem.displayName).isEnable : false : false;
                        this.onMenuItemClicked(this.selectedMenuItem);
                        break;
                    default:
                }
            }
        }
    }

    public onMultiselectCellData(e) {
        const cellElement = e.originalEvent.target.closest('td');
        if (cellElement.classList.contains('k-state-selected')) {
            if (e.type != 'contextmenu') {
                const table = e.sender.wrapper.nativeElement.querySelector('.k-grid-content table');
                for (let i = 0; i < table.rows.length; i++) {
                    for (let j = 0; j < table.rows[i].cells.length; j++) {
                        table.rows[i].cells[j].classList.remove('k-state-selected');
                    }
                }
                this.multipleSelectedCell = [];
            }
        } else {
            if (this.multipleSelectedCell && this.multipleSelectedCell.length > 0) {
                let tempMultiSelectCell = [];
                tempMultiSelectCell = this.multipleSelectedCell;
                tempMultiSelectCell.push(e);
                this.multipleSelectedCell = [];
                var minRowNumber = tempMultiSelectCell.reduce((min, p) => p.rowIndex < min ? p.rowIndex : min, tempMultiSelectCell[0].rowIndex);
                var minColNumber = tempMultiSelectCell.reduce((min, p) => p.columnIndex < min ? p.columnIndex : min, tempMultiSelectCell[0].columnIndex);
                var maxRowNumber = tempMultiSelectCell.reduce((max, p) => p.rowIndex > max ? p.rowIndex : max, tempMultiSelectCell[0].rowIndex);
                var maxColNumber = tempMultiSelectCell.reduce((max, p) => p.columnIndex > max ? p.columnIndex : max, tempMultiSelectCell[0].columnIndex);
                const table = e.sender.wrapper.nativeElement.querySelector('.k-grid-content table');
                for (let i = minRowNumber; i <= maxRowNumber; i++) {
                    for (let j = minColNumber; j <= maxColNumber; j++) {
                        let row = table.querySelector('tr:nth-child(' + (i + 1) + ')');
                        let cell = row.querySelector('td:nth-child(' + (j + 1) + ')');
                        cell.classList.add('k-state-selected');
                        this.multipleSelectedCell.push({ dataItem: this.GridResult.filter((d) => d.myIndex == i + 1)[0], rowIndex: i, columnIndex: j });
                    }
                }
            } else {
                cellElement.classList.add('k-state-selected');
                this.multipleSelectedCell = [e];
            }
        }
    }
}

class Entity {
    windoFlag: string;
    stmtId: string;
    flag: any;
    rowNumber: any;
    columnSeqNbr: any;
    stringSequence: any;
    typeIndex: string;
    UnassignItemEntity: UnAssignItemEntity = new UnAssignItemEntity();
}

class UnAssignItemEntity {
    stmtItemCd: string = '';
    levelInd: number = 0;
}