import { Component, ViewContainerRef, Router, EventEmitter, Output } from '../../angular.component';
import { BaseComponent } from '../../common/base.component';
import { ParisDBService, AuthenticationService } from '../../../../providers/providers.component';
import { DialogService } from "../../kendo.component";
import { ToastsManager, ToastOptions } from 'ng2-toastr/ng2-toastr';
import { ToasterType, UserMessages, AppsettingsModel } from '../../common/constants';

@Component({
    selector: 'setupcontract-overrideroute',
    templateUrl: './setupcontractoverrideroute.component.html',
    host: { '(window:resize)': 'onWindowResize($event)' }
})

export class SetupContractOverrideRouteComponent extends BaseComponent {
    private groupId: string;
    @Output('onSaveSuccess')
    onSaveSuccess = new EventEmitter<any>();
    @Output("onclickCancel")
    onclickCancel = new EventEmitter<any>();

    constructor(public router: Router, public aservice: AuthenticationService, public _message: DialogService, public toastr: ToastsManager, public vcr: ViewContainerRef, public toastrOptions: ToastOptions, public service: ParisDBService) {
        super(router, aservice, _message, toastr, vcr, toastrOptions, service);
        this.isLoading = true;
        this.entity = new Entity();
        this.controllerName = 'SetupContract';        
    }

    ngOnInit() {
        this.groupId = localStorage.getItem("selectedNode") ? JSON.parse(localStorage.getItem("selectedNode")).nodeId1 : null;
        this.service.SearchDataForDetail({ nodeId1: this.groupId, nodeType: this.entity.nodeType }, this.controllerName).subscribe(result => {
            if (result.json().message.status) {
                this.entity.overrideRouteEntity = result.json().entity.overrideRouteEntity;
                this.entity.overrideRouteEntity.groupId = this.groupId;
                }
            else {
                this.showMessage(result.json().message.lastUserMessage, UserMessages.showMessageTitle, result.json().message.userMessages);
            }
            this.isLoading = false;
        }, errData => { this.isLoading = false });
    }

    onClickSave() {
        this.disableSaveButton = true;
        this.isLoading = true;
        this.service.InsertUpdateData(this.entity, this.controllerName).subscribe(result => {
            this.message = result.json();
            this.disableSaveButton = false;
            this.onSaveSuccess.emit(this.message);
            this.isLoading = false;
        }, errData => { this.isLoading = false });
    }

    closeChild() {
        this.onclickCancel.emit();
    }
}

class Entity {
    nodeType: string = 'OverrideRoute';
    keyId: string;
    overrideRouteEntity: OverrideRouteEntity = new OverrideRouteEntity();
}

class OverrideRouteEntity {
    groupId: number;
    actionType: string;
    periodEnd: string;
}