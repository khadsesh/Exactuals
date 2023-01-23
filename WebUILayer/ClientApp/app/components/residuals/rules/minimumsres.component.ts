import { Component, ViewContainerRef, Router, ViewChild, NgZone, ElementRef } from '../../angular.component';
import { BaseComponent, ItemData } from '../../common/base.component';
import { ParisDBService, AuthenticationService, AutocompleteService } from '../../../../providers/providers.component';
import { GlobalSettings } from '../../../config/global-settings';
import { ToastsManager, ToastOptions } from 'ng2-toastr/ng2-toastr';
import { DialogService } from "../../kendo.component";
import { forkJoin } from 'rxjs/observable/forkJoin';
import { UserMessages, ApiActionName } from '../../common/constants';
import { MinimumsMenuResComponent } from './minimumsmenures.component';

@Component({
    selector: 'minimumsres',
    templateUrl: './minimumsres.component.html',
    host: { '(window:resize)': 'onWindowResize($event)' }
})
export class MinimumsResComponent extends BaseComponent {
    public disableNextButton: boolean = true;
    public disablePrevButton: boolean = true;
    @ViewChild(MinimumsMenuResComponent) minimumsMenuComponent;
    public contractTypeList: Array<ItemData>;
    public r2mList: Array<ItemData>;
    public mediaList: Array<ItemData>;
    public productLengthList: Array<ItemData>;
    private maxRowPerPage: number = 10;
    public amtFieldsIds = [3, 4, 5, 6, 7, 8, 9];
    public selectedMenuValue: any;
    @ViewChild("cameoHeader") cameoHeader: ElementRef;
    @ViewChild("secondSplitArea") secondSplitArea: ElementRef;

    constructor(public _router: Router, public aservice: AuthenticationService, public _message: DialogService, public toastr: ToastsManager, public vcr: ViewContainerRef, public toastrOptions: ToastOptions, private globalSettings: GlobalSettings, public service: ParisDBService, private autoService: AutocompleteService, public zone: NgZone) {
        super(_router, aservice, _message, toastr, vcr, toastrOptions, service);
        this.entity = new Entity();
        this.selectedMenuValue = { itemData: "Minimums", itemValue: "/residuals/rules/minimums" };
    }

    ngOnInit() {
        this.setEntity();
        this.setWindowAccessId(this.globalSettings);
        this.SetSpliterHeight(window.innerHeight);
        this.fillAutocompletesAndGrid();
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
        this.searchModel = localStorage.getItem("selectedGuild") ? JSON.parse(localStorage.getItem("selectedGuild")) : null;
        if (this.searchModel) {
            this.entity.contractVersionId = this.searchModel.contractVersionId;
            this.entity.guildStkRoleId = this.searchModel.guildStkRoleId;
        }
    }

    private fillAutocompletesAndGrid() {
        if (this.searchModel) {
            this.isLoading = true;
            forkJoin([this.autoService.GetListItemData({ ItemData: this.entity.contractVersionId }, ApiActionName.GetRulesMinimumsMenuList),
            this.service.SearchData({ ContractVersionId: this.entity.contractVersionId }, this.controllerName),
            this.autoService.GetListItemData({ ItemValue: this.entity.guildStkRoleId }, ApiActionName.GetRulesMinimumsJobCategoryList),
            this.autoService.GetListItemData({}, ApiActionName.GetTVR2MGroupList),
            this.autoService.GetListItemData({ ItemData: "MEDIA", ItemValue: 1 }, ApiActionName.GetMarketSystemCodeDescriptionList),
            this.autoService.GetListItemData({ ItemData: "PRODUCT_LENGTH" }, ApiActionName.GetSystemCodeListCommonCode)]).subscribe(results => {
                if (results[0].json()) {
                    this.minimumsMenuComponent.menuData.splice(6);
                    results[0].json().forEach(obj => {
                        if (obj.itemData != "")
                            this.minimumsMenuComponent.menuData.push({ itemData: obj.itemData, itemValue: "/residuals/rules/minimums-" + obj.itemData.replace(/ /gi, '-').toLowerCase() });
                    });
                }
                this.contractTypeList = results[2].json();
                this.r2mList = results[3].json();
                this.mediaList = results[4].json();
                this.productLengthList = results[5].json();
                this.bindGrid(results[1]);
                this.isLoading = false;
            }, errData => { this.isLoading = false });
        }
    }

