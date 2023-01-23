import { Component, ViewContainerRef, NgZone, Router, Input, Output, EventEmitter } from '../../angular.component';
import { DialogService } from '../../kendo.component';
import { BaseComponent, ItemData, TreeNode } from '../../common/base.component';
import { ParisDBService, AuthenticationService, AutocompleteService } from '../../../../providers/providers.component';
import { GlobalSettings } from '../../../config/global-settings';
import { ToastsManager, ToastOptions } from 'ng2-toastr/ng2-toastr';
import { UserMessages, ApiActionName } from '../../common/constants';
import { forkJoin } from "rxjs/observable/forkJoin";

@Component({
    selector: 'includeexclude',
    templateUrl: './includeexclude.component.html',
    host: { '(window:resize)': 'onWindowResize($event)' }
})
export class IncludeExcludeComponent extends BaseComponent {
    @Input('mode') mode;
    @Input('calledFrom') calledFrom;
    @Input('excludeId') excludeId;
    @Input('versionId') versionId;
    @Input('kpScrollHeight') kpScrollHeight;
    @Input('columnNumber') columnNumber;
    @Output('onSaveSuccess') onSaveSuccess = new EventEmitter<any>();
    @Output('onDeleteSuccess') onDeleteSuccess = new EventEmitter<any>();
    @Output("onclickCancel") onclickCancel = new EventEmitter<any>();

    private autoDataSource: AutoDataSource;
    private flyOffMode: any = '';
    private flyOffTitle: string;
    private tempFlyOffData: any;

    constructor(public _router: Router, public aservice: AuthenticationService, public _message: DialogService, public toastr: ToastsManager, public vcr: ViewContainerRef, public toastrOptions: ToastOptions, private globalSettings: GlobalSettings, public service: ParisDBService, private zone: NgZone, private autoservice: AutocompleteService) {
        super(_router, aservice, _message, toastr, vcr, toastrOptions, service);
        this.entity = new Entity();
        this.autoDataSource = new AutoDataSource();
        this.controllerName = "SetupStmt";
    }

    ngOnInit() {
        this.setEntity();
        this.fillAutocomplete();
    }

    private setEntity() {
        let selectedNode = localStorage.getItem("selectedSetupStmtNode") ? JSON.parse(localStorage.getItem("selectedSetupStmtNode")) : null;
        let searchModelContract = JSON.parse(localStorage.getItem("selectedContractGroup"));
        if (this.calledFrom == 'S') {
            this.entity.nodeType = selectedNode.nodeType;
            this.entity.nodeId = selectedNode.nodeId;
            this.entity.nodeId1 = selectedNode.nodeId1;
            this.entity.nodeParentId1 = selectedNode.nodeParentId1;
            this.entity.statementId = selectedNode.rootId;
        } else if (this.calledFrom == 'C') {
            this.entity.nodeType = 'EXC';
            this.entity.statementId = selectedNode.rootId;
            this.entity.nodeId1 = this.excludeId;
            this.entity.nodeParentId1 = this.versionId;
            this.entity.setupStmtIncludeExcludeEntity.columnNumber = this.columnNumber;
            this.entity.setupStmtIncludeExcludeEntity.versionId = this.versionId;
        } else if (this.calledFrom == 'I') {
            this.entity.nodeType = 'EXC';
            this.entity.statementId = selectedNode.rootId;
            this.entity.nodeId1 = this.excludeId;
            this.entity.nodeParentId1 = this.versionId; 
            this.entity.setupStmtIncludeExcludeEntity.versionId = this.versionId;
        }
        this.entity.flag = this.mode == "Add" ? this.ActionFlags.Add : this.ActionFlags.Update;
        this.entity.setupStmtIncludeExcludeEntity.calledFrom = this.calledFrom;
    }

