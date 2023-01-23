import { Component, ViewContainerRef, DoCheck, NgZone, ViewChild } from '@angular/core';
import { Router } from '@angular/router';
import { BaseComponent } from '../../common/base.component';
import { ParisDBService, AuthenticationService } from '../../../../providers/providers.component';
import { DialogService } from '@progress/kendo-angular-dialog';
import { ToastsManager, ToastOptions } from 'ng2-toastr/ng2-toastr';
import { GlobalSettings } from '../../../config/global-settings';
import { UserMessages, ToasterType } from '../../common/constants';

@Component({
    selector: 'bat-req-view-errors',
    templateUrl: './batchrequestviewerrors.component.html',
    host: { '(window:resize)': 'onWindowResize($event)' }
})

export class BatchRequestViewErrorsComponent extends BaseComponent {
    @ViewChild('pdf') pdf;

    constructor(public _router: Router, public aservice: AuthenticationService, public _message: DialogService, public toastr: ToastsManager, public vcr: ViewContainerRef, public toastrOptions: ToastOptions, private globalSettings: GlobalSettings, public service: ParisDBService, public zone: NgZone) {
        super(_router, aservice, _message, toastr, vcr, toastrOptions, service);
        this.isLoading = true;
        this.entity = new Entity();
    }

    ngOnInit() {
        this.overrideActualAccessControl(true, true, true);
        this.setWindowAccessId(this.globalSettings);
        this.SetSpliterHeight(window.innerHeight);
        this.searchModel = localStorage.getItem("batchReqListQueueMetaData") ? JSON.parse(localStorage.getItem("batchReqListQueueMetaData")) : null;
        if (!this.searchModel) {
            this.showMessage("Please select Batch");
            this.isLoading = false;
        }
        else {
            this.searchModel.dayDt = this.ConvertToStringDateFormatFullLength(new Date(this.searchModel.dayDt));
            this.getGridData({ requestId: this.searchModel.requestId });
        }
    }

    ngDoCheck() {
        this.config.height = this.setGridViewHeight(50);
    }

    private onClickButtonAction(mode) {
        let routeURL = "";
        switch (mode) {
            case "Back":                
                this.globalSettings.currentScreen.routelink = "/participation/bat-req-list-queue";
                this.navigateToParentChildPage(this.globalSettings, this.zone);
                break;
            case "ResetBatch":
                this.onClickSaveRecord({ requestId: this.searchModel.requestId, mode: 2 });
                break;
            case "Report":
                this.entity.rptContractGroupName = this.searchModel.title.substring(4);
                this.pdf.saveAs('ListQueueViewErrors.pdf');
                break;

            default: break;
        }        
    }

    public postInsertUpdateGrid() {
        this.globalSettings.currentScreen.routelink = "/participation/bat-req-list-queue";
        this.navigateToParentChildPage(this.globalSettings, this.zone);
    }
    
    GridModel = [{ field: 'contract', title: 'Contract', width: 130, filterable: true },
    { field: 'statement', title: 'Statement', width: 250, filterable: true },
    { field: 'msgLeave', title: 'Message Level', width: 70, filterable: true },
    { field: 'itemDescription', title: 'Item / Task Description', width: 150, filterable: true },
    { field: 'errorMessge', title: 'Error Message', width: 300, filterable: true },
    { field: 'comments', title: 'Comments', width: 150, filterable: true }]
}

class Entity {
}