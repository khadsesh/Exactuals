import { CommonModule, Component, ViewContainerRef, Router, ViewEncapsulation, ViewChild, NgZone, ElementRef, Renderer2 } from '../../angular.component';
import { BaseComponent, ItemData } from '../../common/base.component';
import { ParisDBService, AuthenticationService, AutocompleteService } from '../../../../providers/providers.component';
import { GlobalSettings } from '../../../config/global-settings';
import { ToastsManager, ToastOptions } from 'ng2-toastr/ng2-toastr';
import { UserMessages, ApiActionName, RulesMinimumsConstant } from '../../common/constants';
import { forkJoin } from 'rxjs/observable/forkJoin';
import { DialogService } from '../../kendo.component';
import { MinimumsMenuResComponent } from './minimumsmenures.component';

@Component({
    selector: 'minimumsbymadeformarket',
    templateUrl: './minimumsbymadeformarket.component.html',
    styles: [`
    [class*='tbl-'] table{
    width:100%;
    table-layout: fixed;
    margin-bottom:0px;
    }

    .tbl-content{
    height:300px;
    overflow-y:scroll;
    margin-top: 0px;
    }

    .tbl-header,.tbl-content
    {
    min-width:992px;
    }

    th,  td{
    padding:0px 2px; 
    word-break: break-all;
    }

    .tbl-content .table>tbody>td
    {
    padding:4px;
    }
    .grid-editable-popover {
    position: relative;
    }

    .grid-editable-popover .popover {
    left: 40px;
    max-width: none;
    }

    .grid-editable-popover > span.k-icon {
    cursor: pointer;
    }

    .grid-editable-popover > span.k-icon:hover + .popover {
    display: block;
    }

    .popover-content ul {
    padding-left: 7px;
    margin-bottom: 0px;
    }

    .popover-content ul li {
    font-size: 11px;
    white-space: nowrap;
    }

    .toolbarDisable {
    position: relative;
    -webkit-filter: grayscale(100%);
    filter: grayscale(100%);
    opacity: 0.8;
    }

    .toolbarDisable:after {
    content: "";
    position: absolute;
    left: -5px;
    right: -5px;
    bottom: -5px;
    top: -5px;
    background: rgba(255, 255, 255, 0.6392156862745098);
    }

    .grid-total-record {
    position: relative;
    vertical-align: middle;
    line-height: 100%;
    }

    .toolbarDisable .grid-total-record {
    z-index: 11;
    }
    `],
    host: { '(window:resize)': 'onWindowResize($event)' },
    encapsulation: ViewEncapsulation.None
})
export class MinimumsByMadeForMarketComponent extends BaseComponent {
    @ViewChild(MinimumsMenuResComponent) minimumsMenuComponent;
    @ViewChild('excelexport') extractoutput;
    @ViewChild('tblHeader') tblHeaderElem: ElementRef;
    @ViewChild('tblContent') tblContentElem: ElementRef;
    @ViewChild('tblMain') tblMainElem: ElementRef;
    public newDynamicHeight: number
    public numberOfRowsToAddList: Array<{ itemValue: string, itemData: string }> = [{ itemData: "1", itemValue: "1" }, { itemData: "2", itemValue: "2" }, { itemData: "5", itemValue: "5" }, { itemData: "10", itemValue: "10" }];
    public contractTypeList: Array<ItemData>;
    public mfmList: Array<ItemData>;
    public r2mList: Array<ItemData>;
    public mediaList: Array<ItemData>;
    public productLengthList: Array<ItemData>;
    public excelData: any = [];
    public amtFieldsIds: any = [5, 6, 7, 8, 9, 10, 11, 12, 13];
    public selectedMenuValue: any;

    constructor(public _router: Router, public aservice: AuthenticationService, public _message: DialogService, public toastr: ToastsManager, public vcr: ViewContainerRef, public toastrOptions: ToastOptions, private globalSettings: GlobalSettings, public service: ParisDBService, public autoService: AutocompleteService, public zone: NgZone, public renderer: Renderer2) {
        super(_router, aservice, _message, toastr, vcr, toastrOptions, service);
        this.isLoading = true;
        this.selectedMenuValue = { itemData: "Minimums By Made For Market", itemValue: "/residuals/rules/minimums-by-made-for-market" };
    }

    ngOnInit() {
        this.setWindowAccessId(this.globalSettings);
        this.windowCurrentHeight = window.innerHeight;
        this.SetSpliterHeight(window.innerHeight);
        this.fillAutocompletesAndGrid();
    }

