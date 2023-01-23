import { Component, ViewContainerRef } from '@angular/core';
import { Router } from '@angular/router';
import { BaseComponent, ItemData } from '../../common/base.component';
import { ParisDBService, AuthenticationService } from '../../../../providers/providers.component';
import { DialogService } from '@progress/kendo-angular-dialog';
import { ToastsManager, ToastOptions } from 'ng2-toastr/ng2-toastr';
import { GlobalSettings } from '../../../config/global-settings';
import { ApiActionName, UserMessages, UploadAdjustmentConstant, Formats } from '../../common/constants';

@Component({
    selector: 'datastagingadjustments',
    templateUrl: './datastagingadjustments.component.html',    
    host: { '(window:resize)': 'onWindowResize($event)' }
})

export class DataStagingAdjustmentsComponent extends BaseComponent {
    private rawFile: any;
    private fileextrestriction: string[] = [];
    constructor(public _router: Router, public aservice: AuthenticationService, public _message: DialogService, public toastr: ToastsManager, public vcr: ViewContainerRef, public toastrOptions: ToastOptions, private globalSettings: GlobalSettings, public service: ParisDBService) {
        super(_router, aservice, _message, toastr, vcr, toastrOptions, service);
        this.isLoading = true;
        this.entity = new Entity();
        this.getGridData({});
    }

    ngOnInit() {
        this.overrideActualAccessControl(false, true, true);
        this.setWindowAccessId(this.globalSettings);
        this.SetSpliterHeight(window.innerHeight);
    }

    ngDoCheck() {
        this.config.height = this.setGridViewHeight(50);
    }

    private onRefreshClick() {
        this.getGridData({});
    }

    private onClickAdd() {
        this.entity = new Entity();
        this.onClickAddRecord();
    }

    private onRevExpClick() {
        this.entity.sourceIndex = UploadAdjustmentConstant.RevExp;
    }

    private onHomeVideoClick() {
        this.entity.sourceIndex = UploadAdjustmentConstant.HomeVideo;
    }

    private closeChild() {
        this.close();
    }

    private onClickSave() {
        this.onClickSaveRecord(this.entity);
    }

    public postInsertUpdateGrid() {
        this.showMessage(UserMessages.TDSUploadSuccessPrompt);
        this.entity = new Entity();
        this.getGridData(this.entity);
    }
    
    private onFileSelect(e) {
        var me = this;
        if (e.files[0].name.length > UploadAdjustmentConstant.AdjustmentMaxFileLength)
            this.showMessage(UserMessages.DSAdjusmentsFileLengthError);
        else if (e.files[0].name.indexOf(',') == -1) {
            me.entity.userFileName = e.files[0].name;
            var reader = new FileReader();
            reader.readAsDataURL(e.files[0].rawFile);
            reader.onload = function () {
                me.entity.fileContent = reader.result;
            };
        }
        else
            this.showMessage(UserMessages.DSAdjusmentsFileNameError);
    }

    private onFileRemove(e) {
        this.entity.userFileName = null;
    }

    GridModel = [
        {
            field: 'userFileName',
            title: "User's Filename",
            width: 150,
            filterable: true
        },
        {
            field: 'uploadFileName',
            title: 'Upload Filename',
            width: 100,
            filterable: true
        },
        {
            field: 'createdby',
            title: 'Uploaded By',
            width: 50,
            filterable: true
        },
        {
            field: 'uploadDateTime',
            title: 'Upload Date/Time',
            width: 70,
            filterable: true
        },
        {
            field: 'uploadStatus',
            title: 'Upload Status',
            width: 70,
            filterable: true
        }];
}

class Entity {
    userFileName: string;
    sourceIndex: string = UploadAdjustmentConstant.RevExp;
    uploadFileName: string;
    fileContent: string;
}