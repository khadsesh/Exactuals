import { Component, NgZone, ViewContainerRef, DoCheck } from '@angular/core';
import { Router } from '@angular/router';
import { BaseComponent, ItemData } from '../../common/base.component';
import { ParisDBService, AuthenticationService, AutocompleteService } from '../../../../providers/providers.component';
import { DialogService } from '@progress/kendo-angular-dialog';
import { ToastsManager, ToastOptions } from 'ng2-toastr/ng2-toastr';
import { GlobalSettings } from '../../../config/global-settings';
import { ApiActionName, UserMessages, TerritoryCodesConstant } from '../../common/constants';

@Component({
    selector: 'mappingtablesterritorymaintenance',
    templateUrl: './mappingtablesterritorymaintenance.component.html',    
    host: { '(window:resize)': 'onWindowResize($event)' }
})

export class MappingTablesTerritoryMaintenanceComponent extends BaseComponent {
    private feederSystemSelection = TerritoryCodesConstant;
    private feederSystemCodeTypeData: Array<ItemData>;
    readonly parentPageUrl: string = "/datastaging/datastg-map-territory";
    private columns: any;
    private localvariables = new LocalVariables();

    constructor(public _router: Router, public aservice: AuthenticationService, public _message: DialogService, public toastr: ToastsManager, public vcr: ViewContainerRef, public toastrOptions: ToastOptions, private zone: NgZone, private globalSettings: GlobalSettings, public service: ParisDBService, private autoservice: AutocompleteService) {
        super(_router, aservice, _message, toastr, vcr, toastrOptions, service);
        this.isLoading = true;
        this.resetContainers();
        this.searchModel = new SearchContext();      
        this.localvariables = new LocalVariables();
        this.getfeederSystemCodeTypeList();
        this.searchModel.TableIndicator = this.globalSettings.dataStagingUserSelection.mappingtablesterritoryfeederSystem;
        this.gridSearch();
    }

    ngOnInit() {
        this.setWindowAccessId(this.globalSettings);
        this.SetSpliterHeight(window.innerHeight);

    }

    ngDoCheck() {
        this.config.height = this.setGridViewHeight(50);
    }

    private resetContainers()
    {
        this.entity = new Entity();
        this.entity.oldValues = new CommonEntity();
        this.entity.newValues = new CommonEntity();
    }

    private getfeederSystemCodeTypeList() {
        this.autoservice.GetListItemData(null, ApiActionName.GetMappingTablesTerritoryTypeList).subscribe(result => {
            this.feederSystemCodeTypeData = result.json();
        }, errData => { this.isLoading = false; });

    }

    private onChangeBeginDate(value) {
        this.entity.selectedBeginDate = value;
        this.entity.effectiveDate = this.ConvertToStringDateFormat(value);
    }

    private onMappingTablesTerritoryIndicatorChange(value) {
        this.searchModel.TableIndicator = value;
        this.searchModel.SelectedTableIndicator = this.getItemDataFromContainer(this.feederSystemCodeTypeData, value);
        this.mode=null;
        this.gridSearch();
    }

    private gridSearch() {
        this.getGridData(this.searchModel);
    }

    public postLoadGridData() {
        this.columns = this.getGridModel();
        this.searchModel.SelectedTableIndicator = this.getItemDataFromContainer(this.feederSystemCodeTypeData, this.searchModel.TableIndicator);
    }

    public postonSelectGridRow(e) {
        this.postGridRowClick(e);
    }

    public postonDoubleClickGridRow(e) {
        this.postGridRowClick(e);
    }

    private postGridRowClick(e) {
        let territoryCode = e.dataItem[this.columns[0].field];
        this.getGridSelectedRecord({ tableIndicator: this.searchModel.TableIndicator, territoryCode: territoryCode, subBranch: e.dataItem.subBranch });
    }

    public postSelectedRecord() {
        this.setParameters();
    }

    public postonDeleteGridRow() {
        this.gridSearch();
    }

    public postInsertUpdateGrid() {
        this.gridSearch();
    }

