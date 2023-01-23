import { Component, ViewContainerRef, AfterViewInit, Input, Output, EventEmitter, Router, ViewEncapsulation } from '../../angular.component';
import { BaseComponent, ItemData } from '../../common/base.component';
import { ParisDBService, AuthenticationService, AutocompleteService } from '../../../../providers/providers.component';
import { DialogService } from "../../kendo.component";
import { ToastsManager, ToastOptions } from 'ng2-toastr/ng2-toastr';
import { ToasterType, UserMessages, ApiActionName, RouteQueue, ActionFlags } from '../../common/constants';

@Component({
    selector: 'routequeue-updateactivity',
    templateUrl: './routequeueupdateactivity.component.html',
    host: { '(window:resize)': 'onWindowResize($event)' }
})

export class RouteQueueUpdateActivity extends BaseComponent {
    @Input('mode') mode;
    @Input('mySelection') mySelection: any;
    @Input('multipleGroupIndicator') multipleGroupIndicator: any;

    @Output('onSaveSuccess') onSaveSuccess = new EventEmitter<any>();
    @Output('onclickCancel') onclickCancel = new EventEmitter<any>();
    private reasonTypeList: Array<ItemData> = [];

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
        this.entity.updateMode = this.mode;
        this.entity.reasonTitle = (this.mode == "Ultimate" ? '' : this.mode) + " Reason";
        let routeControlIdStr;
        if (this.mySelection.length == 1)
            routeControlIdStr = this.mySelection[0].routeControlId;
        else
            this.mySelection.forEach(d => { routeControlIdStr = routeControlIdStr + routeControlIdStr == "" ? "" : "~" + d.routeControlId });
        this.entity.contractNumber = routeControlIdStr;
    }

    private fillAutocomplete() {
        let codeType = "";
        switch (this.mode) {
            case "Rework":
                codeType = "REJECT_REASON";
                break;
            case "Ultimate":
                codeType = "ULT_EXCEED_RSN";
                break;
            case "Route to Setup":
                codeType = "REWORK_RSN";
                break;
            default: break;
        }
        this.autoservice.GetListItemData({ ItemData: codeType, itemValue: '1' }, ApiActionName.GetMarketSystemCodeDescriptionList).subscribe(result => {
            if (this.mode == "Route to Setup") {
                let mainResult = result.json();
                this.service.GetData({ "contractId": this.mySelection[0].groupId, "cGFlag": 'G' }, "SharedServices", "GetCotractGroupHeader").subscribe(result => {
                    let headerData = result.json().entity;
                    if (headerData.otsIndicator == true)
                        this.entity.reasonTypeCode = RouteQueue.RouteToSetupReasonOTS;
                    else
                        this.entity.reasonTypeCode = RouteQueue.RouteToSetupReason;
                    mainResult.forEach(d => {
                        if (d.itemValue == this.entity.reasonTypeCode)
                            this.reasonTypeList.push(d);
                    })
                    this.entity.reasonTypeData = this.getItemData(this.reasonTypeList, this.entity.reasonTypeCode, null);
                }, errData => { this.isLoading = false });
            }
            else
                this.reasonTypeList = result.json();
            this.isLoading = false;
        }, errData => { this.isLoading = false });
    }

    private onReasonTypeChange(value) {
        this.entity.reasonTypeCode = value ? value : null;
        this.entity.reasonTypeData = this.getItemData(this.reasonTypeList, value, null);
    }

    private onClickSave() {
        if (this.mode == 'Route to Setup') {
            if (!this.entity.reasonTypeCode) {
                this.showMessage("Please select a reason");
                return false;
            }
        }
        else if (!this.entity.reasonTypeCode || !this.entity.comments) {
            this.showMessage("Please select a reason or enter a comment");
            return false;
        }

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
    Flag: any = ActionFlags.Update;
    updateMode: any;
    comments: any;
    contractNumber: any;
}