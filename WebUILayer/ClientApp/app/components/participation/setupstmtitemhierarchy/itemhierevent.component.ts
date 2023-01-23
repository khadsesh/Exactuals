import { Component, ViewContainerRef, Router, Input, Output, EventEmitter } from '../../angular.component';
import { DialogService } from '../../kendo.component';
import { BaseComponent, ItemData } from '../../common/base.component';
import { ParisDBService, AuthenticationService, AutocompleteService } from '../../../../providers/providers.component';
import { GlobalSettings } from '../../../config/global-settings';
import { ToastsManager, ToastOptions } from 'ng2-toastr/ng2-toastr';
import { UserMessages, ApiActionName } from '../../common/constants';
import { forkJoin } from "rxjs/observable/forkJoin";

@Component({
    selector: 'setupstmtItemHier-event',
    templateUrl: './itemhierevent.component.html',
    host: { '(window:resize)': 'onWindowResize($event)' }
})

export class SetupStmtItemHierEventComponent extends BaseComponent {
    @Input('mode') mode;
    @Input('versionId') versionId;
    @Input('eventId') eventId;
    @Input('stmtId') stmtId;
    @Input('kpScrollHeight') kpScrollHeight;
    @Output('onSaveSuccess') onSaveSuccess = new EventEmitter<any>();
    @Output('onDeleteSuccess') onDeleteSuccess = new EventEmitter<any>();
    @Output("onclickCancel") onclickCancel = new EventEmitter<any>();
    @Output('ondblClickEventCodeRow') ondblClickEventCodeRow = new EventEmitter<any>();
    @Output('onselEventCodeRow') onselEventCodeRow = new EventEmitter<any>();
    private autoDataSource: AutoDataSource;
    private isEventOpenSearch: boolean = false;
    private selectedEvent: any;

    constructor(public _router: Router, public aservice: AuthenticationService, public _message: DialogService, public toastr: ToastsManager, public vcr: ViewContainerRef, public toastrOptions: ToastOptions, private globalSettings: GlobalSettings, public service: ParisDBService, private autoservice: AutocompleteService) {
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
        this.entity.nodeParentId1 = this.versionId;
        this.entity.versionId = this.versionId;
        this.entity.eventId = this.eventId;
        this.entity.flag = this.entity.Flag = this.mode == "Add" ? this.ActionFlags.Add : this.ActionFlags.Update;
    }

