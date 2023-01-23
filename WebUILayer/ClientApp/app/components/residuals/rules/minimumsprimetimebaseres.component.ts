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
    selector: 'minimumsprimetimebaseres',
    templateUrl: './minimumsprimetimebaseres.component.html',
    host: { '(window:resize)': 'onWindowResize($event)' }
})

export class MinimumsPrimeTimeBaseResComponent extends BaseComponent {
    public disableNextButton: boolean = true;
    public disablePrevButton: boolean = true;
    public contractTypeList: Array<ItemDataInteger>;
    public mediaList: Array<ItemDataInteger>;
    public productLengthList: Array<ItemDataInteger>;
    @ViewChild(MinimumsMenuResComponent) minimumsMenuComponent;
    public amtFieldsIds = [3, 4, 5, 6, 7, 8, 9];
    public selectedMenuValue: any;
    @ViewChild("cameoHeader") cameoHeader: ElementRef;
    @ViewChild("secondSplitArea") secondSplitArea: ElementRef;

    constructor(public _router: Router, public aservice: AuthenticationService, public _message: DialogService, public toastr: ToastsManager, public vcr: ViewContainerRef, public toastrOptions: ToastOptions, private globalSettings: GlobalSettings, public service: ParisDBService, public zone: NgZone, private autoservice: AutocompleteService) {
        super(_router, aservice, _message, toastr, vcr, toastrOptions, service);
        this.isLoading = true;
        this.entity = new Entity();
        this.selectedMenuValue = { itemData: "Prime Time Base", itemValue: "/residuals/rules/minimums-prime-time-base" };
    }

    ngOnInit() {
        this.setWindowAccessId(this.globalSettings);
        this.SetSpliterHeight(window.innerHeight);
        this.setEntity();
        this.fillAutocomplete();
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
        if (localStorage.getItem("selectedGuild")) {
            let data = JSON.parse(localStorage.getItem("selectedGuild"));
            this.entity.contractVersionId = data.contractVersionId;
            this.entity.guildStakeRoleId = data.guildStkRoleId;
        }
    }

