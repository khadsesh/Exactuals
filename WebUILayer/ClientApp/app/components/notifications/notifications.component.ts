import { Component, Inject, ViewEncapsulation, NgZone, AfterViewInit, ViewContainerRef } from '@angular/core';
import { Router } from '@angular/router';
import { DatePipe } from '@angular/common';
import { GroupDescriptor, process, State } from '@progress/kendo-data-query';
import { GridComponent, GridDataResult, DataStateChangeEvent } from '@progress/kendo-angular-grid';
import { DialogService } from '@progress/kendo-angular-dialog';
import { BaseComponent, ButtonPanelAccess } from '../common/base.component';
import { ToasterType, UserMessages } from '../common/constants';
import { ParisDBService, AuthenticationService, AutocompleteService ,NotificationService } from '../../../providers/providers.component';
import { FormsModule } from '@angular/forms';
import { ToastsManager, ToastOptions } from 'ng2-toastr/ng2-toastr';

@Component({
    selector: 'notifications',
    templateUrl: './notifications.component.html',
    encapsulation: ViewEncapsulation.None,    
})

export class NotificationsComponent extends BaseComponent {

    public title: string = "";
    public details: string = "";
    public notificationFromDate: Date = new Date();
    public notificationEndDate: Date = new Date();
    public url: string = "";
    public notificationModel: any;
    public productData: Array<{ type: string, title: string, detail: string, url: string, fromDate: Date, endDate: Date }>;


    constructor(public service: ParisDBService, public AutoService: AutocompleteService, public notificationService: NotificationService, public aservice: AuthenticationService, public _router: Router, private zone: NgZone, private _message: DialogService, public toastr: ToastsManager, vcr: ViewContainerRef, public toastrOptions: ToastOptions) {
        super(_router, aservice, _message, toastr, vcr, toastrOptions, service);
        this.entity = new Entity();
        this.notificationpageLoad();
        this.buttonPanelAccess.AllowEdit = true;

    }
    public notificationpageLoad(): void {
        this.isLoading = true;
        this.notificationService.GetReportList().subscribe(result => {            
            this.isLoading = false;
            this.entity = result.json();
            this.notificationFromDate = this.entity.fromDate === null ? null : new Date(this.entity.fromDate);
            this.notificationEndDate = this.entity.endDate === null ? null : new Date(this.entity.endDate);
            this.entity.fromDate = this.notificationFromDate;
            this.entity.endDate = this.notificationFromDate;
        }, errData => { this.isLoading = false; });
    }
    public onClickAddNotification() {
        if (this.notificationFromDate && this.notificationEndDate && this.notificationEndDate < this.notificationFromDate) {
            this.showMessage(UserMessages.EndDateError);
            return;
        }
        this.notificationModel = {
            Title: this.entity.title, Details: this.entity.details,
            FromDate: this.entity.fromDate, EndDate: this.entity.endDate, URL: this.entity.url ,
            IsActive : this.entity.isActive
        };
        this.insertUpdateNotification(this.notificationModel);

    }
    public insertUpdateNotification(notificationModel): void {
        this.isLoading = true;        
        this.notificationService.InsertUpdateData(notificationModel, this.controllerName).subscribe(result => {
            this.message = result.json();
            this.isLoading = false;
            if (this.message.status) {
                this.showToastrMessage(this.message.lastUserMessage, '', ToasterType.Success);
                this.notificationpageLoad();
            }
        },
            errData => { this.isLoading = false; });
    }
    onStartDateChange(value) {
        this.notificationFromDate = value;
        this.entity.fromDate = this.ConvertToStringDateFormat(value);
    }
    onEndDateChange(value) {
        this.notificationEndDate = value;
        this.entity.endDate = this.ConvertToStringDateFormat(value);
    }

    onClickCancel()
    {
        this.zone.run(() =>
            this._router.navigate(['/home']));
    }

    private onClearNotificationFromDate(value) {
        this.entity.fromDate = null;
        this.entity.notificationFromDate = null;
    }

    private onClearnotificationEndDate(value) {
        this.entity.endDate = null;
        this.entity.notificationEndDate = null;
    }
}

export class Entity {
    type: string;
    title: string;
    detail: string;
    fromDate: Date;
    endDate: Date;
    url: string;
    isActive: boolean;
}