    ngDoCheck() {
        this.zone.runOutsideAngular(() => {
            this.SetSpliterHeight(window.innerHeight);
            this.config.height = this.setGridViewHeight(100);
            this.resizeTable();
        });
    }

    public postGetWindowAccessForUserRoleSuccess() {
        this.disableAllButtons();
    }

    public fillAutocompletesAndGrid() {
        this.isLoading = true;
        this.searchModel = localStorage.getItem("selectedGuild") ? JSON.parse(localStorage.getItem("selectedGuild")) : null;
        this.searchModel.mode = "View";
        forkJoin([this.autoService.GetListItemData({ ItemData: this.searchModel.contractVersionId }, ApiActionName.GetRulesMinimumsMenuList),
        this.service.SearchData({ ContractVersionId: this.searchModel.contractVersionId, Mode: this.searchModel.mode }, this.controllerName),
        this.autoService.GetListItemData({ ItemValue: this.searchModel.guildStkRoleId }, ApiActionName.GetRulesMinimumsJobCategoryList),
        this.autoService.GetListItemData({ Sort: "1" }, ApiActionName.GetGuildObligationMFMList),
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
            this.mfmList = results[3].json();
            this.r2mList = results[4].json();
            this.mediaList = results[5].json();
            this.productLengthList = results[6].json();
            if (results[1].json().entityList && results[1].json().entityList.length) {
                this.bindGrid(results[1]);
                this.isLoading = false;
            }
            else {
                this.searchModel.mode = "AUD";
                this.service.SearchData({ ContractVersionId: this.searchModel.contractVersionId, Mode: this.searchModel.mode }, this.controllerName).subscribe(result => {
                    this.bindGrid(result);
                    this.isLoading = false;
                    this.searchModel.rowCount = "1";
                }, errData => { this.isLoading = false });
            }
        }, errData => { this.isLoading = false });
    }

    public preLoadGridData() {
        this.disableAllButtons();
        if (this.searchModel.mode == "AUD" && this.GridResult.length > 0) {
            this.GridResult.forEach((dataItem, index) => {
                dataItem.myIndex = index;
                dataItem.errorList = null;
                if (dataItem.error)
                    dataItem.errorList = dataItem.error.trim().split(". ");
                this.onChangeAutocomplete(dataItem.talentRoleId, dataItem, "contractTypeList");
                dataItem.mfmCode ? this.onChangeAutocomplete(dataItem.mfmCode, dataItem, "mfmList") : this.onChangeAutocomplete(RulesMinimumsConstant.MFMCode, dataItem, "mfmList");
                dataItem.r2MGroupCode ? this.onChangeAutocomplete(dataItem.r2MGroupCode, dataItem, "r2mList") : this.onChangeAutocomplete(RulesMinimumsConstant.R2MGroupCode, dataItem, "r2mList");
                dataItem.mediaCode ? this.onChangeAutocomplete(dataItem.mediaCode, dataItem, "mediaList") : this.onChangeAutocomplete(RulesMinimumsConstant.MediaCode, dataItem, "mediaList");
                dataItem.productLengthCode ? this.onChangeAutocomplete(dataItem.productLengthCode, dataItem, "productLengthList") : this.onChangeAutocomplete(RulesMinimumsConstant.ProductLengthCode, dataItem, "productLengthList");
            });
        }
        else if (this.searchModel.mode == "View") {
            this.GridResult.forEach((dataItem) => {
                dataItem.budgetAmountFrom = dataItem.budgetAmountFrom == null ? 0.00 : dataItem.budgetAmountFrom;
                dataItem.budgetAmountTo = dataItem.budgetAmountTo == null ? 0.00 : dataItem.budgetAmountTo;
                dataItem.minimumAmountForLessThan15 = dataItem.minimumAmountForLessThan15 == null ? 0.00 : dataItem.minimumAmountForLessThan15;
                dataItem.minimumAmountFor15 = dataItem.minimumAmountFor15 == null ? 0.00 : dataItem.minimumAmountFor15;
                dataItem.minimumAmountFor30 = dataItem.minimumAmountFor30 == null ? 0.00 : dataItem.minimumAmountFor30;
                dataItem.minimumAmountFor60 = dataItem.minimumAmountFor60 == null ? 0.00 : dataItem.minimumAmountFor60;
                dataItem.minimumAmountFor90 = dataItem.minimumAmountFor90 == null ? 0.00 : dataItem.minimumAmountFor90;
                dataItem.minimumAmountFor120 = dataItem.minimumAmountFor120 == null ? 0.00 : dataItem.minimumAmountFor120;
                dataItem.minimumAmountForGreaterThan120 = dataItem.minimumAmountForGreaterThan120 == null ? 0.00 : dataItem.minimumAmountForGreaterThan120;
                dataItem.dramaticIndicator = dataItem.dramaticIndicator ? 'Y' : 'N';
            });
        }
    }

