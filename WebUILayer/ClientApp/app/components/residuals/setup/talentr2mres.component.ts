import { Component, ViewContainerRef, Router, Input, Output, EventEmitter, SimpleChanges } from '../../angular.component';
import { BaseComponent, ItemData } from '../../common/base.component';
import { ParisDBService, AuthenticationService, AutocompleteService } from '../../../../providers/providers.component';
import { ToastsManager, ToastOptions } from 'ng2-toastr/ng2-toastr';
import { DialogService } from "../../kendo.component";
import { forkJoin } from 'rxjs/observable/forkJoin';
import { UserMessages, ApiActionName } from '../../common/constants';

@Component({
    selector: 'talentr2mres',
    templateUrl: './talentr2mres.component.html',
    host: { '(window:resize)': 'onWindowResize($event)' },
})
export class TalentR2MResComponent extends BaseComponent {
    @Input('mode') mode;
    @Input('productId') productId;
    @Input('talentMadeForMarketId') talentMadeForMarketId;
    @Output('onSaveSuccess') onSaveSuccess = new EventEmitter<any>();
    @Output("onclickCancel") onclickCancel = new EventEmitter<any>();
    @Output("onchangeTalent") onchangeTalent = new EventEmitter<any>();
    @Input('kpScrollHeight') kpScrollHeight;

    public pageCount: number = 0;
    public currentPage: number = 1;
    public r2mList: Array<ItemData>;
    public disableNextButton: boolean = true;
    public disablePrevButton: boolean = true;

    constructor(public _router: Router, public aservice: AuthenticationService, public _message: DialogService, public toastr: ToastsManager, public vcr: ViewContainerRef, public toastrOptions: ToastOptions, public service: ParisDBService, private autoservice: AutocompleteService) {
        super(_router, aservice, _message, toastr, vcr, toastrOptions, service);
        this.isLoading = true;
        this.entity = new Entity();
        this.controllerName = "SetupTalent";
    }

    ngOnInit() {
        this.setEntity();
        this.getR2MDetail(null);
    }

    ngOnChanges(changes: SimpleChanges) {
        if (changes.talentMadeForMarketId && changes.talentMadeForMarketId.previousValue) {
            this.setEntity();
            this.currentPage = 1;
            this.disableNextButton = this.disablePrevButton = true;
            this.getR2MDetail(null);
        }
    }

    private setEntity() {
        this.entity.productId = this.productId;
        this.entity.talentMadeForMarketId = this.talentMadeForMarketId;
    }