    public preLoadGridData() {
        this.GridResult.forEach((dataItem) => {
            dataItem.minimumAmountForLessThan15 = dataItem.minimumAmountForLessThan15 == null ? 0.00 : dataItem.minimumAmountForLessThan15;
            dataItem.minimumAmountFor15 = dataItem.minimumAmountFor15 == null ? 0.00 : dataItem.minimumAmountFor15;
            dataItem.minimumAmountFor30 = dataItem.minimumAmountFor30 == null ? 0.00 : dataItem.minimumAmountFor30;
            dataItem.minimumAmountFor60 = dataItem.minimumAmountFor60 == null ? 0.00 : dataItem.minimumAmountFor60;
            dataItem.minimumAmountFor90 = dataItem.minimumAmountFor90 == null ? 0.00 : dataItem.minimumAmountFor90;
            dataItem.minimumAmountFor120 = dataItem.minimumAmountFor120 == null ? 0.00 : dataItem.minimumAmountFor120;
            dataItem.minimumAmountForGreaterThan120 = dataItem.minimumAmountForGreaterThan120 == null ? 0.00 : dataItem.minimumAmountForGreaterThan120;
        });
    }

    private gridSearch() {
        this.mode = null;
        this.getGridData({ contractVersionId: this.entity.contractVersionId });
    }

    private postSelectGridRow(e) {
        this.setEntity();
        this.getGridSelectedRecord({ Mode: this.entity.mode, contractVersionId: this.entity.contractVersionId });
    }

    public postSelectedRecord() {
        this.entity.rowCount = "1";
        this.setEntity();
        this.entity.rulesMinimumsDetailEntity = this.entity.rulesMinimumsDetailEntity.map((i) => {
            i.selectedContractType = this.getItemData(this.contractTypeList, i.talentRoleId);
            i.selectedMedia = this.getItemData(this.mediaList, i.mediaCode);
            i.selectedR2M = this.getItemData(this.r2mList, i.r2MGroupCode);
            i.selectedProductLength = this.getItemData(this.productLengthList, i.productLengthCode);
            if (!this.contractTypeList.length)
                i.selectedContractType = "No Contract Types available";
            return i;
        });
        if (this.mode == 'Add') {
            this.entity.rulesMinimumsDetailEntity.push({
                guildRoleMinimumId: null, talentRoleId: 0, mediaCode: null, productLengthCode: null,
                r2MGroupCode: 'ALL', minimumAmount: null, selectedContractType: '', selectedMedia: '',
                selectedProductLength: '', selectedR2M: this.getItemData(this.r2mList, 'ALL')
            });
            this.setScrollToBottom(".only-vert-scroll");
        }
    }

    public onClickAdd() {
        this.entity.mode = "FirstAdd";
        this.postSelectGridRow(null);
        this.onClickAddRecord();
    }

    public onClickUpdate() {
        this.entity.mode = "Edit";
        this.postSelectGridRow(null);
        this.selectedRow = { dataItem: null };
        this.onClickUpdateRecord();
    }

    public onClickSave() {
        if (this.validateSave()) {
            this.getMinimumsRowString();
            this.onClickSaveRecord(this.entity);
        }
    }

    private getMinimumsRowString() {
        this.entity.minimumsRowsString = '';
        this.entity.rulesMinimumsDetailEntity.forEach((item) => {
            if ((!item.guildRoleMinimumId && ((this.mediaList.length > 1 && item.selectedMedia) || (this.mediaList.length == 1 && !item.selectedMedia)) && item.selectedContractType) || (item.guildRoleMinimumId))
                this.entity.minimumsRowsString = this.entity.minimumsRowsString + (item.guildRoleMinimumId ? item.guildRoleMinimumId : "00000") + "~" + item.talentRoleId + "~" + item.mediaCode + "~" + item.productLengthCode + "~" + item.minimumAmount.toFixed(2) + "~" + item.r2MGroupCode + "|";
        });
    }

