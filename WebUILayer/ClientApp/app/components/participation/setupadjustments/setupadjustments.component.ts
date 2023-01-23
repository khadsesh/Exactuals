import { Component, ViewContainerRef, Router, NgZone } from '../../angular.component';
import { BaseComponent, ItemDataComplex } from '../../common/base.component';
import { ParisDBService, AuthenticationService, AutocompleteService } from '../../../../providers/providers.component';
import { DialogService } from '../../kendo.component';
import { GlobalSettings } from '../../../config/global-settings';
import { ToastsManager, ToastOptions } from 'ng2-toastr/ng2-toastr';
import { UserMessages, ToasterType } from '../../common/constants';
import { forkJoin } from 'rxjs/observable/forkJoin';

@Component({
    selector: 'setupadjustments',
    templateUrl: './setupadjustments.component.html',
    host: { '(window:resize)': 'onWindowResize($event)' }
})

export class SetupAdjustmentsComponent extends BaseComponent {

    private displayThroughTypeData: Array<ItemDataComplex>;
    public GridModel: any = [];
    private selectedContractGroup: any;
    private isOpenedSearch: boolean = false;
    constructor(public _router: Router, public aservice: AuthenticationService, public _message: DialogService, public toastr: ToastsManager, public vcr: ViewContainerRef, public toastrOptions: ToastOptions, private globalSettings: GlobalSettings, public service: ParisDBService, private autoservice: AutocompleteService, public zone: NgZone) {
        super(_router, aservice, _message, toastr, vcr, toastrOptions, service);
        this.isLoading = true;
        this.entity = new Entity();
    }

    ngOnInit() {
        this.overrideActualAccessControl(false, true, true);
        this.setWindowAccessId(this.globalSettings);
        this.SetSpliterHeight(window.innerHeight);
        if (localStorage.getItem("selectedSetupStmtNode")) {
            this.setEntity();
            this.getDisplayThroughList();
        }
        else {
            this.isOpenedSearch = true;
            this.isLoading = false;
        }
    }

    ngDoCheck() {
        this.config.height = this.setGridViewHeight(50);
        this.SetSpliterHeight(window.innerHeight - this.naturalSrce);
        this.windowCurrentHeight = window.innerHeight;
    }

    private getNaturalSourceHeight(e) {
        this.naturalSrce = e;
    }

    private setEntity() {
        let selectedStmtNode = localStorage.getItem("selectedSetupStmtNode") ? JSON.parse(localStorage.getItem("selectedSetupStmtNode")) : null;
        this.entity.statementId = selectedStmtNode.rootId;
    }

    private getDisplayThroughList() {
        this.autoservice.GetListItemData({ itemValue: this.entity.statementId }, "GetSetupAdjustmentsDayDateList").subscribe(result => {
            this.displayThroughTypeData = result.json();
            let setupAdjustment = localStorage.getItem("setupAdjustment") ? JSON.parse(localStorage.getItem("setupAdjustment")) : null;
            if (setupAdjustment) {
                if (this.displayThroughTypeData.findIndex(d => d.itemValue == setupAdjustment.dayDate) > -1) {
                    this.entity.dayDateValue = setupAdjustment.dayDate;
                    this.entity.dayDateData = this.getItemData(this.displayThroughTypeData, this.entity.dayDateValue, null);
                }
            }
            else {
                if (this.displayThroughTypeData.findIndex(d => d.itemAbbreviation == 'Y') > -1) {
                    this.entity.dayDateData = this.displayThroughTypeData.find((d) => d.itemAbbreviation == 'Y').itemData;
                    this.entity.dayDateValue = this.getItemValue(this.displayThroughTypeData, this.entity.dayDateData, null);
                }
                else {
                    this.entity.dayDateData = this.getFirstItemDataFromContainer(this.displayThroughTypeData);
                    this.entity.dayDateValue = this.getFirstItemValueFromContainer(this.displayThroughTypeData);
                }
            }
            this.isLoading = false;
            this.gridSearch();
        }, errData => { this.isLoading = false; });
    }

    private onDisplayThroughChange(value) {
        this.entity.dayDateValue = value ? Number(value) : null;
        this.entity.dayDateData = value ? this.getItemData(this.displayThroughTypeData, value, null) : null;
        this.gridSearch()
    }

    private gridSearch() {
        this.isLoading = true;        
        forkJoin([this.service.SearchData({ statementId: this.entity.statementId, dayDate: this.entity.dayDateValue }, this.controllerName)]).subscribe(results => {
            if (results[0].json().message.status) {
                let result = results[0].json().entityList[0].formatDynamicData;
                result.message = results[0].json().message;
                result.entityList = results[0].json().entityList[0].formatDynamicData;
                this.bindGrid(result);
            }
            else
                this.bindGrid(results[0]);
            this.isLoading = false;
        }, errData => { this.isLoading = false });
    }

    public postSetButtonPanelAccess() {
        if (!this.actualButtonPanelMatrix.AllowAdd)
            this.disableAllButtons()
    }

