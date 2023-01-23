import { Component, ViewContainerRef, Router, Input, Output, EventEmitter, SimpleChanges } from '../../angular.component';
import { BaseComponent, ItemData, ItemDataWithSort } from '../../common/base.component';
import { ParisDBService, AuthenticationService, AutocompleteService } from '../../../../providers/providers.component';
import { ToastsManager, ToastOptions } from 'ng2-toastr/ng2-toastr';
import { DialogService } from "../../kendo.component";
import { forkJoin } from 'rxjs/observable/forkJoin';
import { UserMessages, ApiActionName, ToasterType } from '../../common/constants';

@Component({
    selector: 'talentadvanceres',
    templateUrl: './talentadvanceres.component.html',
    host: { '(window:resize)': 'onWindowResize($event)' },
})
export class TalentAdvanceResComponent extends BaseComponent {
    @Input('mode') mode;
    @Input('productId') productId;
    @Input('talentMadeForMarketId') talentMadeForMarketId;
    @Input('contractVersionId') contractVersionId;
    @Input('advanceId') advanceId;
    @Output('onSaveSuccess') onSaveSuccess = new EventEmitter<any>();
    @Output("onclickCancel") onclickCancel = new EventEmitter<any>();
    @Input('kpScrollHeight') kpScrollHeight;
    public r2mGroupList: Array<ItemData>;
    public r2mCodeList: Array<ItemDataWithSort>;
    public numberOfRowsToAddList: Array<{ itemValue: number, itemData: string }> = [{ itemData: "1", itemValue: 1 }, { itemData: "2", itemValue: 2 }, { itemData: "5", itemValue: 5 }, { itemData: "10", itemValue: 10 }];

    constructor(public _router: Router, public aservice: AuthenticationService, public _message: DialogService, public toastr: ToastsManager, public vcr: ViewContainerRef, public toastrOptions: ToastOptions, public service: ParisDBService, private autoservice: AutocompleteService) {
        super(_router, aservice, _message, toastr, vcr, toastrOptions, service);
        this.isLoading = true;
        this.entity = new Entity();
        this.controllerName = "SetupTalent";
    }

    ngOnInit() {
        this.setEntity();
        this.getDetail();
    }

    ngOnChanges(changes: SimpleChanges) {
        if (changes.talentMadeForMarketId && changes.talentMadeForMarketId.previousValue) {
            this.setEntity();
            this.getDetail();
        }
    }

    private setEntity() {
        this.entity.productId = this.productId;
        this.entity.setupTalentAdvanceEntity.talentMadeForMarketId = this.talentMadeForMarketId;
        this.entity.setupTalentAdvanceEntity.advanceId = this.advanceId;
        this.entity.setupTalentAdvanceEntity.advanceAmount = this.entity.setupTalentAdvanceEntity.advanceDescription = null;
    }

    private getDetail() {
        this.isLoading = true;
        forkJoin([this.service.SearchDataForDetail({ actionType: "TalentAdvanceUserRoleList" }, this.controllerName),
        this.autoservice.GetListItemData({ itemValue: this.talentMadeForMarketId, itemData: '1' }, ApiActionName.GetTalentR2MList)]).subscribe(results => {
            this.r2mGroupList = results[1].json();
            this.r2mGroupList.unshift({ itemData: 'ALL', itemValue: '' });
            this.entity.rowCount = 1;
            if (results[0].json().message.status) {
                if (results[0].json().entity.setupTalentAdvanceUserRoleListEntity.length == 1)
                    this.entity.userRole = results[0].json().entity.setupTalentAdvanceUserRoleListEntity[0].roleDescription;
            }
            else
                this.showMessage(results[0].json().message.lastUserMessage, UserMessages.showMessageTitle, results[0].json().message.userMessages);
            this.entity.flag = this.entity.setupTalentAdvanceEntity.advanceId ? this.ActionFlags.Update : this.ActionFlags.Add;
            if (this.entity.setupTalentAdvanceEntity.advanceId) {
                this.service.SearchDataForDetail({ advanceId: this.entity.setupTalentAdvanceEntity.advanceId, actionType: "TalentAdvanceDetailList" }, this.controllerName).subscribe(result => {
                    if (result.json().message.status) {
                        this.entity.setupTalentAdvanceDetailsEntity = result.json().entity.setupTalentAdvanceDetailsEntity;
                        if (this.entity.setupTalentAdvanceDetailsEntity.length > 0) {
                            this.entity.setupTalentAdvanceEntity.advanceAmount = this.entity.setupTalentAdvanceDetailsEntity[0].advanceAmount;
                            this.entity.setupTalentAdvanceEntity.advanceDescription = this.entity.setupTalentAdvanceDetailsEntity[0].advanceDescription;
                        }
                        this.GridResult = this.entity.setupTalentAdvanceDetailsEntity;
                        this.GridResult.forEach((d, index) => {
                            d.myIndex = index;
                            this.autoservice.GetListItemData({ ItemData: "PALL" }, ApiActionName.GetTVR2MList).subscribe(result => {
                                this.r2mCodeList = result.json();
                                d.selectedR2mGroupData = this.getItemData(this.r2mGroupList, d.r2mGroupCode, null);
                                if (this.r2mCodeList.filter(o => o.sort == d.r2mGroupCode).length > 0)
                                    d.r2mCodeList = this.r2mCodeList.filter(o => o.sort == d.r2mGroupCode);
                                else
                                    d.r2mCodeList = [];
                                d.r2mCodeList.unshift({ itemData: 'ALL', itemValue: '', sort: null });
                                d.selectedR2mCodeData = this.getItemData(d.r2mCodeList, d.r2mCode, null);
                            });
                        });
                        this.loadData();
                    }
                    else
                        this.showMessage(result.json().message.lastUserMessage, UserMessages.showMessageTitle, result.json().message.userMessages);
                    this.isLoading = false;
                }, errData => { this.isLoading = false });
            }
            else {
                this.GridResult = null;
                this.gridData = null;
                this.GridResult = [{
                    myIndex: 0, r2mGroupCode: '', selectedR2mGroupData: 'ALL',
                    r2mCode: '', selectedR2mCodeData: 'ALL', deleteIndicator: false, exclude: false, advanceR2mId: null
                }];
                this.GridResult.forEach((d) => {
                    this.autoservice.GetListItemData({ ItemData: "PALL" }, ApiActionName.GetTVR2MList).subscribe(result => {
                        this.r2mCodeList = result.json();
                        if (this.r2mCodeList.filter(o => o.sort == d.r2mGroupCode).length > 0)
                            d.r2mCodeList = this.r2mCodeList.filter(o => o.sort == d.r2mGroupCode);
                        else
                            d.r2mCodeList = [];
                        d.r2mCodeList.unshift({ itemData: 'ALL', itemValue: '', sort: null });
                        d.r2mCode = '';
                        d.selectedR2mCodeData = 'ALL';
                    });
                });
                this.loadData();
                this.isLoading = false;
            }
        }, errData => { this.isLoading = false });
    }

