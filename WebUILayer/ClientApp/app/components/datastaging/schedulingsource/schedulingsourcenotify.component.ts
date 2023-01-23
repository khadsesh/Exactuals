import { Component, NgZone, ViewContainerRef, DoCheck } from '@angular/core';
import { Router } from '@angular/router';
import { BaseComponent, ItemData } from '../../common/base.component';
import { ParisDBService, AuthenticationService, AutocompleteService } from '../../../../providers/providers.component';
import { DialogService } from '@progress/kendo-angular-dialog';
import { ToastsManager, ToastOptions } from 'ng2-toastr/ng2-toastr';
import { GlobalSettings } from '../../../config/global-settings';
import { ApiActionName, UserMessages, SystemCodeConstants } from '../../common/constants';

@Component({
    selector: 'schedulingsourcenotify',
    templateUrl: './schedulingsourcenotify.component.html',
    host: { '(window:resize)': 'onWindowResize($event)' }
})

export class SchedulingSourceNotifyComponent extends BaseComponent {

    private notificationReasonTypeData: Array<ItemData>;
    private localVariables: LocalVariables;
    private isOpenedSearch: boolean = false;

    constructor(public _router: Router, public aservice: AuthenticationService, public _message: DialogService, public toastr: ToastsManager, public vcr: ViewContainerRef, public toastrOptions: ToastOptions, private zone: NgZone, private globalSettings: GlobalSettings, public service: ParisDBService, private autoservice: AutocompleteService) {
        super(_router, aservice, _message, toastr, vcr, toastrOptions, service);
        this.isLoading = true;
        this.entity = new Entity();
        this.localVariables = new LocalVariables();
        this.getNotificationReasonList();
    }

    private ngOnInit() {
        this.overrideActualAccessControl(false, true, false);
        this.setWindowAccessId(this.globalSettings);
        this.SetSpliterHeight(window.innerHeight);
        this.gridSearch();
    }

    private ngDoCheck() {
        this.config.height = this.setGridViewHeight(50);
    }

    private gridSearch() {
        if (this.globalSettings.dataStagingUserSelection.sourceCode)
            this.getGridData({ sourceCode: this.globalSettings.dataStagingUserSelection.sourceCode });
        else
            this.onBack();
    }

    public postonSelectGridRow(e) {
        this.getSelectedRecord(e);
    }

    public postonDoubleClickGridRow(e) {
        this.getSelectedRecord(e);
    }

    private getSelectedRecord(e) {
        if (e.dataItem.systemUserID)
            this.getGridSelectedRecord({
                sourceCode: this.globalSettings.dataStagingUserSelection.sourceCode,
                systemUserID: e.dataItem.systemUserID,
                notifyReasonCode: this.getItemValueFromContainer(this.notificationReasonTypeData, this.entity.notifyReason)
            });
    }

    public postSelectedRecord() {
        this.localVariables.selectednotificationReasonTypeData = this.getItemDataFromContainer(this.notificationReasonTypeData, this.entity.notifyReasonCode);
        this.localVariables.selectedFullName = this.entity.lName + " " + this.entity.fName + " / " + this.entity.email;
    }

    private onClickAdd() {
        this.entity = new Entity();
        this.localVariables = new LocalVariables();
        this.onClickAddRecord();
        this.localVariables.selectednotificationReasonTypeData = this.getFirstItemDataFromContainer(this.notificationReasonTypeData);
        this.entity.notifyReasonCode = this.getFirstItemValueFromContainer(this.notificationReasonTypeData);
    }

    private onClickDelete() {
        this.onClickDeleteRecord();
    }

    public postonDeleteGridRow() {
        this.gridSearch();
    }

    private onClickSave() {
        this.entity.sourceCode = this.globalSettings.dataStagingUserSelection.sourceCode;
        this.onClickSaveRecord(this.entity);
    }

    public postInsertUpdateGrid() {
        this.gridSearch();
    }

    private openBackupUserFlyoffSearch() {
        this.localVariables.selectedFlyoffUserId = this.localVariables.selectedFlyoffFullNameTemp = null;
        this.isOpenedSearch = true;
    }

    private closeSearch() {
        this.isOpenedSearch = false;
    }

    private onSelectClickflyoffSearchUser(e) {
        this.localVariables.selectedFlyoffUserId = e.dataItem.userId;
        this.localVariables.selectedFlyoffFullNameTemp = e.dataItem.userName;
    }

    private ondblClickflyoffSearchUser(e) {
        this.localVariables.selectedFullName = e.dataItem.userName;
        this.entity.systemUserID = e.dataItem.userId;
        this.isOpenedSearch = false;
        this.getInputfocusElem();
    }

    private flyoffSearchUserOk() {
        if (!this.localVariables.selectedFlyoffUserId && !this.localVariables.selectedFlyoffFullNameTemp) {
            this.showMessage(UserMessages.okselectRecord);
            return false;
        }
        else {
            this.localVariables.selectedFullName = this.localVariables.selectedFlyoffFullNameTemp;
            this.entity.systemUserID = this.localVariables.selectedFlyoffUserId;
            this.isOpenedSearch = false;
            this.getInputfocusElem();
        }
    }

    public postClearFlyOffSearch(source) {
        this.localVariables.selectedFullName = null;
        this.entity.systemUserID = null;
    }

    public clearFlyOffSearch(value) {
        this.localVariables.selectedFullName = this.entity.systemUserID = null;
    }

    private getNotificationReasonList() {
        this.autoservice.GetListItemData({ itemData: SystemCodeConstants.NOTIFY_REASON }, ApiActionName.GetSystemCodesList).subscribe(result => {
            this.notificationReasonTypeData = result.json();
            this.isLoading = false;
        }, errData => { this.isLoading = false; });
    }

    private onNotificationReasonTypeChange(value) {
        this.entity.notifyReasonCode = value;
        this.localVariables.selectednotificationReasonTypeData = this.getItemDataFromContainer(this.notificationReasonTypeData, value);
    }

    private onBack() {
        this.globalSettings.currentScreen.routelink = "/datastaging/datastg-scd-source";
        this.navigateToParentChildPage(this.globalSettings, this.zone);
    }

    private checkFormValid() {
        return (!this.localVariables.selectedFullName || !this.entity.notifyReasonCode)
    }

    private closeChild() {
        this.close();
        if (this.selectedRow)
            this.onSelectGridRow(this.selectedRow);
    }

    GridModel = [
        {
            field: 'systemUserID',
            title: 'User Id',
            width: 100,
            filterable: true,
            hidden: false
        },
        {
            field: 'fullName',
            title: 'Name',
            width: 80,
            filterable: true,
            hidden: false
        },
        {
            field: 'notifyReason',
            title: 'Notification Reason',
            width: 80,
            filterable: false,
            hidden: false
        }];
}

class LocalVariables {
    selectednotificationReasonTypeData: string;
    selectedFullName: string;
    selectedFlyoffUserId: number;
    selectedFlyoffFullNameTemp: string;
}

class Entity {
    systemUserID: string;
    lName: string;
    fName: string;
    notifyReason: string;
    sourceCode: string;
    notifyReasonCode: number;
    email: string;
    fullName: string;
}
