import { Component, ViewContainerRef, AfterViewInit, Input, Output, EventEmitter, Router, ViewChild } from '../../angular.component';
import { BaseComponent, ItemData } from '../../common/base.component';
import { ParisDBService, AuthenticationService, AutocompleteService } from '../../../../providers/providers.component';
import { DialogService } from "../../kendo.component";
import { ToastsManager, ToastOptions } from 'ng2-toastr/ng2-toastr';
import { ToasterType, UserMessages, Formats } from '../../common/constants';
import { forkJoin } from 'rxjs/observable/forkJoin';

@Component({
    selector: 'setupstmtItemHier-homevideoroyalty',
    templateUrl: './itemhierhomevideoroyalty.component.html',
    host: { '(window:resize)': 'onWindowResize($event)' }
})

export class SetupStmtItemHierHomeVideoRoyaltyComponent extends BaseComponent {
    private autoDataSource: AutoDataSource;
    private mySelection: Object[] = [];
    private showDependency: Boolean;
    @Input('mode') mode;
    @Input('versionId') versionId;
    @Input('itemCode') itemCode;
    @Input('header') header;
    @Input('kpScrollHeight') kpScrollHeight;
    @Output('resultCtrlHeightGet') resultCtrlHeightGet = new EventEmitter<any>();
    @Output('onSaveSuccess') onSaveSuccess = new EventEmitter<any>();
    @Output('onDeleteSuccess') onDeleteSuccess = new EventEmitter<any>();
    @Output('onclickCancel') onclickCancel = new EventEmitter<any>();

    constructor(public router: Router, public aservice: AuthenticationService, public _message: DialogService, public toastr: ToastsManager, public vcr: ViewContainerRef, public toastrOptions: ToastOptions, public service: ParisDBService, private autoservice: AutocompleteService) {
        super(router, aservice, _message, toastr, vcr, toastrOptions, service);
        this.isLoading = true;
        this.entity = new Entity();
        this.autoDataSource = new AutoDataSource();
        this.controllerName = 'SetupStmtItemHierarchy';
        this.config.selectable.mode = "multiple";
    }

    ngOnInit() {
        this.setEntity();
        this.fillAutocomplete();
    }

    ngDoCheck() {
        this.config.height = this.kpScrollHeight - this.calDynamicHeight();
    }

    private calDynamicHeight(): any {
        if (this.topResultCtrlElementView != undefined)
            return this.topResultCtrlElementView.nativeElement.offsetHeight + 25;
    }

    private fillAutocomplete() {
        this.autoDataSource = new AutoDataSource();
        this.isLoading = true;
        this.autoservice.GetListItemData({ itemData: "HV_FORMAT" }, "GetSystemCodeListCommonCode").subscribe(result => {
            this.autoDataSource.MarketTypeData = result.json();
            if (this.mode != "Add")
                this.getSelectedRecordAndGrid();
            else
                this.gridSearch();
        }, errData => { this.isLoading = false; });
    }

    private setEntity() {
        let selectedNode = localStorage.getItem("selectedSetupStmtItemHierarchy") ? JSON.parse(localStorage.getItem("selectedSetupStmtItemHierarchy")) : null;
        let selectedSetupStmtNode = localStorage.getItem("selectedSetupStmtNode") ? JSON.parse(localStorage.getItem("selectedSetupStmtNode")) : null;
        let selectedContractGroup = localStorage.getItem("selectedContractGroup") ? JSON.parse(localStorage.getItem("selectedContractGroup")) : null;
        this.entity.statementId = selectedSetupStmtNode.rootId;
        this.entity.nodeType = selectedNode.nodeType;
        this.entity.nodeId = selectedNode.nodeId;
        this.entity.nodeId1 = selectedNode.nodeId1;
        this.entity.nodeParentId1 = selectedNode.nodeParentId1;
        this.entity.versionId = this.versionId;
        this.entity.flag = this.mode == "Add" ? this.ActionFlags.Add : this.ActionFlags.Update;
        this.entity.itemHierarchyHomeVideoRoyaltyEntity.effectiveDateFormatted = selectedContractGroup.effectiveDate;
        this.entity.itemHierarchyHomeVideoRoyaltyEntity.effectiveDate = this.ConvertToDateFormat(this.entity.itemHierarchyHomeVideoRoyaltyEntity.effectiveDateFormatted);
    }

