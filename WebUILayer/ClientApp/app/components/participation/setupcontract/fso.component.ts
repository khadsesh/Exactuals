import { Component, ViewContainerRef, NgZone, Router, Input, Output, EventEmitter } from '../../angular.component';
import { DialogService } from '../../kendo.component';
import { BaseComponent, ItemData, ItemDataComplex, ItemDataInteger } from '../../common/base.component';
import { ParisDBService, AuthenticationService, AutocompleteService } from '../../../../providers/providers.component';
import { GlobalSettings } from '../../../config/global-settings';
import { ToastsManager, ToastOptions } from 'ng2-toastr/ng2-toastr';
import { UserMessages, ApiActionName, Formats } from '../../common/constants';
import { searchContext } from '../../admin/codesotheritem/codesotheritem.component';
@Component({
    selector: 'fso',
    templateUrl: './fso.component.html',
    host: { '(window:resize)': 'onWindowResize($event)' }
})
export class FSOComponent extends BaseComponent {
    private isFSOOpenSearch: boolean = false;
    @Input('mode') mode;
    @Input('kpScrollHeight') kpScrollHeight;
    @Output('onSaveSuccess') onSaveSuccess = new EventEmitter<any>();
    @Output('onDeleteSuccess') onDeleteSuccess = new EventEmitter<any>();
    @Output("fsoEntityCancel") onclickCancel = new EventEmitter<any>();
    private selectedFSO: any;
    private jobCategoryList: Array<ItemData>;


    constructor(public _router: Router, public aservice: AuthenticationService, public _message: DialogService, public toastr: ToastsManager, public vcr: ViewContainerRef, public toastrOptions: ToastOptions, private globalSettings: GlobalSettings, public service: ParisDBService, private zone: NgZone, private autoservice: AutocompleteService) {
        super(_router, aservice, _message, toastr, vcr, toastrOptions, service);
        this.entity = new Entity();
        this.searchModel = new searchContext();
        this.controllerName = "SetupContract";
    }

    ngOnInit() {
        this.getJobCategoryList();
        this.setEntity();
        if (this.mode != "Add") {
            this.getSelectedRecord();
        }
    }


    private setEntity() {
        let selectedNode = localStorage.getItem("selectedNode") ? JSON.parse(localStorage.getItem("selectedNode")) : null;
        this.entity.nodeType = selectedNode.nodeType;
        this.entity.nodeId = selectedNode.nodeId;
        this.entity.nodeId1 = selectedNode.nodeId1;
        this.entity.nodeParentId1 = selectedNode.nodeParentId1;
        this.entity.flag = this.mode == "Add" ? this.ActionFlags.Add : this.ActionFlags.Update;
        this.entity.fsoEntity.effectiveDate = localStorage.getItem("selectedContractGroup") ? JSON.parse(localStorage.getItem("selectedContractGroup")).effectiveDate : null;
        this.entity.fsoEntity.effectiveDateSelected = this.ConvertToDateFormat(this.entity.fsoEntity.effectiveDate);
    }

    private onChangeEffectiveDate(value) {
        this.entity.fsoEntity.effectiveDateSelected = value ? value : null;
        this.entity.fsoEntity.effectiveDate = value ? this.ConvertToStringDateFormat(value) : null;
    }

    private onClearEffectiveDate() {
        this.entity.fsoEntity.effectiveDate = this.entity.fsoEntity.effectiveDateSelected = null;
    }

    private onChangeExpirationDate(value) {
        this.entity.fsoEntity.expirationDateSelected = value ? value : null;
        this.entity.fsoEntity.expirationDate = value ? this.ConvertToStringDateFormat(value) : null;
    }

    private onClearExpirationDate() {
        this.entity.fsoEntity.expirationDate = this.entity.fsoEntity.expirationDateSelected = null;
    }

    private openFSOFlyoffSearch() {
        this.isFSOOpenSearch = true;
    }

    private closeSearch() {
        this.isFSOOpenSearch = false;
        this.selectedFSO = null;
    }

    private onFlyOffOk() {
        if (!this.selectedFSO) {
            this.showMessage(UserMessages.okselectRecord);
            return;
        }
        this.ondblClickflyoff(this.selectedFSO);
        this.isFSOOpenSearch = false;
    }