    private fillAutocomplete() {
        this.isLoading = true;
        forkJoin([
            this.autoservice.GetListItemData({ ItemData: null, ItemValue: 2 }, ApiActionName.GetMarketGroupList),
            this.autoservice.GetListItemData({ ItemData: 'COLL_TYPE', ItemValue: 1 }, ApiActionName.GetMarketSystemCodeDescriptionList),
            this.autoservice.GetListItemData({ ItemData: 'REV_TYPE', ItemValue: 1 }, ApiActionName.GetMarketSystemCodeDescriptionList),
            this.autoservice.GetListItemData({ ItemData: null, ItemValue: null }, ApiActionName.GetDistributionChannelList),
            this.autoservice.GetListItemData({ ItemData: this.entity.statementId, ItemValue: 1 }, ApiActionName.GetProductGroupList),
            this.autoservice.GetListItemData({ ItemData: null, ItemValue: null }, ApiActionName.GetFinancialSourcesList),
            this.autoservice.GetListItemData({ ItemData: null, ItemValue: null }, ApiActionName.GetLabelList),
            this.autoservice.GetListItemData({ ItemData: null, ItemValue: null, Sort: null }, ApiActionName.GetSelectionList),
        ]).subscribe(results => {
            this.autoDataSource.marketGroupList = results[0].json();
            this.autoDataSource.collectionTypeList = results[1].json();
            this.autoDataSource.revenueTypeList = results[2].json();
            this.autoDataSource.distChannelList = results[3].json();
            this.autoDataSource.productGroupList = results[4].json();
            this.autoDataSource.financialSourcesGroupList = results[5].json();
            this.autoDataSource.labelList = results[6].json();
            this.autoDataSource.selectionList = results[7].json();
            if (this.mode != "Add") {
                this.service.SearchDataForDetail(this.entity, this.controllerName).subscribe
                    (result => {
                        if (result.json().message.status) {
                            this.setLocalvariables(result.json().entity)
                        }
                    });
            }
            else
                this.isLoading = false;
        }, errData => { this.isLoading = false });
    }

    private setLocalvariables(resultEntity) {
        this.entity.setupStmtIncludeExcludeEntity = resultEntity.setupStmtIncludeExcludeEntity;
        this.entity.setupStmtIncludeExcludeEntity.excludeId = this.excludeId;
        this.entity.setupStmtIncludeExcludeEntity.versionId = this.versionId;
        this.entity.setupStmtIncludeExcludeEntity.calledFrom = this.calledFrom;
        this.entity.setupStmtIncludeExcludeEntity.columnNumber = this.columnNumber;
        this.entity.setupStmtIncludeExcludeEntity.dataOriginSourceDesc = resultEntity.setupStmtIncludeExcludeEntity.dataOriginDescription;
        this.entity.setupStmtIncludeExcludeEntity.selectedTerritoryName = resultEntity.setupStmtIncludeExcludeEntity.shortName;
        this.entity.setupStmtIncludeExcludeEntity.r2mGroupDesc = this.getItemDataFromContainer(this.autoDataSource.marketGroupList, resultEntity.setupStmtIncludeExcludeEntity.r2mGroupCode);
        this.entity.setupStmtIncludeExcludeEntity.collectionTypeDesc = this.getItemDataFromContainer(this.autoDataSource.collectionTypeList, resultEntity.setupStmtIncludeExcludeEntity.collectionTypeCode);
        this.entity.setupStmtIncludeExcludeEntity.revenueTypeDesc = this.getItemDataFromContainer(this.autoDataSource.revenueTypeList, resultEntity.setupStmtIncludeExcludeEntity.revenueTypeCode);
        this.entity.setupStmtIncludeExcludeEntity.distChannelDesc = this.getItemDataFromContainer(this.autoDataSource.distChannelList, resultEntity.setupStmtIncludeExcludeEntity.distChannelId);
        this.entity.setupStmtIncludeExcludeEntity.productTitle = this.getItemDataFromContainer(this.autoDataSource.productGroupList, resultEntity.setupStmtIncludeExcludeEntity.productId);
        this.entity.setupStmtIncludeExcludeEntity.financialSourcesDesc = this.getItemDataFromContainer(this.autoDataSource.financialSourcesGroupList, resultEntity.setupStmtIncludeExcludeEntity.sourceCode);
        this.entity.setupStmtIncludeExcludeEntity.labelDesc = this.getItemDataFromContainer(this.autoDataSource.labelList, resultEntity.setupStmtIncludeExcludeEntity.stgLabelCode);
        this.entity.setupStmtIncludeExcludeEntity.selectionDesc = this.getItemDataFromContainer(this.autoDataSource.selectionList, resultEntity.setupStmtIncludeExcludeEntity.selectionId);
        this.getInputfocusElem();
        this.isLoading = false;
    }

    private onMarketGroupTypeChange(value) {
        this.entity.setupStmtIncludeExcludeEntity.r2mGroupCode = value ? value : null;
        this.entity.setupStmtIncludeExcludeEntity.r2mGroupDesc = this.getItemDataFromContainer(this.autoDataSource.marketGroupList, value);
    }

    private onCollectionTypeChange(value) {
        this.entity.setupStmtIncludeExcludeEntity.collectionTypeCode = value ? value : null;
        this.entity.setupStmtIncludeExcludeEntity.collectionTypeDesc = this.getItemDataFromContainer(this.autoDataSource.collectionTypeList, value);
    }

