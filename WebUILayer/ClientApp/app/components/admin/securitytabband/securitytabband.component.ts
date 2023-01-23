import { Component, Inject, ViewEncapsulation, NgZone, AfterViewInit, ViewContainerRef, DoCheck } from '@angular/core';
import { Router, ActivatedRoute } from '@angular/router';
import { DatePipe } from '@angular/common';
import { GroupDescriptor, process, State } from '@progress/kendo-data-query';
import { GridComponent, GridDataResult, DataStateChangeEvent } from '@progress/kendo-angular-grid';
import { DialogService } from '@progress/kendo-angular-dialog';
import { BaseComponent, ButtonPanelAccess, ItemData } from '../../common/base.component';
import { Formats, ToasterType, SearchSetting, SystemCodeConstants, UserMessages, ApiActionName, AssignedUnassigned, WindowType } from '../../common/constants';
import { ParisDBService, AuthenticationService, AutocompleteService } from '../../../../providers/providers.component';
import { FormsModule, ControlValueAccessor } from '@angular/forms';
import { ToastsManager, ToastOptions } from 'ng2-toastr/ng2-toastr';
import { GlobalSettings } from '../../../config/global-settings';


@Component({
    selector: 'securitytabband',
    templateUrl: './securitytabband.component.html',
    styleUrls: ['securitytabband.component.css'],
    encapsulation: ViewEncapsulation.None,    
    host: {
        '(window:resize)': 'onWindowResize($event)'
    }
})

export class SecurityTabBandComponent extends BaseComponent {

    private columns = GridModel;
    private localvariables: LocalVariables;
    private securityTabBandAssignData: SecurityTabBandAssignData;
    private dualDataSource: Array<ItemData>;
    private dualSelectedDataSource: Array<ItemData>;
    private initialSelectedDataSource: Array<ItemData> = new Array<ItemData>();
    private initialleftDataSource: Array<ItemData> = new Array<ItemData>();
    private showAssignRemove: boolean = false;
    private windowTypeData: Array<ItemData>;
    private windowNameTypeData: Array<ItemData>;

    constructor(public service: ParisDBService, public AutoService: AutocompleteService, public aservice: AuthenticationService,  public _router: Router, private zone: NgZone, private _message: DialogService, private route: ActivatedRoute, public toastr: ToastsManager, vcr: ViewContainerRef, public toastrOptions: ToastOptions, private globalSettings: GlobalSettings) {
        super(_router, aservice, _message, toastr, vcr, toastrOptions, service);
    }

