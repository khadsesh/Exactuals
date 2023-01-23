import { Component, ViewContainerRef, NgZone, Router } from '../../angular.component';
import { DialogService, GridDataResult, State, process, DataStateChangeEvent } from '../../kendo.component';
import { BaseComponent, ItemData, ItemDataComplex } from '../../common/base.component';
import { ParisDBService, AuthenticationService, GlobalProdSearch } from '../../../../providers/providers.component';
import { GlobalSettings } from '../../../config/global-settings';
import { ToastsManager, ToastOptions } from 'ng2-toastr/ng2-toastr';
import { ApiActionName, UserMessages, ToasterType } from '../../common/constants';

@Component({
    selector: 'setupcontractstmtprocorder',
    templateUrl: './setupcontractstmtprocorder.component.html',
    host: { '(window:resize)': 'onWindowResize($event)' }
})

export class SetupContractStmtProcOrderComponent extends BaseComponent {
    public gridAssignData: Array<Entity>;
    public gridAssignDataResult: GridDataResult;
    public gridUnAssignData: Array<Entity>;
    public gridUnAssignDataResult: GridDataResult;
    private gridAssignState: State = { skip: this.state.skip, take: this.state.take };
    private gridUnAssignState: State = { skip: this.state.skip, take: this.state.take };
    private gridUnAssignConfig = this.cloneGridConfig();
    private gridAssignConfig = this.cloneGridConfig();
    public gridAssignArray: Array<Entity>;
    public gridUnAssignArray: Array<Entity>;
    private showAssignUnAssign: boolean = false;
    private isContractGroupOpenSearch: boolean = false;
    private isStakeHolderOpenSearch: boolean = false;
    private isProductOpenSearch: boolean = false;
    private localVariables: LocalVariables;
    private flyoff: FlyOffEnum;
    private errorMsg: string = '';
    private disableButtonAction: boolean = true;

    constructor(public _router: Router, public aservice: AuthenticationService, public _message: DialogService, public toastr: ToastsManager, public vcr: ViewContainerRef, public toastrOptions: ToastOptions, private globalSettings: GlobalSettings, public service: ParisDBService, private zone: NgZone, private globalProdSearch: GlobalProdSearch) {
        super(_router, aservice, _message, toastr, vcr, toastrOptions, service);
        this.isLoading = true;
        this.entity = new Entity();
        this.searchModel = new SearchContext();
        this.localVariables = new LocalVariables();
        this.gridUnAssignConfig.selectable.mode = 'multiple';
        this.gridUnAssignConfig.selectable.checkboxOnly = false;
        this.gridAssignConfig.selectable.mode = 'multiple';
        this.gridAssignConfig.selectable.checkboxOnly = false;
        this.gridAssignData = new Array<Entity>();
        this.gridUnAssignData = new Array<Entity>();
        this.gridAssignArray = new Array<Entity>();
        this.gridUnAssignArray = new Array<Entity>();
        this.searchModel = JSON.parse(localStorage.getItem("selectedContractGroup"));
        this.selectedMenuValue = '/participation/setup-contract-stmt-proc-order';
        this.globalProdSearch.singleClickRowSelected.subscribe(row => {            
            this.onSelProductSearchRow({ dataItem: row });
            this.onFlyOffOk();
        });
        this.globalProdSearch.doubleClickRowSelected.subscribe(row => {
            this.ondblClickProductSearchRow(row);
        });
    }

    ngOnInit() {
        this.overrideActualAccessControl(true, false, true);
        this.setWindowAccessId(this.globalSettings);
        this.gridSearch();
    }

    ngDoCheck() {
        this.SetSpliterHeight(window.innerHeight - this.naturalSrce);
        this.windowCurrentHeight = window.innerHeight;
        this.config.height = this.setGridViewHeight(50);
    }

    private getNaturalSourceHeight(e) {
        this.naturalSrce = e;
    }

    private gridSearch() {
        this.getGridData({ ContractGroupId: this.searchModel.groupId, ContractId: this.searchModel.contractId });
    }