    public onClickSave() {
        if (!this.numberRangeValidationWithFocus(this.entity.setupTalentAdvanceEntity.advanceAmount, 0.00, 999999999999.99, 'Advance should range only between 0.00 and 999,999,999,999.99', "advanceAmount"))
            return false;
        this.isLoading = true;
        this.getMinRowsString();
        this.entity.flag = this.entity.setupTalentAdvanceEntity.advanceId ? this.ActionFlags.Update : this.ActionFlags.Add;
        this.entity.actionType = "TalentAdvanceAUD";
        this.service.InsertUpdateData(this.entity, this.controllerName).subscribe(result => {
            this.message = result.json();
            if (this.message.status) {
                this.message.primaryKey = "TalentAdvanceAUD";
                this.onSaveSuccess.emit(this.message);
            }
            else
                this.showMessage(this.message.lastUserMessage, UserMessages.showMessageTitle, this.message.userMessages);
            this.isLoading = false;
        }, function (error) { this.isLoading = false; });
    }

    private getMinRowsString() {
        this.entity.minRowsString = "";
        for (let i = 0; i < this.GridResult.length; i++) {
            var advanceR2mId = '';
            var exclude = this.GridResult[i].exclude ? 1 : 0;
            var deleteIndicator = this.GridResult[i].deleteIndicator ? 1 : 0;
            var r2mCode = this.GridResult[i].r2mCode ? this.GridResult[i].r2mCode : '';
            var r2mGroupCode = this.GridResult[i].r2mGroupCode ? this.GridResult[i].r2mGroupCode : '';
            this.entity.minRowsString = this.entity.minRowsString + advanceR2mId + '~' + r2mGroupCode + '~' + r2mCode + '~' + exclude + '~' + deleteIndicator + "|";
        }
    }

    public onChangeAutocomplete(value, dataItem, source) {
        switch (source) {
            case "r2mCodeList":
                [dataItem.r2mCode, dataItem.selectedR2mCodeData] = [value, this.getItemData(dataItem.r2mCodeList, value)];
                break;
            case "r2mGroupList":
                this.isLoading = true;
                [dataItem.r2mGroupCode, dataItem.selectedR2mGroupData] = [value, this.getItemData(this.r2mGroupList, value)];
                this.autoservice.GetListItemData({ ItemData: "PALL" }, ApiActionName.GetTVR2MList).subscribe(result => {
                    this.r2mCodeList = result.json();
                    if (this.r2mCodeList.filter(o => o.sort == dataItem.r2mGroupCode).length > 0)
                        dataItem.r2mCodeList = this.r2mCodeList.filter(o => o.sort == dataItem.r2mGroupCode);
                    else
                        dataItem.r2mCodeList = [];
                    dataItem.r2mCodeList.unshift({ itemData: 'ALL', itemValue: '', sort: null });
                    dataItem.r2mCode = '';
                    dataItem.selectedR2mCodeData = 'ALL';
                    this.isLoading = false;
                });
                break;
            case "numberOfRowsToAddList":
                this.entity.rowCount = value;
                break;
            default: break;
        }
    }