    private fillAutocomplete() {
        this.isLoading = true;
        forkJoin([this.autoservice.GetListItemData({ ItemData: 'EVENT_TYPE', ItemValue: 1 }, ApiActionName.GetSystemCodeListCommonCode),
        this.autoservice.GetListItemData({ ItemData: 'EVENT_FREQ', ItemValue: 1 }, ApiActionName.GetSystemCodeListCommonCode)]).subscribe(results => {
            this.autoDataSource.eventtypeList = results[0].json();
            this.autoDataSource.eventtypeList.shift();
            this.autoDataSource.eventfrequencyList = results[1].json();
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
        this.entity.itemHierEventEntity = resultEntity.itemHierEventEntity;
        this.entity.versionId = this.versionId;
        this.entity.eventId = this.eventId;
        this.entity.itemHierEventEntity.eventTypeDescription = this.getItemDataFromContainer(this.autoDataSource.eventtypeList, resultEntity.itemHierEventEntity.eventTypeCode);
        this.entity.itemHierEventEntity.eventFrequencyDescription = this.getItemDataFromContainer(this.autoDataSource.eventfrequencyList, resultEntity.itemHierEventEntity.eventFrequencyCode);
        this.entity.itemHierEventEntity.selectionIndicator = 'NEW';
        this.getInputfocusElem();
        this.isLoading = false;
    }

    private onEventTypeChange(value) {
        this.entity.itemHierEventEntity.eventTypeCode = value ? value : null;
        this.entity.itemHierEventEntity.eventTypeDescription = this.getItemDataFromContainer(this.autoDataSource.eventtypeList, value);
    }

    private onEventFrequencyChange(value) {
        this.entity.itemHierEventEntity.eventFrequencyCode = value ? value : null;
        this.entity.itemHierEventEntity.eventFrequencyDescription = this.getItemDataFromContainer(this.autoDataSource.eventfrequencyList, value);
    }

    private onEventRadioChange() {
        this.entity.itemHierEventEntity.eventCode = null;
        this.entity.itemHierEventEntity.eventDescription = null;
        this.entity.itemHierEventEntity.eventTypeDescription = null;
        this.entity.itemHierEventEntity.eventFrequencyDescription = null;
        this.entity.itemHierEventEntity.everyNumber = null;
    }

    private openFlyoffSearch() {
        this.isEventOpenSearch = true;
    }
    private closeSearch() {
        this.isEventOpenSearch = false;
        this.selectedEvent = null;
    }

    private onFlyOffOk() {
        if (!this.selectedEvent) {
            this.showMessage(UserMessages.okselectRecord);
            return;
        }
        this.ondblClickflyoff(this.selectedEvent);
        this.isEventOpenSearch = false;
    }

    private onClickflyoff(e) {
        this.selectedEvent = e;
    }

    private ondblClickflyoff(e) {
        this.entity.itemHierEventEntity.eventCode = e.dataItem.eventCode;
        this.entity.itemHierEventEntity.eventDescription = e.dataItem.eventDescription;
        this.entity.itemHierEventEntity.eventTypeDescription = e.dataItem.typeDescription;
        this.entity.itemHierEventEntity.eventTypeCode = e.dataItem.typeCode;
        this.entity.itemHierEventEntity.eventFrequencyDescription = e.dataItem.freqDescription;
        this.entity.itemHierEventEntity.eventFrequencyCode = e.dataItem.freqCode;
        this.getInputfocusElem();
        this.closeSearch()
    }

    public postClearFlyOffSearch() {
        this.entity.itemHierEventEntity.eventCode = null;
        this.entity.itemHierEventEntity.eventDescription = null;
        this.entity.itemHierEventEntity.eventTypeDescription = null;
        this.entity.itemHierEventEntity.eventFrequencyDescription = null;
    }

    private onClickSave() {
        if (!this.IsAlphaNumeric(this.entity.itemHierEventEntity.eventCode)) {
            this.showMessage('EventCode accepts only Alpha Numeric').subscribe(result => {
                (this.entity.itemHierEventEntity.selectionIndicator == 'NEW' || this.mode == 'Edit') ? this.setFocusAfterValidation("eventCode1", "HTML") : this.setFocusAfterValidation("eventCode2", "HTML");
            });
            return false;
        }
        if ((this.entity.itemHierEventEntity.everyNumber != null) && (this.entity.itemHierEventEntity.eventTypeDescription.toUpperCase() != "RECURRING")) {
            this.showMessage("Event type has to be 'RECURRING' to enter a value in 'Every'").subscribe(result => {
                (this.entity.itemHierEventEntity.selectionIndicator == 'NEW' || this.mode == 'Edit') ? this.setFocusAfterValidation("eventType1", "HTML") : this.setFocusAfterValidation("eventType2", "HTML");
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
            this.showConfirmation('Do you Want to delete the selected Event?').subscribe(result => {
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
        return (!this.entity.itemHierEventEntity.eventCode || !this.entity.itemHierEventEntity.eventDescription || !this.entity.itemHierEventEntity.eventTypeDescription || !this.entity.itemHierEventEntity.eventFrequencyDescription || this.disableSaveButton);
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
    itemHierEventEntity: ItemHierEventEntity = new ItemHierEventEntity();
}

class ItemHierEventEntity {
    eventCode: string;
    eventDescription: string;
    eventTypeCode: number;
    eventFrequencyCode; number;
    inputReqIndicator: boolean = true;
    expressionDescription: string;
    everyNumber: number;
    eventTypeDescription: string;
    eventFrequencyDescription: string;
    selectionIndicator: string = 'NEW';
}

class AutoDataSource {
    eventtypeList: Array<ItemData>;
    eventfrequencyList: Array<ItemData>;
}