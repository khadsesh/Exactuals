import { Component, ViewContainerRef, Router, Input, Output, EventEmitter, NgZone } from '../../../angular.component';
import { BaseComponent, ItemData } from '../../../common/base.component';
import { ParisDBService, AuthenticationService } from '../../../../../providers/providers.component';
import { DialogService } from '../../../kendo.component';
import { GlobalSettings } from '../../../../config/global-settings';
import { ToastsManager, ToastOptions } from 'ng2-toastr/ng2-toastr';
import { ApiActionName } from '../../../common/constants';
import { AutocompleteService } from '../../../../../providers/AutocompleteService';

@Component({
    selector: 'adjustment-report',
    templateUrl: './adjustmentreport.component.html',
    host: { '(window:resize)': 'onWindowResize($event)' }
})

export class AdjustmentReportComponent extends BaseComponent {
    @Output('onClickOk')
    onClickOk = new EventEmitter<any>();
    @Output('onClickBack')
    onClickBack = new EventEmitter<any>();
    @Input('dayDate') dayDate;
    private contractTypeData: Array<ItemData>;
    private obligationTypeData: Array<ItemData>;

    constructor(public _router: Router, public aservice: AuthenticationService, public _message: DialogService, public toastr: ToastsManager, public vcr: ViewContainerRef, public toastrOptions: ToastOptions, private globalSettings: GlobalSettings, public service: ParisDBService, private autoservice: AutocompleteService, private zone: NgZone) {
        super(_router, aservice, _message, toastr, vcr, toastrOptions, service);
        this.entity = new Entity();
        this.searchModel = new SearchContext();
    }

    ngOnInit() {
        this.setWindowAccessId(this.globalSettings);
        this.SetSpliterHeight(window.innerHeight);
        if (localStorage.getItem("selectedContractGroup")) {
            this.searchModel = JSON.parse(localStorage.getItem("selectedContractGroup"));
            this.isLoading = true;
            this.fillAutoComplete();
            if (this.dayDate) {
                this.entity.periodEnding = this.dayDate;
                this.entity.selectedPeriodEnding = this.ConvertToDateFormat(this.entity.periodEnding);
                this.entity.isValidDate = this.entity.periodEnding ? this.convertDateToYYYYMMDDFormat(this.entity.selectedPeriodEnding) : null;
            }
        }
        else {
            this.isLoading = false;
            this.showMessage('Please select a Contract Group').subscribe(result => {
                this.globalSettings.currentScreen.routelink = "/participation/setup-contract";
                this.navigateToParentChildPage(this.globalSettings, this.zone);
            });
        }
    }

    private fillAutoComplete() {
        this.getContractTypeList();
        this.getObligationTypeList();
    }

    private getContractTypeList() {
        this.autoservice.GetListItemData({ ItemValue: this.searchModel.groupId, ItemData: 'C', SortOrder: "1" }, ApiActionName.GetContractAndObligationList).subscribe(result => {
            this.contractTypeData = result.json();
            this.onContractChange(this.searchModel.contractId);
            this.isLoading = false;
        }, errData => { this.isLoading = false; });
    }

    private getObligationTypeList() {
        this.autoservice.GetListItemData({ ItemValue: this.searchModel.contractId, ItemData: 'O', SortOrder: "1" }, ApiActionName.GetContractAndObligationList).subscribe(result => {
            this.obligationTypeData = result.json();
            this.onObligationChange(this.searchModel.contractId);  // statementId should be set while this page is called from Statement tab
            this.isLoading = false;
        }, errData => { this.isLoading = false; });
    }

    private onContractChange(value) {
        this.entity.contractValue = value ? value : null;
        this.entity.contract = this.getItemData(this.contractTypeData, value, "ALL");
        this.searchModel.contractId = value;
        this.getObligationTypeList()
    }

    private onObligationChange(value) {
        this.entity.obligationValue = value ? value : null;
        this.entity.obligation = this.getItemData(this.obligationTypeData, value, "ALL");
    }

    private onClickCurrentAdjustments() {
        this.entity.currentAdjustments = 1;
    }

    private onClickAllAdjustments() {
        this.entity.currentAdjustments = 0;
    }

    private onChangePeriodEnding(value) {
        value = this.setLastDayOfMonth(value);
        this.entity.selectedPeriodEnding = value;
        this.entity.periodEnding = value ? this.ConvertToStringDateFormatFullLength(value) : null;
        this.entity.isValidDate = value ? this.convertDateToYYYYMMDDFormat(value) : null;
    }

    private onClearPeriodEnding(value) {
        this.entity.periodEnding = this.entity.selectedPeriodEnding = null;
    }

    private onClickedBack() {
        this.onClickBack.emit();
    }

    private onClickedOk() {
        this.isLoading = true;
        this.service.GetData({ IsValidDate: this.entity.isValidDate }, "SharedServices", "GetDateValidationResult").subscribe(result => {
            if (result.json().entity)
                this.onClickOk.emit(this.entity);
            else
                this.showMessage("Please enter a valid Period Ending Date").subscribe(result => {
                    this.setFocusAfterValidation("periodEndingDate");
                });
            this.isLoading = false;
        }, errData => { this.isLoading = false; });
    }

    private onClickedClear() {
        this.entity.periodEnding = this.entity.selectedPeriodEnding = null;
        this.onContractChange(null);
        this.onObligationChange(null);
    }

    oneEcludeExpiredChange(value) {
        value ? this.entity.excludeExpired = 'Y' : this.entity.excludeExpired = null;
    }

    onViewImmediateChange(value) {
        value ? this.entity.viewImmediate = 'Y' : this.entity.viewImmediate = null;
    }
}

class Entity {
    contract: string;
    obligation: string;
    selectedPeriodEnding: Date;
    periodEnding: string;
    contractValue: number;
    obligationValue: number;
    isValidDate: string;
    excludeExpired: string;
    viewImmediate: string = "Y";
    currentAdjustments: number = 0;
}

class SearchContext {
    contractId: number;
    contractGroupId: number;
}