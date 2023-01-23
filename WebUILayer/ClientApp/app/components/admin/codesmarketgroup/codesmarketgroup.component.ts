import { Component, Inject, ViewEncapsulation, NgZone, AfterViewInit, ViewContainerRef } from '@angular/core';
import { Router, ActivatedRoute } from '@angular/router';
import { GroupDescriptor, process, State } from '@progress/kendo-data-query';
import { GridComponent, GridDataResult, DataStateChangeEvent } from '@progress/kendo-angular-grid';
import { DialogService } from '@progress/kendo-angular-dialog';
import { BaseComponent, ButtonPanelAccess, ItemDataComplex, ItemData } from '../../common/base.component';
import { Formats, ToasterType, SearchSetting, SystemCodeConstants, UserMessages, ApiActionName, AssignedUnassigned } from '../../common/constants';
import { ParisDBService, AuthenticationService, AutocompleteService } from '../../../../providers/providers.component';
import { FormsModule, ControlValueAccessor } from '@angular/forms';
import { ToastsManager, ToastOptions } from 'ng2-toastr/ng2-toastr';
import { GlobalSettings } from '../../../config/global-settings';

@Component({
    selector: 'codesmarketgroup',
    templateUrl: './codesmarketgroup.component.html',
    encapsulation: ViewEncapsulation.None,    
    host: {
        '(window:resize)': 'onWindowResize($event)'
    }
})

export class CodesMarketGroupComponent extends BaseComponent {

    private columns = GridModel;
    private localvariables: LocalVariables;
    private marketGroupTypeData: Array<ItemData>;
    private dualDataSource: Array<ItemData>;
    private dualSelectedDataSource: Array<ItemData>;
    private initialSelectedDataSource: Array<ItemData> = new Array<ItemData>();
    private initialleftDataSource: Array<ItemData> = new Array<ItemData>();
    private showAssignRemove: boolean = false;
    private marketGroupAssignData: MarketGroupAssignData;

    constructor(public service: ParisDBService, public AutoService: AutocompleteService, public aservice: AuthenticationService, public _router: Router, private zone: NgZone, private _message: DialogService, private route: ActivatedRoute, public toastr: ToastsManager, vcr: ViewContainerRef, public toastrOptions: ToastOptions, private globalSettings: GlobalSettings) {
        super(_router, aservice, _message, toastr, vcr, toastrOptions, service);
    }

    ngOnInit() {
        this.panSizeMarginForChildPage = 4;
        this.SetSpliterHeight(window.innerHeight);
        this.windowCurrentHeight = window.innerHeight;
        this.localvariables = new LocalVariables();
        this.entity = new Entity();
        this.sub = this.route.params.subscribe(params => {
            if (this.globalSettings != null && this.globalSettings.routeWinIdMapping != null) {
                var detail = this.globalSettings.routeWinIdMapping.find(i => i.routeLink == this.currenturl);
                if (detail != null) {
                    this.buttonPanelAccess.WindowId = detail.winid;
                    this.buttonPanelAccess.EncruptedWindowId = detail.winidencrypted;
                    this.setButtonPanelAccess(true, true, true);
                }
            }
        });
    }

    ngDoCheck() {
        this.config.height = this.setGridViewHeight(50);
    }

    private insertUpdateMarketGroupCodes(): void {
        this.entity.selectedIndicator = this.localvariables.selectedIndicator;
        this.service.InsertUpdateData(this.entity, this.controllerName).subscribe(result => {
            this.disableSaveButton = false;
            this.message = result.json();
            this.isLoading = false;
            if (this.message.status) {
                this.localvariables.selectedIndicator = "";
                this.gridData = null;
                this.marketGroupTypeData = null;
                this.localvariables.selectedMarketGroupData = "";
                this.localvariables.selectedMarketGroupValue = "";
                this.close();
                this.showToastrMessage(this.message.lastUserMessage, '', ToasterType.Success);
                this.localvariables.releaseToMarketGroupCode = null;
                this.setButtonPanelAccess(true, true, true);
                this.setTogglePanel(true, false, false);
                this.ChangePanSizeToMax();
                this.setButtonAccessFromActualPageMatrix();
            }
            else
                this.showMessage(this.message.lastUserMessage, UserMessages.showMessageTitle, this.message.userMessages);
        },
            function (error) {
                this.isLoading = false;
            });
    }

    private deleteMarketGroupCode(): void {
        this.isLoading = true;
        this.disableAllButtons();
        this.service.DeleteByEntity({ selectedIndicator: this.localvariables.selectedIndicator, r2mGroupCode: this.localvariables.selectedMarketGroupValue }, this.controllerName).subscribe(result => {
            this.isLoading = false;
            this.message = result.json();
            if (this.message.status) {
                this.selectedRow = null;
                this.highlightedRows = [];
                this.getMarketGroupTypeList();
                this.localvariables.selectedMarketGroupData = '';
                this.setTogglePanel(true, false, false);
                this.setButtonPanelAccess(true, true, true);
                this.localvariables.selectedIndicator = "";
                this.ChangePanSizeToMax();
                this.showToastrMessage(this.message.lastUserMessage, '', ToasterType.Success);
                this.gridData = null;
            }
            else
                this.showMessage(this.message.lastUserMessage, UserMessages.showMessageTitle, this.message.userMessages);
            this.setButtonAccessFromActualPageMatrix();
        },
            function (error) {
                this.setButtonAccessFromActualPageMatrix();
                this.isLoading = false;
            });
    }