    private validateSave(mode = null) {
        if (this.mode) {
            for (var i = 0; i < this.entity.rulesMinimumsDetailEntity.length; i++) {
                if ((this.entity.rulesMinimumsDetailEntity[i].minimumAmount == null) && (mode == 'Next') && (!this.entity.rulesMinimumsDetailEntity[i].guildRoleMinimumId)) {
                    this.showMessage("Please enter all the 10 minimum amounts");
                    return false;
                }
                if (((this.mediaList.length == 1 && this.entity.rulesMinimumsDetailEntity[i].selectedMedia.toUpperCase() != "ALL") || (this.mediaList.length > 1 && this.entity.rulesMinimumsDetailEntity[i].selectedMedia)) || this.entity.rulesMinimumsDetailEntity[i].selectedProductLength || this.entity.rulesMinimumsDetailEntity[i].minimumAmount != null) {
                    if (!this.entity.rulesMinimumsDetailEntity[i].selectedContractType) {
                        this.showMessage("Please select an item from " + (i + 1) + " Contract Type combo").subscribe(result => {
                            this.setFocusAfterValidation("contractTypeList" + i);
                        });
                        return false;
                    }
                }
                if (this.entity.rulesMinimumsDetailEntity[i].selectedContractType || this.entity.rulesMinimumsDetailEntity[i].minimumAmount != null) {
                    if (this.mediaList.length > 1 && !this.entity.rulesMinimumsDetailEntity[i].selectedMedia) {
                        this.showMessage("Please select an item from " + (i + 1) + " Media Type combo").subscribe(result => {
                            this.setFocusAfterValidation("mediaList" + i);
                        });
                        return false;
                    }
                    if (!this.entity.rulesMinimumsDetailEntity[i].selectedProductLength) {
                        this.showMessage("Please select an item from " + (i + 1) + " Product Length combo").subscribe(result => {
                            this.setFocusAfterValidation("productLengthList" + i);
                        });
                        return false;
                    }
                }
                if ((i != 0 && (this.entity.rulesMinimumsDetailEntity[i].minimumAmount != null) && (this.entity.rulesMinimumsDetailEntity[i - 1].minimumAmount == null) && (!this.entity.rulesMinimumsDetailEntity[i - 1].guildRoleMinimumId))) {
                    this.showMessage("Minimum amount " + (i - 1) + " should not be blank").subscribe(result => {
                        this.setFocusAfterValidation("amount" + (i - 1));
                    });
                    return false;
                }
                if ((this.entity.rulesMinimumsDetailEntity[i].minimumAmount == null) && (((this.mediaList.length == 1 && this.entity.rulesMinimumsDetailEntity[i].selectedMedia.toUpperCase() != "ALL") || (this.mediaList.length > 1 && this.entity.rulesMinimumsDetailEntity[i].selectedMedia)) || (this.entity.rulesMinimumsDetailEntity[i].selectedContractType))) {
                    this.showMessage("Minimum amount " + (i + 1) + " should not be blank").subscribe(result => {
                        this.setFocusAfterValidation("amount" + i);
                    });
                    return false;
                }
                if (this.entity.rulesMinimumsDetailEntity[i].selectedContractType && this.entity.rulesMinimumsDetailEntity[i].selectedMedia && this.entity.rulesMinimumsDetailEntity[i].selectedProductLength && (this.entity.rulesMinimumsDetailEntity[i].minimumAmount != null) && !this.entity.rulesMinimumsDetailEntity[i].selectedR2M) {
                    this.showMessage("Please select an item from " + (i + 1) + " R2M combo").subscribe(result => {
                        this.setFocusAfterValidation("r2mList" + i);
                    });
                    return false;
                }
                let currentSelection = this.entity.rulesMinimumsDetailEntity[i].talentRoleId + "~" + this.entity.rulesMinimumsDetailEntity[i].mediaCode + "~" + this.entity.rulesMinimumsDetailEntity[i].productLengthCode + "~" + this.entity.rulesMinimumsDetailEntity[i].r2MGroupCode;
                if (this.entity.rulesMinimumsDetailEntity[i].minimumAmount != null) {
                    for (let j = 1; j < this.entity.rulesMinimumsDetailEntity.length; j++) {
                        if (i != j) {
                            let tempSelection = this.entity.rulesMinimumsDetailEntity[j].talentRoleId + "~" + this.entity.rulesMinimumsDetailEntity[j].mediaCode + "~" + this.entity.rulesMinimumsDetailEntity[j].productLengthCode + "~" + this.entity.rulesMinimumsDetailEntity[j].r2MGroupCode;
                            if ((this.entity.rulesMinimumsDetailEntity[j].minimumAmount != null) && (currentSelection == tempSelection)) {
                                this.showMessage("Duplicate entries not allowed. The Contract type, Media, R2M and Product length have to be unique for each minimum amount");
                                return false;
                            }
                        }
                    }
                }
            }
        }
        return true;
    }

