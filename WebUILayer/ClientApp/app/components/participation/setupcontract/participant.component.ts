import { Component, ViewContainerRef, NgZone, Router, Input, Output, EventEmitter } from '../../angular.component';
import { DialogService } from '../../kendo.component';
import { BaseComponent, ItemData, ItemDataComplex, ItemDataInteger } from '../../common/base.component';
import { ParisDBService, AuthenticationService, AutocompleteService } from '../../../../providers/providers.component';
import { GlobalSettings } from '../../../config/global-settings';
import { ToastsManager, ToastOptions } from 'ng2-toastr/ng2-toastr';
import { UserMessages, ApiActionName, Formats } from '../../common/constants';
@Component({
    selector: 'participant',
    templateUrl: './participant.component.html',
    host: { '(window:resize)': 'onWindowResize($event)' }
})
export class ParticipantComponent extends BaseComponent {
    private isOpenSearch: boolean = false;
    @Input('mode') mode;
    @Input('kpScrollHeight') kpScrollHeight;
    @Output('onSaveSuccess') onSaveSuccess = new EventEmitter<any>();
    @Output('onDeleteSuccess') onDeleteSuccess = new EventEmitter<any>();
    @Output("onclickCancel") onclickCancel = new EventEmitter<any>();
    private selectedParticipant: any;
    private roleList: Array<ItemData>;
    private countDetail: CountDetail;

    constructor(public _router: Router, public aservice: AuthenticationService, public _message: DialogService, public toastr: ToastsManager, public vcr: ViewContainerRef, public toastrOptions: ToastOptions, private globalSettings: GlobalSettings, public service: ParisDBService, private zone: NgZone, private autoservice: AutocompleteService) {
        super(_router, aservice, _message, toastr, vcr, toastrOptions, service);
        this.entity = new Entity();
        this.countDetail = new CountDetail();
        this.controllerName = "SetupContract";
    }

    ngOnInit() {
        this.getJobCategoryList();
        this.setEntity();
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
    }

    private onChangeBuyoutDate(value) {
        this.entity.participantEntity.buyoutDateSelected = value;
        this.entity.participantEntity.buyoutDate = value ? this.ConvertToStringDateFormat(value):null;
    }

    private onClearBuyoutDate() {
        this.entity.participantEntity.buyoutDate = this.entity.participantEntity.buyoutDateSelected = null;
    }

    private openFlyoffSearch() {
        this.isOpenSearch = true;
        this.selectedParticipant = null;
    }

    private closeSearch() {
        this.isOpenSearch = false;
    }

    private onFlyOffOk() {
        if (!this.selectedParticipant) {
            this.showMessage(UserMessages.okselectRecord);
            return;
        }
        this.ondblClickflyoff(this.selectedParticipant);
        this.isOpenSearch = false;
    }

    private onClickflyoff(e) {
        this.selectedParticipant = e;
    }

    private ondblClickflyoff(e) {
        this.entity.participantEntity.participantStakeRoleId = e.dataItem.stakeHolderRoleId;
        this.entity.participantEntity.name = e.dataItem.name;
        this.getInputfocusElem();
        this.closeSearch()
    }

    public ClearFlyOffSearch() {
        this.entity.participantEntity.participantStakeRoleId = null;
        this.entity.participantEntity.name = null;
    }

    private getJobCategoryList() {
        this.isLoading = true;
        this.autoservice.GetListItemData({ ItemData: 'part_job_category', itemValue: '1' }, ApiActionName.GetMarketSystemCodeDescriptionList).subscribe(result => {
            this.roleList = result.json();
            if (this.mode != "Add") {
                this.getSelectedRecord();
            }
            if (this.mode != "Delete") {
                this.service.SearchDataForDetail({ nodeType: 'GetParticipantCount', contractId: this.entity.contractId, nodeId1: this.mode == 'Add' ? null : this.entity.nodeId1 }, this.controllerName).subscribe(result => {
                    if (result.json().message.status) {
                        this.countDetail.allParticipantshaveBuyoutDate = result.json().entity.participantEntity.allParticipantshaveBuyoutDate;
                        this.countDetail.onlyCurrentParthasnoBuyoutDate = result.json().entity.participantEntity.onlyCurrentParthasnoBuyoutDate;
                        this.countDetail.noofParticipants = result.json().entity.participantEntity.noofParticipants;
                    }
                    else
                        this.showMessage(result.json().message.lastUserMessage, UserMessages.showMessageTitle, result.json().message.userMessages);
                }, function (error) { this.isLoading = false; });
            }
            this.isLoading = false;
        }, errData => { this.isLoading = false });
    }