    private getMarketGroupTypeList() {
        this.isLoading = true;
        this.marketGroupTypeData = new Array<ItemData>();

        this.AutoService.GetListItemData({ itemValue: this.localvariables.selectedIndicator, itemData: "" }, ApiActionName.GetMarketGroupList).subscribe(result => {
            this.isLoading = false;
            this.marketGroupTypeData = result.json();
            this.localvariables.selectedMarketGroupData = '';
        }, errData => { this.isLoading = false; });
    }

    private getMarketGroupListAll() {
        this.isLoading = true;
        this.service.SearchData(this.entity, this.controllerName).subscribe(result => {
            this.isLoading = false;
            if (result.json().message.status) {
                this.GridResult = result.json().entityList;
                this.loadData();
            }
            else {
                this.showMessage(result.json().message.lastUserMessage);
            }
        },
            errData => { this.isLoading = false; });
    }

    private getMarketGroupDetail() {
        this.isLoading = true;
        this.entity.selectedIndicator = this.localvariables.selectedIndicator;
        this.service.SearchDataForDetail(this.entity, this.controllerName).subscribe(result => {
            this.isLoading = false;
            if (result.json().message.status) {
                this.entity = result.json().entity;
                this.entity.selectedIndicator = this.localvariables.selectedIndicator;
                this.entity.Flag = this.ActionFlags.Update;
                this.getInputfocusElem();
                this.setGridScrollPosition();
            }
            else {
                this.showMessage(result.json().message.lastUserMessage);

            }
        },
            errData => { this.isLoading = false; });
    }

    private getMarketGroupAssigned(): void {
        this.isLoading = true;
        this.service.GetData(this.entity, this.controllerName, ApiActionName.GetMarketGroupAssign).subscribe(result => {
            this.dualDataSource = new Array<ItemData>();
            this.dualSelectedDataSource = new Array<ItemData>();
            this.isLoading = false;
            if (result.json().message.status) {
                this.entity = result.json().entityList;
                this.entity.selectedIndicator = this.localvariables.selectedIndicator;
                this.entity.r2mGroupCode = this.localvariables.selectedMarketGroupValue;
                for (var i = 0; i < this.entity.length; i++) {
                    this.dualDataSource.push({ itemData: this.entity[i].r2mDescription, itemValue: this.entity[i].r2mCode });
                    if (this.entity[i].status == AssignedUnassigned.Assigned) {
                        this.dualSelectedDataSource.push({ itemData: this.entity[i].r2mDescription, itemValue: this.entity[i].r2mCode });
                    }
                }
                this.initialSelectedDataSource = this.dualSelectedDataSource.slice();

            }

        },
            errData => { this.isLoading = false; });
    }

    private addRemoveMarketCodeAssign(data): void {
        this.isLoading = true
        this.service.PostData(data, this.controllerName, ApiActionName.AddRemoveMarketCodeAssign).subscribe(result => {
            this.message = result.json();
            this.isLoading = false;
            if (this.message.status) {
                this.onCloseAssignRemove();
                this.entity.r2mGroupCode = this.localvariables.selectedMarketGroupValue;
                this.entity.selectedIndicator = this.localvariables.selectedIndicator;
                this.getMarketGroupListAll();
                this.showToastrMessage(this.message.lastUserMessage, '', ToasterType.Success);
            }
            else {
                this.showMessage(this.message.lastUserMessage, UserMessages.showMessageTitle, this.message.userMessages);
                this.onCloseAssignRemove();
            }
        }
            ,
            errData => { this.isLoading = false; this.onCloseAssignRemove(); });
    }

    private createMarketGroupAssignData(leftItems: Array<ItemData>, rightItems: Array<ItemData>) {
        this.marketGroupAssignData = new MarketGroupAssignData();
        for (var i = 0; i < leftItems.length; i++) {
            var entity = new Entity();
            entity.unAssignMarketCode = leftItems[i].itemValue;
            entity.assignMarketCode = null;
            entity.selectedIndicator = this.localvariables.selectedIndicator;
            entity.r2mGroupCode = this.localvariables.selectedMarketGroupValue
            this.marketGroupAssignData.assignData.push(entity);
        }
        for (var i = 0; i < rightItems.length; i++) {
            var entity = new Entity();
            entity.unAssignMarketCode = null
            entity.assignMarketCode = rightItems[i].itemValue;;
            entity.selectedIndicator = this.localvariables.selectedIndicator;
            entity.r2mGroupCode = this.localvariables.selectedMarketGroupValue
            this.marketGroupAssignData.assignData.push(entity);
        }
    }