    private onClickflyoff(e) {
        this.selectedFSO = e;
    }

    private ondblClickflyoff(e) {
        this.entity.fsoEntity.stakeholderRoleId = e.dataItem.stakeHolderRoleId;
        this.entity.fsoEntity.name = e.dataItem.name;
        this.getInputfocusElem();
        this.closeSearch()
    }

    public postClearFlyOffSearch() {
        this.entity.fsoEntity.stakeholderRoleId = null;
        this.entity.fsoEntity.name = null;
    }

    private getJobCategoryList() {
        this.isLoading = true;
        this.autoservice.GetListItemData({ ItemData: 'part_job_category', itemValue: '1' }, ApiActionName.GetMarketSystemCodeDescriptionList).subscribe(result => {
            this.jobCategoryList = result.json();
            this.isLoading = false;
        }, errData => { this.isLoading = false });
    }

    private onJobCategoryChange(value) {
        this.entity.fsoEntity.jobCategoryCode = value ? value : null;
        this.entity.fsoEntity.selectedJobCategoryData = this.getItemData(this.jobCategoryList, value, null);
    }

    private onClickSave() {
        if (this.entity.fsoEntity.effectiveDateSelected && this.entity.fsoEntity.expirationDateSelected && this.entity.fsoEntity.expirationDateSelected < this.entity.fsoEntity.effectiveDateSelected) {
            this.showMessage(UserMessages.ExpirationDateError).subscribe(result => {
                this.setFocusAfterValidation("expirationDate");
            });
            return;
        }
        if (this.entity.fsoEntity.effectiveDateSelected && !this.isValidDateRange("Effective Date", this.entity.fsoEntity.effectiveDateSelected))
            return;
        if (this.entity.fsoEntity.expirationDateSelected && !this.isValidDateRange("Expiration Date", this.entity.fsoEntity.expirationDateSelected))
            return;
        if (!this.validateDate(this.entity.fsoEntity.expirationDate)) {
            if (this.entity.fsoEntity.expirationDate == Formats.DatePlaceHolder)
                this.entity.fsoEntity.expirationDate = null;
            else {
                this.showMessage("Invalid Expiration Date").subscribe(result => {
                    this.setFocusAfterValidation("expirationDate");
                });
                return;
            }
        }
        this.isLoading = true;
        this.service.InsertUpdateData(this.entity, this.controllerName).subscribe(result => {
            this.message = result.json();
            if (this.message.status) {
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
        if (this.mode == "Delete")
            this.showConfirmation('Do you Want to delete the selected FSO?').subscribe(result => {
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

    private getSelectedRecord(): void {
        this.isLoading = true;
        this.service.SearchDataForDetail(this.entity, this.controllerName).subscribe(result => {
            if (result.json().message.status) {
                this.entity.fsoEntity = result.json().entity.fsoEntity;
                this.entity.fsoEntity.selectedJobCategoryData = this.getItemData(this.jobCategoryList, this.entity.fsoEntity.jobCategoryCode, null);
                this.entity.fsoEntity.effectiveDateSelected = this.ConvertToDateFormat(this.entity.fsoEntity.effectiveDate);
                this.entity.fsoEntity.expirationDateSelected = this.ConvertToDateFormat(this.entity.fsoEntity.expirationDate);
                this.getInputfocusElem();
            }
            else
                this.showMessage(result.json().message.lastUserMessage, UserMessages.showMessageTitle, result.json().message.userMessages);

            this.isLoading = false;
        },
            function (error) { this.isLoading = false; });
    }
}


class Entity {
    nodeType: string;
    nodeId: any;
    nodeId1: number;
    nodeParentId1: number;
    contractGroupId: string;
    fsoEntity: FSOEntity = new FSOEntity();
}

class FSOEntity {
    stakeHolderRoleId: number;
    name: string;
    effectiveDate: string;
    expirationDate: string;
    stakeholderAddressId: number;
    participantId: number;
    jobCategoryCode: number;
    effectiveDateSelected: Date;
    expirationDateSelected: Date;
    selectedJobCategoryData: string;
    statementDisplayIndicator: boolean = true;

}