    ngOnInit() {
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
                    this.GetWindowAccessForUserRole();
                    this.getWindowTypeList();

                }
            }
        });
    }


    ngDoCheck() {
        this.config.height = this.setGridViewHeight(50);
    }

    private getWindowTypeList() {
        this.isLoading = true;
        this.windowTypeData = new Array<ItemData>();
        this.searchModel = { itemValue: 0, itemData: SystemCodeConstants.WINDOW_TYPE };
        this.AutoService.GetListItemData(this.searchModel, ApiActionName.GetSystemCodesList).subscribe(result => {
            this.windowTypeData = result.json();
            this.isLoading = false;
        }, errData => { this.isLoading = false; });
    }

    private addRemoveSecurityTabBandData(): void {
        this.isLoading = true;
        this.service.PostData(this.securityTabBandAssignData.assignData, this.controllerName, ApiActionName.SecurityTabBandAddRemoveWindowsTabAssign).subscribe(result => {
            this.isLoading = false;
            this.message = result.json();
            if (this.message.status) {
                this.onCloseAssignRemove();
                this.getWindowsTab();
                this.showToastrMessage(this.message.lastUserMessage, '', ToasterType.Success);
            }
        }
            ,
            errData => { this.isLoading = false; });
    }

    private getWindowNameTypeList(): void {
        this.isLoading = true;
        this.localvariables.selectedWindowNameData = "";
        this.localvariables.selectedWindowNameValue = "";
        this.AutoService.GetListItemData({ itemValue: Number(this.localvariables.selectedWindowData), itemData: "" }, ApiActionName.GetWindowNameTypeList).subscribe(result => {
            this.isLoading = false;
            this.windowNameTypeData = result.json();
        }, errData => { this.isLoading = false; });
    }

    private getWindowsTab(): void {
        this.isLoading = true;
        this.entity.windowId = this.localvariables.selectedWindowNameData;
        this.service.GetData(this.entity, this.controllerName, ApiActionName.SecurityTabBandGetWindowsTab).subscribe(result => {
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

    private getWindowsTabAssign(): void {
        this.searchModel = { SystemCode: this.localvariables.selectedWindowData, WindowId: this.localvariables.selectedWindowNameData, TagLike: this.entity.tagLike, NameLike: this.entity.nameLike };
        this.service.GetData(this.searchModel, this.controllerName, ApiActionName.SecurityTabBandGetWindowsTabAssign).subscribe(result => {
            this.isLoading = true;
            this.dualDataSource = new Array<ItemData>();
            this.dualSelectedDataSource = new Array<ItemData>();
            if (result.json().message.status) {
                this.isLoading = false;
                this.entity = result.json().entityList;
                for (var i = 0; i < this.entity.length; i++) {
                    this.dualDataSource.push({ itemData: this.entity[i].windowDescription, itemValue: this.entity[i].windowId });
                    if (this.entity[i].status == AssignedUnassigned.Assigned) {
                        this.dualSelectedDataSource.push({ itemData: this.entity[i].windowDescription, itemValue: this.entity[i].windowId });
                    }
                }
                this.initialSelectedDataSource = this.dualSelectedDataSource.slice();

            }

            else {
                this.showMessage(result.json().message.lastUserMessage);
                this.isLoading = false;
            }

        },
            errData => { this.isLoading = false; });
    }

    private onWindowTypeChange(value: any) {
        this.localvariables.selectedWindowData = value;
        this.localvariables.selectedWindowValue = this.getItemDataFromContainer(this.windowTypeData, value);
        this.getWindowNameTypeList();
    }

    private onWindowNameTypeChange(value: any) {
        this.localvariables.selectedWindowNameData = value;
        this.localvariables.selectedWindowNameValue = this.getItemDataFromContainer(this.windowNameTypeData, value);
        this.getWindowsTab();
    }

    private onOkAssignRemove() {
        var leftItems = this.differenceWith(this.initialSelectedDataSource, this.dualSelectedDataSource, "itemValue");
        var rightItems = this.differenceWith(this.dualSelectedDataSource, this.initialSelectedDataSource, "itemValue");
        this.createSecurityTabBandAssignData(leftItems, rightItems);
        this.addRemoveSecurityTabBandData();

    }

    private createSecurityTabBandAssignData(leftItems: Array<ItemData>, rightItems: Array<ItemData>) {
        this.securityTabBandAssignData = new SecurityTabBandAssignData();
        for (var i = 0; i < leftItems.length; i++) {
            var entity = new Entity();
            entity.unassignWindowId = Number(leftItems[i].itemValue);
            entity.assignWindowId = null;
            entity.windowId = Number(this.localvariables.selectedWindowNameData);
            this.securityTabBandAssignData.assignData.push(entity);
        }
        for (var i = 0; i < rightItems.length; i++) {
            var entity = new Entity();
            entity.unassignWindowId = null
            entity.assignWindowId = Number(rightItems[i].itemValue);
            entity.windowId = Number(this.localvariables.selectedWindowNameData);
            this.securityTabBandAssignData.assignData.push(entity);
        }
    }

    private onCloseAssignRemove() {
        this.showAssignRemove = false;
    }

    private onAssignRemoveClick() {
        this.showAssignRemove = true;
        this.getWindowsTabAssign();
        this.ChangePanSizeToMax();
    }

    private onAssignRemoveSearch() {
        this.getWindowsTabAssign();
    }




}

export class SecurityTabBandAssignData {
    public assignData: Array<Entity> = new Array<Entity>();
}

export const GridModel = [{
    field: 'childId',
    title: 'childId',
    width: 0,
    filterable: true,
    hidden: true
},
{
    field: 'windowTag',
    title: 'Window Tag',
    width: 200,
    filterable: true,
},
{
    field: 'windowDescription',
    title: 'Window Description',
    width: 200,
    filterable: true,
}
]


export class Entity {
    childId: number;
    windowTag: string;
    windowDescription: string;
    windowId: number;
    status: string;
    systemCode: number;
    tagLike: string;
    nameLike: string;
    assignWindowId: number;
    unassignWindowId: number;
};

export class LocalVariables {
    selectedWindowValue: string;
    selectedWindowData: string;
    selectedWindowNameValue: string;
    selectedWindowNameData: string;
    window: string = WindowType.Window.toString();
}