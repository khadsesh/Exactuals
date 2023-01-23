import { Component, ViewContainerRef, AfterViewInit, Input, Output, EventEmitter, Router } from '../../angular.component';
import { BaseComponent, ItemData } from '../../common/base.component';
import { ParisDBService, AuthenticationService, AutocompleteService } from '../../../../providers/providers.component';
import { DialogService } from "../../kendo.component";
import { ToastsManager, ToastOptions } from 'ng2-toastr/ng2-toastr';
import { ToasterType, UserMessages, ApiActionName, ActionFlags } from '../../common/constants';
import { forkJoin } from "rxjs/observable/forkJoin";

@Component({
    selector: 'routequeue-batchrequest',
    templateUrl: './routequeuebatchrequest.component.html',
    host: { '(window:resize)': 'onWindowResize($event)' }
})

export class RouteQueueBatchRequest extends BaseComponent {
    @Input('mySelection') mySelection: any;
    @Input('multipleGroupIndicator') multipleGroupIndicator: any;

    @Output('onSaveSuccess') onSaveSuccess = new EventEmitter<any>();
    @Output('onclickCancel') onclickCancel = new EventEmitter<any>();
    private requestStatusList: Array<ItemData>;
    private periodEndFormatted: string;

    constructor(public router: Router, public aservice: AuthenticationService, public _message: DialogService, public toastr: ToastsManager, public vcr: ViewContainerRef, public toastrOptions: ToastOptions, public service: ParisDBService, private autoservice: AutocompleteService) {
        super(router, aservice, _message, toastr, vcr, toastrOptions, service);
        this.isLoading = true;
        this.entity = new Entity();
        this.controllerName = 'RouteQueue';
        this.requestStatusList = [];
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
        this.periodEndFormatted = this.ConvertToStringDateFormatFullLength(this.mySelection[0].periodEndDate);
    }

    private fillAutocomplete() {
        forkJoin([this.autoservice.GetListItemData({ ItemData: 'CALC_REASON', itemValue: 1 }, ApiActionName.GetSystemCodeListCommonCode),
        this.service.GetData({ "contractId": this.mySelection[0].groupId, "cGFlag": 'G' }, "SharedServices", "GetCotractGroupHeader"),]).subscribe(results => {
            let headerData = results[1].json().entity;
            results[0].json().forEach(d => {
                if ((d.itemData.toUpperCase() != "SUPPORTING" && d.itemData.toUpperCase() != "CONTRACT TEST") && (headerData.contractFrequency + d.itemData.toUpperCase() != "NOBLIGATION"))
                    this.requestStatusList.push(d);
            });
            this.entity.requestStatusDesc = this.getFirstItemDataFromContainer(this.requestStatusList);
            let value = this.getFirstItemValueFromContainer(this.requestStatusList);
            this.entity.requestStatus = value == "" ? null : value;
            this.isLoading = false;
        }, errData => { this.isLoading = false });
    }

    private onRequestStatusChange(value) {
        this.entity.requestStatusDesc = this.getItemData(this.requestStatusList, value, null);
        this.entity.requestStatus = value;
    }

    private onTemplateStatementAnalysisClick() {
        if (this.entity.templAnalysisIndicator) {
            if (!this.entity.calcStmtIndicator || !this.entity.forceRecalcIndicator) {
                this.entity.calcStmtIndicator = true;
                this.entity.forceRecalcIndicator = true;
            }
        }
    }

    private onClickSave() {
        if (!this.entity.adjustmentIndicator && !this.entity.calcStmtIndicator && !this.entity.sch1Indicator && !this.entity.reconIndicator && !this.entity.hVActivityCalcIndicator && !this.entity.costReconRptIndicator && !this.entity.drilldownRptIndicator) {
            this.showMessage("Please select a report");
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
    Flag:any= ActionFlags.Update;
    adjustmentIndicator: boolean = true;
    calcStmtIndicator: boolean = true;
    forceRecalcIndicator: boolean = true;
    processMode: number = 0;
    residualsCalcIndicator: boolean = false;
    reconIndicator: boolean = false;
    updateMode: string = "ProcessSubmit";
    sch1Indicator: boolean = false;
    childProductIndicator: boolean = false;
    hVActivityCalcIndicator: boolean = false;
    templAnalysisIndicator: boolean = false;
    costReconRptIndicator: boolean = true;
    drilldownRptIndicator: boolean = false;
    preloadRptdataIndicator: boolean = false;
}