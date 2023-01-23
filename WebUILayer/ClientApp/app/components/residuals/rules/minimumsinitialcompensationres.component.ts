import { Component, ViewContainerRef, Router, NgZone, ViewChild, ElementRef } from '../../angular.component';
import { BaseComponent, ItemDataInteger } from '../../common/base.component';
import { ParisDBService, AuthenticationService, AutocompleteService } from '../../../../providers/providers.component';
import { GlobalSettings } from '../../../config/global-settings';
import { ToastsManager, ToastOptions } from 'ng2-toastr/ng2-toastr';
import { DialogService } from "../../kendo.component";
import { UserMessages, ApiActionName } from '../../common/constants';
import { forkJoin } from 'rxjs/observable/forkJoin';
import { MinimumsMenuResComponent } from './minimumsmenures.component';

@Component({
    selector: 'minimumsinitialcompensationres',
    templateUrl: './minimumsinitialcompensationres.component.html',
    host: { '(window:resize)': 'onWindowResize($event)' }
})

export class MinimumInitialCompensationResComponent extends BaseComponent {
    public selectedMenuValue: any;
    private dynamicGridColumns: any = [];
    private fixedGridColumns: any = [];
    public GridModel: any = [];
    public disableNextButton: boolean = true;
    public disablePrevButton: boolean = true;
    public madeForMarketList: Array<ItemDataInteger>;
    public mediaList: Array<ItemDataInteger>;
    public productLengthList: Array<ItemDataInteger>;
    private maxRowPerPage: number = 10;
    @ViewChild(MinimumsMenuResComponent) minimumsMenuComponent;
    public amtFieldsIds = [];
    @ViewChild("cameoHeader") cameoHeader: ElementRef;
    @ViewChild("secondSplitArea") secondSplitArea: ElementRef;

    constructor(public _router: Router, public aservice: AuthenticationService, public _message: DialogService, public toastr: ToastsManager, public vcr: ViewContainerRef, public toastrOptions: ToastOptions, private globalSettings: GlobalSettings, public service: ParisDBService, public zone: NgZone, private autoservice: AutocompleteService) {
        super(_router, aservice, _message, toastr, vcr, toastrOptions, service);
        this.isLoading = true;
        this.entity = new Entity();
        this.selectedMenuValue = { itemData: "Initial Compensation", itemValue: "/residuals/rules/minimums-initial-compensation" };
    }

    ngOnInit() {
        this.setWindowAccessId(this.globalSettings);
        this.SetSpliterHeight(window.innerHeight);
        this.fillAutocompleteAndGrid();
    }

    ngDoCheck() {
        this.zone.runOutsideAngular(() => {
            this.SetSpliterHeight(window.innerHeight);
            this.config.height = this.setGridViewHeight(50);
            if (this.secondSplitArea != undefined) {
                this.kpScrollHeight = this.secondSplitArea.nativeElement.offsetHeight - (this.cameoHeader.nativeElement.offsetHeight +
                    (<HTMLElement>document.querySelector(".kendo-panel-footer")).offsetHeight + 80);
            }
        });
    }

    private setEntity() {
        if (localStorage.getItem("selectedGuild"))
            this.entity.contractVersionId = JSON.parse(localStorage.getItem("selectedGuild")).contractVersionId;
    }

    private fillAutocompleteAndGrid() {
        this.isLoading = true;
        this.setEntity();
        forkJoin([this.autoservice.GetListItemData({}, ApiActionName.GetGuildObligationMFMList),
        this.autoservice.GetListItemData({ ItemData: 'MEDIA', ItemValue: 1 }, ApiActionName.GetMarketSystemCodeDescriptionList),
        this.autoservice.GetListItemData({ ItemData: 'PRODUCT_LENGTH', ItemValue: 1 }, ApiActionName.GetMarketSystemCodeDescriptionList),
        this.service.SearchData({ contractVersionId: this.entity.contractVersionId, gridIndicator: "Grid" }, this.controllerName),
        this.autoservice.GetListItemData({ ItemData: this.entity.contractVersionId }, ApiActionName.GetRulesMinimumsMenuList)]).subscribe(results => {
            this.madeForMarketList = results[0].json();
            this.mediaList = results[1].json();
            this.productLengthList = results[2].json();
            this.processDataForGrid(results[3]);
            if (results[4].json()) {
                this.minimumsMenuComponent.menuData.splice(6);
                results[4].json().forEach(obj => {
                    if (obj.itemData != "")
                        this.minimumsMenuComponent.menuData.push({ itemData: obj.itemData, itemValue: "/residuals/rules/minimums-" + obj.itemData.replace(/ /gi, '-').toLowerCase() });
                });
            }
            this.isLoading = false;
        }, errData => { this.isLoading = false });
    }