    private onRevenueTypeChange(value) {
        this.entity.setupStmtIncludeExcludeEntity.revenueTypeCode = value ? value : null;
        this.entity.setupStmtIncludeExcludeEntity.revenueTypeDesc = this.getItemDataFromContainer(this.autoDataSource.revenueTypeList, value);
    }

    private onDistChannelTypeChange(value) {
        this.entity.setupStmtIncludeExcludeEntity.distChannelId = value ? value : null;
        this.entity.setupStmtIncludeExcludeEntity.distChannelDesc = this.getItemDataFromContainer(this.autoDataSource.distChannelList, value);
    }

    private onProductGroupTypeChange(value) {
        this.entity.setupStmtIncludeExcludeEntity.productId = value ? value : null;
        this.entity.setupStmtIncludeExcludeEntity.productTitle = this.getItemDataFromContainer(this.autoDataSource.productGroupList, value);
    }

    private onFinancialSourcesTypeChange(value) {
        this.entity.setupStmtIncludeExcludeEntity.sourceCode = value ? value : null;
        this.entity.setupStmtIncludeExcludeEntity.financialSourcesDesc = this.getItemDataFromContainer(this.autoDataSource.financialSourcesGroupList, value);
    }

    private onLabelTypeChange(value) {
        this.entity.setupStmtIncludeExcludeEntity.stgLabelCode = value ? value : null;
        this.entity.setupStmtIncludeExcludeEntity.labelDesc = this.getItemDataFromContainer(this.autoDataSource.labelList, value);
        if (this.mode == 'Add') {
            this.entity.setupStmtIncludeExcludeEntity.stgLabelCode = value ? value : null;
            this.isLoading = true;
            this.autoservice.GetListItemData({ sort: this.entity.stgLabelCode, itemData: this.mode == "Add" ? null : this.entity.nodeId, itemValue: this.entity.productId }, ApiActionName.GetSelectionList).subscribe
                (results => {
                    this.autoDataSource.selectionList = results.json();
                    this.isLoading = false;
                }, errData => { this.isLoading = false });
        }
    }

    private onSelectionTypeChange(value) {
        this.entity.setupStmtIncludeExcludeEntity.selectionId = value ? value : null;
        this.entity.setupStmtIncludeExcludeEntity.selectionDesc = this.getItemDataFromContainer(this.autoDataSource.selectionList, value);
    }

    private openFlyoffSearch(mode) {
        this.flyOffMode = mode;
    }

    private closeSearch() {
        this.flyOffMode = "";
        this.tempFlyOffData = null;
    }

    private onClickflyoff(e) {
        this.tempFlyOffData = e;
    }

    private ondblClickflyoff(e) {
        switch (this.flyOffMode) {
            case "Territory":
                this.entity.setupStmtIncludeExcludeEntity.territoryCode = e.dataItem.nodeId
                this.entity.setupStmtIncludeExcludeEntity.selectedTerritoryName = e.dataItem.nodeDescription;
                break;
            case "License Source":
                this.entity.setupStmtIncludeExcludeEntity.dataOriginSourceCode = e.dataItem.dataOriginSourceCode;
                this.entity.setupStmtIncludeExcludeEntity.dataOriginSourceDesc = e.dataItem.dataOriginDesc;
                this.entity.setupStmtIncludeExcludeEntity.dataOriginCode = e.dataItem.dataOriginCode;
                break;
            default: break;
        }
        this.getInputfocusElem();
        this.closeSearch();
    }

    private onFlyOffOk() {
        if (!this.tempFlyOffData) {
            this.showMessage(UserMessages.okselectRecord);
            return;
        }
        this.ondblClickflyoff(this.tempFlyOffData);
    }

    public postClearFlyOffSearch(source) {
        switch (source) {
            case "Territory":
                this.entity.setupStmtIncludeExcludeEntity.territoryCode = this.entity.setupStmtIncludeExcludeEntity.selectedTerritoryName = null;
                break;
            case "License Source":
                this.entity.setupStmtIncludeExcludeEntity.dataOriginSourceCode = null;
                this.entity.setupStmtIncludeExcludeEntity.dataOriginSourceDesc = null;
                this.entity.setupStmtIncludeExcludeEntity.dataOriginCode = null;
                break;
            default: break;
        }
    }

