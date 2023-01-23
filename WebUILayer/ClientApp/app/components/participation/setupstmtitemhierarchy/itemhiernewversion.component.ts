import { Component, ViewContainerRef, AfterViewInit, Input, Output, EventEmitter, Router } from '../../angular.component';
import { BaseComponent } from '../../common/base.component';
import { ParisDBService, AuthenticationService } from '../../../../providers/providers.component';
import { DialogService } from "../../kendo.component";
import { ToastsManager, ToastOptions } from 'ng2-toastr/ng2-toastr';
import { ToasterType, UserMessages } from '../../common/constants';

@Component({
    selector: 'setupstmtItemHier-newversion',
    templateUrl: './itemhiernewversion.component.html',
    host: { '(window:resize)': 'onWindowResize($event)' }
})

export class SetupStmtItemHierNewVersionComponent extends BaseComponent {
    @Input('stmtId') stmtId: any;
    @Output('onSaveSuccess') onSaveSuccess = new EventEmitter<any>();
    @Output('onDeleteSuccess') onDeleteSuccess = new EventEmitter<any>();
    @Output('onclickCancel') onclickCancel = new EventEmitter<any>();

    constructor(public router: Router, public aservice: AuthenticationService, public _message: DialogService, public toastr: ToastsManager, public vcr: ViewContainerRef, public toastrOptions: ToastOptions, public service: ParisDBService) {
        super(router, aservice, _message, toastr, vcr, toastrOptions, service);
        this.entity = new Entity();
        this.controllerName = 'SetupStmtItemHierarchy';
    }

    ngOnInit() {
        this.entity.statementId = this.stmtId;
    }

    private onClickReset() {
        this.entity.itemHierNewVersionEntity.itemDescription = this.entity.itemHierNewVersionEntity.effectiveDate = this.entity.itemHierNewVersionEntity.effectiveDateFormatted= null;
    }

    private closeChild() {
        this.onclickCancel.emit();
    }

    private onClickSave() {
        if (this.entity.itemHierNewVersionEntity.effectiveDate && !this.isValidDateRange("Effective Date", this.entity.itemHierNewVersionEntity.effectiveDate))
            return;
        this.isLoading = true;
        this.disableSaveButton = true;
        this.service.InsertUpdateData(this.entity, this.controllerName).subscribe(result => {
            this.message = result.json();
            if (this.message.status) {
                this.onSaveSuccess.emit(this.message);
                this.isLoading = false;
            }
            else {
                this.showMessage(this.message.lastUserMessage, UserMessages.showMessageTitle, this.message.userMessages);
                this.disableSaveButton = false;
            }
            this.disableSaveButton = false;
            this.isLoading = false;
        }, function (error) { this.isLoading = false; });
    }

    private onEffectiveDateChange(value) {
        this.entity.itemHierNewVersionEntity.effectiveDate = value;
        this.entity.itemHierNewVersionEntity.effectiveDateFormatted = value ? this.ConvertToStringDateFormatFullLength(value) : null;
    }

    private onEffectiveDateClear() {
        this.entity.itemHierNewVersionEntity.effectiveDate = this.entity.itemHierNewVersionEntity.effectiveDateFormatted = undefined;
    }
}

class Entity {
    statementId: number;
    nodeType: string = "NewVersion";        
    itemHierNewVersionEntity: any = new ItemHierNewVersionEntity();
}

class ItemHierNewVersionEntity {
    itemDescription: string;
    effectiveDate: Date;
    effectiveDateFormatted: string = '01/01/1971';
}