    private getGrid() {
        this.isLoading = true;
        this.service.SearchData({ contractVersionId: this.entity.contractVersionId, gridIndicator: "Grid" }, this.controllerName).subscribe(results => {
            this.processDataForGrid(results);
            this.isLoading = false;
        }, errData => { this.isLoading = false });
    }

    private processDataForGrid(results) {
        this.GridModel = [];
        this.dynamicGridColumns = [];
        this.fixedGridColumns = [];
        this.GridModel.push({ field: 'mfm_desc', title: "Made For Market", width: 200, filterable: true });
        this.GridModel.push({ field: 'media_desc', title: "Media", width: 150, filterable: true });
        if (results.json().message.status) {
            let gridResult = results.json().entityList ? results.json().entityList[0].formatDynamicData[1] : null;
            gridResult.message = results.json().message;
            gridResult.entityList = results.json().entityList ? results.json().entityList[0].formatDynamicData[1] : null;
            Object.keys(results.json().entityList[0].formatDynamicData[1][0]).forEach(item => this.fixedGridColumns.push(item));
            results.json().entityList[0].formatDynamicData[0].forEach(item => { this.dynamicGridColumns.push(item.product_length_desc) });
            gridResult.entityList.forEach((d) => {
                d.alT15MIN = d.alT15MIN == null ? 0.00 : d.alT15MIN;
                d.a15MIN = d.a15MIN == null ? 0.00 : d.a15MIN;
                d.a30MIN = d.a30MIN == null ? 0.00 : d.a30MIN;
                d.a60MIN = d.a60MIN == null ? 0.00 : d.a60MIN;
                d.a90MIN = d.a90MIN == null ? 0.00 : d.a90MIN;
                d.a120MIN = d.a120MIN == null ? 0.00 : d.a120MIN;
                d.a180MIN = d.a180MIN == null ? 0.00 : d.a180MIN;
                d.agT120MIN = d.agT120MIN == null ? 0.00 : d.agT120MIN;
                d.a150MIN = d.a150MIN == null ? 0.00 : d.a150MIN;
                d.aall = d.aall == null ? 0.00 : d.aall;
                d.amulti = d.amulti == null ? 0.00 : d.amulti;
                d.a0MIN = d.a0MIN == null ? 0.00 : d.a0MIN;
            });
            this.bindGrid(gridResult);
        }
        else {
            this.bindGrid(results);
            this.disableEditDeletewithNoResult();
        }
    }

    public preLoadGridData() {
        this.amtFieldsIds = [];
        if (this.dynamicGridColumns.length > 0)
            this.dynamicGridColumns.forEach((item, index) => { this.GridModel.push({ field: this.fixedGridColumns[index + 4], title: this.dynamicGridColumns[index], width: 80, filterable: true, format: "#,0.00;(#,0.00)", alignment: 'text-right' }); this.amtFieldsIds.push(index + 2); });
        this.GridResult = this.GridResult.map((i, index) => { i.myIndex = index; return i; });
    }

    public postLoadGridData() {
        this.setTogglePanel(true, false, false);
    }

    private postSelectGridRow(e) {
        this.setEntity();
        this.isLoading = true;
        this.service.SearchDataForDetail({ contractVersionId: this.entity.contractVersionId, currentPage: this.entity.currentPage, mode: this.entity.mode }, this.controllerName).subscribe(result => {
            if (result.json().message.status)
                this.entity = result.json().entity;
            else
                this.showMessage(result.json().message.lastUserMessage, UserMessages.showMessageTitle, result.json().message.userMessages);
            this.postGridSelectedRecord(e);
            this.isLoading = false;
        }, function (error) { this.isLoading = false; });
    }

