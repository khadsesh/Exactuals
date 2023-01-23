import { Component, ViewContainerRef, AfterViewInit, Input, Output, EventEmitter, Router } from '../../angular.component';
import { BaseComponent, ItemData } from '../../common/base.component';
import { ParisDBService, AuthenticationService, AutocompleteService } from '../../../../providers/providers.component';
import { DialogService } from "../../kendo.component";
import { ToastsManager, ToastOptions } from 'ng2-toastr/ng2-toastr';
import { UserMessages, ApiActionName, ActionFlags } from '../../common/constants';

@Component({
    selector: 'routecontract-asssignots',
    templateUrl: './routecontractassignots.component.html',
    host: { '(window:resize)': 'onWindowResize($event)' }
})

export class RouteApprovalAssignOTSComponent extends BaseComponent {
    @Input('routeControlId') routeControlId;
    @Input('contractGroupDesc') contractGroupDesc;
    @Input('departmentCode') departmentCode;
    @Input('jobTitleCode') jobTitleCode;
    @Output('onSaveSuccess') onSaveSuccess = new EventEmitter<any>();
    @Output('onclickCancel') onclickCancel = new EventEmitter<any>();
    private otsUserList: Array<ItemData>;

    constructor(public router: Router, public autoService: AutocompleteService, public aservice: AuthenticationService, public _message: DialogService, public toastr: ToastsManager, public vcr: ViewContainerRef, public toastrOptions: ToastOptions, public service: ParisDBService, private autoservice: AutocompleteService) {
        super(router, aservice, _message, toastr, vcr, toastrOptions, service);
        this.entity = new Entity();
        this.isLoading = true;
        this.controllerName = "RouteContractAssignOTS";
    }

    ngOnInit() {
        this.entity.routeControlId = this.routeControlId;
        this.autoservice.GetListItemData({ itemValue: this.departmentCode, itemData: this.jobTitleCode }, ApiActionName.GetOTSUserList).subscribe(result => {
            let filteredOTSUserData = [];
            result.json().forEach(d => {
                if (d.sort.toUpperCase() == "Y") {
                    filteredOTSUserData.push(d);
                }
            });
            this.otsUserList = filteredOTSUserData;
            this.isLoading = false;
        }, errData => { this.isLoading = false; });
    }


    private onUserDataChange(value) {
        this.entity.selectedOtsUser = this.getItemData(this.otsUserList, value, null);
        this.entity.otsUserValue = value;
    }

    private onClickSave() {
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
}

class Entity {
    Flag: any = ActionFlags.Update;
    otsUserValue: string;
    routeControlId: number;
}

