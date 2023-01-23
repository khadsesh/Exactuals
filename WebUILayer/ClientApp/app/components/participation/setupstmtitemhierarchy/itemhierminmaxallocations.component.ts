import { Component, ViewContainerRef, NgZone, Router, Input, Output, EventEmitter } from '../../angular.component';
import { DialogService } from '../../kendo.component';
import { BaseComponent, ItemData } from '../../common/base.component';
import { ParisDBService, AuthenticationService, AutocompleteService } from '../../../../providers/providers.component';
import { ToastsManager, ToastOptions } from 'ng2-toastr/ng2-toastr';
import { UserMessages, ApiActionName, Formats } from '../../common/constants';
import { forkJoin } from "rxjs/observable/forkJoin";

@Component({
    selector: 'setupstmtItemHier-minmaxallocations',
    templateUrl: './itemhierminmaxallocations.component.html',
    host: { '(window:resize)': 'onWindowResize($event)' }
})

export class SetupStmtItemHierMinMaxAllocationsComponent extends BaseComponent {
    @Input('mode') mode;
    @Input('minMaxId') minMaxId;
    @Input('parentVersionId') parentVersionId;
    @Input('kpScrollHeight') kpScrollHeight;
    @Output('onSaveSuccess') onSaveSuccess = new EventEmitter<any>();
    @Output('onDeleteSuccess') onDeleteSuccess = new EventEmitter<any>();
    @Output("onclickCancel") onclickCancel = new EventEmitter<any>();
    private autoDataSource: AutoDataSource;
    private selectedTerritory: any;
    private isTerritoryOpenSearch: boolean = false;

    constructor(public _router: Router, public aservice: AuthenticationService, public _message: DialogService, public toastr: ToastsManager, public vcr: ViewContainerRef, public toastrOptions: ToastOptions, public service: ParisDBService, private autoservice: AutocompleteService) {
        super(_router, aservice, _message, toastr, vcr, toastrOptions, service);
        this.isLoading = true;
        this.entity = new Entity();
        this.autoDataSource = new AutoDataSource();
        this.controllerName = "SetupStmtItemHierarchy";
    }

    ngOnInit() {
        this.setEntity();
        this.fillAutocomplete();
    }

    private setEntity() {
        let selectedItemHierNode = localStorage.getItem("selectedSetupStmtItemHierarchy") ? JSON.parse(localStorage.getItem("selectedSetupStmtItemHierarchy")) : null;
        let selectedStmtNode = localStorage.getItem("selectedSetupStmtNode") ? JSON.parse(localStorage.getItem("selectedSetupStmtNode")) : null;
        let searchModelContract = JSON.parse(localStorage.getItem("selectedContractGroup"));
        this.entity.nodeType = selectedItemHierNode.nodeType;
        this.entity.nodeId = selectedItemHierNode.nodeId;
        this.entity.nodeId1 = selectedItemHierNode.nodeId1;
        this.entity.nodeParentId1 = selectedItemHierNode.nodeParentId1;
        this.entity.statementId = selectedStmtNode.rootId;
        this.entity.versionId = this.parentVersionId;
        this.entity.allocationId = selectedItemHierNode.nodeId1;
        this.entity.minMaxId = this.minMaxId;
        this.entity.flag = this.entity.Flag = this.mode == "Add" ? this.ActionFlags.Add : this.ActionFlags.Update;
    }

