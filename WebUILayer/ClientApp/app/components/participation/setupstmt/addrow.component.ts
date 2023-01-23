import { Component, ViewContainerRef, Router, Input, Output, EventEmitter } from '../../angular.component';
import { DialogService } from '../../kendo.component';
import { BaseComponent, ItemData } from '../../common/base.component';
import { ParisDBService, AuthenticationService, AutocompleteService } from '../../../../providers/providers.component';
import { GlobalSettings } from '../../../config/global-settings';
import { ToastsManager, ToastOptions } from 'ng2-toastr/ng2-toastr';
import { UserMessages, ApiActionName, ToasterType } from '../../common/constants';
import { forkJoin } from 'rxjs/observable/forkJoin';
@Component({
    selector: 'addrow',
    templateUrl: './addrow.component.html',
    host: { '(window:resize)': 'onWindowResize($event)' }
})
export class AddRowComponent extends BaseComponent {
    @Output('onSaveSuccess') onSaveSuccess = new EventEmitter<any>();
    @Output("onclickCancel") onclickCancel = new EventEmitter<any>();
    @Output('onDeleteSuccess') onDeleteSuccess = new EventEmitter<any>();
    @Input("windoFlag") windoFlag: any;
    @Input("rowNumber") rowNumber: any;
    @Input('mode') mode;
    @Input("rowSeqNbr") rowSeqNbr: any;
    private showBinacular: boolean;
    private stmtSectionList: Array<ItemData>;
    private contentTypeList: Array<ItemData>;
    private flyOffMode: string = '';
    private tempFlyoffRow: any;

    constructor(public _router: Router, public aservice: AuthenticationService, public _message: DialogService, public toastr: ToastsManager, public vcr: ViewContainerRef, public toastrOptions: ToastOptions, private globalSettings: GlobalSettings, public service: ParisDBService, private autoservice: AutocompleteService) {
        super(_router, aservice, _message, toastr, vcr, toastrOptions, service);
        this.isLoading = true;
        this.entity = new Entity();
        this.controllerName = "Format";
    }

    ngOnInit() {
        this.setEntity();
        this.fillAutocompletes();
    }

    private setEntity() {
        if (localStorage.getItem("selectedSetupStmtNode")) {
            this.searchModel = JSON.parse(localStorage.getItem("selectedSetupStmtNode"));
            this.entity.windoFlag = this.windoFlag;
            this.entity.StmtId = this.searchModel.rootId;
            this.entity.rowNumber = this.rowNumber;
        }
        this.entity.flag = this.mode == "Add" ? this.ActionFlags.Add : this.ActionFlags.Update;
    }

    private fillAutocompletes() {
        forkJoin([this.autoservice.GetListItemData({ ItemData: 'stmt_section', itemValue: '1' }, ApiActionName.GetSystemCodeListCommonCode),
        this.autoservice.GetListItemData({ ItemData: 'Column_Content', itemValue: '1' }, ApiActionName.GetMarketSystemCodeDescriptionList),
        this.service.SearchDataForDetail({ StmtId: this.entity.StmtId, RowNumber: this.rowNumber, "windoFlag": this.windoFlag }, this.controllerName)]).subscribe(results => {
            this.stmtSectionList = results[0].json();
            this.contentTypeList = results[1].json();
            this.bindDetailRecord(results[2]);
            this.isLoading = false;
        }, errData => { this.isLoading = false });

    }

    private bindDetailRecord(result) {
        if (result.json().message.status) {
            if (this.mode != "Add") {
                this.setLocalvariables(result.json().entity)
            }
            else {
                if (result.json().entity.addRowEntity) {
                    this.entity.addRowEntity.printInd = result.json().entity.addRowEntity.printInd;
                    this.entity.addRowEntity.rowSeqNbr = result.json().entity.addRowEntity.rowSeqNbr;
                }
                else {
                    this.entity.addRowEntity.printInd = 0;
                    this.entity.addRowEntity.rowSeqNbr = this.rowSeqNbr;
                }
            }
        }
        else
            this.showMessage(result.json().message.lastUserMessage, UserMessages.showMessageTitle, result.json().message.userMessages);
    }

