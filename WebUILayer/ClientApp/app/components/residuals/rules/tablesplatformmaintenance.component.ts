import { CommonModule, Component, ViewContainerRef, Router, ViewEncapsulation, ViewChild, NgZone, ElementRef, Renderer2 } from '../../angular.component';
import { BaseComponent, ItemData } from '../../common/base.component';
import { ParisDBService, AuthenticationService } from '../../../../providers/providers.component';
import { GlobalSettings } from '../../../config/global-settings';
import { ToastsManager, ToastOptions } from 'ng2-toastr/ng2-toastr';
import { DialogService } from '../../kendo.component';
import { TablesMenuResComponent } from './tablesmenures.component';

@Component({
    selector: 'tablesplatformmaintenance',
    templateUrl: './tablesplatformmaintenance.component.html',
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
export class TablesPlatformMaintenanceComponent extends BaseComponent {
    @ViewChild(TablesMenuResComponent) TablesMenuComponent;
    @ViewChild('excelexport') extractoutput;
    @ViewChild('tblHeader') tblHeaderElem: ElementRef;
    @ViewChild('tblContent') tblContentElem: ElementRef;
    @ViewChild('tblMain') tblMainElem: ElementRef;
    public newDynamicHeight: number
    public numberOfRowsToAddList: Array<{ itemValue: string, itemData: string }> = [{ itemData: "1", itemValue: "1" }, { itemData: "2", itemValue: "2" }, { itemData: "5", itemValue: "5" }, { itemData: "10", itemValue: "10" }];
    public excelData: any = [];
    public selectedMenuValue: any;

    constructor(public _router: Router, public aservice: AuthenticationService, public _message: DialogService, public toastr: ToastsManager, public vcr: ViewContainerRef, public toastrOptions: ToastOptions, private globalSettings: GlobalSettings, public service: ParisDBService, public zone: NgZone, public renderer: Renderer2) {
        super(_router, aservice, _message, toastr, vcr, toastrOptions, service);
        this.isLoading = true;
        this.selectedMenuValue = { itemData: "Platform", itemValue: "/residuals/rules/tables-platform-maintenance" };
    }

    ngOnInit() {
        this.setWindowAccessId(this.globalSettings);
        this.windowCurrentHeight = window.innerHeight;
        this.SetSpliterHeight(window.innerHeight);
        this.searchModel = { mode: 'V' }       
    }

    ngDoCheck() {
        this.zone.runOutsideAngular(() => {
            this.SetSpliterHeight(window.innerHeight);
            this.config.height = this.setGridViewHeight(100);
            this.resizeTable();
        });
    }

    public fillGridData() {
        this.isLoading = true;
        this.gridData = null;
        this.GridResult = null;
        this.service.SearchData({ Mode: this.searchModel.mode }, this.controllerName).subscribe(result => {
            if (result.json().entityList && result.json().entityList.length) {
                this.bindGrid(result);
                this.isLoading = false;
            }
            else {
                this.searchModel.mode = "E";
                this.service.SearchData({ Mode: this.searchModel.mode }, this.controllerName).subscribe(result => {
                    this.bindGrid(result);
                    this.isLoading = false;
                    this.searchModel.rowCount = "1";
                }, errData => { this.isLoading = false });
            }
        }, errData => { this.isLoading = false });
    }

    public postGetWindowAccessForUserRoleSuccess() {
        this.disableAllButtons();
        this.fillGridData();
    }

    public preLoadGridData() {
        this.disableAllButtons();
        if (this.searchModel.mode == "E" && this.GridResult.length > 0) {
            this.GridResult.forEach((dataItem, index) => {
                dataItem.myIndex = index;
                dataItem.errorList = null;
                if (dataItem.error)
                    dataItem.errorList = dataItem.error.trim().split(". ");
            });
        }
    }

    public onChangeAutocomplete(value, dataItem, source) {
        this.searchModel.rowCount = value;
    }

    public onClickAddNewRows() {
        if (!(this.GridResult.length > 0))
            this.GridResult = [];
        for (let i = 0; i < this.searchModel.rowCount; i++) {
            var obj = {
                myIndex: this.GridResult.length, error: null, deleteIndicator: false, platformId: this.searchModel.platformId,
            };
            this.GridResult.push(obj);
        }
        this.setScrollToCenterOfView('deleteIndicator' + (this.GridResult.length - this.searchModel.rowCount));
    }

    public onClickSave() {
        this.isLoading = true;
        this.service.InsertUpdateData({ PlatformName: this.searchModel.platformName, RulesTablesPlatformMaintenanceList: this.GridResult }, this.controllerName).subscribe(result => {
            let bindresult = result.json();
            bindresult.message = result.json();
            bindresult.entityList = bindresult.message.outParam;
            this.bindGrid(bindresult);
            this.isLoading = false;
        }, errData => { this.isLoading = false });
    }

    public onClickRadioButton(source) {
        this.searchModel.mode = source == 'view' ? "V" : "E";
        this.searchModel.rowCount = "1";
        this.getGridData({ Mode: this.searchModel.mode });
    }

    public onClickExcelExport() {
        this.excelData = [];
        this.GridResult.forEach(record => {
            this.excelData.push({
                platformName: record.platformName,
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

    GridModel = [{ field: 'platformName', title: 'Platform', width: 150, filterable: true },];

    ExcelExportModel = [{ field: 'platformName', title: 'Platform' }]
}