    private onRoleChange(value) {
        this.entity.participantEntity.partJobCategoryCode = value ? value : null;
        this.entity.participantEntity.selectedJobCodeData = this.getItemData(this.roleList, value, null);
    }

    private onClickSave() {
        if (this.entity.participantEntity.buyoutDateSelected && !this.isValidDateRange("Buyout Date", this.entity.participantEntity.buyoutDateSelected))
            return;
        if (!this.validateDate(this.entity.participantEntity.buyoutDate)) {
            if (this.entity.participantEntity.buyoutDate == Formats.DatePlaceHolder)
                this.entity.participantEntity.buyoutDate = null;
            else {
                this.showMessage("Invalid Buyout Date").subscribe(result => {
                    this.setFocusAfterValidation("buyoutDate");
                });
                return;
            }
        }
        if (this.mode != "Add") {
            if (!this.entity.participantEntity.buyoutDateSelected) {
                this.showMessage('Since the Buyout Date was removed, Statement Frequency will be copied in to the Active Frequency');
            }
            else {
                this.showMessage('Please check the changes in the Active Frequency');
            }
            if (this.countDetail.noofParticipants > 0 && this.countDetail.allParticipantshaveBuyoutDate == 'N' && this.countDetail.onlyCurrentParthasnoBuyoutDate == 'N' && this.entity.participantEntity.buyoutDate)
                this.showMessage('All Participants have not been bought out. The active frequency has not been set to On Request');
        }
        else {
            if (this.countDetail.noofParticipants > 0 && this.countDetail.allParticipantshaveBuyoutDate == 'N' && this.entity.participantEntity.buyoutDate)
                this.showMessage('All Participants have not been bought out. The active frequency has not been set to On Request');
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
        },function (error) { this.isLoading = false; });
    }

    private onClickDelete() {
        if (this.mode == "Delete")
            this.showConfirmation('Do you Want to delete the selected Participant?').subscribe(result => {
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

    private closeChild() {
        this.onclickCancel.emit();
    }

    private getSelectedRecord(): void {
        this.isLoading = true;
        this.service.SearchDataForDetail(this.entity, this.controllerName).subscribe(result => {
            if (result.json().message.status) {
                this.entity.participantEntity = result.json().entity.participantEntity;
                this.entity.participantEntity.selectedJobCodeData = this.getItemData(this.roleList, this.entity.participantEntity.partJobCategoryCode, null);
                this.entity.participantEntity.buyoutDateSelected = this.entity.participantEntity.buyoutDate ? this.ConvertToDateFormat(this.entity.participantEntity.buyoutDate) : null;
                this.getInputfocusElem();
            }
            else
                this.showMessage(result.json().message.lastUserMessage, UserMessages.showMessageTitle, result.json().message.userMessages);
            this.isLoading = false;
        },function (error) { this.isLoading = false; });
    }
}

class Entity {
    nodeType: string;
    nodeId: any;
    nodeId1: number;
    nodeParentId1: number;
    contractGroupId: string;
    participantEntity: ParticipantEntity = new ParticipantEntity();
}

class ParticipantEntity {
    participantStakeRoleId: number;
    name: string;
    jobCode: number;
    selectedJobCodeData: string;
    buyoutDate: string;
    buyoutDateSelected: Date;
    stakeHolderRoleId: number;
}

class CountDetail {
    allParticipantshaveBuyoutDate: string;
    onlyCurrentParthasnoBuyoutDate: string;
    noofParticipants: number;
}