    private gridSearch() {
        this.isLoading = true;
        this.gridData = null;
        this.GridResult = null;
        this.service.SearchDataForDetail({ versionId: this.versionId, nodeType: "HV_GridResult" }, this.controllerName).subscribe(result => {
            if (result.json().message.status) {
                this.GridResult = result.json().entity.itemHierarchyHomeVideoRoyaltyEntity.itemHierHomeVideoGridEntityList;
                this.loadData();
                this.postLoadGridData();
            }
            else {
                this.showMessage(result.json().message.lastUserMessage, UserMessages.showMessageTitle, result.json().message.userMessages);
                this.loadData();
            }
            this.isLoading = false;
        }, errData => { this.isLoading = false });
    }

    private getSelectedRecordAndGrid() {
        this.isLoading = true;
        forkJoin([this.service.SearchDataForDetail({ versionId: this.versionId, nodeType: this.entity.nodeType }, this.controllerName),
        this.service.SearchDataForDetail({ versionId: this.versionId, nodeType: "HV_GridResult" }, this.controllerName)]).subscribe(results => {
            if (results[0].json().message.status)
                this.setLocalvariables(results[0].json().entity);
            else
                this.showMessage(results[0].json().message.lastUserMessage, UserMessages.showMessageTitle, results[0].json().message.userMessages);
            this.bindGrid(results[1]);
            this.isLoading = false;
        }, error => { this.isLoading = false; });
    }

    public bindGrid(result) {
        this.isLoading = true;
        this.gridData = null;
        this.GridResult = null;
        if (result.json().message.status) {
            this.GridResult = result.json().entity.itemHierarchyHomeVideoRoyaltyEntity.itemHierHomeVideoGridEntityList;
            this.loadData();
            this.postLoadGridData();
        }
        else {
            this.showMessage(result.json().message.lastUserMessage, UserMessages.showMessageTitle, result.json().message.userMessages);
            this.loadData();
        }
        this.isLoading = false;
    }

    private setLocalvariables(resultEntity) {
        this.entity.itemHierarchyHomeVideoRoyaltyEntity = resultEntity.itemHierarchyHomeVideoRoyaltyEntity;
        this.entity.itemHierarchyHomeVideoRoyaltyEntity.effectiveDate = this.ConvertToDateFormat(this.entity.itemHierarchyHomeVideoRoyaltyEntity.effectiveDateFormatted);
        this.entity.itemHierarchyHomeVideoRoyaltyEntity.effectiveDateFormatted = this.ConvertToStringDateFormatFullLength(this.entity.itemHierarchyHomeVideoRoyaltyEntity.effectiveDate);
        this.entity.itemHierarchyHomeVideoRoyaltyEntity.expirationDate = this.ConvertToDateFormat(this.entity.itemHierarchyHomeVideoRoyaltyEntity.expirationDateFormatted);
        this.entity.itemHierarchyHomeVideoRoyaltyEntity.expirationDateFormatted = this.ConvertToStringDateFormatFullLength(this.entity.itemHierarchyHomeVideoRoyaltyEntity.expirationDate);
        this.entity.itemHierarchyHomeVideoRoyaltyEntity.selectedMarketType = this.getItemData(this.autoDataSource.MarketTypeData, this.entity.itemHierarchyHomeVideoRoyaltyEntity.hvFormatCode, null);
        this.getInputfocusElem();
    }

    private onEffectiveDateClear() {
        this.entity.itemHierarchyHomeVideoRoyaltyEntity.effectiveDateFormatted = this.entity.itemHierarchyHomeVideoRoyaltyEntity.effectiveDate = null;
    }

    private onExpirationDateClear() {
        this.entity.itemHierarchyHomeVideoRoyaltyEntity.expirationDate = this.entity.itemHierarchyHomeVideoRoyaltyEntity.expirationDateFormatted = null;
    }

    private onEffectiveDateChange(value) {
        this.entity.itemHierarchyHomeVideoRoyaltyEntity.effectiveDate = value;
        this.entity.itemHierarchyHomeVideoRoyaltyEntity.effectiveDateFormatted = value ? this.ConvertToStringDateFormatFullLength(value) : null;
    }

