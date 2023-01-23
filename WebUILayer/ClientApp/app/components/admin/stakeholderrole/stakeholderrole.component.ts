import { Component, Inject, ViewEncapsulation, NgZone, AfterViewInit, ViewContainerRef, DoCheck } from '@angular/core';
import { Router, ActivatedRoute } from '@angular/router';
import { GroupDescriptor, process, State } from '@progress/kendo-data-query';
import { GridComponent, GridDataResult, DataStateChangeEvent } from '@progress/kendo-angular-grid';
import { DialogService } from '@progress/kendo-angular-dialog';
import { BaseComponent, ItemData } from '../../common/base.component';
import { ToasterType, SystemCodeConstants, UserMessages, ApiActionName, AssignedUnassigned, Formats } from '../../common/constants';
import { ParisDBService, AuthenticationService, AutocompleteService } from '../../../../providers/providers.component';
import { FormsModule, ControlValueAccessor } from '@angular/forms';
import { ToastsManager, ToastOptions } from 'ng2-toastr/ng2-toastr';
import { GlobalSettings } from "../../../config/global-settings";

@Component({
    selector: 'stakeholderrole',
    templateUrl: './stakeholderrole.component.html',
    encapsulation: ViewEncapsulation.None,
    host: {
        '(window:resize)': 'onWindowResize($event)'
    }
})

export class StakeHolderRoleComponent extends BaseComponent {
    private columns = stakeholderRoleGridModel
    private showAssignRemove: boolean = false;
    private stakeholderRoleAssignData: StakeHolderRoleAssignData;
    private taxRoleTypeData: Array<ItemData>;
    private paymentMethodCodeTypeData: Array<ItemData>;
    private paymentDeliveryTypeData: Array<ItemData>;
    private localvariables: LocalVariables;
    private minorDateOfMaturity: Date = new Date();
    private dualDataSource: Array<ItemData>;
    private dualSelectedDataSource: Array<ItemData>;
    private initialSelectedDataSource: Array<ItemData> = new Array<ItemData>();
    private initialleftDataSource: Array<ItemData> = new Array<ItemData>();
    private taxAuthorityNonSelectionValue: string = "CA";

    constructor(public service: ParisDBService, public AutoService: AutocompleteService, public aservice: AuthenticationService, public _router: Router, private zone: NgZone, private _message: DialogService, private route: ActivatedRoute, public toastr: ToastsManager, vcr: ViewContainerRef, public toastrOptions: ToastOptions, private globalSettings: GlobalSettings) {
        super(_router, aservice, _message, toastr, vcr, toastrOptions, service);
    }

    ngOnInit() {
        this.panSizeMarginForChildPage = 4;
        this.SetSpliterHeight(window.innerHeight);
        this.windowCurrentHeight = window.innerHeight;
        this.setTogglePanel(true, false, false);
        if (this.globalSettings.mySelections.StakeHolderId != undefined) {
            this.entity = new Entity();
            this.localvariables = new LocalVariables();
            this.getStakeHolderRoles();
            this.fillAutocomplete();
            this.sub = this.route.params.subscribe(params => {
                if (this.globalSettings != null && this.globalSettings.routeWinIdMapping != null) {
                    var detail = this.globalSettings.routeWinIdMapping.find(i => i.routeLink == this.currenturl);
                    if (detail != null) {
                        this.buttonPanelAccess.WindowId = detail.winid;
                        this.buttonPanelAccess.EncruptedWindowId = detail.winidencrypted;
                        this.GetWindowAccessForUserRole();
                    }
                }
            });
        }
        else {
            this.showToastrMessage(UserMessages.StakeholderRoleSelectionError, '', ToasterType.Info);
        }
    }

    ngDoCheck() {
        this.config.height = this.setGridViewHeight(50);
    }

    private fillAutocomplete() {
        this.getTaxAreaTypeList();
        this.getPaymentMethodCodeTypeList();
        this.getPaymentDeliveryTypeList();
    }

    private getTaxAreaTypeList() {
        this.taxRoleTypeData = new Array<ItemData>();
        this.AutoService.GetListItemData({ itemValue: 0, itemData: SystemCodeConstants.TAX_AREA }, ApiActionName.GetSystemCodesList).subscribe(result => {
            this.taxRoleTypeData = result.json();
        }, errData => { });
    }