    private getR2MDetail(mode) {
        this.isLoading = true;
        forkJoin([this.service.SearchDataForDetail({ talentMadeForMarketId: this.entity.talentMadeForMarketId, pageNumber: this.currentPage, actionType: "TalentR2MDetailList" }, this.controllerName),
            this.autoservice.GetListItemData({ itemValue: this.entity.talentMadeForMarketId, itemData: '0'}, ApiActionName.GetTalentR2MList)]
        ).subscribe(results => {
            this.r2mList = results[1].json();
            if (results[0].json().message.status) {
                this.entity.setupTalentR2MDetailListEntity = results[0].json().entity.setupTalentR2MDetailListEntity;
                this.entity.setupTalentR2MUpdateEntity.r2m = [];
                let rowCount: number;
                if (this.entity.setupTalentR2MDetailListEntity && this.entity.setupTalentR2MDetailListEntity.length > 0) {
                    this.pageCount = this.entity.setupTalentR2MDetailListEntity[0].totalPages;
                    rowCount = this.entity.setupTalentR2MDetailListEntity.length - 1;
                }
                else {
                    this.pageCount = this.currentPage;
                    rowCount = 0;
                }
                rowCount < 9 ? this.disableNextButton = true : this.disableNextButton = false;
                let dataRow: number, iRow: number, count: number = 0, comboSelectRow = 0, maxRowCount = 0;

                maxRowCount = this.r2mList.length;
                this.entity.rowOnPage = maxRowCount;

                for (iRow = 1; iRow <= maxRowCount; iRow++) {
                    this.entity.setupTalentR2MUpdateEntity.r2m.push({});
                    dataRow = iRow - 1;
                    let lstrselected = "";
                    if (dataRow <= rowCount && this.entity.setupTalentR2MDetailListEntity && this.entity.setupTalentR2MDetailListEntity.length > 0) {
                        this.entity.setupTalentR2MUpdateEntity.r2m[count].talentMadeForMarketId = this.entity.setupTalentR2MDetailListEntity[dataRow].talentMadeForMarketId;
                        this.entity.setupTalentR2MUpdateEntity.r2m[count].r2MGroupCode = this.entity.setupTalentR2MDetailListEntity[dataRow].r2MGroupCode;
                        lstrselected = this.entity.setupTalentR2MDetailListEntity[dataRow].r2MGroupCode;
                        if (this.entity.setupTalentR2MDetailListEntity[dataRow].overridePercentage && this.entity.setupTalentR2MDetailListEntity[dataRow].overridePercentage.length > 0 && Number(this.entity.setupTalentR2MDetailListEntity[dataRow].overridePercentage) >= 0)
                            this.entity.setupTalentR2MUpdateEntity.r2m[count].overridePercentage = Number(this.entity.setupTalentR2MDetailListEntity[dataRow].overridePercentage);
                        else
                            this.entity.setupTalentR2MUpdateEntity.r2m[count].overridePercentage = null;
                        this.entity.setupTalentR2MDetailListEntity[dataRow].payIndicator ? this.entity.setupTalentR2MUpdateEntity.r2m[count].payIndicator = true : this.entity.setupTalentR2MUpdateEntity.r2m[count].payIndicator = false;
                        this.entity.setupTalentR2MDetailListEntity[dataRow].marketIncludeIndicator ? this.entity.setupTalentR2MUpdateEntity.r2m[count].marketIncludeIndicator = true : this.entity.setupTalentR2MUpdateEntity.r2m[count].marketIncludeIndicator = false;
                    }
                    else {
                        this.entity.setupTalentR2MUpdateEntity.r2m[count].talentMadeForMarketId = "";
                        this.entity.setupTalentR2MUpdateEntity.r2m[count].r2MGroupCode = "";
                        while (this.OverideExists(this.entity.setupTalentR2MDetailListEntity, this.r2mList[comboSelectRow].itemValue)) {
                            comboSelectRow++;
                        }
                        lstrselected = this.r2mList[comboSelectRow].itemValue;
                        comboSelectRow++;
                        this.entity.setupTalentR2MUpdateEntity.r2m[count].overridePercentage = null;
                        this.entity.setupTalentR2MUpdateEntity.r2m[count].payIndicator = false;
                        this.entity.setupTalentR2MUpdateEntity.r2m[count].marketIncludeIndicator = false;
                    }
                    this.entity.setupTalentR2MUpdateEntity.r2m[count].r2mListCode = lstrselected;
                    this.entity.setupTalentR2MUpdateEntity.r2m[count].selectedr2mListData = this.getItemData(this.r2mList, lstrselected, "");
                    count++;
                }
                if (this.entity.setupTalentR2MUpdateEntity.r2m.length == 0) {
                    for (iRow = 1; iRow <= maxRowCount; iRow++)
                        this.entity.setupTalentR2MUpdateEntity.r2m.push({ talentMadeForMarketId: "", r2MGroupCode: "", overridePercentage: null, payIndicator: false, marketIncludeIndicator: false, r2mListCode: null, selectedr2mListData: "" });
                }
                if (mode)
                    this.postR2MDetail(mode);
            }
            else
                this.showMessage(results[0].json().message.lastUserMessage, UserMessages.showMessageTitle, results[0].json().message.userMessages);
            this.isLoading = false;
        }, errData => { this.isLoading = false });
    }