    public onChangeAutocomplete(value, source, index) {
        switch (source) {
            case "contractTypeList":
                [this.entity.rulesMinimumsDetailEntity[index].talentRoleId, this.entity.rulesMinimumsDetailEntity[index].selectedContractType] = [value ? value : '', this.getItemData(this.contractTypeList, value, '')];
                break;
            case "r2mList":
                [this.entity.rulesMinimumsDetailEntity[index].r2MGroupCode, this.entity.rulesMinimumsDetailEntity[index].selectedR2M] = [value ? value : '', this.getItemData(this.r2mList, value, '')];
                break;
            case "mediaList":
                [this.entity.rulesMinimumsDetailEntity[index].mediaCode, this.entity.rulesMinimumsDetailEntity[index].selectedMedia] = [value ? value : '', this.getItemData(this.mediaList, value, '')];
                break;
            case "productLengthList":
                [this.entity.rulesMinimumsDetailEntity[index].productLengthCode, this.entity.rulesMinimumsDetailEntity[index].selectedProductLength] = [value ? value : '', this.getItemData(this.productLengthList, value, '')];
                break;
            case "numberOfRowsToAdd":
                this.entity.rowCount = value;
                break;
            default: break;
        }
    }

    public onClickMinimumHistory() {
        this.globalSettings.currentScreen.routelink = "/residuals/rules/minimums-history";
        this.navigateToParentChildPage(this.globalSettings, this.zone);
    }

    public postInsertUpdateGrid() {
        this.selectedRow = null;
        this.gridSearch();
    }

    public onClickCancel() {
        this.mode = null;
        this.close();
    }

    public onContractSelect() {
        this.onClickCancel();
        this.setEntity();
        this.fillAutocompletesAndGrid();
    }

    public onClickAddNewRows() {
        var fieldName = 'contractTypeList' + this.entity.rulesMinimumsDetailEntity.length;
        for (let i = 0; i < this.entity.rowCount; i++) {
            var obj = {
                guildRoleMinimumId: null, talentRoleId: 0, mediaCode: null, productLengthCode: null,
                r2MGroupCode: 'ALL', minimumAmount: null, selectedContractType: '', selectedMedia: '',
                selectedProductLength: '', selectedR2M: this.getItemData(this.r2mList, 'ALL')
            };
            this.entity.rulesMinimumsDetailEntity.push(obj);
        }
        this.setScrollToCenterOfView(fieldName);
    }

    GridModel = [{ field: 'newContractTypeDescription', title: 'Contract Type', width: 200, filterable: true },
    { field: 'media', title: 'Media', width: 65, filterable: true },
    { field: 'r2MGroupCode', title: 'R2M', width: 100, filterable: true },
    { field: 'minimumAmountForLessThan15', title: '<15', width: 100, filterable: true, format: "#,0.00;(#,0.00)", filter: 'numeric', alignment: 'text-right' },
    { field: 'minimumAmountFor15', title: '15', width: 100, filterable: true, format: "#,0.00;(#,0.00)", filter: 'numeric', alignment: 'text-right' },
    { field: 'minimumAmountFor30', title: '30', width: 100, filterable: true, format: "#,0.00;(#,0.00)", filter: 'numeric', alignment: 'text-right' },
    { field: 'minimumAmountFor60', title: '60', width: 100, filterable: true, format: "#,0.00;(#,0.00)", filter: 'numeric', alignment: 'text-right' },
    { field: 'minimumAmountFor90', title: '90', width: 100, filterable: true, format: "#,0.00;(#,0.00)", filter: 'numeric', alignment: 'text-right' },
    { field: 'minimumAmountFor120', title: '120', width: 100, filterable: true, format: "#,0.00;(#,0.00)", filter: 'numeric', alignment: 'text-right' },
    { field: 'minimumAmountForGreaterThan120', title: '>120', width: 100, filterable: true, format: "#,0.00;(#,0.00)", filter: 'numeric', alignment: 'text-right' }];
}

class Entity { }