    public postGridSelectedRecord(e) {
        this.setEntity();
        this.entity.rulesMinimumInitialCompensationDetailEntity = this.entity.rulesMinimumInitialCompensationDetailEntity.map((i) => {
            i.mfmDescription = this.getItemData(this.madeForMarketList, i.mfmCode, '');
            i.mediaDescription = this.getItemData(this.mediaList, i.mediaCode, '');
            i.productLengthDescription = this.getItemData(this.productLengthList, i.productLengthCode, '');
            return i;
        });
        if (this.entity.currentPage < this.entity.pageCount)
            this.disableNextButton = false;
        else if (this.entity.currentPage == this.entity.pageCount) {
            this.disableNextButton = true;
            if (this.mode == "Add") {
                if (this.entity.totalRowCount < this.maxRowPerPage)
                    this.disablePrevButton = true;
                else if (this.entity.totalRowCount <= 0)
                    this.disablePrevButton = true;
                else
                    this.disablePrevButton = false;
            }
            else
                this.disableNextButton = true;
        }
        if (this.mode != "Add" && this.entity.currentPage == 1)
            this.disablePrevButton = true;
        if (e != null)
            this.postNextPrevious();
    }

    public onChangeAutocomplete(value, source, index) {
        switch (source) {
            case "madeForMarketList":
                this.entity.rulesMinimumInitialCompensationDetailEntity[index].mfmCode = value ? value : '';
                this.entity.rulesMinimumInitialCompensationDetailEntity[index].mfmDescription = this.getItemData(this.madeForMarketList, value, '');
                break;
            case "mediaList":
                this.entity.rulesMinimumInitialCompensationDetailEntity[index].mediaCode = value ? value : '';
                this.entity.rulesMinimumInitialCompensationDetailEntity[index].mediaDescription = this.getItemData(this.mediaList, value, '');
                break;
            case "productLengthList":
                this.entity.rulesMinimumInitialCompensationDetailEntity[index].productLengthCode = value ? value : '';
                this.entity.rulesMinimumInitialCompensationDetailEntity[index].productLengthDescription = this.getItemData(this.productLengthList, value, '');
                break;
            default:
                break;
        }
    }

    public onClickAdd() {
        this.entity.currentPage = 1;
        this.entity.mode = "FirstAdd";
        this.postSelectGridRow(null);
        this.onClickAddRecord();
    }

    public onClickUpdate() {
        this.entity.currentPage = 1;
        this.entity.mode = "Edit";
        this.postSelectGridRow(null);
        this.selectedRow = { dataItem: null };
        this.onClickUpdateRecord();
    }

    public onClickDelete() {
        this.mode = UserMessages.PageModeDelete;
    }

    public closeChild() {
        this.mode = null;
        this.close();
    }

    public onClickPreviousNext(mode) {
        if (this.validateSave()) {
            this.isLoading = true;
            this.getInitialCompensationString()
            this.entity.flag = this.mode == "Add" ? this.ActionFlags.Add : this.ActionFlags.Update;
            this.service.InsertUpdateData({ contractVersionId: this.entity.contractVersionId, initialCompensationStr: this.entity.initialCompensationStr, flag: this.entity.flag }, this.controllerName).subscribe(result => {
                this.message = result.json();
                if (this.message.status) {
                    mode == 'Previous' ? this.entity.currentPage-- : this.entity.currentPage++;
                    this.entity.mode = this.mode == "Add" ? "Add" : null;
                    this.postNextPrevious();
                    this.postSelectGridRow(mode);
                }
                else
                    this.showMessage(this.message.lastUserMessage, UserMessages.showMessageTitle, this.message.userMessages);
                this.isLoading = false;
            }, function (error) { this.isLoading = false; });
        }
    }

    private postNextPrevious() {
        if (this.entity.currentPage != 1 && this.entity.pageCount > 1 && this.entity.currentPage != this.entity.pageCount) {
            this.disableNextButton = this.disablePrevButton = false;
        }
        else if (this.entity.currentPage == 1 && this.entity.pageCount > 1) {
            this.disableNextButton = false; this.disablePrevButton = true;
        }
        else if (this.entity.currentPage == this.entity.pageCount && this.entity.pageCount != 1) {
            this.disableNextButton = true; this.disablePrevButton = false;
        }
        else if (this.entity.pageCount == 1)
            this.disableNextButton = this.disablePrevButton = true;
    }

    public onClickHistory() {
        this.globalSettings.currentScreen.routelink = "/residuals/rules/minimums-initial-compensation-history";
        this.navigateToParentChildPage(this.globalSettings, this.zone);
    }