    private OverideExists(overrideTable, value) {
        for (let i = 0; i < overrideTable.length; i++) {
            if (overrideTable[i].r2MGroupCode == value)
                return true;
        }
        return false;
    }

    public onChangeAutoComplete(value, source, index) {
        this.entity.setupTalentR2MUpdateEntity.r2m[index].r2mListCode = value ? value : null;
        this.entity.setupTalentR2MUpdateEntity.r2m[index].selectedr2mListData = this.getItemData(this.r2mList, value, "");
        this.enableDisableNextButton();
    }

    closeChild() {
        this.onclickCancel.emit();
    }

    private enableDisableNextButton() {
        for (let i = 0; i < this.entity.rowOnPage; i++) {
            var blankRowIndicator = "no";
            if (!this.entity.setupTalentR2MUpdateEntity.r2m[i].r2mListCode && this.entity.setupTalentR2MUpdateEntity.r2m[i].talentMadeForMarketId.length == 0) {
                blankRowIndicator = "yes";
                this.disableNextButton = true;
                break;
            }
        }
        if (blankRowIndicator == "no")
            this.disableNextButton = false;
    }

    public onClickPreviousNextR2M(mode) {
        if (this.validateData()) {
            this.isLoading = true;
            this.getMinRowsString();
            this.entity.actionType = "TalentR2M";
            this.service.InsertUpdateData(this.entity, this.controllerName).subscribe(result => {
                this.message = result.json();
                if (this.message.status)
                    this.onClickPreviousNextR2MDetail(mode);
                else
                    this.showMessage(this.message.lastUserMessage, UserMessages.showMessageTitle, this.message.userMessages);
                this.isLoading = false;
            },
                function (error) { this.isLoading = false; });
        }
    }

    public onClickSave() {
        if (this.entity.setupTalentR2MUpdateEntity.r2m.length > 0)
            if (this.validateData()) {
                this.isLoading = true;
                this.getMinRowsString();
                this.entity.actionType = "TalentR2M";
                this.service.InsertUpdateData(this.entity, this.controllerName).subscribe(result => {
                    this.message = result.json();
                    if (this.message.status) {
                        this.message.primaryKey = "TalentR2M";
                        this.message.outParam = { talentMadeForMarketId: this.entity.talentMadeForMarketId };
                        this.onSaveSuccess.emit(this.message);
                    }
                    else
                        this.showMessage(this.message.lastUserMessage, UserMessages.showMessageTitle, this.message.userMessages);
                    this.isLoading = false;
                },
                    function (error) { this.isLoading = false; });
            }
    }

    private getMinRowsString() {
        this.entity.minRowsString = "";
        for (let i = 0; i < this.entity.rowOnPage; i++) {
            var r2mGroupCode, payIndicator, marketIncludeIndicator;
            var overridePercentage = this.entity.setupTalentR2MUpdateEntity.r2m[i].overridePercentage != null ? this.entity.setupTalentR2MUpdateEntity.r2m[i].overridePercentage.toFixed(4) : '';
            var talentR2mCode = this.entity.setupTalentR2MUpdateEntity.r2m[i].r2MGroupCode;
            this.entity.setupTalentR2MUpdateEntity.r2m[i].r2mListCode ? r2mGroupCode = this.entity.setupTalentR2MUpdateEntity.r2m[i].r2mListCode : r2mGroupCode = "";
            this.entity.setupTalentR2MUpdateEntity.r2m[i].payIndicator ? payIndicator = 1 : payIndicator = 0;
            this.entity.setupTalentR2MUpdateEntity.r2m[i].marketIncludeIndicator ? marketIncludeIndicator = 1 : marketIncludeIndicator = 0;
            // need to change this condition if need to save record without include indicator
            if (talentR2mCode != '' && marketIncludeIndicator == 0)
                r2mGroupCode = "";
            if ((this.entity.setupTalentR2MUpdateEntity.r2m[i].r2MGroupCode.length > 0 || r2mGroupCode.length > 0) && (marketIncludeIndicator == 1 || talentR2mCode != '' || payIndicator == 1))
                this.entity.minRowsString = this.entity.minRowsString + this.entity.setupTalentR2MUpdateEntity.r2m[i].r2MGroupCode + '~' + r2mGroupCode + '~' + payIndicator + '~' + marketIncludeIndicator + '~' + overridePercentage + "|";
        }
    }