    private onClickSave() {
        this.disableSaveButton = true;
        this.isLoading = true;
        this.insertUpdateMarketGroupCodes();
    }

    private onOkAssignRemove() {
        var leftItems = this.differenceWith(this.initialSelectedDataSource, this.dualSelectedDataSource, "itemValue");
        var rightItems = this.differenceWith(this.dualSelectedDataSource, this.initialSelectedDataSource, "itemValue");
        this.createMarketGroupAssignData(leftItems, rightItems);
        this.addRemoveMarketCodeAssign(this.marketGroupAssignData.assignData);
    }

    private onAssignRemoveClick() {
        if (!this.localvariables.releaseToMarketGroupCode) {
            this.showMessage(UserMessages.CodesMarketGroupResidualParticipationSelectError);
            return;
        }
        this.showAssignRemove = true;
        this.getMarketGroupAssigned();
        this.ChangePanSizeToMax();
    }

    private onCloseAssignRemove() {
        this.showAssignRemove = false;
    }

    private onRdParticipationsClick() {
        this.localvariables.selectedIndicator = this.entity.selectedIndicator = "2";
        this.localvariables.selectedMarketGroupData = '';
        this.localvariables.selectedMarketGroupValue = '';
        this.getMarketGroupTypeList();
        this.gridData = null;
        this.setButtonPanelAccess(false, true, true);
    }

    private onRdResidualClick() {
        this.localvariables.selectedIndicator = this.entity.selectedIndicator = "1";
        this.localvariables.selectedMarketGroupData = '';
        this.localvariables.selectedMarketGroupValue = '';
        this.getMarketGroupTypeList();
        this.gridData = null;
        this.setButtonPanelAccess(false, true, true);
    }

    private onMarketGroupeChange(value: any) {
        if (!value) {
            this.buttonPanelAccess.DisableEdit = true;
            this.buttonPanelAccess.DisableDelete = true;
        }
        else {
            this.buttonPanelAccess.DisableEdit = false;
            this.buttonPanelAccess.DisableDelete = false;
        }
        this.GetWindowAccessForUserRole();
        this.localvariables.selectedMarketGroupValue = value;
        this.localvariables.selectedMarketGroupData = this.getItemDataFromContainer(this.marketGroupTypeData, value);
        this.localvariables.releaseToMarketGroupCode = this.entity.r2mGroupCode = value;
        this.getMarketGroupListAll()

    }

    private onClickAdd() {
        if (!this.localvariables.selectedIndicator) {
            this.showMessage(UserMessages.CodesMarketGroupResidualParticipationSelectError);
            return;
        }
        this.disableAllButtons();
        this.mode = UserMessages.PageModeAdd;
        this.entity = new Entity();
        this.setTogglePanel(true, true, true);
        this.ChangePanSizeToMin();
        this.entity.Flag = this.ActionFlags.Add;
    }

    private onClickUpdate() {
        if (this.localvariables.releaseToMarketGroupCode) {
            this.selectedRow = 'selected';
            this.disableAllButtons();
            this.entity.r2mGroupCode = this.localvariables.releaseToMarketGroupCode;
            this.setTogglePanel(true, true, true);
            this.ChangePanSizeToMin();
            this.entity.Flag = this.ActionFlags.Update;
            this.mode = UserMessages.PageModeEdit;
            this.getMarketGroupDetail()
        }
        else {
            this.showMessage(UserMessages.CodesMarketGroupResidualParticipationSelectError);
        }
    }

    private onClickDelete() {
        if (this.localvariables.releaseToMarketGroupCode) {
            this.showConfirmation().subscribe(result => {
                this.confirmResult = result;
                if (this.confirmResult.value)
                    this.deleteMarketGroupCode();
            });
        }
        else
            this.showMessage(UserMessages.MarketGroupCodeDeleteError);
    }

    private closeChild() {
        this.close();
        this.postOnReturn();
    }

    public postOnReturn() {
        this.setTogglePanel(true, false, false);
        this.ChangePanSizeToMax();
    }

}
const GridModel = [
    {
        field: 'r2mCode',
        title: 'r2mCode',
        width: 0,
        filterable: true,
        hidden: true
    },
    {
        field: 'r2mCode',
        title: 'Code',
        width: 120,
        filterable: true
    }, {
        field: 'r2mDescription',
        title: 'Release To',
        width: 200,
        filterable: true
    }
]

class Entity {
    r2mGroupCode: string;
    r2mGroupDescription: string;
    r2mCode: string;
    r2mDescription: string;
    selectedIndicator: string;
    assignMarketCode: string;
    unAssignMarketCode: string;
};

class LocalVariables {
    selectedMarketGroupValue: string;
    selectedMarketGroupData: string = '';
    selectedIndicator: string;
    releaseToMarketGroupCode: string;
}

class MarketGroupAssignData {
    public assignData: Array<Entity> = new Array<Entity>();
}