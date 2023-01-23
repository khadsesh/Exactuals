import { Component, ViewContainerRef, AfterViewInit, Input, Output, EventEmitter, Router  } from '../../angular.component';
import { BaseComponent, ItemData } from '../../common/base.component';
import { ParisDBService, AuthenticationService, AutocompleteService } from '../../../../providers/providers.component';
import { DialogService } from "../../kendo.component";
import { ToastsManager, ToastOptions } from 'ng2-toastr/ng2-toastr';
import { ToasterType, UserMessages, ApiActionName, RouteQueue, ActionFlags } from '../../common/constants';

@Component({
    selector: 'routequeue-contractrouting',
    templateUrl: './routequeuecontractrouting.component.html',
    host: { '(window:resize)': 'onWindowResize($event)' }
})

export class RouteQueueContractRouting extends BaseComponent {
    @Input('mySelection') mySelection: any;
    @Input('multipleGroupIndicator') multipleGroupIndicator: any;

    @Output('onSaveSuccess') onSaveSuccess = new EventEmitter<any>();
    @Output('onclickCancel') onclickCancel = new EventEmitter<any>();
    private contractPreparerList: Array<ItemData> = [];
    private groupDesc: any;

    constructor(public router: Router, public aservice: AuthenticationService, public _message: DialogService, public toastr: ToastsManager, public vcr: ViewContainerRef, public toastrOptions: ToastOptions, public service: ParisDBService, private autoservice: AutocompleteService) {
        super(router, aservice, _message, toastr, vcr, toastrOptions, service);
        this.isLoading = true;
        this.entity = new Entity();
        this.controllerName = 'RouteQueue';
    }

    ngOnInit() {
        this.setEntity();
        this.fillAutocomplete();
    }

    private setEntity() {
        let routeControlIdStr;
        if (this.mySelection.length == 1)
            routeControlIdStr = this.mySelection[0].routeControlId;
        else
            this.mySelection.forEach(d => { routeControlIdStr = routeControlIdStr + routeControlIdStr == "" ? "" : "~" + d.routeControlId });
        this.entity.contractNumber = routeControlIdStr;
    }

    private fillAutocomplete() {
        this.autoservice.GetListItemData({ ItemData: RouteQueue.JobTitleCode, itemValue: RouteQueue.DeptCode }, ApiActionName.GetParticipationUserList).subscribe(result => {
            this.contractPreparerList = result.json();
            this.isLoading = false;
        }, errData => { this.isLoading = false });
    }

    private onContractPreparerTypChange(value) {
        this.entity.contractPreparer = value ? value : null;
        this.entity.contractPreparerData = this.getItemData(this.contractPreparerList, value, null);
    }

    private onClickSave() {
        this.isLoading = true;
        this.disableSaveButton = true;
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
        }, function (error) { this.isLoading = false; });
    }

    private closeChild() {
        this.onclickCancel.emit();
    }
}

class Entity {   
    updateMode: string = "ContractRouting";
    Flag: any = ActionFlags.Update;
}