    private onClickResequence() {
        if (this.gridData.total > 1) {
            this.disableSaveButton = true;
            this.entity.stringSequence = "";
            for (var i = 0; i < this.gridData.data.length; i++) {
                if (i == this.gridData.data.length - 1)
                    this.entity.stringSequence = this.entity.stringSequence + (i + 1) + '=' + this.gridData.data[i].statementId;
                else
                    this.entity.stringSequence = this.entity.stringSequence + (i + 1) + '=' + this.gridData.data[i].statementId + '|';
            }
            this.resequence();
        }
    }

    private resequence() {
        this.isLoading = true;
        this.service.PostData({ ContractGroupId: this.searchModel.groupId, contractId: this.searchModel.contractId, StringSequence: this.entity.stringSequence }, this.controllerName, ApiActionName.StmtProcOrderResequence).subscribe(result => {
            this.disableSaveButton = true;
            this.message = result.json();
            if (this.message.status) {
                this.showToastrMessage('Resequencing Successful', '', ToasterType.Success);
                this.gridSearch();
            }
            else
                this.showMessage(this.message.lastUserMessage, UserMessages.showMessageTitle, this.message.userMessages);
            this.isLoading = false;
        }, errData => { this.disableSaveButton = true; this.isLoading = false });
    }

    private GetAssignData() {
        this.isLoading = true;
        this.service.SearchData({ ContractGroupId: this.searchModel.groupId }, this.controllerName).subscribe(result => {
            if (result.json().message.status) {
                this.gridAssignData = result.json().entityList;
                this.isLoading = false;
            }
            else {
                this.showMessage(result.json().message.lastUserMessage);
                this.isLoading = false;
            }
            this.gridAssignDataResult = this.loadDataCustom(this.gridAssignData);
        }, errData => { this.isLoading = false; });
    }

    private GetUnAssignData() {
        this.isLoading = true;
        this.service.GetData({ ContractGroupId: this.searchModel.groupId, ContractId: this.searchModel.groupId, StakeHolderRoleId: this.searchModel.stakeHolderRoleId, ProductId: this.searchModel.productId }, this.controllerName, ApiActionName.StmtProcOrderUnassignList).subscribe(result => {
            if (result.json().message.status) {
                this.gridUnAssignData = result.json().entityList;
                this.entity = new Entity();
                this.entity.AssignRemove = new Array<AssignRemove>();
                this.isLoading = false;
            }
            else {
                this.showMessage(result.json().message.lastUserMessage);
                this.isLoading = false;
            }
            this.gridUnAssignDataResult = this.loadDataCustom(this.gridUnAssignData);
        }, errData => { this.isLoading = false; });
    }

    private onClickAssignRemove() {
        this.localVariables = new LocalVariables();
        this.searchModel.stakeHolderRoleId = this.searchModel.stakeHolderId = this.searchModel.stakeHolderName = this.searchModel.productId = this.searchModel.productName = null;
        this.localVariables.contractGroupName = this.searchModel.contractGroupName;
        this.localVariables.contractGroupId = this.searchModel.groupId;
        this.gridUnAssignData = this.gridAssignData = null;
        this.gridAssignDataResult = this.loadDataCustom(this.gridAssignData);
        this.gridUnAssignDataResult = this.loadDataCustom(this.gridUnAssignData);
        this.entity.AssignRemove = [];
        this.showAssignUnAssign = true;
        this.isLoading = true;
        this.GetAssignData();
        this.GetUnAssignData();
        this.getInputfocusElem();
    }

    private onCloseAssignUnassign() {
        this.showAssignUnAssign = false;
    }

    public postInsertUpdateGrid() {
        this.getGridData({});
    }

    private closeChild() {
        this.close();
        if (this.selectedRow)
            this.onSelectGridRow(this.selectedRow);
    }

    private dataStateChangeAssign(state: DataStateChangeEvent): void {
        this.gridAssignState = state;
        this.gridAssignDataResult = process(this.gridAssignData, this.gridAssignState);
    }

    private resetFilterAssign(): void {
        this.gridAssignState.filter = undefined;
        this.gridAssignDataResult = { data: this.gridAssignData, total: this.gridAssignData.length };
    }

