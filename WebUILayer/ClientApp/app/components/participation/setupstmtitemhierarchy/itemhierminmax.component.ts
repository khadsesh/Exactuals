import { Component, ViewContainerRef, Router, Input, Output, EventEmitter } from '../../angular.component';
import { DialogService } from '../../kendo.component';
import { BaseComponent, ItemData } from '../../common/base.component';
import { ParisDBService, AuthenticationService, AutocompleteService  } from '../../../../providers/providers.component';
import { GlobalSettings } from '../../../config/global-settings';
import { ToastsManager, ToastOptions } from 'ng2-toastr/ng2-toastr';
import { UserMessages, ApiActionName } from '../../common/constants';

@Component({
    selector: 'setupstmtItemHier-minmax',
    templateUrl: './itemhierminmax.component.html',
    host: { '(window:resize)': 'onWindowResize($event)' }
})

export class SetupStmtItemHierMinMaxComponent extends BaseComponent {
    @Input('mode') mode;
    @Input('parentVersionId') parentVersionId;
    @Input('itemCode') itemCode;
    @Input('kpScrollHeight') kpScrollHeight;
    @Output('onSaveSuccess') onSaveSuccess = new EventEmitter<any>();
    @Output('onDeleteSuccess') onDeleteSuccess = new EventEmitter<any>();
    @Output("onclickCancel") onclickCancel = new EventEmitter<any>();
    private autoDataSource: AutoDataSource;

    constructor(public _router: Router, public aservice: AuthenticationService, public _message: DialogService, public toastr: ToastsManager, public vcr: ViewContainerRef, public toastrOptions: ToastOptions, private globalSettings: GlobalSettings, public service: ParisDBService,  private autoservice: AutocompleteService) {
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
        this.entity.itemHierarchyMinMaxEntity.itemCode = this.itemCode;
        this.entity.flag = this.entity.Flag = this.mode == "Add" ? this.ActionFlags.Add : this.ActionFlags.Update;
    }

    private fillAutocomplete() {
        this.isLoading = true;
        this.autoservice.GetListItemData({ ItemData: 'ITEM_ALLOC', ItemValue: 1 }, ApiActionName.GetMarketSystemCodeDescriptionList).subscribe(result =>
        {
            this.autoDataSource.allocationtypeList = result.json();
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
        this.entity.itemHierarchyMinMaxEntity = resultEntity.itemHierarchyMinMaxEntity;
        this.entity.itemHierarchyMinMaxEntity.allocationDescription = this.getItemDataFromContainer(this.autoDataSource.allocationtypeList, resultEntity.itemHierarchyMinMaxEntity.allocationTypeCode);
        this.getInputfocusElem();
        this.isLoading = false;
    }

    private onAllocationTypeChange(value) {
        this.entity.itemHierarchyMinMaxEntity.allocationTypeCode = value ? value : null;
        this.entity.itemHierarchyMinMaxEntity.allocationDescription = this.getItemDataFromContainer(this.autoDataSource.allocationtypeList, value);
        this.entity.itemHierarchyMinMaxEntity.allocationDescription.toUpperCase() == "COUNTRY NEGATIVE AMOUNT" ? this.entity.itemHierarchyMinMaxEntity.minMaxFlatAmount = 0 : this.entity.itemHierarchyMinMaxEntity.minMaxFlatAmount = null;
    }

    private onClickSave() {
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
            this.showConfirmation('Do you Want to delete the selected Min Max?').subscribe(result => {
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
    itemHierarchyMinMaxEntity: ItemHierarchyMinMaxEntity = new ItemHierarchyMinMaxEntity();
}

class ItemHierarchyMinMaxEntity {
    minIndicator: number=0;
    minMaxDescription: string;
    allocationDescription: string;
    minMaxFlatAmount: number;
    expression: string;
    allocationTypeCode: number;
    itemCode: string;
}

class AutoDataSource {
    allocationtypeList: Array<ItemData>;
}