    public onChangeAutocomplete(value, dataItem, source) {
        switch (source) {
            case "contractTypeList":
                [dataItem.talentRoleId, dataItem.selectedContractType] = [value, this.getItemData(this.contractTypeList, value)];
                break;
            case "mfmList":
                [dataItem.mfmCode, dataItem.selectedMFM] = [value, this.getItemData(this.mfmList, value)];
                break;
            case "r2mList":
                [dataItem.r2MGroupCode, dataItem.selectedR2M] = [value, this.getItemData(this.r2mList, value)];
                break;
            case "mediaList":
                [dataItem.mediaCode, dataItem.selectedMedia] = [value, this.getItemData(this.mediaList, value)];
                break;
            case "productLengthList":
                [dataItem.productLengthCode, dataItem.selectedProductLength] = [value, this.getItemData(this.productLengthList, value)];
                break;
            case "numberOfRowsToAdd":
                this.searchModel.rowCount = value;
                break;
            default: break;
        }
    }

    public onClickAddNewRows() {
        if (!(this.GridResult.length > 0))
            this.GridResult = [];
        for (let i = 0; i < this.searchModel.rowCount; i++) {
            var obj = {
                myIndex: this.GridResult.length, error: null, deleteIndicator: false, contractVersionId: this.searchModel.contractVersionId, guildRoleMinimumId: null, talentRoleId: null, mfmCode: RulesMinimumsConstant.MFMCode,
                r2MGroupCode: RulesMinimumsConstant.R2MGroupCode, mediaCode: RulesMinimumsConstant.MediaCode, productLengthCode: RulesMinimumsConstant.ProductLengthCode, dramaticIndicator: false, budgetAmountFrom: null, budgetAmountTo: null, minimumAmount: null
            };
            this.onChangeAutocomplete(obj.talentRoleId, obj, "contractTypeList");
            this.onChangeAutocomplete(obj.mfmCode, obj, "mfmList");
            this.onChangeAutocomplete(obj.r2MGroupCode, obj, "r2mList");
            this.onChangeAutocomplete(obj.mediaCode, obj, "mediaList");
            this.onChangeAutocomplete(obj.productLengthCode, obj, "productLengthList")
            this.GridResult.push(obj);
        }
        this.setScrollToCenterOfView('contractType' + (this.GridResult.length - this.searchModel.rowCount));
    }

    public onClickSave() {
        this.isLoading = true;
        this.service.InsertUpdateData({ ContractVersionId: this.searchModel.contractVersionId, RulesMinimumsByMadeForMarketList: this.GridResult }, this.controllerName).subscribe(result => {
            let bindresult = result.json();
            bindresult.message = result.json();
            bindresult.entityList = bindresult.message.outParam;
            this.bindGrid(bindresult);
            this.isLoading = false;
        }, errData => { this.isLoading = false });
    }

    public onClickRadioButton(source) {
        this.searchModel.mode = source == 'view' ? "View" : "AUD";
        this.searchModel.rowCount = "1";
        this.getGridData({ ContractVersionId: this.searchModel.contractVersionId, Mode: this.searchModel.mode });
    }

    public onClickMinimumHistory() {
        this.globalSettings.currentScreen.routelink = "/residuals/rules/minimums-by-made-for-market-history";
        this.navigateToParentChildPage(this.globalSettings, this.zone);
    }

    public onClickExcelExport() {
        this.excelData = [];
        this.GridResult.forEach(record => {
            this.excelData.push({
                guildRoleMinimumId: record.guildRoleMinimumId,
                contractVersionId: this.searchModel.contractVersionId,
                contractType: record.selectedContractType,
                mfmCode: record.selectedMedia,
                mfmDescription: record.selectedMFM,
                r2MGroupCode: record.r2MGroupCode,
                r2MGroupDescription: record.selectedR2M,
                mediaCode: record.selectedMedia,
                productLengthCode: record.selectedProductLength,
                dramaticIndicator: record.dramaticIndicator ? 1 : 0,
                budgetAmountFrom: record.budgetAmountFrom,
                budgetAmountTo: record.budgetAmountTo,
                minimumAmount: record.minimumAmount
            });
        });
        setTimeout(() => { this.extractoutput.save(); });
    }