    private getGridModel() {
        switch (this.searchModel.TableIndicator) {
            case TerritoryCodesConstant.RCTerritory:
                return this.RCTerritory;
            case TerritoryCodesConstant.VPTerritory:
                return this.VPTerritory;
            case TerritoryCodesConstant.TVTerritory:
                return this.TVTerritory;
            default:
                return this.SAPTerritory;
        }

    }

    private onClickAdd() {
        this.resetContainers();
        this.entity.tableIndicator = this.searchModel.TableIndicator;
        this.onClickAddRecord();
    }

    public postclickAddRecord() {
        switch (this.searchModel.TableIndicator) {
            case TerritoryCodesConstant.SAPCTerritory:
                this.entity.newValues.businessUnit = "C"; break;
            case TerritoryCodesConstant.SAPFTerritory:
                this.entity.newValues.businessUnit = "F"; break;
            case TerritoryCodesConstant.SAPUTerritory:
                this.entity.newValues.businessUnit = "U"; break;
            default: break;
        }
    }
    
    private onClickDelete() {
        this.onClickDeleteRecord();
    }

    private onClickSave() {
        this.onClickSaveRecord(this.entity);
    }

    private onClickBack() {
        this.globalSettings.currentScreen.routelink = this.parentPageUrl;
        this.navigateToParentChildPage(this.globalSettings, this.zone);
    }

    private setParameters() {
        if (this.entity) {
            switch (this.searchModel.TableIndicator) {
                case TerritoryCodesConstant.SAPCTerritory:
                    this.entity.newValues.territoryCode = this.entity.sapTerritory; break;
                case TerritoryCodesConstant.SAPFTerritory:
                    this.entity.newValues.territoryCode = this.entity.sapTerritory; break;
                case TerritoryCodesConstant.SAPUTerritory:
                    this.entity.newValues.territoryCode = this.entity.sapTerritory; break;
                case TerritoryCodesConstant.RCTerritory:
                    this.entity.newValues.territoryCode = this.entity.rcTerritory; break;
                case TerritoryCodesConstant.VPTerritory:
                    this.entity.newValues.territoryCode = this.entity.vpTerritory; break;
                case TerritoryCodesConstant.TVTerritory:
                    this.entity.newValues.territoryCode = this.entity.tvTerritory; break;
                default: break;
            }
        } else {
            this.isLoading = false;
        }
        

        [this.entity.selectedBeginDate, this.entity.newValues.territoryCodeDescription, this.entity.newValues.subBranchDescription, this.entity.newValues.subBranch, this.entity.newValues.businessUnit,
        this.entity.newValues.region, this.entity.newValues.country, this.entity.newValues.state, this.entity.newValues.language, this.entity.tableIndicator]
            = [this.ConvertToDateFormat(this.entity.effectiveDate), this.entity.name, this.entity.branchTitle, this.entity.subBranch, this.entity.businessUnit,
            this.entity.region, this.entity.country, this.entity.state, this.entity.language, this.searchModel.TableIndicator]

        for (let prop in this.entity.newValues) {
            this.entity.oldValues[prop] = this.entity.newValues[prop];
        }

    }

    private checkFormValid() {
        switch (this.searchModel.TableIndicator) {
            case TerritoryCodesConstant.RCTerritory:
                return (!this.entity.newValues.territoryCode || !this.entity.newValues.territoryCodeDescription || !this.entity.newValues.subBranch || !this.entity.newValues.subBranchDescription || !this.entity.selectedBeginDate);
            case TerritoryCodesConstant.VPTerritory:
                return (!this.entity.newValues.territoryCode || !this.entity.newValues.territoryCodeDescription || !this.entity.selectedBeginDate);
            case TerritoryCodesConstant.TVTerritory:
                return (!this.entity.newValues.territoryCode || !this.entity.newValues.territoryCodeDescription || !this.entity.selectedBeginDate);
            default:
                return (!this.entity.newValues.territoryCode || !this.entity.newValues.territoryCodeDescription || !this.entity.newValues.region || !this.entity.newValues.country || !this.entity.selectedBeginDate);
        }
    }

