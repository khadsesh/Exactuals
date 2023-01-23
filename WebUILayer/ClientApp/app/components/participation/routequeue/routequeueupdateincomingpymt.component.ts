import { Component, ViewContainerRef, Input, Output, EventEmitter,Router} from '../../angular.component';
import { BaseComponent, ItemData } from '../../common/base.component';
import { ParisDBService, AuthenticationService, AutocompleteService } from '../../../../providers/providers.component';
import { DialogService } from "../../kendo.component";
import { ToastsManager, ToastOptions } from 'ng2-toastr/ng2-toastr';
import { ToasterType, UserMessages, ApiActionName, RouteQueue, ActionFlags } from '../../common/constants';
import { forkJoin } from 'rxjs/observable/forkJoin';

@Component({
    selector: 'routequeue-updateincomingpayment',
    templateUrl: './routequeueupdateincomingpymt.component.html',
    host: { '(window:resize)': 'onWindowResize($event)' }
})

export class RouteQueueUpdateIncomingPayment extends BaseComponent {  
    @Input('selectedContractRow') selectedContractRow;
    @Output('onSaveSuccess') onSaveSuccess = new EventEmitter<any>();
    @Output('onclickCancel') onclickCancel = new EventEmitter<any>();
    private deliveryMethodList: Array<ItemData> = [];
    private headerResult: any;

    constructor(public router: Router, public aservice: AuthenticationService, public _message: DialogService, public toastr: ToastsManager, public vcr: ViewContainerRef, public toastrOptions: ToastOptions, public service: ParisDBService, private autoservice: AutocompleteService) {
        super(router, aservice, _message, toastr, vcr, toastrOptions, service);
        this.isLoading = true;
        this.entity = new Entity();
        this.controllerName = 'StmtIncomingGroupViewPymt';
    }

    ngOnInit() {
        this.fillAutocompleteAndHeader();    }
    
    private fillAutocompleteAndHeader() {
        forkJoin([this.autoservice.GetListItemData({ ItemData: 'PYMT_DELIVERY', itemValue: '1' }, ApiActionName.GetSystemCodeListCommonCode),
        this.service.SearchDataForDetail({ contractId: this.selectedContractRow.contractId }, "StmtIncomingGroup")]).subscribe(results => {
            this.deliveryMethodList = results[0].json();
            this.bindHeader(results[1]);
            this.getGridSelectedRecord({ contractId: this.selectedContractRow.contractId, dayId: this.selectedContractRow.dayId });
        }, errData => { this.isLoading = false });
    }

    public postSelectedRecord() {
        if (this.entity) {
            this.entity.selectedDeliveryMethod = this.getItemData(this.deliveryMethodList, this.entity.deliveryMethodCode);
            this.entity.receivedDate = this.ConvertToStringDateFormatFullLength(this.ConvertToDateFormat(this.entity.receivedDate));
            this.entity.selectedDateReceived = this.ConvertToDateFormat(this.entity.receivedDate);
            this.entity.contractId = this.selectedContractRow.contractId;
            this.entity.dayId = this.selectedContractRow.dayId;
            this.entity.creditInd = this.entity.pymtExistsInd == 'N' ? true : this.entity.creditInd;
        }
        else
            this.showMessage("No data to edit");
    }

    private onPaymentDeliveryChange(value) {
        this.entity.deliveryMethodCode = value ? value : null;
        this.entity.selectedDeliveryMethod = this.getItemData(this.deliveryMethodList, value, null);
    }

    private bindHeader(result) {
        if (result.json().message.status)
            this.headerResult = result.json().entity;
        else
            this.showMessage(result.json().message.lastUserMessage, UserMessages.showMessageTitle, result.json().message.userMessages);
    }

    private onClickSave() {
        this.isLoading = true;
        this.disableSaveButton = true;
        this.entity.Flag = ActionFlags.Update;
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
}