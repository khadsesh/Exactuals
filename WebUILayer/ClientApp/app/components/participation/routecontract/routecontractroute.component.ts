import { Component, ViewContainerRef, AfterViewInit, Input, Output, EventEmitter, Router } from '../../angular.component';
import { BaseComponent, ItemData } from '../../common/base.component';
import { ParisDBService, AuthenticationService, AutocompleteService } from '../../../../providers/providers.component';
import { DialogService } from "../../kendo.component";
import { ToastsManager, ToastOptions } from 'ng2-toastr/ng2-toastr';
import { UserMessages, RouteContractReassign, ApiActionName, GridRecordNavDirection, ActionFlags } from '../../common/constants';

@Component({
    selector: 'routecontract-route',
    templateUrl: './routecontractroute.component.html',
    host: { '(window:resize)': 'onWindowResize($event)' }
})

export class RouteContractRouteComponent extends BaseComponent {
    @Input('routeControlId') routeControlId;
    @Input('contractGroupDesc') contractGroupDesc;
    @Input('enableAll') enableAll;
    @Output('onSaveSuccess') onSaveSuccess = new EventEmitter<any>();
    @Output('onclickCancel') onclickCancel = new EventEmitter<any>();
    private userTypeList: ItemData[] = new Array<ItemData>();
    private routeList: Array<ItemData>;
    private systemUserCode: string[] = [];
    private selectedUser: string[] = [];
    private routeDescription: string;
    private disableAllControls: boolean;

    constructor(public router: Router, public autoService: AutocompleteService, public aservice: AuthenticationService, public _message: DialogService, public toastr: ToastsManager, public vcr: ViewContainerRef, public toastrOptions: ToastOptions, public service: ParisDBService, private autoservice: AutocompleteService) {
        super(router, aservice, _message, toastr, vcr, toastrOptions, service);
        this.entity = new Entity();
        this.isLoading = true;
        this.controllerName = "RouteContractRoute";
    }

    ngOnInit() {
        this.setEntity();
        this.getGridData({ routeControlId: this.entity.routeControlId });
    }

    private setEntity() {
        this.entity.routeControlId = this.routeControlId;
        if (this.enableAll == true)
            this.entity.disableControls = false;
        else
            this.entity.disableControls = true;
    }

    public postLoadGridData() {
        this.isLoading = true;
        this.userTypeList = [];
        this.selectedUser = [];
        this.disableAllControls = this.GridResult.length > 0 ? (this.GridResult[0].disableAllActivitiesIndicator == "Y" ? true : false) : false;
        this.routeDescription = this.GridResult.length > 0 ? this.GridResult[0].routeDescription : '';
        this.GridResult.forEach((value, index) => {
            let detail = value as Entity;
            if (index < this.GridResult.length) {
                if (detail.currentActivityIndicator) {
                    this.entity.currentActivityIndicator = true;
                    this.entity.deptCode = detail.deptCode;
                    this.entity.jobTitle = detail.jobTitle;
                    this.entity.newRouteControlId = detail.routeControlId;
                    this.entity.assignedToUserId = detail.assignedToUserId;
                }
                this.autoservice.GetListItemData({ itemValue: detail.respDeptCode, itemData: detail.respJobTitleCode }, ApiActionName.GetParticipationUserList).subscribe(result => {
                    this.userTypeList[index] = result.json();
                    this.userTypeDataChange(index, detail.assignedToUserId);
                }, errData => { this.isLoading = false; });
            }
        });
        this.isLoading = false;
    }

    private userTypeDataChange(rowIndex, value) {
        this.selectedUser[rowIndex] = this.getItemData(this.userTypeList[rowIndex], value, null);
        this.systemUserCode[rowIndex] = this.selectedUser[rowIndex] ? value : null;
    }

    private onClickSave() {
        this.GridResult.forEach((d) => {
            if (d.currentActivityIndicator) {
                this.entity.newRouteControlId = d.routeControlId;
                this.entity.assignedToUserId = this.systemUserCode[d.sequenceNumber - 1];
            }
        });
        if (this.entity.assignedToUserId == null) {
            this.showMessage('Please select an item from' + " " + this.entity.deptCode + " " + this.entity.jobTitle);
            return;
        }
        this.isLoading = true;
        this.service.InsertUpdateData(this.entity, this.controllerName).subscribe(result => {
            this.message = result.json();
            if (this.message.status)
                this.onSaveSuccess.emit(this.message);
            else {
                this.showMessage(this.message.lastUserMessage, UserMessages.showMessageTitle, this.message.userMessages);
                this.disableSaveButton = false;
            }
            this.isLoading = false;
        },
            function (error) { this.isLoading = false; });
    }

    private closeChild() {
        this.onclickCancel.emit();
    }

    private onCurrentActivityClick(e) {
        this.GridResult.forEach((d) => {
            if (d.sequenceNumber == e) {
                d.currentActivityIndicator = true;
                this.entity.currentActivityIndicator = true;
                this.entity.deptCode = d.deptCode;
                this.entity.jobTitle = d.jobTitle;
                this.entity.newRouteControlId = d.routeControlId;
                this.entity.assignedToUserId = this.systemUserCode[d.sequenceNumber - 1];
            }
            else {
                this.entity.currentActivityIndicator = false;
                d.currentActivityIndicator = false;
            }
        });
    }
}

class Entity {
    Flag: any = ActionFlags.Update;
    routeControlId: number;
    respDeptCode: number;
    respJobTitleCode: number;
    assignedToUserId: string;
    disableControls: Boolean;
    deptCode: string;
    jobTitle: string;
    currentActivityIndicator: Boolean;
    newRouteControlId: number;
}


