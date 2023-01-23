import { Component, ViewContainerRef, Router, ViewChild } from '../../angular.component';
import { BaseComponent, ItemData } from '../../common/base.component';
import { ParisDBService, AuthenticationService, AutocompleteService } from '../../../../providers/providers.component';
import { GlobalSettings } from '../../../config/global-settings';
import { ToastsManager, ToastOptions } from 'ng2-toastr/ng2-toastr';
import { DialogService } from "../../kendo.component";
import { ApiActionName, UserMessages } from '../../common/constants';

@Component({
    selector: 'tablessapglaccmappinglist',
    templateUrl: './tablessapglaccmappinglist.component.html',
    styles: [`
     i.bar {
        border-bottom: 1px solid #999;
        display: block;
    }  
    `],
    host: { '(window:resize)': 'onWindowResize($event)' }
})
export class TablesSAPGLAccMappingListComponent extends BaseComponent {
    public selectedMenuValue: any;
    public guildStakeRoleList: Array<ItemData>;
    public excelData: any = [];
    @ViewChild('excelexport') extractoutput;
    @ViewChild('pdf') pdf;

    constructor(public _router: Router, public aservice: AuthenticationService, public _message: DialogService, public toastr: ToastsManager, public vcr: ViewContainerRef, public toastrOptions: ToastOptions, private globalSettings: GlobalSettings, public service: ParisDBService, private autoservice: AutocompleteService) {
        super(_router, aservice, _message, toastr, vcr, toastrOptions, service);
        this.isLoading = true;
        this.selectedMenuValue = { itemData: "SAP GL Account Mapping List", itemValue: "/residuals/rules/tables-sap-gl-account-mapping-list" };
        this.entity = new Entity();
    }

    ngOnInit() {
        this.setWindowAccessId(this.globalSettings);
        this.windowCurrentHeight = window.innerHeight;
        this.SetSpliterHeight(window.innerHeight); 
        this.autoservice.GetListItemData({}, ApiActionName.GetTVGuildList).subscribe(result => {
            this.guildStakeRoleList = result.json();
            this.getGridData({});
        }, errData => { this.isLoading = false; });
    }

    public postGetWindowAccessForUserRoleSuccess() {
        this.buttonPanelAccess.AllowAdd = this.buttonPanelAccess.AllowDelete = (this.actualButtonPanelMatrix.AllowEdit == true ? true : false);
        this.buttonPanelAccess.AllowEdit = false;      
    }

    ngDoCheck() {
        this.SetSpliterHeight(window.innerHeight);
        this.config.height = this.setGridViewHeight(50);
    }

    public getNaturalSourceHeight(e) {
        this.naturalSrce = e;
    }

    public onChangeGuildStakeRole(value, dataItem) {
        dataItem.guildStakeRoleId = value ? value : null;
        dataItem.guildStakeRoleDesc = this.getItemData(this.guildStakeRoleList, value, null);
    }

    private validateSave() {
        this.entity.RulesTablesSAPGLAccMappingEntityList = this.GridResult;
        for (var i = 0; i < this.entity.RulesTablesSAPGLAccMappingEntityList.length; i++) {
            if (this.entity.RulesTablesSAPGLAccMappingEntityList[i].guildStakeRoleId) {
                if (!this.entity.RulesTablesSAPGLAccMappingEntityList[i].internalOrder || !this.entity.RulesTablesSAPGLAccMappingEntityList[i].account) {
                    this.showMessage("All fields are required.");
                    return false;
                }
            }
        }        
        var duplicateGuildsList = this.entity.RulesTablesSAPGLAccMappingEntityList.filter((item, index) => (item.guildStakeRoleId && this.entity.RulesTablesSAPGLAccMappingEntityList.map(a => a.guildStakeRoleDesc).indexOf(item.guildStakeRoleDesc) != index)).sort((a, b) => a.guildStakeRoleId - b.guildStakeRoleId).map(a => a.guildStakeRoleDesc);
        if (duplicateGuildsList.length > 0) {
            duplicateGuildsList = new Set(duplicateGuildsList);
            let duplicateGuilds = '';
            duplicateGuildsList.forEach((value) => { duplicateGuilds = duplicateGuilds + value + ', ' });
            this.showMessage("Duplicate Guild exists - " + duplicateGuilds.substr(0, duplicateGuilds.length - 2)).subscribe(result => {
                this.getGridData({});
                return false;
            });
        }
        else
            return true;
    }

    public onClickSave() {
        if (this.validateSave()) {
            this.entity.RulesTablesSAPGLAccMappingEntityList = this.entity.RulesTablesSAPGLAccMappingEntityList.filter(item => item.guildStakeRoleId);
            this.onClickSaveRecord(this.entity);
        }
    }

    public onClickDelete() {
        this.entity.RulesTablesSAPGLAccMappingEntityList = [];
        if (this.GridResult.filter((value) => value.deleteIndicator).length) {
            this.showConfirmation().subscribe(result => {
                this.confirmResult = result;
                if (this.confirmResult.value) {
                    this.GridResult.forEach((value) => {
                        if (value.deleteIndicator == true)
                            this.entity.RulesTablesSAPGLAccMappingEntityList.push({ xrefId: value.xrefId, account: value.account, internalOrder: value.internalOrder, guildStakeRoleId: value.guildStakeRoleId, deleteIndicator: value.deleteIndicator });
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
            if (dataItem.guildStakeRoleId != null)
                dataItem.guildStakeRoleDesc = this.getItemData(this.guildStakeRoleList, dataItem.guildStakeRoleId, null);
            else {
                dataItem.guildStakeRoleDesc = this.getFirstItemDataFromContainer(this.guildStakeRoleList);
                dataItem.guildStakeRoleId = this.getFirstItemValueFromContainer(this.guildStakeRoleList);
            }
        });
        this.postGetWindowAccessForUserRoleSuccess();        
    }

    public onClickExcelExport() {
        this.excelData = [];
        this.GridResult.forEach(dataItem => {
            this.excelData.push({
                deleteIndicator: dataItem.deleteIndicator == true ? 'TRUE' : 'FALSE',
                guildStakeRoleId: dataItem.guildStakeRoleId,
                internalOrder: dataItem.internalOrder + "*",
                account: dataItem.account + "*"
            });
        });
        setTimeout(() => { this.extractoutput.save(); });
    }

    public onClickPDFExport() {
        if (this.GridResult)
            this.pdf.saveAs('SAPGLAccMappingList.pdf');
    }

    public onClickAddNewRows() {
        if (!(this.GridResult.length > 0))
            this.GridResult = [];
        var newRow = {
            xrefId: 0, account: '', internalOrder: '', guildStakeRoleId: null
        };
        this.GridResult.push(newRow);
        this.loadData();        
        if (document.querySelector(".k-grid-content") != undefined)
            document.querySelector(".k-grid-content").scrollTo(0, document.querySelector(".k-grid-content").scrollHeight);        
        this.postLoadGridData();
    }

    ExcelExportModel = [{ field: 'deleteIndicator', title: 'Delete' },
    { field: 'guildStakeRoleId', title: 'Guild' },
    { field: 'internalOrder', title: 'Internal Order' },
    { field: 'account', title: 'Account' }]
}

class Entity { }