    private closeChild() {
        this.close();
        if (this.selectedRow)
            this.onSelectGridRow(this.selectedRow);
    }

    RCTerritory = [
        {
            field: 'rcTerritory',
            title: 'Territory',
            width: 40,
            filterable: true,
        },
        {
            field: 'businessUnit',
            title: 'Business Unit',
            width: 50,
            filterable: true
        },
        {
            field: 'subBranch',
            title: 'Sub-Branch',
            width: 40,
            filterable: true,
        },
        {
            field: 'name',
            title: 'Name',
            width: 50,
            filterable: true,
        },
        {
            field: 'region',
            title: 'Region',
            width: 50,
            filterable: true,
        }, {
            field: 'country',
            title: 'Country',
            width: 50,
            filterable: true,
        },
        {
            field: 'state',
            title: 'State',
            width: 50,
            filterable: true,
        },
        {
            field: 'language',
            title: 'Language',
            width: 50,
            filterable: true,
        }];

    VPTerritory = [
        {
            field: 'vpTerritory',
            title: 'Territory',
            width: 40,
            filterable: true,
        },
        {
            field: 'businessUnit',
            title: 'Business Unit',
            width: 50,
            filterable: true
        },
        {
            field: 'subBranch',
            title: 'Sub-Branch',
            width: 40,
            filterable: true,
        },
        {
            field: 'name',
            title: 'Name',
            width: 50,
            filterable: true,
        },
        {
            field: 'region',
            title: 'Region',
            width: 50,
            filterable: true,
        }, {
            field: 'country',
            title: 'Country',
            width: 50,
            filterable: true,
        },
        {
            field: 'state',
            title: 'State',
            width: 50,
            filterable: true,
        },
        {
            field: 'language',
            title: 'Language',
            width: 50,
            filterable: true,
        }];

    TVTerritory = [
        {
            field: 'tvTerritory',
            title: 'Territory',
            width: 40,
            filterable: true,
        },
        {
            field: 'businessUnit',
            title: 'Business Unit',
            width: 50,
            filterable: true
        },
        {
            field: 'subBranch',
            title: 'Sub-Branch',
            width: 40,
            filterable: true,
        },
        {
            field: 'name',
            title: 'Name',
            width: 50,
            filterable: true,
        },
        {
            field: 'region',
            title: 'Region',
            width: 50,
            filterable: true,
        }, {
            field: 'country',
            title: 'Country',
            width: 50,
            filterable: true,
        },
        {
            field: 'state',
            title: 'State',
            width: 50,
            filterable: true,
        },
        {
            field: 'language',
            title: 'Language',
            width: 50,
            filterable: true,
        }];

    SAPTerritory = [
        {
            field: 'sapTerritory',
            title: 'Territory',
            width: 40,
            filterable: true,
        },
        {
            field: 'businessUnit',
            title: 'Business Unit',
            width: 50,
            filterable: true
        },
        {
            field: 'subBranch',
            title: 'Sub-Branch',
            width: 40,
            filterable: true,
        },
        {
            field: 'name',
            title: 'Name',
            width: 50,
            filterable: true,
        },
        {
            field: 'region',
            title: 'Region',
            width: 50,
            filterable: true,
        }, {
            field: 'country',
            title: 'Country',
            width: 50,
            filterable: true,
        },
        {
            field: 'state',
            title: 'State',
            width: 50,
            filterable: true,
        },
        {
            field: 'language',
            title: 'Language',
            width: 50,
            filterable: true,
        }];
}

class SearchContext {
    TableIndicator: string;
    SelectedTableIndicator: string;
}

class Entity {
    newValues: CommonEntity;
    oldValues: CommonEntity;
    tableIndicator: string;
    effectiveDate: string;
    selectedBeginDate: Date;
}

class LocalVariables {
    territoryCode: string;

}

class CommonEntity {
    businessUnit: string;
    territoryCode: string;
    territoryCodeDescription: string;
    subBranch: string;
    subBranchDescription: string;
    region: string;
    country: string;
    state: string;
    language: string;
}