    public closeChild() {
        this.onclickCancel.emit();
    }

    public onClickAdvanceUpdate() {
        this.isLoading = true;
        this.getMinRowsString();
        this.entity.flag = this.entity.setupTalentAdvanceEntity.advanceId ? this.ActionFlags.Update : this.ActionFlags.Add;
        this.entity.actionType = "TalentAdvanceAUD";
        this.service.InsertUpdateData(this.entity, this.controllerName).subscribe(result => {
            this.message = result.json();
            if (this.message.status) {
                this.showToastrMessage(this.message.lastUserMessage, '', ToasterType.Success);
                if (this.entity.flag == this.ActionFlags.Add)
                    this.entity.setupTalentAdvanceEntity.advanceId = this.message.outParam[0].paramValue;
            }
            else
                this.showMessage(this.message.lastUserMessage, UserMessages.showMessageTitle, this.message.userMessages);
            this.isLoading = false;
        }, function (error) { this.isLoading = false; });
    }

    public onClickAddAdvance() {
        this.isLoading = true;
        this.advanceId = this.entity.setupTalentAdvanceEntity.advanceId = null;
        this.GridResult = null;
        this.gridData = null;
        this.GridResult = [{
            myIndex: 0, r2mGroupCode: '', selectedR2mGroupData: 'ALL',
            r2mCode: null, selectedR2mCodeData: 'ALL', deleteIndicator: false, exclude: false, advanceR2mId: null
        }];
        this.GridResult.forEach((d) => {
            this.autoservice.GetListItemData({ ItemData: "PALL" }, ApiActionName.GetTVR2MList).subscribe(result => {
                this.r2mCodeList = result.json();
                if (this.r2mCodeList.filter(o => o.sort == d.r2mGroupCode).length > 0)
                    d.r2mCodeList = this.r2mCodeList.filter(o => o.sort == d.r2mGroupCode);
                else
                    d.r2mCodeList = [];
                d.r2mCodeList.unshift({ itemData: 'ALL', itemValue: '', sort: null });
                d.r2mCode = '';
                d.selectedR2mCodeData = 'ALL';
            });
        });
        this.loadData();
        this.entity.setupTalentAdvanceEntity.advanceAmount = null;
        this.entity.setupTalentAdvanceEntity.advanceDescription = null;
        this.entity.rowCount = 1;
        this.isLoading = false;
        this.setScrollToCenterOfView('deleteIndicator0');
    }

    public onClickDeleteAdvance() {
        this.showConfirmation('Are you sure you want to delete this advance?').subscribe(result => {
            this.confirmResult = result;
            if (this.confirmResult.value) {
                this.isLoading = true;
                this.getMinRowsString();
                this.entity.actionType = "TalentAdvanceAUD";
                this.service.DeleteByEntity(this.entity, this.controllerName).subscribe(result => {
                    this.message = result.json();
                    if (this.message.status) {
                        this.message.primaryKey = "TalentAdvanceAUD";
                        this.onSaveSuccess.emit(this.message);
                    }
                    else
                        this.showMessage(this.message.lastUserMessage, UserMessages.showMessageTitle, this.message.userMessages);
                    this.isLoading = false;
                },
                    function (error) { this.isLoading = false; });
            }
        });
    }

    public onClickAddNewRows() {
        if (!(this.GridResult.length > 0))
            this.GridResult = [];
        for (let i = 0; i < this.entity.rowCount; i++) {
            var obj = {
                myIndex: this.GridResult.length, r2mGroupCode: '', selectedR2mGroupData: 'ALL',
                r2mCode: null, selectedR2mCodeData: 'ALL', deleteIndicator: false, exclude: false, advanceR2mId: null
            };
            this.onChangeAutocomplete(obj.r2mGroupCode, obj, "r2mGroupList");
            this.GridResult.push(obj);
        }
        this.loadData();
        this.setScrollToCenterOfView('deleteIndicator' + (this.GridResult.length - this.entity.rowCount));
    }

    public onClickDeleteRows() {
        for (var i = this.GridResult.length - 1; i >= 0; i--) {
            let d = this.GridResult[i];
            if (d.deleteIndicator) {
                if (this.GridResult.length == 1) {
                    this.GridResult = [{
                        myIndex: 0, r2mGroupCode: '', selectedR2mGroupData: 'ALL',
                        r2mCode: '', selectedR2mCodeData: 'ALL', deleteIndicator: false, exclude: false, advanceR2mId: null
                    }];
                }
                else
                    this.GridResult.splice(this.GridResult.indexOf(d), 1);
            }
        }
        this.loadData();
    }
}

class Entity {
    setupTalentAdvanceEntity: SetupTalentAdvanceEntity = new SetupTalentAdvanceEntity();
}

class SetupTalentAdvanceEntity { }