    public onClickPreviousNextR2MDetail(mode) {
        mode == 'Previous' ? this.currentPage-- : this.currentPage++;
        this.getR2MDetail(mode);
    }

    private postR2MDetail(mode) {
        if (this.currentPage < this.pageCount && this.currentPage > 1) {
            this.disableNextButton = false;
            this.disablePrevButton = false;
        }
        else if (mode == 'Previous' && this.currentPage == 1) {
            this.disableNextButton = false;
            this.disablePrevButton = true;
        }
        else if (mode == 'Next' && this.currentPage == this.pageCount) {
            this.disableNextButton = true;
            this.disablePrevButton = false;
        }
    }

    public onClickR2MUpdate() {
        if (this.validateData()) {
            this.isLoading = true;
            this.getMinRowsString();
            this.entity.actionType = "TalentR2M";
            this.service.InsertUpdateData(this.entity, this.controllerName).subscribe(result => {
                this.message = result.json();
                if (this.message.status)
                    this.getR2MDetail(null);
                else
                    this.showMessage(this.message.lastUserMessage, UserMessages.showMessageTitle, this.message.userMessages);
                this.isLoading = false;
            },
                function (error) { this.isLoading = false; });
        }
    }

    public validateData() {
        for (let i = 0; i < this.entity.rowOnPage; i++) {
            if (this.entity.setupTalentR2MUpdateEntity.r2m[i].overridePercentage != null || this.entity.setupTalentR2MUpdateEntity.r2m[i].payIndicator
                || this.entity.setupTalentR2MUpdateEntity.r2m[i].marketIncludeIndicator) {
                if (!this.entity.setupTalentR2MUpdateEntity.r2m[i].selectedr2mListData) {
                    this.showMessage("Please select an item from Release To Market").subscribe(result => {
                        this.setFocusAfterValidation("r2mList" + i);
                    });
                    return false;
                }
            }
            if (this.entity.setupTalentR2MUpdateEntity.r2m[i].overridePercentage != null) {
                if (this.entity.setupTalentR2MUpdateEntity.r2m[i].overridePercentage < 0.0000) {
                    this.showMessage('Allocation Percent should be greater than 0.0000').subscribe(result => {
                        this.setFocusAfterValidation("overridePercentage" + i);
                    });
                    return false;
                }
                if (this.entity.setupTalentR2MUpdateEntity.r2m[i].overridePercentage > 100.0000) {
                    this.showMessage('Please note that the Allocation Percent is greater than 100.00%').subscribe(result => {
                        this.setFocusAfterValidation("overridePercentage" + i);
                    });
                    return false;
                }
            }
        }
        return true;
    }

    public onClickPreviousNextTalent(mode, event) {
        if (this.validateData()) {
            this.isLoading = true;
            this.getMinRowsString();
            this.entity.actionType = "TalentR2M";
            this.service.InsertUpdateData(this.entity, this.controllerName).subscribe(result => {
                this.message = result.json();
                if (this.message.status)
                    this.onchangeTalent.emit(mode);
                else
                    this.showMessage(this.message.lastUserMessage, UserMessages.showMessageTitle, this.message.userMessages);
                this.isLoading = false;
            },
                function (error) { this.isLoading = false; });
        }
        event.currentTarget.closest(".kendo-panel").querySelector(".kendo-panel-body").scrollTop = 0;
    }
}

class Entity {
    setupTalentR2MUpdateEntity: SetupTalentR2MUpdateEntity = new SetupTalentR2MUpdateEntity();
}

class SetupTalentR2MUpdateEntity {
    r2m: any[] = [];
}
