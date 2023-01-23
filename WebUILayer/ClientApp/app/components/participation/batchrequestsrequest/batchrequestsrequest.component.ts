import { Component, ViewContainerRef, Router } from '../../angular.component';
import { DialogService } from '../../kendo.component';
import { BaseComponent, ItemData } from '../../common/base.component';
import { AuthenticationService, ParisDBService, AutocompleteService, GlobalProdSearch } from '../../../../providers/providers.component';
import { GlobalSettings } from '../../../config/global-settings';
import { ToastsManager, ToastOptions } from 'ng2-toastr/ng2-toastr';
import { UserMessages, Formats, ApiActionName, SystemCodeConstants } from '../../common/constants';
import { forkJoin } from 'rxjs/observable/forkJoin';

@Component({
    selector: 'bat-requests-req',
    templateUrl: './batchrequestsrequest.component.html',
    host: { '(window:resize)': 'onWindowResize($event)' }
})

export class BatchRequestsRequestComponent extends BaseComponent {
    private participationsectionList: Array<ItemData>;
    private reasonList: Array<ItemData>;
    private contractGroupList: Array<ItemData> = [];
    private tempFlyoffSelectedRowData: any;
    private flyOffMode: string;

    constructor(public _router: Router, public aservice: AuthenticationService, public _message: DialogService, public toastr: ToastsManager, public vcr: ViewContainerRef, public toastrOptions: ToastOptions, public service: ParisDBService, private autoservice: AutocompleteService, private globalSettings: GlobalSettings, private globalProdSearch: GlobalProdSearch) {
        super(_router, aservice, _message, toastr, vcr, toastrOptions, service);
        this.isLoading = true;
        this.entity = new Entity();
        this.searchModel = [];
        this.globalProdSearch.singleClickRowSelected.subscribe(row => {
            this.tempFlyoffSelectedRowData = { dataItem: row };
            this.onFlyOffOk();
        });
        this.globalProdSearch.doubleClickRowSelected.subscribe(row => {
            this.ondblClickflyoff(row);
        });
    }

    ngOnInit() {
        this.setWindowAccessId(this.globalSettings);
        this.windowCurrentHeight = window.innerHeight;
        this.SetSpliterHeight(window.innerHeight);
        let searchModelContract = JSON.parse(localStorage.getItem("selectedContractGroup"));
        if (searchModelContract) {
            this.entity.groupId = searchModelContract.groupId;
            this.entity.contractGroupDesc = searchModelContract.contractGroupName;
        }
        this.setEntity();
        this.fillAutocompletes();
    }

    public postSetButtonPanelAccess() {
        this.disableAllButtons()
    }

    private setEntity() {
        this.entity.periodDateFormatted = JSON.parse(localStorage.getItem("batchRequestsRequestMetaData")) ? JSON.parse(localStorage.getItem("batchRequestsRequestMetaData")).periodDateFormatted : null;
        this.entity.periodDate = this.ConvertToDateFormat(this.entity.periodDateFormatted);
    }

    private fillAutocompletes() {
        this.isLoading = true;
        forkJoin([this.autoservice.GetListItemData({ ItemData: 'DEPT', itemValue: '1' }, ApiActionName.GetSystemCodeListCommonCode),
        this.autoservice.GetListItemData({ ItemData: 'CALC_REASON', itemValue: '1' }, ApiActionName.GetSystemCodeListCommonCode)]).subscribe(results => {
            let tempItemParticipationData = [];
            results[0].json().forEach(d => {
                if (d.itemData.indexOf("PARTICIPATIONS") >= 0)
                    tempItemParticipationData.push(d);
            });
            let tempItemCatData = [];
            results[1].json().forEach(d => {
                if (d.itemData.toUpperCase() != "SUPPORTING" && d.itemData.toUpperCase() != "CONTRACT TEST")
                    tempItemCatData.push(d);
            });
            this.participationsectionList = tempItemParticipationData;
            this.entity.participationSectionDesc = this.getItemData(this.participationsectionList, this.entity.participationSectionCode, null);
            this.reasonList = tempItemCatData;
            this.entity.reasonDesc = this.getItemData(this.reasonList, this.entity.reasonCode, null);
            this.setDefaultValues();
            this.isLoading = false;
        }, errData => { this.isLoading = false });
    }

    private onReasonChange(value) {
        this.entity.reasonDesc = this.getItemData(this.reasonList, value, null);
        this.entity.reasonCode = value;
    }

    private onParticipationSectionChange(value) {
        this.entity.participationSectionDesc = this.getItemData(this.participationsectionList, value, null);
        this.entity.participationSectionCode = value;
    }

    private onPeriodDateClear() {
        this.entity.periodDateFormatted = this.entity.periodDate = null;
    }

    private onPeriodDateChange(value) {
        this.entity.periodDate = value;
        this.entity.periodDateFormatted = value ? this.ConvertToStringDateFormatFullLength(value) : null;
    }

    private closeSearch() {
        this.flyOffMode = "";
        this.tempFlyoffSelectedRowData = null;
    }

    private openFlyoffSearch(mode) {
        this.flyOffMode = mode;
        if (mode == 'product')
            this.globalProdSearch.openGlobalProdSearch(true);
    }

    private onClickflyoff(e) {
        this.tempFlyoffSelectedRowData = e;
    }

    private onContractGroupChange(value) {
        this.entity.contractGroupDesc = value === '' ? null : value;
    }