    private dataStateChangeUnAssign(state: DataStateChangeEvent): void {
        this.gridUnAssignState = state;
        this.gridUnAssignDataResult = process(this.gridUnAssignData, this.gridUnAssignState);
    }

    private resetFilterUnAssign(): void {
        this.gridUnAssignState.filter = undefined;
        this.gridUnAssignDataResult = { data: this.gridUnAssignData, total: this.gridUnAssignData.length };
    }

    private openContractGroupFlyoffSearch() {
        if (this.searchModel.contractGroupName != undefined && this.searchModel.contractGroupName != null) {
            this.isContractGroupOpenSearch = true;
            this.flyoff = FlyOffEnum.ContractGroupSearch;
        }
        else {
            this.showMessage(UserMessages.contractGroupSelectionError).subscribe(result => {
                this.setFocusAfterValidation("contractgroup", "HTML");
            });
        }
    }

    private openStakeHolderFlyoffSearch() {
        this.isStakeHolderOpenSearch = true;
        this.flyoff = FlyOffEnum.StakeholderSearch;
    }

    private openProductFlyoffSearch() {
        this.isProductOpenSearch = true;
        this.flyoff = FlyOffEnum.ProductSearch;
        this.globalProdSearch.openGlobalProdSearch(true);
    }

    private closeSearch() {
        this.isContractGroupOpenSearch = false;
        this.isStakeHolderOpenSearch = false;
        this.isProductOpenSearch = false;
    }

    private selectContractGroup(e) {
        this.localVariables.contractGroupId = e.dataItem.contractGroupId;
        this.localVariables.contractGroupName = e.dataItem.contractGroupName;
    }

    private ondblClickContractGroup(e) {
        this.searchModel.groupId = e.dataItem.contractGroupId;
        this.searchModel.contractGroupName = e.dataItem.contractGroupName;
        this.getInputfocusElem();
        this.closeSearch();
    }

    private selectStakeHolder(e) {
        this.localVariables.stakeHolderId = e.dataItem.stakeHolderId;
        this.localVariables.stakeHolderRoleId = e.dataItem.stakeHolderRoleCode;
        this.localVariables.stakeHolderName = e.dataItem.name;
    }

    private ondblClickStakeHolder(e) {
        this.searchModel.stakeHolderId = e.dataItem.stakeHolderId;
        this.searchModel.stakeHolderRoleId = e.dataItem.stakeHolderRoleCode;
        this.searchModel.stakeHolderName = e.dataItem.name;
        this.getInputfocusElem();
        this.closeSearch();
    }

    private onSelProductSearchRow(e) {
        this.localVariables.productId = e.dataItem.productId;
        this.localVariables.productName = e.dataItem.productTitle;
    }

    private ondblClickProductSearchRow(e) {
        this.searchModel.productId = e.dataItem.productId;
        this.searchModel.productName = e.dataItem.productTitle;
        this.getInputfocusElem();
        this.closeSearch();
        this.globalProdSearch.openGlobalProdSearch(false);
    }

    private onFlyOffOk() {
        switch (this.flyoff) {
            case FlyOffEnum.ContractGroupSearch:
                if (!this.localVariables.contractGroupId) {
                    this.showMessage(UserMessages.okselectRecord);
                    return;
                }
                this.searchModel.groupId = this.localVariables.contractGroupId;
                this.searchModel.contractGroupName = this.localVariables.contractGroupName;
                this.isContractGroupOpenSearch = false;
                break;
            case FlyOffEnum.StakeholderSearch:
                if (!this.localVariables.stakeHolderRoleId) {
                    this.showMessage(UserMessages.okselectRecord);
                    return;
                }
                this.searchModel.stakeHolderRoleId = this.localVariables.stakeHolderRoleId;
                this.searchModel.stakeHolderId = this.localVariables.stakeHolderId;
                this.searchModel.stakeHolderName = this.localVariables.stakeHolderName;
                this.isStakeHolderOpenSearch = false;
                break;
            case FlyOffEnum.ProductSearch:
                if (!this.localVariables.productId) {
                    this.showMessage(UserMessages.okselectRecord);
                    return;
                }
                this.searchModel.productId = this.localVariables.productId;
                this.searchModel.productName = this.localVariables.productName;
                this.isProductOpenSearch = false;
                break;
            default: break;
        }
        this.getInputfocusElem();
    }

