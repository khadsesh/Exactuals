import { Component, ViewContainerRef } from '@angular/core';
import { Router } from '@angular/router';
import { BaseComponent, ItemData } from '../../common/base.component';
import { ParisDBService, AuthenticationService, AutocompleteService } from '../../../../providers/providers.component';
import { DialogService } from '@progress/kendo-angular-dialog';
import { ToastsManager, ToastOptions } from 'ng2-toastr/ng2-toastr';
import { GlobalSettings } from '../../../config/global-settings';
import { ToasterType, ApiActionName, UserMessages, UploadAdjustmentConstant, Formats } from '../../common/constants';
@Component({
    selector: 'tmpdatastagingupload',
    templateUrl: './tmpdatastagingupload.component.html',    
    host: { '(window:resize)': 'onWindowResize($event)' }
})

export class TmpDataStagingUploadComponent extends BaseComponent {
    private sourceCodeDataList: ItemData[];
    private rawFile: any;
    private fileextrestriction: string[] = [];

    constructor(public _router: Router, public aservice: AuthenticationService, public _message: DialogService, public toastr: ToastsManager, public vcr: ViewContainerRef, public toastrOptions: ToastOptions, private globalSettings: GlobalSettings, public service: ParisDBService, private autoservice: AutocompleteService) {
        super(_router, aservice, _message, toastr, vcr, toastrOptions, service);
        this.isLoading = true;
        this.sourceCodeDataList = new Array<ItemData>();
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

    private getSourceCodeDataList() {
        this.isLoading = true;
        this.autoservice.GetListItemData({ itemValue: this.entity.sourceIndicator }, ApiActionName.GetTempDataStagingUploadSourceCode).subscribe(result => {
            this.sourceCodeDataList = result.json();
            this.isLoading = false;
        }, errData => { this.isLoading = false; });
    }

    private onSourceCodeDataChange(value) {
        this.entity.sourceCode = value;
    }

    private onClickAdd() {
        this.entity = new Entity();
        this.getSourceCodeDataList();
        this.onClickAddRecord();
    }

    private checkFormValid() {
        return (!this.entity.sourceIndicator || !this.entity.sourceCode || !this.entity.controlFileName || !this.entity.dataFileName || this.disableSaveButton);
    }

    private onRdRevenueExpenseDataClick() {
        this.entity.sourceIndicator = UploadAdjustmentConstant.RevExp;
        this.getSourceCodeDataList();
    }

    private onRdHomeVideoDataClick() {
        this.entity.sourceIndicator = UploadAdjustmentConstant.HomeVideo;
        this.getSourceCodeDataList();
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

    private onControlFileSelect(e) {
        if (this.validateFileOnSelect(e.files[0], UploadAdjustmentConstant.UploadMaxFileLength, UserMessages.TDSUploadControlFileLengthError,
            UploadAdjustmentConstant.ControlKeyword, UserMessages.TDSUploadControlFilenameError
        )) {
            let me = this;
            me.entity.controlFileName = e.files[0].name;
            let reader = new FileReader();
            reader.readAsDataURL(e.files[0].rawFile);
            reader.onload = function () {
                me.entity.controlFileContent = reader.result;
            };
        }
    }

    private onControlFileRemove(e) {
        this.entity.controlFileName = null;
    }

    private onDataFileSelect(e) {
        if (this.validateFileOnSelect(e.files[0], UploadAdjustmentConstant.UploadMaxFileLength, UserMessages.TDSUploadDataFileLengthError, UploadAdjustmentConstant.DataKeyword, UserMessages.TDSUploadDataFilenameError)) {
            let me = this;
            me.entity.dataFileName = e.files[0].name;
            let reader = new FileReader();
            reader.readAsDataURL(e.files[0].rawFile);
            reader.onload = function () {
                me.entity.dataFileContent = reader.result;
            };
        }
    }

    private validateFileOnSelect(file, fileMaxLength, fileMaxLengthErrorMsg, fileKeyWord, fileKeyWordErrorMsg) {
        let me = this;
        if (file.name.length > fileMaxLength)
            this.showMessage(fileMaxLengthErrorMsg);
        else if (file.name.toUpperCase().indexOf(fileKeyWord.toUpperCase()) == -1)
            this.showMessage(fileKeyWordErrorMsg);
        else
            return true;
    }

    private onDataFileRemove(e) {
        this.entity.dataFileName = null;
    }

    private onClickClear() {
        this.entity.sourceCode = null;
    }

    GridModel = [
        {
            field: 'userFileName',
            title: "User's Filename",
            width: 200,
            filterable: true,
        },
        {
            field: 'uploadFileName',
            title: 'Upload Filename',
            width: 130,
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
            width: 100,
            filterable: true
        },
        {
            field: 'uploadStatus',
            title: 'Upload Status',
            width: 100,
            filterable: true
        }];
}

class Entity {
    sourceIndicator: string = UploadAdjustmentConstant.RevExp;
    sourceCode: string;
    userFileName: string;
    controlFileName: string;
    dataFileName: string;
    controlFileContent: string;
    dataFileContent: string;
}