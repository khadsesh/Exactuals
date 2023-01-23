import { Component, ViewContainerRef, AfterViewInit, Input, Output, EventEmitter, Router } from '../../angular.component';
import { BaseComponent, ItemData } from '../../common/base.component';
import { ParisDBService, AuthenticationService, AutocompleteService } from '../../../../providers/providers.component';
import { DialogService } from "../../kendo.component";
import { ToastsManager, ToastOptions } from 'ng2-toastr/ng2-toastr';
import { UserMessages, RouteContractReassign, ApiActionName, ActionFlags } from '../../common/constants';

@Component({
    selector: 'routecontract-reassign',
    templateUrl: './routecontractreassign.component.html',
    host: { '(window:resize)': 'onWindowResize($event)' }
})

export class RouteApprovalReassignComponent extends BaseComponent {
    @Input('routeControlId') routeControlId;
    @Input('contractGroupDesc') contractGroupDesc;
    @Input('mode') mode;
    @Input('enableAll') enableAll;
    @Output('onSaveSuccess') onSaveSuccess = new EventEmitter<any>();
    @Output('onclickCancel') onclickCancel = new EventEmitter<any>();
    private showAssignUser: Boolean = false;
    private userTypeList: ItemData[] = new Array<ItemData>();
    private routeList: Array<ItemData>;
    private systemUserCode: string[] = [];
    private selectedParticipantUser: string[] = [];
    private inputResult: any[];

    constructor(public router: Router, public autoService: AutocompleteService, public aservice: AuthenticationService, public _message: DialogService, public toastr: ToastsManager, public vcr: ViewContainerRef, public toastrOptions: ToastOptions, public service: ParisDBService, private autoservice: AutocompleteService) {
        super(router, aservice, _message, toastr, vcr, toastrOptions, service);
        this.entity = new Entity();
        this.isLoading = true;
        this.controllerName = "RouteContractReassign";
    }

    ngOnInit() {
        this.setEntity();
        if (this.entity.mode == "e")
            this.getRouteId();
        else if (this.entity.mode == "a") {
            this.getProcessIndicator();
            this.fillParticipationRouteList();
        }
    }

    private setEntity() {
        this.entity.routeControlId = this.routeControlId;
        this.entity.mode = this.mode == "e" ? "e" : "a";
        if (this.enableAll == true)
            this.entity.disableControls = false;
        else this.entity.disableControls = true;
    }

    private getProcessIndicator(): void {
        this.service.SearchDataForDetail({ routeControlId: this.entity.routeControlId, mode: this.entity.mode }, this.controllerName).subscribe(result => {
            if (result.json().message.status) {
                this.entity.processIndicatorString = result.json().entity.processIndicatorString;
                if (this.entity.processIndicatorString == "Y") {
                    this.entity.disableProcess = true;
                    this.entity.disableBothPeriods = true;
                }
                else {
                    this.entity.disableProcess = false;
                    this.entity.disableBothPeriods = false;
                }
                this.isLoading = false;
            }
            else {
                this.showMessage(result.json().message.lastUserMessage, UserMessages.showMessageTitle, result.json().message.userMessages);
                this.isLoading = false;
            }
        },
            function (error) { this.isLoading = false; });
    }

    private getRouteId(): void {
        this.service.SearchDataForDetail({ routeControlId: this.entity.routeControlId, mode: this.entity.mode }, this.controllerName).subscribe(result => {
            if (result.json().message.status) {
                this.entity.routeId = result.json().entity.routeId;
                this.fillParticipationRouteList();
            }
            else {
                this.showMessage(result.json().message.lastUserMessage, UserMessages.showMessageTitle, result.json().message.userMessages);
                this.isLoading = false;
            }
        },
            function (error) { this.isLoading = false; });

    }

    private fillParticipationRouteList() {
        this.autoservice.GetListItemData({ itemValue: this.entity.routeControlId, itemData: this.entity.mode }, ApiActionName.GetParticipationRouteList).subscribe(result => {
            this.routeList = result.json();
            if (this.entity.routeId)
                this.onRouteListDataChange(this.entity.routeId);
        }, errData => { this.isLoading = false; });
    }