    private onContractGroupChange(value) {
        this.searchModel.contractGroupName = value === '' ? null : value;
    }

    private onStakeHolderChange(value) {
        this.searchModel.stakeHolderName = value === '' ? null : value;
    }

    public postClearFlyOffSearch(source) {
        switch (source) {
            case 'contractgroup':
                this.searchModel.groupId = this.localVariables.contractGroupId = null;
                this.searchModel.contractGroupName = this.localVariables.contractGroupName = null;
                break;
            case 'participant':
                this.searchModel.stakeHolderId = this.localVariables.stakeHolderId = null;
                this.searchModel.stakeHolderRoleId = this.localVariables.stakeHolderRoleId = null;
                this.searchModel.stakeHolderName = this.localVariables.stakeHolderName = null;
                break;
            case 'product':
                this.searchModel.productId = this.localVariables.productId = null;
                this.searchModel.productName = this.localVariables.productName = null;
                break;
        }
    }

    private onAssignRemoveSearch() {
        if (this.searchModel.groupId)
            this.GetUnAssignData();
        else
            this.showMessage("Please select a Contract Group");
    }

    private onMultiselectAssign(itemCollectionAssign) {
        this.gridUnAssignArray = itemCollectionAssign;
    }

    private onMultiselectUnAssign(itemCollectionUnAssign) {
        this.gridAssignArray = itemCollectionUnAssign;
    }

    private onClickAssign() {
        if (this.gridAssignArray.length > 0) {
            var assignRemove: AssignRemove;
            var index: number;
            for (var i = 0; i < this.gridAssignArray.length; i++) {
                index = this.entity.assignRemoveEntity.findIndex(ind => (ind.AssignStatementNumber == this.gridAssignArray[i].statementId));
                if (index > -1)
                    this.entity.assignRemoveEntity.splice(index, 1);
                else {
                    assignRemove = new AssignRemove();
                    assignRemove.ObligationNumber = this.gridAssignArray[i].obligationNumber;
                    assignRemove.AssignGroupId = this.gridAssignArray[i].contractGroupId;
                    assignRemove.AssignStatementNumber = this.gridAssignArray[i].statementId;
                    assignRemove.Mode = true;
                    this.entity.assignRemoveEntity.push(assignRemove);
                }
                this.gridAssignData.push(this.gridAssignArray[i]);
                var indexOfItem = this.gridUnAssignData.findIndex(item => item.statementId == this.gridAssignArray[i].statementId);
                this.gridUnAssignData.splice(indexOfItem, 1);
            }
            this.gridUnAssignDataResult = this.loadDataCustom(this.gridUnAssignData);
            this.gridAssignDataResult = this.loadDataCustom(this.gridAssignData);
            this.gridAssignArray = new Array<Entity>();
        }
    }

    private onClickRemove() {
        if (this.entity.AssignRemove == null) {
            this.entity = new Entity();
            this.entity.AssignRemove = new Array<AssignRemove>();
        }
        if (this.gridUnAssignArray.length > 0) {
            var assignRemove: AssignRemove;
            var index: number;
            for (var i = 0; i < this.gridUnAssignArray.length; i++) {
                index = this.entity.assignRemoveEntity.findIndex(ind => (ind.AssignStatementNumber == this.gridUnAssignArray[i].statementId));
                if (index > -1)
                    this.entity.assignRemoveEntity.splice(index, 1);
                else {
                    assignRemove = new AssignRemove();
                    assignRemove.ObligationNumber = this.gridUnAssignArray[i].obligationNumber;
                    assignRemove.UnAssignGroupId = this.gridUnAssignArray[i].contractId;
                    assignRemove.UnAssignStatementNumber = this.gridUnAssignArray[i].statementId;
                    assignRemove.Mode = false;
                    this.entity.assignRemoveEntity.push(assignRemove);
                }
                this.gridUnAssignData.push(this.gridUnAssignArray[i]);
                var indexOfItem = this.gridAssignData.findIndex(item => item.statementId == this.gridUnAssignArray[i].statementId);
                this.gridAssignData.splice(indexOfItem, 1);
            }
            this.gridUnAssignDataResult = this.loadDataCustom(this.gridUnAssignData);
            this.gridAssignDataResult = this.loadDataCustom(this.gridAssignData);
            this.gridUnAssignArray = new Array<Entity>();
        }
    }