    private getPaymentMethodCodeTypeList() {
        this.paymentMethodCodeTypeData = new Array<ItemData>();
        this.AutoService.GetListItemData({ itemValue: 0, itemData: SystemCodeConstants.PYMT_METHOD_CD }, ApiActionName.GetSystemCodesList).subscribe(result => {
            this.paymentMethodCodeTypeData = result.json();
        }, errData => { });
    }

    private getPaymentDeliveryTypeList() {
        this.paymentDeliveryTypeData = new Array<ItemData>();
        this.AutoService.GetListItemData({ itemValue: 0, itemData: SystemCodeConstants.PYMT_DELIVERY }, ApiActionName.GetSystemCodesList).subscribe(result => {
            this.paymentDeliveryTypeData = result.json();
        }, errData => { });
    }

    private getStakeHolderRoles() {
        this.isLoading = true;
        this.service.SearchData({ StakeHolderId: this.globalSettings.mySelections.StakeHolderId }, this.controllerName).subscribe(result => {
            this.isLoading = false;
            if (result.json().message.status) {
                this.GridResult = result.json().entityList;
                this.loadData();
                this.disableEditDeletewithNoResult();
                this.entity = new Entity();
                if (this.selectedRow)
                    this.onSelectrow(this.selectedRow);
                else
                    this.onReturn();
            }
            else
                this.showToastrMessage(result.json().message.lastUserMessage, '', ToasterType.Error);
        },
            errData => { this.isLoading = false; });
    }

    private getStakeHolderRoleAssigned(): void {
        this.isLoading = true;
        this.service.GetData({ StakeHolderId: this.globalSettings.mySelections.StakeHolderId }, this.controllerName, ApiActionName.GetStakeHolderRoleAssigned).subscribe(result => {
            this.isLoading = false;
            this.dualDataSource = new Array<ItemData>();
            this.dualSelectedDataSource = new Array<ItemData>();
            if (result.json().message.status) {
                this.entity = result.json().entityList;
                for (var i = 0; i < this.entity.length; i++) {
                    this.dualDataSource.push({ itemData: this.entity[i].commonCode, itemValue: this.entity[i].systemCode });
                    if (this.entity[i].status == AssignedUnassigned.Assigned) {
                        this.dualSelectedDataSource.push({ itemData: this.entity[i].commonCode, itemValue: this.entity[i].systemCode });
                    }
                }
                this.initialSelectedDataSource = this.dualSelectedDataSource.slice();
            }
            else
                this.showToastrMessage(result.json().message.lastUserMessage, '', ToasterType.Error);

        },
            errData => { this.isLoading = false; });
    }

    private getStakeHolderRoleDetails() {
        this.isLoading = true;
        this.localvariables.stakeholderRoleId = this.entity.stakeHolderRoleId;
        this.service.SearchDataForDetail({ StakeHolderId: this.globalSettings.mySelections.StakeHolderId, StakeHolderRoleId: this.entity.stakeHolderRoleId }, this.controllerName).subscribe(result => {
            this.isLoading = false;
            this.entity = result.json().entity;
            this.entity.stakeHolderRoleId = this.localvariables.stakeholderRoleId;
            this.localvariables.selectedTaxAreaValue = this.getItemDataFromContainer(this.taxRoleTypeData, this.entity.taxAuthorityCodeDefault);
            this.localvariables.selectedPaymentMethodValue = this.getItemDataFromContainer(this.paymentMethodCodeTypeData, this.entity.paymentMethodCodeDefault);
            this.localvariables.selectedPaymentDeliveryValue = this.getItemDataFromContainer(this.paymentDeliveryTypeData, this.entity.paymentDeliveryCodeDefault);
            this.localvariables.selectedTaxAreaData = this.entity.taxAuthorityCodeDefault;
            this.localvariables.selectedPaymentMethodData = this.entity.paymentMethodCodeDefault;
            this.localvariables.selectedPaymentDeliveryData = this.entity.paymentDeliveryCodeDefault;
            this.minorDateOfMaturity = this.entity.minorDateOfMaturity === null ? null : new Date(this.entity.minorDateOfMaturity);
            this.entity.Flag = this.ActionFlags.Update;
            this.setGridScrollPosition();
        },
            errData => { this.isLoading = false; });
    }

