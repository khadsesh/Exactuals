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
    selector: 'minimumsinitialcompbyjobcategoryres',
    templateUrl: './minimumsinitialcompbyjobcategoryres.component.html',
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
export class MinimumInitialCompByJobCategoryResComponent extends BaseComponent {
    @ViewChild(MinimumsMenuResComponent) minimumsMenuComponent;
    @ViewChild('excelexport') extractoutput;
    @ViewChild('tblHeader') tblHeaderElem: ElementRef;
    @ViewChild('tblContent') tblContentElem: ElementRef;
    @ViewChild('tblMain') tblMainElem: ElementRef;
    public newDynamicHeight: number
    public numberOfRowsToAddList: Array<{ itemValue: string, itemData: string }> = [{ itemData: "1", itemValue: "1" }, { itemData: "2", itemValue: "2" }, { itemData: "5", itemValue: "5" }, { itemData: "10", itemValue: "10" }];
    public contractTypeList: Array<ItemData>;
    public mfmList: Array<ItemData>;
    public mediaList: Array<ItemData>;
    public productLengthList: Array<ItemData>;
    public excelData: any = [];
    public amtFieldsIds: any = [];
    public selectedMenuValue: any;
    public GridModel: any = [];
    private dynamicGridColumns: any = [];
    private fixedGridColumns: any = [];

    constructor(public _router: Router, public aservice: AuthenticationService, public _message: DialogService, public toastr: ToastsManager, public vcr: ViewContainerRef, public toastrOptions: ToastOptions, private globalSettings: GlobalSettings, public service: ParisDBService, public autoService: AutocompleteService, public zone: NgZone, public renderer: Renderer2) {
        super(_router, aservice, _message, toastr, vcr, toastrOptions, service);
        this.isLoading = true;
        this.selectedMenuValue = { itemData: "Initial Compensation by Job Category", itemValue: "/residuals/rules/minimums-initial-compensation-by-job-category" };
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
            this.mediaList = results[4].json();
            this.productLengthList = results[5].json();
            if (results[1].json().entityList && results[1].json().entityList.length && results[1].json().entityList[0].formatDynamicData.length) {
                this.processDataForGrid(results[1]);
                this.isLoading = false;
            }
            else {
                this.searchModel.mode = "AUD";
                this.service.SearchData({ ContractVersionId: this.searchModel.contractVersionId, Mode: this.searchModel.mode }, this.controllerName).subscribe(result => {
                    let gridResult = result.json().entityList ? result.json().entityList[0].rulesInitialCompByJobCategoryAUDList : null;
                    gridResult.message = result.json().message;
                    gridResult.entityList = result.json().entityList ? result.json().entityList[0].rulesInitialCompByJobCategoryAUDList : null;
                    this.bindGrid(gridResult);
                    this.isLoading = false;
                    this.searchModel.rowCount = "1";
                }, errData => { this.isLoading = false });
            }
            
        }, errData => { this.isLoading = false });
        
    }

    private processDataForGrid(results) {
        this.GridModel = [];
        this.dynamicGridColumns = [];
        this.fixedGridColumns = [];
        this.GridModel.push({ field: 'new_contract_type_desc', title: "Contract Type", width: 200, filterable: true });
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
        else
            this.bindGrid(results);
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
                dataItem.mediaCode ? this.onChangeAutocomplete(dataItem.mediaCode, dataItem, "mediaList") : this.onChangeAutocomplete(RulesMinimumsConstant.MediaCode, dataItem, "mediaList");
                dataItem.productLengthCode ? this.onChangeAutocomplete(dataItem.productLengthCode, dataItem, "productLengthList") : this.onChangeAutocomplete(RulesMinimumsConstant.ProductLengthCode, dataItem, "productLengthList");
            });
        }
        else if (this.searchModel.mode == "View") {
            this.amtFieldsIds = [];
            if (this.dynamicGridColumns.length > 0)
                this.dynamicGridColumns.forEach((item, index) => { this.GridModel.push({ field: this.fixedGridColumns[index + 6], title: this.dynamicGridColumns[index], width: 80, filterable: true, format: "#,0.00;(#,0.00)", filter: 'numeric', alignment: 'text-right' }); this.amtFieldsIds.push(index + 3); });
            this.GridResult = this.GridResult.map((i, index) => { i.myIndex = index; return i; });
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
                myIndex: this.GridResult.length, error: null, deleteIndicator: false, contractVersionId: this.searchModel.contractVersionId, guildRoleDirectorsCompId: null, talentRoleId: null, mfmCode: RulesMinimumsConstant.MFMCode,
                mediaCode: RulesMinimumsConstant.MediaCode, productLengthCode: RulesMinimumsConstant.ProductLengthCode, minimumAmount: null
            };
            this.onChangeAutocomplete(obj.talentRoleId, obj, "contractTypeList");
            this.onChangeAutocomplete(obj.mfmCode, obj, "mfmList");
            this.onChangeAutocomplete(obj.mediaCode, obj, "mediaList");
            this.onChangeAutocomplete(obj.productLengthCode, obj, "productLengthList")
            this.GridResult.push(obj);            
        }
        this.setScrollToCenterOfView('deleteIndicator' + (this.GridResult.length - this.searchModel.rowCount));        
    }

    public onClickSave() {
        this.isLoading = true;
        this.service.InsertUpdateData({ ContractVersionId: this.searchModel.contractVersionId, RulesInitialCompByJobCategoryAUDList: this.GridResult }, this.controllerName).subscribe(result => {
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
        this.getGridData();
    }

    public getGridData() {
        this.isLoading = true;
        this.gridData = null;
        this.GridResult = null;
        this.service.SearchData({ ContractVersionId: this.searchModel.contractVersionId, Mode: this.searchModel.mode }, this.controllerName).subscribe(result => {
            if (result.json().message.status) {
                if (this.searchModel.mode == "View")
                    this.processDataForGrid(result);
                else {
                    let gridResult = result.json().entityList ? result.json().entityList[0].rulesInitialCompByJobCategoryAUDList : null;
                    gridResult.message = result.json().message;
                    gridResult.entityList = result.json().entityList ? result.json().entityList[0].rulesInitialCompByJobCategoryAUDList : null;
                    this.bindGrid(gridResult);
                    this.searchModel.rowCount = "1";
                }
            }
            else {
                this.showMessage(result.json().message.lastUserMessage, UserMessages.showMessageTitle, result.json().message.errorSource ? result.json().message.userMessages : null, result.json().message.errorSource ? true : false);
                this.loadData();
            }
            this.isLoading = false;
        }, errData => { this.isLoading = false });
    }

    public onClickHistory() {
        this.globalSettings.currentScreen.routelink = "/residuals/rules/minimums-initial-compensation-by-job-category-history";
        this.navigateToParentChildPage(this.globalSettings, this.zone);
    }

    public onClickExcelExport() {
        this.excelData = [];
        this.GridResult.forEach(record => {
            this.excelData.push({
                contractType: record.selectedContractType,
                mfmCode: record.mfmCode,
                mfmDescription: record.selectedMFM,
                mediaCode: record.selectedMedia,
                productLengthCode: record.selectedProductLength,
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

    ExcelExportModel = [{ field: 'contractType', title: 'Contract Type' },
    { field: 'mfmCode', title: 'MFM Code' },
    { field: 'mfmDescription', title: 'MFM Description' },
    { field: 'mediaCode', title: 'Media Code' },
    { field: 'productLengthCode', title: 'Product Length Code' },
    { field: 'minimumAmount', title: 'Minimum Amount', options: { format: "#,0.00;(#,0.00)" } }]
}