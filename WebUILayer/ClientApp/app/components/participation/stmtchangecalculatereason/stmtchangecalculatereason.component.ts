import { Component, ViewContainerRef, Router } from '../../angular.component';
import { DialogService } from "../../kendo.component";
import { BaseComponent, ItemData } from '../../common/base.component';
import { ParisDBService, AuthenticationService, AutocompleteService } from '../../../../providers/providers.component';
import { GlobalSettings } from '../../../config/global-settings';
import { ToastsManager, ToastOptions } from 'ng2-toastr/ng2-toastr';
import { ToasterType, ApiActionName, UserMessages, SystemCodeConstants } from '../../common/constants';
import { ViewChild, ElementRef, Renderer2 } from '@angular/core';

@Component({
    selector: 'stmt-changecalculatereason',
    templateUrl: './stmtchangecalculatereason.component.html',
    host: { '(window:resize)': 'onWindowResize($event)' }
})

export class StmtChangeCalculateReasonComponent extends BaseComponent {
    private mySelection: Object[] = [];
    private tempFlyoffRow: any;
    private calculateReasonList: Array<ItemData>;
    private isContractOpenSearch: boolean = false;
    private btnRollbackPeriodReasonText: string;
    private enableRollbackPeriodButton: boolean = false;

    constructor(public _router: Router, public aservice: AuthenticationService, public _message: DialogService, public toastr: ToastsManager, public vcr: ViewContainerRef, public toastrOptions: ToastOptions, private globalSettings: GlobalSettings, public service: ParisDBService, private autoservice: AutocompleteService) {
        super(_router, aservice, _message, toastr, vcr, toastrOptions, service);
        this.isLoading = true;
        this.entity = new Entity();
    }

    ngOnInit() {
        this.isLoading = true;
        this.overrideActualAccessControl(true, true, true);
        this.setWindowAccessId(this.globalSettings);
        this.SetSpliterHeight(window.innerHeight);
        this.windowCurrentHeight = window.innerHeight;
        this.config.selectable.mode = "multiple";
        this.setEntity();
        this.isLoading = false;
    }

    ngDoCheck() {
        this.config.height = this.setGridViewHeight(50);
    }

    private setEntity() {
        let searchModelContract = JSON.parse(localStorage.getItem("selectedContractGroup"));
        if (searchModelContract) {
            this.entity.groupId = searchModelContract.groupId;
            this.entity.contractgroupName = searchModelContract.contractGroupName;
        }
    }

    private onClickRetrieve() {
        this.isLoading = true;
        this.autoservice.GetListItemData({ itemData: 'CALC_REASON' }, "GetSystemCodeListCommonCode").subscribe(result => {
            let tempItemCatData = [];
            result.json().forEach(d => {
                if (d.itemData.toUpperCase() != "SUPPORTING" && d.itemData.toUpperCase() != "CONTRACT TEST") {
                    tempItemCatData.push(d);
                }
            });
            this.calculateReasonList = tempItemCatData;
            this.entity.reasonCodeData = this.getItemData(this.calculateReasonList, this.entity.reasonCodeValue, null);
            this.getGridData({ groupId: this.entity.groupId, PeriodEndDateFormatted: this.entity.periodEndDateFormatted });

            this.btnRollbackPeriodReasonText = "Rollback for Period " + this.entity.periodEndDateFormatted;
            let periodEnd: string = this.convertDateToYYYYMMDDFormat(this.entity.periodEndDate);
            this.entity.rollbackPeriodComments = ''; 

            this.service.GetData({ groupId: this.entity.groupId, periodEndDate: periodEnd }, this.controllerName, "ValidateContractGroup").subscribe(validationResult => {
                console.log(validationResult.json());

                if (validationResult.json().message.status) {
                    let res = validationResult.json().entity;

                    if (res.validationStatus == 0) {
                        this.enableRollbackPeriodButton = false;
                        this.showToastrMessage(res.validationMessage, '', ToasterType.Error);
                        this.isLoading = false;
                    }
                    else {
                        this.enableRollbackPeriodButton = true;
                    }
                } else {
                    this.showToastrMessage(validationResult.json().message.lastUserMessage, '', ToasterType.Error);
                    this.isLoading = false;
                }
            })
        }, errData => { this.isLoading = false });
    }

    public postLoadGridData() {
        this.mySelection = [];
        let j: number = 0;
        this.GridResult.forEach(d => {
            if (d.updateIndicator == true) {
                this.mySelection[j] = d;
                j++;
            }
        });
    }

    private onMultiselect(selectedItems) {
        this.mySelection = selectedItems;
    }

