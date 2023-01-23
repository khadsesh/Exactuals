import { Component, ViewContainerRef, NgZone, AfterViewInit, EventEmitter, Output, Input, } from '../../angular.component';
import { Router } from '@angular/router';
import { BaseComponent, ItemData } from '../../common/base.component';
import { ParisDBService, AuthenticationService, AutocompleteService } from '../../../../providers/providers.component';
import { GlobalSettings } from '../../../config/global-settings';
import { DialogService, CheckableSettings, SelectableSettings } from "../../kendo.component";
import { ToastsManager, ToastOptions } from 'ng2-toastr/ng2-toastr';
import { ToasterType, ApiActionName, UserMessages } from '../../common/constants';
import { Observable } from 'rxjs/observable';
import { forkJoin } from 'rxjs/observable/forkJoin';

@Component({
    selector: 'setupcontractstmtcopy',
    templateUrl: './setupcontractstmtcopy.component.html',
    host: { '(window:resize)': 'onWindowResize($event)' }
})

export class SetupContractStmtCopyComponent extends BaseComponent {
    private isOpenedSearch: boolean = false;
    private selectedContractGroup: any;
    private selectedSetupStmtNode: any;
    private selectedNode: any;
    private ExistingStmtAutoDataList: ItemData[];
    @Input('screenSource') screenSource;
    @Output('onSaveSuccess')
    onSaveSuccess = new EventEmitter<any>();
    @Output("onclickCancel")
    onclickCancel = new EventEmitter<any>();

    constructor(public router: Router, public aservice: AuthenticationService, public _message: DialogService, public toastr: ToastsManager, public vcr: ViewContainerRef, public toastrOptions: ToastOptions, public service: ParisDBService, public zone: NgZone, private autoservice: AutocompleteService) {
        super(router, aservice, _message, toastr, vcr, toastrOptions, service);
        this.isLoading = true;
        this.entity = new StmtEntity();
        this.controllerName = "SetupContractStmtCopy";
    }

    ngOnInit() {
        this.setEntity();
        this.getExistingStmtListAndHeader();
    }

    private setEntity() {
        this.selectedContractGroup = localStorage.getItem("selectedContractGroup") ? JSON.parse(localStorage.getItem("selectedContractGroup")) : null;
        this.selectedSetupStmtNode = localStorage.getItem("selectedSetupStmtNode") ? JSON.parse(localStorage.getItem("selectedSetupStmtNode")) : null;
        this.selectedContractGroup.cgFlag = 'S';
        this.selectedNode = localStorage.getItem("selectedNode") ? JSON.parse(localStorage.getItem("selectedNode")) : null;
        this.entity.groupId = this.selectedContractGroup.groupId;
        this.entity.groupName = this.selectedContractGroup.contractGroupName;
        this.entity.contractName = this.selectedContractGroup.contractNumber + " - " + this.selectedContractGroup.stakeHolderName;
        this.entity.contractId = this.selectedContractGroup.contractId;
        this.entity.stmtNbr = this.screenSource == "Contract" ? this.selectedNode.nodeId1 : this.selectedSetupStmtNode.rootId;
        this.entity.copyConversion = (this.screenSource == "Contract");
    }

    private getExistingStmtListAndHeader() {
        this.isLoading = true;
        forkJoin([this.autoservice.GetListItemData({ "ItemValue": this.selectedContractGroup.contractId }, "GetExistingStmtList"),
        this.service.GetData({ "contractId": (this.screenSource == "Contract" ? this.selectedNode.nodeId1 : this.selectedSetupStmtNode.rootId), "cGFlag": 'S' }, "SharedServices", "GetCotractGroupHeader")
        ]).subscribe(results => {
            this.ExistingStmtAutoDataList = results[0].json();
            this.ExistingStmtAutoDataList.splice(this.ExistingStmtAutoDataList.findIndex(item => item.itemValue.toString() === (this.screenSource == "Contract" ? this.selectedNode.nodeId1 : this.selectedSetupStmtNode.rootId)), 1);
            this.selectedContractGroup.nodeDescription = results[1].json().entity.contractNumber + " " + results[1].json().entity.participantName;
            this.isLoading = false;
            this.getInputfocusElem();
        }, errData => { this.isLoading = false; });
    }

    openContractFlyoffSearch() {
        this.isOpenedSearch = true;
    }

    private onclickOk() {
        this.isOpenedSearch = false;
    }

    private closeSearch() {
        this.isOpenedSearch = false;
    }

    private ondblClickContract(e) {
        this.selectContract(e);
        this.getInputfocusElem();
        this.isOpenedSearch = false;
    }

    private selectContract(e) {
        this.entity.groupId = e.dataItem.contractGroupId;
        this.entity.groupName = e.dataItem.contractGroupName;
        this.entity.contractName = e.dataItem.contractNumber + " - " + e.dataItem.stakeHolderName;
        this.entity.contractId = e.dataItem.contractId;
    }

    onClickSave() {
        if (this.validate()) {
            this.disableSaveButton = true;
            this.isLoading = true;
            this.service.InsertUpdateData(this.entity, this.controllerName).subscribe(result => {
                this.message = result.json();
                this.disableSaveButton = false;
                this.onSaveSuccess.emit(this.message);
                this.isLoading = false;
            },
                function (error) { this.isLoading = false; });
        }
    }

    validate(): boolean {
        if (this.entity.existingStmtId && this.entity.newStmtName) {
            this.showMessage("Cannot have both, New Statement Name and Existing Statement").subscribe(result => {
                this.setFocusAfterValidation("existingStmt");
            });
            return false;
        }
        else if (this.entity.existingStmtId && (this.entity.copyProducts || this.entity.copyFee)) {
            this.showMessage("Only Adjustment, Conversion and Includes / Excludes boxes should be checked, for an Existing Statement");
            return false;
        }
        else
            return true;
    }

    closeChild() {
        this.onclickCancel.emit();
    }
    onExistingStmtChange(value) {
        this.entity.existingStmtId = value ? value : null;
        this.entity.existingStmtName = this.getItemData(this.ExistingStmtAutoDataList, value, null);
        this.entity.copyProducts = false;
        this.entity.copyFee = false;
    }

    onCopyProductsChange(value) {
        if (!value) {
            this.entity.copyConversion = false;
            this.entity.copyAdjustments = false;
        }
    }

    public postClearFlyOffSearch(source) {
        this.entity.groupId = this.entity.groupName = this.entity.contractName = this.entity.contractId = null;
    }
}

class StmtEntity {
    cGFlag: string;
    contractId: number;
    contractName: string;
    groupId: number;
    groupName: string;
    stmtNbr: number;
    existingStmtId: number;
    copyProducts: boolean = false;
    copyAdjustments: boolean = false;
    copyConversion: boolean;
    copyIncExc: boolean = true;
    copyFee: boolean = true;
    pAction: string = 'C';
    collapse: boolean;
    newStmtName: string;
    existingStmtName: string;
}