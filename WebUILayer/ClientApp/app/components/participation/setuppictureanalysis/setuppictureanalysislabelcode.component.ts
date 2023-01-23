import { Component, ViewContainerRef, Router, Output, EventEmitter, NgZone, Input } from '../../angular.component';
import { BaseComponent, ItemData } from '../../common/base.component';
import { ParisDBService, AuthenticationService } from '../../../../providers/providers.component';
import { DialogService } from '@progress/kendo-angular-dialog';
import { ToastsManager, ToastOptions } from 'ng2-toastr/ng2-toastr';
import { forkJoin } from 'rxjs/observable/forkJoin';
import { UserMessages } from '../../common/constants';

@Component({
    selector: 'setuppictureanalysislabelcode',
    templateUrl: './setuppictureanalysislabelcode.component.html',
    host: { '(window:resize)': 'onWindowResize($event)' }
})

export class SetupPictureAnalysisLabelCode extends BaseComponent {
    
    @Input('rptCode') rptCode;
    @Input('rowNumber') rowNumber;
    private assignedLabelCode: Array<ItemData>;
    private initialMappedLabelCode: Array<ItemData>;
    private unassignedLabelCode: Array<ItemData>;
    @Output('onSaveSuccess') onSaveSuccess = new EventEmitter<any>();
    @Output("onclickCancel") onclickCancel = new EventEmitter<any>();

    constructor(public _router: Router, public aservice: AuthenticationService, public _message: DialogService, public toastr: ToastsManager, public vcr: ViewContainerRef, public toastrOptions: ToastOptions, public service: ParisDBService, public zone: NgZone) {
        super(_router, aservice, _message, toastr, vcr, toastrOptions, null);
        this.controllerName = 'SetupPictureAnalysisSchedule';
        this.entity = new Entity();
        this.isLoading = true;
    }

    ngOnInit() {
        this.setEntity();
        this.getAssignUnassignRecord();
    }

    public setEntity() {
        this.entity.rptCode = this.rptCode;
        this.entity.rowNumber = this.rowNumber;
    }

    private getAssignUnassignRecord() {
        this.isLoading = true;
        this.assignedLabelCode = new Array<ItemData>();
        this.unassignedLabelCode = new Array<ItemData>();
        this.initialMappedLabelCode = null;
        forkJoin([this.service.SearchData({ rptCode: this.rptCode, rowNumber: this.rowNumber, mode: "LabelCode", assignInd: 'U' }, this.controllerName),
            this.service.SearchData({ rptCode: this.rptCode, rowNumber: this.rowNumber, mode: "LabelCode", assignInd: 'A' }, this.controllerName)]
        ).subscribe(results => {
            if (results[0].json().message.status) {
                results[0].json().entityList.forEach(d => {
                    this.unassignedLabelCode.push({ itemData: d.labelDescription, itemValue: d.labelCode });
                });
            }
            else
                this.showMessage(results[0].json().message.lastUserMessage, UserMessages.showMessageTitle, results[0].json().message.userMessages);
            if (results[1].json().message.status) {
                results[1].json().entityList.forEach(d => {
                    this.assignedLabelCode.push({ itemData: d.labelDescription, itemValue: d.labelCode });
                    this.unassignedLabelCode.push({ itemData: d.labelDescription, itemValue: d.labelCode });
                });
                this.initialMappedLabelCode = this.assignedLabelCode.slice();
            }
            else
                this.showMessage(results[1].json().message.lastUserMessage, UserMessages.showMessageTitle, results[1].json().message.userMessages);
            this.isLoading = false;
        }, errData => { this.isLoading = false });
    }

    private onClickSave() {
        this.isLoading = true;
        this.disableSaveButton = true;
        this.entity.assignRemoveEntity = [];
        this.differenceWith(this.initialMappedLabelCode, this.assignedLabelCode, "itemValue").forEach(d => { this.entity.assignRemoveEntity.push({ status: "U", lblCode: d.itemValue }) });
        this.differenceWith(this.assignedLabelCode, this.initialMappedLabelCode, "itemValue").forEach(d => { this.entity.assignRemoveEntity.push({ status: "A", lblCode: d.itemValue }) });
        this.entity.mode = "LabelCode";
        this.service.PostData(this.entity, this.controllerName, "AssignUnassign").subscribe(result => {
            this.disableSaveButton = false;
            this.message = result.json();
            this.isLoading = false;
            if (this.message.status) {
                this.onSaveSuccess.emit(this.message);
            }
            else
                this.showMessage(this.message.lastUserMessage, UserMessages.showMessageTitle, this.message.userMessages);
        },
            errData => {
                this.disableSaveButton = false;
                this.isLoading = false;
            });
    }

    private closeChild() {
        this.onclickCancel.emit();
    }
}

class Entity {
    labelCode: string;
    labelDescription: string;
    distChannelId: number;
    distChannelDesc: string;
    mode: string;
    rowNumber: number;
    rptCode: string;
    assignInd: string;
    assignRemoveEntity: any = [];
}