    private onVideoChange(value) {
        this.entity.setupStmtIncludeExcludeEntity.labelCode = null;
        this.entity.setupStmtIncludeExcludeEntity.labelDesc = null;
        this.entity.setupStmtIncludeExcludeEntity.dataOriginSourceCode = null;
        this.entity.setupStmtIncludeExcludeEntity.dataOriginSourceDesc = null;
        this.entity.setupStmtIncludeExcludeEntity.dataOriginCode = null;
        this.entity.setupStmtIncludeExcludeEntity.collectionTypeCode = null;
        this.entity.setupStmtIncludeExcludeEntity.collectionTypeDesc = null;
        this.entity.setupStmtIncludeExcludeEntity.revenueTypeCode = null;
        this.entity.setupStmtIncludeExcludeEntity.revenueTypeDesc = null;
        this.entity.setupStmtIncludeExcludeEntity.distChannelId = null;
        this.entity.setupStmtIncludeExcludeEntity.distChannelDesc = null;
    }

    private onClickSave() {
        if (this.entity.setupStmtIncludeExcludeEntity.videoIndicator) {
            if ((this.entity.setupStmtIncludeExcludeEntity.r2mGroupCode.substring(0, 2) != "HV")) {
                this.showMessage('Market Group has to be "Home Video" when adding a Home Video Include/Exclude').subscribe(result => {
                    this.setFocusAfterValidation("marketGroup");
                });
                return;
            }
        }
        if (this.entity.setupStmtIncludeExcludeEntity.includeIndicator == null)
        {
            this.showMessage('Please indicate either Include or Exclude');
            return;
        }
        this.isLoading = true;
        this.disableSaveButton = true;
        this.entity.nodeId1 = this.mode == "Add" ? null : this.entity.nodeId1;
        this.service.InsertUpdateData(this.entity, this.controllerName).subscribe(result => {
            this.message = result.json();
            if (this.message.status) {
                this.onSaveSuccess.emit(this.message);
            }
            else {
                this.showMessage(this.message.lastUserMessage, UserMessages.showMessageTitle, this.message.userMessages);
            }
            this.disableSaveButton = false;
            this.isLoading = false;
        },
            function (error) { this.isLoading = false; this.disableSaveButton = false; });
    }

    private onClickDelete() {
        if (this.mode == "Delete")
            this.showConfirmation('Do you Want to delete the selected Inc Exc?').subscribe(result => {
                this.confirmResult = result;
                if (this.confirmResult.value) {
                    this.isLoading = true;
                    this.service.DeleteByEntity(this.entity, this.controllerName).subscribe(result => {
                        this.message = result.json();
                        this.onDeleteSuccess.emit(this.message);
                        this.isLoading = false;
                    },
                        function (error) { this.isLoading = false; });
                }
            });
        else
            this.closeChild();
        this.isLoading = false;
    }

    closeChild() {
        this.onclickCancel.emit();
    }

    private checkFormValid(): boolean {
        if (this.entity.setupStmtIncludeExcludeEntity.videoIndicator)
            return (!this.entity.setupStmtIncludeExcludeEntity.excludeDescription || !this.entity.setupStmtIncludeExcludeEntity.r2mGroupCode  || this.disableSaveButton);
        else
            return (!this.entity.setupStmtIncludeExcludeEntity.excludeDescription  || this.disableSaveButton);
    }
}

class Entity {
    nodeType: string;
    nodeId: any;
    nodeId1: number;
    nodeParentId1: number;
    contractGroupId: string;
    setupStmtIncludeExcludeEntity: SetupStmtIncludeExcludeEntity = new SetupStmtIncludeExcludeEntity();
}

class SetupStmtIncludeExcludeEntity {
    financialSourcesDesc: string;
    stmtId: string;
    productTitle: string;
    productId: number;
    distChannelDesc: string;
    distChannelId: number;
    revenueTypeDesc: string;
    revenueTypeCode: number;
    collectionTypeDesc: string;
    collectionTypeCode: number;
    r2mGroupCode: string;
    r2mGroupDesc: string;
    excludeDescription: string;
    labelName: string;
    licenseSource: string;
    selectionId: number;
    territoryCode: number;
    labelCode: number;
    labelDesc: string;
    selectionDesc: string;
    stgLabelCode: string;
    dataOriginCode: string;
    dataOriginSourceCode: string;
    dataOriginSourceDesc: string;
    sourceCode: string;
    shortName: string;
    includeIndicator: number;
    videoIndicator: boolean;
    selectedTerritoryName: string;
    columnNumber: number;
}

class AutoDataSource {
    marketGroupList: Array<ItemData>;
    collectionTypeList: Array<ItemData>;
    revenueTypeList: Array<ItemData>;
    distChannelList: Array<ItemData>;
    productGroupList: Array<ItemData>;
    financialSourcesGroupList: Array<ItemData>;
    labelList: Array<ItemData>;
    selectionList: Array<ItemData>;
}