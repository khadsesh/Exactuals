import { Component, ViewContainerRef, Router } from '../../angular.component';
import { DialogService } from '../../kendo.component';
import { BaseComponent } from '../../common/base.component';
import { ParisDBService, AuthenticationService } from '../../../../providers/providers.component';
import { GlobalSettings } from '../../../config/global-settings';
import { ToastsManager, ToastOptions } from 'ng2-toastr/ng2-toastr';
import { UserMessages } from '../../common/constants';

@Component({
    selector: 'auditmapping',
    templateUrl: './auditmapping.component.html',
    host: { '(window:resize)': 'onWindowResize($event)' }
})

export class AuditMappingComponent extends BaseComponent {
    private fileextrestriction: string[] = [];

    constructor(public _router: Router, public aservice: AuthenticationService, public _message: DialogService, public toastr: ToastsManager, public vcr: ViewContainerRef, public toastrOptions: ToastOptions, private globalSettings: GlobalSettings, public service: ParisDBService) {
        super(_router, aservice, _message, toastr, vcr, toastrOptions, service);
        this.isLoading = true;
        this.entity = new Entity();
    }

    ngOnInit() {
        this.SetSpliterHeight(window.innerHeight);
        this.service.SearchDataForDetail({}, this.controllerName).subscribe(result => {
            if (result.json().message.status)
                this.entity.allowAccess = result.json().entity.allowAccess;
            else
                this.showMessage(result.json().message.lastUserMessage, UserMessages.showMessageTitle, result.json().message.userMessages);
            this.isLoading = false;
        }, function (error) { this.isLoading = false; });
    }

    private onMappingFileSelect(e) {
        let me = this;
        me.entity.mappingFileName = e.files[0].name;
        let reader = new FileReader();
        reader.readAsDataURL(e.files[0].rawFile);
        reader.onload = function () {
            me.entity.mappingFileContent = reader.result;
        };
    }

    private onMappingFileRemove(e) {
        this.entity.mappingFileName = null;
    }

    private onClickUpdate() {
        this.isLoading = true;
        this.service.InsertUpdateData(this.entity, this.controllerName).subscribe(result => {
            this.message = result.json();
            if (this.message.status) {
                this.close();
                if (this.message.userMessages.length == 1)
                    this.showMessage(this.message.lastUserMessage, UserMessages.showMessageTitle);
            }
            else
                this.showMessage(this.message.lastUserMessage, UserMessages.showMessageTitle, this.message.userMessages);
            this.isLoading = false;
        }, function (error) { this.isLoading = false; });
    }

    private onClickDownload() {
        this.isLoading = true;
        this.service.SearchData({}, this.controllerName).subscribe(result => {
            if (result.json().message.status) {
                this.GridResult = result.json().entityList;
                this.downLoadFile("mapping_files.xlsx", "STGAdjustmentFolderPath");
            }
            else
                this.showMessage(result.json().message.lastUserMessage, UserMessages.showMessageTitle, result.json().message.userMessages);
            this.isLoading = false;
        }, errData => { this.isLoading = false });
    }
}

class Entity {
    allowAccess: string;
    mappingFileName: string;
    mappingFileContent: string;
}