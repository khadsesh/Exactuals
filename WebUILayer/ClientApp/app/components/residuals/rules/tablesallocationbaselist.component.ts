import { Component, ViewContainerRef, Router, ViewChild } from '../../angular.component';
import { BaseComponent, ItemData } from '../../common/base.component';
import { ParisDBService, AuthenticationService, AutocompleteService } from '../../../../providers/providers.component';
import { GlobalSettings } from '../../../config/global-settings';
import { ToastsManager, ToastOptions } from 'ng2-toastr/ng2-toastr';
import { DialogService } from "../../kendo.component";
import { ApiActionName } from '../../common/constants';
import { forkJoin } from "rxjs/observable/forkJoin";

@Component({
    selector: 'tablesallocationbaselist',
    templateUrl: './tablesallocationbaselist.component.html',
    styles: [`i.bar { border-bottom: 1px solid #999; display: block; }`],
    host: { '(window:resize)': 'onWindowResize($event)' }
})
export class TablesAllocationBaseListComponent extends BaseComponent {
    public selectedMenuValue: any;
    public allocationList: Array<ItemData>;
    public excelData: any = [];
    @ViewChild('excelexport') extractoutput;
    @ViewChild('pdf') pdf;

    constructor(public _router: Router, public aservice: AuthenticationService, public _message: DialogService, public toastr: ToastsManager, public vcr: ViewContainerRef, public toastrOptions: ToastOptions, private globalSettings: GlobalSettings, public service: ParisDBService, private autoservice: AutocompleteService) {
        super(_router, aservice, _message, toastr, vcr, toastrOptions, service);
        this.isLoading = true;
        this.selectedMenuValue = { itemData: "Allocation Base List", itemValue: "/residuals/rules/tables-allocation-base-list" };
        this.entity = new Entity();
    }

    ngOnInit() {
        this.setWindowAccessId(this.globalSettings);
        this.windowCurrentHeight = window.innerHeight;
        this.SetSpliterHeight(window.innerHeight);
    }

    ngDoCheck() {
        this.SetSpliterHeight(window.innerHeight);
        this.config.height = this.setGridViewHeight(50);
    }

    public postGetWindowAccessForUserRoleSuccess() {
        this.setButtonPanelAccess(true, true, true);
        forkJoin([this.service.SearchData({}, this.controllerName),
        this.autoservice.GetListItemData({ ItemData: "ALLOC_BASE", ItemValue: 2, SortOrder: "2" }, ApiActionName.GetMarketSystemCodeDescriptionList)]).subscribe(results => {
            this.allocationList = results[1].json();
            this.bindGrid(results[0]);
            this.isLoading = false;
        }, errData => { this.isLoading = false });
    }

    public onChangeAllocation(value, dataItem) {
        dataItem.allocationBaseCode = value ? value : null;
        dataItem.selectedAllocation = this.getItemData(this.allocationList, value, null);
    }

    public onClickSave() {
        this.entity.RulesTablesAllocationBaseEntityList = this.GridResult;
        this.onClickSaveRecord(this.entity);
    }

    public postInsertUpdateGrid() {
        this.getGridData({});
    }

    public postLoadGridData() {      
        this.GridResult.forEach((dataItem) => {
            if (dataItem.allocationBaseCode != null)
                dataItem.selectedAllocation = this.getItemData(this.allocationList, dataItem.allocationBaseCode, null);
            else {
                dataItem.selectedAllocation = this.getFirstItemDataFromContainer(this.allocationList);
                dataItem.allocationBaseCode = this.getFirstItemValueFromContainer(this.allocationList);
            }            
        });
        this.disableAllButtons();
    }

    public onClickExcelExport() {
        this.excelData = [];
        this.GridResult.forEach(dataItem => {
            this.excelData.push({
                allocationBaseCode: dataItem.allocationBaseCode == -1 ? "" : dataItem.selectedAllocation,
                r2MDesc: dataItem.r2MDesc,
            });
        });
        setTimeout(() => { this.extractoutput.save(); });
    }

    public onClickPDFExport() { 
        if (this.GridResult)
        {
            this.excelData = [];
            this.GridResult.forEach(dataItem => {
                this.excelData.push({
                    allocationBaseCode: dataItem.allocationBaseCode == -1 ? "" : dataItem.selectedAllocation,
                    r2MDesc: dataItem.r2MDesc,
                });
            });       
            this.pdf.saveAs('AllocationBaseList.pdf');
        }
    }   

    ExcelExportModel = [{ field: 'r2MDesc', title: 'Release To Market' },
    { field: 'allocationBaseCode', title: 'Allocate By' }]    
}

class Entity { }