    private ondblClickflyoff(e) {
        switch (this.flyOffMode) {
            case "product":
                this.entity.productId = e.dataItem.productId;
                this.entity.productDesc = e.dataItem.productTitle;
                this.globalProdSearch.openGlobalProdSearch(false);
                break;
            case "contractGroup":
                this.entity.groupId = e.dataItem.contractGroupId;
                this.entity.contractGroupDesc = e.dataItem.contractGroupName;               
                break;
            default: break;
        }
        this.closeSearch();
    }

    private onFlyOffOk() {
        if (!this.tempFlyoffSelectedRowData) {
            this.showMessage(UserMessages.okselectRecord);
            return;
        }
        this.ondblClickflyoff(this.tempFlyoffSelectedRowData);
    }

    public postClearFlyOffSearch(source) {
        switch (source) {
            case "contractGroup":
                this.entity.groupId = null;
                this.entity.contractGroupDesc = null;
                break;
            case "product":
                this.entity.productDesc = null;
                this.entity.productId = null;
                break;
            default: break;
        }
    }

    private onClickSubmit() {
        if (!this.entity.participationSectionCode) {
            this.showMessage("Please select Participation Section").subscribe(result => {
                this.setFocusAfterValidation("participationSection");
            });;
            return false;
        }
        if (!this.entity.reasonCode) {
            this.showMessage("Please select Reason").subscribe(result => {
                this.setFocusAfterValidation("reason");
            });
            return false;
        }
        if (!this.entity.adjustmentIndicator && !this.entity.productReportIndicator && !this.entity.dataStagingReconcilationIndicator && !this.entity.templAnalysisIndicator && !this.entity.hVActivityCalcIndicator && !this.entity.reconcilationReportIndicator && !this.entity.drilldownReportIndicator) {
            this.showMessage("Please select a report");
            return false;
        }
        if (this.entity.adjustmentIndicator || this.entity.productReportIndicator)
            if (!this.entity.groupId) {
                this.showMessage("Please select a contract group").subscribe(result => {
                    this.setFocusAfterValidation("contractGroup", "HTML");
                });
                return false;
            }
        if (this.entity.productReportIndicator || this.entity.dataStagingReconcilationIndicator)
            if (!this.entity.productId && !this.entity.groupId) {
                this.showMessage("Please select a Group or a Product").subscribe(result => {
                    this.setFocusAfterValidation("contractGroup", "HTML");
                });
                return false;
            }
        this.entity.flag = "Add";
        this.isLoading = true;
        this.service.GetData({ IsValidDate: this.convertDateToYYYYMMDDFormat(this.entity.periodDate) }, "SharedServices", "GetDateValidationResult").subscribe(result => {
            if (result.json().entity) {
                this.searchModel.groupId = this.entity.groupId;
                this.searchModel.contractGroupDesc = this.entity.contractGroupDesc;
                this.onClickSaveRecord(this.entity);
                localStorage.setItem("batchRequestsRequestMetaData", JSON.stringify({ "periodDateFormatted": this.entity.periodDateFormatted }));
            }
            else {
                this.showMessage("Please enter a valid Period End Date").subscribe(result => {
                    this.setFocusAfterValidation("periodEndDate");
                });
            }
            this.isLoading = false;
        }, errData => { this.isLoading = false; });
    }

    public postInsertUpdateGrid() {
        this.entity = new Entity();
        this.entity.groupId = this.searchModel.groupId;
        this.entity.contractGroupDesc = this.searchModel.contractGroupDesc;
        this.setDefaultValues();
        this.setEntity();
    }

    private setDefaultValues() {
        this.entity.participationSectionDesc = this.getItemData(this.participationsectionList, this.entity.participationSectionCode, null);
        this.entity.reasonDesc = this.getItemData(this.reasonList, this.entity.reasonCode, null);
    }

    public onChangeContractGroup(value) {
        this.entity.groupId = value ? value : null;
        this.entity.contractGroupDesc = this.getItemData(this.contractGroupList, value, null);
    }

    public onFilterContractGroup(value) {
        if (value.trim().length >= 2) {
            this.searchModel.contractGroupName = value.trim();
            this.autoservice.GetListItemData({ itemData: this.searchModel.contractGroupName }, ApiActionName.GetPrintStmtContractGroupList).subscribe(result => {
                this.contractGroupList = result.json();
            }, errData => { this.isLoading = false; });
        }
    } 
}

class Entity {
    reasonCode: number = parseInt(SystemCodeConstants.CALC_REASON_INFORMATION_CODE);
    reasonDesc: string;
    participationSectionCode: number = parseInt(SystemCodeConstants.PARTICIPATION_SECTION_CODE);
    participationSectionDesc: string;
    periodDateFormatted: string;
    periodDate: Date;
    adjustmentIndicator: boolean = true;
    calcStmtIndicator: boolean = true;
    forceRecalcIndicator: boolean = true;
    templAnalysisIndicator: boolean;
    drilldownReportIndicator: boolean;
    reconcilationReportIndicator: boolean = true;
    statementPackageReportIndicator: boolean;
    processMode: number = 0;
    residualsCalcIndicator: boolean = false;
    hVActivityCalcIndicator: boolean;
    dataStagingReconcilationIndicator: boolean = false;
    productId: number;
    groupId: number;
    productDesc: string;
    contractGroupDesc: string;
    productReportIndicator: boolean;
    includeRelatedProdIndicator: boolean;
}