    public preLoadGridData() {
        this.GridModel = [];
        this.GridModel.push({ field: "description", title: "Description", width: 100, filterable: true });
        for (let colName of Object.keys(this.GridResult[this.GridResult.length - 1])) {
            if (colName != "description")
                this.GridModel.push({ field: colName, title: this.GridResult[this.GridResult.length - 1][colName], width: 50, filterable: true, hidden: (colName.indexOf("column") >= 0 || (colName == "rowNbr")) ? true : false, alignment: 'text-left' });
            this.GridResult = this.GridResult.map((i, index) => {
                i.myIndex = index + 1;
                return i;
            });
        }
        this.GridResult.splice(this.GridResult.length - 1);
    }

    public postLoadGridData() {
        setTimeout(() => {
            let table: any = document.querySelectorAll('.k-grid-content table')[0];
            this.GridResult.forEach((d) => {
                if (d.column3.length > 1) {
                    for (var i = 0; i < d.column3.length; i++) {
                        if (d.column3.charAt(i) == "R")
                            table.rows[d.myIndex - 1].cells[i + 1].classList.add('text-danger');
                    }
                }
            });
        });
        this.setButtonPanelAccess(true, true, true);
    }

    private onClickDrillDown() {
        if (this.selectedRow) {
            let selrow = this.selectedRow.rowIndex;
            let selcol = this.selectedRow.columnIndex;
            let cell_text = this.selectedRow.dataItem[this.selectedRow.column.field];
            if (cell_text && cell_text != "" && selcol > 0) {
                this.globalSettings.currentScreen.routelink = "/participation/setup-adjustments-item-list";
                this.navigateToParentChildPage(this.globalSettings, this.zone);
            }
            else
                this.showMessage('Please select a cell which has an item associated with it');
        }
        else
            this.showMessage('Please select a cell which has an item associated with it');
    }

    public onContractGroupSelect() {
        this.updateLocalstorage();
        this.setEntity();
        this.getDisplayThroughList();
    }

    private updateLocalstorage() {
        if (localStorage.getItem("selectedContractGroup")) {
            this.isLoading = true;
            let searchModelContract = JSON.parse(localStorage.getItem("selectedContractGroup"));
            this.service.GetData(searchModelContract, "SharedServices", "GetCotractGroupHeader").subscribe(result => {
                if (result.json().message.status) {
                    localStorage.setItem("selectedContractGroup", JSON.stringify({
                        "contractGroupName": searchModelContract.contractGroupName, "groupId": searchModelContract.groupId, "contractNumber": result.json().entity.obligationNumber,
                        "contractId": searchModelContract.contractId, "stakeHolderName": result.json().entity.participantName,
                        "parJobCategoryDesc": result.json().entity.parJobCategoryDesc, "parDeptCode": result.json().entity.parDeptCode, "contractType": result.json().entity.contractType,
                        "cgFlag": searchModelContract.cgFlag, "obligationNumber": result.json().entity.obligationNumber, "nodeDescription": searchModelContract.contractNumber + " " + result.json().entity.participantName, "nodeId": searchModelContract.nodeId,
                        "numberOfBreakevens": result.json().entity.numberOfBreakevens, "effectiveDate": result.json().entity.effectiveDate
                    }));
                    this.selectedContractGroup = JSON.parse(localStorage.getItem("selectedContractGroup"));
                }
                this.isLoading = false;
            }, errData => { this.isLoading = false });
        }
        localStorage.removeItem("selectedSetupStmtItemHierarchy");
    }

    public onSelectGridRow(e) {
        this.selectedRow = e;
        let selrow = this.selectedRow.rowIndex;
        let selcol = this.selectedRow.columnIndex;
        let cell_text = this.entity.itemCode = this.selectedRow.dataItem[this.selectedRow.column.field];
        if (cell_text && cell_text != "" && selcol > 0) {
            localStorage.setItem("setupAdjustment", JSON.stringify({
                "itemCode": cell_text, "dayDate": this.entity.dayDateValue
            }));
            this.setButtonPanelAccess(false, true, true);
        }
        else
            this.setButtonPanelAccess(true, true, true);
    }

    private onClickReport() {
        localStorage.setItem("setupAdjustmentReportCalledFromMetaData", JSON.stringify({
            "calledFrom": "setupAdjustment", "dayDate": this.entity.dayDateData
        }));
        this.globalSettings.currentScreen.routelink = "/participation/setup-contract-adjustment-report";
        this.navigateToParentChildPage(this.globalSettings, this.zone);
    }

    private onclickSaveSuccess(message) {
        if (message.status) {
            this.showToastrMessage(message.lastUserMessage, '', ToasterType.Success);
            this.gridSearch();
            this.close();
        }
        else
            this.showMessage(message.lastUserMessage, UserMessages.showMessageTitle, message.userMessages);
    }

    public closeDialog(mode) {
        if (mode == "Refresh")
            this.gridSearch();
        this.close();
    }
}

class Entity {
    itemCode: string;
    dayDateData: string;
    dayDateValue: number;
    statementId: number;
}
