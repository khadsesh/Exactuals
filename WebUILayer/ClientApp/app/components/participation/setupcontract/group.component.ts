import { Component, ViewContainerRef, Router, Renderer, Input, Output, EventEmitter } from '../../angular.component';
import { DialogService, } from '../../kendo.component';
import { ItemDataInteger, BaseComponent } from '../../common/base.component';
import { ParisDBService, AuthenticationService } from '../../../../providers/providers.component';
import { ToastsManager, ToastOptions } from 'ng2-toastr/ng2-toastr';
import { ApiActionName, UserMessages } from '../../common/constants';
import { AutocompleteService } from '../../../../providers/AutocompleteService';
import { forkJoin } from 'rxjs/observable/forkJoin';

@Component({
    selector: 'group',
    templateUrl: './group.component.html',
})

export class GroupComponent extends BaseComponent {
    @Input('mode') mode;
    @Input('kpScrollHeight') kpScrollHeight;
    @Output('onSaveSuccess') onSaveSuccess = new EventEmitter<any>();
    @Output("onclickCancel") onclickCancel = new EventEmitter<any>();
    private autoDataSource: AutoDataSource;

    constructor(public _router: Router, public aservice: AuthenticationService, public _message: DialogService, public toastr: ToastsManager, public vcr: ViewContainerRef, public toastrOptions: ToastOptions, public service: ParisDBService, private renderer: Renderer, private autoservice: AutocompleteService) {
        super(_router, aservice, _message, toastr, vcr, toastrOptions, service);
        this.isLoading = true;
        this.autoDataSource = new AutoDataSource();
        this.entity = new Entity();
        this.controllerName = 'SetupContract';
    }

    ngOnInit() {
        this.setEntity();
        this.fillAutoComplete();
    }

    private setEntity() {
        this.entity.nodeType = JSON.parse(localStorage.getItem("selectedNode")).nodeType;
        if (this.mode != "Add")
            this.entity.groupId = JSON.parse(localStorage.getItem("selectedContractGroup")).groupId;
        this.entity.flag = this.mode == "Add" ? this.ActionFlags.Add : this.ActionFlags.Update;
    }

    private fillAutoComplete() {
        this.autoDataSource = new AutoDataSource();
        this.isLoading = true;
        forkJoin([
            this.autoservice.GetListItemData({}, 'GetContractGroupDepartmentList'),
            this.autoservice.GetListItemData({ itemData: 'GROUP_STATUS' }, ApiActionName.GetSystemCodesList)
        ]
        ).subscribe(results => {
            this.autoDataSource.defaultDepartmentData = results[0].json();
            this.autoDataSource.statusData = results[1].json();
            if (this.mode != "Add") {
                this.service.SearchDataForDetail(this.entity, this.controllerName).subscribe
                    (result => {
                        if (result.json().message.status) {
                            this.entity.groupEntity = result.json().entity.groupEntity;
                            this.entity.groupEntity.defaultDepartmentData = this.getItemDataFromContainer(this.autoDataSource.defaultDepartmentData, result.json().entity.groupEntity.participationDepartmentCode);
                            this.entity.groupEntity.groupStatusData = this.getItemDataFromContainer(this.autoDataSource.statusData, result.json().entity.groupEntity.groupStatusCode);
                            this.getInputfocusElem();
                        }
                        else
                            this.showMessage(result.json().message.lastUserMessage, UserMessages.showMessageTitle, result.json().message.userMessages);
                        this.isLoading = false;
                    })
            }
            else {
                this.entity.groupEntity.participationDepartmentCode = this.autoDataSource.defaultDepartmentData[results[0].json().length - 1].itemValue;
                this.entity.groupEntity.defaultDepartmentData = this.autoDataSource.defaultDepartmentData[results[0].json().length - 1].itemData;
                this.isLoading = false;
            }
        }, errData => { this.isLoading = false });
    }

    private onDefaultDepartmentChange(value) {
        this.entity.groupEntity.participationDepartmentCode = value;
        this.entity.groupEntity.defaultDepartmentData = this.getItemDataFromContainer(this.autoDataSource.defaultDepartmentData, value);
    }

    private onStatusChange(value) {
        this.entity.groupEntity.groupStatusCode = value;
        this.entity.groupEntity.groupStatusData = this.getItemDataFromContainer(this.autoDataSource.statusData, value);
    }

    private onClickSave() {
        this.disableSaveButton = true;
        this.isLoading = true;
        this.service.InsertUpdateData(this.entity, this.controllerName).subscribe(result => {
            this.message = result.json();
            if (this.message.status) {
                this.message = result.json();
                this.disableSaveButton = false;
                this.message.primaryKey = this.message.primaryKey ? this.message.primaryKey : null;
                this.message.parDeptCode = this.entity.groupEntity.participationDepartmentCode;
                this.message.contractGroupDescription = this.entity.groupEntity.contractGroupDescription;
                this.onSaveSuccess.emit(this.message);
                this.getContractRouteStatus();
            }
            else
                this.showMessage(this.message.lastUserMessage, UserMessages.showMessageTitle, this.message.userMessages);
            this.isLoading = false;
        },
            function (error) { this.isLoading = false; });
    }

    private onClickDelete() {
        this.showConfirmation('Deleting a contract group will also delete all the related Contracts, Statements and Items (if any). Want to proceed ?').subscribe(result => {
            this.confirmResult = result;
            if (this.confirmResult.value) {
                this.isLoading = true;
                this.service.DeleteByEntity(this.entity, this.controllerName).subscribe(result => {
                    this.message = result.json();
                    this.isLoading = false;
                    this.onSaveSuccess.emit(this.message);
                },
                    function (error) { this.isLoading = false; });
            }
        });
    }

    closeChild() {
        this.onclickCancel.emit();
    }

    public postInsertUpdateNode() {
        this.onSaveSuccess.emit(this.message);
    }

    private getContractRouteStatus() {
        this.isLoading = true;
        this.service.GetData({}, 'SetupContractGroup', "GetContractRouteStatus").subscribe(result => {
            this.message = result.json();
            this.isLoading = false;
        }, errData => { this.disableSaveButton = true; this.isLoading = false });
    }
}

class Entity {
    nodeType: string;
    groupId: string;
    groupEntity: GroupEntity = new GroupEntity();
}

class GroupEntity {
    contractGroupCode: string;
    contractGroupDescription: string;
    participationDepartmentCode: number;
    groupStatusCode: number;
    abstractUrl: string;
    defaultDepartmentData: string;
    groupStatusData: string;
    asrIndicator: boolean;
}

class AutoDataSource {
    defaultDepartmentData: Array<ItemDataInteger>;
    statusData: Array<ItemDataInteger>;
}