    public showError(event) {
        setTimeout(() => {
            if (event.type == "mouseenter") {
                const currentPopoverTop = event.target.nextElementSibling.offsetHeight + event.target.nextElementSibling.getBoundingClientRect().top;
                const parentTop = event.target.closest(".tbl-content").offsetHeight + event.target.closest(".tbl-content").getBoundingClientRect().top;
                if (currentPopoverTop >= parentTop) {
                    event.target.nextElementSibling.style.top = "auto";
                    event.target.nextElementSibling.style.bottom = "7px";
                }
            }
            else {
                event.target.nextElementSibling.style.top = "0px";
                event.target.nextElementSibling.style.bottom = "auto";
            }
        });
    }

    public resizeTable() {
        setTimeout(() => {
            if (this.tblContentElem && this.tblMainElem) {
                let scrollWidth = this.tblContentElem.nativeElement.offsetWidth - this.tblMainElem.nativeElement.offsetWidth;
                this.renderer.setStyle(this.tblHeaderElem.nativeElement, "padding-right", scrollWidth + "px");
                this.newDynamicHeight = this.setGridViewHeight(150) - this.tblHeaderElem.nativeElement.offsetHeight;
            }
        });
    }

    GridModel = [{ field: 'newContractTypeDescription', title: 'Contract Type', width: 150, filterable: true },
    { field: 'mfmCode', title: 'MFM', width: 100, filterable: true },
    { field: 'r2MGroupCode', title: 'R2M', width: 100, filterable: true },
    { field: 'media', title: 'Media', width: 100, filterable: true },
    { field: 'dramaticIndicator', title: 'Drama', width: 70, filterable: true, alignment: 'text-center' },
    { field: 'budgetAmountFrom', title: 'Budget Amount From', width: 100, filterable: true, format: "#,0.00;(#,0.00)", filter: 'numeric', alignment: 'text-right' },
    { field: 'budgetAmountTo', title: 'Budget Amount To', width: 100, filterable: true, format: "#,0.00;(#,0.00)", filter: 'numeric', alignment: 'text-right' },
    { field: 'minimumAmountForLessThan15', title: '<15', width: 100, filterable: true, format: "#,0.00;(#,0.00)", filter: 'numeric', alignment: 'text-right' },
    { field: 'minimumAmountFor15', title: '15', width: 100, filterable: true, format: "#,0.00;(#,0.00)", filter: 'numeric', alignment: 'text-right' },
    { field: 'minimumAmountFor30', title: '30', width: 100, filterable: true, format: "#,0.00;(#,0.00)", filter: 'numeric', alignment: 'text-right' },
    { field: 'minimumAmountFor60', title: '60', width: 100, filterable: true, format: "#,0.00;(#,0.00)", filter: 'numeric', alignment: 'text-right' },
    { field: 'minimumAmountFor90', title: '90', width: 100, filterable: true, format: "#,0.00;(#,0.00)", filter: 'numeric', alignment: 'text-right' },
    { field: 'minimumAmountFor120', title: '120', width: 100, filterable: true, format: "#,0.00;(#,0.00)", filter: 'numeric', alignment: 'text-right' },
    { field: 'minimumAmountForGreaterThan120', title: '>120', width: 100, filterable: true, format: "#,0.00;(#,0.00)", filter: 'numeric', alignment: 'text-right' }];

    ExcelExportModel = [{ field: 'guildRoleMinimumId', title: 'Guild Role Minimum Id' },
    { field: 'contractVersionId', title: 'Contract Version Id' },
    { field: 'contractType', title: 'Contract Type' },
    { field: 'mfmCode', title: 'MFM Code' },
    { field: 'mfmDescription', title: 'MFM Description' },
    { field: 'r2MGroupCode', title: 'R2M Group Code' },
    { field: 'r2MGroupDescription', title: 'R2M Group Description' },
    { field: 'mediaCode', title: 'Media Code' },
    { field: 'productLengthCode', title: 'Product Length Code' },
    { field: 'dramaticIndicator', title: 'Dramatic Indicator' },
    { field: 'budgetAmountFrom', title: 'Budget Amount From', options: { format: "#,0.00;(#,0.00)" } },
    { field: 'budgetAmountTo', title: 'Budget Amount To', options: { format: "#,0.00;(#,0.00)" } },
    { field: 'minimumAmount', title: 'Minimum Amount', options: { format: "#,0.00;(#,0.00)" } }]
}