    private addRemoveStakeHolderRoleAssign(data): void {
        this.isLoading = true;
        this.service.PostData(data, this.controllerName, ApiActionName.AddRemoveStakeHolderRoleAssign).subscribe(result => {
            this.isLoading = false;
            this.message = result.json();
            if (this.message.status) {
                this.onCloseAssignRemove();
                this.getStakeHolderRoles();
                this.showToastrMessage(this.message.lastUserMessage, '', ToasterType.Success);
            }
            else {
                this.showToastrMessage(this.message.lastUserMessage, '', ToasterType.Error);
            }
        },
            errData => { this.isLoading = false; this.showToastrMessage(this.message.lastUserMessage, '', ToasterType.Error); });
    }

    private onSelectrow(e) {
        this.selectedRow = e;
        this.setTogglePanel(true, true, false);
        this.entity = e.dataItem;
        this.getStakeHolderRoleDetails();
        this.ChangePanSizeToHalf();
    }

    private onAssignRemoveClick() {
        this.showAssignRemove = true;
        this.getStakeHolderRoleAssigned();
        this.ChangePanSizeToMax();
    }

    private onDoubleClick(e) {
        this.selectedRow = e;
        this.setTogglePanel(true, true, false);
        this.entity = e.dataItem;
        this.getStakeHolderRoleDetails();
        this.ChangePanSizeToMin();
    }

    private onTaxRoleValuechange(value) {
        this.localvariables.selectedTaxAreaData = this.entity.taxAuthorityCodeDefault = value;
        this.localvariables.selectedTaxAreaValue = this.getItemDataFromContainer(this.taxRoleTypeData, value);
    }

    private onPaymentMethodCodeValuechange(value: any) {
        this.localvariables.selectedPaymentMethodData = this.entity.PaymentMethodCodeDefault = value;
        this.localvariables.selectedPaymentMethodValue = this.getItemDataFromContainer(this.paymentMethodCodeTypeData, value);
    }

    private onPaymentDeliveryValuechange(value: any) {
        this.localvariables.selectedPaymentDeliveryData = this.entity.paymentDeliveryCodeDefault = value;
        this.localvariables.selectedPaymentDeliveryValue = this.getItemDataFromContainer(this.paymentDeliveryTypeData, value);
    }

    private onMaturityDateChange(value) {
        this.minorDateOfMaturity = value;
        this.entity.minorDateOfMaturity = this.ConvertToStringDateFormat(value);
    }

    private onClearMaturityDate() {
        this.minorDateOfMaturity = this.entity.minorDateOfMaturity = null;
    }

    private onClickUpdate() {
        if (this.selectedRow) {
            this.entity.Flag = this.ActionFlags.Update;
            this.mode = UserMessages.PageModeEdit;
            this.setTogglePanel(true, true, true);
            this.ChangePanSizeToMin();
            if (this.localvariables.selectedTaxAreaValue == '') {
                this.localvariables.selectedTaxAreaValue = this.taxAuthorityNonSelectionValue;
                this.localvariables.selectedTaxAreaData = this.getItemValueFromContainer(this.taxRoleTypeData, this.taxAuthorityNonSelectionValue);
            }
            this.localvariables.selectedPaymentMethodValue = this.entity.paymentMethodCodeDefault > 0 ? this.getItemDataFromContainer(this.paymentMethodCodeTypeData, this.entity.paymentMethodCodeDefault) : this.paymentMethodCodeTypeData.find(i => i.itemValue == "0").itemData;
            this.localvariables.selectedPaymentDeliveryValue = this.entity.paymentDeliveryCodeDefault > 0 ? this.getItemDataFromContainer(this.paymentDeliveryTypeData, this.entity.paymentDeliveryCodeDefault) : this.paymentDeliveryTypeData.find(i => i.itemValue == "0").itemData;
            this.disableAllButtons();
            this.setGridScrollPosition();
        }
        else
            this.showMessage(UserMessages.OnEditNoRecordSelectedError);
    }

    private onClickSave() {
        if (this.minorDateOfMaturity && !this.isValidDateRange("Date of Maturity", this.minorDateOfMaturity))
            return;
        if (!this.validateDate(this.entity.minorDateOfMaturity)) {
            if (this.entity.minorDateOfMaturity == Formats.DatePlaceHolder)
                this.entity.minorDateOfMaturity = null;
            else {
                this.showMessage("Invalid Date of Maturity");
                return;
            }
        }
        this.entity.StakeHolderId = this.globalSettings.mySelections.StakeHolderId;
        this.entity.StakeHolderRoleId = this.localvariables.stakeholderRoleId;
        this.entity.flag = this.ActionFlags.Update;
        this.disableSaveButton = true;
        this.isLoading = true;
        this.insertUpdateStakeholderRole();
    }

