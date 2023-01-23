import { Component, ViewContainerRef, Input, Output, EventEmitter, Router } from '../../angular.component';
import { BaseComponent, ItemData } from '../../common/base.component';
import { ParisDBService, AuthenticationService, AutocompleteService, GlobalProdSearch } from '../../../../providers/providers.component';
import { GlobalSettings } from '../../../config/global-settings';
import { DialogService } from "../../kendo.component";
import { ToastsManager, ToastOptions } from 'ng2-toastr/ng2-toastr';
import { ToasterType, UserMessages, ApiActionName, ApplicationId, Formats } from '../../common/constants';
import { forkJoin } from 'rxjs/observable/forkJoin';

@Component({
    selector: 'group-product',
    templateUrl: './groupproduct.component.html',
    host: { '(window:resize)': 'onWindowResize($event)' }
})

export class GroupProductComponent extends BaseComponent {
    private tempFlyoffRow: any;
    private flyOffMode: string = '';
    private autoDataSource: AutoDataSource;
    @Input('mode') mode;
    @Input('kpScrollHeight') kpScrollHeight;
    @Output('onSaveSuccess') onSaveSuccess = new EventEmitter<any>();
    @Output('onDeleteSuccess') onDeleteSuccess = new EventEmitter<any>();
    @Output('onclickCancel') onclickCancel = new EventEmitter<any>();

    constructor(public router: Router, public aservice: AuthenticationService, public _message: DialogService, public toastr: ToastsManager, public vcr: ViewContainerRef, public toastrOptions: ToastOptions, public service: ParisDBService, private autoservice: AutocompleteService, private globalProdSearch: GlobalProdSearch) {
        super(router, aservice, _message, toastr, vcr, toastrOptions, service);
        this.entity = new Entity();
        this.autoDataSource = new AutoDataSource();
        this.controllerName = 'SetupContract';
        this.globalProdSearch.singleClickRowSelected.subscribe(row => {
            this.tempFlyoffRow = { dataItem: row };
            this.onFlyOffOk();
        });
        this.globalProdSearch.doubleClickRowSelected.subscribe(row => {
            this.ondblClickflyoff(row);
        });
    }

    ngOnInit() {
        this.setEntity();
        this.fillAutocomplete();
    }

    private setEntity() {
        let selectedContractGroup = localStorage.getItem("selectedContractGroup") ? JSON.parse(localStorage.getItem("selectedContractGroup")) : null;
        let selectedNode = localStorage.getItem("selectedNode") ? JSON.parse(localStorage.getItem("selectedNode")) : null;
        this.entity.nodeType = selectedNode.nodeType;
        this.entity.nodeId = selectedNode.nodeId;
        this.entity.nodeId1 = selectedNode.nodeId1;
        this.entity.nodeParentId1 = selectedNode.nodeParentId1;
        this.entity.contractId = selectedContractGroup.contractId;
        this.entity.groupId = selectedContractGroup.groupId;
        this.entity.flag = this.mode == "Add" ? this.ActionFlags.Add : this.ActionFlags.Update;
        this.entity.groupProductEntity.effectiveDate = this.ConvertToDateFormat(this.entity.groupProductEntity.effectiveDateFormatted);
    }

    private fillAutocomplete() {
        this.autoDataSource = new AutoDataSource();
        this.isLoading = true;
        this.autoservice.GetListItemData({ ItemValue: this.entity.groupId }, ApiActionName.GetParticipaintContractGroupProductList)
            .subscribe(results => {
                this.autoDataSource.reportAsProduct = results.json();
                if (this.mode != "Add") {
                    this.service.SearchDataForDetail(this.entity, this.controllerName).subscribe
                        (result => {
                            if (result.json().message.status) {
                                this.setLocalvariables(result.json().entity)
                            }
                        })
                }
                else
                    this.isLoading = false;
            }, errData => { this.isLoading = false });
    }

    private setLocalvariables(resultEntity) {
        this.entity.groupProductEntity = resultEntity.groupProductEntity;
        this.entity.groupProductEntity.effectiveDate = this.ConvertToDateFormat(resultEntity.groupProductEntity.effectiveDateFormatted);
        this.entity.groupProductEntity.expirationDate = this.ConvertToDateFormat(resultEntity.groupProductEntity.expirationDateFormatted);
        this.entity.groupProductEntity.expirationDateFormatted = this.entity.groupProductEntity.expirationDate ? this.ConvertToStringDateFormatFullLength(this.entity.groupProductEntity.expirationDate) : null;
        this.entity.groupProductEntity.reportAsProductData = this.getItemDataFromContainer(this.autoDataSource.reportAsProduct, resultEntity.groupProductEntity.reportAsProductId);
        this.getInputfocusElem();
        this.isLoading = false;
    }

    private onReportAsProductChange(value) {
        this.entity.groupProductEntity.reportAsProductId = value ? value : null;
        this.entity.groupProductEntity.reportAsProductData = this.getItemDataFromContainer(this.autoDataSource.reportAsProduct, value);
    }