    private setLocalvariables(resultEntity) {
        if (resultEntity.addRowEntity) {
            this.entity.addRowEntity = resultEntity.addRowEntity;
            this.entity.addRowEntity.selectedStmtSectionData = this.getItemData(this.stmtSectionList, this.entity.addRowEntity.stmtSectionCd, null);
            this.entity.addRowEntity.itemDesc = resultEntity.addRowEntity.stmtItemDesc;
            this.entity.addRowEntity.selectedcontentTypeData = this.getItemData(this.contentTypeList, this.entity.addRowEntity.insertItemContentCd, null);
            this.isLoading = false;
        }
        else
            this.closeChild();
    }

    private onStmtSectionChange(value) {
        this.entity.addRowEntity.stmtSectionCd = value ? value : null;
        this.entity.addRowEntity.selectedStmtSectionData = this.getItemData(this.stmtSectionList, value, null);
    }

    private onContentTypeChange(value) {
        this.entity.addRowEntity.insertItemContentCd = value ? value : null;
        this.entity.addRowEntity.selectedcontentTypeData = this.getItemData(this.contentTypeList, value, null);
    }

    private onClickSave() {
        this.isLoading = true;
        this.service.InsertUpdateData(this.entity, this.controllerName).subscribe(result => {
            this.message = result.json();
            if (this.message.status) {
                this.entity.addRowEntity = null;
                this.onSaveSuccess.emit(this.message);
            }
            else {
                this.showMessage(this.message.lastUserMessage, UserMessages.showMessageTitle, this.message.userMessages);
                this.disableSaveButton = false;
            }
            this.isLoading = false;
        },
            function (error) { this.isLoading = false; });
    }

    closeChild() {
        this.onclickCancel.emit();
    }

    valuechange(value) {
        if (value.indexOf("$$") !== -1) {
            this.showBinacular = true;
        }
        else {
            this.entity.addRowEntity.selectedcontentTypeData = null;
            this.entity.addRowEntity.insertItemContentCd = null;
            this.entity.addRowEntity.itemDesc = null;
            this.entity.addRowEntity.insertItemCd = null;
            this.showBinacular = false;
        }
    }

    private openFlyoffSearch(mode) {
        this.flyOffMode = mode;
    }

    public postClearFlyOffSearch(source) {
        this.entity.addRowEntity.itemDesc = null;
        this.entity.addRowEntity.insertItemCd = null;
    }

    private onClickflyoff(e) {
        this.tempFlyoffRow = e;
    }

    private ondblClickflyoff(e) {
        this.entity.addRowEntity.insertItemCd = e.dataItem.statementItemCode.trim();
        this.entity.addRowEntity.itemDesc = e.dataItem.statementItemDesc.trim();
        this.getInputfocusElem();
        this.closeSearch();
    }

    private closeSearch() {
        this.flyOffMode = "";
        this.tempFlyoffRow = null;
    }

    private onFlyOffOk() {
        if (!this.tempFlyoffRow) {
            this.showMessage(UserMessages.okselectRecord);
            return;
        }
        this.ondblClickflyoff(this.tempFlyoffRow);
    }

    private onClickDelete() {
        if (this.mode == "Delete")
            this.showConfirmation().subscribe(result => {
                this.confirmResult = result;
                if (this.confirmResult.value) {
                    this.isLoading = true;
                    this.service.DeleteByEntity(this.entity, this.controllerName).subscribe(result => {
                        this.message = result.json();
                        this.onDeleteSuccess.emit(this.message);
                    },
                        function (error) { this.isLoading = false; });
                }
            });
        else
            this.closeChild();
        this.isLoading = false;
    }
}

class Entity {
    windoFlag: string;
    stmtId: string;
    flag: any;
    rowNumber: any;
    addRowEntity: AddRowEntity = new AddRowEntity();
}

class AddRowEntity {
    rowLabel: string = null;
    stmtSectionCd: any = null;
    selectedStmtSectionData: string = null;
    startRecalcInd: boolean;
    pageBreakInd: boolean;
    carryForwardInd: boolean;
    itemDesc: string = null;
    insertItemCd: string = null;
    insertItemContentCd: any = null;
    selectedcontentTypeData: string = null;
}