    private onCalculateReasonChange(value) {
        this.entity.reasonCodeData = this.getItemData(this.calculateReasonList, value, null);
        this.entity.reasonCodeValue = value;
        if (this.entity.reasonCodeValue == SystemCodeConstants.CALC_REASON_INFORMATION_CODE)
            this.entity.disableunfinalize = false;
        else {
            this.entity.disableunfinalize = true;
            this.entity.unfinalizeIndicator = false;
        }
    }

    private onPeriodDateClear() {
        this.entity.periodEndDateFormatted = this.entity.periodEndDate = null;
    }

    private onPeriodDateChange(value) {
        this.entity.periodEndDate = value;
        this.entity.periodEndDateFormatted = value ? this.ConvertToStringDateFormatFullLength(value) : null;
    }

    private openFlyoffSearch() {
        this.isContractOpenSearch = true;
    }

    private closeSearch() {
        this.tempFlyoffRow = null;
        this.isContractOpenSearch = false;
    }

    private onClickFlyoff(e) {
        this.tempFlyoffRow = e;
    }

    private ondblClickflyoff(e) {
        this.entity.groupId = e.dataItem.contractGroupId;
        this.entity.contractgroupName = e.dataItem.contractGroupName;
        this.getInputfocusElem();
        this.closeSearch();
    }

    public postClearFlyOffSearch(source) {
        this.entity.groupId = this.entity.contractgroupName = null;
    }

    private onClickFlyoffOk() {
        if (!this.tempFlyoffRow) {
            this.showMessage(UserMessages.okselectRecord);
            return;
        }
        this.ondblClickflyoff(this.tempFlyoffRow);
    }

    private onClickSave() {
        if (this.gridData.total == 0) {
            this.showMessage("No Statement to Update")
            return;
        }
        if (this.mySelection.length == 0) {
            this.showMessage("Please select at least one Statement to Update")
            return;
        }
        if ((this.entity.unfinalizeIndicator == true) && (this.mySelection.length != this.gridData.total)) {
            this.showMessage("Product Reports are finalized and un-finalized at the Contract Group level, please select all statements.")
            return;
        }
        this.isLoading = true;
        if (this.mySelection && this.mySelection.length > 0) {
            this.entity.updateString = "";
            this.mySelection.forEach((value, index) => {
                let detail = value as Entity;
                if (index < this.mySelection.length - 1) {
                    this.entity.updateString += detail.stmtId + "|";
                }
                else {
                    this.entity.updateString += detail.stmtId;
                }
            });
        }
        this.entity.updateString = this.entity.updateString == "" ? null : this.entity.updateString;
        this.onClickSaveRecord(this.entity);
    }

    public postInsertUpdateGrid() {
        this.onClickRetrieve();
    }

    public onClickRollbackForPeriod() {
        if (!this.entity.rollbackPeriodComments) {
            this.showMessage("Please provide Rollback Comments.");
            return false;
        }

        this.showConfirmation('Are you sure you want to rollback?').subscribe(result => {
            this.confirmResult = result;

            if (this.confirmResult.value) {
                this.isLoading = true;

                let periodEnd: string = this.convertDateToYYYYMMDDFormat(this.entity.periodEndDate);

                this.service.PostData({ groupId: this.entity.groupId, periodEndDate: periodEnd, rollbackComment: this.entity.rollbackPeriodComments }, this.controllerName, "RollbackContractGroup").subscribe(rollbackResult => {
                    console.log(rollbackResult.json());

                    if (rollbackResult.json().status) {
                        this.showToastrMessage('Rollback completed successfully', 'Rollback successful', ToasterType.Info);

                        this.onClickRetrieve();
                    }
                    else {
                        this.showMessage(rollbackResult.json().lastUserMessage);
                    }

                    this.isLoading = false;
                }, function (error) {
                    this.isLoading = false;
                });
            }
        }, function (error) {
            this.isLoading = false;
        });
    }

    GridModel =
        [
            { field: 'statement', title: 'Statement', width: 35, filterable: true, },
            { field: 'partDescription', title: 'Participant', width: 15, filterable: true, },
            { field: 'calculateReason', title: 'Calculate Reason', width: 15, filterable: true, },
            { field: 'stmtFrequency', title: 'Statement Frequency', width: 15, filterable: true, }
        ];
}

class Entity {
    groupId: number;
    stmtId: number;
    periodEndDateFormatted: string;
    sequenceNumber: number;
    updateIndicator: Boolean;
    statement: string;
    netGrossIndicatorString: string;
    partDescription: string;
    previouslyCalculated: string;
    calculateReason: string;
    stmtFrequency: string;
    unfinalizeIndicator: Boolean;
    reasonCodeValue: number = parseInt(SystemCodeConstants.CALC_REASON_INFORMATION_CODE);
    reasonCodeData: string;
    updateString: string;
    periodEndDate: Date;
    selectedCalculateReason: string;
    disableunfinalize: Boolean;
    contractgroupName: string;
    rollbackPeriodComments: string;
}