    private onRouteListDataChange(value) {
        this.entity.selectedRouteDescription = this.getItemData(this.routeList, value, null);
        this.entity.routeId = value;
        if (this.entity.routeId == "") {
            this.showAssignUser = false;
            this.isLoading = false;
        }
        else {
            this.isLoading = true;
            this.inputResult = null;
            this.service.SearchData({ routeControlId: this.entity.routeControlId, routeId: this.entity.routeId }, this.controllerName).subscribe(result => {
                if (result.json().message.status) {
                    this.inputResult = result.json().entityList;
                    this.processAutoComplete();
                }
                else {
                    this.showMessage(result.json().message.lastUserMessage, UserMessages.showMessageTitle, result.json().message.userMessages);
                    this.isLoading = false;
                }
            }, errData => { this.isLoading = false });
            this.showAssignUser = true;
        }
    }

    public processAutoComplete() {
        this.entity.departmentString = "";
        this.entity.jobTitleString = "";
        this.selectedParticipantUser = [];
        this.systemUserCode = [];
        this.userTypeList = [];
        this.inputResult.forEach((value, index) => {
            let detail = value as Entity;
            if (index < this.inputResult.length) {
                this.entity.departmentString = this.entity.departmentString + detail.respDepartmentCode + "~";
                this.entity.jobTitleString = this.entity.jobTitleString + detail.respJobTitleCode + "~";
                this.autoservice.GetListItemData({ itemValue: detail.respDepartmentCode, itemData: detail.respJobTitleCode }, ApiActionName.GetParticipationUserList).subscribe(result => {
                    this.userTypeList[index] = result.json();
                    this.userTypeDataChange(index, detail.assignedToUserId);
                }, errData => { this.isLoading = false; });
            }
        });
        this.entity.departmentString = this.entity.departmentString.substring(0, this.entity.departmentString.lastIndexOf("~"));
        this.entity.jobTitleString = this.entity.jobTitleString.substring(0, this.entity.jobTitleString.lastIndexOf("~"));
        this.isLoading = false;
    }

    private onProcessChange() {
        if (this.entity.processIndicator == true) {
            this.entity.disableCurrentPeriod = true;
            this.entity.currentPeriodIndicator = true;
        }
        else this.entity.disableCurrentPeriod = false;
    }

    private checkFormValid() {
        return ((this.inputResult && (this.inputResult.length == this.selectedParticipantUser.filter(item => item != null).length)) && this.enableAll) ? false : true;
    }

    private userTypeDataChange(rowIndex, value) {
        this.selectedParticipantUser[rowIndex] = this.getItemData(this.userTypeList[rowIndex], value, null);
        this.systemUserCode[rowIndex] = this.selectedParticipantUser[rowIndex] ? value : null;
        if (rowIndex == 0 && value != RouteContractReassign.ProcessManager && this.userTypeList.length > 5)
            this.userTypeDataChange(5, value);
    }

    private onClickSave() {
        this.isLoading = true;
        this.entity.assignedUserString = "";
        this.systemUserCode.forEach((value, index) => {
            this.entity.assignedUserString += this.systemUserCode[index] + "~";
        });
        this.entity.assignedUserString = this.entity.assignedUserString.substring(0, this.entity.assignedUserString.lastIndexOf("~"));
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
}

class Entity {
    Flag: any = ActionFlags.Update;
    routeControlId: number;
    selectedRouteDescription: string;
    routeId: number;
    processIndicator: Boolean = false;
    currentPeriodIndicator: Boolean = true;
    disableCurrentPeriod: Boolean = false;
    departmentDescription: string;
    jobTitle: string;
    rowIndex: number;
    respDepartmentCode: number;
    respJobTitleCode: number;
    departmentString: string;
    jobTitleString: string;
    assignedUserString: string
    assignedToUserId: string;
    mode: string;
    processIndicatorString: string;
    disableProcess: Boolean;
    disableBothPeriods: Boolean;
    disableControls: Boolean;
    sequenceNumberString: string = RouteContractReassign.SequenceNumberString;
}