    private validateSave() {
        for (var i = 0; i < this.entity.rulesMinimumInitialCompensationDetailEntity.length; i++) {
            if (this.entity.rulesMinimumInitialCompensationDetailEntity[i].mediaCode > 0 || this.entity.rulesMinimumInitialCompensationDetailEntity[i].productLengthCode > 0 || this.entity.rulesMinimumInitialCompensationDetailEntity[i].minimumAmount > 0) {
                if (!this.entity.rulesMinimumInitialCompensationDetailEntity[i].mfmCode && this.entity.rulesMinimumInitialCompensationDetailEntity[i].mfmCode == null) {
                    this.showMessage("Please select an item from  Market Type").subscribe(result => {
                        this.setFocusAfterValidation("madeForMarketList" + i);
                    });
                    return false;
                }
            }
            if (this.entity.rulesMinimumInitialCompensationDetailEntity[i].mfmCode) {
                if (this.entity.rulesMinimumInitialCompensationDetailEntity[i].mediaCode <= 0) {
                    this.showMessage("Please select an item from Media").subscribe(result => {
                        this.setFocusAfterValidation("mediaList" + i);
                    });
                    return false;
                }
            }
            if (this.entity.rulesMinimumInitialCompensationDetailEntity[i].mfmCode) {
                if (this.entity.rulesMinimumInitialCompensationDetailEntity[i].productLengthCode <= 0) {
                    this.showMessage("Please select an item from Product Length").subscribe(result => {
                        this.setFocusAfterValidation("productLengthList" + i);
                    });
                    return false;
                }
            }
            if (this.entity.rulesMinimumInitialCompensationDetailEntity[i].mfmCode) {
                if (this.entity.rulesMinimumInitialCompensationDetailEntity[i].minimumAmount == null) {
                    this.showMessage("Please enter Minimum Amount").subscribe(result => {
                        this.setFocusAfterValidation("minimumAmount" + i);
                    });
                    return false;
                }
                else if (!this.numberRangeValidationWithFocus(this.entity.rulesMinimumInitialCompensationDetailEntity[i].minimumAmount, 0.00, 999999999999.99, 'Minimum Amount should range only between 0.00 and 999,999,999,999.99', "minimumAmount" + i))
                    return false;
            }
            else
                return true;
        }
        return true;
    }

    public onClickSave() {
        if (this.validateSave()) {
            this.getInitialCompensationString()
            this.entity.flag = this.mode == "Add" ? this.ActionFlags.Add : this.ActionFlags.Update;
            this.onClickSaveRecord({ contractVersionId: this.entity.contractVersionId, initialCompensationStr: this.entity.initialCompensationStr, flag: this.entity.flag });
        }
    }

    public postInsertUpdateGrid() {
        this.selectedRow = null;
        this.getGrid();
    }

    private getInitialCompensationString() {
        this.entity.initialCompensationStr = '';
        for (var i = 0; i < this.entity.rulesMinimumInitialCompensationDetailEntity.length; i++) {
            if (this.entity.rulesMinimumInitialCompensationDetailEntity[i].mediaCode > 0 && this.entity.rulesMinimumInitialCompensationDetailEntity[i].productLengthCode > 0 && this.entity.rulesMinimumInitialCompensationDetailEntity[i].minimumAmount > 0 && this.entity.rulesMinimumInitialCompensationDetailEntity[i].mfmCode) {
                this.entity.initialCompensationStr = this.entity.initialCompensationStr + (this.entity.rulesMinimumInitialCompensationDetailEntity[i].guildRoleDirectorsCompId > 0 ? this.entity.rulesMinimumInitialCompensationDetailEntity[i].guildRoleDirectorsCompId : '') + "~" + this.entity.rulesMinimumInitialCompensationDetailEntity[i].mfmCode + "~" + this.entity.rulesMinimumInitialCompensationDetailEntity[i].mediaCode + "~" + this.entity.rulesMinimumInitialCompensationDetailEntity[i].productLengthCode + "~" + this.entity.rulesMinimumInitialCompensationDetailEntity[i].minimumAmount.toFixed(2) + "|";
            }
        }
    }
}


class Entity {
    rulesMinimumInitialCompensationDetailEntity: any = [];
}