    private fillAutocomplete() {
        forkJoin([this.autoservice.GetListItemData({ ItemValue: this.entity.guildStakeRoleId }, ApiActionName.GetRulesMinimumsJobCategoryList),
        this.autoservice.GetListItemData({ ItemData: 'MEDIA', ItemValue: 1 }, ApiActionName.GetMarketSystemCodeDescriptionList),
        this.autoservice.GetListItemData({ ItemData: 'PRODUCT_LENGTH', ItemValue: 1 }, ApiActionName.GetMarketSystemCodeDescriptionList),
        this.service.SearchData({ contractVersionId: this.entity.contractVersionId, detailMode: 0, gridIndicator: "Grid" }, this.controllerName),
        this.autoservice.GetListItemData({ ItemData: this.entity.contractVersionId }, ApiActionName.GetRulesMinimumsMenuList)]).subscribe(results => {
            this.contractTypeList = results[0].json();
            this.mediaList = results[1].json();
            this.productLengthList = results[2].json();
            this.bindGrid(results[3]);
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

    private gridSearch() {
        this.mode = null;
        this.getGridData({ contractVersionId: this.entity.contractVersionId, detailMode: 0, gridIndicator: "Grid" });
    }

    public preLoadGridData() {
        this.GridResult.forEach((d) => {
            d.dramaIndicator = d.dramaIndicator == 1 ? 'Y' : 'N';
        });
    }

    public postLoadGridData() {
        this.setTogglePanel(true, false, false);
    }

    private postSelectGridRow(e) {
        this.setEntity();
        this.isLoading = true;
        this.service.SearchDataForDetail({ contractVersionId: this.entity.contractVersionId, detailMode: 1, mode: this.entity.mode }, this.controllerName).subscribe(result => {
            if (result.json().message.status) {
                this.entity = result.json().entity;
                this.entity.rowCount = "1";
                if (this.mode == 'Add') {
                    this.entity.rulesMinimumsPrimeTimeBaseDetailEntity.push({
                        primeTimeBaseId: 0, contractCode: 0, mediaCode: 0, productLengthCode: 0,
                        dramaIndicator: 0, baseAmount: null, contractDescription: '', mediaDescription: '', productLengthDescription: ''
                    });
                    this.setScrollToBottom(".only-vert-scroll");
                }
            }
            else
                this.showMessage(result.json().message.lastUserMessage, UserMessages.showMessageTitle, result.json().message.userMessages);
            this.postGridSelectedRecord(e);
            this.isLoading = false;
        }, function (error) { this.isLoading = false; });
    }

    public postGridSelectedRecord(e) {
        this.setEntity();
        this.entity.rulesMinimumsPrimeTimeBaseDetailEntity = this.entity.rulesMinimumsPrimeTimeBaseDetailEntity.map((i) => {
            i.contractDescription = this.getItemData(this.contractTypeList, i.contractCode, '');
            i.mediaDescription = this.getItemData(this.mediaList, i.mediaCode, '');
            i.productLengthDescription = this.getItemData(this.productLengthList, i.productLengthCode, '');
            return i;
        });
    }

    public onChangeAutocomplete(value, source, index) {
        switch (source) {
            case "contractTypeList":
                this.entity.rulesMinimumsPrimeTimeBaseDetailEntity[index].contractCode = value ? value : '';
                this.entity.rulesMinimumsPrimeTimeBaseDetailEntity[index].contractDescription = this.getItemData(this.contractTypeList, value, '');
                break;
            case "mediaList":
                this.entity.rulesMinimumsPrimeTimeBaseDetailEntity[index].mediaCode = value ? value : '';
                this.entity.rulesMinimumsPrimeTimeBaseDetailEntity[index].mediaDescription = this.getItemData(this.mediaList, value, '');
                break;
            case "productLengthList":
                this.entity.rulesMinimumsPrimeTimeBaseDetailEntity[index].productLengthCode = value ? value : '';
                this.entity.rulesMinimumsPrimeTimeBaseDetailEntity[index].productLengthDescription = this.getItemData(this.productLengthList, value, '');
                break;
            case "numberOfRowsToAdd":
                this.entity.rowCount = value;
                break;
            default:
                break;
        }
    }

    public onClickAdd() {
        this.postSelectGridRow(null);
        this.onClickAddRecord();
    }

    public onClickUpdate() {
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

    public onClickPrimeTimeHistory() {
        this.globalSettings.currentScreen.routelink = "/residuals/rules/minimums-prime-time-base-history";
        this.navigateToParentChildPage(this.globalSettings, this.zone);
    }

    private validateSave(mode = null) {
        for (var i = 0; i < this.entity.rulesMinimumsPrimeTimeBaseDetailEntity.length; i++) {
            this.entity.rulesMinimumsPrimeTimeBaseDetailEntity[i].dramaIndicator = (this.entity.rulesMinimumsPrimeTimeBaseDetailEntity[i].dramaIndicator == true) ? 1 : 0;
            if ((!this.entity.rulesMinimumsPrimeTimeBaseDetailEntity[i].baseAmount) && (mode == 'Next') && (!this.entity.rulesMinimumsPrimeTimeBaseDetailEntity[i].primeTimeBaseId)) {
                this.showMessage("Please enter all the 10 minimum amounts");
                return false;
            }

            if (!this.entity.rulesMinimumsPrimeTimeBaseDetailEntity[i].contractCode && (this.entity.rulesMinimumsPrimeTimeBaseDetailEntity[i].productLengthCode || this.entity.rulesMinimumsPrimeTimeBaseDetailEntity[i].mediaCode)) {
                this.showMessage("Please select an item from " + (i + 1) + " Contract Type combo").subscribe(result => {
                    this.setFocusAfterValidation("contractTypeList" + i);
                });
                return false;
            }
            if (!this.entity.rulesMinimumsPrimeTimeBaseDetailEntity[i].mediaCode && this.entity.rulesMinimumsPrimeTimeBaseDetailEntity[i].contractCode) {
                this.showMessage("Please select an item from " + (i + 1) + "  Media combo").subscribe(result => {
                    this.setFocusAfterValidation("mediaList" + i);
                });
                return false;
            }
            if (!this.entity.rulesMinimumsPrimeTimeBaseDetailEntity[i].productLengthCode && (this.entity.rulesMinimumsPrimeTimeBaseDetailEntity[i].contractCode || this.entity.rulesMinimumsPrimeTimeBaseDetailEntity[i].mediaCode)) {
                this.showMessage("Please select an item from " + (i + 1) + " Product Type combo").subscribe(result => {
                    this.setFocusAfterValidation("productLengthList" + i);
                });
                return false;
            }
            if ((i != 0 && (this.entity.rulesMinimumsPrimeTimeBaseDetailEntity[i].baseAmount != null) && (this.entity.rulesMinimumsPrimeTimeBaseDetailEntity[i - 1].baseAmount == null) && (!this.entity.rulesMinimumsPrimeTimeBaseDetailEntity[i - 1].primeTimeBaseId))) {
                this.showMessage("Prime Time Base amount " + (i) + " should not be blank").subscribe(result => {
                    this.setFocusAfterValidation("baseAmount" + (i - 1));
                });
                return false;
            }
            if (this.entity.rulesMinimumsPrimeTimeBaseDetailEntity[i].baseAmount == null && (this.entity.rulesMinimumsPrimeTimeBaseDetailEntity[i].productLengthCode || this.entity.rulesMinimumsPrimeTimeBaseDetailEntity[i].contractCode || this.entity.rulesMinimumsPrimeTimeBaseDetailEntity[i].mediaCode)) {
                this.showMessage("Prime Time Base amount " + (i + 1) + " should not be blank").subscribe(result => {
                    this.setFocusAfterValidation("baseAmount" + i);
                });
                return false;
            }
            let currentSelection = this.entity.rulesMinimumsPrimeTimeBaseDetailEntity[i].contractCode + "~" + this.entity.rulesMinimumsPrimeTimeBaseDetailEntity[i].mediaCode + "~" + this.entity.rulesMinimumsPrimeTimeBaseDetailEntity[i].productLengthCode + "~" + this.entity.rulesMinimumsPrimeTimeBaseDetailEntity[i].dramaIndicator;
            if (this.entity.rulesMinimumsPrimeTimeBaseDetailEntity[i].baseAmount != null) {
                for (let j = 1; j < this.entity.rulesMinimumsPrimeTimeBaseDetailEntity.length; j++) {
                    if (i != j) {
                        let tempSelection = this.entity.rulesMinimumsPrimeTimeBaseDetailEntity[j].contractCode + "~" + this.entity.rulesMinimumsPrimeTimeBaseDetailEntity[j].mediaCode + "~" + this.entity.rulesMinimumsPrimeTimeBaseDetailEntity[j].productLengthCode + "~" + this.entity.rulesMinimumsPrimeTimeBaseDetailEntity[j].dramaIndicator;
                        if ((this.entity.rulesMinimumsPrimeTimeBaseDetailEntity[j].baseAmount != null) && (currentSelection == tempSelection)) {
                            this.showMessage("Duplicate entries not allowed.  The Contract type, Media, Drama indicatior and Product length have to be unique for each Prime Time Base amount");
                            return false;
                        }
                    }
                }
            }
        }
        return true;
    }

    public onClickSave() {
        if (this.validateSave()) {
            this.getPrimeTimeBaseString()
            this.entity.flag = this.mode == "Add" ? this.ActionFlags.Add : this.ActionFlags.Update;
            this.onClickSaveRecord({ contractVersionId: this.entity.contractVersionId, primeTimeBaseStr: this.entity.primeTimeBaseStr, flag: this.entity.flag });
        }
    }

    public postInsertUpdateGrid() {
        this.selectedRow = null;
        this.gridSearch();
    }

    private getPrimeTimeBaseString() {
        this.entity.primeTimeBaseStr = '';
        for (var i = 0; i < this.entity.rulesMinimumsPrimeTimeBaseDetailEntity.length; i++) {
            if (this.entity.rulesMinimumsPrimeTimeBaseDetailEntity[i].contractCode > 0 && this.entity.rulesMinimumsPrimeTimeBaseDetailEntity[i].mediaCode > 0 && this.entity.rulesMinimumsPrimeTimeBaseDetailEntity[i].productLengthCode > 0 && this.entity.rulesMinimumsPrimeTimeBaseDetailEntity[i].baseAmount != null)
                this.entity.primeTimeBaseStr = this.entity.primeTimeBaseStr + (this.entity.rulesMinimumsPrimeTimeBaseDetailEntity[i].primeTimeBaseId > 0 ? this.entity.rulesMinimumsPrimeTimeBaseDetailEntity[i].primeTimeBaseId : '00000') + "~" + this.entity.rulesMinimumsPrimeTimeBaseDetailEntity[i].contractCode + "~" + this.entity.rulesMinimumsPrimeTimeBaseDetailEntity[i].mediaCode + "~" + this.entity.rulesMinimumsPrimeTimeBaseDetailEntity[i].dramaIndicator + "~" + this.entity.rulesMinimumsPrimeTimeBaseDetailEntity[i].productLengthCode + "~" + this.entity.rulesMinimumsPrimeTimeBaseDetailEntity[i].baseAmount.toFixed(2) + "|";
        }
    }

    public onClickAddNewRows() {
        var fieldName = 'contractTypeList' + this.entity.rulesMinimumsPrimeTimeBaseDetailEntity.length;
        for (let i = 0; i < this.entity.rowCount; i++) {
            var obj = {
                primeTimeBaseId: 0, contractCode: 0, mediaCode: 0, productLengthCode: 0,
                dramaIndicator: 0, baseAmount: null, contractDescription: '', mediaDescription: '', productLengthDescription: ''
            };
            this.entity.rulesMinimumsPrimeTimeBaseDetailEntity.push(obj);
        }
        this.setScrollToCenterOfView(fieldName);
    }

    GridModel = [{ field: 'newContractTypeDesc', title: 'Contract Type', width: 150, filterable: true },
    { field: 'media', title: 'Media', width: 70, filterable: true },
    { field: 'dramaIndicator', title: 'Drama', width: 60, filterable: true, alignment: 'text-center' },
    { field: 'baseAmountLessThan15', title: '<15', width: 100, filterable: true, format: "#,0.00;(#,0.00)", filter: 'numeric', alignment: 'text-right' },
    { field: 'baseAmount15', title: '15', width: 100, filterable: true, format: "#,0.00;(#,0.00)", filter: 'numeric', alignment: 'text-right' },
    { field: 'baseAmount30', title: '30', width: 100, filterable: true, format: "#,0.00;(#,0.00)", filter: 'numeric', alignment: 'text-right' },
    { field: 'baseAmount60', title: '60', width: 100, filterable: true, format: "#,0.00;(#,0.00)", filter: 'numeric', alignment: 'text-right' },
    { field: 'baseAmount90', title: '90', width: 100, filterable: true, format: "#,0.00;(#,0.00)", filter: 'numeric', alignment: 'text-right' },
    { field: 'baseAmount120', title: '120', width: 100, filterable: true, format: "#,0.00;(#,0.00)", filter: 'numeric', alignment: 'text-right' },
    { field: 'baseAmountGreaterThan120', title: '>120', width: 100, filterable: true, format: "#,0.00;(#,0.00)", filter: 'numeric', alignment: 'text-right' }];
}

class Entity {
    rulesMinimumsPrimeTimeBaseDetailEntity: any = [];
}