    private onExpirationDateChange(value) {
        this.entity.itemHierarchyHomeVideoRoyaltyEntity.expirationDate = value;
        this.entity.itemHierarchyHomeVideoRoyaltyEntity.expirationDateFormatted = value ? this.ConvertToStringDateFormatFullLength(value) : null;
    }

    private onMarketTypeDataChange(value) {
        this.entity.itemHierarchyHomeVideoRoyaltyEntity.selectedMarketType = this.getItemData(this.autoDataSource.MarketTypeData, value, null);
        this.entity.itemHierarchyHomeVideoRoyaltyEntity.hvFormatCode = value;
    }

    private closeChild() {
        this.onclickCancel.emit();
    }

    private onClickSave() {
        if (!this.IsAlphaNumeric(this.entity.itemHierarchyHomeVideoRoyaltyEntity.stmtItemCode)) {
            this.showMessage('Item Code accepts only Alpha Numeric').subscribe(result => {
                this.setFocusAfterValidation("itemCode", "HTML");
            });
            return;
        }
        if (this.entity.itemHierarchyHomeVideoRoyaltyEntity.effectiveDateFormatted && !this.isValidDateRange("Effective Date", this.entity.itemHierarchyHomeVideoRoyaltyEntity.effectiveDate))
            return;
        if (this.entity.itemHierarchyHomeVideoRoyaltyEntity.expirationDateFormatted && !this.isValidDateRange("Expiration Date", this.entity.itemHierarchyHomeVideoRoyaltyEntity.expirationDate))
            return;
        if (!this.validateDate(this.entity.itemHierarchyHomeVideoRoyaltyEntity.expirationDateFormatted)) {
            if (this.entity.itemHierarchyHomeVideoRoyaltyEntity.expirationDateFormatted == Formats.DatePlaceHolder)
                this.entity.itemHierarchyHomeVideoRoyaltyEntity.expirationDateFormatted = null;
            else {
                this.showMessage("Invalid Expiration Date ").subscribe(result => {
                    this.setFocusAfterValidation("expirationDate");
                });
                return;
            }
        }
        if (this.entity.itemHierarchyHomeVideoRoyaltyEntity.effectiveDate != null && this.entity.itemHierarchyHomeVideoRoyaltyEntity.expirationDate != null && this.entity.itemHierarchyHomeVideoRoyaltyEntity.expirationDate < this.entity.itemHierarchyHomeVideoRoyaltyEntity.effectiveDate) {
            this.showMessage("Expiration Date should be greater than or equal to Effective Date").subscribe(result => {
                this.setFocusAfterValidation("expirationDate");
            });
            return;
        }
        this.isLoading = true;
        if (this.mySelection && this.mySelection.length > 0) {
            this.entity.itemHierarchyHomeVideoRoyaltyEntity.itemStr = this.entity.itemHierarchyHomeVideoRoyaltyEntity.homeVideoCategoryStr = "";
            this.mySelection.forEach((value, index) => {
                let detail = value as ItemHierHomeVideoGridEntity;
                if (index < this.mySelection.length - 1) {
                    this.entity.itemHierarchyHomeVideoRoyaltyEntity.itemStr += detail.itemCode + "~";
                    this.entity.itemHierarchyHomeVideoRoyaltyEntity.homeVideoCategoryStr += detail.hvCategoryCode + "~";
                }
                else {
                    this.entity.itemHierarchyHomeVideoRoyaltyEntity.itemStr += detail.itemCode;
                    this.entity.itemHierarchyHomeVideoRoyaltyEntity.homeVideoCategoryStr += detail.hvCategoryCode;
                }
            });
        }
        this.entity.itemHierarchyHomeVideoRoyaltyEntity.itemStr = this.entity.itemHierarchyHomeVideoRoyaltyEntity.itemStr == "" ? null : this.entity.itemHierarchyHomeVideoRoyaltyEntity.itemStr;
        this.entity.itemHierarchyHomeVideoRoyaltyEntity.homeVideoCategoryStr = this.entity.itemHierarchyHomeVideoRoyaltyEntity.homeVideoCategoryStr == "" ? null : this.entity.itemHierarchyHomeVideoRoyaltyEntity.homeVideoCategoryStr;
        this.service.InsertUpdateData(this.entity, this.controllerName).subscribe(result => {
            this.message = result.json();
            if (this.message.status) {
                this.message.itemCode = this.entity.itemHierarchyHomeVideoRoyaltyEntity.stmtItemCode;
                this.onSaveSuccess.emit(this.message);
            }
            else {
                this.showMessage(this.message.lastUserMessage, UserMessages.showMessageTitle, this.message.userMessages);
                this.disableSaveButton = false;
            }
            this.isLoading = false;
        },
            function (error) { this.isLoading = false; });
    }

