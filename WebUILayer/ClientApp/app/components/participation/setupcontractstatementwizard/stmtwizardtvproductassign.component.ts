import { Component, ViewContainerRef, Router, Output, EventEmitter, NgZone, Input } from '../../angular.component';
import { BaseComponent, ItemData } from '../../common/base.component';
import { ParisDBService, AuthenticationService, AutocompleteService } from '../../../../providers/providers.component';
import { DialogService } from '@progress/kendo-angular-dialog';
import { GlobalSettings } from '../../../config/global-settings';
import { ToastsManager, ToastOptions } from 'ng2-toastr/ng2-toastr';
import { forkJoin } from 'rxjs/observable/forkJoin';
import { UserMessages } from '../../common/constants';
import { StatementWizardBase } from './stmtwizardbase.component';

@Component({
    selector: 'stmtwizardtvproductassign',
    templateUrl: './stmtwizardtvproductassign.component.html',
    host: { '(window:resize)': 'onWindowResize($event)' }
})

export class StmtwizardTVProductAssignComponent extends StatementWizardBase {
    private mappedProductList: Array<ItemData>;
    private initialMappedProductList: Array<ItemData>;
    private unMappedProductList: Array<ItemData>;
    private seasonList: Array<ItemData>;

    @Input('wizardTVStmtId') wizardTVStmtId;
    @Output('onSaveSuccess') onSaveSuccess = new EventEmitter<any>();
    @Output("onclickCancel") onclickCancel = new EventEmitter<any>();

    constructor(public _router: Router, public autoService: AutocompleteService, public aservice: AuthenticationService, public _message: DialogService, public toastr: ToastsManager, public vcr: ViewContainerRef, public toastrOptions: ToastOptions, private globalSettings: GlobalSettings, public service: ParisDBService, public zone: NgZone) {
        super(_router, aservice, _message, toastr, vcr, toastrOptions, service, zone);
        this.entity = new Entity();
        this.controllerName = 'StmtWizardTVProductAssign';
        this.isLoading = true;
    }

    ngOnInit() {
        this.getStmtWizardLocalStorage()
        this.setEntity();
        this.autoService.GetListItemData({ ItemValue: this.entity.contractId, ItemData: this.entity.wizardTVStmtId, Sort: 'SEASON-DDLB' }, "GetAssignProductSeasonList").subscribe(result => {
            this.seasonList = result.json();
            this.isLoading = false;
        }, errData => { this.isLoading = false; });
        this.getAssignUnassignRecord();
    }

    public setEntity() {
        this.entity.contractId = this.stmtWizardDetails.contractId;
        this.entity.wizardId = this.stmtWizardDetails.wizardId;
        this.entity.wizardTVStmtId = this.wizardTVStmtId;
    }

    private getAssignUnassignRecord() {
        this.isLoading = true;
        forkJoin([
            this.service.SearchData({ contractId: this.entity.contractId, wizardTVStmtId: this.entity.wizardTVStmtId, seasonProductId: null, indicator: 'ASSIGNED_PRODUCTS' }, this.controllerName),
            this.service.SearchData({ contractId: this.entity.contractId, wizardTVStmtId: this.entity.wizardTVStmtId, seasonProductId: this.entity.seasonProductId, indicator: this.entity.indicator }, this.controllerName)
        ]
        ).subscribe(results => {
            this.bindAssignList(results[0]);
            this.bindUnassignList(results[1]);
            this.isLoading = false;
        }, errData => { this.isLoading = false });
    }

    private bindAssignList(result) {
        if (result.json().message.status) {
            this.mappedProductList = new Array<ItemData>();
            let mappinglst = result.json().entityList;
            mappinglst.forEach(d => {
                this.mappedProductList.push({ itemData: d.productTitle, itemValue: d.productId });
            });
            this.initialMappedProductList = this.mappedProductList.slice();
        }
        else
            this.showMessage(result.json().message.lastUserMessage, UserMessages.showMessageTitle, result.json().message.userMessages);
    }

    private bindUnassignList(result) {
        if (result.json().message.status) {
            this.unMappedProductList = new Array<ItemData>();
            let mappinglst = result.json().entityList;
            mappinglst.forEach(d => {
                this.unMappedProductList.push({ itemData: d.productTitle, itemValue: d.productId });
            });
        }
        else
            this.showMessage(result.json().message.lastUserMessage, UserMessages.showMessageTitle, result.json().message.userMessages);
    }

    private onSeasonChange(value) {
        if (this.entity.indicator == 'EPISODE') {
            this.entity.seasonProductId = value ? value : null;
            this.entity.selectedSeasonData = value ? this.getItemData(this.seasonList, value, null) : null;
        }
        else {
            this.entity.seasonProductId = null;
            this.entity.selectedSeasonData = null;
        }
        this.getAssignUnassignRecord();
    }

    private onRdClickSeries() {
        this.entity.indicator = 'SERIES';
        this.onSeasonChange(null);
    }

    private onRdClickSeason() {
        this.entity.indicator = 'SEASON';
        this.onSeasonChange(null);
    }

    private onRdClickEpisode() {
        this.entity.indicator = 'EPISODE';
        this.getAssignUnassignRecord();
    }

    private onClickSave() {
        this.isLoading = true;
        this.disableSaveButton = true;
        this.entity.flag = this.ActionFlags.Add
        var leftItems = this.differenceWith(this.initialMappedProductList, this.mappedProductList, "itemValue");
        var rightItems = this.differenceWith(this.mappedProductList, this.initialMappedProductList, "itemValue");
        this.entity.assignRemoveDetail = [];
        leftItems.forEach(d => { this.entity.assignRemoveDetail.push({ status: "U", productId: d.itemValue }) });
        rightItems.forEach(d => { this.entity.assignRemoveDetail.push({ status: "A", productId: d.itemValue }) });
        this.service.InsertUpdateData(this.entity, this.controllerName).subscribe(result => {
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
    contractId: number;
    wizardTVStmtId: number;
    seasonProductId: number;
    indicator: string = 'SERIES';
    wizardId: number;
    productId: number;
    productTitle: string;
    assignRemoveDetail: any = [];
    selectedSeasonData: string;
}