    private fillAutocomplete() {
        this.isLoading = true;
        forkJoin([
            this.autoservice.GetListItemData({ ItemData: this.entity.statementId, ItemValue: this.entity.indicator }, ApiActionName.GetProductGroupList),
            this.autoservice.GetListItemData({ ItemValue: 2 }, ApiActionName.GetMarketGroupList),
        ]).subscribe(results => {
            this.autoDataSource.titleList = results[0].json();
            this.autoDataSource.releaseGroupList = results[1].json();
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
        this.entity.itemHierMinMaxAllocationsEntity = resultEntity.itemHierMinMaxAllocationsEntity;
        this.entity.itemHierMinMaxAllocationsEntity.titleDescription = this.getItemDataFromContainer(this.autoDataSource.titleList, resultEntity.itemHierMinMaxAllocationsEntity.titleId);
        this.entity.itemHierMinMaxAllocationsEntity.releaseGroupDescription = this.getItemDataFromContainer(this.autoDataSource.releaseGroupList, resultEntity.itemHierMinMaxAllocationsEntity.releaseCode);
        this.entity.itemHierMinMaxAllocationsEntity.effectiveDate = this.ConvertToDateFormat(resultEntity.itemHierMinMaxAllocationsEntity.effectiveDateFormatted);
        this.entity.itemHierMinMaxAllocationsEntity.expirationDate = this.ConvertToDateFormat(resultEntity.itemHierMinMaxAllocationsEntity.expirationDateFormatted);        
        this.isLoading = false;
    }

    private onTitleChange(value) {
        this.entity.itemHierMinMaxAllocationsEntity.titleId = value ? value : null;
        this.entity.itemHierMinMaxAllocationsEntity.titleDescription = this.getItemDataFromContainer(this.autoDataSource.titleList, value);
    }

    private onReleaseGroupChange(value) {
        this.entity.itemHierMinMaxAllocationsEntity.releaseCode = value ? value : null;
        this.entity.itemHierMinMaxAllocationsEntity.releaseGroupDescription = this.getItemDataFromContainer(this.autoDataSource.releaseGroupList, value);
    }

    private onChangeEffectiveDate(value) {
        this.entity.itemHierMinMaxAllocationsEntity.effectiveDate = value;
        this.entity.itemHierMinMaxAllocationsEntity.effectiveDateFormatted = value ? this.ConvertToStringDateFormatFullLength(value) : null;
    }

    private onClearEffectiveDate() {
        this.entity.itemHierMinMaxAllocationsEntity.effectiveDate = this.entity.itemHierMinMaxAllocationsEntity.effectiveDateFormatted = undefined;
    }

    private onChangeExpirationDate(value) {
        this.entity.itemHierMinMaxAllocationsEntity.expirationDate = value;
        this.entity.itemHierMinMaxAllocationsEntity.expirationDateFormatted = value ? this.ConvertToStringDateFormatFullLength(value) : null;
    }

    private onClearExpirationDate() {
        this.entity.itemHierMinMaxAllocationsEntity.expirationDate = this.entity.itemHierMinMaxAllocationsEntity.expirationDateFormatted = undefined;
    }

    private openFlyoffSearch() {
        this.isTerritoryOpenSearch = true;
    }

    private closeSearch() {
        this.isTerritoryOpenSearch = null;
    }

    private onClickflyoff(e) {
        this.selectedTerritory = e;
    }

    private ondblClickflyoff(e) {
        this.entity.itemHierMinMaxAllocationsEntity.territoryCode = e.dataItem.nodeId ;
        this.entity.itemHierMinMaxAllocationsEntity.territoryName = e.dataItem.nodeDescription;        
        this.getInputfocusElem();
        this.closeSearch();
    }

    private onFlyOffOk() {
        if (!this.selectedTerritory) {
            this.showMessage(UserMessages.okselectRecord);
            return;
        }
        this.ondblClickflyoff(this.selectedTerritory);
    }

    public postClearFlyOffSearch(source) {
        this.entity.setupStmtIncludeExcludeEntity.territoryCode = this.entity.setupStmtIncludeExcludeEntity.selectedTerritoryName = null;
    }

    private onClickSave() {
        if ((this.entity.itemHierMinMaxAllocationsEntity.allocationPercentage) && (this.entity.itemHierMinMaxAllocationsEntity.allocationAmount)) {
            this.showMessage("Either Alloction Percentage or Amount should be specified, not both").subscribe(result => {
                this.setFocusAfterValidation("allocationAmount");
            });
            return;
        }
        if (this.entity.itemHierMinMaxAllocationsEntity.effectiveDate && !this.isValidDateRange("Effective Date", this.entity.itemHierMinMaxAllocationsEntity.effectiveDate))
            return;
        if (this.entity.itemHierMinMaxAllocationsEntity.expirationDate && !this.isValidDateRange("Expiration Date", this.entity.itemHierMinMaxAllocationsEntity.expirationDate))
            return;
        if (!this.validateDate(this.entity.itemHierMinMaxAllocationsEntity.expirationDateFormatted)) {
            if (this.entity.itemHierMinMaxAllocationsEntity.expirationDateFormatted == Formats.DatePlaceHolder)
                this.entity.itemHierMinMaxAllocationsEntity.expirationDateFormatted = null;
            else {
                this.showMessage("Invalid Expiration Date ").subscribe(result => {
                    this.setFocusAfterValidation("ExpirationDate");
                });
                return;
            }
        }
        if (this.entity.itemHierMinMaxAllocationsEntity.effectiveDate && this.entity.itemHierMinMaxAllocationsEntity.expirationDate && this.entity.itemHierMinMaxAllocationsEntity.expirationDate < this.entity.itemHierMinMaxAllocationsEntity.effectiveDate) {
            this.showMessage(UserMessages.ExpirationDateError).subscribe(result => {
                this.setFocusAfterValidation("ExpirationDate");
            });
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
            this.showConfirmation('Do you Want to delete the selected Allocations?').subscribe(result => {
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
}

class Entity {
    nodeType: string;
    nodeId: any;
    nodeId1: number;
    nodeParentId1: number;
    contractGroupId: string;
    contractId: number;
    contractName: string;
    indicator: string = "1";
    allocationId: number;
    minMaxId: number;
    itemHierMinMaxAllocationsEntity: ItemHierMinMaxAllocationsEntity = new ItemHierMinMaxAllocationsEntity();
}

class ItemHierMinMaxAllocationsEntity {
    effectiveDate: Date;
    effectiveDateFormatted: string;
    expirationDateFormatted: string;
    expirationDate: Date;
    titleId: number;
    titleDescription: string;
    releaseCode: string;
    releaseGroupDescription: string;
    territoryCode: string;
    territoryName: string;
    allocationPercentage: number;
    allocationAmount: number;
}

class AutoDataSource {
    titleList: Array<ItemData>;
    releaseGroupList: Array<ItemData>;
}