    private onOKAssignUnassign() {
        this.errorMsg = '';
        this.isLoading = true;
        this.service.PostData({ ContractGroupId: this.searchModel.groupId, AssignRemoveEntity: this.entity.assignRemoveEntity }, this.controllerName, ApiActionName.UpdateAssignUnassignList).subscribe(result => {
            this.message = result.json();
            if (this.message.status) {
                this.showToastrMessage(this.message.lastUserMessage, '', ToasterType.Success);
                this.gridAssignData = new Array<Entity>();
                this.gridUnAssignData = new Array<Entity>();
                this.showAssignUnAssign = false;
                this.isLoading = false;
            }
            else {
                this.isLoading = false;
                this.showAssignUnAssign = false;
                this.entity.assignRemoveEntity.forEach((d) => { this.errorMsg += d.obligationNumber });
                this.showMessage(this.message.lastUserMessage, UserMessages.showMessageTitle, this.message.userMessages);
            }
        }, errData => { this.isLoading = false; });
    }

    private onContractGroupSelect(e) {
        this.globalSettings.currentScreen.routelink = "/participation/setup-contract";
        this.navigateToParentChildPage(this.globalSettings, this.zone);
    }

    private onSelectAllUnassign(selectAllState) { }
    private onSelectAllAssign(selectAllState) { }

    private onClickUpdate() {
        this.showMessage("No data to edit");
    }

    public postSetButtonPanelAccess() {
        if (this.actualButtonPanelMatrix && this.actualButtonPanelMatrix.AllowEdit)
            this.disableButtonAction = false;
    }

    GridModel = [{ field: 'contractGroupDescription', title: 'Contract Group', width: 80, filterable: true, },
    { field: 'obligationNumber', title: 'Obligation Number', width: 120, filterable: true, },
    { field: 'participantDescription', title: 'Participant', width: 120, filterable: true, },
    { field: 'statementDescription', title: 'Statement Description', width: 150, filterable: true, },
    { field: 'netGrossType', title: 'Net / Gross', width: 80, filterable: true, },
    { field: 'breakType', title: 'Fixed / Rolling', width: 80, filterable: true, },
    { field: 'systemCodeDescription', title: 'Include / Exclude', width: 80, filterable: true, }];

    AssignUnAssignColumns = [{ field: 'obligationNumber', title: 'Obligation Number', width: 120, filterable: true, },
    { field: 'participantDescription', title: 'Participant', width: 120, filterable: true, },
    { field: 'statementDescription', title: 'Description', width: 120, filterable: true, },
    { field: 'netGrossType', title: 'Net / Gross', width: 80, filterable: true, },
    { field: 'breakType', title: 'Fixed / Rolling', width: 80, filterable: true, }];
}

class Entity {
    contractGroupId: number;
    contractId: number;
    statementId: number;
    obligationNumber: string;
    assignRemoveEntity: AssignRemove[] = new Array<AssignRemove>();
}

class AssignRemove {
    AssignGroupId: number;
    AssignStatementNumber: number;
    UnAssignGroupId: number;
    UnAssignStatementNumber: number;
    Mode: boolean;
    ObligationNumber: string;
}

class SearchContext {
    contractId: number;
    contractGroupId: number;
    contractGroupName: string;
    stakeHolderRoleId: number;
    stakeHolderId: number;
    stakeHolderName: string;
    productId: number;
    productName: string;
}

class LocalVariables extends SearchContext { }

enum FlyOffEnum {
    ContractGroupSearch = 1,
    StakeholderSearch = 2,
    ProductSearch = 3
}