    private openFlyoffSearch(mode) {
        this.flyOffMode = mode;
        this.globalProdSearch.openGlobalProdSearch(true);
    }

    public postClearFlyOffSearch(source) {
        this.entity.groupProductEntity.productId = this.entity.groupProductEntity.productTitle = null;
    }

    private onClickflyoff(e) {
        this.tempFlyoffRow = e;
    }

    private ondblClickflyoff(e) {
        this.entity.groupProductEntity.productId = e.dataItem.productId;
        this.entity.groupProductEntity.productTitle = this.entity.groupProductEntity.multipleProductHeading = e.dataItem.productTitle;
        this.getInputfocusElem();
        this.closeSearch();
        this.globalProdSearch.openGlobalProdSearch(false);
    }

    private closeSearch() {
        this.flyOffMode = "";
        this.tempFlyoffRow = null;
    }

    private onFlyOffOk() {
        if (!this.tempFlyoffRow) {
            this.showMessage(UserMessages.okselectRecord);
            return;
        }
        this.ondblClickflyoff(this.tempFlyoffRow);
    }

    private onEffectiveDateChange(value) {
        this.entity.groupProductEntity.effectiveDate = value;
        this.entity.groupProductEntity.effectiveDateFormatted = value ? this.ConvertToStringDateFormatFullLength(value) : null;
    }

    private onEffectiveDateClear() {
        this.entity.groupProductEntity.effectiveDate = this.entity.groupProductEntity.effectiveDateFormatted = undefined;
    }

    private onExpirationDateChange(value) {
        this.entity.groupProductEntity.expirationDate = value;
        this.entity.groupProductEntity.expirationDateFormatted = value ? this.ConvertToStringDateFormatFullLength(value) : null;
    }

    private onExpirationDateClear() {
        this.entity.groupProductEntity.expirationDate = this.entity.groupProductEntity.expirationDateFormatted = undefined;
    }

    private closeChild() {
        this.onclickCancel.emit();
    }

    private checkFormValid(): boolean {
        return (!this.entity.groupProductEntity.productId || !this.entity.groupProductEntity.allocatedPercent || !this.entity.groupProductEntity.effectiveDate || this.disableSaveButton);
    }

    private onClickSave() {
        if (this.entity.groupProductEntity.effectiveDate && !this.isValidDateRange("Effective Date", this.entity.groupProductEntity.effectiveDate))
            return;
        if (this.entity.groupProductEntity.expirationDate && !this.isValidDateRange("Expiration Date", this.entity.groupProductEntity.expirationDate))
            return;
        if (!this.validateDate(this.entity.groupProductEntity.expirationDateFormatted)) {
            if (this.entity.groupProductEntity.expirationDateFormatted == Formats.DatePlaceHolder)
                this.entity.groupProductEntity.expirationDateFormatted = null;
            else {
                this.showMessage("Invalid Expiration Date ").subscribe(result => {
                    this.setFocusAfterValidation("expirationDate");
                });
                return;
            }
        }
        if (this.entity.groupProductEntity.effectiveDate && this.entity.groupProductEntity.expirationDate && this.entity.groupProductEntity.expirationDate < this.entity.groupProductEntity.effectiveDate) {
            this.showMessage(UserMessages.ExpirationDateError).subscribe(result => {
                this.setFocusAfterValidation("expirationDate");
            });
            return;
        }
        this.insertUpdate();
    }

    private insertUpdate() {
        this.isLoading = true;
        this.disableSaveButton = true;
        this.service.InsertUpdateData(this.entity, this.controllerName).subscribe(result => {
            this.disableSaveButton = false;
            this.message = result.json();
            this.isLoading = false;
            if (this.message.status) {
                this.onSaveSuccess.emit(this.message);
            }
            else
                this.showMessage(this.message.lastUserMessage, UserMessages.showMessageTitle, this.message.userMessages);
        },
            errData => {
                this.disableSaveButton = false;
                this.isLoading = false;
            });
    }

    private onClickDelete() {
        this.showConfirmation('Do you Want to delete the selected Product?').subscribe(result => {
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
    }
}

class Entity {
    nodeType: string;
    nodeId: any;
    nodeId1: number;
    nodeParentId1: number;
    groupProductEntity: GroupProductEntity = new GroupProductEntity();
}

class GroupProductEntity {
    productId: number;
    productTitle: string;
    allocatedPercent: number = 100.00;
    effectiveDate: Date;
    expirationDate: Date;
    effectiveDateFormatted: string = '01/01/1971';
    expirationDateFormatted: string;
    addToAllContractStmt: boolean;
    reportAsProductId: number;
    reportAsProductData: string;
    multipleProductHeading: string;
    applyToAllIndicator: boolean = false;
}

class AutoDataSource {
    reportAsProduct: Array<ItemData>;
}