    private onOkAssignRemove() {
        var leftItems = this.differenceWith(this.initialSelectedDataSource, this.dualSelectedDataSource, "itemValue");
        var rightItems = this.differenceWith(this.dualSelectedDataSource, this.initialSelectedDataSource, "itemValue");
        this.createStakeholderAssignData(leftItems, rightItems);
        this.addRemoveStakeHolderRoleAssign(this.stakeholderRoleAssignData.assignData);

    }

    private createStakeholderAssignData(leftItems: Array<ItemData>, rightItems: Array<ItemData>) {
        this.stakeholderRoleAssignData = new StakeHolderRoleAssignData();
        for (var i = 0; i < leftItems.length; i++) {
            var entity = new Entity();
            entity.unAssignRoleCode = leftItems[i].itemValue;
            entity.assignRoleCode = null;
            entity.stakeHolderId = this.globalSettings.mySelections.StakeHolderId;
            this.stakeholderRoleAssignData.assignData.push(entity);
        }
        for (var i = 0; i < rightItems.length; i++) {
            var entity = new Entity();
            entity.unAssignRoleCode = null
            entity.assignRoleCode = rightItems[i].itemValue;;
            entity.stakeHolderId = this.globalSettings.mySelections.StakeHolderId;
            this.stakeholderRoleAssignData.assignData.push(entity);
        }
    }

    private onCloseAssignRemove() {
        this.showAssignRemove = false;
        this.selectedRow = null;
        this.highlightedRows = [];
    }

    private insertUpdateStakeholderRole(): void {
        this.isLoading = true;
        this.entity.taxAuthorityCodeDefault = this.localvariables.selectedTaxAreaData;
        this.entity.paymentMethodCodeDefault = this.localvariables.selectedPaymentMethodData;
        this.entity.paymentDeliveryCodeDefault = this.localvariables.selectedPaymentDeliveryData;
        this.service.InsertUpdateData(this.entity, this.controllerName).subscribe(result => {
            this.disableSaveButton = false;
            this.isLoading = false;
            this.message = result.json();
            if (this.message.status) {
                this.getStakeHolderRoles();
                this.close();
                this.showToastrMessage(this.message.lastUserMessage, '', ToasterType.Success);
                this.setButtonAccessFromActualPageMatrix();
                this.mode = null;
            }
            else
                this.showMessage(this.message.lastUserMessage, UserMessages.showMessageTitle, this.message.userMessages);

        },
            function (error) {
                this.isLoading = false;
            });
    }

    private cleanListContainers() {
        this.dualDataSource = null;
        this.dualSelectedDataSource = null;
        this.initialSelectedDataSource = null;
        this.initialleftDataSource = null;
    }

    closeChild() {
        this.close();
        if (this.selectedRow)
            this.onSelectrow(this.selectedRow);
    }

}

class StakeHolderRoleAssignData {
    public assignData: Array<Entity> = new Array<Entity>();
}

class Entity {
    systemCode: number;
    commonCode: string;
    stakeHolderRoleId: number;
    stakeHolderId: number;
    status: string;
    assignRoleCode: string;;
    unAssignRoleCode: string;;
    logoName: string;
    contactName: string;
    wireAbaNbr: string;
    taxAuthorityCodeDefault: number;
    paymentMethodCodeDefault: number;
    paymentDeliveryCodeDefault: number;
    form1001EffectiveDate: string;
    form1001ExpireDate: string;
    foreignEntityIndicator: boolean;
    minorIndicator: boolean;
    minorDateOfMaturity: string;
    roleDescription: string;
    guildCode: number;
    flag: any;
}

const stakeholderRoleGridModel = [{
    field: 'systemCode',
    title: 'SystemCode',
    width: 0,
    filterable: true,
    hidden: true
}, {
    field: 'commonCode',
    title: 'Role',
    width: 360,
    filterable: true,
    hidden: false
},
{
    field: 'stakeHolderRoleId',
    title: 'StkRoleId',
    width: 0,
    filterable: true,
    hidden: true
}
];

class LocalVariables {
    selectedTaxAreaValue: string;
    selectedTaxAreaData: string;
    selectedPaymentDeliveryValue: string;
    selectedPaymentDeliveryData: string;
    selectedPaymentMethodValue: string;
    selectedPaymentMethodData: string;
    stakeholderRoleId: number;
}