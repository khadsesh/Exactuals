import { Component, ViewContainerRef, Router, ViewChild } from '../../angular.component';
import { BaseComponent, ItemData } from '../../common/base.component';
import { ParisDBService, AuthenticationService, AutocompleteService } from '../../../../providers/providers.component';
import { GlobalSettings } from '../../../config/global-settings';
import { ToastsManager, ToastOptions } from 'ng2-toastr/ng2-toastr';
import { DialogService } from "../../kendo.component";
import { ApiActionName, UserMessages } from '../../common/constants';

@Component({
    selector: 'tablessapmktfmtmappinglist',
    templateUrl: './tablessapmktfmtmappinglist.component.html',
    styles: [`
     i.bar {
        border-bottom: 1px solid #999;
        display: block;
    }  
    `],
    host: { '(window:resize)': 'onWindowResize($event)' }
})
export class TablesSAPMktFmtMappingListComponent extends BaseComponent {
    public selectedMenuValue: any;
    public marketGroupCodeTypeList: Array<ItemData>;
    public excelData: any = [];
    @ViewChild('excelexport') extractoutput;
    @ViewChild('pdf') pdf;

    constructor(public _router: Router, public aservice: AuthenticationService, public _message: DialogService, public toastr: ToastsManager, public vcr: ViewContainerRef, public toastrOptions: ToastOptions, private globalSettings: GlobalSettings, public service: ParisDBService, private autoservice: AutocompleteService) {
        super(_router, aservice, _message, toastr, vcr, toastrOptions, service);
        this.isLoading = true;
        this.selectedMenuValue = { itemData: "SAP Market Format Mapping List", itemValue: "/residuals/rules/tables-sap-market-format-mapping-list" };
        this.entity = new Entity();
    }

    ngOnInit() {
        this.setWindowAccessId(this.globalSettings);
        this.windowCurrentHeight = window.innerHeight;
        this.SetSpliterHeight(window.innerHeight);
        this.autoservice.GetListItemData({}, ApiActionName.GetMarketGroupCodeListRes).subscribe(result => {
            this.marketGroupCodeTypeList = result.json();
            this.getGridData({});
        }, errData => { this.isLoading = false; });
    }

    public postSetButtonPanelAccess() {
        this.buttonPanelAccess.AllowAdd = this.buttonPanelAccess.AllowDelete = (this.buttonPanelAccess.AllowEdit == true ? true : false);
        this.buttonPanelAccess.AllowEdit = false;
    }

    ngDoCheck() {
        this.SetSpliterHeight(window.innerHeight);
        this.config.height = this.setGridViewHeight(50);
    }

    public onChangeMarketGroupType(value, dataItem) {
        dataItem.marketGroupCode = value ? value : null;
        dataItem.marketGroupDesc = this.getItemData(this.marketGroupCodeTypeList, value, null);
    }

    private validateSave() {
        this.entity.RulesTablesSAPMktFmtMappingEntityList = this.GridResult;
        for (var i = 0; i < this.entity.RulesTablesSAPMktFmtMappingEntityList.length; i++) {
            if (this.entity.RulesTablesSAPMktFmtMappingEntityList[i].marketGroupCode) {
                if (!this.entity.RulesTablesSAPMktFmtMappingEntityList[i].marketCode || !this.entity.RulesTablesSAPMktFmtMappingEntityList[i].formatCode) {
                    this.showMessage("All fields are required.");
                    return false;
                }
            }
        }
        var duplicateR2MList = this.entity.RulesTablesSAPMktFmtMappingEntityList.filter((item, index) => (item.marketGroupCode && this.entity.RulesTablesSAPMktFmtMappingEntityList.map(a => a.marketGroupCode).indexOf(item.marketGroupCode) != index)).sort((a, b) => a.marketGroupCode - b.marketGroupCode).map(a => a.marketGroupCode);
        if (duplicateR2MList.length > 0) {
            duplicateR2MList = new Set(duplicateR2MList);
            let duplicateR2Ms = '';
            duplicateR2MList.forEach((value) => { duplicateR2Ms = duplicateR2Ms + value + ', ' });
            this.showMessage("Duplicate r2m group code exists - " + duplicateR2Ms.substr(0, duplicateR2Ms.length - 2)).subscribe(result => {
                this.getGridData({});
                return false;
            });
        }
        else
            return true;
    }

    public onClickSave() {
        if (this.validateSave()) {
            this.entity.RulesTablesSAPMktFmtMappingEntityList = this.entity.RulesTablesSAPMktFmtMappingEntityList.filter(item => item.marketGroupCode);
            this.onClickSaveRecord(this.entity);
        }
    }

    public onClickDelete() {
        if (this.GridResult.filter((value) => value.deleteIndicator).length) {
            this.showConfirmation().subscribe(result => {
                this.confirmResult = result;
                if (this.confirmResult.value) {
                    this.entity.RulesTablesSAPMktFmtMappingEntityList = [];
                    this.GridResult.forEach((value) => {
                        if (value.deleteIndicator == true)
                            this.entity.RulesTablesSAPMktFmtMappingEntityList.push({ xrefId: value.xrefId, marketGroupCode: value.marketGroupCode, formatCode: value.formatCode, marketCode: value.marketCode, deleteIndicator: value.deleteIndicator });
                    });
                    this.deleteGridSelectedRecord();
                }
            });
        }
        else
            this.showMessage(UserMessages.SelectRowFromGrid);
    }

    public postonDeleteGridRow() {
        this.postInsertUpdateGrid();
    }

    public postInsertUpdateGrid() {
        this.getGridData({});
    }

    public postLoadGridData() {
        this.GridResult.forEach((dataItem) => {
            if (dataItem.marketGroupCode != null)
                dataItem.marketGroupDesc = this.getItemData(this.marketGroupCodeTypeList, dataItem.marketGroupCode, null);
            else {
                dataItem.marketGroupDesc = this.getFirstItemDataFromContainer(this.marketGroupCodeTypeList);
                dataItem.marketGroupCode = this.getFirstItemValueFromContainer(this.marketGroupCodeTypeList);
            }
        });
    }

    public onClickExcelExport() {
        this.excelData = [];
        this.GridResult.forEach(dataItem => {
            this.excelData.push({
                deleteIndicator: dataItem.deleteIndicator == true ? 'TRUE' : 'FALSE',
                marketGroupCode: dataItem.marketGroupCode,
                formatCode: dataItem.formatCode,
                marketCode: dataItem.marketCode
            });
        });
        setTimeout(() => { this.extractoutput.save(); });
    }

    public onClickPDFExport() {
        if (this.GridResult)
            this.pdf.saveAs('SAPMktFmtMappingEntityList.pdf');
    }

    public onClickAddNewRows() {
        if (!(this.GridResult.length > 0))
            this.GridResult = [];
        var newRow = {
            xrefId: 0, marketGroupCode: null, formatCode: '', marketCode: ''
        };
        this.GridResult.push(newRow);
        this.postLoadGridData();        
        this.loadData();
        if (document.querySelector(".k-grid-content") != undefined)
            document.querySelector(".k-grid-content").scrollTo(0, document.querySelector(".k-grid-content").scrollHeight);        
    }

    ExcelExportModel = [{ field: 'deleteIndicator', title: 'Delete' },
    { field: 'marketGroupCode', title: 'PARIS Market Group Code' },
    { field: 'formatCode', title: 'SAP Format Code' },
    { field: 'marketCode', title: 'SAP Market Code' }]
}

class Entity { }