    private onClickDelete() {
        if (this.mode == "Delete") {
            this.showConfirmation('Do you want to delete the selected Home Videos Royalty Item?').subscribe(result => {
                this.confirmResult = result;
                if (this.confirmResult.value) {
                    this.isLoading = true;
                    this.service.SearchDataForDetail({ statementId: this.entity.statementId, nodeType: "ItemDeletion", itemCode: this.itemCode, Indicator: 1 }, this.controllerName).subscribe(result => {
                        if (!result.json().message.status) {
                            this.showDependency = true;
                            this.isLoading = false;
                        }
                        else
                            this.service.DeleteByEntity(this.entity, this.controllerName).subscribe(result => {
                                this.onDeleteSuccess.emit(result.json());
                                this.isLoading = false;
                            }, function (error) { this.isLoading = false; });

                    }, function (error) { this.isLoading = false; });
                }
            })
        }
        else
            this.closeChild();
    }

    private onClickClose() {
        this.showDependency = false;
    }

    public postLoadGridData() {
        this.mySelection = [];
        let j: number = 0;
        for (var i = 1; i <= this.GridResult.length; i++) {
            if (this.GridResult[i - 1].defIndicator == true) {
                j++;
                this.mySelection[j] = this.GridResult[i - 1];
            }
        }
    }

    private onMultiselect(selectedItems) {
        this.mySelection = selectedItems;
    }

    GridModel =
    [{ field: 'defIndicator', title: 'Select', width: 20, filterable: true, template: '<input type="checkbox"[checked] = "dataItem.defIndicator"/>' },
    { field: 'itemCode', title: 'Item Code', width: 80, filterable: true, },
    { field: 'stmtItemDescGrid', title: 'Item Description', width: 100, filterable: true, },
    { field: 'hvCategory', title: 'HV Category', width: 80, filterable: true, },
    { field: 'itemCategory', title: 'Item Category', width: 80, filterable: true, }];

    GridModelComplex =
    [{ field: 'itemCode', title: 'Item Code', width: 80, filterable: true, },
    { field: 'stmtItemDescGrid', title: 'Item Description', width: 100, filterable: true, },
    { field: 'hvCategory', title: 'HV Category', width: 80, filterable: true, },
    { field: 'itemCategory', title: 'Item Category', width: 100, filterable: true, }];
}

class Entity {
    nodeType: string;
    nodeId: any;
    nodeId1: number;
    nodeParentId1: number;
    statementId: number;
    versionId: number;
    itemCode: string;
    contractId: number;
    itemHierarchyHomeVideoRoyaltyEntity: ItemHierarchyHomeVideoRoyaltyEntity = new ItemHierarchyHomeVideoRoyaltyEntity();
}

class ItemHierarchyHomeVideoRoyaltyEntity {
    StatementItemCode: number;
    StmtItemDescription: string;
    effectiveDate: Date;
    expirationDate: Date;
    selectedMarketType: string;
    hvFormatCode: number;
    deductReservesIndicator: Boolean = true;
    effectiveDateFormatted: string;
    expirationDateFormatted: string;
    taxesIndicator: Boolean;
    dutiesIndicator: Boolean;
    advertisingIndicator: Boolean;
    hvRevaldevalIndicator: Boolean;
    hvMfgpkg: Boolean;
    hvMasteringIndicator: Boolean;
    hvFreightshipIndicator: Boolean;
    legalIndicator: Boolean;
    royalGuildIndicator: Boolean;
    otherIndicator: Boolean;
    itemHierHomeVideoGridEntity: ItemHierHomeVideoGridEntity = new ItemHierHomeVideoGridEntity();
    itemStr: string;
    homeVideoCategoryStr: string;
}

class ItemHierHomeVideoGridEntity {
    itemCode: string;
    stmtItemDescGrid: string;
    hvCategory: string;
    itemCategory: string;
    defIndicator: Boolean;
    hvCategoryCode: number;
}
class AutoDataSource {
    MarketTypeData: Array<ItemData>;
}